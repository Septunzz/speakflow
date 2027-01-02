/* Latihan bukti dan dikte bersifat opsional. Hasilnya terpisah dari nilai jawaban. */
const Bukti = (() => {
  "use strict";

  /** Acuan memuat kalimat yang ditandai penulis. Bukti lain bisa masuk akal,
      terutama untuk simpulan, sehingga ukuran ini hanya mencatat irisan. */
  function compare(picked, reference, answer) {
    const selected = new Set(picked), key = new Set(reference);
    const same = [...selected].filter(i => key.has(i)).length;
    return {kind: "read", answer, same, picked: selected.size, of: key.size};
  }

  function button(el, name, act, cls = "link-btn") {
    const b = el("button", cls);
    b.type = "button";
    b.textContent = name;
    b.addEventListener("click", act);
    // Enter pada alat bantu tidak menjalankan tombol utama pemutar.
    b.addEventListener("keydown", e => { if (e.key === "Enter") e.stopPropagation(); });
    return b;
  }

  /** Ada satu pemilih per bacaan. Pilihan bukti tidak memakai lapisan tinta
      sehingga tidak menghapus, menambah, atau memindahkan coretan PDF. */
  function reading({el, root, pen, draw, show, g}) {
    const selected = new Set();
    let active = false, q = null;
    const box = el("div", "bf-tools");
    const status = el("span", "bf-status");
    status.setAttribute("role", "status");
    const toggle = button(el, "Tandai bukti", e => {
      if (pen.tool) pen.use(null);
      active = !active;
      label();
      draw();
      if (active && !e.detail) root.querySelector(".s[role=button]")?.focus();
    }, "bf-toggle");
    const clear = button(el, "Hapus pilihan bukti", () => {
      selected.clear();
      label(); draw();
      toggle.focus({preventScroll:true});
    });
    function label() {
      toggle.setAttribute("aria-pressed", String(active));
      toggle.textContent = active ? "Selesai menandai" : selected.size ? "Ubah bukti" : "Tandai bukti";
      clear.hidden = !selected.size;
      const count = selected.size ? selected.size + " kalimat dipilih. " : "";
      status.textContent = count + (active ? "Pilih satu atau beberapa kalimat di bacaan. Klik lagi untuk membatalkan." : selected.size ? "Tekan Periksa untuk membandingkan." : "Opsional");
    }
    function choose(e) {
      if (!active || (e.type === "keydown" && ![" ", "Enter"].includes(e.key))) return;
      const s = e.target.closest(".s[role=button]");
      if (!s) return;
      e.stopPropagation(); e.preventDefault();
      if (e.repeat) return;
      const i = Number(s.dataset.s);
      if (selected.has(i)) selected.delete(i); else selected.add(i);
      s.toggleAttribute("data-picked", selected.has(i));
      s.setAttribute("aria-pressed", String(selected.has(i)));
      label();
    }
    root.addEventListener("click", choose);
    root.addEventListener("keydown", choose);
    return {
      get active() { return active; },
      attrs(i) {
        const picked = selected.has(i);
        return (picked ? " data-picked" : "") +
          (active ? ' role="button" tabindex="0" aria-pressed="' + picked + '"' : "");
      },
      pause() { if (active) { active = false; label(); draw(); } },
      start(question) {
        q = question;
        selected.clear();
        active = false;
        box.replaceChildren(toggle, status, clear);
        if (!Array.isArray(q.at) || !q.at.length || !q.at.every(i => g.lines[i]) || g.lines.length < 2) {
          box.remove(); return null;
        }
        label();
        return box;
      },
      finish(answer) {
        active = false;
        if (!selected.size) { box.remove(); return null; }
        const r = compare(selected, q.at, answer);
        const match = r.same === r.of && r.same === r.picked;
        const feedback = match ? "Semua tanda cocok dengan acuan." : !r.same ?
          "Pilihanmu di luar acuan. Periksa apakah kalimat itu juga mendukung jawaban." :
          r.same < r.of ? "Sebagian bukti acuan sudah kamu temukan." : "Ada kalimat tambahan. Periksa perannya.";
        const info = el("p", "", "<b>" + r.same + " dari " + r.of + " kalimat acuan ditemukan.</b> " +
          (match ? "Pilihanmu tepat sama." : feedback) + " Nilai jawaban tetap terpisah.");
        const choices = el("div", "bf-choices");
        selected.forEach(i => choices.append(button(el, "Kalimat " + (i + 1) + (q.at.includes(i) ? " · cocok" : " · tinjau"), () => show('.s[data-s="' + i + '"]'))));
        box.replaceChildren(info, choices);
        return r;
      }
    };
  }

  // Pecah kontraksi yang maknanya jelas. Apostrof dan angka tetap bermakna.
  function words(t) {
    return t.toLowerCase().normalize("NFKC").replace(/[’‘]/g, "'")
      .replace(/\b(can't|cannot)\b/g, "can not").replace(/\bwon't\b/g, "will not")
      .replace(/n't\b/g, " not").replace(/'re\b/g, " are").replace(/'ll\b/g, " will")
      .replace(/'ve\b/g, " have").replace(/\bi'm\b/g, "i am")
      .match(/[\p{L}\p{N}]+(?:'[\p{L}]+|[.:,](?=\d)\d+)*/gu) || [];
  }

  /** Urutan kata terpanjang yang cocok supaya satu kata terlewat tidak
      membuat seluruh bagian berikutnya ditandai salah. */
  function align(target, typed) {
    const a = words(target), b = words(typed);
    const count = Array.from({length:a.length + 1}, () => new Uint16Array(b.length + 1));
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      count[i][j] = a[i - 1] === b[j - 1] ? count[i - 1][j - 1] + 1 : Math.max(count[i - 1][j], count[i][j - 1]);
    }
    let i = a.length, j = b.length;
    const same = count[i][j], missing = [], surplus = [];
    while (i || j) {
      if (i && j && a[i - 1] === b[j - 1]) { i--; j--; }
      else if (!j || (i && count[i - 1][j] >= count[i][j - 1])) missing.push(a[--i]);
      else surplus.push(b[--j]);
    }
    return {missing:missing.reverse(), surplus:surplus.reverse(), stats:{kind:"listen", same, of:a.length, extra:b.length - same}};
  }

  /** Dahulukan giliran bicara yang memuat ungkapan dalam latihan model.
      Untuk dialog pendek, balasan umumnya paling informatif. */
  function startLine(g) {
    const phrases = g.qs.flatMap(q => (q.pairs || []).map(p => " " + words(p[0]).join(" ") + " "));
    const first = g.lines.findIndex(l => {
      const text = " " + words(l.en).join(" ") + " ";
      return phrases.some(p => text.includes(p));
    });
    return first >= 0 ? first : g.lines.length === 2 ? 1 : 0;
  }

  function dictate({kit, g, replay, record, reveal}) {
    const {el} = kit;
    const box = el("div", "tx bf-dictate");
    const done = new Map(), drafts = new Map();
    let i = startLine(g);
    const move = by => { i += by; show(); };
    const show = () => {
      const l = g.lines[i];
      const top = el("div", "bf-row");
      const prev = button(el, "Sebelumnya", () => move(-1));
      const next = button(el, "Berikutnya", () => move(1));
      prev.disabled = i === 0; next.disabled = i === g.lines.length - 1;
      top.append(prev, el("b", "", "Bagian " + (i + 1) + " dari " + g.lines.length), next);
      const bar = el("div", "bf-row");
      bar.append(button(el, "Dengar lagi", () => replay(l, false), "btn btn-ghost"),
        button(el, "Dengar pelan", () => replay(l, true), "btn btn-ghost"));
      const input = el("textarea", "bf-input");
      input.setAttribute("aria-label", "Ketik bagian yang terdengar");
      input.lang = "en";
      input.rows = 3; input.maxLength = 1200;
      input.autocomplete = "off"; input.spellcheck = false;
      input.value = drafts.get(i) || "";
      const result = el("div", "bf-result");
      result.setAttribute("role", "status");
      const check = () => {
        if (!words(input.value).length || input.readOnly) return;
        const r = align(l.en, input.value);
        done.set(i, r);
        record(g.id + "#" + i, r.stats);
        feedback(r);
      };
      const match = button(el, "Cocokkan", check, "btn btn-primary");
      function feedback({missing, surplus, stats}) {
        input.readOnly = true;
        match.hidden = true;
        result.replaceChildren(el("h3", "", missing.length || surplus.length ?
          stats.same + " dari " + stats.of + " kata sesuai urutan." : "Semua kata cocok."));
        const original = el("p");
        original.lang = "en";
        original.textContent = l.en;
        result.append(original);
        const tip = (label, list) => {
          const p = el("p", "", "<b>" + label + "</b> ");
          const chunks = el("span");
          chunks.lang = "en";
          chunks.textContent = list.join(", ");
          p.append(chunks);
          result.append(p);
        };
        if (missing.length) tip("Periksa kembali", missing);
        if (surplus.length) tip("Berlebih atau berbeda urutan", surplus);
        const neg = /^(no|not|never|nothing|neither|nobody|none)$/;
        const hint = [...missing,...surplus].some(t => neg.test(t)) ?
          "Periksa kata penyangkalan. Kehilangan atau menambahkan satu kata seperti not dapat membalik arti." :
          g.kind === "idiom" ? "Dengarkan ungkapan ini sebagai satu frasa, lalu periksa maknanya pada pembahasan." :
          "Dengarkan lagi dengan tempo biasa. Perhatikan bagaimana bunyi akhir satu kata menyambung ke kata berikutnya.";
        result.append(el("p", "pl-note", hint));
      }
      const update = () => { drafts.set(i, input.value); match.disabled = !words(input.value).length; };
      input.addEventListener("input", update);
      input.addEventListener("keydown", e => {
        if (e.key !== "Enter" || e.isComposing) return;
        e.stopPropagation();
        if (!e.shiftKey) { e.preventDefault(); if (!e.repeat) check(); }
      });
      update();
      if (done.has(i)) feedback(done.get(i));
      box.replaceChildren(el("h2", "pl-title", "Dikte singkat"), top, bar,
        el("p", "", "Ketik bagian yang terdengar. Huruf besar dan tanda baca biasa diabaikan. Kontraksi umum dihitung dalam bentuk panjang."), input, match, result);
      kit.stage(box);
      input.focus({preventScroll:true});
      replay(l, false);
    };
    kit.foot({label:"Lihat pembahasan", msg:"Jawaban sudah tersimpan. Dikte dapat dilewati.", act:reveal});
    show();
  }

  return {reading, compare, align, words, startLine, dictate};
})();
if (typeof module !== "undefined") module.exports = Bukti;
