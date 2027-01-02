/* Layar listening, structure, dan reading TOEFL: latihan dengan pembahasan langsung, dan simulasi berwaktu. Soalnya dari toefl.js, struktur.js, reading.js, dan paket ITP di itp.js. Kerangkanya dari play.js, stabilo dan penanya dari coret.js, dan PDF-nya dari pdf.js. */
const createExam = (kit, ctx) => {
  "use strict";
  const { learn, save } = ctx;
  const coret = createCoret({ learn, save, el: kit.el });
  const pdf = createPdf(coret);
  const PDF_NOTE = "Isinya bacaan dengan coretanmu, soal yang kosong lagi untuk dikerjakan ulang, dan kunci jawaban di halaman belakang.";
  const PDF_STRUCT = "Isinya semua soal dengan coretanmu, lalu kunci jawaban dan pembahasannya di halaman belakang.";
  const L = LearnCore;
  const { el, esc, wait } = kit;
  const RATE = 0.82, SLOW = 0.64; // sekitar 165 dan 130 kata per menit
  const ABCD = "ABCD";
  const MODELS = L.BANK.listen.parts.filter((p) => p.model);
  const NAMES = { ...Object.fromEntries(MODELS.map((p) => [p.id, p.title])), respons: "Pilih balasan yang tepat", pendek: "Percakapan pendek", panjang: "Percakapan", umum: "Pengumuman", kuliah: "Kuliah singkat", utuh: "Bacaan ITP", akademik: "Bacaan akademik" };
  const TYPES = Object.fromEntries(Object.entries(KUPAS.TYPES).map(([k, t]) => [k, t[0]]));
  KUPAS.use(L.askSign);
  const SECTION = { pilih: "Structure, pilihan ganda", salah: "Written Expression, error analysis" };
  const WHO = { m: "Laki-laki", f: "Perempuan", n: "Narator" };
  let turn = 0;

  /** Kuliah dan pengumuman sebagian dibacakan logat Inggris, karena TOEFL juga memakai logat selain Amerika. */
  const british = (g) => /^(umum|kuliah)$/.test(g.kind) && g.lines.every((l) => l.voice === "f") && [...g.id].reduce((n, c) => n + c.charCodeAt(0), 0) % 2 === 0;
  const voiceOf = (g, l) => (l.voice === "f" && british(g) ? "n" : l.voice);
  const narrator = (g) => (british(g) ? "m" : "n");
  const clips = (g, withIntro = true) => [...(withIntro && g.intro ? [{ en: g.intro, voice: narrator(g) }] : []), ...g.lines.map((l) => ({ en: l.en, voice: voiceOf(g, l) }))];
  /** Part A: dua orang berbicara, lalu narator membacakan satu pertanyaan. */
  const partA = (g) => g.kind === "pendek" || MODELS.some((p) => p.id === g.kind);
  const spoken = (g) => [...clips(g), ...(partA(g) ? [{ en: g.qs[0].q, voice: narrator(g) }] : [])];
  const preload = (g) => { if (g && Ears.ready("tts")) spoken(g).forEach((c) => Promise.resolve(Ears.clip(c.en, RATE, c.voice)).catch(() => {})); }; // yang gagal diambil dicoba lagi saat diputar

  /** Versi web: rekaman soal listening hari ini diambil lebih dulu, satu per satu, supaya tidak menunggu di tengah latihan dan tetap jalan kalau internetnya putus. */
  async function ahead(groups) { for (const g of groups) for (const c of spoken(g)) { try { await Ears.clip(c.en, RATE, c.voice); } catch { if (!navigator.onLine) return; } } }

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

  /** Teks soalnya. Structure: titik-titik menjadi garis kosong, dan empat bagian error analysis menjadi tombol bergaris bawah dengan hurufnya. */
  const asks = (q) => (q.cut ? q.cut.map((t, i) => (i % 2 ? `<button class="mk" aria-pressed="false"><span>${esc(t)}</span><kbd>${ABCD[(i - 1) / 2]}</kbd></button>` : esc(t))).join("") : esc(q.q).replace("___", '<span class="gap" role="img" aria-label="titik-titik">......</span>'));
  /** Kalimat structure yang sudah benar, dengan jawabannya disorot. */
  const whole = (q) => q.full.map((t, i) => (i === 1 && t ? `<b>${esc(t)}</b>` : esc(t))).join("");
  /** Jawaban yang benar dalam kata-kata. Untuk error analysis: bagian yang salah dan perbaikannya. */
  const answer = (q) => (q.cut ? `<span lang="en">${esc(q.right)}</span> ${q.fix ? `diganti <b lang="en">${esc(q.fix)}</b>` : "harus dihapus"}` : `<b lang="en">${esc(q.right)}</b>`);

  /** Kenapa bukan pilihan yang lain. said: yang dipilih, supaya mudah ditemukan. */
  const notList = (rows, said) => (rows.length ? `<ul class="tq-not" aria-label="Kenapa bukan yang lain">${rows.map(([k, t, why]) => `<li${t === said ? ' class="mine"' : ""}>${k ? `<b>${k}</b>` : ""}<span><b lang="en">${esc(t)}</b> ${esc(why)}</span></li>`).join("")}</ul>` : "");
  /** Kenapa pilihan yang lain salah. Alasan Structure ada di bahas.js. Di Listening dan Reading (g diisi) pilihanmu yang salah langsung dijelaskan, sisanya dilipat karena soalnya banyak dalam satu layar. */
  function others(q, said, g = null) {
    if (!g) return "";
    const rows = JEBAKAN.rest(q, g), rest = rows.filter((r) => r[1] !== said);
    return notList(rows.filter((r) => r[1] === said), said) + (rest.length ? `<details class="tq-more"><summary>Kenapa bukan yang lain</summary>${notList(rest)}</details>` : "");
  }

  // ---------- Pembahasan lengkap Structure (bahas.js dan pola.js) ----------
  /** *kata* = bahasa Inggris, **kata** = tebal, ___ = titik-titik. */
  const rich = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b lang="en">$1</b>').replace(/\*(.+?)\*/g, '<i lang="en">$1</i>').replace(/<i lang="en">-/g, '<i class="bh-i" lang="en">-').replace(/___/g, '<span class="gap" role="img" aria-label="titik-titik">......</span>');
  /** Tanpa tanda bintang, untuk tempat yang hanya menampilkan teks biasa. */
  const plain = (t) => esc(t.replace(/\*/g, ""));
  const english = (t) => `<span lang="en">${esc(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>").replace(/___/g, '<span class="gap" role="img" aria-label="titik-titik">......</span>')}</span>`;
  /** Inti kalimat dengan satu isian. ok: isiannya benar. */
  function coreLine(frame, t, ok) {
    // Tandai isian lebih dulu supaya huruf awal dan tanda baca mengikuti BAHAS.fill,
    // termasuk ketika kata yang sama muncul di bagian lain kalimat.
    const text = BAHAS.fill(frame, t ? `\uE000${t}\uE001` : "");
    const html = esc(text).replace("\uE000", "<b>").replace("\uE001", "</b>");
    return `<p class="bh-core ${ok ? "ok" : "no"}" lang="en">${html}</p>`;
  }
  /** Satu pola: rumus, aturan, cara mengenali, contoh, dan pasangan yang sering tertukar. short: hanya rumus, aturan, dan contohnya. */
  function patternBody(p, short = false) {
    const pair = ([en, why]) => `<li>${english(en)}<span class="muted">${rich(why)}</span></li>`;
    // Titik koma juga petunjuk grammar (misalnya sebelum however). Jangan memotong entitas HTML.
    const formula = p.r && rich(p.r.replace(/; /g, ";\n")).replace(/\n/g, "<br>");
    return `${p.r ? `<p class="bh-r"><b>Rumus</b> ${formula}</p>` : ""}${p.a.map((t) => `<p>${rich(t)}</p>`).join("")}${short ? "" : p.k.map((t) => `<p><b>Cara mengenali.</b> ${rich(t)}</p>`).join("")}${p.c.length ? `<h4>Contoh kalimat</h4><ul class="bh-pair">${p.c.map(pair).join("")}</ul>` : ""}${!short && p.b.length ? `<h4>Bandingkan</h4><ul class="bh-pair">${p.b.map(pair).join("")}</ul>` : ""}${short ? "" : p.x.map((t) => `<p><b>Hati-hati.</b> ${rich(t)}</p>`).join("")}`;
  }
  /** Soal pendek dengan pola yang sama. Tidak masuk nilai. from: nomor soal pendek yang pertama ditampilkan. */
  function probe(p, from = 0) {
    const box = el("section", "bh-try", "<h3>Coba pola yang sama</h3>");
    let at = from % p.t.length;
    const show = () => {
      const [q, right, wrong, why] = p.t[at], flip = (q.length + at) % 2, both = flip ? [wrong, right] : [right, wrong];
      const body = el("div", "bh-q", `<p>${english(q)}</p>`), row = el("div", "bh-two"), out = el("div", "bh-out");
      out.setAttribute("aria-live", "polite");
      const btns = both.map((t) => {
        const b = el("button", "tq-opt", `<span lang="en">${esc(t || "(tanpa kata)")}</span>`);
        b.type = "button";
        b.addEventListener("click", () => {
          btns.forEach((x, i) => { x.disabled = true; x.classList.toggle("right", both[i] === right); x.classList.toggle("bad", x === b && t !== right); });
          out.innerHTML = `<p><b>${t === right ? "Benar." : "Belum tepat."}</b> ${rich(why)}</p>`;
          if (p.t.length > 1) { const more = el("button", "link-btn", "Satu lagi"); more.type = "button"; more.addEventListener("click", () => { at = (at + 1) % p.t.length; body.remove(); show(); box.querySelector(".tq-opt").focus({ preventScroll: true }); }); out.append(more); }
        });
        return b;
      });
      row.append(...btns);
      body.append(row, out);
      box.append(body);
    };
    show();
    return box;
  }
  /** Empat langkah mengerjakan soal pilihan ganda (langkah.js): hitung, posisi, pola, makna. */
  function steps(q, d, k, letter) {
    const list = (a) => a.map((t) => `<b lang="en">${esc(t)}</b>`).join(", ");
    const { base, rows, notes, left } = k, gone = q.options.map((_, i) => i).filter((i) => !left.includes(i)), name = (i) => (letter(i) ? letter(i) : `<b lang="en">${esc(q.options[i])}</b>`), join = (a) => (a.length > 1 ? `${a.slice(0, -1).map(name).join(", ")} dan ${name(a[a.length - 1])}` : name(a[0]));
    const head = base.v.length || base.c.length ? `Di luar titik-titik sudah ada ${[base.v.length ? `kelompok verb ${list(base.v)}` : "", base.c.length ? `penanda hubungan ${list(base.c)}` : ""].filter(Boolean).join(" dan ")}${base.v.length ? "" : ", tetapi belum ada verb"}.` : "Di luar titik-titik belum ada kelompok verb atau penanda hubungan yang dihitung.";
    const table = `<div class="bh-count"><table><caption class="sr">Hitungan kelompok verb dan penanda hubungan untuk tiap pilihan</caption><thead><tr><th scope="col">Kalau diisi</th><th scope="col">Verb</th><th scope="col" title="Conjunction dan penanda hubungan lain yang dihitung">Conj.</th><th scope="col">Hasil</th></tr></thead><tbody>${rows.map((r, i) => `<tr class="${r.d ? "no" : "ok"}"><th scope="row">${letter(i)} <span lang="en">${esc(q.options[i])}</span></th><td>${r.v}</td><td>${r.c}</td><td>${LANGKAH.verdict(r)}</td></tr>`).join("")}</tbody></table></div>`;
    const end = left.length === 1 ? `Hanya ${name(left[0])} yang pas. Langkah berikutnya untuk memastikan.` : !gone.length ? "Semua pilihan pas, jadi hitungan belum membuang apa pun. Yang menentukan langkah berikutnya." : `${join(gone)} gugur. Tinggal ${join(left)}.`;
    const step = (title, html) => `<li><h3>${title}</h3>${html}</li>`;
    return el("ol", "bh-steps", [
      step("Hitung", `<p>${head} Kolom Conj. menghitung conjunction dan penanda hubungan lain dalam latihan ini. Jumlah verb satu lebih banyak berarti hitungannya cocok. Tetap periksa struktur dan maknanya.</p>${table}${notes.map((t) => `<p>${rich(t)}</p>`).join("")}<p>${end}</p>`),
      step("Posisi", `<p>${rich(k.posisi)}</p>${k.inti ? `<p>${rich(k.inti)}</p>` : ""}`),
      step("Pola", `${d.clue.length ? `<p class="bh-clue">Petunjuknya: ${d.clue.map((t) => `<mark lang="en">${esc(t)}</mark>`).join(" dan ")}</p>` : ""}<p>${rich(d.yes)}</p>`),
      step("Makna", `<p lang="en">${whole(q)}</p>${d.arti ? `<p>${esc(d.arti)}</p>` : ""}`),
    ].join(""));
  }

  // Soal dan alasan pilihan tetap berasal dari BAHAS. Materi pembanding mengikuti ID pola
  // yang diuji, termasuk bila topik asal soal berbeda. Hanya muncul setelah penilaian.
  function bedah(q, pick, d, k) {
    const m = L.bedah(d.pola.id);
    if (!m) return null;
    const en = t => `<b lang="en">${esc(t)}</b>`;
    const checks = [];
    if (k) {
      const key = k.rows[q.answer];
      const labels = v => v.map(en).join(", ");
      checks.push(`<b>Di luar isian</b> · ${k.base.v.length ? `Tandai ${labels(k.base.v)} sebagai kelompok verb` : "Belum ada kelompok verb yang dihitung"}.`);
      checks.push(`<b>Di dalam isian</b> · ${key.in.v.length ? `Pada ${en(q.right)}, tandai ${labels(key.in.v)} sebagai kelompok verb` : `Isian ${en(q.right)} tidak menambah kelompok verb finite`}.${key.in.c.length ? ` Perhatikan juga penghubung ${labels(key.in.c)}.` : ""}`);
      if (pick >= 0 && pick !== q.answer) {
        const mine = k.rows[pick];
        checks.push(mine.d === 0
          ? `Hitungan ${en(q.options[pick])} juga cocok. Untuk membedakannya dari ${en(q.right)}, uji fungsi dan makna kedua isian. Perhatikan alasan pilihanmu di atas.`
          : `Dengan ${en(q.options[pick])}, hasil latihan ini ${esc(LANGKAH.verdict(mine))}. Uji ulang pasangan subjek dan predikat sebelum memeriksa bentuk katanya.`);
      }
    } else {
      if (pick >= 0 && pick !== q.answer) checks.push(`Pertahankan ${en(q.options[pick])}. Coba perbaiki hanya bagian yang bermasalah, lalu baca lagi kalimat lengkapnya.`);
      checks.push(`<b>Uji satu perubahan</b> · ${q.fix ? `Ganti ${en(q.right)} dengan ${en(q.fix)}` : `Hapus ${en(q.right)}`}. Periksa hubungan bagian itu dengan ${d.clue.map(en).join(" dan ")}.`);
    }
    const panel = el("details", "bh-bedah", `<summary>Bedah pola · ${esc(m.title)}</summary><div>
      <h4>Periksa kalimat ini</h4>${checks.map(t => `<p>${t}</p>`).join("")}
      <h4>Cara mengenali</h4><p>${rich(m.how)}</p>
      <h4>Bandingkan</h4><p>${rich(m.pair)}</p>
      <h4>Uji pemahamanmu</h4><p>${rich(m.test)}</p>
      <details class="tq-more"><summary>Lihat alasannya</summary><p>${rich(m.answer)}</p></details>
    </div>`);
    panel.open = pick < 0 || pick !== q.answer;
    return panel;
  }

  /** Pembahasan yang menanggapi jawabanmu. pick: pilihan yang ditekan, -1 kalau kosong. null kalau pembahasan soal ini belum ada. abc: hurufnya sama dengan yang dulu dilihat. */
  function deep(q, pick, abc = true) {
    const d = typeof BAHAS === "undefined" ? null : BAHAS.of(q);
    if (!d || !d.pola) return null;
    const box = el("div", "bh"), good = pick === q.answer, miss = pick >= 0 && !good, letter = (i) => (abc ? `<b>${ABCD[i]}</b>` : ""), word = (i) => `${letter(i)} <b lang="en">${esc(q.options[i])}</b>`;
    const k = typeof LANGKAH === "undefined" ? null : LANGKAH.of(q), topic = esc(STRUCT.NAMES[q.type].toLowerCase());
    box.dataset.topic = d.pola.title;
    const part = (title, html, tone = "") => box.append(el("section", tone, `<h3>${title}</h3>${html}`));
    const line = (i) => `<li>${letter(i)}<span><b lang="en">${esc(q.options[i])}</b> ${rich(BAHAS.why(q, i))}</span></li>`;
    const others = q.options.map((_, i) => i).filter((i) => i !== q.answer && i !== pick);
    const clue = d.clue.length ? `<p class="bh-clue">Petunjuknya: ${d.clue.map((t) => `<mark lang="en">${esc(t)}</mark>`).join(" dan ")}</p>` : "";
    if (miss) part(`Pilihanmu: ${word(pick)}`, q.cut ? `<p>Bagian ini sudah benar. ${rich(BAHAS.why(q, pick))}</p>` : `${coreLine(d.frame, q.options[pick], false)}<p>${rich(BAHAS.why(q, pick))}</p>`, "bh-you");
    if (k) {
      part(`Yang benar: ${word(q.answer)}`, coreLine(d.frame, q.right, true), "bh-key");
      box.append(el("section", "bh-how", `<h3>Cara mengerjakannya</h3>`));
      box.lastChild.append(steps(q, d, k, letter));
      if (others.length) part(good ? "Kenapa pilihan lain salah" : "Pilihan yang lain", `<ul class="tq-not">${others.map(line).join("")}</ul>`);
    } else {
      part(q.cut ? `Yang salah: ${word(q.answer)}${q.fix ? `, diganti <b lang="en">${esc(q.fix)}</b>` : ", harus dihapus"}` : `Yang benar: ${word(q.answer)}`, `${clue}${q.cut ? coreLine(d.frame, q.right, false) : ""}${coreLine(d.frame, q.cut ? q.fix : q.right, true)}<p>${rich(d.yes)}</p>`, "bh-key");
      if (others.length) part(good && q.cut ? "Bagian yang lain sudah benar" : q.cut ? "Bagian yang lain" : "Pilihan yang lain", `<ul class="tq-not">${others.map(line).join("")}</ul>`);
      box.append(el("section", "st-full", `<h3>Kalimat yang benar</h3><p lang="en">${whole(q)}</p>${d.arti ? `<p>${esc(d.arti)}</p>` : ""}<p class="pl-note">Materi: ${topic}</p>`));
    }
    const title = `Aturannya: ${esc(d.pola.title.toLowerCase())}`, open = miss || pick < 0;
    const rule = el(open ? "section" : "details", "bh-rule", open ? `<h3>${title}</h3>${patternBody(d.pola, true)}<details class="tq-more"><summary>Cara mengenali dan pembandingnya</summary><div>${patternBody({ ...d.pola, r: "", a: [], c: [] })}</div></details>` : `<summary>${title}</summary><div>${patternBody(d.pola)}</div>`);
    const extra = bedah(q, pick, d, k);
    if (extra) box.append(extra);
    box.append(rule);
    if (k) box.append(el("p", "pl-note", `Materi: ${topic}`));
    if (d.pola.t.length) box.append(probe(d.pola, [...q.id].reduce((n, c) => n + c.charCodeAt(0), 0)));
    return box;
  }

  // ---------- Pembahasan bertahap Reading (kupas.js) ----------
  const isRead = (g) => !!g && /^(utuh|akademik)$/.test(g.kind);
  /** Satu kalimat bacaan dengan warnanya. extra: { from, to, c } tambahan, misalnya kata yang ditanyakan. */
  function colored(g, q, i, extra = []) {
    const en = g.lines[i].en, a = L.askedAt(g, q);
    const all = [...(a && a.line === i ? [{ from: a.from, to: a.to, c: "v" }] : []), ...extra, ...KUPAS.marks(g, q, i)].sort((x, y) => x.from - y.from);
    let at = 0, html = "";
    all.forEach((m) => { if (m.from < at) return; html += `${esc(en.slice(at, m.from))}<mark class="w-${m.c}">${esc(en.slice(m.from, m.to))}</mark>`; at = m.to; });
    return html + esc(en.slice(at));
  }
  const WARNA = { p: "makna yang sama dengan jawaban", k: "kata kunci pertanyaan", v: "kata yang ditanyakan", b: "bukti jawaban", x: "asal jebakan pilihanmu" };
  const legend = (codes, q) => `<p class="w-key">${codes.map((c) => `<span><mark class="w-${c}">abc</mark> ${c === "v" && !/^(kata|rujuk)$/.test(q.type) ? "kosakata penting" : WARNA[c]}</span>`).join("")}</p>`;
  /** Kalimat dengan kata yang ditanyakan diganti jawabannya, untuk soal arti kata dan kata ganti. */
  function swapped(g, q) {
    const c = KUPAS.swap(g, q, L.askedAt(g, q));
    return c && `${esc(c[0])}<mark class="w-p">${esc(c[1])}</mark>${esc(c[2])}`;
  }
  /** Pembahasan satu soal Reading yang menanggapi jawabanmu. null kalau belum dimuat. abc: huruf pilihannya sama dengan yang tadi dilihat. */
  function kupas(q, g, said, abc = true) {
    const d = isRead(g) ? KUPAS.of(q) : null;
    if (!d) return null;
    const box = el("div", "bh kp"), letter = (t) => (abc && q.options ? `<b>${ABCD[q.options.indexOf(t)]}</b> ` : ""), miss = !!said && said !== q.right, type = KUPAS.TYPES[q.type];
    const part = (title, html, tone = "") => box.append(el("section", tone, `<h3>${title}</h3>${html}`));
    const meant = (t) => (q.type === "kata" && KUPAS.arti(t) ? `Artinya "${esc(KUPAS.arti(t))}". ` : "");
    const trapOf = (t) => d.traps[q.wrong.indexOf(t)], tag = (x) => { const [id, en] = KUPAS.TRAPS[x.code]; return `<small class="kp-tag">${id} <span lang="en">(${en})</span></small>`; };
    const shown = (t) => (q.spots && g.lines[q.spots[t]] ? `${esc(t)}` : esc(t));
    if (miss) { const x = trapOf(said); part(`Pilihanmu: ${letter(said)}<b lang="en">${shown(said)}</b>`, `${tag(x)}<p>${meant(said)}${rich(x.why)}</p>${x.line >= 0 && !q.spots && !q.at.includes(x.line) ? `<p class="kp-src">Asalnya: <span lang="en">${esc(g.lines[x.line].en)}</span></p>` : ""}`, "bh-you"); }
    part(`Yang benar: ${letter(q.right)}<b lang="en">${shown(q.right)}</b>`, `<p>${meant(q.right)}${rich(d.why)}</p>`, "bh-key");
    const keys = KUPAS.keys(q), codes = ["v", "k", "p"].filter((c) => q.at.some((i) => colored(g, q, i).includes(`class="w-${c}"`)));
    const proof = q.at.map((i) => `<p class="kp-en"><span lang="en">${colored(g, q, i)}</span>${g.lines[i].id ? `<br><span class="muted">${esc(g.lines[i].id)}</span>` : ""}</p>`).join("");
    const rest = q.wrong.filter((t) => t !== said).sort((a, b) => (q.options ? q.options.indexOf(a) - q.options.indexOf(b) : 0)), again = swapped(g, q);
    const step = (title, html) => `<li><h3>${title}</h3>${html}</li>`;
    box.append(el("section", "bh-how", `<h3>Cara mengerjakannya</h3><ol class="bh-steps">${[
      step("Kata kunci", `<p>Jenis soal: ${esc(type[0].toLowerCase())} (<span lang="en">${type[1]}</span>). ${keys.length ? `Kata kuncinya ${keys.map((k) => `<mark class="w-${/^(kata|rujuk)$/.test(q.type) ? "v" : "k"}" lang="en">${esc(k)}</mark>`).join(" ")}. ` : ""}${esc(type[2])}</p>`),
      step(q.type === "kecuali" ? "Kalimat yang diperiksa" : "Buktinya", proof + (codes.length ? legend(codes, q) : "")),
      again ? step("Masukkan jawabannya", `<p lang="en" class="kp-en">${again}</p><p>${q.type === "kata" ? "Maknanya tetap sama." : "Kalimatnya tetap masuk akal."}</p>`) : d.pairs.length ? step("Padanan maknanya", `<table class="kp-pair"><thead><tr><th scope="col">Di bacaan</th><th scope="col">Di jawaban</th></tr></thead><tbody>${d.pairs.map(([a, b]) => `<tr><td lang="en">${esc(a)}</td><td lang="en">${esc(b)}</td></tr>`).join("")}</tbody></table>`) : "",
      step(miss ? "Dua pilihan yang lain" : "Kenapa pilihan lain salah", `<ul class="tq-not">${rest.map((t) => { const x = trapOf(t); return `<li><span>${letter(t)}<b lang="en">${shown(t)}</b> ${tag(x)}<br>${meant(t)}${rich(x.why)}</span></li>`; }).join("")}</ul>`),
      step("Yang perlu diingat", KUPAS.lesson(q, miss ? said : "").map((t) => `<p>${esc(t)}</p>`).join(""))
    ].join("")}</ol>`));
    return box;
  }
  /** Bedah satu kalimat panjang dari bacaan: subjek dan verb utamanya, supaya sekaligus melatih Structure. */
  function bedahBaca(g, open = false) {
    const c = KUPAS.coreOf(g);
    if (!c) return null;
    const en = g.lines[c.at].en, cut = KUPAS.coreMarks(en, c);
    let at = 0, html = "";
    cut.forEach((m) => { if (m.from < at) return; html += `${esc(en.slice(at, m.from))}<b class="in-${m.c}">${esc(en.slice(m.from, m.to))}<sub>${m.c === "s" ? "S" : "V"}</sub></b>`; at = m.to; });
    const d = el("details", "bh-bedah", `<summary>Bedah satu kalimat panjang (Structure)</summary><div><p lang="en" class="kp-en">${html}${esc(en.slice(at))}</p><p class="muted">${esc(g.lines[c.at].id)}</p><p><b>Subjek utama:</b> <span lang="en">${esc(c.s.join(", "))}</span>. <b>Verb utama:</b> <span lang="en">${esc(c.v.join(", "))}</span>.</p><p>${rich(c.text)}</p></div>`);
    d.open = open;
    return d;
  }

  /** Pertahankan jawaban singkat sambil menunggu berkas materi. Jangan menilai ulang
      atau mengubah soal berikutnya jika pengguna sudah pindah. */
  function waitForExplanation(host, q, pick, abc, show) {
    if (typeof BAHAS === "undefined" || !POLA.files.includes(BAHAS.fileOf(q))) return;
    if (BAHAS.data[q.id]) {
      const detail = deep(q, pick, abc);
      if (detail) show(detail);
      return;
    }
    const note = el("p", "pl-note bh-loading");
    note.setAttribute("role", "status");
    host.append(note);
    const load = async () => {
      note.textContent = "Memuat pembahasan lengkap…";
      const [ok] = await BAHAS.load([q]);
      if (!note.isConnected) return;
      if (!ok) {
        const retry = el("button", "link-btn", "Muat ulang pembahasan");
        retry.type = "button";
        retry.addEventListener("click", load, { once: true });
        note.replaceChildren("Pembahasan lengkap gagal dimuat. ", retry);
        return;
      }
      note.remove();
      const detail = deep(q, pick, abc);
      if (detail) show(detail);
    };
    load();
  }

  /** Pembahasan bacaan harian yang berkasnya belum sampai waktu soalnya dijawab. ready dipanggil hanya kalau soalnya masih di layar. */
  function waitForReading(host, q, g, ready) {
    if (!isRead(g) || KUPAS.of(q) || !KUPAS.fileOf(g.id)) return;
    const note = el("p", "pl-note bh-loading");
    note.setAttribute("role", "status");
    host.append(note);
    const load = async () => {
      note.textContent = "Memuat pembahasan lengkap…";
      const [ok] = await KUPAS.load([g]);
      if (!note.isConnected) return;
      if (KUPAS.of(q)) { note.remove(); return ready(); }
      if (ok !== false) return note.remove();
      const retry = el("button", "link-btn", "Muat ulang pembahasan");
      retry.type = "button";
      retry.addEventListener("click", load, { once: true });
      note.replaceChildren("Pembahasan lengkap gagal dimuat. ", retry);
    };
    load();
  }

  /** Satu soal: pertanyaan dan empat pilihan. */
  function question(q, { no, show = true, onPick, pen = false, g = null }) { // g: rekaman atau bacaannya, untuk menjelaskan pilihan yang salah
    const box = el("div", "tq"), home = pen ? el("div", "tq-in") : box; // tq-in: bagian yang boleh dicoret
    if (pen) box.append(home);
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", `Soal ${no}`);
    home.append(el("p", "tq-q", `<b>${no}</b>${show && q.q ? `<span lang="en"${pen ? ' data-s="0"' : ""}>${asks(q)}</span>` : ""}`));
    if (q.pic) home.append(el("p", "tq-pic", `<img src="${q.pic}" alt="Gambar A sampai D">`));
    let pick = -1, clean = 0; // clean: banyaknya isi kotak sebelum pembahasannya ditempel
    const marks = [...box.querySelectorAll(".mk")]; // error analysis: yang ditekan bagian kalimatnya
    const btns = q.options.map((text, i) => {
      const b = marks[i] || el("button", "tq-opt", `<kbd>${ABCD[i]}</kbd><span lang="en"${pen ? ` data-s="${i + 1}"` : ""}>${esc(text)}</span>`);
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", () => {
        pick = i;
        btns.forEach((x, j) => { x.classList.toggle("on", j === i); x.setAttribute("aria-pressed", j === i ? "true" : "false"); });
        onPick();
      });
      if (!marks.length) home.append(b);
      return b;
    });
    const view = {
      box, q, tell: () => { if (!box.querySelector(".tq-q span")) box.querySelector(".tq-q").insertAdjacentHTML("beforeend", `<span lang="en">${esc(q.q)}</span>`); }, text: (s) => { box.querySelector(".tq-q span").textContent = s; }, label: (i, s) => { btns[i].querySelector("span").textContent = s; }, value: () => pick, ok: () => pick === q.answer,
      set: (i) => { if (!btns[i]) return; pick = i; btns[i].classList.add("on"); btns[i].setAttribute("aria-pressed", "true"); },
      choose: (i) => { if (btns[i] && !btns[i].disabled) { btns[i].focus({ preventScroll: true }); btns[i].click(); } },
      lock: () => btns.forEach((b) => { b.disabled = true; }),
      reveal: (target = box) => {
        btns.forEach((b, i) => { b.disabled = true; b.classList.toggle("right", i === q.answer); b.classList.toggle("bad", i === pick && pick !== q.answer); });
        const status = pick === q.answer ? "Benar." : `${pick < 0 ? "" : "Belum tepat. "}${q.cut ? "Yang salah" : "Jawabannya"} ${ABCD[q.answer]}.`;
        const tone = pick === q.answer ? "ok" : "no";
        const full = kupas(q, g, pick < 0 ? "" : q.options[pick]);
        clean = target.children.length;
        target.append(el("p", `tq-why ${tone}`, `<b>${status}</b>${full ? "" : ` ${plain(q.why)}`}`));
        if (full) return target.append(full);
        target.insertAdjacentHTML("beforeend", others(q, q.options[pick], g));
        if (!g && target !== box) waitForExplanation(target, q, pick, true, (full) => {
          const heading = el("h2", `tq-why ${tone}`, `<b>${status}</b><span class="st-caption">Pembahasan <small><button type="button" class="link-btn" title="Buka rumus dan contoh">${esc(full.dataset.topic)}</button></small></span>`);
          heading.querySelector("button").addEventListener("click", () => {
            const rule = full.querySelector(".bh-rule");
            if (rule.matches("details")) rule.open = true;
            const extra = rule.querySelector("details.tq-more");
            if (extra) extra.open = true;
            rule.tabIndex = -1;
            rule.focus({ preventScroll: true });
            rule.scrollIntoView({ block: "start" });
          });
          target.replaceChildren(heading, full);
        });
      },
      /** Menyusun ulang pembahasan di kotak soal, sesudah berkasnya sampai. */
      again: () => { [...box.children].slice(clean).forEach((n) => n.remove()); view.reveal(); }
    };
    return view;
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

  /** Kunci sebuah model soal: kata mana yang menentukan jawabannya. Pasangan bunyi bisa didengar bergantian. */
  function keyBox(g) {
    const m = MODELS.find((p) => p.id === g.kind);
    if (!m) return [];
    const box = el("section", "km", `<h3>Model soal: ${esc(m.title.toLowerCase())}</h3>`), list = el("ul");
    const word = (text) => { const b = el("button", "km-say", `${SPEAKER}<span lang="en">${esc(text)}</span>`); b.addEventListener("click", () => { quiet(); kit.say(text, { voice: "f", rate: RATE }); }); return b; };
    g.qs[0].pairs.forEach(([a, b]) => {
      const li = el("li");
      if (m.id !== "bunyi") li.innerHTML = `<b lang="en">${esc(a)}</b> = ${m.id === "sinonim" ? `<b lang="en">${esc(b)}</b>` : esc(b)}`;
      else if (a.toLowerCase() === b.toLowerCase()) li.append(word(a), el("span", "", "katanya sama, artinya beda"));
      else li.append(word(a), el("span", "", "mirip dengan"), word(b));
      list.append(li);
    });
    box.append(list, el("p", "pl-note", esc(m.about)));
    return [box];
  }

  // ---------- Latihan ----------
  /** Nilai per model soal, dan saran untuk yang paling banyak salah. */
  function byModel(list, answers) {
    const rows = MODELS.map((m) => { const qs = list.filter((g) => g.kind === m.id).flatMap((g) => g.qs); return { m, of: qs.length, ok: qs.filter((q) => answers[q.id]).length }; }).filter((x) => x.of);
    if (rows.length < 2) return "";
    const low = Math.min(...rows.map((x) => x.ok / x.of)), weak = low < 1 ? rows.filter((x) => x.ok / x.of === low) : [];
    return `<table class="tb"><tbody>${rows.map((x) => `<tr><td>${esc(x.m.title)}</td><td>${x.ok} dari ${x.of}</td></tr>`).join("")}</tbody></table>${weak.length ? `<h3>Yang perlu dilatih lagi</h3>${weak.map((x) => `<p><b>${esc(x.m.title)}.</b> ${esc(x.m.about)}</p>`).join("")}` : ""}`;
  }
  /** Lama menjawab, dari soal tampil sampai diperiksa. Waktu membaca pembahasan tidak ikut, dan yang ditinggal lama dihitung paling banyak lima menit. exam: jatah per soal di ujian ITP. */
  function stopwatch(exam) {
    let sum = 0, n = 0, from = 0;
    return { exam, start: () => { from = Date.now(); }, stop: () => { sum += Math.min(300, (Date.now() - from) / 1000); n += 1; }, each: () => Math.max(1, Math.round(sum / Math.max(1, n))) };
  }
  /** Soal yang jawaban terakhirnya salah. Ditanyakan sebelum jawaban barunya disimpan. */
  const wasWrong = (q) => learn().ans[q.id] === 0;
  const FIXED = "Dulu soal ini salah, sekarang sudah benar.";
  /** Halaman hasil sesudah latihan. */
  function ending({ title, answers, total, onFinish, page: where, extra = "", paper = null, note = PDF_NOTE, pace = null }) {
    kit.state("end");
    const out = onFinish(answers);
    const right = Object.values(answers).filter(Boolean).length;
    kit.stage(el("div", "pl-end", `<h2>${esc(title)}</h2><p class="pl-score"><b>${right} dari ${total}</b> benar</p>${pace && total >= 5 ? `<p>Rata-rata ${pace.each()} detik per soal. Di ujian jatahnya sekitar ${pace.exam} detik.</p>` : ""}${extra}${(out.notes || []).map((n) => `<p class="pl-win">${esc(n)}</p>`).join("")}<p class="pl-note">${right === total ? "Semua benar. Lanjut ke latihan berikutnya." : `Soal yang salah tersimpan. Kamu bisa mengulanginya dari halaman ${where}.`}</p>`));
    if (paper) document.querySelector("#plStage .pl-end").append(pdf.button(paper, note));
    kit.progress(total, total, "");
    kit.sfx.end();
    kit.foot({ label: out.next ? out.next.label : "Selesai", act: out.next ? out.next.act : kit.close, side: out.next ? { label: "Cukup dulu", act: kit.close } : null });
  }

  /** Listening. Langsung dibahas setelah setiap rekaman. Rekaman bebas diulang, kecuali once: diputar sekali dan pertanyaannya hanya dibacakan, seperti di ujian ITP. */
  function practice({ groups, title, onGroup, onFinish, once = false }) {
    const list = L.prepGroups(groups);
    const total = list.reduce((n, g) => n + g.qs.length, 0);
    const answers = {};
    const dictation = [];
    let at = 0, done = 0, dictate = false;
    const run = kit.begin({ mode: "toefl", total, saved: true });
    const same = !once && list.every((g) => g.kind === list[0].kind); // kalau jenisnya campur, namanya baru disebut setelah dijawab

    const next = () => {
      quiet();
      const g = list[at++];
      if (!g) {
        const matched = dictation.filter(r => r.same === r.of && !r.extra).length;
        const summary = dictation.length ? `<p><b>Dikte</b> · ${matched} dari ${dictation.length} bagian cocok seluruhnya. Hasil dikte terpisah dari nilai Listening.</p>` : "";
        return ending({ title, answers, total, onFinish, page: "Listening", extra: summary + byModel(list, answers) });
      }
      preload(g); preload(list[at]);
      const first = done + 1, last = done + g.qs.length;
      kit.progress(done, total, g.qs.length > 1 ? `Soal ${first} sampai ${last} dari ${total}` : `Soal ${first} dari ${total}`);
      const page = el("div", "tx");
      const bar = el("div", "tx-play");
      const again = el("button", "btn btn-ghost", `${SPEAKER}Putar lagi`), slow = el("button", "btn btn-ghost", "Putar pelan"), stop = el("button", "btn btn-ghost", "Berhenti");
      const note = el("span", "pl-note", "");
      bar.append(again, slow, stop, note);
      const option = el("label", "bf-opt", '<input type="checkbox">Dikte sebelum pembahasan');
      const enabled = option.querySelector("input");
      enabled.checked = dictate;
      enabled.addEventListener("change", () => { dictate = enabled.checked; });
      bar.append(option);
      let locked = once; // selama belum dijawab, rekamannya tidak bisa diulang
      const go = async (rate) => {
        stop.hidden = locked; again.hidden = slow.hidden = true; note.textContent = locked ? "Dengarkan. Rekaman hanya diputar sekali." : "Rekaman sedang diputar.";
        if (await play(rate === RATE ? spoken(g) : clips(g, false), rate) && kit.is(run)) idle();
      };
      const idle = () => { stop.hidden = true; again.hidden = slow.hidden = locked; note.textContent = locked ? "Pilih jawabanmu." : ""; };
      again.addEventListener("click", () => { quiet(); go(RATE); });
      slow.addEventListener("click", () => { quiet(); go(SLOW); });
      stop.addEventListener("click", () => { quiet(); idle(); });
      const qs = g.qs.map((q, i) => question(q, { g, no: first + i, show: !once, onPick: () => { kit.ready(qs.every((x) => x.value() >= 0)); } }));
      page.append(el("h2", "pl-title", esc(NAMES[partA(g) && !same ? "pendek" : g.kind])), bar, ...qs.map((q) => q.box));
      note.setAttribute("role", "status");
      kit.stage(page);
      kit.state("ask", { letters: true, key: (i) => { const open = qs.find((q) => q.value() < 0) || qs[qs.length - 1]; open.choose(i); } });
      const reveal = (fixed) => {
        if (dictate) { quiet(); kit.stage(page); }
        qs.forEach(q => { q.tell(); q.reveal(); });
        const right = qs.filter((q) => q.ok()).length;
        page.append(...keyBox(g), transcript(g));
        right === qs.length ? kit.sfx.ok() : kit.sfx.no();
        kit.foot({ tone: right === qs.length ? "ok" : "no", msg: `<strong class="pl-head">${qs.length > 1 ? `${right} dari ${qs.length} benar.` : right ? "Benar." : "Belum tepat."}</strong><span>${fixed ? FIXED : "Baca pembahasan dan teksnya sebelum lanjut."}</span>`, label: at < list.length ? "Lanjut" : "Lihat hasil", act: next });
      };
      const check = () => {
        locked = false; quiet(); idle();
        option.remove();
        qs.forEach(q => { q.lock(); answers[q.q.id] = q.ok(); });
        const fixed = qs.length === 1 && qs[0].ok() && wasWrong(qs[0].q);
        onGroup(Object.fromEntries(qs.map(q => [q.q.id, q.ok()])));
        done = last;
        kit.state("done");
        kit.progress(done, total, `Soal ${last} dari ${total}`);
        if (!dictate || !g.lines.length) return reveal(fixed);
        Bukti.dictate({ kit, g, reveal: () => reveal(fixed),
          replay: (line, slow) => { quiet(); kit.say(line.en, { voice: voiceOf(g, line), rate: slow ? SLOW : RATE }); },
          record: (id, r) => { dictation.push(r); learn().bukti[id] = { ...r, at: Date.now() }; save(); }
        });
      };
      kit.foot({ enabled: false, label: "Periksa", act: check, side: { label: "Tidak tahu, lihat jawabannya", act: check } });
      go(RATE);
    };
    next();
  }

  // ---------- Bacaan ----------
  /** Satu bacaan dengan stabilo dan pena. Kata penting bisa ditekan, kecuali yang sedang ditanyakan. sim: tanpa arti, dengan nomor baris seperti di kertas ujian. */
  function passage(g, { sim = false, fresh = false, onLines = null, head = "", evidence = false } = {}) { // head: pengganti judul selama soalnya belum selesai, karena judul bisa membocorkan jawaban
    const box = el("section", "rd-text");
    box.tabIndex = 0;
    box.setAttribute("aria-label", "Bacaan");
    const inner = el("div", "rd-in"), body = el("div"), key = el("div", "rd-key");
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
    let now = null, hits = [], both = false, shown = null, trap = -1, paint = true; // shown: soal yang sedang dibahas, trap: kalimat asal pilihan yang salah
    let finder = null;
    const sentence = (l, i) => {
      const mark = now && asked[now.id] && asked[now.id].line === i ? asked[now.id] : null;
      const locked = g.qs.filter((q) => q.type === "kata" && !done.has(q.id)).map((q) => asked[q.id]);
      const tint = shown && paint ? KUPAS.marks(g, shown, i) : [];
      const gloss = finder?.active ? [] : spots.filter((s) => s.line === i && !cross(s, mark) && !locked.some((x) => cross(s, x)) && !tint.some((t) => s.from < t.to && t.from < s.to && !(s.from >= t.from && s.to <= t.to)));
      const cuts = [...(mark ? [{ ...mark, ask: true }] : []), ...gloss, ...tint.filter((t) => !(mark && t.from < mark.to && mark.from < t.to) && !gloss.some((s) => s.from < t.to && t.from < s.to))].sort((a, b) => a.from - b.from);
      const inTint = (s) => { const t = tint.find((x) => s.from >= x.from && s.to <= x.to); return t ? ` w-${t.c}` : shown && paint && shown.at.includes(i) ? " w-v" : ""; };
      let at = 0, html = "";
      cuts.forEach((c) => {
        const text = esc(l.en.slice(c.from, c.to)), k = spots.indexOf(c);
        html += esc(l.en.slice(at, c.from)) + (c.ask ? `<mark${shown && paint ? ' class="w-v"' : ""}>${text}</mark>` : c.c ? `<mark class="w-${c.c}">${text}</mark>` : `<button class="gl${inTint(c)}" data-k="${k}" aria-expanded="${known.has(k)}">${text}</button>${known.has(k) ? `<em lang="id"> (${esc(c.id)})</em>` : ""}`);
        at = c.to;
      });
      return `<span class="s${hits.includes(i) ? " hit" : i === trap && paint ? " trap" : ""}" data-s="${i}"${finder ? finder.attrs(i) : ""}>${html}${esc(l.en.slice(at))}</span>`;
    };
    let pen = null;
    const draw = () => {
      const top = box.scrollTop;
      const paras = [];
      g.lines.forEach((l, i) => { if (l.start || !paras.length) paras.push([]); paras[paras.length - 1].push(i); });
      body.innerHTML = `<h2 lang="en">${esc(head && done.size < g.qs.length ? head : g.title)}</h2>${paras.map((p) => `<p lang="en">${p.map((i) => sentence(g.lines[i], i)).join(" ")}</p>${both ? `<p class="rd-id">${p.map((i) => esc(g.lines[i].id)).join(" ")}</p>` : ""}`).join("")}`;
      if (!sim && g.lines[0].id && done.size === g.qs.length) {
        const b = el("button", "link-btn", both ? "Sembunyikan artinya" : "Lihat arti seluruh bacaan");
        b.addEventListener("click", () => { both = !both; draw(); });
        body.append(b);
      }
      key.replaceChildren();
      if (shown) {
        const codes = ["v", "k", "p"].filter((c) => body.querySelector(`.w-${c}`));
        key.innerHTML = paint ? legend([...(hits.length ? ["b"] : []), ...codes, ...(trap >= 0 && !hits.includes(trap) ? ["x"] : [])], shown) : "";
        const b = el("button", "link-btn", paint ? "Sembunyikan warna" : "Tampilkan warna");
        b.type = "button";
        b.addEventListener("click", () => { paint = !paint; draw(); });
        key.append(b);
      }
      if (pen) pen.refresh();
      box.scrollTop = top;
    };
    const show = (sel) => { const n = box.querySelector(sel); if (n && box.scrollHeight > box.clientHeight + 4) box.scrollTop += n.getBoundingClientRect().top - box.getBoundingClientRect().top - box.clientHeight / 3; };
    box.addEventListener("click", (e) => { const b = e.target.closest(".gl"); if (!b) return; const k = +b.dataset.k; known.has(k) ? known.delete(k) : known.add(k); draw(); const n = box.querySelector(`.gl[data-k="${k}"]`); if (n) n.focus({ preventScroll: true }); });
    draw();
    pen = coret.attach({ root: inner, key: g.id, fresh, onTool: k => { if (k) finder?.pause(); }, stamp: g.lines.reduce((n, l) => n + l.en.length, 0), onLines: onLines && ((lineOf) => g.qs.forEach((q) => { if (q.spots) return onLines(q, 0, (text) => { const s = q.spots[text]; return [lineOf(s, 0), lineOf(s, g.lines[s].en.length - 1, true)]; }); const a = asked[q.id]; const n = a && lineOf(a.line, a.from); if (n) onLines(q, n); })) });
    if (evidence && !sim) finder = Bukti.reading({el, root: body, pen, draw, show, g});
    const left = el("div", "rd-left");
    left.append(pen.bar, pen.hint, box, key);
    return {
      box: left,
      finder,
      ready: () => pen.refresh(), // dipanggil sesudah bacaannya tampil, karena letak katanya baru bisa diukur saat itu
      ask: (q) => { now = q; hits = []; shown = null; trap = -1; draw(); show("mark"); },
      proof: (q, pick = "") => { done.add(q.id); hits = q.at; const d = KUPAS.of(q), k = q.wrong.indexOf(pick); shown = d ? q : null; trap = d && k >= 0 ? d.traps[k].line : -1; draw(); show(".hit"); }
    };
  }
  const proofBox = (g, q) => el("div", "rd-proof", `<h3>Buktinya di bacaan</h3>${q.at.map((i) => `<p><span lang="en">${esc(g.lines[i].en)}</span>${g.lines[i].id ? `<br>${esc(g.lines[i].id)}` : ""}</p>`).join("")}`);

  const narrow = matchMedia("(max-width: 860px)");
  /** Reading. Setiap soal langsung diperiksa, jawaban benarnya dijelaskan, dan kalimat buktinya disorot di bacaan. */
  function readPractice({ groups, title, onGroup, onFinish, previous = {} }) {
    const list = L.prepGroups(groups);
    // Ujian bab yang dicicil ikut menghitung jawaban terdahulu untuk nilai
    // dan nomor soal, tanpa memberi XP atau memanggil onGroup dua kali.
    const prior = Object.keys(previous).length, total = prior + L.qCount(list);
    const answers = { ...previous }, picks = {}, pace = stopwatch(66), evidence = [];
    let at = 0, done = prior;
    kit.begin({ mode: "toefl", total, saved: true, wide: true });
    const paper = () => ({ title: `${/hari ini|tambahan/.test(title) ? "Reading TOEFL" : title}, ${pdf.long()}`, about: `${total - prior} soal dari ${list.length} bacaan.`, groups: list, said: picks, ok: answers });
    const label = () => (done < total ? "Lanjut" : "Lihat hasil");

    const next = () => {
      const g = list[at++];
      if (!g) {
        const matched = evidence.filter(r => r.same === r.of && r.same === r.picked).length;
        const extra = evidence.length ? `<p><b>Bukti sesi ini</b> · Pilihan kalimat sama persis dengan acuan pada ${matched} dari ${evidence.length} soal yang ditandai. Hasil ini tidak memengaruhi nilai Reading.</p>` : "";
        return ending({ title, answers, total, onFinish, page: "Reading", paper, pace: prior ? null : pace, extra });
      }
      read(g);
    };
    const read = (g) => {
      const page = el("div", "rd");
      const text = passage(g, { head: list.length > 1 ? `Passage ${at}` : "Passage", evidence: true });
      const side = el("div", "rd-side");
      page.append(text.box, side);
      let i = 0;
      const show = () => {
        const q = question(g.qs[i], { g, no: done + 1, onPick: () => kit.ready(true) });
        document.getElementById("plStage").scrollTop = 0;
        side.replaceChildren(el("p", "pl-note", `${/^utuh|^akademik/.test(g.id) ? NAMES[g.kind] : g.id.startsWith("pf") ? "Parafrase" : g.id.startsWith("jb") ? "Bacaan pendek" : NAMES[g.kind]}${g.field ? ` (${esc(g.field)})` : ""}. Jenis soal: ${TYPES[q.q.type].toLowerCase()}.`), q.box);
        const picker = text.finder.start(q.q);
        if (picker) q.box.before(picker);
        if (i) text.ask(q.q);
        kit.progress(done, total, `Soal ${done + 1} dari ${total}`);
        kit.state("ask", { letters: true, key: (n) => q.choose(n) });
        pace.start();
        const check = () => {
          pace.stop();
          const fixed = q.ok() && wasWrong(q.q);
          const result = text.finder.finish(q.ok());
          if (result) {
            evidence.push(result);
            (learn().bukti ??= {})[q.q.id] = { ...result, at: Date.now() };
          }
          q.reveal();
          const proof = KUPAS.of(q.q) ? null : proofBox(g, q.q);
          if (proof) side.append(proof);
          text.proof(q.q, said(q));
          answers[q.q.id] = q.ok();
          picks[q.q.id] = said(q);
          i += 1; done += 1;
          const last = i === g.qs.length;
          const cut = () => { const d = last && bedahBaca(g); if (d) side.append(d); };
          cut();
          if (proof) waitForReading(side, q.q, g, () => { q.again(); proof.remove(); text.proof(q.q, picks[q.q.id]); cut(); });
          const verdict = q.box.querySelector(".tq-why");
          if (narrow.matches && verdict) verdict.scrollIntoView({ block: "center" }); // di HP pembahasannya ada di bawah pilihan
          onGroup({ [q.q.id]: q.ok() }, { g, q: q.q, pick: picks[q.q.id] });
          kit.state("done");
          kit.progress(done, total, `Soal ${done} dari ${total}`);
          q.ok() ? kit.sfx.ok() : kit.sfx.no();
          kit.foot({ tone: q.ok() ? "ok" : "no", msg: `<strong class="pl-head">${q.ok() ? "Benar." : "Belum tepat."}</strong><span>${fixed ? FIXED : q.ok() ? (last && g.lines[0].id ? "Arti seluruh bacaan sudah bisa dibuka." : "Kalimat buktinya disorot di bacaan.") : `Jawaban yang benar: <span lang="en">${esc(q.q.right)}</span>`}</span>`, label: label(), act: last ? next : show });
        };
        kit.foot({ enabled: false, label: "Periksa", act: check, side: { label: "Tidak tahu, lihat jawabannya", act: check } });
      };
      kit.stage(page);
      KUPAS.load([g]); // pembahasan harian diambil selagi bacaannya dibaca
      show();
      text.ready();
      text.ask(g.qs[0]);
    };
    next();
  }

  // ---------- Jalur Reading: materi bab dan bank kosakata ----------
  /** Potongan materi dari bab-baca.js menjadi HTML. */
  const theory = (parts) => parts.map(([k, x]) => k === "h" ? `<h3>${rich(x)}</h3>` : k === "p" ? `<p>${rich(x)}</p>`
    : k === "eg" ? x.map(([en, id]) => `<p class="bb-eg"><span${/(^|[^*])\*[^*]/.test(en) ? "" : ' lang="en"'}>${rich(en)}</span><span class="muted">${rich(id)}</span></p>`).join("")
      : k === "tb" ? `<div class="bb-tb"><table class="tb"><thead><tr>${x[0].map((c) => `<th>${rich(c)}</th>`).join("")}</tr></thead><tbody>${x.slice(1).map((r) => `<tr>${r.map((c) => `<td>${rich(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`
        : `<${k} class="bb-li">${x.map((c) => `<li>${rich(c)}</li>`).join("")}</${k}>`).join("");
  /** Materi satu bab, lalu dua contoh yang sudah dikerjakan di bacaan yang sama. onRead dipanggil waktu materinya dibuka. */
  function chapter({ bab, isi, onRead, label, act }) {
    kit.begin({ mode: "toefl", total: 1, live: false, free: true, wide: true });
    const close = { label: "Tutup", act: kit.close };
    const lesson = () => {
      kit.stage(el("div", "tx one bb", `<p class="pl-note">Bab ${bab.no} dari ${BAB_BACA.LAST}, <span lang="en">${esc(bab.en)}</span></p><h2 class="pl-title">${esc(bab.title)}</h2><p>${esc(bab.goal)}</p>${theory(isi.teori)}`));
      document.getElementById("plStage").scrollTop = 0;
      kit.state("info");
      kit.progress(0, 1, "");
      kit.foot(isi.contoh.length ? { label: "Lihat contoh yang dikerjakan", act: example, side: close } : { label, act, side: close });
    };
    const example = () => {
      const g = L.prepGroups(isi.contoh)[0], page = el("div", "rd"), text = passage(g, { head: "Contoh" }), side = el("div", "rd-side");
      page.append(text.box, side);
      let i = 0;
      const show = () => {
        const q = question(g.qs[i], { g, no: i + 1, onPick: () => {} });
        q.set(q.q.answer);
        q.reveal();
        q.box.querySelector(".tq-why b").textContent = `Jawabannya ${ABCD[q.q.answer]}.`; // belum ada yang menjawab, jadi bukan "Benar."
        side.replaceChildren(el("p", "pl-note", `Contoh ${i + 1} dari ${g.qs.length}. Jenis soal: ${TYPES[q.q.type].toLowerCase()}. Ikuti langkahnya, belum perlu menjawab.`), q.box);
        text.ask(q.q);
        text.proof(q.q, q.q.right);
        document.getElementById("plStage").scrollTop = 0;
        i += 1;
        kit.foot(i < g.qs.length ? { label: "Contoh berikutnya", act: show, side: { label: "Kembali ke materi", act: lesson } } : { label, act, side: { label: "Kembali ke materi", act: lesson } });
      };
      kit.stage(page);
      kit.state("info");
      show();
      text.ready();
    };
    onRead();
    lesson();
  }
  /** Mengulang kosakata dari bacaan: satu kata per layar, dengan kalimat asalnya. list: KOSA.quiz. */
  function words({ list, onEach, onFinish }) {
    const total = list.length, answers = {};
    let at = 0;
    kit.begin({ mode: "toefl", total, saved: true });
    const next = () => {
      const w = list[at];
      if (!w) return ending({ title: "Ulangan kosakata", answers, total, onFinish, page: "Reading" });
      const page = el("div", "tx one ks", `<p class="pl-note" id="ksAsk">${w.mode === "arti" ? "Apa artinya di kalimat ini?" : "Mana yang paling dekat artinya di kalimat ini?"}</p><div class="ks-h"><h2 class="pl-title" lang="en">${esc(w.en)}</h2><span class="muted">${esc(w.kelas)}</span><button type="button" class="btn btn-ghost" aria-label="Dengar kata ${esc(w.en)}">${SPEAKER}Dengar</button></div><p class="ks-s" lang="en">${esc(w.kal.slice(0, w.di[0]))}<mark>${esc(w.kal.slice(...w.di))}</mark>${esc(w.kal.slice(w.di[1]))}</p>`);
      const box = el("div", "tq");
      box.setAttribute("role", "group");
      box.setAttribute("aria-labelledby", "ksAsk");
      let pick = -1;
      const btns = w.options.map((text, i) => {
        const b = el("button", "tq-opt", `<kbd>${ABCD[i]}</kbd><span${w.mode === "arti" ? "" : ' lang="en"'}>${esc(text)}</span>`);
        b.type = "button";
        b.setAttribute("aria-pressed", "false");
        b.addEventListener("click", () => { pick = i; btns.forEach((x, j) => { x.classList.toggle("on", j === i); x.setAttribute("aria-pressed", String(j === i)); }); kit.ready(true); });
        box.append(b);
        return b;
      });
      page.append(box);
      page.querySelector(".ks-h button").addEventListener("click", () => { quiet(); kit.say(w.en, { rate: RATE }); });
      const check = () => {
        const ok = pick === w.answer;
        btns.forEach((b, i) => { b.disabled = true; b.classList.toggle("right", i === w.answer); b.classList.toggle("bad", i === pick && !ok); });
        answers[w.en] = ok;
        const again = onEach(w.en, ok);
        at += 1;
        page.append(el("section", "st-full", `<p><b lang="en">${esc(w.en)}</b>${w.kelas ? ` (${esc(w.kelas)})` : ""}: ${esc(w.arti)}. Padanannya <span lang="en"><b>${esc(w.sin)}</b></span>.</p>${w.ind ? `<p>${esc(w.ind)}</p>` : ""}<p class="pl-note">${esc(again)}</p>`));
        kit.state("done");
        kit.progress(at, total, `Kata ${at} dari ${total}`);
        ok ? kit.sfx.ok() : kit.sfx.no();
        kit.foot({ tone: ok ? "ok" : "no", msg: `<strong class="pl-head">${ok ? "Benar." : "Belum tepat."}</strong><span>${ok ? "Baca sekali lagi kalimatnya." : `Jawabannya ${ABCD[w.answer]}, ${esc(w.options[w.answer])}.`}</span>`, label: at < total ? "Lanjut" : "Lihat hasil", act: next });
      };
      kit.stage(page);
      kit.progress(at, total, `Kata ${at + 1} dari ${total}`);
      kit.state("ask", { letters: true, key: (n) => { if (btns[n] && !btns[n].disabled) { btns[n].focus({ preventScroll: true }); btns[n].click(); } } });
      kit.foot({ enabled: false, label: "Periksa", act: check, side: { label: "Tidak tahu, lihat jawabannya", act: () => { pick = -1; check(); } } });
    };
    next();
  }

  // ---------- Structure ----------
  const PEN_TIP = "Mengetuk pilihan tetap menjawab soalnya.";
  /** Soal yang pernah dicoret memakai urutan pilihan yang sama seperti waktu itu, supaya coretannya tetap di tempatnya. */
  function dealt(q) {
    const was = q.cut ? "" : coret.saved(q.id, L.inkSize(q)).o, all = [q.right, ...q.wrong];
    const options = was && [...was].map((i) => all[+i]);
    return options && new Set(options).size === all.length && !options.includes(undefined) ? { ...q, options, answer: options.indexOf(q.right) } : q;
  }
  /** Stabilo dan pena di satu soal: kalimat dan pilihannya boleh dicoret. */
  function inked(x, desk, fresh) {
    const q = x.q, all = [q.right, ...q.wrong], root = x.box.querySelector(".tq-in");
    return coret.attach({
      root, key: q.id, fresh, desk, apart: true, stamp: L.inkSize(q), extra: q.cut ? {} : { o: q.options.map((o) => all.indexOf(o)).join("") },
      onTap: (e) => { const b = document.elementsFromPoint(e.clientX, e.clientY).map((n) => n.closest && n.closest(".tq-opt, .mk")).find((n) => n && root.contains(n)); if (!b || b.disabled) return false; b.click(); return true; }
    });
  }
  /** Isi PDF soal structure: dikelompokkan seperti di ujian, pilihan ganda dulu. */
  const structPaper = (title, about, qs, said, ok) => ({ title, about, said, ok, sheets: ["pilih", "salah"].map((k) => ({ kind: k, name: SECTION[k], qs: qs.filter((q) => (k === "salah") === !!q.cut).map((q) => (q.options ? q : dealt(L.prepGroups([{ qs: [q] }])[0].qs[0]))) })).filter((s) => s.qs.length) });

  /** Nilai per materi, yang paling banyak salah di atas. */
  function byTopic(all) {
    const rows = {};
    all.forEach(({ q, ok }) => { const r = rows[q.type] = rows[q.type] || [0, 0]; r[0] += ok ? 1 : 0; r[1] += 1; });
    const list = Object.entries(rows).filter(([, [ok, of]]) => ok < of).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1] || b[1][1] - a[1][1]);
    return list.length ? `<h3>Materi yang masih salah</h3><table class="tb"><tbody>${list.map(([k, [ok, of]]) => `<tr><td>${esc(STRUCT.NAMES[k])}</td><td>${ok} dari ${of}</td></tr>`).join("")}</tbody></table>` : "";
  }
  /** Halaman penjelasan sebelum latihan satu materi: aturannya, lalu dua contoh. */
  function lessonPage(name, [rules, examples], id) {
    const en = (t) => t.replace(/<i>/g, '<i lang="en">'), m = POLA.topics[id];
    const page = el("div", "tx one", `<h2 class="pl-title">${esc(name)}</h2>${m ? `<p>${rich(m.goal)}</p><h3>Ringkasannya</h3>` : ""}<ul class="tx-rules">${rules.map((x) => `<li>${en(x)}</li>`).join("")}</ul><section class="lesson"><h3>Contoh</h3>${examples.map(([x, why]) => `<p><span lang="en">${x}</span><br><span class="muted">${en(why)}</span></p>`).join("")}</section>`);
    if (m) {
      page.append(el("h3", "", `Penjelasan lengkap, ${m.list.length} pola`), el("p", "pl-note", "Buka satu per satu. Setiap pola punya aturan, cara mengenali, contoh dengan artinya, dan soal pendek."));
      m.list.forEach((p) => {
        const d = el("details", "fold bh-les", `<summary>${esc(p.title)}</summary>`);
        d.addEventListener("toggle", () => { if (d.open && !d.dataset.full) { d.dataset.full = "1"; d.append(el("div", "bh-rule", patternBody(p)), ...(p.t.length ? [probe(p)] : [])); } });
        page.append(d);
      });
    }
    return page;
  }
  function lesson(name, about, act, id) {
    kit.stage(lessonPage(name, about, id));
    kit.state("info");
    kit.foot({ label: "Mulai latihan", act });
  }
  /** Halaman satu langkah jalur: rumusnya, lalu satu contoh yang sudah dikerjakan. */
  function stepPage(x) {
    const page = el("div", "tx one", `<p class="pl-note">Bab ${x.bab}, langkah ${x.no}</p><h2 class="pl-title">${esc(x.title)}</h2>`);
    x.pola.map((id) => POLA.get(id)).forEach((p) => page.append(el("section", "bh-step", `${x.pola.length > 1 || p.title !== x.title ? `<h3>${esc(p.title)}</h3>` : ""}<div class="bh-rule">${patternBody(p)}</div>`)));
    const q = L.prepGroups([{ qs: [L.BANK.struct.groups.find((g) => g.qs[0].id === x.contoh).qs[0]] }])[0].qs[0], shown = question(q, { no: 1, onPick: () => {} }), out = el("section", "st-feedback"), box = el("section", "bh-eg", "<h3>Contoh soal yang sudah dikerjakan</h3>");
    shown.set(q.answer);
    shown.reveal(out);
    box.append(shown.box, out);
    page.append(box);
    return page;
  }
  /** Empat langkah mengerjakan soal: apa yang dihitung, apa yang dicari. */
  function method({ onDrill }) {
    const cell = (t) => rich(t), page = el("div", "tx one", `<h2 class="pl-title">Hitung, posisi, pola, makna</h2><p>Kerjakan setiap soal pilihan ganda dengan urutan ini. Sering kali langkah pertama sudah membuang satu atau dua pilihan.</p>`);
    L.CARA.forEach((s, i) => page.append(el("section", "bh-step", `<h3>${i + 1}. ${esc(s.title)}</h3><p>${rich(s.about)}</p>${s.parts.map(([name, rows]) => `<h4>${esc(name)}</h4><dl class="bh-dl">${rows.map(([a, b]) => `<dt>${cell(a)}</dt><dd>${cell(b)}</dd>`).join("")}</dl>`).join("")}`)));
    kit.begin({ mode: "toefl", total: 1, live: false, free: true });
    kit.stage(page);
    kit.state("info");
    kit.progress(0, 1, "");
    kit.foot({ label: "Latihan menghitung", act: onDrill, side: { label: "Tutup", act: kit.close } });
  }
  /** Buku materi: daftar semua materi, isi tiap materi, dan kamus istilah. topics: [[judul, [[id, nama]]]]. */
  function guide({ topics, onTrain }) {
    kit.begin({ mode: "toefl", total: 1, live: false, free: true });
    const list = () => {
      const page = el("div", "tx one", "<h2 class=\"pl-title\">Materi Structure</h2><p>Mulai dari dasar kalimat. Setiap materi berisi aturan, contoh dengan artinya, dan soal pendek.</p>");
      topics.forEach(([title, items]) => {
        const ul = el("ul", "bh-toc");
        items.forEach(([id, name]) => { const li = el("li"), b = el("button", "link-btn", esc(name)); b.type = "button"; b.addEventListener("click", () => open(id, name)); li.append(b, el("span", "muted", esc(POLA.topics[id] ? POLA.topics[id].goal : ""))); ul.append(li); });
        page.append(el("h3", "", esc(title)), ul);
      });
      if (POLA.istilah.length) page.append(el("details", "fold", `<summary>Kamus istilah <span>${POLA.istilah.length} istilah</span></summary><dl class="bh-dl">${POLA.istilah.map(([t, arti, ex]) => `<dt lang="en">${esc(t)}</dt><dd>${rich(arti)}${ex ? `<br>${english(ex)}` : ""}</dd>`).join("")}</dl>`));
      kit.stage(page);
      kit.state("info");
      kit.progress(0, 1, "");
      kit.foot({ label: "Tutup", act: kit.close });
    };
    const open = (id, name) => { kit.stage(lessonPage(name, STRUCT.KONSEP[id], id)); kit.state("info"); kit.foot({ label: "Latih 10 soal", act: () => onTrain(id), side: { label: "Semua materi", act: list } }); };
    list();
  }
  /** Satu kalimat per layar. Sesudah dijawab: pembahasan, kalimat yang benar, artinya, dan nama materinya.
      about: penjelasan materi yang ditampilkan dulu. twin: soal baru yang menguji hal yang sama, disisipkan sesudah salah (paling banyak lima). limit: batas detik per soal. step: langkah jalur yang rumusnya ditampilkan dulu. */
  function structPractice({ groups, title, onGroup, onFinish, about = null, topic = null, step = null, twin = null, limit = 0, fokus = false }) {
    const list = L.prepGroups(groups).flatMap((g) => g.qs).map((q) => (q.id in learn().ans ? q : dealt(q)));
    const answers = {}, picks = {}, pace = stopwatch(37), desk = coret.desk({ tip: PEN_TIP });
    const paper = () => structPaper(`${/hari ini|tambahan/.test(title) ? "Structure TOEFL" : `Structure, ${title[0].toLowerCase()}${title.slice(1)}`}, ${pdf.long()}`, `${list.length} soal.`, list, picks, answers);
    let at = 0, added = 0, timer = 0;
    const run = kit.begin({ mode: "toefl", total: list.length, saved: true });
    const next = () => {
      const q = list[at], total = list.length;
      if (!q) return ending({ title, answers, total, onFinish, page: "Structure", extra: about || step ? "" : byTopic(list.map((x) => ({ q: x, ok: answers[x.id] }))), paper, note: PDF_STRUCT, pace });
      const x = question(q, { no: at + 1, onPick: () => kit.ready(true), pen: true });
      const page = el("div", "tx st"), prompt = el("div", "st-prompt");
      prompt.append(el("h2", "pl-title", q.cut ? "Cari bagian yang salah" : "Lengkapi kalimatnya"), desk.bar, desk.hint, x.box.querySelector(".tq-in"));
      // Tingkat keyakinan bersifat opsional dan hanya dicatat sebelum kunci dibuka.
      let confidence = "", choices = null;
      const track = !limit && L.GROUP[q.id.slice(0, q.id.lastIndexOf("."))]?.qs.some(t => t.id === q.id);
      if (track) {
        const l = learn();
        if (!(q.id in l.terlihat)) {
          l.terlihat[q.id] = {at:Date.now(), session:fokus ? l.fokus?.started : 0};
          save();
        }
        choices = el("div","fk-yakin",'<span>Seberapa yakin?</span>');
        choices.setAttribute("role","group");
        choices.setAttribute("aria-label","Keyakinan sebelum melihat kunci, opsional");
        for (const [key,label] of Object.entries(Fokus.labels)) {
          const b = el("button","fk-pill",label);
          b.type = "button";
          b.dataset.yakin = key;
          b.setAttribute("aria-pressed","false");
          b.addEventListener("click", () => {
            confidence = confidence === key ? "" : key;
            for (const opt of choices.querySelectorAll("button")) opt.setAttribute("aria-pressed",String(opt.dataset.yakin===confidence));
          });
          choices.append(b);
        }
        prompt.append(choices);
      }
      x.box.append(prompt);
      page.append(x.box);
      desk.clear();
      const pen = inked(x, desk, q.id in learn().ans); // soal yang diulang mulai bersih, supaya coretan lama tidak membocorkan jawabannya
      kit.stage(page);
      pen.refresh();
      kit.progress(at, total, `Soal ${at + 1} dari ${total}`);
      kit.state("ask", { letters: true, key: (n) => x.choose(n) });
      pace.start();
      let late = false;
      if (limit) {
        const until = Date.now() + limit * 1000, no = at + 1;
        const tick = () => {
          if (!kit.is(run)) return clearInterval(timer);
          const left = Math.max(0, Math.ceil((until - Date.now()) / 1000));
          kit.progress(no - 1, total, `Soal ${no} dari ${total}, sisa ${left} detik`);
          if (!left) { late = true; check(); }
        };
        clearInterval(timer);
        timer = setInterval(tick, 250);
        tick();
      }
      let checked = false;
      const check = () => {
        if (checked || !kit.is(run)) return;
        checked = true;
        if (track) {
          const level = x.value() >= 0 ? confidence : "";
          Fokus.mark(learn(),q.id,x.ok(),level);
          if (level) {
            choices.classList.add("fk-after");
            const explain = x.ok() ? level === "yakin" ? "Coba jelaskan kaidahnya tanpa melihat kunci." : "Benar. Uji lagi pola ini dengan kalimat baru." :
              level === "yakin" ? "Periksa kembali asumsi yang membuatmu yakin." : "Cari petunjuk yang terlewat di pembahasan.";
            choices.textContent = Fokus.labels[level] + " · " + explain;
          } else choices.remove();
        }
        clearInterval(timer);
        pace.stop();
        const fixed = x.ok() && wasWrong(q);
        const feedback = el("section", "st-feedback");
        x.reveal(feedback);
        x.box.append(feedback);
        x.box.classList.add("st-review");
        answers[q.id] = x.ok();
        picks[q.id] = said(x);
        onGroup({ [q.id]: x.ok() });
        at += 1;
        if (!feedback.querySelector(".bh")) feedback.append(el("section", "st-full", `<h3>Kalimat yang benar</h3><p lang="en">${whole(q)}</p>${q.arti ? `<p>${esc(q.arti)}</p>` : ""}<p class="pl-note">Materi: ${esc(STRUCT.NAMES[q.type].toLowerCase())}</p>`));
        const again = twin && !x.ok() && added < 5 ? twin(q, list.map((y) => y.id)) : null;
        if (again) { BAHAS.load([again]); added += 1; list.splice(Math.min(at + 1, list.length), 0, dealt(L.prepGroups([{ qs: [again] }])[0].qs[0])); prompt.append(el("p", "pl-note", L.sepola(q.id, again.id) ? "Sebentar lagi ada satu soal baru yang menguji hal yang sama." : "Sebentar lagi ada latihan lain dari materi ini.")); }
        kit.state("done");
        kit.progress(at, list.length, `Soal ${at} dari ${list.length}`);
        x.ok() ? kit.sfx.ok() : kit.sfx.no();
        const skipped = x.value() < 0 && !late;
        const result = x.ok() ? "Benar." : late ? "Waktunya habis." : skipped ? "Dilewati." : "Belum tepat.";
        kit.foot({ tone: x.ok() ? "ok" : skipped ? "warn" : "no", msg: `<strong class="pl-head">${result}</strong>${fixed ? `<span>${FIXED}</span>` : x.ok() || feedback.querySelector(".bh") ? "" : `<span>${answer(q)}</span>`}`, label: at < list.length ? "Lanjut" : "Lihat hasil", act: next }); // jawabannya sudah ada di pembahasan
      };
      kit.foot({ enabled: false, label: "Periksa", act: check, side: { label: "Tidak tahu, lihat jawabannya", act: check } });
    };
    BAHAS.load(list);
    if (step) { kit.progress(0, list.length, `${list.length} soal`); kit.stage(stepPage(step)); kit.state("info"); kit.foot({ label: "Mulai latihan", act: next }); } else if (about) { kit.progress(0, list.length, `${list.length} soal`); lesson(title, about, next, topic); } else next();
  }

  /** Mencari inti kalimat: subjek dulu, lalu verb utama. Sesudah itu penjelasnya diredupkan, supaya kalimat intinya kelihatan. */
  function core({ list, onEach, onFinish }) {
    const total = list.length, answers = {};
    let at = 0;
    kit.begin({ mode: "toefl", total, saved: true });
    const next = () => {
      const x = list[at];
      if (!x) return ending({ title: "Cari subjek dan verb", answers, total, onFinish, page: "Structure" });
      const page = el("div", "tx st", `<h2 class="pl-title" id="coreAsk" aria-live="polite">Ketuk subjek intinya</h2><p class="core" lang="en">${x.bits.map((b, i) => `<button type="button" data-i="${i}">${esc(b.t)}</button>`).join(" ")}</p>`);
      const words = [...page.querySelectorAll(".core button")], plain = (k) => x.bits.filter((b) => b.k === k).map((b) => b.t).join(" ").replace(/[,.]+$/, "");
      const good = [];
      let step = 0;
      const tap = (i) => {
        const k = "sv"[step], hit = i >= 0 && x.bits[i].k === k;
        good.push(hit);
        words.forEach((b, j) => { if (x.bits[j].k === k) { b.classList.add("right"); b.disabled = true; } });
        if (i >= 0 && !hit) words[i].classList.add("bad");
        step += 1;
        hit ? kit.sfx.ok() : kit.sfx.no();
        if (step === 1) {
          page.querySelector("#coreAsk").textContent = "Sekarang ketuk verb utamanya";
          return kit.foot({ tone: hit ? "ok" : "no", msg: `<strong class="pl-head">${hit ? "Benar." : "Belum tepat."}</strong><span>Subjek intinya <b lang="en">${esc(plain("s"))}</b>.</span>`, enabled: false, label: "Lanjut", act: () => {}, side: { label: "Tidak tahu, lihat jawabannya", act: () => tap(-1) } });
        }
        const ok = good.every(Boolean), main = x.bits.filter((b) => b.k !== "x").map((b) => b.t).join(" ").replace(/,/g, "").replace(/\.?$/, ".");
        words.forEach((b, j) => { b.disabled = true; if (x.bits[j].k === "x") b.classList.add("off"); });
        answers[x.n] = ok;
        onEach(x.n, ok);
        at += 1;
        page.querySelector("#coreAsk").textContent = "Inti kalimatnya";
        page.append(el("section", "st-full", `<p lang="en">${esc(main[0].toUpperCase() + main.slice(1))}</p><p>${esc(x.arti)}</p><p class="pl-note">Yang redup hanya penjelas. Di ujian, bagian itu boleh dilewati waktu mencocokkan subjek dan verb.</p>`));
        kit.state("done");
        kit.progress(at, total, `Kalimat ${at} dari ${total}`);
        kit.foot({ tone: hit ? "ok" : "no", msg: `<strong class="pl-head">${hit ? "Benar." : "Belum tepat."}</strong><span>Verb utamanya <b lang="en">${esc(plain("v"))}</b>.</span>`, label: at < total ? "Lanjut" : "Lihat hasil", act: next });
      };
      words.forEach((b, i) => b.addEventListener("click", () => { if (step < 2 && !b.disabled) tap(i); }));
      kit.stage(page);
      kit.progress(at, total, `Kalimat ${at + 1} dari ${total}`);
      kit.state("ask", {});
      kit.foot({ enabled: false, label: "Lanjut", act: () => {}, side: { label: "Tidak tahu, lihat jawabannya", act: () => tap(-1) } });
    };
    next();
  }

  /** Menghitung: ketuk semua verb dan conjunction, lalu cocokkan jumlahnya. Frasa verb cukup diketuk salah satu katanya. */
  function count({ list, onEach, onFinish }) {
    const total = list.length, answers = {};
    let at = 0;
    kit.begin({ mode: "toefl", total, saved: true });
    const next = () => {
      const x = list[at];
      if (!x) return ending({ title: "Hitung verb dan conjunction", answers, total, onFinish, page: "Structure" });
      const page = el("div", "tx st", `<h2 class="pl-title">Tandai kelompok verb dan penghubung yang dihitung</h2><p class="pl-note">Verb yang terdiri dari beberapa kata, seperti <i lang="en">was built</i>, cukup diketuk satu katanya.</p><p class="core" lang="en">${x.bits.map((b) => `<button type="button" aria-pressed="false">${esc(b.t)}</button>`).join(" ")}</p>`);
      const words = [...page.querySelectorAll(".core button")], on = new Set();
      words.forEach((b, i) => b.addEventListener("click", () => { on.has(i) ? on.delete(i) : on.add(i); b.classList.toggle("on", on.has(i)); b.setAttribute("aria-pressed", on.has(i)); kit.ready(on.size > 0); }));
      const sets = (k) => [...new Set(x.bits.filter((b) => b.k === k).map((b) => b.g))], said = (g) => esc(x.bits.filter((b) => b.g === g).map((b) => b.t).join(" ").replace(/[,.]+$/, "").replace(/ not /, " not "));
      const check = () => {
        const v = sets("v"), c = sets("c"), found = (g) => x.bits.some((b, i) => b.g === g && on.has(i)), extra = [...on].filter((i) => !/[vc]/.test(x.bits[i].k || "-"));
        const ok = [...v, ...c].every(found) && !extra.length, names = (a) => a.map((g) => `<b lang="en">${said(g)}</b>`).join(", ");
        words.forEach((b, i) => { b.disabled = true; b.classList.remove("on"); const k = x.bits[i].k; b.classList.toggle("right", k === "v"); b.classList.toggle("link", k === "c"); b.classList.toggle("bad", on.has(i) && k !== "v" && k !== "c"); });
        page.append(el("section", "st-full", `<table class="tb"><tbody><tr><td>Verb, ${v.length}</td><td>${names(v)}</td></tr><tr><td>Conj. dan penanda lain, ${c.length}</td><td>${c.length ? names(c) : "tidak ada"}</td></tr></tbody></table><p>Dalam latihan ini ${v.length} = ${c.length} + 1, jadi jumlahnya pas. Periksa juga apa yang sebenarnya dihubungkan.</p><p>${rich(x.why)}</p><p class="pl-note">${esc(x.arti)}</p>`));
        answers[x.n] = ok;
        onEach(x.n, ok);
        at += 1;
        kit.state("done");
        kit.progress(at, total, `Kalimat ${at} dari ${total}`);
        ok ? kit.sfx.ok() : kit.sfx.no();
        const lost = [...v, ...c].filter((g) => !found(g));
        kit.foot({ tone: ok ? "ok" : "no", msg: `<strong class="pl-head">${ok ? "Benar." : "Belum tepat."}</strong>${ok ? "" : `<span>${lost.length ? `Terlewat: ${names(lost)}.` : ""}${extra.length ? ` Tidak dihitung: ${[...new Set(extra.map((i) => x.bits[i].g ? said(x.bits[i].g) : esc(x.bits[i].t.replace(/[,.;]+$/, ""))))].map((t) => `<b lang="en">${t}</b>`).join(", ")}.` : ""}</span>`}`, label: at < total ? "Lanjut" : "Lihat hasil", act: next });
      };
      kit.stage(page);
      kit.progress(at, total, `Kalimat ${at + 1} dari ${total}`);
      kit.state("ask", {});
      kit.foot({ enabled: false, label: "Periksa", act: check, side: { label: "Tidak tahu, lihat jawabannya", act: check } });
    };
    next();
  }

  // ---------- Simulasi ----------
  const RULES = {
    itp: { wait: 12, spoken: true, text: ["Ada tiga bagian: Part A, B, dan C. Petunjuknya dibacakan dulu dan boleh dilewati.", "Setiap rekaman hanya diputar satu kali.", "Pertanyaannya dibacakan dan tidak tertulis, sama seperti di kertas ujian ITP. Yang terlihat hanya pilihan A sampai D.", "Setelah pertanyaan dibacakan, ada 12 detik untuk menjawab. Setelah itu soal berpindah sendiri dan tidak bisa kembali."] },
    ibt: { wait: 20, spoken: false, text: ["Setiap rekaman hanya diputar satu kali.", "Pertanyaan muncul setelah rekaman selesai.", "Ada 20 detik untuk setiap soal. Setelah itu soal berpindah sendiri dan tidak bisa kembali."] }
  };
  const PART = { itp: { pendek: "Part A, percakapan pendek", panjang: "Part B, percakapan panjang", kuliah: "Part C, kuliah singkat" }, ibt: { respons: "Respons", panjang: "Percakapan", umum: "Pengumuman", kuliah: "Kuliah singkat" } };

  /** Keterangan di awal tiap bagian simulasi penuh. full: bagian ke berapa, mulai dari 1. */
  const partOf = (full) => (full ? `<p class="pl-note">Simulasi penuh, bagian ${full} dari 3.</p>` : "");
  function simulate({ test, onFinish, seconds, full = 0 }) {
    const type = test.id.slice(0, 3);
    const rule = RULES[type];
    const limit = seconds || rule.wait;
    const list = L.prepGroups(test.groups);
    const total = L.QCOUNT(test);
    const slot = full ? slotOf(test, full) : L.HALF.listen, picks = {}, old = unfinished(test, slot);
    let from = 0; // rekaman pertama yang diputar. Kalau dilanjutkan: yang belum dijawab
    const run = kit.begin({ mode: "toefl", total, live: false, note: "Soal yang sudah lewat tersimpan, jadi bisa dilanjutkan nanti." });
    const page = el("div", "tx", `${partOf(full)}<h2 class="pl-title">${esc(test.title)}</h2><p>${esc(test.about || "50 soal dengan 30 percakapan pendek, 2 percakapan panjang, dan 3 kuliah singkat. ETS menyediakan 35 menit. Rekaman web SpeakFlow dengan petunjuk dan waktu menjawab penuh memerlukan sekitar 29–31 menit di luar waktu muat.")}</p><ul class="tx-rules">${rule.text.map((x) => `<li>${x}</li>`).join("")}</ul>${old ? `<p>Simulasi ini belum selesai. Sudah sampai <b>soal ${total - old.left} dari ${total}</b>.</p>` : ""}<p class="pl-note">Pakai headset kalau ada, dan pastikan tidak diganggu. Kalau keluar di tengah jalan, simulasinya bisa dilanjutkan dari soal terakhir.</p>`);
    kit.stage(page);
    kit.progress(0, total, `${total} soal`);
    kit.state("info");
    const resume = () => { // jawaban yang sudah ada dipasang lagi, lalu lanjut ke rekaman berikutnya
      let at = 0;
      while (from < list.length && at < total - old.left) { const g = list[from++]; g.qs.forEach((q) => { const c = old.said[at++]; picks[q.id] = { q, g, ok: c === "0", said: c === "-" ? "" : [q.right, ...q.wrong][+c] }; }); }
      begin();
    };
    const begin = () => { run.live = true; session(); };
    if (!old) { preload(list[0]); preload(list[1]); }
    if (old) kit.foot({ label: "Lanjutkan", act: resume, side: { label: "Mulai dari awal", act: begin } });
    else kit.foot({ label: "Mulai simulasi", act: begin, side: { label: "Dengar contoh suara", act: () => { quiet(); kit.say("Hello. If you can hear this clearly, you are ready to begin.", { voice: "n", rate: RATE }); } } });

    async function session() {
      if (ITP.where(test.id)) { L.notePackStart(learn(), test.id, !!full); save(); }
      quiet();
      let done = Object.keys(picks).length;
      const sign = L.packSign(test);
      const store = () => { learn()[slot] = done < total ? { id: test.id, v: sign, of: total, said: list.flatMap((g) => g.qs).filter((q) => picks[q.id]).map((q) => code(q, picks[q.id].said)).join(""), left: total - done } : null; save(); };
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
      for (let i = from; i < list.length; i++) {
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
        store();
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

  const choices = (all) => all.map((x) => code(x.q, x.said)).join("");
  /** Penyerahan pertama adalah satu-satunya yang mencatat skor, waktu, dan XP. */
  function submitTest(test, all, onFinish, left) {
    const kinds = {};
    all.forEach((x) => { const k = test.skill === "read" || test.skill === "struct" ? x.q.type : x.g.kind; const n = kinds[k] = kinds[k] || [0, 0]; n[0] += x.ok ? 1 : 0; n[1] += 1; });
    return onFinish(Object.fromEntries(all.map((x) => [x.q.id, x.ok])), { said: choices(all), kinds, ...(test.skill && { v: L.packSign(test) }), ...(Number.isFinite(left) && { left }) });
  }
  /** Cocokkan paket, percobaan, dan isi sebelum memasangkan pilihan dengan pembahasan. */
  function blindSummary(test, all) {
    const l = learn(), r = l.tinjau?.[test.id], result = l.toefl[test.id];
    if (!r || !result || r.n !== result.n || r.v !== result.v || !L.packFits(test, r.v) ||
        r.first !== result.said || r.first !== choices(all) || typeof r.after !== "string" ||
        r.after.length !== all.length || !/^[-0123]+$/.test(r.after)) return "";
    const rows = [];
    let improved = 0, lost = 0;
    all.forEach(({ q }, i) => {
      const a = r.first[i], b = r.after[i];
      if (a === b) return;
      if (b === "0") improved++;
      if (a === "0") lost++;
      const cell = (c) => c === "-" ? "Kosong" : `<span lang="en">${esc([q.right, ...q.wrong][+c])}</span> (${c === "0" ? "benar" : "salah"})`;
      rows.push(`<tr><td>${i + 1}</td><td>${cell(a)}</td><td>${cell(b)}</td></tr>`);
    });
    const second = [...r.after].filter((c) => c === "0").length;
    const duration = Number.isSafeInteger(r.seconds) && r.seconds >= 0 ? ` dalam ${clock(r.seconds)}` : "";
    return `<section class="tinjau-hasil">
      <h3>Tinjauan tanpa kunci</h3>
      <p>Pertama <b>${result.last} dari ${all.length}</b>${duration}. Setelah ditinjau tanpa batas waktu <b>${second} dari ${all.length}</b>.</p>
      ${rows.length ? `<p>${improved} menjadi benar, ${lost} berubah dari benar menjadi salah${rows.length > improved + lost ? `, ${rows.length - improved - lost} tetap belum tepat` : ""}.</p>
        <details class="fold"><summary>Perubahan jawaban <span>${rows.length} soal</span></summary>
        <table class="tb"><thead><tr><th>No.</th><th>Pertama</th><th>Tinjauan</th></tr></thead><tbody>${rows.join("")}</tbody></table></details>` : "<p>Tidak ada pilihan yang berubah.</p>"}
      <p class="note under">Skor, progres, dan pembahasan di bawah tetap mengikuti jawaban pertama.</p>
    </section>`;
  }
  /** Hasil simulasi dan pembahasannya. again: hasil lama. submitted: hasil yang dikunci sebelum tinjauan. */
  function report({ test, all, onFinish, again = false, submitted = null }) {
    const itp = itpOf(test), read = test.skill === "read", struct = test.skill === "struct";
    kit.state("end");
    const total = all.length;
    const right = all.filter((x) => x.ok).length;
    const out = again ? {} : submitted || submitTest(test, all, onFinish);
    if (out.later) { // di tengah simulasi penuh: nilainya belum dibuka
      kit.stage(el("div", "pl-end tx", `<h2>${esc(out.later.title)}</h2><p>${esc(out.later.text)}</p>`));
      kit.progress(total, total, "");
      kit.sfx.end();
      return kit.foot({ ...out.next, side: out.later.stop ? { label: "Istirahat dulu", act: kit.close } : null });
    }
    const s = test.skill ? L.itpScore(right, test.skill, total) : null;
    const groups = [...new Set(all.map((x) => x.g))];
    const parts = struct ? groups.map((g) => [SECTION[g.kind], all.filter((x) => x.g === g)]) : read ? groups.map((g) => [`<span lang="en">${esc(g.title)}</span>`, all.filter((x) => x.g === g)]) : Object.entries(PART[itp ? "itp" : "ibt"]).map(([k, name]) => [name, all.filter((x) => x.g.kind === k)]);
    const wrong = all.filter((x) => !x.ok), good = all.filter((x) => x.ok);
    const view = el("div", "pl-end tx", `<h2>${esc(test.title)}${again ? "" : " selesai"}</h2>
        <p class="pl-score"><b>${right} dari ${total}</b> benar</p>
        ${s ? `<p>Estimasi SpeakFlow untuk ${read ? "Reading" : struct ? "Structure" : "Listening"} sekitar <b>${s.score}</b> pada skala 31–${s.max}. Nilai ini belum dikalibrasi dengan hasil ujian resmi.</p>` : "<p>iBT yang asli menyesuaikan tingkat kesulitan dengan jawabanmu, jadi di sini hanya jumlah benarnya yang ditampilkan.</p>"}
        ${itp && (read || struct) ? blindSummary(test, all) : ""}
        <table class="tb"><tbody>${parts.map(([name, m]) => `<tr><td>${name}</td><td>${m.filter((x) => x.ok).length} dari ${m.length}</td></tr>`).join("")}</tbody></table>
        ${struct ? byTopic(all) : ""}
        ${(out.notes || []).map((n) => `<p class="pl-win">${esc(n)}</p>`).join("")}`);
    if (read || struct) view.append(pdf.button(() => packPaper(test, all), struct ? PDF_STRUCT : PDF_NOTE));
    const item = (x) => {
      const d = el("details", "rv", `<summary><b>${all.indexOf(x) + 1}</b> <span lang="en">${struct ? asks(x.q).replace(/<button class="mk" aria-pressed="false">/g, '<span class="mk">').replace(/<\/button>/g, "</span>") : esc(x.q.q || x.g.lines[0].en)}</span></summary><p>Jawabanmu: ${x.said ? `<span lang="en">${esc(x.said)}</span>` : x.said === null ? "tidak tercatat" : "tidak dijawab"}</p><p>${x.q.cut ? "Yang salah" : "Jawaban benar"}: ${answer(x.q)}</p><p>${plain(x.q.why)}</p>${struct ? `<p>Kalimat yang benar: <span lang="en">${whole(x.q)}</span></p>` : ""}${others(x.q, x.said, struct ? null : x.g)}`);
      if (struct) d.addEventListener("toggle", () => { // pembahasan lengkapnya baru disusun waktu dibuka
        if (!d.open || d.dataset.full) return;
        d.dataset.full = "1";
        // Hasil lama mengacak ulang pilihan. Sembunyikan huruf jika urutannya tidak diketahui.
        const q = x.q.options ? x.q : L.prepGroups([{ qs: [x.q] }])[0].qs[0];
        waitForExplanation(d, q, x.said ? q.options.indexOf(x.said) : -1, !again || !!q.cut, (more) => {
          [...d.children].slice(x.said ? 1 : 2).forEach((n) => n.remove());
          d.append(more);
        });
      });
      else d.addEventListener("toggle", () => {
        if (!d.open || d.dataset.full) return;
        d.dataset.full = "1";
        const full = read && kupas(x.q, x.g, x.said || "", !again);
        if (full) { [...d.children].slice(x.said ? 1 : 2).forEach((n) => n.remove()); return d.append(full); }
        d.append(read ? proofBox(x.g, x.q) : transcript(x.g));
        if (read) waitForReading(d, x.q, x.g, () => { [...d.children].slice(x.said ? 1 : 2).forEach((n) => n.remove()); d.append(kupas(x.q, x.g, x.said || "", !again)); });
      });
      return d;
    };
    const fold = (title, note, nodes) => { const d = el("details", "fold", `<summary>${title} <span>${note}</span></summary>`); d.append(...nodes); return d; };
    view.append(el("h3", "", wrong.length ? `Pembahasan ${wrong.length} soal yang salah` : "Semua soal benar"), ...wrong.map(item));
    if (good.length) view.append(fold("Soal yang benar", `${good.length} soal`, good.map(item)));
    if (read) groups.forEach((g) => view.append(fold(`Baca lagi: <span lang="en">${esc(g.title)}</span>`, g.lines[0].id ? "dengan artinya" : "tanpa soal", [...both(g), ...[bedahBaca(g, true)].filter(Boolean)])));
    kit.stage(view);
    kit.progress(total, total, "");
    if (!again) kit.sfx.end();
    kit.foot({ label: "Selesai", act: kit.close, side: out.next || null });
  }
  /** Isi PDF satu paket reading atau structure. all: jawaban terakhirnya, atau null kalau tidak tercatat. */
  function packPaper(test, all) {
    const chose = Object.fromEntries((all || []).filter((x) => x.said !== null).map((x) => [x.q.id, x.said])), good = Object.fromEntries((all || []).map((x) => [x.q.id, x.ok]));
    if (test.skill === "struct") { const qs = all ? all.map((x) => x.q) : test.groups.flatMap((g) => g.qs); return structPaper(test.title, `${qs.length} soal${qs.length === ITP.REAL.of ? `, ${ITP.REAL.minutes} menit` : `, ${test.minutes} menit`}.`, qs, chose, good); }
    const groups = all ? [...new Set(all.map((x) => x.g))] : test.groups;
    return {
      title: test.title, about: `${L.QCOUNT({ groups })} soal${test.minutes ? `, ${test.minutes} menit` : ""}.`,
      groups: groups[0].qs[0].options ? groups : L.prepGroups(groups),
      said: chose, ok: good
    };
  }
  /** Bacaan utuh, tiap paragraf diikuti artinya. */
  function both(g) {
    const paras = [];
    g.lines.forEach((l) => { if (l.start || !paras.length) paras.push([]); paras[paras.length - 1].push(l); });
    return paras.map((p) => el("div", "rd-both", `<p lang="en">${p.map((l) => esc(l.en)).join(" ")}</p>${p[0].id ? `<p>${p.map((l) => esc(l.id)).join(" ")}</p>` : ""}`));
  }
  /** Membuka lagi pembahasan paket yang sudah dikerjakan. */
  function review({ test, all }) {
    kit.begin({ mode: "toefl", total: all.length, live: false, free: true });
    report({ test, all, again: true });
  }

  const clock = (n) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;
  /** Tempat simpan yang belum selesai. Simulasi penuh punya tempat sendiri, jadi jawaban latihan paket tidak pernah terbawa ke sana. */
  const slotOf = (test, full) => (full ? "fullAt" : L.halfOf(test));
  /** Simulasi yang belum selesai dan masih cocok dengan soalnya. sizes: jumlah soal yang ditawarkan di layar ini. */
  const unfinished = (test, slot, sizes = [L.QCOUNT(test)]) => { const a = learn()[slot]; return a && a.id === test.id && L.packFits(test, a.v) && sizes.includes(a.of) && a.left > 0 ? a : null; };
  /** Simulasi dengan satu waktu untuk semua halaman: jawabannya bisa diubah sampai dikumpulkan. Kalau keluar di tengah jalan, jawaban dan sisa waktunya disimpan.
      build(tick, store) membuat halamannya: { page, qs, g, ready, key }. starts: tombol mulai, masing-masing { label, of, seconds }. */
  function timed({ test, wide, rules, starts, build, onFinish, full = 0 }) {
    const slot = slotOf(test, full);
    test = L.asSaved(test, (learn()[slot] || {}).id === test.id ? learn()[slot].v : null); // yang belum selesai dilanjutkan dengan urutan soal yang sama
    const sizes = starts.map((x) => x.of);
    const old = unfinished(test, slot, sizes) || (test.skill === "struct" && sizes.includes(learn()[slot]?.of) && L.resumeStructure(test, learn()[slot]));
    const run = kit.begin({ mode: "toefl", total: L.QCOUNT(test), live: false, wide, note: "Jawaban dan sisa waktunya disimpan, jadi bisa dilanjutkan nanti.", onClose: () => { if (keep) keep(); } });
    let keep = null;
    const begin = (start, from) => { run.live = true; session(start, from); };
    const startOf = (a) => starts.find((x) => x.of === a.of) || starts[0];
    const page = el("div", "tx one", `${partOf(full)}<h2 class="pl-title">${esc(test.title)}</h2><ul class="tx-rules">${rules.map((x) => `<li>${x}</li>`).join("")}</ul>${old ? `<p>Simulasi ini belum selesai. Sudah terjawab <b>${old.said.replace(/-/g, "").length} dari ${old.said.length}</b>, sisa waktu <b>${clock(old.left)}</b>.</p>` : ""}`);
    if (old?.updatedNo) page.append(el("p", "pl-note", `Soal nomor ${old.updatedNo} diperbarui. Jawab lagi nomor yang ditandai Ragu ini. Jawaban lain dan sisa waktu tetap tersimpan.`));
    if (starts.length > 1 && old) page.append(el("p", "pl-note", "Kalau mulai dari awal, jawaban yang tadi dihapus."));
    let blind = null;
    if (!full && !test.book && itpOf(test)) {
      const option = el("div", "", '<label><input type="checkbox" id="simTinjau" aria-describedby="simTinjauNote"> <b>Tinjau tanpa kunci setelah simulasi</b></label><p class="pl-note" id="simTinjauNote">Sesudah jawaban pertama terkunci, kamu bisa mencoba lagi tanpa batas waktu. Bandingkan kedua hasilnya sebelum membaca pembahasan. Hanya nilai pertama yang masuk progres.</p>');
      blind = option.querySelector("input");
      blind.checked = old?.blind === true;
      page.append(option);
    }
    kit.stage(page);
    kit.progress(0, L.QCOUNT(test), old ? "Belum selesai" : `${starts[0].of} soal`);
    kit.state("info");
    const fresh = () => {
      if (starts.length === 1) return begin(starts[0], null);
      kit.sheet("<h3>Mulai dari awal</h3><p>Pilih jumlah soalnya.</p>", starts.map((x, i) => [x.label, i ? "btn-ghost" : "btn-primary", () => begin(x, null)]));
    };
    kit.foot(old ? { label: "Lanjutkan", act: () => begin(startOf(old), old), side: { label: "Mulai dari awal", act: fresh } }
      : { label: starts.length > 1 ? starts[0].label : "Mulai simulasi", act: () => begin(starts[0], null), side: starts[1] ? { label: starts[1].label, act: () => begin(starts[1], null) } : null });

    function session(start, from) {
      if (ITP.where(test.id)) { L.notePackStart(learn(), test.id, !!full); save(); }
      const sign = L.packSign(test), total = start.of;
      const until = Date.now() + (from ? from.left : start.seconds) * 1000;
      const left = () => Math.max(0, Math.ceil((until - Date.now()) / 1000));
      let at = 0, over = false, reviewState = null;
      const useBlind = !!blind?.checked;
      const count = () => pages.reduce((n, p) => n + p.qs.filter((q) => q.value() >= 0).length, 0);
      const doubt = new Set(from ? from.ragu || [] : []); // nomor soal yang ditandai ragu, mulai dari 0
      const rest = () => { const empty = total - count(); return [empty ? `${empty} belum dijawab` : "", doubt.size ? `${doubt.size} ragu` : ""].filter(Boolean).join(", "); };
      const tick = () => { kit.progress(count(), total, reviewState ? "Tinjauan tanpa kunci" : `Sisa ${clock(left())}`); const b = document.getElementById("simList"), t = `Daftar soal${rest() ? `: ${rest()}` : ""}`; if (b && b.textContent !== t) b.textContent = t; };
      const snapshot = () => pages.flatMap((p) => p.qs.map((q) => ({ q: q.q, g: p.g, ok: q.ok(), said: said(q) })));
      const store = () => {
        if (reviewState) {
          const r = learn().tinjau[test.id];
          if (!r || r.n !== reviewState.n) return;
          const after = choices(snapshot());
          if (after === r.after) return;
          learn().tinjau[test.id] = { ...r, after, at: Date.now() };
        } else {
          if (over) return;
          learn()[slot] = { id: test.id, v: sign, of: total, said: choices(snapshot()), left: left(), at, ...(useBlind && { blind: true }), ...(doubt.size && { ragu: [...doubt] }) };
        }
        save();
      };
      const pages = build({ groups: ITP.asked(test, total), fresh: !from, onPick: () => { tick(); store(); } });
      if (from) {
        const all = pages.flatMap((p) => p.qs);
        [...from.said].forEach((c, i) => { const q = all[i]; if (q && c !== "-") q.set(q.q.options.indexOf([q.q.right, ...q.q.wrong][+c])); });
        at = Math.min(from.at || 0, pages.length - 1);
      }
      const flat = pages.flatMap((p, i) => p.qs.map((q) => ({ q, i })));
      flat.forEach(({ q }, k) => {
        const b = el("button", "tq-doubt", "Ragu");
        b.type = "button";
        b.setAttribute("aria-label", `Tandai ragu, soal ${k + 1}`);
        b.setAttribute("aria-pressed", doubt.has(k));
        b.addEventListener("click", () => { if (!doubt.delete(k)) doubt.add(k); b.setAttribute("aria-pressed", doubt.has(k)); tick(); store(); });
        q.box.classList.add("flag");
        q.box.append(b);
      });
      /** Semua nomor soal: mana yang belum dijawab dan mana yang ragu. Menekan nomornya langsung menuju soal itu. */
      const list = () => {
        kit.sheet(`<h3>Daftar soal</h3><p>${rest() ? `${rest()[0].toUpperCase()}${rest().slice(1)}.` : "Semua soal sudah dijawab."}</p><div class="nos">${flat.map(({ q }, k) => `<button type="button" data-k="${k}" class="${q.value() >= 0 ? "" : "nil"}${doubt.has(k) ? " ragu" : ""}" aria-label="Soal ${k + 1}, ${q.value() >= 0 ? "sudah dijawab" : "belum dijawab"}${doubt.has(k) ? ", ragu" : ""}">${k + 1}</button>`).join("")}</div><p class="nos-key"><span class="nil">1</span> belum dijawab <span class="ragu">2</span> ragu</p>`, [["Kembali", "btn-primary", () => {}]]);
        const box = document.getElementById("plSheet");
        box.querySelectorAll(".nos button").forEach((b) => b.addEventListener("click", () => {
          const { q, i } = flat[+b.dataset.k];
          box.classList.add("hidden");
          if (at !== i) { at = i; store(); show(); }
          q.box.scrollIntoView({ block: "center" });
          const first = q.box.querySelector(".tq-opt, .mk");
          if (first) first.focus({ preventScroll: true });
        }));
      };
      const finishReview = () => {
        if (!reviewState || !kit.is(run)) return;
        const { first, submitted } = reviewState;
        reviewState = null;
        document.getElementById("plSheet").classList.add("hidden");
        report({ test, all: first, submitted });
      };
      const end = () => {
        if (over || !kit.is(run)) return;
        const remaining = Math.floor(left());
        over = true; run.live = false; keep = null;
        learn()[slot] = null;
        document.getElementById("plSheet").classList.add("hidden");
        const first = snapshot();
        const submitted = submitTest(test, first, onFinish, remaining);
        if (!useBlind) return report({ test, all: first, submitted });
        const l = learn(), n = l.toefl[test.id].n, codes = choices(first);
        reviewState = { first, submitted, n };
        const records = l.tinjau || (l.tinjau = {});
        records[test.id] = { at: Date.now(), n, v: sign, first: codes, after: codes, seconds: Math.max(0, start.seconds - remaining) };
        save();
        run.note = "Jawaban pertama dan perubahan terakhir tersimpan. Keluar sekarang akan mengakhiri tinjauan tanpa kunci.";
        kit.state("info");
        kit.progress(total, total, "Jawaban terkunci");
        kit.stage(el("div", "tx one", `<h2 class="pl-title">Tinjauan tanpa kunci</h2>
          <p>${remaining ? "Jawaban pertama sudah tersimpan." : "Waktu habis. Jawaban pertama sudah tersimpan."} Kamu menjawab ${count()} dari ${total} soal${doubt.size ? ` dan menandai ${doubt.size} soal sebagai ragu` : ""}.</p>
          <p>Periksa lagi tanpa batas waktu. Kamu boleh mengubah pilihan atau mengisi soal kosong. Skor pertama tetap. Gunakan Daftar soal untuk berpindah nomor.</p>
          <p class="pl-note">Membuka hasil atau keluar akan mengakhiri tinjauan. Kamu bisa melihat perbandingannya lagi di pembahasan paket.</p>`));
        kit.foot({ label: "Mulai tinjauan", side: { label: "Langsung lihat hasil", act: finishReview }, act: () => {
          const focus = flat.find((x, k) => doubt.has(k)) || flat.find((x) => x.q.value() < 0) || flat[0];
          at = focus.i;
          show();
          focus.q.box.scrollIntoView({ block: "center" });
        } });
      };
      const send = () => {
        if (reviewState) return kit.sheet("<h3>Buka hasil dan kunci?</h3><p>Setelah kunci terbuka, tinjauan selesai dan kedua hasil dapat dibandingkan.</p>", [["Lanjut meninjau", "btn-primary", () => {}], ["Lihat hasil", "btn-ghost", finishReview]]);
        const empty = total - count();
        if (!empty && !doubt.size) return end();
        kit.sheet(`<h3>Kumpulkan sekarang?</h3><p>${empty ? `Masih ada ${empty} soal yang belum dijawab${doubt.size ? ` dan ${doubt.size} yang kamu tandai ragu` : ""}. Tidak ada nilai minus, jadi sebaiknya semuanya diisi.` : `Semua sudah dijawab, tetapi ada ${doubt.size} soal yang kamu tandai ragu.`}</p>`, [["Lihat daftar soal", "btn-primary", list], ["Kembali", "btn-ghost", () => {}], ["Kumpulkan", "btn-ghost", end]]);
      };
      const show = () => {
        const p = pages[at];
        kit.stage(p.page);
        if (p.ready) p.ready();
        kit.state("ask", { letters: true, key: (n) => { const open = p.qs.find((q) => q.value() < 0); if (open) { open.choose(n); open.box.scrollIntoView({ block: "nearest" }); } } });
        const next = at + 1 < pages.length;
        kit.foot({ msg: '<button type="button" class="link-btn" id="simList">Daftar soal</button>' + (reviewState && next ? '<button type="button" class="link-btn" id="simTinjauEnd">Lihat hasil</button>' : ""), label: next ? "Berikutnya" : reviewState ? "Lihat hasil" : "Kumpulkan", act: next ? () => { at += 1; store(); show(); } : send, side: at ? { label: "Sebelumnya", act: () => { at -= 1; store(); show(); } } : null });
        document.getElementById("simTinjauEnd")?.addEventListener("click", send);
        document.getElementById("simList").addEventListener("click", list);
        tick();
      };
      keep = store;
      show();
      (async () => { let n = 0; while (!over && kit.is(run)) { if (!left()) return end(); tick(); if (++n % 40 === 0) store(); await wait(500); } })();
    }
  }

  /** Simulasi reading: satu bacaan per halaman. */
  function readSimulate({ test, onFinish, seconds, full }) {
    timed({
      test, onFinish, full, wide: true, starts: [{ of: L.QCOUNT(test), seconds: seconds || test.minutes * 60 }],
      rules: [`${test.groups.length} bacaan dengan waktu ${test.minutes} menit untuk semuanya. Waktunya terus berjalan.`, "Kamu boleh kembali ke bacaan sebelumnya dan mengubah jawaban sebelum dikumpulkan.", "Tidak ada nilai minus. Kalau ragu, tetap pilih satu jawaban.", "Angka di kiri bacaan adalah nomor baris, seperti di kertas ujian. Stabilo dan pena boleh dipakai.", "Arti kata dan pembahasan baru muncul setelah selesai."],
      build: ({ groups, fresh, onPick }) => {
        let first = 1;
        return L.prepGroups(groups).map((g, k) => {
          const start = first; first += g.qs.length;
          const page = el("div", "rd sim-rd");
          const side = el("div", "rd-side", `<p class="pl-note">Bacaan ${k + 1} dari ${groups.length}, soal ${start} sampai ${start + g.qs.length - 1}.</p>`);
          const qs = g.qs.map((q, i) => question(q, { no: start + i, onPick }));
          side.append(...qs.map((q) => q.box));
          const text = passage(g, { sim: true, head: `Questions ${start}-${start + g.qs.length - 1}`, fresh, onLines: (q, n, lineOf) => { const x = qs.find((y) => y.q.id === q.id); if (lineOf) return x.q.options.forEach((o, i) => { const [a, b] = lineOf(o); x.label(i, a === b ? `Line ${a}` : `Lines ${a}-${b}`); }); x.text(q.q.replace(" in the passage", ` in line ${n}`)); } });
          page.append(text.box, side);
          return { page, g, qs, ready: () => text.ready() };
        });
      }
    });
  }

  /** Simulasi structure: pilihan ganda dulu, lalu error analysis, paling banyak sepuluh soal per halaman. */
  const TELL = {
    pilih: ["Structure", "Pilih satu jawaban yang melengkapi kalimatnya."],
    salah: ["Written Expression", "Setiap kalimat punya empat bagian bergaris bawah. Tekan satu bagian yang salah."]
  };
  function structSimulate({ test, onFinish, seconds, full }) {
    const real = ITP.REAL, all = L.QCOUNT(test);
    timed({
      test, onFinish, full,
      starts: full ? [{ label: "Mulai simulasi", of: real.of, seconds: seconds || real.minutes * 60 }] : [{ label: `${all} soal, ${test.minutes} menit`, of: all, seconds: seconds || test.minutes * 60 }, ...(all === real.of ? [] : [{ label: `${real.of} soal, ${real.minutes} menit`, of: real.of, seconds: seconds || real.minutes * 60 }])],
      rules: [...(full || all === real.of ? [] : [`Paket lengkap: ${all} soal dalam ${test.minutes} menit, terdiri dari 20 pilihan ganda dan 30 error analysis.`]), `Mengikuti format ITP Level 1 dengan ${real.of} soal dalam ${real.minutes} menit, terdiri dari ${real.take.pilih} pilihan ganda dan ${real.take.salah} error analysis.`, "Kamu boleh kembali dan mengubah jawaban sebelum dikumpulkan. Tidak ada nilai minus.", "Stabilo dan pena boleh dipakai. Pembahasan baru muncul setelah selesai."],
      build: ({ groups, fresh, onPick }) => {
        const desk = coret.desk({ tip: PEN_TIP });
        let no = 1;
        return groups.flatMap((g) => {
          const [name, how] = TELL[g.kind], qs = L.prepGroups([g])[0].qs.map((q) => (fresh ? q : dealt(q))), out = [];
          for (let i = 0; i < qs.length; i += 10) {
            const some = qs.slice(i, i + 10), page = el("div", "tx st sim-st", `<h2 class="pl-title" lang="en">${name}</h2><p class="pl-note">${how} Soal ${no} sampai ${no + some.length - 1}.</p>`);
            const boxes = some.map((q, k) => question(q, { no: no + k, onPick, pen: true }));
            page.append(...boxes.map((x) => x.box));
            const pens = boxes.map((x) => inked(x, desk, fresh));
            no += some.length;
            out.push({ page, g, qs: boxes, ready: () => { page.firstChild.after(desk.bar, desk.hint); desk.clear(); pens.forEach((p) => { p.join(); p.refresh(); }); desk.paint(); } }); // satu baris alat dipakai semua halaman
          }
          return out;
        });
      }
    });
  }

  const KINDS = { ...NAMES, respons: "Respons singkat", panjang: "Percakapan panjang" };
  return { guide, method, count, core, practice, simulate, readPractice, chapter, words, readSimulate, structPractice, structSimulate, review, ahead, coret, pdf, packPaper, structPaper, KINDS, TYPES };
};
