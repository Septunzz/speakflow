/* 30 paket simulasi TOEFL ITP Level 1, masing-masing 50 soal listening, 50 soal structure, dan 50 soal reading. Ditulis sendiri untuk SpeakFlow, bukan soal resmi ETS.
   Isinya di folder itp (l01.js sampai l30.js untuk listening, s01.js sampai s30.js untuk structure, r01.js sampai r30.js untuk reading) dan baru dimuat saat paketnya dibuka.
   Format tiap berkas: ITP.add(nomor, "listen", { a, b, c }) memakai format toefl.js, ITP.add(nomor, "struct", { a, b }) memakai format struktur.js, atau ITP.add(nomor, "read", { r }) memakai format reading.js. */
const ITP = (() => {
  "use strict";
  const node = typeof module !== "undefined";
  const T = node ? require("./toefl.js") : TOEFL, R = node ? require("./reading.js") : READING, S = node ? require("./struktur.js") : STRUCT;
  const TOTAL = 30;
  const STAMP = {"l01": "8d0b927a", "l02": "e53666d6", "l03": "3f491958", "l04": "ccc22001", "l05": "d35e64ec", "l06": "02ec6ab9", "l07": "0b47f2bb", "l08": "111c1208", "l09": "eeb62d57", "l10": "ea137790", "l11": "25fe0383", "l12": "f959c813", "l13": "528906c1", "l14": "f44a9acf", "l15": "511f00eb", "l16": "6ae46d2a", "l17": "3ac74345", "l18": "16006524", "l19": "8427c182", "l20": "1f7700f5", "l21": "0c9e53a9", "l22": "b3a298e8", "l23": "5bacef18", "l24": "3d3f4db7", "l25": "9c954776", "l26": "25cc5085", "l27": "07f68360", "l28": "653d388c", "l29": "0e7e5318", "l30": "da0f7c53", "r01": "35e5cf57", "r02": "3a81e504", "r03": "7b402bd5", "r04": "cce2cc50", "r05": "571d8538", "r06": "b8cc08d2", "r07": "6e798617", "r08": "fba4be35", "r09": "d8d03f04", "r10": "ee19e1eb", "r11": "29892759", "r12": "a27a9ce3", "r13": "c05c48f1", "r14": "8f0d1f85", "r15": "7ff31b9a", "r16": "7f5f4913", "r17": "6fd4e39c", "r18": "cc0b64ff", "r19": "1d51bcf8", "r20": "078a9c09", "r21": "852184a2", "r22": "ba926068", "r23": "e87906f1", "r24": "b2f96e46", "r25": "2c81a6c2", "r26": "3370d5d8", "r27": "c6d8bfe5", "r28": "feaa6d79", "r29": "c339a831", "r30": "927b8fdd", "s01": "cba97e48", "s02": "89579384", "s03": "8ddc485b", "s04": "f3c7a251", "s05": "1cf71adb", "s06": "a5a01fb9", "s07": "2258fd48", "s08": "6dbc1528", "s09": "cbb68c37", "s10": "3c48434e", "s11": "6fafa9ec", "s12": "b2646ba1", "s13": "dcff863a", "s14": "1ee63c34", "s15": "0184da1c", "s16": "8e961ec9", "s17": "86245d88", "s18": "5af4d491", "s19": "bd0adc52", "s20": "ac0d2ea7", "s21": "22270688", "s22": "7781b52b", "s23": "b309c505", "s24": "685387a3", "s25": "92f9c32b", "s26": "4280ae13", "s27": "577e6323", "s28": "8debd76e", "s29": "2eaada90", "s30": "1c055526"}; // versi berkas (kuncinya l01 sampai s30), diisi bangun.py untuk situs web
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
