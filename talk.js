/* Percakapan suara dengan Alex: bicara dan mendengar bergantian secara otomatis. */
const createTalk = (ctx) => {
  "use strict";
  const { state, saveState, speak, speakStream, stopSpeech, toast, esc, score, addXp, openSettings, onAiStatus, onTurn, goSpeaking } = ctx;
  const $ = (id) => document.getElementById(id);
  const C = CoachCore;

  const PAUSE = { sabar: 3000, normal: 1800, cepat: 1200 };
  const MIN_TURNS = 5;
  const OPEN_END = /\b(and|but|because|so|or|the|a|an|my|to|in|at|on|with|for|is|am|are|i|um|uh|then|like)$/i;

  const FREE_DAY = {
    id: "free", t: "Ngobrol Bebas", goal: "Bicara tentang apa saja yang kamu mau.",
    ph: [["I want to talk about ...", "Saya mau bicara tentang ..."], ["By the way", "Omong-omong"], ["What do you think about ...", "Apa pendapatmu tentang ..."], ["Actually", "Sebenarnya"], ["Let me think", "Biar saya pikir dulu"]],
    open: ["Hello {name}! I'm happy to see you. What do you want to talk about today?", "Halo {name}! Senang bertemu kamu. Hari ini mau bicara tentang apa?"],
    q: [["Can you tell me more about that?", "Bisa ceritakan lebih banyak?"], ["Why is it important to you?", "Kenapa itu penting bagimu?"], ["How did it start?", "Bagaimana awalnya?"], ["How do you feel about it now?", "Bagaimana perasaanmu tentang itu sekarang?"], ["Who do you usually talk to about it?", "Biasanya kamu membicarakannya dengan siapa?"], ["What will you do next?", "Apa yang akan kamu lakukan selanjutnya?"]],
    alex: ["I like meeting new people and hearing their stories.", "Saya suka bertemu orang baru dan mendengar cerita mereka."]
  };

  let day = null;
  let session = null;
  let phase = "off";        // off, speaking, listening, thinking, paused
  let epoch = 0;            // naik setiap ada interupsi, supaya hasil lama diabaikan
  let rec = null;
  let silenceTimer = null;
  let heard = "";
  let clarity = [];          // keyakinan pengenal suara untuk tiap kata
  let alts = [];             // tebakan lain dari pengenal suara
  let listenMode = "answer"; // answer, repeat, indo
  let onHeard = null;
  let speechOn = false;      // suara user sudah terdengar di giliran ini
  let watcher = null;        // mikrofon yang berjaga selagi Alex bicara
  let carry = null;          // mikrofon yang diteruskan setelah user menyela
  let hold = false;          // user pindah tab saat Alex berpikir
  let spoke = [0, 0];        // kapan ucapan terakhir mulai dan selesai terdengar

  const name = () => (state.userName || "Dina").trim();
  const hasKey = () => (state.geminiApiKey || "").trim().length > 10;
  const aiOn = () => hasKey() || Ears.ready("llm");
  const localBrain = () => !hasKey() && Ears.ready("llm");
  const today = () => new Date().toLocaleDateString("en-CA");
  /** Porsi bahasa Inggris: 30 boleh campur, 60 Indonesia kalau macet, 100 Inggris saja. */
  const mixNow = () => SpeakCore.mixOf(state.mix, typeof day.id === "number" ? day.id : SpeakCore.currentClass(state.learn, state.campDone) || 30);
  /** Kata Indonesia di ucapan user. Pertanyaan "bahasa Inggrisnya apa" tidak dihitung. */
  const mixed = (text) => SpeakCore.mixed(C.asksEnglish(text) ? "" : text);

  // ---------- Tampilan ----------
  function setPhase(p, status) {
    phase = p;
    const orb = $("aiOrb");
    orb.classList.toggle("speaking", p === "speaking");
    orb.classList.toggle("listening", p === "listening");
    orb.classList.toggle("thinking", p === "thinking");
    const btn = $("aiMicBtn");
    btn.classList.toggle("listening", p === "listening");
    btn.disabled = p === "thinking";
    const label = { off: "Mulai ngobrol", speaking: "Potong, saya mau bicara", listening: heard ? "Selesai bicara" : "Mendengarkan, silakan bicara", thinking: "Alex sedang berpikir...", paused: "Lanjut bicara" }[p];
    $("aiMicLabel").textContent = label;
    const text = status || { off: "Pilih siapa yang mulai, lalu bicara saja.", speaking: Ears.ready("stt") ? 'Alex sedang bicara. Bilang "wait" untuk menyela.' : "Alex sedang bicara...", listening: "Giliranmu. Alex mendengarkan.", thinking: "Alex sedang berpikir...", paused: "Berhenti sebentar." }[p];
    $("aiStatusText").textContent = text;
    $("talkFinishBtn").disabled = !session || p === "thinking";
    $("talkMeBtn").classList.toggle("hidden", p !== "off");
    $("talkHelpRow").classList.toggle("hidden", !session);
    $("talkUndoBtn").classList.toggle("hidden", !(session && session.undo) || p === "thinking");
    $("talkSkipBtn").classList.toggle("hidden", !(p === "listening" && listenMode !== "answer"));
  }

  function showLive(text) {
    $("talkLive").textContent = text || "";
    $("talkLive").classList.toggle("hidden", !text);
  }

  function scrollDown() { const b = $("aiMessages"); b.scrollTop = b.scrollHeight; }

  function bubble(role, text, id = "") {
    const el = document.createElement("div");
    el.className = `msg ${role === "ai" ? "msg-ai" : "msg-user"}`;
    el.innerHTML = role === "ai"
      ? `<div class="msg-sender"><span>${esc(day.who || "Alex")}</span><button class="link-btn play-inline">Dengar</button></div><div class="msg-text" lang="en">${esc(text)}</div>${id ? `<div class="msg-translation ${state.showTrans ? "" : "hidden"}">${esc(id)}</div>` : ""}`
      : `<div class="msg-sender"><span>${esc(name())}</span></div><div lang="en">${esc(text)}</div>`;
    const play = el.querySelector(".play-inline");
    if (play) play.addEventListener("click", () => replay(text));
    $("aiMessages").appendChild(el);
    scrollDown();
    return el;
  }

  function showFix(el, fix) {
    const box = document.createElement("div");
    box.className = "msg-fix";
    box.innerHTML = `<div class="msg-fix-label">Lebih tepat:</div><div class="msg-fix-better"><span lang="en">${esc(fix.better)}</span> <button class="link-btn">Dengar</button></div><div class="msg-fix-why">${esc(fix.whyId)}</div>`;
    box.querySelector("button").addEventListener("click", () => replay(fix.better));
    el.appendChild(box);
    scrollDown();
  }

  /** Kartu di bawah kalimat campur atau kalimat Indonesia: versi Inggris yang wajar, atau arti kata demi kata kalau otak AI tidak aktif. */
  async function upgrade(s, said, el, reply = "") {
    const mix = mixed(said);
    if (!el || !mix.words.length) return false;
    const quoted = (reply.match(/in english,? (?:you can|you could|we) say[:,]? ["\u201c]([^"\u201d]+)["\u201d]/i) || [])[1];
    const en = mix.full && quoted ? quoted : aiOn() ? await english(said) : "";
    const words = en ? [] : SpeakCore.gloss(said);
    if (!el.isConnected || (!en && !words.length)) return true;
    showEnglish(el, en, words, mix.full);
    if (en && C.wordCount(en) <= 14 && s) state.fixes = [...state.fixes, { original: said, better: en, whyId: `Tadi masih memakai bahasa Indonesia: ${mix.words.slice(0, 4).join(", ")}.`, date: today() }].slice(-60);
    saveState();
    return true;
  }
  async function english(text) {
    try { return String((await C.translate({ key: hasKey() ? state.geminiApiKey.trim() : "", level: state.aiLevel, text })).en || "").trim(); } catch { return ""; }
  }
  function showEnglish(el, en, words, full) {
    const box = document.createElement("div");
    box.className = "msg-fix msg-up";
    box.innerHTML = en ? `<div class="msg-fix-label">${full ? "Dalam bahasa Inggris:" : "Bagian Indonesia tadi, naturalnya:"}</div><div class="msg-up-en"><span lang="en">${esc(en)}</span> <button class="link-btn">Dengar</button></div>`
      : `<div class="msg-fix-label">Kata Inggrisnya:</div><div>${words.map(([a, b]) => `${esc(a)}: <span lang="en">${esc(b)}</span>`).join(", ")}</div>`;
    if (en) box.querySelector("button").addEventListener("click", () => replay(en));
    el.appendChild(box);
    scrollDown();
  }

  function renderExamples(list, questions = []) {
    const chips = $("aiSuggestChips");
    chips.innerHTML = "";
    const all = [...(list || []).map((s) => [s, false]), ...questions.map((s) => [s, true])];
    $("aiSuggestBox").classList.toggle("hidden", !all.length);
    all.forEach(([s, ask]) => {
      const b = document.createElement("button");
      b.className = "hint-chip" + (ask ? " ask" : "");
      b.lang = "en";
      b.textContent = s;
      if (ask) b.title = "Pertanyaan untuk Alex";
      b.addEventListener("click", () => replay(s.replace(/\s*\.\.\.\s*/g, " ").trim()));
      chips.appendChild(b);
    });
  }

  function renderPhrases() {
    const box = $("talkPhrases");
    box.innerHTML = "";
    day.ph.forEach(([en, id], i) => {
      const b = document.createElement("button");
      b.className = "talk-phrase" + (session && session.used.has(i) ? " used" : "");
      b.innerHTML = `<strong lang="en">${esc(en)}</strong><span>${esc(id)}</span>`;
      b.title = "Klik untuk mendengar";
      b.addEventListener("click", () => replay(en.replace(/\s*\.\.\.\s*/g, " ").trim()));
      box.appendChild(b);
    });
    $("talkPhraseWrap").classList.toggle("hidden", !day.ph.length);
    $("talkPhraseCount").textContent = session ? `${session.used.size}/${day.ph.length} terpakai` : "";
  }

  function renderDays() {
    const grid = $("campDays");
    grid.innerHTML = "";
    CAMP_DAYS.forEach((d, i) => {
      const n = i + 1;
      const b = document.createElement("button");
      b.className = "camp-day" + (state.campDone.includes(n) ? " done" : "") + (day && day.id === n ? " active" : "");
      b.textContent = n;
      b.title = `Hari ${n}: ${d.t}`;
      b.setAttribute("aria-label", b.title + (state.campDone.includes(n) ? ", selesai" : ""));
      b.addEventListener("click", () => choose({ ...d, id: n }));
      grid.appendChild(b);
    });
    $("campFreeBtn").classList.toggle("active", !!day && day.id === "free");
    $("campProgress").textContent = `${state.campDone.length} dari 30`;
    const s = streak();
    $("campStreak").textContent = s ? `Latihan ${s} hari berturut-turut` : "Belum latihan hari ini";
  }

  /** Bentuk panel: "" sebelum mulai, "talking" selama ngobrol, "report" saat hasilnya tampil. */
  const shape = (now) => ["talking", "report"].forEach((k) => $("talkCard").classList.toggle(`is-${k}`, k === now));
  function renderHead() {
    $("talkTitle").textContent = typeof day.id === "number" ? `Hari ${day.id}: ${day.t}` : day.t;
    $("talkGoal").textContent = day.goal;
    $("talkTasks").innerHTML = (day.tasks || []).map((t) => `<li>${esc(t)}</li>`).join("");
    $("talkTasks").classList.toggle("hidden", !day.tasks);
    $("talkGoal").classList.toggle("hidden", !!(session && day.tasks)); // selama misi, tugasnya sudah cukup
    const s = Ears.status.llm || "";
    $("talkGuided").classList.toggle("hidden", aiOn() || !!session);
    $("talkIndoBtn").classList.toggle("hidden", !!Ears.web && !aiOn());
    $("talkGuidedText").innerHTML = Ears.web ? "<strong>Alex bertanya sesuai topik, lalu menanggapi jawabanmu.</strong> Pertanyaannya sudah disiapkan. Kalau mau obrolan bebas dengan AI, pasang kunci Gemini milikmu di Pengaturan. Gratis."
      : s.startsWith("mengunduh")
      ? `<strong>Otak AI Alex sedang diunduh: ${esc(s.replace("mengunduh ", ""))}.</strong> Biarkan jendela hitam SpeakFlow terbuka. Sementara itu kamu sudah bisa latihan dengan pertanyaan yang disiapkan.`
      : s === "memuat" ? "<strong>Otak AI Alex sedang disiapkan.</strong> Biasanya kurang dari satu menit."
      : s.startsWith("Otak AI menunggu") ? `<strong>${esc(s)}</strong> Setelah cukup, otak Alex menyala sendiri. Sementara itu Alex memakai pertanyaan yang sudah disiapkan.`
      : `<strong>Alex memakai pertanyaan yang sudah disiapkan.</strong> ${esc(s || "Otak AI belum aktif.")}`;
  }

  function streak() {
    const dates = new Set(state.campLog.map((l) => l.date));
    const d = new Date();
    if (!dates.has(d.toLocaleDateString("en-CA"))) d.setDate(d.getDate() - 1);
    let n = 0;
    while (dates.has(d.toLocaleDateString("en-CA"))) { n += 1; d.setDate(d.getDate() - 1); }
    return n;
  }

  // ---------- Bicara dan mendengar ----------
  function killRec() {
    clearTimeout(silenceTimer);
    if (watcher) { watcher.onbarge = watcher.onerror = watcher.onend = null; watcher.abort(); watcher = null; }
    if (rec) {
      rec.onresult = rec.onerror = rec.onend = rec.onspeechstart = null;
      try { rec.abort(); } catch { /* sudah berhenti */ }
      rec = null;
    }
    heard = "";
    showLive("");
  }

  function interrupt() { epoch += 1; stopSpeech(); killRec(); return epoch; }

  function rate(slow) {
    const base = state.rate * { beginner: 0.75, intermediate: 0.93, advanced: 1.05 }[state.aiLevel];
    return slow || (session && session.slow) ? base * 0.82 : base;
  }

  // Kata untuk menyela. Kalau kata itu sedang diucapkan Alex sendiri, tidak dihitung.
  const CUT_IN = /\b(wait|stop|sorry|excuse me|hold on|one moment|pause|alex|tunggu|sebentar|maaf)\b/i;

  /** Mikrofon berjaga selagi Alex bicara. Kalau user menyela, Alex berhenti dan langsung mendengarkan. */
  function guard(spoken) {
    if (!Ears.ready("stt") || Ears.status.device !== "cuda" || !state.autoListen || !session) return;
    const my = epoch;
    const w = Ears.Recognition();
    watcher = w;
    w.lang = "auto";
    w.barge = (heardText) => {
      const cut = heardText.match(CUT_IN);
      return !!cut && !new RegExp(`\\b${cut[1]}\\b`, "i").test(spoken());
    };
    w.onbarge = () => {
      if (my !== epoch) return;
      watcher = null;       // jangan dimatikan: ucapan user masih berlanjut
      carry = w;
      w.onerror = w.onend = null;
      listen("answer", submit);
    };
    w.onerror = w.onend = () => { if (watcher === w) watcher = null; };
    w.start();
  }

  function say(text, then, slow = false) {
    const my = interrupt();
    setPhase("speaking");
    guard(() => text);
    if (hold) { hold = false; setPhase("paused"); return; }
    // Jeda pendek supaya ekor suara Alex tidak ikut terekam mikrofon.
    speak(text, rate(slow), () => setTimeout(() => { if (my === epoch) then(); }, 200));
  }

  /** Setelah Alex selesai bicara, giliran user. */
  function yourTurn() {
    if (!session) { setPhase("off"); return; }
    if (session.pending) { alexSays(session.pending); return; }
    if (state.autoListen && Ears.available()) listen("answer", submit);
    else setPhase("paused", Ears.available() ? "Giliranmu. Tekan tombol untuk bicara." : "Giliranmu. Ketik jawabanmu di bawah.");
  }

  function replay(text, slow = false) {
    if (phase === "thinking") return;
    // Kalau sedang latihan mengulang kalimat, setelah diputar kembali ke latihan itu.
    const back = phase === "listening" && listenMode !== "answer" ? [listenMode, onHeard] : null;
    say(text, () => (back ? listen(back[0], back[1]) : session ? yourTurn() : setPhase("off")), slow);
  }

  const MIC_ERRORS = {
    "not-allowed": "Izin mikrofon ditolak. Klik ikon di kiri alamat web, izinkan mikrofon, lalu tekan Lanjut bicara.",
    "service-not-allowed": "Browser ini tidak mengizinkan pengenalan suara. Pakai Google Chrome atau Microsoft Edge.",
    "audio-capture": "Mikrofon tidak ditemukan. Cek apakah mikrofon terpasang dan tidak dipakai aplikasi lain.",
    "mic-busy": "Mikrofon tidak bisa dibuka. Tutup Zoom, Discord, atau aplikasi lain yang memakainya, lalu tekan Lanjut bicara.",
    server: Ears.web ? "Pengenal suara berhenti. Muat ulang halaman ini, atau ketik jawabanmu di bawah." : "Jendela hitam SpeakFlow tertutup. Klik dua kali Mulai SpeakFlow.bat lagi, lalu tekan Lanjut bicara.",
    prep: "Siapkan pengenal suaranya dulu, lalu tekan Lanjut bicara. Atau ketik jawabanmu di bawah.",
    network: "Pengenalan suara butuh internet. Cek koneksi, lalu tekan Lanjut bicara."
  };

  /** Tebakan ke-2 dan seterusnya, untuk membantu AI menerka ucapan yang salah tangkap. */
  function otherGuesses(results, best) {
    const out = [];
    for (let k = 1; k < 4; k++) {
      let any = false;
      const parts = [];
      for (let i = 0; i < results.length; i++) {
        const alt = results[i][k] || results[i][0];
        if (results[i][k]) any = true;
        parts.push(alt.transcript.trim());
      }
      const t = parts.join(" ").trim();
      if (any && t && C.normalize(t) !== C.normalize(best) && !out.includes(t)) out.push(t);
    }
    return out;
  }

  function joinResults(results) {
    // Di sebagian HP, hasil berikutnya mengulang isi hasil sebelumnya.
    const parts = [];
    for (let i = 0; i < results.length; i++) {
      const t = results[i][0].transcript.trim();
      if (!t) continue;
      const last = parts[parts.length - 1];
      if (last && t.toLowerCase().startsWith(last.toLowerCase())) parts[parts.length - 1] = t;
      else parts.push(t);
    }
    return parts.join(" ");
  }

  function listen(mode, handler) {
    if (!Ears.available()) { setPhase("paused", "Browser ini belum mendukung mikrofon. Ketik jawabanmu di bawah."); return; }
    const kept = carry;
    carry = null;
    const my = interrupt();
    listenMode = mode;
    onHeard = handler;
    let problem = null;
    const startedAt = Date.now();
    const r = kept || Ears.Recognition();
    rec = r;
    // Dalam obrolan biasa, telinga lokal mengenali sendiri bahasa Inggris atau Indonesia.
    r.lang = mode === "indo" ? "id-ID" : r.local && mode === "answer" ? "auto" : state.accent || "en-US";
    r.continuous = true;
    r.interimResults = true;
    r.maxAlternatives = 4;

    const finish = () => {
      if (my !== epoch) return;
      const text = heard.trim();
      session.empties = 0;
      interrupt();
      handler(text);
    };
    const wait = PAUSE[state.pause] || PAUSE.normal;
    // Kalimat menggantung ditunggu lebih lama. Pertanyaan yang sudah lengkap dijawab lebih cepat.
    const unfinished = (t) => {
      if (OPEN_END.test(t.replace(/[.,?!]+$/, "")) || /[,…-]\s*$|\.\.\.$/.test(t)) return 1500;
      if (C.wordCount(t) >= 4) return /\?\s*$/.test(t) ? -wait * 0.45 : /[.!]\s*$/.test(t) ? -wait * 0.2 : 0;
      return 0;
    };
    if (r.local) {
      r.pauseMs = wait;
      r.pauseOnly = true;
      r.extraPause = unfinished;
      r.onwork = (t) => { if (my === epoch) $("aiStatusText").textContent = t || "Menuliskan ucapanmu..."; };
      r.onlevel = (v) => { if (my === epoch) $("aiOrb").style.setProperty("--level", Math.min(1, v * 2.5).toFixed(2)); };
    }
    speechOn = !!kept;
    r.onspeechstart = () => { speechOn = true; if (!heard) spoke = [Date.now(), 0]; if (my === epoch && !heard) $("aiStatusText").textContent = "Suaramu terdengar, lanjutkan..."; };
    r.onresult = (e) => {
      if (my !== epoch) return;
      const text = joinResults(e.results);
      if (!text) return;
      const first = !heard;
      if (first && !speechOn) spoke = [Date.now(), 0];
      spoke[1] = Date.now();
      heard = text;
      alts = otherGuesses(e.results, text);
      clarity = (r.heardLang === "en" && r.heardWords) || [];
      showLive(text);
      if (first) setPhase("listening", "Alex menyimak...");
      if (r.local) return; // telinga lokal menentukan sendiri kapan user selesai
      clearTimeout(silenceTimer);
      silenceTimer = setTimeout(finish, wait + unfinished(text));
    };
    r.onerror = (e) => { problem = e.error; };
    r.onend = () => {
      if (my !== epoch) return;
      rec = null;
      if (heard) { finish(); return; }
      if (Ears.web && !Ears.nativeWorks && !r.local) problem = "prep"; // baru ketahuan layanan suara browsernya tidak ada
      if (MIC_ERRORS[problem]) { interrupt(); setPhase("paused", MIC_ERRORS[problem]); return; }
      session.empties += 1;
      const quick = Date.now() - startedAt < 700;
      if (mode === "repeat" && session.empties >= 2) { session.empties = 0; interrupt(); handler(""); return; }
      if (session.empties >= 5 || (quick && session.empties >= 3)) {
        session.empties = 0;
        interrupt();
        setPhase("paused", quick ? "Mikrofon langsung berhenti. Tutup tab atau aplikasi lain yang memakai mikrofon, lalu tekan Lanjut bicara." : "Alex belum mendengar suaramu. Tekan Lanjut bicara kalau sudah siap.");
        return;
      }
      if (mode === "answer" && session.empties === 2) {
        say(`Take your time, ${name()}. You can use the phrases on the screen.`, yourTurn);
        return;
      }
      setTimeout(() => { if (my === epoch) listen(mode, handler); }, 250);
    };
    try { if (!kept) r.start(); setPhase("listening", mode === "repeat" ? "Ulangi kalimat yang benar." : mode === "indo" ? "Ucapkan dalam bahasa Indonesia." : undefined); }
    catch { interrupt(); setPhase("paused", "Mikrofon sedang sibuk. Tekan Lanjut bicara."); }
  }

  // ---------- Alur percakapan ----------
  function choose(d) {
    if (session && session.turns > 0 && !confirm("Obrolan yang sedang berjalan akan ditutup tanpa hasil. Lanjut ganti topik?")) return;
    interrupt();
    session = null;
    day = d;
    if (typeof d.id === "number") { state.campDay = d.id; saveState(); }
    $("aiMessages").innerHTML = "";
    const intro = document.createElement("div");
    intro.className = "talk-intro";
    intro.innerHTML = Ears.web && !hasKey() ? "<p><strong>Mulai ngobrol</strong>: Alex menyapa duluan, lalu kamu menjawab dengan suara atau ketikan.</p><p>Jawab dengan kalimat lengkap. Kalau ada kesalahan yang umum, kalimat yang benar muncul di bawah jawabanmu. Kamu juga boleh balik bertanya ke Alex.</p>"
      : `<p><strong>Mulai ngobrol</strong>: Alex menyapa duluan. <strong>Saya yang mulai</strong>: kamu yang membuka obrolan.</p><p>Tanya apa saja ke Alex atau ganti topik sesukamu. Bilang <strong>"wait"</strong> untuk menyela.</p>`;
    if (d.mission) intro.innerHTML = `<p><strong>Misi main peran.</strong> Alex menjadi ${esc(d.who.toLowerCase())}. Misi selesai kalau kamu menjawab minimal ${MIN_TURNS} kali dan memakai minimal ${d.need} ungkapan di atas.</p>`;
    intro.insertAdjacentHTML("beforeend", `<p>${{ 30: "Sekarang porsi Inggrismu 30%: boleh campur bahasa Indonesia, versi Inggrisnya muncul di bawah kalimatmu.", 60: "Sekarang porsi Inggrismu 60%: pakai bahasa Indonesia hanya kalau macet.", 100: "Sekarang porsi Inggrismu 100%: Inggris saja. Kalau macet, Alex memberi kalimatnya." }[mixNow()]}${state.fixMode === "end" ? " Koreksinya keluar di akhir, jadi bicara saja dulu." : ""}</p>`);
    $("aiMessages").appendChild(intro);
    shape("");
    renderExamples([]);
    renderHead();
    renderPhrases();
    renderDays();
    setPhase("off");
  }

  function start(byUser = false) {
    $("aiMessages").innerHTML = "";
    session = { guide: C.createGuide(day), history: [], turns: 0, words: 0, used: new Set(), fixes: [], unclear: [], startedAt: Date.now(), empties: 0, slow: false, last: "", drilled: false, takes: [], checked: 0, nudged: 0 };
    shape("talking");
    renderHead();
    renderPhrases();
    $("talkCard").scrollIntoView({ block: "start", behavior: "smooth" });
    if (byUser) {
      session.led = true;
      renderExamples(["Hi Alex! How are you today?", "Where are you from?", "Can I ask you something?", "Let's talk about music."]);
      yourTurn();
      return;
    }
    alexSays({ replyEn: C.fill(day.open[0], name()), replyId: C.fill(day.open[1], name()) });
  }

  function alexSays(reply, prefix = "") {
    session.pending = null;
    session.history.push({ role: "ai", text: reply.replyEn });
    session.last = reply.replyEn;
    bubble("ai", reply.replyEn, reply.replyId);
    renderExamples(reply.suggestions && reply.suggestions.length ? reply.suggestions : guidedExamples());
    say(`${prefix} ${reply.replyEn}`.trim(), reply.done ? finishSession : yourTurn, !!reply.slow);
  }

  function guidedExamples() {
    if (day.hints) return (day.hints[session.guide.step] || []).map((h) => C.fill(h, name()).replace(/Dina/g, name()));
    return []; // ungkapan target sudah tampil di atas obrolan
  }

  function scene() {
    const recent = state.fixes.slice(-4).map((f) => `"${f.original}" should be "${f.better}"`).join("; ");
    if (session && session.led && !day.scene) return `${name()} started this chat and leads it. Follow whatever ${name()} wants to talk about.`;
    const base = day.scene || (day.id === "free" ? "This is a free conversation. Let the learner choose the topic and follow their interest." : C.dayScene(day));
    return recent && !C.isRole(base) ? `${base}\nRecent mistakes from earlier practice: ${recent}. If it fits naturally, give the learner a chance to use the correct form.` : base;
  }

  async function submit(raw, typed = false) {
    // "Wait, wait, Alex. I want to ask ...": kata penyelanya tidak ikut dihitung sebagai kalimat.
    const cut = raw.trim().replace(/^(?:(?:wait|stop|hold on|tunggu|sebentar)[,.! ]+)+(?:alex[,.! ]+)?/i, "");
    const text = C.fixName(C.wordCount(cut) >= 2 ? cut.charAt(0).toUpperCase() + cut.slice(1) : raw.trim(), name());
    const guesses = alts;
    const sounded = clarity;
    const seconds = typed || spoke[1] <= spoke[0] ? 0 : (spoke[1] - spoke[0]) / 1000 + 0.5;
    alts = [];
    clarity = [];
    if (!text) { yourTurn(); return; }
    if (!session) start(true);
    if (session.pending) {
      const p = session.pending;
      session.pending = null;
      session.history.push({ role: "ai", text: p.replyEn });
      session.last = p.replyEn;
      bubble("ai", p.replyEn, p.replyId);
    }
    const my = interrupt();
    const mark = {
      nodes: $("aiMessages").children.length, history: session.history.length, turns: session.turns, words: session.words,
      used: new Set(session.used), fixes: session.fixes.length, unclear: session.unclear.length, takes: session.takes.length, checked: session.checked, saved: state.fixes, guide: { ...session.guide }, last: session.last
    };
    const el = bubble("user", text);

    const cmd = C.detectCommand(text);
    if (cmd) {
      if (cmd === "wait") { el.remove(); say("Sure, go ahead.", yourTurn); return; }
      if (cmd === "slower") session.slow = true;
      say(cmd === "slower" ? `Of course. ${session.last}` : session.last, yourTurn, true);
      return;
    }

    const mix = mixed(text);
    if (mix.full && mixNow() === 100 && aiOn() && session.nudged < 2) { inEnglish(text, el); return; }
    session.nudged = 0;
    session.undo = mark;
    if (!mix.full) session.takes.push({ text, words: typed ? [] : sounded, seconds, typed });
    markUnclear(el, C.asksEnglish(text) ? [] : sounded);
    session.turns += 1;
    onTurn();
    session.words += C.wordCount(text);
    session.history.push({ role: "user", text, alts: guesses });
    const before = session.used.size;
    day.ph.forEach((p, i) => { if (C.usesPhrase(text, p[0])) session.used.add(i); });
    if (session.used.size > before) renderPhrases();
    addXp(15);
    setPhase("thinking");

    let reply = null;
    let fix = null;
    const bye = /\b(bye|goodbye|see you|good night)\b/i.test(text) && C.wordCount(text) <= 9;
    if (localBrain()) {
      if (await converse(text, el, my, bye)) return;
      if (my !== epoch) return;
    }
    else if (aiOn()) {
      try {
        reply = await C.chat({ key: hasKey() ? state.geminiApiKey.trim() : "", name: name(), level: state.aiLevel, scene: scene(), memory: state.memory, history: session.history });
        if (my !== epoch) return;
        fix = mix.words.length ? null : reply.correction;
        session.checked += 1;
        if (bye) reply.done = true;
        onAiStatus(null);
      } catch (e) {
        if (my !== epoch) return;
        onAiStatus(e.message);
        toast(`${e.message} Sementara Alex memakai pertanyaan yang sudah disiapkan.`);
      }
    }
    if (!reply) {
      reply = C.guidedReply(session.guide, text, name());
      if (!mix.words.length) { fix = C.checkGrammar(text); session.checked += 1; }
    }

    if (fix) {
      keepFix(session, el, fix);
      if (state.fixMode === "repeat" && Ears.available() && !hold && !session.drilled && C.wordCount(fix.better) <= 14) {
        session.drilled = true;
        drill(fix, reply);
        return;
      }
    }
    session.drilled = false;
    alexSays(reply);
    upgrade(session, text, el);
  }

  /** Porsi 100 persen: kalimat Indonesia dijawab dengan versi Inggrisnya, lalu user mengucapkannya. */
  async function inEnglish(text, el) {
    session.nudged += 1;
    const my = interrupt();
    setPhase("thinking");
    const en = await english(text);
    if (my !== epoch) return;
    if (en) { showEnglish(el, en, [], true); renderExamples([en]); }
    say(en ? `In English, please. You can say: ${en}` : "In English, please.", yourTurn, true);
  }

  /** Sampai tiga kata yang paling sulit dikenali. Ini perkiraan, jadi disebut "mungkin kurang jelas". */
  function markUnclear(el, words) {
    const skip = new Set([name().toLowerCase(), "alex", "pare", "kediri"]);
    const low = words.map(([w, p]) => [w.toLowerCase().replace(/[^a-z']/g, ""), p]).filter(([, p]) => p < 0.6);
    el.dataset.low = low.map(([w]) => w).join(" ");
    const bad = low.filter(([w]) => w.length > 3 && !skip.has(w))
      .sort((a, b) => a[1] - b[1]).slice(0, 3).map(([w]) => w);
    if (!bad.length) return;
    const list = [...new Set(bad)];
    session.unclear.push(...list);
    const row = document.createElement("div");
    row.className = "msg-unclear";
    row.append("Mungkin kurang jelas: ");
    list.forEach((w) => row.append(wordButton(w)));
    el.appendChild(row);
  }

  /** Kata yang diganti ternyata kata yang memang tidak jelas terdengar, dan bukan soal akhiran: itu salah dengar, bukan salah grammar. */
  function misheard(el, fix) {
    const low = new Set((el.dataset.low || "").split(" ").filter(Boolean));
    const words = (t) => t.toLowerCase().match(/[a-z']+/g) || [];
    const to = words(fix.better);
    const from = words(fix.original).filter((w) => !to.includes(w));
    return from.length > 0 && from.every((w) => low.has(w) && !to.some((t) => t.slice(0, 3) === w.slice(0, 3)));
  }

  function wordButton(w) {
    const b = document.createElement("button");
    b.className = "word-btn";
    b.textContent = w;
    b.title = "Klik untuk mendengar lalu menirukan";
    b.addEventListener("click", () => practice(w));
    return b;
  }

  /** Latihan satu kata: dengar pelan, tirukan, dinilai, lalu kembali ke obrolan. */
  function practice(word, tries = 0) {
    if (phase === "thinking") return;
    const alone = !session; // dari layar hasil, tanpa obrolan yang sedang berjalan
    if (alone) session = { empties: 0, used: new Set(), slow: false, alone: true };
    const back = () => { if (alone) { interrupt(); session = null; setPhase("off", "Latihan kata selesai."); } else yourTurn(); };
    say(word, () => {
      if (!Ears.available()) { back(); return; }
      listen("repeat", (spoken) => {
        const good = !!spoken && score(word, spoken).score === 100;
        const note = document.createElement("div");
        note.className = "talk-note" + (good ? " good" : "");
        note.textContent = good ? `"${word}" sudah jelas.` : spoken ? `Terdengar "${spoken}". Coba sekali lagi: ${word}` : `Belum terdengar. Kata tadi: ${word}`;
        $("aiMessages").appendChild(note);
        scrollDown();
        if (!good && spoken && tries < 1) { if (alone) session = null; practice(word, tries + 1); } else back();
      });
      $("aiStatusText").textContent = `Tirukan: ${word}`;
    }, true);
  }

  function keepFix(s, el, fix) {
    if (state.fixMode !== "end") showFix(el, fix); // "end": semua koreksi keluar di hasil akhir, supaya bicaranya tidak terputus
    s.fixes.push(fix);
    state.fixes = [...state.fixes, { ...fix, date: today() }].slice(-60);
    saveState();
  }

  /** Obrolan dengan otak di laptop. Alex mulai bicara begitu kalimat pertamanya jadi. */
  async function converse(text, el, my, bye) {
    const s = session;
    const messages = C.talkMessages({ name: name(), level: state.aiLevel, scene: scene(), memory: state.memory, history: s.history, bye, mix: mixNow() });
    if (state.fixMode === "repeat" && Ears.available() && !s.drilled && !C.isIndonesian(text)) {
      const fix = await C.check({ text }).catch(() => null);
      if (my !== epoch) return true;
      if (fix && C.wordCount(fix.better) <= 14) {
        s.checked += 1;
        keepFix(s, el, fix);
        s.drilled = true;
        drill(fix, () => { const again = interrupt(); setPhase("thinking"); converse(text, null, again, bye).then((ok) => { if (!ok && again === epoch) alexSays(C.guidedReply(s.guide, text, name())); }); });
        return true;
      }
    }
    const ctrl = new AbortController();
    let box = null;
    let sent = 0;
    let full = "";
    const voice = speakStream(rate(false), () => setTimeout(() => {
      if (my !== epoch) return;
      if (bye) finishSession(); else yourTurn();
    }, 200), () => { if (my === epoch) { setPhase("speaking"); guard(() => full); } });

    const flush = (final) => {
      const rest = full.slice(sent);
      const cut = final ? rest.length : (rest.match(/^[\s\S]*[.!?]["']?(?=\s)/) || [""])[0].length;
      if (cut > 0 && rest.slice(0, cut).trim()) { voice.push(rest.slice(0, cut).trim()); sent += cut; }
    };
    const show = (t) => {
      if (my !== epoch) { ctrl.abort(); return; }
      full = C.cleanSpeech(t);
      if (!full) return;
      if (!box) box = bubble("ai", full);
      box.querySelector(".msg-text").textContent = full;
      scrollDown();
      if (!hold) flush(false);
    };
    let raw;
    let sure = null;
    try {
      sure = await C.sureAnswer({ level: state.aiLevel, text });
      if (my !== epoch) return true;
      if (sure) show(raw = sure[0]);
      else raw = await Ears.talk(messages, show, ctrl.signal);
    } catch (e) {
      if (my !== epoch) {
        // User menyela: yang sudah terucap tetap diingat supaya obrolan nyambung.
        if (box && full && session === s) { s.history.push({ role: "ai", text: `${full} ...` }); s.last = full; }
        return true;
      }
      if (box) box.remove();
      stopSpeech();
      onAiStatus(e.message);
      toast(`${e.message} Sementara Alex memakai pertanyaan yang sudah disiapkan.`);
      return false;
    }
    onAiStatus(null);
    full = C.cleanSpeech(raw);
    if (session !== s) return true;
    s.history.push({ role: "ai", text: full });
    s.last = full;
    s.drilled = false;
    if (box) box.querySelector(".msg-text").textContent = full;
    if (my === epoch) {
      if (hold) { hold = false; interrupt(); setPhase("paused"); }
      else { flush(true); voice.close(); }
    }
    s.work = aside(s, text, full, el, box, sure);
    return true;
  }

  /** Terjemahan, contoh jawaban, dan koreksi menyusul di layar selagi Alex bicara. */
  async function aside(s, said, reply, el, box, sure) {
    const tag = s.undo;
    const current = () => session === s && s.undo === tag;
    try {
      const id = sure ? sure[1] : await C.meaning(reply);
      if (box && box.isConnected && id) addTranslation(box, id);
    } catch { /* tanpa terjemahan obrolan tetap jalan */ }
    try {
      const g = await C.ideas({ reply, said });
      if (current()) renderExamples(g.answers, [g.question]);
    } catch { if (current()) renderExamples(guidedExamples()); }
    if (!el || (await upgrade(s, said, el, reply)) || C.isIndonesian(said)) return;
    try {
      const fix = await C.check({ text: said });
      s.checked += 1;
      if (fix && !misheard(el, fix) && el.isConnected && (session === s || !session)) keepFix(s, el, fix);
    } catch { /* koreksi boleh terlewat, obrolan tidak */ }
  }

  function addTranslation(box, id) {
    const t = document.createElement("div");
    t.className = `msg-translation ${state.showTrans ? "" : "hidden"}`;
    t.textContent = id;
    box.appendChild(t);
    scrollDown();
  }

  /** Alex salah dengar: jawaban terakhir dihapus, lalu user bicara lagi. */
  function undoLast() {
    const u = session && session.undo;
    if (!u || phase === "thinking") return;
    interrupt();
    session.undo = null;
    session.pending = null;
    session.drilled = false;
    session.history.length = u.history;
    session.fixes.length = u.fixes;
    session.unclear.length = u.unclear;
    session.takes.length = u.takes;
    Object.assign(session, { checked: u.checked, turns: u.turns, words: u.words, used: u.used, guide: u.guide, last: u.last });
    state.fixes = u.saved;
    saveState();
    const box = $("aiMessages");
    while (box.children.length > u.nodes) box.lastElementChild.remove();
    renderPhrases();
    renderExamples(guidedExamples());
    toast("Jawaban tadi dihapus. Silakan ucapkan lagi.");
    yourTurn();
  }

  /** Seperti di camp: ucapkan ulang kalimat yang benar sekali, lalu obrolan lanjut. */
  function drill(fix, next) {
    const go = typeof next === "function" ? next : (prefix) => alexSays(next, prefix);
    session.pending = typeof next === "function" ? null : next;
    renderExamples([fix.better]);
    say(`Good. Please repeat after me. ${fix.better}`, () => {
      listen("repeat", (spoken) => {
        if (!spoken) { go(""); return; }
        const s = score(fix.better, spoken).score;
        const note = document.createElement("div");
        note.className = "talk-note";
        note.textContent = s >= 75 ? `Ulangan bagus: ${s}% kata terdengar tepat.` : `Terdengar: "${spoken}" (${s}% kata tepat). Tidak apa-apa, lanjut dulu.`;
        $("aiMessages").appendChild(note);
        go(s >= 75 ? "Great!" : "Good try!");
      });
    });
  }

  function askIndonesian() {
    if (!session) return;
    if (!aiOn()) { toast("Bantuan ini menunggu otak AI Alex siap."); return; }
    if (Ears.available()) listen("indo", translate);
    else toast("Ketik kalimat Indonesianya di kolom bawah.");
  }

  async function translate(text) {
    if (!text) { yourTurn(); return; }
    const my = interrupt();
    setPhase("thinking");
    try {
      const r = await C.translate({ key: hasKey() ? state.geminiApiKey.trim() : "", level: state.aiLevel, text });
      if (my !== epoch) return;
      const note = document.createElement("div");
      note.className = "talk-note help";
      note.innerHTML = `<div>${esc(text)}</div><div class="msg-fix-better">${esc(r.en)}</div><div>${esc(r.noteId || "")}</div>`;
      $("aiMessages").appendChild(note);
      scrollDown();
      renderExamples([r.en]);
      say(r.en, yourTurn, true);
    } catch (e) {
      if (my !== epoch) return;
      toast(e.message);
      yourTurn();
    }
  }

  // ---------- Hasil latihan ----------
  async function finishSession() {
    const done = session;
    if (!done) return;
    const my = interrupt();
    if (!done.turns) { session = null; choose(day); return; }
    setPhase("thinking", "Alex sedang menyusun hasil latihanmu...");
    // Koreksi untuk kalimat terakhir mungkin masih dikerjakan.
    if (done.work) await Promise.race([done.work, new Promise((r) => setTimeout(r, 8000))]);
    if (my !== epoch) return;
    let r = null;
    if (aiOn()) {
      try {
        r = hasKey() ? await C.report({ key: state.geminiApiKey.trim(), name: name(), level: state.aiLevel, history: done.history })
          : C.localReport({ day, history: done.history, used: done.used, fixes: done.fixes });
      }
      catch (e) { toast(`${e.message} Hasil dibuat tanpa AI.`); }
      if (my !== epoch) return;
    }
    if (aiOn()) {
      C.remember({ key: hasKey() ? state.geminiApiKey.trim() : "", name: name(), history: done.history, known: state.memory })
        .then((facts) => { state.memory = [...new Set([...state.memory, ...facts])].slice(-20); saveState(); })
        .catch(() => {});
    }
    const minutes = Math.max(1, Math.round((Date.now() - done.startedAt) / 60000));
    const long = done.turns >= MIN_TURNS;
    const passed = long && (day.mission ? done.used.size >= day.need : typeof day.id === "number");
    const rap = done.takes.length ? SpeakCore.rapor({ name: name(), takes: done.takes, task: { talk: true, sec: done.takes.length * 10, need: day.need || 0 }, used: done.used.size, fixes: done.fixes, checked: Math.max(done.checked, done.fixes.length) }) : null;
    if (rap && long) {
      SpeakCore.keepReport(state.learn, { id: day.mission || `alex-${day.id}`, title: day.mission ? day.t : `Ngobrol: ${day.t}`, date: today(), avg: rap.avg, level: rap.level, list: rap.list.map(({ key, name: nm, score: n }) => ({ key, name: nm, score: n })) });
      SpeakCore.markHard(state.learn, rap.unclear.slice(0, 5));
    }
    if (passed && day.mission) { SpeakCore.finish(state.learn, day.mission, { score: rap ? rap.avg : 0 }); addXp(50); }
    if (passed && !day.mission && !state.campDone.includes(day.id)) { state.campDone.push(day.id); addXp(50); }
    state.campLog = [...state.campLog, { date: today(), day: day.id, title: day.t, turns: done.turns, words: done.words, minutes, fixes: done.fixes.length }].slice(-200);
    saveState();
    session = null;
    renderReport(done, r, minutes, passed, rap);
    renderHead();
    renderDays();
    renderExamples([]);
    setPhase("off", "Latihan selesai. Hasilnya ada di layar.");
  }

  function renderReport(done, r, minutes, passed, rap) {
    const avg = (done.words / done.turns).toFixed(1).replace(".", ",");
    const fixes = hasKey() && r && Array.isArray(r.fixes) ? r.fixes.map((f) => ({ original: f.said, better: f.better, whyId: f.whyId })) : done.fixes;
    const strengths = r && Array.isArray(r.strengthsId) ? r.strengthsId : [];
    const phrases = r && Array.isArray(r.practice) && r.practice.length ? r.practice : day.ph.filter((_, i) => !done.used.has(i)).map((p) => p[0]);
    const li = (a) => a.map((x) => `<li>${esc(x)}</li>`).join("");
    const el = document.createElement("div");
    el.className = "talk-report";
    el.innerHTML = `
      <h3>Hasil latihan: ${esc(day.t)}</h3>
      <div class="talk-stats">
        <div><strong>${minutes}</strong><span>menit</span></div>
        <div><strong>${done.turns}</strong><span>kali menjawab</span></div>
        <div><strong>${avg}</strong><span>kata per jawaban</span></div>
        <div><strong>${done.used.size}/${day.ph.length}</strong><span>ungkapan terpakai</span></div>
      </div>
      ${rap ? `<h4>Rapor lisan: ${String(rap.avg).replace(".", ",")} dari 5, ${esc(rap.level.toLowerCase())}</h4>${raporRows(rap.list, esc)}${rap.tip ? `<p class="sp-tip"><strong>Berikutnya:</strong> ${esc(rap.tip)}</p>` : ""}` : ""}
      ${strengths.length ? `<h4>Yang sudah bagus</h4><ul>${li(strengths)}</ul>` : ""}
      <h4>Yang perlu diperbaiki</h4>
      ${fixes.length ? fixes.map((f) => `<div class="report-fix"><div class="said" lang="en">${esc(f.original)}</div><div class="msg-fix-better"><span lang="en">${esc(f.better)}</span> <button class="link-btn" data-say="${esc(f.better)}">Dengar</button></div><div class="msg-fix-why">${esc(f.whyId)}</div></div>`).join("") : `<p class="muted">${r ? "Tidak ada kesalahan penting di latihan ini." : "Pemeriksa dasar tidak menemukan kesalahan. Pemeriksa ini hanya mengenali kesalahan yang umum."}</p>`}
      ${done.unclear.length ? `<h4>Latih pengucapannya</h4><p class="report-words"></p>` : ""}
      ${phrases.length ? `<h4>${r ? "Ucapkan lagi besok" : "Ungkapan yang belum dipakai"}</h4><ul>${li(phrases)}</ul>` : ""}
      ${r && r.homeworkId ? `<h4>Tugas kecil</h4><p>${esc(r.homeworkId)}</p>` : ""}
      ${typeof day.id === "number" && !passed ? `<p class="muted">Jawab minimal ${MIN_TURNS} kali supaya hari ini tercatat selesai.</p>` : ""}
      ${day.mission ? `<p class="${passed ? "good" : "muted"}">${passed ? "Misi selesai." : `Misi belum tercatat selesai. Jawab minimal ${MIN_TURNS} kali dan pakai minimal ${day.need} ungkapan.`}</p>` : ""}
      <p class="fine">Angka rapor adalah perkiraan aplikasi untuk melihat perkembanganmu, bukan nilai resmi.</p>
      <div class="report-actions"><button class="btn btn-ghost" data-act="again">Ulangi ${day.mission ? "misi" : "topik"} ini</button><button class="btn btn-primary" data-act="speaking">Kembali ke Speaking</button></div>`;
    el.querySelectorAll("[data-say]").forEach((b) => b.addEventListener("click", () => replay(b.dataset.say)));
    el.querySelector('[data-act="again"]').addEventListener("click", () => choose(day));
    const spot = el.querySelector(".report-words");
    if (spot) [...new Set(done.unclear)].slice(0, 8).forEach((w) => spot.append(wordButton(w)));
    el.querySelector('[data-act="speaking"]').addEventListener("click", goSpeaking);
    $("aiMessages").appendChild(el);
    shape("report");
    el.scrollIntoView({ block: "start" });
  }

  // ---------- Tombol ----------
  function mainButton() {
    if (phase === "off") start(false);
    else if (phase === "speaking") { if (session) listen("answer", submit); else { interrupt(); setPhase("off"); } }
    else if (phase === "paused") { session.empties = 0; if (session.pending) alexSays(session.pending); else if (Ears.available()) listen("answer", submit); else if (!Ears.web || !Ears.offer()) $("aiTextInput").focus(); }
    else if (phase === "listening" && rec && rec.local && speechOn) {
      $("aiStatusText").textContent = "Menuliskan ucapanmu...";
      rec.stop();
    }
    else if (phase === "listening") {
      const text = heard.trim();
      const h = onHeard;
      interrupt();
      if (text) h(text);
      else setPhase("paused");
    }
  }

  function sendTyped() {
    const text = $("aiTextInput").value.trim();
    if (!text || phase === "thinking") return;
    $("aiTextInput").value = "";
    $("aiSendBtn").disabled = true;
    if (phase === "listening" && listenMode === "indo") translate(text);
    else submit(text, true);
  }

  function pause() {
    if (phase === "off" || phase === "paused") return;
    if (phase === "thinking") { hold = true; return; } // jawaban tetap ditunggu, tetapi tidak dibacakan
    interrupt();
    setPhase(session ? "paused" : "off");
  }

  function bind() {
    $("aiMicBtn").addEventListener("click", mainButton);
    $("talkMeBtn").addEventListener("click", () => start(true));
    $("aiOrb").addEventListener("click", () => { if (phase !== "thinking") mainButton(); });
    $("aiSendBtn").addEventListener("click", sendTyped);
    $("aiTextInput").addEventListener("input", (e) => {
      $("aiSendBtn").disabled = !e.target.value.trim();
      // Sedang mengetik: jangan biarkan mikrofon mengirim atau Alex menyela.
      if (e.target.value && phase === "listening") { interrupt(); setPhase("paused", "Kamu sedang mengetik. Tekan Enter untuk mengirim."); }
    });
    $("aiTextInput").addEventListener("keydown", (e) => { if (e.key === "Enter") sendTyped(); });
    $("talkFinishBtn").addEventListener("click", finishSession);
    $("talkRepeatBtn").addEventListener("click", () => session && replay(session.last, true));
    $("talkUndoBtn").addEventListener("click", undoLast);
    $("talkIndoBtn").addEventListener("click", askIndonesian);
    $("talkSkipBtn").addEventListener("click", () => {
      const h = onHeard;
      const m = listenMode;
      interrupt();
      if (m === "repeat") h(""); else yourTurn();
    });
    $("campFreeBtn").addEventListener("click", () => choose(FREE_DAY));
    $("talkActivateBtn").addEventListener("click", openSettings);

    const check = (id, key) => { $(id).checked = state[key]; $(id).addEventListener("change", (e) => { state[key] = e.target.checked; saveState(); }); };
    check("autoListenToggle", "autoListen");
    check("showTransToggle", "showTrans");
    $("showTransToggle").addEventListener("change", () => document.querySelectorAll("#aiMessages .msg-translation").forEach((x) => x.classList.toggle("hidden", !state.showTrans)));
    const pick = (id, key) => { $(id).value = state[key]; $(id).addEventListener("change", (e) => { state[key] = e.target.value; saveState(); }); };
    pick("aiLevelSelect", "aiLevel");
    pick("pauseSelect", "pause");
    pick("mixSelect", "mix");
    pick("fixSelect", "fixMode");
    ["mixSelect", "fixSelect"].forEach((id) => $(id).addEventListener("change", () => { if (!session && phase === "off" && $("aiMessages").querySelector(".talk-intro")) choose(day); }));

    const n = Math.min(30, Math.max(1, state.campDay));
    choose({ ...CAMP_DAYS[n - 1], id: n });
  }

  /** Skenario dari tab Obrolan Harian, dijalankan sebagai percakapan bebas. */
  function openScenario(sc) {
    const partner = sc.partnerName;
    choose({
      id: `sc-${sc.id}`, t: sc.title, goal: sc.description, ph: [],
      open: [sc.turns[0].ai, sc.turns[0].id],
      hints: sc.turns.map((t) => t.hints),
      q: sc.turns.slice(1).map((t) => [t.ai, t.id]),
      alex: ["I'm fine, thank you.", "Saya baik, terima kasih."],
      scene: `Role-play. You are now playing this person: ${partner}. Situation (in Indonesian): ${sc.title}. ${sc.description} Stay in this role for the whole conversation and use details that fit the place.`
    });
  }

  /** Misi main peran dari halaman Speaking. */
  function openMission(m) {
    choose({ id: `misi-${m.id}`, mission: m.id, t: m.title, goal: m.goal, tasks: m.tasks, who: m.who[1].charAt(0).toUpperCase() + m.who[1].slice(1), need: m.need, ph: m.ph, open: m.open, q: m.q, hints: m.hints, alex: m.alex, scene: m.scene });
  }

  return { bind, pause, openScenario, openMission, openDay: (n) => choose({ ...CAMP_DAYS[n - 1], id: n }), refresh: renderHead, back: () => { hold = false; }, _debug: () => ({ phase, listenMode, session, heard }) };
};
