/* Empat langkah mengerjakan soal Structure pilihan ganda: hitung, posisi, pola, makna.
   Datanya empat kolom terakhir di folder bahas: tanda di luar jawaban | posisi yang ditulis tangan (boleh kosong) | keempat pilihan bertanda, dipisah ~ (yang benar dulu).
   Kolom terakhir: subjek utama^verb utama dari kalimat yang sudah diisi.
   Tanda: ^verb yang membawa waktu, &conjunction yang dihitung, %kata sambung yang tidak dihitung, _ menyambung kata, ... bagian verb yang terpisah,
   &(that) dan &(if) kata yang dihilangkan, &(the_..._the) pasangan the, &, koma pengganti and, &sc titik koma. Diuji di uji/uji-langkah.js. */
const LANGKAH = (() => {
  "use strict";
  const node = typeof module !== "undefined", B = node ? require("./bahas.js") : BAHAS;

  const show = (t) => (t === "sc" ? "titik koma" : t === "," ? "koma" : t.replace(/_/g, " ").replace(/ \.\.\. /g, t.startsWith("(the") ? " ..., " : " ... "));
  /** Kata bertanda dalam satu teks, menurut urutannya. */
  const read = (parts) => {
    const out = { v: [], c: [], x: [] };
    for (const p of parts) { const k = "^&%".indexOf(p[0]); if (k >= 0 && p.length > 1) out["vcx"[k]].push(show(p.slice(1).replace(/^(.+?)[,.;]$/, "$1"))); }
    return out;
  };
  const luar = (d) => (d.mark === "-" ? [] : d.mark.split(";"));
  const JOIN = /^(and|or|but|nor)$/i;

  /** Langkah 1. Hitungan kalimatnya dan hitungan tiap pilihan, menurut urutan di layar. d: 0 pas, kurang dari 0 kekurangan verb, lebih dari 0 kelebihan verb. */
  function hitung(q, d) {
    const base = read(luar(d)), opts = d.opts.split("~"), plain = [q.right, ...q.wrong];
    const rows = q.options.map((t) => { const o = read(opts[plain.indexOf(t)].split(" ")), v = base.v.length + o.v.length, c = base.c.length + o.c.length; return { v, c, d: v - c - 1, in: o }; });
    const r = rows[q.answer].in, notes = [], all = [...base.c, ...r.c], skip = [...new Set([...base.x, ...r.x].map((t) => t.toLowerCase()))];
    if (all.includes("(that)")) notes.push("*That* dihilangkan di sini, tetapi tetap dihitung.");
    if (all.includes("(if)")) notes.push("*If* hilang karena verb-nya pindah ke depan, tetapi tetap dihitung.");
    if (all.some((t) => t.startsWith("(the"))) notes.push("Pasangan *the ..., the ...* dihitung sebagai satu conjunction.");
    if (all.includes("koma")) notes.push("Koma di deretan verb menggantikan *and*, jadi ikut dihitung.");
    if (all.includes("titik koma")) notes.push("Titik koma menyambung dua kalimat, jadi ikut dihitung.");
    const a = skip.filter((t) => JOIN.test(t)), b = skip.filter((t) => !JOIN.test(t));
    if (a.length) notes.push(`${a.map((t) => `*${t}*`).join(" dan ").replace(/^\*(.)/, (_, m) => `*${m.toUpperCase()}`)} di sini hanya menyambung kata atau frasa, bukan dua kalimat, jadi tidak dihitung.`);
    if (b.length) notes.push(`${b.map((t) => `*${t}*`).join(" dan ").replace(/^\*(.)/, (_, m) => `*${m.toUpperCase()}`)} di sini tidak diikuti subjek dan verb, jadi tidak dihitung.`);
    return { base, rows, notes, left: rows.map((x, i) => (x.d === 0 ? i : -1)).filter((i) => i >= 0) };
  }
  const verdict = (r) => (r.d === 0 ? "pas" : r.d < 0 ? `kurang ${-r.d} verb` : `kelebihan ${r.d} verb`);

  // ---------- Langkah 2: posisi ----------
  const words = (t, n, dari = "depan") => { const a = t.trim().split(/\s+/).filter(Boolean); return (dari === "depan" ? a.slice(0, n) : a.slice(-n)).join(" ").replace(/^[,;]\s*|[,.;]$/g, "").trim(); };
  const REL = /^(which|that|who|whom|whose|what|whoever|whatever)$/i, ANDS = /^(and|but|or|nor|yet|;|,)$/i;
  const AWAL = { negatif: "kata negatif", tempat: "keterangan tempat", only: "keterangan dengan *only*", notonly: "kata negatif", nosooner: "keterangan waktu yang negatif", so: "bagian yang ditekankan", until: "keterangan waktu yang negatif", v3: "V3 atau *-ing* yang dipindah ke depan" };

  const PREP = /^(about|above|across|after|against|along|among|at|before|behind|between|beyond|by|despite|during|for|from|in|into|of|off|on|over|through|to|toward|under|until|with|within|without)$/i;
  /** Verb utama kalimatnya: verb pertama yang tidak dimiliki conjunction di depannya. di: 0 di kiri titik-titik, 1 di dalam, 2 di kanan. */
  const induk = (...bagian) => { let wait = 0; for (let di = 0; di < bagian.length; di++) for (const m of bagian[di]) { if (m[0] === "&") wait++; else if (m[0] === "^") { if (!wait) return { kata: show(m.slice(1)), di }; wait--; } } return { kata: "", di: -1 }; };

  function posisi(q, d) {
    if (d.pos) return d.pos;
    const [l, r] = q.q.split("___"), R = d.opts.split("~")[0].split(" "), kind = R.map((w) => (w[0] === "&" && w.length > 1 ? "C" : w[0] === "^" ? "V" : "n")), shape = kind.join("").replace(/n+/g, "n"), [topic, sub] = d.pola.split(".");
    const out = luar(d), [fl] = d.frame.replace(/[{}]/g, "").split("___"), low = (t) => t.toLowerCase(), last = (t) => t.replace(/,\s*$/, "").split(/[,;]\s+/).pop().trim();
    const cari = (t, m) => new RegExp(`(^|[^a-z'])${show(m.slice(1)).replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/^can(?= )/, "can(?:not)?").replace(/ \\\.\\\.\\\. /g, "(?![a-z]).*?").replace(/ /g, "\\s+")}(?![a-z])`, "i").exec(t);
    // Tanda di kiri dan di kanan titik-titik, menurut urutan di kalimat.
    let sisa = l, n = 0; for (const m of out) { if (/^&\(/.test(m)) { n++; continue; } const k = m === "&," || m === "&sc" ? { index: sisa.indexOf(m === "&," ? "," : ";"), 0: "," } : cari(sisa, m); if (!k || k.index < 0) break; sisa = sisa.slice(k.index + k[0].length); n++; }
    const kiriT = out.slice(0, n), kananT = out.slice(n), start = !l.trim(), koma = /,\s*$/.test(l), utama = induk(kiriT, R.filter((w, i) => kind[i] !== "n"), kananT), V = utama.di === 1 ? "" : utama.kata;
    const NV = (kananT.find((m) => m[0] === "^") || "").slice(1), nv = NV && show(NV), nyata = r.trim().replace(/^[,;]\s*/, "");
    const ujung = (() => { const k = NV && cari(nyata, "^" + NV), t = k ? nyata.slice(0, k.index + k[0].length) : ""; return t && t.split(/\s+/).length <= 9 ? t.trim() : words(nyata.split(/[,;.]/)[0], 4); })();
    const verbDi = (t) => kiriT.some((m) => m[0] === "^" && cari(t, m));
    let S = (/\{(.*?)\}/.exec(d.frame) || [0, fl])[1].trim().replace(/[,;]$/, ""); if (/, /.test(S) && !/, (and|or) /.test(S)) S = PREP.test(S.split(" ")[0]) ? last(S) : S.split(", ")[0]; if (S.includes(".") || verbDi(S) || !low(l).includes(low(S))) S = ""; if (!S && !start && !koma) { const t = last(l); if (t.split(" ").length <= 9 && !verbDi(t)) S = t; }
    const kiri = words(last(l), 4, "belakang"), pembuka = (() => { const w = words(l.split(",")[0], 6).split(" "); while (w.length > 2 && (PREP.test(w[w.length - 1]) || /^(the|a|an|its|their)$/i.test(w[w.length - 1]))) w.pop(); return w.join(" "); })(), ekor = words(l, 1, "belakang"), anak = kiriT.length && /^[&%]/.test(out[0]) && /^[A-Z]/.test(out[0].slice(1)) && q.q.startsWith(show(out[0].slice(1))) ? show(out[0].slice(1)) : "";
    const C = show(R.filter((w, i) => kind[i] === "C").map((w) => w.slice(1))[0] || ""), c = low(C), dekat = kiriT.length && /^&/.test(kiriT[n - 1]) && low(l.trim()).endsWith(low(show(kiriT[n - 1].slice(1)))) ? show(kiriT[n - 1].slice(1)) : "";
    const tepat = kiriT.length && kiriT[n - 1][0] === "^" && low(l.trim()).endsWith(low(show(kiriT[n - 1].slice(1)))) ? show(kiriT[n - 1].slice(1)) : words(last(l), 2, "belakang");
    const benda = (() => { const t = last(l).replace(/^In (\w+ of )?\d{4} /, ""); return t.split(" ").length <= 9 ? t : kiri; })();
    const ada = (x) => `Verb utamanya sudah ada${utama.di === 0 ? " di depan" : ""}, *${x}*`;

    // Urutan terbalik
    if (topic === "inversi" && /^not a single/i.test(l)) return `Subjeknya sudah ada di depan, *${pembuka}*. Kata negatif itu bagian dari subjeknya, jadi verb tidak perlu pindah. Yang kosong verb-nya.`;
    if (topic === "inversi" && sub === "syarat") return "Kalimat ini pengandaian, tetapi tidak ada *if* di depan. Jadi titik-titik dimulai dengan *were*, *had*, atau *should*, baru subjeknya.";
    if (c === "nor") return "Di depan titik-titik sudah ada kalimat negatif yang lengkap. Jadi isinya *nor* sebagai penghubung, lalu verb atau kata bantu, baru subjeknya.";
    if (topic === "inversi" && /^V/.test(shape)) return `Kalimat dibuka dengan ${AWAL[sub] || "keterangan"}, *${pembuka}*, dan subjeknya belum muncul. Jadi titik-titik dimulai dengan verb atau kata bantu, baru subjeknya.`;
    if (topic === "inversi" && shape === "n") return `Verb-nya sudah ada, *${V}*, dan subjeknya ada di belakang verb itu. Jadi yang kosong keterangan pembukanya, bukan subjek.`;
    if (topic === "inversi" && /^nV/.test(shape)) return "Bagian yang ditekankan dibawa ke depan kalimat. Jadi isinya kata sifat itu dulu, lalu verb, dan subjeknya di belakang verb.";
    if (/^(subjek|sv)\.balik/.test(d.pola)) return `Kalimat dibuka dengan keterangan, *${pembuka}*, bukan subjek. Jadi titik-titik dimulai dengan verb, dan subjeknya ada di belakang verb itu.`;

    if (shape === "n") {
      if (topic === "aposisi" && sub === "depan") return `Di depan sudah ada keterangan tentang sebuah benda, dan verb-nya sudah ada, *${V}*. Yang kosong benda yang dijelaskan itu, sekaligus subjek kalimatnya.`;
      if (topic === "aposisi" && koma) return `Titik-titik ada sesudah koma, di belakang *${benda}*, dan verb utamanya sudah ada, *${V}*. Jadi isinya cukup frasa benda, tanpa verb dan tanpa conjunction.`;
      if (topic === "subjek" || (topic === "sv" && start)) return `${ada(V)}, tetapi subjeknya belum. Jadi yang kosong subjek, yaitu benda atau yang dianggap benda.`;
      if (topic === "partisip") return start && /^\s*,|^[^,]*,/.test(r) && !/^[^,]*,[^,]*,\s*(is|are|was|were|has|have|can)\b/.test(r) && /depan|having|sambung|sifat/.test(sub) ? `Kalimat utamanya ada sesudah koma, dengan verb *${V}*. Jadi titik-titik hanya keterangan pembuka, dan verb di dalamnya berbentuk *-ing* atau V3.` : start ? `${ada(V)}. Yang kosong subjek beserta penjelasnya, dan penjelas itu berbentuk *-ing* atau V3.` : `${ada(V)}. Jadi titik-titik tidak boleh berisi verb yang membawa waktu. Isinya penjelas berbentuk *-ing* atau V3.`;
      if (topic === "paralel") return sub === "banding" ? "Titik-titik ada di dekat pembanding. Dua hal yang dibandingkan harus sama bentuknya." : sub === "daftar" ? `Titik-titik ada di dalam deretan${start ? "" : `, sesudah *${kiri}*`}. Jadi isinya harus sama bentuknya dengan bagian deretan yang lain.` : `Titik-titik ada di salah satu sisi pasangan${start ? "" : `, sesudah *${kiri}*`}. Jadi dua sisinya harus sama bentuknya.`;
      if (d.pola === "toing.prep") return PREP.test(ekor) ? `*${ekor}* di sini diikuti frasa benda atau bentuk *-ing*.${/^(after|before)$/i.test(ekor) ? " Jika diikuti klausa lengkap, cari subjek dan predikatnya. Di soal ini, bentuk pasif ringkas sudah cukup karena subjeknya sama dengan subjek induk." : " Periksa apa yang menjadi objek preposisi itu."}` : `${ada(V)}. Yang kosong preposisi beserta isinya, dan verb sesudah preposisi selalu berbentuk *-ing*.`;
      if (topic === "toing") return `${ada(V)}. Jadi titik-titik tidak berisi verb yang membawa waktu, melainkan *to* + V1, V1, atau *-ing*, sesuai kata di dekatnya.`;
      if (d.pola === "sambung.so") return "Di belakang titik-titik ada *that* dan akibatnya. Jadi yang dicari pasangan *that* beserta kata yang dikuatkannya.";
      if (topic === "sambung") return start ? `Kalimat utamanya ada sesudah koma, dengan verb *${V}*. Yang kosong keterangan pembukanya, dan di situ tidak ada subjek dan verb.` : `${words(nyata, 1) ? `Sesudah titik-titik ada *${words(nyata.split(/[,;.]/)[0], 4)}*, tanpa subjek dan verb.` : "Sesudah titik-titik kalimatnya selesai, jadi tidak ada subjek dan verb lagi."} Jadi isinya tidak boleh conjunction yang butuh satu kalimat.`;
      if (topic === "banding" && sub === "like") return `Kalimat utamanya ada sesudah koma, dengan verb *${V}*. Sesudah titik-titik hanya dibutuhkan pembanding berupa benda, bukan kalimat.`;
      if (topic === "banding") return sub === "the" ? "Kalimat ini terdiri dari dua bagian yang berpasangan, masing-masing dibuka dengan *the* dan bentuk perbandingan. Yang kosong pembuka salah satunya." : words(nyata, 3) ? `Titik-titik ada di tempat perbandingan. Lihat kata sesudahnya, *${words(nyata, 3)}*, lalu lihat berapa yang dibandingkan.` : `Titik-titik ada di tempat perbandingan, sesudah verb *${V}*. Lihat berapa yang dibandingkan dan apa pasangannya.`;
      if (d.pola === "benda.howto") return `Sesudah *${ekor}* dibutuhkan isi berupa kata tanya atau *whether* yang langsung diikuti *to* + V1, karena tidak ada subjek baru.`;
      if (d.pola === "sifat.hilang" && start) return `${ada(V)}, tetapi subjeknya belum. Jadi isinya benda sebagai subjek, lalu penjelasnya.`;
      if (topic === "verb" && start) return `${ada(V)}, tetapi subjeknya belum. Jadi isinya benda sebagai subjek, lalu penjelasnya.`;
      if (topic === "verb") return `${ada(V)}. Jadi titik-titik melanjutkan verb itu, bukan verb baru yang membawa waktu.`;
      if (start) return PREP.test(R[0]) || /^of$/i.test(R[0]) ? `${ada(V)}, dan subjeknya ada di depan verb itu. Jadi titik-titik hanya keterangan pembuka yang diawali preposisi.` : `${ada(V)}, tetapi subjeknya belum. Jadi isinya subjek, dan yang diuji urutan serta bentuk katanya.`;
      return `${ada(V)}. Jadi titik-titik hanya berisi frasa, dan yang diuji urutan serta bentuk katanya.`;
    }
    if (shape === "C") return `Sesudah titik-titik sudah ada subjek dan verb, *${ujung}*. Jadi yang kosong hanya conjunction untuk menyambungkannya dengan kalimat di depan.`;
    if (d.pola === "sambung.so" && /^nC/.test(shape)) return shape === "nC" ? `Sesudah titik-titik ada akibatnya, *${ujung}*. Jadi isinya *so* atau *such* dengan kata yang dikuatkan, lalu *that*.` : `Di belakang titik-titik ada verb *${nv}* dari bagian akibatnya. Jadi isinya *so* dengan kata yang dikuatkan, *that*, lalu subjek bagian akibat itu.`;
    if (shape === "nC") return topic === "banding" ? `Sesudah titik-titik ada pembanding yang punya subjek dan verb, *${ujung}*. Jadi isinya bentuk perbandingan, lalu conjunction-nya.` : sub === "sebagian" ? `Di depan titik-titik sudah ada kalimat lengkap, dan sesudahnya ada verb *${nv}*. Jadi isinya kata jumlah + *of*, lalu penghubung yang menunjuk benda di depan koma.` : `Sesudah titik-titik sudah ada subjek dan verb, *${ujung}*. Jadi isinya keterangan, lalu conjunction untuk menyambungkannya.`;
    if (d.pola === "inversi.nosooner") return `Kalimat dibuka dengan *${pembuka.split(" ").slice(0, 2).join(" ")}*, dan pasangannya belum ada. Jadi isinya pasangan itu, lalu subjek dan verb dengan urutan biasa.`;
    if (/^C/.test(shape) && ANDS.test(c)) return shape[1] === "V" ? `Di depan titik-titik sudah ada verb dengan subjek yang sama. Jadi isinya *${C}*, lalu langsung verb berikutnya, tanpa subjek baru.` : shape === "Cn" ? `Sesudah titik-titik ada subjek dan verb baru, *${ujung}*. Jadi yang kosong conjunction untuk menyambungkannya dengan kalimat di depan.` : "Di depan titik-titik sudah ada kalimat yang lengkap. Jadi bagian ini butuh conjunction, subjek, dan verb.";
    if (/^CV/.test(shape)) return /^(what|whoever|whatever)$/.test(c) || topic === "benda" || topic === "subjek" ? `${start && V ? `${ada(V)}, tetapi subjeknya belum. Subjek itu berupa anak kalimat.` : "Di bagian ini belum ada subjek dan belum ada verb."} Jadi isinya kata yang sekaligus menjadi conjunction dan subjek, lalu langsung verb-nya.` : `Benda di depan titik-titik perlu dijelaskan oleh anak kalimat, dan anak kalimat itu belum punya subjek. Jadi isinya conjunction yang sekaligus menjadi subjek, lalu langsung verb-nya.`;
    if (shape === "Cn") return c === "whose" ? `Verb untuk bagian ini sudah ada, *${nv}*. Yang kosong penghubung yang menyatakan milik, lalu bendanya.` : `Verb untuk anak kalimat ini sudah ada sesudah titik-titik, *${nv}*. Jadi yang kosong conjunction, lalu subjeknya.`;
    if (/^CnV/.test(shape)) {
      if (topic === "banding") return "Di depan titik-titik sudah ada bentuk perbandingan. Jadi isinya pembandingnya: conjunction, subjek, lalu verb atau kata bantu.";
      if (c === "whose") return "Benda di depan titik-titik memiliki benda berikutnya. Jadi isinya *whose*, benda yang dimiliki, lalu verb-nya.";
      if (topic === "sifat" && PREP.test(ekor)) return `Tepat di depan titik-titik ada preposisi *${ekor}*. Jadi sesudahnya *which* atau *whom*, lalu subjek dan verb.`;
      if (topic === "sifat") return `Benda di depan titik-titik perlu dijelaskan oleh anak kalimat yang punya subjek sendiri. Jadi isinya conjunction${/ /.test(C) ? " beserta preposisinya" : ""}, subjek, lalu verb.`;
      if (start && topic !== "sambung" && topic !== "verb" && !/^[^,]*,\s*(the|a|an|it|they|he|she|we)\b/i.test(r)) return `${ada(V)}, tetapi subjeknya belum. Jadi isinya satu anak kalimat sebagai subjek: conjunction, subjek, lalu verb.`;
      if (start) return `Kalimat utamanya ada sesudah koma${V ? `, dengan verb *${V}*` : ""}. Yang kosong anak kalimat pembukanya: conjunction, subjek, lalu verb.`;
      if (topic === "benda" || topic === "verb") return `Sesudah *${tepat}* dibutuhkan isinya, berupa satu anak kalimat. Jadi titik-titik berisi conjunction, subjek, lalu verb.`;
      return "Kalimat di depan titik-titik sudah lengkap, dan bagian ini belum tersambung. Jadi isinya satu anak kalimat: conjunction, subjek, lalu verb.";
    }
    if (topic === "paralel" && /^V/.test(shape) && ANDS.test(ekor)) return `Titik-titik ada di akhir deretan verb, sesudah *${ekor}*. Jadi isinya verb lagi, dengan bentuk yang sama dengan bagian deretan yang lain.`;
    if (/^V/.test(shape)) {
      const ekorC = /C/.test(shape) ? ", lalu conjunction untuk bagian sesudahnya" : "";
      if (anak && !S && (topic === "benda" || topic === "subjek" || topic === "sv")) return `Subjeknya satu anak kalimat utuh yang dibuka dengan *${anak}*, dan verb utamanya belum ada. Jadi titik-titik dimulai dengan verb yang membawa waktu${ekorC}.`;
      return `${S ? `Subjeknya sudah ada di depan, *${S}*, tetapi verb-nya belum.` : "Subjeknya sudah ada di depan titik-titik, tetapi verb-nya belum."} Jadi titik-titik dimulai dengan verb yang membawa waktu${ekorC}.`;
    }
    if (d.pola === "sambung.adverb") return "Titik koma sudah menyambung dua kalimat. Jadi isinya kata keterangan penghubung, lalu subjek dan verb, tanpa conjunction lagi.";
    if (/^nV/.test(shape) && dekat) return `Tepat di depan titik-titik ada conjunction *${dekat}*. Jadi sesudahnya harus subjek dulu, baru verb.`;
    if (d.pola === "sifat.objek" || d.pola === "sifat.hilang" && /^nV/.test(shape)) return `${ada(V)}. Yang kosong penjelas untuk benda di depan titik-titik. Conjunction-nya boleh hilang, jadi isinya subjek lalu verb.`;
    if (/^nV/.test(shape)) return topic === "banding" && sub === "the" ? "Kalimat ini terdiri dari dua bagian yang berpasangan. Bagian kedua juga dibuka dengan *the* dan perbandingan, baru subjek dan verb." : start ? "Kalimat ini belum punya subjek dan verb utama. Jadi isinya subjek dulu, baru verb yang membawa waktu." : koma && utama.di === 1 ? "Bagian sebelum koma baru keterangan. Subjek dan verb utamanya belum ada, jadi isinya subjek dulu, baru verb yang membawa waktu." : "Bagian ini belum punya subjek dan belum punya verb. Jadi isinya subjek dulu, baru verb yang membawa waktu.";
    // Benda atau keterangan, lalu conjunction
    const isi = shape === "nCn" ? "conjunction dan subjeknya" : /^nCV/.test(shape) ? "conjunction yang sekaligus menjadi subjek, dan verb-nya" : "conjunction, subjek, dan verb";
    if (topic === "sambung" && start) return `Kalimat utamanya ada di belakang. Jadi isinya kata keterangan pendek sebagai pembuka, lalu ${isi}.`;
    if (topic === "sambung" && sub === "waktu" || topic === "sambung" && sub === "lawan") return `Kalimat di depan titik-titik sudah lengkap. Jadi isinya keterangan pendek, lalu ${isi}.`;
    if (topic === "partisip") return `Kalimat utamanya ada sesudah koma. Jadi isinya *-ing* sebagai pembuka, lalu ${isi}.`;
    if (topic === "banding") return `Titik-titik ada di tempat perbandingan. Jadi isinya bentuk perbandingan, lalu pembandingnya: ${isi}.`;
    return start && V ? `${ada(V)}, tetapi subjeknya belum. Jadi isinya benda sebagai subjek, lalu anak kalimat penjelasnya: ${isi}.` : `Sesudah *${tepat}* dibutuhkan benda. Jadi isinya benda itu, lalu anak kalimat yang menjelaskannya: ${isi}.`;
  }

  /** null kalau soal ini error analysis atau tandanya belum ada. */
  function of(q) {
    const d = B.data[q.id];
    if (q.cut || !d || !d.opts || d.v !== B.sign(q)) return null;
    // Verb yang dipisahkan not atau never ditulis utuh: "does not match", bukan "does ... match"
    const utuh = (x) => x.replace(/([a-z']+) \.\.\. ([a-z' ]*[a-z'])/gi, (s, a, b) => { const m = new RegExp(`\\b${a} ((?:\\w+ )?(?:not|never)(?: \\w+)?) ${b}\\b`, "i").exec(q.full.join("")); const t = a + "not " + b; return m ? m[0] : /^can$/i.test(a) && q.full.join("").includes(t) ? t : s; });
    const k = hitung(q, d);
    k.base.v = k.base.v.map(utuh);
    const [s, v] = (d.inti || "").split("^");
    const pos = utuh(posisi(q, d)), sebut = (t) => pos.toLowerCase().includes(`*${t.toLowerCase()}*`), baru = [sebut(s || "") ? "" : `subjek utamanya *${s}*`, sebut(v || "") ? "" : `verb utamanya *${v}*`].filter(Boolean); // yang sudah disebut di kalimat Posisi tidak diulang
    const inti = !v ? "" : s === "(you)" ? `Kalimat ini perintah, jadi subjeknya *you* yang tidak ditulis. Verb utamanya *${v}*.` : baru.length ? `Di kalimat lengkapnya, ${baru.join(" dan ")}.` : "";
    return { ...k, posisi: pos, inti };
  }
  return { of, verdict };
})();
if (typeof module !== "undefined") module.exports = LANGKAH;
