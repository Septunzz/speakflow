/* Layar latihan penuh: soal satu per satu, cerita, dan dengar santai. Aturan dan soalnya dari learn-core.js. */

const SPEAKER = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/></svg>';

const createPlayer = (ctx) => {
  "use strict";
  const { state, save, esc, toast, startRecognition, stopRecognition, stopSpeech, speakText, score } = ctx;
  const L = LearnCore;
  const $ = (id) => document.getElementById(id);
  const learn = () => state.learn;
  const box = $("player");
  let run = null;       // latihan yang sedang berjalan
  let view = null;      // tampilan soal saat ini
  let step = "off";     // ask, done, info, end
  let main = null;      // yang dikerjakan tombol utama
  let audioTurn = 0;
  let opener = null;

  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  // ---------- Suara ----------
  const PACE = { beginner: 0.85, intermediate: 0.95, advanced: 1.05 };
  const pace = (slow) => (slow ? 0.6 : PACE[state.aiLevel] || 0.9);
  async function say(text, { slow = false, voice = "m", rate } = {}) {
    stopSpeech();
    const my = ++audioTurn;
    const r = rate || pace(slow);
    // Versi web: kalimat tanpa rekaman (misalnya yang memuat nama user) dibacakan browser.
    if (!Ears.ready("tts") || (Ears.web && !Ears.has(text, voice))) return new Promise((ok) => speakText(text, r, ok));
    try {
      const url = await Ears.fetchSpeech(text, r, voice);
      if (my !== audioTurn) return;
      await Ears.playUrl(url);
    } catch { if (my === audioTurn) toast("Suaranya belum bisa diputar. Coba tekan tombol dengar lagi."); }
  }
  const hush = () => { audioTurn += 1; stopSpeech(); };
  const early = (text, voice) => { if (Ears.ready("tts")) Promise.resolve(Ears.clip(text, pace(false), voice)).catch(() => {}); }; // yang gagal diambil dicoba lagi saat diputar
  const preload = (x) => { if (x && x.say) early(x.say, x.voice || "m"); };

  let audio = null;
  function tone(notes) {
    if (!learn().sfx) return;
    try {
      audio = audio || new AudioContext();
      let t = audio.currentTime + 0.01;
      notes.forEach(([f, d, type = "sine", vol = 0.12]) => {
        const o = audio.createOscillator(), g = audio.createGain();
        o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(g).connect(audio.destination); o.start(t); o.stop(t + d);
        t += d * 0.6;
      });
    } catch { /* tanpa efek suara juga tidak apa-apa */ }
  }
  const sfx = { ok: () => tone([[660, 0.14], [990, 0.24]]), no: () => tone([[230, 0.2, "triangle"], [175, 0.3, "triangle"]]), end: () => tone([[523, 0.18], [659, 0.18], [784, 0.18], [1047, 0.45]]), tap: () => tone([[520, 0.06, "sine", 0.05]]) };

  // ---------- Kerangka ----------
  function open() {
    box.classList.toggle("wide", !!run.wide); // bacaan dan soal berdampingan
    if (box.classList.contains("hidden")) { opener = document.activeElement; box.classList.remove("hidden"); document.body.classList.add("no-scroll"); }
  }
  function close() {
    const was = run;
    hush(); stopRecognition();
    run = view = null; step = "off";
    if (was && was.onClose) was.onClose(); // latihan bicara membatalkan rekamannya
    box.classList.add("hidden");
    $("plSheet").classList.add("hidden");
    document.body.classList.remove("no-scroll");
    ctx.refresh();
    if (opener && opener.isConnected) opener.focus();
  }
  function stage(...nodes) { const s = $("plStage"); s.replaceChildren(...nodes.filter(Boolean)); s.scrollTop = 0; s.focus({ preventScroll: true }); }
  /** weak: tombolnya tidak biru, karena yang disarankan ada di tempat lain (misalnya mengucapkan sekali lagi). */
  function foot({ tone: t = "", msg = "", label = "Periksa", enabled = true, side = null, weak = false, act }) {
    const f = $("plFoot");
    f.className = `pl-foot ${t}`;
    $("plMsg").innerHTML = msg;
    const b = $("plMain");
    b.textContent = label;
    b.disabled = !enabled;
    b.classList.toggle("btn-ghost", weak);
    b.classList.toggle("btn-primary", !weak);
    main = act;
    const s = $("plSide");
    s.classList.toggle("hidden", !side);
    if (side) { s.textContent = side.label; s.onclick = side.act; }
  }
  const ready = (v) => { $("plMain").disabled = !v; };
  function bar() {
    const p = run.total ? Math.min(1, run.solved / run.total) : 0;
    $("plFill").style.width = `${Math.max(3, p * 100)}%`;
    $("plBar").setAttribute("aria-valuenow", Math.round(p * 100));
    const h = $("plHearts");
    if (run.maxWrong) h.innerHTML = `Boleh salah ${Math.max(0, run.maxWrong - run.wrong)} lagi`;
    else h.innerHTML = run.hearts && learn().useHearts && !run.broke ? `Nyawa ${L.hearts(learn())}` : `${Math.min(run.solved + 1, run.total)} dari ${run.total}`;
  }
  function sheet(html, buttons) {
    const s = $("plSheet");
    s.replaceChildren(el("div", "pl-sheet-in", html));
    const row = el("div", "pl-sheet-row");
    buttons.forEach(([label, cls, act]) => { const b = el("button", `btn ${cls}`, esc(label)); b.addEventListener("click", () => { s.classList.add("hidden"); act(); }); row.append(b); });
    s.firstChild.append(row);
    s.classList.remove("hidden");
    row.querySelector("button").focus();
  }
  function askQuit() {
    if (step === "end" || !run || run.free || (!run.solved && !run.wrong)) return close(); // free: tidak ada yang hilang kalau ditutup
    if (!run.live) hush(); // di simulasi, rekaman dan waktu tetap berjalan seperti di ujian
    sheet(`<h3>Keluar sekarang?</h3><p>${run.note || (run.saved ? "Bagian yang sudah selesai diperiksa sudah tersimpan. Sisanya bisa dilanjutkan nanti." : "Latihan ini belum selesai, jadi hasilnya belum tersimpan.")}</p>`, [["Lanjut latihan", "btn-primary", () => $("plStage").focus()], ["Keluar", "btn-ghost", close]]);
  }

  // ---------- Potongan tampilan ----------
  const heading = (t) => el("h2", "pl-title", esc(t));
  function speaker(x, big) {
    const d = el("div", `pl-speak-row${big ? " big" : ""}`);
    const a = el("button", "btn btn-ghost listen", `${SPEAKER}Dengar`);
    a.addEventListener("click", () => say(x.say, { voice: x.voice }));
    const b = el("button", "btn btn-ghost listen slow", "Pelan");
    b.addEventListener("click", () => say(x.say, { slow: true, voice: x.voice }));
    d.append(a, b);
    return d;
  }
  const bubble = (html) => el("div", "pl-ask", html);

  function options(x, { cls = "", sound = false, lang = "en" } = {}) {
    const list = el("div", `pl-opts ${cls}`);
    list.setAttribute("role", "radiogroup");
    let pick = -1;
    x.options.forEach((o, i) => {
      const b = el("button", "pl-opt", `<kbd>${i + 1}</kbd><span class="txt"${lang === "en" ? ' lang="en"' : ""}>${esc(o.text)}</span>`);
      b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", "false");
      b.addEventListener("click", () => {
        if (step !== "ask") return;
        pick = i;
        [...list.children].forEach((c, j) => { c.classList.toggle("on", j === i); c.setAttribute("aria-checked", j === i ? "true" : "false"); });
        if (sound) say(o.text); else sfx.tap();
        ready(true);
      });
      list.append(b);
    });
    return { list, value: () => pick, show: () => [...list.children].forEach((c, i) => { c.classList.toggle("right", i === x.right); c.classList.toggle("bad", i === pick && i !== x.right); c.disabled = true; }), key: (n) => list.children[n] && list.children[n].click() };
  }

  function tiles(x) {
    const wrap = el("div", "pl-build");
    const line = el("div", "pl-line");
    const bank = el("div", "pl-bank");
    line.setAttribute("aria-label", "Jawabanmu");
    let used = [];
    const draw = () => {
      line.replaceChildren(...used.map((i) => { const b = el("button", "tile", esc(x.tiles[i])); b.lang = "en"; b.addEventListener("click", () => { if (step !== "ask") return; used = used.filter((u) => u !== i); sfx.tap(); draw(); }); return b; }));
      [...bank.children].forEach((b, i) => { const u = used.includes(i); b.classList.toggle("gone", u); b.disabled = u; });
      ready(used.length > 0);
    };
    x.tiles.forEach((t, i) => { const b = el("button", "tile", esc(t)); b.lang = "en"; b.addEventListener("click", () => { if (step !== "ask" || used.includes(i)) return; used.push(i); sfx.tap(); draw(); }); bank.append(b); });
    wrap.append(line, bank);
    return { wrap, value: () => used.map((i) => x.tiles[i]).join(" "), back: () => { used.pop(); draw(); }, show: () => wrap.querySelectorAll("button").forEach((b) => { b.disabled = true; }) };
  }

  function typing(ph, numeric) {
    const i = el(numeric ? "input" : "textarea", "pl-input");
    i.placeholder = ph;
    if (!numeric) i.lang = "en";
    i.setAttribute("aria-label", ph);
    i.autocomplete = "off"; i.spellcheck = false; i.setAttribute("autocapitalize", "off");
    if (numeric) i.inputMode = "numeric"; else i.rows = 2;
    i.addEventListener("input", () => ready(!!i.value.trim()));
    return i;
  }

  // ---------- Jenis soal ----------
  const picker = (title, top, opt, auto = true) => (x) => {
    const o = options(x, opt);
    if (auto) setTimeout(() => step === "ask" && run && run.now === x && say(x.say, { voice: x.voice }), 250);
    return { nodes: [heading(title), top && top(x), o.list], value: () => (o.value() < 0 ? null : o.value()), show: o.show, key: o.key };
  };
  const gapHtml = (x) => esc(x.q).replace("___", '<span class="pl-gap"></span>');

  const VIEWS = {
    pickEn: picker("Pilih bahasa Inggrisnya", (x) => bubble(`<strong>${esc(x.id)}</strong>`), { sound: true }, false),
    pickId: picker("Apa artinya?", (x) => { const b = bubble(`<strong lang="en">${esc(x.en)}</strong>`); b.append(speaker(x)); return b; }, { lang: "id" }),
    syn: picker("Pilih arti yang paling dekat", (x) => { const b = bubble(`<strong lang="en">${esc(x.en)}</strong>`); b.append(speaker(x)); return b; }, {}),
    hearWord: picker("Kata apa yang kamu dengar?", (x) => speaker(x, true), {}),
    hearMeaning: picker("Dengarkan. Apa maksudnya?", (x) => speaker(x, true), { lang: "id" }),
    pair: picker("Mana yang kamu dengar?", (x) => speaker(x, true), {}),
    numPick: picker("Angka berapa?", (x) => speaker(x, true), { lang: "id" }),
    hearGap: picker("Lengkapi yang kamu dengar", (x) => { const b = bubble(`<span class="pl-sent" lang="en">${gapHtml(x)}</span>`); b.append(speaker(x)); return b; }, {}),
    gap: picker("Lengkapi kalimatnya", (x) => bubble(`<span class="pl-sent" lang="en">${gapHtml(x)}</span>${x.hint ? `<small>${esc(x.hint)}</small>` : ""}`), {}, false),

    build: (x) => { const t = tiles(x); return { nodes: [heading("Susun dalam bahasa Inggris"), bubble(`<strong>${esc(x.id)}</strong>`), t.wrap], value: t.value, show: t.show, back: t.back }; },
    fix: (x) => { const t = tiles(x); return { nodes: [heading("Betulkan kalimatmu sendiri"), bubble(`<small>Kamu pernah bilang ke Alex:</small><strong lang="en">${esc(x.said)}</strong>`), t.wrap], value: t.value, show: t.show, back: t.back }; },
    hearBuild: (x) => { const t = tiles(x); setTimeout(() => step === "ask" && run && run.now === x && say(x.say, { voice: x.voice }), 250); return { nodes: [heading("Susun yang kamu dengar"), speaker(x, true), t.wrap], value: t.value, show: t.show, back: t.back }; },

    type: (x) => { const i = typing("Tulis yang kamu dengar"); setTimeout(() => step === "ask" && run && run.now === x && say(x.say, { voice: x.voice }), 250); return { nodes: [heading("Tulis yang kamu dengar"), speaker(x, true), i], input: i, value: () => i.value, show: () => { i.disabled = true; } }; },
    typeWord: (x) => { const i = typing("Tulis bahasa Inggrisnya"); return { nodes: [heading("Tulis bahasa Inggrisnya"), bubble(`<strong>${esc(x.id)}</strong>${x.hint ? `<small>${esc(x.hint)}</small>` : ""}`), i], input: i, value: () => i.value, show: () => { i.disabled = true; } }; },
    form: (x) => { const i = typing(`Tulis ${x.ask}`); return { nodes: [heading(x.ask === "V3" ? "Tulis bentuk ketiganya (V3)" : "Tulis bentuk lampaunya (V2)"), bubble(`<strong lang="en">${esc(x.base)}</strong><small>${esc(x.id)}. ${x.ask === "V3" ? "V3 dipakai sesudah have dan be: I have ___, it was ___." : "V2 dipakai untuk kejadian yang sudah lewat: Yesterday I ___."}</small>`), i], input: i, value: () => i.value, show: () => { i.disabled = true; } }; },
    numType: (x) => { const i = typing(x.hint, true); setTimeout(() => step === "ask" && run && run.now === x && say(x.say), 250); return { nodes: [heading(x.ask), speaker(x, true), i], input: i, value: () => i.value, show: () => { i.disabled = true; } }; },

    match: (x) => {
      const g = el("div", "pl-match");
      const cols = [el("div"), el("div")];
      let sel = null, left = x.pairs.length;
      const missed = new Set();
      const mk = (w, side) => {
        const hide = side === 0 && x.sound;
        const b = el("button", "pl-opt", `<span class="txt"${side ? "" : ' lang="en"'}>${hide ? `${SPEAKER}Dengar` : esc(side ? w.id : w.en)}</span>`);
        if (hide) b.dataset.hidden = "1";
        b.addEventListener("click", () => {
          if (step !== "ask") return;
          if (side === 0) say(w.en); else if (!sel) sfx.tap();
          if (!sel || sel.side === side) { if (sel) sel.b.classList.remove("on"); sel = { b, w, side }; b.classList.add("on"); return; }
          const a = sel; sel = null; a.b.classList.remove("on");
          if (a.w === w) {
            [a.b, b].forEach((e) => { e.classList.add("right"); e.disabled = true; });
            const h = side === 0 ? b : a.b;
            if (h.dataset.hidden) h.querySelector(".txt").textContent = w.en;
            if (side === 1) sfx.ok();
            if (!--left) setTimeout(() => run && run.now === x && check(), 350);
          } else {
            missed.add(side === 0 ? w.en : a.w.en);
            [a.b, b].forEach((e) => { e.classList.add("bad"); setTimeout(() => e.classList.remove("bad"), 500); });
            sfx.no();
          }
        });
        return b;
      };
      x.left.forEach((w) => cols[0].append(mk(w, 0)));
      x.rightSide.forEach((w) => cols[1].append(mk(w, 1)));
      g.append(...cols);
      return { nodes: [heading(x.sound ? "Dengar, lalu pasangkan" : "Pasangkan kata dan artinya"), g], value: () => (left ? null : missed), show: () => {}, auto: true };
    },

    speak: (x) => {
      const mic = el("button", "btn btn-primary mic", "<b>Tekan, lalu ucapkan</b>");
      const live = el("p", "pl-live");
      const words = el("p", "pl-sent big", esc(x.en));
      words.lang = live.lang = "en";
      const scene = bubble("");
      scene.append(words, el("small", "", esc(x.id || "")), speaker(x));
      let rec = null, tries = 0, result = null;
      const label = (t) => { mic.lastChild.textContent = t; };
      mic.addEventListener("click", () => {
        if (step !== "ask") return;
        if (rec) { if (rec.local) { label("Menilai..."); rec.stop(); } else stopRecognition(); return; }
        let text = "", last = "";
        hush();
        rec = startRecognition({
          mode: "lesson",
          onResult: ({ finalChunk, interim }) => { if (finalChunk) text = `${text} ${finalChunk}`.trim(); last = interim; live.textContent = text || interim; },
          onEnd: () => {
            rec = null; mic.classList.remove("on"); mic.style.removeProperty("--level");
            if (!run || run.now !== x || step !== "ask") return;
            const heard = L.digitsToWords(text || last);
            if (!heard) { label("Coba lagi"); return; }
            tries += 1;
            const r = score(L.digitsToWords(x.en), heard);
            words.innerHTML = r.diff.map((d) => `<span class="${d.ok ? "good" : "miss"}">${esc(d.word)}</span>`).join(" ");
            result = { ok: r.score >= 70, score: r.score, heard, unclear: r.diff.filter((d) => !d.ok).map((d) => d.word) };
            if (result.ok || tries >= 3) { check(); return; }
            sfx.no();
            label("Ucapkan lagi");
            foot({ tone: "warn", msg: `<strong>Hampir.</strong> Yang terdengar: "${esc(heard.replace(/[.,!?]+$/, ""))}". Ulangi, perhatikan kata yang merah.`, label: "Lanjut dulu", act: check, side: skipSide(x) });
          }
        });
        if (rec) rec.onwork = () => label("Menilai...");
        if (rec) { mic.classList.add("on"); label("Mendengarkan..."); live.textContent = ""; rec.onlevel = (v) => mic.style.setProperty("--level", Math.min(1, v * 2)); }
      });
      setTimeout(() => step === "ask" && run && run.now === x && say(x.say, { voice: x.voice }), 250);
      return { nodes: [heading("Ucapkan kalimat ini"), scene, mic, live], value: () => result || { ok: false, heard: "", unclear: [] }, show: () => { mic.disabled = true; label("Sudah dinilai"); } };
    }
  };

  function meet(x) {
    const list = el("div", "pl-meet");
    let auto = true;
    const cards = x.words.map((w) => {
      const f = w.verb ? L.v23(w) : null;
      const b = el("button", "pl-card", `<span class="hd"><strong lang="en">${esc(w.en)}</strong>${f ? `<span class="v23" lang="en">${esc(f[0])}, ${esc(f[1])}</span>` : ""}${SPEAKER}</span><em>${esc(w.id)}</em>${w.ex ? `<small><span lang="en">${esc(w.ex)}</span><br>${esc(w.exId)}</small>` : ""}`);
      b.addEventListener("click", () => { auto = false; say(w.ex ? `${w.en}. ${w.ex}` : w.en); });
      list.append(b);
      return b;
    });
    stage(heading(x.words[0].verb ? "Verb baru" : "Kata baru"), el("p", "pl-note", "Dengarkan dan tirukan. Tekan katanya untuk mendengar lagi beserta contohnya."), list);
    step = "info";
    foot({ label: "Lanjut", act: () => { auto = false; run.solved += 1; next(); } });
    (async () => {
      await wait(350);
      for (let i = 0; i < cards.length && auto && run && run.now === x && step === "info"; i++) {
        cards[i].classList.add("on");
        await say(x.words[i].en);
        cards[i].classList.remove("on");
        await wait(250);
      }
    })();
  }

  // ---------- Alur latihan ----------
  function skipSide(x) {
    if (x.kind === "speak") return { label: "Sedang tidak bisa bicara", act: () => mute("canSpeak") };
    if (/^hear|^type$/.test(x.kind) && run.mode !== "listen") return { label: "Sedang tidak bisa mendengar", act: () => mute("canHear") };
    return { label: "Tidak tahu", act: () => { if (step === "ask") check(true); } };
  }
  /** Mengganti sisa soal bicara atau mendengar di latihan ini saja. */
  function mute(what) {
    if (step !== "ask") return;
    hush(); stopRecognition();
    run.can[what] = false;
    const b = L.builder({ name: ctx.name() });
    const swap = (x) => {
      if (what === "canSpeak") return x.kind !== "speak" ? x : run.can.canHear ? b.hearBuild(x) : b.build(x);
      if (x.kind === "hearWord") return b.pickId(x.word);
      if (/^(hearBuild|hearMeaning|hearGap|type)$/.test(x.kind)) return x.id ? b.build(x) : null;
      return x.kind === "match" ? { ...x, sound: false } : x;
    };
    const before = run.queue.length + 1;
    run.queue = [run.now, ...run.queue].map(swap).filter(Boolean);
    run.total -= before - run.queue.length;
    toast(what === "canSpeak" ? "Soal bicara diganti untuk latihan ini." : "Soal mendengar diganti untuk latihan ini.");
    next();
  }

  function start(opts) {
    run = { mode: "lesson", hearts: false, maxWrong: 0, again: true, can: { canSpeak: true, canHear: true }, ...opts, queue: [...opts.items], total: opts.items.length + (opts.offset || 0), solved: opts.offset || 0, wrong: opts.wrong || 0, first: opts.first || 0, asked: opts.asked || 0, combo: 0, best: 0, missed: [], began: opts.began || Date.now(), broke: false };
    open();
    if (!run.queue.length) { toast("Belum ada soal untuk latihan ini."); return close(); }
    next();
  }

  function next() {
    hush(); stopRecognition();
    if (!run) return;
    bar();
    const x = run.queue.shift();
    if (!x) return finish();
    run.now = x;
    preload(x);
    preload(run.queue[0]);
    if (x.kind === "meet") { meet(x); return; }
    step = "ask";
    view = VIEWS[x.kind](x);
    stage(x.retry ? el("p", "pl-note", "Soal yang tadi. Coba sekali lagi.") : null, ...view.nodes);
    foot({ enabled: false, act: check, side: view.auto ? null : skipSide(x), label: x.kind === "speak" ? "Lanjut" : "Periksa" });
    if (view.input) view.input.focus();
  }

  function check(skipped) {
    if (step !== "ask") return;
    const x = run.now;
    const v = skipped === true ? null : view.value();
    let ok = false, note = "", title = "";
    if (x.options) ok = v === x.right;
    else if (x.kind === "numType") ok = v !== null && L.gradeNumber(x, v);
    else if (x.kind === "match") { v.forEach((en) => L.markWord(learn(), en, false)); ok = v.size <= 2; x.refs = x.refs.filter((r) => !v.has(r)); }
    else if (x.kind === "speak") { ok = !!(v && v.ok); if (ok) title = v.score >= 95 ? "Sangat jelas." : "Sudah jelas."; if (v && v.unclear.length) note = `Latih lagi: <strong>${v.unclear.map(esc).join(", ")}</strong>`; }
    else if (x.exact) ok = v !== null && x.exact.includes(v.trim().toLowerCase().replace(/\s+/g, " "));
    else {
      const r = v === null ? { ok: false, marks: null } : L.gradeText(x.en, v, x.alt);
      ok = r.ok;
      if (r.almost) note = `Hati-hati ejaannya: <strong>${esc(x.en)}</strong>`;
      if (!ok && r.marks && x.kind === "type") note = `<span class="pl-marks">${r.marks.map((m) => `<span class="${m.ok ? "good" : "miss"}">${esc(m.word)}</span>`).join(" ")}</span>`;
    }
    step = "done";
    hush(); stopRecognition();
    view.show();
    const soft = x.kind === "speak"; // gagal bicara tidak mengurangi nyawa
    if (!x.retry) { run.asked += 1; if (ok) run.first += 1; }
    L.record(learn(), x, ok);
    if (ok) {
      run.solved += 1; run.combo += 1; run.best = Math.max(run.best, run.combo);
      L.count(learn(), "combo", run.combo);
      sfx.ok();
    } else {
      run.combo = 0; sfx.no();
      if (!soft) run.wrong += 1;
      if (!run.missed.some((m) => m.en === x.en)) run.missed.push(x);
      if (run.again && !run.maxWrong && !soft) run.queue.push({ ...x, retry: true }); else run.solved += 1;
      if (run.hearts && learn().useHearts && !run.broke && !soft) L.loseHeart(learn());
    }
    save();
    bar();
    if (x.sound !== true && x.kind !== "match" && !(ok && /^(hear|type$|pair|num|speak)/.test(x.kind))) say(x.say, { voice: x.voice });
    foot({ tone: ok ? "ok" : soft ? "warn" : "no", msg: feedback(x, ok, note, title, v), label: "Lanjut", act: after });
    $("plMain").focus({ preventScroll: true });
  }

  function feedback(x, ok, note, title, v) {
    const head = title || (ok ? "Benar." : x.kind === "speak" ? "Belum jelas. Nanti dilatih lagi." : "Belum tepat.");
    const rows = [];
    if (x.kind === "match") { if (!ok) rows.push("Beberapa pasangan masih tertukar. Kata itu akan muncul lagi di latihan ulang."); }
    else if (x.kind === "pair") rows.push(`Yang diucapkan <strong>${esc(x.say)}</strong> (${esc(x.id)}). Bandingkan: <button class="link-btn" lang="en" data-voice="f" data-say="${esc(x.say)}">${esc(x.say)}</button> <button class="link-btn" lang="en" data-voice="f" data-say="${esc(x.other)}">${esc(x.other)}</button>`);
    else if (/^num/.test(x.kind)) rows.push(`<strong>${esc(x.answer)}</strong> dibaca: ${esc(x.en)}`);
    else {
      const key = x.kind === "pickId" ? x.id : x.kind === "syn" ? x.answer : x.exact ? x.exact.join(" atau ") : x.en;
      if (!ok && x.kind !== "speak") rows.push(`Jawabannya: <strong${x.kind === "pickId" ? "" : ' lang="en"'}>${esc(key)}</strong>`);
      if (x.word && x.word.verb && x.kind !== "speak") rows.push(`<span lang="en">${esc([x.word.en, ...L.v23(x.word)].join(", "))}</span>: ${esc(x.word.id)}`);
      else if (x.id && !/^(build|pickId|pickEn|typeWord|speak)$/.test(x.kind)) rows.push(esc(x.id));
      if (x.word && x.word.ex && /^(pickEn|pickId|hearWord|typeWord|syn|form)$/.test(x.kind)) rows.push(`<span lang="en">${esc(x.word.ex)}</span>`);
    }
    if (note) rows.push(note);
    if (x.why && !(x.word && x.word.verb) && (!ok || x.kind === "gap" && !x.word || x.kind === "fix")) rows.push(esc(x.why));
    else if (!ok && x.kind === "build" && v) { const g = CoachCore.checkGrammar(v); if (g && L.gradeText(x.en, g.better, x.alt).ok) rows.push(esc(g.whyId)); }
    return `<strong class="pl-head">${esc(head)}</strong>${rows.map((r) => `<span>${r}</span>`).join("")}`;
  }

  function after() {
    if (run.maxWrong && run.wrong > run.maxWrong) return finish(true);
    if (run.hearts && learn().useHearts && !run.broke && learn().hearts <= 0) {
      sheet("<h3>Nyawamu habis</h3><p>Nyawa kembali satu setiap 20 menit. Latihan ulang mengisinya sampai penuh sekarang juga.</p>", [
        ["Latihan ulang", "btn-primary", () => { const go = run.onReview; close(); go(); }],
        ["Tetap lanjut", "btn-ghost", () => { run.broke = true; next(); }]
      ]);
      return;
    }
    next();
  }

  function finish(failed = false) {
    hush();
    const r = { failed, asked: run.asked, first: run.first, wrong: run.wrong, best: run.best, broke: run.broke, perfect: !failed && run.wrong === 0 && run.first === run.asked, seconds: Math.round((Date.now() - run.began) / 1000), missed: run.missed };
    const out = run.onFinish(r) || {};
    save();
    step = "end";
    const time = r.seconds < 60 ? `${r.seconds} detik` : `${Math.round(r.seconds / 60)} menit`;
    const page = el("div", "pl-end");
    page.innerHTML = `<h2>${esc(out.title || (failed ? "Belum lulus kali ini" : "Latihan selesai"))}</h2>
      ${out.text ? `<p class="pl-note">${esc(out.text)}</p>` : ""}
      ${r.asked ? `<p class="pl-score"><b>${r.first} dari ${r.asked}</b> langsung benar, ${time}</p>` : ""}
      ${(out.notes || []).map((n) => `<p class="pl-win">${esc(n)}</p>`).join("")}
      ${r.missed.length ? `<div class="pl-missed"><h3>Ingat lagi yang ini</h3>${r.missed.filter((m) => m.en && m.kind !== "match").slice(0, 8).map((m) => `<button class="pl-card" data-say="${esc(m.say)}" data-voice="${m.voice || "m"}"><span class="hd"><strong lang="en">${esc(m.answer && /^num/.test(m.kind) ? m.answer : m.en)}</strong>${SPEAKER}</span><em>${esc(/^num/.test(m.kind) ? m.en : m.id || m.why || "")}</em></button>`).join("")}</div>` : ""}`;
    stage(page);
    $("plFill").style.width = "100%";
    $("plHearts").innerHTML = "";
    if (!failed) sfx.end();
    foot({ label: out.next ? out.next.label : "Selesai", act: () => { const n = out.next; if (n) n.act(); else close(); }, side: out.next ? { label: "Cukup dulu", act: close } : null });
    $("plMain").focus({ preventScroll: true });
    ctx.refresh();
  }

  // ---------- Cerita ----------
  /** Baris demi baris: didengar dulu, baru teksnya muncul. Setelah itu latihan dari isi cerita. */
  function story(s, { onFinish, drill = true } = {}) {
    run = { mode: "listen", story: s, total: s.steps.length + (drill ? 5 : 0), solved: 0, wrong: 0, first: 0, asked: 0, combo: 0, best: 0, began: Date.now(), missed: [], can: { canSpeak: true, canHear: true } };
    const mine = run;
    open();
    bar();
    const page = el("div", "pl-story");
    page.append(el("h2", "pl-title", esc(s.title)), el("p", "pl-note", `${esc(s.about || "")} Teks muncul setelah suaranya selesai. Tekan teksnya untuk melihat arti.`));
    stage(page);
    const steps = [...s.steps];
    const lines = steps.filter((x) => x.en);
    lines.slice(0, 2).forEach((x) => early(x.en, x.voice));
    const down = () => { const st = $("plStage"); st.scrollTo({ top: st.scrollHeight, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); };

    const go = async () => {
      if (run !== mine) return;
      const x = steps.shift();
      if (!x) {
        const base = { offset: mine.solved, wrong: mine.wrong, first: mine.first, asked: mine.asked, began: mine.began };
        if (!drill) { run.onFinish = onFinish; return finish(); }
        return start({ mode: "listen", items: L.makeStoryDrill(lines, { name: ctx.name() }), onFinish, ...base });
      }
      step = "info";
      if (x.ask) return question(x);
      const row = el("div", `st-line ${x.voice}`);
      const play = el("button", "link-btn", SPEAKER);
      play.setAttribute("aria-label", `Ulangi ucapan ${x.who}`);
      const text = el("button", "st-text", `<b>${esc(x.who)}</b><span class="en wait" lang="en">...</span><em class="hidden">${esc(x.id)}</em>`);
      text.setAttribute("aria-label", "Tampilkan arti");
      play.addEventListener("click", () => say(x.en, { voice: x.voice }));
      const reveal = () => { const e = text.querySelector(".en"); e.textContent = x.en; e.classList.remove("wait"); text.removeAttribute("aria-label"); };
      text.addEventListener("click", () => { if (text.querySelector(".wait")) return reveal(); text.querySelector("em").classList.toggle("hidden"); });
      row.append(text, play);
      page.append(row);
      down();
      const nextLine = steps.find((y) => y.en);
      if (nextLine) early(nextLine.en, nextLine.voice);
      let moved = false;
      foot({ label: "Lanjut", act: () => { if (moved) return; moved = true; reveal(); mine.solved += 1; bar(); go(); }, side: { label: "Dengar pelan", act: () => say(x.en, { slow: true, voice: x.voice }) } });
      await say(x.en, { voice: x.voice });
      if (run === mine) reveal();
    };
    const question = (x) => {
      const opts = L.shuffle([x.right, ...x.wrong]);
      const q = { options: opts.map((text) => ({ text })), right: opts.indexOf(x.right) };
      const o = options(q, { lang: "id" });
      const card = el("div", "st-ask", `<h3>${esc(x.ask)}</h3>`);
      card.append(o.list);
      page.append(card);
      step = "ask";
      view = { key: o.key };
      run.now = q;
      foot({ enabled: false, act: () => {
        if (step !== "ask") return;
        const ok = o.value() === q.right;
        step = "done"; view = null; o.show();
        mine.asked += 1; mine.solved += 1;
        if (ok) { mine.first += 1; sfx.ok(); L.count(learn(), "listen"); learn().totals.listen += 1; } else { mine.wrong += 1; sfx.no(); }
        bar(); save();
        foot({ tone: ok ? "ok" : "no", msg: `<strong class="pl-head">${ok ? "Benar." : "Belum tepat."}</strong>${ok ? "" : `<span>Jawabannya: <strong>${esc(x.right)}</strong></span>`}`, label: "Lanjut", act: go });
      } });
      down();
    };
    go();
  }

  // ---------- Dengar santai ----------
  function relax(list, { onFinish } = {}) {
    run = { mode: "listen", total: list.length, solved: 0, wrong: 0, first: 0, asked: 0, combo: 0, best: 0, began: Date.now(), missed: [], can: {}, onFinish };
    const mine = run;
    let i = 0, playing = true, loop = 0;
    open();
    const en = el("p", "rx-en"), id = el("p", "rx-id"), hint = el("p", "pl-note");
    const row = el("div", "rx-row");
    const mk = (label, cls, act) => { const b = el("button", `btn ${cls}`, label); b.addEventListener("click", act); row.append(b); return b; };
    en.lang = "en";
    const show = () => { en.textContent = "..."; id.textContent = ""; };
    const cycle = async () => {
      const my = ++loop;
      const ok = () => run === mine && my === loop && playing;
      while (ok() && i < list.length) {
        const x = list[i];
        mine.solved = i; bar(); show();
        hint.textContent = "Dengarkan dulu.";
        await say(x.en, { voice: x.voice }); if (!ok()) return;
        await wait(700); if (!ok()) return;
        en.textContent = x.en; id.textContent = x.id;
        hint.textContent = "Sekarang pelan, lalu tirukan.";
        await say(x.en, { slow: true, voice: x.voice }); if (!ok()) return;
        await wait(1200 + x.en.length * 55); if (!ok()) return;
        await say(x.en, { voice: x.voice }); if (!ok()) return;
        await wait(900); if (!ok()) return;
        i += 1;
      }
      if (ok()) { mine.solved = list.length; mine.asked = mine.first = 0; finish(); }
    };
    const jump = (n) => { hush(); i = Math.max(0, Math.min(list.length - 1, i + n)); playing = true; pause.textContent = "Jeda"; cycle(); };
    mk("Sebelumnya", "btn-ghost", () => jump(-1));
    const pause = mk("Jeda", "btn-primary", () => { playing = !playing; pause.textContent = playing ? "Jeda" : "Putar"; if (playing) cycle(); else { loop += 1; hush(); } });
    mk("Berikutnya", "btn-ghost", () => (i + 1 >= list.length ? (loop += 1, finish()) : jump(1)));
    const page = el("div", "rx");
    page.append(hint, en, id, row);
    stage(page);
    step = "info";
    foot({ label: "Selesai", act: () => { loop += 1; finish(); } });
    bar();
    cycle();
  }

  // ---------- Tombol dan papan ketik ----------
  $("plMain").addEventListener("click", () => main && main());
  $("plClose").addEventListener("click", askQuit);
  box.addEventListener("click", (e) => { const b = e.target.closest("[data-say]"); if (b) say(b.dataset.say, { voice: b.dataset.voice }); });
  document.addEventListener("keydown", (e) => {
    if (step === "off" || e.isComposing) return;
    const inSheet = !$("plSheet").classList.contains("hidden");
    if (e.key === "Escape") { e.preventDefault(); if (inSheet) { const p = $("plSheet").querySelector(".btn"); if (p) p.click(); } else askQuit(); return; }
    if (e.key === "Tab") { // fokus tetap di layar latihan
      const f = [...(inSheet ? $("plSheet") : box).querySelectorAll("button:not(:disabled), input:not(:disabled), textarea:not(:disabled)")].filter((b) => b.offsetParent);
      if (!f.length) return;
      const at = f.indexOf(document.activeElement);
      if (e.shiftKey ? at <= 0 : at === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
      return;
    }
    if (inSheet) return;
    const typingNow = /^(INPUT|TEXTAREA)$/.test(e.target.tagName);
    if (e.key === "Enter") {
      if (e.repeat) { e.preventDefault(); return; }
      // Tombol materi dan soal pendek menjalankan aksinya sendiri, bukan tombol Lanjut.
      if (e.target.closest?.(".bh-try button, .bh-toc button, .bh-loading button, .ct-bar button, .st-caption button, .bh-rule")) return;
      if (e.target.closest && e.target.closest(".pl-top, #plSide, #plMain, .mic, .listen, .pl-card, .st-text, .tx-play, .tr-line, .gl, .rd-text .link-btn, .bc button, .bc-end button, summary, [data-say]")) return;
      if (!$("plMain").disabled) { e.preventDefault(); main && main(); } else if (typingNow) e.preventDefault();
      return;
    }
    if (typingNow || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === " " && view && view.mic && (e.target === $("plStage") || e.target === document.body)) { e.preventDefault(); if (!e.repeat) view.mic(); return; }
    const letter = "abcd".indexOf(e.key.toLowerCase());
    if (step === "ask" && view && view.key && (/^[1-9]$/.test(e.key) || (view.letters && letter >= 0))) { e.preventDefault(); view.key(letter >= 0 ? letter : +e.key - 1); }
    if (e.key === "Backspace" && step === "ask" && view && view.back) { e.preventDefault(); view.back(); }
    if (e.key === " " && e.target === $("plStage") && run && run.now && run.now.say && !/^(build|gap|typeWord|pickEn|fix)$/.test(run.now.kind)) { e.preventDefault(); say(run.now.say, { voice: run.now.voice }); }
  });

  /** Untuk layar lain yang memakai kerangka yang sama (exam.js). */
  const kit = {
    el, esc, wait, stage, foot, ready, sheet, open, close, hush, say, sfx,
    begin: (r) => { run = { solved: 0, wrong: 0, total: 1, ...r }; open(); return run; },
    is: (r) => run === r,
    pace: () => pace(false),
    preload: (text, { voice = "m", rate } = {}) => { if (text && Ears.ready("tts") && (!Ears.web || Ears.has(text, voice))) Promise.resolve(Ears.clip(text, rate || pace(false), voice)).catch(() => {}); },
    state: (s, v = null) => { step = s; view = v; },
    progress: (done, total, text) => { run.solved = done; $("plFill").style.width = `${Math.max(2, (done / total) * 100)}%`; $("plBar").setAttribute("aria-valuenow", Math.round((done / total) * 100)); $("plHearts").textContent = text; }
  };
  return { start, story, relax, say, close, kit, _debug: () => ({ run, step, view }) };
};
