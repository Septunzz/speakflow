/* Cara menamai rekaman suara. Dipakai saat merekam (daftar-suara.js) dan saat memutar (ears.web.js), jadi keduanya selalu cocok. */
const Suara = (() => {
  "use strict";
  /** Dipecah per kalimat, supaya kalimat yang sama cukup direkam sekali walaupun dipakai di banyak tempat. */
  const split = (text) => {
    const t = String(text).replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
    const out = [];
    let from = 0;
    // Batas kalimat: tanda baca, spasi, lalu huruf besar atau angka. "3.5 dollars", "3 p.m. today", dan "Dr. Lee" tidak dipotong.
    // Deretan kata seperti "arise. arose. arisen." dipotong per kata.
    for (const m of t.matchAll(/[.!?]+["']*(?= +["']?[A-Za-z0-9])/g)) {
      const next = t.slice(m.index + m[0].length).trimStart();
      if (/^["']?[a-z]/.test(next) && !(m[0] === "." && /^[a-z]/.test(t.slice(from).trimStart()))) continue;
      if (m[0] === "." && /\b(Mr|Mrs|Ms|Dr|Prof|St|vs|[A-Z])$/.test(t.slice(from, m.index))) continue;
      out.push(t.slice(from, m.index + m[0].length));
      from = m.index + m[0].length;
    }
    out.push(t.slice(from));
    return out.map((s) => s.trim()).filter((s) => /[a-z0-9]/i.test(s));
  };
  const tidy = (s) => s.replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
  /** FNV-1a 32 bit. Titik di akhir tidak dihitung: "arise" dan "arise." memakai rekaman yang sama. */
  const hash = (s) => { let h = 0x811c9dc5; for (const c of new TextEncoder().encode(tidy(s).replace(/[.,]+$/, ""))) { h ^= c; h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, "0"); };
  const safe = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  /** "Hello Dina, welcome!" dibacakan "Hello, welcome!". Kalimat seperti "My name is Dina" tidak diubah: null. */
  function noName(s, name) {
    if (!name || !new RegExp(`\\b${safe(name)}\\b`).test(s)) return null;
    if (new RegExp(`\\b(is|am|i'm|name's|called|this is|to|with|about|for|of|and) ${safe(name)}\\b|\\b${safe(name)}('s| (is|was|has|and|can|will|wants)\\b)`, "i").test(s)) return null;
    const out = tidy(s.replace(new RegExp(`,? ${safe(name)}\\b`, "g"), "").replace(new RegExp(`^${safe(name)}, `), "")).replace(/^[a-z]/, (c) => c.toUpperCase());
    return /[a-z]/i.test(out) && !out.includes(name) ? out : null;
  }
  return { split, tidy, hash, noName };
})();

if (typeof module !== "undefined") module.exports = Suara;
