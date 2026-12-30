/* Aturan grammar untuk kalimat lisan, tanpa AI: kesalahan yang khas untuk orang Indonesia.
   Setiap aturan: [pola, penggantinya, alasannya]. Aturannya sengaja hati-hati: lebih baik melewatkan satu kesalahan daripada menyalahkan kalimat yang benar.
   Diuji di uji/uji-koreksi.js dengan ribuan kalimat yang benar. */
const GRAMMAR = (() => {
  "use strict";
  const list = (s) => s.trim().split(/\s+/);
  const any = (l) => [...l].sort((a, b) => b.length - a.length).join("|");

  // ---------- Kata ----------
  const IRREGULAR = `become became become|begin began begun|bite bit bitten|blow blew blown|break broke broken|bring brought brought|build built built|buy bought bought|catch caught caught|choose chose chosen|come came come|do did done|draw drew drawn|drink drank drunk|drive drove driven|eat ate eaten|fall fell fallen|feel felt felt|fight fought fought|find found found|fly flew flown|forget forgot forgotten|get got gotten|give gave given|go went gone|grow grew grown|have had had|hear heard heard|hold held held|keep kept kept|know knew known|lead led led|leave left left|lend lent lent|lose lost lost|make made made|mean meant meant|meet met met|pay paid paid|ride rode ridden|ring rang rung|run ran run|say said said|see saw seen|sell sold sold|send sent sent|show showed shown|sing sang sung|sit sat sat|sleep slept slept|speak spoke spoken|spend spent spent|stand stood stood|steal stole stolen|swim swam swum|take took taken|teach taught taught|tell told told|think thought thought|throw threw thrown|understand understood understood|wake woke woken|wear wore worn|win won won|write wrote written`.split("|").map(list);
  const REGULAR = list(`accept add agree allow appear apply arrive ask attend avoid believe borrow call carry celebrate change chat clean climb close collect communicate complain consider continue cook cry dance decide describe develop die discuss earn enjoy enter exercise expect explain finish follow graduate happen hate help hope imagine improve include introduce invite join jump kick laugh learn like listen live look love miss move need open order pack paint park pass plan plant play practice pray prefer prepare promise protect receive relax remember repeat return save seem share smile solve start stay stop study succeed suggest support talk taste thank translate travel try turn use visit wait walk want wash watch wish work worry`);
  const SAME = list("cut put read hit let hurt cost shut set"); // bentuk lampaunya sama, jadi tidak bisa ditebak dari bentuknya
  const vowel = (c) => /[aeiou]/.test(c);
  const twice = new Set(list("stop plan chat"));
  const s3 = (v) => (v === "have" ? "has" : v === "do" ? "does" : v === "go" ? "goes" : /[^aeiou]y$/.test(v) ? `${v.slice(0, -1)}ies` : /(?:s|sh|ch|x|z)$/.test(v) ? `${v}es` : `${v}s`);
  const ed = (v) => (/e$/.test(v) ? `${v}d` : /[^aeiou]y$/.test(v) ? `${v.slice(0, -1)}ied` : twice.has(v) ? `${v}${v[v.length - 1]}ed` : `${v}ed`);
  const double = new Set([...twice, ...list("begin get forget run sit swim win cut put hit let shut set")]);
  const ing = (v) => (v === "die" ? "dying" : v === "be" ? "being" : /[^e]e$/.test(v) ? `${v.slice(0, -1)}ing` : double.has(v) ? `${v}${v[v.length - 1]}ing` : `${v}ing`);
  const PAST = {}, DONE = {};
  IRREGULAR.forEach(([b, p, d]) => { PAST[b] = p; DONE[b] = d; });
  REGULAR.forEach((v) => { PAST[v] = DONE[v] = ed(v); });
  const BASE = Object.keys(PAST), turn = (f, l = BASE) => Object.fromEntries(l.map((v) => [f(v), v]));
  const FROM_S = turn(s3), FROM_ING = turn(ing, [...BASE, ...SAME]), FROM_PAST = turn((v) => PAST[v]);
  const WRONG_PAST = Object.fromEntries([...IRREGULAR.filter(([b]) => !/^(?:show|ring|find|fall|lead|fly|lend|spend|leave|see)$/.test(b)).map(([b, p]) => [ed(b), p]), ["forgetted", "forgot"], ["getted", "got"], ["runned", "ran"], ["swimmed", "swam"], ["cutted", "cut"], ["putted", "put"], ["hurted", "hurt"], ["costed", "cost"]]);
  // Verb yang bukan benda juga, jadi aman ditebak dari letaknya
  const PLAIN = list("become begin bring buy choose come do draw eat find forget get give go have hear keep know learn leave make meet pay read say see sell send sing sit speak spend swim take teach tell think understand wear win write accept add agree allow apply arrive ask attend avoid believe borrow carry celebrate communicate continue decide describe develop discuss earn enjoy enter explain follow graduate improve introduce invite join listen prepare receive relax remember save solve succeed suggest");
  const STATE = "think|know|believe|hope|remember|guess|mean|feel|like|love|want|need|miss|prefer|understand|wish|seem|agree|hate";

  const SHORT = list("tall short big small old young hot cold cheap fast slow hard easy smart rich poor strong weak long high low near nice clean dark bright happy busy heavy healthy pretty funny early late close deep wide large lazy dirty noisy safe quiet cool warm good bad far");
  const ODD = { good: ["better", "best"], bad: ["worse", "worst"], far: ["farther", "farthest"] };
  const more = (a, k = 0) => (ODD[a] ? ODD[a][k] : `${/e$/.test(a) ? a.slice(0, -1) : /[^aeiou]y$/.test(a) ? `${a.slice(0, -1)}i` : /^(?:big|hot|sad|fat|thin|wet)$/.test(a) ? a + a[a.length - 1] : a}${k ? "est" : "er"}`);
  const COMP = SHORT.map((a) => more(a)), SUPER = SHORT.map((a) => more(a, 1));
  const ADJ = list("beautiful handsome smart clever lazy shy strong weak tall short young old rich poor famous friendly good bad big small nice great new expensive cheap delicious difficult easy important interesting boring funny kind polite honest quiet busy clean dirty dangerous safe happy sad healthy comfortable popular modern traditional simple special long hot cold large pretty perfect wonderful amazing patient serious creative active talented successful independent responsible");
  // Hanya kata yang tidak mungkin verb, jadi "I hungry" pasti kurang am
  const FEEL = list("hungry thirsty happy sad tired sick busy sleepy angry afraid ready beautiful handsome smart clever lazy shy nervous strong weak tall young rich famous friendly late proud sure lucky healthy careful patient lonely glad");
  const COLOR = "red|blue|black|white|green|yellow|brown|grey|gray|pink|purple";

  const KIN = list("father mother dad mom brother sister uncle aunt cousin grandfather grandmother grandma grandpa husband wife son daughter friend teacher roommate classmate neighbor boss lecturer boyfriend girlfriend baby nephew niece");
  const JOB = list("student teacher engineer doctor nurse farmer driver programmer beginner freelancer manager designer writer singer lawyer dentist policeman soldier businessman housewife chef journalist accountant lecturer pilot waiter waitress leader member tailor trader seller translator technician secretary scientist dancer actor actress musician photographer guide");
  const THINGS = list("book car house room door window table chair phone laptop computer bag pen pencil picture photo movie film song story game lesson class course exam test question answer idea problem plan dream job company office school university campus city town village country place building hotel restaurant shop store market mosque hospital park beach mountain river field road street bridge bus train bicycle bike motorcycle ticket language word sentence letter message meeting hobby subject reason thing animal cat dog bird cow goat tree flower garden farm shirt dress hat jacket key cup plate bottle box egg apple banana mango habit rule mistake goal skill project report speech interview event party holiday trip journey festival team player customer tourist visitor group family novel comic shoe color island temple");
  const UNIT = list("minute hour day week month year");
  const PEOPLE = list("boy girl man woman child person parent");
  const ONE = [...new Set([...KIN, ...JOB, ...THINGS, ...UNIT, ...PEOPLE])];
  const MANY = { man: "men", woman: "women", child: "children", person: "people", policeman: "policemen", businessman: "businessmen", housewife: "housewives", wife: "wives" };
  const plural = (w) => MANY[w] || (/[^aeiou]y$/.test(w) ? `${w.slice(0, -1)}ies` : /(?:s|sh|ch|x)$/.test(w) ? `${w}es` : `${w}s`);
  const FROM_MANY = Object.fromEntries(ONE.map((w) => [plural(w), w]));
  const MASS = { informations: "information", advices: "advice", homeworks: "homework", furnitures: "furniture", equipments: "equipment", luggages: "luggage", knowledges: "knowledge", moneys: "money", foods: "" };
  delete MASS.foods;
  const UNCOUNT = "information|advice|homework|money|furniture|equipment|luggage|knowledge|news|water|time|traffic|music|rice|fun";

  const ONEs = any(ONE), MANYs = any(Object.keys(FROM_MANY)), KINs = any(KIN), KINPL = any([...KIN, "parent", "child", "student"].map(plural)), BASEs = any(BASE), PLAINs = any(PLAIN), Ss = any(Object.keys(FROM_S)), INGs = any(Object.keys(FROM_ING)), ADJs = any([...new Set([...ADJ, ...SHORT.filter((a) => !/^(?:far|near|close|low|late|early)$/.test(a))])]), FEELs = any(FEEL);
  const NUMBER = "two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty|thirty|forty|fifty|hundred|[2-9]|[1-9]\\d{1,2}";
  const ADV = "(?:(?:always|usually|often|sometimes|never|also|really|still|only|rarely|seldom|just|even) )?";
  const MY = "(?:my|our|his|her|your|their)";
  const MODAL = "can|could|will|would|should|must|may|might|can't|cannot|couldn't|won't|wouldn't|shouldn't";
  /** Sesudah kata ini, frasa bendanya sudah selesai. */
  const END = "(?=\\s*(?:$|[.,!?;:]|(?:and|or|but|in|on|at|from|for|to|with|of|that|who|which|are|were|is|was|have|has|had|can|will|because|when|every|last|yesterday|today|tomorrow|ago|now|here|there|near|during|before|after|about|so|by|than|if|like|live|while|until|since|then|too|also|next|without|as|again|all)\\b))";
  const UNITS = "minutes?|hours?|days?|weeks?|months?|years?";
  const LAST = `(?:yesterday|last (?:night|week|month|year|weekend|semester|holiday|monday|tuesday|wednesday|thursday|friday|saturday|sunday)|(?:(?:a|an|one|a few|some|${NUMBER}) )(?:${UNITS}) ago|in (?:19\\d\\d|20[01]\\d|202[0-4]))`;
  const LANGS = "english|indonesian|javanese|arabic|japanese|korean|mandarin|french|german";
  const SPORT = "football|badminton|basketball|volleyball|tennis|soccer|chess|futsal";

  // ---------- Letak ----------
  /** Kata-kata sebelum posisi ini, yang terdekat di belakang. */
  const back = (s, at, n = 1) => (s.slice(0, at).toLowerCase().match(/[a-z0-9']+|[.,!?;:]/g) || []).slice(-n);
  const HELP = /^(?:do|does|did|can|could|will|would|shall|should|may|might|must|let|make|makes|made|help|helps|helped|is|was|are|were|am|has|have|had|don't|doesn't|didn't|can't|couldn't|won't|wouldn't|shouldn't|isn't|aren't|wasn't|weren't|haven't|hasn't|than|as)$/;
  const LINK = /^(?:and|but|because|so|when|if|that|then|while|although|though|think|thought|said|says|say|believe|know|knows|hope|sure|now|today|after|before|where|since|until|or|why|how|what|actually|maybe|usually|sometimes|[.,!?;:])$/;
  /** Awal anak kalimat: di depan, sesudah koma, atau sesudah kata sambung. "My father and my mother cook": pelakunya dua, jadi bukan. */
  function fresh(s, at) {
    const [b, a] = [back(s, at)[0], back(s, at, 2)[0]];
    if (!b) return true;
    if (!LINK.test(b)) return false;
    return !(/^(?:and|or)$/.test(b) && (new RegExp(`^(?:${ONEs}|${MANYs}|i|you|he|she|we|they|me|him|her|them|people)$`).test(a || "") || /^[A-Z]/.test(s.slice(0, at).match(/(\S+)\s+\S+\s*$/)?.[1] || "")));
  }
  const after = (s, at, re) => re.test(back(s, at)[0] || "");
  /** Tidak didahului kata bantu, misalnya "does she like". "Suggest that he go" juga benar. */
  const free = (s, at) => !after(s, at, HELP) && !(back(s, at)[0] === "not" && HELP.test(back(s, at, 2)[0])) && !/\b(?:suggest|recommend|insist|demand|require|request|propose|important|essential|necessary)\w*(?: that)? $/i.test(s.slice(0, at)) && !(/^(?:and|or)$/.test(back(s, at)[0]) && !fresh(s, at));
  /** Isi anak kalimat sebelum posisi ini. */
  const clause = (s, at) => s.slice(0, at).split(/[.,!?;:]|\b(?:and|but|because|so|when|if|that|while)\b/i).pop();
  const isQ = (s) => /\?\s*$/.test(s);

  const RULES = [];
  /** Lanjutan anak kalimat yang sama, tanpa kata sambung. */
  const SAME_PART = "((?:(?!\\b(?:what|that|who|when|if|because|how|and|but|so|which|where|than|will|before|after|since|while|about)\\b)[^.?!,])*)";
  /** test menerima (kalimat, posisi, potongan). Kalau hasilnya false, kalimatnya dibiarkan. */
  const rule = (re, to, why, test = null) => RULES.push([new RegExp(re, "gi"), (...a) => {
    const k = a.findIndex((x, i) => i && typeof x === "number"), s = a[k + 1], m = a[0], g = a.slice(1, k);
    if (test && !test(s, a[k], g, m)) return m;
    const out = typeof to === "function" ? to(...g.map((x) => x || "")) : to.replace(/\$(\d)/g, (_, i) => g[i - 1] || "");
    return /^[A-Z]/.test(m) && /^[a-z]/.test(out) ? out[0].toUpperCase() + out.slice(1) : out;
  }, why]);
  const low = (f) => (...a) => f(...a.map((x) => (x || "").toLowerCase()));
  const start = (s, at) => fresh(s, at), begin = (s, at) => !back(s, at)[0] || /[.!?]/.test(back(s, at)[0]);

  // ---------- Bentuk kata yang tidak ada ----------
  rule(`\\b(${any(Object.keys(WRONG_PAST))})\\b`, low((v) => WRONG_PAST[v]), "Bentuk lampau kata ini tidak beraturan.");
  rule("\\b(childs|childrens)\\b", "children", "Jamak \"child\" adalah \"children\".");
  rule("\\b(mans|womans|foots|tooths)\\b", low((w) => ({ mans: "men", womans: "women", foots: "feet", tooths: "teeth" }[w])), "Jamak kata ini tidak beraturan.");
  rule("\\b(many|some|most|young|old) peoples\\b", "$1 people", "\"People\" sudah jamak, jadi tanpa s.");
  rule("\\b(long|short|black|curly|straight|brown|beautiful) hairs\\b", "$1 hair", "\"Hair\" untuk rambut di kepala tidak memakai s.");
  rule(`\\b(${any(Object.keys(MASS))}) (are|were|have)\\b`, low((w, v) => `${MASS[w]} ${{ are: "is", were: "was", have: "has" }[v]}`), "Benda ini tidak bisa dihitung, jadi tanpa s.");
  rule(`\\b(?:many|several|${NUMBER}) (${any(Object.keys(MASS))})\\b`, low((w) => `a lot of ${MASS[w]}`), "Benda ini tidak bisa dihitung, jadi tanpa s.");
  rule(`\\b(${any(Object.keys(MASS))})\\b`, low((w) => MASS[w]), "Benda ini tidak bisa dihitung, jadi tanpa s.");
  rule(`\\b(?:a|an) (information|advice|homework|money|furniture|equipment|luggage|knowledge(?! of\\b))\\b${END}`, "some $1", "Benda ini tidak bisa dihitung, jadi tidak memakai \"a\" atau \"an\".");

  // ---------- Pertanyaan ----------
  const WH = "(?:what time|what|where|when|why|how|who|how often|how long)", WHAT = "what (?!(?:do|does|did|can|could|will|would|shall|should|may|might|must|is|are|was|were|am|have|has|had|if|about|not|makes?|made|helps?|helped|keeps?|kept|lets?|brings?|brought|gives?|happens?|happened)\\b)\\w+";
  rule("^do (i|you|we|they) can\\b", "can $1", "\"Can\" langsung di depan, tanpa \"do\".");
  rule(`^(?:do|did|are) (you|they|we) (?:have )?ever (been|${any(BASE.filter((v) => DONE[v] !== v).map((v) => DONE[v]))})\\b`, "have $1 ever $2", "Untuk \"pernahkah\", pakai \"have you ever\" dan bentuk ketiga.");
  rule(`^are (you|they) (have|want|know|need|understand|think|love|live|go|study|work|speak|agree|like(?! (?:my|your|his|her|the|a|him|me|this|that|them|us|other|each)\\b))\\b`, "do $1 $2", "Kalau sudah ada kata kerja, pertanyaannya memakai \"do\", bukan \"are\".");
  rule(`^is (he|she) (have|want|know|need|understand|love|live|go|study|work|speak)\\b`, "does $1 $2", "Kalau sudah ada kata kerja, pertanyaannya memakai \"does\", bukan \"is\".");
  rule(`(^|\\b${WH} )do (he|she|it|my (?:${KINs}))\\b`, "$1does $2", "Untuk satu orang (he, she, it), pakai \"does\".");
  rule(`(^|\\b${WH} )does (they|we|you|i|my (?:${KINPL}))\\b`, "$1do $2", "Untuk I, you, we, they, pakai \"do\".");
  rule(`(^|\\b${WH} )(does|do|did) (i|you|we|they|he|she|it|(?:my|your|the) (?:${ONEs})) ${ADV}(${any([...Object.keys(FROM_S), ...Object.keys(FROM_PAST).filter((v) => !BASE.includes(v))])})\\b`, low((w, d, p, v) => `${w}${d} ${p} ${FROM_S[v] || FROM_PAST[v]}`), "Setelah do, does, did, kata kerjanya kembali ke bentuk dasar.", (s, at, g) => !/^(?:left)$/i.test(g[3]));
  rule(`(^|\\b${WH} )(do|does) (you|they|we|i|he|she) (?!(?:${STATE})\\b)(${BASEs})\\b${SAME_PART} (${LAST})`, low((w, d, p, v, m, t) => `${w}did ${p} ${v}${m} ${t}`), "Waktunya sudah lewat, jadi pertanyaannya memakai \"did\".", (s, at, g) => !/\b(?:what|that|who|when|if|because|about|how)\b/i.test(g[4]));
  rule(`^(${WH}) (you|they|we|i|he|she) (have|has) (been|${any(BASE.filter((v) => DONE[v] !== v).map((v) => DONE[v]))})\\b`, low((w, p, h, v) => `${w} ${/^s?he$/.test(p) ? "has" : "have"} ${p} ${v}`), "Di pertanyaan, \"have\" berada sebelum pelakunya.", isQ);
  rule("^(what|who|where) (your|his|her|their|our) ((?:(?:favorite|best|full|new) )?[a-z]+)(?=\\?$)", "$1 is $2 $3", "Pertanyaan ini butuh \"is\".");
  rule(`^(${WH}|${WHAT}) (you|they|we|i|he|she) not (${BASEs})\\b(?=.*\\?)`, low((w, p, v) => `${w} DO ${p} ${v}`), "Di pertanyaan, \"don't\", \"doesn't\", atau \"didn't\" berada sebelum pelakunya.");
  rule(`^(${WH}|${WHAT}) (you|they|we|i|he|she) (${BASEs}|${Ss})\\b(?=[^.!]*\\?)`, low((w, p, v) => `${w} DOES ${p} ${FROM_S[v] || v}`), "Pertanyaan butuh \"do\", \"does\", atau \"did\" sebelum pelakunya.", (s, at, g) => !/\b(?:is|are|was|were|will|can)\b/i.test(s.slice(at + 4)));
  RULES.push([/\bDO(ES)? (i|you|we|they|he|she)\b(.*)$/g, (m, not, p, rest) => { const past = new RegExp(`\\b${LAST}`, "i").test(rest), d = past ? "did" : /^s?he$/.test(p) ? "does" : "do"; return `${d}${not ? "" : "n't"} ${p}${rest}`; }, null]);

  // ---------- Kalau dan karena ----------
  rule(`^(if|when) (i|you|we|they|he|she|it|my (?:${KINs})) will (?!excuse)(${BASEs}|rain|snow|be)\\b`, (c, p, v) => { const x = v.toLowerCase(), one = !/^(?:i|you|we|they)$/i.test(p); return `${c} ${p} ${x === "be" ? (/^i$/i.test(p) ? "am" : one ? "is" : "are") : one ? s3(x) : x}`; }, "Setelah \"if\" dan \"when\" untuk masa depan, pakai bentuk sekarang tanpa \"will\".");
  rule("^because ([^,.?!]+), so (?=(?:i|we|he|she|they|it|my|the|you|our)\\b)", "because $1, ", "Cukup satu kata sambung: \"because\" atau \"so\".");
  rule("^((?:even )?though) ([^,.?!]+),? but (?=(?:i|we|he|she|they|it|my|the|you|our)\\b)", "$1 $2, ", "Cukup satu kata sambung: \"though\" atau \"but\".");
  rule("^beside (that|this)\\b", "besides $1", "\"Selain itu\" adalah \"besides that\". \"Beside\" berarti di samping.");
  rule("\\baccording to me\\b", "in my opinion", "\"Menurut saya\" adalah \"in my opinion\".");

  // ---------- Milik dan pelaku ----------
  rule("\\b(?:the|a|an) (my|your|his|our|their)\\b", "$1", "Kata milik tidak memakai \"the\" atau \"a\".");
  rule("\\b(he|she|i|they) (name|hobby|job|house|family|dream|phone|age|hometown) (is|was)\\b", low((p, n, v) => `${{ he: "his", she: "her", i: "my", they: "their" }[p]} ${n} ${v}`), "Untuk milik, pakai my, his, her, atau their.");
  rule(`\\b(my|our) (${KINs}) (hobby|name|job|house|car|birthday|phone|family|dream|age|shop|office|village|room) (is|was)\\b`, "$1 $2's $3 $4", "Untuk milik seseorang, tambahkan 's.");
  rule("\\bmy name (?!is\\b|was\\b)([a-z]+)", "my name is $1", "Setelah \"my name\" butuh \"is\".", (s, at, g) => /^[A-Z]/.test(g[0]));
  rule("\\bmy (?:hobby are|hobbies is)\\b", "my hobbies are", "\"Hobbies\" jamak, jadi pasangannya \"are\".", (s, at) => !after(s, at, /^of$/));
  rule(`\\b(my|our) (${KINs}) (?:he|she) `, "$1 $2 ", "Pelakunya cukup disebut satu kali.", start);
  rule(`\\b(my|our) (${KINPL}) they `, "$1 $2 ", "Pelakunya cukup disebut satu kali.", start);

  // ---------- Setelah can, will, must ----------
  rule(`\\b(${MODAL}) (?:not )?to (${BASEs}|be|rest|sleep)\\b`, "$1 $2", "Setelah can, must, should, will langsung kata kerja, tanpa \"to\".", (s, at) => !after(s, at, /^(?:the|a|his|her|my|own|strong|free)$/));
  rule(`\\b(?:am|is|are) can\\b`, "can", "\"Can\" tidak didahului am, is, atau are.");
  rule(`\\b(will|would) going to (${BASEs}|be)\\b`, "$1 $2", "Pilih salah satu: \"will\" atau \"am going to\".");
  rule(`\\b(${MODAL}) (not )?(${INGs})\\b`, low((m, n, v) => `${m} ${n}${FROM_ING[v]}`), "Setelah can, will, must, should, kata kerjanya bentuk dasar.", (s, at, g) => !after(s, at, /^(?:the|a|his|her|my)$/) && !/^(?:meaning|building|feeling|being)$/i.test(g[2]));
  rule(`\\b(${MODAL}) (not |always |never |also |still )?(${any([...Object.keys(FROM_S), ...Object.keys(FROM_PAST).filter((v) => !BASE.includes(v) && !/^(?:left|felt|found|saw|ground|fell)$/.test(v))])})\\b`, low((m, a, v) => `${m} ${a}${FROM_S[v] || FROM_PAST[v]}`), "Setelah can, will, must, should, kata kerjanya bentuk dasar.", (s, at) => !after(s, at, /^(?:the|a|his|her|my|this|that|free|good|trash)$/));
  rule(`\\b(${MODAL}) (not |very |always )?(${FEELs}|difficult|easy|careful|successful|useful|boring|expensive)\\b(?=\\s*(?:$|[.,!?]|(?:and|but|because|to|of|at|in|on|with|about|for|when|if|so|that|today|now|like)\\b))`, (m, a, w) => (/^very/i.test(a) ? `${m} be ${a}${w}` : `${m} ${a}be ${w}`), "Sebelum kata sifat, setelah will, must, can, butuh \"be\".", (s, at, g) => !after(s, at, /^(?:the|a|his|her|my)$/));
  rule("\\b(can|can't|cannot) (?=(?:" + LANGS + ")\\b)", "$1 speak ", "Setelah \"can\" butuh kata kerja: \"speak English\".");
  rule("\\b(will|can|to|must|should) success\\b", "$1 succeed", "\"Success\" adalah benda. Kata kerjanya \"succeed\".");
  rule("\\bhope can\\b", "hope I can", "Setelah \"hope\" butuh pelakunya: \"I hope I can\".");

  // ---------- Am, is, are dengan kata kerja ----------
  const NOTBE = "open|close|clean|present|set|like|cook|pass|work|need|love|help|plan";
  const beVerb = any(BASE.filter((v) => !list(NOTBE.replace(/\|/g, " ")).includes(v)));
  const TASTE = "taste|look|sound|smell|feel|seem";
  rule(`\\b(is|was) (${TASTE}) (?=(?:very |so |really )?(?:${ADJs}))`, low((b, v) => `${b === "is" ? s3(v) : PAST[v]} `), "Kalau sudah ada kata kerja, \"is\" tidak dipakai.");
  rule("\\b(it|this|that) is make(?:s)? ", "$1 makes ", "Kalau sudah ada kata kerja, \"is\" tidak dipakai.");
  rule(`\\b(i am|i'm|we are|we're|they are|they're|you are|you're) not (${beVerb}|like(?! (?:my|your|his|her|the|a|an|him|me|this|that|them|us|other|others|those|these|you)\\b))\\b`, (p, v) => `${p.split(/[ ']/)[0]} don't ${v.toLowerCase()}`, "Untuk \"tidak\" sebelum kata kerja, pakai \"don't\".");
  rule(`\\b(he|she)(?: is|'s) not (${beVerb})\\b`, "$1 doesn't $2", "Untuk \"tidak\" sebelum kata kerja, pakai \"doesn't\".");
  rule(`\\b(i am|i'm|we are|we're|they are|they're) ${ADV}((?:${beVerb})\\b|work (?=(?:in|at|for|as|with)\\b)|help (?=(?:my|the|him|her|them)\\b)|cook (?=(?:rice|food|for|dinner|lunch)\\b))`, (p, v) => `${p.split(/[ ']/)[0]} ${v.toLowerCase()}`, "Kalau sudah ada kata kerja, am, is, are tidak dipakai.", (s, at) => !after(s, at, /^(?:who|what)$/));
  rule(`\\b(he is|he's|she is|she's|${MY} (?:${KINs}) is) ${ADV}((?:${beVerb})\\b|work (?=(?:in|at|for|as|with)\\b))`, (p, v) => `${p.replace(/(?: is|'s)$/i, "")} ${s3(v.trim().toLowerCase())}${/ $/.test(v) ? " " : ""}`, "Kalau sudah ada kata kerja, \"is\" tidak dipakai. Untuk satu orang, kata kerjanya ditambah s.");
  rule(`\\b(he|she) is like (?=(?:${SPORT}|music|coffee|tea|rice|movies|reading|swimming|cooking|to)\\b)`, "$1 likes ", "\"Like\" di sini kata kerja, jadi tanpa \"is\".");
  rule(`\\b(i|he|she|it|we|they|you|${MY} (?:${KINs})) (?:was|were) (${any(BASE.filter((v) => PAST[v] !== v && !/^(?:open|close|clean|like|run|come|become|set)$/.test(v)))})\\b`, (p, v) => `${p} ${PAST[v.toLowerCase()]}`, "Kalau sudah ada kata kerja, was dan were tidak dipakai. Kata kerjanya saja yang memakai bentuk lampau.");
  rule("\\b(?:was|am|were|is) graduated (from|in)\\b", "graduated $1", "\"Graduate\" sudah kata kerja, jadi cukup \"graduated\".");

  rule(`\\b(have|has|had|'ve) been (${beVerb})\\b(?! (?:by|from)\\b)`, (h, v) => `${h} been ${ing(v.toLowerCase())}`, "Setelah \"have been\", kata kerjanya memakai -ing.", (s, at, g) => DONE[g[1].toLowerCase()] !== g[1].toLowerCase());
  rule(`\\bhave (you|they|we) been (${beVerb})\\b(?=.*\\?)`, (p, v) => `have ${p} been ${ing(v.toLowerCase())}`, "Setelah \"have been\", kata kerjanya memakai -ing.", (s, at, g) => DONE[g[1].toLowerCase()] !== g[1].toLowerCase());
  rule(`\\b(${MY} (?:(?:biggest |big )?dream|goal|plan|target|hope|job|duty)) is (${PLAINs}|work|help|study|travel|visit)\\b`, "$1 is to $2", "Setelah \"my dream is\", kata kerjanya memakai \"to\".");

  // ---------- Kurang am, is, are ----------
  const be = (p) => (/^i$/i.test(p) ? "am" : /^(?:we|they|you)$/i.test(p) ? "are" : "is");
  rule(`\\b(i|he|she|we|they) ((?:very |so |really |not |too |not very )?)(${FEELs})\\b(?=\\s*(?:$|[.,!?]|(?:and|but|because|to|of|at|in|on|with|about|for|when|if|so|that|today|now|yesterday|after|before|every|always)\\b))`, (p, a, w) => `${p} ${be(p)} ${a}${w}`, "Sebelum kata sifat butuh am, is, atau are.", free);
  rule(`\\b(i|he|she|we|they) (very|so) (${ADJs})\\b(?! (?:that|much|many)\\b)`, (p, a, w) => `${p} ${be(p)} ${a} ${w}`, "Sebelum kata sifat butuh am, is, atau are.", free);
  rule(`\\b(i|he|she|we|they) from (?=[a-z])`, (p) => `${p} ${be(p)} from `, "Untuk asal, pakai am, is, atau are: \"I am from\".", (s, at) => free(s, at) && !after(s, at, /^(?:and|or|like)$/));
  rule(`\\b(my|our) (${KINs}) ((?:very |so |really )?)(${FEELs})\\b(?=\\s*(?:$|[.,!?]|(?:and|because|today|now|with|at)\\b))`, "$1 $2 is $3$4", "Sebelum kata sifat butuh \"is\".", start);
  rule(`^(the|my|this|our) ([a-z]+) (very|so) (${ADJs})\\b`, (d, w, a, x) => `${d} ${w} ${/[^s]s$/.test(w) ? "are" : "is"} ${a} ${x}`, "Sebelum kata sifat butuh is atau are.", (s, at, g) => !/^(?:is|are|was|were|am|very|not|only|look|looks|feel|feels|felt|looked|became|sounds|seems|seemed|said)$/i.test(g[1]));
  rule(`\\bit (very|so|really) (${ADJs})\\b`, "it is $1 $2", "Sebelum kata sifat butuh \"is\".", start);
  const HABIT = /\b(?:every|always|usually|often)\b/i;
  rule(`\\b(i|we|they) (${INGs})\\b`, (p, v) => `${p} ${FROM_ING[v.toLowerCase()]}`, "Untuk kebiasaan, pakai kata kerja bentuk dasar.", (s, at) => free(s, at) && HABIT.test(s) && !after(s, at, /^(?:and|or)$/));
  rule(`\\b(i|he|she|we|they) (not )?(${INGs})\\b`, (p, n, v) => `${p} ${be(p)} ${n}${v}`, "Bentuk -ing butuh am, is, atau are.", (s, at, g) => free(s, at) && !/^(?:feeling|building|meaning|being)$/i.test(g[2]) && !after(s, at, /^(?:and|or)$/));
  rule(`\\b(i|he|she|we|they|my (?:${KINs})) born\\b`, (p) => `${p} ${/^(?:we|they)$/i.test(p) ? "were" : "was"} born`, "\"Lahir\" adalah \"was born\".", free);
  const CROWD = `many|some|several|a lot of|${NUMBER}`;
  rule(`(^|[,.] |\\b(?:in|at|near) (?:my|our|the|this) (?:[a-z]+ )?[a-z]+,? |\\bbut )there (${CROWD}) ((?:${ADJs}) )?(?=(?:${any(Object.keys(FROM_MANY).filter((w) => !UNIT.includes(FROM_MANY[w])))})\\b)`, "$1there are $2 $3", "\"Ada\" untuk benda jamak adalah \"there are\".");

  // ---------- Tidak ----------
  rule(`\\b(i|we|you|they) not (?:yet )(${BASEs})\\b`, (p, v) => `${p} haven't ${DONE[v.toLowerCase()]}`, "Untuk \"belum\", pakai \"haven't\" dan bentuk ketiga.", free);
  rule(`\\b(i|we|you|they) (?:not|no) (${BASEs})\\b`, "$1 don't $2", "Untuk \"tidak\" sebelum kata kerja, pakai \"don't\".", free);
  rule(`\\b(he|she|${MY} (?:${KINs})) (?:not|no) (${BASEs}|${Ss})\\b`, (p, v) => `${p} doesn't ${FROM_S[v.toLowerCase()] || v}`, "Untuk \"tidak\" sebelum kata kerja, pakai \"doesn't\".", free);
  rule(`\\b(don't|doesn't|didn't|do not|does not|did not) (?:to )?(${any([...Object.keys(FROM_S), ...Object.keys(FROM_PAST).filter((v) => !BASE.includes(v))])})\\b`, low((d, v) => `${d} ${FROM_S[v] || FROM_PAST[v]}`), "Setelah don't, doesn't, didn't, kata kerjanya kembali ke bentuk dasar.");
  rule(`\\b(i|we|they|he|she|you) (?:don't|doesn't|do not|does not) (very |really |so )?(${FEELs})\\b(?=\\s*(?:$|[.,!?]|(?:and|but|because|to|of|at|in|on|with|about|for|when|if|so|that|today|now)\\b))`, (p, a, w) => `${p} ${be(p)} not ${a}${w}`, "Sebelum kata sifat, \"tidak\" adalah am not, is not, atau are not.");
  rule(`\\b((?:i|we|they|you)) don't (${BASEs})\\b${SAME_PART} (${LAST})`, "$1 didn't $2$3 $4", "Waktunya sudah lewat, jadi pakai \"didn't\".", (s, at, g) => !new RegExp(`^(?:${STATE})$`, "i").test(g[1]) && !/\b(?:what|that|who|when|if|because|about|how|and|but)\b/i.test(g[2]) && free(s, at));

  // ---------- Bentuk ketiga ----------
  const HALF = BASE.filter((v) => PAST[v] !== DONE[v] && !/^(?:get|show)$/.test(v));
  rule(`\\b(have|has|had|haven't|hasn't|'ve) ((?:not |never |already |just |also |ever )?)(${any([...HALF.map((v) => PAST[v]), ...BASE.filter((v) => /^(?:go|eat|see|write|take|give|do|speak|drive|choose|forget|visit|finish|learn|meet|buy|make)$/.test(v)).map((v) => `(?<=(?:already|never|just|ever) )${v}`)])})\\b`, (h, a, v) => { const x = v.toLowerCase(); return `${h}${h === "'ve" ? " " : " "}${a}${DONE[x] || DONE[FROM_PAST[x]]}`; }, "Setelah have dan has, pakai bentuk ketiga.", (s, at, g) => !/^(?:bore|saw)$/i.test(g[2]) || /^(?:have|has|haven't|hasn't)$/i.test(g[0]));
  const NOTYET = any(BASE.filter((v) => !new RegExp(`^(?:${STATE}|have|live|work|study|speak|see|hear|use|do|help|start|look|enjoy)$`).test(v)));
  rule(`\\b(i|we|they|you) already (${NOTYET})\\b`, (p, v) => `${p} have already ${DONE[v.toLowerCase()]}`, "\"Sudah\" adalah \"have already\" dan bentuk ketiga.", (s, at) => free(s, at) && !after(s, at, /^(?:if|when)$/) && !/\b(?:every|always|usually)\b/i.test(s));
  rule(`\\b(he|she) already (${NOTYET}|${any(NOTYET.split("|").map(s3))})\\b`, (p, v) => `${p} has already ${DONE[FROM_S[v.toLowerCase()] || v.toLowerCase()]}`, "\"Sudah\" adalah \"has already\" dan bentuk ketiga.", (s, at) => free(s, at) && !after(s, at, /^(?:if|when)$/) && !/\b(?:every|always|usually)\b/i.test(s));
  rule(`\\b(i|we|they|you) never (${NOTYET})\\b${SAME_PART} before(?=\\s*(?:$|[.,!?]|(?:and|but|so|because)\\b))`, (p, v, m) => (/^go$/i.test(v) && /^ to\b/i.test(m) ? `${p} have never been${m} before` : `${p} have never ${DONE[v.toLowerCase()]}${m} before`), "\"Belum pernah\" adalah \"have never\" dan bentuk ketiga.", free);
  rule(`\\bsince ((?:${NUMBER}|a|an|one|a few|several) (?:${UNITS})) ago\\b`, "for $1", "Untuk lamanya waktu, pakai \"for\". \"Since\" untuk titik mulainya.");
  rule(`\\bsince ((?:${NUMBER}|a|an|one|a few|several|many) (?:${UNITS}))\\b(?! ago)`, "for $1", "Untuk lamanya waktu, pakai \"for\". \"Since\" untuk titik mulainya.", (s, at, g, m) => !/^since one day/i.test(m) && !/^\s+(?:before|after|i|we|he|she)\b/i.test(s.slice(at + m.length)));
  const FROMDAY = "(?=[^.?!,]*\\bsince (?:(?:19|20)\\d\\d|january|february|march|april|may|june|july|august|september|october|november|december|monday|tuesday|wednesday|thursday|friday|saturday|sunday|last|childhood|elementary|junior|senior|high|primary|i was|birth)\\b)";
  rule(`\\b(i|we|they|you) (live|work|study|know|learn|teach|stay|use)\\b${FROMDAY}`, (p, v) => `${p} have ${DONE[v.toLowerCase()]}`, "Dari dulu sampai sekarang (since) memakai have dan bentuk ketiga.", free);
  rule(`\\b(he|she|my (?:${KINs})) (live|work|study|know|learn|teach|stay)(?:s|es)?\\b${FROMDAY}`, (p, v) => `${p} has ${DONE[v.toLowerCase()]}`, "Dari dulu sampai sekarang (since) memakai has dan bentuk ketiga.", free);
  rule(`\\b(i am|i'm|we are|they are|he is|she is) (here|there|in [a-z]+)${FROMDAY}`, (p, w) => `${p.split(/[ ']/)[0]} ${/^(?:he|she)/i.test(p) ? "has" : "have"} been ${w}`, "Dari dulu sampai sekarang (since) memakai have been.");

  // ---------- Waktu lampau ----------
  const WHO = `i|we|they|you|he|she|it|${MY} (?:${KINs}|parents|family|friends)|the (?:${ONEs})`;
  const past = (p, v) => { const x = v.toLowerCase(); return /^(?:am|is|'m)$/.test(x) ? "was" : x === "are" ? "were" : PAST[FROM_S[x] || x]; };
  rule(`^(${LAST}),? (${WHO}) ((?:always |usually |often |never |also |just )?)(am|is|are|${BASEs}|${Ss})\\b`, (t, p, a, v) => `${t} ${p} ${a}${past(p, v)}`, "Kejadiannya sudah lewat, jadi pakai kata kerja bentuk lampau.", (s, at, g, m) => !/^\s+[a-z]+ing\b/i.test(/ (?:am|is|are)$/i.test(m) ? s.slice(at + m.length) : ""));
  rule(`\\b(i|we|they|he|she|${MY} (?:${KINs}|parents)) ((?:always |usually |often |never |also |just )?)(am|is|are|${BASEs}|${Ss})\\b${SAME_PART} (${LAST})`, (p, a, v, m, t) => `${p} ${a}${past(p, v)}${m} ${t}`, "Kejadiannya sudah lewat, jadi pakai kata kerja bentuk lampau.", (s, at, g) => {
    const v = g[2].toLowerCase(), mid = g[3];
    return free(s, at) && !new RegExp(`^(?:${STATE})s?$`).test(v) && !/\b(?:what|that|who|when|if|because|how|and|but|so|which|where|than|to|will|before|after|since|while)\b/i.test(mid) && !/\b(?:about|since|from|until|of|like|for|by)$/i.test(mid) && !(/^(?:am|is|are)$/.test(v) && /^\s+(?:not )?[a-z]+(?:ing|ed)\b/i.test(mid)) && !/\bto$/.test(back(s, at)[0] || "");
  });
  rule(`^(when i was (?:a (?:child|kid|student|boy|girl)|young|little|small|in (?:elementary|junior|senior|high|primary) (?:high )?school|(?:${NUMBER}) years old),?) (i|we|my (?:${KINs}|family|parents)) ((?:always |usually |often |never |also |really )?)(am|is|are|${BASEs}|${Ss})\\b`, (t, p, a, v) => `${t} ${p} ${a}${past(p, v)}`, "Kejadiannya sudah lewat, jadi pakai kata kerja bentuk lampau.", (s, at, g) => !/^(?:think|know|remember|believe|hope)$/i.test(g[3]));

  rule(`\\b(${WHO}) (can|can't|cannot) (${BASEs})\\b${SAME_PART} (${LAST})`, (p, c, v, m, t) => `${p} ${/^can$/i.test(c) ? "could" : "couldn't"} ${v}${m} ${t}`, "Kejadiannya sudah lewat, jadi pakai \"could\" atau \"couldn't\".", (s, at, g) => free(s, at) && !/^(?:believe|remember|imagine|tell|say|think|forget)$/i.test(g[2]) && !/\b(?:from|of)$/i.test(g[3]));
  rule(`^((?:yesterday|last (?:night|weekend|holiday)),? [^.?!]*\\b(?:and|then|but)(?: then)? )(i|we|they) (go|buy|eat|see|meet|visit|come|take|swim|arrive|get|stay|play|watch)\\b(?!.*\\b(?:every|always|usually|now)\\b)`, (t, p, v) => `${t}${p} ${PAST[v.toLowerCase()]}`, "Kejadiannya sudah lewat, jadi pakai kata kerja bentuk lampau.", (s, at, g) => !/\b(?:that|who|when|if|because|where)\b[^,]*$/i.test(g[0]));

  // ---------- Pelaku dan kata kerjanya ----------
  rule(`\\b(he|she) ${ADV.replace("(?:(?:", "((?:(?:").replace(/\)\?$/, ")?)")}(${any(BASE.filter((v) => v !== "have"))}|have)\\b(?! (?:i|you|we|they)\\b)`, (p, a, v) => `${p} ${a}${s3(v.toLowerCase())}`, "Pelakunya satu orang (he, she), jadi kata kerjanya ditambah s.", free);
  rule(`\\b(${MY}|the|a|this|that) ((?:little |big |older |younger |old |young |best |new |english |only )?(?:${KINs})) ((?:always |usually |often |sometimes |never |also |really |still )?)(${BASEs})\\b`, (d, n, a, v) => `${d} ${n} ${a}${s3(v.toLowerCase())}`, "Pelakunya satu orang, jadi kata kerjanya ditambah s.", (s, at, g, m) => start(s, at) && !(/^(?:help|support|visit|call|work|study|play|dance|group|talk|cook|love|change|plan|order)$/i.test(g[3]) && /^\s*(?:$|[.,!?]|is\b|was\b|will\b|and\b)/.test(s.slice(at + m.length))));
  const DOES = "start|begin|finish|open|close|leave|arrive|look|taste|smell|sound|have|make|need|take|come|go|run|teach|tell|show|help|give";
  rule(`\\b(the|my|our|this|his|her) (${any([...THINGS, "food", "weather", "traffic", "water"])}) (${DOES})\\b(?= (?:at|in|on|from|for|to|a|an|the|my|me|us|you|very|so|really|${ADJs}|many|some|about|every|early|late|good|${NUMBER})\\b)`, (d, n, v) => `${d} ${n} ${s3(v.toLowerCase())}`, "Pelakunya tunggal, jadi kata kerjanya ditambah s.", (s, at, g) => begin(s, at) || (start(s, at) && /^(?:have|make|need|taste|look|sound|smell|give|tell)$/i.test(g[2])));
  rule(`\\bit ((?:always |usually |often |sometimes |never |also |really |still )?)(make|take|have|look|sound|feel|taste|smell|mean|depend|work|help|need|start|begin|rain|seem|become|happen|give|contain|include|belong)\\b`, (a, v) => `it ${a}${s3(v.toLowerCase())}`, "Pelakunya \"it\", jadi kata kerjanya ditambah s.", start);
  rule("\\b(this|that) make (?=(?:me|us|you|people|my|it|him|her|them)\\b)", "$1 makes ", "Pelakunya tunggal, jadi kata kerjanya ditambah s.", start);
  rule("^((?:learning|speaking|reading|cooking|studying|playing|swimming|writing|watching|listening|living|working|traveling|making|having|doing|exercising|teaching|practicing)(?: (?!and\\b)[a-z]+){0,4}?) (take|make|help|need|give) (?=(?:a|me|you|us|my|your|time|it|people|patience)\\b)", (n, v) => `${n} ${s3(v.toLowerCase())} `, "Pelakunya satu kegiatan, jadi kata kerjanya ditambah s.", (s, at, g) => !/(?:s|to|can|will|and|not|people|or)$/i.test(g[0]));
  rule(`\\b(i|we|they) ((?:always |usually |often |sometimes |never |also |really |still )?)(${Ss})\\b`, (p, a, v) => `${p} ${a}${FROM_S[v.toLowerCase()]}`, "Untuk I, we, they, kata kerjanya tanpa s.", (s, at) => !after(s, at, /^(?:between)$/));
  rule(`\\b(you) (${Ss})\\b`, (p, v) => `${p} ${FROM_S[v.toLowerCase()]}`, "Untuk \"you\", kata kerjanya tanpa s.", begin);
  rule("\\b(we|they) (is|was|isn't|wasn't)\\b", low((p, v) => `${p} ${{ is: "are", was: "were", "isn't": "aren't", "wasn't": "weren't" }[v]}`), "Untuk we dan they, pakai are atau were.");
  rule("\\byou (is|was)\\b", low((v) => `you ${v === "is" ? "are" : "were"}`), "Untuk \"you\", pakai are atau were.", start);
  rule("\\bi (is|are)\\b", "I am", "Untuk \"I\", pakai \"am\".", (s, at) => !after(s, at, /^(?:and|or)$/));
  rule("\\b(he|she) (are|were|aren't|weren't)\\b", low((p, v) => `${p} ${{ are: "is", were: "was", "aren't": "isn't", "weren't": "wasn't" }[v]}`), "Untuk he dan she, pakai is atau was.", (s, at) => !after(s, at, /^(?:and|or|if|though|only|wish|wishes)$/));
  rule(`\\b(${MY} (?:${KINs})) (are|were|have|don't|do not)\\b`, low((p, v) => `${p} ${{ are: "is", were: "was", have: "has", "don't": "doesn't", "do not": "does not" }[v]}`), "Pelakunya satu orang, jadi pakai is, was, has, atau doesn't.", start);
  rule(`\\b(${MY} (?:${KINPL})) (is|was|has|doesn't|does not|${Ss})\\b`, low((p, v) => `${p} ${{ is: "are", was: "were", has: "have", "doesn't": "don't", "does not": "do not" }[v] || FROM_S[v]}`), "Pelakunya lebih dari satu, jadi pakai are, were, atau kata kerja tanpa s.", start);
  rule(`\\b(people|children) (is|was|has|doesn't|${Ss})\\b`, low((p, v) => `${p} ${{ is: "are", was: "were", has: "have", "doesn't": "don't" }[v] || FROM_S[v]}`), "\"People\" dan \"children\" jamak, jadi pakai are, were, atau kata kerja tanpa s.", (s, at, g) => /^\s*(?:(?:the|many|some|most|all|a lot of|lots of|several|other|these|those|young|old|rich|poor|indonesian|javanese|my|our|their|his|her|i think|[a-z]+ian|[a-z]+nese)\s+)*$/i.test(clause(s, at)) && !/^(?:does|lives|works|plans|needs|loves|visits|uses)$/i.test(g[1]));
  rule(`\\b(everyone|everybody|someone|somebody|nobody|no one|everything) (are|have|were|don't|like|want|need|know|think|love|agree|come|go)\\b`, low((p, v) => `${p} ${{ are: "is", have: "has", were: "was", "don't": "doesn't" }[v] || s3(v)}`), "Kata ini dianggap tunggal, jadi pakai is, has, atau kata kerja dengan s.", (s, at) => start(s, at) && !/\b(?:if|wish)$/i.test(s.slice(0, at).trim()));

  // ---------- Ada ----------
  rule(`\\bthere(?: is|'s) (?=(?:${NUMBER}|many|several|a few|few)\\b)`, "there are ", "Untuk benda jamak, pakai \"there are\".", (s, at, g, m) => !/^(?:\d+|hundred|\w+) (?:rupiah|percent|dollars|of|more|chance)/i.test(s.slice(at + m.length)));
  rule("\\bthere was (?=(?:two|three|four|five|six|seven|eight|nine|ten|many|several|a few)\\b)", "there were ", "Untuk benda jamak, pakai \"there were\".", (s, at, g, m) => !/^\w+ (?:rupiah|percent|dollars|of|more|chance)/i.test(s.slice(at + m.length)));

  // ---------- Satu atau banyak ----------
  const thing = any(ONE);
  rule(`\\b(${NUMBER}|many|several|a few|these|those|both) ((?:${ADJs}|other|different|new|rice|english|school) )?(${thing})\\b${END}`, (n, a, w) => `${n} ${a}${plural(w.toLowerCase())}`, "Lebih dari satu, jadi bendanya memakai bentuk jamak.", (s, at, g, m) => !/^\s+(?:old|long)\b/i.test(s.slice(at + m.length)) && !after(s, at, /^(?:number|chapter|page|room|part|unit|level|class|grade|lesson|a|an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|at)$/) && !(/^(?:those|these)$/i.test(g[0]) && /^(?:like|live|can)\b/i.test(s.slice(at + m.length).trim())));
  rule(`\\b(a lot of|lots of) ((?:${ADJs}|other|different|new) )?(${any(ONE.filter((w) => !/^(?:family|school|class|market|story|party|test|speech|university|business)$/.test(w)))})\\b${END}`, (n, a, w) => `${n} ${a}${plural(w.toLowerCase())}`, "\"A lot of\" diikuti bentuk jamak kalau bendanya bisa dihitung.");
  rule(`\\bone of (my|the|his|her|our|their|your) ((?:(?:best|favorite|closest|${ADJs}) )?)(${thing})\\b(?= (?:${Ss}|is|was|has)\\b|\\s*(?:$|[.,!?]|(?:in|at|from|who|that|and|because)\\b))`, (d, a, w) => `one of ${d} ${a}${plural(w.toLowerCase())}`, "Setelah \"one of\", bendanya jamak.");
  rule(`\\b(every|each) (${MANYs})\\b(?! (?:who|that))`, (e, w) => `${e} ${FROM_MANY[w.toLowerCase()]}`, "Setelah every dan each, bendanya tunggal.");
  rule("(?<!-)\\bone (years|months|weeks|days|hours|minutes)\\b", low((w) => `one ${w.slice(0, -1)}`), "Satu, jadi tanpa s.");
  rule(`\\bthis (${any(["shoe", "book", "student", "friend", "picture", "flower", "word", "question", "problem"].map(plural))})\\b`, "these $1", "Untuk benda jamak yang dekat, pakai \"these\".", (s, at, g, m) => !/^\s+(?:shop|store|fair|title)\b/.test(s.slice(at + m.length)));
  rule("\\b(we|they) are (" + any(JOB) + ")" + END, (p, w) => `${p} are ${plural(w.toLowerCase())}`, "Pelakunya lebih dari satu, jadi bendanya jamak.");
  rule("\\bthere are (a|an|one) ((?:" + ADJs + ") )?(" + any([...ONE, "tree"]) + ")\\b(?! of\\b)", "there is $1 $2$3", "Untuk satu benda, pakai \"there is\".");
  rule(`\\bthere(?: is|'s) (a lot of|lots of|some|no) ((?:${ADJs}) )?(${MANYs}|people|children)\\b`, "there are $1 $2$3", "Untuk benda jamak, pakai \"there are\".", (s, at, g, m) => !/^\s+(?:shop|store|fair|in the way)\b/.test(s.slice(at + m.length)));
  rule(`\\bhow much (people|children|friends|students|brothers|sisters|times|${MANYs})\\b`, "how many $1", "Untuk benda yang bisa dihitung, pakai \"how many\".");
  rule(`\\bhow many (${UNCOUNT.replace(/\|(?:news|fun|music|time)/g, "")})\\b`, "how much $1", "Untuk benda yang tidak bisa dihitung, pakai \"how much\".");
  rule(`\\b(?:so |too )?much (${any([...ONE.filter((w) => !UNIT.includes(w)).map(plural), "people", "children"])})\\b`, "many $1", "Untuk benda yang bisa dihitung, pakai \"many\".");
  rule("\\bthere is (?=many\\b)", "there are ", "Untuk benda jamak, pakai \"there are\".");
  rule(`\\bmost of (people|${any([...PEOPLE, ...JOB, "friend"].map(plural))})\\b`, "most $1", "\"Kebanyakan orang\" adalah \"most people\", tanpa \"of\".");
  rule("\\balmost (people|students|indonesians|teachers|children)\\b", "most $1", "\"Kebanyakan\" adalah \"most\". \"Almost\" berarti hampir.");

  // ---------- A dan an ----------
  const CLOSED = "and|or|is|are|in|on|at|as|of|if|it|each|our|a|an|i|o|e|u|above|under";
  rule(`\\ba (?!(?:${CLOSED})\\b)(?=(?:[aeio]|u(?!ni|s[aeiu]|til|kulele|topia|ran|ro|no)|uni[nm]|hour|honest|honou?r|heir))(?!one\\b|once\\b|eu)`, "an ", "Sebelum bunyi vokal, pakai \"an\".", (s, at) => !after(s, at, /^(?:vitamin|grade|plan|point|class|type|group|letter|part|option|section|hepatitis|got|an|the)$/));
  rule("\\ban (?=(?:[bcdfgjkpqtvwyz][a-z]|h(?!our|onest|ono|eir)[a-z]|[lmnrs][a-z]{2}|uni(?!n|m)|us[aeiu]|eu|one\\b))", "a ", "Sebelum bunyi konsonan, pakai \"a\".");
  rule(`\\b(i am|i'm|he is|he's|she is|she's|i was|he was|she was|(?:my|his|her) (?:${KINs}) (?:is|was)) ((?:only |also |still |just )?)((?:${ADJs}|new|english|married|private|university) )?(${any(JOB)}|person|man|woman|boy|girl)\\b${END}`, (p, x, a, w) => `${p} ${x}${/^[aeio]|^un[^i]/i.test(a || w) ? "an" : "a"} ${a}${w}`, "Untuk satu orang butuh \"a\" atau \"an\".");
  rule(`\\b(is|was) ((?:very |really |so )?)(${ADJs}) (${any(ONE.filter((w) => !/^(?:class|school|market|person|child|year|day|week|month|hour|minute)$/.test(w)))})\\b${END}`, (b, v, a, w) => `${b} ${/^[aeio]/i.test(v || a) ? "an" : "a"} ${v}${a} ${w}`, "Untuk satu benda butuh \"a\" atau \"an\".", (s, at, g, m) => !/\b(?:there|which|what|who)$/i.test(s.slice(0, at).trim()) && !(isQ(s) && begin(s, at)));
  rule(`\\b(work|works|worked|working) as (${any(JOB)})\\b${END}`, (v, w) => `${v} as ${/^[aeio]/i.test(w) ? "an" : "a"} ${w}`, "Untuk satu orang butuh \"a\" atau \"an\".");
  rule(`\\b(in|at|from|for|near|to|with) (${ADJs.split("|").filter((a) => !/^(?:high|low|hot|cold|special|short|long|pretty|good|great|fast)$/.test(a)).join("|")}) (company|city|village|town|house|room|hotel|place|shop|restaurant|family|office|car|job|island|building|university|farm|road|river)\\b(?=\\s*(?:$|[.,!?]|(?:and|but|because|in|near|with|when|so)\\b))`, (p, a, w) => `${p} ${/^[aeio]|^un/i.test(a) ? "an" : "a"} ${a} ${w}`, "Untuk satu benda butuh \"a\" atau \"an\".");
  const OWN = "sister|brother|car|motorcycle|house|dog|cat|dream|problem|question|plan|idea|job|hobby|girlfriend|boyfriend|laptop|computer|bike|bicycle|daughter|son|baby|garden|project|appointment|ticket|shop|restaurant|farm|headache|meeting|cousin|goal|family";
  rule(`\\b(i|you|we|they|he|she|who|my (?:${KINs})) ((?:also |only |already |still )?)(have|has|had) ((?:${ADJs}|new) )?(${OWN})\\b${END}`, (p, x, h, a, w) => `${p} ${x}${h} ${/^[aeio]/i.test(a || w) ? "an" : "a"} ${a}${w}`, "Untuk satu benda butuh \"a\" atau \"an\".");
  rule(`\\b(i am|i'm|he is|she is) (?:a |an )?(${ADJs}|[a-z]+(?:nese|ian|ish)) people\\b`, (p, a) => `${p} ${/^[aeio]/i.test(a) ? "an" : "a"} ${a} person`, "Untuk satu orang, pakai \"person\". \"People\" berarti banyak orang.");
  rule(`\\b(have|has|had|buy|bought|wear|wears|wearing|want) ((?:a |an )?)(${any(THINGS)}) (${COLOR})\\b${END}`, (v, d, n, c) => `${v} ${/^o/i.test(c) ? "an" : "a"} ${c.toLowerCase()} ${n}`, "Kata sifat berada sebelum bendanya: \"a blue car\".");
  rule("\\b(black|blue|brown|green|big|beautiful) eye\\b(?=\\s*(?:$|[.,!?]))", "$1 eyes", "Matanya dua, jadi \"eyes\".");
  rule(`\\b(read|reads|reading|watch|watches|watching|play|plays|playing|write|writing|sell|sells|selling|collect|collecting) (book|novel|comic|movie|film|game|song|story)\\b${END}`, (v, w) => `${v} ${plural(w.toLowerCase())}`, "Kalau maksudnya kegiatan secara umum, bendanya jamak.");
  rule(`\\b(play|plays|played|playing) (?:a|the) (${SPORT})\\b${END}`, "$1 $2", "Nama olahraga tidak memakai \"a\" atau \"the\".");
  rule(`\\b(i am|i'm|he is|he's|she is|she's|my (?:${KINs}) is) ((?:${NUMBER}) years?)\\b(?=\\s*(?:$|[.,!?]|and\\b|now\\b))`, "$1 $2 old", "Umur ditutup dengan \"old\": \"22 years old\".");

  // ---------- Perbandingan ----------
  rule(`\\bthe most (${any(SHORT)})\\b`, low((a) => `the ${more(a, 1)}`), "Untuk kata sifat pendek, \"paling\" memakai akhiran -est.");
  rule(`\\b(?:the )?most (${any(SUPER)})\\b`, "the $1", "Akhiran -est sudah berarti \"paling\", jadi tanpa \"most\".");
  rule(`\\bmore (${any(COMP)})\\b(?=\\s*(?:$|[.,!?]|(?:than|to|for|and|but|now|because|when)\\b))`, "$1", "Kata ini sudah berarti \"lebih\", jadi \"more\" tidak perlu.");
  rule(`\\bmore (${any(SHORT)}) (?=than\\b)`, low((a) => `${more(a)} `), "Untuk kata sifat pendek, \"lebih\" memakai akhiran -er.", (s, at) => !after(s, at, /^(?:far|much)$/) || true);

  // ---------- To dan -ing ----------
  const NEXT = "(?= (?:a|an|the|my|your|his|her|our|their|to|it|him|them|you|me|us|english|football|badminton|movies|in|at|on|with|for|about)\\b)";
  const LOOSE = "work|study|play|cook|visit|order|watch|travel|practice|sleep|walk|talk|start|open|use|help(?= (?:my|you|him|her|them|people|me|the)\\b)";
  rule(`\\b(want|wants|wanted|would like|hope|hopes|plan|plans|decide|decided|decides) (${PLAINs}|be|(?:${LOOSE.replace("order|", "")})${NEXT}|order)\\b(?! (?:of|or)\\b)`, "$1 to $2", "Setelah kata ini, kata kerjanya memakai \"to\".", (s, at) => !after(s, at, /^(?:the|a|this|that|my|your|his|her|our|their|no|any|i|new)$/) || back(s, at)[0] === "i");
  rule(`\\b(i|we|they|you|he|she) (need|needs) (${any(PLAIN.filter((v) => !/^(?:save|win|say|find|make)$/.test(v)))}|be)\\b`, "$1 $2 to $3", "Setelah \"need\", kata kerjanya memakai \"to\".");
  rule(`\\b(i|we|they|you|he|she) ((?:really |also )?)(like|likes|love|loves|try|tries) (go|eat|read|swim|sing|write|learn|speak|buy|listen|draw|make|help(?= my\\b)|(?:watch|cook|play|visit|study|travel|dance|walk)${NEXT})\\b`, "$1 $2$3 to $4", "Dua kata kerja berurutan butuh \"to\" di antaranya.", free);
  rule(`\\b(want|wants|wanted|need|needs|hope|plan|would like|able|decided) to (${INGs})\\b`, low((a, v) => `${a} to ${FROM_ING[v]}`), "Setelah \"want to\", kata kerjanya bentuk dasar.");
  rule(`\\b(want|wants|wanted|need|needs|hope|plan|would like|able|decided|going|like|likes|have|has) to (${any([...Object.keys(FROM_S).filter((v) => !/^(?:works|plans|needs|uses|visits|stops|calls|starts)$/.test(v)), ...IRREGULAR.map(([, p]) => p).filter((v) => !BASE.includes(v) && !/^(?:left|found|felt|met|lost)$/.test(v))])})\\b`, low((a, v) => `${a} to ${FROM_S[v] || FROM_PAST[v]}`), "Setelah \"to\", kata kerjanya bentuk dasar.");
  rule("\\b(want|wants|wanted) to (toilet|market|beach|mosque|hospital|bathroom)\\b", "$1 to go to the $2", "\"Mau ke ...\" butuh kata kerja: \"want to go to\".");
  rule("\\b(want|wants|wanted) to (school|campus)\\b", "$1 to go to $2", "\"Mau ke ...\" butuh kata kerja: \"want to go to\".");
  rule(`\\b(enjoy|enjoys|enjoyed|finish|finished|avoid|avoids|avoided) (?:to )(${BASEs}|read|cut)\\b`, (a, v) => `${a} ${ing(v.toLowerCase())}`, "Setelah enjoy, finish, avoid, kata kerjanya memakai -ing.");
  rule(`\\b(enjoy|enjoys|enjoyed) (${any(PLAIN)})\\b`, (a, v) => `${a} ${ing(v.toLowerCase())}`, "Setelah \"enjoy\", kata kerjanya memakai -ing.");
  rule(`\\bmy (hobby is|hobbies are) (${BASEs}|read)\\b`, (a, v) => `my ${a} ${ing(v.toLowerCase())}`, "Setelah ungkapan ini, kata kerjanya memakai -ing.");
  rule(`\\binterested to (${BASEs}|read)\\b`, (v) => `interested in ${ing(v.toLowerCase())}`, "Pasangannya \"interested in\" dan bentuk -ing.");
  rule(`\\b(forward to) (${BASEs}|read)\\b(?! (?:from|of)\\b)`, (a, v) => `${a} ${ing(v.toLowerCase())}`, "Setelah \"look forward to\", kata kerjanya memakai -ing.", (s, at) => after(s, at, /^(?:look|looks|looking|looked)$/));
  rule(`\\b(good|bad|better) (?:at|in) (${any([...PLAIN, "cook", "play", "travel"].filter((v) => v !== "say"))})\\b`, (a, v) => `${a} at ${ing(v.toLowerCase())}`, "Setelah \"good at\", kata kerjanya memakai -ing.");
  rule(`\\b(tired|afraid|scared|dream|dreams|dreaming|instead|think|thinking) of (${any(PLAIN)}|wait|fail|live)\\b`, (a, v) => `${a} of ${ing(v.toLowerCase())}`, "Setelah \"of\", kata kerjanya memakai -ing.");
  rule(`^(after|before|without) (${any(PLAIN)}|sleep|cook|finish|watch|play)\\b`, (a, v) => `${a} ${ing(v.toLowerCase())}`, "Setelah after dan before, kata kerjanya memakai -ing.", (s, at, g, m) => !/^sleep$/i.test(g[1]) || !/^\s+(?:is|was)\b/.test(s.slice(at + m.length)));
  rule(`\\b(thank you|thanks)((?: very| so)? much)? for (${BASEs})\\b(?= (?:me|us|my|the|your|it|this|to|with|him|her)\\b)`, (t, m, v) => `${t}${m} for ${ing(v.toLowerCase())}`, "Setelah \"for\", kata kerjanya memakai -ing.");
  rule(`\\bfor (learn|get|buy|make|improve|become|go|see|find|meet|eat|help(?= (?:my|me|him|her|them|people)\\b)|join|speak|take|give|study(?= (?:at|in|english)\\b))\\b`, "to $1", "Untuk tujuan sebelum kata kerja, pakai \"to\", bukan \"for\".", (s, at) => !/\b(?:thank|thanks|good|time|ready|bad|better|famous|word)\b[^.]{0,12}$/i.test(s.slice(0, at)));
  rule("\\bfor work (?=(?:in|at) (?:this|that|your|a|the) (?:company|office|hospital|school|bank|hotel|factory)\\b)", "to work ", "Untuk tujuan sebelum kata kerja, pakai \"to\", bukan \"for\".");
  rule(`\\b(make|makes|made|let|lets) (me|you|him|her|us|them) to (${BASEs}|be|read)\\b`, "$1 $2 $3", "Setelah \"make\" dan \"let\", kata kerjanya tanpa \"to\".");

  rule(`\\b(prefer|prefers) (${PLAINs}|drink|watch|stay|play|walk|cook)\\b(?= (?:a|an|the|my|at|in|to|with|tea|coffee|water|rice|movies|books|music|football|english|by)\\b)`, "$1 to $2", "Setelah \"prefer\", kata kerjanya memakai \"to\".");
  rule("\\b(prefer|prefers) ([a-z]+) than ([a-z]+)\\b", "$1 $2 to $3", "Pasangannya \"prefer ... to ...\".");
  rule(`\\bwith (watch|read|listen|speak|practice|learn|write|play|use|make|eat|study)(?= (?:a|an|the|my|to|with|english|movies|books|music|games|football|youtube|songs|videos|new|many)\\b)`, (v) => `by ${ing(v.toLowerCase())}`, "Untuk \"dengan cara\", pakai \"by\" dan bentuk -ing.", (s, at) => !after(s, at, /^time$/));
  rule(`\\btime with (watch|read|listen|speak|practice|learn|write|play|use|make|eat|study)(?= (?:a|an|the|my|to|with|english|movies|books|music|games|football|youtube|songs|videos|new|many)\\b)`, (v) => `time ${ing(v.toLowerCase())}`, "Setelah \"spend time\", kata kerjanya memakai -ing.");

  // ---------- Pasangan kata ----------
  rule("\\bborned\\b", "born", "\"Lahir\" adalah \"was born\".");
  rule("\\brespect to (?=(?:my|our|your|his|her|their|the|each|other|old|older|them|him|people|teachers|parents)\\b)", "respect ", "\"Respect\" langsung diikuti orangnya, tanpa \"to\".", (s, at) => !after(s, at, /^(?:with|no|show|shows|showed|showing|pay|pays|paid|in|more|great|some)$/));
  rule("\\b(good|bad|important|dangerous) for ((?:my|our|your|the) )?healthy\\b", (a, d) => `${a} for ${d || "your "}health`, "\"Kesehatan\" adalah \"health\". \"Healthy\" berarti sehat.");
  rule("\\b(weather|people|food|life|study|studying|friends|been|teachers) in here\\b", "$1 here", "\"Here\" sudah berarti di sini, jadi tanpa \"in\".");
  rule("\\b(go|goes|went|going|come|comes|came) to office\\b", "$1 to the office", "Untuk kantor, pakai \"to the office\".");
  rule("\\b(said|says|say) (me|him|us|them(?= (?:that|about|to)\\b))\\b", low((v, p) => `${{ said: "told", says: "tells", say: "tell" }[v]} ${p}`), "\"Berkata kepada seseorang\" adalah \"tell\", bukan \"say\".");
  rule("\\b(tell|tells|told|ask|asks|asked|answer|answered|call|called|help|helped|invite|invited|contact|contacted|visit|visited|thank|teach|taught) to (me|him|us|them|you|her)\\b", "$1 $2", "Kata kerja ini langsung diikuti orangnya, tanpa \"to\".", (s, at) => !after(s, at, /^(?:is|are|was|were|be|been|being|get|got)$/));
  rule("\\b(i|we|they|he|she) (visit|visits|visited|enter|entered|reach|reached) to (?=(?:the|my|a|our|his|her)\\b)", "$1 $2 ", "Kata kerja ini langsung diikuti tempatnya, tanpa \"to\".");
  rule("\\b(wait|waits|waited|waiting) (?=(?:me|you|him|her|us|them|my|the|your|his|our)\\b)(?!(?:my turn|the whole|the entire|your turn|his turn|her turn|our turn))", "$1 for ", "\"Menunggu\" adalah \"wait for\".", (s, at) => !after(s, at, /^(?:can't|couldn't)$/));
  rule("\\b(listen|listens|listened|listening) (?=(?:music|the|my|a|his|her|your|song|songs|podcast|podcasts|radio|english|me|him|them)\\b)", "$1 to ", "\"Listen\" selalu diikuti \"to\".");
  rule("\\b(depend|depends|depended|depending) (?:of|from|with)\\b", "$1 on", "Pasangannya \"depend on\".");
  rule("\\bdifferent with\\b", "different from", "Pasangannya \"different from\".");
  rule("\\bproud (?:with|for)\\b", "proud of", "Pasangannya \"proud of\".");
  rule("\\bafraid (?:with|from)\\b", "afraid of", "Pasangannya \"afraid of\".");
  rule("\\binterested (?:with|on|about|to(?= (?:the|a|this|music|english|it)\\b))", "interested in", "Pasangannya \"interested in\".");
  rule(`\\bgood in (math|mathematics|physics|chemistry|biology|history|sports?|singing|cooking|dancing|speaking|drawing|writing|swimming|${SPORT}|${LANGS})\\b`, "good at $1", "Pasangannya \"good at\".");
  rule("\\b(go|goes|went|going|come|comes|came|coming|get|gets|got|move|moved|arrive|arrived|return|returned) to (there|here|home|abroad|outside|upstairs|downstairs|downtown)\\b", "$1 $2", "Kata ini sudah berarti ke suatu tempat, jadi tanpa \"to\".");
  rule("\\bin abroad\\b", "abroad", "\"Abroad\" sudah berarti di luar negeri, jadi tanpa \"in\".");
  rule("\\b(arrive|arrives|arrived) to (?=(the|my|a|our|school|campus|work)\\b)", "$1 at ", "Pasangannya \"arrive at\".");
  rule("\\bby (?:walk|foot|feet)\\b", "on foot", "\"Berjalan kaki\" adalah \"on foot\".");
  rule("\\b(go|goes|went|come|comes|came|travel|traveled)\\b([^.?!,]*) with (bus|train|car|motorcycle|plane|bicycle|bike|taxi|ship)\\b", "$1$2 by $3", "Untuk kendaraan, pakai \"by\".");
  rule("\\b(stay|stayed|stays|staying|work|worked|study|studied|be|am|is|are|was|were|relax|rest) in home\\b", "$1 at home", "\"Di rumah\" adalah \"at home\".");
  const INTO = /^(?:it|them|him|her|me|us|was|were|come|came|comes|coming|walk|walked|bring|brought|get|got|go|went|move|moved|turn|turned|hand|handed|check|checked)$/;
  rule("\\bin (last|next) (night|week|month|year|weekend|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\\b(?!')", "$1 $2", "Sebelum last dan next tidak perlu \"in\".", (s, at, g) => !after(s, at, INTO) || (/^(?:week|month|year)$/i.test(g[1]) && !/ (?:come|came|move|moved|walk|walked) $/i.test(s.slice(0, at))));
  rule("\\bin (this|every) (morning|afternoon|evening|night)\\b", "$1 $2", "Sebelum this dan every tidak perlu \"in\".", (s, at) => !after(s, at, INTO));
  rule("\\bat (?=(?:19|20)\\d\\d\\b)", "in ", "Untuk tahun, pakai \"in\".", (s, at) => /\b(?:born|graduated|started|married|moved|happened|built|began|lived|was|were|here|there|school|university|college|indonesia)\s$/i.test(s.slice(0, at)));
  rule("\\bin (?=(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\\d{1,2}) o'clock\\b)", "at ", "Untuk jam, pakai \"at\".");
  rule("\\bat (?=(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\\b)", "on ", "Nama hari memakai \"on\".");
  rule("\\bat the (morning|afternoon|evening)\\b", "in the $1", "Untuk pagi, siang, dan sore, pakai \"in the\".");
  rule("^in the night\\b", "at night", "\"Di malam hari\" adalah \"at night\".");
  rule("\\bborrow me\\b", "lend me", "\"Meminjamkan\" adalah \"lend\". \"Borrow\" berarti meminjam.");
  const MAKE = { do: "make", does: "makes", did: "made", doing: "making" };
  rule("\\b(do|does|did|doing) (a |many |some |a lot of |the same |another )?(mistakes?)\\b", (v, d, n) => `${MAKE[v.toLowerCase()]} ${d}${n}`, "\"Berbuat salah\" adalah \"make a mistake\".");
  rule("\\b(make|makes|made|making) ((?:my |the |our |his |her )?)homework\\b", (v, d) => `${{ make: "do", makes: "does", made: "did", making: "doing" }[v.toLowerCase()]} ${d}homework`, "\"Mengerjakan PR\" adalah \"do homework\".");

  // ---------- Kalimat panjang: awalnya lampau, sambungannya belum ----------
  const GO_ON = "decide|go|stay|call|buy|eat|ask|wait|run|come|leave|start|try|walk|move|get|give|tell|open|stop|sit|sleep|order|return|arrive|make|bring|cook|watch|visit|meet|help|cancel|choose|spend|have to";
  const SUDAH = `(?:was|were|went|got|rained|forgot|lost|missed|arrived|came|bought|broke|left|moved|started|finished|met|saw|found|had|took|felt|woke|decided)`;
  const later = (v) => (/^have to$/i.test(v) ? "had to" : PAST[v.toLowerCase()]);
  const BIASA = /\b(?:now|always|usually|often|sometimes|never|today|tomorrow|will|nowadays|these days)\b/i;
  const same = (s) => !BIASA.test(s) && (!/\bevery\b/i.test(s) || new RegExp(`\\b(?:last|yesterday|ago)\\b`, "i").test(s));
  const LINKED = SAME_PART.replace("how|and|but", "how|but");
  const firstLate = RULES.length;
  rule(`\\b(${SUDAH}\\b${LINKED},?) so (i|we|they|he|she) (${GO_ON})\\b(?! that\\b)`, (a, m, p, v) => `${a} so ${p} ${later(v)}`, "Awal kalimatnya sudah lampau, jadi sambungannya juga lampau.", (s) => same(s));
  rule(`\\b((?:was|were) so (?:${ADJs}|full|crowded|loud|dark|heavy) that) (i|we|they|he|she) (${GO_ON}|can|can't|cannot|don't|doesn't)\\b`, (a, p, v) => `${a} ${p} ${{ can: "could", "can't": "couldn't", cannot: "couldn't", "don't": "didn't", "doesn't": "didn't" }[v.toLowerCase()] || later(v)}`, "Awal kalimatnya sudah lampau, jadi sambungannya juga lampau.", (s) => same(s));
  rule(`\\b(${SUDAH}\\b${SAME_PART} (?:yesterday|last (?:night|week|month|year)|(?:${NUMBER}|a|one) (?:${UNITS}) ago),? and) (i|we|they|he|she) (${GO_ON})\\b`, (a, m, p, v) => `${a} ${p} ${later(v)}`, "Awal kalimatnya sudah lampau, jadi sambungannya juga lampau.", (s) => same(s));
  /** Kalimat panjang yang kesalahannya baru terlihat kalau kedua bagiannya dibaca bersama. */
  const JOIN = RULES.slice(firstLate).map(([re, fn]) => (s) => s.replace(re, fn) !== s);
  rule(`\\b((?:he|she|it) is (?:very |so |really )?(?:${ADJs}|warm|quiet|small|big) and (?:always|usually|often|never)) (${PLAINs}|smell|taste|sound|look)\\b`, (a, v) => `${a} ${{ smell: "smells", taste: "tastes", sound: "sounds", look: "looks" }[v.toLowerCase()] || s3(v.toLowerCase())}`, "Pelakunya satu, jadi kata kerjanya ditambah s.");
  rule(`\\bmore (${any(SHORT)}) and (?=(${ADJs}|comfortable|convenient|modern|relaxing|affordable|efficient|practical)\\b)`, (a, b) => `${more(a)} and ${new RegExp(`^(?:${any(SHORT)})$`, "i").test(b) ? "" : "more "}`, "Untuk kata sifat pendek, \"lebih\" memakai akhiran -er.");

  // ---------- Rasa: -ed dan -ing ----------
  const MOOD = { interesting: "interested", confusing: "confused", exciting: "excited", tiring: "tired", disappointing: "disappointed", surprising: "surprised", frustrating: "frustrated", boring: "bored" }, BACK = Object.fromEntries(Object.entries(MOOD).map(([a, b]) => [b, a]));
  rule(`\\b(i am|i'm|i was|i feel|i felt|we feel|we felt|i get|i got) ((?:very |so |really |also |too )?)(interesting|confusing|exciting|tiring|disappointing|surprising|frustrating)\\b(?=\\s*(?:$|[.,!?]|(?:in|with|about|because|and|by|when|today|now|at|to|after)\\b))`, (p, a, w) => `${p} ${a}${MOOD[w.toLowerCase()]}`, "Kalau kamu yang merasakannya, pakai akhiran -ed.");
  rule("\\b(feel|felt|feels|get|got) ((?:very |so |really )?)boring\\b", "$1 $2bored", "Kalau kamu yang merasakannya, pakai \"bored\".");
  rule("\\b((?:the|this|that|my|his|her|our) (?:book|movie|film|story|lesson|game|class|city|place|trip|music|song|subject|topic|job|course|journey|speech|news|result)) (is|was) ((?:very |so |really )?)(interested|bored|excited|tired|confused|disappointed|surprised)\\b", (p, b, a, w) => `${p} ${b} ${a}${BACK[w.toLowerCase()]}`, "Untuk benda yang menimbulkan rasa itu, pakai akhiran -ing.");

  // ---------- Cara melakukan ----------
  rule("\\b(speak|speaks|spoke|speaking|talk|talks) ((?:" + LANGS + ") )?((?:very |so |more )?)fluent\\b(?=\\s*(?:$|[.,!?]|(?:and|but|because|in|now|with|like)\\b))", "$1 $2$3fluently", "Untuk cara melakukan, pakai akhiran -ly.");
  rule("\\b(sing|sings|sang|dance|dances|danced|smile|smiles) ((?:very |so )?)beautiful\\b", "$1 $2beautifully", "Untuk cara melakukan, pakai akhiran -ly.");
  rule("\\b(drive|drives|drove|driving|walk|walks|listen|listens|read|speak|ride|rides) ((?:very |more )?)careful\\b", "$1 $2carefully", "Untuk cara melakukan, pakai akhiran -ly.");
  rule(`\\b(speak|speaks|speaking|sing|sings|play|plays|plays the piano|cook|cooks|write|writes|swim|swims|dance|dances|drive|drives) ((?:${LANGS}|${SPORT}|the (?:piano|guitar|violin)) )?((?:very |so )?)good\\b(?=\\s*(?:$|[.,!?]|(?:and|but|because|now|in)\\b))`, "$1 $2$3well", "Untuk cara melakukan, pakai \"well\", bukan \"good\".");
  // ---------- Jawaban untuk pertanyaan "did" ----------
  const DID = any(BASE.filter((v) => !new RegExp(`^(?:${STATE}|have|live|work|study|use|speak)$`).test(v)));
  const told = new RegExp(`^((?:yes|no|well|so|first|then|actually)?,? ?)(i|we|${MY} (?:${KINs}|family|parents|friends)|my friends and i) ((?:also |just |then )?)(${DID})\\b(?! (?:that|you)\\b)`, "i");
  /** "What did you do?" dijawab "I go to the beach": waktunya tidak disebut, tetapi pertanyaannya sudah lampau. */
  const asPast = (text) => (/\b(?:every|always|usually|often|now|sometimes|never|today|will|tomorrow)\b/i.test(text) ? text : text.replace(told, (m, a, p, x, v) => `${a}${p} ${x}${PAST[v.toLowerCase()]}`));
  return Object.assign(RULES, { asPast, FORMS: IRREGULAR, linked: (s) => JOIN.some((f) => f(s)) });
})();

if (typeof module !== "undefined") module.exports = GRAMMAR;
