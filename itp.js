/* 30 paket simulasi TOEFL ITP Level 1, masing-masing 50 soal listening, 50 soal structure, dan 50 soal reading. Ditulis sendiri untuk SpeakFlow, bukan soal resmi ETS.
   Isinya di folder itp (l01.js sampai l30.js untuk listening, s01.js sampai s30.js untuk structure, r01.js sampai r30.js untuk reading) dan baru dimuat saat paketnya dibuka.
   Format tiap berkas: ITP.add(nomor, "listen", { a, b, c }) memakai format toefl.js, ITP.add(nomor, "struct", { a, b }) memakai format struktur.js, atau ITP.add(nomor, "read", { r }) memakai format reading.js. */
const ITP = (() => {
  "use strict";
  const node = typeof module !== "undefined";
  const T = node ? require("./toefl.js") : TOEFL, R = node ? require("./reading.js") : READING, S = node ? require("./struktur.js") : STRUCT;
  const TOTAL = 30;
  const STAMP = {"l01": "66e23586", "l02": "90181bd7", "l03": "8840bc73", "l04": "c657c4d3", "l05": "fc209756", "l06": "192bf821", "l07": "967ec644", "l08": "c358c49d", "l09": "135a2393", "l10": "0080bac5", "l11": "a28c93d6", "l12": "9f3d8977", "l13": "b1d67ba9", "l14": "01c0060b", "l15": "dcaec872", "l16": "df005121", "l17": "7cd9b994", "l18": "ee709425", "l19": "12669229", "l20": "051b3718", "l21": "649a8c66", "l22": "f058995f", "l23": "51d7769e", "l24": "a8c9e141", "l25": "13873dd7", "l26": "4164aad5", "l27": "d2e11a5e", "l28": "6c5e0df4", "l29": "6c20fc8e", "l30": "52d515af", "r01": "57c61d8f", "r02": "2a5a73f6", "r03": "cc316bb1", "r04": "be337ab5", "r05": "8a237704", "r06": "c2daf639", "r07": "f025b652", "r08": "d4a015dd", "r09": "db793753", "r10": "18651710", "r11": "95fcf027", "r12": "cab1687f", "r13": "c592b70e", "r14": "75943440", "r15": "a3ee5b7e", "r16": "a23c9d35", "r17": "d845a19b", "r18": "23debce6", "r19": "6815b562", "r20": "700877ef", "r21": "cd8da467", "r22": "de8e9f96", "r23": "ed68679c", "r24": "cde3d2e6", "r25": "2ab14fc7", "r26": "2ffbd5a3", "r27": "52dfea2d", "r28": "a17cbdf6", "r29": "a56fe6ad", "r30": "d1a10c5b", "s01": "9caf788e", "s02": "a2235dec", "s03": "c273abc2", "s04": "69837a9a", "s05": "bd72efd6", "s06": "cbaa546e", "s07": "f3bd418f", "s08": "f4056c32", "s09": "72f3fa67", "s10": "dcd313d9", "s11": "0dd71e4c", "s12": "0a817787", "s13": "b867f5a8", "s14": "8eaf883f", "s15": "c22b219f", "s16": "bbe5964c", "s17": "b5d6fef6", "s18": "97132ff8", "s19": "8a06b021", "s20": "f408b356", "s21": "c9e730d6", "s22": "dacc5d08", "s23": "4646323f", "s24": "c7ceb572", "s25": "45833855", "s26": "741dabbb", "s27": "84ce4101", "s28": "3fc24de4", "s29": "65917d76", "s30": "52a21a2b"}; // versi berkas (kuncinya l01 sampai s30), diisi bangun.py untuk situs web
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
