/* 30 paket simulasi TOEFL ITP Level 1, masing-masing 50 soal listening, 50 soal structure, dan 50 soal reading. Ditulis sendiri untuk SpeakFlow, bukan soal resmi ETS.
   Isinya di folder itp (l01.js sampai l30.js untuk listening, s01.js sampai s30.js untuk structure, r01.js sampai r30.js untuk reading) dan baru dimuat saat paketnya dibuka.
   Format tiap berkas: ITP.add(nomor, "listen", { a, b, c }) memakai format toefl.js, ITP.add(nomor, "struct", { a, b }) memakai format struktur.js, atau ITP.add(nomor, "read", { r }) memakai format reading.js. */
const ITP = (() => {
  "use strict";
  const node = typeof module !== "undefined";
  const T = node ? require("./toefl.js") : TOEFL, R = node ? require("./reading.js") : READING, S = node ? require("./struktur.js") : STRUCT;
  const TOTAL = 30;
  const STAMP = {"l01": "66e23586", "l02": "90181bd7", "l03": "8840bc73", "l04": "c657c4d3", "l05": "fc209756", "l06": "192bf821", "l07": "967ec644", "l08": "c358c49d", "l09": "135a2393", "l10": "0080bac5", "l11": "a28c93d6", "l12": "9f3d8977", "l13": "b1d67ba9", "l14": "01c0060b", "l15": "dcaec872", "l16": "df005121", "l17": "7cd9b994", "l18": "ee709425", "l19": "12669229", "l20": "051b3718", "l21": "649a8c66", "l22": "f058995f", "l23": "51d7769e", "l24": "a8c9e141", "l25": "13873dd7", "l26": "4164aad5", "l27": "d2e11a5e", "l28": "6c5e0df4", "l29": "6c20fc8e", "l30": "52d515af", "r01": "5ab139e1", "r02": "d7949250", "r03": "eb601249", "r04": "95678a50", "r05": "340a042f", "r06": "865ca618", "r07": "6cb8b379", "r08": "7b757dc7", "r09": "93c5a298", "r10": "38c2ae44", "r11": "c2e818d0", "r12": "b80afe65", "r13": "92508853", "r14": "3fcd6465", "r15": "7d1a59c1", "r16": "5e8e8302", "r17": "26239e7e", "r18": "cb05d378", "r19": "68c0dd58", "r20": "f042d15f", "r21": "e76d578a", "r22": "468dbd71", "r23": "2a8d69b1", "r24": "93ce2d3d", "r25": "bfbeaab4", "r26": "5fe90cd5", "r27": "5f83eef5", "r28": "dee8bf4e", "r29": "a5a6fd9e", "r30": "d2adce4b", "s01": "cdc05574", "s02": "7dde7d9a", "s03": "7e6ec98f", "s04": "a9c1a250", "s05": "983f74e9", "s06": "74c8d8a5", "s07": "1075a1b2", "s08": "eb272836", "s09": "402e52b6", "s10": "919d2bac", "s11": "bf32b66e", "s12": "3b3e7f49", "s13": "ae78a53b", "s14": "d2fe3bc3", "s15": "b35227f0", "s16": "d6e542f3", "s17": "2c0fbc88", "s18": "2eb72f44", "s19": "c852bbcf", "s20": "47a6a8a9", "s21": "794d0e18", "s22": "20005504", "s23": "bc06b626", "s24": "d72d860b", "s25": "8025a272", "s26": "c6993061", "s27": "83c82199", "s28": "056486a5", "s29": "de479d48", "s30": "3f05f7e5"}; // versi berkas (kuncinya l01 sampai s30), diisi bangun.py untuk situs web
  const tests = {};
  const HEAD = { listen: "", struct: "s", read: "r" }; // awal id: itp1, sitp1, ritp1
  const idOf = (skill, n) => `${HEAD[skill]}itp${n}`;
  /** Nomor paket dan jenisnya dari id simulasi, atau null kalau bukan paket ITP. */
  const where = (id) => { const m = /^([rs]?)itp(\d+)$/.exec(id); return m && +m[2] >= 1 && +m[2] <= TOTAL ? { skill: Object.keys(HEAD).find((k) => HEAD[k] === m[1]), n: +m[2] } : null; };
  const KINDS = { a: "pendek", b: "panjang", c: "kuliah" };
  /** Urutan soal structure diacak tetap per paket, dan materi yang sama tidak berurutan. Id soalnya tidak berubah. */
  function mix(qs) {
    const h = (s) => { let x = 7; for (const c of s) { x = Math.imul(x ^ c.charCodeAt(0), 0x5bd1e995); x ^= x >>> 13; } return Math.imul(x ^ (x >>> 15), 0x85ebca6b) >>> 0; };
    const left = [...qs].sort((a, b) => h(a.id) - h(b.id)), out = [];
    while (left.length) { const last = out.length && out[out.length - 1].type, i = left.findIndex((q) => q.type !== last); out.push(...left.splice(Math.max(i, 0), 1)); }
    return out;
  }
  function add(n, skill, text) {
    const id = idOf(skill, n), was = skill === "struct" && S.pack(id, text); // was: urutan lama, untuk membuka hasil yang disimpan sebelum urutannya diacak
    tests[id] = skill === "struct"
      ? { id, n, skill, title: `TOEFL ITP Structure, paket ${n}`, minutes: 31, groups: was.map((g) => ({ ...g, qs: mix(g.qs) })), was }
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
