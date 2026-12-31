/* Kenapa pilihan yang lain salah, untuk Listening dan Reading. Tidak ada yang ditebak: yang ditulis hanya hal yang bisa dicek di teksnya, yaitu
   kata pilihan yang memang terdengar atau tertulis (lengkap dengan kalimatnya), kata yang tidak pernah ada, dan arti pilihan di soal arti kata. Diuji di uji/uji-jebakan.js. */
const JEBAKAN = (() => {
  "use strict";
  const ARTI = typeof ARTI_PILIHAN === "undefined" ? require("./arti-pilihan.js") : ARTI_PILIHAN;
  const list = (s) => new Set(s.split(" "));
  // Kata yang terlalu umum untuk dijadikan bukti
  const PLAIN = list("a an the and or but nor so if as at by for from in into of off on onto out over to up down with without about after again against all almost along already also always am among another any anyone anything are around away back be became because become becomes been before began begin being below best better between both bring brought came can cannot can't come comes could couldn't day days did didn't different do does doesn't doing don't done during each early either else enough even ever every everyone everything few find finds first found gave get gets getting give given gives go goes going gone good got great had has hasn't have haven't having he he'll he's her here hers him his how i i'd i'll i'm i've instead is isn't it it's its itself just keep keeps kept kind kinds knew know known knows last late later least less let like liked likes little long look looked looking lot made main mainly make makes making man man's many may maybe me mean means might mine more most much must my near need needed needs never new next no none not nothing now often old once one ones only other others our own part parts people perhaps person place places put quite rather really right said same saw say says see seem seems seen several she she'll she's should shouldn't show shows since some someone something soon sort speaker speakers start started starts still such sure take taken takes taking tell tells than that that's the their them themselves then there there's these they they'll they're thing things think thinks this those though thought through time times to together told too took toward try trying two type under until upon us use used uses using usually very want wanted wants was wasn't way ways we we'll we're well went were weren't what what's when where whether which while who whole whom whose why will win wish with woman woman's women men won't work would wouldn't yesterday yet you you'll you're your student students professor professors passage talk author today tomorrow tonight life lives live lived living named called happen happened happens become certain main true describe explain suggest argue prove compare support example examples point large small big allow allowed require required requires located add added ask asked prefer close closed worked working probably simply finally actually special important interesting anyone everybody somebody nobody number amount kinds call soon friend friends");
  const NUMBER = /\d|^(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\w+teen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundreds?|thousands?|millions?|billions?|half|quarter|dozen|first|second|third|\w+th|single|double|once|twice|once)$/;
  const ODD = [["buy", "bought"], ["sell", "sold"], ["leave", "left"], ["lose", "lost", "loss"], ["write", "wrote", "written"], ["speak", "spoke", "spoken", "speech"], ["teach", "taught"], ["catch", "caught"], ["think", "thought"], ["drive", "drove", "driven"], ["ride", "rode", "ridden"], ["eat", "ate", "eaten"], ["fly", "flew", "flown", "flight", "flies"], ["grow", "grew", "grown", "growth"], ["break", "broke", "broken"], ["choose", "chose", "chosen", "choice"], ["wear", "wore", "worn"], ["pay", "paid"], ["send", "sent"], ["spend", "spent"], ["build", "built"], ["sleep", "slept", "asleep"], ["feel", "felt"], ["meet", "met"], ["run", "ran"], ["fall", "fell", "fallen"], ["feed", "fed", "food"], ["hide", "hid", "hidden"], ["draw", "drew", "drawn"], ["throw", "threw", "thrown"], ["hold", "held"], ["hear", "heard"], ["read", "reader"], ["child", "children"], ["foot", "feet"], ["tooth", "teeth"], ["mouse", "mice"], ["leaf", "leaves"], ["life", "lives", "live", "living"], ["die", "died", "dying", "dead", "death"], ["freeze", "froze", "frozen"], ["steal", "stole", "stolen"], ["wake", "woke", "awake"], ["shake", "shook"], ["swim", "swam"], ["sing", "sang", "sung", "song"], ["drink", "drank", "drunk"], ["win", "won"], ["high", "height"], ["wide", "width"], ["strong", "strength"], ["deep", "depth"], ["warm", "warmth"], ["hot", "heat"], ["cost", "costly"], ["wolf", "wolves"], ["half", "halves"], ["lie", "lying", "lay"], ["tie", "tying"], ["begin", "began"], ["bear", "born"], ["forget", "forgot", "forgotten"], ["understand", "understood"], ["repay", "repaid"], ["dig", "dug"], ["shine", "shone"], ["spread", "spreads"], ["bad", "worse", "worst"], ["far", "farther", "further"], ["snowy", "snow"], ["sew", "sewn"], ["lend", "lent", "loan"], ["weigh", "weight"], ["fight", "fought"], ["seek", "sought"], ["prove", "proof"], ["advice", "advise"], ["believe", "belief"], ["paint", "painter"], ["see", "sight"], ["arise", "arose"], ["shoot", "shot"], ["strike", "struck"], ["bend", "bent"], ["bury", "burial"], ["hang", "hung"], ["ring", "rang", "rung"]];
  const FAMILY = new Map(ODD.flatMap((f) => f.map((w) => [w, f[0]])));
  const words = (t) => (t.replace(/[’]/g, "'").match(/[A-Za-z0-9]+(?:'[a-z]+)?/g) || []);
  /** Bentuk dasar kasar: ends, ended, ending, dan cities menjadi satu. */
  function stem(word) {
    const w = word.toLowerCase().replace(/'s$|'$/, "");
    if (FAMILY.has(w)) return FAMILY.get(w);
    let x = w.replace(/ies$|ied$/, "y").replace(/(ss|sh|ch|x|z)es$/, "$1").replace(/([a-z]{2}[^su])s$/, "$1");
    x = x.replace(/([a-z]{3,})(ing|ed)$/, "$1").replace(/([bdgklmnprt])\1$/, "$1").replace(/e$/, "");
    return FAMILY.get(x) || FAMILY.get(`${x}e`) || x;
  }
  /** Mungkin masih sekeluarga (visit, visitor). Dipakai supaya "tidak ada" tidak pernah dikatakan kalau meragukan. */
  const kin = (a, b) => a === b || (Math.min(a.length, b.length) >= 3 && (a.startsWith(b) || b.startsWith(a))) || (/^lea[fv]/.test(a) && /^lea[fv]/.test(b)) || (a.length >= 4 && b.length >= 4 && a.slice(0, 4) === b.slice(0, 4)) || (Math.min(a.length, b.length) >= 4 && (a.includes(b) || b.includes(a)));
  const Q = (x) => `"${x}"`;
  const cache = new WeakMap();
  /** Semua kata di satu teks, dengan kalimat dan letaknya. */
  function index(g) {
    if (!cache.has(g)) cache.set(g, g.lines.flatMap((l) => l.en.split(/(?<=[.?!]["”]?) +(?=["“A-Z])/)).map((s) => ({ text: s, at: words(s).map((w) => ({ w, s: stem(w) })) })));
    return cache.get(g);
  }
  /** Potongan kalimat di sekitar kata ke-i. */
  function near(sentence, i, before = 5, after = 6) {
    const spots = [...sentence.matchAll(/[A-Za-z0-9]+(?:['’][a-z]+)?/g)], from = Math.max(0, i - before), to = Math.min(spots.length - 1, i + after);
    const a = from <= 1 ? 0 : spots[from].index, b = to >= spots.length - 2 ? sentence.length : spots[to].index + spots[to][0].length;
    return `${a ? "... " : ""}${sentence.slice(a, b).replace(/["“”]/g, "'").replace(/[.,;:]$/, "")}${b < sentence.length ? " ..." : ""}`;
  }
  /** Kata pilihan yang ada di teks (kena) dan yang tidak pernah ada (kosong). Kata di jawaban yang benar dan di pertanyaan tidak dihitung. */
  function trace(q, g, option) {
    const skip = new Set([...words(q.right), ...words(q.q || "")].map(stem)), text = index(g), all = text.flatMap((s) => s.at.map((x) => x.s));
    const mine = [...new Map(words(option).filter((w) => !PLAIN.has(w.toLowerCase()) && !NUMBER.test(w.toLowerCase()) && w.length > 2).map((w) => [stem(w), w])).entries()].filter(([s]) => ![...skip].some((x) => kin(s, x)));
    return { hit: mine.filter(([s]) => all.includes(s)), none: mine.filter(([s]) => !all.some((x) => kin(s, x))).map(([, w]) => w), text };
  }
  const longest = (a) => [...a].sort((x, y) => y.length - x.length)[0];
  /** Kalimat yang paling banyak memuat kata-kata itu, dan letak kata pertamanya. */
  function best(text, stems) {
    const s = text.map((x) => ({ x, n: new Set(x.at.filter((y) => stems.includes(y.s)).map((y) => y.s)).size })).sort((a, b) => b.n - a.n)[0];
    return s && s.n ? { text: s.x.text, i: s.x.at.findIndex((y) => stems.includes(y.s)), word: s.x.at.find((y) => stems.includes(y.s)).w } : null;
  }
  const quote = (b) => Q(near(b.text, b.i));

  /** Kata ganti: pilihannya dimasukkan ke kalimatnya, supaya terasa tidak cocoknya. */
  function swap(q, g, option) {
    const m = q.q.match(/^The (?:word|pronoun) "([A-Za-z]+)"(?: in(?: the phrase| the sentence)? "([^"]+)")?/);
    if (!m) return "";
    const w = m[1].toLowerCase(), text = index(g), own = /^(its|their|his|her)$/.test(w), near2 = m[2] && m[2].replace(/\.\.\.|…/g, "").trim().toLowerCase();
    const lines = (q.at || []).map((i) => g.lines[i] && g.lines[i].en).filter(Boolean), pool = text.filter((s) => !lines.length || lines.some((l) => l.includes(s.text)));
    const s = near2 ? text.find((x) => x.text.toLowerCase().includes(near2)) : pool.filter((x) => x.at.some((y) => y.w.toLowerCase() === w)).length === 1 ? pool.find((x) => x.at.some((y) => y.w.toLowerCase() === w)) : null;
    if (!s || !s.at.some((y) => y.w.toLowerCase() === w)) return "";
    if (!near2 && s.at.filter((y) => y.w.toLowerCase() === w).length > 1) return "";
    const base = near2 ? s.at.findIndex((_, i) => s.at.slice(i, i + words(near2).length).map((y) => y.w.toLowerCase()).join(" ") === words(near2).join(" ")) : 0;
    const i = s.at.findIndex((y, k) => k >= Math.max(0, base) && y.w.toLowerCase() === w);
    if (i < 0) return "";
    const spots = [...s.text.matchAll(/[A-Za-z0-9]+(?:['’][a-z]+)?/g)], at = spots[i], who = i ? option : option[0].toUpperCase() + option.slice(1), put = own ? `${who}${/s$/.test(who) ? "'" : "'s"}` : who;
    const from = Math.max(0, i - 4), to = Math.min(spots.length - 1, i + 6), a = from <= 1 ? 0 : spots[from].index, b = to >= spots.length - 2 ? s.text.length : spots[to].index + spots[to][0].length;
    return `Kalau dimasukkan ke kalimatnya jadi ${Q(`${a ? "... " : ""}${s.text.slice(a, at.index)}${put}${s.text.slice(at.index + at[0].length, b)}`.replace(/["“”]/g, "'").replace(/[.,;:]$/, "") + (b < s.text.length ? " ..." : ""))}. Artinya tidak cocok.`;
  }
  // Bunyi mirip: ejaannya disederhanakan dulu (whole dan hole, write dan right), lalu beda paling banyak satu huruf
  const sound = (w) => w.toLowerCase().replace(/'s$/, "").replace(/^wh(?=o)/, "h").replace(/^wh/, "w").replace(/^kn/, "n").replace(/^wr/, "r").replace(/ph/g, "f").replace(/igh/g, "i").replace(/ck/g, "k").replace(/(.)\1/g, "$1").replace(/e$/, "").replace(/ea|ee|ie/g, "i").replace(/ai|ay/g, "a").replace(/oa|ow/g, "o");
  function close(a, b) {
    const x = sound(a), y = sound(b);
    if (x === y) return 0;
    if (Math.abs(x.length - y.length) > 1 || Math.min(x.length, y.length) < 2) return 9;
    const d = [...Array(x.length + 1).keys()].map((i) => [i, ...Array(y.length).fill(0)]); for (let j = 1; j <= y.length; j++) d[0][j] = j;
    for (let i = 1; i <= x.length; i++) for (let j = 1; j <= y.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1));
    return d[x.length][y.length];
  }
  /** Khusus soal bunyi mirip: kata pilihan dan kata di rekaman yang bunyinya hampir sama. */
  function alike(q, g, option) {
    if (g.kind !== "bunyi" && !(g.kind === "pendek" && /mirip|bunyi/i.test(q.why || ""))) return "";
    const heard = [...new Set(index(g).flatMap((s) => s.at.map((x) => x.w)))], pairs = words(option).filter((w) => w.length > 2 && !PLAIN.has(w.toLowerCase())).flatMap((w) => heard.filter((h) => h.length > 2 && h.toLowerCase() !== w.toLowerCase() && stem(h) !== stem(w)).map((h) => ({ w, h, d: close(w, h) }))).filter((p) => p.d < 1 || (p.d === 1 && !PLAIN.has(p.h.toLowerCase()))).sort((a, b) => a.d - b.d || b.w.length - a.w.length);
    return pairs.length ? `Bunyi ${Q(pairs[0].w)} mirip ${Q(pairs[0].h)} yang terdengar.` : "";
  }
  /** Alasan singkat kenapa pilihan itu salah, atau "" kalau tidak ada yang bisa dipastikan. */
  function why(q, g, option) {
    const read = !!q.type && g.kind !== "pendek";
    if (q.type === "kata") { const t = ARTI[option.toLowerCase()]; return t ? `Artinya ${Q(t)}.` : ""; }
    if (q.type === "letak") { const head = option.replace(/["“”]/g, "").replace(/ *(\.\.\.|…)$/, ""), l = g.lines.find((x) => x.en.replace(/["“”]/g, "").startsWith(head)); return l ? `Artinya: ${l.id}` : ""; }
    if (q.type === "rujuk") { const t = swap(q, g, option); if (t) return t; }
    if (!read) { const t = alike(q, g, option); if (t) return t; }
    const { hit, none, text } = trace(q, g, option), stems = hit.map(([s]) => s), b = stems.length ? best(text, stems) : null, place = read ? "bacaan" : "rekaman", gone = longest(none);
    if (q.type === "kecuali") { // kutipannya hanya dari kalimat bukti soal ini, supaya tidak mengutip kalimat lain yang kebetulan memakai kata yang sama
      const proof = (q.at || []).map((i) => g.lines[i] && g.lines[i].en).filter(Boolean), c = stems.length ? best(text.filter((s) => proof.some((l) => l.includes(s.text))), stems) : null;
      return c ? `Ini disebut di bacaan: ${quote(c)}.` : "Ini disebut di bacaan, jadi bukan yang dicari.";
    }
    if (q.type === "ide" && b) {
      const word = hit[0][1], n = text.filter((s) => s.at.some((y) => y.s === hit[0][0])).length;
      if (n * 3 <= text.length) return `Kata ${Q(word)} hanya ada di ${n} dari ${text.length} kalimat, jadi bukan pokok seluruh bacaan.`;
    }
    if (b && gone) return `Kata ${Q(b.word)} memang ${read ? "tertulis" : "terdengar"}, tetapi ${Q(gone)} tidak ada.`;
    if (b) return `Meminjam kata ${Q(b.word)} dari ${quote(b)}, tetapi tidak menjawab pertanyaannya.`;
    return gone ? `Kata ${Q(gone)} tidak ada di ${place}.` : "";
  }
  /** Alasan untuk semua pilihan yang salah: [hurufnya, pilihannya, alasannya]. */
  const rest = (q, g) => (!g || !g.lines ? [] : (q.options || q.wrong).map((t, i) => [q.options ? "ABCD"[i] : "", t, t === q.right ? "" : why(q, g, t)]).filter((x) => x[2]));
  return { why, rest, trace, stem, words, index, close };
})();

if (typeof module !== "undefined") module.exports = JEBAKAN;
