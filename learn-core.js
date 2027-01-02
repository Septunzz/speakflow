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
  const JALUR_ = node ? require("./jalur.js") : JALUR;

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
  // Seperti di TOEFL, soal bacaan harian berurutan menurut letak jawabannya, dan gagasan utama paling depan. Nomor soalnya tidak berubah, jadi kemajuan lama tetap cocok.
  BANK.read.groups.forEach((g) => { const spot = (q) => (q.type === "ide" ? -1 : q.type === "letak" ? 99 : q.type === "kecuali" ? Math.max(...q.at) : q.at[0]); g.qs.sort((a, b) => spot(a) - spot(b)); });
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
  /** Kapan sebuah soal keluar lagi di soal harian (learn.ulang: { idSoal: tanggal }). Salah: besoknya. Benar sesudah pernah salah: tiga hari lagi, sekali saja. Benar lagi waktu itu: selesai. */
  function comeBack(learn, q, ok, today) {
    if (!ok) learn.ulang[q] = shift(today, 1);
    else if (learn.ans[q] === 0) learn.ulang[q] = shift(today, 3);
    else if (learn.ulang[q] <= today) delete learn.ulang[q];
  }
  /** Nomor urut jawaban yang dinilai untuk penguasaan materi (learn.urut): harinya, lalu ke berapa di hari itu. */
  const dayNo = (k) => { const [y, m, d] = String(k).slice(0, 10).split("-").map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5) * 10000; };
  function nextTurn(learn, today) { const from = dayNo(today); return Object.values(learn.urut).reduce((most, x) => (x >= from && x < from + 9999 && x > most ? x : most), from) + 1; }
  /** answers: { idSoal: benar atau salah }. Disimpan setiap satu rekaman atau bacaan selesai, jadi latihan boleh dicicil. */
  function saveAnswers(learn, answers, today = dayKey()) {
    const ids = Object.keys(answers).filter(skillOf);
    // Soal paket yang dilatih lagi: yang sudah benar tidak diminta lagi, tetapi nilai simulasinya tetap
    Object.keys(answers).filter((q) => !skillOf(q)).forEach((q) => {
      const r = learn.toefl[(/^[rs]?itp\d+/.exec(q) || [])[0]];
      if (!r) return;
      if (answers[q]) r.fixed = { ...r.fixed, [q]: 1 };
      else if (r.fixed) delete r.fixed[q];
    });
    ids.forEach((q) => {
      const k = skillOf(q), g = q.slice(0, q.lastIndexOf("."));
      if (k === "struct" && !(q in learn.ans)) { learn.awal[q] = answers[q] ? 1 : 0; learn.urut[q] = nextTurn(learn, today); } // jawaban pertama, untuk menilai penguasaan materi
      else if (k === "struct" && learn.seen[g] && learn.seen[g] <= shift(today, -MASTER.gap) && !stock(learn, topicOf(q.split(/\d*-/)[0])).length) { learn.lagi[q] = `${today} ${answers[q] ? 1 : 0}`; learn.urut[q] = nextTurn(learn, today); } // soal barunya habis: ulangan yang jaraknya cukup lama ikut dinilai
      comeBack(learn, q, !!answers[q], today);
      learn.ans[q] = answers[q] ? 1 : 0;
      learn.seen[g] = today;
      count(learn, `${k}q`, 1, today);
      count(learn, `${k}r`, answers[q] ? 1 : 0, today); // untuk ketepatan per minggu
      if (answers[q]) { count(learn, k, 1, today); learn.totals[k] += 1; }
      const d = learn.drill;
      if (!d || d.date !== today || d.did.includes(g)) return;
      if (GROUP[g].qs.length > 1) { // bacaan disimpan per soal: selesai kalau semua soalnya sudah dijawab hari ini
        const part = d.part || (d.part = {});
        part[g] = [...new Set([...(part[g] || []), q])];
        const planned = k === "read" && d.readIds && d.readIds[g];
        if (planned ? !planned.every((id) => part[g].includes(id)) : part[g].length < GROUP[g].qs.length) return;
        delete part[g];
      }
      d.did.push(g);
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
      count(learn, `${itp.skill}q`, n, today); count(learn, `${itp.skill}p`, n, today); count(learn, `${itp.skill}r`, right, today); count(learn, itp.skill, right, today); learn.totals[itp.skill] += right;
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
    const available = PACKS.filter(n => !reserved(learn, n));
    return available.find(n => !r(n) && !learn.pernahITP[ITP_.idOf(skill, n)]) ||
      available.find(n => !r(n)) || available.sort((a,b) => r(a).last / r(a).of - r(b).last / r(b).of)[0] || null;
  }
  const packsDone = (learn, skill) => PACKS.filter((n) => learn.toefl[ITP_.idOf(skill, n)]).length;
  /** Perkiraan skor total ITP (310 sampai 677) kalau ketiga bagian paket itu sudah dikerjakan. */
  function itpTotal(learn, n) {
    const all = SKILLS.map((k) => { const r = learn.toefl[ITP_.idOf(k, n)]; return r && itpScore(r.last, k, r.of).score; });
    return all.every(Boolean) ? Math.round((all.reduce((a, b) => a + b, 0) * 10) / 3) : null;
  }
  // Simulasi penuh: listening, structure 40 soal, lalu reading dari satu paket, berurutan seperti di hari ujian. learn.penuh = { n, step, parts }, parts: hasil { last, of } tiap bagian yang sudah selesai.
  // Yang belum selesai disimpan di learn.fullAt, terpisah dari latihan paket, supaya jawabannya tidak pernah tercampur.
  const triesOf = (learn, n, step) => (learn.toefl[ITP_.idOf(SKILLS[step], n)] || {}).n || 0;
  const halfIn = (learn, n, k) => { const a = learn[HALF[k]]; return !!a && a.left > 0 && a.id === ITP_.idOf(k, n); };
  // Paket cadangan tidak muncul sebagai latihan bagian. Status mengikuti data profil yang tersedia.
  function notePackStart(l, id, full = false, at = Date.now()) {
    const w = ITP_.where(id);
    if (!w) return;
    if (!full && l.penuh?.n === w.n) l.penuh.fresh = false;
    l.pernahITP[id] = { at, full };
  }
  const untouched = (l, n) => PACKS.includes(n) && !l.fullLog.some(r => r.n === n) &&
    SKILLS.every(k => !l.toefl[ITP_.idOf(k,n)] && !l.pernahITP[ITP_.idOf(k,n)] && !halfIn(l,n,k));
  function reserved(l, n) {
    if (l.penuh?.n === n) return l.penuh.step < 3 && l.penuh.reserved === true;
    return l.cadangan[n]?.held === true && untouched(l,n);
  }
  function reservePacks(l, count, at = Date.now()) {
    if (!Number.isInteger(count) || count < 0 || count > 3) return [];
    const free = PACKS.filter(n => l.penuh?.n !== n && untouched(l,n)).reverse();
    const held = free.slice(0, count);
    for (const n of free) {
      if (held.includes(n) !== (l.cadangan[n]?.held === true)) l.cadangan[n] = { at, held: held.includes(n) };
    }
    return held;
  }
  /** Paket untuk simulasi penuh berikutnya: yang ketiga bagiannya belum pernah dibuka, lalu yang paling sedikit dikerjakan. Yang sedang dilatih setengah jalan dianggap sudah dibuka. */
  const fullPack = (l) => PACKS.find(n => reserved(l, n)) || PACKS.find(n => untouched(l, n)) || [...PACKS].sort((a,b) => {
    const c = n => SKILLS.reduce((s,k,i) => s + triesOf(l,n,i) + (halfIn(l,n,k) || l.pernahITP[ITP_.idOf(k,n)] ? 1 : 0), 0);
    return c(a) - c(b) || a - b;
  })[0];
  // Satu percobaan adalah satu rangkaian 50/40/50. Latihan bagian terpisah
  // tetap tersimpan di toefl dan tidak mengubah hasil rangkaian yang sudah selesai.
  const fullSizes = [50, ITP_.REAL.of, 50];
  const validFullParts = (parts) => Array.isArray(parts) && parts.length === SKILLS.length &&
    fullSizes.every((of, i) => parts[i]?.of === of && Number.isInteger(parts[i].last) && parts[i].last >= 0 && parts[i].last <= of);
  function fullHistory(rows) {
    const attempts = new Map();
    for (const r of Array.isArray(rows) ? rows : []) {
      if (!r || !PACKS.includes(r.n) || !Number.isSafeInteger(r.started) || !Number.isSafeInteger(r.at) ||
          r.at < 0 || r.at > 8640000000000000 || !validFullParts(r.parts)) continue;
      const key = `${r.n}/${r.started}`;
      if (!attempts.has(key) || attempts.get(key).at < r.at) attempts.set(key, r);
    }
    return [...attempts.values()].sort((a, b) => a.at - b.at || a.started - b.started);
  }
  function fullStart(learn, n = fullPack(learn), now = Date.now()) {
    learn.fullAt = null;
    const fresh = untouched(learn, n), locked = reserved(learn, n);
    const started = learn.fullLog.reduce((t, r) => Math.max(t, r.started + 1), now);
    return (learn.penuh = { n, step: 0, parts: [], fresh, started, ...(locked && {reserved:true}) });
  }
  /** Satu bagian simulasi penuh selesai dengan hasil { last, of }. */
  function fullDone(learn, { last, of, left, said }, now = Date.now()) {
    const p = learn.penuh;
    if (!p || p.step >= SKILLS.length) return;
    learn.fullAt = null;
    const result = { last, of };
    if (Number.isInteger(left) && left >= 0 && left <= 3300) result.left = left;
    if (typeof said === "string" && said.length === of && /^[-0-3]+$/.test(said)) result.blank = said.split("-").length - 1;
    const parts = [...p.parts, result];
    learn.penuh = { ...p, step: p.step + 1, parts };
    if (!validFullParts(parts)) return;
    // Jika ada bagian paket yang dilatih di sela ujian, jangan jadikan
    // hasil ini acuan untuk membandingkan dua paket yang masih baru.
    const fresh = typeof p.fresh !== "boolean" ? null :
      p.fresh && SKILLS.every((k, i) => triesOf(learn, p.n, i) <= 1 && !halfIn(learn, p.n, k));
    const row = { n: p.n, started: p.started ?? now, at: now, fresh, parts: parts.map(r => ({ ...r })) };
    learn.fullLog = fullHistory([...learn.fullLog, row]);
  }
  /** Hanya satu hasil pertama per paket yang dipakai untuk perbandingan. */
  function fullTrend(learn) {
    const seen = new Set(), first = [];
    for (const r of learn.fullLog) {
      if (r.fresh === true && !seen.has(r.n)) first.push(r);
      seen.add(r.n);
    }
    const last = first[first.length - 1], prev = first[first.length - 2];
    const change = prev ? last.parts.map((p, i) => p.last - prev.parts[i].last) : null;
    return { count: first.length, last, prev, change };
  }
  /** Hasil simulasi penuh: tiap bagian, dan perkiraan skor totalnya. */
  function fullResult(learn, attempt = learn.penuh) { const { n, parts } = attempt, s = parts.map((r, i) => itpScore(r.last, SKILLS[i], r.of).score); return { n, parts, total: Math.round((s.reduce((a, b) => a + b, 0) * 10) / 3) }; }
  /** Bagian yang sekarang harus dikerjakan, atau null kalau tidak ada yang berjalan. skill null: ketiganya sudah selesai. */
  function fullNow(learn) {
    const p = learn.penuh;
    return p && PACKS.includes(p.n) && [0, 1, 2, 3].includes(p.step) && Array.isArray(p.parts) && p.parts.length === p.step ? { n: p.n, step: p.step, skill: SKILLS[p.step] || null } : null;
  }
  /** Simulasi penuh dari versi 31 Desember 2026 pagi: hasilnya belum dicatat sendiri, dan yang setengah jalan masih satu tempat dengan latihan paket. */
  function oldFull(out) {
    const p = out.penuh, res = (i) => out.toefl[ITP_.idOf(SKILLS[i], p.n)];
    if (!p || p.parts || !PACKS.includes(p.n) || ![0, 1, 2].includes(p.step)) return;
    let step = p.step;
    if (triesOf(out, p.n, step) > p.had) step += 1;
    const parts = SKILLS.slice(0, step).map((_, i) => res(i));
    if (parts.some((r) => !r)) { out.penuh = null; return; }
    out.penuh = { n: p.n, step, parts: parts.map(({ last, of }) => ({ last, of })) };
    const k = SKILLS[step], a = k && out[HALF[k]];
    if (a && a.id === ITP_.idOf(k, p.n) && a.of === (k === "struct" ? ITP_.REAL.of : a.of)) { out.fullAt = a; out[HALF[k]] = null; }
  }
  /** Tempat simpan simulasi yang belum selesai, masing-masing satu. Structure dan reading menyimpan sisa detiknya di left, listening menyimpan sisa soalnya. */
  const HALF = { listen: "listenAt", struct: "structAt", read: "simAt" };
  const halfOf = (test) => `${HALF[test.skill]}${test.book ? "Book" : ""}`; // soal dari buku punya tempatnya sendiri, supaya paket ITP yang belum selesai tidak tertimpa
  const hash = (s) => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h.toString(36); };
  const askSign = (q) => hash([q.q, q.right, ...q.wrong].join("|"));
  const asksOf = (g) => g.qs.map((q) => [q.q, q.right, ...q.wrong].join("|"));
  /** Tanda isi paket: rekaman atau bacaannya, soalnya, dan pilihannya. Kalau salah satunya diperbarui, hasil lama tidak dipasangkan ke isi yang baru. */
  const packSign = (test) => `2.${hash(test.groups.map((g) => [...g.lines.map((l) => l.en), ...asksOf(g)].join("|")).join("|"))}`;
  /** Tanda dari versi sebelumnya, yang belum menghitung rekaman dan bacaannya. Tetap diterima supaya hasil lama masih bisa dibuka. */
  const oldSign = (test) => hash(test.groups.flatMap(asksOf).join("|"));
  const packFits = (test, v) => !!v && (v === packSign(test) || v === oldSign(test));
  /** Paket dengan urutan soal seperti waktu hasil bertanda v itu disimpan. */
  const asSaved = (test, v) => { const old = test.was && v && !packFits(test, v) && { ...test, groups: test.was }; return old && packFits(old, v) ? old : test; };
  // Rekonstruksi untuk melihat hasil sebelum revisi Januari. Jangan gunakan
  // jawaban lama untuk menilai kalimat atau pengecoh yang sudah diganti.
  function savedStructure(test, v) {
    if (test.skill !== "struct" || !v) return null;
    const same = asSaved(test, v);
    if (packFits(same, v)) return same;
    const revision = {
      sitp2: ["a.15", 1, "salty so that very few", "Pola yang diuji adalah so + kata sifat + that. Pilihan lama dengan so that bisa ditafsirkan sebagai akibat dan sudah diganti."],
      sitp6: ["b.18", "lb", "The first [public] library in Philadelphia, from which members could borrow books, [was started] by Benjamin Franklin [and] his [fellow friends].", "D", "friends", "Kunci lama menilai gaya bahasa. Fellow friends kurang alami, tetapi tata bahasanya tidak cukup kuat untuk menjadi dasar penilaian."],
      sitp11: ["a.10", 0, "to produce paper", "For producing paper paling sejajar dengan dua kegiatan sebelumnya. Pengecoh lama memakai infinitif yang juga bisa menyatakan tujuan."],
      sitp25: ["a.6", 1, "training to find people", "Trained berarti dilatih. Training juga dapat berarti sedang berlatih. Kalimat versi baru menghindari dua tafsir tersebut."],
      sitp28: ["b.8", "pl", "The company, started in a [small] garage by two friends [from] school, makes chairs, tables, and [it also makes] beds from [recycled] wood.", "C", "-", "Versi lama menguji daftar tiga benda. Kalimat yang baru memakai including untuk memperjelas batas daftar."],
    }[test.id];
    if (!revision || !test.was) return null;
    const [suffix, ...args] = revision, id = test.id + suffix;
    const prior = (q) => {
      if (q.id !== id) return q;
      const why = "Soal arsip. " + args.at(-1);
      if (q.cut) return STRUCT_.mark(id, [...args.slice(0, -1), why]);
      const wrong = [...q.wrong];
      wrong[args[0]] = args[1];
      return { ...q, wrong, why };
    };
    const restore = (groups) => groups.map(g => ({ ...g, qs: g.qs.map(prior) }));
    const old = asSaved({ ...test, groups: restore(test.groups), was: restore(test.was), revised: id }, v);
    return packFits(old, v) ? old : null;
  }
  function resumeStructure(test, a) {
    if (!a || a.id !== test.id || !(a.left > 0) || ![40, 50].includes(a.of) ||
        typeof a.said !== "string" || a.said.length !== a.of || !/^[-0-3]+$/.test(a.said)) return null;
    const prior = savedStructure(test, a.v);
    if (!prior || !prior.revised) return null;
    const list = t => ITP_.asked(t, a.of).flatMap(g => g.qs);
    const before = list(prior), after = list(test);
    if (before.length !== a.of || after.length !== a.of || after.some((q, i) =>
        q.id !== before[i].id || (q.id !== prior.revised && askSign(q) !== askSign(before[i])))) return null;
    const i = after.findIndex(q => q.id === prior.revised);
    if (i < 0) return { ...a, v: packSign(test) };
    const said = a.said.slice(0, i) + "-" + a.said.slice(i + 1);
    const ragu = [...new Set([...(Array.isArray(a.ragu) ? a.ragu : []), i])];
    return { ...a, v: packSign(test), said, ragu, updatedNo: i + 1 };
  }
  // Nomor soal dan pilihan lama hanya sah dengan naskah yang persis cocok.
  function savedReading(test, v, texts) {
    if (test.skill !== "read" || !v) return null;
    if (packFits(test, v)) return test;
    const text = texts && texts[test.id];
    if (!text) return null;
    const prior = { ...test, groups: READING_.parse(`${test.id}a`, "akademik", text) };
    return packFits(prior, v) ? prior : null;
  }
  /** Hasil yang disimpan masih cocok dengan soalnya. Hasil lama yang belum bertanda hanya dipercaya untuk listening, karena soal reading sudah diganti. */
  const packSame = (learn, test) => { const r = learn.toefl[test.id]; return !!r && (r.v ? packFits(asSaved(test, r.v), r.v) : ITP_.where(test.id).skill === "listen"); };
  /** Jawaban terakhir sebuah paket untuk dibahas lagi: { q, g, ok, said }. Hasil lama yang belum menyimpan pilihannya dibaca dari jawaban per soal. */
  function packReview(learn, test) {
    const r = learn.toefl[test.id];
    if (!r) return [];
    test = asSaved(test, r.v);
    const all = ITP_.asked(test, r.of).flatMap((g) => g.qs.map((q) => ({ g, q })));
    const known = r.said && r.said.length === all.length;
    return all.map(({ g, q }, i) => {
      const c = known ? r.said[i] : null;
      if (!known) return { g, q, ok: learn.ans[q.id] !== 0, said: null };
      return { g, q, ok: c === "0", said: c === "0" ? q.right : c === "-" ? "" : q.wrong[+c - 1] };
    });
  }
  const packWrong = (learn, test) => { const done = (learn.toefl[test.id] || {}).fixed || {}, bad = new Set(packReview(learn, test).filter((x) => !x.ok && !done[x.q.id]).map((x) => x.q.id)); return test.groups.map((g) => ({ ...g, qs: g.qs.filter((q) => bad.has(q.id)) })).filter((g) => g.qs.length); };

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
  /** Ketepatan per jenis soal, dari jawaban terakhir tiap soal dan dari paket 50 soal: { jenis: [benar, jumlah] }. */
  function kindStats(learn, skill) {
    const out = {}, add = (k, ok, n) => { const x = out[k] = out[k] || [0, 0]; x[0] += ok; x[1] += n; };
    BANK[skill].groups.forEach((g) => g.qs.forEach((q) => { if (q.id in learn.ans) add(skill === "listen" ? g.kind : q.type, learn.ans[q.id], 1); }));
    Object.entries(learn.toefl).forEach(([id, r]) => { const w = ITP_.where(id); if (w && w.skill === skill && r.kinds) Object.entries(r.kinds).forEach(([k, [ok, n]]) => add(k, ok, n)); });
    return out;
  }
  /** Error analysis di paket dan pilihan ganda harian yang menguji hal yang sama. */
  const SAME = { pl: "paralel", bd: "banding", hb: "sambung", ti: "toing", vb: "verb", ur: "susun" };
  /** Ketepatan tujuh hari per minggu, minggu ini dulu: [{ listen: [benar, jumlah], ... }]. */
  const weekStats = (learn, weeks = 4, today = dayKey()) => Array.from({ length: weeks }, (_, w) => Object.fromEntries(SKILLS.map((k) => [k, Array.from({ length: 7 }, (_, i) => learn.days[shift(today, -7 * w - i)] || {}).reduce(([a, b], d) => (`${k}r` in d ? [a + d[`${k}r`], b + d[`${k}q`]] : [a, b]), [0, 0])])));
  /** Materi yang lemah mendapat tiga soal lebih banyak, diambil satu-satu dari materi yang paling kuat. Materi yang jatahnya satu soal tidak dikurangi, jadi semuanya tetap keluar setiap hari. */
  function weigh(learn, skill) {
    const stat = kindStats(learn, skill), rate = (k) => { const [ok, n] = [k, ...Object.keys(SAME).filter((x) => SAME[x] === k)].reduce((s, x) => (stat[x] ? [s[0] + stat[x][0], s[1] + stat[x][1]] : s), [0, 0]); return n >= 6 ? ok / n : null; };
    const plan = RECIPE[skill].map(([kinds, n]) => ({ kinds, n, k: kinds[0], base: n }));
    const fresh = (x) => BANK[skill].groups.filter((g) => g.kind === x.k && !g.qs.every((q) => q.id in learn.ans)).length;
    const low = plan.filter((x) => rate(x.k) !== null && rate(x.k) < 0.7 && fresh(x) >= x.n + 3).sort((a, b) => rate(a.k) - rate(b.k)).slice(0, 2);
    if (low.length) [low[0], low[0], low[1] || low[0]].forEach((to) => {
      const from = plan.filter((x) => !low.includes(x) && x.n === x.base && x.n > 1).sort((a, b) => (rate(b.k) ?? 0.75) - (rate(a.k) ?? 0.75) || b.n - a.n)[0];
      if (from) { from.n -= 1; to.n += 1; }
    });
    return { plan, more: low.filter((x) => x.n > x.base).map((x) => x.k) };
  }
  /** Soal yang sudah waktunya keluar lagi. Listening dan structure: 5 soal, atau 8 kalau sudah menumpuk: yang terakhir salah dulu, dan paling banyak dua untuk memastikan yang sudah dibetulkan. */
  function backAgain(learn, skill, today, skip) {
    const mine = new Set(RECIPE[skill].flatMap(([kinds]) => kinds));
    const all = BANK[skill].groups.filter((g) => mine.has(g.kind) && !g.from && !skip.includes(g.id) && g.qs.some((q) => q.id in learn.ans));
    const wrong = (g) => g.qs.filter((q) => learn.ans[q.id] === 0).length;
    const seen = (g) => learn.seen[g.id] || "";
    const due = all.filter((g) => g.qs.some((q) => (q.id in learn.ulang ? learn.ulang[q.id] <= today : learn.ans[q.id] === 0 && seen(g) < today)));
    const bad = due.filter(wrong).sort((a, b) => seen(b).localeCompare(seen(a))), sure = due.filter((g) => !wrong(g)).sort((a, b) => seen(a).localeCompare(seen(b)));
    const most = due.length > 15 ? 8 : 5, first = bad.slice(0, most - Math.min(2, sure.length));
    return [...first, ...sure.slice(0, most - first.length)].map((g) => g.id);
  }
  /** Soal yang waktunya keluar lagi, lalu yang belum pernah dikerjakan. Kalau yang baru sudah habis: yang banyak salahnya, lalu yang paling lama tidak disentuh. have: soal yang sudah ada di paket hari ini, jadi hanya kekurangannya yang diambil. */
  function pickDrill(learn, skill, today, skip = [], have = []) {
    const { plan, more } = have.length ? { plan: RECIPE[skill].map(([kinds, n]) => ({ kinds, n, k: kinds[0] })), more: [] } : weigh(learn, skill);
    const back = have.length ? [] : backAgain(learn, skill, today, skip);
    back.forEach((id) => { const own = plan.find((x) => x.kinds.includes(GROUP[id].kind)); (own.n > 1 ? own : [...plan].sort((a, b) => b.n - a.n)[0]).n -= 1; });
    const note = learn.drill;
    note.back = { ...note.back, [skill]: [...((note.back || {})[skill] || []), ...back] };
    if (!have.length) note.more = { ...note.more, [skill]: more };
    skip = [...skip, ...back];
    const ids = plan.flatMap(({ kinds, n: all1 }) => {
      const n = Math.max(0, all1 - have.filter((id) => kinds.includes(GROUP[id].kind)).length);
      const lists = kinds.map((k) => BANK[skill].parts.find((p) => p.id === k).sets.flatMap((s) => s.groups));
      const all = Array.from({ length: Math.max(...lists.map((x) => x.length)) }, (_, i) => lists.map((x) => x[i])).flat().filter((g) => g && !skip.includes(g.id));
      const fresh = all.filter((g) => !g.qs.every((q) => q.id in learn.ans));
      const wrong = (g) => g.qs.filter((q) => !learn.ans[q.id]).length;
      const old = all.filter((g) => !fresh.includes(g)).sort((a, b) => wrong(b) - wrong(a) || (learn.seen[a.id] || "").localeCompare(learn.seen[b.id] || ""));
      return [...fresh, ...old].slice(0, n).map((g) => g.id);
    });
    return mixUp([...ids, ...back]);
  }
  // Reading disimpan per nomor soal. Jawaban salah juga sudah pernah dikerjakan.
  const readPool = BANK.read.groups.filter((g) => !g.from);
  function readBatch(learn, d, limit) {
    const planned = d.readIds, batch = [];
    const day = Math.floor((dayNo(d.date) - dayNo("2026-01-01")) / 10000);
    const rotated = RECIPE.read.flatMap(([[kind]]) => {
      const list = readPool.filter((g) => g.kind === kind);
      const offset = day % list.length;
      return list.slice(offset).concat(list.slice(0, offset));
    });
    const order = rotated.map((g) => {
      const ids = g.qs.map((q) => q.id).filter((id) => !(planned[g.id] || []).includes(id) && (d.reviewRead || !(id in learn.ans)));
      return { g, ids, partial: ids.length < g.qs.length };
    }).filter((x) => x.ids.length);
    // Ganti titik awal setiap hari. Pertahankan pasangan 10 + 5 jika masih ada.
    const age = (x) => learn.seen[x.g.id] || "";
    order.sort((a, b) => d.reviewRead ? age(a).localeCompare(age(b)) : a.partial - b.partial || (a.partial ? age(a).localeCompare(age(b)) : 0));
    while (limit > 0 && order.length) {
      const want = limit >= 10 ? "utuh" : "akademik";
      const oldest = d.reviewRead || order[0].partial;
      const i = order.findIndex((x) => x.partial === order[0].partial && x.g.kind === want && (!oldest || age(x) === age(order[0])));
      const { g, ids } = order.splice(Math.max(0, i), 1)[0];
      batch.push([g.id, ids.slice(0, limit)]);
      limit -= ids.length;
    }
    return batch;
  }
  function addReading(learn, d, limit) {
    for (const [id, ids] of readBatch(learn, d, limit)) {
      // Sisa satu bacaan dapat melintasi batas dua paket tambahan.
      if (d.did.includes(id)) {
        d.did = d.did.filter((x) => x !== id);
        d.part = { ...d.part, [id]: d.readIds[id] || [] };
      }
      if (!d.read.includes(id)) d.read.push(id);
      d.readIds[id] = [...(d.readIds[id] || []), ...ids];
    }
  }
  function planReading(learn, d) {
    const init = !d.readIds;
    if (init) {
      d.readIds = {};
      // Paket lama yang belum dimulai boleh diganti. Pertahankan cicilan hari ini.
      const started = (d.read || []).some((id) => d.did.includes(id) || (d.part || {})[id]?.length);
      d.reviewRead = !started && readPool.every((g) => g.qs.every((q) => q.id in learn.ans));
    }
    // Saat memuat versi lama atau menggabungkan dua perangkat, saring lagi per soal.
    const keep = {};
    for (const id of d.read || []) {
      const g = GROUP[id];
      if (!g || g.from || !BANK.read.qids.has(g.qs[0].id)) continue;
      const part = (d.part || {})[id] || [];
      if (init && !d.did.includes(id) && !part.length && g.qs.some((q) => q.id in learn.ans)) continue;
      const ids = g.qs.map((q) => q.id).filter((q) => (init || (d.readIds[id] || []).includes(q)) &&
        (d.reviewRead || d.did.includes(id) || part.includes(q) || !(q in learn.ans)));
      if (ids.length) keep[id] = ids;
    }
    d.readIds = keep;
    d.read = Object.keys(keep);
    const need = DAILY.read - Object.values(keep).flat().length;
    if (need > 0) addReading(learn, d, need);
  }
  function readingDrill(learn, d) {
    const all = d.read.map((id) => ({ ...GROUP[id], qs: GROUP[id].qs.filter((q) => d.readIds[id].includes(q.id)) }));
    const left = all.filter((g) => !d.did.includes(g.id)).map((g) => {
      const part = (d.part || {})[g.id] || [];
      return { ...g, qs: g.qs.filter((q) => !part.includes(q.id) && (d.reviewRead || !(q.id in learn.ans))) };
    }).filter((g) => g.qs.length);
    const extra = left.length ? 0 : readBatch(learn, d, DAILY.read).reduce((n, [, ids]) => n + ids.length, 0);
    return { all, left, done: !left.length, back: d.reviewRead ? left.length : 0, review: d.reviewRead, extra, more: [] };
  }
  /** Paket hari ini dibuat sekali, supaya susunannya tidak berubah kalau dikerjakan separuh. */
  function drillToday(learn, skill, today = dayKey()) {
    if (!learn.drill || learn.drill.date !== today) learn.drill = { date: today, did: [] };
    const d = learn.drill;
    // Soal yang sudah tidak ada di bank diganti, tanpa mengubah paket yang satunya.
    planReading(learn, d);
    SKILLS.filter((k) => k !== "read").forEach((k) => { if (!d[k] || !d[k].every((id) => GROUP[id])) d[k] = pickDrill(learn, k, today, d.did); else if (d[k].reduce((n, id) => n + GROUP[id].qs.length, 0) < DAILY[k]) d[k].push(...pickDrill(learn, k, today, [...d[k], ...d.did], d[k])); }); // paket dari versi lama yang soalnya kurang ditambah
    if (skill === "read") return readingDrill(learn, d);
    const plan = learn.drill[skill];
    const left = plan.filter((id) => !learn.drill.did.includes(id));
    const back = (d.back || {})[skill] || [];
    return { all: plan.map((id) => GROUP[id]), left: left.map((id) => { const was = (d.part || {})[id]; return was ? { ...GROUP[id], qs: GROUP[id].qs.filter((q) => !was.includes(q.id)) } : GROUP[id]; }), done: !left.length, back: left.filter((id) => back.includes(id)).length, more: (d.more || {})[skill] || [] };
  }
  /** Paket tambahan kalau yang hari ini sudah habis. */
  function moreDrill(learn, skill, today = dayKey()) {
    drillToday(learn, skill, today);
    if (skill === "read") addReading(learn, learn.drill, DAILY.read);
    else learn.drill[skill].push(...pickDrill(learn, skill, today, learn.drill[skill]));
    return drillToday(learn, skill, today).left;
  }

  // Latihan bacaan panjang dari bab. Sisihkan seluruh bacaan yang sudah masuk
  // paket hari ini. Pengulangan soal salah di Progres tetap melalui trainKind.
  function focusRead(learn, kind, today = dayKey()) {
    const skip = new Set(learn.drill?.date === today ? learn.drill.read : []);
    const untouched = (g) => !g.qs.some((q) => q.id in learn.ans);
    const groups = readPool.filter((g) => !skip.has(g.id)).sort((a, b) => untouched(b) - untouched(a));
    let left = 10;
    const out = [];
    for (const g of groups) {
      const qs = g.qs.filter((q) => q.type === kind && !(q.id in learn.ans)).slice(0, left);
      if (qs.length) out.push({ ...g, qs });
      left -= qs.length;
      if (!left) break;
    }
    return out;
  }
  /** Latihan untuk satu jenis soal, paling banyak sepuluh: yang masih salah dulu, lalu yang belum pernah. Reading hanya yang masih salah, supaya bacaan hariannya tidak terpakai. */
  function trainKind(learn, skill, kind) {
    if (skill === "struct") return trainTopic(learn, topicOf(kind));
    const of = (g, q) => (skill === "listen" ? g.kind : q.type) === kind;
    const all = BANK[skill].groups.filter((g) => !g.from), pick = (test) => all.map((g) => ({ ...g, qs: g.qs.filter((q) => of(g, q) && test(q)) })).filter((g) => g.qs.length);
    const out = [];
    [...pick((q) => learn.ans[q.id] === 0), ...(skill === "read" ? [] : pick((q) => !(q.id in learn.ans)))].forEach((g) => { if (!out.length || qCount(out) + g.qs.length <= 10) out.push(g); });
    return out;
  }

  // ---------- Structure per materi ----------
  // Dua puluh materi. Enam di antaranya diuji dalam dua bentuk: pilihan ganda dan cari yang salah.
  const topicOf = (type) => SAME[type] || type;
  const TOPIC_IDS = STRUCT_.MATERI.flatMap(([, ids]) => ids);
  const OF_TOPIC = Object.fromEntries(TOPIC_IDS.map((id) => [id, BANK.struct.groups.filter((g) => !g.from && topicOf(g.kind) === id).map((g) => ({ g, q: g.qs[0] }))]));
  // Dikuasai: 17 dari 20 jawaban terakhir benar (85%), dan tidak ada soal salah yang masih menunggu. Yang dihitung jawaban pertama setiap soal. Kalau semua soal materi itu sudah pernah dijawab, ulangan berjarak minimal 10 hari ikut dihitung, supaya nilainya tidak berhenti.
  const MASTER = { of: 20, need: 17, gap: 10 };
  const stock = (learn, id) => (OF_TOPIC[id] || []).filter(({ q }) => !(q.id in learn.ans));
  /** Penguasaan satu materi. Mengulang soal yang baru saja dikerjakan tidak menaikkannya. */
  function mastery(learn, id, today = dayKey()) {
    const all = OF_TOPIC[id], mine = new Set(all.map((x) => x.q.id));
    const old = all.filter(({ q }) => q.id in learn.ans && !(q.id in learn.awal)).map(({ q }) => (learn.ans[q.id] && !(q.id in learn.ulang) ? 1 : 0)); // dijawab sebelum jawaban pertamanya dicatat
    // Diurutkan dari waktu menjawabnya, bukan dari benar atau salahnya. Catatan lama belum bernomor urut: jawaban pertama dianggap paling awal, dan ulangan memakai tanggalnya.
    const turn = (q) => +learn.urut[q] || (q in learn.lagi ? dayNo(learn.lagi[q]) : 0), marks = [...Object.keys(learn.awal).filter((q) => !(q in learn.lagi)), ...Object.keys(learn.lagi)].filter((q) => mine.has(q));
    const tries = [...old, ...marks.sort((a, b) => turn(a) - turn(b)).map((q) => (q in learn.lagi ? +learn.lagi[q].slice(-1) : learn.awal[q]))], last = tries.slice(-MASTER.of), right = last.reduce((a, b) => a + b, 0);
    const wait = all.filter(({ q }) => learn.ans[q.id] === 0 || q.id in learn.ulang).length;
    const thin = [true, false].some((cut) => { const x = all.filter(({ q }) => !!q.cut === cut); return x.length && x.filter(({ q }) => q.id in learn.ans).length < 5; }); // materi dengan dua bentuk soal harus dicoba dua-duanya
    const fresh = stock(learn, id).length, back = fresh ? "" : shift(all.map(({ g }) => learn.seen[g.id] || today).sort()[0], MASTER.gap); // tanggal ulangan mulai dihitung lagi
    return { id, fresh, back: back > today ? back : "", tried: tries.length, of: last.length, right, wait, all: all.length, state: !tries.length ? "baru" : tries.length < MASTER.of || thin ? "jalan" : right < 14 ? "lemah" : right < MASTER.need ? "cukup" : wait ? "hampir" : "kuasai" };
  }
  /** Materi yang disarankan sekarang: yang paling lemah (hasil paket ikut dihitung), lalu yang sedang berjalan, lalu yang berikutnya dari dasar. */
  function nextTopic(learn, today = dayKey()) {
    const stat = kindStats(learn, "struct");
    const list = TOPIC_IDS.map((id) => {
      const m = mastery(learn, id, today), [ok, n] = m.tried >= 10 ? [m.right, m.of] : Object.keys(stat).filter((k) => topicOf(k) === id).reduce((s, k) => [s[0] + stat[k][0], s[1] + stat[k][1]], [0, 0]);
      return { ...m, rate: n >= 5 ? ok / n : 1, open: !/^(kuasai|hampir)$/.test(m.state) && !m.back }; // yang soalnya habis disimpan dulu sampai ulangannya bisa dihitung
    });
    return list.filter((m) => m.open && m.rate < 0.7).sort((a, b) => a.rate - b.rate)[0] || list.find((m) => m.open && m.state === "jalan") || list.find((m) => m.open) || list.find((m) => m.state === "hampir") || null;
  }
  // ---------- Tes penempatan ----------
  // 40 soal yang belum pernah dibuka: 10 Listening, 20 Structure (satu untuk tiap materi), dan 10 Reading. learn.tempat = { ids, ans, at }, at: hari selesainya.
  const PLACE_LISTEN = ["sinonim", "idiom", "bunyi", "negatif", "setuju", "andai", "kuliah"];
  function placeStart(learn, today = dayKey()) {
    const first = (list) => [...list].sort((a, b) => a.qs.some((q) => q.id in learn.ans) - b.qs.some((q) => q.id in learn.ans) || (learn.seen[a.id] || "").localeCompare(learn.seen[b.id] || ""))[0].id;
    const own = (k) => BANK[k].groups.filter((g) => !g.from);
    const ids = {
      listen: PLACE_LISTEN.map((kind) => first(own("listen").filter((g) => g.kind === kind))),
      struct: TOPIC_IDS.map((id, i) => { const all = OF_TOPIC[id].map((x) => x.g), cut = all.filter((g) => !!g.qs[0].cut === (i % 2 === 1)); return first(cut.length ? cut : all); }),
      read: [first(own("read").filter((g) => g.kind === "utuh"))]
    };
    return (learn.tempat = { ids, ans: {}, from: today, at: "" });
  }
  /** Bagian tes yang harus dikerjakan sekarang dan soalnya yang tersisa, atau null kalau tidak ada yang berjalan. */
  function placeNow(learn) {
    const t = learn.tempat;
    if (!t || t.at || !t.ids) return null;
    for (const skill of SKILLS) {
      const left = (t.ids[skill] || []).map((id) => GROUP[id]).filter(Boolean)
        .map((g) => ({ ...g, qs: g.qs.filter((q) => !(q.id in t.ans)) })).filter((g) => g.qs.length);
      if (left.length) return { skill, left };
    }
    return null;
  }
  /** Jawaban tes: yang dihitung hanya jawaban pertama. */
  function placeSave(learn, answers, today = dayKey()) {
    const t = learn.tempat;
    if (!t || t.at) return;
    Object.entries(answers).forEach(([q, ok]) => { if (!(q in t.ans)) t.ans[q] = ok ? 1 : 0; });
    if (!placeNow(learn)) t.at = today;
  }
  /** Hasil tes: nilai tiap bagian, dan jenis soal yang salah menurut urutan belajar yang disarankan. */
  function placeResult(learn) {
    const t = learn.tempat;
    if (!t || !t.at) return null;
    const parts = SKILLS.map((skill) => {
      const qs = t.ids[skill].flatMap((id) => (GROUP[id] ? GROUP[id].qs.map((q) => ({ g: GROUP[id], q })) : [])).filter(({ q }) => q.id in t.ans), miss = qs.filter(({ q }) => !t.ans[q.id]);
      return { skill, ok: qs.length - miss.length, of: qs.length, miss: [...new Set(miss.map(({ g, q }) => (skill === "read" ? q.type : skill === "struct" ? topicOf(g.kind) : g.kind)))] };
    });
    return { at: t.at, parts, first: [...parts].sort((a, b) => a.ok / a.of - b.ok / b.of)[0].skill };
  }
  const lastSeen = (learn) => (a, b) => (learn.seen[a.g.id] || "").localeCompare(learn.seen[b.g.id] || "");
  /** Sepuluh soal satu materi: paling banyak empat yang masih salah, lalu soal baru dari kedua bentuknya bergantian. */
  function trainTopic(learn, id, size = 10) {
    const all = OF_TOPIC[id] || [], wrong = all.filter(({ q }) => learn.ans[q.id] === 0).sort(lastSeen(learn)), fresh = all.filter(({ q }) => !(q.id in learn.ans));
    const [a, b] = [false, true].map((cut) => fresh.filter(({ q }) => !!q.cut === cut)), mixed = Array.from({ length: Math.max(a.length, b.length) }, (_, i) => [a[i], b[i]]).flat().filter(Boolean);
    const rest = all.filter(({ q }) => learn.ans[q.id] === 1).sort(lastSeen(learn));
    // Sesudah yang pernah salah, soalnya dikelompokkan menurut pola, supaya pola yang sama berturut-turut
    const first = wrong.slice(0, 4), more = [...mixed, ...wrong.slice(4), ...rest].slice(0, size - first.length);
    return [...first, ...more.sort((x, y) => URUT[x.q.id] - URUT[y.q.id])].map((x) => x.g);
  }
  /** Soal baru yang menguji hal yang sama, untuk ditanyakan sesudah salah. */
  const bedah = id => JALUR_.bedah[JALUR_.bedahId[id]];
  const sepola = (a, b) => !!JALUR_.polaHarian[a] && JALUR_.polaHarian[a] === JALUR_.polaHarian[b];
  const pilihUlang = (choices, prev) => choices.find(q => prev && sepola(prev.id, q.id)) || choices[0] || null;
  const twin = (learn, q, used) => pilihUlang((OF_TOPIC[topicOf(q.type)] || []).map(y => y.q).filter(y => y.type === q.type && !(y.id in learn.ans) && !used.includes(y.id)), q);

  // Cari bagian yang salah: sepuluh soal sehari. Jenis yang sering keluar di ujian dan yang masih lemah mendapat lebih banyak.
  const SALAH = { need: 10, weight: { kt: 5, sv: 3, vb: 3, gt: 3, jm: 2, bd: 2, pr: 2, pl: 2, hb: 2, ti: 1, ur: 1, jl: 1, lb: 1, ar: 1 } };
  const MARKED = BANK.struct.groups.filter((g) => !g.from && g.qs[0].cut);
  function pickSalah(learn, today, skip = [], size = SALAH.need) {
    const free = MARKED.filter((g) => !skip.includes(g.id)), id = (g) => g.qs[0].id, stat = {}, tries = Object.keys(learn.awal), add = (k, ok, n) => { const x = stat[k] = stat[k] || [0, 0]; x[0] += ok; x[1] += n; };
    // Kelemahan dilihat dari 15 jawaban pertama yang terakhir dan dari paket, bukan dari soal yang sudah diulang
    Object.keys(SALAH.weight).forEach((k) => tries.filter((q) => q.startsWith(`${k}-`)).slice(-15).forEach((q) => add(k, learn.awal[q], 1)));
    Object.entries(learn.toefl).forEach(([t, r]) => { if (r.kinds && (ITP_.where(t) || {}).skill === "struct") Object.entries(r.kinds).forEach(([k, [ok, n]]) => { if (SALAH.weight[k]) add(k, ok, n); }); });
    const due = free.filter((g) => (id(g) in learn.ulang ? learn.ulang[id(g)] <= today : learn.ans[id(g)] === 0 && (learn.seen[g.id] || "") < today)).sort((a, b) => learn.ans[id(a)] - learn.ans[id(b)] || (learn.seen[b.id] || "").localeCompare(learn.seen[a.id] || "")).slice(0, 3);
    const out = [...due], many = {}, used = {};
    MARKED.forEach((g) => { if (id(g) in learn.ans) used[g.kind] = (used[g.kind] || 0) + 1; });
    const weight = (k) => { const [ok, n] = stat[k] || [0, 0]; return SALAH.weight[k] * (n >= 4 ? 1 + 2 * (1 - ok / n) : 1.5); };
    while (out.length < size) {
      const k = Object.keys(SALAH.weight).filter((x) => (many[x] || 0) < 3 && free.some((g) => g.kind === x && !(id(g) in learn.ans) && !out.includes(g))).sort((a, b) => ((used[a] || 0) + 0.5) / weight(a) - ((used[b] || 0) + 0.5) / weight(b))[0];
      if (!k) break;
      out.push(free.find((g) => g.kind === k && !(id(g) in learn.ans) && !out.includes(g)));
      many[k] = (many[k] || 0) + 1; used[k] = (used[k] || 0) + 1;
    }
    const rest = free.filter((g) => !out.includes(g)).sort((a, b) => (learn.seen[a.id] || "").localeCompare(learn.seen[b.id] || "")); // soal baru sudah habis: yang paling lama tidak disentuh
    return mixUp([...out, ...rest].slice(0, size).map((g) => g.id));
  }
  /** Paket cari-yang-salah hari ini. Dibuat sekali sehari, jadi boleh dicicil. */
  function salahToday(learn, today = dayKey(), more = false) {
    if (!learn.salah || learn.salah.date !== today || !learn.salah.ids.every((id) => GROUP[id])) learn.salah = { date: today, ids: pickSalah(learn, today) };
    const s = learn.salah, open = () => s.ids.filter((id) => learn.seen[id] !== today);
    if (more && !open().length) s.ids.push(...pickSalah(learn, today, s.ids));
    const left = open();
    return { all: s.ids.map((id) => GROUP[id]), left: left.map((id) => GROUP[id]), have: Math.min(SALAH.need, s.ids.length - left.length), need: SALAH.need, done: s.ids.length - left.length >= SALAH.need };
  }

  // Latihan cepat: waktunya turun setiap kali lulus
  const TEMPO = { seconds: [60, 45, 37, 30, 25], need: 9, of: 10 };
  /** Empat soal yang dulu benar dan paling lama tidak dilihat, sisanya soal baru dari kedua bentuk. */
  function tempoSet(learn, today = dayKey()) {
    const old = BANK.struct.groups.filter((g) => !g.from && learn.ans[g.qs[0].id] === 1 && learn.seen[g.id] < today).sort((a, b) => learn.seen[a.id].localeCompare(learn.seen[b.id])).slice(0, 4).map((g) => g.id);
    const plan = [...((learn.drill || {}).struct || []), ...((learn.salah || {}).ids || [])], salah = pickSalah(learn, today, [...old, ...plan], 3), ids = [...old, ...salah];
    TOPIC_IDS.map((k) => OF_TOPIC[k].filter(({ g, q }) => !q.cut && !(q.id in learn.ans) && !plan.includes(g.id))).filter((x) => x.length).sort((a, b) => b.length - a.length).forEach((x) => ids.push(x[0].g.id)); // dari materi yang stoknya paling banyak
    if (ids.length < TEMPO.of) ids.push(...pickSalah(learn, today, [...ids, ...plan]));
    return mixUp([...new Set(ids)].slice(0, TEMPO.of)).map((id) => GROUP[id]);
  }
  /** Mencatat hasil latihan cepat. Mengembalikan true kalau naik tingkat. */
  function tempoDone(learn, right) {
    if (right < TEMPO.need || learn.tempo >= TEMPO.seconds.length) return false;
    learn.tempo += 1;
    return true;
  }

  // ---------- Jalur: belajar Structure per pola ----------
  // Urutannya tetap: bab, lalu langkah. Satu langkah berisi rumus, satu contoh yang sudah dikerjakan, lalu soal berturut-turut dengan pola yang sama. Ujian bab mencampur polanya.
  // learn.jalur = { nomor soal: jawaban terakhir di jalur }, learn.bab = { bab: nilai ujian terbaik, dalam persen }.
  const LULUS = 80, URUT = {}, LANGKAH = {};
  const BAB = JALUR_.bab.map((b) => ({ ...b, langkah: b.langkah.map((x, i) => {
    x.qs.forEach((q) => { URUT[q] = Object.keys(URUT).length; });
    const save = x.qs.length >= 15 ? 2 : x.qs.length >= 8 ? 1 : 0; // disimpan untuk ujian bab, diambil dari yang paling akhir
    return (LANGKAH[x.id] = { ...x, bab: b.id, no: i + 1, contoh: x.qs[0], latih: x.qs.slice(1, x.qs.length - save), simpan: x.qs.slice(x.qs.length - save) });
  }) }));
  const groupOf = (q) => GROUP[q.slice(0, q.lastIndexOf("."))];
  /** Keadaan satu langkah. Beres: minimal delapan soal dijawab (atau semuanya kalau kurang) dan 80% jawaban terakhirnya benar. */
  function langkahState(learn, id) {
    const x = LANGKAH[id], did = x.latih.filter((q) => q in learn.jalur), right = did.filter((q) => learn.jalur[q]).length, need = Math.min(8, x.latih.length);
    return { ...x, tried: did.length, right, need, state: !did.length ? "baru" : did.length < need ? "jalan" : right >= did.length * 0.8 ? "beres" : "ulang" };
  }
  /** Semua bab dengan keadaannya. */
  const jalur = (learn) => BAB.map((b) => { const list = b.langkah.map((x) => langkahState(learn, x.id)), done = list.filter((x) => x.state === "beres").length, best = b.id in learn.bab ? learn.bab[b.id] : null; return { id: b.id, title: b.title, goal: b.goal, langkah: list, done, best, lulus: best !== null && best >= LULUS }; });
  /** Yang dikerjakan berikutnya: langkah pertama yang belum beres, atau ujian bab kalau semua langkahnya beres. null kalau semua bab lulus. */
  function jalurNext(learn) {
    for (const b of jalur(learn)) {
      const step = b.langkah.find((x) => x.state !== "beres");
      if (step) return { bab: b, langkah: step };
      if (!b.lulus) return { bab: b, langkah: null };
    }
    return null;
  }
  /** Sepuluh soal satu langkah: tiga yang masih salah, yang belum dijawab menurut urutannya, lalu sisanya. */
  function langkahSet(learn, id, size = 10) {
    const all = LANGKAH[id].latih, wrong = all.filter((q) => learn.jalur[q] === 0), fresh = all.filter((q) => !(q in learn.jalur)), seen = (q) => learn.seen[q.slice(0, q.lastIndexOf("."))] || "";
    return [...wrong.slice(0, 3), ...fresh, ...wrong.slice(3), ...all.filter((q) => learn.jalur[q] === 1).sort((a, b) => seen(a).localeCompare(seen(b)))].slice(0, size).map(groupOf);
  }
  /** Ujian bab: sepuluh soal dari semua langkahnya. Didahulukan soal yang disimpan dan belum pernah keluar di jalur. */
  function babSet(learn, id, size = 10) {
    const steps = BAB[id - 1].langkah, rank = (q) => (!(q in learn.jalur) ? 0 : learn.jalur[q] ? 2 : 1), seen = (q) => learn.seen[q.slice(0, q.lastIndexOf("."))] || "";
    const pools = steps.map((x) => [...x.simpan, ...[...x.latih].reverse()].map((q, i) => [q, rank(q) * 100 + (i < x.simpan.length ? 0 : 50)]).sort((a, b) => a[1] - b[1] || (a[1] >= 100 ? seen(a[0]).localeCompare(seen(b[0])) : 0)).map(([q]) => q));
    const out = [];
    for (let i = 0; out.length < size && pools.some((p) => p[i]); i++) pools.forEach((p) => { if (p[i] && out.length < size) out.push(p[i]); });
    return shuffle(out).sort((a, b) => !!groupOf(a).qs[0].cut - !!groupOf(b).qs[0].cut).map(groupOf);
  }
  /** Mencatat ujian bab. Mengembalikan persennya. */
  function babDone(learn, id, answers) {
    const all = Object.values(answers), pct = Math.round((100 * all.filter(Boolean).length) / (all.length || 1));
    learn.bab[id] = Math.max(learn.bab[id] || 0, pct);
    return pct;
  }
  /** Soal baru dari langkah yang sama, untuk ditanyakan sesudah salah. */
  const langkahTwin = (learn, id, used, prev) => pilihUlang(LANGKAH[id].latih.filter(x => !(x in learn.jalur) && !used.includes(x)).map(x => groupOf(x).qs[0]), prev);
  // Latihan menghitung verb dan conjunction: { nomor kalimat: benar atau salah }
  const HITUNG = JALUR_.hitung.map((x, n) => ({ ...x, n }));
  const hitungNext = (learn, size = 8) => [...HITUNG.filter((x) => learn.hitung[x.n] === 0).slice(0, 3), ...HITUNG.filter((x) => !(x.n in learn.hitung)), ...HITUNG.filter((x) => learn.hitung[x.n] === 1)].slice(0, size);

  // Mencari subjek dan verb: { nomor kalimat: benar atau salah }
  const INTI = STRUCT_.inti.map((x, n) => ({ ...x, n }));
  /** Sepuluh kalimat: yang dulu salah, lalu yang belum, lalu dari awal lagi. */
  const intiNext = (learn, size = 10) => [...INTI.filter((x) => learn.inti[x.n] === 0).slice(0, 4), ...INTI.filter((x) => !(x.n in learn.inti)), ...INTI.filter((x) => learn.inti[x.n] === 1)].slice(0, size);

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
    v: 3, done: {}, stories: {}, exams: {}, words: {}, vocab: {}, basic: {}, vocabDay: null, vocabGoal: 30, toefl: {}, ans: {}, seen: {}, ulang: {}, awal: {}, lagi: {}, urut: {}, inti: {}, jalur: {}, bab: {}, hitung: {}, salah: null, tempo: 0, readBack: "", drill: null, mistakes: [], fixed: {}, days: {}, frozen: [], freezes: 1, best: 0, goal: 100,
    hearts: 5, heartsAt: 0, useHearts: false, sfx: true, claimed: {}, badges: {}, aiStories: [], pairs: {}, totals: { speak: 0, listen: 0, struct: 0, read: 0, perfect: 0, review: 0, sessions: 0 },
    speak: { steps: {}, reports: [], cards: {}, hard: {}, daily: null, sets: {}, lupa: {} }, baca: {}, bacaAt: null, bacaSize: 1, coret: {}, simAt: null, structAt: null, listenAt: null, penuh: null, fullAt: null, tempat: null,
    fullLog: [], bedahLatih: {}, bukti: {}, tinjau: {}, yakin: {}, terlihat: {}, fokus: null, targetITP: null, cadangan: {}, pernahITP: {},
    mbaca: {}, jbaca: {}, ubaca: {}, para: {}, bacaTurn: {}, tesBaca: {}, jebak: {}, kosa: {} // jalur Reading, parafrase, dan jebakan: bab-baca.js. Bank kosakata: kosa.js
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
    oldFull(out);
    out.fullLog = fullHistory(out.fullLog);
    for (const key of EVENT_MAPS) {
      const entries = plain(out[key]) ? Object.entries(out[key]) : [];
      out[key] = Object.fromEntries(entries.filter(([, v]) => plain(v) && Number.isSafeInteger(v.at) && v.at >= 0));
    }
    if (!Number.isInteger(out.targetITP) || out.targetITP < 310 || out.targetITP > 677) out.targetITP = null;
    if (!plain(out.fokus) || !Array.isArray(out.fokus.list)) out.fokus = null;
    if (!GOALS.includes(out.vocabGoal)) out.vocabGoal = 30;
    return out;
  }

  // ---------- Menggabungkan kemajuan dari dua tempat ----------
  const plain = (x) => !!x && typeof x === "object" && !Array.isArray(x);
  /** Tanda yang bisa membuka tag atau atribut halaman diganti tanda yang mirip. */
  const SAFE = { "<": "\u2039", ">": "\u203a", '"': "\u201d", "`": "\u2019" }, safe = (s) => s.replace(/[<>"`]/g, (c) => SAFE[c]);
  const same = (x) => JSON.stringify(x, (k, v) => (typeof v === "string" ? safe(v) : v)); // isi dari berkas sudah dibersihkan, jadi dibandingkan dalam bentuk bersih
  /** Isi keduanya disatukan: angka diambil yang terbesar (jadi berkas yang sama boleh dimasukkan dua kali), daftar disatukan, dan sisanya mengikuti b. */
  function join(a, b) {
    if (a === undefined || a === null) return b === undefined ? a : b;
    if (b === undefined || b === null) return a;
    if (typeof a === "number" && typeof b === "number") return Math.max(a, b);
    if (Array.isArray(a) && Array.isArray(b)) { const has = new Set(a.map(same)); return [...a, ...b.filter((x) => !has.has(same(x)))]; }
    if (plain(a) && plain(b)) return Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map((k) => [k, join(a[k], b[k])]));
    return b;
  }
  const EVENT_MAPS = ["bedahLatih", "bukti", "tinjau", "yakin", "terlihat", "cadangan", "pernahITP"];
  const NOW = ["fokus", "targetITP", "drill", "salah", "vocabDay", "vocabGoal", "goal", "hearts", "heartsAt", "useHearts", "sfx", "freezes", "simAt", "structAt", "listenAt", "bacaAt", "bacaSize", "simAtBook", "structAtBook", "penuh", "fullAt", "tempat"]; // keadaan sekarang, bukan catatan: diambil dari yang paling baru
  /** old dan now: dua catatan belajar, now yang terakhir dipakai. Hasilnya catatan baru, keduanya tidak diubah. */
  function mergeLearn(old, now) {
    old = withDefaults(JSON.parse(JSON.stringify(old || {}))); now = withDefaults(JSON.parse(JSON.stringify(now || {})));
    const out = join(old, now);
    // Satu percobaan disimpan utuh agar pilihan dan waktu dari dua perangkat tidak tercampur.
    for (const field of EVENT_MAPS) {
      for (const id of Object.keys(out[field])) {
        const a = old[field][id], b = now[field][id];
        out[field][id] = !b || (a && a.at > b.at) ? a : b;
      }
    }
    out.fullLog = fullHistory(out.fullLog);
    NOW.forEach((k) => { if (k in now) out[k] = now[k]; else delete out[k]; });
    // Nilai tertinggi hanya berlaku untuk hasil ujian. Latihan dan parafrase
    // mengikuti percobaan terakhir, sedangkan cicilan ujian mengikuti satu sesi.
    for (const field of ["para", "jbaca"]) {
      for (const q of Object.keys(out[field])) {
        const from = !(q in now[field]) || (q in old[field] && (old.bacaTurn[q] || 0) > (now.bacaTurn[q] || 0)) ? old : now;
        out[field][q] = from[field][q];
      }
    }
    for (const no of Object.keys(out.tesBaca)) {
      const a = old.tesBaca[no], b = now.tesBaca[no];
      out.tesBaca[no] = !b || (a && a.at > b.at) ? a : b;
    }
    // Jawaban tiap soal: dari tempat yang mengerjakannya paling akhir, berikut jadwal keluarnya lagi
    out.ans = {}; out.ulang = {};
    new Set([...Object.keys(old.ans), ...Object.keys(now.ans)]).forEach((q) => {
      const g = q.slice(0, q.lastIndexOf(".")), from = !(q in now.ans) ? old : !(q in old.ans) ? now : (old.seen[g] || "") > (now.seen[g] || "") ? old : now;
      out.ans[q] = from.ans[q];
      if (q in from.ulang) out.ulang[q] = from.ulang[q];
    });
    // Penguasaan materi: ulangan dari yang paling baru, jawaban pertama dari yang paling awal, dan nomor urutnya mengikuti yang dipakai
    out.awal = {}; out.lagi = {}; out.urut = {};
    const turnOf = (l, q) => +l.urut[q] || (q in l.lagi ? dayNo(l.lagi[q]) : 0);
    new Set([old, now].flatMap((l) => [...Object.keys(l.awal), ...Object.keys(l.lagi)])).forEach((q) => {
      const again = [old, now].filter((l) => q in l.lagi).sort((a, b) => turnOf(b, q) - turnOf(a, q))[0], first = [old, now].filter((l) => q in l.awal).sort((a, b) => (q in a.lagi) - (q in b.lagi) || turnOf(a, q) - turnOf(b, q))[0], from = again || first;
      if (first) out.awal[q] = first.awal[q];
      if (again) out.lagi[q] = again.lagi[q];
      if (q in from.urut) out.urut[q] = from.urut[q];
    });
    out.seen = Object.fromEntries([...new Set([...Object.keys(old.seen), ...Object.keys(now.seen)])].map((g) => [g, (old.seen[g] || "") > (now.seen[g] || "") ? old.seen[g] : now.seen[g]]));
    // Tab kedua bisa menyimpan jawaban berbeda pada paket hari yang sama.
    // Ambil hanya nomor yang benar-benar dijawab pada kedua rencana yang cocok.
    const d = out.drill, prior = old.drill;
    if (d && d.readIds && prior && prior.date === d.date && !!prior.reviewRead === !!d.reviewRead) {
      for (const [id, ids] of Object.entries(d.readIds)) {
        if (d.did.includes(id) || !(prior.read || []).includes(id)) continue;
        const before = prior.did.includes(id) ? (prior.readIds || {})[id] || ids : (prior.part || {})[id] || [];
        const both = ids.filter((q) => before.includes(q) || ((d.part || {})[id] || []).includes(q));
        if (both.length === ids.length) {
          d.did.push(id);
          if (d.part) delete d.part[id];
        } else if (both.length) d.part = { ...d.part, [id]: both };
      }
    }
    // Bank kosakata: tiap kata diambil utuh dari tempat yang mengulangnya paling akhir
    Object.keys(out.kosa).forEach((w) => { const a = old.kosa[w], b = now.kosa[w]; out.kosa[w] = !b || (a && a.at > b.at) ? a : b; });
    Object.keys(out.toefl).forEach((id) => {
      const a = old.toefl[id], b = now.toefl[id];
      if (!a || !b) { out.toefl[id] = a || b; return; }
      const last = a.at > b.at ? a : b, part = (r) => r.best / (r.bestOf || r.of), top = part(a) > part(b) ? a : b, { bestOf, ...rest } = last;
      out.toefl[id] = { ...rest, best: top.best, n: Math.max(a.n, b.n), ...(a.at === b.at && a.said === b.said && (a.fixed || b.fixed) && { fixed: { ...a.fixed, ...b.fixed } }), ...((top.bestOf || top.of) !== last.of && { bestOf: top.bestOf || top.of }) };
    });
    Object.keys(out.words).forEach((w) => { const a = old.words[w], b = now.words[w]; out.words[w] = !a ? b : !b ? a : a.n > b.n ? a : b; });
    Object.keys(out.baca).forEach((id) => { const a = old.baca[id], b = now.baca[id]; out.baca[id] = !a ? b : !b ? a : a.at > b.at ? a : b; });
    out.coret = { ...old.coret, ...now.coret };
    out.frozen = [...new Set(out.frozen)].sort();
    out.mistakes = out.mistakes.slice(-60);
    out.aiStories = out.aiStories.filter((x, i, all) => all.findIndex((y) => y.id === x.id) === i).slice(0, 12);
    out.speak.daily = now.speak.daily || old.speak.daily;
    out.speak.reports = out.speak.reports.sort((a, b) => String(a.date).localeCompare(String(b.date))).slice(-60);
    if (out.readBack < old.readBack) out.readBack = old.readBack;
    return out;
  }
  /** Kemajuan seutuhnya (yang disimpan app.js). Pengaturan tetap mengikuti perangkat ini. */
  function mergeState(mine, theirs) {
    const newer = (theirs.savedAt || 0) > (mine.savedAt || 0), [old, now] = newer ? [mine, theirs] : [theirs, mine], out = { ...mine };
    out.learn = mergeLearn(old.learn, now.learn);
    ["sfx", "useHearts", "vocabGoal"].forEach((k) => { if (mine.learn && k in mine.learn) out.learn[k] = mine.learn[k]; });
    ["xp", "completed", "campDay"].forEach((k) => { out[k] = Math.max(+mine[k] || 0, +theirs[k] || 0); });
    [["campDone", 40], ["campLog", 200], ["masteredLessons", 500], ["fixes", 60], ["memory", 20], ["freeHistory", 12]].forEach(([k, most]) => { out[k] = join(old[k] || [], now[k] || []).slice(-most); });
    out.campDone = [...new Set(out.campDone)].sort((a, b) => a - b);
    if (!mine.greeted && theirs.greeted) { out.userName = theirs.userName; out.greeted = true; }
    return out;
  }
  /** Isi berkas cadangan. Kunci Gemini tidak pernah ikut. */
  function toFile(state, at = Date.now()) { const { geminiApiKey, voiceURI, ...copy } = state; return JSON.stringify({ app: "SpeakFlow", v: 1, at, data: { ...copy, savedAt: state.savedAt || at } }); }
  /** Membaca berkas cadangan. null kalau bukan berkas SpeakFlow. Berkas dari luar tidak boleh membawa tag atau atribut halaman, juga lewat nama bidang atau angka palsu. */
  function fromFile(text) {
    try {
      let odd = false;
      const x = JSON.parse(text, (k, v) => { if (safe(k) !== k) odd = true; return k === "__proto__" ? undefined : typeof v === "string" ? safe(v) : v; });
      const d = x && x.app === "SpeakFlow" && x.data;
      if (!plain(d) || !plain(d.learn) || !["ans", "seen", "days", "toefl", "words"].every((k) => plain(d.learn[k]))) return null;
      if (odd || !Object.values(d.learn.toefl).every((r) => plain(r) && ["last", "of", "best", "bestOf", "n"].every((k) => r[k] === undefined || Number.isFinite(r[k])))) return null;
      const { geminiApiKey, ...rest } = d;
      return rest;
    } catch { return null; }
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
  /** Berapa soal dari paket hari itu yang sudah dijawab. Mengulang soal yang salah atau latihan lain tidak ikut dihitung. */
  function planDone(learn, skill, k) {
    const d = learn.drill;
    if (skill === "read" && d && d.date === k && d.readIds) {
      return Object.entries(d.readIds).reduce((n, [id, ids]) => n + (d.did.includes(id) ? ids.length : ids.filter((q) => ((d.part || {})[id] || []).includes(q)).length), 0);
    }
    return skill && d && d.date === k && d[skill] ? d[skill].reduce((n, id) => n + (!GROUP[id] ? 0 : d.did.includes(id) ? GROUP[id].qs.length : ((d.part || {})[id] || []).length), 0) : null;
  }
  /** Lima tugas tetap setiap hari: verb, listening, structure, reading, speaking. Paket TOEFL 50 soal dihitung terpisah (listenp, structp, readp), jadi tidak menggantikan soal hariannya. */
  function quests(learn, k = dayKey()) {
    const d = learn.days[k] || {};
    const verbLeft = Object.keys(learn.vocab).length < VERB_LIST.length || d.vocab;
    const list = [verbLeft ? ["verb", "vocab", learn.vocabGoal, `${learn.vocabGoal} verb baru`] : null, ["listening", "listenq", DAILY.listen, `${DAILY.listen} soal listening`], ["structure", "structq", DAILY.struct, `${DAILY.struct} soal structure`], ["reading", "readq", DAILY.read, `${DAILY.read} soal reading`], ["speaking", "speakq", DAILY.speak, `${DAILY.speak} soal speaking`]].filter(Boolean);
    return list.map(([g, field, need, text]) => {
      if (g === "reading" && learn.drill && learn.drill.date === k && learn.drill.readIds) {
        need = Math.min(need, Object.values(learn.drill.readIds).flat().length || need);
        text = `${need} soal reading`;
      }
      const have = Math.min(need, planDone(learn, SKILLS.find((s) => `${s}q` === field), k) ?? Math.max(0, (d[field] || 0) - (d[field.replace(/q$/, "p")] || 0) * /q$/.test(field)));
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
    fullTrend, reserved, reservePacks, notePackStart, untouched,
    COURSE: COURSE_, STORIES: STORIES_, VOCAB: VOCAB_, VERBS: VERBS_, LESSONS, ALL_WORDS, BASIC, VERB_LIST, lessonById, unitById, wordByEn, sentById, storyByUnit,
    fill, shuffle, words, numWords, digitsToWords, variants, gradeText, marks, tilesOf, typo,
    forms, usedForm, v23, clash, isIrregular,
    builder, makeLesson, makeExam, makeReview, makeVerbs, makeVerbTest, makeVocab, makeDictation, makeStoryDrill, makePairs, makeNumbers, numberSays, gradeNumber,
    vocabToday, setVocabGoal, moreVocab, learnVocab, GOALS, basicTheme, learnBasic,
    TOPIC_IDS, topicOf, MASTER, mastery, nextTopic, trainTopic, twin, salahToday, TEMPO, tempoSet, tempoDone, INTI, intiNext, BAB, LANGKAH, LULUS, bedah, sepola, CARA: JALUR_.cara, jalur, jalurNext, langkahState, langkahSet, langkahTwin, babSet, babDone, HITUNG, hitungNext,
    BANK, SKILLS, SETS, GROUP, QCOUNT, qCount, prepGroups, inkSize, itpScore, itpTotal, HALF, halfOf, setStat, saveAnswers, saveTest, PACKS, nextPack, packsDone, packReview, packWrong, packSign, askSign, oldSign, packFits, packSame, asSaved, savedReading, savedStructure, resumeStructure, fullPack, fullStart, fullNow, fullDone, fullResult, placeStart, placeNow, placeSave, placeResult, missGroups, missCount, drillToday, moreDrill, kindStats, weekStats, focusRead, trainKind, DAILY, findWord, askedAt,
    READS, READ_WORDS, LEVELS, readById, readMarks, nextRead, finishRead, readSpeed, keepWord, dropWord,
    blank, withDefaults, mergeLearn, mergeState, WAIT, toFile, fromFile, dayKey, shift, count, streak, rollStreak, markWord, dueWords, pendingFixes, record, strong,
    hearts, loseHeart, FULL, HEART_MS, map, passExam, quests, claim, REWARD, badges, newBadges
  };
})();

if (typeof module !== "undefined") module.exports = LearnCore;
