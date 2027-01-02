/* Pembahasan Reading yang bertahap: kata kunci, bukti, padanan makna, jebakan tiap pilihan, dan pelajarannya. Isi per soal ditulis di baca-draf dan dipasang ke itp/r*.js dan bahas-baca/*.js.
   Berkas ini hanya berisi penjelasan umum per jenis soal dan per jenis jebakan, pemuat pembahasan harian, dan letak warna di bacaan. Diuji di uji/uji-kupas.js. */
const KUPAS = (() => {
  "use strict";
  const node = typeof module !== "undefined";
  const R = node ? require("./reading.js") : READING, J = node ? require("./jebakan.js") : JEBAKAN, ARTI = node ? require("./arti-pilihan.js") : ARTI_PILIHAN;
  const STAMP = {"h1": "2c96ef17", "h2": "d8ad2e37", "h3": "aaca1a34", "h4": "0edd3ab3", "h5": "f607fb14", "h6": "a84f7ce1", "p1": "ab03fa42", "p2": "dae3a81e", "p3": "26dd21da", "p4": "2367898d", "p5": "5b3c08a7", "p6": "2c8512d0"}; // versi berkas bahas-baca, diisi bangun.py untuk situs web

  /** Jenis soal: nama, nama Inggrisnya, apa yang dicari, dan yang perlu diingat. */
  const TYPES = {
    ide: ["Gagasan utama", "Main Idea", "Cari pokok yang dibahas semua paragraf, terutama dari kalimat pertamanya.", "Uji jawabannya ke setiap paragraf. Kalau satu paragraf tidak ikut tercakup, pilihannya terlalu sempit."],
    rinci: ["Rincian", "Factual Information", "Cari kalimat yang memuat kata kunci ini, lalu baca juga kalimat sebelum dan sesudahnya.", "Jawaban soal rincian selalu tertulis, biasanya dengan kata lain. Tunjuk dulu kalimatnya, baru pilih."],
    kata: ["Arti kata", "Vocabulary in Context", "Cari katanya, lalu baca satu kalimat penuh untuk melihat petunjuk artinya.", "Yang ditanyakan arti di kalimat itu. Masukkan tiap pilihan ke kalimatnya, lalu pilih yang maknanya tetap."],
    rujuk: ["Kata ganti", "Reference", "Cari kata gantinya, lalu lihat kata benda sebelumnya yang jumlahnya cocok.", "Masukkan jawabannya menggantikan kata itu. Kalimatnya harus tetap masuk akal dan tunggal jamaknya cocok."],
    simpul: ["Simpulan", "Inference", "Cari bukti tentang kata kunci ini, lalu tanyakan: apa yang pasti benar kalau kalimat itu benar?", "Pilih simpulan yang buktinya paling kuat di bacaan. Jangan menambah pengetahuan atau dugaan sendiri."],
    tujuan: ["Tujuan penulis", "Author's Purpose", "Cari bagian yang disebut, lalu lihat kalimat di sekitarnya: bagian itu dipakai untuk apa?", "Yang ditanyakan fungsinya, tidak hanya isinya. Cari kalimat yang sedang didukung atau dijelaskan oleh bagian itu."],
    hubung: ["Sebab dan hubungan", "Cause and Relationship", "Cari dua hal yang dihubungkan, lalu penandanya: because, since, so, therefore, however.", "Tentukan dulu mana sebab dan mana akibat. Pilihan yang salah sering menukar keduanya."],
    kecuali: ["Yang tidak disebut", "Negative Fact", "Cari tiga pilihan yang ada di bacaan, lalu coret satu per satu.", "Soal EXCEPT dan NOT terbalik: yang benar menurut bacaan justru dicoret. Jawabannya yang tidak punya bukti."],
    letak: ["Letak informasi", "Locating Information", "Cari kalimat yang menjawab pertanyaan ini, jangan hanya yang memakai kata yang sama.", "Ubah pertanyaannya menjadi satu kalimat jawaban, lalu cari baris yang isinya sama dengan kalimat itu."],
    // Tiga jenis di bawah hanya dipakai di jalur 16 bab
    topik: ["Kalimat topik", "Topic Sentence", "Cari kalimat yang dijelaskan oleh kalimat lain di paragraf itu.", "Uji kalimat pilihanmu: apakah semua kalimat lain memberi contoh, alasan, atau rincian untuknya? Kalau ya, itulah kalimat topiknya."],
    susun: ["Susunan bacaan", "Organization", "Perhatikan kata penanda di awal kalimat, lalu tanyakan apa hubungan tiap bagian dengan bagian sebelumnya.", "Yang ditanyakan urutan dan hubungan bagiannya. Beri nama tiap paragraf dengan dua atau tiga kata, lalu cocokkan dengan pilihan."],
    para: ["Parafrase", "Paraphrasing", "Cari subjek, verb, dan hubungan di kalimat asalnya, lalu bandingkan satu per satu dengan pilihan.", "Kata boleh berbeda, tetapi pelaku, tindakan, jumlah, dan hubungannya harus sama persis."]
  };
  /** Jenis jebakan: nama, nama Inggrisnya, dan cara menghindarinya. */
  const TRAPS = {
    OPP: ["Berlawanan", "Opposite Meaning", "Pilihan ini memakai kata dari bacaan, tetapi maknanya terbalik. Periksa kata yang membalik arah, seperti not, however, unlike, dan rather than."],
    NS: ["Tidak disebut", "Not Stated", "Pilihan ini terdengar masuk akal, tetapi tidak ada kalimat yang mengatakannya. Kalau buktinya tidak bisa ditunjuk, coret."],
    TB: ["Terlalu luas", "Too Broad", "Pilihan ini mencakup lebih banyak daripada yang dibahas bacaan. Bandingkan cakupannya dengan isi tiap paragraf."],
    TN: ["Terlalu sempit", "Too Narrow", "Pilihan ini hanya benar untuk satu bagian kecil. Jawaban gagasan utama harus mencakup semua paragraf."],
    HT: ["Setengah benar", "Half True", "Sebagian pilihan ini benar, sebagian lagi tidak. Baca sampai kata terakhir, karena satu kata yang salah membuat semuanya salah."],
    WR: ["Salah rujukan", "Wrong Reference", "Keterangannya ada di bacaan, tetapi milik benda atau orang lain. Pastikan siapa yang sedang dibicarakan kalimat itu."],
    EX: ["Terlalu mutlak", "Extreme Language", "Ada kata mutlak seperti all, never, only, atau always yang tidak didukung bacaan."],
    CE: ["Sebab akibat tertukar", "Wrong Cause and Effect", "Kedua hal ini memang ada, tetapi hubungannya terbalik atau tidak ada. Tanyakan mana yang terjadi lebih dulu."],
    UI: ["Simpulan tanpa bukti", "Unsupported Inference", "Simpulan ini menambah dugaan sendiri. Simpulan yang benar harus pasti benar kalau kalimat di bacaan benar."],
    BB: ["Benar, bukan yang ditanya", "True but Irrelevant", "Isinya sesuai bacaan, tetapi tidak menjawab pertanyaan ini. Baca lagi pertanyaannya sebelum memilih."],
    D: ["Disebut di bacaan", "Mentioned", "Ini ada di bacaan. Di soal EXCEPT atau NOT, yang ada di bacaan harus dicoret."],
    AL: ["Arti lain kata itu", "Wrong Sense", "Kata itu memang bisa berarti demikian, tetapi tidak di kalimat ini. Lihat kata benda yang ada di dekatnya."],
    TK: ["Tidak cocok di kalimat", "Wrong Meaning", "Masukkan pilihan ini ke kalimatnya. Kalau maknanya berubah atau bertabrakan dengan petunjuknya, coret."],
    ML: ["Membahas hal lain", "Different Point", "Kalimat itu punya kata yang mirip, tetapi isinya tidak menjawab pertanyaan."]
  };

  // ---------- Pembahasan per soal ----------
  let signOf = null; // L.askSign, dipasang oleh yang memakai supaya berkas ini tidak bergantung pada learn-core
  const use = (sign) => { signOf = sign; };
  const groupOf = (q) => q.id.slice(0, q.id.lastIndexOf("."));
  /** { why, pairs, traps } untuk satu soal, atau null kalau belum dimuat atau soalnya sudah berubah. traps mengikuti urutan q.wrong. */
  function of(q) {
    if (q.traps && q.traps.length === 3) return { why: q.why, pairs: q.pairs || [], traps: q.traps };
    const m = (R.more[groupOf(q)] || { qs: {} }).qs[q.id];
    // Pilihan soal letak ditulis sebagai nomor kalimat di naskahnya
    const no = (x) => String(q.spots[x] + 1), same = q.spots ? { q: q.q, right: no(q.right), wrong: q.wrong.map(no) } : q;
    return m && m.traps.length === 3 && (!signOf || m.sign === signOf(same)) ? m : null;
  }
  const coreOf = (g) => g.core || (R.more[g.id] || {}).core || null;
  /** Berkas pembahasan harian: lima bacaan per berkas. Paket sudah membawa pembahasannya sendiri. */
  const fileOf = (id) => { const m = /^(utuh|akademik)(\d+)\.0$/.exec(id); return m ? `${m[1] === "utuh" ? "h" : "p"}${Math.ceil(+m[2] / 5)}` : null; };
  const loading = {};
  function load(groups) {
    const files = [...new Set(groups.filter((g) => !R.more[g.id]).map((g) => fileOf(g.id)).filter(Boolean))];
    if (node) { files.forEach((f) => new Function("READING", require("fs").readFileSync(require("path").join(__dirname, "bahas-baca", `${f}.js`), "utf8"))(R)); return Promise.resolve([true]); }
    return Promise.all(files.map((f) => loading[f] = loading[f] || new Promise((ok) => {
      const s = document.createElement("script");
      s.src = `bahas-baca/${f}.js${STAMP[f] ? `?v=${STAMP[f]}` : ""}`;
      s.onload = () => { s.remove(); ok(true); };
      s.onerror = () => { s.remove(); delete loading[f]; ok(false); };
      document.head.append(s);
    })));
  }
  /** Arti pilihan di soal kosakata. */
  const arti = (t) => ARTI[t.toLowerCase()] || "";

  // ---------- Kata kunci dan warna ----------
  const COMMON = new Set("a an the and or but nor so if as at by for from in into of off on onto out over to up down with without about after before between during than that this these those there their they them its it he she his her him we our you your who whom whose which what when where why how is are was were be been being do does did have has had can could may might must shall should will would not no yes all any some each every most more many much few less least other others another one two three four following passage passages author authors according mention mentions mentioned state stated states statement imply implies implied infer inferred suggest suggests suggested describe describes described discuss discusses discussed explain explains explained indicate indicates indicated refer refers referred word words phrase phrases closest meaning mainly main idea topic purpose paragraph sentence line lines except true also because likely probably best example examples given used use reason reasons important compare compares give gives learn tell tells answer question list listed writer support supported conclude concluded attitude toward opinion view primarily purpose".split(" "));
  /** Kata kunci pertanyaan, paling banyak lima. Soal kata dan kata ganti: kata yang ditanyakan. */
  function keys(q) {
    const said = /^(kata|rujuk)$/.test(q.type) && /"([^"]+)"/.exec(q.q);
    if (said) return [said[1]];
    const out = [];
    for (const m of q.q.matchAll(/[A-Za-z][A-Za-z'-]*[A-Za-z]|\d[\d,.]*\d/g)) { const w = m[0].replace(/'s$/, ""); if ((w.length > 2 || /^\d/.test(w)) && !COMMON.has(w.toLowerCase()) && !out.some((x) => J.stem(x) === J.stem(w))) out.push(w); }
    return out.slice(0, 5);
  }
  const fold = (t) => t.replace(/[“”]/g, '"').replace(/’/g, "'").toLowerCase();
  /** Letak frasa di kalimat: [awal, akhir] tiap potongan. "..." di frasa berarti ada bagian yang dilompati. */
  function spans(sentence, phrase) {
    const s = fold(sentence), out = []; let from = 0;
    for (const p of fold(phrase).split(/ ?\.\.\. ?/).map((x) => x.replace(/^[,;. ]+|[,;. ]+$/g, "")).filter(Boolean)) { const i = s.indexOf(p, from); if (i < 0) return []; out.push([i, i + p.length]); from = i + p.length; }
    return out;
  }
  /** Letak subjek dan verb utama di kalimat yang dibedah: { from, to, c }. Hanya kata utuh yang dihitung, jadi "it" tidak kena di dalam "citizens".
      Verb dicari berurutan. Kata ganti yang muncul beberapa kali diambil yang paling dekat di depan verbnya. */
  function coreMarks(en, c) {
    const s = fold(en), whole = (i, n) => !/[a-z0-9]/.test(s[i - 1] || " ") && !/[a-z0-9]/.test(s[i + n] || " ");
    const every = (x) => { const out = []; for (let i = s.indexOf(x); i >= 0; i = s.indexOf(x, i + 1)) if (whole(i, x.length)) out.push(i); return out; };
    const split = (t) => fold(t).split(/ ?\.\.\. ?/).filter(Boolean), v = [], sub = []; let from = 0;
    for (const t of c.v) {
      const [a, b] = split(t), may = every(a).filter((x) => x >= from); let i = may.find((x) => c.s.some((y) => s.slice(0, x).endsWith(`${fold(y)} `)));
      if (i === undefined) i = may[0];
      if (b) { const j = every(b).find((x) => x > may[0]); i = may.filter((x) => x < j).pop(); if (i === undefined) return []; v.push({ from: i, to: i + a.length, c: "v" }, { from: j, to: j + b.length, c: "v" }); from = j + b.length; continue; }
      if (i === undefined) return [];
      v.push({ from: i, to: i + a.length, c: "v" }); from = i + a.length;
    }
    const gap = (i, n) => Math.min(...v.map((m) => (m.from >= i + n ? m.from - i - n : 1e4)));
    for (const t of c.s) {
      const [a] = split(t), free = every(a).filter((i) => !sub.some((m) => i < m.to && m.from < i + a.length));
      if (!free.length) return [];
      const i = /^(it|he|she|they|we|you|i|this|that|these|those)$/.test(a) ? free.reduce((x, y) => (gap(y, a.length) < gap(x, a.length) ? y : x)) : free[0];
      sub.push({ from: i, to: i + a.length, c: "s" });
    }
    return [...sub, ...v].sort((x, y) => x.from - y.from);
  }
  const KAKU = new Set(["requiring much work", "without contact with others", "very difficult", "not true", "evidence", "all the time", "never known before", "not on purpose", "make bad", "working alone"]);
  /** Kalimat bukti dengan kata yang ditanyakan diganti jawabannya: [sebelum, pengganti, sesudah], atau "" kalau tidak bisa diganti begitu saja.
      a: rentang yang ditanyakan. Untuk kata ganti di dalam frasa ("they" in the phrase "when they die"), yang diganti hanya kata gantinya. */
  function swap(g, q, a) {
    if (!a || !/^(kata|rujuk)$/.test(q.type)) return "";
    const en = g.lines[a.line].en; let { from, to } = a, t = q.right, plus = "";
    if (q.type === "rujuk") {
      const first = (q.q.match(/"([^"]+)"/) || [])[1] || "", i = first ? en.slice(from, to).search(new RegExp(`(?<![A-Za-z])${first.replace(/[^A-Za-z ]/g, ".")}(?![A-Za-z])`, "i")) : -1;
      if (i < 0) return "";
      const last = /\bthen to$/.test(q.q.trim()) ? en.slice(from, to).toLowerCase().lastIndexOf(first.toLowerCase()) : i; // "first to the seed and then to"
      from += last; to = from + first.length;
      const pos = /\bthe (position|size|number|shape|color|cost|age|weight|speed) of$/i.exec(q.q.trim()), before = en.slice(0, from), after = en.slice(to);
      if (pos) t = `the ${pos[1]} of ${t}`;
      else if (!/^(it|they|them|that|those|this|these|he|she|him|ones?|its|their|his|her)$/i.test(first)) return "";
      // Yang tidak bisa ditukar begitu saja: "finds them all", "do it", "those who" untuk orang yang sudah disebut dengan who
      if (/^ all\b/.test(after) || (/\bdo $/.test(before) && /^\w+ing\b/.test(t)) || (/^ who\b/.test(after) && / who /.test(t))) return "";
      const bare = !/^(the|an?|his|her|its|their|[A-Z][a-z]+)\b/.test(t) && !/['’]s?$/.test(t), owns = /^(its|their|his|her)$/i.test(first), alone = !/^ [a-z]/.test(after) || /^ (to|in|into|at|as|for|with|and|by|from|when|that|because|on)\b/.test(after);
      if (owns && !(first.toLowerCase() === "her" && alone)) {
        if (/^his$/i.test(first) && alone) t = bare ? `his ${t}` : t;
        else if (/ (of|in|from) /.test(t)) return "";
        else if (!/(['’]s|s['’])$/.test(t)) plus = /s$/.test(t) ? "'" : "'s";
      } else if (/^ones?$/i.test(first) && /\b(a|an|the|another|this|that|each) (\w+ )?$/i.test(before)) t = t.replace(/^(an?|the) /i, "");
      else if (/^one$/i.test(first) && /\bonly $/.test(before)) t = t.replace(/^an? /, "one ");
      else if (bare && (/\b(one|most|more|some|many|both|each|none|all|several|million) of $/.test(before) || (/^th(at|ose)$/i.test(first) && /^ of\b/.test(after)))) t = `the ${t}`;
    }
    const up = /^[A-Z]/.test(en[from]) && !en.slice(0, from).replace(/["']/g, "").trim();
    if (up) t = t[0].toUpperCase() + t.slice(1); else if (/^(The|A|An|Their|Its|His|Her) /.test(t) && !/^[A-Z][a-z]+ [A-Z]/.test(t)) t = t[0].toLowerCase() + t.slice(1);
    const after = en.slice(to); let before = en.slice(0, from);
    // Arti yang berupa penjelasan tidak selalu muat di kalimatnya: "so requiring much work that", "throw away it"
    if (q.type === "kata" && (KAKU.has(q.right.toLowerCase()) || (/^ (it|them)\b/.test(after) && /^\w+ (away|up|out|off|down|back|wrong)$/.test(t)) || (/^an? /.test(t) && /[a-z] $/.test(before) && !/\b(is|was|as|be|by|of|with|to|in|for|into|from) $/.test(before)))) return "";
    before = before.replace(/\b(a|an) $/i, (m, x) => { const v = /^([aio]|e(?!u)|u(?!ni|s[eu]))/i.test(t) && !/^one\b/i.test(t) ? "an" : "a"; return `${x[0] === "A" ? v[0].toUpperCase() + v.slice(1) : v} `; });
    return [before, t + plus, after];
  }
  /** Warna di kalimat ke-i: { from, to, c }. c: p = padanan, k = kata kunci pertanyaan. */
  function marks(g, q, i) {
    const en = g.lines[i].en, out = [], note = of(q);
    if (!q.at.includes(i)) return out;
    if (note) note.pairs.forEach(([a]) => spans(en, a).forEach(([from, to]) => out.push({ from, to, c: "p" })));
    if (!/^(kata|rujuk)$/.test(q.type)) { const ks = keys(q).map(J.stem); for (const m of en.matchAll(/[A-Za-z][A-Za-z'-]*|\d[\d,.]*\d/g)) if (ks.includes(J.stem(m[0])) && !COMMON.has(m[0].toLowerCase())) { const at = { from: m.index, to: m.index + m[0].length, c: "k" }; if (!out.some((x) => x.from < at.to && at.from < x.to)) out.push(at); } }
    return out.sort((a, b) => a.from - b.from).filter((x, n, all) => !all.slice(0, n).some((y) => y.to > x.from));
  }
  /** Yang perlu diingat sesudah soal ini: cara menghindari jebakan yang kena, lalu aturan jenis soalnya. */
  function lesson(q, pick) {
    const note = of(q), k = pick ? q.wrong.indexOf(pick) : -1, t = note && k >= 0 ? TRAPS[note.traps[k].code] : null;
    return [...(t ? [`Kamu kena jebakan "${t[0].toLowerCase()}" (${t[1]}). ${t[2]}`] : []), TYPES[q.type][3]];
  }
  return { TYPES, TRAPS, use, of, coreOf, fileOf, load, arti, keys, spans, swap, coreMarks, marks, lesson };
})();

if (typeof module !== "undefined") module.exports = KUPAS;
