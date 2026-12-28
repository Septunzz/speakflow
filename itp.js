/* 30 paket simulasi TOEFL ITP Level 1, masing-masing 50 soal listening dan 50 soal reading. Ditulis sendiri untuk SpeakFlow, bukan soal resmi ETS.
   Isinya di folder itp (l01.js sampai l30.js untuk listening, r01.js sampai r30.js untuk reading) dan baru dimuat saat paketnya dibuka.
   Format tiap berkas: ITP.add(nomor, "listen", { a, b, c }) memakai format toefl.js, atau ITP.add(nomor, "read", { r }) memakai format reading.js. */
const ITP = (() => {
  "use strict";
  const node = typeof module !== "undefined";
  const T = node ? require("./toefl.js") : TOEFL, R = node ? require("./reading.js") : READING;
  const TOTAL = 30;
  const STAMP = {"l01": "a935a70b", "l02": "13e0cd5d", "l03": "05f0b5bd", "l04": "b8d73025", "l05": "336176a1", "l06": "a36f3e1a", "l07": "d89dff41", "l08": "6c0f2551", "l09": "6cdc84d2", "l10": "f4334017", "l11": "c06a9152", "l12": "d0b2c28d", "l13": "bd87f561", "l14": "69cd2d2a", "l15": "c0c3477a", "l16": "f454bfed", "l17": "c691796b", "l18": "d9cfac99", "l19": "a03f8252", "l20": "79a2d741", "l21": "a0360d48", "l22": "1917b32b", "l23": "a091518f", "l24": "27f7a69a", "l25": "500658b9", "l26": "6758a956", "l27": "7624032b", "l28": "c5332f96", "l29": "dedf81eb", "l30": "aa15954b", "r01": "78847d33", "r02": "2e37f640", "r03": "dd56087d", "r04": "47b839fa", "r05": "b889ba4c", "r06": "a1699a51", "r07": "5d3bb116", "r08": "ce86f5cc", "r09": "35c34827", "r10": "079a0cc5", "r11": "fcef3974", "r12": "5abc622e", "r13": "55852f35", "r14": "2d822e58", "r15": "ec54fa65", "r16": "220806bb", "r17": "15316be7", "r18": "c1ac8c4d", "r19": "317f2613", "r20": "a7f3a548", "r21": "1f8e8622", "r22": "af037d83", "r23": "f1224117", "r24": "8249d4d7", "r25": "4185ab15", "r26": "67978df7", "r27": "6d57883e", "r28": "8297ac5b", "r29": "44bb07ba", "r30": "28bdb96b"}; // versi berkas (kuncinya l01 sampai r30), diisi bangun.py untuk situs web
  const tests = {};
  const idOf = (skill, n) => (skill === "read" ? `ritp${n}` : `itp${n}`);
  /** Nomor paket dan jenisnya dari id simulasi, atau null kalau bukan paket ITP. */
  const where = (id) => { const m = /^(r?)itp(\d+)$/.exec(id); return m && +m[2] >= 1 && +m[2] <= TOTAL ? { skill: m[1] ? "read" : "listen", n: +m[2] } : null; };
  const KINDS = { a: "pendek", b: "panjang", c: "kuliah" };
  function add(n, skill, text) {
    const id = idOf(skill, n);
    tests[id] = skill === "read"
      ? { id, n, skill, title: `TOEFL ITP Reading, paket ${n}`, minutes: 55, groups: R.parse(`${id}a`, "akademik", text.r) }
      : { id, n, skill, title: `TOEFL ITP Listening, paket ${n}`, groups: Object.entries(KINDS).flatMap(([k, kind]) => T.parse(`${id}${k}`, kind, text[k])) };
  }
  const file = (id) => { const w = where(id); return `itp/${w.skill === "read" ? "r" : "l"}${String(w.n).padStart(2, "0")}.js`; };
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
  const api = { TOTAL, add, load, idOf, where, file, tests };
  /** Hanya untuk uji dan pembuatan rekaman di komputer. */
  api.readAll = () => { const fs = require("fs"), path = require("path"); const miss = []; for (const skill of ["listen", "read"]) for (let n = 1; n <= TOTAL; n++) { const id = idOf(skill, n), f = path.join(__dirname, file(id)); if (fs.existsSync(f)) { if (!tests[id]) new Function("ITP", fs.readFileSync(f, "utf8"))(api); } else miss.push(id); } return miss; };
  return api;
})();

if (typeof module !== "undefined") module.exports = ITP;
