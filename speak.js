/* Latihan Speaking tahap 1 sampai 6 di layar penuh. Kerangkanya dari play.js (player.kit), materinya speaking.js, aturannya speak-core.js.
   Satu latihan adalah daftar layar. Tiap layar selesai saat user menekan Lanjut, lalu layar berikutnya dibuka. */

/** Lima baris rapor lisan. Dipakai juga di hasil obrolan dengan Alex dan di halaman Progres. */
const raporRows = (list, esc) => `<ul class="sp-rep">${list.map((r) => `<li><span>${esc(r.name)}</span><span class="sp-bar" role="img" aria-label="${r.score ? `${r.score} dari 5` : "tidak dinilai"}">${[1, 2, 3, 4, 5].map((n) => `<i${r.score >= n ? ' class="on"' : ""}></i>`).join("")}</span><small>${esc(r.fact || "")}</small></li>`).join("")}</ul>`;

const createSpeak = (ctx) => {
  "use strict";
  const { state, save, esc, toast, kit, name, award, mission, follow } = ctx;
  const K = SpeakCore, M = K.M, L = LearnCore, C = CoachCore;
  const { el, stage, foot, say, sfx, wait, hush } = kit;
  const learn = () => state.learn;
  const fill = (t) => C.fill(t, name());
  const comma = (n) => String(n).replace(".", ",");

  let run = null;  // latihan yang sedang berjalan
  let live = null; // rekaman yang sedang berjalan

  // ---------- Potongan tampilan ----------
  const h2 = (t) => el("h2", "pl-title", esc(t));
  const note = (html) => el("p", "pl-note", html);
  const eng = (t) => `<span lang="en">${esc(fill(t))}</span>`;
  const idn = (t) => esc(fill(t)); // terjemahannya juga bisa memuat nama user
  const head = (t) => `<strong class="pl-head">${esc(t)}</strong>`;
  const group = (cls, ...nodes) => { const d = el("div", cls); d.append(...nodes.filter(Boolean)); return d; };
  const button = (html, cls, act) => { const b = el("button", cls, html); b.addEventListener("click", act); return b; };
  const listenRow = (text, { voice = "m", rate } = {}) => group("pl-speak-row",
    button(`${SPEAKER}Dengar`, "btn btn-ghost listen", () => say(fill(text), { voice, rate })),
    button("Pelan", "btn btn-ghost listen slow", () => say(fill(text), { voice, slow: true })));
  const phrase = ([en, id]) => group("sp-line", el("p", "pl-sent", eng(en)), el("small", "", idn(id)));
  const fold = (title, ...nodes) => { const d = el("details", "fold", `<summary>${esc(title)}</summary>`); d.append(...nodes); return d; };
  const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.max(0, Math.round(s % 60))).padStart(2, "0")}`;
  /** Kalimat contoh yang bisa didengar satu per satu. */
  const models = (list, voice = "m") => group("pl-meet", ...list.map(([en, id]) => button(`<span class="hd"><strong lang="en">${esc(fill(en))}</strong>${SPEAKER}</span><em>${idn(id)}</em>`, "pl-card small", () => say(fill(en), { voice }))));

  const never = () => new Promise(() => {}); // layarnya sudah ditutup: alurnya berhenti di sini
  const spot = () => document.getElementById("plStage").firstChild;
  const later = (f, ms = 300) => { const mine = run, at = spot(); setTimeout(() => { if (run === mine && at && at.isConnected) f(); }, ms); };
  /** Detak yang ikut berhenti kalau layarnya berganti. */
  function every(f, ms) { const at = spot(); const id = setInterval(() => (at && at.isConnected ? f() : clearInterval(id)), ms); return () => clearInterval(id); }

  function drop() { if (live) live.cancel(); unmirror(); live = run = null; }

  // ---------- Cermin ----------
  /** Kamera user sendiri di sebelah latihan, seperti berlatih di depan kaca. Gambarnya tidak direkam dan tidak dikirim. */
  let glass = null;
  async function mirror() {
    if (glass) return unmirror();
    const mine = run;
    try {
      const flow = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 480 } } });
      if (run !== mine || glass) return flow.getTracks().forEach((t) => t.stop());
      const v = Object.assign(el("video"), { muted: true, autoplay: true, playsInline: true, srcObject: flow });
      glass = group("sp-mirror", v, button("Tutup cermin", "link-btn", unmirror));
      glass.flow = flow;
      document.getElementById("player").append(glass);
    } catch { toast("Kamera tidak bisa dibuka. Pakai cermin biasa juga bisa."); }
  }
  function unmirror() { if (!glass) return; glass.flow.getTracks().forEach((t) => t.stop()); glass.remove(); glass = null; }

  // ---------- Merekam ----------
  const WHY = {
    "not-allowed": "Izin mikrofon ditolak. Klik ikon di kiri alamat web, izinkan mikrofon, lalu coba lagi.",
    "audio-capture": "Mikrofon tidak ditemukan. Cek apakah mikrofon terpasang, lalu coba lagi.",
    "mic-busy": "Mikrofon tidak bisa dibuka. Tutup aplikasi lain yang memakainya, lalu coba lagi.",
    "no-speech": "Suaramu belum terdengar. Dekatkan mulut ke mikrofon, lalu coba lagi.",
    prep: "Siapkan pengenal suaranya dulu, lalu tekan tombol bicara lagi.",
    network: "Pengenal suara butuh internet. Cek koneksimu, lalu coba lagi.",
    server: Ears.web ? "Pengenal suara berhenti. Muat ulang halaman ini." : "Telinga Alex berhenti. Buka lagi Mulai SpeakFlow.bat, lalu coba lagi."
  };
  const quote = (t) => `"${t.replace(/[.!?]+$/, "")}"`;
  const canTalk = () => Ears.available() && (Ears.web || Ears.ready("stt"));

  function micButton(text) {
    const node = el("button", "btn btn-primary mic", "<b></b>");
    const label = (t) => { node.firstChild.textContent = t; };
    label(text);
    return {
      node, label,
      on: () => { node.classList.add("on"); label("Selesai bicara"); },
      busy: (t) => { node.disabled = true; label(t || "Menilai..."); },
      level: (v) => node.style.setProperty("--level", Math.min(1, v * 2).toFixed(2)),
      off: (t = text) => { node.classList.remove("on"); node.disabled = false; node.style.removeProperty("--level"); label(t); },
      /** Setelah berhasil, tombol birunya pindah ke Lanjut. */
      calm: (v) => { node.classList.toggle("btn-ghost", v); node.classList.toggle("btn-primary", !v); }
    };
  }

  let began = 0; // saat mikrofonnya benar-benar menyala
  /** Klik ganda bukan tanda selesai, jadi rekaman yang baru mulai belum bisa dihentikan. */
  const endTake = () => { if (began && performance.now() - began > 400) live.stop(); };
  /** Satu rekaman. Hasilnya null kalau gagal, dan alasannya disampaikan lewat tell(alasan, kode). */
  async function record(mic, opt, tell) {
    if (!canTalk()) {
      tell(Ears.web ? "Browser ini tidak bisa memakai mikrofon." : "Alex belum siap mendengar. Tunggu sebentar, lalu coba lagi.", "off");
      return null;
    }
    hush();
    const mine = run;
    began = 0;
    const job = live = Ears.take({ ...opt, onlevel: mic.level, onstart: () => { began = performance.now(); mic.on(); if (opt.onstart) opt.onstart(); }, onwork: mic.busy });
    try {
      const r = await job.done;
      if (run !== mine || !mic.node.isConnected) return never(); // layarnya sudah ditinggalkan
      L.count(learn(), "voice", Math.max(1, K.sentences(r.text).length));
      return r;
    } catch (e) {
      if (run !== mine || e.code === "cancel" || !mic.node.isConnected) return never();
      tell(WHY[e.code] || WHY.server, e.code);
      return null;
    } finally { if (live === job) live = null; mic.off(); }
  }

  /** Memutar rekaman user sendiri. */
  function hearMe(blob) {
    hush();
    const url = URL.createObjectURL(blob);
    Ears.playUrl(Ears.web ? { url, rate: 1 } : url).catch(() => toast("Rekamannya belum bisa diputar."));
  }
  const mineSide = (r) => (r && r.audio ? { label: "Dengar suaramu", act: () => hearMe(r.audio) } : null);
  /** Layar yang suaranya disiapkan selagi user mengerjakan layar sebelumnya. */
  const warm = (screen, text, opt = {}) => Object.assign(screen, { warm: () => kit.preload(fill(text), opt) });
  const mainFocus = () => document.getElementById("plMain").focus({ preventScroll: true });

  // ---------- Layar: penjelasan dan kartu ----------
  /** Kartu kata atau ungkapan. Dibacakan berurutan dengan jeda, supaya bisa langsung ditirukan. */
  function cards(list, { voice = "m", gap = 1100, small = false } = {}) {
    const box = el("div", "pl-meet");
    let auto = true;
    const all = list.map((x) => {
      const b = button(`<span class="hd"><strong lang="en">${esc(fill(x.en))}</strong>${SPEAKER}</span><em>${idn(x.id)}</em>${x.sub ? `<small>${esc(x.sub)}</small>` : ""}`, `pl-card${small ? " small" : ""}`, () => { auto = false; all.forEach((o) => o.classList.remove("on")); say(fill(x.en), { voice }); });
      box.append(b);
      return b;
    });
    const read = async () => {
      const mine = run;
      for (let i = 0; i < all.length && auto && run === mine && box.isConnected; i++) {
        all[i].classList.add("on");
        await say(fill(list[i].en), { voice });
        all[i].classList.remove("on");
        await wait(gap);
      }
    };
    return { box, read };
  }
  const tell = (title, build, { label = "Lanjut", then } = {}) => () => new Promise((go) => {
    kit.state("info");
    stage(h2(title), ...build());
    foot({ label, act: go });
    if (then) later(then);
  });
  const deck = (title, text, list, { top, ...opt } = {}) => warm(() => {
    const c = cards(list, opt);
    return tell(title, () => [note(text), top && top(), c.box], { then: c.read })();
  }, list[0].en, opt);

  // ---------- Layar: soal pilihan ----------
  /** q: {title, top, say, voice, options, right, why, id: pilihannya bahasa Indonesia} */
  const pick = (q) => warm(() => new Promise((go) => {
    const list = el("div", "pl-opts");
    let done = false;
    const all = q.options.map((o, i) => button(`<kbd>${i + 1}</kbd><span class="txt"${q.id ? "" : ' lang="en"'}>${esc(o)}</span>`, "pl-opt", () => {
      if (done) return;
      done = true;
      const ok = i === q.right;
      all.forEach((b, j) => { b.classList.toggle("right", j === q.right); b.classList.toggle("bad", j === i && !ok); b.disabled = true; });
      run.quiz.push(ok);
      (ok ? sfx.ok : sfx.no)();
      kit.state("done");
      foot({ tone: ok ? "ok" : "no", msg: `${head(ok ? "Benar." : "Belum tepat.")}<span>${q.why}</span>`, label: "Lanjut", act: go });
      mainFocus();
    }));
    list.append(...all);
    kit.state("ask", { key: (n) => all[n] && all[n].click() });
    stage(h2(q.title), q.top && note(q.top), q.say && listenRow(q.say, { voice: q.voice }), list);
    foot({ label: "Lanjut", enabled: false, act: go });
    if (q.say) later(() => say(q.say, { voice: q.voice }));
  }), q.say || "", { voice: q.voice });
  /** Telinga dulu, baru mulut: salah satu dari dua bunyi dibacakan. */
  const ear = ([a, idA, b, idB], i) => {
    const first = Math.random() < 0.5, said = first ? a : b;
    const link = (w) => `<button class="link-btn" lang="en" data-voice="f" data-say="${esc(w)}">${esc(w)}</button>`;
    return pick({ title: "Mana yang kamu dengar?", say: said, voice: i % 2 ? "f" : "m", options: [a, b], right: first ? 0 : 1, why: `Yang diucapkan <strong lang="en">${esc(said)}</strong>${(first ? idA : idB) ? ` (${esc(first ? idA : idB)})` : ""}. Bandingkan: ${link(a)} ${link(b)}` });
  };

  // ---------- Layar: menirukan kalimat ----------
  const bare = (w) => w.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, "");
  const SHADE = ["miss", "almost", "good"];
  /** Kalimat yang diucapkan user. Tiap katanya menyala begitu terdengar, lalu diwarnai sesuai kejelasannya. Kata yang diketuk dibacakan. */
  function lit(node, text, { focus = new Set(), voice = "m" } = {}) {
    const all = text.split(/\s+/).filter(Boolean), draw = (cls) => { node.innerHTML = all.map((w, i) => `<span class="sp-w ${cls(i)}">${focus.has(bare(w)) ? `<b>${esc(w)}</b>` : esc(w)}</span>`).join(" "); };
    draw(() => "");
    node.addEventListener("click", (e) => { const w = e.target.closest(".sp-w"); if (w && !live) say(w.textContent.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, ""), { voice, slow: true }); });
    return {
      clear: () => draw(() => ""),
      heard: (list) => { // beberapa kata bisa datang sekaligus, jadi dinyalakan berurutan
        if (list.length !== all.length || !live) return;
        let k = 0;
        list.forEach(([, p], i) => { const w = node.children[i]; if (p >= 0.5 && !w.classList.contains("heard")) { w.style.transitionDelay = `${70 * k++}ms`; w.classList.add("heard"); } });
      },
      grade: (marks) => { if (marks.length === all.length) draw((i) => SHADE[marks[i].c]); else node.innerHTML = marks.map((m) => `<span class="sp-w ${SHADE[m.c]}">${esc(m.word)}</span>`).join(" "); }
    };
  }
  /** Kata yang belum jelas, bisa langsung diketuk untuk mendengar contohnya. */
  const again = (list) => list.map((w) => `<button class="link-btn" lang="en" data-say="${esc(w)}">${esc(w)}</button>`).join(", ");
  /** Lama ucapan contoh dalam detik, tanpa hening di awal dan akhirnya. Di laptop suaranya WAV 22.050 Hz, di web MP3. */
  async function length(text, rate, voice) {
    try {
      const file = await (await Ears.clip(text, rate, voice)).arrayBuffer();
      const d = Ears.web ? (await new OfflineAudioContext(1, 1, 22050).decodeAudioData(file)).getChannelData(0) : Float32Array.from(new Int16Array(file.slice(44)), (v) => v / 32768);
      let a = 0, b = d.length - 1;
      while (a < b && Math.abs(d[a]) < 0.015) a++;
      while (b > a && Math.abs(d[b]) < 0.015) b--;
      return (b - a) / 22050 / (Ears.web ? rate / Ears.TEMPO : 1); // rekaman di web direkam satu tempo, lalu dipercepat atau dipelankan saat diputar
    } catch { return 0; }
  }

  /** x: {title, en, id, focus, slip, slipNote, voice, rate, tempo, mood, pass, tries} */
  function utter(x0) {
    const x = { title: "Ucapkan kalimat ini", tries: 3, voice: "m", focus: [], ...x0, en: fill(x0.en) };
    return warm(() => new Promise((go) => {
      const focus = new Set(x.focus.map(bare));
      const sent = el("p", "pl-sent big");
      sent.lang = "en";
      const row = lit(sent, x.en, { focus, voice: x.voice });
      const mic = micButton("Tekan, lalu ucapkan");
      let n = 0, last = null;
      run.asked += 1;
      const leave = () => {
        if (last) {
          run.spoken += 1;
          run.said.push({ en: x.en, ok: last.ok, unclear: last.unclear });
          K.markHard(learn(), last.ok ? [] : last.unclear.map(bare).filter((w) => w !== name().toLowerCase()).slice(0, 3), last.marks.filter((m) => m.c === 2).map((m) => bare(m.word)));
        }
        go();
      };
      const idle = (msg = "") => foot({ tone: msg ? "warn" : "", msg: msg && head(msg), label: "Lanjut", enabled: false, act: leave, side: { label: "Lewati", act: leave } });
      mic.node.addEventListener("click", async () => {
        if (live) return endTake();
        idle();
        row.clear();
        const r = await record(mic, { text: x.en, other: x.slip || "", quiet: 1.3, max: 14, onheard: row.heard }, idle);
        if (!r) return;
        n += 1;
        const g = last = K.grade(x, r);
        row.grade(g.marks);
        const more = [];
        if (g.far) more.push(`Yang terdengar: ${esc(quote(r.text))}. Ucapkan kalimat yang di layar, pelan saja.`);
        else {
          if (g.unclear.length) more.push(`Belum jelas: ${again(g.unclear)}. Ketuk katanya untuk mendengar contohnya.`);
          if (g.side === "lain") more.push(`${esc(x.slipNote.charAt(0).toUpperCase() + x.slipNote.slice(1))}. Ingat posisi mulutnya, lalu ulangi pelan.`);
          else if (g.side === "tengah") more.push(`Sebagian sudah pas. Di sebagian lagi, ${esc(x.slipNote)}.`);
          const almost = g.marks.filter((m) => m.c === 1).map((m) => m.word.replace(/[.,!?]+$/, ""));
          if (g.ok && almost.length && !more.length) more.push(`Hampir jelas: <span lang="en">${almost.map(esc).join(", ")}</span>`);
        }
        if (x.tempo && r.span && !g.far) {
          mic.busy(); // rekaman kedua jangan mulai selagi waktunya dihitung
          const t = await length(x.en, x.rate || kit.pace(), x.voice);
          if (t) more.push(`Waktumu ${comma(r.span.toFixed(1))} detik, contohnya ${comma(t.toFixed(1))} detik.`);
        }
        if (!sent.isConnected) return;
        const over = g.ok || n >= x.tries;
        kit.state("done");
        (g.ok ? sfx.ok : sfx.no)();
        mic.off(g.ok ? "Ulangi" : "Ucapkan lagi");
        mic.calm(over);
        foot({ tone: g.ok ? "ok" : "warn", msg: `${head(g.ok ? (g.score >= 95 ? "Sangat jelas." : "Sudah jelas.") : over ? "Tidak apa-apa. Kata ini disimpan untuk dilatih lagi." : g.far ? "Kalimatnya belum cocok." : "Hampir.")}${more.map((t) => `<span>${t}</span>`).join("")}`, label: over ? "Lanjut" : "Lanjut dulu", weak: !over, act: leave, side: mineSide(r) });
        if (over) mainFocus(); else mic.node.focus({ preventScroll: true });
      });
      kit.state("ask", { mic: () => mic.node.click() });
      stage(h2(x.title), x.mood && note(`Ucapkan dengan rasa <strong>${esc(x.mood)}</strong>.`), group("pl-ask", sent, x.id && el("small", "", idn(x.id)), listenRow(x.en, { voice: x.voice, rate: x.rate })), mic.node);
      idle();
      later(() => say(x.en, { voice: x.voice, rate: x.rate }));
    }), x.en, { voice: x.voice, rate: x.rate });
  }

  /** Pasangan bunyi: ucapan user diletakkan di antara dua kata. */
  function pair(p, sound) {
    const [a, idA, b, idB] = p, [right, other] = K.pairSay(p), single = !/\s/.test(a);
    const RESULT = {
      pas: ["Pas.", `Terdengar seperti ${single ? a : "kalimat yang diminta"}.`],
      tengah: ["Masih di tengah.", single ? `Belum jelas ${a} atau ${b}.` : "Bunyinya mulai terdengar, tetapi belum tegas."],
      lain: ["Hampir.", `Masih terdengar seperti ${single ? b : quote(other)}.`]
    };
    return warm(() => new Promise((go) => {
      const track = el("div", "sp-track", `<span lang="en">${esc(b)}</span><i><b hidden></b></i><span lang="en">${esc(a)}</span>`);
      const mic = micButton("Tekan, lalu ucapkan"), sent = el("p", "pl-sent big");
      sent.lang = "en";
      const row = lit(sent, right, { focus: new Set(single ? [bare(a)] : []), voice: "f" });
      let n = 0, last = null;
      run.asked += 1;
      const leave = () => {
        if (last) {
          const ok = last.side === "pas";
          run.spoken += 1;
          run.pairs.push(ok);
          if (single) K.markHard(learn(), last.side === "lain" ? [bare(a)] : [], ok ? [bare(a)] : []);
        }
        go();
      };
      const idle = (msg = "") => foot({ tone: msg ? "warn" : "", msg: msg && head(msg), label: "Lanjut", enabled: false, act: leave, side: { label: "Lewati", act: leave } });
      mic.node.addEventListener("click", async () => {
        if (live) return endTake();
        idle();
        row.clear();
        const r = await record(mic, { text: right, other, quiet: 1.1, max: 10, onheard: row.heard }, idle);
        if (!r) return;
        const g = K.gradePair(p, r);
        n += 1;
        if (!g.side && n < 3) return idle(`Ucapkan kalimat utuhnya: ${right}`);
        if (!g.side) Object.assign(g, { side: "lain", pos: -1 }); // tiga kali tidak terbaca: lanjut dulu, katanya dilatih lagi nanti
        last = g;
        const dot = track.querySelector("b"), ok = g.side === "pas", over = ok || n >= 3;
        const marks = K.grade({ en: right }, r).marks;
        if (single) marks[marks.length - 1].c = { pas: 2, tengah: 1, lain: 0 }[g.side]; // kata yang dilatih mengikuti letak titiknya
        row.grade(marks);
        dot.hidden = false;
        dot.style.left = `${50 + 41 * Math.max(-1.1, Math.min(1.1, g.pos))}%`;
        dot.className = g.side;
        kit.state("done");
        (ok ? sfx.ok : sfx.no)();
        mic.off(ok ? "Ulangi" : "Ucapkan lagi");
        mic.calm(over);
        foot({ tone: ok ? "ok" : "warn", msg: `${head(RESULT[g.side][0])}<span>${esc(RESULT[g.side][1])}${ok ? "" : ` ${esc(sound.how[p[4]])}`}</span>`, label: over ? "Lanjut" : "Lanjut dulu", weak: !over, act: leave, side: mineSide(r) });
        if (over) mainFocus(); else mic.node.focus({ preventScroll: true });
      });
      const card = (word, id, text, cls) => button(`<span class="hd"><strong lang="en">${esc(word)}</strong>${SPEAKER}</span><em>${esc(id)}</em>`, `pl-card small ${cls}`, () => say(text, { voice: "f" }));
      kit.state("ask", { mic: () => mic.node.click() });
      stage(h2("Bedakan dua bunyi"), group("sp-two", card(b, idB, other, ""), card(a, idA, right, "aim")), group("pl-ask", el("small", "", "Ucapkan:"), sent), track, mic.node, sound.mouth && button(glass ? "Tutup cermin" : "Buka cermin", "link-btn sp-left", mirror));
      idle();
      later(() => say(right, { voice: "f" }));
    }), right, { voice: "f" });
  }

  // ---------- Layar: jawaban bebas ----------
  const LAMPS = ["Jawaban", "Alasan", "Contoh"];
  const SILENT = { text: "", words: [], seconds: 0, typed: false, audio: null };
  /** Diucapkan atau diketik. x: {title, build, sec, quiet, timer, prep, lights, chips, say, voice, auto, once, tries, keep, mic, check(r, n)}
      check mengembalikan {tone, msg, show}. once: tanpa mengulang dan tanpa mengetik, seperti di ujian. */
  const answer = (x) => warm(() => new Promise((go) => {
    const mine = run, tries = x.once ? 1 : x.tries || 3;
    let n = 0, got = null, stopClock = () => {}, stopPrep = () => {};
    run.asked += 1;
    const mic = micButton(x.mic || "Tekan, lalu jawab");
    const text = el("p", "pl-live"); text.lang = "en";
    const lamps = x.lights && el("div", "sp-lamps", LAMPS.map((t) => `<span>${t}</span>`).join(""));
    const chips = x.chips && el("div", "sp-chips", x.chips.map(([e, i]) => `<span><b lang="en">${esc(e)}</b> ${esc(i)}</span>`).join(""));
    const clock = x.timer && el("div", "sp-clock", `<b>${mmss(x.sec)}</b><div class="progress-track"><div class="progress-fill" style="width:0"></div></div>`);
    const input = Object.assign(el("textarea", "pl-input"), { rows: 3, lang: "en", placeholder: "Tulis jawabanmu dalam bahasa Inggris", spellcheck: false });
    const more = el("div", "sp-more");
    const swap = button("", "link-btn sp-left", () => { if (live) live.cancel(); stopClock(); stopPrep(); run.typing = !run.typing; mode(); });

    const show = (t) => {
      text.textContent = t;
      if (lamps) K.lights(t).forEach((on, i) => lamps.children[i].classList.toggle("on", on));
      if (chips) x.chips.forEach(([e], i) => chips.children[i].classList.toggle("on", C.usesPhrase(t, e)));
    };
    let left = false; // "Lewati" bisa ditekan tepat saat rekamannya selesai
    const leave = () => {
      if (left) return;
      left = true;
      hush(); stopPrep();
      if (got && got.text) run.spoken += 1;
      if (x.keep && (got || x.once)) run.takes.push(got || SILENT);
      go();
    };
    const skip = { label: "Lewati", act: leave };
    const idle = (msg = "") => foot({ tone: msg ? "warn" : "", msg: msg && head(msg), label: "Lanjut", enabled: false, act: leave, side: skip });
    const send = () => { const t = input.value.trim(); if (t) settle({ ...SILENT, text: t, typed: true }); };
    const writing = () => foot({ label: "Kirim", enabled: !!input.value.trim(), act: send, side: got ? null : skip });
    input.addEventListener("input", () => { if (n < tries) writing(); });
    function mode() {
      const t = !!run.typing && !x.once;
      [mic.node, clock, text].forEach((e) => e && e.classList.toggle("hidden", t));
      input.classList.toggle("hidden", !t);
      swap.textContent = t ? "Jawab dengan suara" : "Ketik saja";
      swap.classList.toggle("hidden", !!x.once);
      if (got) return;
      if (t) { writing(); input.focus(); } else idle();
    }

    async function settle(r) {
      n += 1; got = r;
      show(r.text);
      if (x.once) return leave();
      foot({ label: "Memeriksa...", enabled: false });
      mic.busy(); // tanpa ini, rekaman kedua bisa mulai selagi yang pertama diperiksa
      const v = (x.check && (await x.check(r, n))) || { tone: "", msg: "" };
      if (run !== mine || !text.isConnected) return;
      kit.state("done", { mic: () => n < tries && !run.typing && mic.node.click() });
      if (v.tone) (v.tone === "ok" ? sfx.ok : sfx.no)();
      more.replaceChildren(...(v.show || []));
      const retry = !!v.again && n < tries; // salah: yang benar diucapkan dulu, baru lanjut
      mic.off(retry ? v.again : x.timer ? "Ulangi jawaban" : "Jawab lagi");
      mic.calm(!retry);
      if (n >= tries || v.last) { mic.node.classList.add("hidden"); swap.classList.add("hidden"); input.disabled = true; }
      foot({ tone: v.tone, msg: v.msg, label: retry ? "Lanjut dulu" : "Lanjut", weak: retry, act: leave, side: mineSide(r) });
      if (!retry) mainFocus(); else if (run.typing) { input.value = ""; input.focus(); } else mic.node.focus({ preventScroll: true });
    }
    async function begin() {
      if (live) return endTake();
      stopPrep();
      show("");
      idle();
      const onstart = () => {
        if (!clock) return;
        const t0 = Date.now(), fillBar = clock.querySelector(".progress-fill");
        stopClock = every(() => {
          const s = (Date.now() - t0) / 1000;
          clock.firstChild.textContent = s < x.sec ? mmss(x.sec - s) : "Selesaikan kalimatmu";
          fillBar.style.width = `${Math.min(100, (100 * s) / x.sec)}%`;
        }, 250);
      };
      let code = "";
      const r = await record(mic, { max: x.sec, quiet: x.quiet || 0, wait: x.timer ? 25 : 10, onpart: show, onstart }, (t, c) => { code = c; idle(t); });
      stopClock();
      if (clock) clock.firstChild.textContent = mmss(x.sec);
      if (r) settle({ ...r, typed: false }); else if (x.once && code === "no-speech") settle(SILENT);
    }
    mic.node.addEventListener("click", begin);

    kit.state("ask", { mic: () => mic.node.click() });
    stage(h2(x.title), ...x.build(), chips, lamps, clock, mic.node, input, text, more, swap);
    mode();
    const prepare = () => {
      if (!x.prep || run.typing || live) return;
      let s = x.prep;
      mic.label(`Mulai sekarang (${s})`);
      stopPrep = every(() => { s -= 1; if (s > 0) return mic.label(`Mulai sekarang (${s})`); stopPrep(); sfx.tap(); begin(); }, 1000);
    };
    // Kalau suaranya dipotong, say() tidak pernah selesai, jadi rekaman otomatis tidak ikut berjalan.
    if (x.say) later(async () => { await say(fill(x.say), { voice: x.voice }); if (run !== mine || !text.isConnected || live || got) return; if (x.auto && !run.typing) { sfx.tap(); begin(); } else prepare(); });
    else prepare();
  }), x.say || "", { voice: x.voice });

  // ---------- Grammar ----------
  const smart = () => !Ears.web && Ears.ready("llm");
  /** Memeriksa kalimat satu per satu. Di laptop dibantu otak Alex dan dibatasi waktunya, di web memakai aturan kesalahan yang umum. */
  async function proofread(takes, onstep) {
    const all = takes.flatMap((t) => K.sentences(t.text).map((s) => [s, t.words || []]));
    const most = smart() ? 16 : 60;
    const list = all.length <= most ? all : Array.from({ length: most }, (_, i) => all[Math.floor((i * all.length) / most)]);
    const found = [];
    let at = 0, done = 0, late = false;
    const lane = async () => {
      while (at < list.length && !late) {
        const i = at++, [s, words] = list[i];
        const f = smart() ? await C.check({ text: s }).catch(() => C.checkGrammar(s)) : C.checkGrammar(s);
        if (late) return;
        if (f && !K.misheard(words, f)) found[i] = f;
        done += 1;
        if (onstep) onstep(done, list.length);
      }
    };
    await Promise.race([Promise.all([lane(), lane()]), wait(25000)]);
    late = true;
    return { fixes: found.filter(Boolean), checked: done };
  }
  function keepFixes(fixes) {
    if (fixes.length) state.fixes = [...state.fixes, ...fixes.map((f) => ({ original: f.original, better: f.better, whyId: f.whyId, date: L.dayKey() }))].slice(-60);
  }
  const fixCard = (f) => group("sp-fix", el("p", "said", eng(f.original)), button(`${eng(f.better)}${SPEAKER}`, "sp-better", () => say(f.better)), f.whyId && el("small", "", esc(f.whyId)));
  /** Kalimat buatan sendiri: kata atau polanya harus ada, lalu grammarnya diperiksa. */
  const own = (ok, need, miss = "Belum memakai bagian yang diminta.") => async (r) => {
    if (!ok(r.text)) return { tone: "warn", msg: `${head(miss)}<span>${need}</span>` };
    if (C.wordCount(r.text) < 4) return { tone: "warn", msg: `${head("Terlalu pendek.")}<span>Tambahkan siapa, di mana, atau kapan.</span>` };
    const { fixes } = await proofread([r]);
    keepFixes(fixes);
    return fixes.length ? { tone: "warn", msg: head("Maksudnya sudah sampai. Lebih tepat begini:"), show: fixes.map(fixCard) } : { tone: "ok", msg: head("Kalimat yang bagus.") };
  };

  // ---------- Layar: dialog dan latihan cepat ----------
  /** Baris A dibacakan Alex, baris B giliran user. */
  const dialog = (lines) => warm(() => new Promise((go) => {
    const mine = run, page = el("div", "pl-story"), mic = micButton("Tekan, lalu ucapkan");
    let i = -1, turn = null, n = 0;
    const next = async () => {
      if (run !== mine) return;
      i += 1; n = 0;
      const at = i, x = lines[i], move = () => { if (at === i) next(); };
      if (!x) { mic.node.remove(); kit.state("done"); sfx.ok(); foot({ tone: "ok", msg: head("Dialog selesai."), label: "Lanjut", act: go }); return mainFocus(); }
      const me = x.who === "B", en = fill(x.en);
      const row = group(`st-line${me ? " me" : ""}`, el("div", "st-text", `<b>${me ? "Kamu" : "Alex"}</b><span class="en" lang="en">${esc(en)}</span><em>${idn(x.id)}</em>`), Object.assign(button(SPEAKER, "link-btn", () => say(en, { voice: me ? "f" : "m" })), { ariaLabel: "Dengar kalimat ini" }));
      page.append(row);
      mic.node.classList.toggle("hidden", !me);
      const st = document.getElementById("plStage");
      st.scrollTop = st.scrollHeight;
      if (!me) {
        kit.state("info");
        foot({ label: "Lanjut", act: () => { hush(); move(); } });
        if (lines[i + 2]) kit.preload(fill(lines[i + 2].en));
        await say(en);
        await wait(150);
        return move();
      }
      run.asked += 1;
      turn = { en, row, move, line: lit(row.querySelector(".en"), en) };
      kit.state("ask", { mic: () => mic.node.click() });
      idle();
      mic.node.focus({ preventScroll: true });
    };
    const idle = (msg = "") => foot({ tone: msg ? "warn" : "", msg: msg && head(msg), label: "Lanjut", enabled: false, side: { label: "Lewati", act: () => turn.move() } });
    mic.node.addEventListener("click", async () => {
      if (live) return endTake();
      const { en, line, move } = turn;
      line.clear();
      const r = await record(mic, { text: en, quiet: 1.3, max: 12, onheard: line.heard }, idle);
      if (!r) return;
      n += 1;
      const g = K.grade({ en, pass: 60 }, r);
      line.grade(g.marks);
      const done = () => { run.spoken += 1; run.said.push({ en, ok: g.ok, unclear: g.unclear }); move(); };
      if (g.ok || n > 1) { if (g.ok) sfx.ok(); mic.node.disabled = true; await wait(500); mic.node.disabled = false; return done(); }
      sfx.no();
      foot({ tone: "warn", msg: `${head("Sekali lagi.")}${g.unclear.length ? `<span>Perhatikan: ${again(g.unclear)}</span>` : ""}`, label: "Lanjut dulu", weak: true, act: done });
    });
    stage(h2("Dialog"), note("Alex membacakan bagiannya. Giliranmu, ucapkan kalimatmu."), page, mic.node);
    next();
  }), lines[0].en);

  /** Latihan pola: satu pola, enam isyarat, jawab secepatnya. Tujuannya menghapus kebiasaan menerjemahkan di kepala. */
  const drill = (d) => warm(() => new Promise((go) => {
    const mine = run;
    const intro = () => {
      kit.state("info");
      stage(h2("Latihan cepat"), note("Satu pola, enam isyarat. Begitu isyaratnya terdengar, langsung ucapkan kalimat utuhnya. Kamu punya sekitar 4 detik, jadi jangan menerjemahkan di kepala."),
        group("pl-ask", el("strong", "", eng(d.frame)), el("small", "", esc(d.frameId))),
        group("sp-demo", el("p", "", `Isyarat: ${eng(d.demo.cue)}`), el("p", "", `Jawabanmu: ${eng(d.demo.answer[0])}`)), listenRow(d.demo.answer[0]));
      foot({ label: "Mulai", act: start, side: { label: "Lewati", act: go } });
      later(() => say(fill(d.demo.answer[0])));
      d.cues.forEach((c) => kit.preload(fill(c.cue)));
    };
    async function start() {
      hush();
      const mic = micButton("Bersiap..."), out = [];
      const cue = el("p", "sp-cue"), dots = el("div", "sp-dots", d.cues.map(() => "<i></i>").join("")), text = el("p", "pl-live");
      cue.lang = text.lang = "en";
      mic.node.disabled = true;
      run.asked += 1;
      kit.state("ask");
      stage(h2("Latihan cepat"), group("pl-ask", el("small", "", eng(d.frame)), cue), dots, mic.node, text);
      foot({ label: "Lanjut", enabled: false });
      for (const [i, c] of d.cues.entries()) {
        cue.textContent = fill(c.cue); text.textContent = "";
        dots.children[i].className = "now";
        await say(fill(c.cue));
        if (run !== mine || !cue.isConnected) return;
        const t0 = Date.now();
        let why = "", code = "";
        const r = await record(mic, { max: 6, quiet: 0.8, wait: 4, onpart: (t) => { text.textContent = t; } }, (t, k) => { why = t; code = k; });
        mic.node.disabled = true;
        if (run !== mine || !cue.isConnected) return;
        if (!r && code !== "no-speech") return foot({ tone: "warn", msg: head(why), label: "Coba lagi", act: start, side: { label: "Lewati", act: go } });
        const ok = !!r && K.pattern(r.text, d, c).ok;
        out.push({ c, ok, text: r ? r.text : "", ms: Date.now() - t0 });
        text.textContent = r ? r.text : "(belum terdengar)";
        dots.children[i].className = ok ? "ok" : "no";
        (ok ? sfx.ok : sfx.no)();
        await wait(ok ? 450 : 900);
        if (run !== mine || !cue.isConnected) return;
      }
      const right = out.filter((o) => o.ok).length;
      if (out.some((o) => o.text)) run.spoken += 1;
      run.drill = Math.max(run.drill || 0, right);
      kit.state("done");
      stage(h2(`${right} dari 6 isyarat langsung benar`), note(right >= 5 ? "Polanya sudah keluar sendiri." : "Ulangi sekali lagi. Yang kedua biasanya jauh lebih cepat."),
        group("pl-meet", ...out.map((o) => button(`<span class="hd"><strong lang="en">${esc(fill(o.c.answer[0]))}</strong>${SPEAKER}</span><em${o.ok ? ' class="good"' : ""}>${o.ok ? "benar" : `terdengar: ${esc(o.text || "belum ada")}`}</em>`, "pl-card small", () => say(fill(o.c.answer[0]))))));
      foot({ label: "Lanjut", act: go, side: { label: "Ulangi latihan cepat", act: start } });
      mainFocus();
    }
    intro();
  }), d.demo.answer[0]);

  // ---------- Hasil ----------
  const ratio = (l) => `<b>${l.filter(Boolean).length} dari ${l.length}</b>`;
  /** Layar penutup. Latihan tercatat selesai kalau minimal setengah gilirannya benar-benar dijawab. */
  function finish(x, { title, lines = [], nodes = [], score = 0, base = 25 }) {
    const enough = run.spoken > 0 && run.spoken * 2 >= run.asked;
    let notes = [];
    if (enough) { if (!x.free) K.finish(learn(), x.id, { score }); notes = award({}, base).notes; } else save();
    let next = enough && !x.free ? follow(x.id) : null;
    if (next && next.note) { notes = [...notes, next.note]; next = null; }
    kit.state("end");
    kit.progress(1, 1, "");
    stage(group("pl-end", el("h2", "", esc(title)), ...lines.map((t) => el("p", "pl-score", t)), !enough && note("Latihan ini belum ditandai selesai. Jawab minimal setengahnya dulu."), ...notes.map((t) => el("p", "pl-win", esc(t))), ...nodes));
    if (enough) sfx.end();
    foot({ label: next ? next.label : "Selesai", act: () => { kit.close(); if (next) next.act(); }, side: next ? { label: "Cukup dulu", act: kit.close } : null });
    mainFocus();
  }
  /** Ringkasan latihan tahap 1 dan 2. */
  function summary(x) {
    const said = run.said.map((s) => s.ok), lines = [];
    if (run.quiz.length) lines.push(`${ratio(run.quiz)} soal dengar benar`);
    if (run.pairs.length) lines.push(`${ratio(run.pairs)} pasangan bunyi sudah pas`);
    if (said.length) lines.push(`${ratio(said)} kalimat jelas`);
    if (run.cases.length) lines.push(`${ratio(run.cases)} situasi dijawab dengan ungkapan yang cocok`);
    if (run.drill !== null) lines.push(`<b>${run.drill} dari 6</b> isyarat latihan cepat benar`);
    const words = [...new Set(run.said.flatMap((s) => (s.ok ? [] : s.unclear)))].slice(0, 6);
    const all = [...run.quiz, ...run.pairs, ...said, ...run.cases];
    finish(x, { title: `${x.title}: selesai`, lines, score: all.length ? Math.round((50 * all.filter(Boolean).length) / all.length) / 10 : 0, nodes: words.length ? [wordList("Ucapkan lagi yang ini", words)] : [] });
  }
  const wordList = (title, words) => group("sp-words", el("h3", "", esc(title)), ...words.map((w) => button(`<span lang="en">${esc(w)}</span>${SPEAKER}`, "word-btn", () => say(w))));

  /** Rapor lima aspek untuk tahap 3 sampai 6. model: [[inggris, indonesia]] */
  async function report(x, { task = {}, used = 0, model = [], voice = "m", nodes = [], base = 35, line }) {
    const mine = run, takes = run.takes.filter((t) => t.text);
    if (!takes.length) return finish(x, { title: x.title, base });
    const status = note("Kalimatmu diperiksa satu per satu.");
    kit.state("info");
    stage(h2("Menyusun rapor lisan"), status);
    foot({ label: "Lanjut", enabled: false });
    const { fixes, checked } = await proofread(takes, (n, of) => { status.textContent = `Kalimat ${n} dari ${of} sudah diperiksa.`; });
    if (run !== mine) return never();
    keepFixes(fixes);
    const r = K.rapor({ takes, task, used, fixes, checked, name: name() });
    K.markHard(learn(), r.unclear.slice(0, 5));
    K.keepReport(learn(), { id: x.id, title: x.title, date: L.dayKey(), avg: r.avg, level: r.level, list: r.list.map(({ key, name: nm, score }) => ({ key, name: nm, score })) });
    const many = takes.filter((t) => t.audio).length > 1;
    finish(x, { title: "Rapor lisan", base, score: r.avg, lines: [`<b>${comma(r.avg)} dari 5</b>, ${esc(r.level.toLowerCase())}`, ...(line ? [line] : [])], nodes: [
      el("div", "", raporRows(r.list, esc)),
      r.tip && el("p", "sp-tip", `<strong>Berikutnya:</strong> ${esc(r.tip)}`),
      ...nodes,
      r.unclear.length && wordList("Kata yang belum jelas", r.unclear),
      fixes.length && group("sp-fixes", el("h3", "", "Lebih natural begini"), ...fixes.map(fixCard)),
      model.length && fold("Contoh jawaban", models(model, voice)),
      fold("Yang tertulis dari ucapanmu", ...takes.map((t, i) => group("sp-mine", el("p", "", eng(t.text)), t.audio && button(`${SPEAKER}Dengar ${many ? `jawaban ${i + 1}` : "suaramu"}`, "link-btn", () => hearMe(t.audio))))),
      el("p", "fine", "Angka ini perkiraan aplikasi untuk melihat perkembanganmu, bukan nilai resmi.")
    ].filter(Boolean) });
  }

  // ---------- Layar khusus ----------
  /** Mendengar cerita tanpa teks. */
  const tale = (x) => warm(() => new Promise((go) => {
    const mine = run, dots = el("div", "sp-dots", x.lines.map(() => "<i></i>").join("")), box = el("div");
    let turn = 0;
    const leave = () => { turn += 1; hush(); go(); };
    const play_ = async (slow) => {
      const my = ++turn, off = () => my !== turn || run !== mine || !dots.isConnected;
      [...dots.children].forEach((d) => { d.className = ""; });
      for (const [i, [en]] of x.lines.entries()) {
        dots.children[i].className = "now";
        if (x.lines[i + 1] && !slow) kit.preload(x.lines[i + 1][0], { voice: x.voice });
        await say(en, { voice: x.voice, slow });
        if (off()) return;
        dots.children[i].className = "ok";
        await wait(250);
        if (off()) return;
      }
      foot({ label: "Lanjut ke pertanyaan", act: leave });
      if (!box.firstChild) box.append(fold("Lihat teksnya", models(x.lines, x.voice)));
    };
    kit.state("info");
    stage(h2(x.title), note("Dengarkan sampai selesai, tanpa teks. Setelah ini ada enam pertanyaan cepat dan satu pertanyaan pendapat, lalu kamu menceritakannya ulang."), dots, group("pl-speak-row", button("Putar dari awal", "btn btn-ghost listen", () => play_(false)), button("Putar pelan", "btn btn-ghost listen slow", () => play_(true))), box);
    foot({ label: "Lanjut ke pertanyaan", enabled: false, act: leave, side: { label: "Langsung ke pertanyaan", act: leave } });
    later(() => play_(false));
  }), x.lines[0][0], { voice: x.voice });
  /** Kocok kartu sampai dapat satu topik. */
  const shuffle = (x, pool, take) => () => new Promise((go) => {
    const mine = run, box = el("div", "sp-draw", "<strong>?</strong>"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pull = async () => {
      const c = K.draw(pool, learn().speak.cards);
      foot({ label: "Mengocok...", enabled: false });
      for (let i = 0; i < 10 && !calm; i++) {
        box.innerHTML = `<strong lang="en">${esc(fill(pool[(i * 7 + 3) % pool.length].t[0]))}</strong>`;
        await wait(50 + i * 12);
        if (run !== mine || !box.isConnected) return;
      }
      take(c);
      box.replaceChildren(...card(c)());
      sfx.tap();
      foot({ label: `Mulai, ${x.prep} detik untuk bersiap`, act: go, side: { label: "Kocok lagi", act: pull } });
      mainFocus();
    };
    kit.state("info");
    stage(h2(x.title), note(esc(x.about)), box);
    foot({ label: "Kocok kartu", act: pull });
  });
  const scenario = (x) => warm(() => new Promise((go) => {
    kit.state("info");
    stage(h2("Situasi"), phrase(x.place), note("Setelah ini kalimat pertama langsung diputar."));
    foot({ label: "Mulai", act: () => { hush(); go(); } });
    later(() => say(x.place[0], { voice: "f" }));
  }), x.place[0], { voice: "f" });
  /** Mengulang kalimat TOEFL: diputar sekali, lalu direkam sendiri. */
  const repeats = (x) => async () => {
    const mine = run;
    for (const [i, [en]] of x.repeat.entries()) {
      run.asked += 1;
      if (x.repeat[i + 1]) kit.preload(x.repeat[i + 1][0], { voice: "f", rate: 0.95 });
      let got = null;
      while (!got) {
        const mic = micButton("Dengarkan..."), word = note("Dengarkan.");
        mic.node.disabled = true;
        kit.state("ask");
        stage(h2(`Ulangi kalimatnya, ${i + 1} dari ${x.repeat.length}`), word, mic.node);
        foot({ label: "Lanjut", enabled: false });
        await wait(500);
        await say(en, { voice: "f", rate: 0.95 });
        if (run !== mine) return never();
        sfx.tap();
        word.textContent = "Sekarang ulangi persis.";
        mic.node.addEventListener("click", () => live && endTake());
        let why = "", code = "";
        const r = await record(mic, { max: Math.round(6 + C.wordCount(en) * 0.5), quiet: 1.8, wait: 5 }, (t, c) => { why = t; code = c; });
        mic.node.disabled = true;
        if (run !== mine) return never();
        if (r || code === "no-speech") got = { text: r ? r.text : "", score: r ? K.repeatScore(en, r.text).score : 0 };
        else await new Promise((again) => foot({ tone: "warn", msg: head(why), label: "Coba lagi", act: again }));
      }
      run.repeat.push(got);
      if (got.text) run.spoken += 1;
      await wait(500);
      if (run !== mine) return never();
    }
  };
  /** Alex ikut menebak. Tebakan yang benar berarti petunjuknya berhasil. Kalau meleset, yang menentukan tetap daftar petunjuknya. */
  async function guess(text) {
    if (!smart()) return "";
    const job = Ears.think([{ role: "system", content: "You play a guessing game. The player describes one common English word. Reply with the single most likely word." }, { role: "user", content: text }], { type: "object", properties: { word: { type: "string" } }, required: ["word"], additionalProperties: false }, undefined, 0.1);
    return Promise.race([job.then((r) => String(r.word || "").replace(/[^A-Za-z' -]/g, "").slice(0, 30)).catch(() => ""), wait(6000).then(() => "")]);
  }

  // ---------- Isi tiap latihan ----------
  /** Kali pertama memakai urutan materi. Kalau diulang, diacak supaya tidak hafal letaknya. */
  const some = (list, n, id) => (K.stepDone(learn(), id) ? L.shuffle([...list]) : list).slice(0, n);
  const table = (rows) => el("dl", "sp-how", rows.map(([a, b]) => `<div>${a ? `<dt>${a}</dt>` : ""}<dd>${b}</dd></div>`).join(""));
  const how = (x) => table(x.how.map((t) => { const m = t.match(/^(Lidah|Bibir|Suara|Rahang|Napas):\s*(.+)$/); return m ? [esc(m[1]), esc(m[2])] : ["", esc(t)]; }));
  const about = (x) => tell(x.title, () => [note(esc(x.trap)),
    x.mouth && group("sp-mouth", el("div", "", SpeakArt.mouth(x.mouth)), button("Buka cermin", "btn btn-ghost btn-sm", mirror), el("small", "", "Kameramu jadi cermin untuk mencocokkan bibir. Gambarnya tidak direkam.")), how(x)]);
  const words = (x) => deck("Dengar, lalu tirukan", "Ada jeda setelah setiap kata. Ucapkan di jeda itu.", x.words.map(([en, id]) => ({ en, id })), { small: true });
  const lines = (x, title) => x.say.map((s) => utter({ title, en: s.en, id: s.id, focus: s.focus, slip: s.slip, slipNote: x.slip }));
  const asked = (q, ...extra) => () => [group("pl-ask", el("strong", "", eng(q[0])), el("small", "", esc(q[1]))), listenRow(q[0], { voice: "f" }), ...extra];
  const topic = (x) => group("pl-ask", el("strong", "", eng(x.t[0])), el("small", "", esc(x.t[1])));
  const heard = (any, model) => (r) => { const ok = K.covers(r.text, [any])[0]; return { tone: ok ? "ok" : "warn", msg: `${head(ok ? "Benar." : "Belum pas.")}${model ? `<span>Contoh: ${eng(model)}</span>` : ok ? "" : `<span>Coba sebut: <strong lang="en">${esc(any[0])}</strong></span>`}` }; };
  const card = (c) => () => [topic(c), el("ul", "sp-help", c.help.map((h) => `<li>${esc(h)}</li>`).join("")), note(`Boleh mulai dengan: ${eng(c.start)}`)];
  const seen = (c) => { const m = learn().speak.cards; m[c.id] = (m[c.id] || 0) + 1; };
  const starts = (o) => `Mulai dengan: ${o.start.split(" / ").map(eng).join(" atau ")}`;
  const DONE = () => ({ tone: "", msg: head("Selesai. Ulangi kalau mau, atau lanjut.") });
  /** Petunjuk untuk lampu pertama yang belum menyala. Satu saja, supaya jelas apa yang diucapkan berikutnya. */
  const LAMP_TIP = { Jawaban: `Jawab dengan kalimat utuh, misalnya ${eng("I prefer tea.")}`, Alasan: `Tambahkan ${eng("because ...")} atau ${eng("the main reason is ...")}`, Contoh: `Tambahkan ${eng("for example, ...")} atau ${eng("last week ...")}` };
  const SMOOTH = [["I see your point, however", "Aku paham maksudmu, tetapi"], ["That may be true, but", "Itu mungkin benar, tetapi"], ["I agree with you on that, but", "Aku setuju soal itu, tetapi"]];
  const CLOSE = [["To sum up", "Kesimpulannya"], ["That's why I", "Karena itu aku"]];
  const sampleRows = (title, items) => fold(title, ...items.map((q) => group("sp-mine", el("p", "", `<strong>${eng(q.q[0])}</strong>`), button(`${eng(q.model)}${SPEAKER}`, "sp-better", () => say(fill(q.model), { voice: "f" })))));

  const FLOW = {
    bunyi: (x) => { const p = some(x.pairs, 4, x.id); return [about(x), words(x), ...p.slice(0, 3).map(ear), ...p.map((q) => pair(q, x)), ...lines(x, "Masukkan ke kalimat"), () => summary(x)]; },
    irama: (x) => [about(x), words(x), ...x.quiz.map((q) => pick({ title: q.q, say: q.say, options: q.options, right: q.right, why: esc(q.why), id: true })), ...x.pairs.map((q) => pair(q, x)), ...lines(x, "Ucapkan dengan iramanya"), () => summary(x)],
    lidah: (x) => [about(x), ...x.say.flatMap((s) => x.tempo.map((t, i) => utter({ title: `${["Pelan", "Normal", "Cepat"][i]}, tempo ${comma(t)}x`, en: s.en, id: s.id, rate: t, tempo: true, pass: 60, tries: 2 }))), () => summary(x)],
    tiru: (x) => [about(x), ...x.say.map((s, i) => utter({ title: "Tirukan nada dan perasaannya", en: s.en, id: s.id, focus: s.focus, mood: x.mood[i], voice: i % 2 ? "f" : "m", tempo: true, pass: 60, tries: 2 })), () => summary(x)],

    paket: (x) => [
      deck(x.title, x.about, x.ex.map((e) => ({ en: e.en, id: e.id, sub: e.when }))),
      ...(canTalk() ? x.ex : []).map((e) => utter({ title: "Tirukan ungkapannya", en: e.en, id: e.id, tries: 2, pass: 60 })),
      ...x.cases.map((c) => {
        const accept = c.ok.map((i) => fill(x.ex[i].en));
        return answer({ title: "Kamu bilang apa?", sec: 10, quiet: 1.2, tries: 2, build: () => [group("pl-ask", el("strong", "sp-case", esc(c.q))), fold("Lihat lagi ungkapannya", models(x.ex.map((e) => [e.en, e.id])))],
          check: (r, n) => { const ok = K.fit(r.text, accept).ok; run.cases[run.cases.length - (n > 1 ? 1 : 0)] = ok; return { tone: ok ? "ok" : "warn", msg: `${head(ok ? "Pas." : "Belum pas.")}${ok && accept.length < 2 ? "" : `<span>Yang cocok: ${accept.map(eng).join(" atau ")}</span>`}` }; } });
      }),
      ...(canTalk() ? [dialog(x.talk), drill(x.drill)] : []), // tanpa mikrofon, bagian yang hanya bisa diucapkan dilewati
      ...x.own.map((o) => answer({ title: "Setor kalimatmu sendiri", sec: 15, quiet: 1.5, build: () => [group("pl-ask", el("strong", "sp-case", esc(o.q))), note(starts(o))], check: own((t) => K.opens(t, fill(o.start)), starts(o)) })),
      () => summary(x)
    ],

    gambar: (x) => {
      const art = () => el("div", "sp-scene", SpeakArt.scene(x.art));
      return [
        deck("Lihat gambarnya", "Kata-kata ini akan kamu pakai untuk menceritakannya.", x.words.map(([en, id]) => ({ en, id })), { small: true, top: art }),
        ...x.ask.map((q) => answer({ title: "Jawab sambil melihat gambar", sec: 15, quiet: 1.4, say: q.en, voice: "f", build: () => [art(), ...asked([q.en, q.id])()], check: heard(q.any) })),
        answer({ title: `Ceritakan gambarnya, ${x.sec} detik`, sec: x.sec, timer: true, keep: true, mic: "Mulai bercerita", tries: 2, build: () => [art(), el("ul", "sp-help", x.ask.map((q) => `<li lang="en">${esc(q.en)}</li>`).join(""))], check: DONE }),
        () => report(x, { task: { sec: x.sec, points: x.ask.map((q) => q.any), tip: "Jawab dulu pertanyaan di bawah gambar satu per satu, lalu gabungkan jadi satu cerita." }, model: x.model })
      ];
    },

    cerita: (x) => [
      tale(x),
      ...x.ask.map((q) => answer({ title: "Jawab secepatnya", sec: 12, quiet: 1.2, say: q.en, voice: "f", auto: true, tries: 2, build: asked([q.en, q.id]), check: heard(q.any, q.answer) })),
      answer({ title: "Sekarang pendapatmu", sec: 30, quiet: 2, say: x.view.q[0], voice: "f", tries: 2, build: asked(x.view.q, fold("Contoh jawaban", models([x.view.model], "f"))), check: own((t) => C.wordCount(t) >= 6, `Tambahkan alasannya dengan ${eng("because")}.`, "Terlalu pendek.") }),
      answer({ title: `Ceritakan ulang, ${x.sec} detik`, sec: x.sec, timer: true, keep: true, mic: "Mulai bercerita", tries: 2, build: () => [note("Empat kata ini peganganmu. Kalimatnya bebas, pakai kata-katamu sendiri."), el("div", "sp-keys", x.keys.map((k) => `<b lang="en">${esc(k)}</b>`).join(""))], check: DONE }),
      () => report(x, { task: { sec: x.sec, story: true, points: x.points, tip: "Dengarkan ceritanya sekali lagi, lalu ceritakan ulang urut dari awal sampai akhir." }, model: x.lines, voice: x.voice })
    ],

    tebak: (x) => [
      tell(x.title, () => [note("Jelaskan kata rahasianya dalam bahasa Inggris sampai Alex bisa menebak. Kata itu sendiri dan dua kata terlarang tidak boleh terucap."), table([["Bendanya", eng("It's a kind of ...")], ["Gunanya", eng("You use it to ...")], ["Tempatnya", eng("You can find it in ...")]])]),
      ...x.words.map((w) => answer({ title: "Jelaskan tanpa menyebut katanya", sec: x.sec, quiet: 2.5, timer: true, keep: true, tries: 2, build: () => [group("sp-secret", el("strong", "", eng(w.w)), el("small", "", esc(w.id)), el("p", "", `Terlarang: ${w.ban.map((b) => `<s lang="en">${esc(b)}</s>`).join(" ")}`))],
        check: async (r, n) => {
          const t = K.taboo(r.text, w), g = t.said.length ? "" : await guess(r.text), hit = K.guessed(g, w), good = hit || t.ok;
          run.cases[run.cases.length - (n > 1 ? 1 : 0)] = good;
          return { tone: good ? "ok" : "warn", msg: `${head(t.said.length ? `Kata terlarang terucap: ${t.said.join(", ")}` : hit ? "Alex berhasil menebak." : t.ok ? "Petunjuknya cukup jelas." : "Petunjuknya masih kurang.")}${g && !hit ? `<span>Tebakan Alex: <strong lang="en">${esc(g)}</strong></span>` : ""}<span>Contoh: ${eng(w.model)}</span>` };
        } })),
      () => report(x, { task: { sec: 90, points: x.words.map((w) => w.clues), tip: "Sebutkan jenis bendanya, gunanya, lalu tempatnya. Tiga petunjuk itu biasanya cukup." }, line: `${ratio(run.cases)} kata berhasil dijelaskan` })
    ],

    are: (x) => [
      tell(x.title, () => [note("Jawaban yang enak didengar punya tiga bagian. Tiap bagian yang terucap menyalakan satu lampu."), table([["Jawaban", `Langsung ke intinya: ${eng("I prefer tea.")}`], ["Alasan", `Kenapa begitu: ${eng("because ...")} atau ${eng("the main reason is ...")}`], ["Contoh", `Bukti dari hidupmu: ${eng("for example, ...")} atau ${eng("last week ...")}`]])]),
      ...x.items.map((q) => answer({ title: "Jawab, beri alasan, beri contoh", sec: x.sec, timer: true, lights: true, keep: true, say: q.q[0], voice: "f", mic: "Mulai menjawab", build: asked(q.q),
        check: (r) => { const off = LAMPS.filter((_, i) => !K.lights(r.text)[i]); return { tone: off.length ? "warn" : "ok", msg: off.length ? `${head(`Lampu yang belum menyala: ${off.join(", ").toLowerCase()}`)}<span>${LAMP_TIP[off[0]]}</span>` : head("Tiga lampu menyala."), show: [fold("Contoh jawaban", models(q.model))] }; } })),
      () => report(x, { task: { sec: x.sec * x.items.length, topic: x.items.flatMap((q) => q.topic) } })
    ],

    kartu: (x) => {
      const pool = M.CARDS.filter((q) => q.kind === x.deck);
      let c = pool[0];
      return [
        shuffle(x, pool, (q) => { c = q; seen(q); }),
        () => answer({ title: `Bicara ${x.sec} detik`, sec: x.sec, prep: x.prep, timer: true, keep: true, tries: 2, build: card(c), check: DONE })(),
        () => report(x, { task: { sec: x.sec, topic: c.topic, story: x.deck === "cerita" } })
      ];
    },

    masalah: (x) => [
      tell(x.title, () => [topic(x), table([["1", "Sebutkan masalahnya."], ["2", "Beri dua jalan keluar."], ["3", "Pilih satu, lalu jelaskan alasannya."]]), fold("Butuh ide?", models(x.ideas))]),
      answer({ title: `Beri solusi, ${x.sec} detik`, sec: x.sec, timer: true, keep: true, mic: "Mulai bicara", tries: 2, chips: [["The problem is", "Masalahnya"], ["First", "Pertama"], ["Another", "Jalan lain"], ["because", "karena"]], build: () => [topic(x)], check: DONE }),
      () => report(x, { task: { sec: x.sec, topic: x.topic, points: x.points, tip: "Sebutkan masalahnya, beri dua jalan keluar, lalu pilih satu dan sebutkan alasannya." }, model: x.model })
    ],

    debat: (x) => {
      let alex = x.con;
      const side = () => new Promise((go) => {
        const choose = (pro) => { alex = pro ? x.con : x.pro; hush(); go(); };
        kit.state("ask");
        stage(h2(x.title), topic(x), listenRow(x.t[0]), note("Pilih pihakmu, Alex mengambil pihak lawan. Kamu membuka, Alex membantah, lalu kamu membalas dengan sopan."), group("acts", button("Aku setuju", "btn btn-primary", () => choose(true)), button("Aku tidak setuju", "btn btn-ghost", () => choose(false))));
        foot({ label: "Lanjut", enabled: false });
      });
      const round = (title, i, chips, sec = x.sec) => () => answer({ title, sec, timer: true, keep: true, mic: "Mulai bicara", tries: 1, chips, say: i < 0 ? "" : alex[i][0], build: () => (i < 0 ? [topic(x)] : [group("sp-alex", el("b", "", "Alex"), phrase(alex[i])), listenRow(alex[i][0])]) })();
      return [side, round("Sampaikan pendapat dan satu alasan", -1, [["I believe", "Aku yakin"], ["because", "karena"]]), round("Balas dengan sopan", 0, SMOOTH), round("Jawab pertanyaannya", 1, SMOOTH), round("Tutup debatnya", 2, CLOSE, 30),
        () => { const all = run.takes.map((t) => t.text).join(" "); return report(x, { task: { sec: x.sec * 3, topic: x.topic, need: 2 }, used: [...SMOOTH, ...CLOSE].filter(([p]) => C.usesPhrase(all, p)).length, model: alex === x.con ? x.pro : x.con }); }];
    },

    pidato: (x) => {
      const mineP = { hook: 0, points: new Set([0, 1]), close: 0 };
      const build = () => new Promise((go) => {
        const box = el("div", "sp-parts");
        const part = (title, list, on, act) => group("sp-part", el("h3", "", esc(title)), ...list.map((t, i) => { const b = button(`<span class="txt">${eng(t[0])}<small>${esc(t[1])}</small></span>`, "pl-opt", () => { act(i); draw(); }); b.classList.toggle("on", on(i)); b.setAttribute("aria-pressed", on(i)); return b; }));
        const draw = () => box.replaceChildren(
          part("Pembuka", x.hook, (i) => mineP.hook === i, (i) => { mineP.hook = i; }),
          part("Isi, pilih dua atau tiga", x.points, (i) => mineP.points.has(i), (i) => { if (mineP.points.has(i) && mineP.points.size > 2) mineP.points.delete(i); else mineP.points.add(i); }),
          part("Penutup", x.close, (i) => mineP.close === i, (i) => { mineP.close = i; }));
        kit.state("info");
        draw();
        stage(h2(x.title), note("Pidato yang kuat punya pembuka yang menarik, dua atau tiga isi, dan penutup yang diingat orang. Pilih bahannya di bawah."), box);
        foot({ label: "Pakai susunan ini", act: go });
      });
      const plan = () => { const l = [["Pembuka", x.hook[mineP.hook]], ...[...mineP.points].sort().map((i, k) => [`Isi ${k + 1}`, x.points[i]]), ["Penutup", x.close[mineP.close]]]; return table(l.map(([a, t]) => [a, eng(t[0])])); };
      return [build, () => answer({ title: `Berpidato, ${Math.round(x.sec / 60)} menit`, sec: x.sec, prep: 20, timer: true, keep: true, tries: 2, build: () => [plan(), note("Jelaskan tiap isi dengan alasan atau cerita singkat, jangan hanya dibaca. Ambil satu tarikan napas sebelum pindah bagian, dan tekan kata yang paling penting.")], check: DONE })(),
        () => report(x, { task: { sec: x.sec, topic: x.topic }, model: x.model })];
    },

    wawancara: (x) => [
      tell(x.title, () => [note(esc(x.about)), note(`Ada ${x.items.length} pertanyaan dari Maya. Tidak ada koreksi di tengah jalan, semuanya di rapor akhir.`)], { label: "Mulai wawancara" }),
      ...x.items.map((q, i) => answer({ title: `Pertanyaan ${i + 1} dari ${x.items.length}`, sec: x.sec, timer: true, keep: true, say: q.q[0], voice: "f", mic: "Mulai menjawab", tries: 1, build: asked(q.q, fold("Petunjuk", note(esc(q.tip)))) })),
      () => report(x, { task: { sec: x.sec * x.items.length, topic: x.items.flatMap((q) => q.topic) }, nodes: [sampleRows("Contoh jawaban per pertanyaan", x.items)] })
    ],

    toefl: (x) => [
      tell(x.title, () => [note("Susunan TOEFL iBT sejak Januari 2026: mengulang 7 kalimat yang makin panjang, lalu menjawab 4 pertanyaan wawancara. Setiap soal bernilai 0 sampai 5."), el("ul", "tx-rules", "<li>Kalimat diputar sekali, tanpa teks. Setelah bunyi pendek, ulangi persis.</li><li>Di wawancara tidak ada waktu persiapan. Bicara sampai 45 detik.</li><li>Rekaman berjalan sendiri, jadi siapkan mikrofonmu dulu.</li>"), note("Batas waktu tiap soal di sini perkiraan, karena ETS tidak menyebutkannya.")], { label: "Mulai simulasi" }),
      scenario(x), repeats(x),
      ...x.ask.map((q, i) => answer({ title: `Wawancara, ${i + 1} dari ${x.ask.length}`, sec: 45, timer: true, keep: true, once: true, auto: true, quiet: 5, say: q.q[0], voice: "f", mic: "Mulai menjawab", build: () => [note("Dengarkan pertanyaannya, lalu langsung jawab.")] })),
      () => {
        const got = run.repeat, talk = run.takes.map((t, i) => { const r = K.rapor({ takes: [t], task: { sec: 45, topic: x.ask[i].topic } }); return r.avg ? Math.max(1, Math.round(r.avg)) : 0; });
        const sum = (l) => l.reduce((a, b) => a + b, 0), a = sum(got.map((g) => g.score)), b = sum(talk);
        return report(x, { task: { sec: 180, topic: x.ask.flatMap((q) => q.topic) }, base: 60, line: `Perkiraan nilai mentah <b>${a + b} dari 55</b>: mengulang ${a} dari 35, wawancara ${b} dari 20`,
          nodes: [fold("Kalimat yang kamu ulangi", ...got.map((g, i) => group("sp-mine", el("p", "", `<strong>${g.score} dari 5</strong> ${eng(x.repeat[i][0])}`), el("small", "", `Terdengar: ${esc(g.text || "belum ada")}`)))), sampleRows("Pertanyaan dan contoh jawaban", x.ask)] });
      }
    ],

    tes: (x) => {
      const deal = (kind) => { const c = K.draw(M.CARDS.filter((q) => q.kind === kind), learn().speak.cards); seen(c); return c; };
      const a = deal(x.deck), b = deal(x.speech);
      return [
        tell(x.title, () => [note(esc(x.about)), table([["Pos 1", `Tatap muka: ${x.face.length} pertanyaan dari Maya.`], ["Pos 2", `Kartu pertanyaan: bicara ${x.talk} detik.`], ["Pos 3", `Kartu pidato: bicara ${x.long} detik.`]]), note("Koreksi dan nilainya keluar di akhir, dalam rapor lima aspek.")], { label: "Mulai tes" }),
        ...x.face.map((q, i) => answer({ title: `Pos 1: tatap muka, ${i + 1} dari ${x.face.length}`, sec: 40, timer: true, keep: true, say: q.q[0], voice: "f", mic: "Mulai menjawab", tries: 1, build: asked(q.q) })),
        answer({ title: `Pos 2: kartu pertanyaan, ${x.talk} detik`, sec: x.talk, prep: 10, timer: true, keep: true, tries: 1, build: card(a) }),
        answer({ title: `Pos 3: kartu pidato, ${x.long} detik`, sec: x.long, prep: 20, timer: true, keep: true, tries: 1, build: card(b) }),
        () => report(x, { base: 60, task: { sec: 40 * x.face.length + x.talk + x.long, topic: [...x.face.flatMap((q) => q.topic), ...a.topic, ...b.topic] } })
      ];
    }
  };

  // ---------- Membuka latihan ----------
  async function play(x, make, from = null) {
    const mine = run = kit.begin({ item: x, onClose: drop, typing: !canTalk(), takes: [], said: [], quiz: [], pairs: [], cases: [], repeat: [], drill: null, asked: 0, spoken: 0 });
    const screens = make(), of = screens.length - 1;
    for (let i = 0; i <= of; i++) {
      if (i < of) { const at = from ? from.at + i : i, all = from ? from.of : of; kit.progress(at, all, `${at + 1} dari ${all}`); }
      if (screens[i + 1] && screens[i + 1].warm) screens[i + 1].warm();
      await screens[i]();
      if (run !== mine) return;
      hush();
    }
  }
  function open(id) {
    const x = K.byId(id);
    if (!x) return;
    if (x.kind === "misi") return mission(x);
    if (!canTalk()) {
      if (!Ears.web && Ears.status.stt === "memuat") return toast("Alex masih bersiap mendengar. Tunggu beberapa detik, lalu tekan lagi.");
      if (/^(bunyi|irama|lidah|tiru|toefl)$/.test(x.kind)) toast("Latihan ini butuh mikrofon, dan mikrofonnya belum bisa dipakai.");
      if (x.kind === "toefl") return;
    }
    play(x, () => FLOW[x.kind](x));
  }
  /** Kata yang belum jelas dari semua latihan. */
  function hard() {
    const list = Object.entries(learn().speak.hard).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([w]) => w);
    if (!list.length) return toast("Belum ada kata yang perlu dilatih lagi.");
    const x = { id: "sulit", title: "Kata yang belum jelas", free: true };
    play(x, () => [...list.map((w) => utter({ title: x.title, en: `The word is ${w}.`, focus: [w] })), () => summary(x)]);
  }
  /** Setor kosakata: satu kalimat sendiri untuk tiap verb hari ini. */
  function deposit() {
    const l = learn(), list = L.shuffle(L.vocabToday(l).list.filter((w) => l.vocab[w.en])).slice(0, 5);
    if (!list.length) return toast("Pelajari verb hari ini dulu, lalu setorkan kalimatnya di sini.");
    const x = { id: "setor", title: "Setor kosakata", free: true };
    play(x, () => [...list.map((w, i) => answer({ title: "Buat satu kalimat tentang hidupmu", sec: 15, quiet: 1.5, say: w.en, build: () => [group("pl-ask", el("strong", "", eng(w.en)), el("small", "", esc(w.id))), listenRow(w.en), w.ex && fold("Lihat contoh", models([[w.ex, w.exId || ""]]))].filter(Boolean),
      check: async (r) => { const v = await own((t) => K.covers(t, [[w.en, ...L.v23(w)]])[0], `Pakai kata ${eng(w.en)} di kalimatmu.`)(r); run.cases[i] = run.cases[i] || v.tone === "ok" || !!v.show; return v; } })),
      () => finish(x, { title: "Setoran selesai", lines: [`<b>${run.cases.filter(Boolean).length} dari ${list.length}</b> kata sudah kamu pakai di kalimat sendiri`], base: 15 })]);
  }

  // ---------- 20 soal harian ----------
  const TOLD = {
    indo: () => ["Coba dalam bahasa Inggris.", ""],
    pendek: () => ["Terlalu pendek.", "Tambahkan siapa, di mana, kapan, atau alasannya."],
    pola: (x) => ["Pembukanya belum dipakai.", starts(x)],
    akhiran: (x, g) => ["Hampir. Bentuk katanya belum tepat.", `Perhatikan: ${g.ends.map((w) => `<b lang="en">${esc(w)}</b>`).join(", ")}`],
    kurang: (x, g) => ["Hampir. Ada kata yang kurang.", `Yang kurang: ${g.gone.map((w) => `<b lang="en">${esc(w)}</b>`).join(", ")}`],
    grammar: (x, g) => ["Maksudnya sudah sampai. Lebih tepat begini:", g.fix && g.fix.whyId && x.ok ? esc(g.fix.whyId) : ""],
    beda: () => ["Belum sama. Yang biasa diucapkan:", ""]
  };
  const ASK = {
    arti: (x) => ["Ucapkan dalam bahasa Inggris", [group("pl-ask", el("strong", "sp-case", esc(x.ask)))]],
    tanya: (x) => ["Sekarang kamu yang bertanya", [group("pl-ask", el("strong", "sp-case", esc(x.ask)))]],
    jawab: (x) => ["Jawab dengan kalimatmu sendiri", asked(x.q, fold("Lihat contoh jawaban", models([x.model])))()],
    pola: (x) => ["Buat kalimatmu sendiri", [group("pl-ask", el("strong", "sp-case", esc(x.ask))), note(starts(x)), fold("Lihat contoh", models([x.model]))]],
    lama: (x) => ["Kalimatmu yang pernah salah", [group("pl-ask", el("small", "", "Dulu kamu bilang:"), el("strong", "sp-old", eng(x.said))), x.why && note(esc(x.why)), note("Sekarang ucapkan yang benar.")]]
  };
  /** Satu soal. done(benar di percobaan pertama, benar setelah diperbaiki) dipanggil sesudah layarnya ditinggalkan. */
  const daily1 = (q, done) => {
    const x = K.question(q), title = ASK[x.kind](x)[0];
    let first = null, fixed = false;
    const screen = answer({ title, sec: 20, quiet: 1.5, tries: 3, say: x.q ? x.q[0] : "", voice: "f", build: () => ASK[x.kind](x)[1],
      check: async (r, n) => {
        let g = K.judge(x, r.text);
        const fix = g.kind === "grammar" && !x.ok ? g.parts : [];
        if (!x.ok && g.ok && smart()) { const { fixes } = await proofread([r]); if (fixes.length) { fix.push(...fixes); g = { ok: false, kind: "grammar" }; } }
        if (!x.ok && (g.ok || g.kind === "grammar") && fix.some((f) => K.misheard(r.words || [], f))) { const real = fix.filter((f) => !K.misheard(r.words || [], f)); fix.length = 0; fix.push(...real); if (!fix.length) g = { ok: true }; }
        if (n === 1) { first = g.ok; keepFixes(fix.filter((f) => !f.past)); } // tanpa pertanyaannya, "I eat" bukan kesalahan
        fixed = fixed || g.ok;
        if (g.ok) return { tone: "ok", last: true, msg: `${head(n > 1 ? "Sekarang sudah benar." : x.ok ? "Benar." : "Kalimat yang bagus.")}${g.aim && !g.full ? `<span>Lengkapnya: ${eng(g.aim)}</span>` : ""}`, show: x.model ? [fold("Contoh jawaban lain", models([x.model]))] : [] };
        const [h, more] = TOLD[g.kind](x, g);
        const show = g.aim ? [models([[g.aim, x.kind === "arti" ? x.ask : ""]])] : fix.length ? fix.map(fixCard) : g.kind === "pendek" || g.kind === "indo" ? [fold("Lihat contoh", models([x.model]))] : [];
        return { tone: "warn", msg: `${head(h)}${more ? `<span>${more}</span>` : ""}`, show, again: g.aim || fix.length ? "Ucapkan yang benar" : "Jawab lagi" };
      } });
    return Object.assign(async () => { await screen(); done(first, fixed); }, { warm: screen.warm });
  };
  /** Soal hari ini, dicicil juga boleh: berhenti di tengah, lalu dilanjutkan dari nomor yang sama. */
  function daily(more = false) {
    if (!canTalk() && !Ears.web && Ears.status.stt === "memuat") return toast("Alex masih bersiap mendengar. Tunggu beberapa detik, lalu tekan lagi.");
    const l = learn(), d = K.daily(l, state.fixes, L.dayKey(), more), of = d.list.length, x = { id: "harian", title: "Soal harian selesai", free: true };
    save();
    play(x, () => [...d.list.slice(d.at).map((q) => daily1(q, (first, fixed) => {
      d.res.push(first ? 2 : fixed ? 1 : 0); d.at += 1;
      if (first !== null) { L.count(l, "speakq"); K.keepDaily(l, q, first); }
      if (d.at >= of) l.speak.sets[d.n] = d.date;
      save();
    })), () => {
      const n = (k) => d.res.filter((r) => r === k).length;
      finish(x, { title: x.title, base: 30, lines: [`<b>${n(2)} dari ${of}</b> langsung benar`, ...(n(1) ? [`<b>${n(1)}</b> benar setelah diperbaiki`] : []), ...(n(0) ? [`<b>${n(0)}</b> belum`] : [])], nodes: [n(2) < of && note("Yang tadi salah keluar lagi di soal harian berikutnya, sampai kamu lancar.")].filter(Boolean) });
    }], { at: d.at, of });
  }
  /** Mengulang semua kalimat yang pernah salah. */
  function missed() {
    const l = learn(), list = K.missed(l, state.fixes).slice(0, 20), x = { id: "pernah-salah", title: "Kalimat yang pernah salah", free: true };
    if (!list.length) return toast("Tidak ada kalimat yang perlu diulang.");
    let good = 0;
    play(x, () => [...list.map((q) => daily1(q, (first) => { if (first !== null) { good += first; L.count(l, "speakq"); K.keepDaily(l, q, first); } save(); })), () => finish(x, { title: "Ulangan selesai", base: 20, lines: [`<b>${good} dari ${list.length}</b> langsung benar`] })]);
  }

  return { open, hard, deposit, daily, missed, _debug: () => ({ run, live }) };
};
