/* Stabilo, pena, dan penghapus di atas bacaan dan soal structure, seperti menandai buku.
   Stabilo menempel ke kata. Pena punya tiga gaya: garis bawah dan lingkaran yang juga menempel ke kata, dan coretan bebas.
   Setiap titik coretan bebas diikat ke kata terdekat, jadi coretannya ikut pindah kalau ukuran huruf atau lebar layar berubah.
   stamp: tanda isi bacaan. Kalau bacaannya diperbarui, coretan lama dibuang karena letak katanya sudah berubah.
   Tersimpan per bacaan di learn.coret: ["s", warna, kata awal, kata akhir], "u" (garis bawah) dan "o" (lingkaran) dengan isi yang sama, atau ["p", warna, [kata, x, y, kata, x, y, ...]] dengan x dan y dalam perseratus tinggi huruf.
   Kalau ada coretan bebas, letak barisnya di layar ikut disimpan (r: [kata pertama, atas, kata pertama, atas, ...]), supaya pdf.js bisa memotong baris di tempat yang sama. */
const createCoret = (ctx) => {
  "use strict";
  const { learn, save, el } = ctx;
  const NS = "http://www.w3.org/2000/svg";
  const COLORS = { s: ["Kuning", "Hijau", "Merah muda"], p: ["Merah", "Biru", "Hitam"] };
  const NAMES = { s: "Stabilo", p: "Pena", x: "Penghapus" };
  const KEEP = 400000; // paling banyak sekitar 400 KB coretan, yang paling lama dibuang dulu
  const ICON = {
    x: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19h11M5.200 14.200l8.600-8.600a1.800 1.800 0 0 1 2.500 0l3.300 3.300a1.800 1.800 0 0 1 0 2.500L12 19H8.500l-3.300-3.300a1.100 1.100 0 0 1 0-1.500zM10 9.500l5.500 5.500"/></svg>',
    undo: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.500 5 4 9.500 8.500 14M4 9.500h10a5.500 5.500 0 0 1 0 11H9"/></svg>'
  };
  const KINDS = [["u", "Garis", "Garis bawah"], ["o", "Lingkari", "Lingkari kata"], ["p", "Bebas", "Coretan bebas"]];
  const pick = { s: 0, p: 0, kind: "u" }; // warna dan gaya terakhir dipakai lagi di bacaan berikutnya

  /** Menyederhanakan garis: titik yang hampir lurus dibuang. */
  function thin(pts, tol) {
    if (pts.length < 3) return pts;
    const [ax, ay] = pts[0], [bx, by] = pts[pts.length - 1];
    const len = Math.hypot(bx - ax, by - ay);
    let far = 0, at = 0;
    for (let i = 1; i < pts.length - 1; i++) {
      const [x, y] = pts[i];
      const d = len ? Math.abs((by - ay) * x - (bx - ax) * y + bx * ay - by * ax) / len : Math.hypot(x - ax, y - ay);
      if (d > far) { far = d; at = i; }
    }
    return far <= tol ? [pts[0], pts[pts.length - 1]] : [...thin(pts.slice(0, at + 1), tol).slice(0, -1), ...thin(pts.slice(at), tol)];
  }

  /** Getaran tangan dihaluskan: tiap titik digeser ke rata-rata tetangganya, ujungnya tetap. Coretan yang hampir lurus diluruskan sekalian. */
  function steady(pts, em) {
    const a = pts[0], b = pts[pts.length - 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const off = Math.max(...pts.map(([x, y]) => (len ? Math.abs((b[1] - a[1]) * x - (b[0] - a[0]) * y + b[0] * a[1] - b[1] * a[0]) / len : Infinity)));
    const level = Math.abs(b[1] - a[1]) < len * 0.08; // garis yang dimaksud mendatar dibuat benar-benar mendatar
    if (len > em * 1.5 && off < Math.max(em * 0.14, len * 0.025)) { const y = (a[1] + b[1]) / 2; return level ? [[a[0], y], [b[0], y]] : [a, b]; }
    let out = pts;
    for (let n = 0; n < 3; n++) out = out.map((p, i) => (i && i < out.length - 1 ? [(out[i - 1][0] + 2 * p[0] + out[i + 1][0]) / 4, (out[i - 1][1] + 2 * p[1] + out[i + 1][1]) / 4] : p));
    return out;
  }

  const f = (n) => n.toFixed(1);
  const curve = (pts) => (pts.length < 2 ? `M${f(pts[0][0])} ${f(pts[0][1])}h.1` : pts.reduce((d, [x, y], i) => { if (!i) return `M${f(x)} ${f(y)}`; const n = pts[i + 1]; return n ? `${d}Q${f(x)} ${f(y)} ${f((x + n[0]) / 2)} ${f((y + n[1]) / 2)}` : `${d}L${f(x)} ${f(y)}`; }, ""));
  /** Bentuk tanda dari letak kata, dipakai layar dan PDF. place: letak satu titik coretan bebas terhadap katanya, dalam tinggi huruf. */
  function shapes(words, em, place = (w, x, y) => [w.boxes[0].l + x * em, w.boxes[0].t + y * em]) {
    function bands(a, b) {
      const out = new Map();
      for (let i = a; i <= b; i++) if (words[i]) words[i].boxes.forEach((x) => { const o = out.get(x.row); if (o) { o.l = Math.min(o.l, x.l); o.r = Math.max(o.r, x.r); } else out.set(x.row, { l: x.l, r: x.r, t: x.row.t, b: x.row.b }); });
      return [...out.values()];
    }
    const point = (flat, i) => { const w = words[flat[i]]; return w ? place(w, flat[i + 1] / 100, flat[i + 2] / 100) : null; };
    function trail(flat) {
      const parts = [];
      let part = [];
      for (let i = 0; i < flat.length; i += 3) {
        const p = point(flat, i);
        if (!p) continue;
        const last = part[part.length - 1];
        // Sesudah lebar layar berubah, kata yang bersebelahan bisa pindah baris. Garisnya diputus di situ.
        if (last && flat[i] !== flat[i - 3] && words[flat[i]].boxes[0].row !== words[flat[i - 3]].boxes[0].row) { parts.push(part); part = []; }
        part.push(p);
      }
      parts.push(part);
      return parts.filter((p) => p.length);
    }
    /** Garis bawah atau lingkaran untuk kata a sampai b, satu bentuk per baris. */
    const shape = (kind, a, b) => bands(a, b).map((r) => {
      if (kind === "u") { const y = r.b - em * 0.03; return `M${f(r.l)} ${f(y)}H${f(r.r)}`; }
      const l = r.l - em * 0.17, w = r.r - r.l + em * 0.34, h = r.b - r.t, q = Math.min(h, w) / 2;
      return `M${f(l + q)} ${f(r.t)}h${f(w - 2 * q)}a${f(q)} ${f(h / 2)} 0 0 1 0 ${f(h)}h${f(2 * q - w)}a${f(q)} ${f(h / 2)} 0 0 1 0 ${f(-h)}z`;
    }).join("");
    return { bands, trail, shape };
  }

  /** Baris alat: stabilo, pena, penghapus, urungkan. Satu meja bisa melayani beberapa kotak, misalnya sepuluh soal structure di satu halaman. tip: petunjuk tambahan selama alatnya dipakai. */
  function desk({ onTool = () => {}, tip = "" } = {}) {
    const boards = [], past = []; // past: tiap langkah berisi [kotak, tanda sebelumnya]
    let tool = null;
    const count = () => boards.reduce((n, b) => n + b.count(), 0);
    const step = (list) => { past.push(list); if (past.length > 50) past.shift(); };
    function undo() { if (!past.length) return; past.pop().forEach(([b, was]) => b.put(was)); paint(); }
    const wipe = () => { const full = boards.filter((b) => b.count()); step(full.map((b) => [b, b.items()])); full.forEach((b) => b.put([])); paint(); };
    const bar = el("div", "ct-bar");
    bar.setAttribute("role", "toolbar");
    bar.setAttribute("aria-label", "Alat menandai");
    const button = (cls, html, label, act) => { const b = el("button", cls, html); b.type = "button"; b.setAttribute("aria-label", label); b.title = label; b.addEventListener("click", (e) => { e.stopPropagation(); act(); }); bar.append(b); return b; };
    const tools = ["s", "p", "x"].map((k) => [k, button(`btn btn-ghost ct-tool ct-t${k}`, k === "x" ? ICON.x : `<i></i>${NAMES[k]}`, NAMES[k], () => use(tool === k ? null : k))]);
    const back = button("btn btn-ghost ct-tool", ICON.undo, "Urungkan", undo);
    const dots = el("span", "ct-dots");
    bar.append(dots);
    const hint = el("p", "ct-hint", "");
    hint.setAttribute("role", "status");
    function paint() {
      const some = count() > 0;
      boards.forEach((b) => b.mode(tool === "p" && pick.kind !== "p" ? "k" : tool || "")); // k: pena yang menempel ke kata
      tools.forEach(([k, b]) => { b.classList.toggle("on", tool === k); b.setAttribute("aria-pressed", String(tool === k)); if (k !== "x") b.dataset.c = pick[k]; });
      back.disabled = !past.length;
      tools[2][1].disabled = !some && tool !== "x";
      const list = COLORS[tool];
      const kinds = tool === "p" ? KINDS.map(([k, name, title]) => { const b = el("button", `ct-kind${pick.kind === k ? " on" : ""}`, name); b.type = "button"; b.title = title; b.setAttribute("aria-pressed", String(pick.kind === k)); b.addEventListener("click", (e) => { e.stopPropagation(); pick.kind = k; boards.forEach((x) => x.rest()); paint(); dots.querySelector(".ct-kind.on").focus({ preventScroll: true }); }); return b; }) : [];
      dots.replaceChildren(...kinds, ...(list || []).map((n, i) => { const b = el("button", `ct-dot ct-d${tool}${i}${pick[tool] === i ? " on" : ""}`); b.type = "button"; b.title = n; b.setAttribute("aria-label", `Warna ${n.toLowerCase()}`); b.setAttribute("aria-pressed", String(pick[tool] === i)); b.addEventListener("click", (e) => { e.stopPropagation(); pick[tool] = i; paint(); dots.querySelectorAll(".ct-dot")[i].focus({ preventScroll: true }); }); return b; }));
      if (tool === "x" && some) { const b = el("button", "link-btn ct-all", "Hapus semua"); b.type = "button"; b.addEventListener("click", (e) => { e.stopPropagation(); wipe(); }); dots.append(b); }
      hint.textContent = tool === "s" ? "Geser di atas kalimat untuk menandainya." : tool === "p" && boards.some((b) => b.loose()) ? "Sekarang klik kata terakhir." : tool === "p" ? (pick.kind === "p" ? "Coret bebas. Tekan Pena lagi untuk berhenti dan menggulir." : `Geser di atas kata${matchMedia("(pointer: fine)").matches ? ", atau klik kata pertama lalu kata terakhir" : ""}.`) : tool === "x" && some ? "Sentuh tanda yang mau dihapus." : "";
      if (tool && tip && hint.textContent) hint.textContent += ` ${tip}`;
    }
    function use(k) { tool = k; boards.forEach((b) => b.rest()); paint(); onTool(k); }
    const me = { bar, hint, use, undo, step, paint, get tool() { return tool; }, get canUndo() { return past.length > 0; }, join: (b) => { boards.push(b); }, rest: (but) => boards.forEach((b) => b !== but && b.rest()), clear: () => { boards.length = past.length = 0; } };
    bar.desk = me;
    return me;
  }
  // Ctrl+Z mengurungkan coretan di baris alat yang sedang terlihat
  if (typeof document !== "undefined") document.addEventListener("keydown", (e) => {
    if (!(e.ctrlKey || e.metaKey) || e.shiftKey || e.key.toLowerCase() !== "z" || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    const bar = [...document.querySelectorAll(".ct-bar")].find((b) => b.offsetParent && b.desk);
    if (bar && bar.desk.canUndo) { e.preventDefault(); bar.desk.undo(); }
  });

  /** root: kotak ber-position relative yang memuat kalimat bertanda data-s. key: id bacaan atau soal. fresh: mulai tanpa coretan lama.
      desk: baris alat bersama (bawaannya dibuat sendiri). apart: tiap data-s berdiri sendiri, jadi satu tanda tidak menyeberang ke pilihan lain. onTap: ketukan tanpa digeser, hasilnya true kalau sudah dipakai. extra: ikut disimpan bersama coretannya. */
  function attach({ root, key, stamp = 0, fresh = false, onTool = () => {}, onLines = null, desk: d = desk({ onTool }), apart = false, onTap = null, extra = {} }) {
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "ct-ink");
    svg.setAttribute("aria-hidden", "true");
    root.append(svg);
    if (fresh || (learn().coret[key] && (learn().coret[key].n || 0) !== stamp)) delete learn().coret[key];
    let items = ((learn().coret[key] || {}).l || []).slice();
    let words = [], rows = [], em = 18, geo = shapes(words, em);
    let live = null;

    // ---------- Mengukur letak kata ----------
    function measure() {
      const home = root.getBoundingClientRect();
      words = []; rows = [];
      root.querySelectorAll("[data-s]").forEach((s) => {
        const walk = document.createTreeWalker(s, NodeFilter.SHOW_TEXT, { acceptNode: (n) => { const out = n.parentElement.closest('[lang="id"], kbd'); return out && s.contains(out) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } });
        const bits = [];
        let text = "", n;
        while ((n = walk.nextNode())) { bits.push([text.length, n]); text += n.data; }
        const spot = (i, end) => { let k = bits.length - 1; while (k > 0 && (end ? bits[k][0] >= i : bits[k][0] > i)) k -= 1; return [bits[k][1], i - bits[k][0]]; };
        for (const m of text.matchAll(/\S+/g)) {
          const r = document.createRange();
          r.setStart(...spot(m.index, false)); r.setEnd(...spot(m.index + m[0].length, true));
          const boxes = [];
          [...r.getClientRects()].filter((b) => b.width > 0.5).forEach((b) => {
            const x = { l: b.left - home.left, r: b.right - home.left, t: b.top - home.top, b: b.bottom - home.top };
            const same = boxes.find((y) => Math.abs((y.t + y.b) / 2 - (x.t + x.b) / 2) < 6);
            if (same) { same.l = Math.min(same.l, x.l); same.r = Math.max(same.r, x.r); same.t = Math.min(same.t, x.t); same.b = Math.max(same.b, x.b); } else boxes.push(x);
          });
          if (boxes.length) words.push({ s: +s.dataset.s, from: m.index, to: m.index + m[0].length, boxes });
        }
      });
      em = parseFloat(getComputedStyle(root.querySelector("[data-s]") || root).fontSize) || 18;
      words.forEach((w) => w.boxes.forEach((b) => {
        const mid = (b.t + b.b) / 2;
        const row = rows.find((x) => Math.abs(x.mid - mid) < em * 0.5);
        if (row) { row.t = Math.min(row.t, b.t); row.b = Math.max(row.b, b.b); b.row = row; } else { rows.push(b.row = { mid, t: b.t, b: b.b }); }
      }));
      rows.sort((a, b) => a.mid - b.mid);
      geo = shapes(words, em);
    }
    /** Nomor baris (mulai dari 1) tempat huruf ke-at di kalimat ke-s berada. */
    const lineOf = (s, at, end = false) => { const w = words.find((x) => x.s === s && at < x.to); return w ? rows.indexOf(w.boxes[end ? w.boxes.length - 1 : 0].row) + 1 : 0; }; // end: baris akhir kata yang terpotong tanda hubung
    /** Kata yang paling dekat dengan satu titik. from: kata awal tandanya, kalau tandanya tidak boleh keluar dari kalimat itu. */
    function near(x, y, row = null, from = -1) {
      const own = apart && from >= 0 ? words[from].s : null;
      const mine = own === null ? rows : rows.filter((r) => words.some((w) => w.s === own && w.boxes.some((b) => b.row === r)));
      const line = row || mine.reduce((a, r) => (!a || Math.abs(r.mid - y) < Math.abs(a.mid - y) ? r : a), null);
      let best = -1, gap = Infinity;
      words.forEach((w, i) => w.boxes.forEach((b) => { if (b.row !== line || (own !== null && w.s !== own)) return; const d = x < b.l ? b.l - x : x > b.r ? x - b.r : 0; if (d < gap) { gap = d; best = i; } }));
      return best;
    }

    // ---------- Menggambar ----------
    const make = (tag, cls, attrs) => { const e = document.createElementNS(NS, tag); e.setAttribute("class", cls); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); return e; };
    const thick = () => f(em * 0.12);
    /** Yang sedang ditarik digambar sendiri. Coretan lain tidak disentuh, jadi tangannya tidak terasa tersendat. */
    let ink = null, frame = 0;
    function follow() {
      frame = 0;
      if (!live || (live.kind !== "p" && live.kind !== "u" && live.kind !== "o")) return;
      if (!ink || !ink.isConnected) { ink = make("path", `ct-p ct-p${pick.p}`, { "stroke-width": thick() }); svg.append(ink); }
      ink.setAttribute("d", live.kind === "p" ? curve(live.pts) : geo.shape(live.kind, Math.min(live.a, live.b), Math.max(live.a, live.b)));
    }
    const soon = () => { if (!frame) frame = requestAnimationFrame(follow); };
    function draw() {
      const nodes = [];
      ink = null;
      const mark = (c, a, b) => geo.bands(a, b).forEach((r) => nodes.push(make("rect", `ct-s ct-s${c}`, { x: f(r.l - 2), y: f(r.t), width: f(r.r - r.l + 4), height: f(r.b - r.t), rx: 2 })));
      items.filter((x) => x[0] === "s").forEach((x) => mark(x[1], x[2], x[3]));
      if (live && live.kind === "s" && live.b !== undefined) mark(pick.s, Math.min(live.a, live.b), Math.max(live.a, live.b));
      items.filter((x) => x[0] !== "s").forEach((x) => nodes.push(make("path", `ct-p ct-p${x[1]}`, { d: x[0] === "p" ? geo.trail(x[2]).map(curve).join("") : geo.shape(x[0], x[2], x[3]), "stroke-width": thick() })));
      if (onLines) rows.forEach((r, i) => { if ((i + 1) % 5 === 0) { const t = make("text", "ct-no", { x: 0, y: f(r.mid + em * 0.28) }); t.textContent = i + 1; nodes.push(t); } });
      svg.replaceChildren(...nodes);
      follow();
    }
    let size = "";
    function refresh() {
      if (!root.isConnected) return;
      svg.style.height = "0"; // supaya tingginya dihitung dari teksnya saja
      const h = root.scrollHeight;
      svg.style.height = `${h}px`;
      size = `${root.clientWidth} ${h}`;
      measure(); draw();
      const mine = learn().coret[key]; // coretan dari versi lama belum mencatat letak barisnya
      if (mine && !mine.r && lines().r) { Object.assign(mine, lines()); save(); }
      if (onLines) onLines(lineOf);
    }

    // ---------- Menyimpan ----------
    /** Letak baris di layar, hanya kalau ada coretan bebas. Tanda lain menempel ke kata, jadi tidak membutuhkannya. */
    function lines() {
      if (!rows.length || !items.some((x) => x[0] === "p")) return {};
      const r = [];
      rows.forEach((row) => { const w = words.findIndex((x) => x.boxes[0].row === row); if (w >= 0) r.push(w, Math.round(((row.t - rows[0].t) / em) * 100)); });
      return { r };
    }
    function store() {
      const all = learn().coret;
      if (items.length) all[key] = { at: Date.now(), n: stamp, l: items, ...extra, ...lines() }; else delete all[key];
      const order = Object.keys(all).sort((a, b) => all[b].at - all[a].at);
      let sum = 0;
      order.forEach((k) => { sum += JSON.stringify(all[k]).length; if (sum > KEEP && k !== key) delete all[k]; });
      save();
    }
    const put = (next) => { items = next; store(); draw(); };
    function change(next) { d.step([[me, items]]); put(next); d.paint(); }
    /** Tanda baru menggantikan warna lama di kata yang sama. Lingkaran tidak dipotong, tetapi diganti seluruhnya. */
    function highlight(a, b, c, kind = "s") {
      const rest = items.flatMap((x) => {
        if (x[0] !== kind || x[3] < a || x[2] > b) return [x];
        return kind === "o" ? [] : [...(x[2] < a ? [[kind, x[1], x[2], a - 1]] : []), ...(x[3] > b ? [[kind, x[1], b + 1, x[3]]] : [])];
      });
      change([...rest, [kind, c, a, b]]);
    }
    /** Mengikat titik pena ke kata: garis yang mendatar ke kata di barisnya, bentuk yang tinggi (lingkaran, kurung) ke satu kata di tengahnya. */
    function anchor(raw) {
      const pts = thin(raw, 0.7);
      const ys = pts.map((p) => p[1]), xs = pts.map((p) => p[0]);
      const top = Math.min(...ys), low = Math.max(...ys), mid = (top + low) / 2;
      const flat = low - top < em * 1.1;
      const row = flat ? rows.reduce((a, r) => { const d = mid >= r.mid ? Math.abs(mid - r.b) : (r.mid - mid) + em * 0.4; return !a || d < a[1] ? [r, d] : a; }, null)[0] : null;
      const one = flat ? -1 : near((Math.min(...xs) + Math.max(...xs)) / 2, mid);
      return pts.flatMap(([x, y]) => { const i = flat ? near(x, y, row) : one; const b = words[i].boxes[0]; return [i, Math.round(((x - b.l) / em) * 100), Math.round(((y - b.t) / em) * 100)]; });
    }
    function touching(x, y) {
      const reach = Math.max(9, em * 0.5);
      return items.filter((it) => {
        if (it[0] !== "p") return geo.bands(it[2], it[3]).some((r) => x >= r.l - 3 && x <= r.r + 3 && y >= r.t && y <= r.b + (it[0] === "u" ? reach : 0));
        return geo.trail(it[2]).some((pts) => pts.some(([px, py], i) => {
          if (!i) return Math.hypot(px - x, py - y) < reach;
          const [ax, ay] = pts[i - 1], dx = px - ax, dy = py - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
          return Math.hypot(ax + t * dx - x, ay + t * dy - y) < reach;
        }));
      });
    }

    // ---------- Tangan ----------
    const at = (e) => { const r = root.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    svg.addEventListener("pointerdown", (e) => {
      const tool = d.tool;
      d.rest(me); // tanda yang belum selesai di kotak lain dibatalkan
      if (live && live.loose) { e.preventDefault(); live.b = near(...at(e), null, live.a); live.loose = false; live.id = e.pointerId; return; } // klik kedua: selesai saat dilepas
      if (!tool || live || (e.pointerType === "mouse" && e.button)) return;
      if (!words.length) return;
      e.preventDefault();
      const [x, y] = at(e);
      try { svg.setPointerCapture(e.pointerId); } catch { /* jari sudah diangkat */ }
      if (tool === "s") { const w = near(x, y); live = { id: e.pointerId, kind: "s", a: w, b: w }; } else if (tool === "p") live = pick.kind === "p" ? { id: e.pointerId, kind: "p", pts: [[x, y]] } : (({ w }) => ({ id: e.pointerId, kind: pick.kind, a: w, b: w, first: e.pointerType === "mouse" && [x, y] }))({ w: near(x, y) }); else { live = { id: e.pointerId, kind: "x", was: items }; rub(x, y); }
      live.down = [x, y];
      draw();
    });
    const rub = (x, y) => { const hit = touching(x, y); if (hit.length) { items = items.filter((i) => !hit.includes(i)); draw(); } };
    svg.addEventListener("pointermove", (e) => {
      if (!live || e.pointerId !== live.id) return;
      if (live.down && Math.hypot(at(e)[0] - live.down[0], at(e)[1] - live.down[1]) > 4) live.down = null; // digeser, jadi bukan ketukan
      if (live.first && Math.hypot(at(e)[0] - live.first[0], at(e)[1] - live.first[1]) > 4) live.first = null; // ditarik, bukan diklik
      if (live.kind === "u" || live.kind === "o") { const w = near(...at(e), null, live.a); if (w !== live.b) { live.b = w; soon(); } return; }
      const list = e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e];
      if (live.kind === "s") { const w = near(...at(e), null, live.a); if (w === live.b) return; live.b = w; } else list.forEach((c) => { const p = at(c); if (live.kind === "x") return rub(...p); const q = live.pts[live.pts.length - 1]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) > 1.2) live.pts.push(p); });
      if (live.kind === "p") return soon();
      draw();
    });
    const drop = (e, keep) => {
      if (!live || e.pointerId !== live.id || live.loose) return;
      if (keep && live.down && onTap && (live.kind !== "x" || items === live.was) && onTap(e)) { live = null; return draw(); } // mengetuk pilihan berarti menjawab
      // Di touchpad sulit menekan sambil menggeser. Sekali klik memulai, digerakkan tanpa ditekan, klik lagi selesai.
      if (keep && live.first) { live.first = live.down = null; live.loose = true; try { svg.releasePointerCapture(e.pointerId); } catch { /* sudah lepas */ } d.paint(); return; }
      const was = live;
      live = null;
      if (was.kind === "x") { const now = items; items = was.was; if (now.length !== items.length) change(now); else draw(); return; }
      if (!keep) return draw();
      if (was.kind !== "p") return highlight(Math.min(was.a, was.b), Math.max(was.a, was.b), was.kind === "s" ? pick.s : pick.p, was.kind);
      const long = was.pts.reduce((n, p, i) => n + (i ? Math.hypot(p[0] - was.pts[i - 1][0], p[1] - was.pts[i - 1][1]) : 0), 0);
      if (long < 4) return draw(); // sentuhan tidak sengaja
      change([...items, ["p", pick.p, anchor(steady(was.pts, em))]]);
    };
    svg.addEventListener("pointerup", (e) => drop(e, true));
    svg.addEventListener("pointercancel", (e) => drop(e, false)); // jarinya menggulir, bukan menandai
    svg.addEventListener("click", (e) => { if (d.tool) e.stopPropagation(); });

    const me = {
      put, items: () => items, count: () => items.length, loose: () => !!(live && live.loose),
      mode: (m) => { root.dataset.tool = m; },
      rest: () => { live = null; draw(); }
    };
    d.join(me);
    d.paint();

    const watch = new ResizeObserver(() => { if (!root.isConnected) return; svg.style.height = "0"; const now = `${root.clientWidth} ${root.scrollHeight}`; svg.style.height = `${root.scrollHeight}px`; if (now !== size) refresh(); });
    watch.observe(root);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
    return { bar: d.bar, hint: d.hint, refresh, use: d.use, stop: () => watch.disconnect(), get tool() { return d.tool; }, count: () => items.length, lineOf, join: () => d.join(me) };
  }

  /** Coretan yang tersimpan untuk satu bacaan: { l: tanda, r: letak baris }. Kosong kalau bacaannya sudah diperbarui. */
  const saved = (key, stamp = 0) => { const x = learn().coret[key]; return x && (x.n || 0) === stamp ? { l: x.l, r: x.r || null, o: x.o || "" } : { l: [], r: null, o: "" }; };
  return { attach, desk, saved, shapes, curve };
};

if (typeof module !== "undefined") module.exports = createCoret;
