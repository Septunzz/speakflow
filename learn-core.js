/* Aturan belajar tanpa tampilan: membuat soal, menilai jawaban, verb harian, listening, structure, dan reading TOEFL, pengulangan, streak.
   Semua kunci jawaban berasal dari materi, bukan dari AI. */
const LearnCore = (() => {
  "use strict";
  const node = typeof module !== "undefined";
  const COURSE_ = node ? require("./course.js") : COURSE;
  const STORIES_ = node ? require("./stories.js").STORIES : STORIES;
  const VOCAB_ = node ? require("./vocab.js") : VOCAB;
  const VERBS_ = node ? require("./verbs.js") : VERBS;
  const TOEFL_ = node ? (require("./model.js"), require("./toefl.js")) : TOEFL;
  const READING_ = node ? (require("./reading-itp.js"), require("./reading.js")) : READING;
  const STRUCT_ = node ? require("./struktur.js") : STRUCT;
  const ITP_ = node ? require("./itp.js") : ITP;
  const BACAAN_ = node ? require("./bacaan.js") : BACAAN;

  // ---------- Bantuan ----------
  const shuffle = (list, rng = Math.random) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const fill = (t, name) => String(t).replace(/\{name\}/g, name || "Dina");

  // ---------- Angka ----------
  const ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
  const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  function numWords(n) {
    if (n < 20) return ONES[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? " " + ONES[n % 10] : "");
    if (n < 1000) return ONES[Math.floor(n / 100)] + " hundred" + (n % 100 ? " " + numWords(n % 100) : "");
    if (n < 1e6) return numWords(Math.floor(n / 1000)) + " thousand" + (n % 1000 ? " " + numWords(n % 1000) : "");
    return String(n);
  }
  function digitsToWords(t) {
    return String(t)
      .replace(/(\d{1,2})[:.](\d{2})\b/g, (_, h, m) => `${numWords(+h)}${+m ? " " + (+m < 10 ? "oh " : "") + numWords(+m) : ""}`)
      .replace(/(\d+)\s*%/g, "$1 percent")
      .replace(/(\d),(?=\d{3}\b)/g, "$1")
      .replace(/\d+/g, (d) => (d.length < 7 ? numWords(+d) : d));
  }

  // ---------- Membandingkan teks ----------
  const BARE = { dont: "do not", doesnt: "does not", didnt: "did not", isnt: "is not", arent: "are not", wasnt: "was not", cant: "can not", cannot: "can not", im: "i am", ive: "i have", hasnt: "has not", havent: "have not", shouldnt: "should not", ok: "okay", tv: "television" };
  function words(text) {
    return digitsToWords(text).toLowerCase()
      .replace(/[’‘`]/g, "'").replace(/\be-mail/g, "email")
      .replace(/\bwon't\b/g, "will not").replace(/\bcan't\b/g, "can not").replace(/\blet's\b/g, "let us")
      .replace(/n't\b/g, " not").replace(/'re\b/g, " are").replace(/'ll\b/g, " will").replace(/'ve\b/g, " have").replace(/'m\b/g, " am").replace(/'d\b/g, " would")
      .replace(/\b(he|she|it|that|there|what|where|who|here|how)'s\b/g, "$1 is")
      .replace(/o'clock/g, "oclock").replace(/'/g, "").replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/).filter(Boolean).flatMap((w) => (BARE[w] || w).split(" "));
  }
  const key = (t) => ` ${words(t).join(" ")} `;

  // ---------- Indeks materi ----------
  const LESSONS = COURSE_.flatMap((u) => u.lessons);
  const lessonById = Object.fromEntries(LESSONS.map((l) => [l.id, l]));
  const unitById = Object.fromEntries(COURSE_.map((u) => [u.id, u]));
  const storyByUnit = Object.fromEntries(STORIES_.map((s) => [s.unit, s]));
  const ALL_WORDS = LESSONS.flatMap((l) => l.words.map((w) => ({ ...w, unit: l.unit, lesson: l.id, key: key(w.en) })));
  const BASIC = VOCAB_.flatMap((p, i) => p.words.map((w) => ({ ...w, unit: `v${i}`, lesson: `v${i}`, pack: i, sid: `v:${w.en}` })));
  // Satu verb dari tiap topik per putaran: verb yang artinya berdekatan gampang tertukar kalau dipelajari di hari yang sama.
  const VERB_LIST = VERBS_[0].words.flatMap((_, k) => VERBS_.map((t, i) => ({ ...t.words[k], verb: true, topic: i, unit: `k${i}`, lesson: `k${i}`, sid: `k:${t.words[k].en}` })));
  const lessonWord = Object.fromEntries(ALL_WORDS.map((w) => [w.en, w]));
  const wordByEn = Object.fromEntries([...BASIC, ...ALL_WORDS, ...VERB_LIST].map((w) => [w.en, w]));

  // ---------- Bentuk verb ----------
  // "V1 V2 V3". Garis miring berarti dua-duanya benar.
  const IRREGULAR = Object.fromEntries(`bend bent bent|bleed bled bled|blow blew blown|break broke broken|breed bred bred|bring brought brought|burst burst burst|catch caught caught|come came come|creep crept crept|cut cut cut|dig dug dug|draw drew drawn|dwell dwelled/dwelt dwelled/dwelt|fall fell fallen|flee fled fled|fling flung flung|forbid forbade forbidden|forsake forsook forsaken|get got gotten/got|give gave given|go went gone|grind ground ground|hang hung hung|hew hewed hewn/hewed|keep kept kept|kneel knelt/kneeled knelt/kneeled|knit knitted/knit knitted/knit|lay laid laid|leap leaped/leapt leaped/leapt|let let let|look looked looked|make made made|mislead misled misled|mow mowed mowed/mown|offset offset offset|overcome overcame overcome|oversee oversaw overseen|overthrow overthrew overthrown|plead pleaded/pled pleaded/pled|proofread proofread proofread|put put put|retake retook retaken|run ran run|set set set|sew sewed sewn/sewed|show showed shown|shrink shrank shrunk|sink sank sunk|sneak sneaked/snuck sneaked/snuck|spill spilled/spilt spilled/spilt|stand stood stood|stride strode stridden|strive strove/strived striven/strived|swear swore sworn|sweat sweated/sweat sweated/sweat|sweep swept swept|swell swelled swollen/swelled|take took taken|tell told told|troubleshoot troubleshot troubleshot|undergo underwent undergone|undertake undertook undertaken|wear wore worn|weave wove woven|weep wept wept|withdraw withdrew withdrawn|withstand withstood withstood|wring wrung wrung|hiccup hiccuped/hiccupped hiccuped/hiccupped|quarrel quarreled/quarrelled quarreled/quarrelled`.split("|").map((l) => { const [a, b, c] = l.split(" "); return [a, [b.split("/"), c.split("/")]]; }));
  const DOUBLE = new Set("acquit admit beg chip chop commit compel cram cut deter dig drag drop emit excel forbid get grab grip hem hop hum infer jot knit lag let nod offset permit put rebel rebut regret rip rob rot run scan scrub set shun sip skim snap sob squat stir submit swap transmit trap unclog wrap mop snub rub embed overlap eavesdrop".split(" "));
  const FORM = {};
  /** Lima bentuk: base, s, ing, past, pp. Setiap bentuk berupa daftar karena sebagian punya dua ejaan. Frasa: hanya kata pertamanya yang berubah. */
  function forms(en) {
    if (FORM[en]) return FORM[en];
    const [v, ...tail] = en.split(" ");
    const rest = tail.length ? ` ${tail.join(" ")}` : "";
    const y = /[^aeiou]y$/.test(v), e = /e$/.test(v), dbl = DOUBLE.has(v) ? v[v.length - 1] : "";
    const ed = e ? `${v}d` : y ? `${v.slice(0, -1)}ied` : `${v}${dbl}ed`;
    const s = y ? `${v.slice(0, -1)}ies` : /(s|x|z|ch|sh|o)$/.test(v) ? `${v}es` : `${v}s`;
    const ing = /ie$/.test(v) ? `${v.slice(0, -2)}ying` : e && !/(ee|ye|oe)$/.test(v) ? `${v.slice(0, -1)}ing` : `${v}${dbl}ing`;
    const [past, pp] = IRREGULAR[v] || [[ed], [ed]];
    const all = (l) => l.map((x) => x + rest);
    return (FORM[en] = { base: [en], s: all([s]), ing: all([ing]), past: all(past), pp: all(pp) });
  }
  const isIrregular = (en) => !!IRREGULAR[en.split(" ")[0]];
  const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  /** Bentuk verb yang dipakai di contohnya: { text, kind, at }. */
  function usedForm(w) {
    const f = forms(w.en);
    const found = Object.entries(f).flatMap(([kind, list]) => list.map((x) => { const m = w.ex.match(new RegExp(`\\b${esc(x)}\\b`, "i")); return m && { text: m[0], kind, at: m.index }; })).filter(Boolean).sort((a, b) => b.text.length - a.text.length);
    if (!found.length) return null;
    const best = found.filter((x) => x.text.length === found[0].text.length);
    // V2 dan V3 sering sama. Yang didahului have, be, atau get adalah V3.
    const helper = /\b(have|has|had|is|are|was|were|be|been|being|get|got|gets)\b(\s+\w+){0,2}\s*$/i.test(w.ex.slice(0, best[0].at));
    return best.find((x) => x.kind === (helper ? "pp" : "past")) || best[0];
  }
  const v23 = (w) => { const f = forms(w.en); return [f.past.join(" / "), f.pp.join(" / ")]; };
  const EMPTY = new Set("menjadi dengan secara orang untuk dari yang dalam pada sampai tidak sesuatu membuat dan atau jadi hal sangat lebih karena kepada ke di".split(" "));
  const gist = (w) => w.gist || (w.gist = new Set([...w.id.toLowerCase().split(/[^a-z-]+/).filter((x) => x.length > 3 && !EMPTY.has(x)), ...(w.syn || []).map((x) => `=${x}`), `=${w.en}`]));
  /** Dua verb yang artinya bertumpuk tidak boleh muncul sebagai pilihan di soal yang sama. */
  const clash = (a, b) => a.id === b.id || [...gist(a)].some((x) => gist(b).has(x));
  const sentById = {};
  LESSONS.forEach((l) => l.sents.forEach((s, i) => { s.sid = `${l.id}:${i}`; sentById[s.sid] = s; }));
  [...BASIC, ...VERB_LIST].forEach((w) => { sentById[w.sid] = { en: w.ex, id: w.exId, alt: [], sid: w.sid }; });

  // ---------- Bacaan santai ----------
  const LEVELS = [null, "Mudah", "Sedang", "Menantang"];
  const verbOf = {}; // dari bentuk apa pun kembali ke verb-nya: "stumbled" menjadi stumble
  VERB_LIST.forEach((w) => Object.values(forms(w.en)).flat().forEach((f) => { verbOf[f] = verbOf[f] || w; }));
  const READ_WORDS = []; // kosakata bacaan yang belum ada di materi lain, supaya bisa ikut diulang
  /** en di tiap tanda: kata yang disimpan ke ulangan. Kosong kalau ejaannya sama dengan verb lain (mold, urge). */
  const READS = BACAAN_.map((t, i) => ({
    ...t, voice: i % 2 ? "m" : "f", size: t.lines.reduce((n, l) => n + l.en.split(/\s+/).length, 0),
    lines: t.lines.map((l) => ({ ...l, marks: l.marks.map((m) => {
      if (m.verb) { const w = m.lemma ? wordByEn[m.lemma] : verbOf[m.text.toLowerCase()]; return { ...m, word: w || null, en: w ? w.en : "" }; }
      const old = wordByEn[m.text];
      if (!old) { const w = { en: m.text, id: m.id, ex: l.en, exId: l.id, read: t.id, unit: t.id, sid: `b:${m.text}` }; READ_WORDS.push(w); wordByEn[w.en] = w; sentById[w.sid] = { en: w.ex, id: w.exId, alt: [], sid: w.sid }; }
      return { ...m, word: null, en: old && old.verb ? "" : m.text };
    }) }))
  }));
  const readById = Object.fromEntries(READS.map((t) => [t.id, t]));
  /** Kata bergaris bawah di satu bacaan, masing-masing sekali. */
  const readMarks = (t) => t.lines.flatMap((l) => l.marks).filter((m, i, all) => all.findIndex((x) => x.verb === m.verb && (x.en || x.text) === (m.en || m.text)) === i);
  /** Yang belum selesai dibaca, lalu yang belum pernah dibaca sesudah bacaan terakhir. Kalau semua sudah, yang paling lama tidak dibaca. */
  function nextRead(learn) {
    if (learn.bacaAt && readById[learn.bacaAt.id]) return readById[learn.bacaAt.id];
    const at = (t) => (learn.baca[t.id] ? learn.baca[t.id].at : 0);
    const last = READS.reduce((k, t, i) => (at(t) && (k < 0 || at(t) > at(READS[k])) ? i : k), -1);
    return [...READS.slice(last + 1), ...READS.slice(0, last + 1)].find((t) => !at(t)) || [...READS].sort((a, b) => at(a) - at(b))[0];
  }
  /** true kalau ini pertama kalinya bacaan itu selesai. speed: kata per menit, 0 kalau tidak dihitung. */
  function finishRead(learn, id, { speed = 0, now = Date.now(), today = dayKey() } = {}) {
    const was = learn.baca[id];
    learn.baca[id] = { n: (was ? was.n : 0) + 1, at: now, speed };
    if (learn.bacaAt && learn.bacaAt.id === id) learn.bacaAt = null;
    count(learn, "baca", 1, today);
    return !was;
  }
  /** Kecepatan yang tidak masuk akal (halaman ditinggal, atau hanya digulir) tidak dicatat. */
  const readSpeed = (size, ms) => { const n = Math.round(size / (ms / 60000)); return n >= 25 && n <= 400 ? n : 0; };
  /** Kata dari bacaan masuk ulangan, tetapi tidak dihitung sebagai verb harian. */
  function keepWord(learn, en, now = Date.now()) { if (!en || !wordByEn[en] || learn.words[en]) return false; learn.words[en] = { s: 1, due: now + WAIT[1], n: 0, miss: 0 }; return true; }
  /** Batal menyimpan. Kata yang sudah pernah diulang atau dipelajari di menu Verb tetap ada. */
  function dropWord(learn, en) { const w = learn.words[en]; if (!w || w.n || learn.vocab[en] || learn.basic[en]) return false; delete learn.words[en]; return true; }

  function distance(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...new Array(b.length).fill(0)]);
    for (let j = 0; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      // Dua huruf tertukar dihitung satu salah ketik.
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }
  const KNOWN = new Set([...LESSONS.flatMap((l) => [...l.sents.map((s) => s.en), ...l.words.map((w) => w.en), ...l.gaps.flatMap((g) => [g.right, ...g.wrong])]), ...BASIC.flatMap((w) => [w.en, w.ex]), ...VERB_LIST.flatMap((w) => [w.ex, ...Object.values(forms(w.en)).flat()])].flatMap((t) => words(t)));
  const inflected = (a, b) => { const [s, l] = a.length < b.length ? [a, b] : [b, a]; return l.startsWith(s) && /^(s|es|d|ed|r|er|t|n|ing|y|ly)$/.test(l.slice(s.length)); };
  /** Salah ketik dimaafkan, kecuali kalau hasilnya kata lain atau beda akhiran: itu justru yang sedang dilatih. */
  const typo = (want, got) => want.length >= 4 && distance(want, got) === 1 && !inflected(want, got) && !KNOWN.has(got);

  const TIMES = ["every day", "every morning", "every sunday", "every saturday", "every second", "yesterday", "today", "tomorrow", "last night", "last week", "tonight", "right now", "next month", "in the morning", "in the evening", "at night", "sometimes", "please", "this weekend"].map((t) => t.split(" "));
  /** Keterangan waktu boleh di depan atau di belakang. */
  function variants(en, alts = []) {
    const out = [];
    [en, ...alts].forEach((t) => {
      const w = words(t);
      out.push(w);
      TIMES.forEach((k) => {
        if (w.length <= k.length + 1) return;
        const n = k.length;
        if (k.every((x, i) => w[i] === x)) out.push([...w.slice(n), ...k]);
        if (k.every((x, i) => w[w.length - n + i] === x)) out.push([...k, ...w.slice(0, -n)]);
      });
    });
    return out;
  }

  function hits(want, got) {
    const m = want.length, n = got.length;
    const t = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) t[i][j] = want[i] === got[j] ? 1 + t[i + 1][j + 1] : Math.max(t[i + 1][j], t[i][j + 1]);
    const hit = new Set();
    for (let i = 0, j = 0; i < m && j < n;) { if (want[i] === got[j]) { hit.add(i); i++; j++; } else if (t[i + 1][j] >= t[i][j + 1]) i++; else j++; }
    return hit;
  }
  /** Kata asli beserta tanda benar atau terlewat. */
  function marks(en, got) {
    const shown = en.split(/\s+/);
    const parts = shown.map((w) => words(w));
    const hit = hits(parts.flat(), got);
    let p = 0;
    return shown.map((word, i) => { const ok = parts[i].every((_, k) => hit.has(p + k)); p += parts[i].length; return { word, ok }; });
  }
  function gradeText(en, typed, alts = []) {
    const got = words(typed);
    if (!got.length) return { ok: false, almost: false, marks: marks(en, []) };
    const all = variants(en, alts);
    if (all.some((w) => w.join(" ") === got.join(" "))) return { ok: true, almost: false };
    for (const want of all) {
      if (want.length !== got.length) continue;
      const bad = want.filter((w, i) => w !== got[i]);
      if (bad.length <= 2 && want.every((w, i) => w === got[i] || typo(w, got[i]))) return { ok: true, almost: true };
    }
    return { ok: false, almost: false, marks: marks(en, got) };
  }

  // ---------- Kepingan kata ----------
  const PROPER = /^(I|I'm|I'll|I've|I'd|Alex|Maya|Raka|Sari|Budi|Dina|Emma|Indonesia|Indonesian|Java|Javanese|Japanese|Jakarta|Solo|Surabaya|Yogyakarta|Medan|Malang|Bali|Pare|Kediri|Germany|German|English|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|January|May|TV)$/;
  function tilesOf(en, name) {
    const own = new Set(String(name || "").split(/\s+/));
    return en.split(/\s+/).map((w) => w.replace(/^[^\w']+|[^\w']+$/g, "")).filter(Boolean)
      .map((w, i) => (i === 0 && !PROPER.test(w) && !own.has(w) ? w[0].toLowerCase() + w.slice(1) : w));
  }
  const CONFUSE = [["am", "is", "are"], ["do", "does"], ["have", "has"], ["was", "were"], ["my", "me"], ["your", "you"], ["his", "her"], ["he", "she"], ["they", "their"], ["to", "for"], ["on", "in", "at"], ["this", "these"], ["that", "those"], ["don't", "doesn't"], ["go", "went", "goes"], ["eat", "ate", "eats"], ["buy", "bought"], ["see", "saw"], ["much", "many"], ["work", "works"], ["like", "likes"], ["live", "lives"], ["drink", "drinks"], ["cook", "cooking"], ["watch", "watching"], ["play", "playing"], ["listen", "listening"], ["wait", "waiting"], ["finish", "finished"], ["better", "best"], ["cheap", "cheaper"], ["big", "bigger"], ["than", "then"], ["shows", "show"], ["left", "right"], ["two", "too"]];
  /** Pengecoh: pasangan yang sering tertukar dulu, lalu kata lain dari pelajaran. */
  function decoys(tiles, count, pool, rng) {
    const have = new Set(tiles.map((t) => t.toLowerCase()));
    const near = shuffle(CONFUSE.flatMap((g) => (g.some((w) => have.has(w)) ? g.filter((w) => !have.has(w)) : [])), rng).slice(0, Math.ceil(count / 2));
    const rest = shuffle(pool.filter((w) => !/\s/.test(w)), rng);
    const out = [];
    for (const w of [...near, ...rest]) { if (out.length >= count) break; if (!have.has(w.toLowerCase()) && !out.includes(w)) out.push(w); }
    return out;
  }
  const sameCase = (model, w) => (/^[A-Z]/.test(model) ? w[0].toUpperCase() + w.slice(1) : w);

  // ---------- Pembuat soal ----------
  function builder({ name = "Dina", rng = Math.random, seen = ALL_WORDS, known = [] } = {}) {
    // Hanya isi kalimatnya yang diambil, supaya sisa soal lama tidak terbawa saat jenis soal diganti.
    const say = (s) => ({ sid: s.sid, voice: s.voice, en: fill(s.en, name), id: fill(s.id, name), alt: (s.alt || []).map((a) => fill(a, name)) });
    const near = (w, n, field) => {
      const out = [];
      if (w.verb) { // verb yang sudah dikenal didahulukan, supaya jawabannya tidak ketahuan dari pilihan yang asing
        for (const x of [...shuffle(known.filter((v) => v.verb), rng), ...shuffle(VERB_LIST, rng)]) {
          if (out.length >= n) break;
          if (x.en !== w.en && !clash(x, w) && !out.some((o) => clash(o, x))) out.push(x);
        }
        return out;
      }
      const from = w.read ? READ_WORDS : w.pack === undefined ? seen : BASIC;
      for (const x of [...shuffle(from.filter((v) => v.unit === w.unit), rng), ...shuffle(from.filter((v) => v.unit !== w.unit), rng)]) {
        if (out.length >= n) break;
        if (x.en !== w.en && x.id !== w.id && !out.some((o) => o[field] === x[field])) out.push(x);
      }
      return out;
    };
    const refs = (s) => { const t = key(s.en); const own = /^k:/.test(s.sid || "") ? [s.sid.slice(2)] : []; return [...new Set([...own, ...ALL_WORDS.filter((w) => t.includes(w.key)).map((w) => w.en)])]; };
    const poolWords = (s) => {
      const sid = s.sid || "";
      const w = wordByEn[sid.slice(2)];
      const from = /^k:/.test(sid) ? VERBS_[w.topic] : /^v:/.test(sid) ? VOCAB_.find((p) => p.words.some((x) => x.en === sid.slice(2))) : /^b:/.test(sid) ? { words: READ_WORDS.filter((x) => x.read === w.read) } : lessonById[sid.split(":")[0]] || LESSONS[0];
      return from.words.map((x) => x.en);
    };
    const choice = (kind, w, field, pic) => {
      const opts = shuffle([w, ...near(w, 3, field)], rng);
      return { kind, word: w, en: w.en, id: w.id, options: opts.map((o) => ({ text: o[field], pic: pic ? o.pic : "" })), right: opts.indexOf(w), refs: [w.en], say: w.en };
    };
    const api = {
      meet: (list) => ({ kind: "meet", words: list, refs: [] }),
      pickEn: (w, pic) => choice("pickEn", w, "en", pic),
      pickId: (w) => choice("pickId", w, "id"),
      hearWord: (w) => choice("hearWord", w, "en"),
      typeWord: (w) => ({ kind: "typeWord", word: w, en: w.en, id: w.id, say: w.en, refs: [w.en], hint: w.verb || w.read ? `Diawali huruf ${w.en[0]}, ${w.en.includes(" ") ? `${w.en.split(" ").length} kata` : `${w.en.length} huruf`}` : "" }),
      /** Arti yang paling dekat, dalam bahasa Inggris seperti di TOEFL. */
      syn: (w) => {
        const right = w.syn[Math.floor(rng() * w.syn.length)];
        const opts = shuffle([right, ...near(w, 3, "en").map((x) => x.syn[0])], rng);
        return { kind: "syn", word: w, en: w.en, id: w.id, options: opts.map((text) => ({ text })), right: opts.indexOf(right), answer: right, say: w.en, refs: [w.en] };
      },
      /** Bentuk kedua atau ketiga. Dinilai persis, karena ejaannya yang sedang dilatih. */
      form: (w) => {
        const f = forms(w.en);
        const kind = f.past.join() !== f.pp.join() && rng() < 0.5 ? "pp" : "past";
        return { kind: "form", word: w, ask: kind === "pp" ? "V3" : "V2", base: w.en, en: f[kind][0], exact: f[kind], id: w.id, say: `${w.en}. ${f.past[0]}. ${f.pp[0]}.`, refs: [w.en] };
      },
      match: (list, sound) => {
        const pairs = [];
        shuffle(list, rng).forEach((w) => { if (pairs.length < 5 && !pairs.some((p) => p.id === w.id || (w.verb && p.verb && clash(p, w)))) pairs.push(w); });
        return { kind: "match", sound: !!sound, pairs, left: shuffle(pairs, rng), rightSide: shuffle(pairs, rng), refs: pairs.map((p) => p.en) };
      },
      gap: (g) => {
        const opts = shuffle([g.right, ...g.wrong], rng);
        const en = g.q.replace("___", g.right);
        return { kind: "gap", q: g.q, options: opts.map((text) => ({ text })), right: opts.indexOf(g.right), why: g.why, en, say: en, refs: [] };
      },
      /** Kata harian di dalam contoh kalimatnya. Arti Indonesianya ditampilkan supaya hanya satu jawaban yang cocok. */
      wordGap: (w) => {
        const use = w.verb ? usedForm(w) : { text: w.ex.match(new RegExp(`\\b${w.en}\\b`, "i"))[0], kind: "base" };
        const hit = use.text;
        const at = new RegExp(`\\b${esc(hit)}\\b`);
        const opts = shuffle([hit, ...near(w, 2, "en").map((x) => sameCase(hit, w.verb ? forms(x.en)[use.kind][0] : x.en))], rng);
        return { kind: "gap", word: w, sid: w.sid, q: w.ex.replace(at, "___"), hint: w.exId, options: opts.map((text) => ({ text })), right: opts.indexOf(hit), why: `${w.en} artinya ${w.id}.`, en: w.ex, id: w.exId, say: w.ex, refs: [w.en] };
      },
      build: (s0, extra = 3) => {
        const s = say(s0);
        const t = tilesOf(s.en, name);
        return { ...s, kind: "build", say: s.en, refs: refs(s), tiles: shuffle([...t, ...decoys(t, extra, poolWords(s), rng)], rng) };
      },
      hearBuild: (s0, extra = 3) => ({ ...api.build(s0, extra), kind: "hearBuild" }),
      type: (s0) => { const s = say(s0); return { ...s, kind: "type", say: s.en, refs: refs(s) }; },
      speak: (s0) => { const s = say(s0); return { ...s, kind: "speak", say: s.en, refs: refs(s) }; },
      hearMeaning: (s0, others) => {
        const s = say(s0);
        const wrong = shuffle(others.filter((o) => o.id !== s0.id), rng).slice(0, 2).map((o) => fill(o.id, name));
        const opts = shuffle([s.id, ...wrong], rng);
        return { ...s, kind: "hearMeaning", say: s.en, refs: refs(s), options: opts.map((text) => ({ text })), right: opts.indexOf(s.id) };
      },
      hearGap: (s0, pool) => {
        const s = say(s0);
        const shown = s.en.split(/\s+/);
        const clean = shown.map((w) => w.replace(/[^\w']/g, ""));
        const mine = new Set(refs(s).flatMap((r) => words(r)));
        const own = new Set(String(name).split(/\s+/));
        let spots = clean.map((w, i) => i).filter((i) => /^[A-Za-z]{3,}$/.test(clean[i]) && !own.has(clean[i]));
        const good = spots.filter((i) => mine.has(clean[i].toLowerCase()));
        if (good.length) spots = good;
        if (!spots.length) return api.hearBuild(s0);
        const at = spots[Math.floor(rng() * spots.length)];
        const right = clean[at];
        const low = right.toLowerCase();
        const group = shuffle(CONFUSE.filter((g) => g.includes(low)).flat().filter((w) => w !== low), rng);
        const rest = shuffle((pool || seen.map((w) => w.en)).filter((w) => /^[a-z]{3,}$/i.test(w) && w.toLowerCase() !== low && !clean.some((c) => c.toLowerCase() === w.toLowerCase())), rng);
        // Kata yang panjangnya mirip lebih sulit ditebak tanpa mendengar.
        rest.sort((a, b) => Math.abs(a.length - low.length) - Math.abs(b.length - low.length));
        const wrong = [...new Set([...group.slice(0, 1), ...rest.slice(0, 6)])].slice(0, 2).map((w) => sameCase(right, w));
        const opts = shuffle([right, ...wrong], rng);
        return { ...s, kind: "hearGap", say: s.en, refs: refs(s), q: shown.map((w, i) => (i === at ? w.replace(right, "___") : w)).join(" "), options: opts.map((text) => ({ text })), right: opts.indexOf(right) };
      },
      fix: (f) => {
        const t = tilesOf(f.better, name);
        const bad = tilesOf(f.original, name).filter((w) => !t.some((x) => x.toLowerCase() === w.toLowerCase()));
        return { kind: "fix", said: f.original, en: f.better, alt: [], id: "", why: f.whyId || "", say: f.better, refs: [], fixKey: f.better, tiles: shuffle([...t, ...bad.slice(0, 4)], rng) };
      }
    };
    return api;
  }

  /** Mengganti soal kalau mikrofon atau suara sedang tidak bisa dipakai. */
  function adapt(items, b, { canSpeak = true, canHear = true } = {}) {
    return items.map((x) => {
      if (!canSpeak && x.kind === "speak") return canHear ? b.hearBuild(x) : b.build(x);
      if (!canHear && x.kind === "hearWord") return b.pickId(x.word);
      if (!canHear && /^(hearBuild|hearMeaning|hearGap|type)$/.test(x.kind)) return x.sid ? b.build(x) : null;
      if (!canHear && x.kind === "match") return { ...x, sound: false };
      return x;
    }).filter(Boolean);
  }

  function makeLesson(lesson, { gold = false, ...o } = {}) {
    const rng = o.rng || Math.random;
    const upto = new Set(LESSONS.slice(0, LESSONS.indexOf(lesson) + 1).map((l) => l.id));
    const b = builder({ ...o, seen: ALL_WORDS.filter((w) => upto.has(w.lesson)) });
    const w = lesson.words.map((x) => lessonWord[x.en]);
    const [a0, a1, a2] = shuffle(w.slice(0, 3), rng);
    const [c0, c1] = shuffle(w.slice(3), rng);
    const s = shuffle(lesson.sents, rng);
    const g = shuffle(lesson.gaps, rng);
    const list = gold ? [
      b.match(w, true), b.gap(g[0]), b.type(s[0]), b.build(s[1], 5), b.speak(s[2]), b.typeWord(a0), b.hearGap(s[3]),
      g[1] && b.gap(g[1]), b.type(s[3]), b.build(s[4], 5), b.speak(s[4]), b.typeWord(c0), b.type(s[1])
    ] : [
      b.meet(w.slice(0, 3)), b.pickEn(a0, true), b.hearWord(a1), b.pickId(a2),
      b.meet(w.slice(3)), b.pickEn(c0, true), b.hearWord(c1), b.match(w),
      b.gap(g[0]), b.build(s[0]), b.hearMeaning(s[1], lesson.sents), b.hearBuild(s[2]), b.speak(s[0]),
      g[1] && b.gap(g[1]), b.build(s[3]), b.hearGap(s[4]), b.speak(s[1]), b.type(s[2])
    ];
    return adapt(list.filter(Boolean), b, o);
  }

  function makeExam(unitsIn, { size = 16, ...o } = {}) {
    const rng = o.rng || Math.random;
    const b = builder(o);
    // Unit yang lebih akhir lebih dulu diambil, lalu berputar.
    const bag = shuffle(unitsIn.flatMap((u) => u.lessons), rng).sort((x, y) => COURSE_.indexOf(unitById[y.unit]) - COURSE_.indexOf(unitById[x.unit]));
    const step = Math.max(1, Math.floor(bag.length / Math.ceil(size / 4)));
    const picked = Array.from({ length: Math.ceil(size / 4) }, (_, i) => bag[(i * step) % bag.length]);
    const list = picked.flatMap((l) => {
      const s = shuffle(l.sents, rng);
      return [b.gap(shuffle(l.gaps, rng)[0]), b.build(s[0], 4), rng() < 0.5 ? b.hearBuild(s[1], 4) : b.type(s[1]), rng() < 0.6 ? b.speak(s[2]) : b.hearGap(s[2])];
    });
    return adapt(shuffle(list, rng).slice(0, size), b, o);
  }

  /** Kata yang waktunya diulang lebih dulu. Menjodohkan melatih lima kata sekaligus, jadi satu putaran bisa memuat sekitar 20 kata. */
  function makeReview(learn, fixes, { size = 20, ...o } = {}) {
    const rng = o.rng || Math.random;
    const mine = Object.entries(learn.words).filter(([en]) => wordByEn[en]).sort((x, y) => (x[1].due - y[1].due) || (x[1].s - y[1].s)).slice(0, 22).map(([en]) => wordByEn[en]);
    const b = builder({ ...o, known: mine });
    const power = (x) => learn.words[x.en].s;
    const pairs = [];
    let left = shuffle(mine, rng).sort((x, y) => power(x) - power(y)); // yang lemah dijodohkan, yang kuat ditulis
    while (left.length >= 8 && pairs.length < 2) { const m = b.match(left.slice(0, 7), rng() < 0.5); pairs.push(m); left = left.filter((x) => !m.pairs.includes(x)); }
    if (!pairs.length && left.length >= 4) pairs.push(b.match(left, rng() < 0.4));
    const words1 = left.map((x, i) => {
      const s = power(x);
      if (x.verb) return s >= 3 ? [b.typeWord, b.form, b.wordGap][i % 3](x) : s === 2 ? [b.wordGap, b.syn, b.typeWord][i % 3](x) : [b.pickId, b.syn, b.wordGap, b.hearWord][i % 4](x);
      return (x.pack !== undefined || x.read) && i % 3 === 2 ? b.wordGap(x) : [b.typeWord, b.hearWord, b.pickEn][i % 3](x);
    });
    const pending = pendingFixes(learn, fixes).slice(0, 3).map((f) => b.fix(f));
    const wrong = shuffle(learn.mistakes.filter((m) => sentById[m]), rng).slice(0, 4).map((m, i) => [b.build, b.hearBuild, b.speak, b.type][i % 4](sentById[m]));
    const course = shuffle(mine.filter((x) => x.pack === undefined && !x.verb && !x.read).flatMap((x) => lessonById[x.lesson].sents.filter((s) => key(s.en).includes(x.key) && !learn.mistakes.includes(s.sid)).slice(0, 1)), rng).slice(0, 2).map((s, i) => [b.speak, b.hearBuild][i](s));
    const rest = [...pending, ...wrong, ...course, ...words1].slice(0, size - pairs.length);
    return adapt([...pairs, ...shuffle(rest, rng)], b, o);
  }

  // ---------- Verb harian ----------
  const SET = 5; // verb per sesi
  const GOALS = [25, 30, 35];
  function vocabToday(learn, today = dayKey()) {
    const fresh = () => VERB_LIST.filter((w) => !learn.vocab[w.en]).map((w) => w.en);
    if (!learn.vocabDay || learn.vocabDay.date !== today) learn.vocabDay = { date: today, list: fresh().slice(0, learn.vocabGoal), tested: false };
    const list = learn.vocabDay.list;
    const learned = list.filter((en) => learn.vocab[en]);
    // Target harian diubah di tengah hari.
    if (list.length < learn.vocabGoal) learn.vocabDay.list = [...list, ...fresh().filter((en) => !list.includes(en)).slice(0, learn.vocabGoal - list.length)];
    const all = learn.vocabDay.list.map((en) => wordByEn[en]);
    const next = all.filter((w) => !learn.vocab[w.en]).slice(0, SET);
    return { list: all, learned: learned.length, next, done: !next.length, total: VERB_LIST.length, known: Object.keys(learn.vocab).length };
  }
  function setVocabGoal(learn, n) {
    learn.vocabGoal = n;
    if (learn.vocabDay) { const got = learn.vocabDay.list.filter((en) => learn.vocab[en]); const rest = learn.vocabDay.list.filter((en) => !learn.vocab[en]); learn.vocabDay.list = [...got, ...rest].slice(0, Math.max(n, got.length)); }
  }
  /** Tambahan di hari yang sama setelah target selesai. */
  function moreVocab(learn, n = 5) {
    const have = learn.vocabDay.list;
    learn.vocabDay.list = [...have, ...VERB_LIST.map((w) => w.en).filter((en) => !learn.vocab[en] && !have.includes(en)).slice(0, n)];
    learn.vocabDay.tested = false;
  }
  function makeVerbs(list, o = {}) {
    const rng = o.rng || Math.random;
    const b = builder({ ...o, known: [...(o.known || []), ...list] });
    const at = (i) => list[i % list.length];
    const mix = shuffle(list, rng);
    const again = (i) => mix[i % mix.length];
    const odd = list.find((w) => isIrregular(w.en)) || again(1);
    const first = Math.ceil(list.length / 2);
    return adapt([
      b.meet(list.slice(0, first)), b.pickId(at(0)), b.syn(at(1)), ...(list.length > 2 ? [b.hearWord(at(2))] : []),
      ...(list.length > first ? [b.meet(list.slice(first)), b.pickEn(at(list.length - 1)), b.wordGap(at(first))] : []),
      ...(list.length > 2 ? [b.match(list, true)] : []),
      b.typeWord(again(0)), b.form(odd), b.wordGap(again(2)), b.speak(sentById[again(3).sid]), b.typeWord(again(4))
    ], b, o);
  }
  /** Ujian penutup: semua verb hari itu, satu soal per verb. */
  function makeVerbTest(list, o = {}) {
    const rng = o.rng || Math.random;
    const b = builder({ ...o, known: list });
    return adapt(shuffle(list, rng).map((w, i) => [b.typeWord, b.wordGap, b.syn, b.typeWord, b.hearWord, b.form][i % 6](w)), b, o);
  }
  function learnVocab(learn, list, today = dayKey(), now = Date.now()) {
    list.forEach((w) => {
      if (learn.vocab[w.en]) return;
      learn.vocab[w.en] = today;
      if (!learn.words[w.en]) learn.words[w.en] = { s: 1, due: now + WAIT[1], n: 0, miss: 0 };
      count(learn, "vocab", 1, today);
    });
  }

  // ---------- Kosakata dasar per tema ----------
  const basicTheme = (learn, i) => { const words = BASIC.filter((w) => w.pack === i); return { words, learned: words.filter((w) => learn.basic[w.en]).length, next: words.filter((w) => !learn.basic[w.en]).slice(0, SET) }; };
  function learnBasic(learn, list, today = dayKey(), now = Date.now()) {
    list.forEach((w) => { learn.basic[w.en] = learn.basic[w.en] || today; if (!learn.words[w.en]) learn.words[w.en] = { s: 1, due: now + WAIT[1], n: 0, miss: 0 }; });
  }
  function makeVocab(list, o = {}) {
    const rng = o.rng || Math.random;
    const b = builder(o);
    const w = shuffle(list, rng);
    const at = (i) => w[i % w.length];
    const half = Math.ceil(list.length / 2);
    return adapt([
      b.meet(list.slice(0, half)), b.pickId(list[0]), b.hearWord(list[Math.min(1, list.length - 1)]),
      ...(list.length > half ? [b.meet(list.slice(half)), b.pickEn(list[list.length - 1]), b.hearWord(list[half])] : []),
      ...(list.length > 2 ? [b.match(list, true)] : []),
      b.wordGap(at(0)), b.typeWord(at(1)), b.wordGap(at(2)), b.speak(sentById[at(3).sid]), b.typeWord(at(4)), b.hearBuild(sentById[at(1).sid])
    ], b, o);
  }
  // ---------- Listening, structure, dan reading TOEFL ----------
  const bank = (b) => { const groups = [...b.parts.flatMap((p) => p.sets), ...b.tests].flatMap((s) => s.groups); return { parts: b.parts, tests: b.tests, groups, qids: new Set(groups.flatMap((g) => g.qs.map((q) => q.id))) }; };
  const BANK = { listen: bank(TOEFL_), struct: bank(STRUCT_), read: bank(READING_) };
  const SKILLS = Object.keys(BANK); // urutannya sama dengan ujian ITP
  const SETS = Object.fromEntries(SKILLS.flatMap((k) => [...BANK[k].parts.flatMap((p) => p.sets), ...BANK[k].tests]).map((s) => [s.id, s]));
  const GROUP = Object.fromEntries(SKILLS.flatMap((k) => BANK[k].groups).map((g) => [g.id, g]));
  const qCount = (groups) => groups.reduce((n, g) => n + g.qs.length, 0);
  const QCOUNT = (s) => qCount(s.groups);
  /** Pilihan diacak setiap kali, supaya yang diingat jawabannya, bukan hurufnya. Error analysis tidak diacak, karena hurufnya mengikuti letaknya di kalimat. fixed: urutannya sudah tetap dari sumbernya. */
  const prepGroups = (groups, rng = Math.random) => groups.map((g) => ({ ...g, qs: g.qs.map((q) => { const options = q.parts || q.fixed || (q.spots ? Object.keys(q.spots).sort((a, b) => q.spots[a] - q.spots[b]) : shuffle([q.right, ...q.wrong], rng)); return { ...q, options, answer: options.indexOf(q.right) }; }) }));
  /** Tanda isi satu soal structure. Coretan lama dibuang kalau soalnya sudah diperbarui. */
  const inkSize = (q) => [q.q, ...(q.parts || [q.right, ...q.wrong])].reduce((n, t) => n + t.length, 0);
  /** Perkiraan skor ITP dari 50 soal, kecuali structure yang aslinya 40 soal. ETS tidak menerbitkan tabelnya dan tiap paket berbeda, jadi yang ditampilkan rentangnya. Batas levelnya dari ETS. */
  const SCALE = {
    listen: { max: 68, cefr: [[62, "C1"], [55, "B2"], [46, "B1"], [38, "A2"]], scale: [31, 31, 31, 31, 31, 31, 31, 31, 32, 32, 33, 35, 37, 38, 39, 41, 41, 42, 43, 44, 45, 45, 46, 47, 47, 48, 48, 49, 49, 50, 51, 51, 52, 52, 53, 54, 54, 55, 56, 57, 57, 58, 59, 60, 61, 62, 63, 65, 66, 67, 68] },
    struct: { max: 68, cefr: [[64, "C1"], [53, "B2"], [43, "B1"], [32, "A2"]], scale: [31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 33, 35, 36, 37, 38, 40, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 60, 61, 63, 65, 67, 68] },
    read: { max: 67, cefr: [[60, "C1"], [55, "B2"], [41, "B1"], [33, "A2"]], scale: [31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 32, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 43, 44, 45, 46, 46, 47, 48, 48, 49, 50, 51, 52, 52, 53, 54, 54, 55, 56, 57, 58, 59, 60, 61, 63, 65, 66, 67] }
  };
  function itpScore(right, skill = "listen", of = 50) {
    const { max, cefr, scale } = SCALE[skill];
    const s = scale[Math.max(0, Math.min(scale.length - 1, Math.round((right * (scale.length - 1)) / of)))];
    return { score: s, low: Math.max(31, s - 3), high: Math.min(max, s + 3), max, level: (cefr.find(([n]) => s >= n) || [0, "di bawah A2"])[1] };
  }

  /** Keadaan satu set: berapa yang sudah dijawab dan berapa yang jawaban terakhirnya benar. */
  function setStat(learn, set) {
    const ids = set.groups.flatMap((g) => g.qs.map((q) => q.id));
    return { of: ids.length, seen: ids.filter((q) => q in learn.ans).length, right: ids.filter((q) => learn.ans[q]).length };
  }
  const skillOf = (qid) => SKILLS.find((k) => BANK[k].qids.has(qid));
  /** answers: { idSoal: benar atau salah }. Disimpan setiap satu rekaman atau bacaan selesai, jadi latihan boleh dicicil. */
  function saveAnswers(learn, answers, today = dayKey()) {
    const ids = Object.keys(answers).filter(skillOf);
    ids.forEach((q) => {
      const k = skillOf(q), g = q.slice(0, q.lastIndexOf("."));
      learn.ans[q] = answers[q] ? 1 : 0;
      learn.seen[g] = today;
      count(learn, `${k}q`, 1, today);
      if (answers[q]) { count(learn, k, 1, today); learn.totals[k] += 1; }
      if (learn.drill && learn.drill.date === today && !learn.drill.did.includes(g)) learn.drill.did.push(g);
    });
    return ids.filter((q) => answers[q]).length;
  }
  /** Hasil satu simulasi. Untuk paket ITP disimpan juga pilihan tiap soal (0 = benar, 1 sampai 3 = pengecoh ke berapa, - = kosong) dan hitungan per jenis soal, karena paketnya baru dimuat saat dibuka. */
  function saveTest(learn, id, answers, today = dayKey(), { said = null, kinds = null, v = null } = {}) {
    const itp = ITP_.where(id);
    let right;
    if (itp) {
      const n = Object.keys(answers).length;
      right = Object.values(answers).filter(Boolean).length;
      count(learn, `${itp.skill}q`, n, today); count(learn, `${itp.skill}p`, n, today); count(learn, itp.skill, right, today); learn.totals[itp.skill] += right;
    } else right = saveAnswers(learn, answers, today);
    const old = learn.toefl[id];
    const of = Object.keys(answers).length;
    // Structure bisa 40 atau 50 soal, jadi yang terbaik dibandingkan dari perbandingannya.
    const top = old && old.best / (old.bestOf || old.of) > right / of ? { best: old.best, bestOf: old.bestOf || old.of } : { best: right, bestOf: of };
    learn.toefl[id] = { best: top.best, ...(top.bestOf !== of && { bestOf: top.bestOf }), of, last: right, n: (old ? old.n : 0) + 1, at: today, ...(said && { said }), ...(kinds && { kinds }), ...(v && { v }) };
    return right;
  }
  /** Hanya soal yang jawaban terakhirnya salah, lengkap dengan rekaman atau bacaannya. */
  const missGroups = (learn, skill) => BANK[skill].groups.map((g) => ({ ...g, qs: g.qs.filter((q) => learn.ans[q.id] === 0) })).filter((g) => g.qs.length);
  const missCount = (learn, skill) => qCount(missGroups(learn, skill));

  // ---------- Paket ITP ----------
  const PACKS = Array.from({ length: ITP_.TOTAL }, (_, i) => i + 1);
  /** Paket berikutnya yang belum dikerjakan. Kalau semua sudah: yang nilai terakhirnya paling rendah. */
  function nextPack(learn, skill) {
    const r = (n) => learn.toefl[ITP_.idOf(skill, n)];
    return PACKS.find((n) => !r(n)) || [...PACKS].sort((a, b) => r(a).last / r(a).of - r(b).last / r(b).of)[0];
  }
  const packsDone = (learn, skill) => PACKS.filter((n) => learn.toefl[ITP_.idOf(skill, n)]).length;
  /** Perkiraan skor total ITP (310 sampai 677) kalau ketiga bagian paket itu sudah dikerjakan. */
  function itpTotal(learn, n) {
    const all = SKILLS.map((k) => { const r = learn.toefl[ITP_.idOf(k, n)]; return r && itpScore(r.last, k, r.of).score; });
    return all.every(Boolean) ? Math.round((all.reduce((a, b) => a + b, 0) * 10) / 3) : null;
  }
  /** Tempat simpan simulasi yang belum selesai. Structure dan reading masing-masing satu. */
  const HALF = { struct: "structAt", read: "simAt" };
  const halfOf = (test) => `${HALF[test.skill]}${test.book ? "Book" : ""}`; // soal dari buku punya tempatnya sendiri, supaya paket ITP yang belum selesai tidak tertimpa
  /** Tanda isi paket. Kalau soalnya diperbarui, pilihan lama tidak dipasangkan ke soal yang baru. */
  const packSign = (test) => { let h = 7; for (const c of test.groups.flatMap((g) => g.qs.map((q) => [q.q, q.right, ...q.wrong].join("|"))).join("|")) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h.toString(36); };
  /** Hasil yang disimpan masih cocok dengan soalnya. Hasil lama yang belum bertanda hanya dipercaya untuk listening, karena soal reading sudah diganti. */
  const packSame = (learn, test) => { const r = learn.toefl[test.id]; return !!r && (r.v ? r.v === packSign(test) : ITP_.where(test.id).skill === "listen"); };
  /** Jawaban terakhir sebuah paket untuk dibahas lagi: { q, g, ok, said }. Hasil lama yang belum menyimpan pilihannya dibaca dari jawaban per soal. */
  function packReview(learn, test) {
    const r = learn.toefl[test.id];
    if (!r) return [];
    const all = ITP_.asked(test, r.of).flatMap((g) => g.qs.map((q) => ({ g, q })));
    const known = r.said && r.said.length === all.length;
    return all.map(({ g, q }, i) => {
      const c = known ? r.said[i] : null;
      if (!known) return { g, q, ok: learn.ans[q.id] !== 0, said: null };
      return { g, q, ok: c === "0", said: c === "0" ? q.right : c === "-" ? "" : q.wrong[+c - 1] };
    });
  }
  const packWrong = (learn, test) => { const bad = new Set(packReview(learn, test).filter((x) => !x.ok).map((x) => x.q.id)); return test.groups.map((g) => ({ ...g, qs: g.qs.filter((q) => bad.has(q.id)) })).filter((g) => g.qs.length); };

  // ---------- Soal per hari ----------
  const DAILY = { listen: 20, struct: 20, read: 15, speak: 20 };
  // Listening: 5 sinonim, 5 idiom, 5 bunyi yang mirip, dan satu dari tiap model lain, semuanya Part A TOEFL ITP. Stoknya cukup untuk 30 hari. Part B dan C ada di paket 50 soal. Reading: satu bacaan sepanjang ITP (10 soal) dan satu bacaan akademik sekitar 200 kata (5 soal).
  // Structure: 20 pilihan ganda dari 12 materi. Materi yang lebih sering keluar di ujian mendapat lebih banyak soal, dan bank 600 soalnya cukup untuk 30 hari.
  // Isinya: bagian, dan berapa rekaman, soal, atau bacaan.
  const RECIPE = { listen: [[["sinonim"], 5], [["idiom"], 5], [["bunyi"], 5], ...["frasa", "negatif", "setuju", "andai", "simpul"].map((k) => [[k], 1])],
    struct: Object.entries({ subjek: 3, benda: 2, sifat: 2, sambung: 2, partisip: 2, aposisi: 1, inversi: 2, banding: 1, paralel: 1, verb: 2, toing: 1, susun: 1 }).map(([k, n]) => [[k], n]),
    read: [[["utuh"], 1], [["akademik"], 1]] };
  /** Urutan soal dicampur supaya jenisnya tidak bisa ditebak, tetapi tetap sama kalau halamannya dibuka lagi. */
  const mixUp = (ids) => { const h = (s) => { let n = 7; for (const c of s) { n = Math.imul(n ^ c.charCodeAt(0), 0x5bd1e995); n ^= n >>> 13; } return Math.imul(n ^ (n >>> 15), 0x85ebca6b) >>> 0; }; return [...ids].sort((a, b) => h(a) - h(b)); };
  /** Yang belum pernah dikerjakan dulu. Kalau sudah habis: yang banyak salahnya, lalu yang paling lama tidak disentuh. have: soal yang sudah ada di paket hari ini, jadi hanya kekurangannya yang diambil. */
  function pickDrill(learn, skill, skip = [], have = []) {
    const ids = RECIPE[skill].flatMap(([kinds, all1]) => {
      const n = Math.max(0, all1 - have.filter((id) => kinds.includes(GROUP[id].kind)).length);
      const lists = kinds.map((k) => BANK[skill].parts.find((p) => p.id === k).sets.flatMap((s) => s.groups));
      const all = Array.from({ length: Math.max(...lists.map((x) => x.length)) }, (_, i) => lists.map((x) => x[i])).flat().filter((g) => g && !skip.includes(g.id));
      const fresh = all.filter((g) => !g.qs.every((q) => q.id in learn.ans));
      const wrong = (g) => g.qs.filter((q) => !learn.ans[q.id]).length;
      const old = all.filter((g) => !fresh.includes(g)).sort((a, b) => wrong(b) - wrong(a) || (learn.seen[a.id] || "").localeCompare(learn.seen[b.id] || ""));
      return [...fresh, ...old].slice(0, n).map((g) => g.id);
    });
    return skill === "read" ? ids : mixUp(ids);
  }
  /** Paket hari ini dibuat sekali, supaya susunannya tidak berubah kalau dikerjakan separuh. */
  function drillToday(learn, skill, today = dayKey()) {
    if (!learn.drill || learn.drill.date !== today) learn.drill = { date: today, did: [] };
    const d = learn.drill;
    // Soal yang sudah tidak ada di bank diganti, tanpa mengubah paket yang satunya.
    SKILLS.forEach((k) => { if (!d[k] || !d[k].every((id) => GROUP[id])) d[k] = pickDrill(learn, k, d.did); else if (d[k].reduce((n, id) => n + GROUP[id].qs.length, 0) < DAILY[k]) d[k].push(...pickDrill(learn, k, [...d[k], ...d.did], d[k])); }); // paket dari versi lama yang soalnya kurang ditambah
    const plan = learn.drill[skill];
    const left = plan.filter((id) => !learn.drill.did.includes(id));
    return { all: plan.map((id) => GROUP[id]), left: left.map((id) => GROUP[id]), done: !left.length };
  }
  /** Paket tambahan kalau yang hari ini sudah habis. */
  function moreDrill(learn, skill, today = dayKey()) {
    drillToday(learn, skill, today);
    learn.drill[skill].push(...pickDrill(learn, skill, learn.drill[skill]));
    return drillToday(learn, skill, today).left;
  }

  // ---------- Bacaan ----------
  /** Letak kata penting di dalam satu kalimat, termasuk kalau akhirannya berubah: apply for, applying for. */
  function findWord(sentence, en) {
    const safe = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const loose = en.split(" ").map((w) => (w.length > 3 ? `${safe(w.slice(0, w.length - 1))}[a-z]*` : `${safe(w)}s?`)).join(" ");
    const m = [safe(en), loose].map((x) => sentence.match(new RegExp(`(?<![A-Za-z])${x}(?![A-Za-z])`, "i"))).find(Boolean);
    return m ? [m.index, m.index + m[0].length] : null;
  }
  /** Bagian bacaan yang ditanyakan soal kata dan soal rujukan: { kalimat, awal, akhir }. */
  function askedAt(g, q) {
    if (q.spot) return q.spot;
    if (!/^(kata|rujuk)$/.test(q.type) || !q.q) return null;
    const said = [...q.q.matchAll(/"([^"]+)"/g)].map((m) => m[1].replace(/[.,?]$/, ""));
    if (!said.length) return null;
    for (const text of said.slice(1).concat(said[0])) for (const i of [...q.at].reverse()) { const at = findWord(g.lines[i].en, text); if (at) return { line: i, from: at[0], to: at[1] }; }
    return null;
  }

  // ---------- Pemanasan telinga ----------
  function makeDictation(sents, { size = 8, ...o } = {}) {
    const rng = o.rng || Math.random;
    const b = builder(o);
    return shuffle(sents, rng).slice(0, size).map((s, i) => (i < 2 ? b.hearBuild(s, 4) : i === 2 ? b.hearGap(s) : b.type(s)));
  }
  /** Latihan sesudah cerita. Kuncinya dari teks cerita, jadi aman juga untuk cerita buatan AI. */
  function makeStoryDrill(lines, o = {}) {
    const rng = o.rng || Math.random;
    const b = builder(o);
    const ok = lines.filter((l) => { const n = words(l.en).length; return n >= 4 && n <= 12; });
    const s = shuffle(ok, rng).map((l) => ({ en: l.en, id: l.id, alt: [], voice: l.voice }));
    const pool = [...new Set(lines.flatMap((l) => l.en.match(/[A-Za-z]{3,}/g) || []).map((w) => w.toLowerCase()))];
    const list = [];
    if (s[0]) list.push(b.hearGap(s[0], pool));
    if (s[1]) list.push(b.hearMeaning(s[1], lines));
    if (s[2]) list.push(b.hearBuild(s[2]));
    if (s[3]) list.push(b.hearGap(s[3], pool));
    if (s[0]) list.push(b.speak(s[4] || s[0]));
    return adapt(list, b, o);
  }
  function makePairs(group, { size = 10, rng = Math.random } = {}) {
    const list = [];
    while (list.length < size) list.push(...shuffle(group.pairs, rng));
    return list.slice(0, size).map(([a, ai, c, ci]) => {
      const o = shuffle([{ text: a, note: ai }, { text: c, note: ci }], rng);
      const pick = rng() < 0.5 ? 0 : 1;
      return { kind: "pair", voice: "f", options: o, right: pick, say: o[pick].text, other: o[1 - pick].text, en: o[pick].text, id: o[pick].note, refs: [] };
    });
  }
  // Versi web hanya punya rekaman untuk sebagian angka (few). Versi laptop membuat suaranya saat itu juga, jadi angkanya bebas.
  const HUNDREDS = Array.from({ length: 100 }, (_, i) => 101 + i * 9);
  const TRIPLES = Array.from({ length: 80 }, (_, i) => [(i * 7 + 3) % 10, (i * 3 + Math.floor(i / 10)) % 10, (i * i + 5) % 10]);
  const clock = (h, m, half) => { const past = h % 12 + 1; return `It is ${m === 0 ? `${numWords(h)} o'clock` : m === 15 ? `quarter past ${numWords(h)}` : m === 30 && half ? `half past ${numWords(h)}` : m === 45 ? `quarter to ${numWords(past)}` : `${numWords(h)} ${m === 5 ? "oh five" : numWords(m)}`}.`; };
  const MINUTES = [0, 5, 10, 15, 20, 30, 40, 45, 50];
  /** Semua kalimat angka yang bisa muncul di versi web. */
  const numberSays = () => [
    ...[3, 4, 5, 6, 7, 8, 9].flatMap((n) => [10 + n, n * 10]).map((n) => `${numWords(n)}.`),
    ...Array.from({ length: 12 }, (_, i) => i + 1).flatMap((h) => MINUTES.flatMap((m) => [clock(h, m, false), clock(h, m, true)])),
    ...Array.from({ length: 59 }, (_, i) => `It costs ${numWords((i + 2) * 5000)} rupiah.`),
    ...TRIPLES.map((t) => `${t.map((x) => ONES[x]).join(", ")}.`),
    ...HUNDREDS.map((n) => `${numWords(n)}.`)
  ];
  function makeNumbers({ size = 10, rng = Math.random, few = false } = {}) {
    const int = (a, b) => a + Math.floor(rng() * (b - a + 1));
    const typed = (ask, hint, en, answer) => ({ kind: "numType", ask, hint, say: en, en, answer, refs: [] });
    const make = [
      () => { const n = int(3, 9); const m = n === 9 ? 3 : n + 1; const right = rng() < 0.5 ? 10 + n : n * 10; const opts = shuffle([10 + n, n * 10, 10 + m, m * 10], rng); return { kind: "numPick", say: `${numWords(right)}.`, options: opts.map((x) => ({ text: String(x) })), right: opts.indexOf(right), en: numWords(right), answer: String(right), refs: [] }; },
      () => { const h = int(1, 12); const m = MINUTES[int(0, 8)]; return typed("Jam berapa?", "Contoh: 7:30", clock(h, m, rng() < 0.5), `${h}:${String(m).padStart(2, "0")}`); },
      () => { const n = int(2, 60) * 5000; return typed("Berapa rupiah harganya?", "Contoh: 25000", `It costs ${numWords(n)} rupiah.`, String(n)); },
      () => { const d = few ? [...TRIPLES[int(0, 79)], ...TRIPLES[int(0, 79)]] : Array.from({ length: 6 }, () => int(0, 9)); return typed("Tulis nomornya", "Enam angka", `${d.slice(0, 3).map((x) => ONES[x]).join(", ")}. ${d.slice(3).map((x) => ONES[x]).join(", ")}.`, d.join("")); },
      () => { const n = few ? HUNDREDS[int(0, 99)] : int(101, 999); return typed("Angka berapa?", "Contoh: 250", `${numWords(n)}.`, String(n)); }
    ];
    return Array.from({ length: size }, (_, i) => make[i % make.length]());
  }
  function gradeNumber(ex, typed) {
    let t = String(typed).trim();
    if (!ex.answer.includes(":")) return t.replace(/\D/g, "") === ex.answer;
    t = t.replace(/[.,\s]+/g, ":");
    if (/^\d{1,2}$/.test(t)) t += ":00";
    if (/^\d{3,4}$/.test(t)) t = `${t.slice(0, -2)}:${t.slice(-2)}`;
    return t.replace(/^0(\d:)/, "$1") === ex.answer;
  }

  // ---------- Kemajuan ----------
  const blank = () => ({
    v: 3, done: {}, stories: {}, exams: {}, words: {}, vocab: {}, basic: {}, vocabDay: null, vocabGoal: 30, toefl: {}, ans: {}, seen: {}, drill: null, mistakes: [], fixed: {}, days: {}, frozen: [], freezes: 1, best: 0, goal: 100,
    hearts: 5, heartsAt: 0, useHearts: false, sfx: true, claimed: {}, badges: {}, aiStories: [], pairs: {}, totals: { speak: 0, listen: 0, struct: 0, read: 0, perfect: 0, review: 0, sessions: 0 },
    speak: { steps: {}, reports: [], cards: {}, hard: {}, daily: null, sets: {}, lupa: {} }, baca: {}, bacaAt: null, bacaSize: 1, coret: {}, simAt: null, structAt: null
  });
  function withDefaults(l) {
    const d = blank();
    const out = { ...d, ...(l || {}) };
    out.totals = { ...d.totals, ...(l && l.totals) };
    out.speak = { ...d.speak, ...(l && l.speak) };
    if (l && (l.v || 1) < 2) { // versi lama: kosakata harian berisi kata dasar, bukan verb
      out.basic = { ...(l.vocab || {}) };
      out.vocab = Object.fromEntries(Object.entries(out.basic).filter(([en]) => wordByEn[en] && wordByEn[en].verb));
      out.vocabDay = null; out.useHearts = false;
    }
    if (l && (l.v || 1) < 3) { // versi 2 mencatat nilai per set dan daftar soal yang salah, sekarang jawaban per soal
      out.ans = {};
      const miss = new Set(l.toeflMiss || []);
      Object.entries(l.toefl || {}).filter(([id]) => SETS[id]).forEach(([id]) => SETS[id].groups.forEach((g) => g.qs.forEach((q) => { out.ans[q.id] = miss.has(q.id) ? 0 : 1; })));
      miss.forEach((q) => { if (skillOf(q)) out.ans[q] = 0; });
      out.toefl = Object.fromEntries(Object.entries(l.toefl || {}).filter(([id]) => ITP_.where(id) || SKILLS.some((k) => BANK[k].tests.some((t) => t.id === id))));
      out.v = 3;
    }
    delete out.toeflMiss;
    if (!GOALS.includes(out.vocabGoal)) out.vocabGoal = 30;
    return out;
  }

  function dayKey(d = new Date()) { return d.toLocaleDateString("en-CA"); }
  const shift = (k, n) => { const [y, m, d] = k.split("-").map(Number); return dayKey(new Date(y, m - 1, d + n)); };
  const dayOf = (learn, k) => learn.days[k] || (learn.days[k] = { xp: 0 });
  function count(learn, field, n = 1, k = dayKey()) { const d = dayOf(learn, k); d[field] = field === "combo" ? Math.max(d.combo || 0, n) : (d[field] || 0) + n; }

  const active = (learn, k) => !!(learn.days[k] && learn.days[k].xp > 0);
  function streak(learn, today = dayKey()) {
    let k = active(learn, today) ? today : shift(today, -1);
    let n = 0;
    while (active(learn, k) || learn.frozen.includes(k)) { if (active(learn, k)) n += 1; k = shift(k, -1); }
    return n;
  }
  /** Dipanggil saat aplikasi dibuka: hari yang terlewat ditutup pelindung kalau cukup. */
  function rollStreak(learn, today = dayKey()) {
    const last = Object.keys(learn.days).filter((k) => active(learn, k) && k < today).sort().pop();
    if (!last || active(learn, today)) return 0;
    const gap = [];
    for (let k = shift(last, 1); k < today; k = shift(k, 1)) { if (!learn.frozen.includes(k)) gap.push(k); if (gap.length > learn.freezes) return 0; }
    learn.frozen.push(...gap);
    learn.freezes -= gap.length;
    return gap.length;
  }

  const WAIT = [0, 8, 24, 72, 168, 384, 840].map((h) => h * 3600e3); // jarak ulang makin lama kalau makin kuat
  function markWord(learn, en, ok, now = Date.now()) {
    if (!wordByEn[en]) return;
    const w = learn.words[en] || (learn.words[en] = { s: 0, due: 0, n: 0, miss: 0 });
    w.n += 1;
    if (!ok) { w.miss += 1; w.s = Math.max(0, w.s - 2); w.due = now; return; }
    // Benar berkali-kali di hari yang sama hanya dihitung sekali. Ingatan diuji oleh jeda.
    if (now >= w.due || w.s === 0) { w.s = Math.min(6, w.s + 1); w.due = now + WAIT[w.s]; }
  }
  const dueWords = (learn, now = Date.now()) => Object.entries(learn.words).filter(([en, w]) => wordByEn[en] && w.due <= now).map(([en]) => en);
  const pendingFixes = (learn, fixes, most = 13) => (fixes || []).filter((f, i, all) => f.better && f.original && words(f.better).length >= 2 && words(f.better).length <= most && (learn.fixed[f.better] || 0) < 2 && all.findIndex((x) => x.better === f.better) === i).reverse();

  /** Mencatat satu jawaban. */
  function record(learn, ex, ok) {
    const direct = !!ex.word || ex.kind === "match";
    // Salah satu kalimat tidak berarti semua katanya lupa: kalimatnya yang dicatat.
    (ex.refs || []).forEach((r) => { if (direct || (ok && learn.words[r])) markWord(learn, r, ok); });
    if (ex.sid) { learn.mistakes = learn.mistakes.filter((m) => m !== ex.sid); if (!ok) learn.mistakes = [...learn.mistakes, ex.sid].slice(-60); }
    if (ex.fixKey && ok) learn.fixed[ex.fixKey] = (learn.fixed[ex.fixKey] || 0) + 1;
    if (ok && ex.kind === "speak") { count(learn, "speak"); count(learn, "voice"); learn.totals.speak += 1; }
    if (ok && /^(hear|type$|num|pair)/.test(ex.kind)) { count(learn, "listen"); learn.totals.listen += 1; }
  }

  // ---------- Nyawa ----------
  const HEART_MS = 20 * 60e3;
  const FULL = 5;
  function hearts(learn, now = Date.now()) {
    if (learn.hearts < FULL && learn.heartsAt) {
      const back = Math.floor((now - learn.heartsAt) / HEART_MS);
      if (back > 0) { learn.hearts = Math.min(FULL, learn.hearts + back); learn.heartsAt += back * HEART_MS; }
    }
    return learn.hearts;
  }
  function loseHeart(learn, now = Date.now()) { hearts(learn, now); if (learn.hearts === FULL) learn.heartsAt = now; learn.hearts = Math.max(0, learn.hearts - 1); return learn.hearts; }

  // ---------- Pelajaran dasar ----------
  const TALK_DAY = { u1: 1, u2: 2, u3: 6, u4: 3, u5: 7, u6: 12, u7: 13, u8: 4, u9: 8, u10: 9, u11: 16, u12: 27 };
  function nodesOf(unit) {
    const st = storyByUnit[unit.id];
    const L = (l) => ({ type: "lesson", id: l.id, lesson: l, title: l.title });
    const [a, b, c, d] = unit.lessons;
    return [L(a), L(b), { type: "story", id: st.id, story: st, title: st.title }, L(c), L(d),
      { type: "talk", id: `t-${unit.id}`, day: TALK_DAY[unit.id], title: "Ngobrol dengan Alex tentang ini", side: true },
      { type: "exam", id: `e-${unit.id}`, unit, title: "Ujian unit ini" }];
  }
  function levelOf(learn, n, campDone) {
    if (n.type === "lesson") return Math.min(2, learn.done[n.id] || 0);
    if (n.type === "story") return learn.stories[n.id] ? 1 : 0;
    if (n.type === "talk") return campDone.includes(n.day) ? 1 : 0;
    return learn.exams[n.unit.id] ? 1 : 0;
  }
  /** Semua pelajaran terbuka. Yang disarankan: yang belum selesai sesudah pelajaran terakhir yang dikerjakan. */
  function map(learn, campDone = []) {
    const units = COURSE_.map((unit) => ({ unit, passed: !!learn.exams[unit.id], nodes: nodesOf(unit).map((n) => ({ ...n, level: levelOf(learn, n, campDone), current: false })) }));
    const line = units.flatMap((u) => u.nodes).filter((n) => !n.side);
    const last = line.reduce((k, n, i) => (n.level ? i : k), -1);
    const current = line.slice(last + 1).find((n) => !n.level) || line.find((n) => !n.level) || null;
    if (current) current.current = true;
    return { units, current };
  }
  function passExam(learn, unitId) { learn.exams[unitId] = learn.exams[unitId] || dayKey(); }

  // ---------- Tugas harian ----------
  const REWARD = 20;
  /** Lima tugas tetap setiap hari: verb, listening, structure, reading, speaking. Paket TOEFL 50 soal dihitung terpisah (listenp, structp, readp), jadi tidak menggantikan soal hariannya. */
  function quests(learn, k = dayKey()) {
    const d = learn.days[k] || {};
    const verbLeft = Object.keys(learn.vocab).length < VERB_LIST.length || d.vocab;
    const list = [verbLeft ? ["verb", "vocab", learn.vocabGoal, `${learn.vocabGoal} verb baru`] : null, ["listening", "listenq", DAILY.listen, `${DAILY.listen} soal listening`], ["structure", "structq", DAILY.struct, `${DAILY.struct} soal structure`], ["reading", "readq", DAILY.read, `${DAILY.read} soal reading`], ["speaking", "speakq", DAILY.speak, `${DAILY.speak} soal speaking`]].filter(Boolean);
    return list.map(([g, field, need, text]) => {
      const have = Math.min(need, Math.max(0, (d[field] || 0) - (d[field.replace(/q$/, "p")] || 0) * /q$/.test(field)));
      return { id: `${k}-${g}`, kind: g, text, need, have, done: have >= need, claimed: !!learn.claimed[`${k}-${g}`] };
    });
  }
  /** Menandai tugas yang baru selesai. Semua selesai: dapat satu pelindung streak, paling banyak dua. */
  function claim(learn, k = dayKey()) {
    const fresh = quests(learn, k).filter((q) => q.done && !q.claimed);
    fresh.forEach((q) => { learn.claimed[q.id] = 1; });
    let shield = false;
    if (quests(learn, k).every((q) => q.claimed) && !learn.claimed[`${k}-all`]) { learn.claimed[`${k}-all`] = 1; if (learn.freezes < 2) { learn.freezes += 1; shield = true; } }
    Object.keys(learn.claimed).filter((x) => x.slice(0, 10) < shift(k, -3)).forEach((x) => delete learn.claimed[x]);
    return { fresh, xp: fresh.length * REWARD, shield };
  }

  // ---------- Pencapaian ----------
  const strong = (learn) => Object.values(learn.words).filter((w) => w.s >= 4).length;
  const BADGES = [
    { id: "api", name: "Belajar berturut-turut", unit: "hari", tiers: [3, 7, 14, 30, 100], value: (l) => Math.max(l.best, streak(l)) },
    { id: "kata", name: "Verb dipelajari", unit: "verb", tiers: [30, 150, 450, 900], value: (l) => Object.keys(l.vocab).length },
    { id: "ingat", name: "Kata yang sudah melekat", unit: "kata", tiers: [20, 100, 300, 900], value: strong },
    { id: "telinga", name: "Soal listening benar", unit: "soal", tiers: [25, 100, 300, 1000], value: (l) => l.totals.listen },
    { id: "susunan", name: "Soal structure benar", unit: "soal", tiers: [25, 100, 300, 1000], value: (l) => l.totals.struct },
    { id: "baca", name: "Soal reading benar", unit: "soal", tiers: [25, 100, 300, 1000], value: (l) => l.totals.read },
    { id: "santai", name: "Bacaan selesai dibaca", unit: "bacaan", tiers: [3, 10, 20, 40], value: (l) => Object.keys(l.baca).length },
    { id: "mulut", name: "Kalimat diucapkan", unit: "kalimat", tiers: [10, 50, 200, 500], value: (l) => l.totals.speak },
    { id: "rajin", name: "Pelajaran dasar", unit: "pelajaran", tiers: [1, 10, 24, 48], value: (l) => LESSONS.filter((x) => l.done[x.id]).length }
  ];
  function badges(learn) {
    return BADGES.map((b) => {
      const v = b.value(learn);
      const tier = b.tiers.filter((t) => v >= t).length;
      const next = b.tiers[tier] || b.tiers[b.tiers.length - 1];
      return { id: b.id, name: b.name, unit: b.unit, tier, max: b.tiers.length, value: v, next, reached: b.tiers[tier - 1] || 0 };
    });
  }
  function newBadges(learn) {
    const out = badges(learn).filter((b) => b.tier > (learn.badges[b.id] || 0));
    out.forEach((b) => { learn.badges[b.id] = b.tier; });
    return out;
  }

  return {
    COURSE: COURSE_, STORIES: STORIES_, VOCAB: VOCAB_, VERBS: VERBS_, LESSONS, ALL_WORDS, BASIC, VERB_LIST, lessonById, unitById, wordByEn, sentById, storyByUnit,
    fill, shuffle, words, numWords, digitsToWords, variants, gradeText, marks, tilesOf, typo,
    forms, usedForm, v23, clash, isIrregular,
    builder, makeLesson, makeExam, makeReview, makeVerbs, makeVerbTest, makeVocab, makeDictation, makeStoryDrill, makePairs, makeNumbers, numberSays, gradeNumber,
    vocabToday, setVocabGoal, moreVocab, learnVocab, GOALS, basicTheme, learnBasic,
    BANK, SKILLS, SETS, GROUP, QCOUNT, qCount, prepGroups, inkSize, itpScore, itpTotal, HALF, halfOf, setStat, saveAnswers, saveTest, PACKS, nextPack, packsDone, packReview, packWrong, packSign, packSame, missGroups, missCount, drillToday, moreDrill, DAILY, findWord, askedAt,
    READS, READ_WORDS, LEVELS, readById, readMarks, nextRead, finishRead, readSpeed, keepWord, dropWord,
    blank, withDefaults, dayKey, shift, count, streak, rollStreak, markWord, dueWords, pendingFixes, record, strong,
    hearts, loseHeart, FULL, HEART_MS, map, passExam, quests, claim, REWARD, badges, newBadges
  };
})();

if (typeof module !== "undefined") module.exports = LearnCore;
