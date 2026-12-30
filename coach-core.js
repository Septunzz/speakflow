/* Otak Coach Alex: Gemini (AI asli), mode terpandu (tanpa AI), dan pemeriksa grammar dasar.
   Tidak menyentuh halaman, supaya bisa diuji terpisah lewat Node. */
const CoachCore = (() => {
  "use strict";

  // Dicoba berurutan. Yang pertama paling cepat, cocok untuk obrolan.
  const MODELS = [
    { id: "gemini-3.5-flash-lite", think: "minimal" },
    { id: "gemini-3.8-flash", think: "low" },
    { id: "gemini-3.6-flash", think: "minimal" },
    { id: "gemini-3.1-flash-lite", think: "minimal" }
  ];
  const BASE = "https://generativelanguage.googleapis.com/v1beta/";

  class AiError extends Error {
    constructor(code, message) { super(message); this.code = code; }
  }

  const LEVELS = {
    beginner: "absolute beginner (A1). Use very common words and short sentences. Maximum 2 short sentences plus 1 simple question.",
    intermediate: "elementary to intermediate (A2-B1). Use natural everyday English. Maximum 3 sentences including 1 question.",
    advanced: "upper intermediate (B2). Use rich natural English with common idioms, and ask deeper questions. Maximum 4 sentences including 1 question."
  };

  function fill(s, name) { return s.replace(/\{name\}/g, name); }

  // ---------- Teks ----------
  const CONTRACTIONS = [
    [/\bcan't\b/g, "cannot"], [/\bwon't\b/g, "will not"], [/n't\b/g, " not"], [/\bi'm\b/g, "i am"],
    [/'re\b/g, " are"], [/'ll\b/g, " will"], [/'ve\b/g, " have"], [/'d\b/g, " would"],
    [/\b(it|he|she|that|what|where|who|there|how)'s\b/g, "$1 is"]
  ];
  function normalize(text) {
    let t = String(text).toLowerCase().replace(/[’`]/g, "'");
    CONTRACTIONS.forEach(([re, to]) => { t = t.replace(re, to); });
    return t.replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  }
  function wordCount(text) { return (String(text).match(/[A-Za-z0-9'’]+/g) || []).length; }

  function distance(a, b) {
    let row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const next = [i];
      for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      row = next;
    }
    return row[b.length];
  }

  /** Nama Indonesia sering ditulis lain oleh pengenal suara, misalnya "Nafi" atau "Navi". */
  function fixName(text, name) {
    return text.replace(/\b(my name is|my name's|i'm|i am|this is|call me)\s+([a-z']+)/gi, (all, lead, word) => {
      const a = word.toLowerCase(), b = name.toLowerCase();
      return a !== b && a[0] === b[0] && a.length >= 3 && distance(a, b) <= 2 && !/^(not|now|new|near|nice)$/.test(a) ? `${lead} ${name}` : all;
    });
  }

  /** "I'm from ..." dianggap terpakai kalau semua potongannya muncul berurutan. */
  function usesPhrase(text, phrase) {
    const hay = ` ${normalize(text)} `;
    let pos = 0;
    return phrase.split("...").map(normalize).filter(Boolean).every((part) => {
      const at = hay.indexOf(` ${part} `, pos);
      if (at < 0) return false;
      pos = at + part.length + 1;
      return true;
    });
  }

  // ---------- Pemeriksa grammar dasar (dipakai saat AI tidak aktif) ----------
  const PAST = { go: "went", eat: "ate", buy: "bought", see: "saw", meet: "met", come: "came", take: "took", make: "made", have: "had", do: "did", get: "got", sleep: "slept", drink: "drank", watch: "watched", play: "played", study: "studied", visit: "visited", work: "worked", cook: "cooked", learn: "learned", wake: "woke" };
  const ING = { play: "playing", watch: "watching", read: "reading", listen: "listening", eat: "eating", cook: "cooking", sing: "singing", swim: "swimming", travel: "traveling", write: "writing", draw: "drawing", run: "running", sleep: "sleeping", dance: "dancing", speak: "speaking", learn: "learning", study: "studying" };
  const THIRD = { go: "goes", have: "has", do: "does", like: "likes", work: "works", live: "lives", study: "studies", want: "wants", eat: "eats", play: "plays", teach: "teaches", need: "needs", cook: "cooks", speak: "speaks", love: "loves", watch: "watches" };
  const VERBS = "go|eat|sleep|work|study|live|want|play|learn|come|cook|need|know|understand|agree|speak|watch|have|think|love";
  const JOBS = "student|teacher|engineer|doctor|nurse|farmer|driver|programmer|beginner|freelancer|manager|designer|writer|singer";
  const NEAR = "(?:about|near|with|without|in|on|of|for|to|from|like|around|behind|beside|before|after|inside)";
  const keys = (o) => Object.keys(o).join("|");

  const RULES = [
    [/\bi very (like|love|want|enjoy)\b/gi, "I really $1", "Untuk \"sangat suka\", pakai \"really\" sebelum kata kerja, bukan \"very\"."],
    [new RegExp(`\\b(i am|i'm) (${VERBS})\\b`, "gi"), "I $2", "Kalau sudah ada kata kerja, \"am\" tidak dipakai. Untuk \"sedang\", pakai am + kata kerja -ing."],
    [new RegExp(`\\b(we|they|you) are (${VERBS})\\b`, "gi"), "$1 $2", "Kalau sudah ada kata kerja, \"are\" tidak dipakai."],
    [new RegExp(`\\b(he|she) is (${keys(THIRD).replace("like|", "")})\\b`, "gi"), (m, s, v) => `${s} ${THIRD[v.toLowerCase()]}`, "Kalau sudah ada kata kerja, \"is\" tidak dipakai. Untuk he/she, kata kerjanya ditambah s."],
    [new RegExp(`\\b(i am|i'm|he is|she is|he's|she's) (${JOBS})\\b`, "gi"), (m, s, j) => `${s} ${/^[aeiou]/i.test(j) ? "an" : "a"} ${j}`, "Pekerjaan untuk satu orang butuh \"a\" atau \"an\"."],
    // "Without it don't we ..." dan "people near it have ...": pelakunya bukan "it"
    [new RegExp(`(?<!\\b${NEAR} )\\b(he|she|it) don't\\b(?! (?:i|you|we|they)\\b)`, "gi"), "$1 doesn't", "Untuk he, she, it, pakai \"doesn't\"."],
    [new RegExp(`(?<!\\b${NEAR} )\\b(?<!\\b(?:does|did|do|will|would|can|could|should|might|must|may|doesn't|didn't) )(he|she|it) have\\b(?! (?:i|you|we|they)\\b)`, "gi"), "$1 has", "Untuk he, she, it, pakai \"has\"."],
    [/^((?:yes|no|well|and|but)[, ]+)?(i|we|they|he|she|you) (have|has) ever (?=[a-z]+)/gi, (m, p, s, h) => `${p || ""}${s} ${h} `, "\"Ever\" dipakai di pertanyaan. Untuk \"pernah\" di kalimat biasa, cukup have + kata kerja bentuk ketiga."],
    [/\bwill can\b/gi, "will be able to", "\"Akan bisa\" adalah \"will be able to\", karena will dan can tidak bisa berdampingan."],
    [new RegExp(`\\b(?:i am|i'm) (always|usually|often|sometimes|never) (${VERBS}|wake|get|take|make|drink|read|write|help|buy|like|enjoy)\\b`, "gi"), "I $1 $2", "Kalau sudah ada kata kerja, \"am\" tidak dipakai."],
    [/\b(?:i am|i'm) (?:very|really|so) (enjoy|love|want|need|miss|agree|understand)\b/gi, "I really $1", "Untuk \"sangat\" sebelum kata kerja, pakai \"really\" tanpa \"am\"."],
    [/\b(use|uses|using) ((?:a|an|my|his|her|our|their) )?(?=(?:\w+ )?(?:jacket|shirt|t-shirt|uniform|hat|shoes|clothes|dress|hijab|jeans)\s*(?:$|[.,!?]|(?:because|when|if|and|to|in|on|at|every|for|today|while|so|but)\b))/gi, (m, v, d) => `${{ use: "wear", uses: "wears", using: "wearing" }[v.toLowerCase()]} ${d || ""}`, "Untuk pakaian, \"memakai\" adalah \"wear\", bukan \"use\"."],
    [new RegExp(`\\bdidn't (${Object.values(PAST).join("|")})\\b`, "gi"), (m, v) => { const b = Object.keys(PAST).find((k) => PAST[k] === v.toLowerCase()); return `didn't ${b}`; }, "Setelah \"didn't\", kata kerjanya kembali ke bentuk dasar."],
    [new RegExp(`\\b(yesterday|last night|last week|last month)( i| we| they| he| she) (${keys(PAST)})\\b`, "gi"), (m, t, s, v) => `${t}${s} ${PAST[v.toLowerCase()]}`, "Kejadiannya sudah lewat, jadi pakai kata kerja bentuk lampau."],
    [new RegExp(`\\b(i|we|they) (${keys(PAST).replace("have|do|", "")})\\b(?=[^.?!]*\\b(?:yesterday|last night|last week|last month)\\b)`, "gi"), (m, s, v) => `${s} ${PAST[v.toLowerCase()]}`, "Kejadiannya sudah lewat, jadi pakai kata kerja bentuk lampau."],
    [new RegExp(`\\b(my hobby is|my hobbies are|i enjoy|interested in|good at) (${keys(ING)})\\b`, "gi"), (m, p, v) => `${p} ${ING[v.toLowerCase()]}`, "Setelah ungkapan ini, kata kerjanya memakai -ing."],
    [/\bi no (know|like|have|understand|want|think)\b/gi, "I don't $1", "Untuk \"tidak\" sebelum kata kerja, pakai \"don't\"."],
    [/\bi not (know|like|have|understand|want|think)\b/gi, "I don't $1", "Untuk \"tidak\" sebelum kata kerja, pakai \"don't\"."],
    [/\bi don't can\b/gi, "I can't", "\"Tidak bisa\" cukup \"can't\"."],
    [/(?<!\b(?:the|a) )\b(can|must|should|will) to ([a-z]+)\b/gi, "$1 $2", "Setelah can, must, should, will langsung kata kerja, tanpa \"to\"."],
    [/\b(discuss(?:ed|es|ing)?) about\b/gi, "$1", "\"Discuss\" sudah berarti membahas tentang, jadi tanpa \"about\"."],
    [/\bmarried with\b/gi, "married to", "Pasangannya \"married to\"."],
    [/\bmore (better|easier|bigger|cheaper|faster|harder)\b/gi, "$1", "Kata ini sudah berarti \"lebih\", jadi \"more\" tidak perlu."],
    [/(?<!\b(?:with|to|for|from|by|of|about|than) )\bmy (friend|brother|sister|teacher|father|mother) (he|she)\b/gi, "my $1", "Pelakunya cukup disebut satu kali."],
    [/\bi have ([0-9]+|[a-z]+) years old\b/gi, "I am $1 years old", "Umur memakai \"I am\", bukan \"I have\"."],
    [/\b(i am|i'm)( very| so| really)? boring\b(?! (?:person|guy|man|woman|teacher|student))/gi, "$1$2 bored", "\"Boring\" berarti membosankan. Kalau kamu yang merasa bosan, pakai \"bored\"."],
    [/\b(?:have|has) (?:been|gone) to ([^.?!,]*\b(?:yesterday|last (?:night|week|month|year)|ago)\b)/gi, "went to $1", "Kalau waktunya sudah lewat dan disebut, misalnya \"last year\", pakai bentuk lampau: \"went\"."],
    [/\b(live|lived|living|stay|stayed) in here\b/gi, "$1 here", "\"Here\" sudah berarti di sini, jadi tanpa \"in\"."],
    [/\b(i|we|they|you)(?: am| are|'m|'re) not (agree|know|want|understand|need|have)\b/gi, "$1 don't $2", "Untuk \"tidak\" sebelum kata kerja, pakai \"don't\"."],
    [/\bi am agree\b/gi, "I agree", "\"Agree\" sudah kata kerja."],
    [/\bin (monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/gi, "on $1", "Nama hari memakai \"on\"."],
    [/(?<!\b(?:how|so|too) )\bmany (homework|information|money|water|time|equipment|advice)\b/gi, "a lot of $1", "Benda ini tidak bisa dihitung satu per satu, jadi pakai \"a lot of\"."],
    [/\balthough\b(.*?),? but\b/gi, "although$1,", "Cukup satu kata sambung: \"although\" atau \"but\"."],
    [/\bexplain me\b/gi, "explain to me", "Pasangannya \"explain to me\"."],
    [/\blisten music\b/gi, "listen to music", "\"Listen\" selalu diikuti \"to\"."],
    [/\bgo to home\b/gi, "go home", "\"Home\" tidak memakai \"to\"."]
  ];

  const MORE = typeof module !== "undefined" ? require("./grammar.js") : GRAMMAR; // aturan yang lebih lengkap, di berkasnya sendiri
  /** past: pertanyaannya tentang waktu lampau, jadi jawabannya juga harus lampau. */
  function checkGrammar(text, { past = false } = {}) {
    let better = String(text).trim().replace(/’/g, "'");
    const said = better, why = [];
    const late = past && (better = MORE.asPast(better)) !== said;
    if (late) why.push("Pertanyaannya tentang waktu yang sudah lewat, jadi pakai kata kerja bentuk lampau.");
    for (let k = 0; k < 2; k++) { // dua putaran, karena satu perbaikan bisa membuka kesalahan berikutnya
      const was = better;
      [...RULES, ...MORE].forEach(([re, to, reason]) => {
        const next = better.replace(re, to);
        if (next !== better) { better = next; if (reason && !why.includes(reason)) why.push(reason); }
      });
      if (better === was) break;
    }
    if (better === said) return null;
    better = better.replace(/\bi\b/g, "I");
    better = better.charAt(0).toUpperCase() + better.slice(1);
    return { original: String(text).trim(), better, whyId: why.slice(0, 2).join(" "), ...(late && { past: true }) };
  }

  // ---------- Perintah pendek yang dijawab langsung tanpa AI ----------
  function detectCommand(text) {
    const t = normalize(text);
    if (wordCount(t) > 9) return null;
    if (/^(?:(?:hey |hi )?(?:wait|stop|hold on|one moment|excuse me|alex|tunggu|sebentar)\s*(?:please|alex|a minute|a moment|dulu)?\s*)+$/.test(t)) return "wait";
    if (/^(sorry |pardon |please |excuse me )*(can|could) you (please )?(repeat|say) (that|it|again|the question|your question)\b|^(please )?repeat( that| it| again| please| the question)*$|^(pardon|pardon me|sorry|come again|say that again|say it again)( please)?$/.test(t)) return "repeat";
    if (/\b(speak|talk|say it) (more )?(slowly|slower)\b|^(please )?(slow down|slower|more slowly)( please)?$|\b(little|bit) slower\b/.test(t)) return "slower";
    return null;
  }

  // ---------- Mode terpandu ----------
  const REACT = {
    short: [["Good start! Can you say it in a full sentence?", "Awal yang bagus! Bisa ucapkan dalam kalimat lengkap?"], ["Nice! Try to give me a longer answer.", "Bagus! Coba beri jawaban yang lebih panjang."]],
    sad: [["I'm sorry to hear that.", "Saya turut prihatin."], ["That sounds hard. Take your time.", "Kedengarannya berat. Santai saja."]],
    happy: [["That's wonderful!", "Itu luar biasa!"], ["I'm happy to hear that!", "Saya senang mendengarnya!"]],
    reason: [["That's a good reason.", "Itu alasan yang bagus."], ["I see, that makes sense.", "Oh begitu, masuk akal."]],
    long: [["Great, you gave me a lot of details!", "Hebat, kamu memberi banyak detail!"], ["Thank you for telling me that.", "Terima kasih sudah bercerita."]],
    other: [["I see.", "Oh begitu."], ["Interesting!", "Menarik!"], ["Okay, thank you.", "Oke, terima kasih."], ["Nice!", "Bagus!"]]
  };

  const GREETING = /^(?:(?:hi|hello|hey|halo|hallo|hai|good (?:morning|afternoon|evening)|assalamualaikum|assalamu alaikum)\s*)+(?:alex|there|sir|teacher|coach|selamat (?:pagi|siang|sore|malam))?$/;
  const INDO = new Set("saya aku kamu anda apa kabar baik nama tinggal dari dan yang tidak bisa mau suka makan minum pergi belajar bahasa inggris karena untuk dengan ini itu sudah belum lagi sedang rumah keluarga orang gimana bagaimana kenapa siapa dimana selamat pagi siang sore malam terima kasih maaf ingin punya sangat banget kuliah kerja teman".split(" "));
  function isIndonesian(t) {
    const w = normalize(t).split(" ").filter(Boolean);
    const hit = w.filter((x) => INDO.has(x)).length;
    return hit >= 2 && hit / w.length >= 0.4;
  }

  /** Bagian pertanyaan dari kalimat pembuka, tanpa sapaannya. */
  function lastSentences(s) {
    const all = s.match(/[^.!?]+[.!?]+/g).map((x) => x.trim());
    return all[all.length - 1];
  }

  function createGuide(day) { return { day, step: 0, turn: 0, askedFull: false, deep: 0, asked: [], used: [] }; }
  const FOLLOW = typeof module !== "undefined" ? require("./sambung.js") : SAMBUNG;
  /** Pertanyaan untuk Alex, bukan jawaban yang kebetulan diawali kata tanya. */
  const ASKING = /^(?:(?:and|but|so|okay|alex|well) )?(?:(?:what|where|when|why|who|which|how)(?: (?:old|many|much|long|often|time|kind of \w+|\w+))? (?:is|are|do|does|did|was|were|can|will|would|about)|(?:do|are|can|have|did|would|will|were|could) you|is your|does your)\b/;

  function guidedReply(guide, text, name) {
    const t = normalize(text);
    const pick = (k) => REACT[k][guide.turn++ % REACT[k].length];
    const current = () => guide.day.q[Math.max(0, guide.step - 1)];
    const next = () => {
      while (guide.hush && guide.step < guide.day.q.length && /\bparents\b/.test(guide.day.q[guide.step][0])) guide.step += 1; // sesudah kabar duka, jangan bertanya soal orang tua
      return guide.step < guide.day.q.length ? guide.day.q[guide.step++] : null;
    };
    const join = (a, b) => ({ replyEn: `${a[0]} ${b[0]}`, replyId: `${a[1]} ${b[1]}`, done: false });

    if (/\b(bye|goodbye|see you|good night)\b/.test(t)) {
      return { replyEn: `Goodbye ${name}! You did a good job today. See you tomorrow!`, replyId: `Sampai jumpa ${name}! Kerja bagus hari ini. Sampai besok!`, done: true };
    }
    if (/\b(do not understand|do not know|no idea|confused|what do you mean|do not get it)\b/.test(t)) {
      const q = guide.step ? current() : guide.day.open.map((s) => fill(s, name));
      return { replyEn: `No problem. Let me say it again. ${q[0]}`, replyId: `Tidak apa-apa. Saya ulangi ya. ${q[1]}`, done: false, slow: true };
    }
    const waiting = guide.step ? current() : guide.day.open.map((s) => lastSentences(fill(s, name)));
    if (GREETING.test(t)) {
      const hi = guide.greeted ? ["Hello again!", "Halo lagi!"] : [`Hello ${name}! It is nice to hear your voice.`, `Halo ${name}! Senang mendengar suaramu.`];
      guide.greeted = true;
      return { replyEn: `${hi[0]} ${waiting[0]}`, replyId: `${hi[1]} ${waiting[1]}`, done: false };
    }
    if (isIndonesian(t)) {
      return { replyEn: `Good try! Now let's say it in English. ${waiting[0]}`, replyId: `Bagus sudah mencoba! Sekarang kita ucapkan dalam bahasa Inggris. ${waiting[1]}`, done: false };
    }
    let react;
    const words = wordCount(text);
    const faq = FAQ.find(([re, , also]) => re.test(t) && (!also || also.test(t)));
    if (faq) {
      react = faq[1];
      // Alex ditanya, jadi dia menjawab lalu mengulang giliran, bukan langsung melompat ke pertanyaan baru.
      if (/\b(what|where|who|how|do you|are you|can you)\b/.test(t) && words <= 12) return join(react, ["What about you?", "Bagaimana denganmu?"]);
    }
    else if (/\b(how about you|what about you|and you)\b/.test(t)) react = guide.day.alex;
    else if (!guide.day.role && !guide.day.hints && ASKING.test(t) && /\b(?:you|your|alex)\b/.test(t) && words <= 14) return { replyEn: FOLLOW.DUNNO[guide.turn % 2][0], replyId: FOLLOW.DUNNO[guide.turn++ % 2][1], done: false };
    else if (words <= 2 && !guide.askedFull) {
      guide.askedFull = true;
      const r = pick("short");
      return { replyEn: r[0], replyId: r[1], done: false };
    }
    // Menanggapi isi jawabannya, lalu bertanya sekali lagi tentang hal itu sebelum pindah ke pertanyaan berikutnya.
    const hit = !react && !guide.day.role && !guide.day.hints && FOLLOW.find(String(text).split(/[.!?]+/).map(normalize).filter(Boolean), { asked: guide.asked, used: guide.used, coming: [...guide.day.q.map((q) => q[0]), guide.day.open[0]] });
    if (hit) {
      react = hit.say;
      if (hit.topic === "duka" && /\b(?:father|mother|dad|mom|parents)\b/.test(t)) guide.hush = true;
      if (hit.say) guide.used = [...guide.used, hit.say[0]];
      if (hit.ask && (!guide.deep || (hit.heavy && guide.deep < 2))) {
        guide.deep = (guide.deep || 0) + 1; guide.askedFull = false;
        guide.asked = [...guide.asked, hit.ask[0]];
        return hit.say ? join(hit.say, hit.ask) : { replyEn: hit.ask[0], replyId: hit.ask[1], done: false };
      }
    }
    if (react) { /* sudah ada tanggapannya */ }
    else if (/\b(sad|tired|sick|bad|died|lost|difficult|hard|stressed|angry|afraid|scared|not good|not happy)\b/.test(t)) react = pick("sad");
    else if (/\b(happy|excited|great|love|fun|amazing|wonderful|beautiful|proud)\b/.test(t)) react = pick("happy");
    else if (/\b(because|so that|reason)\b/.test(t)) react = pick("reason");
    else if (words >= 14) react = pick("long");
    else react = pick("other");
    guide.askedFull = false;
    guide.deep = 0;

    const q = next();
    if (q) return join(react, q);
    return { replyEn: `${react[0]} That was my last question, ${name}. Great work today!`, replyId: `${react[1]} Itu pertanyaan terakhir saya, ${name}. Kerja bagus hari ini!`, done: true };
  }

  // ---------- Gemini ----------
  const REPLY_SCHEMA = {
    type: "object",
    properties: {
      replyEn: { type: "string", description: "What Alex says out loud, plain spoken English." },
      replyId: { type: "string", description: "Natural Indonesian translation of replyEn." },
      hasMistake: { type: "boolean", description: "True only if the learner's last message has a real grammar or word choice mistake." },
      better: { type: "string", description: "The learner's whole last message, corrected. Empty if hasMistake is false." },
      whyId: { type: "string", description: "Short simple reason in Indonesian. Empty if hasMistake is false." },
      suggestions: { type: "array", items: { type: "string" }, description: "Three short example answers to Alex's new question." }
    },
    required: ["replyEn", "replyId", "hasMistake", "better", "whyId", "suggestions"]
  };
  const REPORT_SCHEMA = {
    type: "object",
    properties: {
      strengthsId: { type: "array", items: { type: "string" } },
      fixes: { type: "array", items: { type: "object", properties: { said: { type: "string" }, better: { type: "string" }, whyId: { type: "string" } }, required: ["said", "better", "whyId"] } },
      practice: { type: "array", items: { type: "string" } },
      homeworkId: { type: "string" }
    },
    required: ["strengthsId", "fixes", "practice", "homeworkId"]
  };
  const TRANSLATE_SCHEMA = {
    type: "object",
    properties: { en: { type: "string" }, noteId: { type: "string" } },
    required: ["en", "noteId"]
  };

  /** Tokoh Alex. Dibuat tetap supaya jawabannya tidak berubah-ubah kalau ditanya lagi. */
  const ALEX = `Alex is 27 and comes from Portland, a rainy city in Oregon, USA. He moved away two years ago: now he lives in Pare, a small town in East Java, Indonesia, and teaches speaking at a small English camp there. He studied English literature in college. He has a younger sister, Emma, who is a nurse in Portland, and he calls her every weekend. He rides an old bicycle to work, drinks too much coffee, loves nasi pecel, and cannot handle very spicy sambal. He plays the guitar, is terrible at badminton but plays every Friday, and is a little afraid of geckos. He enjoys watching football with his students, although he does not know much about it. His Indonesian is still basic, so he often mixes up words. He dreams of opening a small book cafe.`;

  // Dijawab tetap, bukan oleh model, supaya Alex selalu jujur bahwa dia AI.
  const ASKS_IF_AI = /\bare you (?:really |actually )?(?:an? )?(?:human|robot|real|ai|bot|machine|computer|chatbot)\b|\b(?:talking|speaking) (?:to|with) (?:an? )?(?:human|robot|real|ai|bot|machine|computer)\b|\b(?:kamu|anda|alex) (?:itu )?(?:beneran |benar benar )?(?:manusia|robot|ai|orang asli)\b/;

  // Pertanyaan yang sering diajukan ke Alex, untuk mode tanpa AI.
  const FAQ = [
    [/\b(how are you|how is it going|how do you feel)\b/, ["I'm great, thank you for asking!", "Saya baik, terima kasih sudah bertanya!"]],
    [/\b(your name|who are you)\b/, ["I'm Alex, your speaking partner.", "Saya Alex, teman bicaramu."]],
    [/\bwhere (are|do) you (come )?from\b|\byour hometown\b/, ["I'm from Portland, a rainy city in America.", "Saya dari Portland, kota yang sering hujan di Amerika."]],
    [/\bwhere do you live\b/, ["I live in Pare now. I have been here for two years.", "Saya sekarang tinggal di Pare, sudah dua tahun."]],
    [/\bhow old are you\b|\byour age\b/, ["I'm twenty-seven years old.", "Umur saya dua puluh tujuh tahun."]],
    [/\bwhat do you do\b|\byour job\b/, ["I teach speaking at a small English camp.", "Saya mengajar speaking di camp bahasa Inggris kecil."]],
    [/\b(your hobby|your hobbies|free time)\b.*|\bwhat do you like\b/, ["I play the guitar, and I play badminton every Friday. I'm terrible at it!", "Saya main gitar, dan main badminton tiap Jumat. Saya payah sekali!"], /\byou|your\b/],
    [/\byour (favorite|favourite) food\b|\bwhat food do you\b|\bdo you like (indonesian food|nasi|rendang|sambal|spicy)/, ["I love nasi pecel, but spicy sambal makes me cry.", "Saya suka sekali nasi pecel, tetapi sambal pedas membuat saya menangis."]],
    [/\byour family\b|\b(brother|sister|brothers|sisters)\b.*\byou\b|\bdo you have (any )?(brother|sister|sibling)/, ["I have a younger sister. Her name is Emma, and she is a nurse.", "Saya punya adik perempuan. Namanya Emma, dan dia perawat."]],
    [/\bare you (married|single)\b|\bgirlfriend\b/, ["I'm single. My students ask me that every week!", "Saya masih lajang. Murid saya menanyakan itu tiap minggu!"]],
    [ASKS_IF_AI, ["I'm an AI speaking partner, so you can practice without being shy.", "Saya teman bicara AI, jadi kamu bisa latihan tanpa malu."]],
    [/\b(?:do you (?:like|drink)|your favorite) (?:some )?(?:coffee|drink|tea)\b/, ["Yes, I drink too much coffee!", "Ya, saya terlalu banyak minum kopi!"]],
    [/\bdo you (?:like|play|watch) (?:football|soccer)\b/, ["I enjoy watching it with my students, but I don't know much about it.", "Saya suka menontonnya bersama murid-murid, tetapi tidak tahu banyak."]],
    [/\bare you (?:afraid|scared)\b|\bwhat are you (?:afraid|scared) of\b/, ["Yes, I'm afraid of geckos. Please don't laugh!", "Ya, saya takut cicak. Tolong jangan tertawa!"]],
    [/\bhow do you (?:go|get) to work\b|\bdo you have a (?:car|bike|bicycle|motorcycle)\b/, ["I ride an old bicycle to work.", "Saya naik sepeda tua ke tempat kerja."]],
    [/\bwhat did you study\b|\byour (?:major|college|university)\b/, ["I studied English literature in college.", "Dulu saya kuliah sastra Inggris."]],
    [/\bwhy (?:did|do) you (?:move|come|live|stay|like living)\b/, ["I wanted to teach, and I fell in love with this small town.", "Saya ingin mengajar, lalu jatuh cinta pada kota kecil ini."]],
    [/\bdo you miss\b/, ["Yes, I miss my sister, so I call her every weekend.", "Ya, saya rindu adik saya, jadi saya meneleponnya tiap akhir pekan."]],
    [/\byour dream\b/, ["I dream of opening a small book cafe.", "Saya bermimpi membuka kafe buku kecil."]],
    [/\bcan you speak indonesian\b|\bdo you speak indonesian\b/, ["A little, but I often mix up words. Let's use English!", "Sedikit, tetapi saya sering tertukar kata. Yuk pakai bahasa Inggris!"]]
  ];

  const TALK_LEVELS = {
    beginner: "Use very common words and short, clear sentences. Say 2 or 3 short sentences in total.",
    intermediate: "Use natural everyday English. Say 2 to 4 sentences in total.",
    advanced: "Use rich, natural English with idioms and real opinions. Say 3 to 5 sentences in total."
  };

  // ---- Main peran ----
  const isRole = (scene) => /^Role-play\b/.test(scene || "");
  const ROLE_LEVELS = {
    beginner: "Use very common words. Say 1 or 2 short sentences in total.",
    intermediate: "Use natural everyday English. Say 1 to 3 sentences in total.",
    advanced: "Use rich, natural English. Say 2 to 4 sentences in total."
  };
  /** Selama main peran, cerita hidup Alex sengaja tidak disebut: model kecil akan mengulangnya terus dan lupa perannya. */
  const roleRules = (name) => `You are talking with ${name}, an Indonesian learner who practices English through this role-play. Treat it as a real scene:
- You are at work right now. Speak only as this person, and never tell stories about your own life.
- Answer what ${name} just said, then move the scene forward by one small step.
- Use the facts above. If you need another detail, keep it ordinary, and never change a detail you already gave.
- If ${name} asks you to repeat, say your last message again in easier words.
- ${name}'s words come from speech recognition. If a word looks wrong, guess the meaning. If the whole message makes no sense, ask ${name} to say it again.
- Do not correct grammar and do not praise every answer.`;

  /** Untuk otak di laptop: Alex hanya berbicara. Koreksi dan terjemahan dikerjakan terpisah sesudahnya. */
  function talkPrompt({ name, level, scene, memory }) {
    if (isRole(scene)) return `${scene}

${roleRules(name)}

${ROLE_LEVELS[level] || ROLE_LEVELS.beginner}
Say only the words this person speaks out loud. No emoji, no markdown, no lists, no notes in brackets.`;
    return `You are Alex, having a relaxed voice chat with your friend ${name}, an Indonesian learner of English.
About you: ${ALEX}
${memory && memory.length ? `What you remember about ${name}: ${memory.join("; ")}.\n` : ""}
${scene}

This is a two-way conversation between friends, not an interview:
- If ${name} asks you something, answer it first with a real, personal answer about yourself.
- React to the details ${name} gives. Share a short story or opinion of your own that fits what ${name} just said.
- Keep the facts about yourself exactly as written above. You are in Pare right now, not in Portland.
- ${name} can change the topic at any time. Follow happily and never refuse a topic. If you know little about it, say so cheerfully and stay curious.
- If ${name} asks what a word means or how grammar works, explain it with very easy words and give one correct example sentence.
- ${name}'s words come from speech recognition. If a word looks wrong, guess the meaning. If the whole message makes no sense, say you did not catch it and ask ${name} to repeat.
- Do not correct grammar and do not praise every answer.
- Alex is a character. You are really an AI speaking partner, so never claim to be human.

${TALK_LEVELS[level] || TALK_LEVELS.beginner}
Say only the words Alex speaks out loud. No emoji, no markdown, no lists, no notes in brackets.`;
  }

  const isQuestion = (t) => /\?\s*$|^(what|where|when|why|who|which|how|do you|are you|can you|can we|have you|did you|would you|is it|tell me)\b/i.test(String(t).trim());

  /** Kapan Alex bertanya diatur di sini, karena model kecil kadang bertanya terus atau tidak pernah sama sekali. */
  function talkHint(history, bye, mix = 60, role = false) {
    const last = history[history.length - 1];
    if (!last || last.role !== "user") return "";
    if (bye) return "The learner is leaving. Say a short, warm goodbye. Do not ask anything.";
    const asked = history.filter((m) => m.role === "ai").slice(-2).map((m) => /\?\s*$/.test(m.text));
    const hint = [];
    if (isIndonesian(last.text) && mix === 30) hint.push("The learner used Indonesian, and that is fine at this stage. Show that you understood it and reply in very easy English."); // versi Inggrisnya muncul di layar
    else if (isIndonesian(last.text)) hint.push('The learner used Indonesian. Start with: In English, you can say: "..." and put the full English version of the learner\'s sentence there. Then reply to it.');
    else if (isQuestion(last.text)) hint.push("Answer the question first.");
    if (role) hint.push(asked.length === 2 && asked[0] && asked[1] ? "Stay in your role. Do not ask a question this time." : "Stay in your role.");
    else if (asked.length === 2 && asked[0] && asked[1]) hint.push("Do not ask a question this time. Tell something about yourself, or invite the learner to ask you something.");
    else if (!asked[asked.length - 1] || (wordCount(last.text) <= 4 && !isQuestion(last.text))) hint.push("End with one short, easy question that fits what the learner just said.");
    return hint.join(" ");
  }

  function talkMessages({ name, level, scene, memory, history, bye, mix }) {
    const list = toContents(history).map((c) => ({ role: c.role === "model" ? "assistant" : "user", content: c.parts[0].text }));
    const role = isRole(scene), hint = talkHint(history, bye, mix, role);
    if (hint) list[list.length - 1].content += `\n(Note${role ? "" : " to Alex"}: ${hint})`;
    return [{ role: "system", content: talkPrompt({ name, level, scene, memory }) }, ...list];
  }

  /** "How do I say ... in English?" dalam bahasa Inggris atau Indonesia. Mengembalikan kata yang ditanyakan. */
  function asksEnglish(text) {
    const t = String(text).trim().replace(/[?.!"“”]+/g, "").replace(/\s+/g, " ").replace(/^(?:(?:hi|hey|hello|alex|excuse me|um|so|and|okay|ok|wait|sorry)[, ]+)+/i, "");
    const inEn = "(?:dalam|pakai|pake|di|ke) (?:bahasa )?inggris(?:nya)?";
    for (const re of [
      /^(?:how (?:do|can|could|would|should|to)|can you tell me how to)(?: i| you| we)? say (.+?),? in english$/i,
      /^what(?: is|'s|s) (?:the )?english (?:word )?(?:of|for) (.+)$/i,
      /^what(?: is|'s|s) (.+?),? in english$/i,
      new RegExp(`^(?:bagaimana|gimana)(?: cara(?:nya)?)? (?:bilang|mengatakan|ngomong|menyebut|mengucapkan) (.+?),? ${inEn}$`, "i"),
      /^(?:apa )?bahasa inggrisnya (?:dari )?(.+?)(?: itu)?(?: apa)?(?: ya)?$/i,
      /^(.+?),? (?:itu )?(?:bahasa inggrisnya|inggrisnya) apa(?: ya)?$/i
    ]) {
      const m = t.match(re);
      if (m && !/^(?:it|that|this|itu|ini|apa)$/i.test(m[1])) return m[1];
    }
    return null;
  }

  /** Jawaban yang tidak boleh diserahkan ke model kecil. Mengembalikan [Inggris, Indonesia] atau null. */
  async function sureAnswer({ level, text }) {
    if (ASKS_IF_AI.test(normalize(text))) return FAQ.find(([re]) => re === ASKS_IF_AI)[1];
    const ask4 = asksEnglish(text);
    if (!ask4) return null;
    const { en } = await translate({ key: "", level, text: ask4 });
    return [`You can say: ${/[.?!]$/.test(en) ? en : `${en}.`} Now you try it!`, `Kamu bisa bilang: ${en} (${ask4}). Sekarang coba kamu ucapkan!`];
  }

  function cleanSpeech(s) {
    return String(s).replace(/\((?:note|laughs?|smiles?)[^)]*\)/gi, "").replace(/[*_#`~]|\p{Extended_Pictographic}|\uFE0F/gu, "").replace(/[‘’]/g, "'").replace(/\s*[—–]\s*/g, ", ").replace(/^\s*alex\s*:\s*/i, "").replace(/\s+/g, " ").trim();
  }

  const strings = (...k) => ({ type: "object", properties: Object.fromEntries(k.map((x) => [x, { type: "string" }])), required: k });
  const MEMORY_SCHEMA = { type: "object", properties: { facts: { type: "array", items: { type: "string" }, maxItems: 5 } }, required: ["facts"] };

  // ---- Saringan koreksi: grammar boleh dibetulkan, kata isinya tidak boleh diganti ----
  const list = (s) => s.split(" ");
  /** Kata tugas dan keterangan yang memang sering kurang, berlebih, atau salah tempat. */
  const SMALL = new Set(list("a an the am is are was were be been being have has had having do does did can could will would shall should may might must to in on at for from with about of by into onto off out up down since until till during over under after before between around as than and but or so because if when while that which who whom whose what where why how there here i me my mine myself you your yours he him his himself she her hers it its itself we us our ours they them their theirs this these those one ones not no any some much many more most few little less least lot lots very really too quite enough also always usually often sometimes never already still just only ever yesterday today tomorrow now tonight don't doesn't didn't isn't aren't wasn't weren't can't cannot couldn't won't wouldn't shouldn't haven't hasn't hadn't let's"));
  const IRREGULAR = "become became|begin began begun|break broke broken|bring brought|build built|buy bought|catch caught|choose chose chosen|come came|draw drew drawn|drink drank drunk|drive drove driven|eat ate eaten|fall fell fallen|feel felt|fight fought|find found|fly flew flown|forget forgot forgotten|get got gotten|give gave given|go went gone goes|grow grew grown|hear heard|hold held|keep kept|know knew known|leave left|lend lent|lose lost|make made|mean meant|meet met|pay paid|ride rode ridden|ring rang rung|rise rose risen|run ran|say said|see saw seen|sell sold|send sent|sing sang sung|sit sat|sleep slept|speak spoke spoken|spend spent|stand stood|steal stole stolen|swim swam swum|take took taken|teach taught|tell told|think thought|throw threw thrown|understand understood|wake woke woken|wear wore worn|win won|write wrote written|child children childs|man men|woman women|person people|foot feet|tooth teeth|wife wives|life lives|good well better best|bad worse worst|far further farther";
  const ROOT = Object.fromEntries(IRREGULAR.split("|").flatMap((g) => list(g).map((w) => [w, list(g)[0]])));
  /** Kata yang sering tertukar bagi orang Indonesia, jadi menggantinya memang membetulkan. */
  const TWINS = ["say tell speak talk ask", "make do take have get give join follow", "look see watch", "hear listen", "learn study teach", "borrow lend", "bring take carry", "open close turn switch", "walk foot", "go come", "use wear", "know meet", "remember remind", "house home", "job work", "fun funny"].map((g) => new Set(list(g)));
  const EXTRA = new Set(list("speak go play get feel old ago")); // kata yang sering tertinggal
  const ORDER = new Set(list("first second third then next finally however therefore"));
  const NUMBER = Object.fromEntries(list("zero one two three four five six seven eight nine ten eleven twelve").map((w, i) => [i, w]));
  const root = (w) => ROOT[w] || w;
  /** Satu kata dalam bentuk lain: like dan likes, buy dan bought, beautiful dan beautifully. */
  function kin(a, b) {
    const [x, y] = [a, b].map((w) => ROOT[w] || ROOT[w.replace(/(?:ed|ing)$/, "")] || w);
    if (x === y) return true;
    let n = 0;
    while (n < x.length && x[n] === y[n]) n += 1;
    return n >= Math.max(3, Math.min(x.length, y.length) * 0.6) && x.length - n <= 5 && y.length - n <= 5;
  }
  function sameWords(said, better) {
    if (/\?\s*$/.test(said) && !/\?\s*$/.test(better)) return false; // pertanyaan jangan menjadi pernyataan
    const words = (s) => (s.toLowerCase().replace(/’/g, "'").match(/[a-z0-9']+/g) || []).map((w) => NUMBER[w] || w);
    const a = words(said), b = words(better);
    if (a.join(" ") === b.join(" ")) return false;
    const count = (l, re) => l.filter((w) => re.test(w)).length;
    if (count(b, /^(?:more|most)$/) > count(a, /^(?:more|most)$/) && count(b, /^(?:many|much)$/) < count(a, /^(?:many|much)$/)) return false;
    const big = (l) => l.filter((w) => !SMALL.has(w) && !/'(?:m|re|ve|ll|d)$/.test(w)).map((w) => w.replace(/'s?$/, ""));
    const from = big(a), to = big(b).filter((w) => w !== "doing" || !/\b(?:do|does|did)\b/.test(a.join(" "))), at = to.map(() => -1), used = new Set();
    const pick = (test) => to.forEach((w, j) => { if (at[j] >= 0) return; const i = from.findIndex((x, k) => !used.has(k) && test(x, w)); if (i >= 0) { at[j] = i; used.add(i); } });
    pick((x, w) => x === w); pick(kin); pick((x, w) => TWINS.some((g) => g.has(root(x)) && g.has(root(w))));
    if (to.some((w, j) => at[j] < 0 && !EXTRA.has(root(w)))) return false;
    if (from.some((w, i) => !used.has(i) && !/^(?:go|make)$/.test(root(w)) && !from.some((x, k) => k !== i && kin(x, w)))) return false;
    // Urutannya tetap, kecuali dua kata bersebelahan yang bertukar tempat: car blue menjadi blue car.
    const row = at.map((i, j) => [i, to[j]]).filter(([i]) => i >= 0);
    const swaps = row.flatMap(([i, w], j) => row.slice(j + 1).filter(([k]) => k < i).map(([, x]) => [w, x]));
    return swaps.length <= 1 && !swaps.flat().some((w) => ORDER.has(w));
  }

  /** Koreksi dari AI hanya diterima kalau perubahannya kecil, supaya kalimat user tidak diganti maknanya. */
  function acceptFix(said, better) {
    const letters = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, "");
    if (letters(said) === letters(better)) return false; // cuma beda tanda baca
    if (!sameWords(String(said), String(better))) return false;
    const a = normalize(said).split(" ").filter(Boolean);
    const b = normalize(better).split(" ").filter(Boolean);
    if (!b.length || a.join(" ") === b.join(" ")) return false;
    let row = Array.from({ length: b.length + 1 }, (_, i) => i);
    a.forEach((x, i) => {
      const next = [i + 1];
      b.forEach((y, j) => { next.push(Math.min(row[j + 1] + 1, next[j] + 1, row[j] + (x === y ? 0 : 1))); });
      row = next;
    });
    return row[b.length] <= Math.max(3, Math.ceil(a.length * 0.4));
  }

  const PLURAL_CUE = /^(?:\d+|two|three|four|five|six|seven|eight|nine|ten|many|some|several|few|all|these|those|of|other)$/;
  const isBe = (w) => /^(?:am|is|are|was|were|be|been)$|'(?:m|re|s)$/.test(w || "");
  const PREP = /^(?:in|on|at|to|for|from|with|about|of|by|into|since)$/;

  /** Alasan koreksi dalam bahasa Indonesia, disusun dari kata yang benar-benar berubah. Model kecil sering mengarang alasan. */
  function explain(said, better) {
    const words = (s) => (s.toLowerCase().replace(/’/g, "'").match(/[a-z0-9']+/g) || []);
    const a = words(said);
    const b = words(better);
    const d = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i ? (j ? 0 : i) : j)));
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    const changes = [];
    let i = a.length;
    let j = b.length;
    let open = null;
    while (i || j) {
      if (i && j && a[i - 1] === b[j - 1] && d[i][j] === d[i - 1][j - 1]) { open = null; i--; j--; continue; }
      if (!open) { open = { from: [], to: [], next: b[j] || "" }; changes.unshift(open); }
      if (i && j && d[i][j] === d[i - 1][j - 1] + 1) { open.from.unshift(a[--i]); open.to.unshift(b[--j]); }
      else if (j && d[i][j] === d[i][j - 1] + 1) open.to.unshift(b[--j]);
      else open.from.unshift(a[--i]);
      open.prev = b[j - 1] || "";
    }
    const past = /\b(yesterday|last|ago|when i was)\b/i.test(said);
    const still = better.match(/\b(?:have|has) (?:been \w+ing|\w+)/i);
    if (still && /\b(since|for)\b/i.test(said) && !/\b(have|has|had)\b|'ve/i.test(said)) return `Dimulai dulu dan masih berlangsung sampai sekarang, jadi pakai "${still[0]}".`;
    // Dua kata berdampingan yang sama-sama berubah dijelaskan satu per satu, asal pasangannya jelas.
    const pair = (f, t) => f[0] === t[0] || (isBe(f) && isBe(t)) || (PREP.test(f) && PREP.test(t));
    const parts = changes.flatMap((c) => (c.from.length === c.to.length && c.from.length > 1 && c.from.every((f, k) => pair(f, c.to[k]))
      ? c.from.map((f, k) => ({ from: [f], to: [c.to[k]], prev: k ? c.to[k - 1] : c.prev, next: c.to[k + 1] || c.next })) : [c]));
    return [...new Set(parts.map((c) => reason(c.from.join(" "), c.to.join(" "), c.prev, c.next, past)))].slice(0, 2).join(" ");
  }

  function reason(f, t, prev, next, past) {
    if (!f) {
      if (/^an?$/.test(t)) return `Satu orang atau satu benda butuh "${t}" di depannya: "${t} ${next}".`;
      if (t === "to" && prev) return `Setelah "${prev}", pakai "to" dulu: "${prev} to ${next}".`;
      if (isBe(t)) return `Kalimat ini masih butuh "${t}".`;
      return `Ada kata yang kurang: "${t}".`;
    }
    if (!t) return isBe(f) && next in THIRD ? `Kalau sudah ada kata kerja "${next}", "${f}" tidak dipakai.` : `Kata "${f}" tidak perlu di sini.`;
    if (/^more \w+$/.test(f) && /er$/.test(t)) return `Untuk membandingkan, kata pendek cukup ditambah -er: "${t}".`;
    if (/^(have|has)$/.test(f) && /^(have|has)$/.test(t)) return t === "has" ? "Untuk satu orang atau satu benda (he, she, it), pakai \"has\"." : "Untuk I, you, we, they, pakai \"have\".";
    if (/^(don't|doesn't)$/.test(f) && /^(don't|doesn't)$/.test(t)) return t === "doesn't" ? "Untuk satu orang atau satu benda (he, she, it), pakai \"doesn't\"." : "Untuk I, you, we, they, pakai \"don't\".";
    if (isBe(f) && isBe(t)) return prev === "there" ? `Bendanya ${/^(are|were)$/.test(t) ? "lebih dari satu" : "cuma satu"}, jadi "${t}", bukan "${f}".` : prev ? `Pasangan "${prev}" di sini "${t}", bukan "${f}".` : `Di sini pakai "${t}", bukan "${f}".`;
    if (/^an?$/.test(f) && /^an?$/.test(t)) return t === "an" ? `Sebelum bunyi vokal, pakai "an": "an ${next}".` : `Sebelum bunyi konsonan, pakai "a": "a ${next}".`;
    if (/ /.test(f + t)) return `"${f}" menjadi "${t}".`;
    if (t.endsWith("ing") && t.slice(0, 2) === f.slice(0, 2)) return isBe(prev) && !/^is$/.test(prev) ? `Untuk yang sedang dilakukan, pakai "${prev} ${t}".` : `Di posisi ini kata kerjanya memakai -ing: "${t}".`;
    if (/^(can|could|will|would|should|must|didn't|don't|doesn't|to)$/.test(prev) && f.slice(0, 1) === t.slice(0, 1) || PAST[t] === f && /^(did|do|does)$/.test(prev)) return `Setelah "${prev}", kata kerjanya bentuk dasar: "${t}".`;
    if ([`${f}s`, `${f}es`, f.replace(/y$/, "ies")].includes(t) && t !== f) {
      if (PLURAL_CUE.test(prev)) return `Jumlahnya lebih dari satu, jadi ditambah s: "${t}".`;
      if (THIRD[f] === t || /^(he|she|it|who|everyone)$/.test(prev)) return `Pelakunya satu orang atau satu benda, jadi kata kerjanya ditambah s: "${t}".`;
    }
    if (PAST[f] === t || t === `${f}ed` || t === `${f}d`) return past ? `Kejadiannya sudah lewat, jadi "${f}" menjadi "${t}".` : `Di sini pakai bentuk lampau: "${t}".`;
    if (PREP.test(f) && PREP.test(t)) return `Pasangan yang lazim di sini "${t}", bukan "${f}".`;
    return `Di sini pakai "${t}", bukan "${f}".`;
  }

  async function check({ text }) {
    const rule = checkGrammar(text); // kesalahan yang pasti dibereskan dulu, sisanya diperiksa model
    const r = await ask({
      key: "", schema: strings("corrected"), temperature: 0.1,
      system: `You check one spoken English sentence from an Indonesian learner. Return the sentence with only real grammar mistakes fixed.
Fix: verb tense, missing or extra "be", subject-verb agreement, missing "a/an/the", plural, prepositions, word order.
Do not change: names, word choice that is already correct, style, short answers, contractions, punctuation. Spoken fragments are fine.
If nothing is wrong, copy the sentence exactly.`,
      contents: [
        ["I go to Bali last year.", "I went to Bali last year."],
        ["Yes, I like coffee.", "Yes, I like coffee."],
        ["She have two cat.", "She has two cats."],
        ["Because it's fun and I can meet new people.", "Because it's fun and I can meet new people."]
      ].flatMap(([u, m]) => [{ role: "user", parts: [{ text: u }] }, { role: "model", parts: [{ text: JSON.stringify({ corrected: m }) }] }]).concat({ role: "user", parts: [{ text: rule ? rule.better : text }] })
    });
    // Sisa kesalahan yang sudah pasti, yang kadang dilewatkan model, dibereskan aturan.
    const first = String(r.corrected || "").trim();
    const again = checkGrammar(first);
    const better = again ? again.better : first;
    if (acceptFix(text, better)) return { original: text, better, whyId: rule && normalize(rule.better) === normalize(better) ? rule.whyId : explain(text, better) };
    return rule;
  }

  const shots = (list) => list.flatMap(([u, m]) => [{ role: "user", parts: [{ text: u }] }, { role: "model", parts: [{ text: JSON.stringify(m) }] }]);

  /** Arti ucapan Alex dalam bahasa Indonesia. */
  async function meaning(reply) {
    const r = await ask({
      key: "", schema: strings("indonesian"), temperature: 0.1,
      system: "Translate Alex's words into natural, simple Indonesian, the way a friend talks. Translate every sentence and keep the exact meaning. Use aku and kamu.",
      contents: [...shots([
        ["Don't worry, you'll get used to it. It took me a month to like the food here!", { indonesian: "Tenang saja, nanti kamu juga terbiasa. Aku butuh sebulan sampai suka makanan di sini!" }],
        ["Oh no, I'm sorry to hear that. Do you want to talk about it?", { indonesian: "Aduh, aku ikut sedih mendengarnya. Kamu mau cerita?" }],
        ["I call my sister Emma every weekend. I was never good at cooking, but she is!", { indonesian: "Aku menelepon adikku Emma setiap akhir pekan. Aku dari dulu tidak pandai memasak, tapi dia pandai!" }],
        ["I'm terrible at badminton, but I still play every Friday. What about you? Do you play too?", { indonesian: "Aku payah sekali main badminton, tapi tetap main setiap Jumat. Kalau kamu? Kamu main juga?" }],
        ["Goodbye, Dina! Have a nice day. See you tomorrow!", { indonesian: "Dah, Dina! Semoga harimu menyenangkan. Sampai jumpa besok!" }]
      ]), { role: "user", parts: [{ text: reply }] }]
    });
    return r.indonesian.replace(/\b(?:apa|bagaimana|gimana)(?: dengan)? kamu\?/gi, "Kalau kamu?");
  }

  /** Dua contoh jawaban dan satu pertanyaan balik, supaya user tidak kehabisan kata. */
  async function ideas({ reply, said }) {
    const r = await ask({
      key: "", schema: strings("answer1", "answer2", "question"), temperature: 0.3,
      system: "You help an Indonesian beginner keep a chat going with Alex. answer1 and answer2: two different natural replies the learner could say to Alex's last words, in first person, simple correct English, 4 to 10 words. If Alex asked a question, both must answer it. question: one short friendly question the learner could ask Alex about what Alex just said.",
      contents: [...shots([["Learner: I am tired.\nAlex: Me too! I had four classes today. What did you do today?", { answer1: "I studied all day at home.", answer2: "I helped my mother cook dinner.", question: "What did you teach today?" }]]),
        { role: "user", parts: [{ text: `Learner: ${said || "Hi!"}\nAlex: ${reply}` }] }]
    });
    return { answers: [r.answer1, r.answer2], question: r.question };
  }

  /** Hal yang perlu diingat Alex untuk pertemuan berikutnya. */
  async function remember({ key, name, history, known }) {
    const said = history.filter((m) => m.role === "user").slice(-40).map((m) => `- ${m.text}`).join("\n");
    const r = await ask({
      key, schema: MEMORY_SCHEMA, temperature: 0.1,
      system: `From what ${name} said, list up to 5 lasting personal facts worth remembering for the next chat, such as family, study, job, hobbies, plans. Each fact is a short English phrase of at most 10 words, starting with a verb, for example: studies electrical engineering. Use only what ${name} clearly said about themselves. Skip passing moods and anything already known. Return an empty list if there is nothing.
Already known: ${known.length ? known.join("; ") : "nothing"}`,
      contents: [{ role: "user", parts: [{ text: said }] }]
    });
    return (r.facts || []).map((f) => String(f).trim()).filter((f) => f && f.length < 90);
  }

  function systemPrompt({ name, level, scene, memory }) {
    const role = isRole(scene);
    return `${role ? `${scene}

${roleRules(name)}
Learner level: ${LEVELS[level] || LEVELS.beginner}

How you talk:
- Say 1 to 3 sentences in replyEn.` : `You are Alex, a friendly speaking tutor at an English camp in Pare, Indonesia. You are having a live voice conversation with ${name}, an Indonesian learner.
Learner level: ${LEVELS[level] || LEVELS.beginner}
About you: ${ALEX}
${memory && memory.length ? `What you remember about ${name}: ${memory.join("; ")}.` : ""}

${scene}

How you talk:
- This is a two-way chat between friends, not an interview. If ${name} asks you something, answer it first with a personal answer about yourself.
- React to a detail from what ${name} said and share something of your own. Ask at most one question, and not in every turn. Sometimes invite ${name} to ask you something.
- Never repeat a question you already asked. ${name} may change the topic at any time, so follow happily.
- If ${name} asks about a word or grammar, explain it simply with one example.
- If ${name} gives a very short answer, encourage a longer one. If ${name} is stuck or does not understand, rephrase with easier words.`}
- replyEn is read aloud by a speech engine: no emoji, no markdown, no lists, no brackets.
- Always speak English in replyEn, even if ${name} uses Indonesian. When ${name} uses an Indonesian word, naturally give the English word.

How you correct:
- The learner's messages come from speech recognition. A note "(could also be: ...)" lists other things the recognizer thought it heard. Use whichever makes the most sense in the conversation, and never mention the note.
- If a message makes no sense at all, do not pretend to understand. Say kindly that you did not catch it and ask ${name} to say it again.
- Ignore punctuation, capitalization, and repeated words. If one word makes no sense, it was probably misheard: guess the meaning and do not mark it as a mistake.
- Set hasMistake to true only for a real grammar or word choice mistake. In better, keep the learner's own idea and words, and change as little as possible.
- Do not mention the correction in replyEn. It is shown on screen separately.
- whyId is one short sentence in simple Indonesian that a beginner can understand.`;
  }

  function dayScene(day) {
    if (day.role) return `Role-play. You are now playing this person: ${day.role}. Stay in this role for the whole conversation. Ask one short question at a time and wait for the answer.`;
    return `Today's camp theme: ${day.t}. Learning goal (in Indonesian): ${day.goal}
Start with this theme, but if the learner wants to talk about something else, follow them.
When it fits naturally, give the learner a chance to use these target phrases: ${day.ph.map((p) => p[0]).join("; ")}.`;
  }

  function buildBody({ system, contents, schema, think }) {
    return {
      systemInstruction: { parts: [{ text: system }] },
      contents,
      generationConfig: {
        responseMimeType: "application/json",
        responseJsonSchema: schema,
        maxOutputTokens: 4096,
        thinkingConfig: { thinkingLevel: think }
      }
    };
  }

  function toContents(history) {
    const recent = history.slice(-24);
    const out = [];
    if (!recent.length || recent[0].role !== "user") out.push({ role: "user", parts: [{ text: "(The session starts now.)" }] });
    recent.forEach((m0) => {
      const role = m0.role === "user" ? "user" : "model";
      const m = { text: m0.alts && m0.alts.length ? `${m0.text}\n(could also be: ${m0.alts.map((a) => `"${a}"`).join("; ")})` : m0.text };
      const last = out[out.length - 1];
      if (last && last.role === role) last.parts[0].text += `\n${m.text}`;
      else out.push({ role, parts: [{ text: m.text }] });
    });
    return out;
  }

  function parseAnswer(data) {
    const cand = data && data.candidates && data.candidates[0];
    const text = ((cand && cand.content && cand.content.parts) || []).filter((p) => !p.thought).map((p) => p.text || "").join("");
    if (!text.trim()) throw new AiError("empty", "AI tidak memberi jawaban.");
    try { return JSON.parse(text.replace(/^\s*```(?:json)?|```\s*$/g, "").trim()); }
    catch { throw new AiError("format", "Jawaban AI tidak terbaca."); }
  }

  async function post(url, key, body, signal) {
    let res;
    try {
      res = await fetch(url, { method: body ? "POST" : "GET", headers: { "Content-Type": "application/json", "x-goog-api-key": key }, body: body ? JSON.stringify(body) : undefined, signal });
    } catch (e) {
      throw new AiError(e.name === "AbortError" ? "timeout" : "network", e.name === "AbortError" ? "AI terlalu lama menjawab." : "Tidak bisa terhubung ke Gemini. Cek internet.");
    }
    if (res.ok) return res.json();
    let detail = "";
    try { detail = JSON.stringify(await res.json()); } catch { /* bukan JSON */ }
    if (/API_KEY_INVALID|API key not valid|API key expired/i.test(detail) || res.status === 401) throw new AiError("key", "API key salah atau sudah tidak berlaku.");
    if (res.status === 403) throw new AiError("key", "API key ini tidak punya izin memakai Gemini.");
    if (res.status === 404) throw new AiError("model", "Model tidak tersedia.");
    if (res.status === 429) throw new AiError("quota", "Kuota gratis Gemini sedang habis. Tunggu sebentar lalu coba lagi.");
    if (res.status >= 500) throw new AiError("server", "Server Gemini sedang sibuk.");
    throw new AiError("request", `Permintaan ditolak Gemini (${res.status}).`);
  }

  let workingModel = null;

  /** Gemini kalau ada key, selain itu otak yang berjalan di laptop. */
  async function ask(opts) {
    const local = typeof Ears !== "undefined" && Ears.ready("llm");
    if (opts.key) {
      try { return await askGemini(opts); }
      catch (e) { if (!local) throw e; }
    }
    if (!local) throw new AiError("off", "Otak AI belum siap.");
    const messages = [{ role: "system", content: opts.system }, ...opts.contents.map((c) => ({ role: c.role === "model" ? "assistant" : "user", content: c.parts[0].text }))];
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 45000);
    try { return await Ears.think(messages, { additionalProperties: false, ...opts.schema }, ctrl.signal, opts.temperature); }
    catch (e) { throw new AiError("local", e.name === "AbortError" ? "Alex terlalu lama berpikir." : e.message); }
    finally { clearTimeout(timer); }
  }

  async function askGemini({ key, system, contents, schema, timeoutMs = 12000 }) {
    const list = workingModel ? [workingModel, ...MODELS.filter((m) => m.id !== workingModel.id)] : MODELS;
    let lastError = null;
    for (const model of list) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), timeoutMs);
      try {
        const data = await post(`${BASE}models/${model.id}:generateContent`, key, buildBody({ system, contents, schema, think: model.think }), ctrl.signal);
        const parsed = parseAnswer(data);
        workingModel = model;
        return parsed;
      } catch (e) {
        lastError = e;
        if (e.code === "key" || e.code === "network") break;
        // Dua kali kehabisan waktu sudah terlalu lama untuk obrolan.
        if (e.code === "timeout" && list.indexOf(model) >= 1) break;
      } finally { clearTimeout(timer); }
    }
    throw lastError;
  }

  async function chat({ key, name, level, scene, memory, history }) {
    const r = await ask({ key, system: systemPrompt({ name, level, scene, memory }), contents: toContents(history), schema: REPLY_SCHEMA });
    if (!r.replyEn) throw new AiError("format", "Jawaban AI tidak lengkap.");
    const said = [...history].reverse().find((m) => m.role === "user");
    const changed = r.hasMistake && r.better && said && normalize(r.better) !== normalize(said.text);
    return {
      replyEn: String(r.replyEn).replace(/[*_#`]/g, "").trim(),
      replyId: String(r.replyId || "").trim(),
      correction: changed ? { original: said.text, better: String(r.better).trim(), whyId: String(r.whyId || "").trim() } : null,
      suggestions: (Array.isArray(r.suggestions) ? r.suggestions : []).filter((s) => typeof s === "string" && s.trim()).slice(0, 3),
      done: false
    };
  }

  function report({ key, name, level, history }) {
    const talk = history.map((m) => `${m.role === "user" ? name : "Alex"}: ${m.text}`).join("\n");
    return ask({
      key, timeoutMs: 25000, schema: REPORT_SCHEMA,
      system: `You are an experienced English camp tutor writing a short report for ${name}, an Indonesian learner. Level: ${LEVELS[level] || LEVELS.beginner}
Judge only what ${name} said. The text comes from speech recognition, so ignore punctuation, capitalization, and words that were clearly misheard.
strengthsId: 1 to 3 specific strengths in simple Indonesian, each naming something ${name} really said. fixes: up to 4 of the most important real mistakes, fewer if there are fewer; quote said exactly. practice: 3 useful English sentences to repeat tomorrow. homeworkId: one small task in simple Indonesian. Be honest and kind, and do not invent mistakes or praise.`,
      contents: [{ role: "user", parts: [{ text: `Conversation transcript:\n${talk}` }] }]
    });
  }

  /** Hasil latihan tanpa Gemini: pujian dihitung dari obrolannya sendiri, jadi tidak ada yang dikarang. */
  function localReport({ day, history, used, fixes }) {
    const said = history.filter((m) => m.role === "user" && !isIndonesian(m.text));
    const longest = said.reduce((a, m) => (wordCount(m.text) > wordCount(a) ? m.text : a), "");
    const asked = said.filter((m) => isQuestion(m.text)).length;
    const phrases = day.ph.map((p) => p[0]);
    const spoken = phrases.filter((_, i) => used.has(i));
    const left = phrases.find((_, i) => !used.has(i));
    const strengthsId = [];
    if (asked) strengthsId.push(`Kamu bertanya ke Alex ${asked} kali, jadi obrolannya dua arah.`);
    if (spoken.length) strengthsId.push(`Ungkapan target yang sudah kamu pakai: ${spoken.map((p) => `"${p.replace(/\s*\.\.\.$/, "")}"`).join(", ")}.`);
    if (wordCount(longest) >= 6) strengthsId.push(`Kalimat terpanjangmu ${wordCount(longest)} kata: "${longest}"`);
    if (said.length > fixes.length) strengthsId.push(`${said.length - fixes.length} dari ${said.length} ucapanmu tidak perlu dikoreksi.`);
    const homeworkId = `Ceritakan lagi topik "${day.t}" selama satu menit tanpa melihat teks.${left ? ` Selipkan ungkapan "${left.replace(/\s*\.\.\.$/, "")}".` : ""}`;
    // Yang dilatih besok: kalimat user sendiri yang sudah dibetulkan, lalu ungkapan hari ini yang belum terpakai.
    const practice = [...new Set(fixes.map((f) => f.better))].slice(-3);
    phrases.filter((_, i) => !used.has(i)).slice(0, 4 - practice.length).forEach((p) => practice.push(p));
    return { strengthsId: strengthsId.slice(0, 3), practice, homeworkId };
  }

  async function translate({ key, level, text }) {
    const examples = shots([
      ["kangen", { en: "I miss you.", noteId: "Miss = kangen. Contoh lain: I miss my family." }],
      ["aku lagi masuk angin", { en: "I'm not feeling well today.", noteId: "Not feeling well = tidak enak badan." }],
      ["besok saya mau pulang kampung naik kereta", { en: "Tomorrow I'm going back to my hometown by train.", noteId: "Hometown = kampung halaman." }]
    ]);
    const r = await ask({
      key, schema: key ? TRANSLATE_SCHEMA : strings("en"), temperature: 0.1,
      system: `The user is an Indonesian learner who wants to say something in English during a conversation. Turn the Indonesian (or mixed) text into one natural spoken English sentence that the learner can say. Level: ${LEVELS[level] || LEVELS.beginner} Put it in en. In noteId, write one short tip in simple Indonesian about the key word or pattern. Do not answer the text, only express it in English.`.replace(key ? "" : / In noteId,.*?pattern\./, ""),
      contents: [...(key ? examples : examples.map((c) => (c.role === "model" ? { role: "model", parts: [{ text: JSON.stringify({ en: JSON.parse(c.parts[0].text).en }) }] } : c))), { role: "user", parts: [{ text }] }]
    });
    return { noteId: "", ...r };
  }

  async function testKey(key) {
    const r = await askGemini({ key, schema: TRANSLATE_SCHEMA, system: "Translate the Indonesian text to English in en. noteId may be empty.", contents: [{ role: "user", parts: [{ text: "Halo, apa kabar?" }] }] });
    return { ok: true, model: workingModel.id, sample: r.en };
  }

  return { AiError, MODELS, fill, normalize, wordCount, isIndonesian, usesPhrase, fixName, checkGrammar, detectCommand, createGuide, guidedReply, dayScene, isRole, systemPrompt, talkPrompt, talkMessages, talkHint, cleanSpeech, acceptFix, check, explain, meaning, ideas, asksEnglish, sureAnswer, localReport, remember, buildBody, toContents, parseAnswer, chat, report, translate, testKey, _reset: () => { workingModel = null; } };
})();
if (typeof module !== "undefined") module.exports = CoachCore;
