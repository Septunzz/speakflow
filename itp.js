/* 30 paket simulasi TOEFL ITP Level 1, masing-masing 50 soal listening, 50 soal structure, dan 50 soal reading. Ditulis sendiri untuk SpeakFlow, bukan soal resmi ETS.
   Isinya di folder itp (l01.js sampai l30.js untuk listening, s01.js sampai s30.js untuk structure, r01.js sampai r30.js untuk reading) dan baru dimuat saat paketnya dibuka.
   Format tiap berkas: ITP.add(nomor, "listen", { a, b, c }) memakai format toefl.js, ITP.add(nomor, "struct", { a, b }) memakai format struktur.js, atau ITP.add(nomor, "read", { r }) memakai format reading.js. */
const ITP = (() => {
  "use strict";
  const node = typeof module !== "undefined";
  const T = node ? require("./toefl.js") : TOEFL, R = node ? require("./reading.js") : READING, S = node ? require("./struktur.js") : STRUCT;
  const TOTAL = 30;
  const STAMP = {"l01": "538a97a2", "l02": "d7ec2b6c", "l03": "e8761954", "l04": "13013ef4", "l05": "0f48bbd8", "l06": "5a34dd96", "l07": "e06d4788", "l08": "6871882d", "l09": "89f4aa26", "l10": "a90af217", "l11": "25fe0383", "l12": "f959c813", "l13": "528906c1", "l14": "f44a9acf", "l15": "511f00eb", "l16": "6ae46d2a", "l17": "3ac74345", "l18": "16006524", "l19": "8427c182", "l20": "1f7700f5", "l21": "0c9e53a9", "l22": "b3a298e8", "l23": "5bacef18", "l24": "3d3f4db7", "l25": "9c954776", "l26": "25cc5085", "l27": "07f68360", "l28": "653d388c", "l29": "0e7e5318", "l30": "da0f7c53", "r01": "35e5cf57", "r02": "3a81e504", "r03": "cdaf99f6", "r04": "cce2cc50", "r05": "656b3ebc", "r06": "b8cc08d2", "r07": "6e798617", "r08": "56d426c8", "r09": "d8d03f04", "r10": "ee19e1eb", "r11": "9b86bfff", "r12": "a27a9ce3", "r13": "c9379905", "r14": "8f0d1f85", "r15": "47819ae7", "r16": "7f5f4913", "r17": "6fd4e39c", "r18": "cc0b64ff", "r19": "8396845f", "r20": "737753c0", "r21": "852184a2", "r22": "7db92747", "r23": "e87906f1", "r24": "b2f96e46", "r25": "b3a35ad1", "r26": "4288fe57", "r27": "c6d8bfe5", "r28": "f449ec2c", "r29": "2bdd6145", "r30": "927b8fdd", "s01": "a5661330", "s02": "a5cc2e4f", "s03": "bfa57f1f", "s04": "a17c564e", "s05": "c566489e", "s06": "e71a16b2", "s07": "1b195de6", "s08": "f11d2b3a", "s09": "8ca3d5ba", "s10": "7a3f02f3", "s11": "ad79456a", "s12": "bb62b810", "s13": "7492cfd3", "s14": "120faa28", "s15": "5ed7d2b2", "s16": "bc529215", "s17": "ba81d799", "s18": "f384a304", "s19": "2c9af63b", "s20": "c6978f1a", "s21": "56a95dd3", "s22": "ab9a5f96", "s23": "9d891a3f", "s24": "69d83573", "s25": "dd5f3cc0", "s26": "db186074", "s27": "1ed51fde", "s28": "9bd5d152", "s29": "3c691e55", "s30": "13f75057"}; // versi berkas (kuncinya l01 sampai s30), diisi bangun.py untuk situs web
  const tests = {};
  const HEAD = { listen: "", struct: "s", read: "r" }; // awal id: itp1, sitp1, ritp1
  const idOf = (skill, n) => `${HEAD[skill]}itp${n}`;
  /** Nomor paket dan jenisnya dari id simulasi, atau null kalau bukan paket ITP. */
  const where = (id) => { const m = /^([rs]?)itp(\d+)$/.exec(id); return m && +m[2] >= 1 && +m[2] <= TOTAL ? { skill: Object.keys(HEAD).find((k) => HEAD[k] === m[1]), n: +m[2] } : null; };
  const KINDS = { a: "pendek", b: "panjang", c: "kuliah" };
  function add(n, skill, text) {
    const id = idOf(skill, n);
    tests[id] = skill === "struct"
      ? { id, n, skill, title: `TOEFL ITP Structure, paket ${n}`, minutes: 31, groups: S.pack(id, text) }
      : skill === "read"
      ? { id, n, skill, title: `TOEFL ITP Reading, paket ${n}`, minutes: 55, groups: R.parse(`${id}a`, "akademik", text.r) }
      : { id, n, skill, title: `TOEFL ITP Listening, paket ${n}`, groups: Object.entries(KINDS).flatMap(([k, kind]) => T.parse(`${id}${k}`, kind, text[k])) };
  }
  /** Structure bisa dikerjakan 50 soal, atau 40 soal persis ujian ITP: 15 pilihan ganda dan 25 error analysis dalam 25 menit. */
  const REAL = { of: 40, minutes: 25, take: { pilih: 15, salah: 25 } };
  const asked = (test, of) => (test.skill === "struct" && of === REAL.of ? test.groups.map((g) => ({ ...g, qs: g.qs.slice(0, REAL.take[g.kind]) })) : test.groups);
  /** Petunjuk yang dibacakan sebelum setiap Part listening. Boleh dilewati. */
  const guide = {
    pendek: { say: [["n", "Part A."], ["n", "In this part, you will hear short conversations between two people. After each conversation, you will hear one question."], ["n", "The conversations and the questions are played only once."], ["n", "When you have heard the question, choose the best of the four answers on your screen."], ["n", "Here is an example."], ["m", "Is there any coffee left?"], ["f", "You just drank the last cup."], ["n", "What does the woman mean?"]],
      id: "Kamu akan mendengar percakapan pendek, masing-masing diikuti satu pertanyaan. Semuanya hanya diputar satu kali.", options: ["There is no more coffee.", "She does not drink coffee.", "The man should make some tea.", "The cup is on the table."], why: "Laki-laki itu baru saja meminum cangkir terakhir, jadi kopinya habis. Jawabannya A." },
    panjang: { say: [["n", "Part B."], ["n", "In this part, you will hear longer conversations. After each conversation, you will hear several questions."], ["n", "The conversations and the questions are played only once."]], id: "Kamu akan mendengar percakapan panjang, masing-masing diikuti empat pertanyaan." },
    kuliah: { say: [["n", "Part C."], ["n", "In this part, you will hear several talks. After each talk, you will hear some questions."], ["n", "The talks and the questions are played only once."]], id: "Kamu akan mendengar penjelasan atau kuliah singkat, masing-masing diikuti empat pertanyaan." }
  };
  const file = (id) => { const w = where(id); return `itp/${w.skill[0]}${String(w.n).padStart(2, "0")}.js`; };
  const loading = {};
  /** Memuat satu paket. Kalau gagal (misalnya internet putus), boleh dicoba lagi. */
  function load(id) {
    if (tests[id]) return Promise.resolve(tests[id]);
    return loading[id] = loading[id] || new Promise((ok, bad) => {
      const s = document.createElement("script");
      const f = file(id), v = STAMP[f.slice(4, -3)];
      s.src = v ? `${f}?v=${v}` : f;
      s.onload = () => { s.remove(); delete loading[id]; tests[id] ? ok(tests[id]) : bad(new Error(id)); };
      s.onerror = () => { s.remove(); delete loading[id]; bad(new Error(id)); };
      document.head.append(s);
    });
  }
  const api = { TOTAL, REAL, guide, add, load, idOf, where, file, asked, tests };
  /** Hanya untuk uji dan pembuatan rekaman di komputer. */
  api.readAll = () => { const fs = require("fs"), path = require("path"); const miss = []; for (const skill of Object.keys(HEAD)) for (let n = 1; n <= TOTAL; n++) { const id = idOf(skill, n), f = path.join(__dirname, file(id)); if (fs.existsSync(f)) { if (!tests[id]) new Function("ITP", fs.readFileSync(f, "utf8"))(api); } else miss.push(id); } return miss; };
  return api;
})();

if (typeof module !== "undefined") module.exports = ITP;
