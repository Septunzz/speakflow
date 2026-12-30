/* Aturan latihan Speaking tanpa tampilan: mencocokkan ucapan, lampu A-R-E, tebak kata, rapor lisan 5 aspek, kelas, dan kemajuan.
   Semua penilaian dihitung dari ucapan dan materi, bukan dari AI. Materinya di speaking.js. */
const SpeakCore = (() => {
  "use strict";
  const node = typeof module !== "undefined";
  const C = node ? require("./coach-core.js") : CoachCore;
  const L = node ? require("./learn-core.js") : LearnCore;
  const M = node ? require("./speaking.js") : SPEAKING;
  const H = node ? require("./harian.js") : HARIAN;
  const G = node ? require("./grammar.js") : GRAMMAR, FORMS = G.FORMS;

  // ---------- Kata ----------
  const tokens = (t) => C.normalize(L.digitsToWords(t)).split(" ").filter(Boolean);
  const FILLER = /^(um+|uh+|uhm|er+|erm|hm+|mm+|eh|ah)$/;
  /** Kata pelengkap: boleh hilang tanpa mengubah maksud. */
  const SMALL = new Set("a an the please well oh so to of in on at is are am was were be it that this and i you my your we he she they do does did not have has had will would for with me him her them our his their there as or but by from up out can could if then than just very really some any also too about into over after before".split(" "));
  const LIGHT = new Set("a an the please well oh so".split(" "));

  function distance(a, b) {
    let row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const next = [i];
      for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      row = next;
    }
    return row[b.length];
  }
  /** Beda satu huruf di kata yang cukup panjang dianggap salah dengar. */
  const near = (a, b) => a === b || (a.length >= 4 && b.length >= 4 && distance(a, b) <= (Math.min(a.length, b.length) >= 8 ? 2 : 1));

  /** Bentuk-bentuk dasar yang mungkin dari satu kata, misalnya running: run. */
  function roots(w) {
    const out = new Set([w]);
    if (w.length < 4) return out;
    const undouble = (x) => { out.add(x); if (/([b-df-hj-np-tv-z])\1$/.test(x)) out.add(x.slice(0, -1)); };
    if (/ies$/.test(w)) out.add(`${w.slice(0, -3)}y`);
    if (/(s|x|z|ch|sh|o)es$/.test(w)) out.add(w.slice(0, -2)); // notes bukan bentuk dari not
    if (/s$/.test(w) && !/ss$/.test(w)) out.add(w.slice(0, -1));
    if (/ied$/.test(w)) out.add(`${w.slice(0, -3)}y`);
    if (/ed$/.test(w)) { undouble(w.slice(0, -2)); out.add(w.slice(0, -1)); }
    if (/ing$/.test(w) && w.length > 4) { undouble(w.slice(0, -3)); out.add(`${w.slice(0, -3)}e`); }
    return out;
  }
  const same = (a, b) => { if (a === b) return true; const r = roots(a); for (const x of roots(b)) if (r.has(x)) return true; return false; };
  /** Apakah potongan kata itu ada berurutan di dalam ucapan. */
  function holds(said, phrase) {
    const p = tokens(phrase);
    for (let i = 0; p.length && i + p.length <= said.length; i++) if (p.every((x, j) => same(said[i + j], x))) return true;
    return false;
  }

  /** Pasangan kata yang cocok berurutan antara kalimat target dan ucapan. */
  function align(target, said) {
    const n = target.length, m = said.length;
    const d = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) d[i][j] = near(target[i], said[j]) ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
    const hit = new Array(n).fill(false);
    for (let i = 0, j = 0; i < n && j < m;) { if (near(target[i], said[j])) { hit[i] = true; i++; j++; } else if (d[i + 1][j] >= d[i][j + 1]) i++; else j++; }
    return hit;
  }

  /** Mencari ungkapan yang paling cocok dengan ucapan. "..." di ungkapan berarti boleh diisi apa saja. */
  function fit(text, accepted) {
    const said = tokens(text);
    let best = -1, score = 0, miss = [];
    accepted.forEach((a, k) => {
      const want = a.split("...").flatMap(tokens);
      const hit = align(want, said);
      const w = (t) => (LIGHT.has(t) ? 0.3 : 1);
      const s = want.reduce((x, t, i) => x + (hit[i] ? w(t) : 0), 0) / Math.max(0.3, want.reduce((x, t) => x + w(t), 0));
      if (s > score) { score = s; best = k; miss = want.filter((_, i) => !hit[i]); }
    });
    return { ok: score >= 0.84, score, best, miss };
  }

  /** Kalimat buatan sendiri harus memakai pembuka yang diminta. Dua pilihan pembuka dipisah garis miring, dan cukup dipakai salah satu. */
  const opens = (text, start) => fit(text, start.split(" / ")).score >= 0.6;

  /** Latihan pola: polanya benar saja belum cukup, kata isyaratnya sendiri harus terdengar. */
  function pattern(text, drill, cue) {
    const r = fit(text, cue.answer);
    const said = tokens(text);
    const all = [drill.demo, ...drill.cues].map((c) => new Set(tokens(c.answer[0])));
    const key = tokens(cue.answer[Math.max(0, r.best)]).filter((t) => !LIGHT.has(t) && !all.every((s) => s.has(t)));
    const miss = key.filter((t) => !said.some((x) => near(t, x)));
    return { ok: r.ok && !miss.length, score: r.score, miss: [...new Set([...r.miss, ...miss])] };
  }

  /** Kata-kata kalimat target, masing-masing terdengar atau tidak. */
  function diff(target, text) {
    const parts = target.split(/\s+/).filter(Boolean).map((word) => ({ word, t: tokens(word) }));
    const hit = align(parts.flatMap((p) => p.t), tokens(text));
    let at = 0;
    return parts.map(({ word, t }) => { const mine = hit.slice(at, at += t.length); return { word, ok: mine.every(Boolean) }; });
  }

  // ---------- Jawaban panjang: Answer, Reason, Example ----------
  const REASON = /\b(because|that is why|the (?:main |first |biggest )?reason|due to|so that|so (?:i|we|you|they|he|she|it|people) (?:can|could|will|would|do not|does not)|since (?:it|they|he|she|we|you|there|the|my|this|that|i(?! was| were)))\b/;
  const EXAMPLE = /\b(for example|for instance|(?:good|great|simple|real) example|in (?:two thousand|one thousand nine hundred|nineteen (?:eighty|ninety)|twenty (?:ten|eleven|twelve|(?:thir|four|fif|six|seven|eigh|nine)teen|twenty))|such as|like when|like last|one time|one day|last (?:night|week|weekend|month|year|time|monday|tuesday|wednesday|thursday|friday|saturday|sunday)|yesterday|(?:when|once) (?:i|we) (?:was|were|had|went|got|took|met|(?!need\b|feed\b)[a-z]+ed)|in my case|the other day|(?:days?|weeks?|months?|years?|long time) ago|i remember|i once)\b/;
  const ORDER = /\b(first|firstly|second|secondly|then|after (?:that|a while)|next|finally|in the end|suddenly|one (?:day|night|morning)|at first|later|meanwhile)\b/g;
  const EMPTY = /^(?:i think so|i do not (?:know|think so)|i have no idea|yes i (?:do|am|can)|no i (?:do|am|can)(?: not)?|i am not sure)$/;
  /** [jawaban, alasan, contoh] */
  function lights(text) {
    const t = tokens(text).filter((w) => !FILLER.test(w)).join(" ");
    const r = t.match(REASON), e = t.match(EXAMPLE), lived = / (?:in|from) my (?:own )?experience\b/.test(t); // di awal jawaban, itu masih pendapat
    const head = t.slice(0, Math.min(r ? r.index : t.length, e ? e.index : t.length)).trim() || "";
    const start = head || (e && !r ? t : "");
    return [start.split(" ").length >= 3 && !EMPTY.test(start), !!r, !!e || lived];
  }

  // ---------- Tebak kata dan isi cerita ----------
  const names = (card) => [card.w, ...(card.alt || [])];
  /** Tebakan Alex sama dengan kata rahasianya. */
  const guessed = (guess, card) => names(card).some((x) => holds(tokens(guess), x));
  function taboo(text, card) {
    const said = tokens(text);
    const banned = [...names(card), ...card.ban].filter((x) => holds(said, x));
    const clues = card.clues.filter((x) => holds(said, x));
    return { said: banned, clues, ok: !banned.length && clues.length >= 2 };
  }
  /** keys: daftar isi, masing-masing berupa beberapa kata yang sama-sama boleh. */
  const covers = (text, keys) => { const said = tokens(text); return keys.map((any) => any.some((x) => holds(said, x))); };

  /** Skor 0 sampai 5 untuk menirukan kalimat, mengikuti gagasan rubrik ETS: persis, sama maksudnya, sebagian besar, sebagian, sedikit, tidak ada. */
  function repeatScore(target, heard) {
    const want = tokens(target), said = tokens(heard).filter((w) => !FILLER.test(w));
    const hit = align(want, said);
    const w = (t) => (SMALL.has(t) ? 0.5 : 1);
    const pct = want.reduce((x, t, i) => x + (hit[i] ? w(t) : 0), 0) / want.reduce((x, t) => x + w(t), 0);
    const content = want.some((t, i) => hit[i] && !SMALL.has(t));
    const score = !content ? 0 : hit.every(Boolean) && said.length === want.length ? 5 : pct >= 0.88 ? 4 : pct >= 0.6 ? 3 : pct >= 0.35 ? 2 : 1;
    return { score, pct };
  }

  // ---------- Hitungan bicara ----------
  const LONG = 1.5; // detik diam yang dihitung sebagai jeda panjang
  /** takes: [{text, words: [[kata, kejelasan, mulai, selesai]], seconds, typed}] */
  function stats(takes) {
    const out = { words: 0, time: 0, timed: 0, pauses: 0, fillers: 0, unique: 0, content: 0 };
    const kinds = new Set();
    takes.forEach((t) => {
      const list = tokens(t.text);
      out.fillers += list.filter((w) => FILLER.test(w)).length;
      const real = list.filter((w) => !FILLER.test(w));
      real.filter((w) => !SMALL.has(w)).forEach((w) => { out.content += 1; kinds.add([...roots(w)].sort((a, b) => a.length - b.length)[0]); });
      out.words += real.length;
      if (t.typed) return;
      const timed = (t.words || []).filter((w) => w.length >= 4);
      if (timed.length > 1) {
        out.timed += 1;
        out.time += Math.max(0.5, timed[timed.length - 1][3] - timed[0][2]);
        if (timed[0][2] > 4) out.pauses += 1;
        timed.forEach((w, i) => { if (i && w[2] - timed[i - 1][3] > LONG) out.pauses += 1; });
      } else out.time += t.seconds || 0;
    });
    out.unique = kinds.size;
    const loud = takes.filter((t) => !t.typed).reduce((n, t) => n + tokens(t.text).filter((w) => !FILLER.test(w)).length, 0);
    out.wpm = out.time ? Math.round((60 * loud) / out.time) : 0;
    return out;
  }

  /** Awal kalimat baru di tengah ucapan panjang: kata sambung yang langsung diikuti pelakunya. "and father" dan "so tired" bukan awal kalimat. */
  const WHO = "(?:i|we|he|she|they|it|you|there)(?:'(?:m|re|s|ve|ll|d))?";
  const SEAM = new RegExp(`\\s+((?:(?:and then|and so|and|but then|but|so|then|after that|in the end|that's why|that is why),? ${WHO}|for (?:example|instance),? (?:${WHO}|last|when|yesterday|one))\\s)`, "gi");
  const CLAUSE = /\b(?:i|we|he|she|they|it|you|there|am|is|are|was|were|have|has|had|do|does|did|can|could|will|would|should|must|went|came|took|made|got|saw|said|told|gave|found|left|felt|bought|ate|met|knew|thought|brought|kept|lost)\b|\w'(?:m|s|re|ve|ll|d)\b|\w{2}ed\b/i;
  const BOTH = /(?:\b(?:my|his|her|our|their)(?: \w+)? \w+|\s[A-Z][a-z]+)$/; // "my mother and I" adalah satu pelaku
  /** Kalimat-kalimat yang cukup panjang untuk diperiksa. Yang di atas 18 kata dipotong hanya di awal kalimat baru, supaya pecahannya tidak dikira salah. */
  function sentences(text) {
    const out = [];
    (String(text).match(/[^.!?]+[.!?]*/g) || []).forEach((s0) => {
      const s = s0.trim().replace(/\s+/g, " ").replace(/’/g, "'");
      if (C.wordCount(s) <= 18) { out.push(s); return; }
      let cur = "";
      s.replace(SEAM, "\n$1").split("\n").forEach((p) => {
        if (C.wordCount(cur) >= 7 && CLAUSE.test(cur) && !(C.wordCount(cur) <= 18 && G.linked(`${cur} ${p}`)) && !(/^and I\b/i.test(p) && BOTH.test(cur))) { out.push(cur.replace(/[,;]$/, "")); cur = p.replace(/^(?:and then|and so|and|but then|but|so|then),?\s+/i, ""); cur = cur.charAt(0).toUpperCase() + cur.slice(1); }
        else cur = cur ? `${cur} ${p}` : p;
      });
      if (cur) out.push(cur);
    });
    return out.filter((s) => C.wordCount(s) >= 3);
  }

  // ---------- Rapor lisan ----------
  const LEVELS = [[0, "Belum dinilai"], [0.1, "Baru mulai"], [2, "Berani bicara"], [3, "Cukup lancar"], [4, "Percaya diri"]];
  const levelName = (avg) => LEVELS.filter(([min]) => avg >= min).pop()[1];
  const step = (x, marks) => 1 + marks.filter((m) => x >= m).length; // empat batas menghasilkan nilai 1 sampai 5
  const PLACE = new Set("alex maya pare kediri java indonesia indonesian nasi pecel rendang sambal bakso sate".split(" "));
  const TIPS = {
    ucap: "Ucapkan lagi kata yang belum jelas, satu per satu, lalu masukkan ke kalimat.",
    lancar: ["Tempo masih pelan, dan itu wajar. Ulangi topik yang sama sekali lagi, biasanya yang kedua jauh lebih lancar.", "Isi jeda dengan \"Well...\" atau \"Let me see...\" supaya kalimatnya tidak terputus."],
    kata: "Tambahkan rincian: siapa, di mana, kapan, dan seperti apa. Kata barunya akan ikut keluar.",
    talk: "Jawab dengan kalimat lengkap, lalu tambahkan satu alasan atau bertanya balik.",
    isi: ["Coba tiga langkah: jawaban, alasan (because ...), lalu contoh (for example, ...).", "Jawabannya belum menyentuh topiknya. Ulangi pertanyaannya di kalimat pertama.", "Tambahkan penanda urutan: First, Then, After that, In the end."],
    grammar: "Baca kalimat yang lebih tepat di bawah, lalu ucapkan masing-masing dua kali."
  };

  /** Lima aspek, masing-masing 1 sampai 5. null berarti tidak bisa dinilai dari data yang ada.
      task: {sec, topic: [kata], story: cerita yang dinilai dari urutannya, points: [[kata]], talk: obrolan dua arah, need: jumlah ungkapan target, tip: saran kalau isinya kurang} */
  function rapor({ takes, task = {}, used = 0, fixes = [], checked = 0, name = "" }) {
    const list = takes.filter((t) => t.text && t.text.trim());
    const s = stats(list);
    const text = list.map((t) => t.text).join(" ");
    const voiced = list.filter((t) => !t.typed);
    const share = Math.max(0.4, (task.sec || 45) / 60);
    const none = !s.words;
    const row = (key, name, score, fact) => ({ key, name, score: none ? 0 : score, fact });

    const heard = voiced.flatMap((t) => t.words || []).filter((w) => typeof w[1] === "number" && /[a-z]/i.test(w[0]) && !FILLER.test(w[0].toLowerCase().replace(/[^a-z]/g, "")));
    const clean = (w) => w.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, "");
    const low = heard.filter(([w, p]) => p < 0.4 && clean(w).length > 2 && !SMALL.has(clean(w)) && !PLACE.has(clean(w)) && clean(w) !== name.toLowerCase()).sort((a, b) => a[1] - b[1]);
    const unclear = [...new Set(low.map(([w]) => clean(w)))].slice(0, 8);
    const pct = heard.length ? heard.filter(([, p]) => p >= 0.5).length / heard.length : 0;
    const ucap = row("ucap", "Pengucapan", heard.length ? step(pct, [0.65, 0.8, 0.9, 0.95]) : null,
      heard.length ? `${Math.round(pct * 100)}% kata terdengar jelas` : voiced.length ? "Tidak bisa dinilai di versi ini" : "Tidak dinilai karena jawabannya diketik");

    const perMin = s.time ? (s.pauses * 60) / s.time : 0;
    const short = s.words < 12; // beberapa kata saja belum bisa menunjukkan kelancaran
    const lancar = row("lancar", "Kelancaran", voiced.length && s.time && !short ? Math.max(1, step(s.wpm, [40, 65, 90, 110]) - (perMin > 6 ? 1 : 0)) : null,
      voiced.length && s.time && short ? `Baru ${s.words} kata, terlalu pendek untuk dinilai` : voiced.length && s.time ? `${s.wpm} kata per menit${s.timed ? `, ${s.pauses} jeda panjang` : ""}${s.fillers ? `, ${s.fillers} kali um` : ""}` : "Tidak dinilai karena jawabannya diketik");

    let k = step(s.unique, [7, 14, 22, 30].map((x) => x * share));
    if (task.need) k = Math.min(5, Math.max(1, k + (used >= task.need ? 1 : used ? 0 : -1)));
    const kata = row("kata", "Kosakata", k, `${s.unique} kata penting yang berbeda${task.need ? `, ${used} ungkapan target dari ${task.need}` : ""}`);

    const all = sentences(text);
    const many = /[.!?]/.test(text) ? all.length : Math.max(all.length, Math.round(s.words / 10)); // pengenal suara browser tidak memberi titik, jadi diperkirakan dari panjangnya
    const [, why, ex] = lights(text);
    const on = !task.topic || !task.topic.length || covers(text, [task.topic])[0];
    let isi, about;
    if (task.talk) { // obrolan: diukur dari panjang jawabannya, karena giliran bicaranya memang bergantian
      const each = s.words / Math.max(1, list.length);
      isi = step(each, [3, 5, 8, 11]);
      about = `${String(Math.round(each * 10) / 10).replace(".", ",")} kata per jawaban, ${list.length} kali menjawab`;
    } else if (task.points) {
      const got = covers(text, task.points).filter(Boolean).length;
      isi = Math.round(1 + (4 * got) / task.points.length);
      about = `${got} dari ${task.points.length} isi pokok disebut`;
    } else {
      const order = new Set(tokens(text).join(" ").match(ORDER) || []).size;
      const links = task.story ? Math.min(2, order) + (why ? 1 : 0) : (why ? 1 : 0) + (ex ? 1 : 0) + (order ? 1 : 0);
      isi = many < 2 ? (links ? 2 : 1) : many < 3 ? (links > 1 ? 3 : 2) : links > 1 || (links && many > 5) ? 5 : links ? 4 : 3;
      if (!on) isi = Math.min(2, isi);
      about = `${many} kalimat, ${task.story ? (order > 1 ? "urutan ceritanya jelas" : "penanda urutan masih kurang") : `${why ? "ada alasan" : "belum ada alasan"}, ${ex ? "ada contoh" : "belum ada contoh"}`}${on ? "" : ", topiknya belum tersentuh"}`;
    }
    const depth = row("isi", "Isi jawaban", isi, about);

    const okay = checked ? Math.max(0, 1 - fixes.length / checked) : 0;
    const grammar = row("grammar", "Grammar lisan", checked ? Math.min(checked < 3 ? 3 : 5, step(okay, [0.4, 0.6, 0.8, 1])) : null,
      checked ? (fixes.length ? `${fixes.length} dari ${checked} kalimat perlu dibetulkan` : `${checked} kalimat tanpa koreksi`) : "Belum ada kalimat lengkap untuk diperiksa");

    const rows = [ucap, lancar, kata, depth, grammar];
    const scored = rows.filter((x) => x.score);
    const avg = scored.length ? Math.round((10 * scored.reduce((n, x) => n + x.score, 0)) / scored.length) / 10 : 0;
    const worst = [depth, lancar, ucap, grammar, kata].filter((x) => x.score).sort((a, b) => a.score - b.score)[0];
    const tip = !worst ? "" : worst.score >= 5 ? "Semua aspek sudah kuat. Naikkan tantangannya: bicara lebih lama atau ambil topik yang lebih sulit."
      : worst.key === "lancar" ? TIPS.lancar[perMin > 6 ? 1 : 0] : worst.key === "isi" ? (on && task.tip ? task.tip : task.talk ? TIPS.talk : TIPS.isi[!on ? 1 : task.story ? 2 : 0]) : TIPS[worst.key];
    return { list: rows, avg, level: levelName(avg), unclear, focus: worst ? worst.key : "", tip, stats: s };
  }

  /** Kata yang diganti ternyata kata yang memang tidak jelas terdengar: salah dengar, bukan salah grammar. */
  function misheard(words, fix) {
    const low = new Set(words.filter((w) => w[1] < 0.5).map((w) => w[0].toLowerCase().replace(/[^a-z']/g, "")));
    const all = (t) => t.toLowerCase().match(/[a-z']+/g) || [];
    const to = all(fix.better), from = all(fix.original).filter((w) => !to.includes(w));
    return from.length > 0 && from.every((w) => low.has(w) && !to.some((t) => t.slice(0, 3) === w.slice(0, 3)));
  }

  // ---------- Bunyi ----------
  /** 1 = seperti penutur asli mengucapkan kata target, -1 = seperti mengucapkan kata pembandingnya. */
  const soundPos = (d, [a, b]) => Math.max(-1.2, Math.min(1.2, (d - (a + b) / 2) / ((a - b) / 2)));
  const soundSide = (pos) => (pos >= 0.25 ? "pas" : pos > -0.25 ? "tengah" : "lain");
  const clear = (p) => (p >= 0.6 ? 2 : p >= 0.3 ? 1 : 0);

  /** Menilai kalimat yang sudah diketahui. r: hasil Ears.take. c: 2 jelas, 1 hampir, 0 belum. */
  function grade(x, r) {
    const seen = diff(x.en, r.text || "");
    const given = r.words && r.words.length === seen.length ? r.words : null;
    // "six" yang tertulis "6" sudah terdengar jelas, walau pengenal suaranya memilih cara tulis lain.
    const plain = ` ${(r.text || "").toLowerCase().replace(/[^a-z0-9']+/g, " ")} `, spelt = (w) => plain.includes(` ${w.toLowerCase().replace(/[^a-z0-9']+/g, " ").trim()} `);
    const marks = seen.map((w, i) => ({ word: w.word, c: given ? Math.max(clear(given[i][1]), w.ok ? (spelt(w.word) ? 1 : 2) : 0) : w.ok ? 2 : 0 }));
    const bare = (w) => tokens(w).join(" ");
    const heavy = marks.filter((m) => !SMALL.has(bare(m.word)));
    const far = heavy.length > 0 && heavy.filter((m) => m.c === 0).length > heavy.length * 0.6 && seen.filter((w) => w.ok).length < seen.length * 0.4;
    const t = x.slip && typeof r.d === "number" && M.AMBANG[`${x.en}/${x.slip}`];
    const side = t && !far ? soundSide(soundPos(r.d, t)) : "";
    const focus = new Set((x.focus || []).map(bare));
    const unclear = [...new Set(marks.filter((m) => m.c === 0 && (focus.has(bare(m.word)) || !SMALL.has(bare(m.word)))).map((m) => m.word.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, "")))];
    const score = Math.round((50 * marks.reduce((n, m) => n + m.c, 0)) / Math.max(1, marks.length));
    const missed = marks.some((m) => m.c === 0 && focus.has(bare(m.word)));
    return { marks, score, far, side, unclear, ok: !far && score >= (x.pass || 70) && !missed && side !== "lain" };
  }

  /** Pasangan kata diucapkan dalam kalimat pembawa, karena satu kata lepas terlalu pendek untuk dibedakan. */
  const pairSay = ([a, , b]) => [a, b].map((w) => (/\s/.test(w) ? w : `The word is ${w}.`));
  /** Letak ucapan di antara dua bunyi. side kosong berarti belum bisa dinilai. */
  function gradePair(pair, r) {
    const [a, b] = pairSay(pair);
    const seen = diff(a, r.text || ""), single = !/\s/.test(pair[0]);
    const base = single ? seen.slice(0, -1) : seen;
    const given = r.words && r.words.length === seen.length ? r.words : null;
    const there = base.filter((w, i) => w.ok || (given && given[i][1] >= 0.3)).length / base.length;
    if (there < 0.6) return { side: "", pos: 0 };
    const t = typeof r.d === "number" && M.AMBANG[`${pair[0]}/${pair[2]}`];
    if (t) { const pos = soundPos(r.d, t); return { side: soundSide(pos), pos }; }
    const said = tokens(r.text), has = (x) => tokens(x).every((w) => said.includes(w));
    const A = has(a), B = has(b);
    // Kalimat yang satu bisa termuat di kalimat lainnya (friend dan friends), jadi dibandingkan persis.
    const same = (x) => tokens(x).join(" ") === said.join(" ");
    const side = same(a) || (A && !B) ? "pas" : same(b) || (B && !A) ? "lain" : "tengah";
    return { side, pos: { pas: 1, tengah: 0, lain: -1 }[side] };
  }

  // ---------- Campur bahasa ----------
  /** Kata sehari-hari yang paling sering macet, dalam bentuk yang diucapkan orang. */
  const EVERYDAY = Object.fromEntries(`saya:I, aku:I, kamu:you, dia:he or she, mereka:they, kita:we, kami:we, mau:want, ingin:want, bisa:can, harus:have to, boleh:may, sudah:already, udah:already, belum:not yet, tidak:not, nggak:not, gak:not, enggak:not, bukan:not, sedang:right now, lagi:again, masih:still, akan:will, pernah:have ever, selalu:always, sering:often, kadang:sometimes, jarang:rarely, sekarang:now, nanti:later, tadi:earlier, kemarin:yesterday, besok:tomorrow, lusa:the day after tomorrow, pagi:morning, siang:afternoon, sore:late afternoon, malam:night, minggu:week, bulan:month, tahun:year, hari:day, jam:hour, karena:because, tapi:but, tetapi:but, kalau:if, supaya:so that, untuk:for, buat:for, dengan:with, sama:with, dari:from, tanpa:without, apa:what, siapa:who, kapan:when, kenapa:why, mengapa:why, bagaimana:how, gimana:how, berapa:how much, mana:which, yang:which, makan:eat, minum:drink, tidur:sleep, bangun:wake up, mandi:take a shower, pulang:go home, pergi:go, datang:come, berangkat:leave, jalan:walk, lari:run, duduk:sit, berdiri:stand, kerja:work, bekerja:work, belajar:study, baca:read, tulis:write, bicara:speak, ngomong:talk, ngobrol:chat, bilang:say, cerita:story, dengar:hear, lihat:see, nonton:watch, beli:buy, jual:sell, bayar:pay, pesan:order, ambil:take, kasih:give, kirim:send, bawa:bring, pakai:use, pake:use, cari:look for, ketemu:meet, tunggu:wait, tanya:ask, jawab:answer, bantu:help, tolong:help, coba:try, buka:open, tutup:close, mulai:start, selesai:finish, pindah:move, tinggal:live, masak:cook, cuci:wash, pinjam:borrow, naik:ride, turun:get off, jemput:pick up, antar:take someone, ingat:remember, lupa:forget, tahu:know, mengerti:understand, paham:understand, suka:like, senang:happy, sedih:sad, marah:angry, takut:afraid, malu:shy, bingung:confused, capek:tired, lelah:tired, ngantuk:sleepy, lapar:hungry, haus:thirsty, kenyang:full, sakit:sick, sibuk:busy, bosan:bored, kangen:miss, sayang:love, butuh:need, perlu:need, punya:have, ada:there is, besar:big, kecil:small, banyak:a lot, sedikit:a little, mahal:expensive, murah:cheap, jauh:far, dekat:near, cepat:fast, lambat:slow, pelan:slowly, baru:new, lama:old, bagus:good, jelek:bad, enak:delicious, panas:hot, dingin:cold, mudah:easy, gampang:easy, susah:difficult, sulit:difficult, penting:important, ramai:crowded, sepi:quiet, bersih:clean, kotor:dirty, rumah:house, kamar:room, sekolah:school, kampus:campus, kantor:office, pasar:market, toko:shop, warung:food stall, jalanan:street, stasiun:station, bandara:airport, orang:person, teman:friend, keluarga:family, ibu:mother, ayah:father, bapak:father, kakak:older sibling, adik:younger sibling, anak:child, guru:teacher, uang:money, duit:money, harga:price, kunci:key, tas:bag, baju:clothes, sepatu:shoes, buku:book, obat:medicine, air:water, nasi:rice, sayur:vegetables, buah:fruit, ikan:fish, ayam:chicken, gula:sugar, garam:salt, hujan:rain, cuaca:weather, mobil:car, motor:motorcycle, sepeda:bicycle, kereta:train, tiket:ticket, kerjaan:work, tugas:assignment, ujian:exam, nilai:grade, masalah:problem, alasan:reason, pendapat:opinion, kursus:course, bahasa:language, kata:word, kalimat:sentence, artinya:it means, semua:all, setiap:every, juga:also, banget:very, sangat:very, sekali:very, saja:only, cuma:only, mungkin:maybe, pasti:definitely, terus:then, dulu:first`.split(", ").map((x) => x.split(":")));
  /** Kata dasar yang mungkin dari kata berimbuhan: membeli jadi beli, menulis jadi tulis, menyapu jadi sapu. */
  function stems(w) {
    const m = w.match(/^(meny|meng|mem|men|me|ber)([a-z]{3,})$/);
    if (!m) return [];
    const [, pre, rest] = m, vowel = /^[aiueo]/.test(rest);
    if (pre === "meny") return [`s${rest}`];
    if (pre === "meng") return vowel ? [rest, `k${rest}`] : [rest];
    if (pre === "mem") return vowel ? [`p${rest}`, `m${rest}`] : [rest];
    if (pre === "men") return vowel ? [`t${rest}`, `n${rest}`] : [rest];
    return [rest];
  }
  let ID = null, REV = null;
  function dictionary() {
    if (ID) return;
    const all = [...L.ALL_WORDS, ...L.BASIC, ...L.VERB_LIST];
    const low = (t) => String(t || "").toLowerCase().match(/[a-z]+/g) || [];
    // Kata yang tulisannya juga kata Inggris, nama makanan, dan nama tempat tidak dihitung.
    const english = new Set([...all.flatMap((w) => [...low(w.en), ...low(w.ex)]), ...SMALL, ..."air main sore jam daring sang pun agar gang dan nasi pecel rendang sambal bakso sate tahu tempe martabak soto gado kediri pare surabaya malang jakarta bali jawa indonesia ramadan lebaran masa gale mana kata hang bang tuna solo data total normal final era via opera film bus hotel robot formal organ planet radio video internet sensor motor modern global digital moral mental ideal vital menu bank test super program album alarm bar data detail diet drama editor email ember error forum gel helm item label laser level logo media medium melon meter minus model monitor museum novel panda panel pasta patrol piano plus podium post proton radar rating rector salon sauna senior server shift sofa solar spiral stadium status stereo stop studio tank tempo tenor toilet transfer transit trend tumor unit villa virus vitamin volume zebra minor major tutor visa oven jeep karate".split(" ")]);
    REV = {};
    const keep = (w, en) => { if (!(w in REV)) REV[w] = en; };
    const pairs = [...L.BASIC, ...L.ALL_WORDS, ...L.VERB_LIST].flatMap((w) => String(w.id).toLowerCase().split(/[,;/(]/).map((x) => x.trim()).filter((x) => /^[a-z]+$/.test(x)).map((x) => [x, w.en]));
    Object.entries(EVERYDAY).forEach(([w, en]) => keep(w, en));
    pairs.forEach(([w, en]) => keep(w, en));
    pairs.forEach(([w, en]) => stems(w).forEach((s) => keep(s, en)));
    ID = new Set([...Object.keys(EVERYDAY), ...all.flatMap((w) => [...low(w.id), ...low(w.exId)]), ..."saya aku kamu apa yang tidak nggak gak enggak bisa mau karena untuk dengan ini itu sudah udah belum lagi sedang gimana bagaimana kenapa siapa kemarin besok nanti sekarang banget sangat beli lapar capek bingung lupa kangen".split(" ")].filter((w) => w.length > 2 && !english.has(w)));
  }
  /** Kata Indonesia yang terselip di ucapan. */
  function indo(text) { dictionary(); return [...new Set((String(text).toLowerCase().match(/[a-z]+/g) || []).filter((w) => ID.has(w)))]; }
  /** full: kalimatnya memang bahasa Indonesia, bukan hanya terselip satu dua kata. */
  function mixed(text) {
    const words = indo(text), all = tokens(text).length;
    return { words, full: C.isIndonesian(text) || (words.length > 2 && words.length / all >= 0.5) };
  }
  /** Arti kata demi kata, dipakai kalau otak AI tidak aktif. */
  function gloss(text) { dictionary(); return [...new Set(String(text).toLowerCase().match(/[a-z]+/g) || [])].filter((w) => ID.has(w) && REV[w]).map((w) => [w, REV[w]]); }
  /** Persen bahasa Inggris: 30 boleh campur, 60 Indonesia kalau macet, 100 Inggris saja. */
  const mixOf = (mix, day) => (mix && mix !== "auto" ? +mix : day <= 10 ? 30 : day <= 20 ? 60 : 100);

  // ---------- Kelas dan kemajuan ----------
  const STAGES = [
    { stage: 1, title: "Senam lidah dan klinik pengucapan", items: M.SOUNDS },
    { stage: 2, title: "Amunisi pagi: ungkapan siap pakai", items: M.PACKS },
    { stage: 3, title: "Gambar, cerita, dan tebak kata", items: [...M.SCENES, ...M.TALES, ...M.TABOO] },
    { stage: 4, title: "Roleplay dan ngobrol", items: M.MISSIONS },
    { stage: 5, title: "Jawaban panjang, kartu, dan debat", items: [...M.ARE, ...M.DECKS, ...M.PROBLEMS, ...M.DEBATES] },
    { stage: 6, title: "Pidato, wawancara, dan TOEFL", items: [...M.SPEECHES, ...M.INTERVIEWS, ...M.TOEFL, ...M.EXAMS] }
  ];
  const BY = {};
  STAGES.forEach((s) => s.items.forEach((x) => { BY[x.id] = { ...x, stage: s.stage }; }));
  const byId = (id) => BY[id];
  const stepDone = (learn, id) => !!learn.speak.steps[id];
  const stageCount = (learn) => STAGES.map((s) => ({ stage: s.stage, title: s.title, items: s.items, of: s.items.length, done: s.items.filter((x) => stepDone(learn, x.id)).length }));

  /** Satu kelas: pengucapan, ungkapan, bicara, lalu ngobrol dengan Alex sesuai topik harinya. */
  function classOf(learn, day, campDone) {
    const mk = (part, item) => ({ part, id: item.id, title: item.title, done: stepDone(learn, item.id) });
    const rows = [mk("ucap", M.SOUNDS[day - 1]), mk("ungkapan", M.PACKS[day - 1]), mk("bicara", byId(M.CLASSES[day - 1])), { part: "alex", day, id: `alex-${day}`, title: "", done: campDone.includes(day) }];
    return { day, rows, done: rows.filter((r) => r.done).length, next: rows.find((r) => !r.done) || null };
  }
  /** Kelas pertama yang belum selesai, 0 kalau semuanya sudah. */
  function currentClass(learn, campDone) {
    for (let d = 1; d <= M.CLASSES.length; d++) if (classOf(learn, d, campDone).next) return d;
    return 0;
  }
  function finish(learn, id, { score = 0 } = {}) {
    const old = learn.speak.steps[id];
    learn.speak.steps[id] = { best: Math.max(old ? old.best : 0, Math.round(score * 10) / 10), n: (old ? old.n : 0) + 1, at: L.dayKey() };
  }
  function keepReport(learn, r) { learn.speak.reports = [...learn.speak.reports, r].slice(-60); }
  /** Kumpulan kata yang belum jelas, untuk dilatih lagi. */
  function markHard(learn, add = [], clear_ = []) {
    const h = learn.speak.hard;
    clear_.forEach((w) => { delete h[w]; });
    add.forEach((w) => { h[w] = (h[w] || 0) + 1; });
    const keys = Object.keys(h);
    keys.slice(0, Math.max(0, keys.length - 40)).forEach((w) => delete h[w]);
  }
  /** Kartu acak: yang belum pernah keluar didahulukan. */
  function draw(cards, seen, rng = Math.random) {
    const min = Math.min(...cards.map((c) => seen[c.id] || 0));
    const pool = cards.filter((c) => (seen[c.id] || 0) === min);
    return pool[Math.floor(rng() * pool.length)];
  }

  // ---------- Soal harian ----------
  const NEG = /^(?:not|no|never|nothing|nobody)$/;
  /** wake, woke, woken: kata kerja yang sama dalam bentuk lain. */
  const VERB_OF = {};
  L.VERBS.forEach((t) => t.words.forEach((w) => { const v = w.en.split(" ")[0]; [v, ...L.v23(w).flatMap((x) => x.split(" / ")).map((x) => x.split(" ")[0])].forEach((x) => { (VERB_OF[x] = VERB_OF[x] || new Set()).add(v); }); }));
  FORMS.forEach((f) => f.forEach((x) => { (VERB_OF[x] = VERB_OF[x] || new Set()).add(f[0]); }));
  const form = (a, b) => same(a, b) || (!!VERB_OF[a] && !!VERB_OF[b] && [...VERB_OF[a]].some((v) => VERB_OF[b].has(v)));
  /** Nama tempat, orang, dan kata daerah sering salah ditulis pengenal suara, jadi tidak ikut menentukan. */
  const NAMED = /^(?:lamongan|dimas|portland|surabaya|malang|jakarta|pare|kediri|borobudur|bali|indonesia|alex|eid|wi|fi|wifi|kebaya|soto|durian)$/;
  /** Letak pasangan tiap kata target di dalam ucapan, -1 kalau tidak ada. */
  function places(target, said) {
    const hit = align(target, said), out = [];
    let j = 0;
    target.forEach((t, i) => { if (!hit[i]) return out.push(-1); while (!near(t, said[j])) j++; out.push(j++); });
    return out;
  }
  /** Kalimat yang jawabannya sudah tertentu. Artikel yang hilang masih boleh, tetapi akhiran, kata "tidak", dan kata tambahan diperiksa. */
  function match(text, accepted) {
    const said = tokens(text).filter((w) => !FILLER.test(w)), one = accepted.map((a) => {
      const want = tokens(a), at = places(want, said), r = fit(text, [a]);
      const ends = want.filter((t, i) => at[i] >= 0 && t !== said[at[i]] && form(t, said[at[i]]) && t.length > 2);
      const gone = want.filter((t, i) => at[i] < 0 && SMALL.has(t) && !LIGHT.has(t) && t !== "that"); // is, to, dan sejenisnya tidak boleh hilang
      const lost = want.filter((t, i) => at[i] < 0 && !LIGHT.has(t) && t !== "that"), blur = lost.filter((t) => NAMED.test(t)).length;
      const extra = said.filter((w, i) => !at.includes(i) && !LIGHT.has(w) && !/^(?:yes|and|really|just|now|then|alex)$/.test(w));
      const neg = want.filter((w) => NEG.test(w)).length === said.filter((w) => NEG.test(w)).length;
      return { a, ends, gone, ok: lost.length === blur && !ends.length && neg && extra.length <= Math.max(1, Math.floor(want.length / 5)) + 2 * blur, full: want.join(" ") === said.join(" "), score: r.score - 0.05 * (ends.length + gone.length) - 0.05 * extra.length - (neg ? 0 : 0.2) };
    });
    const best = one.reduce((x, y) => ((y.ok - x.ok || y.score - x.score) > 0 ? y : x));
    return best.ok || best.score >= 0.6 ? best : one[0]; // jauh dari semuanya: tunjukkan yang paling umum
  }
  const PASTQ = /\b(?:did|was|were)\b/i;
  /** Menilai satu soal harian tanpa AI: {ok, kind, aim, ends, fix}. kind: indo, pendek, pola, beda, kurang, akhiran, grammar. */
  function judge(x, text) {
    const said = tokens(text).filter((w) => !FILLER.test(w));
    if (C.isIndonesian(text)) return { ok: false, kind: "indo" };
    if (x.ok) {
      const m = match(text, x.ok), fix = C.checkGrammar(text);
      if (m.ok && !fix) return { ok: true, aim: m.a, full: m.full };
      return { ok: false, kind: m.ends.length && m.score > 0.6 ? "akhiran" : fix && match(fix.better, x.ok).ok ? "grammar" : m.gone.length && m.score > 0.7 ? "kurang" : "beda", aim: m.a, ends: m.ends, gone: m.gone, fix };
    }
    if (said.length < (x.start ? Math.max(3, Math.min(...x.start.split(" / ").map((s) => tokens(s).filter((w) => !LIGHT.has(w)).length)) + 1) : 4)) return { ok: false, kind: "pendek" };
    const past = !!x.q && PASTQ.test(x.q[0]) && !/\b(?:would|if)\b/i.test(x.q[0]);
    /** Pembukanya harus terucap. Artikel yang hilang dibahas di koreksinya. */
    const opened = (t) => x.start.split(" / ").some((s) => { const want = tokens(s), all = tokens(t), at = places(want, all), on = at.filter((i) => i >= 0); return want.filter((w, i) => at[i] < 0 && !LIGHT.has(w)).length <= (want.length > 3 ? 1 : 0) && on.length && !all.slice(on[0], on[on.length - 1]).some((w, i) => /^(?:am|is|are|was|were|not)$/.test(w) && !on.includes(on[0] + i)); });
    const list = sentences(text).map((s, i) => [s, C.checkGrammar(s, { past: past && !i })]);
    const all = list.map(([s, f]) => (f ? f.better : s)).join(" ");
    if (x.start && !opened(text) && !opened(all)) return { ok: false, kind: "pola" };
    if (!list.some(([, f]) => f)) return { ok: true };
    return { ok: false, kind: "grammar", fix: { original: String(text).trim(), better: all, whyId: [...new Set(list.filter(([, f]) => f).map(([, f]) => f.whyId))].slice(0, 2).join(" ") }, parts: list.filter(([, f]) => f).map(([, f]) => f) };
  }
  const BACK = 4; // paling banyak soal lama yang ikut keluar lagi
  const oldOnes = (learn, fixes, today) => [
    Object.entries(learn.speak.lupa).filter(([id, x]) => H.byId[id] && x.due <= today).sort((a, b) => a[1].due.localeCompare(b[1].due)).map(([id]) => id),
    L.pendingFixes(learn, fixes, 18).map((f) => ({ original: f.original, better: f.better, whyId: f.whyId || "" }))
  ];
  /** Paket berikutnya: yang belum pernah, lalu yang paling lama tidak dikerjakan. */
  const nextDaily = (learn) => H.SETS.map((s) => s.n).sort((a, b) => (learn.speak.sets[a] || "").localeCompare(learn.speak.sets[b] || "") || a - b)[0];
  /** Soal hari ini. Yang belum selesai dilanjutkan, dan yang pernah salah ikut keluar lagi. */
  function daily(learn, fixes, today = L.dayKey(), more = false) {
    const now = learn.speak.daily;
    if (now && now.date === today && now.list.every((q) => typeof q !== "string" || H.byId[q]) && !(more && now.at >= now.list.length)) return now;
    const set = H.SETS.find((s) => s.n === nextDaily(learn)), [forgot, said] = oldOnes(learn, fixes, today);
    const mine = new Set(set.items.map((x) => x.id)), old = [];
    const a = forgot.filter((id) => !mine.has(id)), b = [...said];
    while (old.length < BACK && (a.length || b.length)) { if (b.length) old.push(b.shift()); if (a.length && old.length < BACK) old.push(a.shift()); }
    const drop = new Set(set.items.filter((x) => x.kind === "arti").slice(-old.length || Infinity).map((x) => x.id));
    const list = set.items.filter((x) => !drop.has(x.id)).map((x) => x.id);
    old.forEach((q, i) => list.splice(1 + i * 5, 0, q));
    return (learn.speak.daily = { date: today, n: set.n, title: set.title, point: set.point, list, at: 0, res: [] });
  }
  /** Isi satu soal. Yang berupa objek adalah kalimat user yang pernah dikoreksi. */
  const question = (q) => (typeof q === "string" ? H.byId[q] : { id: "", kind: "lama", ok: [q.better], said: q.original, why: q.whyId });
  /** first: benar di percobaan pertama. Yang salah keluar lagi besok, lalu hilang setelah dua kali benar di hari berbeda. */
  function keepDaily(learn, q, first, today = L.dayKey()) {
    if (typeof q !== "string") { if (first) learn.fixed[q.better] = (learn.fixed[q.better] || 0) + 1; return; }
    const lupa = learn.speak.lupa, x = H.byId[q];
    if (!x.ok) return; // kalimat bebas sudah tersimpan lewat koreksinya
    if (!first) lupa[q] = { due: L.shift(today, 1), s: 0 };
    else if (lupa[q]) { if (lupa[q].s >= 1) delete lupa[q]; else lupa[q] = { due: L.shift(today, 3), s: 1 }; }
  }
  /** Semua kalimat yang masih perlu diulang, tanpa menunggu giliran besok. */
  const missed = (learn, fixes) => { const [, said] = oldOnes(learn, fixes, ""); return [...said, ...Object.keys(learn.speak.lupa).filter((id) => H.byId[id])]; };

  return { M, H, STAGES, judge, match, daily, question, keepDaily, missed, nextDaily, tokens, fit, opens, pattern, diff, lights, taboo, guessed, covers, repeatScore, stats, sentences, rapor, levelName, misheard, soundPos, soundSide, clear, grade, pairSay, gradePair, indo, mixed, gloss, mixOf, byId, stepDone, stageCount, classOf, currentClass, finish, keepReport, markHard, draw };
})();

if (typeof module !== "undefined") module.exports = SpeakCore;
