/* Bank kosakata Reading: kata yang salah dijawab di soal arti kata disimpan sendiri, lalu ditanyakan lagi dengan jarak yang makin lama. Diuji di uji/uji-kosa.js.
   Kemajuan: learn.kosa = { kata: { sin: padanan Inggris, arti, kal: kalimat asalnya, ind: arti kalimatnya, di: [awal, akhir] kata di kalimat, w: tiga pilihan lain, s: kekuatan 0 sampai 6, due, n, miss, at } }.
   Isinya disalin dari soal, jadi bank tetap utuh walaupun soalnya kelak diganti. */
const KOSA = (() => {
  "use strict";
  const node = typeof module !== "undefined";
  const L = node ? require("./learn-core.js") : LearnCore, K = node ? require("./kupas.js") : KUPAS;
  const MOST = 400, KUAT = 4; // KUAT: mulai tahap ini katanya dihitung sudah kuat (jaraknya seminggu atau lebih)
  /** Jenis kata menurut pemakaiannya di bacaan. */
  const KELAS = {
    benda: "nuance|consequences|load|catastrophe|strokes|gift|volumes|configuration|verse|failures|remnant|bargain|hostility|vestiges|offspring|scraps|commodities|script|exaggeration|drought|decomposition|gaps|discrepancies|remains|intensity|expeditions|enigma|likeness|objection|velocity|dimensions|fortune|misfortune|stranger|surplus|authority|discrepancy|circulation|burst|voyage|intruder|provisions|trace|necessity|ornament|chaos|shoot|famine|longevity|rise|probability|habit|interference|peculiarity|charge|force|crank|blow|arch|magnitude|interval|catastrophes|foundation|heaps|captivity|deception|outbreaks|proportion|care|resistance|eagerness|precision|drawbacks|inconsistency|component|obstacle|boundary|fault|accomplishment|inconvenience|signs|moisture|replica|string|inquiry|dehydration|tall tales",
    verb: "imitate|diminished|immersed|dismantled|reinforces|retain|conveyed|eliminated|obliged|obstructed|covered|impede|revolutionized|prohibited|expels|cherished|compelled|advance|withdrawn|struggles|squander|maintained|buried|served|detect|emits|complied|advocated|recruited|endured|withheld|bear|resume|supervise|drawn|endures|persuaded|extract|diminishes|discard|decompose|disclose|presume|conveys|disregarded|emerge|undertook|overlook|corroborate|reproduce|suited|deteriorate|adopted|deciphered|supplements|perceive|supervised|endure|descend|ornamenting|guided|acquired|verify|disputed|restore|presents|realized|intensified|cease|monitor|inquired|matches|determine|circulate|diminishing|release|alleviate|withhold|resembles|exhibits|decipher|superseded|conserve|deter|trampled|recedes|improvised|divulging|dispersed|penetrate|enumerated|derided|compressed|malfunctioned|concealing|survived|demonstrated|exterminated|purchasing|traversed|distinguish|contradict|penetrates|abolished|sheltered|retained|adhere|propelling|confront|absorbs|drifting|resented|speculating|accentuate|demolished|abandon|scrutinize|perished|surrounded|possessed|exploit|devastate|shatter|compensated|tied|instruct|provoke|encountered|collapse|originated|adored|settled|modified|extinguished|resemble|accumulated|tolerate|diminish|impaired|fabricated|comprehend|dropped|inhabited|obtain|remain|spoil|governed|eroded|severed|contemplate|creeps|withdrew|struck|diverts|retreats|discarded|overlooked|estimated|surrender|exceeded|vanished|perishing|confined|slipped|spared|conceals|marked|persisted|submerged|initiated|contain|deteriorating|discern|exploited|exhales|numbers|beg|retrieved|drift|trims|accomplished|prospered|sneered|refuting|raced|prevailed|ceased|withstand|abolish|thaws|perceived|concealed|exaggerated|neglected|retains|predicted|measured|obscured|altered|acknowledged|perform|dismissed|plunges|engulfed|hampered|roams|seizes|descended|recur|relocated|miscalculated|underestimated",
    sifat: "scarce|minute|fundamental|dense|immense|intriguing|restricted|profound|clumsy|arid|laborious|visible|audacious|unexpected|exceptional|indignant|chief|sacred|tedious|accessible|appropriate|defective|decisive|refined|negligent|isolated|perplexed|apparent|fertile|luxuriant|intermediate|intermittent|convincing|expensive|inert|astonished|valuable|deliberate|incessant|mature|insufficient|innumerable|apprehensive|distinct|exhausted|alarming|congested|cursory|constant|astonishing|distinctive|prosperous|durable|sound|ingenious|enthusiastic|rudimentary|turbulent|severe|elaborate|clandestine|hazardous|gentle|intact|formidable|conventional|radical|solitary|cautious|timid|substantial|nervous|faint|compelling|audible|inflammable|extraordinary|indestructible|stationary|exhausting|pale|prevalent|naked|modest|distinguished|stranded|furious|humid|hollow|diverse|essential|ordinary|superior|neighboring|reluctant|solemn|overwhelmed|indispensable|unprecedented|authentic|springy|persistent|controversial|resistant|dull|countless|steady|favorable|equivalent|compulsory|peculiar|ambiguous|dormant|bare|prolonged|restless|extinct|remote|indifferent|plain|barren|tranquil|fake|skeptical|irreversible|nonexistent|disadvantageous|motionless|uncontrollable|determined|receding|astounded|exposed",
    keterangan: "drastically|marginally|virtually|independently|abruptly|remarkably|initially|merely|inevitably|deliberately|scarcely|presumably|prematurely|rapidly|predominantly|evidently|simultaneously|perpetually|principally|exclusively|constantly|invariably|explicitly|precisely|gradually|thoroughly|densely|accordingly|snugly|uninterruptedly|unquestioningly",
    ungkapan: "in an instant|told apart|adhere to|gave up|torn apart|were inclined to|hold back|without intending to|indifferent to|identical to|in its turn|set aside|took for granted|put an end to|turning out|passing away|fell from favor|deprived of|shut out|give up|expected to sit|taken aback|rested on|cried out|came upon"
  };
  const NAMA = { benda: "kata benda", verb: "verb", sifat: "kata sifat", keterangan: "kata keterangan", ungkapan: "ungkapan" };
  const kelasOf = new Map(Object.entries(KELAS).flatMap(([k, list]) => list.split("|").map((w) => [w, k])));
  const kelas = (en) => NAMA[kelasOf.get(en)] || "";

  /** Isi bank untuk satu soal arti kata, atau null kalau soalnya jenis lain. */
  function info(g, q) {
    const a = q.type === "kata" && L.askedAt(g, q);
    if (!a) return null;
    const line = g.lines[a.line], arti = K.arti(q.right);
    return arti ? { en: line.en.slice(a.from, a.to).toLowerCase(), sin: q.right, arti, kal: line.en, ind: line.id || "", di: [a.from, a.to], w: q.wrong.slice(0, 3) } : null;
  }
  function mark(w, ok, now) {
    w.n += 1; w.at = now;
    if (!ok) { w.miss += 1; w.s = Math.max(0, w.s - 2); w.due = now; }
    else if (now >= w.due) { w.s = Math.min(L.WAIT.length - 1, w.s + 1); w.due = now + L.WAIT[w.s]; } // benar berkali-kali di hari yang sama dihitung sekali
  }
  /** Dipanggil sesudah satu soal Reading dijawab. Kata baru hanya masuk kalau jawabannya salah. */
  function note(learn, g, q, ok, now = Date.now()) {
    const x = info(g, q);
    if (!x) return null;
    const { en, ...rest } = x, was = learn.kosa[en];
    if (!was && ok) return null;
    const w = learn.kosa[en] = was ? { ...was, ...(ok ? {} : rest) } : { ...rest, s: 0, due: now, n: 0, miss: 0, at: now };
    mark(w, ok, now);
    const names = Object.keys(learn.kosa);
    if (names.length > MOST) delete learn.kosa[names.filter((k) => k !== en).sort((a, b) => learn.kosa[b].s - learn.kosa[a].s || learn.kosa[b].due - learn.kosa[a].due)[0]];
    return w;
  }
  const answer = (learn, en, ok, now = Date.now()) => { if (learn.kosa[en]) mark(learn.kosa[en], ok, now); };
  const all = (learn) => Object.entries(learn.kosa).map(([en, w]) => ({ en, kelas: kelas(en), kuat: w.s >= KUAT, ...w })).sort((a, b) => a.due - b.due || a.en.localeCompare(b.en));
  const due = (learn, now = Date.now()) => all(learn).filter((w) => w.due <= now);
  /** Satu putaran ulangan. Kata yang masih lemah ditanya arti Indonesianya dulu, sesudah itu bergantian dengan padanan Inggrisnya seperti di TOEFL. */
  function quiz(learn, most = 10, now = Date.now(), rnd = Math.random) {
    return due(learn, now).slice(0, most).map((w) => {
      const arti = w.s % 2 === 0 && w.w.every((x) => K.arti(x)), list = [w.sin, ...w.w].map((x, i) => ({ text: arti ? (i ? K.arti(x) : w.arti) : x, ok: !i }));
      for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
      return { ...w, mode: arti ? "arti" : "sinonim", options: list.map((x) => x.text), answer: list.findIndex((x) => x.ok) };
    });
  }
  return { KELAS, NAMA, KUAT, MOST, kelas, info, note, answer, all, due, quiz };
})();

if (typeof module !== "undefined") module.exports = KOSA;
