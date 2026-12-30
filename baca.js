/* Layar bacaan santai: teks tanpa soal. Verb dan kosakata bergaris bawah bisa ditekan, kalimat lain diterjemahkan.
   Teksnya dari bacaan.js, aturannya di learn-core.js, kerangkanya dari play.js. */
const createBaca = (ctx) => {
  "use strict";
  const { state, save, kit, award, coret, pdf } = ctx;
  const L = LearnCore;
  const { el, esc } = kit;
  const RATE = 0.94, SLOW = 0.72;
  const SIZE = 3; // ukuran huruf 0 sampai 3
  const learn = () => state.learn;
  const stage = () => document.getElementById("plStage");
  const smooth = () => (matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");
  const btn = (cls, html, act) => { const b = el("button", cls, html); b.type = "button"; b.addEventListener("click", act); return b; };
  const forms = (w) => [w.en, ...L.v23(w)];
  const sayWord = (m) => { const f = m.word && L.forms(m.word.en); return f ? `${m.word.en}. ${f.past[0]}. ${f.pp[0]}.` : m.text; };
  /** Arti di bacaan sudah termasuk arti di daftar verb, jadi tidak perlu ditulis dua kali. */
  const same = (a, b) => { const k = (x) => x.toLowerCase().replace(/\([^)]*\)/g, "").split(",").map((y) => y.trim()); return k(b).some((x) => k(a).includes(x)); };

  const redraw = () => document.querySelectorAll(".bc-keep").forEach((x) => x.draw());
  /** Tombol simpan ke ulangan. Boleh dibatalkan selama katanya belum pernah diulang. */
  function keeper(en, cls = "btn btn-ghost") {
    const b = btn(`${cls} bc-keep`, "", () => {
      const l = learn();
      if (l.words[en]) L.dropWord(l, en); else L.keepWord(l, en);
      save();
      redraw();
    });
    b.draw = () => {
      const has = !!learn().words[en];
      b.textContent = has ? "Tersimpan" : "Simpan ke ulangan";
      b.classList.toggle("on", has);
      b.setAttribute("aria-pressed", String(has));
    };
    b.draw();
    return b;
  }

  function open(id) {
    const t = L.readById[id];
    if (!t) return;
    const opened = new Map(); // kata yang artinya dibuka
    let turn = 0, heard = false, ended = false, card = null, from = null;
    let spent = 0, since = Date.now();
    const back = learn().bacaAt && learn().bacaAt.id === id ? learn().bacaAt.line : 0;

    // ---------- Waktu membaca ----------
    const awake = () => { if (document.hidden) { if (since) spent += Date.now() - since; since = 0; } else if (!since) since = Date.now(); };
    const elapsed = () => spent + (since ? Date.now() - since : 0);
    document.addEventListener("visibilitychange", awake);

    // ---------- Teks ----------
    const page = el("article", `bc size-${learn().bacaSize}`);
    const spans = [];     // satu span untuk satu kalimat
    function sentence(l, i) {
      const s = el("span", "bs");
      s.dataset.s = i;
      const put = (text) => { if (text) s.append(text); };
      let at = 0;
      l.marks.forEach((m) => {
        // Tanda kutip, titik, dan koma ikut di belakang katanya, supaya tidak turun sendirian ke baris berikutnya.
        const pre = l.en.slice(at, m.from), lead = pre.match(/\S*$/)[0], tail = l.en.slice(m.to).match(/^[^\s]*/)[0];
        put(pre.slice(0, pre.length - lead.length));
        const b = btn(`bw ${m.verb ? "v" : "k"}`, esc(m.text), (e) => { e.stopPropagation(); if (from === b) close(); else word(b, m, l); });
        b.setAttribute("aria-expanded", "false");
        const hold = el("span", "nw");
        hold.append(lead, b, tail);
        s.append(hold);
        at = m.to + tail.length;
      });
      put(l.en.slice(at));
      s.addEventListener("click", (e) => {
        if (e.target.closest(".bc-card") || String(getSelection()).trim()) return;
        e.stopPropagation();
        if (from === s) close(); else meaning(s, l, i, e);
      });
      spans[i] = s;
      return s;
    }
    const text = el("div", "bc-text");
    let para = null;
    t.lines.forEach((l, i) => {
      if (l.start) {
        const p = el("p"), id0 = el("p", "bc-id hidden");
        p.lang = "en";
        const b = btn("bc-tr", "Arti", (e) => { e.stopPropagation(); const hide = id0.classList.toggle("hidden"); b.setAttribute("aria-expanded", String(!hide)); b.textContent = hide ? "Arti" : "Tutup arti"; });
        b.lang = "id";
        b.setAttribute("aria-label", "Arti satu paragraf");
        b.setAttribute("aria-expanded", "false");
        para = { p, id0, b, ids: [] };
        text.append(p, id0);
      }
      para.p.append(sentence(l, i), " ");
      para.ids.push(l.id);
      if (!t.lines[i + 1] || t.lines[i + 1].start) { para.p.append(para.b); para.id0.textContent = para.ids.join(" "); }
    });

    // ---------- Kartu arti ----------
    function close(focus = false) {
      if (!card) return;
      const was = from;
      card.remove();
      page.classList.remove("has-card");
      if (was.classList.contains("bw")) was.setAttribute("aria-expanded", "false");
      was.classList.remove("on");
      card = from = null;
      if (focus && was.tagName === "BUTTON") was.focus();
    }
    /** Di layar lebar kartunya di dekat kata yang ditekan, di HP menempel di bawah. */
    function place(anchor, x = anchor.left) {
      const box = stage().getBoundingClientRect();
      if (matchMedia("(max-width: 640px)").matches) {
        page.classList.add("has-card");
        const over = anchor.bottom + 14 - card.getBoundingClientRect().top;
        if (over > 0) stage().scrollBy({ top: over, behavior: smooth() });
        return;
      }
      const p = text.getBoundingClientRect();
      const h = card.offsetHeight, w = card.offsetWidth;
      const below = anchor.bottom + 10 + h <= box.bottom - 6, above = anchor.top - 10 - h >= box.top + 6;
      card.style.left = `${Math.max(0, Math.min(x - p.left - 16, p.width - w))}px`;
      card.style.top = `${(below || !above ? anchor.bottom + 10 : anchor.top - 10 - h) - p.top}px`;
      if (!below && !above) stage().scrollBy({ top: anchor.bottom + 24 + h - box.bottom, behavior: smooth() });
    }
    function show(target, after, label, nodes) {
      if (!halt.hidden) stop(); // sedang dibacakan: berhenti dulu, supaya artinya bisa dibaca
      close();
      from = target;
      target.classList.add("on");
      if (target.classList.contains("bw")) target.setAttribute("aria-expanded", "true");
      card = el("span", "bc-card");
      card.lang = "id";
      card.setAttribute("role", "group");
      card.setAttribute("aria-label", label);
      card.addEventListener("click", (e) => e.stopPropagation());
      card.append(btn("link-btn bc-x", "Tutup", () => close(true)), ...nodes.filter(Boolean));
      after.after(card); // tepat sesudah katanya, supaya tombol Tab langsung masuk ke kartu
    }
    const say = (what, voice) => { stop(); kit.say(what, { voice, rate: RATE }); };
    const listen = (what, voice) => btn("btn btn-ghost listen", `${SPEAKER}Dengar`, () => say(what, voice));
    function word(b, m, l) {
      opened.set(`${m.verb} ${m.en || m.text}`, m);
      const w = m.word;
      const whole = el("span", "bc-s hidden", esc(l.id));
      const acts = el("span", "bc-acts");
      const more = btn("btn btn-ghost", "Arti kalimat", () => { whole.classList.remove("hidden"); more.remove(); place(b.getBoundingClientRect()); });
      acts.append(listen(sayWord(m), "m"), more);
      if (m.en) acts.append(learn().words[m.en] ? el("span", "bc-have", "Sudah ada di ulangan") : keeper(m.en));
      show(b, b.parentNode, `Arti ${m.text}`, [
        el("span", "bc-w", `<span lang="en">${esc(w ? w.en : m.text)}</span>`),
        w && el("span", "bc-f", `<span lang="en">${forms(w).map(esc).join(", ")}</span>`),
        el("span", "bc-m", esc(m.id)),
        w && !same(m.id, w.id) && el("span", "bc-g", `Arti umumnya: ${esc(w.id)}`),
        w && el("span", "bc-g", `Arti yang dekat: <span lang="en">${esc(w.syn.join(", "))}</span>`),
        whole, acts
      ]);
      place(b.getBoundingClientRect());
    }
    function meaning(s, l, i, e) {
      const acts = el("span", "bc-acts");
      acts.append(listen(l.en, t.voice), btn("btn btn-ghost", "Putar dari sini", () => read(RATE, i)));
      show(s, s, "Arti kalimat", [el("span", "bc-m", esc(l.id)), acts]);
      const rows = [...s.getClientRects()].filter((r) => r.width > 2);
      place(rows.find((r) => e.clientY >= r.top - 4 && e.clientY <= r.bottom + 4) || rows[rows.length - 1], e.clientX);
    }

    // ---------- Dibacakan ----------
    const play = btn("btn btn-ghost listen", `${SPEAKER}Dengarkan`, () => read(RATE));
    const slow = btn("btn btn-ghost listen", "Pelan", () => read(SLOW));
    slow.setAttribute("aria-label", "Dengarkan pelan");
    const halt = btn("btn btn-ghost listen", "Berhenti", () => { stop(); play.focus(); });
    halt.hidden = true;
    const mode = (on) => { halt.hidden = !on; play.hidden = slow.hidden = on; tools.classList.toggle("on", on); };
    const light = (i) => spans.forEach((s, j) => s.classList.toggle("now", j === i));
    function stop() { turn += 1; kit.hush(); light(-1); mode(false); }
    async function read(rate, start = 0) {
      stop(); close();
      const my = turn;
      heard = true;
      mode(true);
      halt.focus({ preventScroll: true });
      for (let i = start; i < t.lines.length; i++) {
        light(i);
        const r = spans[i].getBoundingClientRect(), box = stage().getBoundingClientRect();
        if (r.bottom > box.bottom - 40 || r.top < box.top + 70) stage().scrollBy({ top: r.top - box.top - box.height * 0.3, behavior: smooth() });
        if (t.lines[i + 1]) kit.preload(t.lines[i + 1].en, { voice: t.voice, rate });
        const began = Date.now();
        await kit.say(t.lines[i].en, { voice: t.voice, rate });
        if (my !== turn) return;
        if (Date.now() - began < 200) break; // suaranya gagal diputar, jangan berlari sampai akhir
        await kit.wait(t.lines[i + 1] && t.lines[i + 1].start ? 550 : 200);
        if (my !== turn) return;
      }
      stop();
    }

    // ---------- Kepala halaman ----------
    const tools = el("div", "bc-tools"), zoom = el("span", "bc-size");
    const size = (n) => {
      const l = learn();
      l.bacaSize = Math.max(0, Math.min(SIZE, l.bacaSize + n));
      save(); close();
      page.className = `bc size-${l.bacaSize}`;
      small.disabled = !l.bacaSize; big.disabled = l.bacaSize === SIZE;
      follow();
    };
    const small = btn("btn btn-ghost", '<span aria-hidden="true">A−</span>', () => size(-1)), big = btn("btn btn-ghost", '<span aria-hidden="true">A+</span>', () => size(1));
    small.setAttribute("aria-label", "Perkecil huruf"); big.setAttribute("aria-label", "Perbesar huruf");
    small.disabled = !learn().bacaSize; big.disabled = learn().bacaSize === SIZE;
    zoom.append(small, big);
    tools.append(play, slow, halt, zoom);
    const pen = coret.attach({ root: text, key: id, onTool: () => close() });
    page.append(
      el("h2", "", `<span lang="en">${esc(t.title)}</span>`),
      el("p", "pl-note", `${esc(t.kind)}, ${t.size} kata. Kata bergaris bawah bisa ditekan: <span class="k-v">garis biru</span> untuk verb, <span class="k-k">garis titik</span> untuk kosakata lain. Tekan bagian lain untuk arti satu kalimat.`),
      tools, pen.bar, pen.hint, text
    );
    page.addEventListener("click", () => close());

    // ---------- Halaman demi halaman ----------
    let bottom = null;
    /** Tombol bawah menggulir selama teksnya belum habis, lalu berubah menjadi Selesai. */
    function follow() {
      if (ended || !kit.is(run)) return;
      const s = stage(), box = s.getBoundingClientRect(), r = text.getBoundingClientRect();
      const left = Math.max(0, r.bottom - box.bottom - 6), seen = left ? s.scrollTop / (s.scrollTop + left) : 1;
      kit.progress(seen, 1, `${Math.round(seen * 100)}%`);
      const now = bottom || r.bottom <= box.bottom + 6;
      if (now === bottom) return;
      bottom = now;
      if (now) kit.foot({ label: "Selesai membaca", act: finish });
      else kit.foot({ label: "Lanjut ke bawah", weak: true, act: () => { close(); s.scrollBy({ top: s.clientHeight * 0.82, behavior: smooth() }); } });
    }
    const keys = (e) => { if (e.key !== "Escape" || !(card || pen.tool)) return; e.preventDefault(); e.stopPropagation(); if (card) close(true); else pen.use(null); };
    let width = innerWidth;
    const resized = () => { if (innerWidth !== width) { width = innerWidth; close(); } follow(); }; // tinggi layar HP berubah sendiri saat bilah alamatnya hilang
    /** Kalimat pertama yang masih terlihat, supaya bacaan yang ditutup di tengah bisa dilanjutkan dari sana. */
    const top = () => { const y = stage().getBoundingClientRect().top; return stage().scrollTop < 40 ? 0 : Math.max(0, spans.findIndex((s) => s.getBoundingClientRect().top >= y)); };
    function leave() {
      turn += 1;
      pen.stop();
      document.removeEventListener("visibilitychange", awake);
      document.removeEventListener("keydown", keys, true);
      removeEventListener("resize", resized);
      stage().removeEventListener("scroll", follow);
    }
    function finish() {
      const ms = elapsed();
      stop(); close(); leave();
      ended = true;
      const speed = heard ? 0 : L.readSpeed(t.size, ms);
      const first = L.finishRead(learn(), id, { speed });
      const notes = award({}, first ? 15 : 5).notes;
      save();
      ending(t, { opened: [...opened.values()], speed, notes });
    }

    const run = kit.begin({ mode: "baca", total: 1, free: true, onClose: () => {
      if (ended) return;
      leave();
      const at = top();
      learn().bacaAt = at > 0 ? { id, line: at } : back && !stage().scrollTop ? null : learn().bacaAt;
      save();
    } });
    kit.stage(page);
    kit.state("info");
    stage().addEventListener("scroll", follow, { passive: true });
    addEventListener("resize", resized);
    document.addEventListener("keydown", keys, true); // Esc menutup kartu dulu, baru bacaannya
    if (back && spans[back]) stage().scrollTop = spans[back].getBoundingClientRect().top - stage().getBoundingClientRect().top - 12;
    follow();
    kit.preload(t.lines[0].en, { voice: t.voice, rate: RATE });
  }

  // ---------- Sesudah selesai ----------
  function table(marks) {
    const ul = el("ul", "bc-list");
    marks.forEach((m) => {
      const li = el("li", "", `<span class="bc-lw"><strong lang="en">${esc(m.word ? m.word.en : m.text)}</strong>${m.word ? `<span lang="en">${L.v23(m.word).map(esc).join(", ")}</span>` : ""}<em>${esc(m.id)}</em></span>`);
      li.append(btn("btn btn-ghost listen", `${SPEAKER}<span class="sr">Dengar ${esc(m.text)}</span>`, () => kit.say(sayWord(m), { voice: "m", rate: RATE })), m.en ? keeper(m.en, "btn btn-ghost") : el("span"));
      ul.append(li);
    });
    return ul;
  }
  function ending(t, { opened, speed, notes }) {
    const l = learn();
    const all = L.readMarks(t), done = Object.keys(l.baca).length, next = L.nextRead(l);
    const page = el("div", "pl-end bc-end");
    page.append(
      el("h2", "", `Selesai: <span lang="en">${esc(t.title)}</span>`),
      el("p", "pl-score", `<b>${t.size} kata</b> dibaca${speed ? `, kira-kira ${speed} kata per menit` : ""}. ${done === L.READS.length ? "Semua bacaan sudah pernah kamu selesaikan." : `Sudah ${done} dari ${L.READS.length} bacaan.`}`),
      ...notes.map((n) => el("p", "pl-win", esc(n)))
    );
    if (opened.length) {
      const some = opened.filter((m) => m.en);
      page.append(el("h3", "", "Kata yang tadi kamu buka"), el("p", "pl-note", "Yang disimpan akan muncul di Ulangan dalam beberapa jam."));
      if (some.length > 1) {
        const b = btn("btn btn-ghost bc-keep bc-all", "", () => { some.forEach((m) => L.keepWord(learn(), m.en)); save(); redraw(); });
        b.draw = () => { b.disabled = some.every((m) => learn().words[m.en]); b.textContent = b.disabled ? "Semua tersimpan" : "Simpan semua ke ulangan"; };
        b.draw();
        page.append(b);
      }
      page.append(table(opened));
    }
    const fold = el("details", "fold", `<summary>Semua kata bergaris bawah di bacaan ini <span>${all.length} kata</span></summary>`);
    fold.append(table(all));
    fold.open = !opened.length;
    page.append(fold, pdf.button(() => ({ title: `Bacaan ${t.title}`, text: t }), "Isinya bacaan ini dengan coretanmu, lalu arti dan kosakatanya di halaman berikutnya."));
    kit.state("end");
    kit.stage(page);
    kit.progress(1, 1, "");
    kit.sfx.end();
    kit.foot({ label: "Bacaan berikutnya", act: () => { kit.hush(); open(next.id); }, side: { label: "Cukup dulu", act: kit.close } });
  }

  return { open };
};
