/* Pembahasan lengkap soal Structure: kenapa pilihanmu salah, kenapa kuncinya benar, inti kalimatnya, dan pola materinya (pola.js).
   Datanya di folder bahas, satu berkas per materi soal harian dan satu per paket, dimuat saat dibutuhkan. Satu baris satu soal:
   id|tanda isi|pola|petunjuk|inti kalimat dengan ___ ({subjek} kalau di depannya masih ada keterangan)|kenapa benar|tiga alasan untuk pilihan lain (urutannya sama dengan di soal)|arti (soal paket)|tiga kolom untuk langkah.js (soal pilihan ganda)
   Alasan ditulis biasa, atau memakai kerangka ~nama:isi:isi~ tambahan. *kata* = bahasa Inggris, **kata** = tebal. Diuji di uji/uji-bahas.js. */
const BAHAS = (() => {
  "use strict";
  const node = typeof module !== "undefined", data = {}, loading = {};
  const P = node ? require("./pola.js") : POLA;
  const STAMP = {"aposisi": "178ee61f", "ar": "3abb3a3f", "banding": "b3baa313", "bd": "9e7da5aa", "benda": "d8fcb8fb", "gt": "9776ddc0", "hb": "e976875b", "inversi": "04ec08ae", "jl": "bea9fde0", "jm": "fcb44735", "kt": "4d09f0d7", "lb": "ce3e628c", "paralel": "1ea3f72d", "partisip": "69121746", "pl": "62d81b4f", "pr": "9bdd38a7", "s01": "474cdb56", "s02": "cc5b65f5", "s03": "d24413e4", "s04": "854c3204", "s05": "87799b6c", "s06": "52763059", "s07": "be03da02", "s08": "a5bf5f49", "s09": "b4e705cf", "s10": "23b9ac27", "s11": "e4d1d16e", "s12": "37dfd4a8", "s13": "fb7348c7", "s14": "87da267e", "s15": "d0dc3693", "s16": "56cd121b", "s17": "b525d082", "s18": "9e5a8901", "s19": "b5b621e5", "s20": "a485e874", "s21": "f089d1a0", "s22": "e3563a60", "s23": "66c831ea", "s24": "51df4341", "s25": "a4f5f10e", "s26": "bb46f3ee", "s27": "55bd9b73", "s28": "a6b9563d", "s29": "43d6b199", "s30": "72077940", "sambung": "c9f3acd0", "sifat": "7c7e91de", "subjek": "3800794a", "susun": "062fa90f", "sv": "ff611b30", "ti": "ee584433", "toing": "8ce50e5e", "ur": "448c96aa", "vb": "bbbf5e84", "verb": "6faed086"}; // versi berkas, diisi bangun.py untuk situs web

  /** Tanda isi soal. Kalau soalnya berubah, pembahasan lama tidak ditampilkan. */
  function sign(q) {
    let h = 7;
    for (const c of [q.q, q.right, ...q.wrong, q.fix || ""].join("|")) { h = Math.imul(h ^ c.charCodeAt(0), 0x5bd1e995); h ^= h >>> 13; }
    return ((h ^ (h >>> 15)) >>> 0).toString(36).slice(-4).padStart(4, "0");
  }
  function add(text) {
    text.trim().split("\n").forEach((l) => { const [id, v, pola, clue, frame, yes, a, b, c, arti, mark, pos, opts, inti] = l.split("|"); data[id] = { v, pola, clue, frame, yes, no: [a, b, c], arti, mark, pos, opts, inti }; });
  }

  const up = (t) => t.replace(/^(\W*)([a-z])/, (_, a, b) => a + b.toUpperCase());
  const low = (t) => t.replace(/^(The|A|An|In|One|Most|Many|Some|Each|Only|Much|Nearly|Two|Three|No|Its|Their|This|These|That|Those|All|Both|Few|Several|Every|Whether|How|What|Just|Neither|More|About|Nobody|Hummingbirds|Hurricanes|Rivers|Children|Cattle|Jazz|Rice|Words|Diamonds|Severe|Water|Evidence|Light|Salt)\b/, (m) => m.toLowerCase());
  const tidy = (t) => t.replace(/\s+/g, " ").replace(/\s+([,.;])/g, "$1").replace(/,\s*([.;])/g, "$1").trim();
  const fill = (frame, t) => up(tidy(frame.replace("___", t)));
  const NUM = { 1: "tunggal", 2: "jamak" };
  const JENIS = { b: "kata benda", s: "kata sifat", d: "kata keterangan (adverb)", k: "kata kerja" };

  /** Kerangka penjelasan. x: { o: pilihan atau bagian yang dijelaskan, r: jawaban atau perbaikan, S: subjek di inti kalimat, F: inti kalimat dengan o, R: inti kalimat yang benar }. */
  const T = {
    // Predikat yang hilang
    ing: (x, be) => `*${up(x.o)}* bentuk *-ing* dan tidak membawa waktu, jadi *${x.F}* belum menjadi kalimat.${be ? ` Bentuk ini baru bisa menjadi predikat kalau ada *be* di depannya: *${x.S} ${be} ${x.o}*.` : ""}`,
    ingp: (x) => `*${up(x.o)}* bentuk *-ing*. Bentuk ini tidak membawa waktu, dan artinya aktif. Padahal *${low(x.S)}* dikenai tindakan, jadi dipakai *be* + V3: *${x.r}*.`,
    being: (x) => `*${up(x.o)}* adalah bentuk *-ing* dari *be*. Bentuk ini tidak membawa waktu, jadi *${x.F}* belum menjadi kalimat. Yang membawa waktu adalah *is*, *are*, *was*, dan *were*.`,
    rel: (x) => { const [a, ...b] = x.o.split(" "); return `*${up(a)}* membuka anak kalimat yang menjelaskan *${low(x.S)}*. Karena itu *${b.join(" ")}* menjadi milik anak kalimat, dan *${low(x.S)}* sendiri tetap belum punya predikat.`; },
    to: (x) => `*${up(x.o)}* adalah infinitif (*to* + V1). Bentuk ini tidak membawa waktu, jadi tidak bisa menjadi satu-satunya predikat untuk *${low(x.S)}*. Infinitif baru bisa dipakai sesudah verb lain yang membawa waktu, misalnya *needs* atau *began*.`,
    dobel: (x) => { const p = x.o.split(" ")[0]; return `Subjeknya sudah ada, yaitu *${low(x.S)}*. Kata *${p}* menunjuk hal yang sama, jadi subjeknya tertulis dua kali.`; },
    num: (x, n, core, near) => `*${up(x.o)}* dipakai untuk subjek ${NUM[3 - n]}. Inti subjeknya *${core}*, ${NUM[n]}, jadi yang cocok *${x.r}*.${near ? ` *${up(near)}* hanya bagian dari penjelasnya.` : ""}`,
    pasif: (x) => `*${up(x.o)}* bentuk pasif, artinya *${low(x.S)}* dikenai tindakan. Di sini *${low(x.S)}* yang melakukannya, jadi dipakai bentuk aktif *${x.r}*.`,
    aktif: (x, arti) => `*${up(x.o)}* bentuk aktif, artinya *${low(x.S)}* ${arti}. Padahal *${low(x.S)}* yang dikenai tindakan, jadi dipakai *${x.r}*.`,
    th: (x, v, isi) => `Sesudah *${v}* dibutuhkan kata yang berarti "bahwa". Isinya, *${isi}*, sudah punya subjek dan predikat, jadi dipakai *that*.`,
    ft: (x, n, isi) => `*${up(n)}* dijelaskan isinya. Isi itu, *${isi}*, sudah punya subjek dan predikat, jadi dipakai *that*.`,
    xw: (x, isi) => `*What* harus mengisi subjek atau objek yang kosong. Di sini tidak ada yang kosong, karena *${isi}* sudah lengkap.`,
    xc: (x, v) => `*Which* berarti "yang mana" atau menjelaskan benda di depannya. Sesudah *${v}* yang dibutuhkan "bahwa".`,
    xn: (x, n, isi) => `*Which* harus menggantikan *${n}* di dalam anak kalimatnya. Padahal *${isi}* sudah lengkap, jadi tidak ada tempat untuk *which*.`,
    xp: (x, isi) => `*${up(x.o)}* preposisi, jadi sesudahnya harus benda. Di sini sesudahnya ada subjek dan predikat: *${isi}*.`,
    ut: (x, b) => `Ini urutan kalimat tanya. Di dalam kalimat lain, subjek ditulis dulu, baru verb: *${b}*.`,
    kv: (x, n) => `Verb untuk *${n}* tidak ada atau tidak membawa waktu, jadi anak kalimatnya belum lengkap.`,
    dt: (x, w) => `*That* dan *${w}* sama-sama kata pembuka. Cukup satu, yaitu *${w}*.`,
    wt: (x, v) => `*${up(v)}* butuh subjek. *What* berarti "hal yang", jadi sekaligus membuka anak kalimat dan menjadi subjeknya.`,
    xt: (x, v) => `*That* hanya berarti "bahwa" dan tidak bisa menjadi subjek. Akibatnya *${v}* tidak punya subjek.`,
    xi: (x, v, p) => `Dengan *it*, *it ${v}* menjadi kalimat sendiri. Lalu predikat utamanya, *${p}*, tidak punya subjek.`,
    wo: (x, v) => `*${up(v)}* butuh subjek berupa orang, jadi dipakai *who*.`,
    wm: (x, v) => `*Whom* untuk objek. Di sini yang dibutuhkan subjek untuk *${v}*, jadi *who*.`,
    hw: (x, isi, arti) => `*${up(isi)}* sudah punya subjek dan predikat. Yang kurang keterangan ${arti}, jadi dipakai *${low(x.r)}*.`,
    rl: (x, v) => `*Which* berarti "yang mana", jadi harus mengisi bagian yang kosong. Di sini *${v}* sudah lengkap.`,
    rs2: (x, n, v, o) => `*${up(v)}* di dalam keterangan itu butuh subjek. Yang dijelaskan *${low(n)}*, ${o ? "orang" : "bukan orang"}, jadi dipakai *${x.r}*.`,
    rw: (x, n, m) => `Sesudahnya ada benda *${m}* tanpa artikel, dan itu milik *${low(n)}*. Kata yang menyambung sekaligus menyatakan milik adalah *whose*.`,
    rit: (x, v) => `*${up(x.o)}* memulai kalimat baru tanpa kata sambung. Padahal kalimat ini sudah punya predikat, yaitu *${v}*.`,
    rno: (x, v) => `Tanpa kata penghubung, *${x.o}* menjadi predikat kedua di samping *${v}*.`,
    rko: (x, n) => `*That* tidak dipakai sesudah koma. Untuk keterangan tambahan tentang *${low(n)}* dipakai *${x.r}*.`,
    ror: (x, n) => `*Which* untuk benda atau hewan. Yang dijelaskan *${low(n)}*, orang.`,
    rbd: (x, n) => `*Who* untuk orang. Yang dijelaskan *${low(n)}*, bukan orang.`,
    rwm: (x, v) => `*Whom* untuk objek. Yang dibutuhkan di sini subjek untuk *${v}*.`,
    rws: (x, v) => `*Whose* menyatakan milik dan harus langsung diikuti benda. Di sini sesudahnya *${v}*.`,
    rwt: (x, n) => `*What* berarti "hal yang" dan berdiri sendiri. Kata ini tidak bisa menjelaskan benda di depannya, *${low(n)}*.`,
    rpr: (x, p) => `Sesudah preposisi *${p}* tidak dipakai *that*. Yang dipakai *${x.r.split(" ").pop()}*.`,
    rwr: (x, v) => `*Where* menyatakan tempat dan tidak bisa menjadi subjek. Padahal *${v}* butuh subjek.`,
    rwi: (x, isi, arti) => `*Which* harus menjadi subjek atau objek. Padahal *${isi}* sudah lengkap. Yang kurang keterangan ${arti}, jadi *${x.r}*.`,
    rhi: (x) => `*${up(x.o)}* menyatakan milik, tetapi tidak menyambung dua kalimat. Yang melakukan keduanya *whose*.`,
    rwn: (x, m) => `*${up(x.o)}* harus mengisi subjek atau objek yang masih kosong di anak kalimatnya. Di sini tidak ada yang kosong, karena *${m}* sudah mengisinya. Yang dibutuhkan penanda milik untuk *${m}*: *${x.r}*.`,
    rdb: (x, w, v) => `*${up(w)}* dan *${x.o.split(" ")[0]}* sama-sama subjek untuk *${v}*. Cukup kata penghubungnya.`,
    rpd: (x) => `Preposisinya harus di depan kata penghubung: *${x.r}*.`,
    ks: (x, isi, arti) => `Sesudahnya ada subjek dan predikat, *${isi}*, jadi dibutuhkan kata sambung. Yang artinya cocok *${low(x.r)}*, "${arti}".`,
    kp: (x, b, arti) => `Sesudahnya hanya ada benda, *${b}*, jadi dibutuhkan preposisi. Yang artinya cocok *${low(x.r)}*, "${arti}".`,
    xq: (x, b) => `*${up(x.o)}* juga harus diikuti benda, misalnya *${low(x.o)} ${b}*.`,
    xk: (x, b) => `*${up(x.o)}* kata sambung, jadi sesudahnya harus ada subjek dan predikat. Di sini hanya ada benda: *${b}*.`,
    xa: (x) => `*${up(x.o)}* kata keterangan, bukan kata sambung, jadi tidak bisa menyambung dua kalimat ini.`,
    xm: (x, arti, hub) => `*${up(x.o)}* berarti "${arti}", padahal di sini hubungannya ${hub}.`,
    tj: (x, isi) => `Ini tujuan, dan sesudahnya ada subjek: *${isi}*. Jadi dipakai *so that*, "supaya".`,
    x1: (x, isi) => `*${up(x.o)}* langsung diikuti V1. Di sini sesudahnya ada subjek: *${isi}*.`,
    // Partisip: penjelas benda (b), keterangan di depan koma (f), alasan salah (h)
    bv: (x, n, p, m) => `Predikatnya sudah ada, yaitu *${p}*. Jadi bagian kosong hanya menjelaskan *${n}*: ${m}. Bendanya dikenai tindakan, jadi dipakai V3.`,
    bi: (x, n, p, m) => `Predikatnya sudah ada, yaitu *${p}*. Jadi bagian kosong hanya menjelaskan *${n}*: ${m}. Bendanya sendiri yang melakukannya, jadi dipakai *-ing*.`,
    fv: (x, n, m) => `Bagian di depan koma menjelaskan subjeknya, *${n}*. Subjek ini ${m}, jadi ia dikenai tindakan dan dipakai V3.`,
    fi: (x, n, m) => `Bagian di depan koma menjelaskan subjeknya, *${n}*. Subjek inilah yang ${m}, jadi dipakai *-ing*.`,
    hi: (x, n, m) => `Bentuk *-ing* berarti *${n}* melakukannya sendiri. Padahal *${n}* ${m}, jadi dipakai V3.`,
    hv: (x, n, m) => `V3 berarti *${n}* dikenai tindakan. Padahal *${n}* sendiri yang ${m}.`,
    hp: (x, p) => `*${up(x.o)}* membawa waktu, jadi menjadi predikat kedua di samping *${p}*. Dua predikat tidak bisa ditempel begitu saja tanpa penghubung.`,
    hs: (x, n) => `*${up(x.o)}* sudah punya subjek dan predikat sendiri. Di depan koma cukup keterangan, karena kalimat utamanya baru dimulai dari *${n}*.`,
    ht: (x, m, n) => `*${up(x.o)}* menyatakan tujuan, "${m}". Yang dibutuhkan di sini keterangan tentang *${n}*.`,
    h1: (x, v, n, be) => { const w = x.o.split(" ")[0]; return `*${up(w)} ${v}* bentuk aktif, jadi *${n}* yang melakukannya. Yang benar pasif, *${w} ${be} ${v}*, atau cukup *${v}*.`; },
    hh: (x, v, n) => `*Having ${v}* bentuk aktif, jadi *${n}* yang melakukannya. Padahal *${n}* dikenai tindakan, jadi cukup *${v}*.`,
    hn: (x) => `*${up(x.o)}* membawa waktu, tetapi tidak punya subjek. Di depan koma cukup keterangan: *${low(x.r)}*.`,
    hb: (x, f) => `Kalau *${x.o.split(" ")[0]}* dipakai, subjeknya juga harus ditulis: *${f}*. Tanpa subjek, *be* ikut hilang dan tinggal *${x.r}*.`,
    hf: (x, s, f) => `Kalau ada subjek *${s}*, verb-nya harus membawa waktu: *${f}*. Tanpa subjek, cukup *${low(x.r)}*.`,
    hq: (x, w, f) => `Sesudah *${w}* harus ada verb yang membawa waktu: *${f}*. Kalau memakai *-ing*, *${w}* tidak perlu.`,
    sm: (x, k, n, m) => `Subjek kedua bagian sama, *${n}*, jadi sesudah *${k}* subjek dan *be* boleh dihilangkan. Subjek itu ${m}, jadi dipakai V3.`,
    sg: (x, k, n, m) => `Subjek kedua bagian sama, *${n}*, jadi sesudah *${k}* subjeknya boleh dihilangkan. Subjek itu yang ${m}, jadi dipakai *-ing*.`,
    hg: (x, n, m) => `*${up(x.o)}* bentuk pasif, artinya *${n}* dikenai tindakan. Padahal *${n}* sendiri yang ${m}.`,
    // Aposisi: benda yang menjelaskan benda
    ap: (x, n, p) => `*${up(n)}* sudah punya predikat, yaitu *${p}*. Bagian di antara dua koma hanya keterangan tambahan, jadi cukup frasa benda tanpa verb utama: *${x.r}*.`,
    ay: (x, p) => `Predikatnya sudah ada, yaitu *${p}*, tetapi subjeknya belum. Bagian di antara dua koma hanya keterangan, jadi cukup *${low(x.r)}*.`,
    as: (x, p) => `Bagian sebelum koma hanya keterangan. Sesudah koma dibutuhkan subjek untuk *${p}*, jadi cukup *${x.r}*.`,
    ae: (x, n, p) => `Kalimat utamanya sudah lengkap: *${n} ${p}*. Bagian di depan koma hanya keterangan tentang *${n}*, jadi cukup frasa benda.`,
    ad: () => "*And* menyambung dua hal yang setara. Bagian sebelum koma hanya keterangan, jadi tidak ada yang perlu disambung.",
    aw: (x, f) => { const w = f.split(" ")[0]; return `Sesudah *${w}* harus ada verb: *${f}*. Tanpa verb, cukup frasa bendanya.`; },
    a0: () => "*Where* menunjuk tempat dan harus diikuti subjek dan predikat. Di sini sesudahnya hanya frasa benda.",
    aa: (x, n) => `Urutannya artikel, kata sifat, lalu benda. *${up(n)}* benda tunggal yang bisa dihitung, jadi memakai *${x.r.split(" ")[0]}*.`,
    aq: (x, n) => `*${up(n)}* benda tunggal yang bisa dihitung, jadi butuh artikel di depannya: *${x.r}*.`,
    aj: (x, n) => `*${up(x.o.split(" ")[0])}* untuk satu benda, jadi tidak cocok dengan bentuk jamak *${n}*.`,
    ak: (x, w, n, a) => `*${up(w)}* kata keterangan (adverb). Yang menjelaskan benda *${n}* harus kata sifat: *${a}*.`,
    // Infinitif dan gerund
    tg: (x, k) => `Sesudah *${k}* tidak dipakai *-ing*. Pasangannya *to* + V1: *${x.r}*.`,
    tb: (x, k) => `Sesudah *${k}*, V1 tidak bisa langsung dipakai. Harus ada *to*: *${x.r}*.`,
    td: (x, k) => `*${up(x.o)}* bentuk lampau atau V3. Sesudah *${k}* dipakai *to* + V1.`,
    tf: (x) => `*For* tidak diikuti V1. Untuk tujuan dipakai *to* + V1: *${x.r}*.`,
    gb: (x, p) => `*${up(p)}* preposisi, jadi tidak diikuti V1. Yang dipakai bentuk *-ing*: *${x.r}*.`,
    gt: (x, p) => `*${up(p)}* sudah preposisi, dan sesudah preposisi tidak dipakai *to* + V1. Yang dipakai *${x.r}*.`,
    gd: (x, p) => `*${up(x.o)}* bentuk lampau atau V3. Sesudah preposisi *${p}* dipakai bentuk *-ing*.`,
    gn: (x, k) => `Sesudah *${k}* tidak dipakai *to* + V1. Yang dipakai bentuk *-ing*: *${x.r}*.`,
    gz: (x, k) => `Sesudah *${k}* tidak dipakai V1. Yang dipakai bentuk *-ing*: *${x.r}*.`,
    gx: (x, k) => `*${up(x.o)}* bentuk lampau atau V3. Sesudah *${k}* dipakai bentuk *-ing*.`,
    gk: (x, k) => `*To* sesudah *${k}* adalah preposisi, bukan penanda V1. Jadi *${x.o}* tidak cocok, dan yang dipakai *${x.r}*.`,
    oj: (x, v, o) => `Polanya *${v}* + objek + *to* + V1. Objeknya *${o}*, dan verb kedua menyebut apa yang terjadi pada objek itu: *${x.r}*.`,
    oi: (x, v) => `Sesudah *${v}* + objek tidak dipakai *-ing*. Yang dipakai *to* + V1: *${x.r}*.`,
    ob: (x, v) => `Sesudah *${v}* + objek, V1 tidak bisa langsung dipakai. Harus ada *to*: *${x.r}*.`,
    od: (x, v) => `*${up(x.o)}* bentuk lampau atau V3. Sesudah *${v}* + objek dipakai *to* + V1.`,
    // Sejajar
    pd: (x, a, b, j) => `Bagian yang didaftar harus sama bentuknya. *${up(a)}* dan *${b}* ${j}, jadi yang terakhir juga: *${x.r}*.`,
    px: (x, apa, j) => `*${up(x.o)}* ${apa[0] === "*" ? `memakai ${apa}` : apa}, sedangkan bagian lain di daftar itu ${j}. Bentuknya tidak sejajar.`,
    pq: (x, a, b) => `Di kalimat ini ada *${a}*. Pasangan tetapnya *${b}*: *${a} ... ${b}*.`,
    pw: (x, a, b) => `*${up(x.o)}* bukan pasangan *${a}*. Yang benar *${a} ... ${b}*.`,
    // Perbandingan
    cb: (x, a, b) => `Dua hal dibandingkan, *${a}* dan *${b}*, jadi dipakai bentuk perbandingan dengan *than*.`,
    cs: (x, g) => `Yang dibandingkan lebih dari dua, yaitu *${g}*. Jadi dipakai bentuk "paling" dengan *the*: *${x.r}*.`,
    ct: (x, f) => `Polanya *the* + perbandingan, lalu *the* + perbandingan lagi: "makin ..., makin ...". Bagian pertama *${f}*, jadi bagian kedua *${x.r}*.`,
    cd: (x, n, b) => `Yang dibandingkan *${b}*, ${NUM[n]}. Supaya kata itu tidak diulang, dipakai *${x.r}*.`,
    cn: (x, n, b) => `*${up(x.o)}* dipakai untuk benda ${NUM[3 - n]}. Yang digantikan di sini *${b}*, ${NUM[n]}, jadi *${x.r}*.`,
    c0: () => "Di bagian kedua, *the* wajib ada di depan perbandingannya.",
    // Urutan terbalik
    in: (x, k, f) => `Kalimat dimulai dengan *${k}*, ungkapan yang artinya negatif atau membatasi. Karena itu urutannya seperti kalimat tanya, kata bantu dulu baru subjek: *${f || x.r}*.`,
    iu: (x, k, f) => `Ini urutan kalimat biasa. Karena *${k}* ada di depan, kata bantunya harus ditulis sebelum subjek: *${f || x.r}*.`,
    ib: (x, d) => `Kata bantu *${d}* sudah ada, tetapi masih di belakang subjek. Letaknya harus di depan subjek: *${x.r}*.`,
    ig: (x) => `Bentuk ini tidak membawa waktu, dan kata bantu di depan subjek juga tidak ada. Yang benar *${x.r}*.`,
    ij: (x, k) => `Hanya kata bantu pertama yang pindah ke depan subjek. *${up(k)}* tetap di belakang subjek: *${x.r}*.`,
    ik: (x) => `Sesudah keterangan tempat, verb-nya sendiri yang pindah ke depan subjek. Tidak perlu *do* atau *does*: *${x.r}*.`,
    ip: (x, k, s, n) => `Setelah keterangan tempat *${k}*, penulis bisa memakai inversi. Pada susunan ini, subjek *${s}* berada setelah kata kerja. Karena subjeknya ${NUM[n]}, pilih *${x.r}*.`,
    im: (x, v, n, s) => `*${up(v)}* dipakai untuk subjek ${NUM[3 - n]}. Subjeknya *${s}*, ${NUM[n]}, jadi *${x.r}*.`,
    ie: (x, k, s) => `Subjeknya sudah ada di belakang, yaitu *${s}*. Kata *${k}* membuat subjeknya dua.`,
    iz: (x) => `*${up(x.o)}* tidak membawa waktu, jadi kalimatnya belum punya predikat.`,
    iv: (x, s) => `Di sini hanya ada subjeknya, *${s}*. Verb atau kata bantunya hilang: *${x.r}*.`,
    iw: (x, w) => `*${up(w)}* membuka anak kalimat, jadi kalimat utamanya tidak punya predikat.`,
    iy: (x, k) => `Kalimat dimulai dengan *${k}*, dan di belakang ada *that*. Kalau bagian ini dipindah ke depan, kata bantu atau *be* ditulis sebelum subjek: *${x.r}*.`,
    ix: (x, k) => `Ini urutan kalimat biasa. Karena *${k}* dipindah ke depan, *be* atau kata bantu harus ditulis sebelum subjek: *${x.r}*.`,
    akt: (x) => `*${up(x.o)}* bentuk aktif, jadi *${low(x.S)}* seolah melakukannya sendiri. Padahal *${low(x.S)}* dikenai tindakan, jadi dipakai *be* + V3: *${x.r}*.`,
    wk: (x, w) => `Waktunya tidak cocok. ${w}`,
    mod: (x, m) => `Sesudah *${m}* harus V1. *${up(x.o)}* bukan V1.`,
    rus: (x, w) => `*${up(x.o)}* bukan bentuk yang ada. ${w}`,
    yp: (x, m, w) => `${m}, jadi subjeknya dikenai tindakan dan dipakai *be* + V3. ${w}`,
    v3: (x) => `*${up(x.o)}* di sini V3 tanpa *be*. Sendirian, V3 hanya bisa menjadi penjelas, belum menjadi predikat pasif. Lengkapnya *${x.r}*.`,
    // Subjek yang hilang
    srel: (x, v, w) => `Kata *${w}* membuat *${v}* menjadi milik anak kalimat. Subjeknya memang ada, tetapi kalimat utamanya kehilangan predikat.`,
    ssub: (x, v, w) => `*${up(w)}* mengubah seluruhnya menjadi anak kalimat. Kalimat utamanya jadi tidak ada, padahal *${v}* butuh subjek biasa.`,
    sit: (x, v, w) => `*${up(w)}* sudah membawa subjek dan predikat sendiri, padahal *${v}* juga predikat. Dua predikat itu tidak disambung apa pun.`,
    sprep: (x, v, w) => `*${up(w)}* adalah preposisi, jadi *${x.o}* hanya keterangan. Keterangan tidak bisa menjadi subjek untuk *${v}*.`,
    sver: (x, v, w) => `*${up(w)}* menambah predikat baru, padahal *${v}* sudah menjadi predikat. Satu kalimat jadi punya dua predikat tanpa penghubung.`,
    // Subjek dan predikat hilang
    ling: (x, v) => `Subjeknya ada, tetapi *${v}* tidak membawa waktu. Kalimatnya belum punya predikat, dan di luar titik-titik juga tidak ada yang bisa mengisinya.`,
    lrel: (x, v, w) => `Kata *${w}* membuat *${v}* menjadi milik anak kalimat, jadi kalimat utamanya tidak punya predikat. Pembaca masih menunggu kelanjutannya.`,
    lsub: (x, w) => `*${up(w)}* mengubahnya menjadi anak kalimat. Anak kalimat butuh kalimat utama, dan di soal ini kalimat utamanya tidak ada.`,
    lnom: (x) => `*${up(x.o)}* hanya frasa benda. Di dalamnya tidak ada kata kerja yang membawa waktu, jadi kalimatnya belum punya predikat.`,
    lsat: (x, v) => `Baru ada subjeknya. Kata kerja yang membawa waktu belum ada, jadi masih kurang *${v}*.`,
    // Kenapa benar
    Yp: (x, cut, n, t, w) => `${cut ? `Tutup dulu penjelas *${cut}*. Yang tersisa *${x.frame}*: subjeknya ada, predikatnya belum.` : `Subjeknya sudah ada, yaitu *${low(x.S)}*, tetapi predikatnya belum.`} *${up(x.r)}* mengisi tempat itu${n ? `, dan bentuknya cocok dengan subjek ${NUM[n]}` : ""}.${t === "p" ? " Dipakai bentuk sekarang karena isinya fakta umum." : t === "l" ? ` Dipakai bentuk lampau karena kejadiannya sudah lewat${w ? ` (*${w}*)` : ""}.` : t === "s" ? ` Subjeknya dikenai tindakan, jadi dipakai *be* + V3${w ? `. Kejadiannya sudah lewat (*${w}*)` : ""}.` : ""}`,
    Ys: (x, v) => `Predikatnya sudah ada, yaitu *${v}*, tetapi belum jelas siapa atau apa yang dibicarakan. Yang kurang hanya subjek, jadi cukup kata benda: *${x.r}*. Tidak perlu kata sambung dan tidak perlu kata kerja baru.`,
    Yl: (x, s, v) => `Kalimat utamanya belum punya subjek dan belum punya predikat. Jawaban ini membawa keduanya: *${s}* sebagai subjek, *${v}* sebagai predikat.`
  };
  // Bentuk pembanding untuk kata yang sudah benar, supaya jelas kenapa bentuk lainnya tidak cocok
  const LAIN = { is: "are", are: "is", was: "were", were: "was", has: "have", have: "has", does: "do", do: "does", people: "person", children: "child", men: "man", women: "woman", feet: "foot", teeth: "tooth", lives: "life", leaves: "leaf", wolves: "wolf", shoes: "shoe", canoes: "canoe", person: "people", child: "children", man: "men", woman: "women" };
  const plus = (w) => LAIN[w] || (/[^aeiou]y$/.test(w) ? w.slice(0, -1) + "ies" : /(s|x|z|ch|sh|o)$/.test(w) ? w + "es" : w + "s");
  const minus = (w) => LAIN[w] || (/^(dies|lies|ties|movies)$/.test(w) ? w.slice(0, -1) : /ies$/.test(w) ? w.slice(0, -3) + "y" : /(ss|x|ch|sh|o)es$/.test(w) ? w.slice(0, -2) : w.replace(/s$/, ""));
  const sifat = (w) => (/ically$/.test(w) ? w.slice(0, -4) : /[^aeiou]ily$/.test(w) ? w.slice(0, -3) + "y" : /bly$/.test(w) ? w.slice(0, -1) + "e" : w === "fully" ? "full" : w.slice(0, -2));
  const MODAL = /^(can|cannot|could|will|would|should|must|may|might)$/;
  const ADV = { even: "bahkan", first: "pertama kali", backward: "ke belakang", quite: "cukup", never: "tidak pernah", very: "sangat", early: "lebih awal", much: "sangat", often: "sering", again: "lagi", alone: "sendirian", together: "bersama-sama", still: "masih", well: "baik", once: "dulu", so: "begitu", soon: "segera" };
  const MILIK = { its: "their", his: "their", her: "their", their: "its", it: "they", he: "they", she: "they", they: "it" }, OBJEK = { it: "them", him: "them", her: "them", them: "it" };
  const PASANG = { although: "Kalau sesudahnya hanya benda, yang dipakai *despite* atau *in spite of*.", because: "Kalau sesudahnya hanya benda, yang dipakai *because of*.", while: "Kalau sesudahnya hanya benda, yang dipakai *during*.", when: "Kalau sesudahnya hanya benda, yang dipakai *during* atau *at*.", but: "Kata ini dipakai karena kedua bagiannya berlawanan, jadi *and* atau *so* tidak cocok.", that: "Isinya sudah lengkap, jadi *what* atau *which* tidak cocok.", until: "Batas akhirnya disebut dengan kalimat, dan bentuk *until* tidak berubah.", since: "Kata ini bisa berarti waktu atau alasan, dan artinya terlihat dari isi kalimatnya.", once: "Kata ini bisa menyambung kalimat, sama seperti *after* dan *when*.", before: "Bentuknya tetap *before*, baik diikuti kalimat maupun benda.", after: "Bentuknya tetap *after*, baik diikuti kalimat maupun benda." };
  const DEPAN = { during: "Kalau sesudahnya ada subjek dan predikat, yang dipakai *while*.", by: "*By* menunjukkan pelaku atau penyebabnya.", unlike: "Kata ini membandingkan dua benda yang berbeda.", without: "Kata ini tidak butuh *no* atau *not* lagi, karena artinya sudah negatif.", before: "Bentuknya tetap *before*, baik diikuti benda maupun kalimat.", after: "Bentuknya tetap *after*, baik diikuti benda maupun kalimat.", including: "Kata ini berakhiran *-ing*, tetapi di sini preposisi, bukan verb." };
  const PP = {"a patent for":"hak paten untuk","a piece of":"sepotong","a school for":"sekolah untuk","according to":"menurut","accuse of":"menuduh melakukan","act as":"berfungsi sebagai","adapted to":"cocok untuk","admire for":"mengagumi karena","along with":"bersama","as ... as":"se... dengan","as well as":"dan juga","ask for":"meminta","at a low temperature":"pada suhu rendah","at least":"paling sedikit","at the age of":"pada umur","at the bottom":"di dasar","at the bottom of":"di dasar","at the court of":"di istana","at the end":"di akhir","at the end of":"di akhir","at the mouth of":"di muara","award ... for":"memberi penghargaan atas","away from":"menjauh dari","based on":"berdasarkan","be descended from":"keturunan dari","be made up of":"terdiri dari","between ... and":"antara ... dan","between two":"di antara dua","breathe through":"bernapas lewat","bring ... to":"membawa ke","by accident":"secara tidak sengaja","by means of":"dengan memakai","carry away from":"membawa menjauh dari","cause of":"penyebab","change from ... into":"berubah dari ... menjadi","classify ... as":"menggolongkan sebagai","close to":"dekat dengan","come from":"berasal dari","common in":"umum di","communicate with":"berkomunikasi dengan","composed of":"tersusun dari","connected to":"tersambung ke","consider ... to be":"menganggap sebagai","covered with":"tertutup","crowded with":"penuh dengan","deal with":"membahas","decorated ... with":"dihiasi dengan","depend on":"bergantung pada","depend on which":"bergantung padanya","disagree on":"berbeda pendapat tentang","drawings of":"gambar tentang","empty into":"bermuara ke","enrich ... with":"memperkaya dengan","escape from":"lari dari","explorer from":"penjelajah dari","export to":"mengekspor ke","far from":"jauh dari","feed on":"makan","float in":"mengapung di","for the benefit of":"demi kepentingan","force ... to":"memaksa untuk","free of":"bebas dari","from ... as well as from":"dari ... dan juga dari","from ... to":"dari ... sampai","from right to left":"dari kanan ke kiri","go on until":"berlangsung sampai","hundreds of":"ratusan","images of":"gambar tentang","in exchange for":"sebagai ganti","in front of":"di depan","in its place":"di tempatnya","in place":"tetap di tempatnya","in search of":"untuk mencari","in spite of":"meskipun ada","in the middle of":"di tengah","influence on":"pengaruh terhadap","known for":"terkenal karena","learn about":"belajar tentang","look for":"mencari","look like":"terlihat seperti","made from":"dibuat dari","made of":"terbuat dari","make ... from":"membuat dari","many of the":"banyak dari","material for":"bahan untuk","mistake ... for":"mengira sebagai","most of the":"sebagian besar dari","most of them from":"sebagian besar dari mereka berasal dari","move from":"berpindah dari","move into":"berpindah ke dalam","move to ... from":"pindah ke ... dari","named after":"dinamai menurut","named for":"dinamai menurut","natural to":"alami bagi","no matter how":"tidak peduli seberapa","not ... until":"baru ... pada","noted for":"terkenal karena","on Earth":"di Bumi","on an island":"di sebuah pulau","on the surface":"di permukaan","one of the":"salah satu dari","opened to":"dibuka untuk","pass through":"melewati","pay for":"membayar","play with":"bermain dengan","played with":"dimainkan dengan","pour ... into":"menuangkan ke dalam","press ... into":"menekan ke dalam","prevent ... from":"mencegah supaya tidak","prized for":"dihargai karena","progress toward":"kemajuan menuju","proposal for":"usulan untuk","protect ... from":"melindungi dari","published on":"diterbitkan tentang","put ... in":"menaruh di dalam","rely on":"mengandalkan","remove ... from":"membuang dari","resistant to":"tahan terhadap","result in":"mengakibatkan","rich in":"kaya akan","save ... from":"menyelamatkan dari","say about":"mengatakan tentang","shape ... into":"membentuk menjadi","so ... that":"begitu ... sampai","spend ... on":"menghabiskan untuk","spray ... on":"menyemprotkan ke","suffer from":"menderita","supply ... to":"memasok ke","survive in":"bertahan hidup di","take for granted":"menganggap biasa","tear ... from":"mencabut dari","tell ... from":"membedakan dari","the bottom of":"dasar dari","the difference between":"perbedaan antara","the entrance to":"pintu masuk ke","the invention of":"penemuan","the loss of":"hilangnya","the need for":"kebutuhan akan","the same":"yang sama","the study of":"ilmu tentang","the top of":"puncak dari","the work of":"pekerjaan","thousands of":"ribuan","to the north of":"di sebelah utara","together with":"bersama","too shallow for":"terlalu dangkal untuk","trained as":"dilatih menjadi","transform ... into":"mengubah menjadi","turn ... into":"mengubah menjadi","turn into":"berubah menjadi","use ... for":"memakai untuk","used for":"dipakai untuk","used to build":"dipakai untuk membangun","valued for":"dihargai karena","wake from":"bangun dari","well known for":"sangat terkenal karena","with the help of":"dengan bantuan","within a matter of":"hanya dalam hitungan","write on":"menulis tentang","written for":"ditulis untuk"};
  const SETARA = { many: "*Much* hanya untuk benda yang tidak bisa dihitung.", few: "*Little* hanya untuk benda yang tidak bisa dihitung.", several: "*Much* atau *little* hanya untuk benda yang tidak bisa dihitung.", "a few": "*A little* hanya untuk benda yang tidak bisa dihitung.", some: "Artinya \"beberapa\", jadi bendanya memakai bentuk jamak.", much: "*Many* hanya untuk benda jamak yang bisa dihitung.", little: "*Few* hanya untuk benda jamak yang bisa dihitung.", "very little": "*Few* hanya untuk benda jamak yang bisa dihitung.", amount: "*Number* hanya untuk benda jamak yang bisa dihitung.", other: "*Others* berdiri sendiri, tanpa benda di belakangnya.", most: "*Almost* berarti \"hampir\" dan tidak bisa langsung diikuti benda.", all: "Artinya \"semua\", jadi bendanya memakai bentuk jamak.", no: "*Not* tidak bisa langsung diikuti benda seperti ini.", any: "Di sini artinya \"apa pun\", jadi bendanya tidak tertentu.", certain: "Di depan benda artinya \"tertentu\", bukan \"yakin\"." };
  const N = (n) => NUM[n] || n, arti = (t) => (t ? ` Di sini artinya "${t}".` : "");
  /** Error analysis: alasan satu bagian. Kode pendek dipakai untuk bagian yang sudah benar, menurut tugas katanya di kalimat. */
  Object.assign(T, {
    sv: (x, n, core, cut, near) => `Inti subjeknya *${core}*, ${N(n)}.${cut ? ` Bagian *${cut}* hanya penjelas, jadi lompati dulu.` : ""}${near ? ` *${up(near)}* memang lebih dekat, tetapi bukan subjeknya.` : ""} Karena itu *${x.o}* diganti *${x.r}*: *${x.R}*.`,
    svb: (x, n, core, tempat) => `Keterangan *${tempat}* ada di depan, jadi subjeknya di belakang verb: *${core}*, ${N(n)}. Karena itu *${x.o}* diganti *${x.r}*.`,
    svr: (x, n, core) => `Verb ini ada di dalam anak kalimat, jadi mengikuti benda yang dijelaskannya: *${core}*, ${N(n)}. Karena itu *${x.o}* diganti *${x.r}*.`,
    // Bentuk kata kerja yang salah
    wh: (x, h, f) => `Sesudah *${h}* dipakai V3${f ? ` (*${f}*)` : ""}. Karena itu *${x.o}* diganti *${x.r}*.`,
    wp: (x, s, b, f) => `*${up(s)}* dikenai tindakan, jadi dipakai *be* + V3. Sesudah *${b}*, *${x.o}* harus diganti V3-nya${f ? ` (*${f}*)` : ""}: *${x.r}*.`,
    w1: (x, m) => `Sesudah *${m}* dipakai V1, tanpa *-s*, *-ing*, atau *-ed*. Karena itu *${x.o}* diganti *${x.r}*.`,
    wl: (x, w) => `Petunjuk waktunya *${w}*, masa lampau yang sudah selesai. Karena itu *${x.o}* diganti bentuk lampau *${x.r}*.`,
    wf: (x, s) => `*${up(x.o)}* tidak membawa waktu, jadi *${s}* belum punya predikat. Karena itu diganti *${x.r}*: *${x.R}*.`,
    // Benda tunggal dan jamak
    jw: (x, w, p) => `*${up(w)}* menunjuk lebih dari satu, jadi bendanya jamak: *${p || `${w} ${x.r}`}*. Karena itu *${x.o}* diganti *${x.r}*.`,
    jo: (x, w, p) => `*${up(w)}* berarti "salah satu dari beberapa". Bendanya lebih dari satu, jadi jamak: *${p}*. Karena itu *${x.o}* diganti *${x.r}*.`,
    jt: (x, w, p) => `Sesudah *${w}* dipakai benda tunggal: *${p || `${w} ${x.r}`}*. Karena itu *${x.o}* diganti *${x.r}*.`,
    ju: (x, m) => `*${up(x.r)}* (${m}) tidak bisa dihitung dalam bahasa Inggris, jadi tidak memakai *-s*. Karena itu *${x.o}* diganti *${x.r}*.`,
    jg: (x, m) => `*${up(x.o)}* bisa dihitung, dan yang dimaksud ${m}, lebih dari satu. Jadi bentuknya jamak: *${x.r}*.`,
    ji: (x, a, b, w) => `Bentuk jamak *${a}* tidak beraturan: *${b}*. ${w}`,
    // Jenis kata. j: b benda, s sifat, d adverb, k kerja
    d1: (x, j, v, m) => `Yang dijelaskan kata kerja *${v}*, jadi dibutuhkan kata keterangan (adverb). *${up(x.o)}* ${JENIS[j]}. Adverb-nya *${x.r}*, "${m}".`,
    d2: (x, j, n, m) => `Yang dijelaskan *${n}*, jadi dibutuhkan kata keterangan (adverb): seberapa atau dengan cara apa. *${up(x.o)}* ${JENIS[j]}. Adverb-nya *${x.r}*, "${m}".`,
    s1: (x, j, n, m) => `Yang dijelaskan benda *${n}*, jadi di depannya dibutuhkan kata sifat. *${up(x.o)}* ${JENIS[j]}. Kata sifatnya *${x.r}*, "${m}".`,
    s2: (x, j, s, b, m) => `Sesudah *${b}* dibutuhkan kata sifat yang menjelaskan *${s}*. *${up(x.o)}* ${JENIS[j]}. Kata sifatnya *${x.r}*, "${m}".`,
    n1: (x, j, m) => `Di antara *the* dan *of* dibutuhkan kata benda. *${up(x.o)}* ${JENIS[j]}. Kata bendanya *${x.r}*, "${m}".`,
    n2: (x, j, p, m) => `Sesudah *${p}* dibutuhkan kata benda. *${up(x.o)}* ${JENIS[j]}. Kata bendanya *${x.r}*, "${m}".`,
    n3: (x, a, b, m) => `Yang dimaksud orangnya, bukan bidangnya. *${up(x.o)}* berarti "${a}", sedangkan *${x.r}* berarti "${b}". ${m || ""}`.trim(),
    nd: (x, m) => `Kata benda yang berarti "${m}". ${/^(the|an?)$/.test(x.pv) && x.nx[0] === "of" ? `Letaknya di antara *${x.pv}* dan *of*, tempat untuk kata benda, bukan kata kerja atau kata sifat.` : "Di tempat ini memang dibutuhkan kata benda, bukan kata kerja atau kata sifat."}`,
    ka: (x, m) => `Kata keterangan yang berarti "${m}". Kata seperti ini bentuknya tetap, dan letaknya di kalimat ini sudah wajar.`,
    mt: () => "*More than* + jumlah berarti \"lebih dari\". Kedua kata ini satu paket, jadi *than* tidak bisa diganti *that* atau *from*.",
    ev: (x, n) => `*${up(x.o)}* diikuti benda tunggal: *${x.o.toLowerCase()} ${n}*. Artinya memang "setiap", tetapi bendanya tidak memakai *-s*.`,
    dn: (x, n) => `Langsung diikuti bendanya: *${x.o.toLowerCase()} ${n}*. ${SETARA[x.o.toLowerCase()] || "Kata ini penentu benda, jadi tempatnya memang di depan."}`,
    jn: (x, n) => `Benda ini menjelaskan jenis benda berikutnya: *${x.o} ${n}*. Tugasnya seperti kata sifat, jadi bentuknya tunggal, tanpa *-s*.`,
    ps: (x, n) => `Tanda *'s* menyatakan milik: *${x.o} ${n}*. Tanpa tanda itu, hubungan milik antara kedua bendanya hilang.`,
    // Kata ganti
    yj: (x, n, k) => `Yang ditunjuk *${n}*, ${NUM[k]}. *${up(x.o)}* dipakai untuk yang ${NUM[3 - k]}, jadi diganti *${x.r}*.`,
    yo: (x, v) => `Sesudah *${v}* dibutuhkan bentuk objek. *${up(x.o)}* bentuk subjek, jadi diganti *${x.r}*.`,
    yu: (x, v) => `Di sini dibutuhkan subjek untuk *${v}*. *${up(x.o)}* bukan bentuk subjek, jadi diganti *${x.r}*.`,
    ym: (x, b) => `Sesudahnya ada benda, *${b}*, jadi dibutuhkan kata milik. *${up(x.o)}* bukan kata milik, jadi diganti *${x.r}*.`,
    yw: (x, n) => `Yang ditunjuk *${n}*, orang. *Which* dipakai untuk benda dan hewan, jadi diganti *${x.r}*.`,
    yb: (x, n) => `Yang ditunjuk *${n}*, bukan orang. *${up(x.o)}* dipakai untuk orang, jadi diganti *${x.r}*.`,
    yr: (x, v, n) => `Pelaku dan objek *${v}* sama, yaitu *${n}*. Karena itu dipakai bentuk *-self* atau *-selves*: *${x.r}*.`,
    // Artikel
    a1: (x, w) => (/^an/i.test(x.r) ? `*${up(w)}* dimulai dengan bunyi vokal, jadi dipakai *an*, bukan *a*.` : `*${up(w)}* dimulai dengan bunyi konsonan, jadi dipakai *a*, bukan *an*.`),
    a2: (x, n, w) => `*${up(n)}* sudah tertentu, karena ${w}. Jadi dipakai *the*, bukan *${x.o.toLowerCase()}*.`,
    a3: (x, n) => `*${up(n)}* benda tunggal yang bisa dihitung, jadi tidak boleh berdiri sendiri. Karena itu ditulis *${x.r}*.`,
    a4: (x, n, w) => `*${up(n)}* ${w}. Jadi *${x.o.split(" ")[0].toLowerCase()}* dihapus.`,
    // Preposisi
    pz: (x, k, m) => `Pasangan tetapnya *${k}*, "${m}". Karena itu *${x.o}* diganti *${x.r}*.`,
    pt: (x, j, w) => `*${up(w)}* menunjuk ${j}, jadi preposisinya *${x.r.toLowerCase()}*, bukan *${x.o.toLowerCase()}*.`,
    pk: (x, v, w) => `*${up(v)}* langsung diikuti bendanya, tanpa preposisi${w ? `: *${w}*` : ""}. Jadi *${x.o}* dihapus.`,
    // Jumlah
    q1: (x, n, w) => `*${up(n)}* ${w ? `(${w}) ` : ""}tidak bisa dihitung, jadi dipakai *${x.r}*. *${up(x.o)}* hanya untuk benda jamak yang bisa dihitung.`,
    q2: (x, n) => `*${up(n)}* benda jamak yang bisa dihitung, jadi dipakai *${x.r}*. *${up(x.o)}* hanya untuk benda yang tidak bisa dihitung.`,
    // Kata berlebih
    l1: (x, s, v) => `Subjek untuk *${v}* sudah ada, yaitu *${s}*. *${up(x.o)}* menunjuk hal yang sama, jadi subjeknya dua. Hapus *${x.o}*.`,
    l2: (x, w, m) => `*${up(w)}* sudah berarti "${m}". *${up(x.o)}* mengulang arti yang sama, jadi dihapus.`,
    l3: (x, r, v) => `*${up(r)}* sudah menjadi subjek untuk *${v}*. *${up(x.o)}* membuat subjeknya dua, jadi dihapus.`,
    // Kata sambung
    c1: (x, k, m) => `Sesudahnya ada subjek dan predikat: *${k}*. *${up(x.o)}* hanya bisa diikuti benda, jadi diganti kata sambung *${x.r}*, "${m}".`,
    c2: (x, b, m) => `Sesudahnya hanya benda, *${b}*, tanpa predikat. *${up(x.o)}* harus diikuti kalimat, jadi diganti *${x.r}*, "${m}".`,
    c3: (x, p, w) => `Pasangannya *${p}*${w ? `, "${w}"` : ""}. Karena itu *${x.o}* diganti *${x.r}*.`,
    c4: (x, k) => `*${up(k)}* sudah menyambung kedua bagian kalimat ini. Satu kata sambung cukup, jadi *${x.o}* dihapus.`,
    // To + V1 dan -ing
    tv: (x, v, m) => `Sesudah *${v}*${m ? ` (${m})` : ""} dipakai *to* + V1. Karena itu *${x.o}* diganti *${x.r}*.`,
    gw: (x, v, m) => `Sesudah *${v}*${m ? ` (${m})` : ""} dipakai bentuk *-ing*. Karena itu *${x.o}* diganti *${x.r}*.`,
    gq: (x, p) => `*${up(p)}* di sini preposisi. Kata kerja sesudah preposisi memakai bentuk *-ing*, jadi *${x.o}* diganti *${x.r}*.`,
    ov: (x, v, o) => `Polanya *${v}* + objek + *to* + V1. Objeknya *${o}*, jadi *${x.o}* diganti *${x.r}*.`,
    mk: (x, v, o) => `Sesudah *${v}* + objek dipakai V1 tanpa *to*. Objeknya *${o}*, jadi *${x.o}* diganti *${x.r}*.`,
    tp: (x, m) => `Bagian ini menyatakan tujuan, "${m}". Untuk tujuan dipakai *to* + V1, jadi *${x.o}* diganti *${x.r}*.`,
    ta: (x, w, m) => `*${up(w)}* diikuti *to* + V1${m ? `, "${m}"` : ""}. Karena itu *${x.o}* diganti *${x.r}*.`,
    // Daftar yang sejajar
    pe: (x, a, b, j) => `Bagian yang sejajar harus sama bentuknya. *${up(a)}*${b ? ` dan *${b}*` : ""} ${j}, jadi *${x.o}* diganti *${x.r}*.`,
    ph: (x, a, b, j) => `Bagian yang sejajar harus sama bentuknya. *${up(a)}*${b ? ` dan *${b}*` : ""} ${j}, jadi *${x.o}* dihapus.`,
    // Perbandingan
    e1: (x, g) => `Yang dibandingkan lebih dari dua, yaitu semua *${g.replace(/^the /, "")}*. Jadi dipakai bentuk "paling", *${x.r}*, bukan *${x.o}*.`,
    e2: (x, g) => `Yang dibandingkan hanya dua, yaitu *${g}*. Jadi dipakai bentuk "lebih", *${x.r}*, bukan *${x.o}*.`,
    e3: (x, t) => `Ada pembandingnya, *than ${t}*. Jadi dipakai bentuk "lebih", *${x.r}*, bukan *${x.o}*.`,
    e5: (x, a) => `Sesudah bentuk "lebih" (*${a}*), pembandingnya diperkenalkan dengan *than*, bukan *${x.o}*.`,
    e6: (x, a) => `Polanya *the* + bentuk "lebih" di kedua bagian: "makin ..., makin ...". Bagian yang lain sudah benar, *${a}*, jadi *${x.o}* diganti *${x.r}*.`,
    // Urutan kata
    u1: (x, n, a) => `*${up(a)}* menjelaskan benda *${n}*, dan dalam bahasa Inggris penjelas seperti ini ditulis di depan bendanya. Jadi *${x.o}* diganti *${x.r}*.`,
    u2: (x, a) => `*Enough* ditulis sesudah kata sifat *${a}*, bukan di depannya. Jadi *${x.o}* diganti *${x.r}*.`,
    u3: (x, w, s, v) => `Bagian sesudah *${w}* bukan pertanyaan langsung, tetapi isi dari kalimat ini. Urutannya biasa: subjek *${s}* dulu, baru *${v}*. Jadi *${x.o}* diganti *${x.r}*.`,
    u4: (x, k) => `Kalimat dimulai dengan *${k}*, yang artinya negatif atau membatasi. Karena itu kata bantu ditulis sebelum subjek: *${x.r}*, bukan *${x.o}*.`,
    vl: (x, s) => { const w = x.o.toLowerCase().split(" ")[0]; return `Predikat untuk *${s}*. Kejadiannya di masa lampau, jadi bentuk lampaunya tepat.${/^(was|were)$/.test(w) ? ` *${up(w)}* untuk subjek ${w === "was" ? "tunggal" : "jamak"}, sedangkan *${LAIN[w]}* untuk yang ${w === "was" ? "jamak" : "tunggal"}.` : " Bentuk ini sama untuk subjek tunggal dan jamak."}`; },
    kw: (x, m) => `Keterangan waktu yang berarti "${m}".`,
    rs: (x, a, v) => `*${up(x.o)}* menunjuk *${a}* dan menjadi subjek untuk *${v}* di anak kalimatnya. ${siapa(x)}`,
    ro: (x, a) => `*${up(x.o)}* menunjuk *${a}* dan membuka anak kalimat yang menjelaskannya. ${siapa(x)}`,
    rp: (x, a, b) => `*${up(x.o)}* menyatakan milik *${a}*, dan langsung diikuti bendanya: *${b}*. *Who* dan *which* tidak bisa menyatakan milik.`,
    rt: (x, a) => `*${up(x.o)}* menunjuk tempat, yaitu *${a}*. Sesudahnya ada kalimat yang lengkap, jadi *which* tidak punya tempat untuk diisi.`,
    v: (x, s) => `Predikat untuk *${s}*${angka(x.o)}.${lawan(x.o)}`,
    vt: (x, s, w) => `Ini predikat untuk *${s}*. ${w}`,
    a: (x, n) => `Kata sifat yang menjelaskan *${n}*. Letaknya benar, di depan bendanya. Yang dijelaskan benda, jadi tidak dipakai kata keterangan (adverb).`,
    al: (x, s, v) => `Kata sifat sesudah *${v || "be"}* yang menjelaskan *${s}*. Setelah verb seperti ini memang dipakai kata sifat, bukan kata keterangan (adverb).`,
    ab: (x, n) => `Kata sifat ini menjelaskan *${n}*. Karena punya keterangan sendiri, letaknya di belakang benda itu.`,
    d: (x, v) => { const w = x.o.toLowerCase(); return `Kata keterangan (adverb) yang menjelaskan *${v}*. ${/ly$/.test(w) && w !== "early" ? `Yang dijelaskan bukan benda, jadi kata sifat *${sifat(w)}* tidak cocok di sini.` : `Artinya "${ADV[w] || "?"}", dan bentuknya tetap, tidak mengikuti subjek.`}`; },
    p: (x, b, m) => `Preposisi, dan sesudahnya ada benda: *${b}*.${arti(m)} ${DEPAN[x.o.toLowerCase().split(" ")[0]] || (m === "selama" ? "Yang disebut lamanya waktu. Kalau yang disebut titik awalnya, dipakai *since*." : "Sesudahnya tidak ada predikat, jadi memang bukan tempat kata sambung.")}`,
    pp: (x, k) => `Pasangan tetapnya memang *${k}*${PP[k] ? `, "${PP[k]}"` : ""}. Kata-kata di pasangan ini dihafal satu paket, jadi tidak bisa ditukar dengan kata lain.`,
    g: (x, n, m) => `Bentuk *-ing* yang menjelaskan *${n}*: ${m}. Bendanya yang melakukan, jadi *-ing* tepat.`,
    "3": (x, n, m) => `V3 yang menjelaskan *${n}*: ${m}. Bendanya dikenai tindakan, jadi V3 tepat.`,
    gp: (x, p) => `Sesudah preposisi *${p}*, kata kerja memakai bentuk *-ing*. V1 dan *to* + V1 tidak bisa dipakai di tempat ini.`,
    gv: (x, v) => `Sesudah *${v}*, kata kerja memakai bentuk *-ing*.`,
    gs: (x) => `Nama kegiatan yang menjadi subjek atau objek memakai bentuk *-ing* (gerund).`,
    t: (x, k) => `Pada *${k}* di kalimat ini, *to* menandai infinitif sehingga diikuti V1.${k === "helped" ? " Sesudah *helped*, V1 tanpa *to* juga bisa dipakai." : " Bandingkan *be used to working*. Di sana *to* adalah preposisi sehingga kegiatannya berbentuk *-ing*."}`,
    tt: () => "*To* + V1 di sini menyatakan tujuan.",
    m1: (x, m) => (x.o.toLowerCase().split(" ").includes(m) ? `*${up(m)}* kata bantu, dan sesudahnya dipakai V1. Bentuk kata bantu ini sama untuk subjek tunggal dan jamak.` : /^be\b/.test(x.o) ? `Sesudah *${m}* dipakai V1. V1 dari *is*, *are*, dan *was* adalah *be*.` : /^seen\b/.test(x.o) ? `Sesudah *${m}* dipakai *be* (V1), lalu V3: *${x.o}*. Artinya "terlihat", jadi bentuk pasifnya tepat.` : `Sesudah *${m}* dipakai V1, dan *${x.o}* memang V1: tanpa *-s*, *-ed*, atau *-ing*.`),
    h3: (x, h) => (x.o.toLowerCase().split(" ").includes(h) ? `*${up(h)}* di sini kata bantu, dan sesudahnya dipakai V3. Jadi *${h}* tidak berarti "punya".` : `Sesudah *${h}* dipakai V3, dan *${x.o}* memang V3. V1 atau bentuk *-ing* tidak cocok di tempat ini.`),
    b3: (x, s) => `V3 sesudah *be*, karena *${s}* dikenai tindakan. Kalau memakai *-ing*, artinya *${s}* yang melakukannya sendiri.`,
    j: (x, m) => { const k = x.o.toLowerCase().split(" ").pop(), satu = k === "people" || !/s$|^(children|men|women|feet|teeth)$/.test(k) ? "" : ` Bentuk tunggal *${minus(k)}* baru dipakai kalau jumlahnya satu.`; return (m ? `Benda jamak, cocok dengan *${m}*.` : `*${up(x.o)}* bentuk jamak, karena yang dimaksud lebih dari satu.`) + (satu || " Kata ini sudah jamak tanpa tambahan *-s*."); },
    s: (x, m) => (m ? `Benda tunggal, cocok dengan *${m}*.` : `*${up(x.o)}* bentuk tunggal, karena yang dimaksud hanya satu.`) + ` Karena itu bentuk jamak *${plus(x.o.toLowerCase().split(" ").pop())}* tidak dipakai di sini.`,
    u: () => "Benda yang tidak bisa dihitung, jadi tidak memakai *-s*, *a*, atau *an*. Jumlahnya disebut dengan kata seperti *much* atau *some*.",
    q: (x, n) => `Cocok dengan *${n}*, benda jamak yang bisa dihitung. ${SETARA[x.o.toLowerCase()] || "Karena jumlahnya lebih dari satu, bendanya memakai bentuk jamak."}`,
    qu: (x, n) => `Cocok dengan *${n}*, yang tidak bisa dihitung. ${SETARA[x.o.toLowerCase()] || "Karena itu bendanya tidak memakai *-s*."}`,
    k: (x, m) => `Kata sambung yang berarti "${m}". Sesudahnya ada subjek dan predikat${x.nx.length > 2 ? `: *${x.nx.slice(0, 4).join(" ")} ...*` : ""}. ${PASANG[x.o.toLowerCase()] || ""}`.trim(),
    kk: (x, k) => `Pasangannya *${k}*, dan di kalimat ini keduanya lengkap. Kalau salah satunya diganti, pasangan itu rusak.`,
    dan: (x, a) => `Menyambung bagian yang setara: *${a}*. Kata sambungnya sudah tepat, dan tidak perlu ditambah kata lain.`,
    o: (x, n) => `Kata ganti milik untuk *${n}*${jumlah(x.o)}.${tukar(x.o, MILIK)}`,
    os: (x, n) => `Kata ganti subjek untuk *${n}*${jumlah(x.o)}.${tukar(x.o, MILIK)}`,
    oo: (x, n) => `Kata ganti objek untuk *${n}*${jumlah(x.o)}.${tukar(x.o, OBJEK)}`,
    the: (x, w) => `*The* tepat karena ${w}.`,
    an: (x, n) => `*${up(n)}* benda tunggal yang bisa dihitung, jadi butuh artikel.${x.art ? ` Di sini artikelnya *${x.art}*${x.art === "the" ? ", karena bendanya sudah tertentu" : `, karena bendanya belum tertentu dan kata sesudah artikel dimulai dengan bunyi ${x.art === "an" ? "vokal" : "konsonan"}`}.` : " Tanpa artikel, benda seperti ini tidak bisa berdiri sendiri."}`,
    c: (x, k) => `*Than* memperkenalkan pembanding sesudah *${k}*. Di sini dua pihak dibandingkan secara langsung. Gunakan *than* untuk mengantar pihak kedua.`,
    cm: (x, a, b) => `Bentuk perbandingan, karena *${a}* dibandingkan dengan *${b}*. Yang dibandingkan dua pihak, jadi bentuk "paling" tidak cocok.`,
    sp: (x, k) => `Bentuk *paling* (superlatif), karena dibandingkan dengan semua *${k.replace(/^the /, "")}*. Bentuk "lebih" hanya untuk membandingkan dua pihak.`,
    n: (x, w) => `Di sini dibutuhkan kata benda. ${w}`
  });
  /** Keterangan jumlah untuk predikat yang sudah benar: -s atau tanpa -s. */
  function angka(o) {
    const w = o.toLowerCase().split(" ")[0];
    if (/^(is|has|was|does)$/.test(w)) return `, dihitung tunggal, jadi dipakai *${w}*`;
    if (/^(are|have|were|do)$/.test(w)) return `, jamak, jadi dipakai *${w}*`;
    if (/^(can|cannot|could|will|would|should|must|may|might)$/.test(w) || /(ed|ing)$/.test(w)) return ", dan bentuknya sudah cocok";
    return /[^s]s$/.test(w) ? `, dihitung tunggal, jadi *${w}* memakai *-s*` : `, jamak, jadi *${w}* tanpa *-s*`;
  }
  /** Bentuk lawannya: kapan dipakai bentuk yang lain. */
  function lawan(o) {
    const w = o.toLowerCase().split(" ")[0];
    if (LAIN[w] && /^(is|are|was|were|has|have|does|do)$/.test(w)) return ` *${up(LAIN[w])}* dipakai untuk subjek ${/^(is|was|has|does)$/.test(w) ? "jamak" : "tunggal"}.`;
    if (MODAL.test(w)) return ` *${up(w)}* kata bantu, jadi tidak berubah untuk subjek tunggal maupun jamak.`;
    if (/ed$/.test(w)) return " Bentuk lampau ini sama untuk subjek tunggal dan jamak.";
    return /[^s]s$/.test(w) ? ` Bentuk *${minus(w)}* hanya untuk subjek jamak.` : ` Bentuk *${plus(w)}* hanya untuk subjek tunggal.`;
  }
  /** Kenapa who, which, atau that. */
  const siapa = (x) => (/^who$/i.test(x.o) ? "Yang ditunjuk orang, jadi dipakai *who*, bukan *which*." : /^whom$/i.test(x.o) ? "Yang ditunjuk orang dan menjadi objek, jadi *whom*." : /^that$/i.test(x.o) ? "Di depannya tidak ada koma, jadi *that* boleh dipakai." : x.koma ? "Yang ditunjuk bukan orang dan ada koma di depannya, jadi *which*, bukan *who* atau *that*." : "Yang ditunjuk bukan orang, jadi dipakai *which*, bukan *who*.");
  const tukar = (o, m) => { const w = o.toLowerCase().split(" ")[0]; return m[w] ? ` Untuk yang ${/^(they|their|them)$/.test(w) ? "tunggal" : "jamak"} dipakai *${m[w]}*.` : ""; };
  const jumlah = (o) => { const w = o.toLowerCase().split(" ")[0]; return /^(its?|his|her|he|she|him|itself)$/.test(w) ? `, tunggal, jadi *${w}* sudah cocok` : /^(they|their|them)$/.test(w) ? `, jamak, jadi *${w}* sudah cocok` : ", dan jumlahnya cocok"; };
  /** Mengubah satu kolom menjadi kalimat. */
  function say(text, x) {
    const m = /^~(\w+)((?::[^~:]*)*)~?\s*(.*)$/.exec(text || "");
    if (!m) return text || "";
    const args = m[2].split(":").slice(1).map((a) => (/^\d$/.test(a) ? +a : a));
    return [T[m[1]](x, ...args), m[3]].filter(Boolean).join(" ");
  }

  const GANTI = {
    "Letaknya benar, di depan bendanya.": "Kata sifat ini langsung menempel pada benda yang dijelaskannya.",
    "Kata-kata di pasangan ini dihafal satu paket, jadi tidak bisa ditukar dengan kata lain.": "Kalau salah satu katanya diganti, pasangannya tidak jadi.",
    "Sesudahnya tidak ada predikat, jadi memang bukan tempat kata sambung.": "Yang mengikutinya benda, dan itu cocok untuk preposisi.",
    "Kejadiannya di masa lampau, jadi bentuk lampaunya tepat.": "Waktunya sama dengan kejadian lampau lain di kalimat ini.",
    "Di tempat ini memang dibutuhkan kata benda, bukan kata kerja atau kata sifat.": "Kata ini menyebut sebuah hal, jadi bentuk bendanya tepat.",
    "Yang dijelaskan benda, jadi tidak dipakai kata keterangan (adverb).": "",
    "Bentuk ini sama untuk subjek tunggal dan jamak.": "",
    "Bendanya dikenai tindakan, jadi V3 tepat.": "Bukan benda itu yang melakukannya, jadi bukan bentuk *-ing*.",
  };
  /** Kata di kiri dan kanan bagian yang digarisbawahi, sesudah kesalahannya diperbaiki. */
  function dekat(q, i) {
    const e = q.parts.indexOf(q.right), k = [...q.parts.keys()].filter((n) => n !== e)[i], isi = q.cut.map((c, n) => (n === e * 2 + 1 ? q.fix : c)), kiri = isi.slice(0, k * 2 + 1).join("").replace(/\s+/g, " "), kanan = isi.slice(k * 2 + 2).join("").replace(/\s+/g, " ").trim(), o = q.parts[k].toLowerCase(), pv = (/(\S+)\s*$/.exec(kiri) || [0, ""])[1].toLowerCase();
    const art = [o.split(" ")[0], pv, (/(\S+)\s+\S+\s*$/.exec(kiri) || [0, ""])[1].toLowerCase()].find((w) => /^(an?|the)$/.test(w)) || "";
    return { pv, nx: kanan.split(/[,.;]/)[0].split(" ").filter(Boolean), koma: /,\s*$/.test(kiri), art };
  }
  /** Pembahasan satu soal, atau null kalau belum ada atau soalnya sudah berubah. no: alasan per teks pilihan. */
  function of(q) {
    const d = data[q.id];
    if (!d || d.v !== sign(q)) return null;
    const r = q.cut ? q.fix : q.right, at = d.frame.replace(/[{}]/g, ""), S = (/\{(.*?)\}/.exec(d.frame) || [0, at.split("___")[0]])[1].trim(), x = (o) => ({ o, r, S, frame: at, F: fill(at, o), R: fill(at, r) }), mentah = (i) => say(d.no[i], q.cut ? { ...x(q.wrong[i]), ...dekat(q, i) } : x(q.wrong[i]));
    // Kalimat pembanding yang sama tidak ditulis dua kali dalam satu soal.
    const alasan = (i) => Object.keys(GANTI).reduce((w, k) => (w.includes(k) && q.wrong.slice(0, i).some((_, j) => mentah(j).includes(k)) ? w.replace(k, () => GANTI[k]).replace(/\s+/g, " ").trim() : w), mentah(i));
    return { pola: P.get(d.pola), clue: d.clue ? d.clue.split(";") : [], frame: at, core: x(r).R, mine: (o) => x(o).F, yes: say(d.yes, x(q.right)), no: Object.fromEntries(q.wrong.map((w, i) => [i, alasan(i)])), why: alasan, arti: q.arti || d.arti || "" };
  }
  /** Alasan untuk pilihan yang ke berapa di layar. */
  function why(q, at) {
    const b = of(q), k = q.cut ? [...q.parts.keys()].filter((i) => i !== q.parts.indexOf(q.right)).indexOf(at) : q.wrong.indexOf(q.options[at]);
    return b && k >= 0 ? b.why(k) : "";
  }

  /** Berkas yang berisi pembahasan satu soal. */
  const fileOf = (q) => { const m = /^sitp(\d+)[ab]\./.exec(q.id); return m ? `s${m[1].padStart(2, "0")}` : /^[a-z]+/.exec(q.id)[0]; };
  /** Memuat pembahasan untuk sejumlah soal. Kalau gagal, soalnya tetap bisa dikerjakan dengan penjelasan singkat. */
  function load(qs) {
    return Promise.all([...new Set(qs.map(fileOf))].filter((f) => P.files.includes(f)).map((f) => loading[f] = loading[f] || new Promise((ok) => {
      const s = document.createElement("script");
      s.src = `bahas/${f}.js${STAMP[f] ? `?v=${STAMP[f]}` : ""}`;
      s.onload = () => { s.remove(); ok(true); };
      s.onerror = () => { s.remove(); delete loading[f]; ok(false); };
      document.head.append(s);
    })));
  }
  const readAll = () => P.files.forEach((f) => require(`./bahas/${f}.js`));
  return { add, of, why, load, readAll, sign, fileOf, data, T, fill };
})();

if (typeof module !== "undefined") { module.exports = BAHAS; globalThis.BAHAS = BAHAS; }
