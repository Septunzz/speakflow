/* Layar listening dan reading TOEFL: latihan dengan pembahasan langsung, dan simulasi berwaktu. Soalnya dari toefl.js, reading.js, dan paket ITP di itp.js. Kerangkanya dari play.js, stabilo dan penanya dari coret.js. */
const createExam = (kit, ctx) => {
  "use strict";
  const { learn, save } = ctx;
  const coret = createCoret({ learn, save, el: kit.el });
  const L = LearnCore;
  const { el, esc, wait } = kit;
  const RATE = 0.82, SLOW = 0.64; // sekitar 165 dan 130 kata per menit
  const ABCD = "ABCD";
  const NAMES = { respons: "Pilih balasan yang tepat", pendek: "Percakapan pendek", panjang: "Percakapan", umum: "Pengumuman", kuliah: "Kuliah singkat", utuh: "Bacaan ITP", akademik: "Bacaan akademik" };
  const TYPES = { ide: "Gagasan utama", rinci: "Rincian", kata: "Arti kata", rujuk: "Kata ganti", simpul: "Simpulan", tujuan: "Tujuan penulis", hubung: "Sebab dan hubungan", kecuali: "Yang tidak disebut", letak: "Letak informasi" };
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
      box, q, text: (s) => { box.querySelector(".tq-q span").textContent = s; }, label: (i, s) => { btns[i].querySelector("span").textContent = s; }, value: () => pick, ok: () => pick === q.answer,
      set: (i) => { if (!btns[i]) return; pick = i; btns[i].classList.add("on"); btns[i].setAttribute("aria-pressed", "true"); },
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
  /** Satu bacaan dengan stabilo dan pena. Kata penting bisa ditekan, kecuali yang sedang ditanyakan. sim: tanpa arti, dengan nomor baris seperti di kertas ujian. */
  function passage(g, { sim = false, fresh = false, onLines = null } = {}) {
    const box = el("section", "rd-text");
    box.tabIndex = 0;
    box.setAttribute("aria-label", "Bacaan");
    const inner = el("div", "rd-in"), body = el("div");
    inner.append(body);
    box.append(inner);
    const spots = [];
    (sim ? [] : g.words).forEach((w) => {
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
      return `<span class="s${hits.includes(i) ? " hit" : ""}" data-s="${i}">${html}${esc(l.en.slice(at))}</span>`;
    };
    let pen = null;
    const draw = () => {
      const top = box.scrollTop;
      const paras = [];
      g.lines.forEach((l, i) => { if (l.start || !paras.length) paras.push([]); paras[paras.length - 1].push(i); });
      body.innerHTML = `<h2 lang="en">${esc(g.title)}</h2>${paras.map((p) => `<p lang="en">${p.map((i) => sentence(g.lines[i], i)).join(" ")}</p>${both ? `<p class="rd-id">${p.map((i) => esc(g.lines[i].id)).join(" ")}</p>` : ""}`).join("")}`;
      if (!sim && done.size === g.qs.length) {
        const b = el("button", "link-btn", both ? "Sembunyikan artinya" : "Lihat arti seluruh bacaan");
        b.addEventListener("click", () => { both = !both; draw(); });
        body.append(b);
      }
      if (pen) pen.refresh();
      box.scrollTop = top;
    };
    const show = (sel) => { const n = box.querySelector(sel); if (n && box.scrollHeight > box.clientHeight + 4) box.scrollTop += n.getBoundingClientRect().top - box.getBoundingClientRect().top - box.clientHeight / 3; };
    box.addEventListener("click", (e) => { const b = e.target.closest(".gl"); if (!b) return; const k = +b.dataset.k; known.has(k) ? known.delete(k) : known.add(k); draw(); const n = box.querySelector(`.gl[data-k="${k}"]`); if (n) n.focus({ preventScroll: true }); });
    draw();
    pen = coret.attach({ root: inner, key: g.id, fresh, stamp: g.lines.reduce((n, l) => n + l.en.length, 0), onLines: onLines && ((lineOf) => g.qs.forEach((q) => { if (q.spots) return onLines(q, 0, (text) => { const s = q.spots[text]; return [lineOf(s, 0), lineOf(s, g.lines[s].en.length - 1, true)]; }); const a = asked[q.id]; const n = a && lineOf(a.line, a.from); if (n) onLines(q, n); })) });
    const left = el("div", "rd-left");
    left.append(pen.bar, pen.hint, box);
    return {
      box: left,
      ready: () => pen.refresh(), // dipanggil sesudah bacaannya tampil, karena letak katanya baru bisa diukur saat itu
      ask: (q) => { now = q; hits = []; draw(); show("mark"); },
      proof: (q) => { done.add(q.id); hits = q.at; draw(); show(".hit"); }
    };
  }
  const proofBox = (g, q) => el("div", "rd-proof", `<h3>Buktinya di bacaan</h3>${q.at.map((i) => `<p><span lang="en">${esc(g.lines[i].en)}</span><br>${esc(g.lines[i].id)}</p>`).join("")}`);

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
      read(g);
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
      text.ready();
      text.ask(g.qs[0]);
    };
    next();
  }

  // ---------- Simulasi ----------
  const RULES = {
    itp: { wait: 12, spoken: true, text: ["Ada tiga bagian: Part A, B, dan C. Petunjuknya dibacakan dulu dan boleh dilewati.", "Setiap rekaman hanya diputar satu kali.", "Pertanyaannya dibacakan dan tidak tertulis, sama seperti di kertas ujian ITP. Yang terlihat hanya pilihan A sampai D.", "Setelah pertanyaan dibacakan, ada 12 detik untuk menjawab. Setelah itu soal berpindah sendiri dan tidak bisa kembali."] },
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
    const page = el("div", "tx", `<h2 class="pl-title">${esc(test.title)}</h2><p>${esc(test.about || "50 soal, sekitar 25 menit. Susunannya sama dengan TOEFL ITP Level 1: 30 percakapan pendek, 2 percakapan panjang, dan 3 kuliah singkat.")}</p><ul class="tx-rules">${rule.text.map((x) => `<li>${x}</li>`).join("")}</ul><p class="pl-note">Pakai headset kalau ada, dan pastikan tidak diganggu. Kalau keluar di tengah jalan, hasilnya tidak disimpan.</p>`);
    kit.stage(page);
    kit.progress(0, total, `${total} soal`);
    kit.state("info");
    preload(list[0]); preload(list[1]);
    kit.foot({ label: "Mulai simulasi", act: () => { run.live = true; session(); }, side: { label: "Dengar contoh suara", act: () => { quiet(); kit.say("Hello. If you can hear this clearly, you are ready to begin.", { voice: "n", rate: RATE }); } } });

    async function session() {
      quiet();
      let done = 0;
      const alive = () => kit.is(run);
      /** Petunjuk satu Part, seperti di awal tiap bagian ITP. */
      async function guide(kind) {
        const d = ITP.guide[kind], ex = d.options;
        const view = el("div", "tx sim-guide", `<h2 class="pl-title">${esc(PART[type][kind])}</h2>${d.say.filter(([v], i) => v === "n" && i && !(ex && i > 3)).map(([, t]) => `<p lang="en">${esc(t)}</p>`).join("")}<p class="pl-note">${esc(d.id)}</p>${ex ? `<h3>Contoh</h3><ol class="tx-ex" type="A" lang="en">${ex.map((o) => `<li>${esc(o)}</li>`).join("")}</ol><p class="pl-note">${esc(d.why)}</p>` : ""}`);
        kit.stage(view);
        kit.state("info");
        kit.foot({ label: "Lewati petunjuk", act: quiet });
        await play(d.say.map(([voice, en]) => ({ en, voice })));
      }
      for (let i = 0; i < list.length; i++) {
        const g = list[i];
        if (rule.spoken && (!i || list[i - 1].kind !== g.kind)) { await guide(g.kind); if (!alive()) return; }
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
        const no = (n) => (rule.spoken ? [{ en: `Question ${n}.`, voice: narrator(g) }] : []);
        await play([...(qs.length > 1 ? [] : no(first)), ...clips(g)]);
        if (!alive()) return;
        for (const [k, q] of qs.entries()) {
          active = q;
          qs.forEach((x) => x.box.classList.toggle("now", qs.length > 1 && x === q));
          if (rule.spoken) {
            q.box.scrollIntoView({ block: "nearest" });
            status.textContent = "Dengarkan pertanyaannya.";
            await play([...(qs.length > 1 ? no(first + k) : []), { en: q.q.q, voice: narrator(g) }]);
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
          picks[q.q.id] = { q: q.q, g, ok: q.ok(), said: said(q) };
          done += 1;
          kit.progress(done, total, where);
        }
      }
      result();
    }

    const result = () => {
      run.live = false;
      const all = Object.values(picks);
      report({ test, all, onFinish });
    };
  }

  const said = (q) => (q.value() >= 0 ? q.q.options[q.value()] : "");
  /** Pilihan tiap soal dalam satu huruf: 0 = benar, 1 sampai 3 = pengecoh ke berapa, - = kosong. Tidak bergantung pada acakan. */
  const code = (q, text) => (text ? String([q.right, ...q.wrong].indexOf(text)) : "-");
  const itpOf = (test) => ITP.where(test.id);

  /** Hasil simulasi dan pembahasannya. again: membuka lagi hasil lama, jadi tidak dicatat. */
  function report({ test, all, onFinish, again = false }) {
    const itp = itpOf(test), read = !!itp && itp.skill === "read";
    kit.state("end");
    const total = all.length;
    const right = all.filter((x) => x.ok).length;
    const kinds = {};
    all.forEach((x) => { const k = read ? x.q.type : x.g.kind; const n = kinds[k] = kinds[k] || [0, 0]; n[0] += x.ok ? 1 : 0; n[1] += 1; });
    const out = again ? {} : onFinish(Object.fromEntries(all.map((x) => [x.q.id, x.ok])), { said: all.map((x) => code(x.q, x.said)).join(""), kinds, ...(itp && { v: L.packSign(test) }) });
    const s = itp ? L.itpScore(right, itp.skill) : null;
    const groups = [...new Set(all.map((x) => x.g))];
    const parts = read ? groups.map((g) => [`<span lang="en">${esc(g.title)}</span>`, all.filter((x) => x.g === g)]) : Object.entries(PART[itp ? "itp" : "ibt"]).map(([k, name]) => [name, all.filter((x) => x.g.kind === k)]);
    const wrong = all.filter((x) => !x.ok), good = all.filter((x) => x.ok);
    const view = el("div", "pl-end tx", `<h2>${esc(test.title)}${again ? "" : " selesai"}</h2>
        <p class="pl-score"><b>${right} dari ${total}</b> benar</p>
        ${s ? `<p>Perkiraan skor ${read ? "reading" : "listening"} ITP: <b>${s.low} sampai ${s.high}</b>, setara level ${s.level}. Skala aslinya 31 sampai ${s.max}. Ini hanya perkiraan, karena ETS memakai tabel yang berbeda untuk setiap paket.</p>` : "<p>iBT yang asli menyesuaikan tingkat kesulitan dengan jawabanmu, jadi di sini hanya jumlah benarnya yang ditampilkan.</p>"}
        <table class="tb"><tbody>${parts.map(([name, m]) => `<tr><td>${name}</td><td>${m.filter((x) => x.ok).length} dari ${m.length}</td></tr>`).join("")}</tbody></table>
        ${(out.notes || []).map((n) => `<p class="pl-win">${esc(n)}</p>`).join("")}`);
    const item = (x) => {
      const d = el("details", "rv", `<summary><b>${all.indexOf(x) + 1}</b> <span lang="en">${esc(x.q.q || x.g.lines[0].en)}</span></summary><p>Jawabanmu: ${x.said ? `<span lang="en">${esc(x.said)}</span>` : x.said === null ? "tidak tercatat" : "tidak dijawab"}</p><p>Jawaban benar: <b lang="en">${esc(x.q.right)}</b></p><p>${esc(x.q.why)}</p>`);
      d.addEventListener("toggle", () => { if (d.open && !d.dataset.full) { d.dataset.full = "1"; d.append(read ? proofBox(x.g, x.q) : transcript(x.g)); } });
      return d;
    };
    const fold = (title, note, nodes) => { const d = el("details", "fold", `<summary>${title} <span>${note}</span></summary>`); d.append(...nodes); return d; };
    view.append(el("h3", "", wrong.length ? `Pembahasan ${wrong.length} soal yang salah` : "Semua soal benar"), ...wrong.map(item));
    if (good.length && wrong.length) view.append(fold("Soal yang benar", `${good.length} soal`, good.map(item)));
    if (read) groups.forEach((g) => view.append(fold(`Baca lagi: <span lang="en">${esc(g.title)}</span>`, "dengan artinya", both(g))));
    kit.stage(view);
    kit.progress(total, total, "");
    if (!again) kit.sfx.end();
    kit.foot({ label: "Selesai", act: kit.close, side: out.next || null });
  }
  /** Bacaan utuh, tiap paragraf diikuti artinya. */
  function both(g) {
    const paras = [];
    g.lines.forEach((l) => { if (l.start || !paras.length) paras.push([]); paras[paras.length - 1].push(l); });
    return paras.map((p) => el("div", "rd-both", `<p lang="en">${p.map((l) => esc(l.en)).join(" ")}</p><p>${p.map((l) => esc(l.id)).join(" ")}</p>`));
  }
  /** Membuka lagi pembahasan paket yang sudah dikerjakan. */
  function review({ test, all }) {
    kit.begin({ mode: "toefl", total: all.length, live: false, free: true });
    report({ test, all, again: true });
  }

  /** Simulasi reading: waktunya berjalan untuk semua bacaan, dan jawabannya bisa diubah sampai dikumpulkan. Kalau keluar di tengah jalan, jawaban dan sisa waktunya disimpan. */
  function readSimulate({ test, onFinish, seconds }) {
    const list = L.prepGroups(test.groups);
    const total = L.QCOUNT(test);
    const sign = L.packSign(test);
    const old = learn().simAt && learn().simAt.id === test.id && learn().simAt.v === sign && learn().simAt.left > 0 ? learn().simAt : null;
    const run = kit.begin({ mode: "toefl", total, live: false, wide: true, note: "Jawaban dan sisa waktunya disimpan, jadi bisa dilanjutkan nanti.", onClose: () => { if (keep) keep(); } });
    let keep = null;
    const clock = (n) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;
    const rules = [`${test.groups.length} bacaan dengan waktu ${test.minutes} menit untuk semuanya. Waktunya terus berjalan.`, "Kamu boleh kembali ke bacaan sebelumnya dan mengubah jawaban sebelum dikumpulkan.", "Tidak ada nilai minus. Kalau ragu, tetap pilih satu jawaban.", "Angka di kiri bacaan adalah nomor baris, seperti di kertas ujian. Stabilo dan pena boleh dipakai.", "Arti kata dan pembahasan baru muncul setelah selesai."];
    kit.stage(el("div", "tx one", `<h2 class="pl-title">${esc(test.title)}</h2><ul class="tx-rules">${rules.map((x) => `<li>${x}</li>`).join("")}</ul>${old ? `<p>Simulasi ini belum selesai. Sudah terjawab <b>${old.said.replace(/-/g, "").length} dari ${total}</b>, sisa waktu <b>${clock(old.left)}</b>.</p>` : ""}`));
    kit.progress(0, total, `${total} soal`);
    kit.state("info");
    const begin = (from) => { run.live = true; session(from); };
    kit.foot(old ? { label: "Lanjutkan", act: () => begin(old), side: { label: "Mulai dari awal", act: () => begin(null) } } : { label: "Mulai simulasi", act: () => begin(null) });

    function session(from) {
      const until = Date.now() + (from ? from.left : seconds || test.minutes * 60) * 1000;
      const left = () => Math.max(0, Math.ceil((until - Date.now()) / 1000));
      let at = 0, over = false, first = 1;
      const count = () => pages.reduce((n, p) => n + p.count(), 0);
      const tick = () => kit.progress(count(), total, `Sisa ${clock(left())}`);
      const store = () => { if (over) return; learn().simAt = { id: test.id, v: sign, said: pages.flatMap((p) => p.qs.map((q) => code(q.q, said(q)))).join(""), left: left(), at }; save(); };
      const pages = list.map((g, k) => {
        const start = first; first += g.qs.length;
        const page = el("div", "rd sim-rd");
        const side = el("div", "rd-side", `<p class="pl-note">Bacaan ${k + 1} dari ${list.length}, soal ${start} sampai ${start + g.qs.length - 1}.</p>`);
        const qs = g.qs.map((q, i) => question(q, { no: start + i, onPick: () => { tick(); store(); } }));
        side.append(...qs.map((q) => q.box));
        const text = passage(g, { sim: true, fresh: !from, onLines: (q, n, lineOf) => { const x = qs.find((y) => y.q.id === q.id); if (lineOf) return x.q.options.forEach((o, i) => { const [a, b] = lineOf(o); x.label(i, a === b ? `Line ${a}` : `Lines ${a}-${b}`); }); x.text(q.q.replace(" in the passage", ` in line ${n}`)); } });
        page.append(text.box, side);
        return { page, g, qs, text, count: () => qs.filter((q) => q.value() >= 0).length, key: (n) => { const open = qs.find((q) => q.value() < 0); if (open) { open.choose(n); open.box.scrollIntoView({ block: "nearest" }); } } };
      });
      if (from) {
        const all = pages.flatMap((p) => p.qs);
        [...from.said].forEach((c, i) => { const q = all[i]; if (q && c !== "-") q.set(q.q.options.indexOf([q.q.right, ...q.q.wrong][+c])); });
        at = Math.min(from.at || 0, pages.length - 1);
      }
      const end = () => {
        over = true; run.live = false; keep = null;
        learn().simAt = null;
        document.getElementById("plSheet").classList.add("hidden");
        report({ test, all: pages.flatMap((p) => p.qs.map((q) => ({ q: q.q, g: p.g, ok: q.ok(), said: said(q) }))), onFinish });
      };
      const send = () => {
        const empty = total - count();
        if (!empty) return end();
        kit.sheet(`<h3>Kumpulkan sekarang?</h3><p>Masih ada ${empty} soal yang belum dijawab. Tidak ada nilai minus, jadi sebaiknya semuanya diisi.</p>`, [["Kembali", "btn-primary", () => {}], ["Kumpulkan", "btn-ghost", end]]);
      };
      const show = () => {
        const p = pages[at];
        kit.stage(p.page);
        p.text.ready();
        kit.state("ask", { letters: true, key: p.key });
        tick();
        kit.foot({ label: at + 1 < pages.length ? "Berikutnya" : "Kumpulkan", act: at + 1 < pages.length ? () => { at += 1; store(); show(); } : send, side: at ? { label: "Sebelumnya", act: () => { at -= 1; store(); show(); } } : null });
      };
      keep = store;
      show();
      (async () => { let n = 0; while (!over && kit.is(run)) { if (!left()) return end(); tick(); if (++n % 40 === 0) store(); await wait(500); } })();
    }
  }

  const KINDS = { ...NAMES, respons: "Respons singkat", panjang: "Percakapan panjang" };
  return { practice, simulate, readPractice, readSimulate, review, coret, KINDS, TYPES };
};
