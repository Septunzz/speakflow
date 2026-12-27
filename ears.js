/* Telinga dan suara Alex untuk versi web. Bentuknya sama dengan ears.js (versi laptop), jadi halaman lain tidak perlu tahu bedanya.
   Suara: rekaman yang sudah dibuat sebelumnya (folder suara). Yang tidak ada rekamannya dibacakan suara browser.
   Telinga: pengenal suara browser. Kalau browsernya tidak punya, Moonshine tiny diunduh sekali dan berjalan di perangkat ini. */
const Ears = (() => {
  "use strict";
  const RATE = 16000;
  const TEMPO = 0.9;    // tempo rekaman, sama dengan rekam.py
  const OWN_MB = 34;    // ukuran unduhan pengenal suara sendiri
  const status = { stt: "", llm: "", tts: "siap", device: "", online: true };
  const watchers = [];
  const ua = navigator.userAgent;
  const Native = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  // Opera, Brave, dan lainnya punya nama fiturnya tetapi layanannya tidak ada.
  let nativeWorks = !!Native && !/OPR\/|OPT\/|Vivaldi|YaBrowser/.test(ua) && !navigator.brave && recall("speakflow_telinga") !== "sendiri";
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

  async function openMic() {
    clearTimeout(mic.idle);
    if (mic.stream && mic.stream.active) return;
    if (mic.opening) return mic.opening;
    mic.opening = (async () => {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      // Firefox menolak menyambungkan mikrofon ke konteks yang laju sampelnya berbeda, jadi sampelnya diubah sendiri di toRate().
      const ctx = new AudioContext();
      const code = "registerProcessor('rekam',class extends AudioWorkletProcessor{constructor(){super();this.b=[];this.n=0}process(i){const c=i[0][0];if(c){this.b.push(c.slice());this.n+=c.length;if(this.n>=1024){const o=new Float32Array(this.n);let p=0;for(const x of this.b){o.set(x,p);p+=x.length}this.port.postMessage(o,[o.buffer]);this.b=[];this.n=0}}return true}})";
      const url = URL.createObjectURL(new Blob([code], { type: "text/javascript" }));
      await ctx.audioWorklet.addModule(url);
      URL.revokeObjectURL(url);
      const node = new AudioWorkletNode(ctx, "rekam");
      node.port.onmessage = (e) => mic.sinks.forEach((f) => f(e.data));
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

  // ---------- Pengenal suara sendiri ----------
  const own = { worker: null, ready: false, loading: null, declined: false, jobs: new Map(), id: 0 };

  function load(onProgress) {
    if (own.loading) { own.onProgress = onProgress; return own.loading; }
    own.onProgress = onProgress;
    own.loading = new Promise((ok, bad) => {
      const w = new Worker("telinga.js?v=99034727", { type: "module" });
      own.worker = w;
      w.onerror = () => bad(new Error("Pengenal suara tidak bisa dijalankan di browser ini."));
      w.onmessage = ({ data }) => {
        if (data.type === "maju") own.onProgress && own.onProgress(data.part);
        else if (data.type === "siap") { own.ready = true; remember("speakflow_telinga_ada", "ya"); ok(); }
        else if (data.type === "gagal") bad(new Error(data.message));
        else if (data.type === "teks") { const job = own.jobs.get(data.id); own.jobs.delete(data.id); if (job) data.error ? job.bad(new Error(data.error)) : job.ok(data.text); }
      };
      w.postMessage({ type: "muat" });
    });
    own.loading.catch(() => { if (own.worker) own.worker.terminate(); own.worker = null; own.loading = null; });
    return own.loading;
  }

  function write(audio) {
    return new Promise((ok, bad) => { const id = ++own.id; own.jobs.set(id, { ok, bad }); own.worker.postMessage({ type: "tulis", id, audio }, [audio.buffer]); });
  }

  /** Lembar izin mengunduh. Kuota orang tidak boleh terpakai diam-diam. */
  function offer() {
    if (!ownWorks || nativeWorks || own.ready) return false;
    if (document.getElementById("earsSheet")) return true;
    const before = document.activeElement;
    const s = document.createElement("div");
    s.id = "earsSheet";
    s.className = "ln-sheet ears-sheet";
    s.setAttribute("role", "dialog");
    s.setAttribute("aria-modal", "true");
    s.setAttribute("aria-labelledby", "earsTitle");
    s.innerHTML = `<div class="ln-sheet-in"><h3 id="earsTitle">Siapkan pengenal suara</h3>
      <p id="earsText">Browser ini belum punya pengenal suara. Supaya Alex bisa mendengarmu, unduh dulu sekitar ${OWN_MB} MB, sekali saja. Suaramu diolah di perangkat ini dan tidak dikirim ke mana pun.</p>
      <p class="note" id="earsNote">Kalau tidak mau mengunduh, buka SpeakFlow di Chrome atau Edge, atau ketik saja jawabannya.</p>
      <div class="progress-track hidden" id="earsTrack"><div class="progress-fill" id="earsFill" style="width:0%"></div></div>
      <div class="ln-sheet-row"><button class="btn btn-primary" id="earsYes">Unduh</button><button class="btn btn-ghost" id="earsNo">Ketik saja</button></div></div>`;
    document.body.append(s);
    const $ = (id) => document.getElementById(id);
    const close = () => { s.remove(); if (before && before.isConnected) before.focus(); };
    $("earsNo").addEventListener("click", () => { own.declined = !own.ready; close(); refresh(); });
    $("earsYes").addEventListener("click", async () => {
      if (own.ready) { close(); return; }
      own.declined = false;
      $("earsYes").disabled = true;
      $("earsNo").textContent = "Tutup, lanjut di latar";
      $("earsTrack").classList.remove("hidden");
      $("earsNote").textContent = "Mengunduh...";
      try {
        await load((part) => { const f = $("earsFill"); if (f) { f.style.width = `${Math.round(part * 100)}%`; $("earsNote").textContent = part < 1 ? `Mengunduh ${Math.round(part * 100)}%` : "Menyalakan pengenal suara..."; } });
        own.declined = false;
        if (!$("earsText")) return;
        $("earsText").textContent = "Pengenal suara sudah siap. Tekan tombol bicara, lalu ucapkan jawabanmu.";
        $("earsNote").textContent = "";
        $("earsTrack").classList.add("hidden");
        $("earsNo").classList.add("hidden");
        $("earsYes").textContent = "Mengerti";
        $("earsYes").disabled = false;
        $("earsYes").focus();
      } catch (e) {
        if (!$("earsNote")) return;
        $("earsNote").textContent = `${e.message} Cek internetmu, lalu coba lagi.`;
        $("earsYes").textContent = "Coba lagi";
        $("earsYes").disabled = false;
        $("earsNo").textContent = "Ketik saja";
      }
    });
    s.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.key === "Escape") { $("earsNo").click(); return; }
      if (e.key !== "Tab") return;
      const all = [...s.querySelectorAll("button:not(:disabled):not(.hidden)")];
      const at = all.indexOf(document.activeElement);
      e.preventDefault();
      all[(at + (e.shiftKey ? -1 : 1) + all.length) % all.length].focus();
    });
    $("earsYes").focus();
    return true;
  }

  /** Suara mikrofon diubah ke 16 kHz dengan merata-ratakan sampel yang tercakup. */
  function toRate(chunks, length, from) {
    const all = new Float32Array(length);
    let p = 0;
    for (const c of chunks) { all.set(c, p); p += c.length; }
    if (from === RATE) return all;
    const step = from / RATE;
    const out = new Float32Array(Math.floor(length / step));
    for (let i = 0; i < out.length; i++) {
      const a = Math.floor(i * step), b = Math.max(a + 1, Math.floor((i + 1) * step));
      let sum = 0;
      for (let k = a; k < b; k++) sum += all[k];
      out[i] = sum / (b - a);
    }
    return out;
  }

  class OwnRecognition {
    constructor() {
      this.lang = "en-US";
      this.continuous = false;
      this.local = true;      // halaman lain: aku menentukan sendiri kapan user selesai bicara
      this.pauseMs = 1300;
      this.pauseOnly = false;
      this.onresult = this.onerror = this.onend = this.onspeechstart = this.onlevel = this.onwork = null;
      this.finals = [];
      this.heardLang = "en";
      this.heardWords = [];
    }

    start() {
      this.alive = true;
      if (!own.ready) {
        // Yang sudah pernah mengunduh tidak perlu ditanya lagi, berkasnya masih tersimpan di browser.
        if (recall("speakflow_telinga_ada") !== "ya") { setTimeout(() => { offer(); this.fail("prep"); }, 0); return; }
        load().catch(() => {});
      }
      this.run().catch((e) => this.fail(e.name === "NotAllowedError" ? "not-allowed" : e.name === "NotFoundError" ? "audio-capture" : "mic-busy"));
    }

    fail(code) { if (this.alive && this.onerror) this.onerror({ error: code }); this.end(); }
    stop() { this.stopping = true; }
    abort() { this.alive = false; this.release(); }
    release() { if (this.sink) { mic.sinks.delete(this.sink); this.sink = null; restMic(); } }
    end() { const was = this.alive; this.alive = false; this.release(); if (was && this.onend) this.onend(); }

    emit(text) {
      this.finals.push(text);
      const results = this.finals.map((t) => Object.assign([{ transcript: t, confidence: 1 }], { isFinal: true }));
      if (this.onresult) this.onresult({ results, resultIndex: results.length - 1 });
    }

    async run() {
      await openMic();
      if (!this.alive) { restMic(); return; }
      const rate = mic.ctx.sampleRate;
      let chunks = [], length = 0, floor = 0.004, voiced = 0, lastVoice = 0, speaking = false;
      const began = Date.now();
      this.sink = (d) => {
        let sum = 0, top = 0;
        for (const x of d) { sum += x * x; top = Math.max(top, Math.abs(x)); }
        const loud = Math.sqrt(sum / d.length);
        const isVoice = loud > Math.max(0.006, floor * 3);
        floor = isVoice ? Math.min(0.03, floor * 1.002) : floor * 0.92 + loud * 0.08; // bising sekitar dipelajari dari saat tidak ada ucapan
        chunks.push(d);
        length += d.length;
        if (isVoice) { voiced += d.length / rate; lastVoice = Date.now(); if (!speaking && voiced > 0.12) { speaking = true; if (this.onspeechstart) this.onspeechstart(); } }
        else if (!speaking) { voiced = Math.max(0, voiced - d.length / rate / 2); while (length > rate * 0.6 && chunks.length > 1) length -= chunks.shift().length; }
        if (this.onlevel) this.onlevel(top);
      };
      mic.sinks.add(this.sink);
      while (this.alive) {
        await new Promise((r) => setTimeout(r, 60));
        if (!this.alive) return;
        if (!length && Date.now() - began > 4000) return this.fail("audio-capture");
        if (!speaking) {
          if (this.stopping) return this.end();
          if ((!this.continuous || this.pauseOnly) && Date.now() - began > 9000) return this.fail("no-speech");
          continue;
        }
        const quiet = Date.now() - lastVoice;
        const tooLong = length > rate * 27; // bicara panjang ditulis bertahap, supaya tulisannya tidak muncul sekaligus di akhir
        const wait = this.continuous && !this.pauseOnly ? 900 : this.pauseMs;
        if (quiet < wait && !this.stopping && !tooLong) continue;
        const audio = toRate(chunks, length, rate);
        chunks = []; length = 0; voiced = 0; speaking = false;
        if (this.onwork) this.onwork();
        let text = "";
        try { await own.loading; text = await write(audio); } catch { return this.fail("server"); }
        if (!this.alive) return;
        if (text) this.emit(text);
        else if (!this.stopping && !this.continuous && Date.now() - began < 9000) continue; // batuk atau bunyi pintu
        if (tooLong && !this.stopping) continue;
        if (!this.continuous || this.pauseOnly || this.stopping) return this.end();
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

  /** Sama dengan take() di ears.js. Di web tidak ada kejelasan per kata, jadi words selalu kosong dan seconds dihitung dari kata pertama sampai terakhir. */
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
    if (!own.ready) {
      if (recall("speakflow_telinga_ada") !== "ya") { offer(); throw oops("prep"); }
      load().catch(() => {});
    }
    try { await openMic(); } catch (e) { throw oops(e.name === "NotAllowedError" ? "not-allowed" : e.name === "NotFoundError" ? "audio-capture" : "mic-busy"); }
    if (flag.dead) { restMic(); throw oops("cancel"); }
    const rate = mic.ctx.sampleRate;
    const chunks = [];
    let length = 0, floor = 0.004, voiced = 0, first = 0, last = 0;   // dalam sampel mikrofon
    const sink = (d) => {
      let sum = 0, top = 0;
      for (const x of d) { sum += x * x; top = Math.max(top, Math.abs(x)); }
      const loud = Math.sqrt(sum / d.length), isVoice = loud > Math.max(0.006, floor * 3);
      floor = isVoice ? Math.min(0.03, floor * 1.002) : floor * 0.92 + loud * 0.08;
      chunks.push(d); length += d.length;
      if (isVoice) { voiced += d.length / rate; if (voiced > 0.12) { last = length; if (!first) first = Math.max(1, length - rate * 0.3); } } else if (!first) voiced = Math.max(0, voiced - d.length / rate / 2);
      if (o.onlevel) o.onlevel(top);
    };
    flag.off = () => { if (mic.sinks.delete(sink)) restMic(); };
    mic.sinks.add(sink);
    if (o.onstart) o.onstart();
    const began = Date.now(), parts = [], shown = [];
    let from = 0, failed = false;
    /** Bagian dari sampel a sampai b, ditulis di latar. */
    const part = (a, b) => {
      const all = new Float32Array(b - a);
      let at = 0;
      for (const c of chunks) { const s = Math.max(0, a - at), e = Math.min(c.length, b - at); if (e > s) all.set(c.subarray(s, e), at + s - a); at += c.length; if (at >= b) break; }
      const pcm = toRate([all], all.length, rate), i = shown.push("") - 1;
      const job = own.loading.then(() => write(pcm)).then((t) => { shown[i] = t; if (o.onpart) o.onpart(shown.filter(Boolean).join(" ")); return t; });
      job.catch(() => { failed = true; });
      return job;
    };
    while (!flag.stopped) {
      await nap(80);
      if (flag.dead) throw oops("cancel");
      if (failed) throw oops("server");
      if (!length && Date.now() - began > 4000) throw oops("audio-capture");
      const sec = length / rate, silent = (length - last) / rate;
      if (sec >= o.max + 3 || (sec >= o.max && (!first || silent > 0.3))) break;
      if (!first) { if (o.wait && sec > o.wait) throw oops("no-speech"); continue; }
      if (o.quiet && silent >= o.quiet) break;
      const long = (length - from) / rate;
      if ((silent >= 0.8 && last > from && (last - from) / rate > 3) || long > 26) { const to = long > 26 ? length : Math.min(length, last + Math.round(rate * 0.4)); parts.push(part(from, to)); from = to; }
    }
    if (flag.stopped) await nap(150);
    if (flag.dead) throw oops("cancel");
    const end = length;
    flag.off();
    if (!first) throw oops("no-speech");
    if (o.onwork) o.onwork();
    if (last > from) parts.push(part(from, end));
    const got = await Promise.all(parts).catch(() => { throw oops("server"); });
    if (flag.dead) throw oops("cancel");
    const full = got.filter(Boolean).join(" ").trim();
    if (!full) throw oops("no-speech");
    const pcm = toRate(chunks, end, rate), whole = new Int16Array(pcm.length);
    for (let i = 0; i < pcm.length; i++) whole[i] = Math.max(-1, Math.min(1, pcm[i])) * 32767;
    return { text: full, words: [], seconds: Math.max(1, (last - first) / rate), audio: wav(whole) };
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

  const none = async () => { throw new Error("Obrolan bebas butuh kunci Gemini di Pengaturan."); };
  return { web: true, status, refresh, ready, available, offer, has, get nativeWorks() { return nativeWorks; }, Recognition, take, onStatus: (f) => watchers.push(f), setName: (f) => { userName = f; }, closeMic, clip, fetchSpeech, playUrl, stopAudio, think: none, talk: none };
})();
