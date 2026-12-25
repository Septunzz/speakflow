/* Layar listening TOEFL: latihan dengan pembahasan, dan simulasi dengan rekaman sekali putar. Soalnya dari toefl.js, kerangkanya dari play.js. */
const createExam = (kit) => {
  "use strict";
  const L = LearnCore;
  const { el, esc, wait } = kit;
  const RATE = 0.94, SLOW = 0.72;
  const ABCD = "ABCD";
  const NAMES = { respons: "Pilih balasan yang tepat", pendek: "Percakapan pendek", panjang: "Percakapan", umum: "Pengumuman", kuliah: "Kuliah singkat" };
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
      choose: (i) => btns[i] && !btns[i].disabled && btns[i].click(),
      lock: () => btns.forEach((b) => { b.disabled = true; }),
      reveal: () => {
        btns.forEach((b, i) => { b.disabled = true; b.classList.toggle("right", i === q.answer); b.classList.toggle("bad", i === pick && pick !== q.answer); });
        box.append(el("p", `tq-why ${pick === q.answer ? "ok" : "no"}`, `<b>${pick === q.answer ? "Benar." : pick < 0 ? "Belum dijawab." : "Belum tepat."}</b> ${esc(q.why)}`));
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
  /** Bebas diulang, dan langsung dibahas setelah setiap rekaman. */
  function practice({ groups, title, onFinish }) {
    const list = L.prepGroups(groups);
    const total = list.reduce((n, g) => n + g.qs.length, 0);
    const answers = {};
    let at = 0, done = 0;
    const run = kit.begin({ mode: "toefl", total });

    const next = () => {
      quiet();
      const g = list[at++];
      if (!g) return finish();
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
    const finish = () => {
      kit.state("end");
      const out = onFinish(answers);
      const right = Object.values(answers).filter(Boolean).length;
      const page = el("div", "pl-end", `<h2>${esc(title)}</h2><p class="pl-score"><b>${right} dari ${total}</b> benar</p>${(out.notes || []).map((n) => `<p class="pl-win">${esc(n)}</p>`).join("")}<p class="pl-note">${right === total ? "Semua benar. Lanjut ke latihan berikutnya." : "Soal yang salah tersimpan. Kamu bisa mengulanginya dari halaman Listening."}</p>`);
      kit.stage(page);
      kit.progress(total, total, "");
      kit.sfx.end();
      kit.foot({ label: out.next ? out.next.label : "Selesai", act: out.next ? out.next.act : kit.close, side: out.next ? { label: "Cukup dulu", act: kit.close } : null });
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
          picks[q.q.id] = { q: q.q, g, pick: q.value(), ok: q.ok() };
          done += 1;
          kit.progress(done, total, where);
        }
      }
      result();
    }

    function result() {
      run.live = false;
      kit.state("end");
      const all = Object.values(picks);
      const right = all.filter((x) => x.ok).length;
      const out = onFinish(Object.fromEntries(all.map((x) => [x.q.id, x.ok])));
      const parts = Object.entries(PART[type]).map(([k, name]) => { const m = all.filter((x) => x.g.kind === k); return `<tr><td>${name}</td><td>${m.filter((x) => x.ok).length} dari ${m.length}</td></tr>`; }).join("");
      const s = type === "itp" ? L.itpScore(right) : null;
      const wrong = all.filter((x) => !x.ok);
      const view = el("div", "pl-end tx", `<h2>${esc(test.title)} selesai</h2>
        <p class="pl-score"><b>${right} dari ${total}</b> benar</p>
        ${s ? `<p>Perkiraan skor listening ITP: <b>${s.low} sampai ${s.high}</b>, setara level ${s.level}. Skala aslinya 31 sampai 68. Ini hanya perkiraan, karena ETS memakai tabel yang berbeda untuk setiap paket.</p>` : "<p>iBT yang asli menyesuaikan tingkat kesulitan dengan jawabanmu, jadi di sini hanya jumlah benarnya yang ditampilkan.</p>"}
        <table class="tb"><tbody>${parts}</tbody></table>
        ${(out.notes || []).map((n) => `<p class="pl-win">${esc(n)}</p>`).join("")}
        <h3>${wrong.length ? `Pembahasan ${wrong.length} soal yang salah` : "Semua soal benar"}</h3>`);
      wrong.forEach((x) => {
        const d = el("details", "rv", `<summary><span lang="en">${esc(x.q.q || x.g.lines[0].en)}</span></summary><p>Jawabanmu: ${x.pick < 0 ? "tidak dijawab" : `<span lang="en">${esc(x.q.options[x.pick])}</span>`}</p><p>Jawaban benar: <b lang="en">${esc(x.q.right)}</b></p><p>${esc(x.q.why)}</p>`);
        d.addEventListener("toggle", () => { if (d.open && !d.querySelector(".tr")) d.append(transcript(x.g)); });
        view.append(d);
      });
      kit.stage(view);
      kit.progress(total, total, "");
      kit.sfx.end();
      kit.foot({ label: "Selesai", act: kit.close });
    }
  }

  return { practice, simulate };
};
