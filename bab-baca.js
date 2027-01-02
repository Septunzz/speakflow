/* Jalur Reading: 16 bab dari dasar sampai simulasi. Di sini hanya daftar bab, pemuat, dan penilaiannya. Isi tiap bab ada di folder jalur-baca (b01.js sampai b15.js) dan dimuat saat babnya dibuka. Bab 16 memakai paket 50 soal.
   Bacaan di bab ditulis sendiri untuk SpeakFlow dan tidak dipakai di soal harian atau paket, jadi latihannya tidak membocorkan simulasi.
   Format tiap berkas: BAB_BACA.add(nomor, { teori, contoh, latih, ujian }). teori memakai format di bawah, tiga lainnya memakai format reading.js lengkap dengan alasan tiap pilihan.
     ## Judul      - butir      1. langkah berurutan      > English | Artinya      | kolom | kolom |      baris lain: paragraf
   Kemajuan: learn.jbaca = { nomor soal: jawaban terakhir }, learn.ubaca = { bab: nilai ujian terbaik dalam persen }, learn.mbaca = { bab: 1 kalau materinya sudah dibuka }. Diuji di uji/uji-jalur-baca.js.
   Latihan parafrase memakai pemuat yang sama (jalur-baca/parafrase.js, learn.para = { nomor soal: 0 atau 1 }). learn.jebak = { kode jebakan: berapa kali pilihan seperti itu terpilih }. */
const BAB_BACA = (() => {
  "use strict";
  const node = typeof module !== "undefined";
  const R = node ? require("./reading.js") : READING;
  const STAMP = {"b01": "e1f61a78", "b02": "dac5ddc2", "b03": "3ad3904f", "b04": "6febd9fe", "b05": "39f785f5", "b06": "2f606c1e", "b07": "4e650ebd", "b08": "757d9fe1", "b09": "db39e9f3", "b10": "daaeefb3", "b11": "91462d0f", "b12": "721670d5", "b13": "59ba351c", "b14": "1f747d88", "b15": "d71423a2", "b16": "e668f915", "parafrase": "5845a4c5"}; // versi berkas jalur-baca, diisi bangun.py untuk situs web
  const LULUS = 80;
  /** kind: jenis soal TOEFL yang dilatih sesudah babnya selesai, dengan bacaan panjang dari soal harian. */
  const LIST = [
    ["Dasar membaca", "Fundamentals of Reading", "Membaca per kelompok kata, menemukan inti kalimat, dan mengikuti kata penghubung.", ""],
    ["Membaca sekilas", "Skimming", "Menangkap isi satu bacaan dalam satu sampai dua menit sebelum menjawab soal.", "ide"],
    ["Mencari cepat", "Scanning", "Menemukan nama, tahun, angka, dan istilah tanpa membaca ulang semuanya.", "rinci"],
    ["Kalimat topik", "Topic Sentence", "Menemukan kalimat yang dijelaskan oleh kalimat lain di paragraf itu.", ""],
    ["Gagasan utama", "Main Idea", "Memilih jawaban yang mencakup semua paragraf, tidak terlalu luas dan tidak terlalu sempit.", "ide"],
    ["Arti kata dari konteks", "Vocabulary in Context", "Menebak arti kata dari petunjuk di kalimatnya, lalu mengujinya.", "kata"],
    ["Pembentukan kata", "Word Formation", "Membaca awalan, akar, dan akhiran untuk menebak kata yang belum dikenal.", "kata"],
    ["Kata ganti dan rujukan", "Reference", "Menentukan benda yang dimaksud it, they, this, those, dan such.", "rujuk"],
    ["Rincian", "Factual Information", "Menemukan jawaban yang tertulis di bacaan dengan kata yang berbeda.", "rinci"],
    ["Yang tidak disebut", "Negative Fact", "Mengerjakan soal EXCEPT dan NOT dengan mencoret yang ada buktinya.", "kecuali"],
    ["Simpulan", "Inference", "Mengambil simpulan yang pasti benar dari kalimat di bacaan, tanpa menambah dugaan.", "simpul"],
    ["Tujuan penulis", "Author's Purpose", "Menjawab untuk apa sebuah contoh, angka, atau kalimat dipakai.", "tujuan"],
    ["Susunan bacaan", "Organization", "Mengenali urutan waktu, sebab akibat, perbandingan, serta masalah dan penyelesaian.", "hubung"],
    ["Parafrase", "Paraphrasing", "Mencocokkan dua kalimat yang maknanya sama walaupun katanya berbeda.", "rinci"],
    ["Letak informasi", "Locating Information", "Menjawab soal yang menanyakan di baris mana sesuatu dibahas.", "letak"],
    ["Simulasi penuh", "Full Simulation", "Mengatur waktu 55 menit untuk lima bacaan dan 50 soal.", ""]
  ].map(([title, en, goal, kind], i) => ({ no: i + 1, title, en, goal, kind }));
  const LAST = LIST.length, TAKE = { latih: 6, ujian: 5 }; // banyaknya soal tiap bagian, diperiksa di uji
  const isi = {};

  /** Teks teori menjadi potongan: ["h", teks], ["p", teks], ["ul", [butir]], ["ol", [butir]], ["eg", [[English, arti]]], ["tb", [[sel]]]. */
  function theory(text) {
    const out = [];
    const more = (k, x) => { const last = out[out.length - 1]; if (last && last[0] === k) last[1].push(x); else out.push([k, [x]]); };
    text.trim().split("\n").map((l) => l.trim()).filter(Boolean).forEach((l) => {
      if (l.startsWith("## ")) out.push(["h", l.slice(3)]);
      else if (l.startsWith("- ")) more("ul", l.slice(2));
      else if (/^\d+\. /.test(l)) more("ol", l.replace(/^\d+\. /, ""));
      else if (l.startsWith("> ")) more("eg", l.slice(2).split(" | "));
      else if (l.startsWith("| ")) more("tb", l.replace(/^\| | \|$/g, "").split(" | "));
      else out.push(["p", l]);
    });
    return out;
  }
  function add(no, { teori, contoh = "", latih = "", ujian = "" }) {
    const read = (k, text) => (text ? R.parse(`jb${no}${k}`, "utuh", text) : []);
    isi[no] = { no, teori: theory(teori), contoh: read("c", contoh), latih: read("l", latih), ujian: read("u", ujian) };
  }
  const PARA = "parafrase";
  /** Enam puluh kalimat untuk latihan parafrase, masing-masing dengan satu soal. */
  const addPara = (text) => {
    let n = 0, why = [];
    const full = text.trim().split("\n").flatMap((l) => {
      if (l.startsWith("# ")) { const [pola, en, id] = l.slice(2).split("|").map((x) => x.trim()); n += 1; why = []; return [`# ${pola} | Kalimat ${n}`, `> ${en}|${id}`, "? para | Which of the following best restates the sentence?", "@ 1"]; }
      const m = /^(- .+?) % ([A-Z]+) (.+)$/.exec(l);
      if (m) { why.push(`% ${m[2]}.1 ${m[3]}`); return [m[1]]; }
      return l.startsWith("& ") && why.length ? [l, ...why.splice(0)] : [l];
    });
    isi[PARA] = R.parse("pf", "utuh", full.join("\n"));
  };
  const file = (no) => `jalur-baca/${no === PARA ? no : `b${String(no).padStart(2, "0")}`}.js`;
  const loading = {};
  /** Memuat isi satu bab. Kalau gagal (misalnya internet putus), boleh dicoba lagi. */
  function load(no) {
    if (isi[no]) return Promise.resolve(isi[no]);
    if (node) { new Function("BAB_BACA", require("fs").readFileSync(require("path").join(__dirname, file(no)), "utf8"))(api); return Promise.resolve(isi[no]); }
    return loading[no] = loading[no] || new Promise((ok, bad) => {
      const s = document.createElement("script"), f = file(no), v = STAMP[f.slice(11, -3)], end = (act) => () => { s.remove(); delete loading[no]; act(); };
      s.src = v ? `${f}?v=${v}` : f;
      s.onload = end(() => (isi[no] ? ok(isi[no]) : bad(new Error(f))));
      s.onerror = end(() => bad(new Error(f)));
      document.head.append(s);
    });
  }

  // ---------- Kemajuan ----------
  /** Keadaan satu bab. packs: nilai terbaik paket Reading dalam persen, untuk bab simulasi. */
  function state(learn, no, packs = null) {
    const own = (k) => Object.keys(learn.jbaca).filter((q) => q.startsWith(`jb${no}${k}.`)), did = own("l"), best = no === LAST ? packs : no in learn.ubaca ? learn.ubaca[no] : null;
    const pending = Object.keys(learn.tesBaca?.[no]?.ans || {}).length;
    return { ...LIST[no - 1], read: !!learn.mbaca[no], tried: did.length, right: did.filter((q) => learn.jbaca[q]).length, of: TAKE.latih, best, pending, lulus: best !== null && best >= LULUS };
  }
  const all = (learn, packs) => LIST.map((b) => state(learn, b.no, packs));
  /** Yang dikerjakan berikutnya: { bab, part }. part: materi, latih, atau ujian. null kalau semua bab lulus. */
  function next(learn, packs) {
    const b = all(learn, packs).find((x) => !x.lulus);
    return b ? { bab: b, part: b.pending ? "ujian" : !b.read ? "materi" : b.no === LAST || b.tried >= b.of ? "ujian" : "latih" } : null;
  }
  // Catatan per nomor agar jawaban yang baru salah tidak tertimpa nilai benar lama.
  function record(learn, field, answers, now) {
    for (const [q, ok] of Object.entries(answers)) {
      learn[field][q] = ok ? 1 : 0;
      learn.bacaTurn[q] = now;
    }
  }
  const keep = (learn, answers, now = Date.now()) => record(learn, "jbaca", answers, now);
  const subset = (groups, test) => groups.map((g) => ({ ...g, qs: g.qs.filter((q) => test(q.id)) })).filter((g) => g.qs.length);
  function practiceNext(learn, groups) {
    const fresh = subset(groups, (id) => !(id in learn.jbaca));
    if (fresh.length) return fresh;
    const wrong = subset(groups, (id) => learn.jbaca[id] === 0);
    return wrong.length ? wrong : groups;
  }
  // Hanya satu percobaan per bab yang berjalan. Soal yang sudah dinilai,
  // termasuk yang salah, ikut nilai akhir tanpa perlu dijawab dua kali.
  const examNext = (learn, no, groups) => subset(groups, (id) => !(id in (learn.tesBaca[no]?.ans || {})));
  function examKeep(learn, no, groups, answers, now = Date.now()) {
    const ids = groups.flatMap((g) => g.qs.map((q) => q.id));
    const prev = learn.tesBaca[no]?.ans || {}, ans = {};
    for (const id of ids) {
      if (id in prev) ans[id] = prev[id];
      else if (id in answers) ans[id] = answers[id] ? 1 : 0;
    }
    if (Object.keys(ans).length !== TAKE.ujian) {
      learn.tesBaca[no] = { at: now, ans };
      return null;
    }
    learn.tesBaca[no] = { at: now, ans: {} };
    return done(learn, no, ans);
  }
  /** Mencatat ujian bab. Mengembalikan persennya. */
  function done(learn, no, answers) {
    const a = Object.values(answers), pct = Math.round((100 * a.filter(Boolean).length) / (a.length || 1));
    learn.ubaca[no] = Math.max(learn.ubaca[no] || 0, pct);
    return pct;
  }

  // ---------- Parafrase dan jebakan ----------
  const PARA_OF = 60;
  /** Satu putaran tidak mencampur kalimat baru, koreksi, dan ulangan. */
  function paraState(learn, most = 10) {
    const scores = Object.values(learn.para), left = Math.max(0, PARA_OF - scores.length);
    const wrong = scores.filter((x) => x === 0).length;
    const size = left ? left % most || most : Math.min(most, wrong || PARA_OF);
    return { left, wrong, size, good: scores.length - wrong };
  }
  function paraNext(learn, list, most = 10) {
    const id = (g) => g.qs[0].id;
    const fresh = list.filter((g) => !(id(g) in learn.para));
    if (fresh.length) return fresh.slice(0, fresh.length % most || most);
    const wrong = list.filter((g) => learn.para[id(g)] === 0);
    const at = (g) => learn.bacaTurn[id(g)] || 0;
    return (wrong.length ? wrong : [...list]).sort((a, b) => at(a) - at(b)).slice(0, most);
  }
  const paraKeep = (learn, answers, now = Date.now()) => record(learn, "para", answers, now);
  /** Bab yang melatih cara menghindari tiap jenis jebakan. */
  const OBAT = { OPP: 14, NS: 9, TB: 5, TN: 5, HT: 14, WR: 8, EX: 11, CE: 13, UI: 11, BB: 9, D: 10, AL: 6, TK: 6, ML: 15 };
  const trap = (learn, code) => { if (OBAT[code]) learn.jebak[code] = (learn.jebak[code] || 0) + 1; };
  /** Jebakan yang paling sering terpilih: [{ code, n, pct, bab }]. Baru ditampilkan kalau datanya cukup. */
  function traps(learn, most = 3, least = 5) {
    const list = Object.entries(learn.jebak), sum = list.reduce((s, [, n]) => s + n, 0);
    return sum < least ? [] : list.sort((a, b) => b[1] - a[1]).slice(0, most).map(([code, n]) => ({ code, n, pct: Math.round((100 * n) / sum), bab: LIST[OBAT[code] - 1] }));
  }
  const api = { LIST, LAST, LULUS, TAKE, PARA, PARA_OF, OBAT, isi, add, addPara, load, file, theory, state, all, next, keep, done, practiceNext, examNext, examKeep, paraState, paraNext, paraKeep, trap, traps };
  return api;
})();

if (typeof module !== "undefined") module.exports = BAB_BACA;
