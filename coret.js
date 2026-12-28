/* Stabilo, pena, dan penghapus di atas bacaan, seperti menandai buku.
   Stabilo menempel ke kata. Pena bebas, tetapi setiap titiknya diikat ke kata terdekat, jadi coretannya ikut pindah kalau ukuran huruf atau lebar layar berubah.
   stamp: tanda isi bacaan. Kalau bacaannya diperbarui, coretan lama dibuang karena letak katanya sudah berubah.
   Tersimpan per bacaan di learn.coret: ["s", warna, kata awal, kata akhir] atau ["p", warna, [kata, x, y, kata, x, y, ...]] dengan x dan y dalam perseratus tinggi huruf. */
const createCoret = (ctx) => {
  "use strict";
  const { learn, save, el } = ctx;
  const NS = "http://www.w3.org/2000/svg";
  const COLORS = { s: ["Kuning", "Hijau", "Merah muda"], p: ["Merah", "Biru", "Hitam"] };
  const NAMES = { s: "Stabilo", p: "Pena", x: "Penghapus" };
  const KEEP = 160000; // paling banyak sekitar 160 KB coretan, yang paling lama dibuang dulu
  const ICON = {
    x: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19h11M5.200 14.200l8.600-8.600a1.800 1.800 0 0 1 2.500 0l3.300 3.300a1.800 1.800 0 0 1 0 2.500L12 19H8.500l-3.300-3.300a1.100 1.100 0 0 1 0-1.500zM10 9.500l5.500 5.500"/></svg>',
    undo: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.500 5 4 9.500 8.500 14M4 9.500h10a5.500 5.500 0 0 1 0 11H9"/></svg>'
  };
  const pick = { s: 0, p: 0 }; // warna terakhir dipakai lagi di bacaan berikutnya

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

  /** root: kotak ber-position relative yang memuat kalimat bertanda data-s. key: id bacaan. fresh: mulai tanpa coretan lama. */
  function attach({ root, key, stamp = 0, fresh = false, onTool = () => {}, onLines = null }) {
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "ct-ink");
    svg.setAttribute("aria-hidden", "true");
    root.append(svg);
    if (fresh || (learn().coret[key] && (learn().coret[key].n || 0) !== stamp)) delete learn().coret[key];
    let items = ((learn().coret[key] || {}).l || []).slice();
    let words = [], rows = [], em = 18;
    let tool = null, live = null;
    const past = [];

    // ---------- Mengukur letak kata ----------
    function measure() {
      const home = root.getBoundingClientRect();
      words = []; rows = [];
      root.querySelectorAll("[data-s]").forEach((s) => {
        const walk = document.createTreeWalker(s, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement.closest('[lang="id"]') && s.contains(n.parentElement.closest('[lang="id"]')) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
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
    }
    /** Nomor baris (mulai dari 1) tempat huruf ke-at di kalimat ke-s berada. */
    const lineOf = (s, at, end = false) => { const w = words.find((x) => x.s === s && at < x.to); return w ? rows.indexOf(w.boxes[end ? w.boxes.length - 1 : 0].row) + 1 : 0; }; // end: baris akhir kata yang terpotong tanda hubung
    /** Kata yang paling dekat dengan satu titik. */
    function near(x, y, row = null) {
      const line = row || rows.reduce((a, r) => (!a || Math.abs(r.mid - y) < Math.abs(a.mid - y) ? r : a), null);
      let best = -1, gap = Infinity;
      words.forEach((w, i) => w.boxes.forEach((b) => { if (b.row !== line) return; const d = x < b.l ? b.l - x : x > b.r ? x - b.r : 0; if (d < gap) { gap = d; best = i; } }));
      return best;
    }

    // ---------- Menggambar ----------
    const make = (tag, cls, attrs) => { const e = document.createElementNS(NS, tag); e.setAttribute("class", cls); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); return e; };
    function bands(a, b) {
      const out = new Map();
      for (let i = a; i <= b; i++) if (words[i]) words[i].boxes.forEach((x) => { const o = out.get(x.row); if (o) { o.l = Math.min(o.l, x.l); o.r = Math.max(o.r, x.r); } else out.set(x.row, { l: x.l, r: x.r, t: x.row.t, b: x.row.b }); });
      return [...out.values()];
    }
    const point = (flat, i) => { const w = words[flat[i]]; return w ? [w.boxes[0].l + (flat[i + 1] / 100) * em, w.boxes[0].t + (flat[i + 2] / 100) * em] : null; };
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
    const f = (n) => n.toFixed(1);
    const curve = (pts) => (pts.length < 2 ? `M${f(pts[0][0])} ${f(pts[0][1])}h.1` : pts.reduce((d, [x, y], i) => { if (!i) return `M${f(x)} ${f(y)}`; const n = pts[i + 1]; return n ? `${d}Q${f(x)} ${f(y)} ${f((x + n[0]) / 2)} ${f((y + n[1]) / 2)}` : `${d}L${f(x)} ${f(y)}`; }, ""));
    function draw() {
      const nodes = [];
      const mark = (c, a, b) => bands(a, b).forEach((r) => nodes.push(make("rect", `ct-s ct-s${c}`, { x: f(r.l - 2), y: f(r.t), width: f(r.r - r.l + 4), height: f(r.b - r.t), rx: 2 })));
      items.filter((x) => x[0] === "s").forEach((x) => mark(x[1], x[2], x[3]));
      if (live && live.kind === "s" && live.b !== undefined) mark(pick.s, Math.min(live.a, live.b), Math.max(live.a, live.b));
      items.filter((x) => x[0] === "p").forEach((x) => nodes.push(make("path", `ct-p ct-p${x[1]}`, { d: trail(x[2]).map(curve).join(""), "stroke-width": f(em * 0.12) })));
      if (live && live.kind === "p") nodes.push(make("path", `ct-p ct-p${pick.p}`, { d: curve(live.pts), "stroke-width": f(em * 0.12) }));
      if (onLines) rows.forEach((r, i) => { if ((i + 1) % 5 === 0) { const t = make("text", "ct-no", { x: 0, y: f(r.mid + em * 0.28) }); t.textContent = i + 1; nodes.push(t); } });
      svg.replaceChildren(...nodes);
    }
    let size = "";
    function refresh() {
      if (!root.isConnected) return;
      svg.style.height = "0"; // supaya tingginya dihitung dari teksnya saja
      const h = root.scrollHeight;
      svg.style.height = `${h}px`;
      size = `${root.clientWidth} ${h}`;
      measure(); draw();
      if (onLines) onLines(lineOf);
    }

    // ---------- Menyimpan ----------
    function store() {
      const all = learn().coret;
      if (items.length) all[key] = { at: Date.now(), n: stamp, l: items }; else delete all[key];
      const order = Object.keys(all).sort((a, b) => all[b].at - all[a].at);
      let sum = 0;
      order.forEach((k) => { sum += JSON.stringify(all[k]).length; if (sum > KEEP && k !== key) delete all[k]; });
      save();
    }
    function change(next) { past.push(items); if (past.length > 50) past.shift(); items = next; store(); draw(); paint(); }
    function undo() { if (!past.length) return; items = past.pop(); store(); draw(); paint(); }
    /** Stabilo baru menggantikan warna lama di kata yang sama. */
    function highlight(a, b, c) {
      const rest = items.flatMap((x) => {
        if (x[0] !== "s" || x[3] < a || x[2] > b) return [x];
        return [...(x[2] < a ? [["s", x[1], x[2], a - 1]] : []), ...(x[3] > b ? [["s", x[1], b + 1, x[3]]] : [])];
      });
      change([...rest, ["s", c, a, b]]);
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
        if (it[0] === "s") return bands(it[2], it[3]).some((r) => x >= r.l - 3 && x <= r.r + 3 && y >= r.t && y <= r.b);
        return trail(it[2]).some((pts) => pts.some(([px, py], i) => {
          if (!i) return Math.hypot(px - x, py - y) < reach;
          const [ax, ay] = pts[i - 1], dx = px - ax, dy = py - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
          return Math.hypot(ax + t * dx - x, ay + t * dy - y) < reach;
        }));
      });
    }

    // ---------- Tangan ----------
    const at = (e) => { const r = root.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    svg.addEventListener("pointerdown", (e) => {
      if (!tool || live || (e.pointerType === "mouse" && e.button)) return;
      if (!words.length) return;
      e.preventDefault();
      const [x, y] = at(e);
      try { svg.setPointerCapture(e.pointerId); } catch { /* jari sudah diangkat */ }
      if (tool === "s") { const w = near(x, y); live = { id: e.pointerId, kind: "s", a: w, b: w }; } else if (tool === "p") live = { id: e.pointerId, kind: "p", pts: [[x, y]] }; else { live = { id: e.pointerId, kind: "x", was: items }; rub(x, y); }
      draw();
    });
    const rub = (x, y) => { const hit = touching(x, y); if (hit.length) { items = items.filter((i) => !hit.includes(i)); draw(); } };
    svg.addEventListener("pointermove", (e) => {
      if (!live || e.pointerId !== live.id) return;
      const list = e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e];
      if (live.kind === "s") { const w = near(...at(e)); if (w === live.b) return; live.b = w; } else list.forEach((c) => { const p = at(c); if (live.kind === "x") return rub(...p); const q = live.pts[live.pts.length - 1]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) > 1.2) live.pts.push(p); });
      draw();
    });
    const drop = (e, keep) => {
      if (!live || e.pointerId !== live.id) return;
      const was = live;
      live = null;
      if (was.kind === "x") { const now = items; items = was.was; if (now.length !== items.length) change(now); else draw(); return; }
      if (!keep) return draw();
      if (was.kind === "s") return highlight(Math.min(was.a, was.b), Math.max(was.a, was.b), pick.s);
      const long = was.pts.reduce((n, p, i) => n + (i ? Math.hypot(p[0] - was.pts[i - 1][0], p[1] - was.pts[i - 1][1]) : 0), 0);
      if (long < 4) return draw(); // sentuhan tidak sengaja
      change([...items, ["p", pick.p, anchor(was.pts)]]);
    };
    svg.addEventListener("pointerup", (e) => drop(e, true));
    svg.addEventListener("pointercancel", (e) => drop(e, false)); // jarinya menggulir, bukan menandai
    svg.addEventListener("click", (e) => { if (tool) e.stopPropagation(); });

    // ---------- Baris alat ----------
    const bar = el("div", "ct-bar");
    bar.setAttribute("role", "toolbar");
    bar.setAttribute("aria-label", "Alat menandai bacaan");
    const button = (cls, html, label, act) => { const b = el("button", cls, html); b.type = "button"; b.setAttribute("aria-label", label); b.title = label; b.addEventListener("click", (e) => { e.stopPropagation(); act(); }); bar.append(b); return b; };
    const tools = ["s", "p", "x"].map((k) => [k, button(`btn btn-ghost ct-tool ct-t${k}`, k === "x" ? ICON.x : `<i></i>${NAMES[k]}`, NAMES[k], () => use(tool === k ? null : k))]);
    const back = button("btn btn-ghost ct-tool", ICON.undo, "Urungkan", undo);
    const dots = el("span", "ct-dots");
    bar.append(dots);
    const hint = el("p", "ct-hint", "");
    hint.setAttribute("role", "status");
    function paint() {
      root.dataset.tool = tool || "";
      tools.forEach(([k, b]) => { b.classList.toggle("on", tool === k); b.setAttribute("aria-pressed", String(tool === k)); if (k !== "x") b.dataset.c = pick[k]; });
      back.disabled = !past.length;
      tools[2][1].disabled = !items.length && tool !== "x";
      const list = COLORS[tool];
      dots.replaceChildren(...(list || []).map((n, i) => { const b = el("button", `ct-dot ct-d${tool}${i}${pick[tool] === i ? " on" : ""}`); b.type = "button"; b.title = n; b.setAttribute("aria-label", `Warna ${n.toLowerCase()}`); b.setAttribute("aria-pressed", String(pick[tool] === i)); b.addEventListener("click", (e) => { e.stopPropagation(); pick[tool] = i; paint(); dots.children[i].focus({ preventScroll: true }); }); return b; }));
      if (tool === "x" && items.length) { const b = el("button", "link-btn ct-all", "Hapus semua"); b.type = "button"; b.addEventListener("click", (e) => { e.stopPropagation(); change([]); }); dots.append(b); }
      hint.textContent = tool === "s" ? "Geser di atas kalimat untuk menandainya." : tool === "p" ? "Coret bebas. Tekan Pena lagi untuk berhenti dan menggulir." : tool === "x" && items.length ? "Sentuh tanda yang mau dihapus." : "";
    }
    function use(k) { tool = k; live = null; paint(); draw(); onTool(k); }
    paint();

    const watch = new ResizeObserver(() => { if (!root.isConnected) return; svg.style.height = "0"; const now = `${root.clientWidth} ${root.scrollHeight}`; svg.style.height = `${root.scrollHeight}px`; if (now !== size) refresh(); });
    watch.observe(root);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
    return { bar, hint, refresh, use, stop: () => watch.disconnect(), get tool() { return tool; }, count: () => items.length, lineOf };
  }

  return { attach };
};
