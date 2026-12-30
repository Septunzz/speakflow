/* Telinga dan suara Alex untuk versi web. Bentuknya sama dengan ears.js (versi laptop), jadi halaman lain tidak perlu tahu bedanya.
   Suara: rekaman yang sudah dibuat sebelumnya (folder suara). Yang tidak ada rekamannya dibacakan suara browser.
   Telinga: pengenal suara browser, atau pengenal suara sendiri (telinga.js) yang diunduh sekali dan berjalan di perangkat ini.
   Yang sendiri ada dua: teliti (Whisper small, butuh kartu grafis) yang menilai tiap kata, dan ringan (Moonshine tiny) yang hanya menulis. */
const Ears = (() => {
  "use strict";
  const RATE = 16000;
  const TEMPO = 0.9;    // tempo rekaman, sama dengan rekam.py
  const MB = { teliti: 215, ringan: 34 }; // ukuran unduhan
  const WINDOW = 14.5 * RATE;             // ucapan terpanjang yang bisa ditulis sekaligus
  const status = { stt: "", llm: "", tts: "siap", device: "", online: true };
  const watchers = [];
  const ua = navigator.userAgent;
  const Native = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  // Opera, Brave, dan lainnya punya nama fiturnya tetapi layanannya tidak ada.
  const nativeMaybe = !!Native && !/OPR\/|OPT\/|Vivaldi|YaBrowser/.test(ua) && !navigator.brave;
  let nativeWorks = nativeMaybe && recall("speakflow_telinga") !== "sendiri";
  const ownWorks = !!(window.Worker && window.AudioWorkletNode && navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  const inApp = (ua.match(/Instagram|FBAN|FBAV|TikTok|musical_ly|BytedanceWebview|Line\//) || [])[0];
  let userName = () => "";

  function recall(k) { try { return localStorage.getItem(k); } catch { return null; } }
  function remember(k, v) { try { localStorage.setItem(k, v); } catch { /* mode samaran */ } }

  async function refresh() {
    status.stt = inApp ? "Halaman ini terbuka di dalam aplikasi lain, jadi mikrofonnya bisa macet. Buka lewat Chrome atau Safari supaya bisa bicara dengan Alex."
      : nativeWorks || ownWorks ? "" : "Browser ini tidak bisa memakai mikrofon. Semua latihan tetap jalan, jawabannya diketik.";
    watchers.forEach((f) => f(status));
    return status;
  }
  /** Rekaman selalu siap. Telinga dan otak di laptop tidak ada di versi web. */
  const ready = (k) => k === "tts";

  // ---------- Mikrofon ----------
  const mic = { stream: null, ctx: null, sinks: new Set(), idle: null, opening: null };

  function closeMic() {
    if (mic.stream) mic.stream.getTracks().forEach((t) => t.stop());
    if (mic.ctx) mic.ctx.close();
    mic.stream = mic.ctx = null;
  }

  /** Mengubah laju sampel mikrofon ke 16 kHz sambil berjalan. Nada yang terlalu tinggi disaring dulu supaya tidak berubah menjadi desis. */
  function toRate(from) {
    const step = from / RATE;
    if (step === 1) return (d) => d;
    const cut = Math.min(1, 1 / step) * 0.94, half = Math.ceil(16 / cut), FINE = 64;
    const bell = Float32Array.from({ length: half * FINE + 2 }, (_, i) => { const x = i / FINE, a = Math.PI * x * cut; return (x ? Math.sin(a) / a : 1) * cut * (0.5 + 0.5 * Math.cos(Math.PI * Math.min(1, x / half))); });
    let kept = new Float32Array(half), at = half;
    return (d) => {
      const all = new Float32Array(kept.length + d.length);
      all.set(kept); all.set(d, kept.length);
      const out = [];
      for (; at + half < all.length; at += step) {
        let sum = 0;
        for (let k = Math.ceil(at - half); k <= at + half; k++) sum += all[k] * bell[Math.round(Math.abs(k - at) * FINE)];
        out.push(sum);
      }
      const cutAt = Math.max(0, Math.floor(at) - half);
      kept = all.slice(cutAt); at -= cutAt;
      return Float32Array.from(out);
    };
  }

  async function openMic() {
    clearTimeout(mic.idle);
    if (mic.stream && mic.stream.active) return;
    if (mic.opening) return mic.opening;
    mic.opening = (async () => {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      // Firefox menolak menyambungkan mikrofon ke konteks yang laju sampelnya berbeda, jadi sampelnya diubah sendiri di toRate().
      const ctx = new AudioContext(), change = toRate(ctx.sampleRate);
      const code = "registerProcessor('rekam',class extends AudioWorkletProcessor{constructor(){super();this.b=[];this.n=0}process(i){const c=i[0][0];if(c){this.b.push(c.slice());this.n+=c.length;if(this.n>=1024){const o=new Float32Array(this.n);let p=0;for(const x of this.b){o.set(x,p);p+=x.length}this.port.postMessage(o,[o.buffer]);this.b=[];this.n=0}}return true}})";
      const url = URL.createObjectURL(new Blob([code], { type: "text/javascript" }));
      await ctx.audioWorklet.addModule(url);
      URL.revokeObjectURL(url);
      const node = new AudioWorkletNode(ctx, "rekam");
      node.port.onmessage = (e) => { const d = change(e.data); mic.sinks.forEach((f) => f(d)); };
      ctx.createMediaStreamSource(stream).connect(node);
      node.connect(ctx.destination); // tidak mengeluarkan suara, hanya supaya tetap berjalan
      await ctx.resume();
      mic.stream = stream;
      mic.ctx = ctx;
    })();
    try { await mic.opening; } finally { mic.opening = null; }
  }

  function restMic() {
    clearTimeout(mic.idle);
    mic.idle = setTimeout(() => { if (!mic.sinks.size) closeMic(); }, 20000);
  }
  const micError = (e) => (e.name === "NotAllowedError" ? "not-allowed" : e.name === "NotFoundError" ? "audio-capture" : "mic-busy");

  /** Satu rekaman 16 kHz yang tahu kapan ada orang bicara. Semua letaknya dalam sampel. */
  class Tape {
    constructor(onlevel) {
      this.onlevel = onlevel;
      this.all = new Float32Array(RATE * 20);
      this.length = this.first = this.last = this.at = this.hot = 0;
      this.odds = [];   // peluang ucapan tiap 512 sampel
      this.runs = [];   // [awal, akhir] setiap ucapan yang menyambung
      this.hear = Dengar.ready ? Dengar.listener() : null;
      this.peak = 0.05;
      this.floor = 0.004;
      this.sink = (d) => this.feed(d);
    }
    feed(d) {
      if (this.length + d.length > this.all.length) { const more = new Float32Array(this.all.length * 2); more.set(this.all); this.all = more; }
      this.all.set(d, this.length);
      this.length += d.length;
      let top = 0;
      for (const x of d) top = Math.max(top, Math.abs(x));
      this.peak = Math.max(top, this.peak * 0.998, 0.02);
      if (this.onlevel) this.onlevel(top);
      for (; this.length - this.at >= Dengar.SIZE; this.at += Dengar.SIZE) this.judge(this.all.slice(this.at, this.at + Dengar.SIZE));
    }
    judge(frame) {
      let p;
      if (this.hear) { const up = Math.min(12, 0.7 / this.peak); for (let i = 0; i < frame.length; i++) frame[i] *= up; p = this.hear(frame); } // suara pelan dikeraskan dulu
      else { // pendeteksinya gagal dimuat: menebak dari kerasnya suara
        let sum = 0;
        for (const x of frame) sum += x * x;
        const loud = Math.sqrt(sum / frame.length);
        p = loud > Math.max(0.006, this.floor * 3) ? 1 : 0;
        this.floor = p ? Math.min(0.03, this.floor * 1.003) : this.floor * 0.9 + loud * 0.1;
      }
      this.odds.push(p);
      const end = this.at + frame.length;
      if (p > 0.5) this.hot += 1; else if (p < 0.35) this.hot = 0;
      if (this.hot >= 3) {
        const run = this.runs[this.runs.length - 1], begin = Math.max(0, end - this.hot * frame.length);
        if (run && begin - run[1] < RATE * 0.25) run[1] = end; else this.runs.push([begin, end]);
        if (!this.first) this.first = Math.max(1, begin);
        this.last = end;
      }
    }
    /** Sudah diam berapa detik sejak ucapan terakhir. */
    get silent() { return (this.length - this.last) / RATE; }
    /** Awal ucapan pertama sesudah letak itu, sedikit dimajukan supaya bunyi pertamanya utuh. -1 kalau tidak ada. */
    since(from) { const run = this.runs.find((r) => r[1] > from + RATE * 0.05); return run ? Math.max(from, run[0] - RATE * 0.25) : -1; }
    /** Titik paling sepi di antara dua letak, tempat memotong yang paling aman. */
    quietest(a, b) {
      let best = b, low = Infinity;
      for (let i = Math.ceil(a / Dengar.SIZE); (i + 3) * Dengar.SIZE <= b; i++) { const s = this.odds[i] + this.odds[i + 1] + this.odds[i + 2]; if (s <= low) { low = s; best = (i + 1.5) * Dengar.SIZE; } }
      return Math.round(best);
    }
  }

  // ---------- Pengenal suara sendiri ----------
  const own = { worker: null, ready: false, grade: false, loading: null, declined: false, jobs: new Map(), id: 0, strong: null };
  /** Whisper butuh kartu grafis yang bisa dipakai browser. Syaratnya sama dengan di telinga.js. */
  const strong = own.strong = (async () => {
    if (/Android|iPhone|iPad|Mobile/.test(ua) || (navigator.deviceMemory || 8) < 8) return false; // butuh sekitar 1,5 GB memori, terlalu berat untuk HP
    try { const a = navigator.gpu && await navigator.gpu.requestAdapter({ powerPreference: "high-performance" }); return !!a && a.features.has("shader-f16") && a.limits.maxStorageBufferBindingSize >= 1.2e8; } catch { return false; }
  })();
  /** Kalau tabnya dua kali mati saat menyalakan yang teliti, memorinya tidak cukup, jadi dipakai yang ringan. */
  const fell = () => +recall("speakflow_telinga_mati") || 0;
  const kindOf = async () => (recall("speakflow_telinga_pilih") !== "ringan" && fell() < 2 && await strong ? "teliti" : "ringan");
  /** Yang sudah selesai diunduh ke browser ini. "ya" dari versi lama berarti yang ringan. */
  const owned = () => (recall("speakflow_telinga_ada") || "").replace("ya", "ringan").split(",").filter(Boolean);
  const holds = (k) => owned().includes(k);
  const setOwned = (k, v = true) => remember("speakflow_telinga_ada", [...owned().filter((x) => x !== k), ...(v ? [k] : [])].join(","));
  /** kind: yang paling cocok untuk perangkat ini. use(): yang bisa dipakai sekarang, atau "" kalau belum ada. Selama yang teliti diunduh, yang ringan tetap dipakai. */
  let kind = "ringan", starting = false, able = false;
  const use = () => (holds(kind) ? kind : holds("ringan") && down.part > 0 ? "ringan" : "");
  const downloaded = () => own.ready || (!!own.loading && holds(own.kind)) || !!use();
  const notify = () => watchers.forEach((f) => f(status));
  addEventListener("pagehide", () => { if (starting) { starting = false; remember("speakflow_telinga_mati", String(Math.max(0, fell() - 1))); } }); // ditutup biasa, bukan mati

  /** Unduhan yang teliti, di latar. part tersimpan, jadi kunjungan berikutnya tinggal melanjutkan. */
  const down = { worker: null, job: null, part: +recall("speakflow_telinga_maju") || 0, tell: null };
  function fetchBig() {
    if (down.job) return down.job;
    remember("speakflow_telinga_jeda", "");
    if (window.chrome && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); // supaya tidak dibuang browser saat penyimpanan menipis
    down.part = Math.max(0.001, down.part);
    const w = down.worker = new Worker("telinga.js?v=d242a0a2", { type: "module" });
    const mark = (part) => { const was = Math.floor(down.part * 100); down.part = part; if (Math.floor(part * 100) !== was) { remember("speakflow_telinga_maju", part.toFixed(3)); notify(); } if (down.tell) down.tell(part); };
    down.job = new Promise((ok, bad) => {
      w.onerror = () => bad(new Error("Pengenal suara tidak bisa diunduh di browser ini."));
      w.onmessage = ({ data }) => {
        if (data.type === "maju") mark(Math.max(0.001, data.part));
        else if (data.type === "gagal") bad(new Error(data.message));
        else if (data.type === "lengkap") {
          setOwned("teliti"); down.part = 0; remember("speakflow_telinga_maju", "");
          if (nativeWorks) { nativeWorks = false; remember("speakflow_telinga", "sendiri"); } // diunduh karena user memintanya
          ok();
        }
      };
      w.postMessage({ type: "unduh" });
    });
    down.job.then(() => { stopDown(); if (own.worker) warm(); }, () => stopDown());
    notify();
    return down.job;
  }
  function stopDown() { if (down.worker) down.worker.terminate(); down.worker = down.job = null; notify(); }
  function pause() { remember("speakflow_telinga_jeda", "1"); stopDown(); }
  /** Meneruskan unduhan yang belum selesai, kecuali user sendiri yang menjedanya. */
  const resume = () => { if (down.part > 0 && !down.job && !holds("teliti") && recall("speakflow_telinga_jeda") !== "1" && ownWorks) fetchBig().catch(() => {}); };
  addEventListener("online", () => { if (down.part > 0) resume(); });
  strong.then(async (v) => { able = v; kind = await kindOf(); notify(); });

  function drop() { clearTimeout(own.idle); if (own.worker) own.worker.terminate(); own.worker = own.loading = null; own.ready = own.grade = false; }
  /** Menyalakan pengenal suara yang sudah ada. k diisi "ringan" hanya setelah user setuju mengunduhnya. */
  function load(k = use(), onProgress) {
    if (own.loading && own.kind !== k && k && !own.jobs.size && !mic.sinks.size) drop();
    own.onProgress = onProgress || own.onProgress;
    if (own.loading) return own.loading;
    if (!k) return Promise.reject(new Error("Pengenal suara belum diunduh."));
    own.kind = k;
    if (k === "teliti") { starting = true; remember("speakflow_telinga_mati", String(fell() + 1)); } // dihapus lagi begitu siap. Kalau tabnya mati di sini, catatannya tertinggal
    const calm = () => { if (k === "teliti" && starting) { starting = false; remember("speakflow_telinga_mati", "0"); } };
    const job = own.loading = new Promise((ok, bad) => {
      const w = own.worker = new Worker("telinga.js?v=d242a0a2", { type: "module" });
      w.onerror = () => bad(new Error("Pengenal suara tidak bisa dijalankan di browser ini."));
      w.onmessage = ({ data }) => {
        if (data.type === "maju") { if (own.onProgress) own.onProgress(data.part); }
        else if (data.type === "siap") { calm(); own.ready = true; own.grade = !!data.grade; setOwned(k); rest(); ok(); notify(); }
        else if (data.type === "gagal") { if (data.part !== undefined) { setOwned("teliti", false); down.part = Math.max(0.001, data.part); remember("speakflow_telinga_maju", down.part.toFixed(3)); } bad(new Error(data.message)); }
        else if (data.type === "teks") { const one = own.jobs.get(data.id); own.jobs.delete(data.id); if (one) data.error ? one.bad(new Error(data.error)) : one.ok(data); }
      };
      w.postMessage({ type: "muat", small: k === "ringan" });
    });
    job.catch(() => { calm(); if (own.loading === job) drop(); notify(); });
    return job;
  }
  /** Lama tidak dipakai: dimatikan supaya memorinya kembali. Nanti dinyalakan lagi dari yang sudah tersimpan, tanpa mengunduh. */
  function rest() {
    clearTimeout(own.idle);
    own.idle = setTimeout(() => {
      if (own.jobs.size || mic.sinks.size) return rest();
      drop();
    }, 6 * 60000);
  }
  /** Dinyalakan lebih awal, supaya latihan pertama tidak menunggu. */
  function warm() { if (ownWorks) strong.then(kindOf).then((k) => { kind = k; resume(); if (nativeWorks || !use()) return; Dengar.load().catch(() => {}); load().catch(() => {}); }); }

  /** o: {lang, text, other, live}. Hasil: {text, lang, words, d} */
  async function write(audio, o = {}) {
    await (own.loading || load());
    rest();
    return new Promise((ok, bad) => { const id = ++own.id; own.jobs.set(id, { ok, bad }); own.worker.postMessage({ type: "tulis", id, audio, name: userName() || "Dina", ...o }, [audio.buffer]); });
  }

  /** Lembar izin mengunduh. Kuota orang tidak boleh terpakai diam-diam. want: dibuka sendiri oleh user dari halaman Speaking. */
  function offer(want = false) {
    if (!ownWorks || ((nativeWorks || own.ready) && !want)) return false;
    if (document.getElementById("earsSheet")) return true;
    const before = document.activeElement;
    const s = document.createElement("div");
    s.id = "earsSheet";
    s.className = "ln-sheet ears-sheet";
    s.setAttribute("role", "dialog");
    s.setAttribute("aria-modal", "true");
    s.setAttribute("aria-labelledby", "earsTitle");
    s.innerHTML = `<div class="ln-sheet-in"><h3 id="earsTitle">Siapkan pengenal suara</h3>
      <p id="earsText"></p>
      <p class="note" id="earsNote"></p>
      <div class="progress-track hidden" id="earsTrack"><div class="progress-fill" id="earsFill" style="width:0%"></div></div>
      <div class="ln-sheet-row"><button class="btn btn-primary" id="earsYes">Unduh</button><button class="btn btn-ghost" id="earsNo"></button></div>
      <button class="link-btn hidden" id="earsLite"></button></div>`;
    document.body.append(s);
    const $ = (id) => document.getElementById(id);
    const here = () => s.isConnected;
    const close = () => { down.tell = null; s.remove(); if (before && before.isConnected) before.focus(); };
    const HOME = "Suaramu diolah di perangkat ini dan tidak dikirim ke mana pun.";
    const WORSE = "Tulisannya lebih sering salah dan katanya tidak dinilai.";
    const bar = (part, note) => { if (!here()) return; $("earsTrack").classList.remove("hidden"); $("earsFill").style.width = `${Math.round(part * 100)}%`; $("earsNote").textContent = note; };
    const explain = () => {
      const big = kind === "teliti", part = Math.floor(down.part * 100);
      $("earsText").textContent = big ? `Supaya Alex bisa mendengarmu dan menilai tiap katamu, unduh dulu sekitar ${MB.teliti} MB, sekali saja. ${HOME}` : `Browser ini belum punya pengenal suara. Supaya Alex bisa mendengarmu, unduh dulu sekitar ${MB.ringan} MB, sekali saja. ${HOME}`;
      $("earsNote").textContent = big ? (part ? `Sudah terunduh ${part}%, tinggal dilanjutkan.` : "Pakai Wi-Fi kalau bisa. Kalau internet putus, unduhannya lanjut dari yang terakhir.") : "Kalau tidak mau mengunduh, buka SpeakFlow di Chrome atau Edge, atau ketik saja jawabannya.";
      $("earsYes").textContent = big && part ? "Lanjutkan" : "Unduh";
      $("earsYes").disabled = false;
      $("earsYes").classList.remove("hidden");
      $("earsNo").textContent = want ? "Batal" : "Ketik saja";
      $("earsLite").textContent = holds("ringan") ? `Tetap pakai yang ringan, tanpa mengunduh lagi. ${WORSE}` : `Kuota terbatas? Pakai yang ringan, ${MB.ringan} MB. ${WORSE}`;
      $("earsLite").classList.toggle("hidden", !big || want);
    };
    /** Selagi mengunduh, lembarnya boleh ditutup. */
    const busy = () => {
      $("earsYes").disabled = true;
      $("earsYes").classList.add("hidden");
      $("earsNo").textContent = "Tutup, lanjut di latar";
      const wait = kind === "teliti" && down.job && !holds("ringan");
      $("earsLite").textContent = `Sambil menunggu, pakai yang ringan dulu, ${MB.ringan} MB. ${WORSE}`;
      $("earsLite").classList.toggle("hidden", !wait);
    };
    const light = (part) => bar(part, part < 0.995 ? `Mengunduh ${Math.round(part * 100)}% dari ${MB.ringan} MB` : "Menyalakan pengenal suara...");
    const heavy = (part) => bar(part, `Mengunduh ${Math.floor(part * 100)}% dari ${MB.teliti} MB`);
    const done = () => {
      own.declined = false;
      refresh();
      if (!here()) return;
      $("earsText").textContent = "Pengenal suara sudah siap. Tekan tombol bicara, lalu ucapkan jawabanmu.";
      $("earsNote").textContent = "";
      ["earsTrack", "earsNo", "earsLite"].forEach((id) => $(id).classList.add("hidden"));
      $("earsYes").classList.remove("hidden");
      $("earsYes").textContent = "Mengerti";
      $("earsYes").dataset.done = "1";
      $("earsYes").disabled = false;
      $("earsYes").focus();
    };
    const failed = (e) => {
      if (!here()) return;
      explain();
      $("earsNote").textContent = `${e.message}${/internet|lanjut|Unduh/i.test(e.message) ? "" : " Cek internetmu, lalu coba lagi."}`;
      if (!down.part) $("earsYes").textContent = "Coba lagi";
    };
    const go = async (k) => {
      own.declined = false;
      Dengar.load().catch(() => {});
      try {
        if (k === "teliti") {
          remember("speakflow_telinga_pilih", "");
          const job = fetchBig();
          down.tell = heavy; heavy(down.part); busy();
          await job;
          if (!here()) return; // dinyalakan nanti, saat latihan bicara dibuka
          $("earsLite").classList.add("hidden");
          await load("teliti", (part) => bar(1, `Menyalakan pengenal suara, kira-kira setengah menit...${part < 1 ? "" : " Hampir selesai."}`));
        } else { down.tell = null; const job = load("ringan", light); light(0); busy(); await job; }
        done();
      } catch (e) { failed(e); }
    };
    explain();
    if (down.job) go("teliti");
    else if (own.loading && !holds(own.kind)) go("ringan"); // yang ringan sedang diunduh
    else strong.then(async (can) => { kind = want && can && fell() < 2 ? "teliti" : await kindOf(); if (here() && !$("earsYes").disabled) explain(); });
    $("earsNo").addEventListener("click", () => { if (!want && !own.loading && !down.job) own.declined = !own.ready; close(); refresh(); });
    $("earsLite").addEventListener("click", () => {
      if (!down.job) { remember("speakflow_telinga_pilih", "ringan"); kind = "ringan"; }
      go("ringan");
    });
    $("earsYes").addEventListener("click", () => ($("earsYes").dataset.done ? close() : go(kind)));
    s.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.key === "Escape") { $("earsNo").click(); return; }
      if (e.key !== "Tab") return;
      const all = [...s.querySelectorAll("button:not(:disabled):not(.hidden)")];
      const at = all.indexOf(document.activeElement);
      e.preventDefault();
      all[(at + (e.shiftKey ? -1 : 1) + all.length) % all.length].focus();
    });
    ($("earsYes").disabled ? $("earsNo") : $("earsYes")).focus();
    return true;
  }

  /** Menulis rekaman yang masih berjalan. Setiap user berhenti sebentar, bagian terakhirnya ditulis di latar, jadi hasilnya sudah ada saat ia selesai. */
  function scribe(tape, lang, onpart) {
    const done = [];
    let from = 0, busy = null, draft = null, tried = 0;
    const text = () => [...done, ...(draft ? [draft] : [])].map((d) => d.text).filter(Boolean).join(" ");
    const run = (a, b, mark) => { tried = b; return write(tape.all.slice(a, b), { lang }).then((r) => ({ text: r.text, lang: r.lang, mark, words: r.words.map(([w, p, x, y]) => [w, p, +(x + a / RATE).toFixed(2), +(y + a / RATE).toFixed(2)]) })); };
    const bad = (e) => { me.failed = e; busy = null; };
    const start = (a, b, mark, keep) => { busy = run(a, b, mark).then((d) => { busy = null; if (keep) { done.push(d); from = b; draft = null; } else draft = d; if (onpart && text()) onpart(text()); }).catch(bad); };
    const me = {
      failed: null, text,
      /** Dipanggil berulang selama merekam. */
      step() {
        const a = tape.since(from), q = tape.silent;
        if (a < 0 || busy) return;
        const fresh = draft && draft.mark === tape.last, spoke = (tape.last - a) / RATE;
        if (tape.length - a > WINDOW - RATE) { const cut = q > 0.3 ? tape.last + RATE * 0.25 : tape.quietest(tape.length - RATE * 5, tape.length - RATE * 0.3); start(a, Math.round(cut), 0, true); }
        else if (q >= 0.45 && !fresh) start(a, Math.min(tape.length, tape.last + RATE * 0.4), tape.last, false);
        else if (fresh && q >= 0.8 && spoke > 3) { done.push(draft); draft = null; from = Math.min(tape.length, tape.last + RATE * 0.4); } // bicara panjang disimpan per bagian di jeda napas
        else if (q < 0.45 && own.grade && spoke > 3 && tape.length - tried > RATE * 3) start(a, tape.length, -1, false); // tulisan sementara selagi bicara terus
      },
      get fresh() { return !busy && (draft ? draft.mark === tape.last : tape.since(from) < 0); },
      async finish() {
        while (busy) await busy;
        if (me.failed) throw me.failed;
        const a = tape.since(from);
        if (draft && draft.mark === tape.last) done.push(draft);
        else if (a >= 0) done.push(await run(a, Math.min(tape.length, tape.last + RATE * 0.4), tape.last));
        draft = null;
        const best = done.filter((d) => d.text);
        return { text: best.map((d) => d.text).join(" ").trim(), words: best.flatMap((d) => d.words), lang: best.length ? best[best.length - 1].lang : "en" };
      }
    };
    return me;
  }

  class OwnRecognition {
    constructor() {
      this.lang = "en-US";
      this.continuous = false;
      this.local = true;        // halaman lain: aku menentukan sendiri kapan user selesai bicara
      this.pauseMs = 1300;
      this.pauseOnly = false;
      this.extraPause = null;   // (teks) => tambahan waktu tunggu
      this.onresult = this.onerror = this.onend = this.onspeechstart = this.onlevel = this.onwork = null;
      this.finals = [];
      this.heardLang = "en";
      this.heardWords = [];
    }

    start() {
      this.alive = true;
      if (!downloaded()) { setTimeout(() => { offer(); this.fail("prep"); }, 0); return; }
      load().catch(() => {});
      this.run().catch((e) => this.fail(micError(e)));
    }

    fail(code) { if (this.alive && this.onerror) this.onerror({ error: code }); this.end(); }
    stop() { this.stopping = true; }
    abort() { this.alive = false; this.release(); }
    release() { if (this.tape) { mic.sinks.delete(this.tape.sink); this.tape = null; restMic(); } }
    end() { const was = this.alive; this.alive = false; this.release(); if (was && this.onend) this.onend(); }

    emit(text, final) {
      const make = (t, f) => Object.assign([{ transcript: t, confidence: 1 }], { isFinal: f });
      const results = this.finals.map((t) => make(t, true));
      results.push(make(text, final));
      if (final) this.finals.push(text);
      if (this.onresult) this.onresult({ results, resultIndex: results.length - 1 });
    }

    async run() {
      await Dengar.load().catch(() => {});
      await openMic();
      if (!this.alive) { restMic(); return; }
      const lang = this.lang === "auto" ? "auto" : this.lang.startsWith("id") ? "id" : "en";
      const fresh = () => {
        if (this.tape) mic.sinks.delete(this.tape.sink);
        this.tape = new Tape(this.onlevel);
        mic.sinks.add(this.tape.sink);
        return scribe(this.tape, lang, (t) => { if (this.alive) this.emit(t, false); });
      };
      let pen = fresh(), speaking = false;
      const began = Date.now();
      while (this.alive) {
        await nap(50);
        if (!this.alive) return;
        const tape = this.tape;
        if (!tape.length && Date.now() - began > 4000) return this.fail("audio-capture");
        if (pen.failed) return this.fail("server");
        if (!tape.first) {
          if (this.stopping) return this.end();
          if ((!this.continuous || this.pauseOnly) && Date.now() - began > 9000) return this.fail("no-speech");
          if (tape.length > RATE * 60) pen = fresh();
          continue;
        }
        if (!speaking) { speaking = true; if (this.onspeechstart) this.onspeechstart(); }
        pen.step();
        const wait = this.continuous && !this.pauseOnly ? 900 : Math.max(800, this.pauseMs + (this.extraPause ? this.extraPause(pen.text()) : 0));
        if (tape.silent * 1000 < wait && !this.stopping) continue;
        if (!pen.fresh && this.onwork) this.onwork(own.ready ? "" : "Menyalakan pengenal suara...");
        mic.sinks.delete(tape.sink);
        let r;
        try { r = await pen.finish(); } catch { return this.fail("server"); }
        if (!this.alive) return;
        this.heardLang = r.lang;
        this.heardWords = r.words;
        if (r.text) this.emit(r.text, true);
        const again = !this.stopping && (r.text ? this.continuous && !this.pauseOnly : this.continuous || Date.now() - began < 9000); // batuk atau bunyi pintu
        if (!again) return this.end();
        pen = fresh(); speaking = false;
      }
    }
  }

  // ---------- Satu ucapan utuh ----------
  const oops = (code) => Object.assign(new Error(code), { code });
  const nap = (ms) => new Promise((r) => setTimeout(r, ms));

  /** Sampel 16 bit menjadi berkas WAV, supaya user bisa mendengar suaranya sendiri. */
  function wav(pcm) {
    const b = new DataView(new ArrayBuffer(44 + pcm.length * 2));
    const word = (at, t) => [...t].forEach((c, i) => b.setUint8(at + i, c.charCodeAt(0)));
    word(0, "RIFF"); b.setUint32(4, 36 + pcm.length * 2, true); word(8, "WAVEfmt ");
    b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true);
    b.setUint32(24, RATE, true); b.setUint32(28, RATE * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true);
    word(36, "data"); b.setUint32(40, pcm.length * 2, true);
    new Int16Array(b.buffer, 44).set(pcm);
    return new Blob([b], { type: "audio/wav" });
  }

  /** Sama dengan take() di ears.js. Kejelasan tiap kata hanya ada kalau memakai pengenal suara yang teliti. Tanpa itu words kosong dan seconds dihitung dari kata pertama sampai terakhir.
      onheard: dipanggil selagi user mengucapkan kalimat yang diminta, dengan kata-kata yang sudah terdengar. */
  function take(opt = {}) {
    const o = { lang: "en", max: 20, quiet: 0, wait: 8, ...opt };
    const flag = { stopped: false, dead: false, off: () => {} };
    const run = nativeWorks ? takeNative(o, flag) : takeOwn(o, flag);
    return { done: run.finally(() => flag.off()), stop() { flag.stopped = true; if (flag.halt) flag.halt(); }, cancel() { flag.dead = true; flag.off(); } };
  }

  function takeNative(o, flag) {
    return new Promise((ok, no) => {
      const kept = [];               // yang sudah pasti, dari sambungan sebelumnya
      let r = null, live = [], began = 0, first = 0, last = 0, over = false, timer = null;
      const text = () => [...kept, ...live].join(" ").trim();
      const close = () => { clearInterval(timer); if (r) { r.onresult = r.onerror = r.onend = null; try { r.abort(); } catch { /* sudah berhenti */ } r = null; } };
      flag.off = () => { close(); if (flag.dead) no(oops("cancel")); };
      const settle = () => {
        if (over) return;
        over = true;
        close();
        const t = text();
        if (!t) no(oops("no-speech")); else ok({ text: t, words: [], seconds: Math.max(1, (last - first) / 1000 + 0.6), audio: null });
      };
      const end = () => { if (o.onwork) o.onwork(); try { r.stop(); } catch { settle(); } setTimeout(settle, 1500); };
      flag.halt = end;
      const open = () => {
        r = new Native();
        r.lang = o.lang === "id" ? "id-ID" : "en-US";
        r.continuous = r.interimResults = true;
        r.onstart = () => { if (!began) { began = Date.now(); if (o.onstart) o.onstart(); } };
        r.onresult = (e) => {
          live = [];
          for (let i = 0; i < e.results.length; i++) {
            const t = e.results[i][0].transcript.trim(), before = live[live.length - 1];
            if (!t) continue;
            // Di sebagian HP, hasil berikutnya mengulang isi hasil sebelumnya.
            if (before && t.toLowerCase().startsWith(before.toLowerCase())) live[live.length - 1] = t; else live.push(t);
          }
          last = Date.now();
          if (!first) first = last - 600;
          if (o.onpart) o.onpart(text());
        };
        r.onerror = (e) => {
          if (/^(no-speech|aborted)$/.test(e.error)) return;
          over = true; close();
          if (/^(network|service-not-allowed|language-not-supported)$/.test(e.error) && navigator.onLine && ownWorks) { nativeWorks = false; remember("speakflow_telinga", "sendiri"); setTimeout(offer, 0); no(oops("prep")); return; }
          no(oops(e.error));
        };
        // Chrome menutup sambungannya sendiri setelah diam. Selama waktunya masih ada, dibuka lagi.
        r.onend = () => { kept.push(...live); live = []; if (flag.stopped || over) settle(); else setTimeout(() => { if (!over && !flag.dead && !flag.stopped) open(); }, 120); };
        try { r.start(); } catch { over = true; close(); no(oops("mic-busy")); }
      };
      timer = setInterval(() => {
        if (!began || over || flag.stopped) return;
        const sec = (Date.now() - began) / 1000, silent = last ? (Date.now() - last) / 1000 : 0;
        if (!last && o.wait && sec > o.wait) { settle(); return; }
        if ((o.quiet && last && silent > o.quiet + 0.5) || (sec >= o.max && (silent > 0.6 || !last || sec >= o.max + 3))) { flag.stopped = true; end(); }
      }, 150);
      open();
    });
  }

  async function takeOwn(o, flag) {
    if (!downloaded()) { offer(); throw oops("prep"); }
    load().catch(() => {});
    await Dengar.load().catch(() => {});
    try { await openMic(); } catch (e) { throw oops(micError(e)); }
    if (flag.dead) { restMic(); throw oops("cancel"); }
    const tape = new Tape(o.onlevel), began = Date.now();
    flag.off = () => { if (mic.sinks.delete(tape.sink)) restMic(); };
    mic.sinks.add(tape.sink);
    if (o.onstart) o.onstart();
    const working = () => { if (o.onwork) o.onwork(own.ready ? "" : "Menyalakan pengenal suara..."); };
    /** Menunggu sampai rekamannya harus berhenti. each: dikerjakan selagi merekam, true berarti sudah cukup. */
    const record = async (each) => {
      while (!flag.stopped) {
        await nap(40);
        if (flag.dead) throw oops("cancel");
        if (!tape.length && Date.now() - began > 4000) throw oops("audio-capture");
        const sec = tape.length / RATE;
        if (sec >= o.max + 3 || (sec >= o.max && (!tape.first || tape.silent > 0.3))) break;
        if (!tape.first) { if (o.wait && sec > o.wait) throw oops("no-speech"); continue; }
        if (each() || (o.quiet && tape.silent >= o.quiet)) break;
      }
      if (flag.stopped) await nap(150); // ekor kata terakhir
      if (flag.dead) throw oops("cancel");
      flag.off();
      if (!tape.first) throw oops("no-speech");
    };
    const pack = (r) => {
      const whole = new Int16Array(tape.length);
      for (let i = 0; i < whole.length; i++) whole[i] = Math.max(-1, Math.min(1, tape.all[i])) * 32767;
      const span = (tape.last - tape.first) / RATE;
      return { text: r.text, words: r.words || [], seconds: Math.max(1, span), span, audio: wav(whole), d: r.d || 0 };
    };

    if (!o.text) {
      const pen = scribe(tape, o.lang, o.onpart);
      await record(() => { if (pen.failed) throw oops("server"); pen.step(); return false; });
      if (!pen.fresh) working();
      const r = await pen.finish().catch(() => { throw oops("server"); });
      if (flag.dead) throw oops("cancel");
      if (!r.text) throw oops("no-speech");
      return pack(r);
    }

    // Kalimatnya sudah diketahui. Dinilai selagi diucapkan, jadi hasilnya langsung ada begitu user selesai.
    let busy = null, got = null, failed = false, seen = 0;
    const send = (live) => {
      const a = tape.since(0), b = Math.min(tape.length, a + WINDOW, live ? Infinity : tape.last + RATE * 0.4), mark = tape.last;
      seen = tape.length;
      busy = write(tape.all.slice(a, b), { lang: "en", text: o.text, other: live ? "" : o.other || "", live }).then((r) => { busy = null; if (!live) got = { ...r, mark }; if (o.onheard && !flag.dead) o.onheard(r.words); }).catch(() => { busy = null; failed = true; if (!use() && !own.ready) setTimeout(offer, 0); });
    };
    const fresh = () => got && got.mark === tape.last;
    await record(() => {
      if (failed) throw oops(use() ? "server" : "prep");
      const q = tape.silent;
      if (!busy && own.ready) { if (q >= 0.4 && !fresh()) send(false); else if (q < 0.4 && own.grade && o.onheard && tape.length - seen > RATE * 0.7) send(true); }
      return q >= 0.5 && fresh() && own.grade && got.whole; // semua katanya sudah terdengar jelas, tidak perlu ditunggu lagi
    });
    if (!fresh()) { working(); while (busy) await busy; if (!fresh()) { send(false); await busy; } }
    if (failed) throw oops(use() ? "server" : "prep");
    if (flag.dead) throw oops("cancel");
    if (!got.text) throw oops("no-speech");
    return pack(got);
  }

  const available = () => nativeWorks || (ownWorks && !own.declined);
  function Recognition() {
    if (!nativeWorks) return new OwnRecognition();
    const r = new Native();
    // Sebagian browser baru ketahuan tidak punya layanannya saat dipakai. Setelah itu beralih ke pengenal suara sendiri.
    r.addEventListener("error", (e) => {
      if (!/^(network|service-not-allowed|language-not-supported)$/.test(e.error) || !navigator.onLine || !ownWorks) return;
      nativeWorks = false;
      remember("speakflow_telinga", "sendiri");
      setTimeout(offer, 0);
    });
    return r;
  }

  // ---------- Suara Alex ----------
  const have = Object.fromEntries(Object.entries(SUARA_ADA).map(([v, all]) => [v, new Set(all.match(/.{8}/g))]));
  const files = new Map(); // rekaman yang sudah diambil, supaya soal berikutnya langsung berbunyi

  function find(sentence, voice) {
    const tries = [sentence, Suara.noName(sentence, userName())].filter(Boolean).map(Suara.hash);
    for (const v of [voice, "m", "f", "n"]) for (const h of tries) if (have[v].has(h)) return `suara/${v}/${h}.mp3`;
    return null;
  }
  function file(path) {
    if (!files.has(path)) {
      if (files.size > 120) files.delete(files.keys().next().value);
      const job = fetch(path).then((r) => { if (!r.ok) throw new Error("tts"); return r.arrayBuffer(); });
      job.catch(() => files.delete(path));
      files.set(path, job);
    }
    return files.get(path);
  }
  /** Semua kalimatnya harus punya rekaman. Kalau satu saja tidak ada, seluruhnya dibacakan browser supaya suaranya tidak berganti-ganti. */
  const paths = (text, voice) => { const p = Suara.split(text).map((s) => find(s, voice)); return p.length && p.every(Boolean) ? p : null; };
  const has = (text, voice = "m") => !!paths(text, voice);
  async function clip(text, rate, voice = "m") {
    const p = paths(text, voice);
    if (!p) throw new Error("tts");
    return new Blob(await Promise.all(p.map(file)), { type: "audio/mpeg" });
  }
  async function fetchSpeech(text, rate, voice) { return { url: URL.createObjectURL(await clip(text, rate, voice)), rate: rate / TEMPO }; }

  // Satu pemutar dipakai terus: di iPhone, hanya pemutar yang pernah disentuh user yang boleh berbunyi sendiri.
  const audio = new Audio();
  audio.preload = "auto";
  let turn = 0;
  let current = "";
  const SILENT = "data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQgAAACAgICAgICAgA==";
  function unlock() {
    ["pointerup", "keydown"].forEach((k) => document.removeEventListener(k, unlock, true));
    if (current) return;
    audio.src = SILENT;
    audio.play().catch(() => {});
    if (window.speechSynthesis && !speechSynthesis.speaking) { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; speechSynthesis.speak(u); }
  }
  ["pointerup", "keydown"].forEach((k) => document.addEventListener(k, unlock, true));

  function stopAudio() {
    turn += 1;
    audio.onended = audio.onerror = null;
    audio.pause();
    if (current) { URL.revokeObjectURL(current); current = ""; }
  }
  function playUrl({ url, rate }) {
    return new Promise((ok, bad) => {
      stopAudio();
      const my = turn;
      current = url;
      const done = (f) => (x) => { if (my !== turn) return; stopAudio(); f(x); };
      audio.onended = done(ok);
      audio.onerror = done(bad);
      audio.src = url;
      audio.defaultPlaybackRate = audio.playbackRate = rate;
      audio.preservesPitch = audio.webkitPreservesPitch = true;
      audio.play().catch(done(bad));
    });
  }

  /** Untuk halaman Speaking: pengenal suara mana yang dipakai, sudah siap atau belum, sampai mana unduhannya, dan apakah ada yang lebih teliti. */
  const ear = () => ({ kind: nativeWorks ? "bawaan" : ownWorks ? kind : "", ready: nativeWorks || own.ready, grade: own.ready && own.grade, kept: nativeWorks || own.ready || !!use(), loading: !own.ready && !!own.loading, fetching: !!down.job, part: holds("teliti") ? 0 : down.part, better: ownWorks && able && fell() < 2 && !holds("teliti") && (nativeWorks || recall("speakflow_telinga_pilih") === "ringan"), mb: MB[nativeWorks ? "teliti" : kind] });

  const none = async () => { throw new Error("Obrolan bebas butuh kunci Gemini di Pengaturan."); };
  return { web: true, TEMPO, status, refresh, ready, available, offer, ear, warm, pause, strong, has, get nativeWorks() { return nativeWorks; }, Recognition, take, onStatus: (f) => watchers.push(f), setName: (f) => { userName = f; }, closeMic, clip, fetchSpeech, playUrl, stopAudio, think: none, talk: none };
})();
