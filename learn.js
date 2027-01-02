/* Halaman Hari ini, Speaking, Listening, Structure, Reading, Verb, Dasar, dan Progres. Soalnya dimainkan oleh play.js dan exam.js, bacaan santai oleh baca.js. */
const createLearn = (ctx) => {
  "use strict";
  const { state, save, esc, toast, player, exam, goTab, talkDay, mission, name, addRawXp, refresh, absorb } = ctx;
  const L = LearnCore;
  const $ = (id) => document.getElementById(id);
  const learn = () => state.learn;
  const today = () => L.dayKey();
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
  const on = (root, sel, act) => root.querySelectorAll(sel).forEach((b) => b.addEventListener("click", () => act(b)));
  const opts = () => ({ name: name() });
  const en = (t) => `<span lang="en">${esc(t)}</span>`;
  const DONE = '<svg class="ico tick" viewBox="0 0 24 24" role="img" aria-label="selesai"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>';

  // ---------- Lembar catatan ----------
  let sheetFrom = null;
  function sheet(html, buttons = []) {
    const s = $("lnSheet");
    if (s.classList.contains("hidden")) sheetFrom = document.activeElement;
    const box = el("div", "ln-sheet-in", `<button class="link-btn ln-x">Tutup</button>${html}`);
    const row = el("div", "ln-sheet-row");
    buttons.forEach(([label, cls, act]) => { const b = el("button", `btn ${cls}`, esc(label)); b.addEventListener("click", () => { closeSheet(); act(); }); row.append(b); });
    if (buttons.length) box.append(row);
    s.replaceChildren(box);
    s.classList.remove("hidden");
    box.querySelector(".ln-x").addEventListener("click", closeSheet);
    on(box, "[data-say]", (b) => player.say(b.dataset.say));
    (row.querySelector("button") || box.querySelector(".ln-x")).focus();
    return box;
  }
  function closeSheet() { $("lnSheet").classList.add("hidden"); if (sheetFrom && sheetFrom.isConnected) sheetFrom.focus(); }

  // ---------- Pencatatan ----------
  /** Tugas harian, pencapaian, dan rekor. Dipanggil setiap satu latihan selesai, dari halaman mana pun. */
  function settle() {
    const l = learn();
    const notes = [];
    const before = L.quests(l).every((q) => q.claimed);
    const c = L.claim(l);
    c.fresh.forEach((q) => notes.push(`Tugas hari ini selesai: ${q.text.toLowerCase()}.`));
    if (c.xp) addRawXp(c.xp);
    if (!before && L.quests(l).every((q) => q.claimed)) notes.push("Semua tugas hari ini sudah beres.");
    l.best = Math.max(l.best, L.streak(l));
    L.newBadges(l).forEach((b) => notes.push(`${b.name}: target ${b.reached} ${b.unit} tercapai.`));
    save();
    return notes;
  }
  function award(r, base) {
    const l = learn();
    let xp = r.failed ? 5 : base + (r.perfect ? 10 : 0);
    if (r.broke) xp = Math.round(xp / 2);
    if (!r.failed) { L.count(l, "lessons"); l.totals.sessions += 1; if (r.perfect) l.totals.perfect += 1; }
    addRawXp(xp);
    return { notes: settle() };
  }

  // ---------- Memulai latihan ----------
  function review(refill = false) {
    const l = learn();
    const items = L.makeReview(l, state.fixes, opts());
    if (!items.length) {
      if (refill) { l.hearts = L.FULL; save(); ctx.refresh(); return toast("Belum ada yang perlu diulang, jadi nyawamu langsung diisi penuh."); }
      return toast("Belum ada yang perlu diulang. Pelajari beberapa kata dulu.");
    }
    player.start({ mode: "review", items, onFinish: (r) => {
      l.hearts = L.FULL; l.totals.review += 1; L.count(l, "review");
      const left = L.dueWords(l).length;
      return { ...award(r, 20), title: "Ulangan selesai", text: left ? `Masih ada ${left} kata yang perlu diulang.` : "Tidak ada lagi kata yang perlu diulang hari ini.", next: left >= 4 ? { label: "Ulang lagi", act: () => review() } : null };
    } });
  }
  function lesson(node, hard) {
    const l = learn();
    player.start({ mode: "lesson", hearts: true, onReview: () => review(true), items: L.makeLesson(node.lesson, { ...opts(), gold: hard }), onFinish: (r) => {
      l.done[node.id] = hard ? 2 : Math.max(1, l.done[node.id] || 0);
      const n = L.map(l, state.campDone).current;
      return { ...award(r, hard ? 40 : 30), title: `${node.title} selesai`, next: n && n.type === "lesson" && n.id !== node.id ? { label: `Lanjut: ${n.title}`, act: () => lesson(n, false) } : null };
    } });
  }
  function unitExam(node) {
    player.start({ mode: "exam", maxWrong: 3, items: L.makeExam([node.unit], opts()), onFinish: (r) => {
      if (r.failed) return { ...award(r, 0), text: "Boleh salah paling banyak 3. Ulangi pelajarannya, lalu coba lagi." };
      L.passExam(learn(), node.unit.id);
      return { ...award(r, 50), title: "Lulus ujian unit ini", text: node.unit.title };
    } });
  }
  function story(s, ai) {
    player.story(s, { onFinish: (r) => {
      const l = learn();
      if (ai) { const x = l.aiStories.find((a) => a.id === s.id); if (x) x.done = (x.done || 0) + 1; } else l.stories[s.id] = (l.stories[s.id] || 0) + 1;
      return { ...award(r, 30), title: "Cerita selesai", text: s.title };
    } });
  }

  // ---------- Verb ----------
  const known = () => { const l = learn(); return [...new Set([...L.vocabToday(l).list, ...Object.keys(l.vocab).slice(-60).map((x) => L.wordByEn[x])])].filter((w) => w && l.vocab[w.en]); };
  function verbs() {
    const l = learn();
    const v = L.vocabToday(l);
    if (!v.next.length) return verbTest();
    player.start({ mode: "vocab", items: L.makeVerbs(v.next, { ...opts(), known: known() }), onFinish: (r) => {
      L.learnVocab(l, v.next);
      const now = L.vocabToday(l);
      return {
        ...award(r, 25), title: `${now.learned} dari ${now.list.length} verb hari ini`, text: now.done ? "Semua verb hari ini sudah dipelajari." : "",
        next: now.done ? { label: "Uji semua verb hari ini", act: verbTest } : { label: `Lanjut ${now.next.length} verb`, act: verbs }
      };
    } });
  }
  function verbTest() {
    const l = learn();
    const list = L.vocabToday(l).list.filter((w) => l.vocab[w.en]);
    if (!list.length) return toast("Belum ada verb untuk diuji hari ini.");
    player.start({ mode: "vocab", items: L.makeVerbTest(list, opts()), onFinish: (r) => { l.vocabDay.tested = true; return { ...award(r, 30), title: "Ujian verb selesai" }; } });
  }
  function basicWords(i) {
    const l = learn();
    const t = L.basicTheme(l, i);
    const list = t.next.length ? t.next : L.shuffle(t.words).slice(0, 5);
    player.start({ mode: "vocab", items: L.makeVocab(list, opts()), onFinish: (r) => {
      L.learnBasic(l, list);
      const now = L.basicTheme(l, i);
      return { ...award(r, 20), title: L.VOCAB[i].title, text: `${now.learned} dari ${now.words.length} kata sudah dipelajari.`, next: now.next.length ? { label: `Lanjut ${now.next.length} kata`, act: () => basicWords(i) } : null };
    } });
  }

  // ---------- Listening, structure, dan reading ----------
  const SKILL = { listen: { name: "Listening", tab: "listening", play: "practice", test: "simulate" }, struct: { name: "Structure", tab: "structure", play: "structPractice", test: "structSimulate" }, read: { name: "Reading", tab: "reading", play: "readPractice", test: "readSimulate" } };
  /** Satu latihan. Jawaban disimpan setiap satu rekaman atau bacaan selesai, jadi boleh berhenti di tengah. */
  function practice(skill, groups, title, nextUp, once = false, { note = null, each = null, ...more } = {}) {
    const notes = [];
    exam[SKILL[skill].play]({ groups, title, once, ...more, onGroup: (answers, seen) => { L.saveAnswers(learn(), answers); if (seen) noteRead(seen); if (each) each(answers); addRawXp(Object.keys(answers).length); notes.push(...settle()); }, onFinish: (answers) => ({ notes: [...(note ? [note(answers)] : []), ...notes, ...award({}, 15).notes], next: nextUp() }) });
  }
  /** Sesudah satu soal Reading dijawab: kata yang salah masuk bank kosakata, dan jebakan yang terpilih dihitung. */
  function noteRead({ g, q, pick }) {
    const ok = pick === q.right;
    KOSA.note(learn(), g, q, ok);
    const d = !ok && pick && KUPAS.of(q), t = d && d.traps && d.traps[q.wrong.indexOf(pick)];
    if (t) BAB_BACA.trap(learn(), t.code);
  }
  // ---------- Jalur Reading ----------
  /** Nilai terbaik paket Reading dalam persen, untuk bab simulasi. */
  const packBest = () => { const l = learn(), r = L.PACKS.map((n) => l.toefl[ITP.idOf("read", n)]).filter(Boolean); return r.length ? Math.max(...r.map((x) => Math.round((100 * x.best) / (x.bestOf || x.of)))) : null; };
  const withBab = async (no, act) => { try { act(await BAB_BACA.load(no)); } catch (e) { console.warn(e); toast("Isi babnya belum bisa dimuat. Periksa internetmu, lalu coba lagi."); } };
  const BAGIAN = { materi: "materi", latih: "latihan", ujian: "ujian" };
  /** Tombol sesudah satu bagian selesai: bagian berikutnya menurut urutan bab. */
  const babOnward = () => { const nx = BAB_BACA.next(learn(), packBest()); return nx && { label: `Lanjut: ${BAGIAN[nx.part]} bab ${nx.bab.no}`, act: () => babOpen(nx.bab.no, nx.part) }; };
  function babPlay(groups, title, { record, note, next, previous }) {
    const notes = [];
    exam.readPractice({ groups, title, previous, onGroup: (answers, seen) => { record(answers); noteRead(seen); addRawXp(1); notes.push(...settle()); }, onFinish: () => ({ notes: [note(), ...notes, ...award({}, 15).notes].filter(Boolean), next: next() }) });
  }
  const chapterLabel = (s) => s.tried < s.of ? (s.tried ? `Lanjut ${s.of - s.tried} soal` : "Latihan") :
    s.right < s.of ? `Ulangi ${s.of - s.right} soal salah` : "Ulangi latihan";
  function babOpen(v, which) {
    const no = +v, bab = BAB_BACA.LIST[no - 1];
    if (no === BAB_BACA.LAST && which !== "materi") return pack("read", (halfPack("read") || { n: L.nextPack(learn(), "read") }).n);
    withBab(no, (isi) => {
      const status = BAB_BACA.state(learn(), no);
      if (which === "materi") return exam.chapter({ bab, isi, onRead: () => { learn().mbaca[no] = 1; save(); }, label: no === BAB_BACA.LAST ? "Buka paket berikutnya" : status.tried ? chapterLabel(status) : "Mulai latihan", act: () => { if (no === BAB_BACA.LAST) player.kit.close(); babOpen(no, no === BAB_BACA.LAST ? "ujian" : "latih"); } });
      if (which === "latih") {
        const groups = BAB_BACA.practiceNext(learn(), isi.latih);
        const title = status.tried < status.of ? `Latihan bab ${no}` : `Latihan ulang bab ${no}`;
        return babPlay(groups, title, { record: (answers) => BAB_BACA.keep(learn(), answers), note: () => {
          const s = BAB_BACA.state(learn(), no);
          return s.right === s.of ? `Semua ${s.of} soal latihan bab ini sudah benar.` : `${s.right} dari ${s.of} soal latihan bab ini sudah benar.`;
        }, next: babOnward });
      }
      const groups = BAB_BACA.examNext(learn(), no, isi.ujian);
      let pct;
      babPlay(groups, `Ujian bab ${no}`, {
        previous: learn().tesBaca[no]?.ans,
        record: (answers) => { pct = BAB_BACA.examKeep(learn(), no, isi.ujian, answers); },
        note: () => (status.pending ? `Nilai dari seluruh ${BAB_BACA.TAKE.ujian} soal, termasuk ${status.pending} jawaban sebelumnya. ` : "") +
          (pct >= BAB_BACA.LULUS ? `Lulus bab ${no} dengan ${pct}%.` : `Nilainya ${pct}%. Lulus kalau ${BAB_BACA.LULUS}% benar. Baca lagi materinya, lalu ulangi.`),
        next: () => (pct >= BAB_BACA.LULUS ? babOnward() : { label: "Baca lagi materinya", act: () => babOpen(no, "materi") })
      });
    });
  }
  const paraLabel = ({ left, wrong, size }) => left ? `${left % 10 ? "Lanjut" : "Kerjakan"} ${size} soal` :
    wrong ? `Ulangi ${size} soal salah` : `Ulangi ${size} soal`;
  function para() {
    withBab(BAB_BACA.PARA, (list) => {
      const title = BAB_BACA.paraState(learn()).left ? "Latihan parafrase" : "Latihan ulang parafrase";
      babPlay(BAB_BACA.paraNext(learn(), list), title, {
        record: (answers) => BAB_BACA.paraKeep(learn(), answers),
        note: () => BAB_BACA.paraState(learn()).left ? "" : `Semua ${BAB_BACA.PARA_OF} kalimat sudah kamu coba.`,
        next: () => ({ label: paraLabel(BAB_BACA.paraState(learn())), act: para })
      });
    });
  }
  const dayWords = (ms) => { const d = Math.round(ms / 864e5); return d < 1 ? "nanti hari ini" : d === 1 ? "besok" : `${d} hari lagi`; };
  function kosa() {
    const list = KOSA.quiz(learn()), notes = [];
    if (!list.length) return toast("Belum ada kata yang perlu diulang sekarang.");
    exam.words({ list, onEach: (en, ok) => { KOSA.answer(learn(), en, ok); addRawXp(1); notes.push(...settle()); const w = learn().kosa[en]; return ok ? `Muncul lagi ${dayWords(w.due - Date.now())}.` : "Kata ini ditanyakan lagi di putaran berikutnya."; }, onFinish: () => { const left = KOSA.due(learn()).length; return { notes: [...notes, ...award({}, 10).notes], next: left ? { label: `Ulang lagi, ${left} kata`, act: kosa } : null }; } });
  }
  const drillDone = (skill) => { const q = L.quests(learn()).find((x) => x.kind === SKILL[skill].tab); return q.done || (skill === "read" && L.drillToday(learn(), skill).review); };
  /** Bagian berikutnya menurut urutan ujian (listening, structure, reading) yang belum selesai. */
  const after = (skill, done) => { const i = L.SKILLS.indexOf(skill); return [...L.SKILLS.slice(i + 1), ...L.SKILLS.slice(0, i)].find((k) => !done(k)); };
  /** Soal hari ini. Kalau sudah habis, paket berikutnya. */
  function drill(skill) {
    const l = learn();
    const d = L.drillToday(l, skill);
    const groups = d.done ? L.moreDrill(l, skill) : d.left;
    if (!groups.length) return goTab(SKILL[skill].tab);
    const title = d.review ? "Reading, latihan ulang" : d.done ? `${SKILL[skill].name}, soal tambahan` : `${SKILL[skill].name} hari ini`;
    practice(skill, groups, title, () => { if (skill === "struct" && !L.salahToday(learn()).done) return { label: `Lanjut: ${L.salahToday(learn()).left.length} soal error analysis`, act: marked }; const other = after(skill, drillDone); return other ? { label: `Lanjut: ${SKILL[other].name}`, act: () => drill(other) } : null; }, skill === "listen");
  }
  // Structure per materi
  const topicName = (id) => (id === "sv" ? "Kecocokan subjek dan verb" : STRUCT.NAMES[id]);
  /** Keadaan satu materi dalam kata-kata. */
  function topicState(m) {
    const left = L.MASTER.of - m.tried;
    const wait = m.back && /^(lemah|cukup)$/.test(m.state) ? `. Semua soalnya sudah pernah dijawab, ulangan dinilai lagi mulai ${new Date(`${m.back}T00:00`).toLocaleDateString("id-ID", { day: "numeric", month: "long" })}` : "";
    return { baru: "belum dicoba", jalan: left > 0 ? `${m.right} dari ${m.of} benar, ${left} soal lagi untuk dinilai` : "coba juga bentuk soal yang satunya", lemah: `masih lemah, ${m.right} dari ${m.of} benar`, cukup: `cukup, ${m.right} dari ${m.of} benar`, hampir: `hampir dikuasai, ${m.wait} soal menunggu diulang`, kuasai: "dikuasai" }[m.state] + wait;
  }
  /** Penjelasan satu materi, lalu sepuluh soal. Setiap kali salah, soal baru dengan materi yang sama disisipkan. */
  function topic(id) {
    practice("struct", L.trainTopic(learn(), id), topicName(id), () => {
      const now = L.mastery(learn(), id), nx = L.nextTopic(learn());
      return /^(kuasai|hampir)$/.test(now.state) && nx && nx.id !== id ? { label: `Lanjut: ${topicName(nx.id)}`, act: () => topic(nx.id) } : { label: "Sepuluh lagi", act: () => topic(id) };
    }, false, { about: STRUCT.KONSEP[id], topic: id, twin: (q, used) => L.twin(learn(), q, used), note: () => `${topicName(id)}: ${topicState(L.mastery(learn(), id))}.` });
  }
  /** Buku materi: semua materi bisa dibaca tanpa mengerjakan soal dulu. */
  const materi = () => exam.guide({ topics: STRUCT.MATERI.map(([name, ids]) => [name, ids.map((id) => [id, topicName(id)])]), onTrain: topic });
  /** Sepuluh soal error analysis hari ini. Kalau sudah habis, sepuluh lagi. */
  function marked() {
    const l = learn(), more = L.salahToday(l).done;
    practice("struct", L.salahToday(l, today(), more).left, more ? "Error analysis, soal tambahan" : "Error analysis hari ini", () => (drillDone("struct") ? null : { label: "Lanjut: soal pilihan ganda", act: () => drill("struct") }));
  }
  // Jalur: belajar Structure per pola, berurutan
  const stepText = (x) => ({ baru: `${x.qs.length} soal`, jalan: `${x.right} dari ${x.tried} benar, ${x.need - x.tried} soal lagi`, ulang: `${x.right} dari ${x.tried} benar, ulangi yang salah`, beres: `${x.right} dari ${x.tried} benar` }[x.state]);
  const keep = (answers) => Object.entries(answers).forEach(([q, ok]) => { learn().jalur[q] = ok ? 1 : 0; });
  /** Tombol berikutnya di akhir satu langkah atau ujian bab. */
  const onward = (id) => { const nx = L.jalurNext(learn()); return !nx ? null : nx.langkah ? { label: nx.langkah.id === id ? "Soal lagi dengan pola ini" : `Lanjut: bab ${nx.bab.id}, langkah ${nx.langkah.no}`, act: () => jalur(nx.langkah.id) } : { label: `Lanjut: ujian bab ${nx.bab.id}`, act: () => ujian(nx.bab.id) }; };
  /** Satu langkah: rumus dan contohnya, lalu soal berturut-turut dengan pola yang sama. */
  function jalur(id) {
    const x = L.langkahState(learn(), id);
    practice("struct", L.langkahSet(learn(), id), x.title, () => onward(id), false, { step: x, each: keep, twin: (q, used) => L.langkahTwin(learn(), id, used, q), note: () => { const now = L.langkahState(learn(), id); return now.state === "beres" ? `Langkah ini beres: ${stepText(now)}.` : `${stepText(now)[0].toUpperCase()}${stepText(now).slice(1)}. Langkah ini beres kalau 80% benar.`; } });
  }
  /** Ujian bab: sepuluh soal, semua polanya dicampur. */
  function ujian(id) {
    let best = 0;
    practice("struct", L.babSet(learn(), +id), `Ujian bab ${id}`, () => (best >= L.LULUS ? onward("") : { label: "Ulangi ujian bab", act: () => ujian(id) }), false, { each: keep, note: (answers) => { best = L.babDone(learn(), +id, answers); save(); return best >= L.LULUS ? `Lulus bab ${id} dengan ${best}%.` : `Nilainya ${best}%. Lulus kalau ${L.LULUS}% benar. Buka lagi langkah yang polanya masih salah.`; } });
  }
  const cara = () => exam.method({ onDrill: hitung });
  function hitung() {
    const notes = [];
    exam.count({ list: L.hitungNext(learn()), onEach: (n, ok) => { learn().hitung[n] = ok ? 1 : 0; addRawXp(1); notes.push(...settle()); }, onFinish: () => ({ notes: [...notes, ...award({}, 10).notes], next: { label: "Delapan kalimat lagi", act: hitung } }) });
  }
  /** Sepuluh soal dengan batas waktu. Lulus: waktunya dipersingkat. */
  function tempo() {
    const T = L.TEMPO, was = Math.min(learn().tempo, T.seconds.length - 1), sec = T.seconds[was];
    practice("struct", L.tempoSet(learn()), `Latihan cepat, ${sec} detik per soal`, () => ({ label: "Sepuluh lagi", act: tempo }), false, { limit: sec, note: (answers) => {
      const right = Object.values(answers).filter(Boolean).length, up = L.tempoDone(learn(), right), now = T.seconds[Math.min(learn().tempo, T.seconds.length - 1)];
      save();
      return up ? (now < sec ? `Lulus ${sec} detik. Berikutnya ${now} detik per soal.` : `Lulus ${sec} detik, tingkat tercepat.`) : right >= T.need ? `Tetap lulus di ${sec} detik.` : `Lulus kalau ${T.need} dari ${T.of} benar. Waktunya tetap ${sec} detik.`;
    } });
  }
  function core() {
    const notes = [];
    exam.core({ list: L.intiNext(learn()), onEach: (n, ok) => { learn().inti[n] = ok ? 1 : 0; addRawXp(1); notes.push(...settle()); }, onFinish: () => ({ notes: [...notes, ...award({}, 10).notes], next: { label: "Sepuluh kalimat lagi", act: core } }) });
  }
  function openSet(skill, id) {
    const parts = L.BANK[skill].parts;
    const part = parts.find((p) => p.sets.some((s) => s.id === id));
    const no = part.sets.findIndex((s) => s.id === id) + 1;
    const all = L.SETS[id].groups, r = L.setStat(learn(), L.SETS[id]);
    const rest = all.map((g) => ({ ...g, qs: g.qs.filter((q) => !(q.id in learn().ans)) })).filter((g) => g.qs.length); // yang baru separuh dilanjutkan, bukan diulang dari awal
    practice(skill, r.seen && r.seen < r.of ? rest : all, `${part.title}, latihan ${no}`, () => { const n = nextSet(part); return n && n.id !== id ? { label: `Lanjut: latihan ${part.sets.indexOf(n) + 1}`, act: () => openSet(skill, n.id) } : null; });
  }
  const nextSet = (part) => part.sets.find((s) => { const r = L.setStat(learn(), s); return r.seen < r.of; });
  function simulate(skill, id) { exam[SKILL[skill].test]({ test: L.SETS[id], onFinish: (answers) => { L.saveTest(learn(), id, answers); return award({}, 60); } }); }
  // Paket ITP: baru dimuat saat dibuka
  const packName = (skill, n) => `TOEFL ITP ${SKILL[skill].name}, paket ${n}`;
  let readingArchive = null;
  function oldReadingTexts() {
    if (!readingArchive) readingArchive = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "reading-arsip-20270101.js";
      s.onload = () => { s.remove(); globalThis.SF_READING_20270101 ? resolve(globalThis.SF_READING_20270101) : reject(new Error(s.src)); };
      s.onerror = () => { s.remove(); reject(new Error(s.src)); };
      document.head.append(s);
    }).catch((e) => { readingArchive = null; throw e; });
    return readingArchive;
  }
  async function withPack(skill, n, act, slot = null) {
    try {
      if (slot !== "fullAt" && L.reserved(learn(),n)) return vault();
      const test = await ITP.load(ITP.idOf(skill, n));
      const saved = slot ? learn()[slot] : learn().toefl[test.id];
      if (skill === "struct" && saved && (!slot || (saved.id === test.id && saved.left > 0))) {
        const prior = L.savedStructure(test, saved.v);
        if (!slot && prior) return act(prior);
        if (slot && (!prior || (prior.revised && !L.resumeStructure(test, saved)))) {
          return sheet(`<h2>Structure paket ${n} sudah berubah</h2><p>Sesi lama belum dapat dicocokkan. Tutup untuk menyimpannya. Mulai ulang akan mengganti jawaban dan waktu yang tersimpan.</p>`,
            [["Tutup", "btn-primary", () => {}], ["Mulai ulang versi baru", "btn-ghost", () => act(test)]]);
        }
        if (!slot && !prior && saved.v) return sheet(`<h2>Structure paket ${n}</h2><p>Nilai terakhir masih tersimpan. Pembahasan untuk versi ini belum tersedia.</p>`,
          [["Kerjakan ulang versi baru", "btn-ghost", () => startPack(skill, n)]]);
      }
      if (skill !== "read") return act(test);
      if (!saved || (slot && (saved.id !== test.id || saved.left <= 0)) || L.packFits(test, saved.v)) return act(test);
      // Jangan memasangkan pilihan lama dengan urutan baru meskipun nomor paket sama.
      const prior = saved.v && L.savedReading(test, saved.v, await oldReadingTexts());
      if (prior) return act(prior);
      if (!slot) return sheet(`<h2>Reading paket ${n}</h2><p>Hasil lamamu tetap tersimpan. Versi soal untuk pembahasannya belum tersedia.</p>`,
        [["Kerjakan ulang versi baru", "btn-ghost", () => startPack(skill, n)]]);
      sheet(`<h2>Reading paket ${n} sudah berubah</h2><p>Versi lama belum cocok. Tutup untuk mempertahankan sesi lama. Jika kamu mulai ulang, jawaban dan waktu yang tersimpan akan diganti.</p>`,
        [["Tutup", "btn-primary", () => {}], ["Mulai ulang versi baru", "btn-ghost", () => act(test)]]);
    } catch (e) { console.warn(e); toast("Paketnya belum bisa dimuat. Periksa internetmu, lalu coba lagi."); }
  }
  const notePack = (test) => L.packReview(learn(), test).forEach((x) => { if (x.said !== null) noteRead({ g: x.g, q: x.q, pick: x.said }); });
  const startPack = (skill, n) => withPack(skill, n, (test) => exam[SKILL[skill].test]({ test, onFinish: (answers, extra) => {
    L.saveTest(learn(), test.id, answers, today(), extra);
    if (skill === "read") { notePack(test); save(); }
    const other = after(skill, (k) => learn().toefl[ITP.idOf(k, n)]), all = L.itpTotal(learn(), n), out = award({}, 60);
    if (all) out.notes.push(`Gabungan hasil terakhir tiap bagian paket ${n} diperkirakan sekitar ${all}. Hasilnya bisa berasal dari beberapa sesi latihan.`);
    return { ...out, next: other ? { label: `Lanjut: ${SKILL[other].name} paket ${n}`, act: () => startPack(other, n) } : null };
  } }), L.HALF[skill]);
  /** Simulasi penuh: ketiga bagian berurutan. Nilai dan pembahasannya baru dibuka sesudah reading. */
  const FULL = { listen: "50 soal, sekitar 30 menit di web", struct: "40 soal, 25 menit", read: "50 soal, 55 menit" };
  function full() {
    if (!L.fullNow(learn())) { L.fullStart(learn()); save(); }
    const { n, step, skill } = L.fullNow(learn());
    if (!skill) return fullEnd(n);
    withPack(skill, n, (test) => exam[SKILL[skill].test]({ test, full: step + 1, onFinish: (answers, extra) => {
      const last = L.saveTest(learn(), test.id, answers, today(), extra), of = Object.keys(answers).length;
      if (skill === "read") notePack(test);
      L.fullDone(learn(), { last, of, said: extra?.said, left: extra?.left });
      const out = award({}, 60), then = L.SKILLS[step + 1];
      save();
      return { ...out, later: { stop: !!then, title: `${SKILL[skill].name} selesai`, text: then ? `Berikutnya ${SKILL[then].name}, ${FULL[then]}. Nilai dan pembahasannya dibuka sesudah bagian terakhir, seperti di hari ujian.` : "Ketiga bagian sudah selesai." }, next: then ? { label: `Lanjut ke ${SKILL[then].name}`, act: full } : { label: "Lihat hasil", act: () => { player.kit.close(); fullEnd(n); } } };
    } }), "fullAt");
  }
  function fullEnd(n) {
    const l = learn(), { parts, total } = L.fullResult(l), line = (k, i) => { const r = parts[i], s = L.itpScore(r.last, k, r.of); return `<tr><td>${SKILL[k].name}</td><td>${r.last} dari ${r.of}</td><td>sekitar ${s.score}</td></tr>`; };
    l.penuh = null; save(); show(shown);
    sheet(`<h2>Hasil simulasi penuh, paket ${n}</h2><p><b>${parts.reduce((sum, r) => sum + r.last, 0)} dari ${parts.reduce((sum, r) => sum + r.of, 0)} benar.</b> Perkiraan skor total sekitar <b>${total}</b> pada skala 310–677.</p><table class="tb"><thead><tr><th>Bagian</th><th>Benar</th><th>Estimasi</th></tr></thead><tbody>${L.SKILLS.map(line).join("")}</tbody></table><p class="note under">Lihat riwayat simulasi di Progres. Estimasi SpeakFlow belum dikalibrasi dengan hasil ujian resmi.</p>`,
      L.SKILLS.map((k, i) => [`Pembahasan ${SKILL[k].name}`, i ? "btn-ghost" : "btn-primary", () => withPack(k, n, (test) => exam.review({ test, all: L.packReview(learn(), test) }))]));
  }
  function vaultRow() {
    const l=learn(), ids=L.PACKS.filter(n => L.reserved(l,n));
    return row({title:"Paket cadangan ujian",text:ids.length ? "Khusus simulasi penuh. Paket "+ids.join(", ")+" tidak muncul dalam latihan per bagian." :
      "Simpan hingga tiga paket yang belum dilatih untuk mengukur kemampuanmu nanti.", act:"vault",label:ids.length ? "Kelola" : "Sisihkan"});
  }
  function vault() {
    const l=learn(), locked=L.PACKS.filter(n => L.reserved(l,n));
    const started=l.penuh?.reserved && l.penuh.step < 3;
    const free=L.PACKS.filter(n=>n!==l.penuh?.n && L.untouched(l,n));
    const room=Math.min(free.length,started?2:3);
    const change = n => {
      L.reservePacks(learn(), n); save(); show(shown);
      toast(n ? "Paket cadangan disimpan untuk simulasi penuh." : "Cadangan yang belum dimulai dibuka untuk latihan.");
    };
    const buttons=Array.from({length:room},(_,i) => [`Sisihkan ${i+1} paket`, i ? "btn-ghost" : "btn-primary", () => change(i+1)]);
    if (locked.some(n => n!==l.penuh?.n)) buttons.push(["Lepas cadangan","btn-ghost",()=>change(0)]);
    sheet(`<h2>Paket cadangan ujian</h2>
      <p>${locked.length ? "Dicadangkan saat ini · "+locked.join(", ")+". " : ""}${started ? "Paket "+l.penuh.n+" tetap terkunci sampai simulasi selesai." : ""}</p>
      <p>${room ? "Pilih jumlah yang ingin disimpan. Diambil dari nomor terbesar yang belum tercatat pernah dibuka. Simulasi penuh otomatis memakai cadangan lebih dulu." : "Tidak ada paket baru yang bisa disisihkan saat ini."}</p>
      <p class="note">Riwayat di profil ini menjadi acuan. Paparan di luar aplikasi atau pada riwayat yang hilang tidak dapat diketahui.</p>`,buttons);
  }
  function fullRow() {
    const p = L.fullNow(learn()), at = learn().fullAt, half = p && p.skill && at && at.left > 0 && at.id === ITP.idOf(p.skill, p.n);
    const first = L.PACKS.find(k => L.reserved(learn(),k));
    return row({ title: "Simulasi penuh", text: !p ? `${first ? "Mulai paket cadangan "+first+". " : ""}140 soal berurutan. Listening 50 soal, Structure 40 soal, lalu Reading 50 soal. Acuan TOEFL ITP Level 1 adalah 115 menit. Di SpeakFlow, durasi Listening mengikuti rekaman dan waktu menjawab.` : p.skill ? `Paket ${p.n}, bagian ${p.step + 1} dari 3: ${SKILL[p.skill].name}, ${half ? "belum selesai" : FULL[p.skill]}.` : `Paket ${p.n} sudah selesai ketiganya.`,
      state: p ? `${p.step} dari 3` : "", act: "full", label: !p ? "Mulai" : p.skill ? "Lanjutkan" : "Lihat hasil" });
  }
  const againPack = (skill, n) => withPack(skill, n, (test) => {
    const groups = L.packWrong(learn(), test);
    if (test.revised) {
      const current = ITP.tests[test.id].groups.flatMap(g => g.qs).find(q => q.id === test.revised);
      if (current) groups.forEach(g => { g.qs = g.qs.map(q => q.id === current.id ? current : q); });
    }
    return practice(skill, groups, `Paket ${n}, soal yang salah`, () => null);
  });
  /** Paket yang sudah dikerjakan bisa dibahas lagi, diulang yang salah saja, atau diulang semuanya. */
  function pack(skill, no) {
    const n = +no;
    if (!L.PACKS.includes(n) || L.reserved(learn(),n)) return vault();
    const r = learn().toefl[ITP.idOf(skill, n)];
    if (!r || (halfPack(skill) || {}).n === n) return startPack(skill, n);
    withPack(skill, n, (test) => {
      const s = L.itpScore(r.last, skill, r.of), all = L.packReview(learn(), test), bad = all.filter((x) => !x.ok).length; const todo = L.qCount(L.packWrong(learn(), test)); // yang sudah dibetulkan tidak ditawarkan lagi
      const same = L.packSame(learn(), test), sure = same && bad === r.of - r.last; // hasil yang sangat lama tidak menyimpan jawaban tiap soal
      sheet(`<h2>${packName(skill, n)}</h2><p>Terakhir <b>${r.last} dari ${r.of}</b> benar. Estimasi SpeakFlow sekitar ${s.score}.${r.n > 1 ? ` Sudah ${r.n} kali dikerjakan, terbaik ${r.best} dari ${r.bestOf || r.of}.` : ""}${sure && bad && bad > todo ? ` ${bad - todo} dari ${bad} soal yang salah sudah kamu betulkan.` : ""}</p>${same ? "" : "<p>Soal paket ini sudah diperbarui sejak kamu mengerjakannya, jadi pembahasan yang lama tidak bisa dibuka lagi.</p>"}`, [
        ...(sure ? [["Lihat pembahasan", "btn-primary", () => exam.review({ test, all })]] : []),
        ...(sure && todo ? [[`Latih ${todo} soal yang salah`, "btn-ghost", () => againPack(skill, n)]] : []),
        ...(skill !== "listen" ? [["Simpan PDF dengan coretanmu", "btn-ghost", () => packPdf(skill, n)]] : []),
        ["Kerjakan ulang", "btn-ghost", () => startPack(skill, n)]
      ]);
    });
  }
  // Soal dari buku milik sendiri, hanya kalau berkasnya ada di laptop
  const books = (skill) => L.BANK[skill].tests.filter((t) => t.book);
  const bookHalf = (t) => { const a = learn()[L.halfOf(t)]; return a && a.id === t.id && a.left > 0 && L.packFits(t, a.v) ? a : null; };
  const unseen = (t, seen = false) => t.groups.map((g) => ({ ...g, qs: g.qs.filter((q) => q.id in learn().ans === seen) })).filter((g) => g.qs.length);
  function bookTest(skill, t) {
    exam[SKILL[skill].test]({ test: t, onFinish: (answers, extra) => { L.saveTest(learn(), t.id, answers, today(), extra); return award({}, 60); } });
  }
  function bookDrill(skill, t, groups = unseen(t)) {
    const list = books(skill), next = list[list.indexOf(t) + 1];
    practice(skill, groups, `Buku ETS, tes ${t.name}`, () => (next && unseen(next).length ? { label: `Lanjut: tes ${next.name}`, act: () => bookDrill(skill, next) } : null));
  }
  function book(skill, id) {
    const t = L.SETS[id], s = L.setStat(learn(), t), half = bookHalf(t), r = learn().toefl[id], bad = unseen(t, true).map((g) => ({ ...g, qs: g.qs.filter((q) => !learn().ans[q.id]) })).filter((g) => g.qs.length), left = s.of - s.seen;
    sheet(`<h2>${esc(t.title)}</h2><p>${skill === "struct" ? "40 soal: 15 pilihan ganda dan 25 error analysis." : "50 soal dari 5 bacaan."}${s.seen ? ` Sudah dijawab ${s.seen} soal, <b>${s.right} benar</b>.` : ""}${r ? ` Simulasi terakhir <b>${r.last} dari ${r.of}</b>.` : ""}</p><p>Latihan langsung dibahas per soal dan boleh berhenti kapan saja. Simulasi memakai waktu ujian, dan pembahasannya di akhir.</p>`, [
      [left === s.of ? "Latihan" : left ? `Lanjut latihan, sisa ${left} soal` : "Ulangi latihan dari awal", "btn-primary", () => bookDrill(skill, t, left ? unseen(t) : t.groups)],
      [half ? `Lanjutkan simulasi, sisa ${clock(half.left)}` : `Simulasi, ${t.minutes} menit`, "btn-ghost", () => bookTest(skill, t)],
      ...(bad.length ? [[`Latih ${L.qCount(bad)} soal yang salah`, "btn-ghost", () => bookDrill(skill, t, bad)]] : []),
      ...(r && L.packSame(learn(), t) ? [["Lihat pembahasan simulasi", "btn-ghost", () => exam.review({ test: t, all: L.packReview(learn(), t) })]] : []),
      ...(s.seen ? [["Simpan PDF dengan coretanmu", "btn-ghost", () => bookPdf(t)]] : [])
    ]);
  }
  /** Yang sudah dijawab saja, supaya kunci soal yang belum dikerjakan tidak ikut terbuka. */
  function bookPdf(t) {
    const groups = unseen(t, true), qs = groups.flatMap((g) => g.qs), ok = Object.fromEntries(qs.map((q) => [q.id, !!learn().ans[q.id]]));
    savePdf(t.skill === "struct" ? exam.structPaper(t.title, `${qs.length} soal.`, qs, {}, ok) : { title: t.title, about: `${qs.length} soal.`, groups: L.prepGroups(groups), ok });
  }
  function bookPart(skill) {
    const list = books(skill);
    if (!list.length) return "";
    const now = list.find((t) => bookHalf(t)) || list.find((t) => { const s = L.setStat(learn(), t); return s.seen && s.seen < s.of; }) || list.find((t) => unseen(t).length);
    const cells = list.map((t) => { const s = L.setStat(learn(), t), text = !s.seen ? "baru" : s.seen < s.of ? `sisa ${s.of - s.seen}` : `${s.right}/${s.of}`; return `<button class="set${t === now ? " next" : ""}" data-act="book:${skill}-${t.id}" aria-label="Buku ETS, tes ${t.name}, ${!s.seen ? "belum dikerjakan" : s.seen < s.of ? `tersisa ${s.of - s.seen} soal` : `benar ${s.right} dari ${s.of}`}"><b>${t.name}</b><span>${text}</span></button>`; }).join("");
    return `<h2>Soal dari buku ETS</h2>
      <p class="note">Soal resmi dari buku latihan ETS milikmu, ${list.length} tes. Hanya ada di laptop ini, tidak di web.</p>
      <ul class="rows"><li class="row tall"><div class="row-t"><h3>Tes ${list[0].name} sampai ${list[list.length - 1].name}</h3><p>${skill === "struct" ? "Setiap tes 40 soal: 15 pilihan ganda dan 25 error analysis." : "Setiap tes 50 soal dari lima bacaan."} Bisa dilatih dengan pembahasan langsung, atau disimulasikan ${list[0].minutes} menit.</p></div><div class="sets">${cells}</div></li></ul>`;
  }
  // PDF untuk belajar ulang
  const savePdf = async (spec) => { try { await exam.pdf.ready(spec); toast(`Tersimpan di folder Download: ${exam.pdf.save(spec)}`); } catch (e) { console.error(e); toast("PDF-nya gagal dibuat. Muat ulang halamannya, lalu coba lagi."); } };
  const packPdf = (skill, n) => withPack(skill, n, (test) => {
    const r = learn().toefl[test.id], all = L.packReview(learn(), test);
    savePdf(exam.packPaper(test, L.packSame(learn(), test) && all.filter((x) => x.ok).length === r.last ? all : null));
  });
  /** id: nomor paket, bacaan soal, atau bacaan santai. */
  function pdf(id) {
    if (/^\d+$/.test(id)) return packPdf("read", +id);
    if (id.startsWith("struct-")) { const k = id.slice(7); return +k ? packPdf("struct", +k) : structPdf(k); }
    if (L.readById[id]) return savePdf({ title: `Bacaan ${L.readById[id].title}`, text: L.readById[id] });
    if (L.SETS[id] && L.SETS[id].book) return bookPdf(L.SETS[id]);
    const g = L.GROUP[id];
    savePdf({ title: `Reading ${g.title}`, about: `${g.qs.length} soal.`, groups: L.prepGroups([g]), ok: Object.fromEntries(g.qs.filter((q) => q.id in learn().ans).map((q) => [q.id, !!learn().ans[q.id]])) });
  }
  const bookList = (skill, inked) => books(skill).filter((t) => L.setStat(learn(), t).seen).map((t) => ({ id: t.id, title: `Buku ETS, tes ${t.name}`, text: `${L.setStat(learn(), t).seen} soal yang sudah dijawab`, at: t.groups.map((g) => learn().seen[g.id] || "").sort().pop(), ink: inked.some((k) => k.startsWith(t.id)) }));
  /** Semua yang sudah dikerjakan di halaman Reading, yang terbaru di atas. */
  function pdfList() {
    const l = learn(), inked = Object.keys(l.coret);
    return [
      ...L.PACKS.filter((n) => l.toefl[ITP.idOf("read", n)]).map((n) => ({ id: n, title: `Simulasi ITP paket ${n}`, text: "50 soal dari 5 bacaan", at: l.toefl[ITP.idOf("read", n)].at, ink: inked.some((k) => k.startsWith(`${ITP.idOf("read", n)}a`)) })),
      ...bookList("read", inked),
      ...L.BANK.read.groups.filter((g) => !g.from && g.qs.every((q) => q.id in l.ans)).map((g) => ({ id: g.id, title: en(g.title), text: `${g.qs.length} soal`, at: l.seen[g.id] || "", ink: inked.includes(g.id) })),
      ...L.READS.filter((t) => l.baca[t.id]).map((t) => ({ id: t.id, title: en(t.title), text: "Bacaan tanpa soal", at: L.dayKey(new Date(l.baca[t.id].at)), ink: inked.includes(t.id) }))
    ].sort((a, b) => b.at.localeCompare(a.at));
  }
  /** Soal structure di luar paket: yang sudah dijawab hari ini, atau semua yang pernah dicoret. */
  const structAsked = (k) => { const l = learn(), all = k === "hari" ? L.drillToday(l, "struct").all : L.BANK.struct.groups; return all.flatMap((g) => g.qs).filter((q) => (k === "hari" ? q.id in l.ans && l.drill.did.includes(q.id.slice(0, q.id.lastIndexOf("."))) : l.coret[q.id] && l.coret[q.id].n === L.inkSize(q))); };
  function structPdf(k) {
    const qs = structAsked(k);
    savePdf(exam.structPaper(k === "hari" ? `Structure TOEFL, ${exam.pdf.long()}` : "Structure, soal yang dicoret", `${qs.length} soal.`, qs, {}, Object.fromEntries(qs.filter((q) => q.id in learn().ans).map((q) => [q.id, !!learn().ans[q.id]]))));
  }
  function structList() {
    const l = learn(), inked = Object.keys(l.coret), now = structAsked("hari"), marked = structAsked("coret");
    return [
      ...(now.length ? [{ id: "struct-hari", title: "Soal harian hari ini", text: `${now.length} soal pilihan ganda`, at: today(), ink: now.some((q) => inked.includes(q.id)) }] : []),
      ...(marked.length ? [{ id: "struct-coret", title: "Semua soal yang kamu coret", text: `${marked.length} soal, di luar paket`, at: "", ink: false }] : []),
      ...[...bookList("struct", inked), ...L.PACKS.filter((n) => l.toefl[ITP.idOf("struct", n)]).map((n) => { const r = l.toefl[ITP.idOf("struct", n)]; return { id: `struct-${n}`, title: `Simulasi ITP paket ${n}`, text: `${r.of} soal`, at: r.at, ink: inked.some((k) => k.startsWith(`${ITP.idOf("struct", n)}a`) || k.startsWith(`${ITP.idOf("struct", n)}b`)) }; })].sort((a, b) => b.at.localeCompare(a.at))
    ];
  }
  function pdfRows(all = pdfList(), none = "Belum ada. Selesaikan satu bacaan dulu, lalu tombol PDF-nya muncul di sini.", unit = "bacaan") {
    const show = (x) => row({ title: x.title, text: `${x.text}${x.ink ? ", ada coretanmu" : ""}.`, state: x.at ? new Date(`${x.at}T00:00`).toLocaleDateString("id-ID", { day: "numeric", month: "short" }) : "", act: `pdf:${x.id}`, label: "Simpan PDF" });
    if (!all.length) return `<p class="muted">${none}</p>`;
    return `<ul class="rows">${all.slice(0, 3).map(show).join("")}</ul>${all.length > 3 ? `<details class="fold"><summary>Yang lebih lama <span>${all.length - 3} ${unit}</span></summary><ul class="rows">${all.slice(3).map(show).join("")}</ul></details>` : ""}`;
  }
  function missed(skill) {
    let n = 0;
    const groups = L.missGroups(learn(), skill).filter((g) => (n += g.qs.length) <= L.DAILY[skill] + g.qs.length - 1);
    practice(skill, groups, "Soal yang pernah salah", () => (L.missCount(learn(), skill) ? { label: "Ulangi yang masih salah", act: () => missed(skill) } : null));
  }

  function focusRead(kind) {
    L.drillToday(learn(), "read");
    const groups = L.focusRead(learn(), kind);
    if (!groups.length) return goTab("reading");
    practice("read", groups, `Latihan ${exam.TYPES[kind].toLowerCase()}`, () => {
      const n = L.qCount(L.focusRead(learn(), kind));
      return n ? { label: `Lanjut ${n} soal baru`, act: () => focusRead(kind) } : null;
    });
  }
  /** Sepuluh soal dari satu jenis, dari tabel ketepatan di Progres. */
  function train(skill, kind) {
    if (skill === "struct") return topic(L.topicOf(kind));
    const name = (skill === "listen" ? exam.KINDS : exam.TYPES)[kind], groups = L.trainKind(learn(), skill, kind);
    if (!groups.length) return toast("Soal jenis ini sudah habis. Sisanya ada di paket 50 soal.");
    practice(skill, groups, `${skill === "read" ? "Latihan ulang" : "Latihan"} ${name.toLowerCase()}`, () => {
      const n = L.qCount(L.trainKind(learn(), skill, kind));
      return n ? { label: skill === "read" ? `Ulangi ${n} soal salah` : "Sepuluh lagi", act: () => train(skill, kind) } : null;
    });
  }

  // ---------- Cadangan kemajuan ----------
  function saveFile() {
    const a = el("a");
    a.href = URL.createObjectURL(new Blob([L.toFile(state)], { type: "application/json" }));
    a.download = `speakflow-kemajuan-${today()}.json`;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    state.fileAt = today();
    save();
    refresh();
    toast(`Tersimpan di folder Download: ${a.download}`);
  }
  function openFile() {
    const pick = el("input");
    pick.type = "file"; pick.accept = ".json,application/json"; pick.hidden = true; pick.id = "kemajuanFile";
    pick.addEventListener("change", async () => {
      const f = pick.files[0];
      pick.remove();
      const data = f && f.size < 2e7 ? L.fromFile(await f.text()) : null;
      if (!data) return toast("Berkas itu bukan kemajuan SpeakFlow. Pilih berkas yang namanya speakflow-kemajuan.");
      const before = Object.keys(learn().ans).length + Object.keys(learn().toefl).length + Object.keys(learn().vocab).length;
      absorb(data);
      save();
      refresh();
      const more = Object.keys(learn().ans).length + Object.keys(learn().toefl).length + Object.keys(learn().vocab).length - before;
      toast(more > 0 ? "Kemajuan dari berkas sudah digabungkan dengan yang ada di sini." : "Isi berkasnya sudah ada semua di sini.");
    });
    document.body.append(pick);
    pick.click();
  }
  /** Diingatkan setelah lima hari belajar, lalu setiap dua minggu. Hanya di web, karena di laptop sudah dicadangkan sendiri. */
  const fileDue = () => Ears.web && Object.values(learn().days).filter((d) => d.xp > 0).length >= 5 && (state.fileAt || "") < L.shift(today(), -14);

  // ---------- Potongan halaman ----------
  /** Satu baris tugas: nama, keterangan, keadaan, tombol. */
  const row = ({ title, text, state: st = "", done = false, act, label, main = false }) => `<li class="row${done ? " done" : ""}"><div class="row-t"><h3>${title}</h3>${text ? `<p>${text}</p>` : ""}</div>${st || done ? `<span class="row-s">${done ? DONE : ""}${st}</span>` : ""}${act ? `<button class="btn ${main ? "btn-primary" : "btn-ghost"}" data-act="${act}">${label}</button>` : ""}</li>`;
  const page = (id, html) => { const p = $(`tab-${id}`); p.innerHTML = html; return p; };
  const wire = (root, map) => on(root, "[data-act]", (b) => { const [k, v] = b.dataset.act.split(":"); map[k](v); });
  const two = (f) => (v) => { const i = v.indexOf("-"); return f(v.slice(0, i), v.slice(i + 1)); };
  const go = { fokus: focusStart, vault, target: scoreTarget, bedahLatih: () => BedahLatih.open({kit:player.kit,learn,save}), bab: two(babOpen), focusRead, para, kosa, place, full, materi, jalur, ujian, cara, hitung, topic, marked, tempo, core, verbs, test: verbTest, review: () => review(), drill, set: two(openSet), sim: two(simulate), tab: goTab, missed, train: two(train), file: (k) => (k === "simpan" ? saveFile() : openFile()), talk: (n) => talkDay(+n), step: (id) => speak.open(id), read: (id) => baca.open(id), pack: two(pack), book: two(book), pdf, hard: () => speak.hard(), deposit: () => speak.deposit(), daily: (more) => speak.daily(more === "lagi"), wrong: () => speak.missed(), basic: () => { const n = L.map(learn(), state.campDone).current; if (n) openNode(n); } };

  const entry = (w) => { const [b, c] = L.v23(w); return `<p class="entry-w" lang="en">${esc(w.en)}</p><p class="entry-f" lang="en">${esc(w.en)}, ${esc(b)}, ${esc(c)}</p><p class="entry-id">${esc(w.id)}</p><p class="entry-x"><span lang="en">${esc(w.ex)}</span><br>${esc(w.exId)}</p><button class="btn btn-ghost" data-say="${esc(`${w.en}. ${w.ex}`)}">${SPEAKER}Dengar</button>`; };
  const nextDay = () => Math.min(30, [...Array(30)].findIndex((_, i) => !state.campDone.includes(i + 1)) + 1 || 30);

  // ---------- Potongan listening, structure, dan reading ----------
  const WHAT = { sinonim: "sinonim", idiom: "idiom", bunyi: "bunyi yang mirip", pendek: "percakapan pendek", panjang: "percakapan panjang", umum: "pengumuman", kuliah: "kuliah singkat" };
  /** Isi soal harian, misalnya: 5 sinonim, 5 idiom, ... */
  function inside(skill, d) {
    const groups = d.done ? d.all : d.left;
    // Soal yang pernah salah dan materi yang ditambah porsinya
    const names = d.more.map((k) => (skill === "listen" ? exam.KINDS : STRUCT.NAMES)[k].toLowerCase()).join(" dan ");
    const tail = `${d.back ? ` ${d.back} soal pernah salah.` : ""}${names ? ` Ditambah untuk yang masih lemah: ${names}.` : ""}`;
    if (skill === "struct") return `Pilihan ganda dari ${STRUCT.TOPICS.length} materi, dicampur seperti di ujian.${tail}`;
    if (skill === "read") return groups.map((g) => `${g.kind === "utuh" ? "Bacaan ITP" : "Bacaan akademik"} bidang ${esc(g.field.toLowerCase())} (${g.qs.length} soal)`).join(", ") + (d.review ? ". Semua soal harian sudah pernah kamu jawab. Ini latihan ulang." : ". Hanya soal yang belum kamu jawab.");
    const n = {};
    groups.forEach((g) => { n[g.kind] = (n[g.kind] || 0) + 1; });
    const rest = groups.filter((g) => !WHAT[g.kind]).length, all = Object.keys(WHAT).filter((k) => n[k]).map((k) => `${n[k]} ${WHAT[k]}`);
    const list = [...all, ...(rest ? [`${rest} model lain`] : [])].join(", ").replace(/, ([^,]*)$/, all.length + !!rest > 2 ? ", dan $1" : " dan $1");
    return tail ? `${list}.${tail}` : list;
  }
  const drillRow = (skill, q, main, title) => {
    const d = L.drillToday(learn(), skill);
    const state = `${q.have} dari ${q.need}`;
    if (skill === "read") {
      const n = L.qCount(d.left);
      if (d.done && !d.extra) {
        const half = halfPack(skill), fresh = L.packsDone(learn(), skill) < L.PACKS.length;
        const no = half ? half.n : L.nextPack(learn(), skill);
        return row({ title, state, done: true, text: "Semua soal Reading harian sudah kamu jawab.",
          act: `pack:read-${no}`, label: half ? `Lanjut paket ${no}` : fresh ? `Mulai paket ${no}` : `Buka hasil paket ${no}` });
      }
      const text = d.review ? "Semua soal harian sudah pernah kamu jawab. Pilih latihan ulang atau buka paket TOEFL." :
        d.done ? `Latihan hari ini selesai. Ada ${d.extra} soal baru untuk latihan tambahan.` : inside(skill, d);
      const label = d.review ? `Ulangi ${n || d.extra} soal` : d.done ? `Tambah ${d.extra} soal` : q.have ? `Lanjut ${n} soal` : `Kerjakan ${n} soal`;
      return row({ title, text, state, done: q.done, act: "drill:read", label, main: main && !d.review });
    }
    return row({ title, text: d.done ? `Paket hari ini selesai. Masih kuat? Ambil ${L.DAILY[skill]} soal lagi.` : inside(skill, d), state, done: q.done, act: `drill:${skill}`, label: d.done ? `Tambah ${L.DAILY[skill]} soal` : q.have && !q.done ? "Lanjut" : `Kerjakan ${L.qCount(d.left)} soal`, main });
  };
  /** Soal error analysis hari ini. */
  function markedRow(title, main = false) {
    const d = L.salahToday(learn());
    return row({ title, text: d.done ? "Sudah selesai. Masih kuat? Ambil sepuluh soal lagi." : "Empat bagian kalimat digarisbawahi, satu di antaranya salah. Jenis yang masih lemah lebih sering keluar.", state: `${d.have} dari ${d.need}`, done: d.done, act: "marked", label: d.done ? "Tambah 10 soal" : d.have ? "Lanjut" : `Kerjakan ${d.left.length} soal`, main });
  }
  const missRow = (skill, title) => { const n = L.missCount(learn(), skill); return n ? row({ title, text: "Keluar lagi sedikit demi sedikit di soal harian. Kalau mau dihabiskan sekarang juga boleh.", state: `${n} soal`, act: `missed:${skill}`, label: "Ulangi" }) : ""; };
  const setBoxes = (skill, p) => { const nx = nextSet(p); return `<div class="sets">${p.sets.map((s, i) => { const r = L.setStat(learn(), s); const now = !r.seen ? "baru" : r.seen < r.of ? `sisa ${r.of - r.seen}` : `${r.right}/${r.of}`; return `<button class="set${s === nx ? " next" : ""}" data-act="set:${skill}-${s.id}" aria-label="${esc(p.title)}, latihan ${i + 1}, ${!r.seen ? "belum dikerjakan" : r.seen < r.of ? `tersisa ${r.of - r.seen} soal` : `benar ${r.right} dari ${r.of}`}"><b>${i + 1}</b><span>${now}</span></button>`; }).join("")}</div>`; };
  const partRows = (skill, only = () => true) => L.BANK[skill].parts.filter(only).map((p) => `<li class="row tall"><div class="row-t"><h3>${esc(p.title)}</h3><p>${esc(p.about)}</p></div>${setBoxes(skill, p)}</li>`).join("");
  /** Latihan per bagian. Di HP setiap bagian dilipat supaya halamannya tidak terlalu panjang. */
  const small = () => matchMedia("(max-width: 560px)").matches, openParts = new Set();
  function parts(skill, only = () => true) {
    if (!small()) return `<ul class="rows">${partRows(skill, only)}</ul>`;
    return `<div class="parts">${L.BANK[skill].parts.filter(only).map((p) => { const id = `${skill}-${p.id}`, n = p.sets.filter((s) => { const r = L.setStat(learn(), s); return r.seen >= r.of; }).length; return `<details class="fold" data-part="${id}"${openParts.has(id) ? " open" : ""}><summary>${esc(p.title)} <span>${n ? `${n} dari ${p.sets.length} selesai` : `${p.sets.length} latihan`}</span></summary><p class="note">${esc(p.about)}</p>${setBoxes(skill, p)}</details>`; }).join("")}</div>`;
  }
  const keepParts = (root) => root.querySelectorAll("[data-part]").forEach((d) => d.addEventListener("toggle", () => { if (d.open) openParts.add(d.dataset.part); else openParts.delete(d.dataset.part); }));
  // ---------- 30 paket ITP ----------
  const clock = (n) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;
  const halfPack = (skill) => { const a = learn()[L.HALF[skill]], w = a && a.left > 0 && ITP.where(a.id); return w && w.skill === skill ? { n: w.n, left: a.left } : null; };
  const PACK_ABOUT = { listen: "50 soal dalam 30 percakapan pendek, 2 percakapan panjang dan 3 kuliah singkat. Sekitar 30 menit di web dengan petunjuk lengkap.", struct: "50 soal, 31 menit: 20 pilihan ganda dan 30 error analysis. Ada stabilo dan pena.", read: "50 soal, 55 menit, dari lima bacaan. Ada nomor baris, stabilo, dan pena." };
  /** Paket 50 soal untuk hari ini: yang belum selesai, atau yang berikutnya. */
  function packRow(skill, { title = "TOEFL lengkap, 50 soal", main = false } = {}) {
    const l = learn(), half = halfPack(skill), n = half ? half.n : L.nextPack(l, skill), id = (k) => ITP.idOf(skill, k);
    if (skill === "read" && !half && L.packsDone(l, skill) === L.PACKS.length) {
      return row({ title, text: `Semua ${L.PACKS.length} paket Reading sudah dikerjakan. Pilih paket untuk melihat hasil atau berlatih ulang.`, done: true, act: `pack:read-${n}`, label: `Buka hasil paket ${n}` });
    }
    if (!half && l.toefl[id(n)] && L.PACKS.some(k => L.reserved(l,k))) {
      return row({title,text:"Semua paket di luar cadangan sudah dilatih. Pilih hasil untuk melihat pembahasan atau mulai simulasi penuh.",done:true,act:`pack:${skill}-${n}`,label:`Hasil paket ${n}`});
    }
    const did = half ? null : L.PACKS.filter((k) => !L.reserved(l,k) && (l.toefl[id(k)] || {}).at === today()).pop(), r = did && l.toefl[id(did)];
    return row({ title, text: half ? `Paket ${n} belum selesai. ${skill === "listen" ? `Sudah sampai soal ${50 - half.left} dari 50.` : `Sisa waktunya ${clock(half.left)}.`}` : did ? `Paket ${did} selesai hari ini. Besok lanjut ke paket ${n}, atau kerjakan sekarang kalau masih kuat.` : `Paket ${n}. ${PACK_ABOUT[skill]}`,
      state: r ? `${r.last} dari ${r.of}` : "", done: !!r, act: `pack:${skill}-${n}`, label: half ? "Lanjutkan" : did ? `Mulai paket ${n}` : l.toefl[id(n)] ? "Buka" : "Kerjakan 50 soal", main: main && !did });
  }
  function packGrid(skill) {
    const l = learn(), half = halfPack(skill), n = half ? half.n : L.nextPack(l, skill), done = L.packsDone(l, skill);
    const cells = L.PACKS.map((k) => { if (L.reserved(l,k)) return `<button class="set fk-held" data-act="vault" aria-label="Paket ${k}, cadangan simulasi penuh"><b>${k}</b><span>ujian</span></button>`; const r = l.toefl[ITP.idOf(skill, k)]; return `<button class="set${k === n ? " next" : ""}" data-act="pack:${skill}-${k}" aria-label="Paket ${k}, ${half && half.n === k ? "belum selesai" : r ? `terakhir benar ${r.last} dari ${r.of}` : "belum dikerjakan"}"><b>${k}</b><span>${half && half.n === k ? (skill === "listen" ? `sisa ${half.left}` : clock(half.left)) : r ? `${r.last}/${r.of}` : "baru"}</span></button>`; }).join("");
    return `<ul class="rows"><li class="row tall"><div class="row-t"><h3>${done ? `${done} dari ${L.PACKS.length} paket selesai` : `Paket 1 sampai ${L.PACKS.length}`}</h3><p>Boleh pilih yang mana saja. Paket yang sudah dikerjakan bisa dibuka lagi untuk melihat pembahasannya.</p></div><div class="sets">${cells}</div></li></ul>`;
  }
  const simRows = (skill) => L.BANK[skill].tests.map((t) => { const r = learn().toefl[t.id]; return row({ title: esc(t.title), text: esc(t.about), state: r ? `${r.last} dari ${r.of}` : "", act: `sim:${skill}-${t.id}`, label: r ? "Ulangi" : "Mulai" }); }).join("");
  const ETS = `<p class="fine">${books("read").length ? "Selain soal dari buku ETS, semua" : "Semua"} soal di sini ditulis sendiri mengikuti susunan yang dijelaskan ETS, jadi bukan soal resmi. TOEFL, TOEFL ITP, dan TOEFL iBT adalah merek dagang ETS. Tanpa kerja sama atau persetujuan ETS.</p>`;

  // ---------- Bacaan santai ----------
  const baca = createBaca({ state, save, kit: player.kit, award, coret: exam.coret, pdf: exam.pdf });
  const readRow = (t, { main = false, next = false } = {}) => {
    const l = learn(), half = l.bacaAt && l.bacaAt.id === t.id, was = !!l.baca[t.id];
    return row({ title: en(t.title), text: `${next ? `${L.LEVELS[t.level]}, ${t.kind.toLowerCase()}` : t.kind}. ${esc(t.about)}`, state: `${t.size} kata`, done: was && !next, act: `read:${t.id}`, label: half ? "Lanjut baca" : was ? "Baca lagi" : "Baca", main });
  };
  const readToday = () => { const n = (learn().days[today()] || {}).baca || 0; return n ? `Bacaan hari ini sudah selesai${n > 1 ? `, bahkan ${n} bacaan` : ""}. Yang berikutnya boleh dibaca besok atau sekarang.` : "Satu bacaan setiap hari, tanpa soal. Verb dan kata yang sulit bergaris bawah, dan artinya muncul kalau ditekan."; };
  const READ_ABOUT = [null, "Kalimatnya pendek, sekitar 150 kata.", "Sekitar 200 kata, dengan lebih banyak verb yang jarang ditemui.", "Sekitar 250 kata, kalimatnya lebih panjang."];
  let openRead = 0; // tingkat yang sedang dibuka daftarnya
  function readFolds() {
    const l = learn();
    return [1, 2, 3].map((n) => { const list = L.READS.filter((t) => t.level === n); const d = list.filter((t) => l.baca[t.id]).length; return `<details class="fold" data-read="${n}"${n === openRead ? " open" : ""}><summary>${L.LEVELS[n]} <span>${d ? `${d} dari ${list.length} dibaca` : `${list.length} bacaan`}</span></summary><p class="note">${READ_ABOUT[n]}</p><ul class="rows">${list.map((t) => readRow(t)).join("")}</ul></details>`; }).join("");
  }

  // ---------- Hari ini ----------
  const COUNT = ["Satu", "Dua", "Tiga", "Empat", "Lima", "Enam"];
  function renderToday() {
    const l = learn();
    const v = L.vocabToday(l);
    const q = Object.fromEntries(L.quests(l).map((x) => [x.kind, x]));
    const due = L.dueWords(l).length;
    const fixes = L.pendingFixes(l, state.fixes).length;
    const day = nextDay();
    const talkNow = nextPart(); // bagian berikutnya di kelas Speaking
    const cut = L.salahToday(l), tasks = [q.verb, q.listening, q.structure, cut, q.reading, q.speaking].filter(Boolean), todo = tasks.filter((x) => !x.done), first = todo[0]; // sama dengan baris yang tampil
    const cur = L.map(l, state.campDone).current;
    const fresh = !Object.keys(l.words).length && !Object.keys(l.ans).length;
    const show = v.next[0] || v.list[0];
    const completed = tasks.length - todo.length;
    const root = page("today", `<div class="two"><div>
      ${state.greeted ? "" : `<form id="hello" class="hello"><h2>Baru pertama ke sini?</h2><p>Setiap hari ada verb baru, 20 soal listening, 20 soal structure, dan 15 soal reading seperti TOEFL, 20 soal speaking, dan paket TOEFL lengkap 50 soal. Gratis dan tanpa daftar. Kemajuanmu disimpan di browser ini saja.</p>
        <label for="helloName">Alex memanggilmu siapa?</label><div class="hello-row"><input id="helloName" class="text-input" maxlength="20" autocomplete="given-name" placeholder="Nama panggilan" /><button class="btn btn-ghost">Simpan</button><button type="button" id="helloSkip" class="link-btn">Lewati</button></div></form>`}
      <div class="today-title">
        <h1>${new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" })}</h1>
        <label class="today-progress">${completed} dari ${tasks.length} tugas selesai
          <progress value="${completed}" max="${tasks.length}"></progress>
        </label>
      </div>
      <p class="lead">${!first ? "Semua tugas hari ini sudah beres. Sisanya bebas, atau istirahat." : fresh ? `Setiap hari ada ${COUNT[tasks.length - 1].toLowerCase()} tugas. Kerjakan dari atas, dan boleh dicicil.` : `${COUNT[todo.length - 1]} tugas lagi untuk hari ini.`}</p>
      <ul class="rows">
        ${q.verb ? row({ title: "Verb", text: v.next.length ? `Berikutnya: ${v.next.map((w) => en(w.en)).join(", ")}` : "Semua verb hari ini sudah dipelajari. Uji semuanya supaya lebih melekat.", state: `${v.learned} dari ${v.list.length}`, done: v.done, act: v.next.length ? "verbs" : "test", label: v.next.length ? `Pelajari ${v.next.length} verb` : "Uji semua", main: first === q.verb }) : ""}
        ${drillRow("listen", q.listening, first === q.listening, "Listening")}
        ${drillRow("struct", q.structure, first === q.structure, "Structure")}
        ${markedRow("Structure, error analysis", first === cut)}
        ${drillRow("read", q.reading, first === q.reading, "Reading")}
        ${speakRow(q.speaking, first === q.speaking, "Speaking")}
      </ul>
      ${fresh || L.placeNow(l) ? `<h2>Belum tahu mulai dari mana?</h2><ul class="rows">${placeRow()}</ul>` : ""}
      <h2>Kelas speaking</h2>
      <ul class="rows">
        ${row({ title: `Kelas ${talkNow ? talkNow.day : day}`, text: talkNow ? partTitle(talkNow) : `Ngobrol dengan Alex: ${esc(CAMP_DAYS[day - 1].t)}`, act: talkNow ? partAct(talkNow) : `talk:${day}`, label: talkNow && talkNow.part !== "alex" ? "Mulai" : "Ngobrol", main: !first })}
      </ul>
      <h2>TOEFL lengkap hari ini</h2>
      <p class="note">Pilih satu bagian untuk berlatih atau mulai simulasi penuh dengan 50 soal Listening, 40 Structure dan 50 Reading.</p>
      <ul class="rows">${fullRow()}${vaultRow()}${L.SKILLS.map((k) => packRow(k, { title: SKILL[k].name })).join("")}</ul>
      <h2>Bacaan hari ini</h2>
      <p class="note">${readToday()}</p>
      <ul class="rows">${readRow(L.nextRead(l), { next: true })}</ul>
      <h2>Supaya tidak lupa</h2>
      <ul class="rows">
        ${row({ title: "Ulangan", text: due || fixes ? "Kata yang waktunya diulang dan kalimat yang pernah salah." : Object.keys(l.words).length ? "Belum ada yang perlu diulang. Kata baru muncul di sini setelah beberapa jam." : "Kata yang sudah kamu pelajari akan diulang di sini.", state: due ? `${due} kata` : "", act: due || fixes ? "review" : "", label: "Ulangi" })}
        ${missRow("listen", "Listening yang pernah salah")}${missRow("struct", "Structure yang pernah salah")}${missRow("read", "Reading yang pernah salah")}
        ${fileDue() ? row({ title: "Cadangan kemajuan", text: `${state.fileAt ? "Sudah lebih dari dua minggu sejak terakhir disimpan" : "Kemajuanmu baru ada di browser ini"}. Simpan jadi berkas supaya tidak hilang.`, act: "file:simpan", label: "Simpan" }) : ""}
        ${cur ? row({ title: "Pelajaran dasar", text: `Kalau masih pemula, mulai dari sini. ${Object.keys(l.done).length ? "Lanjut" : "Pertama"}: ${esc(cur.title)}`, act: "basic", label: Object.keys(l.done).length ? "Lanjut" : "Mulai" }) : ""}
      </ul></div>
      ${show ? `<aside class="entry" aria-label="Verb berikutnya">${entry(show)}</aside>` : ""}</div>`);
    wire(root, go);
    on(root, "[data-say]", (b) => player.say(b.dataset.say));
    if (!state.greeted) {
      const done = () => { state.greeted = true; save(); renderToday(); $("tab-today").querySelector("h1").scrollIntoView({ block: "center" }); };
      $("hello").addEventListener("submit", (e) => {
        e.preventDefault();
        const nm = cleanName($("helloName").value);
        if (!nm) { toast("Tulis nama panggilanmu, atau tekan Lewati."); return $("helloName").focus(); }
        state.userName = nm;
        done();
        toast(`Salam kenal, ${nm}.`);
      });
      $("helloSkip").addEventListener("click", done);
    }
  }
  const cleanName = (t) => t.replace(/[^\p{L}' -]/gu, "").replace(/\s+/g, " ").trim().slice(0, 20);

  // ---------- Speaking ----------
  // ---------- Speaking ----------
  const PART = { ucap: "Pengucapan", ungkapan: "Ungkapan", bicara: "Bicara", alex: "Ngobrol dengan Alex" };
  /** [jenis, nama kelompok, cara latihannya] */
  const WAYS = [
    ["gambar", "Ceritakan gambar", "Jawab empat pertanyaan, lalu ceritakan gambarnya 45 detik."],
    ["cerita", "Dengar, jawab, ceritakan ulang", "Dengar tanpa teks, jawab enam pertanyaan cepat, beri pendapat, lalu ceritakan ulang dengan empat kata kunci."],
    ["tebak", "Tebak kata", "Jelaskan kata rahasia tanpa menyebut dua kata terlarang."],
    ["misi", "Misi main peran", "Selesaikan tugasnya bersama Alex sambil memakai minimal tiga ungkapan. Koreksi keluar di akhir."],
    ["are", "Jawaban, alasan, contoh", "Jawab 45 detik sampai tiga lampunya menyala."],
    ["kartu", "Kartu kocok", "Kocok satu topik, bersiap 10 detik, lalu bicara 60 sampai 90 detik."],
    ["masalah", "Cari solusi", "Sebutkan masalahnya, beri dua jalan keluar, lalu pilih satu."],
    ["debat", "Debat dengan Alex", "Alex mengambil pihak lawan. Balas dengan sopan."],
    ["pidato", "Pidato 2 menit", "Pilih pembuka, isi, dan penutup, lalu berpidato."],
    ["wawancara", "Wawancara kerja", "Delapan pertanyaan dari Maya, dinilai di akhir."],
    ["toefl", "Simulasi TOEFL iBT", "Format 2026: mengulang 7 kalimat, lalu 4 pertanyaan wawancara."],
    ["tes", "Tes lisan tiga pos", "Tatap muka, kartu pertanyaan, dan kartu pidato, dengan lima nilai."]
  ];
  const STAGE_HOW = [
    "Satu bunyi per latihan: posisi mulut, telinga, pasangan kata, lalu kalimat. Di ujungnya ada tongue twister tiga tempo dan menirukan emosi.",
    "Enam ungkapan, empat situasi, satu dialog, latihan cepat 4 detik, lalu kalimat buatanmu sendiri.",
    "", "Bahasa Indonesia boleh dipakai saat macet: 30 persen Inggris di awal, lalu 60, sampai 100 persen.", "", ""
  ];
  const EXTRA = {
    1: [["Tiru kalimat bebas", "Pilih tema, dengar, lalu tirukan. Kalimatmu sendiri juga bisa.", "tab:shadowing"]],
    2: [["Kalimat dasar", "Kalimat wajib untuk pemula, lengkap dengan cara bacanya.", "tab:basics"]],
    4: [["Ngobrol 30 hari", "Satu topik per hari dengan Alex, dari kenalan sampai wawancara.", "tab:aichat"], ["Obrolan harian", "Delapan situasi: kenalan, pesan kopi, belanja, sampai wawancara kerja.", "tab:daily"]],
    5: [["Bicara spontan dan daftar frasa", "Topik acak 30 detik sampai 2 menit tanpa susunan, dan frasa per situasi.", "tab:extra"]]
  };
  const METHODS = [];
  const speak = createSpeak({ state, save, esc, toast, kit: player.kit, name, award, mission, follow });
  let classDay = 0;  // kelas yang dipilih sendiri, 0 berarti yang sedang berjalan
  let openStage = 0;
  const running = () => SpeakCore.currentClass(learn(), state.campDone);
  const theClass = () => SpeakCore.classOf(learn(), classDay || running() || 30, state.campDone);
  /** Bagian pertama yang belum selesai di kelas yang sedang berjalan. */
  function nextPart() { const d = running(); return d ? { ...SpeakCore.classOf(learn(), d, state.campDone).next, day: d } : null; }
  const partTitle = (r) => `${PART[r.part]}: ${esc(r.part === "alex" ? CAMP_DAYS[r.day - 1].t : r.title)}`;
  const partAct = (r) => (r.part === "alex" ? `talk:${r.day}` : `step:${r.id}`);
  function partText(r) {
    const x = SpeakCore.byId(r.id);
    return esc(r.part === "ucap" ? x.trap : r.part === "ungkapan" ? x.about : r.part === "alex" ? CAMP_DAYS[r.day - 1].goal : (WAYS.find(([k]) => k === x.kind) || [])[2] || "");
  }
  /** Setelah satu latihan selesai: bagian berikutnya di kelas yang sama. */
  function follow(id) {
    const has = (d) => SpeakCore.classOf(learn(), d, state.campDone).rows.some((r) => r.id === id);
    const day = [classDay, running(), ...Array.from({ length: 30 }, (_, i) => i + 1)].find((d) => d && has(d));
    if (!day) return null;
    const r = SpeakCore.classOf(learn(), day, state.campDone).next;
    if (!r) return { note: `Kelas ${day} selesai.` };
    return { label: `Lanjut: ${PART[r.part].toLowerCase()}`, act: () => (r.part === "alex" ? talkDay(day) : speak.open(r.id)) };
  }
  const num = (n) => String(n).replace(".", ",");
  function lastReport() {
    const r = learn().speak.reports.slice(-1)[0];
    if (!r) return "";
    const weak = r.list.filter((x) => x.score).sort((a, b) => a.score - b.score)[0];
    return row({ title: "Rapor terakhir", text: `${esc(r.title)}: ${num(r.avg)} dari 5, ${esc(r.level.toLowerCase())}.${weak && weak.score < 5 ? ` Yang paling perlu dilatih: ${esc(weak.name.toLowerCase())}.` : ""}`, act: "tab:progress", label: "Lihat semua" });
  }
  /** 20 soal speaking hari ini: membuat kalimat sendiri, dan yang pernah salah keluar lagi. */
  function speakRow(q, main, title = `${L.DAILY.speak} soal harian`) {
    const d = learn().speak.daily, now = d && d.date === today() ? d : null, half = now && now.at > 0 && now.at < now.list.length, over = now && now.at >= now.list.length;
    const set = now || SpeakCore.H.SETS.find((s) => s.n === SpeakCore.nextDaily(learn()));
    return row({ title, text: over ? `Paket ${now.n} selesai: ${now.res.filter((r) => r === 2).length} dari ${now.list.length} langsung benar. Masih kuat? Ambil ${L.DAILY.speak} soal lagi.` : `${esc(set.title)}. Polanya: ${esc(set.point)}.`,
      state: `${q.have} dari ${q.need}`, done: q.done, act: over ? "daily:lagi" : "daily", label: over ? `Tambah ${L.DAILY.speak} soal` : half ? "Lanjut" : `Kerjakan ${L.DAILY.speak} soal`, main });
  }
  const wrongRow = (title) => { const n = SpeakCore.missed(learn(), state.fixes).length; return n ? row({ title, text: "Ucapkan yang benar. Setelah dua kali benar, kalimatnya hilang dari daftar ini.", state: `${n} kalimat`, act: "wrong", label: "Ulangi" }) : ""; };
  function renderSpeaking() {
    const q = L.quests(learn()).find((x) => x.kind === "speaking");
    const l = learn(), c = theClass(), done = (x) => SpeakCore.stepDone(l, x.id);
    const hard = Object.keys(l.speak.hard).length, learned = L.vocabToday(l).list.filter((w) => l.vocab[w.en]).length;
    const list = (items) => `<div class="themes">${items.map((x) => `<button data-act="step:${x.id}"><span>${esc(x.title)}</span><em>${done(x) ? "selesai" : ""}</em></button>`).join("")}</div>`;
    const stage = (s) => {
      const groups = WAYS.map(([k, t, how]) => [t, how, s.items.filter((x) => x.kind === k)]).filter(([, , items]) => items.length);
      return `<details class="fold" data-stage="${s.stage}"${s.stage === openStage ? " open" : ""}><summary>Tahap ${s.stage}. ${esc(s.title)} <span>${s.done ? `${s.done} dari ${s.of}` : `${s.of} latihan`}</span></summary>
        ${STAGE_HOW[s.stage - 1] ? `<p class="note">${STAGE_HOW[s.stage - 1]}</p>` : ""}
        ${groups.length ? groups.map(([t, how, items]) => `<div class="sp-group"><h3>${t}</h3><p class="note">${how}</p>${list(items)}</div>`).join("") : `<div class="sp-group">${list(s.items)}</div>`}
        ${EXTRA[s.stage] ? `<ul class="rows">${EXTRA[s.stage].map(([title, text, act]) => row({ title, text, act, label: "Buka" })).join("")}</ul>` : ""}</details>`;
    };
    const root = page("speaking", `<h1>Speaking</h1><p class="lead">Setiap hari ada dua latihan: ${L.DAILY.speak} soal membuat kalimat sendiri dengan koreksi langsung, lalu satu kelas berisi empat bagian.</p>
      ${Ears.web ? '<ul class="rows" id="spEar"></ul>' : ""}
      <h2>Latihan hari ini</h2>
      <ul class="rows">${speakRow(q, !q.done)}${wrongRow("Kalimat yang pernah salah")}</ul>
      <p class="note under">Kamu menerjemahkan, menjawab, bertanya, dan membuat kalimat sendiri. Begitu selesai bicara, kesalahannya langsung ditunjukkan, lalu kamu mengucapkan yang benar. Besok yang salah keluar lagi.</p>
      <div class="head"><h2>Kelas ${c.day} dari 30</h2><label class="pick">Pilih kelas <select id="spClass" class="select-input">${Array.from({ length: 30 }, (_, i) => { const n = SpeakCore.classOf(l, i + 1, state.campDone).done; return `<option value="${i + 1}"${i + 1 === c.day ? " selected" : ""}>Kelas ${i + 1}${n === 4 ? ", selesai" : n ? `, ${n} dari 4` : ""}</option>`; }).join("")}</select></label></div>
      <ul class="rows">${c.rows.map((r) => row({ title: partTitle(r), text: partText({ ...r, day: c.day }), done: r.done, act: partAct({ ...r, day: c.day }), label: r.done ? "Ulangi" : r.part === "alex" ? "Ngobrol" : "Mulai", main: q.done && r === c.next })).join("")}</ul>
      ${c.next ? "" : `<p class="note under">Kelas ${c.day} sudah selesai.</p>`}
      <h2>Latihan cepat</h2>
      <ul class="rows">
        ${row({ title: "Setor kosakata", text: learned ? "Pakai verb yang kamu pelajari hari ini di kalimatmu sendiri." : "Pelajari verb hari ini dulu, lalu pakai di kalimatmu sendiri.", state: learned ? `${learned} verb` : "", act: learned ? "deposit" : "verbs", label: learned ? "Setor" : "Pelajari" })}
        ${hard ? row({ title: "Kata yang belum jelas", text: `${Object.keys(l.speak.hard).slice(-4).map(en).join(", ")}${hard > 4 ? ", dan lainnya" : ""}`, state: `${hard} kata`, act: "hard", label: "Latih" }) : ""}
        ${lastReport()}
      </ul>
      <h2>Semua latihan</h2>
      <p class="note">Boleh dibuka bebas, tidak harus urut.</p>
      ${SpeakCore.stageCount(l).map(stage).join("")}
      ${Ears.web ? "" : `<details class="fold"><summary>Cara latihan dari 8 kursus Pare</summary><table class="tb sp-from"><tbody>${METHODS.map(([k, t, w]) => `<tr><td>${k}</td><td>${t}</td><td class="muted">${w}</td></tr>`).join("")}</tbody></table><p class="note under">Dirangkum dari catatan silabus yang kamu kirim. SpeakFlow tidak berhubungan dengan kursus-kursus itu.</p></details>`}`);
    wire(root, go);
    if (Ears.web) { renderEar(); Ears.warm(); }
    $("spClass").addEventListener("change", (e) => { classDay = +e.target.value === running() ? 0 : +e.target.value; renderSpeaking(); $("spClass").focus(); });
    root.querySelectorAll("[data-stage]").forEach((d) => d.addEventListener("toggle", () => { if (d.open) openStage = +d.dataset.stage; else if (openStage === +d.dataset.stage) openStage = 0; }));
  }

  /** Di web: pengenal suara mana yang dipakai. Baris ini hanya muncul kalau ada yang perlu disiapkan, sedang diunduh, atau ada yang lebih teliti. */
  function renderEar() {
    const e = Ears.ear(), box = $("spEar"), pct = Math.floor(e.part * 100);
    if (!box) return;
    const r = !e.kind ? null
      : e.fetching ? { title: `Mengunduh pengenal suara yang teliti, ${pct}%`, text: `${e.kept ? "Latihan bicara tetap bisa dipakai sambil menunggu. " : ""}Jangan tutup tab ini. Kalau internet putus, unduhannya lanjut sendiri.`, act: "ear:jeda", label: "Jeda" }
      : pct > 0 ? { title: `Pengenal suara yang teliti sudah terunduh ${pct}%`, text: "Tinggal dilanjutkan, tidak mengulang dari awal.", act: "ear:unduh", label: "Lanjutkan", main: !e.kept }
      : e.loading ? { title: "Pengenal suara sedang dinyalakan", text: "Kira-kira setengah menit. Kamu sudah boleh mulai latihan." }
      : !e.kept ? { title: "Siapkan pengenal suara", text: e.kind === "teliti" ? `Supaya ucapanmu ditulis dengan tepat dan tiap katanya dinilai. Diunduh sekali saja, ${e.mb} MB.` : `Supaya ucapanmu bisa ditulis. Diunduh sekali saja, ${e.mb} MB.`, act: "ear:unduh", label: "Siapkan", main: true }
      : e.better ? { title: "Nilai untuk tiap kata", text: `Pengenal suara yang sekarang hanya menulis ucapanmu. Yang teliti juga menilai kejelasan tiap kata, dan lebih paham logat Indonesia. Diunduh sekali saja, ${e.mb} MB.`, act: "ear:unduh", label: "Pasang" } : null;
    const same = r ? `${r.act} ${r.text}` : "";
    if (box.dataset.now === same && r) { box.querySelector("h3").textContent = r.title; return; } // hanya angkanya yang berubah
    box.dataset.now = same;
    box.innerHTML = r ? row(r) : "";
    box.classList.toggle("hidden", !r);
    on(box, "[data-act]", (b) => (b.dataset.act === "ear:jeda" ? Ears.pause() : Ears.offer(true)));
  }

  // ---------- Listening ----------
  const LV = ["", "mudah", "sedang", "sulit"];
  const heardSents = () => { const l = learn(); const open = L.LESSONS.filter((x) => l.done[x.id]); return (open.length >= 2 ? open : L.LESSONS.slice(0, 4)).flatMap((x) => x.sents); };
  function renderListen() {
    const l = learn();
    const q = L.quests(l).find((x) => x.kind === "listening");
    const root = page("listening", `<h1>Listening</h1><p class="lead">Setiap hari ada dua latihan: ${L.DAILY.listen} soal pendek dengan pembahasan langsung, lalu satu paket TOEFL lengkap berisi 50 soal.</p>
      <h2>Latihan hari ini</h2>
      <ul class="rows">${drillRow("listen", q, !q.done, `${L.DAILY.listen} soal harian`)}${packRow("listen", { main: q.done })}${missRow("listen", "Soal yang pernah salah")}</ul>
      <p class="note under">Soal harian berbentuk Part A: dua orang berbicara, lalu narator bertanya. Rekamannya diputar sekali, seperti di ujian, dan boleh diputar lagi setelah dijawab. Paket lengkap berisi Part A, B, dan C, dan pembahasannya muncul di akhir.</p>
      <h2>TOEFL lengkap, ${L.PACKS.length} paket</h2>
      <p class="note">Kalau dikerjakan satu paket sehari, cukup untuk sebulan.</p>
      ${packGrid("listen")}
      <h2>Latihan per model soal</h2>
      <p class="note">Pilih yang masih lemah. Di sini rekaman boleh diputar berkali-kali, dan pertanyaannya tertulis.</p>
      ${parts("listen", (p) => p.model)}
      <h2>Latihan per bagian</h2>
      <p class="note">Untuk mengulang satu bagian ujian. Rekaman boleh diputar lagi. Setelah menjawab, ada pembahasan, teks, dan artinya.</p>
      ${parts("listen", (p) => !p.model)}
      <h2>Pemanasan telinga</h2>
      <p class="note">Lebih ringan, cocok kalau soal di atas masih terlalu cepat.</p>
      <ul class="rows">
        ${row({ title: "Dikte", text: "Dengar kalimat pendek, lalu tulis.", act: "dikte", label: "Mulai" })}
        ${row({ title: "Angka, jam, dan harga", text: `Bedakan ${en("thirteen")} dan ${en("thirty")}, lalu tangkap jam dan harga.`, act: "angka", label: "Mulai" })}
        ${row({ title: "Dengar santai", text: "Kalimat diputar normal, pelan, lalu normal lagi. Kamu tinggal menirukan.", act: "santai", label: "Putar" })}
      </ul>
      <details class="fold"><summary>Cerita pendek <span>${L.STORIES.filter((s) => l.stories[s.id]).length} dari ${L.STORIES.length} selesai</span></summary><ul class="rows">${L.STORIES.map((s) => row({ title: esc(s.title), text: esc(s.about), state: LV[s.level], done: !!l.stories[s.id], act: `story:${s.id}`, label: "Dengar" })).join("")}</ul></details>
      <details class="fold"><summary>Tebak kata yang terdengar <span>${SOUND_PAIRS.length} pasangan bunyi</span></summary><ul class="rows">${SOUND_PAIRS.map((g) => row({ title: en(g.title), text: `${esc(g.tip)}<br>${g.pairs.slice(0, 2).map((p) => `<button class="link-btn" lang="en" data-say="${esc(p[0])}">${esc(p[0])}</button> <button class="link-btn" lang="en" data-say="${esc(p[2])}">${esc(p[2])}</button>`).join(" ")}`, state: l.pairs[g.id] ? `${l.pairs[g.id]} dari 10` : "", act: `pair:${g.id}`, label: "Mulai" })).join("")}</ul></details>
      <details class="fold"><summary>Simulasi TOEFL iBT <span>bukan ITP</span></summary><p class="note">Ujian iBT berbeda dari ITP. Di iBT ada soal memilih balasan untuk satu kalimat, dan di ITP tidak ada. Lewati bagian ini kalau targetmu ITP.</p><ul class="rows">${simRows("listen")}</ul></details>
      ${Ears.web ? "" : `<details class="fold" id="aiFold"><summary>Cerita buatan Alex <span>pilih topikmu sendiri</span></summary><p class="note" id="aiNote"></p>
        <form id="aiForm" class="ai-form"><input id="aiTopic" class="text-input" maxlength="80" placeholder="Topiknya apa? Misalnya: main futsal" aria-label="Topik cerita" /><button class="btn btn-primary" id="aiMake">Buatkan cerita</button></form>
        <ul id="aiList" class="rows"></ul></details>`}
      ${ETS}`);
    const light = (items, base, title) => player.start({ mode: "listen", items, onFinish: (r) => ({ ...award(r, base), title }) });
    wire(root, {
      ...go,
      story: (id) => story(L.STORIES.find((s) => s.id === id)),
      pair: (id) => { const g = SOUND_PAIRS.find((x) => x.id === id); player.start({ mode: "listen", again: false, items: L.makePairs(g), onFinish: (r) => { l.pairs[g.id] = Math.max(l.pairs[g.id] || 0, r.first); return { ...award(r, 20), title: "Bunyi yang mirip", text: g.tip }; } }); },
      dikte: () => light(L.makeDictation(heardSents(), opts()), 25, "Dikte selesai"),
      angka: () => player.start({ mode: "listen", again: false, items: L.makeNumbers({ few: !!Ears.web }), onFinish: (r) => ({ ...award(r, 25), title: "Angka, jam, dan harga" }) }),
      santai: () => player.relax(L.shuffle(heardSents()).slice(0, 12).map((s, i) => ({ en: L.fill(s.en, name()), id: L.fill(s.id, name()), voice: i % 2 ? "f" : "m" })), { onFinish: (r) => ({ ...award({ ...r, perfect: false }, r.seconds > 60 ? 15 : 0), title: "Selesai mendengar" }) })
    });
    on(root, "[data-say]", (b) => player.say(b.dataset.say, { voice: "f" }));
    keepParts(root);
    if (Ears.web) return;
    $("aiForm").addEventListener("submit", (e) => { e.preventDefault(); aiStory($("aiTopic").value.trim()); });
    $("aiFold").open = making || aiOpen;
    $("aiFold").addEventListener("toggle", (e) => { aiOpen = e.target.open; });
    renderAi();
  }

  // ---------- Structure ----------
  const tips = (list) => `<dl>${list.map(([n, ex, tip]) => `<div><dt>${esc(n)}</dt><dd><span lang="en">${esc(ex).replace("___", '<span class="gap" role="img" aria-label="titik-titik">......</span>').replace(/\[(.+?)\]/, "<u>$1</u>")}</span><br>${tip.replace(/<i>/g, '<i lang="en">')}</dd></div>`).join("")}</dl>`;
  /** Belajar satu materi sampai dikuasai, ditambah dua latihan dasar. */
  function topicPart() {
    const l = learn(), all = L.TOPIC_IDS.map((id) => L.mastery(l, id)), by = Object.fromEntries(all.map((m) => [m.id, m])), nx = L.nextTopic(l), T = L.TEMPO, seen = Object.keys(l.inti).length;
    const line = (id) => { const m = by[id], rate = m.of >= 5 ? Math.round((100 * m.right) / m.of) : null; return row({ title: esc(topicName(id)), text: `${topicState(m)}${rate === null ? "" : `<span class="mt" aria-hidden="true"><i style="width:${rate}%"></i></span>`}`, state: rate === null ? "" : `${rate}%`, done: m.state === "kuasai", act: `topic:${id}`, label: "Latih" }); };
    return `<h2>Kuasai per materi</h2>
      <p class="note">Penjelasan singkat, lalu sepuluh soal. Kalau salah, langsung ada soal baru tentang hal yang sama. Dikuasai artinya ${L.MASTER.need} dari ${L.MASTER.of} soal baru terakhir benar dan tidak ada yang menunggu diulang.</p>
      <ul class="rows">
        ${nx ? row({ title: `Sekarang: ${esc(topicName(nx.id))}`, text: `${topicState(nx)[0].toUpperCase()}${topicState(nx).slice(1)}. ${nx.rate < 0.7 ? "Ini yang paling sering salah." : "Dipilih menurut urutan dari dasar."}`, act: `topic:${nx.id}`, label: "Latih 10 soal" }) : row({ title: "Semua materi sudah dikuasai", text: "Lanjutkan soal harian dan paket TOEFL supaya tetap lancar.", done: true })}
        ${row({ title: "Baca materi dulu", text: "Semua materi dijelaskan per pola: aturan, cara mengenali, contoh dengan artinya, dan soal pendek. Ada juga kamus istilah.", state: `${L.TOPIC_IDS.length} materi`, act: "materi", label: "Buka materi" })}
        ${row({ title: "Cari subjek dan verb", text: "Ketuk subjek inti dan verb utama di kalimat yang panjang. Hampir semua soal Structure dimulai dari sini.", state: seen ? `${seen} dari ${L.INTI.length}` : "", act: "core", label: "Kerjakan 10 kalimat" })}
        ${row({ title: "Latihan cepat", text: l.tempo >= T.seconds.length ? "Semua tingkat sudah lulus. Ulangi supaya tetap cepat." : `Sepuluh soal campuran, ${T.seconds[l.tempo]} detik per soal. Kalau ${T.need} benar, waktunya dipersingkat. Di ujian jatahnya 37 detik.`, state: l.tempo ? `${l.tempo} dari ${T.seconds.length} tingkat` : "", done: l.tempo >= T.seconds.length, act: "tempo", label: "Mulai" })}
      </ul>
      <details class="fold" id="topicAll"><summary>Semua materi <span>${all.filter((m) => m.state === "kuasai").length} dari ${all.length} dikuasai</span></summary><p class="note">Persennya dihitung dari 20 jawaban terakhir di tiap materi, dan muncul sesudah lima soal. Garis kecil menandai batas dikuasai, 85%.</p>${STRUCT.MATERI.map(([name, ids]) => `<h3 class="topic-h">${name}</h3><ul class="rows pair">${ids.map(line).join("")}</ul>`).join("")}</details>`;
  }
  /** Jalur per pola: yang berikutnya, cara mengerjakan, lalu semua bab. */
  function pathPart() {
    const l = learn(), all = L.jalur(l), nx = L.jalurNext(l), steps = all.flatMap((b) => b.langkah), seen = Object.keys(l.hitung).length, start = !steps.some((x) => x.tried);
    const now = !nx ? row({ title: "Semua bab sudah lulus", text: "Lanjutkan soal harian dan paket TOEFL supaya tetap lancar.", done: true })
      : nx.langkah ? row({ title: `Bab ${nx.bab.id}, langkah ${nx.langkah.no}: ${esc(nx.langkah.title)}`, text: `${nx.langkah.state === "baru" ? "Baca rumus dan contoh, lalu kerjakan latihan yang berkaitan" : `${stepText(nx.langkah)[0].toUpperCase()}${stepText(nx.langkah).slice(1)}`}.`, act: `jalur:${nx.langkah.id}`, label: start ? "Mulai" : "Lanjutkan", main: !start || !!seen })
        : row({ title: `Ujian bab ${nx.bab.id}: ${esc(nx.bab.title)}`, text: `Sepuluh soal, semua pola di bab ini dicampur. Lulus kalau ${L.LULUS}% benar.`, act: `ujian:${nx.bab.id}`, label: "Mulai ujian", main: true });
    const bab = (b) => `<details class="fold bab" data-bab="${b.id}"${nx && nx.bab.id === b.id ? " open" : ""}><summary>${b.id}. ${esc(b.title)} <span>${b.lulus ? `lulus, ${b.best}%` : `${b.done} dari ${b.langkah.length}`}</span></summary><p class="note">${esc(b.goal)}</p><ul class="rows">${b.langkah.map((x) => row({ title: esc(x.title), text: stepText(x), done: x.state === "beres", act: `jalur:${x.id}`, label: x.state === "baru" ? "Mulai" : "Latih" })).join("")}${row({ title: `Ujian bab ${b.id}`, text: b.best === null ? "Sepuluh soal campuran dari bab ini" : `Nilai terbaik ${b.best}%`, done: b.lulus, act: `ujian:${b.id}`, label: "Mulai" })}</ul></details>`;
    return `<h2>Belajar per pola, berurutan</h2>
      <p class="note">${all.length} bab, ${steps.length} langkah. Setiap langkah membahas satu pola atau beberapa pola yang berkaitan. Baca rumus dan contoh, lalu berlatih. Ujian bab mencampur pola dari beberapa langkah.</p>
      <ul class="rows">${start ? "" : now}
        ${row({ title: "Hitung, posisi, pola, makna", text: "Empat langkah untuk setiap soal: apa yang dihitung sebagai verb dan conjunction, lalu apa yang dicari.", act: "cara", label: "Baca", main: start && !seen })}
        ${row({ title: "Latihan menghitung", text: "Ketuk semua verb dan conjunction di satu kalimat, lalu cocokkan jumlahnya.", state: seen ? `${seen} dari ${L.HITUNG.length}` : "", act: "hitung", label: "Kerjakan 8 kalimat" })}${start ? now : ""}</ul>
      <h3 class="topic-h">Semua bab</h3>
      ${all.map(bab).join("")}`;
  }
  let topicsOpen = matchMedia("(min-width: 861px)").matches; // di layar lebar langsung terlihat, di HP dibuka sendiri
  // Catatan belajar dan contoh asli SpeakFlow. Soal dan kunci dibaca di situs penerbit.
  const practiceA = [
    ["kt.benda","Subjek berupa frasa benda","Temukan predikat lampau di luar rumpang. Cari kelompok yang dapat menjadi subjek utuh. Bedakan bentuk kegiatan dengan objek langsung dari kata benda yang mempunyai pelengkap of.","Measuring rainfall takes time. The measurement of rainfall takes time."],
    ["benda.that","Klausa di dalam klausa","Beri kurung pada klausa relatif terlebih dahulu. Kata kerja yang menyatakan arti masih membutuhkan isi. Uji apakah bagian isi sudah mempunyai subjek dan predikat sendiri.","The ground is frozen, which means that the pipes may burst."],
    ["subjek.lengkap","Induk setelah pembuka","Lewati keterangan waktu di awal. Cari pelaku dan predikat finite secara bersamaan. Jika pilihan menambah kata relatif, pastikan masih tersisa predikat utama.","Before the first frost, farmers harvested the apples."],
    ["pr.kerja","Pelengkap berupa frasa benda","Setelah linking verb, tentukan benda yang menjelaskan identitas atau fungsi subjek. Cek preposisi yang mengaitkan benda itu dengan informasi sesudahnya.","Accurate timing is a requirement for this experiment."],
    ["subjek.there","Klausa konsesif dan induk","Tutup seluruh bagian yang dimulai dengan penanda kontras. Bagian yang tersisa harus dapat menyatakan keberadaan sesuatu. Jangan mengandalkan verb yang sudah menjadi milik anak kalimat.","Although the map was old, there was no sign of damage."],
    ["sifat.subjek","Kata relatif sebagai subjek","Cari benda yang dijelaskan. Jika di dalam bagian penjelas sudah ada tindakan tetapi belum ada pelakunya, penanda relatif dapat mengisi posisi subjek itu.","A seismograph is an instrument that records ground motion."],
    ["sambung.waktu","Dua subjek, dua tingkat klausa","Pasangkan subjek pertama dengan predikatnya sebelum membuka klausa waktu. Beberapa tindakan di klausa waktu dapat memakai satu subjek bersama.","A bell rings when the sensor detects smoke and sends a signal."],
    ["aposisi.tengah","Aposisi di antara dua koma","Tutup bagian yang diapit koma. Jika kalimat utama sudah lengkap, coba masukkan frasa benda yang menamai ulang subjek. Hindari menambah predikat mandiri tanpa penghubung.","Lina, the chief technician, checked every connection."],
    ["sifat.subjek","Acuan penanda relatif","Temukan benda yang benar-benar melakukan tindakan dalam klausa relatif. Periksa jumlahnya. Menambahkan kata ganti setelah penanda relatif yang sudah menjadi subjek bisa menggandakan pelaku.","We removed the particles that block the filter."],
    ["verb.pasif","Pasif di anak kalimat","Satu predikat di induk belum tentu melengkapi klausa berikutnya. Uji apakah subjek kecil melakukan atau menerima tindakan. Jika menerima, periksa kata bantu yang membawa tense.","This is the lab in which the samples were stored."],
    ["sambung.setara","Konsekuensi antarklausa","Lepaskan pembuka ringkas. Baca dua bagian yang bisa berdiri sendiri. Uji hubungan akibat, pilihan, dan kontras dengan menuturkan ulang gagasan dalam bahasa Indonesia.","The path was flooded, so the hikers turned back."],
    ["ar.tunggal","Penentu sebelum kata benda","Cari inti frasa, lewati kata sifat di depannya, lalu periksa tunggal atau jamak. Penentu yang langsung membatasi benda berbeda dari bentuk partitif yang memilih anggota kelompok tertentu.","Some agency must issue the permit. Some of the agencies have already replied."],
    ["banding.bantu","Perbandingan dan inversi","Kembalikan kata kerja yang diwakili kata bantu dalam perbandingan. Cocokkan tense, bentuk tunggal atau jamak, dan jenis kata bantu dengan predikat yang diwakilinya.","Iron conducts electricity, as does copper."],
    ["partisip.depanv3","V3 pembuka dan penerima tindakan","Cari subjek sesudah koma. Perluas pembuka menjadi klausa pasif dan pastikan subjek itu dapat menerima tindakan. V3 pembuka tidak menggantikan predikat utama.","Painted last year, the mural still looks new."],
    ["kt.sesudahbe","Pelengkap sesudah perubahan keadaan","Tentukan keadaan atau identitas baru subjek. Linking verb dapat diikuti kata sifat atau frasa benda. Pastikan pilihan tidak menambahkan klausa mandiri kedua.","The old station became a public library."],
    ["jm.umum","Kesesuaian artikel dan jumlah","Cari ujung frasa benda yang diawali artikel tak tentu. Lewati kata sifat di tengah. Uji jumlah pada benda inti sebelum mengubah kata jauh di belakangnya.","A reliable estimate requires several observations."],
    ["partisip.v3","Klausa relatif penuh atau ringkas","Coba dua susunan terpisah. Pada bentuk penuh, pertahankan penanda relatif dan kata bantu. Pada bentuk ringkas pasif, lepaskan keduanya bersama sehingga tersisa V3.","The pier, which was rebuilt in May, reopened. The pier, rebuilt in May, reopened."],
    ["paralel.daftar","Tiga tindakan dari satu subjek","Lingkari unsur pertama setiap anggota daftar. Bacakan ulang dengan subjek yang sama. Ketika dua unsur berupa predikat finite, unsur terakhir perlu sejajar dalam fungsi dan agreement.","The device measures pressure, stores readings, and sends alerts."],
    ["jm.angka","Bilangan perkiraan","Bedakan angka pasti dan kelompok perkiraan. Periksa di mana bentuk jamak berada dan apakah diperlukan preposisi sebelum benda yang dihitung.","Two hundred stars appeared. Hundreds of stars appeared."],
    ["gt.who","Benda atau orang sebagai acuan","Telusuri kembali apa yang sedang dijelaskan. Bedakan penanda relatif untuk manusia dari benda. Periksa juga apakah penanda itu subjek atau objek dalam bagiannya.","The circuit that controls the fan is damaged."],
    ["kt.benda","Kesejajaran objek","Periksa unsur sebelum dan sesudah penghubung. Cari apakah keduanya dapat sama-sama mengisi posisi objek dari kata kerja yang sama. Bedakan nama keadaan dan kata sifat.","The program encourages curiosity and creativity."],
    ["pr.kerja","Pasangan verb dan preposisi","Coba baca kata kerja bersama preposisi dan pelengkapnya. Bedakan hubungan komposisi dengan posisi fisik. Pelajari sebagai satu frasa, lalu gunakan pada benda lain.","The committee consists of five members."],
    ["kt.sifat","Pemodifikasi sebelum benda","Mulailah dari kata benda inti. Tentukan fungsi unsur yang mendahuluinya dan cek apakah penanda tingkat menerangkan kata sifat atau kata benda.","One of the most useful tools is a small clamp."],
    ["banding.enough","Tingkat dan jarak","Identifikasi kata sifat atau keterangan yang menunjukkan jarak. Bedakan too yang langsung memodifikasi kata sifat dari too much sebelum benda tak terhitung atau much too yang menyatakan penekanan.","The shelf is too high to reach. The bag contains too much sand."],
    ["partisip.depanv3","Pelaku tersembunyi pada pembuka","Uji dengan pertanyaan siapa yang mendirikan atau menciptakan sesuatu. Bila subjek setelah koma adalah hasil tindakan, pilih bentuk pasif yang sesuai. Tahun membantu makna, tetapi tidak otomatis menuntut V2.","Designed by a local architect, the tower attracts visitors."],
    ["sifat.subjek","Penanda relatif setelah benda","Tentukan apakah kata benda acuannya sudah tertulis. Bedakan klausa yang menerangkan benda tersebut dari bentuk what yang membawa makna hal yang di dalam dirinya sendiri.","The model that we tested failed. What we tested was a prototype."],
    ["susun.letak","Posisi kata sifat","Periksa urutan penentu, jumlah, kata sifat dan benda. Uji dengan menghapus informasi setelah frasa itu. Dalam frasa biasa, kata sifat tunggal umumnya berada sebelum benda yang dimodifikasi.","The two teams used three different methods."],
    ["pr.tanpa","Kata kerja transitif","Baca pasangan kata kerja dan objek tanpa preposisi di antaranya. Kata benda turunan mungkin memerlukan preposisi meskipun kata kerjanya mengambil objek langsung.","The book describes a process. It gives a description of that process."],
    ["kt.benda","Bentuk kata di dalam daftar","Temukan unsur yang didaftar. Tentukan apakah setiap unsur menamai sesuatu. Jangan hanya mencari akhiran yang seragam karena frasa benda dapat terdiri dari beberapa kata.","The checklist covers safety, accuracy, and ease of use."],
    ["sv.relatif","Agreement dalam klausa relatif","Abaikan subjek utama untuk sementara. Tentukan kata yang dirujuk subjek relatif, lalu cocokkan jumlahnya dengan verb yang ada di dalam klausa itu.","The guide lists devices that require batteries."],
    ["kt.benda","Subjek panjang dan satuan ukuran","Cari inti setelah artikel. Coba ganti keseluruhan subjek panjang dengan it. Jika yang dimaksud besaran, cek apakah yang dipakai nama ukuran atau sekadar kata sifat.","The width of the channel determines the flow rate."],
    ["partisip.akibat","Akibat setelah koma","Periksa apa yang disiapkan atau dihasilkan oleh tindakan utama. Coba sisipkan makna dan dengan demikian. Bila pembuka akibat mengambil objek, periksa bentuk aktif non-finite.","The team widened the outlet, allowing water to escape."],
    ["jm.oneof","Kelompok pembanding","Pisahkan kelompok yang menjadi acuan dari satu anggota yang dipilih. Frasa di awal dapat merujuk pada banyak anggota walaupun predikat utama mengikuti satu anggota.","Of all the designs, the first is the simplest."],
    ["subjek.it","Kalimat penekanan","Cari bagian yang diberi fokus. Coba kembalikan urutan biasa lalu gunakan pola penekanan dengan it. Bandingkan dengan there yang memperkenalkan keberadaan.","It was in June that the project began. There was a meeting in June."],
    ["sambung.lawan","Kontras dan bentuk pelengkap","Tandai isi setelah penghubung. Jika sudah ada subjek dan predikat finite, pilih pengantar klausa. Dengan preposisi, ubah isi menjadi frasa benda atau kegiatan.","Although the test failed, we learned something. Despite the failure, we learned something."],
    ["ar.tunggal","Benda yang dapat dihitung","Tentukan benda inti yang menerima tindakan, lalu cek artikel, penentu atau jumlahnya. Uji bentuk tunggal yang memiliki penentu dan bentuk jamak untuk rujukan umum.","Scientists proposed a mechanism. Other teams proposed mechanisms."],
    ["kt.adverb","Keterangan terhadap tindakan","Singkirkan sementara kata yang diselipkan di antara kata bantu dan verb utama. Tentukan apakah yang dibutuhkan penjelas tindakan atau pelengkap keadaan subjek.","The signals do not always agree. The two readings differ significantly."],
    ["pr.kerja","Penerima manfaat","Identifikasi tindakan, apa yang diperoleh, dan pihak yang memperoleh manfaat. Bedakan hubungan untuk seseorang dari arah pergerakan menuju tempat.","The new rule secured access for all residents."],
    ["jm.angka","Persentase dan pecahan","Bedakan satuan yang langsung mengikuti angka dengan kata benda yang menamai suatu proporsi. Periksa pula apakah pecahan di depan satuan itu sudah lengkap.","Only two percent of the sample evaporated. A small percentage remained."],
    ["kt.sifat","Adjective atau adverb setelah verb","Periksa kata sesudah bagian yang digarisbawahi. Jika ada frasa benda sebagai objek, tentukan apakah kata yang diuji langsung menjelaskan benda tersebut. Letak sesudah verb saja belum cukup.","The hall has adequate lighting. The lamps illuminate the hall adequately."]
  ];
  const sourceLink = (page, label) => `<a class="link-btn" href="https://www.ets.org/s/toefl-itp/l1v3_ebook/itp-practice-test-level-1-volume-3-ebook.pdf#page=${page}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  function practiceIndex() {
    const numbers = (first, last) => Array.from({length:last-first+1}, (_,i) => `<button type="button" aria-controls="sfGuideResult" aria-pressed="false" data-guide="${i+first}" aria-label="Pembahasan nomor ${i+first}">${i+first}</button>`).join("");
    return `<details class="fold sf-guide">
      <summary>Belajar dengan soal resmi ETS <span>40 nomor</span></summary>
      <div><p><b lang="en">TOEFL ITP Practice Tests, Level 1, Volume 3</b><br>Practice Test A · Section 2 · 25 menit</p>
      <p>Kerjakan di PDF resmi terlebih dahulu. Catat jawabanmu, lalu pilih nomor untuk melihat pembahasan dan contoh buatan SpeakFlow. Nomor di bawah mengikuti buku ini, bukan urutan paket SpeakFlow.</p>
      <p class="sf-ref">${sourceLink(33,"Buka soal di ETS ↗")}${sourceLink(108,"Cocokkan dengan kunci ETS ↗")}</p>
      <h3 lang="en">Structure</h3><div class="sf-index">${numbers(1,15)}</div>
      <h3 lang="en">Written Expression</h3><div class="sf-index">${numbers(16,40)}</div>
      <div id="sfGuideResult" aria-live="polite" aria-atomic="true"><p class="muted">Pilih nomor yang ingin kamu bahas.</p></div></div>
    </details>`;
  }
  function wirePracticeGuide(root) {
    const output = root.querySelector("#sfGuideResult");
    on(root, "[data-guide]", button => {
      const n = Number(button.dataset.guide), [pattern, title, tip, sample] = practiceA[n-1];
      const step = L.BAB.flatMap(b => b.langkah).find(x => x.pola.includes(pattern));
      const page = n <= 8 ? 34 : n <= 15 ? 35 : n <= 23 ? 37 : n <= 30 ? 38 : n <= 38 ? 39 : 40;
      root.querySelectorAll("[data-guide]").forEach(b => b.setAttribute("aria-pressed", String(b===button)));
      output.innerHTML = `<h3>${n}. ${esc(title)}</h3>
        <p>${esc(tip)}</p>
        <p><b>Contoh lain</b></p><p class="sf-example" lang="en">${esc(sample)}</p>
        <p class="sf-ref">${sourceLink(page, "Lihat soal di ETS ↗")}<button class="link-btn" type="button" data-guide-run="${esc(step.id)}">Latih pola terkait · Bab ${step.bab}, langkah ${step.no}</button></p>`;
      output.querySelector("button").addEventListener("click", () => jalur(step.id));
    });
  }
  function focusStart() {
    const l = learn(), status = Fokus.overview(l);
    const launch = n => {
      const groups = Fokus.start(learn(),n);
      if (!groups.length) return toast("Belum ada soal baru di luar latihan terjadwal.");
      save();
      practice("struct",groups,"Latihan terarah",() => null,false,{fokus:true});
    };
    if (status.todo) return launch();
    if (!status.available) return sheet("<h2>Soal baru habis</h2><p>Soal terjadwal tetap tersedia di Latihan hari ini. Kamu juga bisa memilih sendiri materi untuk latihan ulang.</p>");
    const sizes = [10,20,50].filter((n,i,a) => !i || a[i-1] < status.available);
    const box = sheet('<h2>Latihan terarah</h2><p>Pilih panjang sesi. Setiap jawaban disimpan dan sesi bisa dilanjutkan kapan saja.</p>',sizes.map((size,i) =>
      [Math.min(size,status.available)+" soal", i ? "btn-ghost":"btn-primary", () => launch(size)]));
    const parts = el("div","fk-plans");
    for (const n of sizes) {
      const a = Fokus.plan(l,n).list, counts = ["fokus","ulang","campur"].map(k=>a.filter(x=>x.kind===k).length);
      parts.append(el("p","",`<b>${a.length} soal</b> <span>${counts[0]} terarah · ${counts[1]} penguatan · ${counts[2]} campuran</span>`));
    }
    box.insertBefore(parts,box.lastChild);
    box.insertBefore(el("p","note","Soal campuran mengisi jatah saat belum ada cukup data kelemahan atau pola yang jatuh tempo. Soal lama tidak disisipkan."),box.lastChild);
  }
  function personalRows() {
    const l = learn(), {done,total,active} = BedahLatih.status(l);
    const status = Fokus.overview(l);
    const focus = status.topics.map(id=>esc(topicName(id).toLowerCase())).join(", ");
    const text = status.todo ? "Lanjutkan soal yang tersisa. Jawaban yang sudah masuk tidak akan diulang." :
      !status.available ? "Semua soal sudah pernah muncul atau disiapkan untuk sesi lain." :
      focus ? `Fokus pada ${focus}. Penguatan memakai contoh baru untuk pola lama.` :
      "Mulai dengan soal campuran untuk mengenali materi yang perlu dilatih.";
    const diagnostic = status.stats.filter(s=>s.of).map(s=>`<tr><td>${esc(topicName(s.id))}</td><td>${s.ok}/${s.of}</td><td>${s.rate === null ? "Perlu "+(5-s.of)+" soal" : Math.round(100*s.rate)+"%"}</td><td>${s.sureMiss}</td><td>${s.guess}</td><td>${["Dasar","Menengah","Lanjutan"][s.band]}</td></tr>`).join("");
    return `<h2>Latihan personal</h2><ul class="rows">
      ${row({ title: "Bedah kalimat dan soal kembar", text:"Bandingkan dua soal yang mirip, tandai fungsi tiap frasa dan perbaiki pilihan yang keliru.", state:`${done}/${total} pasang`, act:"bedahLatih", label:active ? "Lanjutkan" : done === total ? "Latih ulang" : "Mulai" })}
      ${row({title:"Latihan terarah",text,state:status.todo ? status.todo+" tersisa" : status.available ? "Hingga "+status.available+" soal" : "", act:status.available?"fokus":"",label:status.todo?"Lanjutkan":"Pilih sesi"})}
    </ul>
    <details class="fold" id="fk-diagnosis"><summary>Diagnosis per materi <span>${status.due} pola jatuh tempo</span></summary>
    <p class="note">Dihitung dari jawaban pertama pada maksimal 20 soal harian terakhir per materi. Pilihan Yakin, Ragu dan Menebak bersifat opsional.</p>
    ${diagnostic ? `<div class="full-scores"><table class="tb"><thead><tr><th>Materi</th><th>Benar</th><th>Akurasi</th><th>Yakin tapi salah</th><th>Benar tapi ragu</th><th>Kalimat berikutnya</th></tr></thead><tbody>${diagnostic}</tbody></table></div>` : '<p class="fk-info">Jawab soal latihan Structure untuk melihat materimu di sini. Akurasi muncul mulai lima soal per materi.</p>'}
    <p class="note under">Penguatan memakai kalimat baru untuk pola yang salah atau belum meyakinkan. Jeda bertambah dari 2 ke 4, 7, lalu 14 hari bila berhasil. Jika variasi habis, pola itu menunggu soal baru.</p>
    <p class="note under">Kalimat dipilih menurut panjang dan jumlah penanda klausa. Delapan benar dari sepuluh jawaban terakhir menaikkan tingkat. Dua kelompok sepuluh berturut-turut mencapai tingkat lanjutan. Ini perkiraan beban membaca.</p></details>`;
  }

  function renderStructure() {
    const q = L.quests(learn()).find((x) => x.kind === "structure"), cut = L.salahToday(learn()), real = ITP.REAL;
    const root = page("structure", `<h1>Structure</h1><p class="lead">Setiap hari ada tiga latihan: ${L.DAILY.struct} soal pilihan ganda, 10 soal error analysis, dan satu paket tambahan berisi 50 soal. Untuk mengikuti format TOEFL ITP Level 1, pilih simulasi 40 soal dalam 25 menit. Soal latihan ini disusun oleh SpeakFlow.</p>
      <h2>Latihan hari ini</h2>
      <ul class="rows">${drillRow("struct", q, !q.done, `${L.DAILY.struct} soal harian`)}${markedRow("10 soal error analysis", q.done && !cut.done)}${packRow("struct", { main: q.done && cut.done })}${missRow("struct", "Soal yang pernah salah")}</ul>
      <p class="note under">Materinya dicampur, jadi kamu harus mengenali sendiri apa yang ditanyakan. Pembahasan, kalimat yang benar, dan artinya langsung muncul sesudah menjawab.</p>
      ${personalRows()}
      ${practiceIndex()}
      ${pathPart()}
      ${topicPart()}
      <h2>Cara mengerjakan</h2>
      <details class="fold how"><summary>Cara mengerjakan pilihan ganda <span>${STRUCT.TOPICS.length} materi</span></summary>${tips(STRUCT.TOPICS.map(([, n, , ex, tip]) => [n, ex, tip]))}</details>
      <details class="fold how"><summary>Cara mencari yang salah di error analysis <span>${STRUCT.ERRORS.length} jenis</span></summary>${tips(STRUCT.ERRORS.map(([, n, ex, tip]) => [n, ex, tip]))}</details>
      ${bookPart("struct")}
      <h2>TOEFL lengkap, ${L.PACKS.length} paket</h2>
      <p class="note">Setiap paket berisi 20 soal pilihan ganda dan 30 soal error analysis, waktunya 31 menit. Ujian ITP yang asli berisi ${real.of} soal dalam ${real.minutes} menit, jadi pilihan itu juga ada di halaman mulainya. Boleh berhenti di tengah dan dilanjutkan nanti.</p>
      ${packGrid("struct")}
      <h2>PDF untuk belajar ulang</h2>
      <p class="note">Soal yang sudah dikerjakan bisa disimpan jadi PDF. Coretanmu tetap ada, dan kunci jawabannya di halaman belakang.</p>
      ${pdfRows(structList(), "Belum ada. Kerjakan beberapa soal dulu, lalu tombol PDF-nya muncul di sini.", "paket")}
      ${ETS}`);
    wirePracticeGuide(root);
    const box = root.querySelector("#topicAll"); // tetap terbuka sesudah satu latihan selesai
    box.open = topicsOpen;
    box.addEventListener("toggle", () => { topicsOpen = box.open; });
    wire(root, go);
  }

  // ---------- Reading ----------
  const HOW = [
    ["Gagasan utama", "What is the passage mainly about?", "Baca kalimat pertama tiap paragraf. Jawabannya harus mencakup seluruh bacaan. Jebakannya: pilihan yang benar, tetapi hanya dibahas di satu kalimat."],
    ["Rincian", "According to the passage, what ...?", "Cari kata kuncinya di bacaan, lalu baca satu kalimat sebelum dan sesudahnya. Jawaban benar biasanya memakai kata lain, misalnya <i>photos</i> menjadi <i>pictures</i>."],
    ["Yang tidak disebut", "All of the following are mentioned EXCEPT ...", "Tiga pilihan ada di bacaan, satu tidak. Coret yang ketemu. Sisanya jawabannya."],
    ["Arti kata", 'The word "..." is closest in meaning to ...', "Ganti kata itu dengan tiap pilihan, lalu baca lagi kalimatnya. Yang artinya tetap pas adalah jawabannya. Di simulasi ITP letak katanya ditunjukkan dengan nomor baris, misalnya <i>in line 12</i>."],
    ["Kata ganti", 'The word "they" refers to ...', "Lihat kalimat sebelumnya. Cari benda yang jumlahnya cocok: <i>it</i> untuk satu, <i>they</i> untuk banyak."],
    ["Simpulan", "What can be inferred about ...?", "Jawabannya tidak tertulis langsung, tetapi pasti benar kalau bacaannya benar. Jangan memakai pengetahuan dari luar bacaan."],
    ["Tujuan penulis", "Why does the author mention ...?", "Tanyakan: kalimat itu dipakai untuk apa? Memberi contoh, membandingkan, atau membuktikan?"],
    ["Letak informasi", "Where in the passage does the author ...?", "Pilihannya nomor baris. Cari kata kuncinya dengan membaca cepat, lalu cocokkan nomor barisnya."],
    ["Sebab dan hubungan", "Why did ...?", "Cari penandanya: <i>because</i>, <i>since</i>, <i>so</i>, <i>therefore</i>, <i>however</i>. Sebab dan akibatnya biasanya ada di kalimat yang sama atau berdekatan."]
  ];
  /** Enam belas bab Reading. Bab yang sedang dikerjakan terbuka sendiri. */
  function readPath() {
    const l = learn(), best = packBest(), all = BAB_BACA.all(l, best), nx = BAB_BACA.next(l, best), fresh = !Object.keys(l.mbaca).length;
    const line = { materi: "Baca materinya dan ikuti dua contoh yang sudah dikerjakan.", latih: `${BAB_BACA.TAKE.latih} soal dengan bacaan pendek. Pembahasannya muncul sesudah tiap jawaban.`, ujian: `${BAB_BACA.TAKE.ujian} soal dengan bacaan baru. Lulus kalau ${BAB_BACA.LULUS}% benar.` };
    const now = !nx ? row({ title: "Semua bab sudah lulus", text: "Lanjutkan soal harian dan paket TOEFL supaya tetap lancar.", done: true })
      : row({ title: `Bab ${nx.bab.no}, ${BAGIAN[nx.part]}: ${esc(nx.bab.title)}`, text: nx.bab.no === BAB_BACA.LAST && nx.part === "ujian" ? `Kerjakan satu paket 50 soal. Bab ini lulus kalau ${BAB_BACA.LULUS}% benar.` : nx.bab.pending ? `${nx.bab.pending} jawaban tersimpan. Lanjutkan ${BAB_BACA.TAKE.ujian - nx.bab.pending} soal yang tersisa.` : nx.part === "ujian" && nx.bab.best !== null ? `Nilai terbaik ${nx.bab.best}%. Ulangi ujian yang sama untuk mencapai ${BAB_BACA.LULUS}%.` : line[nx.part], act: `bab:${nx.bab.no}-${nx.part}`, label: nx.part === "ujian" && !nx.bab.pending && nx.bab.best !== null ? "Ulangi ujian" : fresh ? "Mulai" : "Lanjutkan" });
    const longReading = (kind) => {
      if (!kind) return "";
      const count = L.qCount(L.focusRead(l, kind));
      const title = `Latihan ${exam.TYPES[kind].toLowerCase()} di bacaan panjang`;
      if (count) return row({ title, text: "Dari bank harian, di luar bacaan yang dijadwalkan hari ini.", act: `focusRead:${kind}`, label: `${count} soal baru` });
      const wrong = L.qCount(L.trainKind(l, "read", kind));
      return wrong ? row({ title, text: "Semua soal tambahan jenis ini sudah dicoba.", act: `train:read-${kind}`, label: `Ulangi ${wrong} soal salah` }) : "";
    };
    const bab = (b) => `<details class="fold bab" data-bab="${b.no}"${nx && nx.bab.no === b.no && !fresh ? " open" : ""}><summary>${b.no}. ${esc(b.title)} <span>${b.lulus ? `lulus, ${b.best}%` : b.read || b.tried ? "sedang dipelajari" : ""}</span></summary><p class="note">${esc(b.goal)}</p><ul class="rows">${row({ title: "Materi dan contoh", text: `<span lang="en">${esc(b.en)}</span>`, done: b.read, act: `bab:${b.no}-materi`, label: "Baca" })}${b.no === BAB_BACA.LAST
      ? row({ title: "Satu paket 50 soal", text: "Dikerjakan dengan waktu 55 menit.", state: b.best === null ? "" : `terbaik ${b.best}%`, done: b.lulus, act: `bab:${b.no}-ujian`, label: "Buka paket" })
      : row({ title: "Latihan bab", text: `${b.of} soal dengan bacaan pendek`, state: b.tried ? `${b.right} dari ${b.of} benar` : "", done: b.right === b.of, act: `bab:${b.no}-latih`, label: chapterLabel(b) }) + row({ title: "Ujian bab", text: `${BAB_BACA.TAKE.ujian} soal, lulus kalau ${BAB_BACA.LULUS}% benar`, state: b.best === null ? "" : `terbaik ${b.best}%`, done: b.lulus, act: `bab:${b.no}-ujian`, label: b.pending ? `Lanjut ${BAB_BACA.TAKE.ujian - b.pending} soal` : b.best !== null ? "Ulangi ujian" : "Kerjakan" })}${longReading(b.kind)}</ul></details>`;
    return `<h2>Belajar Reading per bab</h2>
      <p class="note">${all.length} bab, dari cara membaca kalimat panjang sampai simulasi penuh. Setiap bab berisi materi, contoh yang sudah dikerjakan, latihan, dan ujian. Bacaannya pendek dan tidak dipakai di soal harian atau paket.</p>
      <ul class="rows">${now}</ul>
      <h3 class="topic-h">Semua bab</h3>
      ${all.map(bab).join("")}`;
  }
  /** Parafrase, bank kosakata, dan jebakan yang paling sering terpilih. */
  function readTools() {
    const l = learn(), p = BAB_BACA.paraState(l), words = KOSA.all(l), due = KOSA.due(l).length, traps = BAB_BACA.traps(l), now = Date.now();
    return `<h2>Latihan parafrase</h2>
      <p class="note">Jawaban yang benar di Reading hampir selalu memakai kata lain. Di sini kamu mencocokkan satu kalimat dengan kalimat yang maknanya sama, hingga sepuluh soal tiap putaran.</p>
      <ul class="rows">${row({ title: `${BAB_BACA.PARA_OF} kalimat, 10 pola perubahan`, text: p.left ? `Masih ada ${p.left} kalimat baru. Jawaban salah bisa diulang sesudah semuanya dicoba.` : p.wrong ? `Semua kalimat sudah dicoba. ${p.wrong} jawaban masih salah.` : "Semua kalimat sudah benar. Kamu bisa mengulang dari yang paling lama dikerjakan.", state: p.left < BAB_BACA.PARA_OF ? `${p.good} dari ${BAB_BACA.PARA_OF} benar` : "", done: p.good === BAB_BACA.PARA_OF, act: "para", label: paraLabel(p) })}</ul>
      <h2>Kosakata dari bacaan</h2>
      <p class="note">${words.length ? "Kata yang salah kamu jawab di soal arti kata tersimpan di sini, lalu ditanyakan lagi dengan jarak yang makin lama." : "Masih kosong. Kalau kamu salah menjawab soal arti kata, katanya masuk ke sini sendiri, lalu ditanyakan lagi dengan jarak yang makin lama."}</p>
      ${words.length ? `<ul class="rows">${row({ title: due ? `${due} kata perlu diulang` : "Tidak ada yang perlu diulang sekarang", text: due ? "Paling banyak sepuluh kata tiap putaran." : `Berikutnya ${dayWords(words[0].due - now)}.`, state: `${words.filter((w) => w.kuat).length} dari ${words.length} sudah kuat`, done: !due, act: due ? "kosa" : "", label: "Ulang kosakata" })}</ul>
      <details class="fold" id="kosaAll"><summary>Semua kata <span>${words.length} kata</span></summary><ul class="ks-l">${words.slice().sort((a, b) => a.en.localeCompare(b.en)).map((w) => `<li><p><button type="button" class="ks-b" data-word="${esc(w.en)}" aria-label="Dengar kata ${esc(w.en)}">${SPEAKER}</button><b lang="en">${esc(w.en)}</b> <span class="muted">${esc(w.kelas)}</span></p><p>${esc(w.arti)}, <span lang="en">${esc(w.sin)}</span></p><p class="muted" lang="en">${esc(w.kal)}</p></li>`).join("")}</ul></details>` : ""}
      ${traps.length ? `<h2>Jebakan yang paling sering mengenaimu</h2>
      <p class="note">Dihitung dari pilihan salah yang kamu ambil di soal Reading.</p>
      <ul class="rows">${traps.map((t) => { const [name, , tip] = KUPAS.TRAPS[t.code]; return row({ title: esc(name), text: esc(tip), state: `${t.n} kali`, act: `bab:${t.bab.no}-materi`, label: `Buka bab ${t.bab.no}` }); }).join("")}</ul>` : ""}`;
  }
  function renderReading() {
    const q = L.quests(learn()).find((x) => x.kind === "reading");
    const read = ((learn().days[today()] || {}).baca || 0) > 0;
    const root = page("reading", `<h1>Reading</h1><p class="lead">Baca satu teks pendek, kerjakan hingga ${L.DAILY.read} soal harian dengan pembahasan, atau pilih paket TOEFL berisi 50 soal.</p>
      <h2>Bacaan hari ini</h2>
      <p class="note">${readToday()}</p>
      <ul class="rows">${readRow(L.nextRead(learn()), { next: true, main: !read })}</ul>
      ${readFolds()}
      <h2>Latihan soal TOEFL</h2>
      <p class="note">Latihan harian mendahulukan bacaan baru. Kalau bacaan baru habis, kamu bisa melanjutkan soal yang tersisa dari bacaan sebelumnya. Untuk mengulang jawaban yang keliru, pilih “Soal yang pernah salah”.</p>
      <ul class="rows">${drillRow("read", q, read && !q.done, `${q.need} soal harian`)}${packRow("read", { main: read && q.done })}${missRow("read", "Soal yang pernah salah")}</ul>
      <details class="fold how"><summary>Cara mengerjakan tiap jenis soal <span>${HOW.length} jenis</span></summary><dl>${HOW.map(([n, ex, tip]) => `<div><dt>${n}</dt><dd><span lang="en">${esc(ex)}</span><br>${tip.replace(/<i>/g, '<i lang="en">')}</dd></div>`).join("")}</dl></details>
      ${readPath()}
      ${readTools()}
      ${bookPart("read")}
      <h2>TOEFL lengkap, ${L.PACKS.length} paket</h2>
      <p class="note">Waktunya berjalan dan pembahasannya muncul di akhir. Kalau dikerjakan satu paket sehari, cukup untuk sebulan.</p>
      ${packGrid("read")}
      <h2>PDF untuk belajar ulang</h2>
      <p class="note">Bacaan yang sudah dikerjakan bisa disimpan jadi PDF. Coretanmu tetap ada, soalnya kosong lagi supaya bisa dikerjakan ulang, dan kunci jawabannya di halaman belakang.</p>
      ${pdfRows()}
      <h2>Latihan per bagian</h2>
      <p class="note">Angka 1 sampai 10 paling mudah, 21 sampai 30 paling sulit. Kata bergaris titik di bacaan bisa ditekan untuk melihat artinya.</p>
      ${parts("read")}
      ${ETS}`);
    wire(root, go);
    keepParts(root);
    on(root, "[data-word]", (b) => player.say(b.dataset.word));
    root.querySelectorAll("[data-read]").forEach((d) => d.addEventListener("toggle", () => { if (d.open) openRead = +d.dataset.read; else if (openRead === +d.dataset.read) openRead = 0; }));
  }

  // ---------- Cerita buatan Alex ----------
  let making = false, aiOpen = false;
  function renderAi() {
    if (!$("aiNote")) return;
    const okay = Ears.ready("llm");
    const s = Ears.status.llm || "";
    $("aiNote").textContent = making ? "Alex sedang menulis ceritanya, biasanya sekitar 10 detik." : okay ? "Alex membuat percakapan baru sesuai levelmu, lengkap dengan suara dan soalnya. Karena dikarang AI, jalan ceritanya kadang agak aneh." : `Otak Alex belum siap${s && s !== "memuat" ? `: ${s}` : ". Tunggu sebentar."}`;
    $("aiMake").disabled = !okay || making;
    $("aiMake").textContent = making ? "Menulis..." : "Buatkan cerita";
    $("aiList").innerHTML = learn().aiStories.map((x) => row({ title: esc(x.title), text: esc(x.about), done: !!x.done, act: `ai:${x.id}`, label: "Dengar" })).join("");
    wire($("aiList"), { ai: (id) => { const x = learn().aiStories.find((a) => a.id === id); story({ ...x, steps: x.lines }, true); } });
  }
  const LEVEL = {
    beginner: "Very easy, correct, complete English (A1-A2): short sentences of 4 to 10 words, common words only.",
    intermediate: "Easy, natural, correct English (A2-B1): sentences of 6 to 12 words, everyday words, some past and future.",
    advanced: "Natural, correct spoken English (B1-B2): sentences of 8 to 14 words, contractions and common phrasal verbs."
  };
  const STORY_SCHEMA = { type: "object", properties: { problem: { type: "string" }, twist: { type: "string" }, title: { type: "string" }, lines: { type: "array", minItems: 8, maxItems: 8, items: { type: "object", properties: { en: { type: "string" }, id: { type: "string" } }, required: ["en", "id"], additionalProperties: false } } }, required: ["problem", "twist", "title", "lines"], additionalProperties: false };
  // Satu contoh lebih manjur daripada banyak aturan untuk model kecil. Pemeriksaan ulang oleh AI pernah dicoba dan malah merusak kalimat.
  const EXAMPLE = { problem: "Maya cannot find her umbrella and it is raining.", twist: "The umbrella is on her arm.", title: "Payung yang Hilang", lines: [
    ["Alex, I can't find my umbrella.", "Alex, aku tidak bisa menemukan payungku."], ["Oh no. Where did you put it?", "Aduh. Kamu taruh di mana?"],
    ["I put it near the door this morning.", "Tadi pagi aku taruh di dekat pintu."], ["What color is it?", "Warnanya apa?"],
    ["It's blue, with a white handle.", "Biru, gagangnya putih."], ["Maya, look at your left arm.", "Maya, lihat lengan kirimu."],
    ["Oh! It was with me the whole time.", "Oh! Ternyata dari tadi kubawa."], ["Let's go before the rain stops!", "Ayo berangkat sebelum hujannya berhenti!"]
  ].map(([en, id]) => ({ en, id })) };
  const storyPrompt = (topic) => [
    { role: "system", content: `You write short spoken dialogues for an Indonesian learner of English. Two friends talk: Maya has a problem, and Alex helps her. Line 1 is Maya, line 2 is Alex, and they take turns, 8 lines in total. ${LEVEL[state.aiLevel] || LEVEL.beginner}\nFirst decide "problem" (what happened to Maya) and "twist" (the funny, simple reason at the end). Every line must answer or react to the line before it, and the last two lines must show the twist.\n"en" is only the spoken line, without the speaker's name. "id" is its natural everyday Indonesian translation (aku/kamu). "title" is a short Indonesian title.` },
    { role: "user", content: "Topic: Payung" }, { role: "assistant", content: JSON.stringify(EXAMPLE) }, { role: "user", content: `Topic: ${topic}` }
  ];
  function cleanLines(r) {
    const tidy = (t) => String(t || "").replace(/[’‘]/g, "'").replace(/[“”"*]/g, "").replace(/\s*[—–]\s*/g, ", ").replace(/…/g, "...").replace(/\s+/g, " ").replace(/^(Maya|Alex)\s*:\s*/i, "").trim();
    const fixed = (t) => { const g = CoachCore.checkGrammar(t); return g && g.better ? g.better : t; };
    const lines = (r.lines || []).map((l, i) => ({ en: fixed(tidy(l.en)), id: tidy(l.id).replace(/May-ya/g, "Maya"), voice: i % 2 ? "m" : "f", who: i % 2 ? "Alex" : "Maya" }))
      .filter((l) => /^[\x20-\x7e]+$/.test(l.en) && L.words(l.en).length >= 2 && L.words(l.en).length <= 20 && l.id && l.id.toLowerCase() !== l.en.toLowerCase());
    return lines.filter((l, i) => lines.findIndex((x) => x.en === l.en) === i);
  }
  async function aiStory(topic) {
    if (making || !Ears.ready("llm")) return;
    if (!topic) { toast("Tulis dulu topiknya."); return $("aiTopic").focus(); }
    making = true; renderAi();
    try {
      let lines = [], r = null;
      for (let i = 0; i < 2 && lines.length < 6; i++) {
        r = await Ears.think(storyPrompt(topic), STORY_SCHEMA, undefined, 0.7);
        lines = cleanLines(r);
      }
      if (lines.length < 6) throw new Error("Ceritanya belum jadi dengan baik. Coba sekali lagi atau ganti topiknya.");
      const x = { id: `ai${Date.now()}`, title: String(r.title || topic).slice(0, 60), about: `Topik: ${topic}`, lines };
      learn().aiStories = [x, ...learn().aiStories].slice(0, 12);
      save();
      toast("Ceritanya sudah jadi. Tekan judulnya untuk mendengar.");
    } catch (e) { toast(e.message || "Alex belum bisa menulis cerita."); }
    making = false; renderAi();
  }

  // ---------- Verb ----------
  let vFilter = "semua", vQuery = "";
  const verbRow = (w, got) => {
    const [b, c] = L.v23(w);
    return `<details class="vb${b !== c ? " irr" : ""}"><summary><span class="v1" lang="en">${esc(w.en)}</span><span class="v2" lang="en">${esc(b)}</span><span class="v3" lang="en">${esc(c)}</span><span class="vi">${esc(w.id)}</span><span class="vd">${got ? DONE : ""}</span></summary>
      <div class="vb-in"><p><span lang="en">${esc(w.ex)}</span><br>${esc(w.exId)}</p><p>Arti yang dekat: ${en(w.syn.join(", "))}</p><button class="btn btn-ghost btn-sm" data-say="${esc(`${w.en}. ${b.split(" / ")[0]}. ${c.split(" / ")[0]}. ${w.ex}`)}">${SPEAKER}Dengar</button></div></details>`;
  };
  const VHEAD = '<div class="vb-head" aria-hidden="true"><span>V1</span><span>V2</span><span>V3</span><span>Arti</span></div>';
  function renderVerb() {
    const l = learn();
    const v = L.vocabToday(l);
    const due = L.dueWords(l).length;
    const root = page("verb", `<div class="head"><div><h1>${v.list.length ? `${v.list.length} verb hari ini` : "Semua verb sudah dipelajari"}</h1>
        <p class="lead">${v.list.length ? `${v.learned} sudah dipelajari hari ini. ` : ""}Seluruhnya ${v.known} dari ${v.total}.</p></div>
        <label class="pick">Per hari <select id="vcGoal" class="select-input">${L.GOALS.map((n) => `<option value="${n}"${n === l.vocabGoal ? " selected" : ""}>${n} verb</option>`).join("")}</select></label></div>
      <div class="acts">${v.next.length ? `<button class="btn btn-primary" data-act="verbs">Pelajari ${v.next.length} verb berikutnya</button>` : ""}
        ${v.learned ? `<button class="btn ${v.next.length ? "btn-ghost" : "btn-primary"}" data-act="test">Uji ${v.learned} verb hari ini${l.vocabDay.tested ? " lagi" : ""}</button>` : ""}
        ${due ? `<button class="btn btn-ghost" data-act="review">Ulangi ${due} kata</button>` : ""}
        ${v.done && v.known < v.total ? '<button class="btn btn-ghost" data-act="more">Tambah 5 verb</button>' : ""}</div>
      <p class="note">Tekan satu baris untuk melihat contoh dan mendengar suaranya. Setiap hari topiknya campur, karena verb yang artinya mirip gampang tertukar kalau dipelajari bersamaan.</p>
      ${v.list.length ? `<div class="vbs">${VHEAD}${v.list.map((w) => verbRow(w, l.vocab[w.en])).join("")}</div>` : ""}
      <h2>Kata yang sudah dipelajari</h2>
      <div class="vc-tools"><div id="vcFilter" class="filter-pills"><button class="pill" data-f="semua"></button><button class="pill" data-f="ulang"></button><button class="pill" data-f="kuat"></button></div>
        <input id="vcSearch" type="search" class="text-input" placeholder="Cari kata atau arti" aria-label="Cari kata" value="${esc(vQuery)}" /></div>
      <div id="vcList" class="vc-list"></div>
      <h2>Semua verb menurut topik</h2>
      ${L.VERBS.map((t, i) => `<details class="fold" data-topic="${i}"><summary>${esc(t.title)} <span>${t.words.filter((w) => l.vocab[w.en]).length} dari ${t.words.length}</span></summary><div class="vbs"></div></details>`).join("")}`);
    wire(root, { ...go, more: () => { L.moreVocab(l); save(); renderVerb(); } });
    $("vcGoal").addEventListener("change", (e) => { L.setVocabGoal(l, +e.target.value); save(); renderVerb(); $("vcGoal").focus(); });
    $("vcSearch").addEventListener("input", (e) => { vQuery = e.target.value; renderWords(); });
    on($("vcFilter"), "button", (b) => { vFilter = b.dataset.f; renderWords(); });
    root.querySelectorAll("[data-topic]").forEach((d) => d.addEventListener("toggle", () => { const x = d.querySelector(".vbs"); if (d.open && !x.children.length) x.innerHTML = VHEAD + L.VERBS[d.dataset.topic].words.map((w) => verbRow({ ...w, verb: true }, l.vocab[w.en])).join(""); }));
    renderWords();
  }
  const POWER = ["perlu diulang", "baru", "baru", "lumayan", "melekat", "melekat", "melekat kuat"];
  function renderWords() {
    const l = learn();
    const now = Date.now();
    const all = Object.entries(l.words).filter(([k]) => L.wordByEn[k]).map(([k, w]) => ({ w: L.wordByEn[k], s: w }));
    const q = vQuery.trim().toLowerCase();
    const list = all.filter(({ w, s }) => (vFilter === "semua" || (vFilter === "ulang" ? s.due <= now : s.s >= 4)) && (!q || w.en.toLowerCase().includes(q) || w.id.toLowerCase().includes(q))).sort((a, b) => a.s.s - b.s.s || a.w.en.localeCompare(b.w.en));
    const n = { semua: all.length, ulang: all.filter((x) => x.s.due <= now).length, kuat: all.filter((x) => x.s.s >= 4).length };
    document.querySelectorAll("#vcFilter button").forEach((b) => { const k = b.dataset.f; b.classList.toggle("active", k === vFilter); b.setAttribute("aria-pressed", k === vFilter); b.textContent = `${{ semua: "Semua", ulang: "Perlu diulang", kuat: "Sudah melekat" }[k]} ${n[k]}`; });
    const root = $("vcList");
    root.innerHTML = list.length ? list.slice(0, 100).map(({ w, s }) => `<button class="vc-row" data-word="${esc(w.en)}"><strong lang="en">${esc(w.en)}</strong><em>${esc(w.id)}</em><span>${POWER[s.s]}</span></button>`).join("") : `<p class="muted">${all.length ? "Tidak ada kata yang cocok." : "Kata yang sudah kamu pelajari akan terkumpul di sini."}</p>`;
    if (list.length > 100) root.append(el("p", "muted", `Menampilkan 100 dari ${list.length} kata. Pakai kotak cari untuk menemukan yang lain.`));
  }

  // ---------- Dasar ----------
  function openNode(n) {
    if (n.type === "story") return story(n.story);
    if (n.type === "talk") return talkDay(n.day);
    if (n.type === "exam") return unitExam(n);
    if (!n.level) return lesson(n, false);
    return sheet(`<h3>${esc(n.title)}</h3><p>Pelajaran ini sudah selesai. Versi sulit lebih banyak menulis dan mendengar, tanpa kartu kata baru.</p>`, [["Ulangi versi sulit", "btn-primary", () => lesson(n, true)], ["Ulangi biasa", "btn-ghost", () => lesson(n, false)]]);
  }
  function guide(unit) {
    sheet(`<h3>Catatan: ${esc(unit.title)}</h3><div class="guide">${unit.guide.map(([t, d, ex]) => `<div><h4>${esc(t)}</h4><p>${esc(d)}</p><button class="link-btn" lang="en" data-say="${esc(ex)}">${esc(ex)}</button></div>`).join("")}
      <h4>Kata di unit ini</h4><div class="guide-words">${unit.lessons.flatMap((x) => x.words).map((w) => `<button data-say="${esc(w.en)}"><b lang="en">${esc(w.en)}</b> ${esc(w.id)}</button>`).join("")}</div></div>`);
  }
  let openUnit = null;
  function renderBasic() {
    const l = learn();
    const m = L.map(l, state.campDone);
    const cur = m.current;
    if (!openUnit && cur) openUnit = m.units.find((u) => u.nodes.includes(cur)).unit.id;
    const nodes = m.units.flatMap((u) => u.nodes);
    const about = (n) => (n.type === "lesson" ? n.lesson.words.map((w) => en(w.en)).join(", ") : n.type === "story" ? esc(n.story.about) : n.type === "talk" ? esc(CAMP_DAYS[n.day - 1].t) : "16 soal, boleh salah 3.");
    const root = page("basic", `<h1>Dasar</h1><p class="lead">Untuk yang baru mulai: 12 unit, dari memperkenalkan diri sampai bicara soal kuliah. Semuanya terbuka, tetapi paling enak dikerjakan berurutan.</p>
      ${cur ? `<div class="acts"><button class="btn btn-primary" data-act="basic">${Object.keys(l.done).length ? "Lanjut" : "Mulai"}: ${esc(cur.title)}</button></div>` : ""}
      ${m.units.map((u, i) => { const ls = u.nodes.filter((n) => n.type === "lesson"); const d = ls.filter((n) => n.level).length; return `<details class="fold" data-unit="${u.unit.id}"${u.unit.id === openUnit ? " open" : ""}><summary>${i + 1}. ${esc(u.unit.title)} <span>${d === ls.length ? "selesai" : d ? `${d} dari ${ls.length}` : ""}</span></summary><p class="note">${esc(u.unit.goal)} <button class="link-btn" data-act="guide:${u.unit.id}">Baca catatannya</button></p>
        <ul class="rows">${u.nodes.map((n) => row({ title: esc(n.title), text: about(n), done: !!n.level, act: `node:${nodes.indexOf(n)}`, label: n.level ? "Ulangi" : n.type === "talk" ? "Ngobrol" : "Mulai" })).join("")}</ul></details>`; }).join("")}
      <h2>Kosakata dasar per tema</h2>
      <p class="note">600 kata sehari-hari. Tekan satu tema untuk mempelajari lima kata berikutnya.</p>
      <div class="themes">${L.VOCAB.map((p, i) => { const t = L.basicTheme(l, i); return `<button data-act="theme:${i}"><span>${esc(p.title)}</span><em>${t.learned ? `${t.learned} dari ${t.words.length}` : ""}</em></button>`; }).join("")}</div>`);
    wire(root, { ...go, guide: (id) => guide(L.unitById[id]), node: (i) => openNode(nodes[+i]), theme: (i) => basicWords(+i) });
    root.querySelectorAll("[data-unit]").forEach((d) => d.addEventListener("toggle", () => { if (d.open) openUnit = d.dataset.unit; }));
  }

  // ---------- Progres ----------
  // Grafik ketepatan per minggu: satu kotak kecil untuk tiap bagian ujian, delapan minggu, yang terbaru di kanan
  const AGO = ["Minggu ini", "Minggu lalu", ...["Dua", "Tiga", "Empat", "Lima", "Enam", "Tujuh"].map((n) => `${n} minggu lalu`)];
  const WK = { w: 300, h: 132, left: 38, right: 262, top: 14, bottom: 104 };
  const wkX = (i, n) => WK.right - (i * (WK.right - WK.left - 8)) / (n - 1), wkY = (rate) => WK.bottom - (rate * (WK.bottom - WK.top)) / 100; // i: berapa minggu yang lalu
  const wkText = (i, [ok, n]) => `${AGO[i]} <b>${Math.round((100 * ok) / n)}%</b>, ${ok} dari ${n} soal`;
  function weekChart(k, weeks) {
    const n = weeks.length, dots = weeks.map((w, i) => ({ i, ok: w[k][0], of: w[k][1], rate: w[k][1] ? (100 * w[k][0]) / w[k][1] : null })).filter((d) => d.of).reverse();
    if (!dots.length) return `<figure class="wk none"><figcaption><b>${SKILL[k].name}</b><span>belum ada soal yang dijawab</span></figcaption></figure>`;
    const path = dots.map((d, j) => `${j && dots[j - 1].i === d.i + 1 ? "L" : "M"}${wkX(d.i, n).toFixed(1)} ${wkY(d.rate).toFixed(1)}`).join(""), last = dots[dots.length - 1];
    return `<figure class="wk" data-k="${k}" data-dots="${dots.map((d) => `${d.i}:${d.ok}:${d.of}`).join(" ")}" tabindex="0" role="group" aria-label="Ketepatan ${SKILL[k].name} per minggu. Tombol panah kiri dan kanan untuk pindah minggu."><figcaption><b>${SKILL[k].name}</b><span aria-live="polite">${wkText(last.i, [last.ok, last.of])}</span></figcaption>
      <svg viewBox="0 0 ${WK.w} ${WK.h}" aria-hidden="true">${[0, 50, 100].map((r) => `<line class="wk-g" x1="${WK.left - 4}" x2="${WK.right + 6}" y1="${wkY(r)}" y2="${wkY(r)}"/><text x="${WK.left - 10}" y="${wkY(r) + 4}" text-anchor="end">${r}%</text>`).join("")}
        <line class="wk-c" y1="${WK.top - 4}" y2="${WK.bottom}" x1="0" x2="0" visibility="hidden"/><path d="${path}"/>${dots.map((d) => `<circle cx="${wkX(d.i, n).toFixed(1)}" cy="${wkY(d.rate).toFixed(1)}" r="4.5"/>`).join("")}
        <text class="wk-v" x="${wkX(last.i, n) + 9}" y="${wkY(last.rate) + 4}">${Math.round(last.rate)}%</text><text x="${WK.left - 4}" y="${WK.h - 8}">${n - 1} minggu lalu</text><text x="${WK.right + 6}" y="${WK.h - 8}" text-anchor="end">Minggu ini</text></svg></figure>`;
  }
  /** Menunjuk satu minggu di grafik, dengan kursor, jari, atau tombol panah. */
  function touchWeek(fig) {
    if (!fig.dataset.dots) return;
    const dots = fig.dataset.dots.split(" ").map((x) => x.split(":").map(Number)), line = fig.querySelector(".wk-c"), out = fig.querySelector("figcaption span"), svg = fig.querySelector("svg"), all = fig.querySelectorAll("circle");
    let at = dots.length - 1;
    const point = (j, show = true) => { at = j; const x = wkX(dots[j][0], 8); line.setAttribute("x1", x); line.setAttribute("x2", x); line.setAttribute("visibility", show ? "visible" : "hidden"); all.forEach((c, i) => c.classList.toggle("on", show && i === j)); const text = wkText(dots[j][0], dots[j].slice(1)); if (out.innerHTML !== text) out.innerHTML = text; };
    const reset = () => point(dots.length - 1, false);
    svg.addEventListener("pointermove", (e) => { const r = svg.getBoundingClientRect(), x = ((e.clientX - r.left) * WK.w) / r.width; point(dots.reduce((b, d, j) => (Math.abs(wkX(d[0], 8) - x) < Math.abs(wkX(dots[b][0], 8) - x) ? j : b), 0)); });
    svg.addEventListener("pointerdown", (e) => svg.dispatchEvent(new PointerEvent("pointermove", { clientX: e.clientX })));
    svg.addEventListener("pointerleave", reset);
    fig.addEventListener("focus", () => point(at));
    fig.addEventListener("blur", reset);
    fig.addEventListener("keydown", (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); point(Math.min(dots.length - 1, Math.max(0, at + d))); } });
  }
  function weekPart(weeks, pct) {
    const used = weeks.map((w, i) => [w, i]).filter(([w]) => L.SKILLS.some((k) => w[k][1]));
    if (!used.length) return "";
    const table = `<table class="tb"><thead><tr><th></th>${L.SKILLS.map((k) => `<th>${SKILL[k].name}</th>`).join("")}</tr></thead><tbody>${used.map(([w, i]) => `<tr><td>${AGO[i]}</td>${L.SKILLS.map((k) => `<td>${pct(w[k])}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    return `<h2>Ketepatan per minggu</h2>${used.length < 2 ? `${table}<p class="note under">Grafiknya muncul sesudah dua minggu latihan.</p>` : `<p class="note">Berapa persen jawabanmu yang benar. Tunjuk satu titik untuk melihat jumlah soalnya.</p><div class="wks">${L.SKILLS.map((k) => weekChart(k, weeks)).join("")}</div><details class="fold"><summary>Angka tiap minggu <span>${used.length} minggu</span></summary>${table}</details>`}`;
  }

  // Tes penempatan dan saran belajar
  const kindName = (skill, id) => (skill === "struct" ? topicName(id) : (skill === "listen" ? exam.KINDS : exam.TYPES)[id]);
  /** Yang paling perlu dilatih sekarang: satu materi Structure, lalu jenis soal Listening dan Reading yang paling sering salah. Kosong kalau jawabannya belum cukup. */
  function advice() {
    const l = learn(), nx = L.nextTopic(l), out = [];
    if (nx && nx.rate < 0.8) out.push({ skill: "struct", id: nx.id, rate: nx.rate, act: `topic:${nx.id}` });
    for (const k of ["listen", "read"]) {
      const low = Object.entries(L.kindStats(l, k)).filter(([type, [ok, n]]) => n >= 8 && ok / n < 0.8 && kindName(k, type) && L.trainKind(l, k, type).length).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1])[0];
      if (low) out.push({ skill: k, id: low[0], rate: low[1][0] / low[1][1], act: `train:${k}-${low[0]}` });
    }
    return out.sort((a, b) => a.rate - b.rate);
  }
  function placeRow(main = false) {
    const l = learn(), now = L.placeNow(l), r = L.placeResult(l), all = r && r.parts.reduce((s, p) => [s[0] + p.ok, s[1] + p.of], [0, 0]);
    return row({ title: "Tes penempatan", text: now ? `Belum selesai. Berikutnya ${SKILL[now.skill].name}, ${L.qCount(now.left)} soal lagi.` : r ? `Terakhir ${new Date(`${r.at}T00:00`).toLocaleDateString("id-ID", { day: "numeric", month: "long" })}. Ulangi sebulan sekali untuk melihat apa yang sudah berubah.` : "40 soal, sekitar 30 menit: 10 listening, 20 structure (satu untuk tiap materi), dan 10 reading. Sesudahnya ada saran mulai dari mana.",
      state: r && !now ? `${all[0]} dari ${all[1]}` : "", act: "place", label: now ? "Lanjutkan" : r ? "Lihat hasil" : "Mulai tes", main });
  }
  function advicePart() {
    const list = advice();
    return `<h2>Saran belajar</h2>
      <p class="note">${list.length ? "Diambil dari jawabanmu sendiri. Yang paling atas paling perlu dilatih." : "Saran muncul sesudah jawabanmu cukup banyak. Kalau mau langsung tahu mulai dari mana, kerjakan tes penempatan."}</p>
      <ul class="rows">${list.map((x) => row({ title: `${SKILL[x.skill].name}: ${esc(kindName(x.skill, x.id))}`, text: `Baru ${Math.round(100 * x.rate)}% benar.`, act: x.act, label: "Latih 10 soal" })).join("")}${placeRow()}</ul>`;
  }
  /** Tes penempatan: tiga bagian berurutan, boleh dicicil. */
  function place(again) {
    const l = learn();
    if (L.placeResult(l) && again !== "baru") return placeEnd();
    if (!L.placeNow(l)) { L.placeStart(l); save(); }
    const { skill, left } = L.placeNow(l);
    practice(skill, left, `Tes penempatan: ${SKILL[skill].name}`, () => { const n = L.placeNow(learn()); return n ? { label: `Lanjut: ${SKILL[n.skill].name}`, act: () => place() } : { label: "Lihat hasil", act: () => { player.kit.close(); placeEnd(); } }; }, skill === "listen", { each: (answers) => { L.placeSave(learn(), answers); save(); } });
  }
  function placeEnd() {
    const { parts, first } = L.placeResult(learn()), say = (p) => (p.ok / p.of >= 0.8 ? "sudah kuat" : p.ok / p.of >= 0.6 ? "cukup" : "perlu dilatih dulu");
    const weak = [...parts].sort((a, b) => (b.skill === first) - (a.skill === first) || a.ok / a.of - b.ok / b.of).filter((p) => p.miss.length);
    show(shown);
    sheet(`<h2>Hasil tes penempatan</h2><table class="tb"><tbody>${parts.map((p) => `<tr><td>${SKILL[p.skill].name}</td><td>${p.ok} dari ${p.of}</td><td>${say(p)}</td></tr>`).join("")}</tbody></table>
      ${weak.length ? `<p>Mulai dari <b>${SKILL[weak[0].skill].name}</b>. Yang perlu dipelajari lagi:</p><ul class="tx-rules">${weak.map((p) => `<li>${SKILL[p.skill].name}: ${p.miss.slice(0, 4).map((id) => esc(kindName(p.skill, id))).join(", ")}${p.miss.length > 4 ? `, dan ${p.miss.length - 4} lagi` : ""}.</li>`).join("")}</ul>` : "<p>Semuanya benar. Langsung kerjakan paket TOEFL lengkap.</p>"}
      <p class="note under">Tes pendek memberi gambaran awal. Untuk Reading, ulangi soal yang keliru lewat menu “Soal yang pernah salah”.</p>`,
      [...(weak.length ? [[`Latih ${SKILL[weak[0].skill].name}: ${esc(kindName(weak[0].skill, weak[0].miss[0]))}`, "btn-primary", () => (weak[0].skill === "struct" ? topic(weak[0].miss[0]) : train(weak[0].skill, weak[0].miss[0]))]] : []), ["Ulangi tes dengan soal baru", "btn-ghost", () => place("baru")]]);
  }
  /** Hasil satu percobaan utuh tetap sama setelah salah satu bagian dilatih lagi. */
  function scoreTarget() {
    let input;
    const update = n => { learn().targetITP = n; save(); show(shown); };
    const box=sheet(`<h2>Target pribadi</h2><form id="fk-goal"><label for="fk-num">Skor yang dituju, 310 sampai 677</label>
      <input class="text-input" id="fk-num" type="number" min="310" max="677" required value="${learn().targetITP || ""}" placeholder="Misalnya 500">
      <button class="btn btn-primary" type="submit">Simpan target</button></form>`,
      learn().targetITP ? [["Hapus target", "btn-ghost", () => update(null)]] : []);
    input=box.querySelector("#fk-num");
    box.querySelector("form").addEventListener("submit", e => {
      e.preventDefault();
      if (input.reportValidity()) { closeSheet(); update(input.valueAsNumber); }
    });
    input.focus();
  }
  function readinessPanel(l) {
    const {scores,median,hit,details}=Fokus.readiness(l), goal=l.targetITP;
    const forecast=median ? `Estimasi latihan ${median}. Rentang hasil ${Math.min(...scores)}–${Math.max(...scores)}.` :
      `Selesaikan ${3-scores.length} simulasi penuh lagi dengan paket baru untuk melihat estimasi.`;
    const text=goal ? (scores.length ? `Target ${goal} tercapai ${hit} dari ${scores.length} kali.` : `Targetmu ${goal}.`) :
      "Pasang target pribadi untuk memantau konsistensi.";
    const hints = details.flatMap((p,i) => {
      const facts = [];
      if (p.blank !== null) facts.push(p.blank+" kosong");
      if (p.left !== null) facts.push(p.left ? "sisa "+clock(p.left) : "waktu habis");
      return facts.length ? [SKILL[L.SKILLS[i]].name+" · "+facts.join(", ")] : [];
    });
    const advice = details.some(p => p.blank > 0 && p.left === 0) ? "Latih pembagian waktu di bagian yang masih kosong." :
      median && goal ? (hit===3 ? "Konsisten mencapai target latihan pada ketiga paket." : "Target belum tercapai secara konsisten. Tinjau bagian yang paling sering salah.") : "";
    return `<h2>Kesiapan ujian</h2><ul class="rows">${row({title:forecast, text:[text,advice].filter(Boolean).join(" "),act:"target", label:goal?"Ubah target":"Atur target"})}</ul>
    ${hints.length ? `<p class="fk-info"><b>Paket baru terakhir</b> · ${hints.join(" &nbsp; / &nbsp; ")}</p>` : ""}
    <p class="note under">Estimasi memakai nilai tengah dari tiga simulasi penuh terakhir pada paket yang belum dilatih. Ulangan dan tinjauan tanpa kunci tidak dihitung. Hasil ini belum dikalibrasi dengan skor resmi.</p>`;
  }
  function fullHistoryPanel(l) {
    const heading = "<h2>Riwayat simulasi penuh</h2>";
    if (!l.fullLog.length) return heading + '<p class="note">Selesaikan 140 soal lewat Simulasi penuh di Hari ini. Setiap percobaan disimpan terpisah mulai versi ini.</p>';
    const { count, prev, last, change } = L.fullTrend(l);
    const delta = (n) => n > 0 ? `+${n}` : String(n);
    const info = change
      ? `Perubahan jumlah jawaban benar dari paket ${prev.n} ke paket ${last.n} pada percobaan pertama. ${L.SKILLS.map((k, i) => `<b>${SKILL[k].name} ${delta(change[i])}</b>`).join(" · ")}`
      : count ? "Selesaikan satu paket baru lagi untuk membandingkan jawaban benar tiap bagian." : "Perbandingan tersedia setelah dua paket baru selesai.";
    const rows = [...l.fullLog].reverse().map((r) => {
      const date = new Date(r.at).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
      const status = r.fresh === true ? "Baru" : r.fresh === false ? "Pernah dilatih" : "Riwayat lama";
      return `<tr><td>${date}<br><span class="muted">Paket ${r.n} · ${status}</span></td>${r.parts.map((p) => `<td>${p.last}/${p.of}</td>`).join("")}<td>${L.fullResult(l, r).total}</td></tr>`;
    });
    const table = (data) => `<div class="full-scores"><table class="tb"><thead><tr><th>Tanggal</th><th>Listening</th><th>Structure</th><th>Reading</th><th>Estimasi</th></tr></thead><tbody>${data.join("")}</tbody></table></div>`;
    return `${heading}<p class="note">${info}</p>${table(rows.slice(0, 5))}
      ${rows.length > 5 ? `<details class="fold"><summary>${rows.length - 5} simulasi sebelumnya</summary>${table(rows.slice(5))}</details>` : ""}
      <p class="note under">Setiap baris mencatat satu simulasi 140 soal. Perbandingan memakai dua paket baru terakhir. Kesulitan tiap paket bisa berbeda. Estimasi SpeakFlow belum dikalibrasi dengan hasil ujian resmi.</p>`;
  }
  function renderProgress() {
    const l = learn();
    const days = Array.from({ length: 7 }, (_, i) => L.shift(today(), -i));
    const nm = (k) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
    const cell = (n) => (n ? n : '<span class="nil">0</span>');
    const tests = Object.entries(l.toefl).map(([id, r]) => { const w = ITP.where(id), t = w ? null : L.SETS[id]; return w || t ? { r, title: w ? packName(w.skill, w.n) : t.title, skill: (w || t).skill } : null; }).filter(Boolean).sort((a, b) => b.r.at.localeCompare(a.r.at));
    // Ketepatan per jenis soal, dari jawaban terakhir setiap soal
    const kinds = {};
    L.SKILLS.forEach((k) => Object.entries(L.kindStats(l, k)).forEach(([type, [ok, n]]) => { const name = (k === "listen" ? exam.KINDS : k === "struct" ? STRUCT.NAMES : exam.TYPES)[type]; if (!name) return; const x = kinds[`${k} ${name}`] = kinds[`${k} ${name}`] || { k, type, skill: SKILL[k].name, name, n: 0, ok: 0 }; x.n += n; x.ok += ok; }));
    const weeks = L.weekStats(l, 8), pct = ([ok, n]) => (n ? `${Math.round((100 * ok) / n)}%` : '<span class="muted">belum</span>');
    const canTrain = (x) => x.ok < x.n && L.trainKind(l, x.k, x.type).length;
    const totals = L.PACKS.map((n) => [n, L.itpTotal(l, n)]).filter(([, x]) => x);
    const reports = l.speak.reports.slice(-8).reverse();
    const speeds = Object.entries(l.baca).filter(([id, r]) => r.speed && L.readById[id]).sort((a, b) => b[1].at - a[1].at).slice(0, 8);
    const weak = Object.values(kinds).filter((x) => x.n >= 3).sort((a, b) => a.ok / a.n - b.ok / b.n);
    const root = page("progress", `<h1>Progres</h1>
      ${advicePart()}
      ${fullHistoryPanel(l)}
      ${readinessPanel(l)}
      <h2>Tujuh hari terakhir</h2>
      <table class="tb week"><thead><tr><th>Hari</th><th>Verb</th><th>Listening</th><th>Structure</th><th>Reading</th><th>Bacaan</th><th>Speaking</th></tr></thead><tbody>${days.map((k, i) => { const d = l.days[k] || {}; return `<tr><td>${i ? nm(k).toLocaleDateString("id-ID", { weekday: "short", day: "numeric" }) : "Hari ini"}</td><td>${cell(d.vocab)}</td><td>${cell(d.listen)}</td><td>${cell(d.struct)}</td><td>${cell(d.read)}</td><td>${cell(d.baca)}</td><td>${cell(d.voice)}</td></tr>`; }).join("")}</tbody></table>
      <p class="note under">Listening, structure, dan reading: soal yang benar. Bacaan: bacaan santai yang selesai. Speaking: kalimat yang diucapkan.</p>
      ${weekPart(weeks, pct)}
      <h2>Ketepatan per jenis soal</h2>
      ${weak.length ? `<p class="note">Dari jawaban terakhirmu. Yang paling atas paling perlu dilatih.</p><table class="tb kinds"><tbody>${weak.map((x) => `<tr><td>${x.name}<br><span class="muted">${x.skill}</span></td><td>${x.ok} dari ${x.n}</td><td>${Math.round((100 * x.ok) / x.n)}%</td><td>${canTrain(x) ? `<button class="btn btn-ghost" data-act="train:${x.k}-${x.type}" aria-label="Latih ${esc(x.name)}">Latih</button>` : ""}</td></tr>`).join("")}</tbody></table>` : '<p class="muted">Muncul setelah beberapa soal listening, structure, atau reading.</p>'}
      <h2>Kecepatan membaca</h2>
      ${speeds.length ? `<table class="tb"><tbody>${speeds.map(([id, r]) => `<tr><td>${en(L.readById[id].title)}</td><td class="muted">${new Date(r.at).toLocaleDateString("id-ID", { day: "numeric", month: "short" })}</td><td>${r.speed} kata per menit</td></tr>`).join("")}</tbody></table><p class="note under">Perkiraan dari bacaan santai yang dibaca sendiri, termasuk waktu membuka arti kata.</p>` : '<p class="muted">Muncul setelah kamu menyelesaikan bacaan santai tanpa dibacakan.</p>'}
      <h2>Rapor speaking</h2>
      ${reports.length ? `<table class="tb sp-hist"><thead><tr><th>Latihan</th><th>Ucapan</th><th>Lancar</th><th>Kata</th><th>Isi</th><th>Grammar</th><th>Rata-rata</th></tr></thead><tbody>${reports.map((r) => `<tr><td>${esc(r.title)}<br><span class="muted">${nm(r.date).toLocaleDateString("id-ID", { day: "numeric", month: "short" })}</span></td>${["ucap", "lancar", "kata", "isi", "grammar"].map((k) => { const x = r.list.find((y) => y.key === k); return `<td>${x && x.score ? x.score : '<span class="nil">0</span>'}</td>`; }).join("")}<td>${num(r.avg)}</td></tr>`).join("")}</tbody></table><p class="note under">Nilai 1 sampai 5, perkiraan aplikasi. Angka 0 berarti tidak dinilai.</p>` : '<p class="muted">Muncul setelah latihan bicara di Tahap 3 sampai 6.</p>'}
      <h2>Simulasi TOEFL</h2>
      ${tests.length ? `<table class="tb"><thead><tr><th>Paket</th><th>Terakhir</th><th>Terbaik</th><th>Perkiraan skor</th></tr></thead><tbody>${tests.slice(0, 15).map((t) => { const r = t.r; const s = t.skill ? L.itpScore(r.last, t.skill, r.of) : null; return `<tr><td>${esc(t.title)}</td><td>${r.last} dari ${r.of}</td><td>${r.best} dari ${r.bestOf || r.of}</td><td>${s ? `sekitar ${s.score}` : "tidak dihitung"}</td></tr>`; }).join("")}</tbody></table>${tests.length > 15 ? '<p class="note under">Lima belas simulasi terakhir. Sisanya ada di halaman Listening, Structure, dan Reading.</p>' : ""}${totals.length ? `<h3>Gabungan latihan per paket</h3><table class="tb"><tbody>${totals.map(([n, x]) => `<tr><td>Paket ${n}</td><td>sekitar ${x}</td></tr>`).join("")}</tbody></table><p class="note under">Menggabungkan hasil terakhir tiap bagian, termasuk latihan Structure 50 soal. Angka ini bisa berubah saat kamu mengulang satu bagian. Hasil simulasi penuh tetap tersimpan terpisah.</p>` : ""}` : '<p class="muted">Belum ada simulasi. Mulai dari halaman Listening, Structure, atau Reading setelah beberapa hari latihan.</p>'}
      <h2>Pencapaian</h2>
      <table class="tb"><tbody>${L.badges(l).map((b) => `<tr><td>${esc(b.name)}</td><td>${b.value} ${b.unit}</td><td class="muted">${b.tier === b.max ? "semua target tercapai" : `target berikutnya ${b.next}`}</td></tr>`).join("")}</tbody></table>
      <h2>Cadangan kemajuan</h2>
      <p class="note">${Ears.web ? "Kemajuanmu disimpan di browser ini saja." : "Kemajuanmu disimpan di browser dan dicadangkan ke folder <strong>kemajuan</strong> di laptop ini."} Supaya bisa dilanjutkan di HP atau laptop lain, simpan jadi berkas di sini, lalu masukkan berkasnya di sana. Isinya digabungkan, jadi yang sudah ada tidak hilang.</p>
      <ul class="rows">
        ${row({ title: "Simpan ke berkas", text: state.fileAt ? `Terakhir disimpan ${nm(state.fileAt).toLocaleDateString("id-ID", { day: "numeric", month: "long" })}.` : "Belum pernah disimpan.", act: "file:simpan", label: "Simpan" })}
        ${row({ title: "Masukkan dari berkas", text: "Pilih berkas speakflow-kemajuan dari perangkat lain.", act: "file:buka", label: "Pilih berkas" })}
      </ul>`);
    wire(root, go);
    root.querySelectorAll(".wk").forEach(touchWeek);
  }

  // ---------- Umum ----------
  let shown = "today";
  const VIEW = { today: renderToday, speaking: renderSpeaking, listening: renderListen, structure: renderStructure, reading: renderReading, verb: renderVerb, basic: renderBasic, progress: renderProgress };
  function show(tab) { shown = tab; if (VIEW[tab]) VIEW[tab](); }

  function bind() {
    $("lnSheet").addEventListener("click", (e) => { if (e.target === $("lnSheet")) closeSheet(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("lnSheet").classList.contains("hidden")) closeSheet(); });
    $("tab-verb").addEventListener("click", (e) => {
      const s = e.target.closest("[data-say]"), w = e.target.closest("[data-word]");
      if (s) player.say(s.dataset.say);
      if (w) { const x = L.wordByEn[w.dataset.word]; player.say(x.ex ? `${x.en}. ${x.ex}` : x.en); }
    });
    const used = L.rollStreak(learn());
    if (used) toast("Kemarin terlewat, tetapi hitungan harimu tetap aman.");
    save();
  }
  return { bind, show, refresh: () => show(shown), settle, ahead: () => exam.ahead(L.drillToday(learn(), "listen").left), onStatus: () => { if (shown === "listening") renderAi(); if (shown === "speaking" && Ears.web) renderEar(); } };
};
