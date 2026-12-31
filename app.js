/* =========================================================
   SpeakFlow: kerangka halaman dan latihan ucapan.
   Percakapan: talk.js, otak Alex: coach-core.js, verb, listening, dan reading: learn.js
   ========================================================= */

(() => {
  "use strict";

  const synth = window.speechSynthesis || null;
  const $ = (id) => document.getElementById(id);

  // -------------------- PERSISTENT STATE --------------------
  const STORAGE_KEY = "speakflow_v2";
  const WEB = Ears.web === true; // versi yang di-hosting: tanpa server, suaranya rekaman, kemajuan hanya di browser
  const defaultState = {
    userName: "Dina",
    greeted: !WEB,
    theme: "light",
    look: 2,
    accent: "en-US",
    voiceURI: "",
    rate: 0.95,
    geminiApiKey: "",
    aiLevel: "beginner",
    autoListen: true,
    mix: "auto",      // porsi bahasa Inggris saat ngobrol: auto, 30, 60, 100
    fixMode: "end",   // koreksi Alex: end, screen, repeat
    memory: [],
    pause: "normal",
    naturalVoice: true,
    showTrans: true,
    campDay: 1,
    campDone: [],
    campLog: [],
    fixes: [],
    xp: 0,
    completed: 0,
    masteredLessons: [],
    freeHistory: [],
    learn: null,
    savedAt: 0
  };

  let state = loadState();
  const firstLearn = !state.learn;
  state.learn = LearnCore.withDefaults(state.learn);
  if (state.look !== 2) { state.look = 2; state.theme = "light"; } // tampilan baru dimulai dari versi terang
  let study = null;         // Hari ini, Speaking, Listening, Verb, Dasar, Progres (learn.js)
  let synced = false;       // sudah dicocokkan dengan cadangan di laptop
  let backupTimer = null;
  let availableVoices = [];
  let activeRecognition = null;
  let activeMicMode = null;

  let talk = null;          // percakapan dengan Alex (talk.js)
  let aiProblem = null;     // alasan terakhir Gemini gagal, null kalau lancar

  // Basics runtime state
  let currentBasicsLevelId = SPEAKFLOW_DATA.basicsLevels[0].id;

  // Roleplay runtime state
  let currentScenario = SPEAKFLOW_DATA.scenarios[0];
  let currentTurnIndex = 0;
  let rpFinished = false;
  let hintsVisible = true;

  // Shadowing runtime state
  let shadowCategory = "All";
  let shadowList = [...SPEAKFLOW_DATA.shadowing];
  let shadowIndex = 0;

  // Freestyle runtime state
  let currentPromptIndex = 0;
  let timerInterval = null;
  let timeRemaining = 60;
  let totalDuration = 60;
  let startTimeMs = null;
  let freestyleFinalTranscript = "";

  // Phrases runtime state
  let phraseCategory = "All";
  let phraseQuery = "";

  // -------------------- STORAGE & STATS --------------------
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const old = JSON.parse(raw);
      if (old.drillNow && !old.fixMode) old.fixMode = "repeat"; // pilihan lama: langsung suruh ulangi
      delete old.drillNow;
      return { ...defaultState, look: 1, ...old };
    } catch {
      return { ...defaultState };
    }
  }

  let elsewhere = null;     // isi terbaru dari tab lain yang belum digabung
  let fullTold = false;
  /** Tab lain sudah menyimpan sesuatu: digabung dulu, supaya tidak saling menimpa. Objeknya tetap sama, karena halaman lain memegangnya. */
  function takeOther() {
    const text = elsewhere;
    elsewhere = null;
    try { absorb(JSON.parse(text)); } catch (e) { console.warn(e); }
  }
  function absorb(theirs) {
    const all = LearnCore.mergeState(state, theirs), learn = Object.assign(state.learn, all.learn);
    Object.assign(state, all, { learn });
  }
  function saveState() {
    if (elsewhere) takeOther();
    if (synced || WEB) state.savedAt = Date.now();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      fullTold = false;
    } catch (e) {
      console.warn(e);
      if (!fullTold) { fullTold = true; showToast("Penyimpanan browser penuh, jadi kemajuan terakhir belum tersimpan. Buka Progres, lalu simpan ke berkas."); }
    }
    if (synced) { clearTimeout(backupTimer); backupTimer = setTimeout(backup, 1500); }
  }

  /** Salinan di laptop, supaya streak dan kata tidak hilang kalau data browser dibersihkan. */
  function backup(leaving) {
    clearTimeout(backupTimer);
    backupTimer = null;
    const { geminiApiKey, ...copy } = state;
    return fetch("/api/progress", { method: "POST", keepalive: leaving === true, headers: { "Content-Type": "application/json", "X-SpeakFlow": "1" }, body: JSON.stringify(copy) }).catch(() => {});
  }

  /** Cadangan di laptop lebih baru: browser yang masih kosong memakainya utuh, yang sudah ada isinya digabung. */
  async function syncProgress() {
    try {
      const r = await fetch("/api/progress", { cache: "no-store" });
      const old = await r.json();
      if (old.savedAt && old.savedAt > (state.savedAt || 0) && state.savedAt) {
        absorb(old);
        synced = true;
        saveState();
        renderHeader();
        if (study && $("player").classList.contains("hidden")) study.refresh();
        return;
      }
      if (old.savedAt && old.savedAt > (state.savedAt || 0)) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...old, geminiApiKey: state.geminiApiKey }));
        location.reload();
        return;
      }
      synced = true;
      saveState();
    } catch { /* dicoba lagi di pemeriksaan berikutnya */ }
  }

  function addProgress(xpGain, countPractice = true) {
    addRawXp(xpGain);
    if (countPractice) state.completed += 1;
    saveState();
    const notes = study ? study.settle() : [];
    if (notes.length) setTimeout(() => showToast(notes[0]), 1200);
    renderHeader();
  }

  /** Satu kalimat Inggris yang diucapkan atau dijawab. Dihitung untuk tugas speaking harian. */
  function countVoice() { LearnCore.count(state.learn, "voice"); }

  const CAT = { All: "Semua", "Daily Life": "Sehari-hari", "Everyday Life": "Sehari-hari", "Food & Culture": "Makanan dan budaya", "Self Growth": "Pengembangan diri", Technology: "Teknologi", "Travel & Memories": "Perjalanan", Travel: "Perjalanan", "Tricky Sounds": "Bunyi sulit", "Work & Study": "Kerja dan kuliah", Conversation: "Percakapan", Daily: "Sehari-hari", Idioms: "Idiom", Work: "Kerja" };

  function addRawXp(n) {
    state.xp += n;
    if (n > 0) LearnCore.count(state.learn, "xp", n);
  }

  function renderHeader() {
    const days = LearnCore.streak(state.learn);
    $("streakText").textContent = days ? `${days} hari berturut-turut` : "";
    const badge = $("aiEngineBadge");
    if (state.geminiApiKey && state.geminiApiKey.trim().length > 10) {
      badge.classList.toggle("gemini", !aiProblem);
      $("aiEngineText").textContent = aiProblem ? "Gemini bermasalah" : "Alex memakai Gemini";
      badge.title = aiProblem || "Alex memakai Gemini AI";
    } else {
      badge.classList.remove("gemini");
      const s = Ears.status.llm || "";
      badge.classList.toggle("gemini", s === "siap");
      $("aiEngineText").textContent = s === "siap" ? "Alex siap" : s.startsWith("mengunduh") ? `Otak Alex ${s}` : s === "memuat" ? "Menyiapkan Alex..." : "Alex memakai pertanyaan yang disiapkan";
      badge.title = s === "siap" ? "Otak, telinga, dan suara Alex berjalan di laptop ini" : s;
    }
  }

  // -------------------- TOAST & THEME --------------------
  let toastTimer = null;
  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 3000);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    $("themeSelect").value = theme;
    state.theme = theme;
    saveState();
  }

  // -------------------- TEXT-TO-SPEECH --------------------
  function populateVoices() {
    if (!synth) return;
    const all = synth.getVoices();
    availableVoices = all.filter((v) => v.lang && v.lang.toLowerCase().startsWith("en"));
    const select = $("voiceSelect");
    select.innerHTML = "";
    if (Ears.ready("tts")) {
      const opt = document.createElement("option");
      opt.value = "alex";
      opt.textContent = WEB ? "Alex (suara rekaman, disarankan)" : "Alex (suara alami, dari laptop)";
      select.appendChild(opt);
    }

    if (availableVoices.length === 0) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "Default English Voice";
      select.appendChild(opt);
      return;
    }

    availableVoices.forEach((v) => {
      const opt = document.createElement("option");
      opt.value = v.voiceURI;
      opt.textContent = `${v.name} (${v.lang})`;
      if (v.voiceURI === state.voiceURI) opt.selected = true;
      select.appendChild(opt);
    });

    if (!state.voiceURI && availableVoices.length > 0) {
      const preferred =
        availableVoices.find((v) => v.lang === state.accent && /natural/i.test(v.name)) ||
        availableVoices.find((v) => v.lang === state.accent && /google|zira|samantha/i.test(v.name)) ||
        availableVoices.find((v) => v.lang === state.accent) ||
        availableVoices[0];
      if (preferred) {
        state.voiceURI = preferred.voiceURI;
        select.value = preferred.voiceURI;
      }
    }
    if (state.naturalVoice && Ears.ready("tts")) select.value = "alex";
  }

  // Tempo Alex: sekitar 135 kata per menit untuk pemula, 165 untuk menengah, 185 untuk lancar.
  const LEVEL_PACE = { beginner: 0.75, intermediate: 0.93, advanced: 1.05 };
  let speechToken = 0;
  let speechWatchdog = null;
  let currentUtterance = null; // disimpan supaya tidak dibuang browser sebelum selesai

  function stopSpeech() {
    speechToken += 1;
    clearTimeout(speechWatchdog);
    Ears.stopAudio();
    if (synth) synth.cancel();
  }

  /** Dipotong per kalimat: Chrome berhenti sendiri kalau satu ucapan terlalu panjang. */
  function splitSpeech(text) {
    const parts = [];
    (String(text).match(/[^.!?]+[.!?]*\s*/g) || [String(text)]).forEach((s) => {
      const last = parts[parts.length - 1];
      if (last && (last + s).length <= 160) parts[parts.length - 1] = last + s;
      else parts.push(s);
    });
    return parts.map((p) => p.trim()).filter(Boolean);
  }

  /** Antrean kalimat. Kalimat baru boleh ditambahkan selagi yang lain diputar. */
  function speakStream(customRate, onDone, onFirst) {
    stopSpeech();
    const my = speechToken;
    const natural = state.naturalVoice && Ears.ready("tts");
    const rate = customRate ?? state.rate * LEVEL_PACE[state.aiLevel];
    const voice = availableVoices.find((v) => v.voiceURI === state.voiceURI);
    const queue = [];
    let closed = false;
    let busy = false;
    let begun = false;

    const browserVoice = (part) => new Promise((ok) => {
      if (!synth) { ok(); return; }
      const end = () => { clearTimeout(speechWatchdog); ok(); };
      const utter = new SpeechSynthesisUtterance(part);
      utter.lang = voice ? voice.lang : state.accent || "en-US";
      utter.rate = rate;
      if (voice) utter.voice = voice;
      utter.onend = end;
      utter.onerror = end;
      currentUtterance = utter;
      // Kadang browser tidak pernah melapor selesai. Obrolan tidak boleh macet karena itu.
      speechWatchdog = setTimeout(end, 5000 + (part.length * 110) / rate);
      synth.speak(utter);
    });

    const run = async () => {
      if (busy) return;
      busy = true;
      // Setelah cancel(), Chrome bisa menelan ucapan yang langsung menyusul.
      if (!begun && !natural) await new Promise((r) => setTimeout(r, 60));
      while (queue.length && my === speechToken) {
        const { part, sound } = queue.shift();
        let url = null;
        try { url = await sound; } catch { /* dibacakan browser */ }
        if (my !== speechToken) return;
        if (!begun) { begun = true; if (onFirst) onFirst(); }
        try { if (url) await Ears.playUrl(url); else await browserVoice(part); }
        catch { if (my === speechToken) await browserVoice(part); }
        // Jeda napas antarkalimat supaya pemula sempat mencerna.
        if (state.aiLevel === "beginner" && (queue.length || !closed)) await new Promise((r) => setTimeout(r, 280));
      }
      busy = false;
      if (closed && !queue.length && my === speechToken) { closed = false; if (onDone) onDone(); }
    };

    return {
      push(part) {
        if (my !== speechToken || !part.trim()) return;
        const sound = natural ? Ears.fetchSpeech(part, rate) : Promise.resolve(null);
        sound.catch(() => {});
        queue.push({ part, sound });
        run();
      },
      close() { closed = true; run(); }
    };
  }

  function speakText(text, customRate = null, onDone = null) {
    const s = speakStream(customRate, onDone);
    splitSpeech(text).forEach(s.push);
    s.close();
  }

  // -------------------- SPEECH RECOGNITION --------------------
  function stopActiveRecognition() {
    if (activeRecognition) {
      try {
        activeRecognition.onend = null;
        activeRecognition.onerror = null;
        activeRecognition.onresult = null;
        activeRecognition.abort();
      } catch {
        // ignore
      }
      activeRecognition = null;
    }
    activeMicMode = null;
    resetAllMicButtons();
  }

  function resetAllMicButtons() {
    const map = [
      ["rpMicBtn", "rpMicLabel", "Tekan, lalu bicara"],
      ["shadowMicBtn", "shadowMicLabel", "Ucapkan kalimat ini"],
      ["freeMicBtn", "freeMicLabel", "Mulai bicara"]
    ];
    map.forEach(([btnId, lblId, text]) => {
      const btn = $(btnId);
      if (btn) btn.classList.remove("listening");
      const lbl = $(lblId);
      if (lbl) lbl.textContent = text;
    });
  }

  function startRecognition({ mode, continuous = false, onResult, onEnd, onError }) {
    if (!Ears.available()) {
      if (!WEB) showToast("Alex belum siap mendengar. Tunggu sebentar, lalu coba lagi.");
      else if (!Ears.offer()) showToast("Browser ini tidak bisa memakai mikrofon. Buka SpeakFlow di Chrome atau Edge.");
      return null;
    }

    stopActiveRecognition();
    stopSpeech();

    const recognition = Ears.Recognition();
    recognition.lang = state.accent || "en-US";
    recognition.interimResults = true;
    recognition.continuous = continuous;
    recognition.maxAlternatives = 1;

    activeRecognition = recognition;
    activeMicMode = mode;
    let answered = false; // sudah ada tulisan atau pesan galat

    recognition.onresult = (event) => {
      answered = true;
      let interim = "";
      let finalChunk = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalChunk += transcript + " ";
        else interim += transcript;
      }
      onResult({ finalChunk: finalChunk.trim(), interim: interim.trim() });
    };

    recognition.onwork = (t) => {
      const label = { roleplay: "rpMicLabel", shadowing: "shadowMicLabel" }[mode];
      if (label) $(label).textContent = t || "Menuliskan ucapanmu...";
    };

    recognition.onerror = (event) => {
      answered = true;
      if (WEB && /^(prep|network|service-not-allowed|language-not-supported)$/.test(event.error) && !Ears.nativeWorks) { if (onError) onError(event.error); return; } // lembar pengenal suara sudah menjelaskan
      let msg = "Gagal menangkap suara.";
      if (event.error === "not-allowed") msg = "Izin mikrofon ditolak. Tekan ikon di kiri alamat web, lalu izinkan mikrofon.";
      else if (event.error === "no-speech") msg = "Belum terdengar suara. Coba bicara lebih jelas dekat mikrofon.";
      else if (event.error === "server") msg = WEB ? "Pengenal suara berhenti. Muat ulang halaman ini, lalu coba lagi." : "Jendela hitam SpeakFlow tertutup. Klik dua kali Mulai SpeakFlow.bat lagi.";
      else if (event.error === "audio-capture" || event.error === "mic-busy") msg = "Mikrofon tidak bisa dibuka. Cek apakah dipakai aplikasi lain.";
      else if (event.error === "network") msg = "Pengenalan suara butuh internet. Cek koneksimu, lalu coba lagi.";
      showToast(msg);
      if (onError) onError(event.error);
    };

    recognition.onend = () => {
      const endedMode = activeMicMode;
      activeRecognition = null;
      activeMicMode = null;
      if (!answered && !continuous) showToast("Belum terdengar suara. Coba bicara lebih jelas dekat mikrofon."); // Chrome kadang berhenti tanpa hasil dan tanpa galat
      if (onEnd) onEnd(endedMode);
    };

    try {
      recognition.start();
      return recognition;
    } catch {
      showToast("Mikrofon sedang sibuk, coba klik lagi.");
      return null;
    }
  }

  // -------------------- TEXT SCORING & GRAMMAR COACH --------------------
  function normalizeWords(str) {
    return str
      .toLowerCase()
      .replace(/[’']/g, "'")
      .replace(/\b(i'm)\b/g, "i am")
      .replace(/\b(it's)\b/g, "it is")
      .replace(/\b(i'd)\b/g, "i would")
      .replace(/\b(i'll)\b/g, "i will")
      .replace(/\b(we're)\b/g, "we are")
      .replace(/\b(you've)\b/g, "you have")
      .replace(/\b(that'll)\b/g, "that will")
      .replace(/\b(don't)\b/g, "do not")
      .replace(/\b(didn't)\b/g, "did not")
      .replace(/[^a-z0-9\s-]/g, " ")
      .replace(/-/g, " ")
      .split(/\s+/)
      .filter(Boolean);
  }

  function levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[m][n];
  }

  function isWordClose(target, spoken) {
    if (target === spoken) return true;
    if (target.length >= 4 && levenshtein(target, spoken) <= 1) return true;
    if (target.length >= 7 && levenshtein(target, spoken) <= 2) return true;
    return false;
  }

  function evaluatePronunciation(targetSentence, spokenSentence) {
    const displayWords = targetSentence.split(/\s+/);
    const targetWords = normalizeWords(targetSentence);
    const spokenWords = normalizeWords(spokenSentence);
    const used = new Set();
    let matched = 0;

    const diff = displayWords.map((rawWord) => {
      const parts = normalizeWords(rawWord);
      if (parts.length === 0) return { word: rawWord, ok: true };
      const allOk = parts.every((part) => {
        for (let i = 0; i < spokenWords.length; i++) {
          if (!used.has(i) && isWordClose(part, spokenWords[i])) {
            used.add(i);
            return true;
          }
        }
        return false;
      });
      if (allOk) matched += parts.length;
      return { word: rawWord, ok: allOk };
    });

    const score = Math.min(100, Math.round((matched / Math.max(1, targetWords.length)) * 100));
    return { score, diff };
  }

  function analyzeGrammarTip(text) {
    const fix = CoachCore.checkGrammar(text);
    if (fix) return { isCorrection: true, html: `Lebih tepat: <strong>${escapeHtml(fix.better)}</strong><br>${escapeHtml(fix.whyId)}` };

    const words = normalizeWords(text);
    if (words.length <= 2) {
      return {
        isCorrection: false,
        html: "Bagus, sudah berani menjawab. Coba latih menjawab dengan 1 kalimat utuh (4+ kata) biar makin lancar."
      };
    }
    return {
      isCorrection: false,
      html: `Kalimatmu jelas (${words.length} kata). Lanjutkan obrolannya.`
    };
  }

  // ==================== TAB 2: KURIKULUM DARI DASAR (LV 1-5) ====================
  function renderBasicsSidebar() {
    const list = $("basicsLevelList");
    list.innerHTML = "";

    let totalLessons = 0;
    let totalDone = 0;

    SPEAKFLOW_DATA.basicsLevels.forEach((lv) => {
      const doneInLv = lv.lessons.filter((l) => state.masteredLessons.includes(l.id)).length;
      totalLessons += lv.lessons.length;
      totalDone += doneInLv;

      const btn = document.createElement("button");
      btn.className = `scenario-item ${lv.id === currentBasicsLevelId ? "active" : ""}`;
      btn.innerHTML = `
        <div class="scenario-item-top">
          <span class="scenario-item-title">${lv.title}</span>
          <span class="badge ${lv.tagClass}">${doneInLv}/${lv.lessons.length}</span>
        </div>
        <p class="scenario-item-desc">${lv.tag}</p>
      `;
      btn.addEventListener("click", () => {
        currentBasicsLevelId = lv.id;
        renderBasicsSidebar();
        renderBasicsLessons();
      });
      list.appendChild(btn);
    });

    const pct = Math.round((totalDone / Math.max(1, totalLessons)) * 100);
    $("basicsProgressBadge").textContent = `${pct}% selesai`;
    $("basicsProgressBar").style.width = `${pct}%`;
  }

  function renderBasicsLessons() {
    const lv = SPEAKFLOW_DATA.basicsLevels.find((l) => l.id === currentBasicsLevelId) || SPEAKFLOW_DATA.basicsLevels[0];
    const name = state.userName || "Dina";

    $("basicsLevelTag").textContent = lv.tag;
    $("basicsLevelTag").className = `badge ${lv.tagClass}`;
    $("basicsLevelTitle").textContent = lv.title;
    $("basicsLevelDesc").textContent = lv.desc;

    const container = $("basicsLessonCards");
    container.innerHTML = "";

    lv.lessons.forEach((lesson) => {
      const enText = lesson.en.replace(/Dina/g, name);
      const readText = lesson.read.replace(/Dina/g, name);
      const indoText = lesson.indo.replace(/Dina/g, name);
      const isMastered = state.masteredLessons.includes(lesson.id);

      const card = document.createElement("article");
      card.className = `lesson-card ${isMastered ? "mastered" : ""}`;
      card.innerHTML = `
        <div>
          <div class="lesson-en" lang="en">${escapeHtml(enText)}</div>
          <div class="lesson-id">${escapeHtml(indoText)}</div>
          <div class="lesson-read">Dibaca: ${escapeHtml(readText)}</div>
        </div>
        <div class="lesson-tip">${escapeHtml(lesson.tip)}</div>
        <div class="lesson-actions">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-ghost btn-sm btn-play-normal">Dengar</button>
            <button class="btn btn-ghost btn-sm btn-play-slow">Pelan</button>
            <button class="btn btn-secondary btn-sm btn-practice">Ucapkan</button>
          </div>
          <span class="phrase-result">${isMastered ? "Sudah bisa" : ""}</span>
        </div>
      `;

      const statusSpan = card.querySelector(".phrase-result");
      card.querySelector(".btn-play-normal").addEventListener("click", () => speakText(enText, 0.95));
      card.querySelector(".btn-play-slow").addEventListener("click", () => speakText(enText, 0.7));
      card.querySelector(".btn-practice").addEventListener("click", () => {
        if (!Ears.available() && !WEB) {
          showToast("Alex belum siap mendengar. Tunggu sebentar, lalu coba lagi.");
          return;
        }
        statusSpan.textContent = "Bicara sekarang...";
        statusSpan.style.color = "var(--warning)";
        let captured = "";
        startRecognition({
          mode: "basics",
          continuous: false,
          onResult: ({ finalChunk, interim }) => {
            captured = (finalChunk || interim).trim();
          },
          onEnd: () => {
            if (!captured) {
              statusSpan.textContent = "Coba lagi";
              return;
            }
            const { score } = evaluatePronunciation(enText, captured);
            if (score >= 75) {
              statusSpan.textContent = `${score}%, sudah bisa`;
              countVoice();
              statusSpan.style.color = "var(--success)";
              card.classList.add("mastered");
              if (!state.masteredLessons.includes(lesson.id)) {
                state.masteredLessons.push(lesson.id);
                addProgress(20, true);
                renderBasicsSidebar();
                showToast("Kalimat ini sudah kamu kuasai.");
              }
            } else {
              statusSpan.textContent = `${score}%, coba lagi`;
              statusSpan.style.color = "var(--warning)";
            }
          }
        });
      });

      container.appendChild(card);
    });
  }

  // ==================== TAB 3: ROLEPLAY HARIAN ====================
  function renderScenarioList() {
    const container = $("scenarioList");
    container.innerHTML = "";
    SPEAKFLOW_DATA.scenarios.forEach((sc) => {
      const btn = document.createElement("button");
      btn.className = `scenario-item ${sc.id === currentScenario.id ? "active" : ""}`;
      btn.innerHTML = `
        <div class="scenario-item-top">
          <span class="scenario-item-title">${sc.title}</span>
          <span class="badge ${sc.levelClass}">${sc.level}</span>
        </div>
        <p class="scenario-item-desc">${sc.description}</p>
      `;
      btn.addEventListener("click", () => selectScenario(sc.id, true));
      container.appendChild(btn);
    });
  }

  function selectScenario(id, shouldSpeak = false) {
    stopActiveRecognition();
    currentScenario = SPEAKFLOW_DATA.scenarios.find((s) => s.id === id) || SPEAKFLOW_DATA.scenarios[0];
    currentTurnIndex = 0;
    rpFinished = false;
    $("rpTitle").textContent = currentScenario.title;
    $("rpDesc").textContent = currentScenario.description;
    $("chatMessages").innerHTML = "";
    $("rpTextInput").value = "";
    $("rpSendBtn").disabled = true;
    $("rpFeedback").classList.add("hidden");

    renderScenarioList();
    pushRoleplayTurn(0, shouldSpeak);
  }

  function pushRoleplayTurn(index, shouldSpeak = true) {
    const turn = currentScenario.turns[index];
    if (!turn) return;
    const name = state.userName || "Dina";

    const msgEl = document.createElement("div");
    msgEl.className = "msg msg-ai";
    msgEl.innerHTML = `
      <div class="msg-sender">
        <span>${currentScenario.partnerName}</span>
        <button class="link-btn play-inline">Dengar</button>
      </div>
      <div lang="en">${turn.ai}</div>
      <div class="msg-translation">${turn.id}</div>
    `;
    msgEl.querySelector(".play-inline").addEventListener("click", () => speakText(turn.ai));
    $("chatMessages").appendChild(msgEl);
    $("chatMessages").scrollTop = $("chatMessages").scrollHeight;

    const chips = $("rpHintChips");
    chips.innerHTML = "";
    $("rpHintBox").classList.remove("hidden");
    chips.classList.toggle("hidden", !hintsVisible);
    turn.hints.forEach((h) => {
      const text = h.replace(/Dina/g, name);
      const btn = document.createElement("button");
      btn.className = "hint-chip";
      btn.lang = "en";
      btn.textContent = text;
      btn.addEventListener("click", () => speakText(text));
      chips.appendChild(btn);
    });

    if (shouldSpeak) speakText(turn.ai);
  }

  function submitRoleplayReply() {
    const text = $("rpTextInput").value.trim();
    if (!text || rpFinished) return;

    stopActiveRecognition();
    const userEl = document.createElement("div");
    userEl.className = "msg msg-user";
    userEl.innerHTML = `
      <div class="msg-sender"><span>${escapeHtml(state.userName || "Dina")}</span></div>
      <div lang="en">${escapeHtml(text)}</div>
    `;
    $("chatMessages").appendChild(userEl);
    $("chatMessages").scrollTop = $("chatMessages").scrollHeight;

    const g = analyzeGrammarTip(text);
    const fb = $("rpFeedback");
    fb.innerHTML = g.html;
    fb.classList.remove("hidden", "warn");
    if (g.isCorrection) fb.classList.add("warn");

    addProgress(10, false);
    countVoice();
    $("rpTextInput").value = "";
    $("rpSendBtn").disabled = true;

    currentTurnIndex += 1;
    if (currentTurnIndex < currentScenario.turns.length) {
      setTimeout(() => pushRoleplayTurn(currentTurnIndex, true), 500);
    } else {
      rpFinished = true;
      $("rpHintBox").classList.add("hidden");
      addProgress(30, true);
      const doneEl = document.createElement("div");
      doneEl.className = "msg msg-ai";
      doneEl.innerHTML = `
        <div class="msg-sender"><span>Selesai</span></div>
        <div>Kamu menyelesaikan <strong>${currentScenario.title}</strong>. Tekan Ulangi dari awal untuk mencoba lagi, atau pilih situasi lain.</div>
      `;
      $("chatMessages").appendChild(doneEl);
      $("chatMessages").scrollTop = $("chatMessages").scrollHeight;
    }
  }

  // ==================== TAB 4: PRONUNCIATION & SHADOWING ====================
  function renderShadowCategories() {
    const cats = ["All", ...new Set(SPEAKFLOW_DATA.shadowing.map((i) => i.category))];
    const container = $("shadowCategoryPills");
    container.innerHTML = "";
    cats.forEach((cat) => {
      const btn = document.createElement("button");
      btn.className = `pill ${cat === shadowCategory ? "active" : ""}`;
      btn.textContent = CAT[cat] || cat;
      btn.addEventListener("click", () => {
        shadowCategory = cat;
        shadowList = cat === "All" ? [...SPEAKFLOW_DATA.shadowing] : SPEAKFLOW_DATA.shadowing.filter((s) => s.category === cat);
        shadowIndex = 0;
        renderShadowCategories();
        renderShadowCard();
      });
      container.appendChild(btn);
    });
  }

  function renderShadowCard() {
    stopActiveRecognition();
    const item = shadowList[shadowIndex];
    if (!item) return;

    $("shadowBadge").textContent = CAT[item.category] || item.category;
    $("shadowCounter").textContent = `${shadowIndex + 1} dari ${shadowList.length}`;
    $("shadowTargetText").textContent = item.text;
    $("shadowReadGuide").textContent = `Dibaca: ${item.read}`;
    $("shadowIpa").textContent = item.ipa;
    $("shadowTranslation").textContent = item.id;
    $("shadowResult").classList.add("hidden");
  }

  function handleShadowSpeechResult(spokenText) {
    const item = shadowList[shadowIndex];
    if (!item || !spokenText) return;

    const { score, diff } = evaluatePronunciation(item.text, spokenText);
    const badge = $("shadowScoreBadge");
    badge.textContent = `${score}%`;
    badge.className = "score-badge";
    if (score < 60) badge.classList.add("low");
    else if (score < 85) badge.classList.add("mid");

    if (score >= 85) {
      $("shadowScoreTitle").textContent = "Sangat jelas";
      $("shadowScoreTip").textContent = "Lanjut ke kalimat berikutnya.";
      addProgress(20, true);
      countVoice();
    } else if (score >= 60) {
      $("shadowScoreTitle").textContent = "Sudah cukup jelas";
      $("shadowScoreTip").textContent = "Perhatikan kata yang merah, dengarkan pelan, lalu coba sekali lagi.";
      addProgress(10, false);
    } else {
      $("shadowScoreTitle").textContent = "Belum jelas";
      $("shadowScoreTip").textContent = "Lihat cara bacanya di atas, lalu ucapkan pelan-pelan.";
    }

    const diffBox = $("shadowWordDiff");
    diffBox.innerHTML = "";
    diff.forEach((d) => {
      const span = document.createElement("span");
      span.className = `word-chip ${d.ok ? "ok" : "miss"}`;
      span.textContent = d.word;
      diffBox.appendChild(span);
    });

    $("shadowHeardText").textContent = `"${spokenText}"`;
    $("shadowResult").classList.remove("hidden");
  }

  // ==================== TAB 5: DAILY CHALLENGE & PHRASES ====================
  function renderPrompt() {
    const p = SPEAKFLOW_DATA.prompts[currentPromptIndex];
    $("promptCategory").textContent = CAT[p.category] || p.category;
    $("promptQuestion").textContent = p.question;
    const ul = $("promptBullets");
    ul.innerHTML = "";
    p.bullets.forEach((b) => {
      const li = document.createElement("li");
      li.textContent = b;
      ul.appendChild(li);
    });
  }

  function formatTime(sec) {
    return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
  }

  function startFreestyleSession() {
    totalDuration = parseInt($("durationSelect").value, 10) || 60;
    timeRemaining = totalDuration;
    startTimeMs = Date.now();
    freestyleFinalTranscript = "";
    $("freeTranscript").value = "";
    $("freeAnalytics").classList.add("hidden");
    $("freeAdvice").classList.add("hidden");
    $("timerDisplay").textContent = formatTime(timeRemaining);
    $("freeMicBtn").classList.add("listening");
    $("freeMicLabel").textContent = "Sedang Merekam...";
    $("freeStopBtn").classList.remove("hidden");

    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      timeRemaining -= 1;
      $("timerDisplay").textContent = formatTime(Math.max(0, timeRemaining));
      if (timeRemaining <= 0) finishFreestyleSession();
    }, 1000);

    if (Ears.available()) {
      const startContinuousRec = () => {
        if (!timerInterval) return;
        startRecognition({
          mode: "freestyle",
          continuous: true,
          onResult: ({ finalChunk, interim }) => {
            if (finalChunk) freestyleFinalTranscript = (freestyleFinalTranscript + " " + finalChunk).trim();
            $("freeTranscript").value = (freestyleFinalTranscript + (interim ? " " + interim : "")).trim();
          },
          onEnd: () => {
            if (timerInterval) startContinuousRec();
          }
        });
      };
      startContinuousRec();
    }
  }

  function finishFreestyleSession() {
    clearInterval(timerInterval);
    timerInterval = null;
    stopActiveRecognition();
    $("freeStopBtn").classList.add("hidden");

    const text = $("freeTranscript").value.trim();
    const elapsedSec = Math.max(5, Math.round((Date.now() - (startTimeMs || Date.now())) / 1000));
    if (!text) {
      showToast("Belum ada teks yang terekam.");
      return;
    }

    const words = normalizeWords(text);
    const wordCount = words.length;
    const wpm = Math.round((wordCount / elapsedSec) * 60);
    const fillers = ["um", "uh", "erm", "like", "actually", "basically", "literally"];
    const lowerText = " " + text.toLowerCase().replace(/[^a-z\s]/g, " ") + " ";
    let fillerCount = 0;
    fillers.forEach((f) => {
      const m = lowerText.match(new RegExp(`\\b${f}\\b`, "g"));
      if (m) fillerCount += m.length;
    });
    const uniqueRatio = wordCount > 0 ? Math.round((new Set(words).size / wordCount) * 100) : 0;

    $("metricWords").textContent = wordCount;
    $("metricWpm").textContent = wpm;
    $("metricFillers").textContent = fillerCount;
    $("metricUnique").textContent = `${uniqueRatio}%`;
    $("freeAnalytics").classList.remove("hidden");

    const tips = [];
    if (wpm < 85) tips.push("Temponya masih pelan. Coba bicara sedikit lebih mengalir.");
    else if (wpm <= 155) tips.push("Kecepatan bicaramu sudah pas.");
    else tips.push("Agak cepat. Beri jeda pendek di antara kalimat supaya lebih jelas.");
    if (fillerCount > 3) tips.push(`Ada ${fillerCount} kata pengisi seperti um dan like.`);
    if (wordCount >= 15) {
      addProgress(25, true);
      for (let i = 0; i < 5; i++) countVoice();
    }

    $("freeAdvice").textContent = tips.join(" ");
    $("freeAdvice").classList.remove("hidden");

    const promptObj = SPEAKFLOW_DATA.prompts[currentPromptIndex];
    state.freeHistory.unshift({
      date: new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }),
      question: promptObj.question,
      words: wordCount,
      wpm,
      excerpt: text.slice(0, 110) + (text.length > 110 ? "..." : "")
    });
    state.freeHistory = state.freeHistory.slice(0, 12);
    saveState();
    renderFreeHistory();
  }

  function renderFreeHistory() {
    const list = $("freeHistoryList");
    if (!state.freeHistory || state.freeHistory.length === 0) {
      list.innerHTML = `<p class="muted empty-state">Hasil latihan bicaramu akan muncul di sini.</p>`;
      return;
    }
    list.innerHTML = "";
    state.freeHistory.forEach((h) => {
      const div = document.createElement("div");
      div.className = "history-item";
      div.innerHTML = `
        <div class="history-item-title" lang="en">${escapeHtml(h.question)}</div>
        <div class="history-item-meta"><span>${escapeHtml(h.date)}</span><span>${h.words} kata</span><span>${h.wpm} kata per menit</span></div>
        <p class="muted">"${escapeHtml(h.excerpt)}"</p>
      `;
      list.appendChild(div);
    });
  }

  function renderPhraseCategories() {
    const cats = ["All", ...new Set(SPEAKFLOW_DATA.phrases.map((p) => p.category))];
    const container = $("phraseCategoryPills");
    container.innerHTML = "";
    cats.forEach((cat) => {
      const btn = document.createElement("button");
      btn.className = `pill ${cat === phraseCategory ? "active" : ""}`;
      btn.textContent = CAT[cat] || cat;
      btn.addEventListener("click", () => {
        phraseCategory = cat;
        renderPhraseCategories();
        renderPhrasesGrid();
      });
      container.appendChild(btn);
    });
  }

  function renderPhrasesGrid() {
    const grid = $("phrasesGrid");
    const q = phraseQuery.trim().toLowerCase();
    const filtered = SPEAKFLOW_DATA.phrases.filter((p) => {
      const matchCat = phraseCategory === "All" || p.category === phraseCategory;
      const matchQ = !q || p.phrase.toLowerCase().includes(q) || p.meaning.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    grid.innerHTML = "";
    filtered.forEach((item) => {
      const card = document.createElement("article");
      card.className = "phrase-card";
      card.innerHTML = `
        <div>
          <div class="phrase-text" lang="en">${escapeHtml(item.phrase)}</div>
          <div class="phrase-meaning">${escapeHtml(item.meaning)}</div>
          <p class="phrase-example" lang="en">${escapeHtml(item.example)}</p>
        </div>
        <div class="phrase-actions">
          <div style="display:flex;gap:6px;">
            <button class="btn btn-ghost btn-sm btn-listen">Dengar</button>
            <button class="btn btn-secondary btn-sm btn-try">Ucapkan</button>
          </div>
          <span class="phrase-result"></span>
        </div>
      `;
      const resultSpan = card.querySelector(".phrase-result");
      card.querySelector(".btn-listen").addEventListener("click", () => speakText(`${item.phrase}. ${item.example}`));
      card.querySelector(".btn-try").addEventListener("click", () => {
        if (!Ears.available() && !WEB) return showToast("Alex belum siap mendengar. Tunggu sebentar, lalu coba lagi.");
        resultSpan.textContent = "Bicara sekarang...";
        let captured = "";
        startRecognition({
          mode: "phrase",
          continuous: false,
          onResult: ({ finalChunk, interim }) => { captured = (finalChunk || interim).trim(); },
          onEnd: () => {
            if (!captured) return (resultSpan.textContent = "Coba lagi");
            const { score } = evaluatePronunciation(item.phrase.replace(/\.\.\./g, "").trim(), captured);
            resultSpan.textContent = score >= 75 ? `${score}%, bagus` : `${score}%, coba lagi`;
            resultSpan.style.color = score >= 75 ? "var(--success)" : "var(--warning)";
            if (score >= 75) { addProgress(10, false); countVoice(); }
          }
        });
      });
      grid.appendChild(card);
    });
  }

  function escapeHtml(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // -------------------- EVENT BINDINGS --------------------
  let openSettings = () => {};
  const INSIDE_SPEAKING = ["aichat", "shadowing", "daily", "basics", "extra"];

  function showTab(target) {
    stopActiveRecognition();
    talk.pause();
    stopSpeech();
    if (target === "aichat") talk.back();
    const lit = INSIDE_SPEAKING.includes(target) ? "speaking" : target;
    document.querySelectorAll(".nav-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === lit);
      if (b.dataset.tab === lit) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${target}`));
    study.show(target);
    if (WEB && INSIDE_SPEAKING.includes(target)) Ears.warm();
    window.scrollTo(0, 0);
  }

  function showMemory() {
    $("memoryList").innerHTML = state.memory.length ? state.memory.map((m) => `<li>${escapeHtml(m)}</li>`).join("") : '<li class="muted">Belum ada. Alex mengingat setelah satu obrolan selesai.</li>';
    $("memoryClearBtn").classList.toggle("hidden", !state.memory.length);
  }

  async function testGeminiKey() {
    const key = $("geminiKeyInput").value.trim();
    const out = $("keyResult");
    if (!key) { out.className = "key-result bad"; out.textContent = "Tempel dulu API key-nya."; return false; }
    out.className = "key-result";
    out.textContent = "Mengetes koneksi...";
    $("testKeyBtn").disabled = true;
    try {
      const r = await CoachCore.testKey(key);
      out.className = "key-result ok";
      out.textContent = `Berhasil. Alex memakai ${r.model}.`;
      if (key === state.geminiApiKey) { aiProblem = null; renderHeader(); }
      return true;
    } catch (e) {
      out.className = "key-result bad";
      out.textContent = e.message;
      if (key === state.geminiApiKey) { aiProblem = e.message; renderHeader(); }
      return false;
    } finally { $("testKeyBtn").disabled = false; }
  }

  /** Rekam 5 detik, ukur kerasnya suara, lalu putar ulang supaya user dengar sendiri hasilnya. */
  async function testMicrophone() {
    const out = $("micResult");
    const btn = $("micTestBtn");
    const player = $("micPlay");
    player.classList.add("hidden");
    out.className = "key-result";
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
    catch (e) {
      out.className = "key-result bad";
      out.textContent = e.name === "NotFoundError" ? "Mikrofon tidak ditemukan." : e.name === "NotAllowedError" ? "Izin mikrofon ditolak. Klik ikon di kiri alamat web, lalu izinkan." : "Mikrofon tidak bisa dibuka. Mungkin sedang dipakai aplikasi lain.";
      return;
    }
    btn.disabled = true;
    const label = stream.getAudioTracks()[0].label || "mikrofon bawaan";
    out.textContent = `Bicara sekarang: "Hello, my name is ${state.userName}."`;
    $("micMeter").classList.remove("hidden");
    const audio = new AudioContext();
    const meter = audio.createAnalyser();
    audio.createMediaStreamSource(stream).connect(meter);
    const buf = new Float32Array(meter.fftSize);
    const levels = [];
    const chunks = [];
    const recorder = new MediaRecorder(stream);
    recorder.ondataavailable = (e) => chunks.push(e.data);
    const stopped = new Promise((ok) => { recorder.onstop = ok; });
    recorder.start();
    const until = Date.now() + 5000;
    while (Date.now() < until) {
      meter.getFloatTimeDomainData(buf);
      const rms = Math.sqrt(buf.reduce((a, x) => a + x * x, 0) / buf.length);
      levels.push(rms);
      $("micLevel").style.width = `${Math.min(100, rms * 500)}%`;
      await new Promise((ok) => setTimeout(ok, 60));
    }
    recorder.stop();
    await stopped;
    stream.getTracks().forEach((t) => t.stop());
    audio.close();
    $("micMeter").classList.add("hidden");
    btn.disabled = false;
    levels.sort((a, b) => a - b);
    const loud = levels[Math.floor(levels.length * 0.9)];
    const noise = levels[Math.floor(levels.length * 0.1)];
    const verdict = loud < 0.003 ? ["bad", `Hampir tidak ada suara yang masuk. Cek tombol mute dan pilihan mikrofon di ${WEB ? "pengaturan perangkatmu" : "Windows"}.`]
      : loud < 0.015 ? ["bad", WEB ? "Suara terlalu pelan. Dekatkan mulut ke mikrofon." : "Suara terlalu pelan. Dekatkan mulut ke laptop atau naikkan volume mikrofon di Windows."]
      : noise > loud * 0.5 ? ["bad", "Suara masuk, tetapi sekitar terlalu berisik. Coba tempat yang lebih tenang atau pakai headset."]
      : ["ok", "Suara masuk dengan baik."];
    out.className = `key-result ${verdict[0]}`;
    out.textContent = `${verdict[1]} Mikrofon: ${label}. Putar rekamannya di bawah.`;
    if (player.src) URL.revokeObjectURL(player.src);
    player.src = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType }));
    player.classList.remove("hidden");
  }

  function bindEvents() {
    // Tabs
    document.querySelectorAll(".nav-tab").forEach((tabBtn) => tabBtn.addEventListener("click", () => showTab(tabBtn.dataset.tab)));
    INSIDE_SPEAKING.forEach((t) => {
      const back = document.createElement("button");
      back.className = "link-btn back-more";
      back.textContent = "Kembali ke Speaking";
      back.addEventListener("click", () => showTab("speaking"));
      $(`tab-${t}`).prepend(back);
    });

    // Theme
    $("themeSelect").addEventListener("change", (e) => applyTheme(e.target.value));

    document.querySelector(".brand").addEventListener("click", () => showTab("today"));
    $("setSfx").addEventListener("change", (e) => { state.learn.sfx = e.target.checked; saveState(); });
    $("setHearts").addEventListener("change", (e) => { state.learn.useHearts = e.target.checked; saveState(); });

    // Settings Modal
    openSettings = () => {
      talk.pause();
      $("keyResult").textContent = "";
      showMemory();
      $("userNameInput").value = state.userName || "Dina";
      $("accentSelect").value = state.accent;
      $("themeSelect").value = state.theme;
      $("setSfx").checked = state.learn.sfx;
      $("setHearts").checked = state.learn.useHearts;
      $("rateRange").value = state.rate;
      $("rateValue").textContent = `${Number(state.rate).toFixed(2)}x`;
      $("geminiKeyInput").value = state.geminiApiKey || "";
      $("settingsModal").classList.remove("hidden");
    };
    const closeSettings = () => $("settingsModal").classList.add("hidden");

    $("settingsBtn").addEventListener("click", openSettings);
    $("aiEngineBadge").addEventListener("click", openSettings);
    $("closeSettingsBtn").addEventListener("click", closeSettings);
    document.querySelector(".modal-backdrop").addEventListener("click", closeSettings);

    $("rateRange").addEventListener("input", (e) => {
      $("rateValue").textContent = `${Number(e.target.value).toFixed(2)}x`;
    });

    $("testVoiceBtn").addEventListener("click", () => {
      const prevRate = state.rate;
      const prevVoice = state.voiceURI;
      const prevNatural = state.naturalVoice;
      state.naturalVoice = $("voiceSelect").value === "alex";
      state.rate = parseFloat($("rateRange").value);
      state.voiceURI = $("voiceSelect").value;
      speakText(`Hi ${$("userNameInput").value || "Dina"}! I'm Alex, your personal English speaking coach!`);
      state.rate = prevRate;
      state.voiceURI = prevVoice;
      state.naturalVoice = prevNatural;
    });

    $("testKeyBtn").addEventListener("click", testGeminiKey);
    $("memoryClearBtn").addEventListener("click", () => { state.memory = []; saveState(); showMemory(); });
    $("micTestBtn").addEventListener("click", testMicrophone);

    $("saveSettingsBtn").addEventListener("click", async () => {
      const key = $("geminiKeyInput").value.trim();
      const changed = key !== state.geminiApiKey;
      state.userName = $("userNameInput").value.trim() || "Dina";
      state.accent = $("accentSelect").value;
      state.naturalVoice = $("voiceSelect").value === "alex";
      if (!state.naturalVoice) state.voiceURI = $("voiceSelect").value;
      state.rate = parseFloat($("rateRange").value);
      state.geminiApiKey = key;
      if (changed) aiProblem = null;
      saveState();
      renderHeader();
      renderBasicsLessons();
      talk.refresh();
      // Key baru langsung dites, supaya salah tempel ketahuan sekarang dan bukan di tengah obrolan.
      if (changed && key && !(await testGeminiKey())) return;
      closeSettings();
      showToast("Pengaturan tersimpan.");
    });

    // Basics play all
    $("basicsPlayAllBtn").addEventListener("click", () => {
      const lv = SPEAKFLOW_DATA.basicsLevels.find((l) => l.id === currentBasicsLevelId);
      if (!lv) return;
      const name = state.userName || "Dina";
      const allSentences = lv.lessons.map((l) => l.en.replace(/Dina/g, name)).join(". ");
      speakText(allSentences, 0.85);
    });

    // Roleplay controls
    $("rpReplayBtn").addEventListener("click", () => {
      const idx = Math.min(currentTurnIndex, currentScenario.turns.length - 1);
      speakText(currentScenario.turns[idx].ai);
    });
    $("rpResetBtn").addEventListener("click", () => selectScenario(currentScenario.id, true));
    $("rpLiveBtn").addEventListener("click", () => {
      showTab("aichat");
      talk.openScenario(currentScenario);
    });
    $("toggleHintBtn").addEventListener("click", () => {
      hintsVisible = !hintsVisible;
      $("rpHintChips").classList.toggle("hidden", !hintsVisible);
      $("toggleHintBtn").textContent = hintsVisible ? "Sembunyikan" : "Tampilkan";
    });
    $("rpTextInput").addEventListener("input", (e) => { $("rpSendBtn").disabled = !e.target.value.trim() || rpFinished; });
    $("rpTextInput").addEventListener("keydown", (e) => { if (e.key === "Enter" && !$("rpSendBtn").disabled) submitRoleplayReply(); });
    $("rpSendBtn").addEventListener("click", submitRoleplayReply);
    $("rpMicBtn").addEventListener("click", () => {
      if (rpFinished) return showToast("Obrolan ini sudah selesai. Tekan Ulangi dari awal untuk mengulang.");
      if (activeMicMode === "roleplay") return stopActiveRecognition();
      let finalBuf = "";
      const rec = startRecognition({
        mode: "roleplay",
        continuous: false,
        onResult: ({ finalChunk, interim }) => {
          if (finalChunk) finalBuf = (finalBuf + " " + finalChunk).trim();
          const combined = (finalBuf + (interim ? " " + interim : "")).trim();
          $("rpTextInput").value = combined;
          $("rpSendBtn").disabled = !combined;
        },
        onEnd: resetAllMicButtons
      });
      if (rec) {
        $("rpMicBtn").classList.add("listening");
        $("rpMicLabel").textContent = "Mendengarkan...";
      }
    });

    // Shadowing controls
    $("shadowPlayNormal").addEventListener("click", () => speakText(shadowList[shadowIndex].text, 1.0));
    $("shadowPlaySlow").addEventListener("click", () => speakText(shadowList[shadowIndex].text, 0.7));
    $("shadowPrevBtn").addEventListener("click", () => {
      shadowIndex = (shadowIndex - 1 + shadowList.length) % shadowList.length;
      renderShadowCard();
    });
    $("shadowNextBtn").addEventListener("click", () => {
      shadowIndex = (shadowIndex + 1) % shadowList.length;
      renderShadowCard();
    });
    $("shadowMicBtn").addEventListener("click", () => {
      if (activeMicMode === "shadowing") return stopActiveRecognition();
      let finalSpoken = "";
      let lastInterim = "";
      const rec = startRecognition({
        mode: "shadowing",
        continuous: false,
        onResult: ({ finalChunk, interim }) => {
          if (finalChunk) finalSpoken = (finalSpoken + " " + finalChunk).trim();
          lastInterim = interim;
        },
        onEnd: () => {
          resetAllMicButtons();
          const spoken = (finalSpoken || lastInterim).trim();
          if (spoken) handleShadowSpeechResult(spoken);
        }
      });
      if (rec) {
        $("shadowMicBtn").classList.add("listening");
        $("shadowMicLabel").textContent = "Mendengarkan... Ucapkan Sekarang";
      }
    });

    // Freestyle & Phrases
    $("durationSelect").addEventListener("change", (e) => {
      if (!timerInterval) {
        totalDuration = parseInt(e.target.value, 10);
        timeRemaining = totalDuration;
        $("timerDisplay").textContent = formatTime(timeRemaining);
      }
    });
    $("newPromptBtn").addEventListener("click", () => {
      currentPromptIndex = (currentPromptIndex + 1) % SPEAKFLOW_DATA.prompts.length;
      renderPrompt();
    });
    $("freeMicBtn").addEventListener("click", () => (timerInterval ? finishFreestyleSession() : startFreestyleSession()));
    $("freeStopBtn").addEventListener("click", finishFreestyleSession);
    $("clearHistoryBtn").addEventListener("click", () => {
      state.freeHistory = [];
      saveState();
      renderFreeHistory();
      showToast("Riwayat latihan dihapus.");
    });
    $("phraseSearch").addEventListener("input", (e) => {
      phraseQuery = e.target.value;
      renderPhrasesGrid();
    });
  }

  // -------------------- INIT --------------------
  function init() {
    applyTheme(state.theme);
    renderHeader();

    if (location.protocol === "file:") {
      $("fileBanner").classList.remove("hidden");
      // Kalau server sudah berjalan, langsung pindah ke alamat yang benar. Port-nya bisa dipakai program lain, jadi yang dicari adalah berkas yang hanya dikirim SpeakFlow.
      const PORTS = [8765, 8766, 8767, 8768, 8769, 8790, 8791, 8792]; // urutannya sama dengan di server.py
      const find = (port) => new Promise((found, no) => {
        const l = document.createElement("link");
        const end = (f) => () => { l.remove(); f(port); };
        Object.assign(l, { rel: "stylesheet", href: `http://localhost:${port}/learn.css?${Date.now()}`, onload: end(found), onerror: end(no) });
        setTimeout(end(no), 3000);
        document.head.append(l);
      });
      const go = () => Promise.any(PORTS.map(find)).then((port) => { location.href = `http://localhost:${port}/`; }).catch(() => setTimeout(go, 2000));
      go();
      return;
    }

    if (synth) {
      populateVoices();
      if (typeof synth.onvoiceschanged !== "undefined") synth.onvoiceschanged = populateVoices;
    }

    talk = createTalk({
      state, saveState, speak: speakText, speakStream, stopSpeech, toast: showToast, esc: escapeHtml,
      score: evaluatePronunciation, addXp: (n) => addProgress(n, true), openSettings: () => openSettings(),
      onAiStatus: (msg) => { aiProblem = msg; renderHeader(); },
      onTurn: () => { LearnCore.count(state.learn, "turns"); countVoice(); },
      goSpeaking: () => showTab("speaking")
    });
    if (firstLearn) state.campLog.forEach((c) => { if (c.date && !state.learn.days[c.date]) state.learn.days[c.date] = { xp: 15 }; });
    const refresh = () => { renderHeader(); if (study) study.refresh(); };
    const player = createPlayer({
      state, save: saveState, name: () => (state.userName || "Dina").trim(), esc: escapeHtml, toast: showToast, startRecognition, stopRecognition: stopActiveRecognition,
      stopSpeech, speakText, score: evaluatePronunciation, refresh
    });
    study = createLearn({
      state, save: saveState, esc: escapeHtml, toast: showToast, player, exam: createExam(player.kit, { learn: () => state.learn, save: saveState }), goTab: showTab, name: () => (state.userName || "Dina").trim(), addRawXp, refresh, absorb,
      talkDay: (n) => { showTab("aichat"); talk.openDay(n); },
      mission: (m) => { showTab("aichat"); talk.openMission(m); }
    });
    bindEvents();
    study.bind();
    study.show("today");
    window.addEventListener("storage", (e) => { if (e.key === STORAGE_KEY && e.newValue) elsewhere = e.newValue; });
    document.addEventListener("visibilitychange", () => { if (!document.hidden && elsewhere) { takeOther(); if ($("player").classList.contains("hidden")) refresh(); } });
    // Situs disimpan di browser (hosting/sw.js), supaya langsung terbuka dan tetap bisa dipakai tanpa internet
    if (WEB && navigator.serviceWorker) navigator.serviceWorker.register("sw.js").then(() => navigator.serviceWorker.ready).then(() => {
      if (!(navigator.connection && navigator.connection.saveData)) setTimeout(() => study.ahead(), 4000);
    }).catch((e) => console.warn(e));
    // Minta browser tidak membuang kemajuan saat memori perangkat penuh. Di Firefox ini memunculkan pertanyaan, jadi hanya di keluarga Chrome.
    if (WEB && navigator.storage && navigator.storage.persist && /Chrome\//.test(navigator.userAgent)) navigator.storage.persist().catch(() => {});
    window.addEventListener("pagehide", () => { if (synced && backupTimer) backup(true); });
    talk.bind();
    Ears.setName(() => state.userName || "Dina");
    let voiceWas = false;
    Ears.onStatus((s) => {
      if (WEB) {
        populateVoices();
        $("compatBanner").classList.toggle("hidden", !s.stt);
        $("compatText").textContent = s.stt;
        study.onStatus();
        return;
      }
      renderHeader();
      talk.refresh();
      study.onStatus();
      if (s.online && !synced) syncProgress();
      if (Ears.ready("tts") !== voiceWas) { voiceWas = Ears.ready("tts"); populateVoices(); }
      $("compatBanner").classList.toggle("hidden", s.online && (Ears.available() || s.stt === "memuat"));
      $("compatText").textContent = !s.online ? "Jendela hitam SpeakFlow tertutup, jadi Alex tidak bisa mendengar. Klik dua kali Mulai SpeakFlow.bat lagi." : s.stt;
    });
    if (WEB) Ears.refresh();
    const poll = () => Ears.refresh().then((s) => setTimeout(poll, s.online && s.stt === "siap" && s.tts === "siap" && s.llm === "siap" ? 15000 : 3000));
    if (!WEB) poll();

    renderBasicsSidebar();
    renderBasicsLessons();

    selectScenario(SPEAKFLOW_DATA.scenarios[0].id, false);
    renderShadowCategories();
    renderShadowCard();
    renderPrompt();
    renderFreeHistory();
    renderPhraseCategories();
    renderPhrasesGrid();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
