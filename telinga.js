/* Pengenal suara yang berjalan di perangkat pengunjung, dipisah dari halaman supaya tampilannya tidak tersendat.
   Yang utama: Whisper small dari OpenAI (lisensi MIT) di kartu grafis lewat WebGPU. Hitungannya dibuat sama dengan server.py, jadi AMBANG di speaking.js tetap berlaku.
   Cadangan untuk perangkat tanpa WebGPU: Moonshine tiny dari Useful Sensors (lisensi MIT). Cadangan ini hanya menulis, tidak bisa menilai tiap kata. */
const LIBRARY = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.4.0/dist/transformers.min.js";
const BIG = { id: "onnx-community/whisper-small_timestamped", revision: "65caa70f294b46e1c33ff820aae6b16d048ab818", files: { "encoder_model_q4.onnx": 66178491, "decoder_model_merged_q4f16.onnx": 145778021 } };
const SMALL = { id: "onnx-community/moonshine-tiny-ONNX", bytes: 28e6 };
const RATE = 16000;
const FRAMES = 750; // panjang satu kali mendengar, 50 per detik. 15 detik sama telitinya dengan 30 detik dan dua kali lebih cepat. Tertanam di kerangka model, lihat buat-kerangka.py
const STORE = "speakflow-telinga-1", PIECE = 2e6;
const STAMP = "?v=2018cffd"; // tanda versi kerangka model, diisi bangun.py
let engine = null;

/** Kartu grafis yang sanggup menjalankan Whisper, atau null. */
async function gpu() {
  try {
    const a = navigator.gpu && await navigator.gpu.requestAdapter({ powerPreference: "high-performance" });
    return !!a && a.features.has("shader-f16") && a.limits.maxStorageBufferBindingSize >= 1.2e8;
  } catch { return false; }
}

// ---------- Unduhan ----------
/* Berkas besar diambil per potong dan tiap potong langsung disimpan di browser. Di internet yang lambat, sambungan bisa putus berkali-kali,
   jadi yang putus dilanjutkan dari letak terakhir, dan unduhan yang berhenti di tengah tinggal diteruskan besok. */
const nap = (ms) => new Promise((ok) => setTimeout(ok, ms));
const openBox = () => caches.open(STORE).catch(() => null);
const HOST = `https://huggingface.co/${BIG.id}/resolve/${BIG.revision}/`;

/** Mengambil sebagian berkas sampai lengkap. Macet 20 detik dianggap putus. Menyerah hanya kalau delapan kali berturut-turut tidak dapat apa-apa. */
async function pull(url, at, size, tell) {
  const b = new Uint8Array(size);
  for (let got = 0, poor = 0; got < size;) {
    const from = got, stop = new AbortController();
    let why = null, alarm = setTimeout(() => stop.abort(), 20000);
    try {
      const r = await fetch(url, { headers: { Range: `bytes=${at + got}-${at + size - 1}` }, signal: stop.signal });
      if (r.status !== 206) throw new Error(`unduhan ditolak (${r.status})`);
      const read = r.body.getReader();
      for (;;) {
        const { done, value } = await read.read();
        if (done) break;
        clearTimeout(alarm); alarm = setTimeout(() => stop.abort(), 20000);
        if (got + value.length > size) throw new Error("unduhan kelebihan");
        b.set(value, got); got += value.length; tell(value.length);
      }
    } catch (e) { why = e; } finally { clearTimeout(alarm); }
    if (got === size) break;
    poor = got > from ? 0 : poor + 1;
    if (poor >= 8) throw why || new Error("unduhan terputus");
    await nap(Math.min(15000, 500 * 2 ** poor));
  }
  return b;
}
const cuts = (url, size) => Array.from({ length: Math.ceil(size / PIECE) }, (_, i) => { const at = i * PIECE, n = Math.min(PIECE, size - at); return { url, at, n, key: `${url}?potong=${at}-${at + n}` }; });
const allCuts = () => Object.entries(BIG.files).flatMap(([f, size]) => cuts(`${HOST}onnx/${f}`, size));

/** Berkas kecil: diambil utuh, diulang kalau putus, lalu disimpan. */
async function keep(url, get = fetch) {
  const box = await openBox(), had = box && await box.match(url);
  if (had) return had;
  for (let turn = 0; ; turn++) {
    try {
      const r = await get(url);
      if (r.status !== 200) return r;
      const copy = new Response(await r.arrayBuffer(), { headers: { "content-type": r.headers.get("content-type") || "" } });
      if (box) await box.put(url, copy.clone()).catch(() => {});
      return copy;
    } catch (e) { if (turn >= 7) throw e; await nap(Math.min(15000, 500 * 2 ** turn)); }
  }
}

/** Berapa bagian model yang sudah tersimpan, dan potongan mana yang belum. */
async function stock(box) {
  const names = new Set((box ? await box.keys() : []).map((r) => r.url)), all = allCuts(), left = all.filter((c) => !names.has(new URL(c.key).href));
  return { left, all: all.reduce((a, c) => a + c.n, 0), need: left.reduce((a, c) => a + c.n, 0) };
}
/** Mengunduh saja, tanpa menyalakan apa pun. */
async function unduh(watch) {
  const box = await openBox();
  if (!box) throw new Error("Browser ini tidak mengizinkan penyimpanan. Tutup mode samaran, lalu coba lagi.");
  const { left, all, need } = await stock(box);
  let loaded = all - need;
  const tell = (n) => { loaded += n; watch(loaded / all); };
  tell(0);
  const lane = async () => {
    for (let c; (c = left.shift());) {
      const b = await pull(c.url, c.at, c.n, tell);
      try { await box.put(c.key, new Response(b)); } catch { left.length = 0; throw new Error("Penyimpanan laptopmu penuh. Kosongkan sedikit, lalu lanjutkan."); }
    }
  };
  await Promise.all([lane(), lane(), lane(), lane()]);
  const lib = await import(LIBRARY), { wasm, mjs } = lib.env.backends.onnx.wasm.wasmPaths;
  await Promise.all([wasm, mjs, ...["config.json", "generation_config.json", "preprocessor_config.json", "tokenizer.json", "tokenizer_config.json"].map((f) => HOST + f)].map((u) => keep(u)));
}

/** Membaca berkas besar yang sudah tersimpan sebagai aliran. Tidak pernah ditumpuk utuh di memori, karena tab di laptop yang memorinya sempit bisa mati. */
function flow(url, size, tell) {
  const list = cuts(url, size);
  let box;
  return new ReadableStream({
    async pull(out) {
      const c = list.shift();
      if (!c) return out.close();
      box = box || await openBox();
      const old = box && await box.match(c.key), b = old && new Uint8Array(await old.arrayBuffer());
      if (b && b.length === c.n) { tell(c.n); return out.enqueue(b); }
      const fresh = await pull(c.url, c.at, c.n, tell);
      if (box) await box.put(c.key, new Response(fresh)).catch(() => {});
      out.enqueue(fresh);
    }
  }, { highWaterMark: 0 });
}

/** Rekaman panjang dipotong di jeda paling sunyi, paling lama max detik per potong. */
function parts(audio, max) {
  const MAX = max * RATE, MIN = MAX / 2, WIN = 0.2 * RATE, out = [];
  let from = 0;
  while (audio.length - from > MAX) {
    let best = from + MAX, low = Infinity;
    for (let at = from + MIN; at + WIN <= from + MAX; at += WIN / 4) {
      let sum = 0;
      for (let i = at; i < at + WIN; i++) sum += audio[i] * audio[i];
      if (sum <= low) { low = sum; best = at + WIN / 2; }
    }
    out.push([from, audio.subarray(from, best)]);
    from = best;
  }
  out.push([from, audio.subarray(from)]);
  return out.filter(([, x]) => x.length > 0.1 * RATE);
}

// ---------- Whisper ----------
async function whisper(lib, watch) {
  const { WhisperForConditionalGeneration, AutoFeatureExtractor, AutoTokenizer, Tensor } = lib;
  const opt = { revision: BIG.revision }, all = Object.values(BIG.files).reduce((a, b) => a + b, 0), old = lib.env.fetch;
  let loaded = 0;
  lib.env.useBrowserCache = false; // disimpan sendiri di keep() dan unduh()
  lib.env.fetch = async (url, init) => {
    const u = String(url.url || url), key = Object.keys(BIG.files).find((k) => u.includes(k));
    if (key && u.endsWith(".onnx")) return old(new URL(key + STAMP, self.location.href)); // kerangkanya dari situs ini
    if (key) return new Response(flow(`${HOST}onnx/${key}`, BIG.files[key], (n) => { loaded += n; watch(loaded / all); }), { headers: { "content-length": String(BIG.files[key]) } });
    return keep(u, () => old(url, init));
  };
  const [model, listen, tok] = await Promise.all([
    WhisperForConditionalGeneration.from_pretrained(BIG.id, { ...opt, device: "webgpu", dtype: { encoder_model: "q4", decoder_model_merged: "q4f16" }, use_external_data_format: { encoder_model: 1, decoder_model_merged: 1 },
      session_options: { extra: { optimization: { disable_specified_optimizers: "ConstantFolding" } } } }), // langkah itu menyalin semua bobot ke memori tab, 280 MB, tanpa membuatnya lebih cepat
    AutoFeatureExtractor.from_pretrained(BIG.id, opt),
    AutoTokenizer.from_pretrained(BIG.id, opt)
  ]);
  const conf = model.generation_config, EOT = conf.eos_token_id, SOT = conf.decoder_start_token_id, PREV = conf.prev_sot_token_id, NOTS = conf.no_timestamps_token_id, SILENT = NOTS - 1;
  const LANG = { en: conf.lang_to_id["<|en|>"], id: conf.lang_to_id["<|id|>"] }, WRITE = conf.task_to_id.transcribe;
  const mute = new Set(conf.suppress_tokens), dumb = new Set(conf.begin_suppress_tokens);
  const heads = conf.alignment_heads;

  // Peta perhatian hanya dibutuhkan saat mencari waktu kata. Kalau diambil di setiap langkah, menulisnya jauh lebih lambat.
  const dec = model.sessions.decoder_model_merged, run = dec.run.bind(dec), plain = dec.outputNames.filter((n) => !/attentions/.test(n));
  let maps = false;
  dec.run = (feeds, o) => (maps ? run(feeds, o) : run(feeds, plain, o));

  const ids = (t) => tok.encode(t, { add_special_tokens: false });
  const text = (l) => tok.decode(l, { skip_special_tokens: true, clean_up_tokenization_spaces: false });
  const row = (l) => new Tensor("int64", BigInt64Array.from(l, BigInt), [1, l.length]);
  /** Logit satu posisi sebagai angka biasa. */
  const numbers = async (logits) => { const t = logits.type === "float32" ? logits : logits.to("float32"); return { data: t.data, wide: logits.dims[2] }; };
  /** Peluang logaritmik (log softmax) kata ke-pick di satu posisi, hanya di antara `limit` kata pertama. */
  const chance = (data, at, limit, picks) => {
    let top = -Infinity, sum = 0;
    for (let i = 0; i < limit; i++) if (data[at + i] > top) top = data[at + i];
    for (let i = 0; i < limit; i++) sum += Math.exp(data[at + i] - top);
    const base = top + Math.log(sum);
    return picks.map((p) => data[at + p] - base);
  };

  async function look(audio) {
    const { input_features } = await listen(audio, { max_length: FRAMES * 320 });
    const out = await model.sessions.model.run({ input_features: input_features.ort_tensor });
    return new Tensor(Object.values(out)[0]);
  }
  async function forward(seen, l, past) { return model.forward({ encoder_outputs: seen, decoder_input_ids: row(l), past_key_values: past }); }
  const free = (out) => { for (const v of Object.values(out)) if (v.location === "gpu-buffer") v.dispose(); };
  const drop = async (cache) => { if (cache) await cache.dispose(); };

  /** Menulis bebas, satu kepingan kata paling mungkin setiap langkah. guess: kalimat yang diminta. Selama ucapannya sama dengan tebakan, semuanya selesai dalam satu langkah, dengan hasil yang persis sama. */
  async function write(seen, lang, name, sec, guess = null) {
    const hint = lang === "id" ? `${name} sedang mengobrol.` : `${name} is studying English in Pare, Kediri, and is talking with Alex. How do I say kangen in English? What is capek in English?`;
    const head = [...(guess ? [] : [PREV, ...ids(` ${hint}`)]), SOT, LANG[lang], WRITE, NOTS], got = [], most = Math.min(200, Math.ceil(sec * 7) + 12);
    let sum = 0, silent = 0, state = { is: true }, feed = head, out, n = 0;
    const next = (data, at) => {
      let best = EOT, high = -Infinity;
      for (let i = 0; i <= EOT; i++) if (data[at + i] > high && !mute.has(i) && !(dumb.has(i) && !got.length)) { high = data[at + i]; best = i; }
      sum += chance(data, at, EOT + 1, [best])[0];
      return best;
    };
    // Setelah kata yang berbeda, sisa tebakannya disambung lagi. Baru kalau dua kali meleset, ditulis satu per satu.
    for (let rest = guess, poor = 0; rest && poor < 2;) {
      const { data, wide } = await numbers((out = await forward(seen, [...head, ...got, ...rest], null)).logits), from = head.length - 1 + got.length;
      if (!got.length) silent = Math.exp(chance(data, 0, wide, [SILENT])[0]);
      free(out);
      let best = 0, i = 0;
      do { best = next(data, wide * (from + i)); if (best !== EOT) got.push(best); i++; } while (best !== EOT && best === rest[i - 1]);
      if (best === EOT || got.length >= most) return { ids: got, text: text(got).trim(), sure: sum / (got.length + 1), silent };
      const skip = rest.slice(i - 1, i + 5).indexOf(best); // katanya terlewat, atau diganti kata lain
      rest = rest.slice(skip >= 0 ? i + skip : i);
      poor = i < 2 ? poor + 1 : 0;
      feed = [...head, ...got];
    }
    for (;;) {
      out = await forward(seen, feed, state.past_key_values);
      const { data, wide } = await numbers(out.logits);
      if (!got.length) silent = Math.exp(chance(data, wide * (head.length - 4), wide, [SILENT])[0]);
      const best = next(data, data.length - wide);
      state = model._update_model_kwargs_for_generation({ generated_input_ids: [[BigInt(best)]], outputs: out, model_inputs: state, is_encoder_decoder: true });
      if (best === EOT) break;
      got.push(best);
      n = got.length;
      // Bunyi bising kadang membuatnya mengulang-ulang satu kata.
      if (n >= most || (n > 11 && [1, 2, 3].some((k) => got.slice(-4 * k).every((x, i, l) => x === l[i % k])))) break;
      feed = [best];
    }
    await drop(state.past_key_values);
    return { ids: got, text: text(got).trim(), sure: sum / (got.length + 1), silent };
  }

  /** Rekaman dicocokkan dengan tulisan yang sudah diketahui: peluang tiap kepingan kata, dan kapan diucapkan kalau times diminta. */
  async function weigh(seen, l, lang, sec, times = false) {
    const head = [SOT, LANG[lang], WRITE, NOTS], all = [...head, ...l, EOT];
    maps = times;
    let out;
    try { out = await forward(seen, all, null); } finally { maps = false; }
    const { data, wide } = await numbers(out.logits);
    const p = l.map((id, i) => chance(data, wide * (head.length - 1 + i), EOT, [id])[0]);
    let when = null;
    if (times && l.length) {
      const cross = []; for (let i = 0; i < model.config.decoder_layers; i++) cross.push(out[`cross_attentions.${i}`]);
      const t = model._extract_token_timestamps({ cross_attentions: [cross], sequences: row([...all, EOT]) }, heads, Math.min(FRAMES, Math.ceil(sec * 50)), 0.02, head.length - 1);
      when = [...t[0].data].slice(head.length - 1); // awal tiap kepingan, lalu akhir yang terakhir
    }
    free(out);
    return { p, when };
  }
  /** Kepingan digabung menjadi kata: [kata, nomor kepingan pertama, sesudah terakhir]. */
  const join = (l) => {
    const out = [];
    l.forEach((id, i) => { const t = tok.decode([id], { clean_up_tokenization_spaces: false }); if (!out.length || /^\s/.test(t)) out.push([t, i, i + 1]); else { const w = out[out.length - 1]; w[0] += t; w[2] = i + 1; } });
    return out.map(([w, a, b]) => [text(l.slice(a, b)).trim() || w.trim(), a, b]).filter(([w]) => w);
  };
  const inside = (id) => /[\p{L}\p{N}]/u.test(text([id]));

  async function judge(seen, sentence, sec) {
    const words = sentence.split(/\s+/).filter(Boolean).map((w) => [w, ids(` ${w}`)]), l = words.flatMap(([, x]) => x);
    const { p } = await weigh(seen, l, "en", sec);
    let at = 0;
    return { sum: p.reduce((a, b) => a + Math.max(b, Math.log(1e-9)), 0), words: words.map(([w, x]) => { const mine = x.map((id, i) => [id, p[at + i]]).filter(([id]) => inside(id)); at += x.length; return [w, +Math.exp(mine.length ? Math.min(...mine.map((q) => q[1])) : 0).toFixed(3)]; }) };
  }

  const FAKE = /^\W*(thank(s| you)( so much)? for watching|please subscribe|terima kasih (telah|sudah) menonton)\W*$/i;
  const clean = (r) => (!r.text || (r.silent > 0.7 && r.sure < -0.9) || FAKE.test(r.text) ? { ...r, ids: [], text: "", sure: -9 } : r);

  return {
    grade: true,
    /** o: {lang, name, text, other, live}. text: kalimat yang diminta, other: bentuk salahnya, live: masih diucapkan, cukup kejelasan tiap kata.
        Hasil: {text, lang, words, d, whole}. whole: ucapannya persis kalimat yang diminta dan semua katanya jelas. */
    async hear(audio, o) {
      const sec = audio.length / RATE, t0 = performance.now(), seen = await look(audio), t1 = performance.now();
      const res = { text: "", lang: "en", words: [], d: 0, whole: false };
      if (o.text) {
        const a = await judge(seen, o.text, sec);
        res.words = a.words;
        if (!o.live) {
          const w = clean(await write(seen, "en", o.name, sec, ids(` ${o.text}`))), flat = (t) => t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
          res.text = w.text;
          res.whole = flat(w.text) === flat(o.text) && a.words.every((x) => x[1] >= 0.6);
          if (o.other) res.d = +(a.sum - (await judge(seen, o.other, sec)).sum).toFixed(2);
        }
      } else {
        let tries = [o.lang === "id" ? "id" : "en"];
        if (o.lang === "auto" && sec > 0.9) {
          const out = await forward(seen, [SOT], null), { data } = await numbers(out.logits), l = Object.values(conf.lang_to_id);
          const top = Math.max(...l.map((i) => data[i])), sum = l.reduce((a, i) => a + Math.exp(data[i] - top), 0);
          free(out);
          if (Math.exp(data[LANG.en] - top) / sum < 0.5) tries = ["en", "id"]; // logat Indonesia sering dikira bahasa Indonesia, jadi keduanya ditulis lalu dipilih yang paling yakin
        }
        const all = [];
        for (const k of tries) all.push({ lang: k, ...clean(await write(seen, k, o.name || "Dina", sec)) });
        const best = all.sort((a, b) => b.sure - a.sure)[0];
        res.text = best.text; res.lang = best.lang;
        if (best.ids.length) {
          const { p, when } = await weigh(seen, best.ids, best.lang, sec, true);
          res.words = join(best.ids).map(([w, a, b]) => [w, +(p.slice(a, b).reduce((s, x) => s + Math.exp(x), 0) / (b - a)).toFixed(2), +when[a].toFixed(2), +when[b].toFixed(2)]);
        }
      }
      if (seen.location === "gpu-buffer") seen.dispose();
      res.ms = [t1 - t0, performance.now() - t1].map(Math.round);
      return res;
    }
  };
}

// ---------- Moonshine ----------
async function moonshine(lib, watch) {
  const old = lib.env.fetch;
  let loaded = 0;
  lib.env.fetch = async (url, init) => { // modelnya tahan putus juga. Setelah itu disimpan oleh pustakanya sendiri
    const u = String(url.url || url);
    if (!u.endsWith(".onnx")) return old(url, init);
    const size = +((await fetch(u, { headers: { Range: "bytes=0-0" } })).headers.get("content-range") || "").split("/")[1];
    return size ? new Response(await pull(u, 0, size, (n) => { loaded += n; watch(Math.min(0.99, loaded / SMALL.bytes)); }), { headers: { "content-length": String(size) } }) : old(url, init);
  };
  const pipe = await lib.pipeline("automatic-speech-recognition", SMALL.id, {
    device: "wasm", dtype: "q8"
  });
  return {
    grade: false,
    async hear(audio) {
      const t0 = performance.now(), texts = [];
      for (const [, part] of parts(audio, 10)) { // lebih panjang dari ini memorinya melonjak dan tabnya bisa mati
        // Bawaan pustakanya 6 potong kata per detik dibulatkan ke bawah, jadi ujung kalimat pendek bisa terpotong.
        const out = await pipe(part, { max_new_tokens: Math.ceil(part.length / RATE * 7) + 6 });
        texts.push(String(out.text || "").trim());
      }
      return { text: texts.filter((x) => x && !/^[\[(].*[\])]$/.test(x)).join(" "), lang: "en", words: [], d: 0, ms: [Math.round(performance.now() - t0)] };
    }
  };
}

let line = Promise.resolve();
async function tulis(data) {
  try {
    const a = data.audio;
    let top = 0;
    for (const x of a) top = Math.max(top, Math.abs(x));
    if (top > 0.002) { const up = Math.min(12, 0.7 / top); for (let i = 0; i < a.length; i++) a[i] *= up; } // suara pelan dikeraskan
    self.postMessage({ type: "teks", id: data.id, ...(await engine.hear(a, data)) });
  } catch (e) { console.error(e); self.postMessage({ type: "teks", id: data.id, error: String(e && e.message || e) }); }
}

/** Kabar kemajuan paling sering lima kali per detik. */
let told = 0;
const progress = (part) => { const now = Date.now(); if (part < 1 && now - told < 200) return; told = now; self.postMessage({ type: "maju", part: Math.min(1, Math.max(0, part)) }); };

self.onmessage = async ({ data }) => {
  if (data.type === "unduh") {
    try { await unduh(progress); self.postMessage({ type: "lengkap" }); }
    catch (e) { console.error(e); self.postMessage({ type: "gagal", message: /^(Browser|Penyimpanan)/.test(e.message) ? e.message : "Internetnya terputus. Yang sudah terunduh tersimpan, jadi tinggal dilanjutkan." }); }
    return;
  }
  if (data.type === "muat") {
    try {
      const big = !data.small && await gpu();
      if (big) { // browser boleh membuang simpanannya. Jangan mengunduh ratusan MB lagi tanpa izin
        const { need, all } = await stock(await openBox());
        if (need) return void self.postMessage({ type: "gagal", message: "Sebagian pengenal suara terhapus dari browser. Unduh lagi yang kurang.", part: 1 - need / all });
      }
      // Dimuat di sini, bukan di baris pertama: impor di baris pertama ikut aturan keamanan halaman dan ditolak.
      const lib = await import(LIBRARY);
      lib.env.allowLocalModels = false;
      engine = await (big ? whisper : moonshine)(lib, progress);
      await engine.hear(new Float32Array(RATE), { lang: "en" }); // pemanasan, supaya ucapan pertama tidak lambat
      self.postMessage({ type: "siap", grade: engine.grade });
    } catch (e) {
      console.error(e);
      self.postMessage({ type: "gagal", message: "Pengenal suara belum berhasil disiapkan.", detail: String(e && e.message || e) });
    }
    return;
  }
  if (data.type === "tulis") line = line.then(() => tulis(data)); // satu per satu
};
