/* Menyimpan bacaan dan soal structure menjadi PDF untuk belajar ulang: coretannya sama seperti di layar, soalnya kosong lagi, dan kunci jawaban di halaman belakang.
   PDF-nya disusun sendiri di perangkat pembaca tanpa pustaka luar. Hurufnya Times dan Helvetica bawaan PDF, jadi berkasnya kecil, tajam saat dicetak, dan tulisannya bisa disalin.
   Bentuk tandanya dari coret.js. Semua ukuran dalam titik (1/72 inci), dan y dihitung dari atas halaman. */
const createPdf = (coret) => {
  "use strict";
  const L = typeof LearnCore === "undefined" ? require("./learn-core.js") : LearnCore;
  const W = 595.28, H = 841.89, SIDE = 56, TOP = 50, LOW = H - 54, FULL = W - 2 * SIDE;
  const GUT = 26;                  // tempat nomor baris
  const PITCH = 1.45, GAP = 0.45;  // jarak antarbaris dan tambahan antarparagraf, dalam tinggi huruf
  const LINE = 34;                 // lebar baris kalau tidak ada coretan bebas, dalam tinggi huruf
  const UP = 1.036, TALL = 1.371;  // huruf di layar (Source Serif 4): dari atas kotak ke garis dasar, dan tinggi kotaknya
  const SLIM = 0.896;              // Times lebih sempit daripada huruf di layar, jadi letak mendatar coretan bebas ikut dirapatkan
  const SCREEN = { pitch: 1.62, gap: 0.74 }; // jarak baris di layar, untuk coretan lama yang belum mencatat letak barisnya
  const INK = { s: ["#ffe45e", "#b3efa4", "#ffbcd6"], p: ["#cf2a21", "#1f5fd0", "#1c2330"] };
  const BLACK = "#111111", GREY = "#5a6270", RED = "#b3261e", RULE = "#c9ced6";
  const ABCD = "ABCD";
  const BASE = { T: "Times-Roman", TB: "Times-Bold", H: "Helvetica", HB: "Helvetica-Bold" };
  // Lebar huruf ke-32 sampai 255 dalam perseribu tinggi huruf
  const WIDTH = Object.fromEntries(Object.entries({
    T: "250 333 408 500 500 833 778 180 333 333 500 564 250 333 250 278 500 500 500 500 500 500 500 500 500 500 278 278 564 564 564 444 921 722 667 667 722 611 556 722 722 333 389 722 611 889 722 722 556 722 667 556 611 722 722 944 722 722 611 333 278 333 469 500 333 444 500 444 500 444 333 500 500 278 278 500 278 778 500 500 500 500 333 389 278 500 500 722 500 500 444 480 200 480 541 350 500 350 333 500 444 1000 500 500 333 1000 556 333 889 350 611 350 350 333 333 444 444 350 500 1000 333 980 389 333 722 350 444 722 250 333 500 500 500 500 200 500 333 760 276 500 564 333 760 333 400 564 300 300 333 500 453 250 333 300 310 500 750 750 750 444 722 722 722 722 722 722 889 667 611 611 611 611 333 333 333 333 722 722 722 722 722 722 722 564 722 722 722 722 722 722 556 500 444 444 444 444 444 444 667 444 444 444 444 444 278 278 278 278 500 500 500 500 500 500 500 564 500 500 500 500 500 500 500 500",
    TB: "250 333 555 500 500 1000 833 278 333 333 500 570 250 333 250 278 500 500 500 500 500 500 500 500 500 500 333 333 570 570 570 500 930 722 667 722 722 667 611 778 778 389 500 778 667 944 722 778 611 778 722 556 667 722 722 1000 722 722 667 333 278 333 581 500 333 500 556 444 556 444 333 500 556 278 333 556 278 833 556 500 556 556 444 389 333 556 500 722 500 500 444 394 220 394 520 350 500 350 333 500 500 1000 500 500 333 1000 556 333 1000 350 667 350 350 333 333 500 500 350 500 1000 333 1000 389 333 722 350 444 722 250 333 500 500 500 500 220 500 333 747 300 500 570 333 747 333 400 570 300 300 333 556 540 250 333 300 330 500 750 750 750 500 722 722 722 722 722 722 1000 722 667 667 667 667 389 389 389 389 722 722 778 778 778 778 778 570 778 722 722 722 722 722 611 556 500 500 500 500 500 500 722 444 444 444 444 444 278 278 278 278 500 556 500 500 500 500 500 570 500 556 556 556 556 500 556 500",
    H: "278 278 355 556 556 889 667 191 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 278 278 584 584 584 556 1015 667 667 722 722 667 611 778 722 278 500 667 556 833 722 778 667 778 722 667 611 722 667 944 667 667 611 278 278 278 469 556 333 556 556 500 556 556 278 556 556 222 222 500 222 833 556 556 556 556 333 500 278 556 500 722 500 500 500 334 260 334 584 350 556 350 222 556 333 1000 556 556 333 1000 667 333 1000 350 611 350 350 222 222 333 333 350 556 1000 333 1000 500 333 944 350 500 667 278 333 556 556 556 556 260 556 333 737 370 556 584 333 737 333 400 584 333 333 333 556 537 278 333 333 365 556 834 834 834 611 667 667 667 667 667 667 1000 722 667 667 667 667 278 278 278 278 722 722 778 778 778 778 778 584 778 722 722 722 722 667 667 611 556 556 556 556 556 556 889 500 556 556 556 556 278 278 278 278 556 556 556 556 556 556 556 584 611 556 556 556 556 500 556 500",
    HB: "278 333 474 556 556 889 722 238 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 333 333 584 584 584 611 975 722 722 722 722 667 611 778 722 278 556 722 611 833 722 778 667 778 722 667 611 722 667 944 667 667 611 333 278 333 584 556 333 556 611 556 611 556 333 611 611 278 278 556 278 889 611 611 611 611 389 556 333 611 556 778 556 556 500 389 280 389 584 350 556 350 278 556 500 1000 556 556 333 1000 667 333 1000 350 611 350 350 278 278 500 500 350 556 1000 333 1000 556 333 944 350 500 667 278 333 556 556 556 556 280 556 333 737 370 556 584 333 737 333 400 584 333 333 333 611 556 278 333 333 365 556 834 834 834 611 722 722 722 722 722 722 1000 722 667 667 667 667 278 278 278 278 722 722 778 778 778 778 778 584 778 722 722 722 722 667 667 611 556 556 556 556 556 556 889 556 556 556 556 556 278 278 278 278 611 611 611 611 611 611 611 584 611 611 611 611 611 556 611 556"
  }).map(([k, v]) => [k, v.split(" ").map(Number)]));
  const EXTRA = { "\u2013": 150, "\u2014": 151, "\u2018": 145, "\u2019": 146, "\u201c": 147, "\u201d": 148, "\u2022": 149, "\u2026": 133 };

  const n = (x) => String(+x.toFixed(2));
  /** Teks ke huruf satu bita (WinAnsi). Yang tidak ada di sana diganti tanda tanya. */
  const bytes = (s) => [...String(s)].map((c) => { const k = c.charCodeAt(0); return EXTRA[c] || ((k >= 32 && k < 127) || (k >= 160 && k < 256) ? k : 63); });
  const measure = (font, pt, s) => (bytes(s).reduce((sum, k) => sum + WIDTH[font][k - 32], 0) * pt) / 1000;
  const literal = (s) => `(${bytes(s).map((k) => (k === 40 || k === 41 || k === 92 ? `\\${String.fromCharCode(k)}` : String.fromCharCode(k))).join("")})`;
  const rgb = (hex) => [1, 3, 5].map((i) => n(parseInt(hex.slice(i, i + 2), 16) / 255)).join(" ");

  /** Garis SVG dari coret.js ke perintah PDF, digeser sejauh dx dan dy. */
  function path(d, dx, dy) {
    const out = [];
    let x = 0, y = 0;
    const at = (a, b) => `${n(a + dx)} ${n(H - b - dy)}`;
    const bend = (a, b, c, e, g, h) => { out.push(`${at(a, b)} ${at(c, e)} ${at(g, h)} c`); x = g; y = h; };
    for (const [, k, rest] of d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
      const v = (rest.match(/-?\d*\.?\d+/g) || []).map(Number);
      if (k === "M") { [x, y] = v; out.push(`${at(x, y)} m`); }
      else if (k === "L") { [x, y] = v; out.push(`${at(x, y)} l`); }
      else if (k === "H" || k === "h") { x = k === "H" ? v[0] : x + v[0]; out.push(`${at(x, y)} l`); }
      else if (k === "Q") bend(x + ((v[0] - x) * 2) / 3, y + ((v[1] - y) * 2) / 3, v[2] + ((v[0] - v[2]) * 2) / 3, v[3] + ((v[1] - v[3]) * 2) / 3, v[2], v[3]);
      else if (k === "a") { // setengah lingkaran ke bawah (kanan) atau ke atas (kiri)
        const half = v[6] / 2, r = v[0] * Math.sign(half), c = 0.5523, x0 = x, y0 = y;
        bend(x0 + r * c, y0, x0 + r, y0 + half * (1 - c), x0 + r, y0 + half);
        bend(x0 + r, y0 + half * (1 + c), x0 + r * c, y0 + 2 * half, x0, y0 + 2 * half);
      } else if (k === "z") out.push("h");
    }
    return out.join("\n");
  }

  // ---------- Kertas ----------
  /** Halaman dan kolom. Yang tidak muat pindah ke kolom atau halaman berikutnya. */
  function paper() {
    const pages = [];
    let cols = [{ x: SIDE, w: FULL }], at = 0, start = TOP, low = 0; // low: ujung bawah kolom sebelumnya
    const p = {
      pages, y: TOP,
      get col() { return cols[at]; },
      get no() { return pages.length; },
      out: (s) => pages[pages.length - 1].push(s),
      page() { pages.push([]); at = low = 0; p.y = start = TOP; },
      /** Mulai membagi halaman menjadi beberapa kolom dari tempat sekarang. */
      split(count, gap = 26) { const w = (FULL - gap * (count - 1)) / count; cols = Array.from({ length: count }, (_, i) => ({ x: SIDE + i * (w + gap), w })); at = 0; p.y = start = Math.max(p.y, low); low = 0; },
      next() { if (at + 1 < cols.length) { low = Math.max(low, p.y); at += 1; p.y = start; } else p.page(); },
      text(font, pt, x, y, s, color = BLACK) { p.out(() => `BT /${font} ${n(pt)} Tf ${rgb(color)} rg ${n(x)} ${n(H - y)} Td ${literal(typeof s === "function" ? s() : s)} Tj ET`); },
      rect(x, y, w, h, color) { p.out(`${rgb(color)} rg ${n(x)} ${n(H - y - h)} ${n(w)} ${n(h)} re f`); },
      stroke(d, dx, dy, width, color) { p.out(`${rgb(color)} RG ${n(width)} w 1 J 1 j\n${path(d, dx, dy)}\nS`); },
      /** Menaruh satu balok utuh: { h, after, draw(x, y) }. */
      put(b) { while (p.y + b.h > LOW && p.y > TOP) p.next(); b.draw(p.col.x, p.y); p.y += b.h + (b.after || 0); return p; },
      room: () => LOW - p.y
    };
    return p;
  }

  /** Memotong potongan teks ({ font, pt, text, color }) menjadi baris selebar width. */
  function wrap(runs, width) {
    const lines = [];
    let line = [], x = 0, glue = [];
    const flush = () => {
      if (!glue.length) return;
      const w = glue.reduce((sum, g) => sum + g.w, 0), last = glue[glue.length - 1];
      const bare = w - (last.text.endsWith(" ") ? measure(last.font, last.pt, " ") : 0);
      if (line.length && x + bare > width) { lines.push(line); line = []; x = 0; }
      glue.forEach((g) => { line.push({ ...g, x }); x += g.w; });
      glue = [];
    };
    // Potongan yang tidak dipisah spasi (misalnya kata tebal lalu titik) tidak boleh terpisah baris
    runs.forEach((r) => (r.text.match(/\S+ ?| /g) || []).forEach((text) => { glue.push({ ...r, text, w: measure(r.font, r.pt, text) }); if (text.endsWith(" ")) flush(); }));
    flush();
    if (line.length) lines.push(line);
    return lines;
  }
  /** Balok paragraf. hang: teks di kiri paragraf, misalnya nomor soal. */
  function para(p, runs, { width, lead, indent = 0, after = 0, hang = null }) {
    const lines = wrap(runs, width - indent);
    const base = lead * 0.76;
    return { h: lines.length * lead, after, lines, draw: (x, y) => {
      if (hang) p.text(hang.font, hang.pt, x + (hang.x || 0), y + base, hang.text, hang.color);
      lines.forEach((l, i) => join(l).forEach((s) => p.text(s.font, s.pt, x + indent + s.x, y + base + i * lead, s.text, s.color)));
    } };
  }
  /** Potongan sebaris yang hurufnya sama ditulis sekaligus. */
  const join = (line) => line.reduce((all, s) => { const last = all[all.length - 1]; if (last && last.font === s.font && last.pt === s.pt && last.color === s.color) last.text += s.text; else all.push({ ...s }); return all; }, []);
  /** Beberapa balok yang tidak boleh terpisah halaman. */
  const stack = (blocks, after = 0) => ({ h: blocks.reduce((h, b, i) => h + b.h + (i + 1 < blocks.length ? b.after || 0 : 0), 0), after, draw: (x, y) => blocks.reduce((at, b) => { b.draw(x, at); return at + b.h + (b.after || 0); }, y) });
  /** Paragraf panjang boleh terpotong halaman, asal tidak menyisakan satu baris sendirian. */
  function pour(p, block, lead) {
    const all = block.lines.map((l, i) => ({ h: lead, draw: (x, y) => join(l).forEach((s) => p.text(s.font, s.pt, x + s.x, y + lead * 0.76, s.text, s.color)) }));
    while (all.length) p.put(stack(all.splice(0, all.length === 3 ? 3 : 2)));
    p.y += block.after;
  }

  // ---------- Bacaan ----------
  /** Kata-kata bacaan, dipotong sama seperti coret.js di layar. */
  const tokens = (lines) => lines.flatMap((l, s) => [...l.en.matchAll(/\S+/g)].map((m, i) => ({ s, from: m.index, to: m.index + m[0].length, text: m[0], para: !i && (l.start || !s) })));
  /** Baris bacaan: sama dengan di layar kalau ada coretan bebas, selain itu selebar room. step: jarak dari baris sebelumnya di kertas. */
  function rowsOf(words, saved, { room = () => LINE, step = (r) => PITCH + (r.para ? GAP : 0) } = {}) {
    const space = WIDTH.T[0] / 1000;
    const starts = [], tops = [];
    if (saved) for (let i = 0; i < saved.length; i += 2) { starts.push(saved[i]); tops.push(saved[i + 1] / 100); }
    const sound = saved && starts[0] === 0 && starts.every((w, i) => w < words.length && (!i || (w > starts[i - 1] && tops[i] > tops[i - 1])));
    const first = new Set(starts), rows = [];
    words.forEach((w, i) => {
      const wide = measure("T", 1, w.text), row = rows[rows.length - 1];
      const fresh = !row || w.para || (sound ? first.has(i) : row.w + space + wide > room(w.s));
      if (fresh) rows.push({ a: i, b: i, w: wide, para: w.para, s: w.s }); else { w.x = row.w + space; row.w = w.x + wide; row.b = i; }
      if (fresh) w.x = 0;
      w.w = wide; w.row = rows.length - 1;
    });
    rows.forEach((r, i) => {
      const was = rows[i - 1];
      r.top = was ? was.top + step(r, was) : 0;
      r.seen = was ? was.seen + SCREEN.pitch + (r.para ? SCREEN.gap : 0) : 0;
    });
    if (sound && rows.length === starts.length) rows.forEach((r, i) => { r.seen = tops[i]; });
    return rows;
  }
  /** Letak setiap kata dan bentuk semua tandanya di kertas. left: awal baris kalimat ke-s. */
  function laid(words, rows, marks, pt, left) {
    const bands = rows.map((r) => ({ t: r.top * pt, b: (r.top + TALL) * pt }));
    const boxed = words.map((w) => ({ ...w, boxes: [{ l: left(w.s) + w.x * pt, r: left(w.s) + (w.x + w.w) * pt, t: bands[w.row].t, b: bands[w.row].b, row: bands[w.row] }] }));
    /** Letak satu titik coretan bebas: dicari dulu barisnya di layar, lalu dipindah ke baris yang sama di kertas. */
    const place = (w, x, y) => {
      const see = rows[w.row].seen + y;
      let k = 0;
      while (k + 1 < rows.length && rows[k + 1].seen <= see) k += 1;
      let d = see - rows[k].seen;
      if (d > TALL && rows[k + 1]) d = TALL + ((d - TALL) * Math.max(0, rows[k + 1].top - rows[k].top - TALL)) / Math.max(0.01, rows[k + 1].seen - rows[k].seen - TALL);
      return [w.boxes[0].l + x * SLIM * pt, (rows[k].top + d) * pt];
    };
    const geo = coret.shapes(boxed, pt, place);
    const pens = marks.l.filter((m) => m[0] !== "s").map((m) => {
      if (m[0] !== "p") { const at = geo.bands(m[2], m[3]); return at.length ? { d: geo.shape(m[0], m[2], m[3]), c: m[1], t: Math.min(...at.map((b) => b.t)), b: Math.max(...at.map((b) => b.b)) } : null; }
      const parts = geo.trail(m[2]);
      const ys = parts.flat().map((q) => q[1]);
      return parts.length ? { d: parts.map(coret.curve).join(""), c: m[1], t: Math.min(...ys), b: Math.max(...ys) } : null;
    }).filter(Boolean);
    const glow = marks.l.filter((m) => m[0] === "s").flatMap((m) => geo.bands(m[2], m[3]).map((b) => ({ ...b, c: m[1] })));
    return { bands, boxed, pens, glow };
  }
  /** Menulis satu bacaan dengan nomor baris dan semua tandanya. under: kata yang digarisbawahi tipis (kosakata bacaan santai). Hasilnya: pencari nomor baris. */
  function passage(p, { lines, marks, under = [] }) {
    const words = tokens(lines), rows = rowsOf(words, marks.r);
    const wide = Math.max(...rows.map((r) => r.w)), tall = rows[rows.length - 1].top + TALL;
    // Coretan yang dibuat di HP barisnya sempit, jadi bacaannya dibagi dua kolom
    const pair = (FULL - 26) / 2 - GUT, two = rows.length > 45 && wide * 10.5 <= pair;
    const colW = two ? pair : FULL - GUT;
    const pt = [12, 11.5, 11, 10.5].find((s) => wide * s <= colW && (tall * s) / (two ? 2 : 1) + (two ? 20 : 0) <= p.room()) || Math.min(11, colW / wide);
    if (two) p.split(2);
    const fit = two && (tall * pt) / 2 + 20 <= p.room() ? (tall / 2) * pt + 10 : Infinity; // kedua kolomnya dibuat sama tinggi

    const { bands, boxed, pens, glow } = laid(words, rows, marks, pt, () => GUT);

    for (let i = 0; i < rows.length;) {
      const from = i, zero = bands[i].t;
      const limit = Math.min(p.room(), from ? Infinity : fit);
      while (i < rows.length && (i === from || bands[i].b - zero <= limit)) i += 1;
      if (i < rows.length && i - from < 3 && p.y > TOP + 1) { i = from; p.next(); continue; } // jangan mulai di sisa tempat yang sempit
      const x = p.col.x, dy = p.y - zero, end = bands[i - 1].b;
      const inside = (b) => b.t >= zero - 0.01 && b.t < end;
      glow.filter(inside).forEach((b) => p.rect(x + b.l - 1.5, b.t + dy, b.r - b.l + 3, b.b - b.t, INK.s[b.c]));
      under.forEach((u) => { const w = boxed.filter((k) => k.s === u.s && k.from < u.to && u.from < k.to); if (w.length && inside(bands[w[0].row])) w.forEach((k) => p.rect(x + k.boxes[0].l, k.boxes[0].t + dy + (UP + 0.16) * pt, k.boxes[0].r - k.boxes[0].l, 0.5, GREY)); });
      for (let k = from; k < i; k++) {
        const base = bands[k].t + dy + UP * pt;
        p.text("T", pt, x + GUT, base, words.slice(rows[k].a, rows[k].b + 1).map((w) => w.text).join(" "));
        if ((k + 1) % 5 === 0) p.text("H", 8, x, base, String(k + 1), GREY);
      }
      // Coretan yang melewati batas kolom atau halaman dipotong di situ dan diteruskan di kolom berikutnya
      const up = from ? p.y - 2 : p.y - 16, down = i < rows.length ? end + dy + 2 : end + dy + 16;
      const mine = pens.filter((q) => q.b + dy >= up && q.t + dy <= down);
      if (mine.length) {
        p.out(`q ${n(Math.max(0, x - 24))} ${n(H - down)} ${n(two ? p.col.w + 36 : W - x + 24)} ${n(down - up)} re W n`);
        mine.forEach((q) => p.stroke(q.d, x, dy, pt * 0.12, INK.p[q.c]));
        p.out("Q");
      }
      p.y = end + dy;
      if (i < rows.length) p.next();
    }
    if (two) p.split(1);
    return (s, at, last = false) => { const w = words.find((k) => k.s === s && at < k.to); return w ? w.row + 1 : 0; };
  }

  // ---------- Soal structure ----------
  const STEM = 24, OPT = 46; // awal kalimat soal dan awal pilihannya
  /** Satu soal structure: kalimatnya, pilihannya, dan semua tandanya. Error analysis: hurufnya di bawah bagian yang bergaris bawah. */
  function asked(p, q, no) {
    const stem = q.cut ? q.cut.join("") : q.q.replace("___", "______"), lines = [{ en: stem, start: true }, ...(q.cut ? [] : q.options.map((o) => ({ en: o, start: true })))];
    const saved = coret.saved(q.id, L.inkSize(q)), words = tokens(lines), left = (s) => (s ? OPT : STEM);
    let pt = 11.5;
    const rows = rowsOf(words, saved.r, { room: (s) => (FULL - left(s)) / 11.5, step: (r, was) => (q.cut ? 2.35 : !r.para ? 1.4 : was.s ? 1.5 : 1.75) });
    pt = Math.min(pt, ...rows.map((r) => (FULL - left(r.s)) / r.w));
    const { bands, boxed, pens, glow } = laid(words, rows, saved, pt, left), base = (r) => (r.top + UP) * pt;
    const lined = []; // garis bawah tiap bagian, terpotong kalau bagiannya terbagi dua baris
    if (q.cut) q.cut.reduce((at, text, i) => {
      if (i % 2) {
        const parts = new Map();
        words.forEach((w) => {
          const from = Math.max(at, w.from), to = Math.min(at + text.length, w.to);
          if (from >= to) return;
          const x = STEM + w.x * pt + measure("T", pt, stem.slice(w.from, from)), end = x + measure("T", pt, stem.slice(from, to)), row = rows[w.row], was = parts.get(row);
          parts.set(row, was ? [was[0], end] : [x, end]);
        });
        const all = [...parts], [row, [x, end]] = all.reduce((a, b) => (b[1][1] - b[1][0] > a[1][1] - a[1][0] ? b : a));
        lined.push({ all, letter: ABCD[(i - 1) / 2], x: (x + end) / 2, y: base(row) + 11.5 });
      }
      return at + text.length;
    }, 0);
    return { h: (rows[rows.length - 1].top + TALL) * pt + (q.cut ? 7 : 0), after: q.cut ? 9 : 13, draw: (x, y) => {
      glow.forEach((b) => p.rect(x + b.l - 1.5, y + b.t, b.r - b.l + 3, b.b - b.t, INK.s[b.c]));
      p.text("TB", 11.5, x, y + base(rows[0]), String(no));
      rows.forEach((r) => { p.text("T", pt, x + left(r.s), y + base(r), words.slice(r.a, r.b + 1).map((w) => w.text).join(" ")); if (r.s && r.para) p.text("T", pt, x + STEM, y + base(r), `(${ABCD[r.s - 1]})`); });
      lined.forEach((u) => { u.all.forEach(([r, [a, b]]) => p.rect(x + a, y + base(r) + 1.8, b - a, 0.7, BLACK)); p.text("H", 8, x + u.x - measure("H", 8, u.letter) / 2, y + u.y, u.letter); });
      pens.forEach((m) => p.stroke(m.d, x, y, pt * 0.12, INK.p[m.c]));
    } };
  }
  /** Pembahasan lengkap dari bahas.js, kalau berkasnya sudah dimuat. */
  const deep = (q) => { const d = typeof BAHAS === "undefined" ? null : BAHAS.of(q); return d && d.pola ? d : null; };
  /** Kunci satu soal structure: hurufnya, alasannya, kalimat yang benar, dan alasan ketiga pilihan atau bagian yang lain. */
  function solved(p, q, no, said, ok) {
    const d = deep(q), k = d && typeof LANGKAH !== "undefined" ? LANGKAH.of(q) : null, small = { font: "H", pt: 9.5, color: BLACK };
    // *kata* = bahasa Inggris, ditulis dengan huruf soalnya
    const rich = (t) => (d ? t.replace(/\*\*/g, "*").replace(/___/g, "......").split("*").map((text, i) => (i % 2 ? { font: "T", pt: 10.5, text, color: BLACK } : { ...small, text })).filter((r) => r.text) : [{ ...small, text: t }]);
    const rest = d ? q.options.map((t, i) => [ABCD[i], t, BAHAS.why(q, i)]).filter((x, i) => i !== q.answer) : [];
    const bold = (text) => ({ font: "TB", pt: 11, text, color: BLACK }), pick = said[q.id];
    const mine = !(q.id in ok) || ok[q.id] ? "" : pick ? ` Waktu itu kamu memilih ${ABCD[q.options.indexOf(pick)]}.` : pick === "" ? " Waktu itu tidak dijawab." : " Waktu itu jawabanmu belum tepat.";
    const [before, right, tail] = q.full;
    return stack([
      para(p, q.cut ? [bold(`${ABCD[q.answer]}. ${q.right} `), { ...small, text: q.fix ? "diganti " : "harus dihapus" }, ...(q.fix ? [bold(q.fix)] : [])] : [bold(`${ABCD[q.answer]}. ${q.right}`)], { width: FULL, lead: 14, indent: 24, hang: { font: "TB", pt: 11, text: String(no), color: GREY } }),
      para(p, [...rich(d ? d.yes : q.why), ...(mine ? [{ ...small, text: mine, color: RED }] : [])], { width: FULL, lead: 12.8, indent: 24, after: 1.5 }),
      para(p, [{ font: "T", pt: 10.5, text: before, color: BLACK }, ...(right ? [{ font: "TB", pt: 10.5, text: right, color: BLACK }] : []), { font: "T", pt: 10.5, text: tail, color: BLACK }].filter((r) => r.text), { width: FULL, lead: 13, indent: 24 }),
      ...(q.arti ? [para(p, [{ ...small, text: q.arti, color: GREY }], { width: FULL, lead: 12.8, indent: 24 })] : []),
      ...(k ? [para(p, [{ font: "HB", pt: 9.5, text: "Hitung. ", color: BLACK }, { ...small, text: `${k.rows.map((r, i) => `${ABCD[i]} ${r.v} verb, ${r.c} conjunction (${LANGKAH.verdict(r)})`).join("; ")}.` }], { width: FULL, lead: 12.8, indent: 24 }), para(p, [{ font: "HB", pt: 9.5, text: "Posisi. ", color: BLACK }, ...rich(k.inti ? `${k.posisi} ${k.inti}` : k.posisi)], { width: FULL, lead: 12.8, indent: 24 })] : []),
      ...(d && q.cut ? [para(p, [{ ...small, text: "Bagian yang lain sudah benar:", color: GREY }], { width: FULL, lead: 12.8, indent: 24 })] : []),
      ...rest.map(([k, t, why]) => para(p, [{ font: "TB", pt: 10.5, text: `${k}. ${t} `, color: BLACK }, ...rich(why)], { width: FULL, lead: 12.8, indent: 24 }))
    ], 9);
  }

  // ---------- Isi ----------
  const long = (d = new Date()) => d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  const stampOf = (lines) => lines.reduce((sum, l) => sum + l.en.length, 0);
  const OWN = "Soalnya ditulis sendiri mengikuti susunan TOEFL, jadi bukan soal resmi. TOEFL dan TOEFL ITP adalah merek dagang ETS.";
  const source = (list) => (list.find((x) => x.from) || { from: OWN }).from;
  const lineName = ([a, b]) => (a === b ? `Line ${a}` : `Lines ${a}-${b}`);

  /** groups: bacaan soal yang sudah disiapkan (L.prepGroups), said: pilihan tiap soal, ok: benar atau salah, text: bacaan santai tanpa soal, sheets: soal structure per bagian ({ kind, name, qs }). */
  function build({ title, about = "", groups = [], said = {}, ok = {}, text = null, sheets = [] }) {
    const p = paper();
    p.page();
    const head = (s, pt = 16) => p.put(para(p, [{ font: "HB", pt, text: s, color: BLACK }], { width: FULL, lead: pt * 1.3, after: 4 }));
    const note = (s, after = 14) => p.put(para(p, [{ font: "H", pt: 9.5, text: s, color: GREY }], { width: FULL, lead: 13, after }));
    const total = L.qCount(groups) + sheets.reduce((sum, s) => sum + s.qs.length, 0), marked = (qs) => { const knew = qs.filter((q) => q.id in ok); return knew.length === total ? `Waktu kamu mengerjakannya: ${knew.filter((q) => ok[q.id]).length} dari ${total} benar.` : ""; };
    let keyPage = 0;

    head(title);
    if (about) note(about, total ? 2 : 14);
    if (total) { p.text("H", 9.5, SIDE, p.y + 9.9, () => `Kunci jawaban dan pembahasannya mulai halaman ${keyPage}. Coba kerjakan dulu tanpa melihatnya.`, GREY); p.y += 27; }

    let no = 1;
    const done = groups.map((g, i) => {
      if (i) p.page();
      const first = no;
      no += g.qs.length;
      p.put(stack([
        para(p, [{ font: "H", pt: 9.5, text: `${groups.length > 1 ? `Bacaan ${i + 1} dari ${groups.length}. ` : ""}${first < no - 1 ? `Soal ${first} sampai ${no - 1}` : `Soal ${first}`}`, color: GREY }], { width: FULL, lead: 13, after: 3 }),
        para(p, [{ font: "TB", pt: 15, text: `Passage ${i + 1}`, color: BLACK }], { width: FULL, lead: 19, indent: 0 }) // judulnya baru ada di kunci jawaban, karena bisa membocorkan gagasan utamanya
      ], 8));
      const lineOf = passage(p, { lines: g.lines, marks: coret.saved(g.id, stampOf(g.lines)) });
      const spot = (s) => [lineOf(s, 0), lineOf(s, g.lines[s].en.length - 1)];
      const option = (q, o) => (q.spots ? lineName(spot(q.spots[o])) : o);
      p.y += 16;
      if (p.room() < 90) p.page();
      p.split(2);
      g.qs.forEach((q, k) => {
        const w = p.col.w, a = L.askedAt(g, q), line = a && lineOf(a.line, a.from);
        const ask = `${line ? q.q.replace(" in the passage", ` in line ${line}`) : q.q}${q.pic ? " (Gambarnya ada di aplikasi.)" : ""}`;
        p.put(stack([
          para(p, [{ font: "T", pt: 11, text: ask, color: BLACK }], { width: w, lead: 13.6, indent: 20, after: 3, hang: { font: "TB", pt: 11, text: String(first + k), color: BLACK } }),
          ...q.options.map((o, j) => para(p, [{ font: "T", pt: 11, text: option(q, o), color: BLACK }], { width: w, lead: 13.6, indent: 41, after: 1.5, hang: { font: "T", pt: 11, x: 20, text: `(${ABCD[j]})`, color: BLACK } }))
        ], 11));
      });
      p.split(1);
      return { g, i, first, spot, option };
    });

    if (groups.length) {
      p.page();
      keyPage = p.no;
      head("Kunci jawaban dan pembahasan");
      note(marked(groups.flatMap((g) => g.qs)) || "Nomor barisnya mengikuti bacaan di PDF ini.");
      done.forEach(({ g, first, spot, option }) => {
        const name = para(p, [{ font: "TB", pt: 13, text: g.title, color: BLACK }], { width: FULL, lead: 17 });
        g.qs.forEach((q, k) => {
          const at = [...q.at].sort((a, b) => a - b).map(spot).reduce((all, [a, b]) => { const last = all[all.length - 1]; if (last && a <= last[1] + 1) last[1] = Math.max(last[1], b); else all.push([a, b]); return all; }, []), small = { font: "H", pt: 9.5, color: BLACK };
          const proof = at.length ? ` Buktinya di baris ${at.map(([a, b]) => (a === b ? a : `${a} sampai ${b}`)).reduce((all, x, i) => `${all}${i + 1 < at.length ? "," : i > 1 ? ", dan" : " dan"} ${x}`)}.` : "";
          const pick = said[q.id], bad = q.id in ok && !ok[q.id];
          const deep = (typeof KUPAS !== "undefined" && KUPAS.of(q)) || null, trap = deep && pick ? deep.traps[q.wrong.indexOf(pick)] : null; // pembahasan lengkap kalau sudah dimuat
          const mine = !bad ? "" : pick ? ` Waktu itu kamu memilih ${ABCD[q.options.indexOf(pick)]}.${trap ? ` ${trap.why.replace(/\*/g, "")}` : ""}` : pick === "" ? " Waktu itu tidak dijawab." : " Waktu itu jawabanmu belum tepat.";
          const item = stack([
            para(p, [{ font: "TB", pt: 11, text: `${ABCD[q.answer]}. `, color: BLACK }, { font: "TB", pt: 11, text: option(q, q.right), color: BLACK }], { width: FULL, lead: 14, indent: 24, hang: { font: "TB", pt: 11, text: String(first + k), color: GREY } }),
            para(p, [{ ...small, text: (deep || q).why.replace(/\*/g, "") }, { ...small, text: proof, color: GREY }, ...(mine ? [{ ...small, text: mine, color: RED }] : [])], { width: FULL, lead: 12.8, indent: 24 })
          ], 8);
          p.put(k ? item : stack([{ ...name, after: 7 }, item], 8));
        });
        p.y += 10;
      });
      const known = groups.filter((g) => g.lines[0].id);
      if (known.length) {
        if (p.room() < 170) p.page(); else p.y += 8;
        head("Arti bacaan");
        p.y += 6;
        known.forEach((g) => meaning(p, g.title, g.lines, g.words.map((w) => [w.en, w.id])));
      }
      note(source(groups), 0);
    }

    if (sheets.length) {
      const HOW = { pilih: "Pilih jawaban yang melengkapi kalimatnya.", salah: "Pilih satu bagian bergaris bawah yang salah." };
      const each = (act) => sheets.reduce((k, s) => { s.qs.forEach((q, i) => act(s, q, k + i, !i)); return k + s.qs.length; }, 1);
      const name = (s) => para(p, [{ font: "TB", pt: 14, text: s.name, color: BLACK }], { width: FULL, lead: 18, after: 3 });
      each((s, q, k, first) => { const b = asked(p, q, k); if (first && k > 1) p.y += 8; p.put(first ? stack([name(s), para(p, [{ font: "H", pt: 9.5, text: HOW[s.kind], color: GREY }], { width: FULL, lead: 13, after: 9 }), b], b.after) : b); });
      p.page();
      keyPage = p.no;
      head("Kunci jawaban dan pembahasan");
      note(marked(sheets.flatMap((s) => s.qs)) || "Kalimat yang benar ditulis di bawah pembahasannya.");
      each((s, q, k, first) => { const b = solved(p, q, k, said, ok); if (first && k > 1) p.y += 8; p.put(first && sheets.length > 1 ? stack([{ ...name(s), after: 7 }, b], b.after) : b); });
      p.y += 6;
      note(source(sheets.flatMap((s) => s.qs)), 0);
    }

    if (text) {
      passage(p, { lines: text.lines, marks: coret.saved(text.id), under: text.lines.flatMap((l, s) => l.marks.map((m) => ({ s, from: m.from, to: m.to }))) });
      p.page();
      head("Arti dan kosakata");
      p.y += 6;
      meaning(p, text.title, text.lines, L.readMarks(text).map((m) => [m.word ? L.v23(m.word).reduce((all, v) => (all.includes(v) ? all : `${all}, ${v}`), m.word.en) : m.text, m.id]));
    }
    return print(p.pages, title);
  }
  /** Arti satu bacaan per paragraf, lalu daftar katanya. */
  function meaning(p, title, lines, words) {
    const paras = [];
    lines.forEach((l) => { if (l.start || !paras.length) paras.push([]); paras[paras.length - 1].push(l.id); });
    if (p.room() < 80) p.page();
    p.put(para(p, [{ font: "TB", pt: 13, text: title, color: BLACK }], { width: FULL, lead: 17, after: 4 }));
    paras.forEach((t) => pour(p, para(p, [{ font: "H", pt: 9.5, text: t.join(" "), color: BLACK }], { width: FULL, lead: 13.2, after: 6 }), 13.2));
    if (words.length) pour(p, para(p, [{ font: "HB", pt: 9.5, text: "Kata penting: ", color: BLACK }, ...words.flatMap(([en, id], i) => [{ font: "TB", pt: 10.5, text: `${en} `, color: BLACK }, { font: "H", pt: 9.5, text: `(${id})${i + 1 < words.length ? ", " : "."}`, color: BLACK }])], { width: FULL, lead: 13.6, after: 6 }), 13.6);
    p.y += 12;
  }

  // ---------- Berkas ----------
  function print(pages, title) {
    pages.forEach((page, i) => {
      const end = `Halaman ${i + 1} dari ${pages.length}`, y = H - 30;
      page.push(`${rgb(RULE)} rg ${n(SIDE)} ${n(H - y + 11)} ${n(FULL)} 0.5 re f`);
      [[SIDE, `SpeakFlow. ${title}`], [W - SIDE - measure("H", 8, end), end]].forEach(([x, s]) => page.push(`BT /H 8 Tf ${rgb(GREY)} rg ${n(x)} ${n(H - y)} Td ${literal(s)} Tj ET`));
    });
    const fonts = Object.keys(BASE), one = 4 + fonts.length;
    const d = new Date(), two = (x) => String(x).padStart(2, "0");
    const made = `D:${d.getFullYear()}${two(d.getMonth() + 1)}${two(d.getDate())}${two(d.getHours())}${two(d.getMinutes())}${two(d.getSeconds())}`;
    const objs = [
      "<< /Type /Catalog /Pages 2 0 R /Lang (id-ID) /ViewerPreferences << /DisplayDocTitle true >> >>",
      `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, i) => `${one + i * 2} 0 R`).join(" ")}] /MediaBox [0 0 ${W} ${H}] /Resources << /Font << ${fonts.map((k, i) => `/${k} ${4 + i} 0 R`).join(" ")} >> >> >>`,
      `<< /Title ${literal(title)} /Creator (SpeakFlow) /Producer (SpeakFlow) /CreationDate (${made}) >>`,
      ...fonts.map((k) => `<< /Type /Font /Subtype /Type1 /BaseFont /${BASE[k]} /Encoding /WinAnsiEncoding >>`),
      ...pages.flatMap((page, i) => { const s = page.map((x) => (typeof x === "function" ? x() : x)).join("\n"); return [`<< /Type /Page /Parent 2 0 R /Contents ${one + i * 2 + 1} 0 R >>`, `<< /Length ${s.length} >>\nstream\n${s}\nendstream`]; })
    ];
    let out = "%PDF-1.4\n%\xe2\xe3\xcf\xd3\n";
    const at = objs.map((o, i) => { const k = out.length; out += `${i + 1} 0 obj\n${o}\nendobj\n`; return k; });
    const xref = out.length;
    out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${at.map((k) => `${String(k).padStart(10, "0")} 00000 n \n`).join("")}trailer\n<< /Size ${objs.length + 1} /Root 1 0 R /Info 3 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
    const file = new Uint8Array(out.length);
    for (let i = 0; i < out.length; i++) file[i] = out.charCodeAt(i);
    return file;
  }

  const nameOf = (title) => `SpeakFlow ${title}`.replace(/[\\/:*?"<>|]+/g, " ").replace(/\s+/g, " ").trim().replace(/[. ]+$/, "") + ".pdf";
  /** Membuat PDF-nya lalu menyimpannya ke folder unduhan. Hasilnya nama berkasnya. */
  function save(spec) {
    const url = URL.createObjectURL(new Blob([build(spec)], { type: "application/pdf" }));
    const a = document.createElement("a");
    a.href = url; a.download = nameOf(spec.title);
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    return a.download;
  }
  /** Tombol di halaman hasil. spec: fungsi yang menyiapkan isinya, baru dipanggil saat ditekan. */
  /** Pembahasan Structure dimuat dulu. Kalau gagal, PDF-nya memakai penjelasan singkat. */
  const ready = (spec) => (spec.sheets && typeof BAHAS !== "undefined" ? BAHAS.load(spec.sheets.flatMap((x) => x.qs)) : Promise.resolve());
  function button(spec, about) {
    const box = document.createElement("div");
    box.className = "pdf-save";
    box.innerHTML = '<button type="button" class="btn btn-ghost">Simpan PDF</button><p class="pl-note" role="status"></p>';
    const [b, note] = box.children;
    note.textContent = about;
    b.addEventListener("click", async () => {
      try { const s = spec(); await ready(s); note.textContent = `Tersimpan di folder Download: ${save(s)}`; } catch (e) { console.error(e); note.textContent = "PDF-nya gagal dibuat. Muat ulang halamannya, lalu coba lagi."; }
    });
    return box;
  }
  return { build, ready, save, button, long, nameOf };
};

if (typeof module !== "undefined") module.exports = createPdf;
