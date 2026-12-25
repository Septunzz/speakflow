/* Layar listening dan reading TOEFL: latihan dengan pembahasan langsung, dan simulasi berwaktu. Soalnya dari toefl.js dan reading.js, kerangkanya dari play.js. */
const createExam = (kit) => {
  "use strict";
  const L = LearnCore;
  const { el, esc, wait } = kit;
  const RATE = 0.94, SLOW = 0.72;
  const ABCD = "ABCD";
  const NAMES = { respons: "Pilih balasan yang tepat", pendek: "Percakapan pendek", panjang: "Percakapan", umum: "Pengumuman", kuliah: "Kuliah singkat", kata: "Lengkapi kata", harian: "Bacaan sehari-hari", akademik: "Bacaan akademik" };
  const TYPES = { ide: "Gagasan utama", rinci: "Rincian", kata: "Arti kata", rujuk: "Kata ganti", simpul: "Simpulan", tujuan: "Tujuan penulis", hubung: "Sebab dan hubungan", kecuali: "Yang tidak disebut" };
  const WHO = { m: "Laki-laki", f: "Perempuan", n: "Narator" };
  let turn = 0;

  /** Kuliah dan pengumuman sebagian dibacakan logat Inggris, karena TOEFL juga memakai logat selain Amerika. */
  const british = (g) => /^(umum|kuliah)$/.test(g.kind) && g.lines.every((l) => l.voice === "f") && [...g.id].reduce((n, c) => n + c.charCodeAt(0), 0) % 2 === 0;
  const voiceOf = (g, l) => (l.voice === "f" && british(g) ? "n" : l.voice);
  const narrator = (g) => (british(g) ? "m" : "n");
  const clips = (g, withIntro = true) => [...(withIntro && g.intro ? [{ en: g.intro, voice: narrator(g) }] : []), ...g.lines.map((l) => ({ en: l.en, voice: voiceOf(g, l) }))];
  const preload = (g) => { if (g && Ears.ready("tts")) clips(g).forEach((c) => Ears.clip(c.en, RATE, c.voice)); };

  /** Memutar satu rekaman. Hasilnya false kalau dihentikan di tengah. */
  async function play(list, rate = RATE) {
    const my = ++turn;
    for (let i = 0; i < list.length; i++) {
      await kit.say(list[i].en, { voice: list[i].voice, rate });
      if (my !== turn) return false;
      await wait(i === 0 && list.length > 1 && /^(Questions? \d|Listen to)/.test(list[0].en) ? 900 : 380);
      if (my !== turn) return false;
    }
    return true;
  }
  const quiet = () => { turn += 1; kit.hush(); };

  /** Satu soal: pertanyaan dan empat pilihan. */
  function question(q, { no, show = true, onPick }) {
    const box = el("div", "tq");
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", `Soal ${no}`);
    box.append(el("p", "tq-q", `<b>${no}</b>${show && q.q ? `<span lang="en">${esc(q.q)}</span>` : ""}`));
    let pick = -1;
    const btns = q.options.map((text, i) => {
      const b = el("button", "tq-opt", `<kbd>${ABCD[i]}</kbd><span lang="en">${esc(text)}</span>`);
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", () => {
        pick = i;
        btns.forEach((x, j) => { x.classList.toggle("on", j === i); x.setAttribute("aria-pressed", j === i ? "true" : "false"); });
        onPick();
      });
      box.append(b);
      return b;
    });
    return {
      box, q, value: () => pick, ok: () => pick === q.answer,
      choose: (i) => { if (btns[i] && !btns[i].disabled) { btns[i].focus({ preventScroll: true }); btns[i].click(); } },
      lock: () => btns.forEach((b) => { b.disabled = true; }),
      reveal: () => {
        btns.forEach((b, i) => { b.disabled = true; b.classList.toggle("right", i === q.answer); b.classList.toggle("bad", i === pick && pick !== q.answer); });
        box.append(el("p", `tq-why ${pick === q.answer ? "ok" : "no"}`, `<b>${pick === q.answer ? "Benar." : pick < 0 ? `Jawabannya ${ABCD[q.answer]}.` : `Belum tepat. Jawabannya ${ABCD[q.answer]}.`}</b> ${esc(q.why)}`));
      }
    };
  }

  /** Teks rekaman dan artinya. Setiap baris bisa didengar lagi. */
  function transcript(g) {
    const two = new Set(g.lines.map((l) => l.voice)).size > 1;
    const box = el("section", "tr", "<h3>Teks rekaman</h3>");
    g.lines.forEach((l) => {
      const row = el("button", "tr-line", `${two ? `<b>${WHO[l.voice]}</b>` : ""}<span lang="en">${esc(l.en)}</span><em>${esc(l.id)}</em>`);
      row.addEventListener("click", () => { quiet(); kit.say(l.en, { voice: voiceOf(g, l), rate: SLOW }); });
      box.append(row);
    });
    box.append(el("p", "pl-note", "Tekan satu baris untuk mendengarnya pelan."));
    return box;
  }

  // ---------- Latihan ----------
  /** Halaman hasil sesudah latihan. */
  function ending({ title, answers, total, onFinish, page: where }) {
    kit.state("end");
    const out = onFinish(answers);
    const right = Object.values(answers).filter(Boolean).length;
    kit.stage(el("div", "pl-end", `<h2>${esc(title)}</h2><p class="pl-score"><b>${right} dari ${total}</b> benar</p>${(out.notes || []).map((n) => `<p class="pl-win">${esc(n)}</p>`).join("")}<p class="pl-note">${right === total ? "Semua benar. Lanjut ke latihan berikutnya." : `Soal yang salah tersimpan. Kamu bisa mengulanginya dari halaman ${where}.`}</p>`));
    kit.progress(total, total, "");
    kit.sfx.end();
    kit.foot({ label: out.next ? out.next.label : "Selesai", act: out.next ? out.next.act : kit.close, side: out.next ? { label: "Cukup dulu", act: kit.close } : null });
  }

  /** Listening. Rekaman bebas diulang, dan langsung dibahas setelah setiap rekaman. */
  function practice({ groups, title, onGroup, onFinish }) {
    const list = L.prepGroups(groups);
    const total = list.reduce((n, g) => n + g.qs.length, 0);
    const answers = {};
    let at = 0, done = 0;
    const run = kit.begin({ mode: "toefl", total, saved: true });

    const next = () => {
      quiet();
      const g = list[at++];
      if (!g) return ending({ title, answers, total, onFinish, page: "Listening" });
      preload(g); preload(list[at]);
      const first = done + 1, last = done + g.qs.length;
      kit.progress(done, total, g.qs.length > 1 ? `Soal ${first} sampai ${last} dari ${total}` : `Soal ${first} dari ${total}`);
      const page = el("div", "tx");
      const bar = el("div", "tx-play");
      const again = el("button", "btn btn-ghost", `${SPEAKER}Putar lagi`), slow = el("button", "btn btn-ghost", "Putar pelan"), stop = el("button", "btn btn-ghost", "Berhenti");
      const note = el("span", "pl-note", "");
      bar.append(again, slow, stop, note);
      const go = async (rate) => {
        stop.hidden = false; again.hidden = slow.hidden = true; note.textContent = "Rekaman sedang diputar.";
        if (await play(clips(g, rate === RATE), rate) && kit.is(run)) idle();
      };
      const idle = () => { stop.hidden = true; again.hidden = slow.hidden = false; note.textContent = ""; };
      again.addEventListener("click", () => { quiet(); go(RATE); });
      slow.addEventListener("click", () => { quiet(); go(SLOW); });
      stop.addEventListener("click", () => { quiet(); idle(); });
      const qs = g.qs.map((q, i) => question(q, { no: first + i, onPick: () => { kit.ready(qs.every((x) => x.value() >= 0)); } }));
      page.append(el("h2", "pl-title", esc(NAMES[g.kind])), bar, ...qs.map((q) => q.box));
      kit.stage(page);
      kit.state("ask", { letters: true, key: (i) => { const open = qs.find((q) => q.value() < 0) || qs[qs.length - 1]; open.choose(i); } });
      const check = () => {
        quiet(); idle();
        qs.forEach((q) => { q.reveal(); answers[q.q.id] = q.ok(); });
        onGroup(Object.fromEntries(qs.map((q) => [q.q.id, q.ok()])));
        done = last;
        const right = qs.filter((q) => q.ok()).length;
        page.append(transcript(g));
        kit.state("done");
        kit.progress(done, total, `Soal ${last} dari ${total}`);
        right === qs.length ? kit.sfx.ok() : kit.sfx.no();
        kit.foot({ tone: right === qs.length ? "ok" : "no", msg: `<strong class="pl-head">${qs.length > 1 ? `${right} dari ${qs.length} benar.` : right ? "Benar." : "Belum tepat."}</strong><span>Baca pembahasan dan teksnya sebelum lanjut.</span>`, label: at < list.length ? "Lanjut" : "Lihat hasil", act: next });
      };
      kit.foot({ enabled: false, label: "Periksa", act: check, side: { label: "Tidak tahu, lihat jawabannya", act: check } });
      go(RATE);
    };
    next();
  }

  // ---------- Bacaan ----------
  /** Satu bacaan. Kata penting bisa ditekan, kecuali yang sedang ditanyakan. */
  function passage(g) {
    const box = el("section", `rd-text ${g.kind}`);
    box.tabIndex = 0;
    box.setAttribute("aria-label", "Bacaan");
    const spots = [];
    g.words.forEach((w) => {
      for (let i = 0; i < g.lines.length; i++) {
        const at = L.findWord(g.lines[i].en, w.en);
        if (at && !spots.some((s) => s.line === i && s.from < at[1] && at[0] < s.to)) { spots.push({ line: i, from: at[0], to: at[1], id: w.id }); return; }
      }
    });
    const asked = Object.fromEntries(g.qs.map((q) => [q.id, L.askedAt(g, q)]));
    const cross = (a, b) => a && b && a.line === b.line && a.from < b.to && b.from < a.to;
    const known = new Set();   // arti yang sedang dibuka
    const done = new Set();    // soal yang sudah diperiksa
    let now = null, hits = [], both = false;
    const sentence = (l, i) => {
      const mark = now && asked[now.id] && asked[now.id].line === i ? asked[now.id] : null;
      const locked = g.qs.filter((q) => q.type === "kata" && !done.has(q.id)).map((q) => asked[q.id]);
      const cuts = [...(mark ? [{ ...mark, ask: true }] : []), ...spots.filter((s) => s.line === i && !cross(s, mark) && !locked.some((x) => cross(s, x)))].sort((a, b) => a.from - b.from);
      let at = 0, html = "";
      cuts.forEach((c) => {
        const text = esc(l.en.slice(c.from, c.to)), k = spots.indexOf(c);
        html += esc(l.en.slice(at, c.from)) + (c.ask ? `<mark>${text}</mark>` : `<button class="gl" data-k="${k}" aria-expanded="${known.has(k)}">${text}</button>${known.has(k) ? `<em lang="id"> (${esc(c.id)})</em>` : ""}`);
        at = c.to;
      });
      return `<span class="s${hits.includes(i) ? " hit" : ""}">${html}${esc(l.en.slice(at))}</span>`;
    };
    const draw = () => {
      const top = box.scrollTop;
      const paras = [];
      g.lines.forEach((l, i) => { if (l.start || !paras.length) paras.push([]); paras[paras.length - 1].push(i); });
      const own = g.kind === "harian" && g.lines[0].en === g.lines[0].en.toUpperCase(); // pengumuman dan menu sudah punya judul sendiri
      box.innerHTML = `<h2 lang="en"${own ? " hidden" : ""}>${esc(g.title)}</h2>${paras.map((p) => `<p lang="en">${p.map((i) => sentence(g.lines[i], i)).join(" ")}</p>${both ? `<p class="rd-id">${p.map((i) => esc(g.lines[i].id)).join(" ")}</p>` : ""}`).join("")}`;
      if (done.size === g.qs.length) {
        const b = el("button", "link-btn", both ? "Sembunyikan artinya" : "Lihat arti seluruh bacaan");
        b.addEventListener("click", () => { both = !both; draw(); });
        box.append(b);
      }
      box.scrollTop = top;
    };
    const show = (sel) => { const n = box.querySelector(sel); if (n && box.scrollHeight > box.clientHeight + 4) box.scrollTop += n.getBoundingClientRect().top - box.getBoundingClientRect().top - box.clientHeight / 3; };
    box.addEventListener("click", (e) => { const b = e.target.closest(".gl"); if (!b) return; const k = +b.dataset.k; known.has(k) ? known.delete(k) : known.add(k); draw(); const n = box.querySelector(`.gl[data-k="${k}"]`); if (n) n.focus({ preventScroll: true }); });
    draw();
    return {
      box,
      ask: (q) => { now = q; hits = []; draw(); show("mark"); },
      proof: (q) => { done.add(q.id); hits = q.at; draw(); show(".hit"); }
    };
  }
  const proofBox = (g, q) => el("div", "rd-proof", `<h3>Buktinya di bacaan</h3>${q.at.map((i) => `<p><span lang="en">${esc(g.lines[i].en)}</span><br>${esc(g.lines[i].id)}</p>`).join("")}`);

  /** Paragraf dengan kata yang hurufnya hilang separuh. */
  function cloze(g, { onType }) {
    const box = el("section", "cz");
    const slots = [];
    const text = el("p", "cz-text");
    text.lang = "en";
    g.pieces.forEach((line, i) => {
      if (i) text.append(" ");
      line.forEach((x) => {
        if (typeof x === "string") return text.append(x);
        const w = el("span", "cz-w", `<span>${esc(x.show)}</span>`);
        const inp = el("input");
        Object.assign(inp, { type: "text", maxLength: x.rest.length, autocomplete: "off", spellcheck: false, placeholder: "_".repeat(x.rest.length) });
        inp.setAttribute("autocapitalize", "off"); inp.setAttribute("autocorrect", "off");
        inp.setAttribute("aria-label", `Kata ke-${x.n + 1}, diawali ${x.show}, kurang ${x.rest.length} huruf`);
        inp.style.width = `${(x.rest.length * 0.66 + 0.5).toFixed(2)}em`;
        const k = slots.length;
        inp.addEventListener("input", () => {
          const clean = inp.value.replace(/[^a-z]/gi, "").toLowerCase();
          if (clean !== inp.value) inp.value = clean;
          onType();
          if (clean.length === x.rest.length) { const n = slots.slice(k + 1).find((s) => !s.full()); if (n) n.inp.focus(); }
        });
        inp.addEventListener("keydown", (e) => {
          if (e.key === "Backspace" && !inp.value && slots[k - 1]) { e.preventDefault(); slots[k - 1].inp.focus(); }
          if (e.key === " " || (e.key === "Enter" && slots.some((s) => !s.full()))) { e.preventDefault(); e.stopPropagation(); const n = slots.slice(k + 1).concat(slots.slice(0, k)).find((s) => !s.full()); if (n) n.inp.focus(); }
        });
        w.append(inp);
        text.append(w);
        slots.push({ w, inp, x, q: g.qs[x.n], full: () => inp.value.length === x.rest.length, ok: () => inp.value.toLowerCase() === x.rest });
      });
    });
    box.append(text);
    return {
      box, slots, full: () => slots.every((s) => s.full()), filled: () => slots.filter((s) => s.full()).length,
      focus: () => { const n = slots.find((s) => !s.full()); if (n) n.inp.focus({ preventScroll: true }); },
      lock: () => slots.forEach((s) => { s.inp.disabled = true; }),
      reveal: () => {
        const list = el("ul", "cz-list");
        slots.forEach((s) => {
          const ok = s.ok();
          s.w.replaceChildren(el("b", ok ? "good" : "bad", esc(s.x.word)));
          list.append(el("li", ok ? "ok" : "no", `<b lang="en">${esc(s.x.word)}</b><span>${esc(s.q.why.charAt(0).toUpperCase() + s.q.why.slice(1))}${!ok && s.inp.value ? ` Kamu menulis <span lang="en">${esc(s.x.show + s.inp.value)}</span>.` : ""}</span>`));
        });
        box.append(list, el("div", "rd-proof", `<h3>Arti paragrafnya</h3><p>${g.lines.map((l) => esc(l.id)).join(" ")}</p>`));
      }
    };
  }

  const narrow = matchMedia("(max-width: 860px)");
  /** Reading. Setiap soal langsung diperiksa, jawaban benarnya dijelaskan, dan kalimat buktinya disorot di bacaan. */
  function readPractice({ groups, title, onGroup, onFinish }) {
    const list = L.prepGroups(groups);
    const total = L.qCount(list);
    const answers = {};
    let at = 0, done = 0;
    kit.begin({ mode: "toefl", total, saved: true, wide: true });
    const label = () => (done < total ? "Lanjut" : "Lihat hasil");

    const next = () => {
      const g = list[at++];
      if (!g) return ending({ title, answers, total, onFinish, page: "Reading" });
      g.kind === "kata" ? fill(g) : read(g);
    };
    const fill = (g) => {
      const page = el("div", "tx one", `<div><h2 class="pl-title">${NAMES.kata}: <span lang="en">${esc(g.title)}</span></h2><p class="pl-note">Setiap garis bawah adalah satu huruf yang hilang. Baca seluruh paragraf dulu, lalu lengkapi.</p></div>`);
      const c = cloze(g, { onType: () => kit.ready(c.full()) });
      page.append(c.box);
      kit.progress(done, total, `Soal ${done + 1} sampai ${done + g.qs.length} dari ${total}`);
      kit.stage(page);
      kit.state("ask");
      const check = () => {
        const res = Object.fromEntries(c.slots.map((s) => [s.q.id, s.ok()]));
        const right = Object.values(res).filter(Boolean).length;
        c.reveal();
        Object.assign(answers, res);
        onGroup(res);
        done += g.qs.length;
        kit.state("done");
        kit.progress(done, total, `Soal ${done} dari ${total}`);
        right === g.qs.length ? kit.sfx.ok() : kit.sfx.no();
        kit.foot({ tone: right === g.qs.length ? "ok" : "no", msg: `<strong class="pl-head">${right} dari ${g.qs.length} benar.</strong><span>Baca penjelasan tiap katanya sebelum lanjut.</span>`, label: label(), act: next });
      };
      kit.foot({ enabled: false, label: "Periksa", act: check, side: { label: "Tidak tahu, lihat jawabannya", act: check } });
      c.focus();
    };
    const read = (g) => {
      const page = el("div", "rd");
      const text = passage(g);
      const side = el("div", "rd-side");
      page.append(text.box, side);
      const res = {};
      let i = 0;
      const show = () => {
        const q = question(g.qs[i], { no: done + 1, onPick: () => kit.ready(true) });
        document.getElementById("plStage").scrollTop = 0;
        side.replaceChildren(el("p", "pl-note", `${NAMES[g.kind]}${g.field ? ` (${esc(g.field)})` : ""}. Jenis soal: ${TYPES[q.q.type].toLowerCase()}.`), q.box);
        if (i) text.ask(q.q);
        kit.progress(done, total, `Soal ${done + 1} dari ${total}`);
        kit.state("ask", { letters: true, key: (n) => q.choose(n) });
        const check = () => {
          q.reveal();
          side.append(proofBox(g, q.q));
          text.proof(q.q);
          answers[q.q.id] = res[q.q.id] = q.ok();
          i += 1; done += 1;
          const last = i === g.qs.length;
          const verdict = q.box.querySelector(".tq-why");
          if (narrow.matches && verdict) verdict.scrollIntoView({ block: "center" }); // di HP pembahasannya ada di bawah pilihan
          if (last) onGroup(res);
          kit.state("done");
          kit.progress(done, total, `Soal ${done} dari ${total}`);
          q.ok() ? kit.sfx.ok() : kit.sfx.no();
          kit.foot({ tone: q.ok() ? "ok" : "no", msg: `<strong class="pl-head">${q.ok() ? "Benar." : "Belum tepat."}</strong><span>${q.ok() ? (last ? "Arti seluruh bacaan sudah bisa dibuka." : "Kalimat buktinya disorot di bacaan.") : `Jawaban yang benar: <span lang="en">${esc(q.q.right)}</span>`}</span>`, label: label(), act: last ? next : show });
        };
        kit.foot({ enabled: false, label: "Periksa", act: check, side: { label: "Tidak tahu, lihat jawabannya", act: check } });
      };
      kit.stage(page);
      show();
      text.ask(g.qs[0]);
    };
    next();
  }

  // ---------- Simulasi ----------
  const RULES = {
    itp: { wait: 12, spoken: true, text: ["Setiap rekaman hanya diputar satu kali.", "Pertanyaannya dibacakan dan tidak tertulis, sama seperti di kertas ujian ITP. Yang terlihat hanya pilihan A sampai D.", "Setelah pertanyaan dibacakan, ada 12 detik untuk menjawab. Setelah itu soal berpindah sendiri dan tidak bisa kembali."] },
    ibt: { wait: 20, spoken: false, text: ["Setiap rekaman hanya diputar satu kali.", "Pertanyaan muncul setelah rekaman selesai.", "Ada 20 detik untuk setiap soal. Setelah itu soal berpindah sendiri dan tidak bisa kembali."] }
  };
  const PART = { itp: { pendek: "Part A, percakapan pendek", panjang: "Part B, percakapan panjang", kuliah: "Part C, kuliah singkat" }, ibt: { respons: "Respons", panjang: "Percakapan", umum: "Pengumuman", kuliah: "Kuliah singkat" } };

  function simulate({ test, onFinish, seconds }) {
    const type = test.id.slice(0, 3);
    const rule = RULES[type];
    const limit = seconds || rule.wait;
    const list = L.prepGroups(test.groups);
    const total = L.QCOUNT(test);
    const picks = {};
    const run = kit.begin({ mode: "toefl", total, live: false });
    const page = el("div", "tx", `<h2 class="pl-title">${esc(test.title)}</h2><p>${esc(test.about)}</p><ul class="tx-rules">${rule.text.map((x) => `<li>${x}</li>`).join("")}</ul><p class="pl-note">Pakai headset kalau ada, dan pastikan tidak diganggu. Kalau keluar di tengah jalan, hasilnya tidak disimpan.</p>`);
    kit.stage(page);
    kit.progress(0, total, `${total} soal`);
    kit.state("info");
    preload(list[0]); preload(list[1]);
    kit.foot({ label: "Mulai simulasi", act: () => { run.live = true; session(); }, side: { label: "Dengar contoh suara", act: () => { quiet(); kit.say("Hello. If you can hear this clearly, you are ready to begin.", { voice: "n", rate: RATE }); } } });

    async function session() {
      quiet();
      let done = 0;
      const alive = () => kit.is(run);
      for (let i = 0; i < list.length; i++) {
        const g = list[i];
        preload(list[i + 1]); preload(list[i + 2]);
        const first = done + 1, last = done + g.qs.length;
        const where = g.qs.length > 1 ? `Soal ${first} sampai ${last} dari ${total}` : `Soal ${first} dari ${total}`;
        kit.progress(done, total, where);
        const view = el("div", "tx sim");
        const status = el("p", "tx-status", "Dengarkan.");
        status.setAttribute("role", "status");
        const qs = g.qs.map((q, k) => question(q, { no: first + k, show: !rule.spoken, onPick: () => {} }));
        view.append(el("h2", "pl-title", esc(PART[type][g.kind])), status);
        // Di ITP pilihan sudah terlihat sejak awal. Di iBT baru muncul setelah rekaman.
        if (rule.spoken) view.append(...qs.map((q) => q.box));
        kit.stage(view);
        let active = qs[0], skip = null;
        kit.state("ask", { letters: true, key: (n) => active.box.isConnected && active.choose(n) });
        kit.foot({ enabled: false, label: "Lanjut", act: () => skip && skip() });
        await play(clips(g));
        if (!alive()) return;
        for (const q of qs) {
          active = q;
          qs.forEach((x) => x.box.classList.toggle("now", qs.length > 1 && x === q));
          if (rule.spoken) {
            q.box.scrollIntoView({ block: "nearest" });
            status.textContent = "Dengarkan pertanyaannya.";
            await play([{ en: q.q.q, voice: narrator(g) }]);
            if (!alive()) return;
          } else view.replaceChildren(view.firstChild, status, q.box);
          kit.ready(true);
          const until = Date.now() + limit * 1000;
          let go = false;
          skip = () => { go = true; };
          while (!go && Date.now() < until) {
            status.textContent = `Pilih jawabanmu. Sisa ${Math.ceil((until - Date.now()) / 1000)} detik.`;
            await wait(200);
            if (!alive()) return;
          }
          skip = null;
          kit.ready(false);
          q.lock();
          picks[q.q.id] = { q: q.q, g, ok: q.ok(), said: q.value() >= 0 ? q.q.options[q.value()] : "" };
          done += 1;
          kit.progress(done, total, where);
        }
      }
      result();
    }

    const result = () => {
      run.live = false;
      const all = Object.values(picks);
      const s = type === "itp" ? L.itpScore(all.filter((x) => x.ok).length) : null;
      report({ test, all, onFinish, s, skill: "listening", parts: Object.entries(PART[type]).map(([k, name]) => [name, all.filter((x) => x.g.kind === k)]), detail: (x, d) => { if (!d.querySelector(".tr")) d.append(transcript(x.g)); } });
    };
  }

  /** Hasil simulasi dan pembahasan soal yang salah. */
  function report({ test, all, onFinish, s, skill, parts, detail }) {
    kit.state("end");
    const total = all.length;
    const right = all.filter((x) => x.ok).length;
    const out = onFinish(Object.fromEntries(all.map((x) => [x.q.id, x.ok])));
    const wrong = all.filter((x) => !x.ok);
    const view = el("div", "pl-end tx", `<h2>${esc(test.title)} selesai</h2>
        <p class="pl-score"><b>${right} dari ${total}</b> benar</p>
        ${s ? `<p>Perkiraan skor ${skill} ITP: <b>${s.low} sampai ${s.high}</b>, setara level ${s.level}. Skala aslinya 31 sampai ${s.max}. Ini hanya perkiraan, karena ETS memakai tabel yang berbeda untuk setiap paket.</p>` : "<p>iBT yang asli menyesuaikan tingkat kesulitan dengan jawabanmu, jadi di sini hanya jumlah benarnya yang ditampilkan.</p>"}
        <table class="tb"><tbody>${parts.map(([name, m]) => `<tr><td>${name}</td><td>${m.filter((x) => x.ok).length} dari ${m.length}</td></tr>`).join("")}</tbody></table>
        ${(out.notes || []).map((n) => `<p class="pl-win">${esc(n)}</p>`).join("")}
        <h3>${wrong.length ? `Pembahasan ${wrong.length} soal yang salah` : "Semua soal benar"}</h3>`);
    wrong.forEach((x) => {
      const d = el("details", "rv", `<summary><span lang="en">${esc(x.ask || x.q.q || x.g.lines[0].en)}</span></summary><p>Jawabanmu: ${x.said ? `<span lang="en">${esc(x.said)}</span>` : "tidak dijawab"}</p><p>Jawaban benar: <b lang="en">${esc(x.q.right)}</b></p><p>${esc(x.q.why)}</p>`);
      d.addEventListener("toggle", () => { if (d.open) detail(x, d); });
      view.append(d);
    });
    kit.stage(view);
    kit.progress(total, total, "");
    kit.sfx.end();
    kit.foot({ label: "Selesai", act: kit.close });
  }

  /** Simulasi reading: waktunya berjalan untuk semua bacaan, dan jawabannya bisa diubah sampai dikumpulkan. */
  function readSimulate({ test, onFinish, seconds }) {
    const itp = /itp/.test(test.id);
    const list = L.prepGroups(test.groups);
    const total = L.QCOUNT(test);
    const run = kit.begin({ mode: "toefl", total, live: false, wide: true });
    const rules = [`Waktunya ${test.minutes} menit untuk semua soal, dan terus berjalan.`, "Kamu boleh kembali ke bacaan sebelumnya dan mengubah jawaban sebelum dikumpulkan.", "Tidak ada nilai minus. Kalau ragu, tetap pilih satu jawaban.", "Arti kata dan pembahasan baru muncul setelah selesai."];
    kit.stage(el("div", "tx one", `<h2 class="pl-title">${esc(test.title)}</h2><p>${esc(test.about)}</p><ul class="tx-rules">${rules.map((x) => `<li>${x}</li>`).join("")}</ul><p class="pl-note">Kalau keluar di tengah jalan, hasilnya tidak disimpan.</p>`));
    kit.progress(0, total, `${total} soal`);
    kit.state("info");
    kit.foot({ label: "Mulai simulasi", act: () => { run.live = true; session(); } });

    function session() {
      const until = Date.now() + (seconds || test.minutes * 60) * 1000;
      const left = () => Math.max(0, Math.ceil((until - Date.now()) / 1000));
      let at = 0, over = false, first = 1;
      const tick = () => kit.progress(pages.reduce((n, p) => n + p.count(), 0), total, `Sisa ${Math.floor(left() / 60)}:${String(left() % 60).padStart(2, "0")}`);
      const pages = list.map((g, k) => {
        const from = first; first += g.qs.length;
        const head = `<h2 class="pl-title">${NAMES[g.kind]}</h2><p class="pl-note">Bagian ${k + 1} dari ${list.length}, soal ${from} sampai ${from + g.qs.length - 1}.</p>`;
        if (g.kind === "kata") {
          const c = cloze(g, { onType: tick });
          const page = el("div", "tx one", `<div>${head}</div>`);
          page.append(c.box);
          return { page, count: c.filled, key: null, focus: c.focus, picks: () => c.slots.map((s) => ({ q: s.q, g, ok: s.ok(), said: s.inp.value ? s.x.show + s.inp.value : "", ask: `${s.x.show}${"_".repeat(s.x.rest.length)} (${g.title})` })) };
        }
        const page = el("div", "rd sim-rd");
        const side = el("div", "rd-side", head);
        const qs = g.qs.map((q, i) => question(q, { no: from + i, onPick: tick }));
        side.append(...qs.map((q) => q.box));
        page.append(passage({ ...g, words: [] }).box, side);
        return { page, count: () => qs.filter((q) => q.value() >= 0).length, key: (n) => { const open = qs.find((q) => q.value() < 0); if (open) { open.choose(n); open.box.scrollIntoView({ block: "nearest" }); } }, focus: () => {}, picks: () => qs.map((q) => ({ q: q.q, g, ok: q.ok(), said: q.value() >= 0 ? q.q.options[q.value()] : "" })) };
      });
      const end = () => {
        over = true; run.live = false;
        document.getElementById("plSheet").classList.add("hidden");
        const all = pages.flatMap((p) => p.picks());
        const by = (k) => all.filter((x) => x.g.kind === k);
        report({ test, all, onFinish, skill: "reading", s: itp ? L.itpScore(all.filter((x) => x.ok).length, "read") : null,
          parts: itp ? list.map((g) => [`<span lang="en">${esc(g.title)}</span>`, all.filter((x) => x.g === g)]) : ["kata", "harian", "akademik"].map((k) => [NAMES[k], by(k)]),
          detail: (x, d) => { if (x.q.at && !d.querySelector(".rd-proof")) d.append(proofBox(x.g, x.q)); } });
      };
      const send = () => {
        const empty = total - pages.reduce((n, p) => n + p.count(), 0);
        if (!empty) return end();
        kit.sheet(`<h3>Kumpulkan sekarang?</h3><p>Masih ada ${empty} soal yang belum dijawab. Tidak ada nilai minus, jadi sebaiknya semuanya diisi.</p>`, [["Kembali", "btn-primary", () => {}], ["Kumpulkan", "btn-ghost", end]]);
      };
      const show = () => {
        const p = pages[at];
        kit.stage(p.page);
        kit.state("ask", p.key ? { letters: true, key: p.key } : null);
        tick();
        kit.foot({ label: at + 1 < pages.length ? "Berikutnya" : "Kumpulkan", act: at + 1 < pages.length ? () => { at += 1; show(); } : send, side: at ? { label: "Sebelumnya", act: () => { at -= 1; show(); } } : null });
        p.focus();
      };
      show();
      (async () => { while (!over && kit.is(run)) { if (!left()) return end(); tick(); await wait(500); } })();
    }
  }

  const KINDS = { ...NAMES, respons: "Respons singkat", panjang: "Percakapan panjang" };
  return { practice, simulate, readPractice, readSimulate, KINDS, TYPES };
};
