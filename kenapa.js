/* Kenapa pilihan yang lain salah, untuk soal pilihan ganda Structure. Alasannya disimpulkan dari bentuk pilihannya dibandingkan dengan jawaban yang benar,
   dan yang tidak tertangkap aturan ditulis satu per satu di OWN. Hanya untuk soal di bank soal dan 30 paket, karena hanya itu yang sudah diperiksa. Diuji di uji/uji-kenapa.js. */
const KENAPA = (() => {
  "use strict";
  const list = (s) => new Set(s.split(" "));
  const BE = list("is are was were be been being"), FIN = list("is are was were has have had do does did can could will would may might must should"), HAVE = list("has have had"), MODAL = list("can could will would may might must should");
  const PRON = list("it he she they we there"), CLAUSE = list("which who whom that whose because although when where since while if as"), REL = list("which who whom that whose where when what why how");
  const NOT_ING = list("thing king ring wing spring string during morning evening nothing something anything everything bring sing being ceiling"), THIRD = list("this its as plus across less species always perhaps");
  const V3 = list("known seen found built made born kept held sent spent left lost told taught thought brought bought caught written driven given taken eaten spoken broken chosen frozen hidden ridden risen shown grown drawn thrown flown worn torn sworn begun sung sunk drunk swum run come become cut put set shut hit hurt laid paid said sold led fed met read heard understood stood won spun hung struck stuck done gone been had meant dealt felt slept swept bent lent dug bound wound fought sought woven stolen forgotten beaten bitten fallen forgiven mistaken withdrawn overtaken undertaken");
  const V2 = list("knew saw wrote drove gave took ate spoke broke chose froze hid rode rose showed grew drew threw flew wore tore began sang sank drank swam ran came became went did was were had fell forgot beat bit stole wove");
  const words = (t) => (t.toLowerCase().match(/[a-z']+/g) || []);
  const has = (w, set) => w.find((x) => set.has(x));
  const ing = (x) => /[a-z]{2,}ing$/.test(x || "") && !NOT_ING.has(x);
  const past = (x) => /[a-z]{2,}ed$/.test(x || "") && !/^(need|seed|feed|speed|weed|exceed|indeed|hundred|red)$/.test(x);
  const third = (x) => V3.has(x) || past(x);
  const Q = (x) => `"${x}"`, Up = (x) => x[0].toUpperCase() + x.slice(1);
  const extra = (w, r) => { const left = [...r]; return w.filter((x) => { const i = left.indexOf(x); if (i < 0) return true; left.splice(i, 1); return false; }); };
  const passive = (w) => w.some((x, i) => (BE.has(x) && x !== "being" || x === "being") && w.slice(i + 1, i + 4).some((y) => third(y) && !BE.has(y) && !HAVE.has(y)));
  const finite = (w) => w.some((x) => FIN.has(x));

  const PAIRS = [["is", "are"], ["was", "were"], ["has", "have"], ["does", "do"]];
  /** tunggal atau jamak kalau bedanya hanya bentuk verb-nya. */
  function number(w, r) {
    if (w.length !== r.length) return "";
    const at = w.map((x, i) => i).filter((i) => w[i] !== r[i]);
    if (at.length !== 1) return "";
    const a = w[at[0]], b = r[at[0]];
    for (const [one, many] of PAIRS) { if (a === one && b === many) return "tunggal"; if (a === many && b === one) return "jamak"; }
    const s = (x, y) => y === `${x}s` || y === `${x}es` || (/[^aeiou]y$/.test(x) && y === `${x.slice(0, -1)}ies`);
    return s(b, a) ? "tunggal" : s(a, b) ? "jamak" : "";
  }
  const agree = (n) => (n === "tunggal" ? "Verb-nya untuk subjek tunggal, padahal subjeknya jamak." : "Verb-nya untuk subjek jamak, padahal subjeknya tunggal.");
  /** Bentuk verb yang memang tidak ada: "has seeing", "could been", "did finished". */
  function broken(w) {
    for (let i = 0; i < w.length - 1; i++) {
      const next = w.slice(i + 1).find((x) => !/ly$|^(not|never|ever|already|just|always|almost|also)$/.test(x)); // yang di antaranya bukan verb
      if (!next || PRON.has(next)) continue;
      const near = w.indexOf(next, i + 1) - i <= 2;
      if (!near) continue;
      if (HAVE.has(w[i]) && ing(next)) return `Setelah ${Q(w[i])} dipakai V3, bukan bentuk -ing.`;
      if (MODAL.has(w[i]) && (BE.has(next) && next !== "be" || HAVE.has(next) && next !== "have" || ing(next) || past(next))) return `Setelah ${Q(w[i])} dipakai V1.`;
      if (/^(do|does|did)$/.test(w[i]) && (past(next) || ing(next) || V2.has(next))) return `Setelah ${Q(w[i])} dipakai V1.`;
    }
    return "";
  }

  /** Soal yang menanyakan inti kalimat: subjek dan verb utama. */
  function core(q, w, r, before) {
    const more = extra(w, r), miss = extra(r, w), start = !before.trim();
    const n = number(w, r);
    if (n) return /\b(if|wish|though|unless)\b/i.test(before) && r.includes("were") ? "Pengandaian memakai \"were\" untuk semua subjek." : agree(n);
    if (r[0] !== "to") { const c = more.find((x) => /^(which|who|that|whose|because|although|when|where)$/.test(x)); if (c) return `${Q(Up(c))} menjadikannya anak kalimat, jadi kalimat ini belum punya inti yang lengkap.`; }
    if (/^it (is|was) .* that$/.test(w.join(" "))) return "";
    const p = has(more, PRON);
    if (p) {
      const v = w[w.indexOf(p) + 1], new_ = `${p} ${v}`;
      if (w.slice(1).join(" ") === r.join(" ") || w[w.length - 1] === p) return `Subjeknya sudah ada, jadi ${Q(p)} menjadi subjek kedua.`;
      if (v && FIN.has(v) && !finite(r)) return `${Q(Up(new_))} menambah subjek dan verb baru, padahal kalimatnya sudah punya.`;
      return finite(r) && !start && FIN.has(r[0]) ? `Subjeknya sudah ada, jadi ${Q(p)} menjadi subjek kedua.` : "";
    }
    const bad = broken(w);
    if (bad) return bad;
    if (!finite(w) && w.some((x) => ing(x) || x === "being") && !r.some((x) => ing(x) && !finite(r))) return "Bentuk -ing sendirian tidak bisa menjadi verb utama.";
    if (w[0] === "to" && r[0] !== "to") return "\"To\" + verb tidak bisa menjadi verb utama.";
    if (!more.length && miss.some((x) => FIN.has(x) || BE.has(x))) { const v = w.find((x) => third(x) && x !== "been"); return finite(w) ? passive(r) && w.some((x) => HAVE.has(x)) && miss.includes("been") ? "Bentuknya aktif, padahal subjeknya dikenai tindakan." : "Verb-nya tidak lengkap." : v && passive(r) ? `Tanpa ${Q(has(miss, BE) || has(miss, FIN))}, ${Q(v)} bukan verb pasif yang lengkap.` : "Belum ada verb-nya."; }
    return "";
  }
  function voice(w, r) {
    const a = passive(w), b = passive(r);
    if (b && !a && !w.some((x) => BE.has(x)) && w.some((x) => third(x) || V2.has(x) || !FIN.has(x))) return "Bentuknya aktif, padahal subjeknya dikenai tindakan.";
    if (b && !a && w.some((x) => ing(x)) && has(w, BE)) return "Bentuknya aktif, padahal subjeknya dikenai tindakan.";
    if (a && !b && !has(r, BE)) return "Bentuknya pasif, padahal subjeknya yang melakukan tindakan.";
    if (a && b || !a && !b && finite(w) === finite(r) && !w.some(ing)) return "_waktu";
    return "";
  }

  /** Pilihan yang salah waktunya: sebutkan waktu yang dibutuhkan kalimat itu. */
  function tense(q, r) {
    const f = r[0], v = Q(q.right), past2 = /\b(if|had|were)\b/i.test(q.q);
    if (/^(would|could|might)$/.test(f)) return r.includes("have") ? `Pengandaian masa lampau memakai ${Q(f + " have")} + V3.` : past2 ? `Pengandaian memakai ${Q(f)} + V1.` : `Kejadiannya di masa lampau, jadi memakai ${Q(f)}.`;
    if (f === "will") return r.includes("have") ? "Selesai sebelum waktu di masa depan itu, jadi \"will have\" + V3." : "Kejadiannya di masa depan, jadi memakai \"will\".";
    if (f === "may") return "Setelah \"if\" + present, akibatnya memakai \"may\" + V1.";
    if (f === "had") return r[1] === "to" ? "Kejadiannya di masa lampau, jadi memakai \"had to\"." : /\bif\b/i.test(q.q) && past2 ? "Pengandaian masa lampau memakai \"had\" + V3 di bagian \"if\"." : "Terjadi sebelum masa lampau yang disebut, jadi memakai \"had\" + V3.";
    if (f === "has" || f === "have") return `Berlangsung sampai sekarang, jadi memakai ${Q(f)} + V3.`;
    if (f === "was" || f === "were" || V2.has(f) || past(f)) return `Kejadiannya di masa lampau, jadi memakai ${v}.`;
    if (f === "is" || f === "are" || /[^s]s$/.test(f)) return `Kalimatnya menyatakan fakta umum, jadi memakai present: ${v}.`;
    return `Setelah kata seperti "require", "recommend", atau "essential" + "that" dipakai V1: ${v}.`;
  }

  const PREP = [["because of", ""], ["due to", ""], ["owing to", ""], ["on account of", ""], ["in spite of", ""], ["despite", ""], ["during", ""], ["unlike", ""], ["like", ""], ["by", ""], ["for", ""], ["up", ""], ["without", ""], ["instead of", ""], ["besides", ""], ["except", ""], ["with", ""], ["from", ""], ["at", ""], ["of", ""], ["about", ""], ["in", ""], ["on", ""], ["in addition to", ""], ["as a result of", ""], ["according to", ""], ["regardless of", ""], ["throughout", ""], ["between", ""], ["through", ""], ["to", ""]].map((x) => x[0]);
  const ADV = list("therefore however nevertheless nonetheless moreover furthermore thus consequently hence then instead also otherwise meanwhile besides there still");
  const MEAN = { unless: "kecuali kalau", "so that": "supaya", whether: "apakah, atau baik ... maupun", until: "sampai", since: "sejak, atau karena", while: "sementara", when: "ketika", whenever: "setiap kali", if: "kalau", "even if": "walaupun nanti", because: "karena", although: "walaupun", though: "walaupun", "even though": "walaupun", or: "atau", but: "tetapi", yet: "namun", as: "ketika, atau karena", once: "begitu", before: "sebelum", after: "sesudah", "as soon as": "segera setelah", "as long as": "selama", whereas: "sedangkan", nor: "juga tidak", and: "dan", so: "jadi", wherever: "di mana pun", "as if": "seolah-olah", "in order that": "supaya", "now that": "karena sekarang", lest: "supaya jangan", than: "daripada" };
  const PREP_END = /\b(of|for|by|in|on|at|from|with|without|about|to|through|than|into|after|before|besides|despite|like|during|against|under|over|upon|between|toward|towards)\s*$/i;

  const RULE = {
    subjek(q, w, r, before) {
      const c = core(q, w, r, before);
      if (c) return c;
      if (FIN.has(r[0]) && r.length <= 3) return voice(w, r);
      if (PREP.includes(w[0]) && !PREP.includes(r[0]) && w[0] !== "to") return `Diawali preposisi ${Q(w[0])}, jadi tidak bisa menjadi subjek.`;
      if (w.length === 1 && third(w[0]) && !third(r[0])) return "Bukan kata benda, jadi tidak bisa menjadi subjek.";
      return "";
    },
    verb: (q, w, r, before) => core(q, w, r, before) || (/^(do|does|did)$/.test(w[0]) && MODAL.has(r[0]) ? "_" : "") || (/\b(is|are|was|were|be|been)( \w+)?\s*$/i.test(before) && third(r[0]) && !third(w[0]) ? "Untuk arti pasif, setelah be dipakai V3." : "") || (r[0] === "to" && w[0] !== "to" ? "Setelah verb pasif seperti \"is believed\" atau \"is said\" dipakai \"to\" + verb." : "") || voice(w, r),
    inversi(q, w, r, before) {
      const n = number(w, r), turned = FIN.has(r[0]) || BE.has(r[0]), miss = extra(r, w), more = extra(w, r);
      if (n) return agree(n);
      if (has(more, PRON) && !has(r, PRON)) return `Subjeknya sudah ada di belakang, jadi ${Q(has(more, PRON))} menjadi subjek kedua.`;
      const one = r.join(" "), bad = broken(w);
      if (one === "than" || one === "when") return one === "than" ? "Pasangan \"no sooner\" adalah \"than\"." : "Pasangan \"hardly\", \"scarcely\", dan \"barely\" adalah \"when\".";
      if (bad) return bad;
      if (turned && r.length > 1 && !w.includes(r[0]) && !FIN.has(w[0])) return `Pembukanya menuntut ${Q(r[0])} di depan subjek.`;
      if (!finite(w) && !w.some((x) => V2.has(x) || past(x)) && (w.some((x) => ing(x) || x === "being") || miss.some((x) => FIN.has(x)))) return w.some((x) => ing(x) || x === "being") ? "Bentuk -ing sendirian tidak bisa menjadi verb utama." : "Verb-nya tidak lengkap.";
      if (turned && w[0] !== r[0] && !FIN.has(w[0])) return `Urutannya biasa, padahal pembukanya menuntut ${Q(r[0])} di depan subjek.`;
      return !miss.length && !more.length ? "Urutan katanya salah." : "";
    },
    benda(q, w, r, before) {
      const one = q.right.toLowerCase(), v = w.join(" "), more = extra(w, r), start = !before.trim();
      if (FIN.has(w[0]) && !FIN.has(r[0]) && r.length > 1 && more.length === 0) return "Urutan pertanyaan. Di tengah kalimat, subjek ditulis sebelum verb.";
      if (r[0] === "that" && r.length > 1 && PREP.includes(w[0]) && w[0] !== "to") return `Setelah ${Q(w[0])} dipakai benda, bukan isi pernyataan berupa kalimat lengkap.`;
      if (w[0] === "that" && w.length > 1 && REL.has(w[1])) return "\"That\" tidak dipakai bersama kata tanya.";
      if (r[0] === "whether" && w[0] === "if") return "\"If\" tidak dipakai sebelum \"to\", setelah preposisi, atau sebagai awal subjek.";
      if (w.length === r.length + 1 && BE.has(w[r.length]) && r.every((x, i) => w[i] === x)) return "Verb-nya sudah ada di belakang, jadi verb-nya menjadi dua.";
      if (more.some((x) => /^(do|does|did)$/.test(x)) || FIN.has(w[1]) && REL.has(w[0]) && REL.has(r[0]) && r.length > 2 && !FIN.has(r[1])) return "Urutan pertanyaan. Di tengah kalimat, subjek ditulis sebelum verb.";
      if (["that", "whether", "if"].includes(one)) {
        if (v === "what") return "\"What\" sendiri menjadi subjek atau objek, padahal kalimat sesudahnya sudah lengkap.";
        if (v === "which") return "\"Which\" menjelaskan benda atau menanyakan pilihan, tidak membuka isi sebuah pernyataan.";
        if (v === "whose" || v === "who" || v === "whom") return `${Up(v).replace(/^/, "\"")}" menunjuk orang, padahal yang dibutuhkan hanya penghubung ke kalimat lengkap.`;
        if (["it", "they", "those", "he", "this"].includes(v)) return "Bukan kata sambung, jadi dua kalimatnya tidak tersambung.";
        if (PREP.includes(v) || v === "as") return `Setelah ${Q(v)} dipakai benda, bukan isi pernyataan berupa kalimat lengkap.`;
      }
      if (/^(what|who|which)$/.test(one)) {
        if (v === "that") return "Setelah \"that\" harus ada kalimat lengkap, padahal kalimat sesudahnya masih kurang satu unsur.";
        if (v === "whom") return "\"Whom\" untuk objek, padahal yang kurang subjeknya.";
        if (/^(how|why|when|where|whether|because)$/.test(v)) return `Setelah ${Q(v)} harus ada kalimat lengkap, padahal kalimat sesudahnya masih kurang satu unsur.`;
        if (/^(it|there|they|he|this)$/.test(v)) return start ? "Kalimatnya menjadi punya dua verb tanpa kata sambung." : "Bukan kata sambung, jadi dua kalimatnya tidak tersambung.";
        if (one === "what" && v === "which") return start ? "\"Which\" harus menjelaskan benda di depannya, padahal di sini tidak ada." : "\"Which\" menanyakan pilihan dari beberapa hal yang sudah disebut.";
        if (PREP.includes(v)) return `Setelah ${Q(v)} dipakai benda, bukan kalimat.`;
      }
      if (/^(how|why|where|when|whether|exactly)\b/.test(one) && v === "that") return "\"That\" mengawali pernyataan, padahal di sini yang dimaksud pertanyaan tidak langsung.";
      if (/^(how|why|where|when)$/.test(one)) {
        if (v === "what" || v === "which" || v === "who") return `${Q(Up(v))} mengisi subjek atau objek, padahal kalimat sesudahnya sudah lengkap.`;
        if (PREP.includes(v)) return `Setelah ${Q(v)} dipakai benda, bukan kalimat lengkap.`;
      }
      const p = has(more, PRON);
      if (p && w.length > 1) return `${Q(Up(p))} menjadi subjek kedua yang tidak diperlukan.`;
      if (REL.has(r[0]) && !finite(w) && w.some(ing)) return "Verb di anak kalimatnya belum lengkap.";
      if (FIN.has(r[0]) && r[0] !== "do") return core(q, w, r, before);
      return "";
    },
    partisip(q, w, r, before) {
      const more = extra(w, r), start = !before.trim(), p = has(more, PRON) || (/^(he|she|it|they)$/.test(w[0]) ? w[0] : ""), sub = /\b(although|though|when|while|if|unless|once|until|as|whenever)\s*$/i.test(before);
      const rv = third(r[0]) ? "v3" : ing(r[0]) ? "ing" : "";
      if (p && start) return "Menjadi kalimat sendiri, padahal sesudah koma sudah ada kalimat lengkap.";
      if (p && sub) return ing(w[1]) || third(w[1]) && !V2.has(w[1]) ? `Setelah subjek ${Q(p)}, verb-nya harus lengkap.` : rv === "v3" && !passive(w) ? "Bentuknya aktif, padahal bendanya dikenai tindakan." : "";
      if (w.join(" ").startsWith("having been") && r[0] === "having" && r[1] !== "been") return "\"Having been\" + V3 berarti pasif, padahal bendanya yang melakukan.";
      if (p) return `Menambah subjek ${Q(p)} dan verb baru tanpa kata sambung.`;
      if (w[0] === "to") return "\"To\" + verb menyatakan tujuan, padahal yang dibutuhkan keterangan tentang bendanya.";
      if (FIN.has(w[0]) && !FIN.has(r[0])) return sub ? `Kalau memakai ${Q(w[0])}, subjeknya harus ditulis.` : start ? "Verb di awal kalimat ini tidak punya subjek." : `${Q(Up(w[0]))} menjadi verb utama kedua tanpa kata sambung.`;
      if (rv === "v3" && ing(w[0]) && !(w[0] === "having")) return "Bentuk -ing berarti aktif, padahal bendanya dikenai tindakan.";
      if (rv === "ing" && third(w[0]) && r[0] !== "having") return "Bentuk V3 berarti pasif, padahal bendanya yang melakukan.";
      if (rv && w.length === r.length && !ing(w[0]) && !third(w[0])) return start || sub ? "V1 atau verb biasa di sini tidak punya subjek." : "Menjadi verb utama kedua tanpa kata sambung.";
      return "";
    },
    sifat(q, w, r, before) {
      const v = w.join(" "), one = r.join(" "), comma = /,\s*$/.test(before), prep = PREP_END.test(before);
      if (has(w, PRON) && has(w, REL) && !has(r, PRON) && w.length > 1) return `Subjeknya ditulis dua kali: ${Q(has(w, PRON))} tidak diperlukan.`;
      if (w.some((x) => /^(it|them|him|her)$/.test(x)) && w.length === r.length + 1 && r.every((x, i) => w[i] === x)) return `${Q(Up(w[w.length - 1]))} mengulang benda yang sudah dijelaskan.`;
      if (/^(it|he|she|they|them|him|there|its|their|his|her|these|those|this)\b/.test(v) || /\b(them|it)$/.test(v)) return "Bukan kata sambung, jadi dua kalimatnya tidak tersambung.";
      if (w.includes("what")) return "\"What\" tidak bisa menjelaskan benda yang sudah disebut.";
      if (w[0] === "that" && w[0] !== r[0]) {
        if (comma) return "\"That\" tidak dipakai setelah koma.";
        if (prep) return "\"That\" tidak dipakai setelah preposisi.";
        if (/^(where|when|whose|why)$/.test(r[0]) || PREP.includes(r[0])) return "\"That\" tidak cocok, karena kalimat sesudahnya sudah lengkap.";
      }
      if (/^(in|at|on|of|by|for|to|with|from|through) that$/.test(v)) return "\"That\" tidak dipakai setelah preposisi.";
      if (r.includes("whom") && w.includes("who")) return "Setelah preposisi dipakai \"whom\".";
      if (r.length === w.length + 1 && PREP.includes(r[0]) && r.slice(1).join(" ") === v && !/^(where|when)$/.test(r[0]) && w[0] !== "which") return `Preposisi ${Q(r[0])} hilang.`;
      if (w[0] === "where" && prep) return "\"Where\" sudah berarti \"in which\", jadi tidak memakai preposisi lagi.";
      if (v === "where" && /^(which|that|who)$/.test(one)) return "Setelah \"where\" harus ada kalimat lengkap, padahal kalimat sesudahnya masih kurang satu unsur.";
      if (w[0] === "which") {
        if (/^(who|whom)$/.test(r[0])) return "\"Which\" untuk benda, bukan orang.";
        if (r[0] === "whose") return "Sesudahnya benda miliknya, jadi yang dipakai \"whose\".";
        if (/^(where|when|why)$/.test(r[0]) || PREP.includes(r[0]) && w.length < r.length) return "Tanpa preposisi, \"which\" tidak cocok dengan kalimat lengkap sesudahnya.";
        if (w.length > 1 && PREP.includes(w[w.length - 1])) return "Preposisinya harus di depan \"which\".";
      }
      if (/^whom?$/.test(w[0])) {
        if (r[0] === "whose") return "Sesudahnya benda miliknya, jadi yang dipakai \"whose\".";
        if (r[0] === "which" || r[0] === "that" && w[0] === "whom") return r[0] === "which" ? `${Q(Up(w[0]))} untuk orang, bukan benda.` : "\"Whom\" untuk objek, padahal yang kurang subjeknya.";
        if (w[0] === "who" && (one === "whom" || r.includes("whom"))) return "Setelah preposisi dipakai \"whom\".";
        if (w[0] === "whom" && r[0] === "who") return "\"Whom\" untuk objek, padahal yang kurang subjeknya.";
      }
      if (w.length < r.length && has(r, REL) && !has(w, REL)) return "Kata penghubungnya hilang, jadi verb-nya tidak tersambung ke bendanya.";
      if (!has(w, REL) && has(r, REL) && finite(w)) return "Kata penghubungnya hilang, jadi verb-nya tidak tersambung ke bendanya.";
      const n = number(w, r); if (n) return agree(n);
      return "";
    },
    aposisi(q, w, r) {
      const more = extra(w, r), be = has(more, BE), p = has(more, PRON), rel = has(more, REL);
      if (p && be) return "Menambah subjek dan verb baru, padahal yang kurang hanya frasa benda.";
      if (p) return `${Q(Up(p))} menambah subjek yang tidak diperlukan.`;
      if (rel && !be && !finite(w)) return `Setelah ${Q(rel)} dibutuhkan verb yang lengkap.`;
      if (rel) return `${Q(Up(rel))} menjadikannya anak kalimat, padahal yang kurang hanya frasa benda.`;
      if (be) return `${Q(Up(be))} menambah verb, padahal yang kurang hanya frasa benda.`;
      return "";
    },
    sambung(q, w, r, before, after) {
      const v = w.join(" "), one = r.join(" "), clause = one in MEAN || /^(where|in that)$/.test(one);
      if (/^\s*of\b/.test(after) && one === "because") return `${Q(Up(v))} tidak bisa diikuti "of".`;
      if (!before.trim() && /^(but|and|or|so|yet|nor)$/.test(v)) return `${Q(Up(v))} menyambung dua kalimat di tengah, tidak di awal kalimat.`;
      if (clause && /^(as a result|later|afterwards?|until then|after that|before that|in addition|for example|in contrast|as well|at that|at that time|by then|since then|prior|even|only)$/.test(v)) return `${Q(Up(v))} tidak bisa menyambung dua kalimat dalam satu kalimat.`;
      if (clause && /^(in order|so as) to$/.test(v)) return `Setelah ${Q(v)} dipakai V1, padahal sesudahnya kalimat lengkap.`;
      if (clause && / (of|to|with|for)$/.test(v)) return `Setelah ${Q(v)} dipakai benda, padahal sesudahnya kalimat lengkap.`;
      if (v === "in spite" || v === "in order" || v === "because that" || v === "so as" || v === "as well") return "Bentuknya tidak lengkap untuk menyambung dua kalimat.";
      if (clause && PREP.includes(v)) return `Setelah ${Q(v)} dipakai benda, padahal sesudahnya kalimat lengkap.`;
      if (ADV.has(v)) return `${Q(Up(v))} kata keterangan, tidak bisa menyambung dua kalimat dalam satu kalimat.`;
      if (PREP.includes(one) && v in MEAN) return `Setelah ${Q(v)} dipakai kalimat lengkap, padahal sesudahnya hanya frasa benda.`;
      if (/^(which|what|that|who|whose)$/.test(v) && clause) return /^(which|what)$/.test(v) ? `${Q(Up(v))} mengisi subjek atau objek, padahal kalimat sesudahnya sudah lengkap.` : `${Q(Up(v))} tidak menyatakan hubungan antara dua kalimat ini.`;
      if (v in MEAN && (one in MEAN || one === "where")) return `Artinya ${Q(MEAN[v])}, tidak cocok dengan hubungan kedua bagian kalimatnya.`;
      return "";
    },
    susun(q, w, r, before, after) {
      const v = w.join(" "), one = r.join(" ");
      if (/^so\b/.test(one) && /^such\b/.test(v)) return "\"Such\" dipakai sebelum benda, bukan sebelum kata sifat atau keterangan saja.";
      if (/^such\b/.test(one) && /^so\b/.test(v)) return "\"So\" dipakai sebelum kata sifat, bukan sebelum frasa benda.";
      if (/^(so|such)\b/.test(one) && /^(too|very)\b/.test(v)) return `${Q(Up(w[0]))} tidak berpasangan dengan "that".`;
      if (/^(few|a few|many|fewer|a large number of|several)$/.test(v) && /\b(little|much|less|amount)\b/.test(one)) return `${Q(Up(v))} untuk benda yang bisa dihitung.`;
      if (/^(little|a little|much|less|a large amount of)$/.test(v) && /\b(few|fewer|many|number)\b/.test(one)) return `${Q(Up(v))} untuk benda yang tidak bisa dihitung.`;
      if (`${v}s` === one || `${v}es` === one) return "Bentuk tunggal, padahal jumlahnya lebih dari satu.";
      return "";
    },
    paralel(q, w, r) {
      const v = w.join(" "), form = "tidak sama dengan yang lain dalam rangkaian itu.";
      if (/^(or|nor|and|but|but also|but|as|than|as well as)$/.test(r.join(" "))) return "Bukan pasangan dari kata penghubung di depannya.";
      if (r.length === 1 && FIN.has(r[0])) return core(q, w, r, "x");
      if (has(w, PRON) && !has(r, PRON) || finite(w) && !finite(r)) return `Bentuknya kalimat lengkap, ${form}`;
      if (w[0] === "to" && r[0] !== "to") return `Bentuknya "to" + verb, ${form}`;
      if (ing(w[0]) && !ing(r[0])) return `Bentuknya -ing, ${form}`;
      return `Bentuknya ${form}`;
    },
    banding(q, w, r, before, after) {
      const v = w.join(" "), one = r.join(" "), as = (a) => a.filter((x) => x === "as").length, est = (a) => a.some((x) => /[a-z]{2,}est$/.test(x) && !/^(forest|west|rest|interest|test|nest|harvest|request|honest)$/.test(x) || x === "most" || x === "least"), er = (x) => /[a-z]{2,}er$/.test(x) && !/^(water|river|other|another|number|after|under|over|never|ever|rather|paper|silver|power|winter|summer|either|together)$/.test(x), more = w.includes("more") || w.includes("less");
      if (more && w.some(er)) return "\"More\" dan akhiran -er tidak dipakai bersamaan.";
      if (w.includes("than") && w.includes("as")) return "\"As\" dan \"than\" tidak bisa dicampur.";
      if (as(r) >= 1 && w.includes("than")) return /\b(twice|times|half)\s*$/i.test(before) ? "Setelah \"twice\", \"half\", atau \"times\" dipakai \"as ... as\"." : "\"Than\" bukan pasangan pola \"as ... as\".";
      if (as(r) === 2 && as(w) === 1 && w.some((x) => x === "more" || /[^e]er$/.test(x) && !/^(over|other|after|under|water|number)$/.test(x))) return "Bentuk \"-er\" atau \"more\" berpasangan dengan \"than\", bukan \"as\".";
      if (as(r) === 2 && as(w) === 1) return "Pola \"as ... as\" harus memakai dua \"as\".";
      if (r.includes("than") && w.includes("as")) return "\"As\" bukan pasangan bentuk perbandingan \"-er\" atau \"more\".";
      if (one === "than" && v !== "than") return "Setelah bentuk \"-er\" atau \"more\" dipakai \"than\".";
      if (one === "as" && v !== "as") return "Pasangan \"as\" yang pertama adalah \"as\".";
      if (/^(that|those)$/.test(one)) return /^(that|those)$/.test(v) ? (v === "that" ? "Pengganti benda tunggal, padahal bendanya jamak." : "Pengganti benda jamak, padahal bendanya tunggal.") : `${Q(Up(v))} tidak bisa menggantikan benda yang dibandingkan di sini.`;
      if (est(r) && !est(w) && (more || w.some(er))) return "Bentuk perbandingan dua hal, padahal ini yang paling di antara semuanya.";
      if (!est(r) && est(w)) {
        if (r[0] === "as") return "Kalimatnya membandingkan dua hal yang setara, jadi memakai \"as ... as\", bukan bentuk \"paling\".";
        if (r[0] === "the" && /\bthe (more|less|\w+er)\b/i.test(q.q)) return "Polanya \"the ..., the ...\" dengan bentuk perbandingan, bukan bentuk \"paling\".";
        if (r.includes("than") || /\bthan\b/.test(after)) return "Dengan \"than\" dipakai bentuk perbandingan, bukan bentuk \"paling\".";
        return "Bentuk \"paling\", padahal di sini yang dibandingkan hanya dua hal.";
      }
      if (r[0] === "the" && `the ${v}` === one) return "Kurang \"the\".";
      if (w[0] === "the" && `the ${one}` === v) return "\"The\" tidak diperlukan di sini.";
      if (more && r.some(er)) return "Kata pendek memakai akhiran -er, bukan \"more\".";
      if ((r.some(er) || r.includes("more")) && !more && !w.some(er)) return "Bukan bentuk perbandingan.";
      return "";
    },
    toing(q, w, r, before) {
      const a = w[0], b = r[0];
      const need = b === "to" ? "\"to\" + verb" : ing(b) || b === "being" ? "bentuk -ing" : PREP.includes(b) && ing(r[1]) ? `${Q(b)} + bentuk -ing` : "V1";
      if (PREP.includes(b) && b !== "to" && ing(a)) return `Preposisi ${Q(b)} hilang.`;
      if (PRON.has(a)) return "Menjadi kalimat sendiri, padahal kalimatnya sudah punya verb.";
      if (a === "to" && need === "bentuk -ing" && PREP_END.test(before)) return "Setelah preposisi dipakai bentuk -ing, bukan \"to\" + verb.";
      return !before.trim() && need === "bentuk -ing" ? "Sebagai subjek, verb memakai bentuk -ing." : `Pola kalimat di depannya diikuti ${need}.`;
    }
  };
  // Alasan yang ditulis satu per satu, untuk pilihan yang tidak tertangkap aturan di atas.
  const OWN = {
    "sitp29a.3": {"listed it": "Penghubung \"which\" hilang, dan \"it\" menjadi objek yang tidak diperlukan."},
    "sitp22a.5": {"those": "\"Those\" menunjuk benda. Isi pernyataan setelah \"showed\" disambung \"that\"."},
    "aposisi1-4.1": {"a drug which": "Setelah \"which\" dibutuhkan verb yang lengkap: \"which was given\"."},
    "sitp13a.16": {"which": "Kurang \"of\": \"the lowest of which\" berarti yang paling rendah di antaranya.", "that": "\"That\" tidak bisa menggantikan \"of which\" setelah koma."},
    "sitp24a.11": {"the calm sea": "Hanya benda tanpa verb, padahal dua bagian sebelumnya kalimat lengkap.", "the sea calming": "\"Calming\" sendirian bukan verb utama, padahal dua bagian sebelumnya kalimat lengkap.", "the calm of the sea": "Hanya benda tanpa verb, padahal dua bagian sebelumnya kalimat lengkap."},
    "sitp24a.3": {"receives it": "Kata penghubungnya hilang, dan \"it\" menjadi objek yang tidak diperlukan."},
    "subjek1-9.1": {"Because photosynthesis": "\"Because\" menjadikannya anak kalimat, padahal kalimat utamanya belum ada."},
    "sitp22a.1": {"Because salt": "\"Because\" menjadikannya anak kalimat, padahal kalimat utamanya belum ada."},
    "sitp16a.1": {"For glass": "Diawali preposisi, jadi tidak bisa menjadi subjek."},
    "sitp13a.1": {"Because diamond": "\"Because\" menjadikannya anak kalimat, padahal kalimat utamanya belum ada."},
    "sitp1a.3": {"whose": "\"Whose\" harus diikuti benda miliknya, padahal sesudahnya langsung verb."},
    "sitp1a.1": {"The star was most used by sailors": "\"Was\" menambah verb, padahal kalimatnya sudah punya verb.", "Sailors most used the star": "Menjadi kalimat dengan verb sendiri, padahal kalimatnya sudah punya verb."},
    "sitp1a.14": {"that": "\"That\" tidak dipakai setelah koma.", "it": "Bukan kata sambung, jadi dua kalimatnya tidak tersambung.", "what": "\"What\" tidak bisa menjelaskan hal yang sudah disebut."},
    "sitp1a.7": {"every": "\"Every\" harus diikuti benda tunggal, tidak bisa diikuti \"of\".", "whole": "\"Whole\" kata sifat dan butuh \"the\" di depannya.", "each": "Setelah \"each of\" dipakai benda jamak, sedangkan \"land\" tidak bisa dihitung."},
    "sitp1a.19": {"does it": "\"Possible\" kata sifat, jadi butuh \"is\", bukan \"does\"."},
    "sitp1a.15": {"few of": "Setelah \"few of\" harus ada \"the\" dan benda, lalu verb.", "a few of": "Setelah \"a few of\" harus ada \"the\" dan benda, lalu verb."},
    "sitp2a.16": {"a pound": "Dua benda ini harus dihubungkan \"of\".", "pounds": "Dua benda ini harus dihubungkan \"of\".", "one pounds of": "Setelah \"one\" dipakai benda tunggal: \"pound\"."},
    "sitp2a.15": {"which": "\"So\" + kata sifat berpasangan dengan \"that\".", "as": "\"So\" + kata sifat berpasangan dengan \"that\".", "than": "\"So\" + kata sifat berpasangan dengan \"that\"."},
    "sitp2a.8": {"slower than": "Polanya \"the ..., the ...\", jadi butuh \"the more\", bukan \"than\"."},
    "sitp2a.14": {"as long": "Kata sambungnya \"as long as\", dua \"as\"."},
    "sitp2a.18": {"Because": "\"Because\" menjadikannya keterangan sebab, padahal kalimat ini butuh subjek.", "The cause": "Dua frasa benda berdampingan tanpa penghubung."},
    "sitp3a.8": {"older": "Pola \"as ... as\" dipakai setelah \"nearly\", bukan bentuk -er tanpa \"than\"."},
    "sitp3a.4": {"of which": "Setelah \"of which\" bendanya memakai \"the\". Di sini langsung \"rings\", jadi \"whose\"."},
    "sitp3a.6": {"so much": "\"So much\" menyatakan akibat. Untuk pertanyaan tentang jumlah dipakai \"how much\"."},
    "sitp3a.16": {"so few": "\"Few\" untuk benda yang bisa dihitung, sedangkan \"water\" tidak."},
    "sitp4a.4": {"Since when": "\"Since when\" kata tanya, bukan kata sambung."},
    "sitp4a.6": {"that buried": "Setelah \"that\" verb-nya harus lengkap: \"that were buried\"."},
    "sitp5a.13": {"Cape Horn": "Belum ada verb-nya."},
    "sitp5a.16": {"only": "Butuh \"the\", karena yang dimaksud satu-satunya.", "an only": "\"Only\" yang berarti satu-satunya didahului \"the\", bukan \"an\".", "the alone": "\"Alone\" berarti sendirian dan tidak dipakai di depan benda."},
    "sitp5a.3": {"Until when": "\"Until when\" kata tanya, bukan kata sambung."},
    "sitp5a.18": {"how get": "Setelah \"how\" harus ada \"to\" + verb."},
    "sitp5a.17": {"Discovered": "Bentuk V3 berarti pasif, padahal \"early humans\" yang menemukan."},
    "sitp5a.8": {"most of": "\"Most of\" harus diikuti \"the\" + benda."},
    "sitp5a.5": {"which printed": "Setelah \"which\" verb-nya harus lengkap: \"which were printed\"."},
    "sitp5a.7": {"animals": "Bentuk jamak, padahal subjeknya satu jenis hewan dan verb-nya tunggal."},
    "sitp5a.4": {"who is found": "\"Who\" untuk orang, bukan benda."},
    "sitp6a.8": {"as many as": "\"Many\" untuk benda yang dihitung. Lamanya tidur memakai \"much\".", "more": "\"More\" butuh \"than\", bukan langsung bendanya.", "so much": "\"So much\" bukan pola perbandingan."},
    "sitp6a.4": {"despite it": "\"Despite\" sudah preposisi, dan \"it\" tidak diperlukan."},
    "sitp6a.9": {"had been": "\"Been\" menjadi dua, karena sudah ada di belakang."},
    "sitp6a.16": {"so many": "\"Many\" untuk benda yang bisa dihitung, sedangkan air tidak."},
    "sitp7a.15": {"where": "Setelah \"where\" harus ada subjek, padahal di sini langsung V3."},
    "sitp7a.8": {"that iron is": "Setelah bentuk \"better\" dipakai \"than\", bukan \"that\".", "than iron does": "Verb di depannya \"is\", jadi pasangannya \"is\", bukan \"does\"."},
    "sitp8a.1": {"Most of the plants grow": "Kata \"that\" hilang, jadi verb utamanya menjadi dua.", "Most plants they grow": "\"They\" menjadi subjek kedua."},
    "sitp8a.14": {"such thin that": "\"Such\" dipakai sebelum benda, bukan sebelum kata sifat saja.", "too thin that": "\"Too\" tidak berpasangan dengan \"that\".", "so thin as": "\"So\" + kata sifat berpasangan dengan \"that\"."},
    "sitp8a.5": {"There": "\"There\" tidak bisa membuka anak kalimat yang menjadi subjek."},
    "sitp8a.4": {"previously": "\"Previously\" kata keterangan, tidak bisa menyambung dua kalimat."},
    "sitp8a.7": {"her": "Tanpa kata sambung, jadi menjadi dua kalimat.", "which": "\"Which\" tidak menyatakan milik. Puisi milik orang itu memakai \"whose\"."},
    "sitp8a.18": {"which way go": "Setelah \"which way\" harus ada \"to\" + verb."},
    "sitp8a.15": {"where": "\"Where\" menunjuk tempat, padahal yang dijelaskan waktunya."},
    "sitp8a.16": {"with no any food": "\"With no\" dan \"any\" tidak dipakai bersama.", "not food": "\"Not\" tidak bisa langsung di depan benda tanpa preposisi.", "no food": "Preposisi \"without\" hilang, jadi bendanya tidak tersambung ke \"live\"."},
    "sitp8a.3": {"which depends": "\"Things\" jamak, jadi verb-nya \"depend\"."},
    "sitp9a.16": {"however": "\"However\" kata keterangan, tidak bisa menyambung dua kalimat dengan koma saja.", "despite": "Setelah \"despite\" dipakai benda, padahal sesudahnya kalimat lengkap.", "unlike": "Setelah \"unlike\" dipakai benda, padahal sesudahnya kalimat lengkap."},
    "sitp9a.8": {"less efficiently": "Setelah \"were\" dipakai kata sifat \"efficient\", bukan kata keterangan."},
    "sitp9a.6": {"who working": "Setelah \"who\" verb-nya harus lengkap: \"who was working\"."},
    "sitp9a.1": {"Important as the buffalo": "Belum ada verb utama."},
    "sitp9a.19": {"will have destroyed": "\"If\" + V2 atau \"had\" berpasangan dengan \"would\", bukan \"will\"."},
    "sitp9a.7": {"and the Siberian tiger": "\"And\" tidak diperlukan di depan subjek."},
    "sitp10a.18": {"what wide": "Yang ditanyakan ukurannya, jadi \"how\" + kata sifat, bukan \"what\".", "so wide": "\"So\" menyatakan akibat. Untuk pertanyaan tentang ukuran dipakai \"how\"."},
    "sitp10a.6": {"Lighting": "Bentuk -ing berarti aktif, padahal bendanya diterangi."},
    "sitp10a.5": {"what the plane": "\"What\" sendiri menjadi subjek atau objek, padahal kalimat sesudahnya sudah lengkap."},
    "sitp10a.16": {"location": "\"Location\" kata benda. Letak suatu tempat memakai \"is located\".", "locating": "Bentuk aktif, padahal maksudnya \"terletak\": \"is located\".", "to locate": "\"Is to locate\" berarti harus mencari, padahal maksudnya \"terletak\"."},
    "sitp10a.1": {"The protection of the ozone layer": "Baru frasa benda, belum ada verb-nya."},
    "sitp11a.16": {"far": "Setelah angka jarak dipakai \"away from\", bukan \"far from\".", "long": "\"Long\" untuk panjang benda, bukan jarak dari suatu tempat.", "distance": "Setelah angka jarak dipakai \"away from\", bukan kata benda \"distance\"."},
    "sitp11a.3": {"whose": "\"Whose\" harus diikuti benda miliknya, padahal sesudahnya langsung verb."},
    "sitp11a.14": {"Upon": "Setelah \"upon\" dipakai benda atau -ing, padahal sesudahnya kalimat lengkap."},
    "sitp11a.4": {"for keep": "Setelah \"for\" tidak dipakai V1. Tujuan dinyatakan dengan \"to\" + verb.", "so that keep": "Setelah \"so that\" harus ada subjek.", "in order that": "Setelah \"in order that\" harus ada subjek dan verb."},
    "sitp11a.15": {"whose": "\"Whose\" harus diikuti benda miliknya, padahal sesudahnya langsung verb."},
    "sitp11a.20": {"grew": "Setelah \"if\" + present dipakai \"will\", bukan V2."},
    "sitp11a.8": {"faster": "\"Faster\" butuh \"than\", padahal sesudahnya langsung yang dibandingkan."},
    "sitp12a.11": {"are collecting": "\"Returned\" sudah lampau, jadi pengambilan sampelnya memakai \"had\" + V3."},
    "sitp12a.3": {"that buried": "Setelah \"that\" verb pasifnya harus lengkap: \"that was buried\"."},
    "sitp13a.4": {"while in": "Kata sambungnya cukup \"while\", tanpa \"in\".", "upon": "Setelah \"upon\" dipakai benda atau -ing, padahal sesudahnya kalimat lengkap."},
    "sitp13a.17": {"the sixth": "\"Sixth\" berarti keenam, padahal bendanya jamak dan yang dimaksud jumlahnya.", "sixth": "\"Sixth\" berarti keenam, padahal yang dimaksud jumlahnya.", "a six": "\"A\" tidak dipakai dengan benda jamak."},
    "sitp13a.7": {"Because the largest living lizard": "\"Because\" menjadikannya anak kalimat, jadi kalimat ini belum punya inti yang lengkap."},
    "sitp13a.6": {"showed": "Setelah benda dan koma dipakai V3 \"shown\", bukan V2 dari \"show\"."},
    "sitp14a.14": {"there the powder": "Belum ada verb-nya.", "the powder": "Belum ada verb-nya."},
    "sitp14a.4": {"Whatever": "\"Whatever\" berarti apa pun, padahal yang dimaksud waktu."},
    "sitp14a.7": {"in Athens": "Diawali preposisi, jadi tidak bisa menjadi subjek.", "Athens which": "\"Which\" menjadikannya anak kalimat, padahal kalimat utamanya belum ada."},
    "sitp14a.17": {"plenty room": "\"Plenty\" harus diikuti \"of\".", "plenty of a room": "\"Room\" di sini berarti ruang kosong, tidak bisa dihitung, jadi tanpa \"a\".", "a plenty room": "Yang benar \"plenty of\", tanpa \"a\"."},
    "sitp14a.8": {"faster": "Setelah \"four times\" dipakai \"as fast ... as\"."},
    "sitp14a.16": {"are used": "\"Are used\" menambah verb utama tanpa kata penghubung.", "use": "Subjek \"we\" hilang."},
    "sitp15a.3": {"where located": "Setelah \"where\" verb-nya harus lengkap dan ada subjeknya."},
    "sitp15a.16": {"in where": "\"Where\" sudah berarti \"in which\", jadi \"in\" tidak diperlukan."},
    "sitp15a.1": {"The first person was": "\"Was\" menambah verb, padahal kalimatnya sudah punya verb."},
    "sitp15a.8": {"better": "\"Better\" butuh \"than\", padahal sesudahnya langsung yang dibandingkan."},
    "sitp15a.17": {"about eighth": "\"Eighth\" berarti kedelapan, padahal yang dimaksud jumlah menitnya.", "about the eight": "Jumlah menitnya disebut tanpa \"the\".", "the about eight": "Jumlah menitnya disebut tanpa \"the\"."},
    "sitp16a.8": {"most deep": "\"Deep\" memakai akhiran: \"the deepest\", bukan \"most deep\"."},
    "sitp16a.19": {"so often": "\"So often\" menyatakan akibat. Untuk pertanyaan tentang kekerapan dipakai \"how often\"."},
    "sitp16a.3": {"who": "\"Who\" untuk orang, sedangkan \"letters\" benda."},
    "sitp16a.18": {"Completed": "Bentuk V3 berarti pasif, padahal subjeknya yang menyelesaikan."},
    "sitp16a.16": {"where": "\"Where\" tidak dipakai bersama \"which\"."},
    "sitp17a.6": {"which found": "Setelah \"which\" verb-nya harus lengkap: \"which are found\"."},
    "sitp17a.17": {"many": "Kalimatnya membandingkan dengan \"than\", jadi butuh \"more\".", "most": "\"Most\" tidak berpasangan dengan \"than\".", "the more": "\"More\" di depan benda dalam perbandingan tidak memakai \"the\"."},
    "sitp17a.19": {"how many": "\"Many\" untuk benda yang dihitung, sedangkan \"rain\" tidak.", "much": "Tanpa \"how\", anak kalimatnya tidak punya pembuka."},
    "sitp17a.20": {"never sees": "\"Said\" menunjuk masa lampau, jadi yang terjadi sebelumnya \"had never seen\".", "never see": "\"She\" tunggal, dan waktunya sebelum masa lampau: \"had never seen\"."},
    "sitp17a.5": {"puzzling": "Bentuk -ing sendirian tidak bisa menjadi verb utama.", "which puzzled": "\"Which\" menjadikannya anak kalimat, jadi kalimat ini belum punya verb utama."},
    "sitp17a.9": {"an old castle": "Belum ada verb-nya.", "an old castle which stands": "\"Which\" menjadikannya anak kalimat, jadi kalimat ini belum punya verb utama."},
    "sitp17a.18": {"Because being": "Setelah \"because\" harus ada subjek dan verb yang lengkap."},
    "sitp18a.16": {"who": "\"Who\" untuk orang, sedangkan \"music\" benda."},
    "sitp18a.1": {"The change of water": "Baru frasa benda, belum ada verb-nya."},
    "sitp18a.17": {"height": "Setelah angka dan satuan dipakai kata sifat \"tall\", bukan benda \"height\".", "taller": "Tidak ada yang dibandingkan, jadi tidak memakai \"taller\".", "of tall": "Setelah angka dan satuan langsung kata sifat, tanpa \"of\"."},
    "sitp18a.12": {"dig": "Kejadiannya sedang berlangsung di masa lampau: \"were digging\".", "are digging": "Verb utamanya masa lampau, jadi \"were\", bukan \"are\"."},
    "sitp18a.8": {"older": "\"Older\" butuh \"than\", padahal sesudahnya langsung yang dibandingkan."},
    "sitp19a.4": {"Dislike": "\"Dislike\" verb yang berarti tidak suka, bukan \"tidak seperti\".", "Not alike": "\"Alike\" tidak dipakai sebelum benda. Yang benar \"unlike\"."},
    "sitp19a.3": {"whose": "\"Whose\" harus diikuti benda miliknya, padahal sesudahnya langsung verb."},
    "sitp19a.15": {"previous": "\"Previous\" kata sifat, tidak bisa menyambung dua kalimat."},
    "sitp19a.14": {"they fish": "\"They fish\" menambah subjek dan verb baru, padahal kalimatnya sudah punya verb."},
    "sitp19a.8": {"that either": "Setelah \"harder\" dipakai \"than\", bukan \"that\"."},
    "sitp19a.1": {"The first attempted": "\"Attempted\" verb, padahal setelah \"the first\" dibutuhkan benda."},
    "sitp19a.19": {"don't": "Setelah \"told us\" perintah tidak langsung memakai \"not to\" + V1.", "no": "\"No\" dipakai sebelum benda, bukan sebelum \"to\" + verb.", "not that": "Setelah \"told us\" polanya \"not to\" + V1, tanpa \"that\"."},
    "sitp19a.20": {"froze": "Setelah \"if\" + present dipakai \"may\" + V1, bukan V2."},
    "sitp19a.17": {"so much": "\"Much\" untuk benda yang tidak bisa dihitung, sedangkan \"people\" bisa."},
    "sitp20a.17": {"alone": "\"Alone\" berarti sendirian dan ditulis setelah bendanya.", "lonely": "\"Lonely\" berarti kesepian.", "single": "\"Single\" kata sifat untuk satu benda, padahal bendanya jamak."},
    "sitp20a.15": {"Until when": "\"Until when\" kata tanya, bukan kata sambung.", "When": "Setelah \"when\" dipakai kalimat lengkap, padahal sesudahnya hanya frasa benda.", "While": "Setelah \"while\" dipakai kalimat lengkap, padahal sesudahnya hanya frasa benda."},
    "sitp20a.19": {"so small": "\"So small\" menyatakan akibat. Setelah \"surprised at\" dipakai \"how small\".", "what small": "Yang dimaksud ukurannya, jadi \"how\" + kata sifat, bukan \"what\"."},
    "sitp20a.3": {"whose": "\"Whose\" harus diikuti benda miliknya, padahal sesudahnya langsung verb."},
    "sitp21a.17": {"the most": "\"Most\" tidak berpasangan dengan \"than\".", "most": "\"Most\" tidak berpasangan dengan \"than\".", "much": "\"Much\" untuk benda yang tidak bisa dihitung, dan \"than\" butuh \"more\"."},
    "sitp21a.2": {"has served": "Kejadiannya sudah selesai di masa lampau, jadi memakai V2."},
    "sitp21a.18": {"condemning": "Bentuk aktif, padahal subjeknya yang dihukum.", "he condemned": "Bentuknya aktif, padahal subjeknya yang dihukum."},
    "sitp21a.10": {"has the ship been": "Kejadiannya di masa lampau dan aktif: \"had the ship left\"."},
    "sitp21a.19": {"Although": "\"Although\" menjadikannya keterangan, padahal kalimat ini butuh subjek."},
    "sitp21a.9": {"have": "Setelah keterangan tempat di awal dipakai be: \"are\", bukan \"have\"."},
    "sitp21a.16": {"when on": "Urutannya preposisi lalu \"which\". \"When\" tidak memakai preposisi."},
    "sitp22a.8": {"than": "\"Than\" hanya setelah bentuk perbandingan, padahal di sini yang dibutuhkan \"but\".", "that": "\"That\" tidak menyatakan pertentangan.", "however it": "\"However\" tidak bisa menyambung di sini, dan \"it\" tanpa verb."},
    "sitp22a.17": {"not": "Setelah \"almost\" dibutuhkan objek: \"nothing but\" berarti hanya.", "no": "\"No\" harus diikuti benda langsung.", "none of": "Polanya \"nothing but\", bukan \"none of but\"."},
    "sitp23a.3": {"during that": "Setelah preposisi \"during\" dipakai \"which\", bukan \"that\"."},
    "sitp23a.17": {"so many that": "Harga atau biaya memakai \"much\", bukan \"many\"."},
    "sitp23a.8": {"that the Asian elephant does": "Setelah bentuk -er dipakai \"than\", bukan \"that\".", "than the Asian elephant is": "Verb di depannya \"has\", jadi pasangannya \"does\", bukan \"is\"."},
    "sitp24a.14": {"they were": "\"They were\" menunjuk orang yang belum disebut. Untuk menyatakan ada, \"there were\"."},
    "sitp24a.1": {"It allows seals": "Menjadi kalimat sendiri, jadi verb \"is\" sesudahnya tidak punya subjek.", "Seals are allowed": "Menjadi kalimat sendiri, jadi verb \"is\" sesudahnya tidak punya subjek."},
    "sitp24a.20": {"is postpone": "Setelah \"suggested that\" dipakai V1: \"be\" + V3."},
    "sitp24a.16": {"whose": "\"Whose\" harus diikuti benda miliknya, padahal sesudahnya langsung verb."},
    "sitp24a.8": {"more dangerous": "\"More dangerous\" butuh \"than\", dan tidak dipakai setelah \"not nearly\" seperti ini."},
    "sitp25a.15": {"no": "\"No\" harus diikuti benda, padahal sesudahnya \"of\".", "none": "\"None\" berarti tidak ada satu pun, bukan penolakan frasa.", "without": "Setelah \"without\" dipakai benda, bukan frasa \"of\"."},
    "sitp25a.20": {"is standing": "Kejadiannya sudah selesai sebelum masa lampau, jadi \"had stood\".", "stands": "Kejadiannya sudah selesai sebelum masa lampau, jadi \"had stood\"."},
    "sitp25a.17": {"under of": "Bentuknya \"under\" saja, tanpa \"of\".", "down": "\"Down\" kata keterangan, tidak bisa langsung diikuti \"the surface\" untuk arti di bawah.", "lower": "\"Lower\" butuh \"than\"."},
    "sitp25a.1": {"Some of the honey was": "\"Was\" menambah verb, padahal kalimatnya sudah punya verb."},
    "sitp25a.12": {"serves": "Terjadi sebelum masa lampau yang disebut, jadi \"had served\".", "had been serve": "Setelah \"had\" dipakai V3: \"served\"."},
    "sitp25a.8": {"that the horse": "Setelah bentuk -er dipakai \"than\", bukan \"that\".", "than the horse is": "Verb di depannya \"carries\", jadi pasangannya \"does\", bukan \"is\"."},
    "sitp26a.9": {"can see": "Bentuknya aktif, padahal kotanya yang dilihat."},
    "sitp26a.15": {"since when": "\"Since when\" kata tanya, bukan preposisi waktu.", "when": "Setelah \"when\" dipakai kalimat lengkap, padahal sesudahnya hanya keterangan waktu.", "while": "Setelah \"while\" dipakai kalimat lengkap, padahal sesudahnya hanya keterangan waktu."},
    "sitp26a.19": {"because": "Setelah \"one explanation ... is\" dipakai \"that\", bukan \"because\"."},
    "sitp26a.17": {"every": "\"Every\" harus diikuti benda.", "as always": "\"As always\" berarti seperti biasa, dan tidak dipakai di depan \"so dry\".", "any time": "Keterangan ini tidak dipakai di antara \"was not\" dan \"so dry\"."},
    "sitp26a.1": {"The road which": "Setelah \"which\" belum ada verb-nya.", "It is which road": "\"It is\" menambah subjek dan verb baru, padahal kalimatnya sudah punya verb."},
    "sitp27a.19": {"either": "\"Either\" berpasangan dengan \"or\" untuk dua benda, bukan membuka pertanyaan tidak langsung."},
    "sitp27a.17": {"one": "\"One\" angka. Untuk berapa kali dipakai \"once\".", "first": "\"First\" berarti pertama, bukan satu kali.", "single": "\"Single\" kata sifat untuk benda, bukan jumlah kali."},
    "sitp27a.10": {"did the passengers": "\"In danger\" butuh be: \"were\", bukan \"did\"."},
    "sitp27a.15": {"unless when": "Dua kata sambung tidak bisa dipakai bersama seperti ini."},
    "sitp27a.16": {"who": "\"Who\" untuk orang, sedangkan \"language\" benda."},
    "sitp27a.7": {"painted": "\"Painted\" verb, padahal penjelas nama orang ini harus frasa benda."},
    "sitp27a.14": {"there monkeys": "Belum ada verb-nya.", "monkeys": "Belum ada verb-nya."},
    "sitp27a.5": {"which": "\"Which\" menanyakan pilihan benda, padahal yang ditanyakan orangnya."},
    "sitp27a.2": {"was begin": "\"Begin\" memakai V2 \"began\", tanpa \"was\"."},
    "sitp27a.9": {"has": "\"Has\" berarti memiliki. Untuk menyatakan ada, dipakai \"was\"."},
    "sitp28a.1": {"The fact is": "\"Is\" menambah verb, padahal kalimatnya sudah punya verb."},
    "sitp28a.16": {"at where": "\"Where\" sudah berarti \"at which\", jadi \"at\" tidak diperlukan."},
    "sitp28a.3": {"who born": "Lahir memakai \"was born\", jadi \"was\" tidak boleh hilang."},
    "sitp28a.14": {"there eight planets": "Belum ada verb-nya."},
    "sitp28a.12": {"would spread": "Fakta umum memakai present: \"spreads\"."},
    "sitp28a.20": {"have been waiting": "Verb lain di kalimat ini masa lampau, jadi \"had been waiting\".", "are waiting": "Kejadiannya sudah berlangsung selama dua hari sebelum masa lampau, jadi \"had been waiting\".", "wait": "Kejadiannya sudah berlangsung selama dua hari sebelum masa lampau, jadi \"had been waiting\"."},
    "sitp28a.17": {"only by": "Setelah \"by\" dipakai benda, padahal sesudahnya kalimat lengkap.", "not after": "Ditemukan baru sesudah dihitung, jadi \"only after\", bukan \"not after\".", "only after of": "\"After\" langsung diikuti kalimatnya, tanpa \"of\"."},
    "sitp28a.6": {"fell": "Tanpa \"that\", verb utamanya menjadi dua."},
    "sitp28a.8": {"the much faster": "\"Much faster than\" tidak memakai \"the\".", "much faster that": "Setelah bentuk -er dipakai \"than\", bukan \"that\"."},
    "sitp28a.15": {"as though": "\"As though\" berarti seolah-olah, padahal hidup di air itu kenyataan."},
    "sitp28a.18": {"Searched": "Bentuk V3 berarti pasif, padahal subjeknya yang mencari."},
    "sitp29a.8": {"than do": "Setelah \"than\" harus ada subjek \"they\".", "that they do": "Setelah \"more\" dipakai \"than\", bukan \"that\"."},
    "sitp29a.4": {"Following": "Setelah \"following\" dipakai benda, padahal sesudahnya kalimat lengkap."},
    "sitp29a.6": {"despite": "\"Despite\" diikuti benda, bukan V3.", "even": "\"Even\" saja bukan kata sambung.", "however": "\"However\" kata keterangan, bukan kata sambung."},
    "sitp29a.17": {"sixty-sixth days": "\"Sixth\" untuk urutan, padahal yang dimaksud jumlah hari.", "sixty-six of days": "Setelah angka tidak dipakai \"of\"."},
    "sitp29a.1": {"The large": "Setelah \"of the Great Lakes\" dibutuhkan bentuk paling: \"the largest\"."},
    "sitp30a.1": {"Scientists are those": "\"Are\" menambah verb, padahal kalimatnya sudah punya verb."},
    "sitp30a.16": {"whose": "\"Whose\" harus diikuti benda miliknya, padahal sesudahnya langsung verb."},
    "sitp30a.18": {"If keeping": "Bentuk aktif, padahal bendanya disimpan."},
    "sitp30a.19": {"is": "Setelah \"is\" isi pernyataannya harus dibuka \"that\"."},
    "sitp30a.8": {"more coffee": "\"More\" butuh \"than\", padahal sesudahnya langsung yang dibandingkan.", "as many coffee as": "\"Many\" untuk benda yang dihitung, sedangkan \"coffee\" tidak."},
    "sitp30a.17": {"Almost not": "\"Not\" tidak bisa menggantikan benda. Yang benar \"none of\".", "Almost no": "\"No\" tidak diikuti \"of\". Yang benar \"none of\".", "Almost nobody": "\"Nobody\" tidak diikuti \"of\". Yang benar \"none of\"."},
    "sitp30a.3": {"where": "\"Where\" tidak dipakai bersama \"which\".", "in where": "\"Which\" sudah ada di belakang, jadi yang kurang hanya preposisi."},
    "subjek1-7.1": {"migration of many birds": "Baru frasa benda, belum ada verb-nya."},
    "subjek1-8.1": {"was made": "Bentuknya pasif, padahal penemuan itu yang membuat buku jadi murah."},
    "subjek2-7.1": {"attracted by the cherry blossoms": "Belum ada subjek dan verb utama.", "the attraction of the cherry blossoms": "Baru frasa benda, belum ada verb-nya."},
    "subjek3-6.1": {"The potato famine was": "\"Was\" menambah verb, padahal kalimatnya sudah punya verb."},
    "subjek4-2.1": {"The belief of historians": "Baru frasa benda, belum ada verb-nya."},
    "subjek4-3.1": {"is depended": "\"Depend\" tidak punya bentuk pasif seperti ini."},
    "subjek5-1.1": {"The gas is": "\"Is\" menambah verb, padahal kalimatnya sudah punya verb."},
    "subjek5-3.1": {"the help of bees": "Baru frasa benda, belum ada verb-nya."},
    "subjek5-6.1": {"were turned": "Bentuknya pasif, padahal kemarau itu yang mengubah wilayahnya."},
    "subjek5-7.1": {"Able": "\"Able\" kata sifat, tidak bisa menjadi subjek."},
    "subjek5-9.1": {"the support of deserts": "Baru frasa benda, belum ada verb-nya."},
    "subjek6-4.1": {"and uses": "\"And\" membuat kalimat ini tidak punya verb utama pertama."},
    "subjek6-5.1": {"The use of papyrus by": "Baru frasa benda, belum ada verb-nya."},
    "subjek6-6.1": {"the vibration of its particles": "Baru frasa benda, belum ada verb-nya."},
    "subjek6-9.1": {"Many of the fish live": "Kata \"that\" hilang, jadi verb utamanya menjadi dua.", "Many fish are living": "Verb-nya sudah lengkap, jadi verb utama sesudahnya menjadi yang kedua."},
    "subjek7-4.1": {"the reclassification of Pluto": "Baru frasa benda, belum ada verb-nya."},
    "subjek7-9.1": {"It was": "Lama waktu memakai \"it took\", bukan \"it was\".", "There took": "Lama waktu memakai \"it took\", bukan \"there took\"."},
    "subjek7-10.1": {"carried by red blood cells": "Belum ada subjek dan verb utama."},
    "subjek8-1.1": {"was caused": "Bentuknya pasif, padahal penemuan itu yang menyebabkan."},
    "subjek8-9.1": {"the height of Mauna Kea is": "\"The height is taller\" tidak cocok. Yang lebih tinggi gunungnya, bukan tingginya.", "it is Mauna Kea": "\"It\" menjadi subjek kedua, padahal subjeknya \"Mauna Kea\"."},
    "subjek8-10.1": {"is contained": "Bentuknya pasif, padahal bahan itu yang mengandung zatnya."},
    "subjek9-4.1": {"White light passes": "\"Passes\" menambah verb, padahal kalimatnya sudah punya verb."},
    "subjek9-6.1": {"was recorded": "Bentuknya pasif, padahal sensus itu yang mencatat."},
    "subjek9-8.1": {"result in": "Kejadiannya di masa lampau, jadi \"resulted in\"."},
    "benda1-6.1": {"when was exactly": "\"Was\" sudah tidak diperlukan, karena verb-nya ada di belakang."},
    "benda1-7.1": {"Because": "\"Because\" menjadikannya keterangan sebab, padahal kalimat ini butuh subjek.", "Although": "\"Although\" menjadikannya keterangan, padahal kalimat ini butuh subjek."},
    "benda1-9.1": {"sea turtles finding": "Bentuk -ing sendirian tidak bisa menjadi verb setelah \"how\".", "to find sea turtles": "\"How to find\" berarti cara menemukan penyu, dan sisa kalimatnya tidak cocok."},
    "benda2-1.1": {"to kill an albatross that": "\"That\" harus di depan isi pernyataannya."},
    "benda2-2.1": {"where is it": "Urutan pertanyaan, dan \"is\" sudah ada di belakang.", "which it": "\"Which\" tidak menunjuk tempat."},
    "benda2-3.1": {"because": "Setelah \"determine\" dipakai pertanyaan tidak langsung \"why\", bukan \"because\".", "of why": "\"Determine\" tidak memakai \"of\"."},
    "benda2-4.1": {"The lungfish is remarkable": "Menjadi kalimat sendiri, jadi verb \"is\" sesudahnya tidak punya subjek.", "That the lungfish is remarkable": "Artinya jadi \"bahwa ikan itu luar biasa\", tidak cocok dengan sisa kalimatnya.", "The lungfish, which is remarkable": "Subjeknya jadi ikannya, padahal sesudahnya menjelaskan apa yang luar biasa."},
    "benda2-6.1": {"explains": "Bentuknya aktif, padahal hal itu yang dijelaskan."},
    "benda2-7.1": {"that whether": "\"That\" tidak dipakai bersama \"whether\"."},
    "benda2-8.1": {"finches lived": "\"Lived\" menjadi verb utama, padahal verb utamanya ada di belakang.", "living finches were": "\"Were\" menambah verb, padahal verb utamanya ada di belakang."},
    "benda2-10.1": {"what children are": "\"What\" sendiri menjadi subjek atau objek, padahal kalimat sesudahnya sudah lengkap.", "that are children": "Setelah \"that\", subjek ditulis sebelum verb."},
    "benda3-5.1": {"lightning being": "Setelah \"that\" verb-nya harus lengkap, bukan \"being\".", "lightning, which is": "\"Which\" menjadikannya anak kalimat, jadi belum ada verb setelah \"that\"."},
    "benda3-9.1": {"that caused": "\"That\" butuh kalimat lengkap, padahal subjeknya belum ada.", "what the cause": "Belum ada verb: \"the cause\" benda, bukan kata kerja."},
    "benda3-10.1": {"that brought about": "\"That\" butuh kalimat lengkap, padahal subjeknya belum ada.", "what bringing about": "\"Bringing\" sendirian bukan verb utama. Yang benar \"brought\"."},
    "benda4-3.1": {"depend": "Subjeknya \"how much ...\", dianggap tunggal, jadi \"depends\".", "depending": "Bentuk -ing sendirian tidak bisa menjadi verb utama."},
    "benda4-8.1": {"Because": "\"Because\" menjadikannya keterangan sebab, padahal kalimat ini butuh subjek."},
    "benda4-9.1": {"how a large area of warm water": "Urutannya \"how\" + kata sifat + \"a\" + benda.", "how large is an area of warm water": "\"Is\" tidak diperlukan, karena verb-nya sudah ada di belakang.", "what large an area of warm water": "Di depan kata sifat seperti \"large\" dipakai \"how\", bukan \"what\"."},
    "benda5-1.1": {"many diseases which are": "\"Which\" menjadikannya anak kalimat, jadi belum ada verb setelah \"that\".", "many diseases": "Belum ada verb-nya."},
    "benda5-3.1": {"it": "Tanpa kata tanya, \"of\" tidak bisa diikuti kalimat."},
    "benda5-4.1": {"nothing traveling": "Setelah \"that\" verb-nya harus lengkap, bukan -ing saja.", "not anything traveling": "Setelah \"that\" verb-nya harus lengkap, bukan -ing saja."},
    "benda5-6.1": {"than": "\"Than\" untuk perbandingan, bukan pembuka isi pernyataan."},
    "benda5-7.1": {"influence": "Subjeknya \"what a baby hears\", dianggap tunggal, jadi \"influences\".", "influencing": "Bentuk -ing sendirian tidak bisa menjadi verb utama."},
    "benda5-10.1": {"how lay track": "Setelah \"how\" harus ada \"to\" + verb."},
    "benda6-2.1": {"how that": "\"That\" tidak dipakai bersama kata tanya."},
    "benda6-4.1": {"writing": "Setelah \"whoever\" harus ada verb yang lengkap, bukan -ing saja.", "was written": "Bentuknya pasif, padahal orang itu yang menulis."},
    "benda6-9.1": {"that unexplored parts": "\"That\" mengawali pernyataan, padahal yang ditebak \"apa\" isinya.", "how unexplored parts": "Dengan \"looked like\" di belakang, pasangannya \"what\", bukan \"how\"."},
    "benda6-10.1": {"There": "\"There\" tidak bisa membuka anak kalimat yang menjadi subjek.", "Because": "\"Because\" menjadikannya keterangan sebab, padahal kalimat ini butuh subjek."},
    "sifat1-2.1": {"who feeding": "Setelah \"who\" verb-nya harus lengkap, dan \"who\" untuk orang."},
    "sifat1-5.1": {"whose": "\"Whose\" harus diikuti benda miliknya, padahal sesudahnya langsung verb."},
    "sifat1-9.1": {"which using": "Setelah \"which\" verb-nya harus lengkap: \"which is used\"."},
    "sifat2-1.1": {"that": "\"That\" tidak dipakai setelah preposisi.", "whose": "\"Whose\" menyatakan milik, padahal yang dimaksud \"di sepanjang sungai itu\"."},
    "sifat2-4.1": {"whose": "\"Whose\" harus diikuti benda miliknya, padahal sesudahnya langsung verb."},
    "sifat2-6.1": {"at when": "\"When\" tidak memakai preposisi."},
    "sifat2-7.1": {"that being": "Setelah \"that\" verb-nya harus lengkap: \"that are\"."},
    "sifat3-1.1": {"whose": "\"Whose\" harus diikuti benda miliknya, padahal sesudahnya langsung verb."},
    "sifat3-2.1": {"during that": "Setelah preposisi \"during\" dipakai \"which\", bukan \"that\"."},
    "sifat3-4.1": {"all of that": "Setelah \"all of\" dipakai \"which\" supaya dua kalimatnya tersambung."},
    "sifat3-5.1": {"which invented": "Setelah \"which\" verb pasifnya harus lengkap: \"which was invented\"."},
    "sifat3-6.1": {"who": "\"Who\" untuk orang, sedangkan \"food\" benda."},
    "sifat3-10.1": {"flew": "Setelah \"the first person\" dipakai \"to\" + V1. \"Flew\" menjadi verb utama kedua.", "fly": "Setelah \"the first person\" dipakai \"to\" + V1."},
    "sifat4-3.1": {"who warned": "\"Who\" untuk orang, sedangkan \"book\" benda."},
    "sifat4-4.1": {"because": "Setelah \"reasons\" dipakai \"why\", bukan \"because\"."},
    "sifat4-8.1": {"which quiet": "Setelah \"which\" harus ada verb: \"which have been quiet\"."},
    "sifat4-9.1": {"of which": "\"Of\" tidak diperlukan, karena vitamin itu objek langsungnya."},
    "sifat5-2.1": {"whose": "Setelah \"many of\" dipakai \"which\", karena yang dimaksud tulangnya sendiri."},
    "sifat5-3.1": {"whose": "\"Whose\" harus langsung diikuti benda miliknya."},
    "sifat5-7.1": {"of which": "\"Of which\" tidak bisa langsung diikuti benda tanpa \"the\"."},
    "sifat5-10.1": {"whom some": "Urutannya \"some of whom\"."},
    "sifat6-1.1": {"how": "\"The way\" dan \"how\" tidak dipakai bersama."},
    "sifat6-5.1": {"which knows": "Bentuknya aktif, padahal halnya yang diketahui."},
    "sifat6-10.1": {"are used": "\"Are used\" menambah verb utama tanpa kata penghubung.", "that we use them": "\"That\" sudah menggantikan \"words\", jadi \"them\" berlebih."},
    "sambung2-1.1": {"if not": "\"If not\" tidak bisa langsung diikuti kalimat lengkap. Yang benar \"unless\"."},
    "sambung2-2.1": {"Since when": "\"Since when\" kata tanya, bukan preposisi waktu.", "While": "Setelah \"while\" dipakai kalimat lengkap, padahal sesudahnya hanya frasa benda.", "Unless": "Setelah \"unless\" dipakai kalimat lengkap, padahal sesudahnya hanya frasa benda."},
    "sambung2-4.1": {"although": "Setelah titik koma dan sebelum koma dipakai kata keterangan, bukan \"although\".", "despite": "\"Despite\" harus langsung diikuti benda.", "because": "Artinya sebab, padahal kedua bagiannya berlawanan."},
    "sambung2-7.1": {"despite": "Setelah \"despite\" dipakai benda, padahal sesudahnya kalimat lengkap.", "in spite of": "Setelah \"in spite of\" dipakai benda, padahal sesudahnya kalimat lengkap.", "regardless": "\"Regardless\" bukan kata sambung, jadi tidak bisa diikuti kalimat lengkap."},
    "sambung2-8.1": {"following": "Setelah \"following\" dipakai benda, padahal sesudahnya kalimat lengkap."},
    "sambung3-1.1": {"more longer than": "\"More\" dan akhiran -er tidak dipakai bersamaan.", "long as": "Pasangannya \"as long as\", dan di sini yang dimaksud lebih lama.", "the longest": "Bentuk \"paling\" tidak bisa diikuti kalimat pembanding."},
    "sambung3-4.1": {"so that show": "Setelah \"so that\" harus ada subjek.", "for show": "Setelah \"for\" tidak dipakai V1. Tujuan dinyatakan dengan \"to\" + verb.", "showing that": "\"Showing that\" tidak cocok sebelum \"how\"."},
    "sambung3-5.1": {"that": "\"That\" tidak dipakai setelah koma.", "it": "Bukan kata sambung, jadi dua kalimatnya tidak tersambung.", "so": "Setelah \"so\" harus ada subjek."},
    "sambung3-6.1": {"It opened": "Tanpa \"when\", dua kalimat ini tidak tersambung.", "Opened when": "Setelah \"when\" langsung subjek dan verb, dan \"when\" di depan."},
    "sambung3-9.1": {"ago": "\"Ago\" dihitung dari sekarang dan tidak bisa menyambung kalimat."},
    "sambung4-2.1": {"in which": "\"In which\" menunjuk tempat atau keadaan, padahal yang dimaksud alasannya: \"in that\".", "for which": "\"For which\" menunjuk benda, padahal yang dimaksud alasan.", "that": "Preposisi \"in\" hilang."},
    "sambung4-4.1": {"by only when": "Setelah \"by\" langsung benda, dan \"when\" butuh kalimat.", "only if": "\"Only if\" butuh kalimat lengkap, padahal sesudahnya hanya benda.", "unless": "\"Unless\" tidak menyebut pelakunya. Pasif butuh \"by\"."},
    "sambung4-7.1": {"later": "Tanpa \"and\", dua verb-nya tidak tersambung.", "which later": "\"Which later\" menjelaskan Amerika Utara, bukan kudanya.", "later they": "Dua kalimatnya disambung tanpa kata sambung."},
    "sambung5-1.1": {"but": "\"But\" tidak dipakai setelah titik koma lalu diikuti koma.", "although": "\"Although\" tidak diikuti koma, dan bukan kata keterangan.", "even": "\"Even\" saja tidak menyatakan pertentangan."},
    "sambung5-5.1": {"Except": "\"Except\" berarti kecuali, padahal yang dimaksud \"tanpa\".", "No": "\"No\" harus di depan benda sebagai subjek, bukan keterangan syarat."},
    "sambung5-6.1": {"have lived": "Terjadi sebelum masa lampau yang disebut, jadi \"had lived\".", "live": "Terjadi sebelum masa lampau yang disebut, jadi \"had lived\".", "living": "Bentuk -ing sendirian tidak bisa menjadi verb utama."},
    "sambung5-7.1": {"because of": "Setelah \"because of\" dipakai benda, padahal sesudahnya kalimat lengkap.", "despite": "Setelah \"despite\" dipakai benda, padahal sesudahnya kalimat lengkap.", "which in time": "\"Which\" tidak bisa dipakai, karena subjeknya sudah ada: \"cats\"."},
    "sambung5-8.1": {"in where": "\"Where\" sudah berarti \"in which\", jadi \"in\" tidak diperlukan."},
    "sambung6-2.1": {"depending": "Bentuk -ing sendirian tidak bisa menjadi verb utama.", "depend": "Verb-nya untuk subjek jamak, padahal subjeknya tunggal.", "it depends": "Subjeknya sudah ada, jadi \"it\" menjadi subjek kedua."},
    "sambung6-4.1": {"Following": "Setelah \"following\" dipakai benda, padahal sesudahnya kalimat lengkap."},
    "sambung6-5.1": {"and not": "\"And not\" tidak membalik urutan. Sebelum \"are polar bears\" dipakai \"nor\".", "either": "\"Either\" tidak bisa menyambung dua kalimat.", "or": "\"Or\" tidak membalik urutan. Sesudah kalimat negatif, \"are polar bears\" butuh \"nor\"."},
    "partisip1-1.1": {"which produced": "Setelah \"which\" verb pasifnya harus lengkap: \"which were produced\"."},
    "partisip1-2.1": {"Having completed": "\"Having completed\" berarti aktif, padahal bendanya diselesaikan."},
    "partisip1-7.1": {"which being": "Setelah \"which\" verb-nya harus lengkap, bukan \"being\"."},
    "partisip2-4.1": {"which made": "Setelah \"which\" verb pasifnya harus lengkap: \"which is made\"."},
    "partisip2-5.1": {"While explored": "V3 berarti pasif, padahal subjeknya yang menjelajah."},
    "partisip2-9.1": {"First organizing": "Bentuk aktif, padahal acaranya diselenggarakan."},
    "partisip2-10.1": {"who living": "Setelah \"who\" verb-nya harus lengkap, bukan -ing saja."},
    "partisip3-1.1": {"Having built": "\"Having built\" berarti aktif, padahal bendanya dibangun."},
    "partisip3-3.1": {"Having been realized": "\"Having been realized\" berarti pasif, padahal orangnya yang menyadari."},
    "partisip3-7.1": {"which found": "Setelah \"which\" verb pasifnya harus lengkap: \"which were found\"."},
    "partisip3-10.1": {"After nursed soldiers in": "Setelah \"after\" tanpa subjek dipakai -ing."},
    "partisip4-7.1": {"which carried": "Setelah \"which\" verb pasifnya harus lengkap: \"which are carried\"."},
    "partisip5-5.1": {"Collected": "Bentuk V3 berarti pasif, padahal subjeknya yang mengumpulkan."},
    "partisip5-6.1": {"buried": "\"Buried\" menjadi verb utama kedua tanpa kata sambung."},
    "partisip5-10.1": {"who responsible": "Setelah \"who\" harus ada verb: \"who is responsible\"."},
    "partisip6-2.1": {"Before decided": "Setelah \"before\" tanpa subjek dipakai -ing."},
    "partisip6-7.1": {"Having designed": "\"Having designed\" berarti aktif, padahal bendanya dirancang."},
    "partisip6-10.1": {"Famously": "Yang dijelaskan benda, jadi memakai kata sifat, bukan kata keterangan.", "Its fame": "Baru frasa benda, tidak tersambung ke \"Iceland\"."},
    "aposisi1-3.1": {"and Chief Joseph": "\"And\" tidak diperlukan di depan subjek."},
    "aposisi1-6.1": {"Alike tea": "\"Alike\" tidak dipakai sebelum benda. Yang benar \"like\".", "Similar tea": "\"Similar\" butuh \"to\": \"similar to tea\"."},
    "aposisi1-10.1": {"understand": "Setelah \"the key to\" dipakai benda atau -ing.", "understood": "V3 bukan benda, padahal setelah \"the key to\" dipakai benda.", "understandable": "Setelah \"the key to\" dipakai benda, bukan kata sifat."},
    "aposisi2-1.1": {"In arthritis": "Diawali preposisi, jadi tidak bisa menjadi subjek.", "Although arthritis": "\"Although\" menjadikannya anak kalimat, padahal kalimat utamanya belum ada.", "Arthritis which": "\"Which\" menjadikannya anak kalimat, padahal kalimat utamanya belum ada."},
    "aposisi2-2.1": {"and the Mona Lisa": "\"And\" tidak diperlukan di depan subjek.", "the Mona Lisa which": "\"Which\" menjadikannya anak kalimat, padahal kalimat utamanya belum ada."},
    "aposisi2-4.1": {"Living socially": "Tidak bisa diikuti \"of the honeybee\". Yang dibutuhkan frasa benda."},
    "aposisi2-7.1": {"Newton theorized": "\"Theorized\" menjadi verb, padahal kalimatnya sudah punya verb."},
    "aposisi2-9.1": {"and bronze": "\"And\" tidak diperlukan di depan subjek.", "which bronze": "Yang dibutuhkan satu benda sebagai subjek, bukan \"which\" + benda."},
    "aposisi3-2.1": {"hundreds uses": "Setelah \"hundreds\" harus ada \"of\".", "hundred of uses": "Kalau diikuti \"of\", bentuknya jamak: \"hundreds\".", "hundreds use": "Setelah \"hundreds\" harus ada \"of\", lalu benda jamak."},
    "aposisi3-3.1": {"For rice": "Setelah \"for\" bukan subjek lagi, padahal rangkaian ini subjeknya."},
    "aposisi3-5.1": {"measured": "Setelah \"is\" dibutuhkan frasa benda: ukuran dari gaya.", "measuring": "Artinya jadi \"sedang mengukur\", padahal yang dimaksud \"adalah ukuran\".", "to measure": "Yang dibutuhkan frasa benda, karena sesudahnya \"of\"."},
    "aposisi3-6.1": {"and Claude McKay": "\"And\" tidak diperlukan di depan subjek."},
    "aposisi3-7.1": {"excellent source": "Benda tunggal yang bisa dihitung butuh \"an\".", "an excellently source": "Di depan benda dipakai kata sifat \"excellent\", bukan kata keterangan.", "an excellent sources": "\"An\" harus diikuti benda tunggal: \"source\"."},
    "aposisi3-10.1": {"a good conducting": "\"Conducting\" bukan bendanya. Yang benar \"conductor\".", "good conductor": "Benda tunggal yang bisa dihitung butuh \"a\".", "a well conductor": "Di depan benda dipakai kata sifat \"good\", bukan \"well\"."},
    "inversi2-7.1": {"Would": "Pengandaian tanpa \"if\" diawali \"were\" atau \"had\", bukan \"would\".", "If": "Setelah \"if\" harus ada subjek dan verb, padahal di sini verb-nya hilang.", "Unless": "Setelah \"unless\" harus ada subjek dan verb, padahal di sini verb-nya hilang."},
    "inversi2-8.1": {"Were": "\"Were\" tidak bisa diikuti V3 aktif. Pengandaian lampau memakai \"had\" + V3.", "Has": "Pengandaian masa lampau memakai \"had\", bukan \"has\".", "Would": "Pengandaian tanpa \"if\" diawali \"had\" atau \"were\", bukan \"would\"."},
    "inversi3-3.1": {"a fertile valley": "Belum ada verb-nya."},
    "inversi4-1.1": {"but also did they build": "\"But also\" di sini tidak membalik urutan. Yang dibalik bagian \"not only\".", "also they built": "Kata \"but\" hilang.", "and they also building": "Setelah \"they\" verb-nya harus lengkap, dan pasangan \"not only\" adalah \"but also\"."},
    "inversi4-2.1": {"did the pianist finished": "Setelah \"did\" dipakai V1, dan \"scarcely\" memakai \"had\" + V3."},
    "inversi4-3.1": {"the okapi live": "Belum dibalik, dan \"live\" untuk subjek jamak.", "does the okapi live": "Setelah keterangan tempat, verb-nya langsung di depan subjek tanpa \"does\"."},
    "inversi4-5.1": {"do explain": "Setelah keterangan tempat, verb-nya langsung di depan subjek tanpa \"do\"."},
    "inversi5-2.1": {"The next": "\"The next\" berarti yang berikutnya, padahal yang dimaksud \"di samping\".", "Nearly": "\"Nearly\" berarti hampir, padahal yang dimaksud letaknya di sebelah."},
    "inversi5-3.1": {"might not be fought": "Pengandaian masa lampau memakai \"might not have been\" + V3.", "had not fought": "Bentuknya aktif, dan akibat pengandaian lampau memakai \"might have\" + V3.", "will not have been fought": "Pengandaian masa lampau memakai \"would\" atau \"might\", bukan \"will\"."},
    "inversi5-4.1": {"will be": "Pengandaian memakai \"would\", bukan \"will\".", "is": "Pengandaian memakai \"would\" + V1.", "had been": "\"Had been\" untuk bagian \"if\", bukan akibatnya."},
    "inversi5-5.1": {"have": "Pasif butuh be, bukan \"have\"."},
    "inversi5-6.1": {"chocolate come": "Urutannya belum dibalik, dan \"chocolate\" tunggal."},
    "inversi5-10.1": {"does pregnancy": "\"As long as\" butuh \"is\", bukan \"does\"."},
    "inversi6-7.1": {"the Great Barrier Reef lie": "Urutannya belum dibalik, dan \"Reef\" tunggal.", "does the Great Barrier Reef lie": "Setelah keterangan tempat, verb-nya langsung di depan subjek tanpa \"does\"."},
    "inversi6-8.1": {"became": "Setelah \"should\" dipakai V1.", "to become": "Setelah \"should\" dipakai V1 tanpa \"to\"."},
    "banding1-4.1": {"brightest than": "\"Than\" hanya untuk bentuk perbandingan, bukan bentuk paling."},
    "banding1-9.1": {"as many as": "\"Many\" untuk benda yang dihitung, padahal di sini kadarnya."},
    "banding2-2.1": {"most of": "\"Most of\" harus diikuti \"the\" + benda."},
    "banding2-3.1": {"largest than": "\"Than\" hanya untuk bentuk perbandingan, bukan bentuk paling."},
    "banding2-6.1": {"so powerful": "\"So\" berpasangan dengan \"that\", bukan \"to\" + verb.", "as powerful": "\"As\" harus berpasangan dengan \"as\"."},
    "banding2-8.1": {"colder than": "Dua kutub dibandingkan tanpa \"than\", jadi memakai \"the colder\"."},
    "banding2-9.1": {"bigger": "\"Bigger\" butuh \"than\", dan \"not nearly\" berpasangan dengan \"as ... as\"."},
    "banding2-10.1": {"than those": "\"Those\" untuk benda jamak, sedangkan \"paper\" tunggal.", "that": "Setelah bentuk -er harus ada \"than\"."},
    "banding3-1.1": {"the fastest growth": "\"Growth\" benda (pertumbuhan). Di depan \"sources\" dibutuhkan kata sifat.", "the most rapidly": "\"Rapidly\" kata keterangan, tidak bisa menerangkan benda \"sources\".", "grows fastest": "\"Grows\" kata kerja. Setelah \"among\" dibutuhkan benda beserta keterangannya."},
    "banding3-3.1": {"too light": "\"Too\" tidak berpasangan dengan \"that\".", "very light": "\"Very\" tidak berpasangan dengan \"that\".", "such light": "\"Such\" dipakai sebelum benda, bukan sebelum kata sifat saja."},
    "banding3-4.1": {"longer": "Setelah bentuk -er harus ada \"than\"."},
    "banding3-5.1": {"finding": "Bentuk aktif, padahal bendanya ditemukan.", "founded": "\"Founded\" berarti didirikan, bukan ditemukan.", "finds": "\"Finds\" menjadi verb utama kedua."},
    "banding3-6.1": {"as many water as": "\"Many\" untuk benda yang dihitung, sedangkan \"water\" tidak."},
    "banding3-7.1": {"fewer": "\"Fewer\" untuk benda yang bisa dihitung, sedangkan \"energy\" tidak.", "few": "\"Few\" untuk benda yang bisa dihitung, sedangkan \"energy\" tidak."},
    "banding3-8.1": {"more rapid": "Yang dijelaskan verb \"grew\", jadi kata keterangan \"rapidly\"."},
    "paralel3-5.1": {"has": "\"Rich in\" butuh be, bukan \"has\"."},
    "verb1-4.1": {"do": "\"Do\" tidak cocok dengan \"if\" + V2. Pengandaian memakai \"would\".", "had": "Setelah \"had\" tidak dipakai V1. Pengandaian memakai \"would\"."},
    "verb1-5.1": {"been": "\"Been\" butuh \"has\" atau \"had\" di depannya.", "to be": "Setelah \"that\" dibutuhkan verb utama, bukan \"to\" + V1.", "being": "\"Being\" sendirian tidak bisa menjadi verb utama."},
    "verb1-6.1": {"have been living": "\"When\" + V2 menunjuk masa lampau, jadi \"had been living\".", "are living": "\"When\" + V2 menunjuk masa lampau, jadi \"had been living\".", "live": "\"When\" + V2 menunjuk masa lampau, jadi \"had been living\"."},
    "verb2-1.1": {"reach": "Terjadi sebelum masa lampau yang disebut, jadi \"had reached\".", "are reaching": "Terjadi sebelum masa lampau yang disebut, jadi \"had reached\"."},
    "verb2-8.1": {"has become": "Kejadiannya sudah selesai di masa lampau, jadi memakai V2.", "become": "Setelah subjek tunggal V1 tidak cocok, dan waktunya lampau."},
    "verb3-1.1": {"would turn": "Fakta umum memakai present: \"turns\"."},
    "verb3-3.1": {"falls": "\"Since\" + waktu berpasangan dengan \"has\" + V3."},
    "verb4-2.1": {"is working": "Kejadiannya sedang berlangsung di masa lampau: \"was working\".", "works": "Kejadiannya sedang berlangsung di masa lampau: \"was working\"."},
    "verb4-9.1": {"is": "Setelah \"requires that\" dipakai V1: \"be\".", "was": "Setelah \"requires that\" dipakai V1: \"be\"."},
    "verb4-10.1": {"blew": "Bentuknya aktif, padahal pohonnya ditiup angin.", "have blown": "Bentuknya aktif, padahal pohonnya ditiup angin."},
    "verb5-6.1": {"exist": "Terjadi sebelum masa lampau yang disebut, jadi \"had existed\"."},
    "verb6-3.1": {"has risen": "Tahunnya disebut dan sudah lewat, jadi memakai V2.", "raised": "\"Raised\" butuh objek. Untuk naik sendiri dipakai \"rose\"."},
    "verb6-4.1": {"laying": "\"Laying\" dari \"lay\" yang berarti meletakkan. Terbentang memakai \"lying\".", "lies": "Menjadi verb utama kedua tanpa kata sambung.", "lays": "Menjadi verb utama kedua, padahal verb utamanya sudah ada: \"protects\"."},
    "verb6-7.1": {"did": "Setelah \"did\" dipakai V1, padahal sesudahnya \"have\" + V3.", "are": "Sebelum \"have moved\" dipakai modal seperti \"may\", bukan \"are\".", "has": "Sebelum \"have moved\" dipakai modal seperti \"may\", bukan \"has\"."},
    "verb6-8.1": {"has been drifting": "\"When\" + V2 menunjuk masa lampau, jadi \"had been drifting\".", "is drifting": "\"When\" + V2 menunjuk masa lampau, jadi \"had been drifting\".", "drifts": "\"When\" + V2 menunjuk masa lampau, jadi \"had been drifting\"."},
    "verb6-10.1": {"rose": "\"By\" + waktu yang akan datang berpasangan dengan \"will have\" + V3.", "have risen": "\"By\" + waktu yang akan datang berpasangan dengan \"will have\" + V3."},
    "susun1-1.1": {"such soft body": "Benda tunggal yang bisa dihitung butuh \"a\": \"such a soft body\"."},
    "susun1-2.1": {"a little": "\"Very\" tidak dipakai dengan \"a little\".", "less": "\"Very\" tidak dipakai dengan bentuk perbandingan \"less\"."},
    "susun1-3.1": {"too shallow": "\"Too shallow\" berarti terlalu dangkal, dan artinya jadi tidak bisa.", "so shallow": "\"So\" berpasangan dengan \"that\", bukan \"for ... to\"."},
    "susun1-5.1": {"Than": "\"Than\" butuh bentuk perbandingan di depannya.", "Between": "\"Between\" untuk dua hal, dan di sini yang dimaksud \"dari antara\".", "By": "\"By\" tidak menyatakan \"dari antara\"."},
    "susun1-6.1": {"at": "\"At\" untuk jam, bukan tahun.", "on": "\"On\" untuk hari dan tanggal, bukan tahun.", "during the": "\"During the\" tidak dipakai langsung di depan angka tahun."},
    "susun1-7.1": {"every": "\"Every\" harus diikuti benda tunggal, padahal \"plants\" jamak.", "each": "\"Each\" harus diikuti benda tunggal, padahal \"plants\" jamak.", "much": "\"Much\" untuk benda yang tidak bisa dihitung, sedangkan \"plants\" bisa."},
    "susun1-8.1": {"Among of": "\"Among\" tidak memakai \"of\".", "With": "\"With\" tidak menyatakan \"dari antara\".", "Out": "\"Out\" saja tidak cukup. Yang benar \"out of\" atau \"of\"."},
    "susun1-9.1": {"so": "\"So\" berpasangan dengan \"that\", bukan \"to\" + verb.", "very": "\"Very\" tidak berpasangan dengan \"to\" + verb.", "enough": "\"Enough\" ditulis setelah kata sifat."},
    "susun2-1.1": {"to": "\"To\" menyatakan arah, padahal yang dimaksud tempatnya.", "on": "\"On\" tidak dipakai untuk nama tempat seperti ini.", "into": "\"Into\" menyatakan gerak masuk, padahal yang dimaksud tempatnya."},
    "susun2-2.1": {"Any": "\"Any\" di kalimat positif berarti siapa saja, bukan sedikit."},
    "susun2-5.1": {"large collection of": "Benda tunggal yang bisa dihitung butuh \"a\".", "a large collection": "Kurang \"of\" sebelum isi koleksinya.", "collected large": "Kata sifat ditulis sebelum bendanya, dan dibutuhkan frasa benda."},
    "susun2-6.1": {"by him": "\"By him\" berarti oleh orang lain. Sendirian memakai \"by himself\".", "by his own": "Yang benar \"on his own\" atau \"by himself\".", "with himself": "Bekerja sendirian adalah \"by himself\", bukan \"with himself\"."},
    "susun2-7.1": {"none": "\"Not\" dan \"none\" menjadi dua kali negatif.", "no": "\"Not\" dan \"no\" menjadi dua kali negatif, dan \"no\" tidak diikuti \"of\".", "nothing": "\"Not\" dan \"nothing\" menjadi dua kali negatif."},
    "susun2-8.1": {"all of information": "Setelah \"all of\" harus ada \"the\".", "every information": "\"Every\" untuk benda yang bisa dihitung, sedangkan \"information\" tidak."},
    "susun2-9.1": {"unless": "\"Unless\" berarti kecuali kalau, dan diikuti kalimat lengkap.", "without": "\"Without\" berarti tanpa, padahal yang dimaksud \"kecuali\".", "beside": "\"Beside\" berarti di samping, bukan kecuali."},
    "susun2-10.1": {"near half": "Yang dijelaskan \"half\", jadi memakai \"nearly\".", "the nearly half": "\"Half the\" tidak didahului \"the\".", "nearly halves": "Yang dimaksud separuh, jadi bentuknya tunggal: \"half\"."},
    "susun3-2.1": {"either": "\"Either\" berarti salah satu, padahal keduanya tidak tahu.", "none": "\"None\" untuk tiga atau lebih. Untuk dua dipakai \"neither\".", "not": "\"Not\" tidak bisa menjadi subjek."},
    "susun3-3.1": {"the most of": "Yang dijelaskan verb \"occur\", jadi kata keterangan \"most often\".", "most of": "\"Most of\" harus diikuti benda.", "more oftener": "Bentuk perbandingannya dobel, dan yang dimaksud \"paling sering\"."},
    "susun3-4.1": {"both": "\"Both\" berpasangan dengan \"and\", bukan \"or\".", "neither of": "\"Neither\" berpasangan dengan \"nor\" dan tidak memakai \"of\".", "as": "\"As\" tidak berpasangan dengan \"or\"."},
    "susun3-5.1": {"to": "Tujuan berupa benda memakai \"for\", bukan \"to\".", "at": "\"At\" tidak menyatakan tujuan.", "with": "\"With\" tidak menyatakan tujuan."},
    "susun3-6.1": {"gram's": "Yang dibutuhkan bentuk jamak, bukan bentuk milik.", "of grams": "Setelah angka langsung satuannya, tanpa \"of\"."},
    "susun3-7.1": {"most important": "Kurang \"the\": kelompoknya sudah tertentu, \"the most important inventions\".", "more important": "Kurang \"the\", dan di sini tidak ada dua hal yang dibandingkan.", "the most importantly": "Di depan benda dipakai kata sifat \"important\", bukan kata keterangan."},
    "susun3-8.1": {"at": "Untuk di dalam air dipakai \"in\", bukan \"at\".", "of": "\"Of\" tidak menyatakan tempat.", "to": "\"To\" menyatakan arah, padahal yang dimaksud tempatnya."},
    "susun3-9.1": {"almost not": "\"Not\" tidak bisa menggantikan benda. Polanya \"nothing but\".", "almost no": "\"No\" harus diikuti benda, padahal sesudahnya \"but\".", "hardly nothing": "\"Hardly\" dan \"nothing\" menjadi dua kali negatif."},
    "susun3-10.1": {"same size as": "Setelah \"is\" polanya \"the same size as\", jadi butuh \"the\".", "the same size than": "\"The same\" berpasangan dengan \"as\", bukan \"than\".", "as same size as": "\"As\" di depan tidak diperlukan, karena polanya \"the same ... as\"."},
    "sitp15a.14": {"are being": "\"Are being\" tidak dipakai untuk keadaan, dan subjeknya tunggal."},
    "subjek6-8.1": {"has": "\"There\" berpasangan dengan be, bukan \"has\"."},
    "subjek7-2.1": {"has": "Bentuknya aktif, padahal yang dimaksud \"diperkirakan\": \"it is estimated\"."},
    "subjek7-3.1": {"have": "Bentuknya aktif, padahal maksudnya \"terkenal\": \"are noted\"."},
    "verb2-5.1": {"has almost unknown": "Kata sifat \"unknown\" butuh be, bukan \"has\"."},
    "verb3-7.1": {"must cross": "\"Must\" tidak menunjukkan masa lampau. Yang dipakai \"had to\".", "had cross": "Setelah \"had\" harus ada \"to\"."},
    "verb4-7.1": {"is": "\"Is\" tidak bisa diikuti \"been\". Yang dipakai \"has been\".", "was": "\"Was\" tidak bisa diikuti \"been\". Yang dipakai \"has been\"."},
    "verb5-3.1": {"will be": "Setelah \"if\" untuk pengandaian dipakai \"were\", bukan \"will be\".", "would": "Setelah \"if\" untuk pengandaian dipakai \"were\", bukan \"would\"."},
    "verb5-9.1": {"had never": "\"Had never understood\" aktif, padahal bahasa itu yang dipahami orang.", "has never": "\"Has never understood\" aktif, padahal bahasa itu yang dipahami orang."},
    "verb5-10.1": {"were used to make": "Artinya \"dipakai untuk membuat\", padahal yang dimaksud \"dulu dibuat\".", "used to made": "Setelah \"used to\" dipakai V1, jadi pasifnya \"used to be made\"."},
    "verb2-4.1": {"trained": "Setelah \"must\" dipakai V1."},
    "sitp13a.12": {"can made": "Setelah \"can\" dipakai V1, jadi pasifnya \"can be made\"."},
    "sitp6a.11": {"could": "Setelah \"could\" harus ada \"be\" untuk arti dijual."},
    "subjek6-2.1": {"Only mercury that is the common metal": "\"That\" menjadikannya anak kalimat, jadi verb utamanya belum ada.", "The only common metal that mercury is": "\"That\" menjadikannya anak kalimat, jadi verb utamanya belum ada."},
    "inversi3-10.1": {"Hiding them": "Artinya \"menyembunyikan\", padahal bendanya yang tersembunyi."},
    "sambung1-3.1": {"When": "Setelah \"when\" dipakai kalimat lengkap, padahal sesudahnya hanya frasa benda.", "While": "Setelah \"while\" dipakai kalimat lengkap, padahal sesudahnya hanya frasa benda.", "Although": "Setelah \"although\" dipakai kalimat lengkap, padahal sesudahnya hanya frasa benda."},
    "sitp14a.6": {"Come out": "V1 di sini tidak punya subjek."},
    "verb1-9.1": {"collapsed": "Akibat pengandaian masa lampau memakai \"would have\" + V3."},
    "verb2-3.1": {"cast": "Tanpa \"was\", artinya jadi benda itu yang mencetak."},
    "paralel3-3.1": {"both": "\"Both\" berpasangan dengan \"and\", dan tidak menyatakan pertentangan.", "either": "\"Either\" berpasangan dengan \"or\", dan tidak menyatakan pertentangan.", "however": "\"However\" kata keterangan, tidak bisa menyambung dua frasa."},
    "verb6-6.1": {"will be exposed": "Setelah \"until\" tidak dipakai \"will\"."},
    "sitp22a.18": {"crossed it": "Menjadi verb utama kedua tanpa kata sambung, dan \"it\" tidak diperlukan."},
    "toing2-6.1": {"he held in prison": "Setelah subjek \"he\", pasifnya harus lengkap: \"he was held\"."},
    "sitp26a.12": {"been told": "\"Been told\" harus didahului \"had\"."},
    "benda1-3.1": {"how many stars": "Anak kalimatnya belum punya verb.", "how many stars being": "Verb di anak kalimatnya belum lengkap."},
    "benda2-5.1": {"how far": "Anak kalimatnya belum punya subjek dan verb."},
    "benda3-2.1": {"how old a fossil": "Anak kalimatnya belum punya verb."},
    "benda3-7.1": {"what kind of tree": "Anak kalimatnya belum punya subjek dan verb \"it is\".", "that kind of tree it is": "Yang diketahui adalah jenisnya apa, jadi memakai kata tanya \"what\"."},
    "benda4-6.1": {"where a hurricane": "Tanpa \"will\", verb-nya harus \"strikes\", bukan \"strike\".", "which a hurricane will": "Yang ditanyakan tempatnya, jadi memakai \"where\"."},
    "benda5-2.1": {"that effect warmer water": "Yang ditanyakan akibatnya apa, jadi memakai \"what\".", "the effect what warmer water": "\"What\" harus di depan bendanya: \"what effect\"."},
    "benda6-1.1": {"which element being present": "Verb di anak kalimatnya belum lengkap."},
    "benda6-6.1": {"that they traveled": "\"Asked\" menanyakan pilihan, jadi memakai \"whether\", bukan \"that\".", "whether they traveling": "Verb di anak kalimatnya belum lengkap."},
    "sifat5-1.1": {"most of who": "Sesudahnya benda miliknya, jadi yang dipakai \"whose\".", "most of which": "Sesudahnya benda miliknya, jadi yang dipakai \"whose\"."},
    "sambung6-1.1": {"such as": "\"Such as\" untuk memberi contoh, bukan menyatakan tujuan."},
    "partisip1-5.1": {"who credited with writing": "Setelah \"who\" bentuk pasifnya harus lengkap: \"who is credited\"."},
    "aposisi1-7.1": {"a complexly organ": "Di depan benda dipakai kata sifat \"complex\", bukan kata keterangan.", "complex organ": "Benda tunggal yang bisa dihitung butuh \"a\".", "a complex organs": "\"A\" harus diikuti benda tunggal: \"organ\"."},
    "aposisi2-6.1": {"only continent": "\"Only\" yang berarti satu-satunya didahului \"the\"."},
    "aposisi3-9.1": {"uniquely human skill": "Benda tunggal yang bisa dihitung butuh \"a\".", "a unique humanly skill": "Di depan \"skill\" dipakai kata sifat \"human\", bukan \"humanly\".", "a uniquely human skills": "\"A\" harus diikuti benda tunggal: \"skill\"."},
    "inversi3-2.1": {"did he": "\"Defeated\" di sini pasif, jadi butuh \"was\", bukan \"did\"."},
    "banding1-7.1": {"more reliably": "Polanya \"the ..., the ...\", dan setelah \"be\" dipakai kata sifat."},
    "verb6-1.1": {"practicing": "Setelah \"insisted that\" dipakai V1: \"practice\".", "to practice": "Setelah \"insisted that\" dipakai V1: \"practice\"."},
    "susun1-10.1": {"small part": "Benda tunggal yang bisa dihitung butuh \"a\".", "a small part is": "\"Is\" sudah ada di belakang, jadi verb-nya dobel.", "a small parts": "\"A\" harus diikuti benda tunggal: \"part\"."},
    "susun2-3.1": {"the half": "\"Half of\" tidak didahului \"the\".", "about halves": "Yang dimaksud separuh, jadi bentuknya tunggal: \"half\".", "half as": "\"Half as\" harus diikuti kata sifat dan \"as\" lagi."},
    "susun3-1.1": {"still new thing": "Benda tunggal yang bisa dihitung butuh \"a\".", "such new a thing": "Setelah \"such\", \"a\" langsung mengikutinya: \"such a new thing\".", "still a new things": "\"A\" harus diikuti benda tunggal: \"thing\"."},
    "sitp2a.5": {"Because the rich soil": "\"Because\" menjadikannya anak kalimat, jadi kalimat ini belum punya inti."},
    "sitp4a.7": {"Because the heaviest animal": "Setelah \"because\" harus ada subjek dan verb yang lengkap."},
    "sitp7a.16": {"one of oldest": "Bentuk \"paling\" didahului \"the\": \"the oldest\".", "the oldest one": "Tidak bisa langsung diikuti benda \"musical instruments\".", "some of the oldest": "Subjeknya satu alat musik, jadi memakai \"one of\"."},
    "sitp9a.13": {"hundred of languages": "Kalau diikuti \"of\", bentuknya jamak: \"hundreds\".", "hundreds languages": "Setelah \"hundreds\" harus ada \"of\".", "hundreds of language": "Setelah \"hundreds of\" dipakai benda jamak: \"languages\"."},
    "sitp10a.8": {"any others room": "Di depan benda dipakai \"other\", bukan \"others\".", "any another room": "\"Another\" tidak dipakai setelah \"any\".", "other room": "Benda tunggal ini butuh \"any\" di depannya."},
    "sitp12a.16": {"almost halves of": "Yang dimaksud separuh, jadi bentuknya tunggal: \"half\"."},
    "sitp15a.9": {"did the factory smoke killed": "Setelah \"did\" dipakai V1: \"kill\"."},
    "sitp16a.17": {"more than hundred": "Sebelum \"hundred\" harus ada \"a\" atau \"one\".", "more a hundred": "Setelah \"more\" harus ada \"than\".", "as more as a hundred": "Di antara \"as\" dan \"as\" tidak dipakai bentuk perbandingan \"more\"."},
    "sitp19a.10": {"should visitors going": "Setelah \"should\" dipakai V1: \"go\"."},
    "sitp22a.19": {"it will costing": "Setelah \"will\" dipakai V1: \"cost\".", "it is cost": "\"Cost\" di sini aktif dan belum terjadi, jadi memakai \"will cost\"."},
    "sitp24a.19": {"how important": "Anak kalimatnya belum punya subjek dan verb."},
    "sitp25a.9": {"has spoken": "Bentuknya aktif, padahal kata itu diucapkan oleh orang."},
    "sitp27a.8": {"more mysteriously": "Polanya \"the ..., the ...\", dan setelah \"seem\" dipakai kata sifat."},
    "sitp28a.19": {"how clear": "Anak kalimatnya belum punya subjek dan verb."},
    "sitp28a.10": {"has the rain begun": "Kejadiannya di masa lampau, jadi memakai \"had\", bukan \"has\"."}
  };
  /** Alasan singkat kenapa pilihan w salah di soal q, atau "" kalau tidak pasti. */
  function why(q, wrong) {
    if (!RULE[q.type] || q.cut || !/^(sitp\d+a\.\d+|[a-z]+\d+-\d+\.\d+)$/.test(q.id)) return "";
    if (OWN[q.id] && OWN[q.id][wrong]) return OWN[q.id][wrong];
    const w = words(wrong), r = words(q.right), [before, after = ""] = q.q.split("___");
    if (!w.length) return "";
    if (w.length > 1 && w.length === r.length && !extra(w, r).length) {
      if (q.type === "inversi") return FIN.has(r[0]) && !FIN.has(w[0]) ? `Urutannya biasa, padahal pembukanya menuntut ${Q(r[0])} di depan subjek.` : "Urutan katanya salah.";
      if (q.type === "benda" && REL.has(w[0]) && FIN.has(w[1])) return "Urutan pertanyaan. Di tengah kalimat, subjek ditulis sebelum verb.";
      return "Kata-katanya sama, tetapi urutannya salah.";
    }
    const t = RULE[q.type](q, w, r, before, after);
    return t === "_" ? "" : t === "_waktu" ? tense(q, r) : t;
  }
  /** Alasan untuk semua pilihan yang salah: [hurufnya, pilihannya, alasannya]. Hurufnya kosong di pembahasan lama, karena letak pilihannya tidak disimpan. Kosong untuk soal yang tidak punya pembahasan tiap pilihan. */
  const rest = (q) => (q.options || q.wrong).map((t, i) => [q.options ? "ABCD"[i] : "", t, t === q.right ? "" : why(q, t)]).filter((x) => x[2]);
  return { why, rest, own: OWN };
})();

if (typeof module !== "undefined") module.exports = KENAPA;
