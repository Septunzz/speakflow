/* Materi Speaking tahap 1 (pengucapan) dan tahap 2 (ungkapan). Tahap 3 sampai 6 ada di speaking-b.js.
   Setelah mengubahnya jalankan: node uji/uji-bicara.js. Kalau pasangan bunyi berubah, ukur lagi AMBANG dengan uji/ukur-bunyi.py. */
const SPEAKING = (() => {
  "use strict";
  const B = typeof module !== "undefined" ? require("./speaking-b.js") : SPEAKING_B;
  const lines = (t) => t.trim().split("\n").map((x) => x.trim()).filter(Boolean);
  const cells = (t, sep = "|") => lines(t).map((x) => x.split(sep).map((c) => c.trim()));
  /** "{think}" menandai kata yang dilatih. */
  const marked = ([en, id]) => ({ en: en.replace(/[{}]/g, ""), id, focus: [...en.matchAll(/\{([^}]+)\}/g)].map((m) => m[1]) });

  // ---------- Tahap 1: pengucapan ----------
  /** Selisih yang diukur dari tiga suara komputer: [rata-rata saat mengucapkan kata pertama, saat mengucapkan kata kedua]. */
  const AMBANG = {
    "think/sink": [7.6, -4.3], "three/tree": [7.1, -6.0], "thin/tin": [7.0, -4.4], "thank/tank": [4.1, -8.4], "mouth/mouse": [5.8, -5.9], "thick/sick": [7.4, -6.4], // u-th
    "they/day": [3.9, -6.9], "then/den": [8.1, -2.2], "those/doze": [10.2, -1.1], "there/dare": [12.0, -2.7], "breathe/breeze": [6.8, -4.9], // u-dh
    "bag/back": [4.8, -7.5], "feed/feet": [4.8, -5.0], "ride/right": [2.0, -10.5], "cab/cap": [4.4, -5.1], "bad/bat": [9.8, 1.0], // u-akhir
    "van/fan": [3.4, -8.0], "vine/fine": [0.0, -10.5], "leave/leaf": [6.2, -3.8], "save/safe": [3.1, -5.7], "view/few": [4.4, -6.4], "vest/west": [6.3, -6.8], // u-fv
    "prize/price": [4.2, -4.6], "eyes/ice": [4.3, -5.4], "plays/place": [2.0, -7.1], "buzz/bus": [4.8, -4.3], "raise/race": [3.2, -6.0], // u-sz
    "I like your friends./I like your friend.": [6.7, -6.9], "Look at the cats./Look at the cat.": [4.4, -5.9], "I need the keys./I need the key.": [7.4, -6.6], "He missed the buses./He missed the bus.": [8.7, -9.3], "She washed the dresses./She washed the dress.": [7.5, -8.3], // u-es
    "They played football./They play football.": [5.9, -8.1], "We cooked rice./We cook rice.": [3.4, -5.2], "I needed help./I need help.": [5.2, -8.2], "They wanted a car./They want a car.": [5.7, -8.1], "I cleaned my room./I clean my room.": [6.7, -3.2], // u-ed
    "she/see": [9.5, -6.1], "ship/sip": [10.9, -6.1], "shave/save": [4.7, -10.2], "shell/sell": [9.4, -5.3], "shame/same": [6.9, -9.0], // u-sh
    "watch/wash": [7.9, -7.1], "catch/cash": [8.5, -7.7], "choke/joke": [3.2, -4.9], "badge/batch": [5.9, -2.6], "chin/gin": [7.2, -2.4], // u-ch
    "right/light": [10.5, -9.0], "road/load": [8.8, -9.5], "wrong/long": [9.0, -8.3], "pray/play": [7.2, -8.4], "correct/collect": [13.1, -5.5], // u-rl
    "gas/guess": [6.9, -2.5], "man/men": [4.3, -2.4], "pan/pen": [4.5, -5.2], "sad/said": [2.8, -7.7], "sand/send": [6.6, -6.5], // u-ae
    "cut/cat": [8.3, -10.2], "cup/cap": [7.0, -7.1], "much/match": [6.6, -6.3], "bug/bag": [5.9, -9.3], "fun/fan": [7.6, -7.0], // u-ah
    "sheep/ship": [7.5, -5.6], "sit/seat": [5.6, -6.8], "leave/live": [6.2, -8.8], "fill/feel": [4.3, -8.0], "heat/hit": [8.2, -6.6], // u-i
    "pool/pull": [2.8, -3.8], "full/fool": [6.1, -0.7], "look/Luke": [5.1, -6.5], // u-u
    "work/walk": [10.9, -7.5], "shirt/short": [2.2, -11.3], "bird/board": [10.9, -7.0], "worm/warm": [3.5, -7.1], "fur/four": [6.9, -7.8], // u-er
    "wait/wet": [7.2, -11.0], "pain/pen": [10.0, -7.2], "late/let": [11.1, -6.3], "note/not": [3.3, -10.0], "coast/cost": [4.0, -7.9], "goat/got": [8.6, -3.6], // u-ei
    "leisure/ledger": [4.6, -3.3], "measure/major": [7.5, -7.4], // u-zh
    "I'm gonna call you./I'm going to call you.": [1.7, -6.0], "I wanna sleep./I want to sleep.": [0.2, -7.2], "You gotta try this./You have got to try this.": [4.4, -10.4], // u-gonna
    "Gimme your hand./Give me your hand.": [-2.2, -7.1], "Lemme see./Let me see.": [-4.2, -8.0], // u-didja
    // Kalimat utuh: bentuk benar dan salah ucap yang khas.
    "I think I'm thirsty./I tink I'm tirsty.": [27.6, 16.1], "We have three months left./We have tree monts left.": [23.8, 15.4], "Thank you for the birthday cake./Tank you for the birtday cake.": [23.5, 15.7], "Healthy teeth need healthy food./Healty teet need healty food.": [29.9, 19.7], // u-th
    "This is my mother./Dis is my moder.": [27.0, 17.4], "The weather is better than yesterday./De weader is better dan yesterday.": [38.5, 11.9], "They live near the river./Dey live near de river.": [24.6, 9.0], "My brother and I eat together./My broder and I eat togeder.": [28.6, -4.4], // u-dh
    "My bag is too big./My ba is too bi.": [22.1, -2.6], "I had some food in the fridge./I ha some foo in the fridge.": [25.3, 2.0], "She has a good job./She has a goo jo.": [21.4, 0.5], "We ride a bike on a bad road./We ride a bike on a ba roa.": [29.5, 2.9], // u-akhir
    "I love this video./I lofe this fideo.": [26.6, 18.7], "Please drive very slowly./Please drife fery slowly.": [30.5, 20.3], "We visit the village every Friday./We fisit the fillage efery Priday.": [62.2, 21.5], "Five people live here./Fife people life here.": [13.0, 3.5], // u-fv
    "She lives with two friends./She live with two friend.": [12.8, -2.1], "My shoes are in the boxes./My shoe are in the box.": [13.9, -10.9], "He watches movies on weekends./He watch movie on weekend.": [15.3, -4.2], "The students need more books./The student need more book.": [11.5, -5.5], // u-es
    "We cooked dinner and washed the dishes./We cook dinner and wash the dishes.": [6.1, -4.1], "She wanted to help, so she waited./She want to help, so she wait.": [14.8, -3.8], "I cleaned my room and played a game./I clean my room and play a game.": [10.9, -9.1], "They walked home and talked all night./They walk home and talk all night.": [8.6, -10.7], // u-ed
    "She bought new shoes./Se bought new soes.": [27.2, 6.1], "Should we wash the dishes?/Sould we was the dises?": [35.1, 2.7], "The fish is fresh and delicious./The fis is fres and delicious.": [20.5, 11.6], "The shop is near the station./The sop is near the station.": [15.9, 0.2], // u-sh
  };

  /** Salah ucap yang khas. Kalimatnya ditulis dalam bentuk salah (thirsty jadi tirsty), lalu rekaman user dibandingkan dengan kedua bentuk itu. */
  const SLIP = {
    "u-th": [(w) => w.replace(/th/g, "t").replace(/Th/g, "T"), "th masih terdengar seperti t"],
    "u-dh": [(w) => w.replace(/th/g, "d").replace(/Th/g, "D"), "th masih terdengar seperti d"],
    "u-akhir": [(w) => w.replace(/[^aeiou]$/i, ""), "bunyi terakhirnya masih hilang"],
    "u-fv": [(w) => (/v/i.test(w) ? w.replace(/v/g, "f").replace(/V/g, "F") : w.replace(/f/g, "p").replace(/F/g, "P")), "v masih terdengar seperti f, atau f seperti p"],
    "u-es": [(w) => w.replace(/(?<=[sxz]|ch|sh)es$|s$/, ""), "akhiran s masih hilang"],
    "u-ed": [(w) => w.replace(/ied$/, "y").replace(/ed$/, ""), "akhiran -ed masih hilang"],
    "u-sh": [(w) => w.replace(/sh/g, "s").replace(/Sh/g, "S"), "sh masih terdengar seperti s"]
  };
  /** Kata pertama yang diucapkan user, jadi harus yang memuat bunyi yang dilatih. Angka di ujung: petunjuk ke berapa yang muncul kalau belum pas (bawaan 1). */
  const pairsOf = (t) => cells(t).map(([a, ia, b, ib, n]) => [a, ia, b, ib, (n || 1) - 1]);
  const bunyi = (id, title, sym, mouth, trap, how, words, pairs, say) => {
    const [bend, slip] = SLIP[id] || [];
    const wrong = (x) => x.focus.reduce((t, f) => t.replace(new RegExp(`\\b${f}\\b`, "g"), bend), x.en);
    return { id, kind: "bunyi", title, sym, mouth, trap, how: lines(how), words: cells(words), pairs: pairsOf(pairs), slip, say: cells(say).map(marked).map((x) => (bend ? { ...x, slip: wrong(x) } : x)) };
  };
  const irama = (id, title, trap, how, words, quiz, say, pairs = "") => ({
    id, kind: "irama", title, sym: "", mouth: "", trap, how: lines(how), words: cells(words),
    quiz: cells(quiz).map(([q, say_, a, why]) => { const o = a.split(" / ").map((x) => x.trim()); const right = o.findIndex((x) => x.startsWith("*")); return { q, say: say_, options: o.map((x) => x.replace(/^\*/, "")), right, why }; }),
    say: cells(say).map(marked), pairs: pairsOf(pairs)
  });
  const lidah = (id, title, trap, how, say) => ({ id, kind: "lidah", title, sym: "", mouth: "", trap, how: lines(how), words: [], pairs: [], say: cells(say).map(marked), tempo: [0.75, 1, 1.15] });

  const SOUNDS = [
    bunyi("u-th", "Bunyi th di think", "θ", "th",
      "Lidah kita tidak punya bunyi ini, jadi sering diganti t atau s. Akibatnya think (berpikir) terdengar seperti sink (wastafel).",
      `Lidah: ujungnya menyentuh gigi atas, sedikit keluar di antara gigi.
       Bibir: terbuka santai, tidak maju.
       Suara: hanya angin. Pegang lehermu, tidak ada getaran.`,
      `think | berpikir
       thank | berterima kasih
       three | tiga
       thirsty | haus
       month | bulan
       mouth | mulut
       healthy | sehat
       birthday | ulang tahun`,
      `think | berpikir | sink | wastafel
       three | tiga | tree | pohon
       thin | tipis | tin | kaleng
       thank | berterima kasih | tank | tangki
       mouth | mulut | mouse | tikus
       thick | tebal | sick | sakit`,
      `I {think} I'm {thirsty}. | Kayaknya aku haus.
       {Thank} you for the {birthday} cake. | Terima kasih kue ulang tahunnya.
       We have {three} {months} left. | Kita punya sisa tiga bulan.
       {Healthy} {teeth} need {healthy} food. | Gigi yang sehat butuh makanan sehat.`),
    bunyi("u-dh", "Bunyi th di this", "ð", "th",
      "Tulisannya sama dengan think, tetapi bunyi ini bergetar. Kita sering menggantinya dengan d, jadi they terdengar seperti day.",
      `Lidah: posisinya sama dengan think, ujungnya di antara gigi.
       Bibir: terbuka santai.
       Suara: leher bergetar sejak awal. Coba tahan: thhhh, lalu they.`,
      `this | ini
       that | itu
       they | mereka
       mother | ibu
       brother | saudara laki-laki
       weather | cuaca
       together | bersama
       breathe | bernapas`,
      `they | mereka | day | hari
       then | lalu | den | sarang
       those | itu (banyak) | doze | tidur ayam
       there | di sana | dare | berani
       breathe | bernapas | breeze | angin sepoi`,
      `{This} is my {mother}. | Ini ibuku.
       {They} live near {the} river. | Mereka tinggal di dekat sungai.
       {The} {weather} is better {than} yesterday. | Cuacanya lebih baik daripada kemarin.
       My {brother} and I eat {together}. | Aku dan saudaraku makan bersama.`),
    bunyi("u-akhir", "Akhiran b, d, g", "b d g", "stop",
      "Di bahasa Indonesia, d dan b di akhir kata berubah: abad dibaca abat, sebab dibaca sebap. Di Inggris bunyinya tetap b, d, g. Kalau diganti, bag (tas) jadi back (punggung).",
      `Lidah dan bibir: tutup seperti biasa, lalu lepaskan pelan.
       Panjang: vokal di depannya lebih panjang. Baaag, bukan bak.
       Suara: leher tetap bergetar sampai akhir kata.`,
      `bag | tas
       bad | buruk
       good | bagus
       food | makanan
       ride | menumpang, naik
       job | pekerjaan
       dog | anjing
       big | besar`,
      `bag | tas | back | punggung | 3
       feed | memberi makan | feet | kaki (banyak) | 3
       ride | naik | right | benar | 3
       cab | taksi | cap | topi | 3
       bad | buruk | bat | kelelawar | 3`,
      `My {bag} is too {big}. | Tasku kebesaran.
       She has a {good} {job}. | Dia punya pekerjaan bagus.
       I {had} some {food} in the {fridge}. | Aku punya makanan di kulkas.
       We {ride} a bike on a {bad} {road}. | Kami naik sepeda di jalan yang jelek.`),
    irama("u-schwa", "Bunyi lemah di about",
      "Kita terbiasa membaca semua huruf dengan jelas: ba-na-na. Di Inggris, suku kata yang tidak ditekan berubah menjadi bunyi lemah, sama seperti e di kata benar. Ini bunyi yang paling sering muncul di bahasa Inggris.",
      `Lidah: santai di tengah mulut.
       Bibir: hampir tidak bergerak.
       Suara: pendek dan pelan. Yang jelas cuma suku kata yang ditekan.`,
      `about | tentang, dibaca e-BAUT
       banana | pisang, dibaca be-NA-ne
       teacher | guru, dibaca TI-cer
       problem | masalah, dibaca PRO-blem
       family | keluarga, dibaca FE-me-li
       today | hari ini, dibaca te-DEI
       support | dukungan, dibaca se-PORT
       computer | komputer, dibaca kem-PYU-ter`,
      `Suku kata mana yang jelas di banana? | banana | BA-na-na / *ba-NA-na / ba-na-NA | Hanya NA yang di tengah yang ditekan. Dua lainnya lemah.
       Suku kata mana yang jelas di about? | about | A-bout / *a-BOUT | Huruf a di depan lemah: e-BAUT.
       Bagaimana er di teacher diucapkan? | teacher | jelas seperti er di ember / *lemah dan pendek | Akhiran er hampir selalu lemah: teacher, water, better.
       Suku kata mana yang jelas di computer? | computer | COM-pu-ter / *com-PU-ter / com-pu-TER | Yang ditekan PU. Bagian com jadi kem.
       Huruf o pertama di tomorrow dibaca seperti apa? | tomorrow | o bulat / *bunyi lemah | Dibaca te-MO-rou. Tekanannya di tengah.
       Suku kata mana yang jelas di support? | support | SUP-port / *sup-PORT | Bagian sup lemah: se-PORT.`,
      `I want to talk {about} a {problem}. | Aku mau membicarakan satu masalah.
       My {teacher} is from {Canada}. | Guruku dari Kanada.
       I had a {banana} for breakfast {today}. | Tadi pagi aku sarapan pisang.
       The {computer} is on the {sofa}. | Komputernya ada di sofa.`),
    bunyi("u-fv", "Bunyi v dan f", "v f", "fv",
      "Huruf v di kata Indonesia dibaca f, misalnya visa. Di Inggris v bergetar. Kalau tidak, van (mobil van) terdengar seperti fan (kipas). Ada juga yang menggantinya dengan w.",
      `Bibir dan gigi: gigi atas menyentuh bibir bawah, untuk f maupun v.
       Lidah: santai, tidak ikut bekerja.
       Suara: f hanya angin, v bergetar sampai bibir terasa geli.`,
      `very | sangat
       voice | suara
       visit | mengunjungi
       video | video
       love | cinta
       drive | menyetir
       five | lima
       leave | meninggalkan`,
      `van | mobil van | fan | kipas | 3
       vine | tanaman rambat | fine | baik | 3
       leave | meninggalkan | leaf | daun | 3
       save | menyimpan | safe | aman | 3
       view | pemandangan | few | sedikit | 3
       vest | rompi | west | barat`,
      `I {love} this {video}. | Aku suka video ini.
       We {visit} the {village} {every} {Friday}. | Kami mengunjungi desa itu setiap Jumat.
       Please {drive} {very} slowly. | Tolong menyetir pelan sekali.
       {Five} people {live} here. | Lima orang tinggal di sini.`),
    bunyi("u-sz", "Bunyi z dan s", "z s", "s",
      "Huruf s di tengah dan akhir kata Inggris sering dibaca z: eyes dibaca aiz, music dibaca myuzik. Kita sering memakai s untuk semuanya, jadi eyes (mata) terdengar seperti ice (es).",
      `Lidah: ujungnya dekat gusi atas, angin lewat celah sempit.
       Bibir: agak tersenyum.
       Suara: s hanya angin. Z bergetar, seperti suara lebah.`,
      `zoo | kebun binatang
       easy | mudah
       busy | sibuk
       music | musik
       eyes | mata
       always | selalu
       lose | kehilangan
       please | tolong`,
      `prize | hadiah | price | harga | 3
       eyes | mata | ice | es | 3
       plays | bermain | place | tempat | 3
       buzz | dengung | bus | bus | 3
       raise | menaikkan | race | balapan | 3`,
      `I {was} {busy} on {Tuesday}. | Hari Selasa aku sibuk.
       This {music} {is} {always} loud. | Musik ini selalu keras.
       Close your {eyes}, {please}. | Tolong tutup matamu.
       The {zoo} {is} {easy} to find. | Kebun binatangnya mudah ditemukan.`),
    bunyi("u-es", "Akhiran -s", "-s", "s",
      "Bahasa Indonesia tidak punya akhiran jamak, jadi -s gampang hilang: two book. Di telinga orang Inggris, akhiran yang hilang terdengar sebagai salah grammar.",
      `Setelah p, t, k, f: dibaca s. Contohnya books, cats, laughs.
       Setelah vokal dan bunyi yang bergetar: dibaca z. Contohnya keys, friends, dogs.
       Setelah s, z, x, sh, ch, dan j: tambah satu suku kata, iz. Contohnya buses, boxes, watches.`,
      `books | buku-buku
       cats | kucing-kucing
       friends | teman-teman
       keys | kunci-kunci
       buses | bus-bus
       watches | menonton
       lives | tinggal
       boxes | kotak-kotak`,
      `I like your friends. | Aku suka teman-temanmu. | I like your friend. | Aku suka temanmu. | 2
       Look at the cats. | Lihat kucing-kucing itu. | Look at the cat. | Lihat kucing itu.
       I need the keys. | Aku butuh kunci-kuncinya. | I need the key. | Aku butuh kuncinya. | 2
       He missed the buses. | Dia ketinggalan bus-busnya. | He missed the bus. | Dia ketinggalan busnya. | 3
       She washed the dresses. | Dia mencuci gaun-gaunnya. | She washed the dress. | Dia mencuci gaunnya. | 3`,
      `She {lives} with two {friends}. | Dia tinggal dengan dua temannya.
       He {watches} {movies} on {weekends}. | Dia menonton film di akhir pekan.
       My {shoes} are in the {boxes}. | Sepatuku ada di kotak-kotak itu.
       The {students} need more {books}. | Para siswa butuh lebih banyak buku.`),
    bunyi("u-ed", "Akhiran -ed", "-ed", "stop",
      "Banyak yang membaca semua -ed sebagai ed: cook-ed, play-ed. Padahal tambahan suku kata hanya ada setelah t dan d, seperti wanted dan needed.",
      `Setelah p, k, f, s, sh, ch: dibaca t. Cooked jadi kukt.
       Setelah vokal dan bunyi yang bergetar: dibaca d. Played jadi pleid.
       Setelah t dan d: dibaca id. Wanted, needed.`,
      `cooked | memasak
       watched | menonton
       helped | membantu
       played | bermain
       cleaned | membersihkan
       lived | tinggal
       wanted | ingin
       needed | membutuhkan`,
      `They played football. | Mereka tadi main bola. | They play football. | Mereka biasa main bola. | 2
       We cooked rice. | Kami tadi memasak nasi. | We cook rice. | Kami biasa memasak nasi.
       I needed help. | Waktu itu aku butuh bantuan. | I need help. | Aku butuh bantuan. | 3
       They wanted a car. | Dulu mereka ingin mobil. | They want a car. | Mereka ingin mobil. | 3
       I cleaned my room. | Tadi aku membersihkan kamar. | I clean my room. | Aku biasa membersihkan kamar. | 2`,
      `We {cooked} dinner and {washed} the dishes. | Kami memasak makan malam dan mencuci piring.
       I {cleaned} my room and {played} a game. | Aku membersihkan kamar lalu main game.
       She {wanted} to help, so she {waited}. | Dia ingin membantu, jadi dia menunggu.
       They {walked} home and {talked} all night. | Mereka jalan kaki pulang dan mengobrol semalaman.`),
    irama("u-tekan", "Tekanan kata",
      "Di bahasa Indonesia, semua suku kata hampir sama kuat. Di Inggris ada satu yang lebih keras, lebih panjang, dan lebih tinggi. Kalau tekanannya salah tempat, lawan bicara bisa tidak mengenali katanya.",
      `Ketuk meja tepat di suku kata yang kuat: ho-TEL.
       Panjangkan yang kuat, pendekkan sisanya.
       Pola umum: kata benda dan sifat dua suku kata kuat di depan (TA-ble, HAP-py), kata kerja sering kuat di belakang (be-GIN, re-LAX).`,
      `happy | senang, HAP-py
       hotel | hotel, ho-TEL
       begin | mulai, be-GIN
       computer | komputer, com-PU-ter
       understand | paham, un-der-STAND
       interesting | menarik, IN-tres-ting
       expensive | mahal, ex-PEN-sive
       photography | fotografi, pho-TO-gra-phy`,
      `Mana tekanan yang benar untuk hotel? | hotel | HO-tel / *ho-TEL | Hotel, begin, dan relax sama-sama kuat di belakang.
       Mana tekanan yang benar untuk comfortable? | comfortable | *COMF-ta-ble / com-FOR-ta-ble / com-for-TA-ble | Kuat di depan, dan biasanya cuma tiga suku kata: KAMF-te-bel.
       Mana tekanan yang benar untuk develop? | develop | DE-ve-lop / *de-VEL-op / de-ve-LOP | Yang kuat di tengah.
       Mana tekanan yang benar untuk Japanese? | Japanese | JA-pa-nese / ja-PA-nese / *ja-pa-NESE | Kata bangsa berakhiran -ese kuat di akhir: Chinese, Japanese.
       Mana tekanan yang benar untuk information? | information | IN-for-ma-tion / *in-for-MA-tion / in-for-ma-TION | Kata berakhiran -tion kuat tepat sebelum -tion.
       Mana tekanan yang benar untuk vegetable? | vegetable | *VEG-ta-ble / ve-ge-TA-ble / ve-GE-ta-ble | Kuat di depan, dan huruf e kedua hilang.`,
      `The {hotel} is {expensive} but {comfortable}. | Hotelnya mahal tetapi nyaman.
       I {understand} the {information}. | Aku paham informasinya.
       My {computer} is very {important}. | Komputerku sangat penting.
       {Photography} is an {interesting} hobby. | Fotografi itu hobi yang menarik.`),
    bunyi("u-sh", "Bunyi sh dan s", "ʃ", "sh",
      "Bunyi sy sering diganti s, jadi she (dia perempuan) terdengar seperti see (melihat), dan shoes terdengar seperti sus.",
      `Lidah: mundur sedikit dari posisi s.
       Bibir: maju dan agak bulat.
       Suara: hanya angin yang tebal, seperti menyuruh orang diam: shhh.`,
      `she | dia (perempuan)
       shop | toko
       shoes | sepatu
       fish | ikan
       wash | mencuci
       sure | yakin
       station | stasiun
       delicious | lezat`,
      `she | dia (perempuan) | see | melihat
       ship | kapal | sip | menyeruput
       shave | bercukur | save | menyimpan
       shell | kerang | sell | menjual
       shame | malu | same | sama`,
      `{She} bought new {shoes}. | Dia beli sepatu baru.
       The {fish} is {fresh} and {delicious}. | Ikannya segar dan lezat.
       {Should} we {wash} the {dishes}? | Apa kita perlu mencuci piring?
       The {shop} is near the {station}. | Tokonya dekat stasiun.`),
    bunyi("u-ch", "Bunyi ch dan j", "tʃ dʒ", "ch",
      "Di awal kata biasanya mudah. Masalahnya di akhir: watch sering jadi wat, dan age jadi es. Selain itu ch dan j harus beda: choke (tersedak) dan joke (lelucon).",
      `Lidah: menempel di gusi atas dulu, lalu lepas sambil mendesis.
       Bibir: maju sedikit.
       Suara: ch meledak tanpa getaran, j bergetar.`,
      `cheap | murah
       lunch | makan siang
       watch | menonton
       much | banyak
       job | pekerjaan
       age | umur
       bridge | jembatan
       orange | jeruk`,
      `watch | menonton | wash | mencuci
       catch | menangkap | cash | uang tunai
       choke | tersedak | joke | lelucon | 3
       badge | lencana | batch | kelompok | 3
       chin | dagu | gin | minuman gin | 3`,
      `How {much} is the {orange} {juice}? | Berapa harga jus jeruknya?
       I {watch} a movie after {lunch}. | Aku nonton film setelah makan siang.
       The old {bridge} is {huge}. | Jembatan tua itu besar sekali.
       He {changed} his {job} at that {age}. | Dia ganti pekerjaan di umur itu.`),
    bunyi("u-rl", "Bunyi r dan l", "r l", "r",
      "R kita bergetar di ujung lidah. R Inggris tidak bergetar sama sekali: lidah melengkung ke belakang dan tidak menyentuh apa-apa. Hati-hati juga, right (kanan) dan light (lampu) beda jauh.",
      `Lidah untuk r: ujungnya naik ke belakang tanpa menempel.
       Lidah untuk l: ujungnya menempel di gusi atas.
       Bibir: agak bulat untuk r, santai untuk l.`,
      `right | benar, kanan
       road | jalan
       really | benar-benar
       arrive | tiba
       light | lampu
       long | panjang
       hello | halo
       school | sekolah`,
      `right | kanan | light | lampu
       road | jalan | load | muatan
       wrong | salah | long | panjang
       pray | berdoa | play | bermain
       correct | benar | collect | mengumpulkan`,
      `Turn {right} at the {red} {light}. | Belok kanan di lampu merah.
       The {road} is {really} {long}. | Jalannya panjang sekali.
       I {read} {every} {morning}. | Aku membaca setiap pagi.
       {Please} {write} the {correct} answer. | Tolong tulis jawaban yang benar.`),
    bunyi("u-ae", "Vokal di bad dan bed", "æ e", "ae",
      "Bad (buruk) sering terdengar seperti bed (tempat tidur). Vokal di bad ada di antara a dan e, dan mulutnya jauh lebih terbuka.",
      `Rahang: turun lebih rendah untuk bad.
       Bibir: ditarik ke samping, seperti tersenyum lebar.
       Panjang: bad lebih panjang daripada bed.`,
      `bad | buruk
       man | laki-laki
       happy | senang
       family | keluarga
       black | hitam
       hand | tangan
       bed | tempat tidur
       friend | teman`,
      `gas | gas | guess | menebak
       man | seorang lelaki | men | para lelaki
       pan | wajan | pen | pulpen
       sad | sedih | said | berkata
       sand | pasir | send | mengirim`,
      `The {man} in the {black} {hat} is my uncle. | Lelaki bertopi hitam itu pamanku.
       I'm {happy} with my {family}. | Aku bahagia bersama keluargaku.
       That was a {bad} {plan}. | Itu rencana yang buruk.
       My {friend} {said} he was {sad}. | Temanku bilang dia sedih.`),
    bunyi("u-ah", "Vokal di cup dan cap", "ʌ æ", "ah",
      "Cup (cangkir) sering dibaca kap, sama dengan cap (topi). Vokal di cup pendek dan santai, seperti orang kaget pelan: uh.",
      `Lidah: di tengah mulut, santai.
       Rahang: hanya turun sedikit. Untuk cap turun lebar.
       Panjang: cup pendek, cap lebih panjang.`,
      `cup | cangkir
       bus | bus
       lunch | makan siang
       money | uang
       love | cinta
       much | banyak
       country | negara
       enough | cukup`,
      `cut | memotong | cat | kucing | 2
       cup | cangkir | cap | topi | 2
       much | banyak | match | pertandingan | 2
       bug | serangga | bag | tas | 2
       fun | seru | fan | kipas | 2`,
      `How {much} {money} do you need? | Kamu butuh uang berapa?
       {Some} people {come} here by {bus}. | Sebagian orang datang ke sini naik bus.
       I {love} {Sunday} {lunch}. | Aku suka makan siang hari Minggu.
       One {cup} is {enough}. | Satu cangkir cukup.`),
    bunyi("u-i", "I panjang dan i pendek", "iː ɪ", "ii",
      "Kita cuma punya satu i. Inggris punya dua: i panjang di sheep (domba) dan i pendek yang lebih santai di ship (kapal).",
      `I panjang: lidah tinggi di depan, bibir tersenyum, suaranya ditahan.
       I pendek: lidah turun sedikit, bibir santai, bunyinya mendekati e.
       Panjang saja tidak cukup. Bentuk mulutnya juga beda.`,
      `sheep | domba
       seat | tempat duduk
       leave | pergi
       green | hijau
       ship | kapal
       sit | duduk
       live | tinggal
       big | besar`,
      `sheep | domba | ship | kapal
       sit | duduk | seat | tempat duduk | 2
       leave | pergi | live | tinggal
       fill | mengisi | feel | merasa | 2
       heat | panas | hit | memukul`,
      `I {live} near the {beach}. | Aku tinggal dekat pantai.
       Please {sit} in this {seat}. | Silakan duduk di kursi ini.
       We {need} to {leave} at {six}. | Kita harus berangkat jam enam.
       {Did} you {eat} the {big} {fish}? | Kamu makan ikan besar itu?`),
    bunyi("u-u", "U panjang dan u pendek", "uː ʊ", "uu",
      "Sama seperti i, u juga ada dua. U panjang di pool (kolam), u pendek di pull (menarik).",
      `U panjang: bibir bulat dan maju, suaranya ditahan.
       U pendek: bibir hanya sedikit bulat, lebih santai.
       Perhatikan ejaannya: food dan school panjang, good dan book pendek.`,
      `food | makanan
       school | sekolah
       pool | kolam
       blue | biru
       good | bagus
       book | buku
       look | melihat
       full | penuh`,
      `pool | kolam | pull | menarik
       full | penuh | fool | orang bodoh | 2
       look | melihat | Luke | Luke (nama) | 2`,
      `The {pool} is {full}. | Kolamnya penuh.
       {Look} at the {blue} {moon}. | Lihat bulan biru itu.
       This {book} is really {good}. | Buku ini bagus sekali.
       I {took} some {food} to {school}. | Aku bawa makanan ke sekolah.`),
    bunyi("u-er", "Vokal di walk dan work", "ɔː ɜː", "er",
      "Walk (berjalan) dan work (bekerja) paling sering tertukar. Walk memakai mulut bulat: wok. Work memakai er, seperti orang yang sedang ragu: er...",
      `Walk: bibir bulat, rahang turun, huruf l tidak dibaca.
       Work: bibir santai, lidah di tengah dan sedikit melengkung.
       Tulisannya menipu: word, work, dan worm memakai bunyi er.`,
      `work | bekerja
       word | kata
       first | pertama
       girl | anak perempuan
       bird | burung
       walk | berjalan
       talk | berbicara
       four | empat`,
      `work | bekerja | walk | berjalan | 2
       shirt | kemeja | short | pendek | 2
       bird | burung | board | papan | 2
       worm | cacing | warm | hangat | 2
       fur | bulu | four | empat | 2`,
      `I {walk} to {work}. | Aku berangkat kerja jalan kaki.
       The {nurse} wears a white {shirt}. | Perawat itu memakai kemeja putih.
       My {first} {word} was milk. | Kata pertamaku adalah susu.
       We {talk} about {birds} every {morning}. | Kami membicarakan burung setiap pagi.`),
    bunyi("u-ei", "Vokal bergerak: late dan go", "eɪ oʊ", "ei",
      "Kita membaca e dan o dengan datar, jadi late (terlambat) terdengar seperti let (membiarkan). Vokal ini harus bergerak: e menuju i, o menuju u.",
      `Late: mulai dari e, lalu angkat lidah ke arah i: leeit.
       Go: mulai dari o, lalu bulatkan bibir ke arah u: goou.
       High, now, dan boy juga bergerak: ai, au, oi. Jangan disingkat jadi e atau o seperti pakai jadi pake.`,
      `late | terlambat
       wait | menunggu
       go | pergi
       home | rumah
       phone | telepon
       high | tinggi
       now | sekarang
       boy | anak laki-laki`,
      `wait | menunggu | wet | basah
       pain | rasa sakit | pen | pulpen
       late | terlambat | let | membiarkan
       note | catatan | not | tidak | 2
       coast | pesisir | cost | biaya | 2
       goat | kambing | got | mendapat | 2`,
      `{Wait}, I'm {late} {today}. | Tunggu, hari ini aku terlambat.
       I {don't} {know} her {name}. | Aku tidak tahu namanya.
       The {boy} is {going} {home} {now}. | Anak itu sekarang pulang.
       My {phone} is in my {coat}. | Teleponku ada di jaket.`),
    bunyi("u-zh", "Bunyi di usually", "ʒ", "sh",
      "Bunyi ini jarang, tetapi muncul di kata yang sering dipakai: usually dan television. Kita sering menggantinya dengan s atau j.",
      `Lidah dan bibir: sama persis dengan sh.
       Suara: tambahkan getaran di leher. Tahan shhh, lalu nyalakan suaramu.
       Usually dibaca yu-zhu-e-li, empat suku kata.`,
      `usually | biasanya
       television | televisi
       decision | keputusan
       pleasure | kesenangan
       measure | mengukur
       Asia | Asia
       vision | penglihatan
       treasure | harta karun`,
      `leisure | waktu luang | ledger | buku besar
       measure | mengukur | major | utama`,
      `I {usually} watch {television} at night. | Biasanya aku nonton televisi malam hari.
       It was a hard {decision}. | Itu keputusan yang sulit.
       We need to {measure} the room. | Kita perlu mengukur ruangannya.
       It's my {pleasure}. | Dengan senang hati.`),
    irama("u-benda", "Tekanan berpindah: present",
      "Ada kata yang tulisannya sama, tetapi artinya berubah kalau tekanannya pindah. PRE-sent berarti hadiah, pre-SENT berarti mempresentasikan.",
      `Kata benda: tekan di depan. A PRE-sent, a RE-cord, an OB-ject.
       Kata kerja: tekan di belakang. To pre-SENT, to re-CORD, to ob-JECT.
       Dengar artikel di depannya: a dan the menandakan benda, to dan will menandakan kerja.`,
      `a present | hadiah, PRE-sent
       to present | mempresentasikan, pre-SENT
       a record | catatan, rekor, RE-cord
       to record | merekam, re-CORD
       an increase | kenaikan, IN-crease
       to increase | naik, in-CREASE
       a permit | surat izin, PER-mit
       to permit | mengizinkan, per-MIT`,
      `Bagaimana present diucapkan di kalimat ini? | I bought a present for you. | *PRE-sent / pre-SENT | Artinya hadiah, kata benda, jadi kuat di depan.
       Bagaimana present diucapkan di kalimat ini? | I will present my idea. | PRE-sent / *pre-SENT | Artinya mempresentasikan, kata kerja, jadi kuat di belakang.
       Bagaimana record diucapkan di kalimat ini? | Can you record my voice? | RE-cord / *re-CORD | Merekam adalah kata kerja, jadi kuat di belakang.
       Bagaimana record diucapkan di kalimat ini? | She broke the record. | *RE-cord / re-CORD | Rekor adalah kata benda, jadi kuat di depan.
       Bagaimana increase diucapkan di kalimat ini? | Prices will increase next year. | IN-crease / *in-CREASE | Setelah will pasti kata kerja.
       Bagaimana permit diucapkan di kalimat ini? | You need a permit to park here. | *PER-mit / per-MIT | A permit adalah surat izin, kata benda.`,
      `I bought a {present} for my mother. | Aku beli hadiah untuk ibuku.
       I will {present} my {project} tomorrow. | Aku akan mempresentasikan proyekku besok.
       Can you {record} my voice? | Bisa rekam suaraku?
       There is an {increase} in the price. | Ada kenaikan harga.`),
    irama("u-kalimat", "Tekanan kalimat",
      "Kalau semua kata diucapkan sama kuat, bicaranya terdengar seperti robot. Di Inggris, kata yang membawa isi diucapkan kuat, kata bantu diucapkan cepat dan lemah.",
      `Kuat: kata benda, kata kerja utama, kata sifat, keterangan, dan kata tanya.
       Lemah: a, the, to, of, and, can, is, are, dan kata ganti.
       Info baru atau yang dikoreksi paling kuat: No, I want TEA.`,
      `I WANT to GO HOME. | Aku mau pulang.
       She's BUYing a NEW PHONE. | Dia sedang beli HP baru.
       We can MEET at the STAtion. | Kita bisa ketemu di stasiun.
       What do you THINK of it? | Menurutmu gimana?`,
      `Kata mana yang diucapkan kuat? | I want to go to the beach. | to, to, the / *want, go, beach / I, to, the | Want, go, dan beach membawa isi. Sisanya hanya penghubung.
       Kata mana yang diucapkan kuat? | My brother works at a bank. | *brother, works, bank / my, at, a | Kata benda dan kata kerja yang kuat.
       Kamu ditawari kopi, tetapi maunya teh. Kata mana yang paling kuat? | No, I want tea. | want / I / *tea | Tea adalah informasi yang membetulkan, jadi paling kuat.
       Can di kalimat ini kuat atau lemah? | I can swim. | kuat / *lemah, seperti ken | Can yang positif lemah. Yang kuat justru can't.
       Kata mana yang paling kuat kalau maksudnya bukan orang lain? | She called me, not you. | called / *me / she | Yang dipertentangkan me dan you, jadi me yang kuat.
       Kata mana yang diucapkan lemah? | We bought a bag of rice. | bought, bag, rice / *a, of | A dan of nyaris hilang: e beg-ev rais.`,
      `I {want} to {go} to the {beach}. | Aku mau ke pantai.
       My {brother} {works} at a {bank}. | Kakakku kerja di bank.
       We {bought} a {bag} of {rice}. | Kami beli sekarung beras.
       She's {waiting} for you at the {station}. | Dia menunggumu di stasiun.`),
    irama("u-sambung", "Menyambung kata",
      "Orang Inggris tidak berhenti di antara kata. Konsonan di akhir kata pindah ke vokal di awal kata berikutnya: turn off jadi tur-noff. Kalau tidak tahu ini, listening terasa cepat sekali.",
      `Konsonan bertemu vokal: pindahkan. Pick it up jadi pi-ki-tap.
       Konsonan yang sama: ucapkan sekali saja. Big game jadi bi-game.
       Vokal bertemu vokal: ada bunyi y atau w tipis. I am jadi ai-yem, go out jadi go-waut.`,
      `turn off | mematikan, tur-noff
       pick it up | ambil itu, pi-ki-tap
       an apple | sebuah apel, e-nepel
       not at all | sama sekali tidak, no-te-tol
       first of all | pertama-tama, fers-te-vol
       come in | masuk, ka-min
       check it out | coba lihat, ce-ki-taut
       good day | selamat siang, gu-dei`,
      `Bagaimana turn it off terdengar kalau disambung? | Turn it off. | turn, it, off / *tur-ni-toff / tu-rit-off | N pindah ke it, T pindah ke off.
       Bagaimana an old aunt terdengar? | An old aunt. | *e-nol-dant / an, old, ant | Semua konsonannya pindah ke vokal berikutnya.
       Bagaimana big game terdengar? | It's a big game. | big-e-game / *bi-game | Dua g yang bertemu cukup diucapkan sekali.
       Bunyi apa yang muncul di I agree? | I agree. | *y tipis / w tipis | Setelah ai muncul y: ai-yegri.
       Bunyi apa yang muncul di go out? | Let's go out. | y tipis / *w tipis | Setelah o atau u muncul w: go-waut.
       Bagaimana take it easy terdengar? | Take it easy. | *tei-ki-tizi / teik, it, izi | K dan T pindah ke vokal sesudahnya.`,
      `{Turn} {it} {off}, please. | Tolong matikan.
       {Pick} {it} {up} and {put} {it} {on}. | Ambil dan pakai.
       I {ate} {an} {apple} and {an} {egg}. | Aku makan apel dan telur.
       {First} {of} {all}, {thanks} {a} {lot}. | Pertama-tama, terima kasih banyak.`),
    irama("u-flap", "T yang jadi d ringan",
      "Di Inggris Amerika, t di antara dua vokal tidak dibaca t yang tajam. Bunyinya jadi ketukan ringan, mirip r Indonesia yang cepat: water jadi wa-der.",
      `Kapan: t atau tt di antara dua vokal, dan suku kata sesudahnya lemah.
       Caranya: ujung lidah hanya menyentuh gusi sekilas.
       Berlaku juga antarkata: get it jadi ge-dit, a lot of jadi e-la-dev.`,
      `water | air, wa-der
       better | lebih baik, be-der
       city | kota, si-di
       party | pesta, par-di
       get it | dapatkan, ge-dit
       a lot of | banyak, e-la-dev
       what about | bagaimana kalau, wa-de-baut
       beautiful | indah, byu-di-fel`,
      `Bagaimana better terdengar di Amerika? | better | *be-der / bet-ter | Dua t di antara vokal jadi satu ketukan ringan.
       Di kata mana t dibaca ringan? | city | *city / table | Table diawali t dan ditekan, jadi t tetap tajam.
       Di kata mana t tetap tajam? | hotel | water / *hotel / meeting | Suku kata TEL ditekan, jadi t-nya tetap tajam.
       Bagaimana get it terdengar? | Did you get it? | get-it / *ge-dit | T di akhir get bertemu vokal, jadi ringan.
       Bagaimana a lot of terdengar? | a lot of people | *e-la-dev / a-lot-of | T bertemu vokal o, jadi ringan.
       Orang Inggris (British) biasanya memakai t ringan ini? | a bottle of water | ya / *tidak, mereka memakai t yang jelas | Keduanya benar. Pilih satu dan konsisten.`,
      `Can I get some {water}? | Boleh minta air?
       This {city} is {better} at night. | Kota ini lebih enak malam hari.
       There were {a} {lot} {of} people at the {party}. | Banyak orang di pesta itu.
       {What} {about} next {Saturday}? | Bagaimana kalau Sabtu depan?`),
    irama("u-gonna", "Gonna, wanna, hafta, gotta",
      "Di film kamu mendengar gonna dan wanna, bukan going to dan want to. Itu bentuk lisan. Pakai saat bicara santai, jangan saat menulis atau wawancara resmi.",
      `Going to jadi gonna, hanya kalau diikuti kata kerja: I'm gonna eat.
       Want to jadi wanna: I wanna sleep. Untuk he dan she tetap wants to.
       Have to jadi hafta, got to jadi gotta. Should have jadi shoulda, could have jadi coulda.`,
      `I'm gonna call you. | Aku bakal telepon kamu.
       I wanna sleep. | Aku mau tidur.
       I hafta go. | Aku harus pergi.
       I gotta study. | Aku harus belajar.
       I shoulda called you. | Harusnya aku telepon kamu.
       She coulda told me. | Padahal dia bisa kasih tahu aku.`,
      `Gonna sama dengan apa? | I'm gonna cook. | *going to / got to / gone | Gonna dipakai untuk rencana, diikuti kata kerja.
       Kalimat mana yang benar? | We're gonna watch a movie. | I'm gonna the market. / *We're gonna watch a movie. | Gonna harus diikuti kata kerja, bukan tempat.
       Hafta sama dengan apa? | I hafta work today. | have a / *have to / half the | Artinya harus.
       Kalimat mana yang benar? | She wants to go. | She wanna go. / *She wants to go. | Untuk he dan she tetap wants to.
       Shoulda sama dengan apa? | I shoulda called you. | *should have / should to / should a | Artinya harusnya, untuk hal yang sudah lewat dan tidak dilakukan.
       Di mana gonna dan wanna kurang cocok? | I am going to explain the results. | mengobrol dengan teman / *menulis surat lamaran | Tulisan resmi memakai going to dan want to.`,
      `I'm {gonna} call you tonight. | Nanti malam aku telepon.
       Do you {wanna} get some coffee? | Mau ngopi nggak?
       I {gotta} finish this first. | Aku harus menyelesaikan ini dulu.
       We {have} {to} leave now. | Kita harus berangkat sekarang.
       I {should} {have} called you. | Harusnya aku telepon kamu.`,
      `I'm gonna call you. | santai | I'm going to call you. | lengkap
       I wanna sleep. | santai | I want to sleep. | lengkap | 2
       You gotta try this. | santai | You have got to try this. | lengkap | 3`),
    irama("u-didja", "Didja, whatcha, lemme, gimme",
      "Kalau d atau t bertemu you, bunyinya melebur: did you jadi didja, want you jadi wanchu. Pelajaran ini terutama untuk telinga, supaya kamu paham saat orang bicara cepat.",
      `D bertemu you jadi j: did you jadi didja, could you jadi kuja.
       T bertemu you jadi ch: don't you jadi donchu, meet you jadi micu.
       Let me jadi lemme, give me jadi gimme, kind of jadi kinda.`,
      `Did you eat? | Kamu sudah makan? Didja it?
       What are you doing? | Lagi apa? Wacha duing?
       Let me see. | Coba kulihat. Lemi si.
       Give me a second. | Tunggu sebentar. Gimi e seken.
       I don't know. | Entahlah. Ai denou.
       It's kind of hot. | Agak panas. Its kainde hat.
       Nice to meet you. | Senang bertemu kamu. Nais te micu.
       Could you help me? | Bisa bantu aku? Kuje help mi?`,
      `Didja eat berasal dari kalimat apa? | Did you eat? | Do you eat? / *Did you eat? / Did he eat? | D bertemu you jadi j.
       Lemme see artinya apa? | Let me see. | *Coba kulihat / Biarkan dia lihat / Lihat aku | Lemme adalah let me.
       Nice to meet you dibaca cepat jadi apa? | Nice to meet you. | nais tu mit yu / *nais te micu | T bertemu you jadi ch.
       Gimme a break berasal dari apa? | Give me a break. | Get me a break / *Give me a break | V di give hilang saat bertemu m.
       Kinda artinya apa? | It's kind of expensive. | *agak / baik hati / sejenis buah | Kind of expensive berarti agak mahal.
       Would you mind terdengar seperti apa? | Would you mind? | *wuje maind / wud yu maind, tiap kata terpisah | D bertemu you jadi j.`,
      `{Did} {you} see that? | Kamu lihat itu?
       {Let} {me} help you. | Biar kubantu.
       {Could} {you} open the door? | Bisa tolong buka pintunya?
       It's {kind} {of} cold today. | Hari ini agak dingin.`,
      `Gimme your hand. | santai | Give me your hand. | lengkap | 3
       Lemme see. | santai | Let me see. | lengkap | 3`),
    irama("u-nada", "Nada naik dan turun",
      "Nada di akhir kalimat ikut membawa arti. Pertanyaan ya atau tidak naik di akhir. Kalau nadanya datar terus, kamu bisa terdengar bosan atau tidak ramah.",
      `Turun: pernyataan dan pertanyaan dengan what, where, when, why, how.
       Naik: pertanyaan yang dijawab ya atau tidak.
       Daftar: naik, naik, lalu turun di barang terakhir. Rice, eggs, and milk.`,
      `Are you ready? | Siap? (naik)
       Where do you live? | Kamu tinggal di mana? (turun)
       I live in Pare. | Aku tinggal di Pare. (turun)
       I need rice, eggs, and milk. | Aku butuh beras, telur, dan susu. (naik, naik, turun)`,
      `Nada akhir yang wajar untuk pertanyaan ini? | Do you like coffee? | *naik / turun | Jawabannya ya atau tidak, jadi naik.
       Nada akhir yang wajar untuk pertanyaan ini? | What time is it? | naik / *turun | Pertanyaan dengan what turun di akhir.
       Nada akhir yang wajar untuk kalimat ini? | I bought it yesterday. | naik / *turun | Pernyataan ditutup dengan nada turun.
       Di daftar ini, kata mana yang turun? | We need bread, butter, and jam. | bread / butter / *jam | Yang terakhir turun, tandanya daftar selesai.
       Really dengan nada naik artinya apa? | Really? | *Masa? Aku kaget atau ingin tahu / Aku tidak tertarik | Nada naik mengundang orang bercerita lagi.
       Sorry dengan nada naik artinya apa? | Sorry? | Maafkan aku / *Bisa diulang? | Naik berarti minta diulang, turun berarti minta maaf.`,
      `Do you live near {here}? | Kamu tinggal dekat sini?
       What do you want to {eat}? | Kamu mau makan apa?
       I need a pen, a book, and a {ruler}. | Aku butuh pulpen, buku, dan penggaris.
       Are you {sure}? | Kamu yakin?`),
    lidah("u-lidah1", "Tongue twister: th, s, sh",
      "Tongue twister itu senam lidah. Tujuannya bukan cepat, tetapi tetap jelas saat makin cepat.",
      `Mulai pelan sampai semua bunyi benar.
       Naikkan tempo hanya kalau yang pelan sudah jelas.
       Kalau lidahmu tersandung, itu tanda bunyi mana yang perlu dilatih.`,
      `{She} {sells} {seashells} by the {seashore}. | Dia menjual kerang di tepi laut.
       {Three} {thin} {thieves} {thought} a {thousand} {thoughts}. | Tiga pencuri kurus memikirkan seribu hal.
       {Six} {slippery} {snails} {slid} {slowly} {south}. | Enam siput licin meluncur pelan ke selatan.`),
    lidah("u-lidah2", "Tongue twister: r, l, f, p",
      "Bunyi r dan l yang bergantian memaksa lidahmu berpindah cepat. Ini latihan terbaik untuk r Inggris yang tidak bergetar.",
      `Jaga r tetap tanpa getaran, walaupun cepat.
       Bibir bekerja keras di f dan p. Buat tetap jelas.
       Ambil napas dulu, lalu ucapkan dalam satu tarikan.`,
      `{Red} {lorry}, {yellow} {lorry}. | Truk merah, truk kuning.
       {Fresh} {fried} {fish}, {fish} {fresh} {fried}. | Ikan goreng segar, ikan segar digoreng.
       A {proper} {copper} {coffee} {pot}. | Teko kopi tembaga yang benar.`),
    lidah("u-lidah3", "Tongue twister: tantangan",
      "Kalimatnya lebih panjang, jadi yang diuji juga napas dan iramanya. Ingat, kata isi kuat, kata bantu lemah.",
      `Bagi menjadi dua atau tiga potongan dulu.
       Sambung potongannya tanpa berhenti.
       Baru naikkan tempo. Kejelasan tetap nomor satu.`,
      `{Peter} {Piper} {picked} a {peck} of {pickled} {peppers}. | Peter Piper memetik sekeranjang acar cabai.
       {Betty} {bought} some {butter}, but the {butter} was {bitter}. | Betty membeli mentega, tetapi menteganya pahit.
       How much {wood} {would} a {woodchuck} {chuck}? | Seberapa banyak kayu yang dilempar seekor marmut?`),
    { ...lidah("u-tiru", "Menirukan emosi",
      "Kalimat yang sama bisa terdengar senang, kecewa, atau kaget. Orang menangkap perasaanmu dari nada, tempo, dan jeda, bukan hanya dari katanya.",
      `Dengarkan dulu, lalu ucapkan bersamaan dengan suara contoh.
       Bayangkan situasinya. Wajahmu ikut bermain.
       Bandingkan rekamanmu dengan contoh, lalu ulangi sekali lagi.`,
      `I can't {believe} it! We {won}! | Aku nggak percaya! Kita menang!
       Oh no. I {left} my {phone} on the {bus}. | Aduh. HP-ku ketinggalan di bus.
       {Wait}, what did you just {say}? | Tunggu, barusan kamu bilang apa?
       I'm so {proud} of you. You {worked} really {hard}. | Aku bangga sekali sama kamu. Kamu sudah kerja keras.
       {Honestly}, I'm a little {disappointed}. | Jujur, aku agak kecewa.
       {Come} on, we're going to be {late}! | Ayo, kita bakal telat!`), kind: "tiru", mood: ["girang", "panik", "kaget", "bangga dan hangat", "kecewa, tetapi tenang", "terburu-buru"] }
  ];

  // ---------- Tahap 2: ungkapan ----------
  /** ex: Inggris | arti | kapan. talk: A atau B: kalimat | arti. cases: situasi > nomor ungkapan yang cocok, dipisah koma.
      drill: baris pertama polanya, baris kedua contohnya, lalu enam isyarat. own: perintah | awal kalimat. */
  const pack = (id, title, about, ex, talk, cases, drill, own) => {
    const d = lines(drill), cue = (x) => { const [c, a] = x.split(">").map((y) => y.trim()); return { cue: c, answer: a.split(" / ") }; };
    const [frame, frameId] = d[0].split("|").map((x) => x.trim());
    const list = cells(ex).map(([en, id_, when]) => ({ en, id: id_, when }));
    return {
      id, kind: "paket", title, about, ex: list,
      talk: cells(talk).map(([a, id_]) => ({ who: a[0], en: a.slice(2).trim(), id: id_ })),
      cases: lines(cases).map((x) => { const [q, a] = x.split(">").map((y) => y.trim()); return { q, ok: a.split(",").map((y) => +y - 1) }; }),
      drill: { frame, frameId, demo: cue(d[1]), cues: d.slice(2).map(cue) },
      own: cells(own).map(([q, start]) => ({ q, start }))
    };
  };

  const PACKS = [
    pack("a-sapa", "Sapaan dan kenalan", "Kalimat pertama saat bertemu orang.",
      `Hi, I'm {name}. | Hai, aku {name}. | kenalan pertama kali
       Nice to meet you. | Senang bertemu kamu. | setelah menyebut nama
       Nice to meet you too. | Senang bertemu kamu juga. | membalas
       How's it going? | Gimana kabarnya? | menyapa teman, santai
       Pretty good, thanks. How about you? | Baik, makasih. Kamu gimana? | membalas kabar
       I'm here to learn English. | Aku di sini buat belajar bahasa Inggris. | menjelaskan tujuan`,
      `A: Hi! I don't think we've met. I'm Alex. | Hai! Kayaknya kita belum kenalan. Aku Alex.
       B: Hi Alex, I'm {name}. Nice to meet you. | Hai Alex, aku {name}. Senang bertemu kamu.
       A: Nice to meet you too. How's it going? | Senang bertemu kamu juga. Gimana kabarnya?
       B: Pretty good, thanks. How about you? | Baik, makasih. Kamu gimana?
       A: Great! So, what brings you here? | Baik banget! Jadi, ada apa ke sini?
       B: I'm here to learn English. | Aku di sini buat belajar bahasa Inggris.`,
      `Kamu duduk di sebelah teman baru. Sebutkan namamu. > 1
       Temanmu bilang: Nice to meet you. Balas. > 3
       Kamu ketemu teman di warung. Tanya kabarnya dengan santai. > 4
       Ada yang bertanya kenapa kamu ada di sini. Jawab. > 6`,
      `She's from ... | menyebut asal orang
       she, Malang > She's from Malang. / She is from Malang.
       I, Surabaya > I'm from Surabaya. / I am from Surabaya.
       he, Bandung > He's from Bandung. / He is from Bandung.
       they, Bali > They're from Bali. / They are from Bali.
       we, Jakarta > We're from Jakarta. / We are from Jakarta.
       she, Japan > She's from Japan. / She is from Japan.
       my friend, Canada > My friend is from Canada. / My friend's from Canada.`,
      `Perkenalkan dirimu: nama dan asalmu. | Hi, I'm ...
       Jelaskan kenapa kamu belajar bahasa Inggris. | I'm here to ...`),
    pack("a-eja", "Alfabet dan mengeja nama", "Nama Indonesia sering salah tulis. Mengeja menyelamatkanmu di hotel, bandara, dan telepon.",
      `How do you spell that? | Itu ejaannya gimana? | tidak yakin tulisannya
       It's spelled D, I, N, A. | Ejaannya D, I, N, A. | mengeja nama
       D as in dog. | D seperti di kata dog. | huruf yang mirip bunyinya
       Is that with a C or a K? | Itu pakai C atau K? | memastikan satu huruf
       Capital A, then small letters. | A besar, lalu huruf kecil. | mengeja kata sandi atau email
       Sorry, that's not quite right. | Maaf, itu kurang tepat. | ejaannya salah ditulis`,
      `A: Can I have your name, please? | Boleh tahu namamu?
       B: Sure. It's Dina, D, I, N, A. | Boleh. Dina, D, I, N, A.
       A: Is that with a B or a D? | Itu pakai B atau D?
       B: With a D. D as in dog. | Pakai D. D seperti di kata dog.
       A: Got it. And your last name? | Oke. Nama belakangnya?
       B: Putri. P, U, T, R, I. | Putri. P, U, T, R, I.`,
      `Temanmu menyebut nama jalan yang asing. Tanya ejaannya. > 1
       Petugas mengira hurufnya B. Jelaskan bahwa itu D, pakai contoh kata dog. > 3
       Kamu ragu namanya memakai C atau K. Tanyakan. > 4
       Resepsionis salah menulis namamu. Bilang dengan sopan. > 6`,
      `How do you spell ...? | menanyakan ejaan
       your name > How do you spell your name?
       this word > How do you spell this word?
       your street > How do you spell your street?
       Wednesday > How do you spell Wednesday?
       her name > How do you spell her name?
       beautiful > How do you spell beautiful?
       the hotel name > How do you spell the hotel name?`,
      `Eja namamu, lalu beri satu huruf dengan contoh kata. | My name is ... It's spelled ...
       Tanya ejaan satu kata Inggris yang menurutmu susah. | How do you spell ...`),
    pack("a-angka", "Angka, tanggal, dan jam", "Janji, harga, dan jadwal semuanya memakai angka.",
      `What time is it? | Jam berapa? | menanyakan jam
       It's half past seven. | Jam setengah delapan. | menyebut jam 7.30
       It's quarter to nine. | Jam sembilan kurang seperempat. | menyebut jam 8.45
       My birthday is on the third of May. | Ulang tahunku tanggal tiga Mei. | menyebut tanggal
       It costs fifteen thousand rupiah. | Harganya lima belas ribu rupiah. | menyebut harga
       See you on Friday at ten. | Sampai ketemu Jumat jam sepuluh. | membuat janji`,
      `A: What time does the class start? | Kelasnya mulai jam berapa?
       B: It starts at half past seven. | Mulai jam setengah delapan.
       A: And what's the date today? | Hari ini tanggal berapa?
       B: It's the twenty-first of June. | Tanggal dua puluh satu Juni.
       A: Great. How much is the book? | Oke. Bukunya berapa?
       B: It costs fifteen thousand rupiah. | Harganya lima belas ribu rupiah.`,
      `Kamu tidak pakai jam tangan. Tanya jam ke temanmu. > 1
       Jam dinding menunjukkan 7.30. Sebutkan. > 2
       Teman luar negeri bertanya harga buku: Rp15.000. Jawab. > 5
       Kalian janjian Jumat jam sepuluh. Tutup obrolannya. > 6`,
      `It's ... | membaca jam
       7.15 > It's quarter past seven. / It's seven fifteen. / It's a quarter past seven.
       8.30 > It's half past eight. / It's eight thirty.
       6.00 > It's six o'clock. / It's six.
       9.45 > It's quarter to ten. / It's nine forty-five. / It's a quarter to ten.
       3.10 > It's ten past three. / It's three ten.
       12.00 > It's twelve o'clock. / It's noon. / It's midnight. / It's twelve.
       5.20 > It's twenty past five. / It's five twenty.`,
      `Sebutkan tanggal lahirmu. | My birthday is on ...
       Sebutkan jam bangun dan jam tidurmu. | I wake up at ...`),
    pack("a-ulang", "Minta diulang", "Tidak menangkap ucapan orang itu biasa. Yang penting kamu punya kalimatnya.",
      `Sorry, I didn't catch that. | Maaf, tadi nggak kedengaran. | tidak menangkap ucapannya
       Could you say that again, please? | Bisa diulang? | minta diulang
       Could you speak more slowly, please? | Bisa bicara lebih pelan? | terlalu cepat
       What does "deposit" mean? | "Deposit" artinya apa? | ada kata asing
       Do you mean this one? | Maksudmu yang ini? | memastikan
       I see. Got it. | Oh begitu. Paham. | sudah mengerti`,
      `A: The deposit is due by the fifteenth. | Uang mukanya paling lambat tanggal lima belas.
       B: Sorry, I didn't catch that. | Maaf, tadi nggak kedengaran.
       A: You have to pay the deposit by the fifteenth. | Uang mukanya harus dibayar paling lambat tanggal lima belas.
       B: What does deposit mean? | Deposit artinya apa?
       A: It's the first payment, before you move in. | Itu pembayaran pertama, sebelum kamu pindah masuk.
       B: I see. Got it. Thank you. | Oh begitu. Paham. Terima kasih.`,
      `Suaranya tidak kedengaran karena ramai. Bilang apa? > 1,2
       Temanmu bicara cepat sekali. Minta dia pelan. > 3
       Ada kata deposit yang tidak kamu tahu. Tanyakan artinya. > 4
       Setelah dijelaskan, kamu sudah paham. Bilang. > 6`,
      `Could you ..., please? | meminta dengan sopan
       repeat that > Could you repeat that, please?
       say it again > Could you say it again, please?
       speak slowly > Could you speak slowly, please?
       write it down > Could you write it down, please?
       spell it > Could you spell it, please?
       explain it > Could you explain it, please?
       show me > Could you show me, please?`,
      `Buat satu kalimat untuk minta gurumu menjelaskan lagi. | Could you ...
       Tanyakan arti satu kata Inggris yang belum kamu tahu. | What does ... mean?`),
    pack("a-rutin", "Rutinitas harian", "Kebiasaan memakai bentuk dasar. Yang sedang terjadi memakai -ing.",
      `I usually wake up at five. | Biasanya aku bangun jam lima. | kebiasaan
       I have breakfast before class. | Aku sarapan sebelum kelas. | urutan kegiatan
       After that, I take a shower. | Setelah itu, aku mandi. | menyambung kegiatan
       I'm studying right now. | Sekarang aku lagi belajar. | yang sedang terjadi
       I hardly ever cook. | Aku hampir nggak pernah masak. | jarang sekali
       I go to bed around ten. | Aku tidur sekitar jam sepuluh. | jam perkiraan`,
      `A: What time do you usually wake up? | Biasanya kamu bangun jam berapa?
       B: I usually wake up at five. | Biasanya aku bangun jam lima.
       A: That's early! What do you do after that? | Pagi banget! Setelah itu ngapain?
       B: After that, I take a shower and have breakfast. | Setelah itu, aku mandi dan sarapan.
       A: Do you cook your own breakfast? | Kamu masak sarapan sendiri?
       B: No, I hardly ever cook. | Nggak, aku hampir nggak pernah masak.`,
      `Teman bertanya jam bangunmu yang biasanya. Jawab: jam lima. > 1
       Ada yang menelepon saat kamu belajar. Bilang kamu sedang belajar. > 4
       Ada yang bertanya apa kamu suka masak. Bilang hampir tidak pernah. > 5
       Ceritakan bahwa kamu sarapan dulu sebelum kelas. > 2`,
      `She cooks every day. She's cooking right now. | kebiasaan (he, she, it memakai -s), lalu yang sedang terjadi
       she, cook, right now > She's cooking right now. / She is cooking right now.
       I, read, every day > I read every day.
       I, read, right now > I'm reading right now. / I am reading right now.
       he, work, every day > He works every day.
       he, work, right now > He's working right now. / He is working right now.
       they, study, every day > They study every day.
       they, study, right now > They're studying right now. / They are studying right now.`,
      `Ceritakan dua kegiatan pagimu secara berurutan. | I usually ... After that, I ...
       Sebutkan satu kebiasaan malammu, lalu apa yang sedang kamu lakukan sekarang. | I usually ... Right now, I'm ...`),
    pack("a-jalan", "Menunjukkan jalan", "Bertanya arah dan memberi arah yang jelas.",
      `Excuse me, where is the station? | Permisi, stasiunnya di mana? | bertanya ke orang asing
       Go straight for about two blocks. | Lurus saja sekitar dua blok. | memberi arah
       Turn left at the traffic light. | Belok kiri di lampu merah. | memberi arah
       It's next to the bank. | Letaknya di sebelah bank. | menyebut patokan
       You can't miss it. | Pasti kelihatan. | menenangkan
       How far is it from here? | Seberapa jauh dari sini? | menanyakan jarak`,
      `A: Excuse me, where is the station? | Permisi, stasiunnya di mana?
       B: Go straight, then turn left at the traffic light. | Lurus, lalu belok kiri di lampu merah.
       A: How far is it from here? | Seberapa jauh dari sini?
       B: About ten minutes on foot. | Sekitar sepuluh menit jalan kaki.
       A: Is it near the bank? | Dekat bank?
       B: Yes, it's next to the bank. You can't miss it. | Ya, di sebelah bank. Pasti kelihatan.`,
      `Kamu tersesat dan mencari stasiun. Tanya orang lewat. > 1
       Turis bertanya arah. Suruh belok kiri di lampu merah. > 3
       Jelaskan bahwa tempatnya di sebelah bank. > 4
       Kamu mau tahu jaraknya dari sini. Tanyakan. > 6`,
      `Turn left at the ... | memberi arah
       left, bank > Turn left at the bank.
       right, school > Turn right at the school.
       left, corner > Turn left at the corner.
       right, mosque > Turn right at the mosque.
       left, market > Turn left at the market.
       right, second street > Turn right at the second street.
       left, gas station > Turn left at the gas station.`,
      `Beri arah dari tempatmu sekarang ke warung terdekat. | Go straight, then ...
       Tanyakan letak satu tempat dengan sopan. | Excuse me, where is ...`),
    pack("a-kemarin", "Cerita kemarin", "Kejadian yang sudah lewat memakai bentuk lampau. Pola ini dipakai di hampir semua cerita.",
      `Yesterday I went to the market. | Kemarin aku ke pasar. | memulai cerita
       First, I bought some fruit. | Pertama, aku beli buah. | langkah pertama
       Then I met an old friend. | Lalu aku ketemu teman lama. | kejadian berikutnya
       It was so much fun. | Seru banget. | menilai kejadian
       I didn't have time to cook. | Aku nggak sempat masak. | yang tidak terjadi
       In the end, we ate together. | Akhirnya kami makan bareng. | menutup cerita`,
      `A: What did you do yesterday? | Kemarin kamu ngapain?
       B: Yesterday I went to the market. | Kemarin aku ke pasar.
       A: Did you buy anything? | Beli sesuatu?
       B: Yes. First, I bought some fruit. Then I met an old friend. | Ya. Pertama aku beli buah. Lalu aku ketemu teman lama.
       A: That's nice! Did you cook at home? | Asyik! Kamu masak di rumah?
       B: No, I didn't have time to cook. In the end, we ate together. | Nggak, aku nggak sempat masak. Akhirnya kami makan bareng.`,
      `Kemarin kamu pergi ke pasar. Mulai ceritanya. > 1
       Lanjutkan: lalu kamu bertemu teman lama. > 3
       Bilang bahwa acaranya seru sekali. > 4
       Tutup ceritanya: akhirnya kalian makan bersama. > 6`,
      `I went to the market. | ubah ke bentuk lampau
       go to the market > I went to the market.
       eat satay > I ate satay.
       buy new shoes > I bought new shoes.
       see a movie > I saw a movie.
       meet Maya > I met Maya.
       play badminton > I played badminton.
       write a letter > I wrote a letter.`,
      `Ceritakan satu hal yang kamu lakukan kemarin. | Yesterday I ...
       Ceritakan satu hal yang tidak sempat kamu lakukan. | I didn't have time to ...`),
    pack("a-besok", "Rencana besok", "Be going to untuk rencana yang sudah ada. Will untuk keputusan saat itu juga.",
      `I'm going to visit my aunt tomorrow. | Besok aku mau mengunjungi bibiku. | rencana yang sudah ada
       I'm planning to stay for a week. | Rencananya aku menginap seminggu. | rencana lebih jauh
       I might go by train. | Mungkin aku naik kereta. | belum pasti
       I'll call you later. | Nanti aku telepon. | keputusan saat itu
       Are you free this weekend? | Akhir pekan ini kosong? | mengajak
       I'm looking forward to it. | Aku nggak sabar. | menunggu dengan senang`,
      `A: Do you have any plans for tomorrow? | Besok ada rencana?
       B: Yes, I'm going to visit my aunt. | Ada, aku mau mengunjungi bibiku.
       A: Nice! How will you get there? | Asyik! Naik apa?
       B: I'm not sure. I might go by train. | Belum tahu. Mungkin naik kereta.
       A: Are you free this weekend? We're having a barbecue. | Akhir pekan ini kosong? Kami mau bakar-bakar.
       B: Yes! I'm looking forward to it. | Kosong! Aku nggak sabar.`,
      `Besok kamu mau mengunjungi bibi. Ceritakan rencanamu. > 1
       Kamu belum yakin, mungkin naik kereta. Bilang. > 3
       Ajak temanmu dengan bertanya apakah akhir pekan ini dia kosong. > 5
       Kamu tidak sabar menunggu acaranya. Bilang. > 6`,
      `I'm going to ... | menyebut rencana
       call my mother > I'm going to call my mother. / I'm gonna call my mother.
       study tonight > I'm going to study tonight. / I'm gonna study tonight.
       buy a ticket > I'm going to buy a ticket. / I'm gonna buy a ticket.
       wash my clothes > I'm going to wash my clothes. / I'm gonna wash my clothes.
       take a trip > I'm going to take a trip. / I'm gonna take a trip.
       cook dinner > I'm going to cook dinner. / I'm gonna cook dinner.
       meet my friends > I'm going to meet my friends. / I'm gonna meet my friends.`,
      `Ceritakan rencanamu besok pagi. | Tomorrow morning, I'm going to ...
       Sebutkan satu hal yang mungkin kamu lakukan akhir pekan ini. | I might ...`),
    pack("a-buka", "Membuka dan menutup obrolan", "Memulai obrolan itu sulit, menutupnya dengan sopan juga.",
      `Is anyone sitting here? | Ada yang duduk di sini? | membuka obrolan
       How was your weekend? | Akhir pekanmu gimana? | membuka obrolan dengan kenalan
       The weather is lovely today, isn't it? | Cuacanya enak hari ini, ya? | obrolan ringan
       By the way, have you eaten? | Omong-omong, sudah makan? | ganti topik
       Anyway, I should get going. | Ya sudah, aku harus jalan. | menutup obrolan
       It was great talking to you. | Senang ngobrol sama kamu. | pamit`,
      `A: Excuse me, is anyone sitting here? | Permisi, ada yang duduk di sini?
       B: No, please have a seat. How was your weekend? | Nggak ada, silakan duduk. Akhir pekanmu gimana?
       A: It was relaxing. I just stayed home. | Santai. Aku di rumah saja.
       B: Sounds nice. By the way, have you eaten? | Enak tuh. Omong-omong, sudah makan?
       A: Not yet. Anyway, I should get going. | Belum. Ya sudah, aku harus jalan.
       B: Okay! It was great talking to you. | Oke! Senang ngobrol sama kamu.`,
      `Kamu mau duduk di sebelah orang asing di kantin. Tanya dulu. > 1
       Senin pagi kamu ketemu teman. Tanya akhir pekannya. > 2
       Kamu harus pergi. Tutup obrolannya dengan sopan. > 5
       Ucapkan bahwa kamu senang mengobrol dengannya. > 6`,
      `How was your ...? | menanyakan pengalaman
       weekend > How was your weekend?
       class > How was your class?
       trip > How was your trip?
       exam > How was your exam?
       day > How was your day?
       holiday > How was your holiday?
       flight > How was your flight?`,
      `Buka obrolan dengan teman yang baru pulang liburan. | How was ...
       Tutup obrolan karena kamu ada kelas. | Anyway, ...`),
    pack("a-suka", "Suka dan tidak suka", "Jangan berhenti di I like it. Tunjukkan seberapa suka.",
      `I'm really into music. | Aku suka banget musik. | suka sekali
       I prefer tea to coffee. | Aku lebih suka teh daripada kopi. | memilih
       I'm not a big fan of horror movies. | Aku kurang suka film horor. | tidak suka, sopan
       I can't stand loud noise. | Aku nggak tahan suara keras. | sangat tidak suka
       It's not my thing. | Bukan seleraku. | tidak cocok, santai
       What kind of music do you like? | Kamu suka musik apa? | bertanya balik`,
      `A: What do you do for fun? | Kamu biasanya ngapain buat hiburan?
       B: I'm really into music. I play the guitar. | Aku suka banget musik. Aku main gitar.
       A: Cool! Do you like horror movies too? | Keren! Kamu suka film horor juga?
       B: Not really. I'm not a big fan of horror movies. | Nggak juga. Aku kurang suka film horor.
       A: Same here. I can't stand loud noise. | Sama. Aku nggak tahan suara keras.
       B: So, what kind of movies do you like? | Jadi, kamu suka film apa?`,
      `Bilang bahwa kamu suka sekali musik. > 1
       Kamu ditawari kopi, tetapi lebih suka teh. > 2
       Diajak nonton film horor, dan kamu kurang suka. Bilang dengan sopan. > 3,5
       Tanya balik jenis musik yang dia suka. > 6`,
      `I like ... / I don't like ... | plus berarti suka, minus berarti tidak
       +, swim > I like swimming.
       +, cook > I like cooking.
       -, wait > I don't like waiting.
       +, read > I like reading.
       -, run > I don't like running.
       +, travel > I like traveling.
       -, wash the dishes > I don't like washing the dishes.`,
      `Sebutkan satu hal yang sangat kamu suka dan alasannya. | I'm really into ... because ...
       Bandingkan dua hal yang kamu suka. | I prefer ... to ...`),
    pack("a-isi", "Pengisi jeda", "Penutur asli juga berhenti berpikir, tetapi mereka mengisinya. Ini membuatmu terdengar lancar sambil mencari kata.",
      `Well, it depends. | Hmm, tergantung. | memulai jawaban
       Let me see. | Sebentar, kupikir dulu. | butuh waktu
       You know what? Let's go now. | Tahu nggak? Ayo pergi sekarang. | mendapat ide
       Actually, I changed my mind. | Sebenarnya, aku berubah pikiran. | mengoreksi diri
       What I mean is, it's too far. | Maksudku, itu kejauhan. | memperjelas
       How do I put this? | Gimana ya bilangnya? | mencari kata yang pas`,
      `A: Which beach is better, Balekambang or Parangtritis? | Pantai mana yang lebih bagus, Balekambang atau Parangtritis?
       B: Well, it depends. Do you like quiet places? | Hmm, tergantung. Kamu suka tempat sepi?
       A: I do. How long is the drive? | Suka. Perjalanannya berapa lama?
       B: Let me see. About four hours. | Sebentar. Sekitar empat jam.
       A: Hmm, that's a long way. | Hmm, jauh juga.
       B: You know what? Let's go by train. | Tahu nggak? Naik kereta saja.`,
      `Kamu ditanya hal yang jawabannya tergantung keadaan. Mulai jawabannya. > 1
       Kamu butuh beberapa detik untuk mengingat. Bilang apa? > 2
       Tadi mau ikut, sekarang berubah pikiran. Bilang. > 4
       Kamu mau memperjelas: maksudmu tempatnya terlalu jauh. > 5`,
      `Well, I think it's ... | memulai jawaban dengan tenang
       a good idea > Well, I think it's a good idea.
       too far > Well, I think it's too far.
       expensive > Well, I think it's expensive.
       a bit boring > Well, I think it's a bit boring.
       very useful > Well, I think it's very useful.
       too late > Well, I think it's too late.
       worth it > Well, I think it's worth it.`,
      `Jawab: apa makanan terbaik di kotamu? Mulai dengan pengisi jeda. | Well, ...
       Ceritakan satu keputusanmu yang berubah. | Actually, ...`),
    pack("a-setuju", "Setuju dan tidak setuju", "Tidak setuju itu boleh. Akui dulu pendapatnya, baru sampaikan pendapatmu.",
      `I totally agree with you. | Aku setuju banget. | setuju penuh
       That's a good point. | Poinmu bagus. | mengakui pendapat
       I see your point, but I don't agree. | Aku paham maksudmu, tapi aku nggak setuju. | tidak setuju, sopan
       I'm not so sure about that. | Aku nggak begitu yakin soal itu. | ragu
       It depends on the situation. | Tergantung situasinya. | di tengah
       Let's agree to disagree. | Ya sudah, kita beda pendapat. | menutup perdebatan`,
      `A: I think online classes are better. | Menurutku kelas online lebih bagus.
       B: I see your point, but I don't agree. | Aku paham maksudmu, tapi aku nggak setuju.
       A: Why not? They're cheaper. | Kenapa? Kan lebih murah.
       B: That's a good point. But it's hard to focus at home. | Poinmu bagus. Tapi susah fokus di rumah.
       A: Maybe it depends on the student. | Mungkin tergantung siswanya.
       B: True. I totally agree with that. | Benar. Kalau itu aku setuju banget.`,
      `Temanmu bilang istirahat itu penting. Kamu setuju sekali. > 1
       Kamu tidak setuju, tetapi mau tetap sopan. Akui dulu maksudnya. > 3
       Kamu ragu dengan info dari temanmu. > 4
       Kalian berdebat lama tanpa hasil. Tutup dengan baik. > 6`,
      `I agree with ... / I don't agree with ... | plus setuju, minus tidak
       +, you > I agree with you.
       -, him > I don't agree with him.
       +, that idea > I agree with that idea.
       -, this rule > I don't agree with this rule.
       +, my teacher > I agree with my teacher.
       -, the price > I don't agree with the price.
       +, her answer > I agree with her answer.`,
      `Tanggapi: students should wear uniforms. | I agree because ... / I see your point, but ...
       Sebutkan satu pendapat orang yang tidak kamu setujui. | I'm not so sure about ...`),
    pack("a-bantu", "Minta dan menawarkan bantuan", "Could you lebih sopan daripada Can you, dan jauh lebih sopan daripada kalimat perintah.",
      `Could you help me with this? | Bisa bantu aku dengan ini? | meminta
       Would you mind opening the window? | Keberatan nggak kalau bukain jendela? | sangat sopan
       Do you need a hand? | Butuh bantuan? | menawarkan
       Let me carry that for you. | Sini kubawakan. | menawarkan langsung
       Sure, no problem. | Boleh, nggak masalah. | menyanggupi
       Thanks, I really appreciate it. | Makasih, aku sangat menghargainya. | berterima kasih`,
      `A: These boxes are so heavy! | Kotak-kotak ini berat banget!
       B: Do you need a hand? | Butuh bantuan?
       A: Yes, please. Could you help me with this one? | Ya, tolong. Bisa bantu yang ini?
       B: Sure, no problem. Let me carry that for you. | Boleh, nggak masalah. Sini kubawakan.
       A: Thanks, I really appreciate it. | Makasih, aku sangat menghargainya.
       B: Anytime. | Sama-sama.`,
      `Kamu kesulitan mengerjakan sesuatu. Minta bantuan. > 1
       Temanmu membawa banyak barang. Tawarkan bantuan. > 3,4
       Ada yang meminta tolong dan kamu bersedia. Jawab. > 5
       Ruangannya panas. Minta orang di dekat jendela membukanya, dengan sangat sopan. > 2`,
      `Could you help me ...? | meminta bantuan
       carry this > Could you help me carry this?
       find my phone > Could you help me find my phone?
       open the door > Could you help me open the door?
       fix my bike > Could you help me fix my bike?
       move the table > Could you help me move the table?
       read this > Could you help me read this?
       clean the room > Could you help me clean the room?`,
      `Minta bantuan teman untuk satu tugas rumah. | Could you help me ...
       Tawarkan bantuan ke orang tua yang membawa belanjaan. | Do you need ...`),
    pack("a-tolak", "Menolak dengan sopan", "Rumusnya: ucapan senang, alasan singkat, lalu tawaran lain.",
      `I'd love to, but I can't tonight. | Aku mau banget, tapi malam ini nggak bisa. | menolak ajakan
       Thanks for asking, though. | Tapi makasih ya sudah ngajak. | menghaluskan
       Maybe some other time. | Mungkin lain kali. | memberi harapan
       I'm afraid I already have plans. | Sayangnya aku sudah ada rencana. | alasan singkat
       No, thank you. I'm full. | Nggak, makasih. Aku kenyang. | menolak makanan
       Can I take a rain check? | Boleh kapan-kapan saja? | menunda, santai`,
      `A: Do you want to go to the night market? | Mau ke pasar malam?
       B: I'd love to, but I can't tonight. | Aku mau banget, tapi malam ini nggak bisa.
       A: Oh, why not? | Yah, kenapa?
       B: I'm afraid I already have plans. | Sayangnya aku sudah ada rencana.
       A: No worries. | Nggak apa-apa.
       B: Thanks for asking, though. Maybe some other time. | Tapi makasih ya sudah ngajak. Mungkin lain kali.`,
      `Diajak keluar malam ini, kamu mau tetapi tidak bisa. > 1
       Ditawari makan lagi padahal sudah kenyang. > 5
       Kamu sudah ada acara lain. Bilang dengan sopan. > 4
       Kamu ingin menundanya ke lain waktu. > 3,6`,
      `I'd love to, but I have to ... | menolak dengan alasan
       study > I'd love to, but I have to study.
       work > I'd love to, but I have to work.
       go home > I'd love to, but I have to go home.
       help my mother > I'd love to, but I have to help my mother.
       finish my homework > I'd love to, but I have to finish my homework.
       get up early > I'd love to, but I have to get up early.
       catch a train > I'd love to, but I have to catch a train.`,
      `Tolak ajakan nonton film malam ini, lalu tawarkan hari lain. | I'd love to, but ...
       Tolak tawaran makanan dengan alasan. | No, thank you. ...`),
    pack("a-rasa", "Mengungkapkan perasaan", "Good dan sad saja tidak cukup. Sebut perasaannya, lalu penyebabnya.",
      `I'm so excited about the trip. | Aku semangat banget soal perjalanannya. | senang menunggu
       I'm a bit nervous. | Aku agak gugup. | sebelum tampil
       I'm fed up with the noise. | Aku muak sama kebisingannya. | kesal
       I feel much better now. | Sekarang aku merasa jauh lebih baik. | membaik
       I miss my family. | Aku kangen keluargaku. | kangen
       What a relief! | Lega banget! | masalah selesai`,
      `A: You look happy! What's up? | Kamu kelihatan senang! Ada apa?
       B: I'm so excited about the trip. | Aku semangat banget soal perjalanannya.
       A: Is it your first time on a plane? | Ini pertama kalinya kamu naik pesawat?
       B: Yes, so I'm a bit nervous too. | Ya, jadi aku agak gugup juga.
       A: Don't worry. The flight is only one hour. | Tenang. Penerbangannya cuma satu jam.
       B: Really? What a relief! | Serius? Lega banget!`,
      `Besok kamu liburan dan sangat bersemangat soal perjalanannya. > 1
       Lima menit lagi kamu presentasi. Bilang perasaanmu. > 2
       Sudah sebulan jauh dari rumah. Bilang kamu kangen keluarga. > 5
       Dompetmu yang hilang ternyata ketemu. Ungkapkan rasa lega. > 6`,
      `I feel ... today. | menyebut perasaan
       tired > I feel tired today.
       happy > I feel happy today.
       sleepy > I feel sleepy today.
       a bit nervous > I feel a bit nervous today.
       much better > I feel much better today.
       a little sad > I feel a little sad today.
       really proud > I feel really proud today.`,
      `Ceritakan perasaanmu hari ini dan alasannya. | I feel ... because ...
       Ceritakan satu hal yang membuatmu gugup. | I get nervous when ...`),
    pack("a-buruk", "Menyampaikan kabar buruk", "Siapkan pendengarnya dulu, sampaikan singkat, lalu beri jalan keluar.",
      `I'm afraid I have some bad news. | Sayangnya aku bawa kabar kurang enak. | membuka
       I don't know how to say this, but we lost. | Aku bingung bilangnya, tapi kita kalah. | menyampaikan
       Unfortunately, the event is canceled. | Sayangnya, acaranya dibatalkan. | lebih resmi
       I'm really sorry about this. | Aku benar-benar minta maaf soal ini. | meminta maaf
       There's nothing we can do about it. | Kita nggak bisa berbuat apa-apa. | keadaan
       But here's what we can do. | Tapi ini yang bisa kita lakukan. | jalan keluar`,
      `A: You look worried. What's wrong? | Kamu kelihatan khawatir. Ada apa?
       B: I'm afraid I have some bad news. | Sayangnya aku bawa kabar kurang enak.
       A: Oh no. What happened? | Aduh. Kenapa?
       B: Unfortunately, the event is canceled. | Sayangnya, acaranya dibatalkan.
       A: But we already bought the tickets! | Tapi kita sudah beli tiketnya!
       B: I'm really sorry about this. But here's what we can do. | Aku benar-benar minta maaf soal ini. Tapi ini yang bisa kita lakukan.`,
      `Kamu harus memberi tahu kabar kurang baik. Buka dengan hati-hati. > 1
       Umumkan bahwa acaranya batal. > 3
       Minta maaf dengan sungguh-sungguh soal kejadian ini. > 4
       Setelah kabar buruk, tawarkan jalan keluar. > 6`,
      `I'm afraid ... | menyampaikan kabar kurang baik
       the shop is closed > I'm afraid the shop is closed.
       the bus is late > I'm afraid the bus is late.
       we're out of time > I'm afraid we're out of time.
       the tickets are sold out > I'm afraid the tickets are sold out.
       I lost your book > I'm afraid I lost your book.
       she can't come > I'm afraid she can't come.
       it's broken > I'm afraid it's broken.`,
      `Kabari temanmu bahwa kamu tidak bisa datang ke acaranya. | I'm afraid ...
       Kabari kelas bahwa ujiannya dimajukan. | Unfortunately, ...`),
    pack("a-hibur", "Menghibur teman", "Orang sedih biasanya tidak butuh nasihat dulu. Tunjukkan bahwa kamu mendengar.",
      `I'm sorry to hear that. | Aku ikut sedih mendengarnya. | tanggapan pertama
       Hang in there. | Bertahan ya. | menyemangati
       Things will get better. | Keadaan bakal membaik. | memberi harapan
       I'm here if you want to talk. | Aku ada kalau kamu mau cerita. | menawarkan telinga
       Don't be too hard on yourself. | Jangan terlalu keras sama dirimu. | dia menyalahkan diri
       You did your best. | Kamu sudah berusaha maksimal. | setelah gagal`,
      `A: I failed my driving test again. | Aku gagal ujian SIM lagi.
       B: Oh, I'm sorry to hear that. | Yah, aku ikut sedih mendengarnya.
       A: I practiced for weeks. I feel so stupid. | Aku latihan berminggu-minggu. Aku merasa bodoh.
       B: Don't be too hard on yourself. You did your best. | Jangan terlalu keras sama dirimu. Kamu sudah berusaha maksimal.
       A: Thanks. Maybe I'll try again next month. | Makasih. Mungkin bulan depan kucoba lagi.
       B: Good idea. I'm here if you want to talk. | Ide bagus. Aku ada kalau kamu mau cerita.`,
      `Temanmu bercerita kucingnya sakit. Tanggapan pertamamu? > 1
       Temanmu terus menyalahkan dirinya. > 5
       Dia gagal, padahal sudah berusaha. > 6
       Kamu mau dia tahu bahwa dia boleh cerita kapan saja. > 4`,
      `Don't worry about ... | menenangkan
       the test > Don't worry about the test.
       the money > Don't worry about the money.
       your mistake > Don't worry about your mistake.
       the rain > Don't worry about the rain.
       tomorrow > Don't worry about tomorrow.
       the noise > Don't worry about the noise.
       what they say > Don't worry about what they say.`,
      `Hibur teman yang kalah lomba. | I'm sorry to hear that. ...
       Semangati teman yang takut presentasi. | Don't worry. ...`),
    pack("a-keluh", "Mengeluh dengan sopan", "Mulai dengan maaf, sebutkan masalahnya, lalu minta solusinya.",
      `Excuse me, I think there's a mistake. | Permisi, kayaknya ada yang keliru. | membuka
       This isn't what I ordered. | Ini bukan pesananku. | salah pesanan
       I'm sorry to bother you, but it's too loud. | Maaf mengganggu, tapi suaranya terlalu keras. | terganggu suara
       The shower doesn't work. | Shower-nya nggak nyala. | barang rusak
       Could you look into it, please? | Bisa tolong dicek? | meminta solusi
       I'd like a refund, please. | Saya mau uangnya kembali. | meminta uang kembali`,
      `A: Good evening. Is everything okay? | Selamat malam. Semuanya baik?
       B: Excuse me, I think there's a mistake. This isn't what I ordered. | Permisi, kayaknya ada yang keliru. Ini bukan pesananku.
       A: I'm so sorry. What did you order? | Maaf sekali. Pesanannya apa?
       B: I ordered the grilled fish, not the chicken. | Saya pesan ikan bakar, bukan ayam.
       A: I'll change it right away. | Saya ganti sekarang.
       B: Thank you. I appreciate it. | Terima kasih. Saya menghargainya.`,
      `Kamu pesan ikan, yang datang ayam. > 2,1
       Tetangga kamar memutar musik keras. Tegur dengan sopan. > 3
       Shower di kamar hotel mati. Laporkan. > 4
       Barang yang kamu beli rusak dan kamu mau uangmu kembali. > 6`,
      `There's a problem with ... | melaporkan masalah
       my room > There's a problem with my room.
       the shower > There's a problem with the shower.
       this phone > There's a problem with this phone.
       my order > There's a problem with my order.
       the bill > There's a problem with the bill.
       the key > There's a problem with the key.
       the internet > There's a problem with the internet.`,
      `Laporkan AC kamar yang rusak dan minta dicek. | Excuse me, ...
       Kembalikan baju yang ukurannya salah. | I'm sorry, but ...`),
    pack("a-saran", "Memberi saran", "Dari yang paling halus sampai yang paling tegas. Untuk orang yang lebih tua, pilih yang halus.",
      `You should get some rest. | Kamu sebaiknya istirahat. | saran biasa
       Why don't you talk to her? | Kenapa nggak kamu ajak bicara saja? | saran halus
       If I were you, I would wait. | Kalau aku jadi kamu, aku bakal menunggu. | membayangkan
       How about going by bus? | Bagaimana kalau naik bus? | menawarkan ide
       You'd better hurry. | Kamu harus cepat. | tegas, ada akibatnya
       That's worth trying. | Itu patut dicoba. | menyambut saran`,
      `A: I can't sleep these days. | Akhir-akhir ini aku nggak bisa tidur.
       B: You should put your phone away at night. | Kamu sebaiknya menyimpan HP malam hari.
       A: I know, but I get bored. | Tahu, tapi aku bosan.
       B: How about reading a book? | Bagaimana kalau baca buku?
       A: Hmm, that's worth trying. | Hmm, itu patut dicoba.
       B: If I were you, I would start tonight. | Kalau aku jadi kamu, aku mulai malam ini.`,
      `Temanmu kelihatan sangat capek. Sarankan istirahat. > 1
       Dia bertengkar dengan temannya. Sarankan bicara dengannya, secara halus. > 2
       Usulkan naik bus saja. > 4
       Keretanya berangkat lima menit lagi. Suruh dia cepat. > 5`,
      `You should ... / You shouldn't ... | plus menyarankan, minus melarang
       +, rest > You should rest.
       -, stay up late > You shouldn't stay up late.
       +, drink more water > You should drink more water.
       +, see a doctor > You should see a doctor.
       -, skip breakfast > You shouldn't skip breakfast.
       +, practice every day > You should practice every day.
       -, worry too much > You shouldn't worry too much.`,
      `Beri dua saran untuk orang yang baru belajar bahasa Inggris. | You should ...
       Beri saran halus untuk teman yang boros. | Why don't you ...`),
    pack("a-gaul", "Slang sehari-hari", "Untuk teman sebaya. Jangan dipakai ke dosen, atasan, atau saat wawancara.",
      `I'm beat. | Capek banget. | setelah kerja atau belajar
       My bad. | Salahku. | kesalahan kecil
       It's up to you. | Terserah kamu. | menyerahkan pilihan
       No worries. | Santai, nggak masalah. | membalas maaf atau terima kasih
       What's up? | Ada apa? Apa kabar? | menyapa
       Let's call it a day. | Sudahi dulu hari ini. | berhenti bekerja`,
      `A: Hey, what's up? | Hei, apa kabar?
       B: I'm beat. I studied all day. | Capek banget. Aku belajar seharian.
       A: Oh, my bad. I forgot to bring you food. | Yah, salahku. Aku lupa bawain kamu makanan.
       B: No worries. Do you want to eat out? | Santai. Mau makan di luar?
       A: Sure. Satay or noodles? | Boleh. Sate atau mi?
       B: It's up to you. Let's call it a day. | Terserah kamu. Sudahi dulu hari ini.`,
      `Kamu baru selesai belajar seharian. Bilang capek dengan gaya santai. > 1
       Kamu tidak sengaja menyenggol teman. Akui santai. > 2
       Temanmu minta maaf karena telat sebentar. Balas. > 4
       Dia bertanya mau makan di mana. Serahkan pilihannya. > 3`,
      `Ucapkan slang-nya | dari arti ke slang
       itu keren > That's awesome. / That's cool.
       capek banget > I'm beat.
       salahku > My bad.
       terserah kamu > It's up to you.
       santai, nggak masalah > No worries.
       apa kabar, bro > What's up?
       sudahi dulu hari ini > Let's call it a day.`,
      `Ceritakan hari yang melelahkan dengan satu slang. | I'm beat because ...
       Serahkan pilihan tempat makan ke temanmu. | It's up to you ...`),
    pack("a-pendapat", "Memberi pendapat", "Awali dengan penanda, supaya orang tahu ini pendapatmu, bukan fakta.",
      `In my opinion, it's too expensive. | Menurutku, itu kemahalan. | pendapat biasa
       If you ask me, the old one is better. | Kalau menurutku, yang lama lebih bagus. | santai
       From my experience, it takes a month. | Dari pengalamanku, butuh sebulan. | berdasarkan pengalaman
       I strongly believe that practice matters. | Aku sangat yakin bahwa latihan itu penting. | keyakinan kuat
       What's your take on this? | Pendapatmu soal ini gimana? | menanyakan
       To be honest, I'm not sure. | Jujur, aku nggak yakin. | terus terang`,
      `A: What's your take on this jacket? | Pendapatmu soal jaket ini gimana?
       B: In my opinion, it's too expensive. | Menurutku, itu terlalu mahal.
       A: But it looks so good on me! | Tapi bagus banget di aku!
       B: If you ask me, the old one is better. | Kalau tanya aku, yang lama lebih bagus.
       A: So you think I shouldn't buy it? | Jadi menurutmu aku jangan beli?
       B: To be honest, I'm not sure. | Jujur, aku nggak yakin.`,
      `Menurutmu harganya terlalu mahal. Sampaikan sebagai pendapat. > 1
       Tanya pendapat temanmu soal ini. > 5
       Kamu bicara berdasarkan pengalaman: butuh sebulan. > 3
       Kamu tidak yakin dan mau jujur. > 6`,
      `In my opinion, ... is ... | menyampaikan pendapat
       English, useful > In my opinion, English is useful.
       this food, too sweet > In my opinion, this food is too sweet.
       the movie, boring > In my opinion, the movie is boring.
       the price, fair > In my opinion, the price is fair.
       sleep, important > In my opinion, sleep is important.
       the test, too hard > In my opinion, the test is too hard.
       this city, beautiful > In my opinion, this city is beautiful.`,
      `Beri pendapat tentang belajar bahasa lewat aplikasi. | In my opinion, ...
       Ceritakan satu pelajaran dari pengalamanmu. | From my experience, ...`),
    pack("a-alasan", "Alasan dan contoh", "Dua hal ini yang membuat jawabanmu panjang tanpa dipaksakan.",
      `The main reason is the price. | Alasan utamanya harganya. | alasan terpenting
       That's why I moved here. | Itu sebabnya aku pindah ke sini. | akibat
       For example, I read every night. | Contohnya, aku membaca setiap malam. | memberi contoh
       On top of that, it's close to home. | Selain itu, dekat dari rumah. | menambah alasan
       Because of the rain, we stayed inside. | Karena hujan, kami di dalam saja. | sebab
       So, all in all, it was worth it. | Jadi, secara keseluruhan, itu sepadan. | menyimpulkan`,
      `A: Why did you choose this course? | Kenapa kamu memilih kursus ini?
       B: The main reason is the teacher. | Alasan utamanya gurunya.
       A: What's special about him? | Apa istimewanya?
       B: He gives a lot of practice. For example, we speak for an hour every day. | Dia banyak memberi latihan. Contohnya, kami bicara satu jam setiap hari.
       A: That sounds useful. | Kedengarannya berguna.
       B: It is. On top of that, it's close to my house. | Memang. Selain itu, dekat dari rumahku.`,
      `Jelaskan alasan utamamu: harganya. > 1
       Beri contoh: kamu membaca setiap malam. > 3
       Tambahkan alasan lain: dekat dari rumah. > 4
       Simpulkan bahwa semuanya sepadan. > 6`,
      `I'm tired because I worked late. | keadaan, lalu sebabnya
       tired, worked late > I'm tired because I worked late.
       happy, passed the test > I'm happy because I passed the test.
       late, missed the bus > I'm late because I missed the bus.
       hungry, skipped breakfast > I'm hungry because I skipped breakfast.
       sad, lost my wallet > I'm sad because I lost my wallet.
       wet, forgot my umbrella > I'm wet because I forgot my umbrella.
       nervous, have a test > I'm nervous because I have a test.`,
      `Sebutkan makanan favoritmu, alasan, dan satu contoh. | My favorite food is ... because ... For example, ...
       Jelaskan kenapa kamu memilih jurusan atau pekerjaanmu. | The main reason is ...`),
    pack("a-banding", "Membandingkan", "Kata pendek ditambah -er, kata panjang memakai more.",
      `The bus is cheaper than the train. | Bus lebih murah daripada kereta. | kata pendek
       This one is more comfortable. | Yang ini lebih nyaman. | kata panjang
       It's not as hot as yesterday. | Nggak sepanas kemarin. | kurang dari
       They're almost the same. | Hampir sama. | mirip
       On the other hand, it's slower. | Di sisi lain, itu lebih lambat. | sisi sebaliknya
       It's by far the best place. | Itu jelas tempat terbaik. | paling unggul`,
      `A: Should we take the bus or the train? | Kita naik bus atau kereta?
       B: The bus is cheaper than the train. | Bus lebih murah daripada kereta.
       A: True, but how about the seats? | Benar, tapi tempat duduknya gimana?
       B: The train is more comfortable. | Kereta lebih nyaman.
       A: And which one is faster? | Yang lebih cepat mana?
       B: They're almost the same. Let's take the train. | Hampir sama. Naik kereta saja.`,
      `Bandingkan harga bus dan kereta. Bus lebih murah. > 1
       Hari ini tidak sepanas kemarin. Bilang. > 3
       Kamu sudah menyebut kelebihannya. Sekarang sebutkan sisi lain: lebih lambat. > 5
       Kamu yakin tempat itu yang terbaik dari semuanya. > 6`,
      `... is ...er than ... | membandingkan dua hal
       bus, cheap, train > The bus is cheaper than the train. / A bus is cheaper than a train.
       Bali, big, Madura > Bali is bigger than Madura.
       my brother, tall, me > My brother is taller than me. / My brother is taller than I am.
       today, hot, yesterday > Today is hotter than yesterday.
       gold, expensive, silver > Gold is more expensive than silver.
       walking, slow, cycling > Walking is slower than cycling.
       this book, interesting, that one > This book is more interesting than that one.`,
      `Bandingkan kotamu dengan kota lain. | ... is ... than ...
       Bandingkan belajar sendiri dan belajar di kelas. | Studying alone is ... On the other hand, ...`),
    pack("a-mungkin", "Kemungkinan dan dugaan", "Jangan bilang pasti kalau kamu belum yakin. Ini membuatmu terdengar hati-hati.",
      `It might rain this afternoon. | Mungkin nanti sore hujan. | sekitar setengah yakin
       She must be tired. | Dia pasti capek. | menyimpulkan dari tanda
       It can't be true. | Itu nggak mungkin benar. | tidak percaya
       He's probably on his way. | Dia kemungkinan sudah di jalan. | cukup yakin
       As far as I know, it's free. | Setahuku, itu gratis. | sepengetahuan
       I doubt it. | Aku ragu. | tidak yakin`,
      `A: Maya isn't here yet. Is she okay? | Maya belum datang. Dia baik-baik saja?
       B: She's probably on her way. | Dia kemungkinan sudah di jalan.
       A: She worked until midnight yesterday. | Kemarin dia kerja sampai tengah malam.
       B: Oh, she must be tired. | Wah, dia pasti capek.
       A: Do you think she forgot? | Menurutmu dia lupa?
       B: I doubt it. She never forgets a meeting. | Aku ragu. Dia nggak pernah lupa rapat.`,
      `Langitnya gelap. Bilang mungkin nanti sore hujan. > 1
       Dia kerja sampai tengah malam. Simpulkan keadaannya. > 2
       Ada kabar yang tidak masuk akal. Bilang itu tidak mungkin benar. > 3
       Setahumu masuknya gratis. Bilang. > 5`,
      `It might ... | menduga
       rain tonight > It might rain tonight.
       be late > It might be late.
       be closed > It might be closed.
       work > It might work.
       be expensive > It might be expensive.
       take an hour > It might take an hour.
       be too hot > It might be too hot.`,
      `Tebak cuaca besok. | It might ...
       Simpulkan sesuatu dari keadaan teman sekamarmu. | He must be ... / She must be ...`),
    pack("a-jelas", "Menjelaskan kata yang lupa", "Lupa satu kata bukan alasan berhenti bicara. Jelaskan saja bendanya.",
      `I forgot the word, but it's a thing you use to cook rice. | Aku lupa katanya, tapi itu benda buat memasak nasi. | benda
       It's similar to a spoon, but bigger. | Mirip sendok, tapi lebih besar. | membandingkan
       It's a kind of fruit. | Itu sejenis buah. | menyebut jenis
       It's a place where you borrow books. | Itu tempat meminjam buku. | tempat
       It's someone who fixes cars. | Itu orang yang memperbaiki mobil. | orang
       How do you say that in English? | Bahasa Inggrisnya apa? | bertanya langsung`,
      `A: What are you looking for? | Kamu cari apa?
       B: I forgot the word. It's a thing you use to open bottles. | Aku lupa katanya. Itu benda buat membuka botol.
       A: A bottle opener? | Pembuka botol?
       B: Yes, that's it! And something similar to a spoon, but bigger. | Ya, itu! Sama sesuatu yang mirip sendok, tapi lebih besar.
       A: Do you mean a ladle? | Maksudmu sendok sayur?
       B: Exactly. Thank you! | Tepat. Makasih!`,
      `Kamu lupa kata rice cooker. Jelaskan fungsinya. > 1
       Kamu lupa kata library. Jelaskan tempatnya. > 4
       Kamu lupa kata mechanic. Jelaskan orangnya. > 5
       Tanya langsung bahasa Inggrisnya apa. > 6`,
      `It's a thing you use to ... | menjelaskan fungsi benda
       cook rice > It's a thing you use to cook rice.
       cut paper > It's a thing you use to cut paper.
       clean the floor > It's a thing you use to clean the floor.
       open bottles > It's a thing you use to open bottles.
       dry your hair > It's a thing you use to dry your hair.
       carry water > It's a thing you use to carry water.
       tell the time > It's a thing you use to tell the time.`,
      `Jelaskan ulekan tanpa menyebut namanya. | It's a thing you use to ...
       Jelaskan pekerjaan penjahit. | It's someone who ...`),
    pack("a-telepon", "Telepon dan pesan", "Di telepon tidak ada wajah, jadi kalimat pembukanya harus jelas.",
      `Hello, this is {name} speaking. | Halo, ini dengan {name}. | membuka telepon
       Can I speak to Mr. Brown, please? | Bisa bicara dengan Pak Brown? | mencari orang
       Hold on a second, please. | Tunggu sebentar ya. | minta menunggu
       Can I take a message? | Ada pesan? | orangnya tidak ada
       You're breaking up. | Suaramu putus-putus. | sinyal jelek
       I'll call you back later. | Nanti kutelepon balik. | menutup`,
      `A: Good morning, Green Hotel. | Selamat pagi, Green Hotel.
       B: Hello, this is {name} speaking. Can I speak to Mr. Brown, please? | Halo, ini dengan {name}. Bisa bicara dengan Pak Brown?
       A: Hold on a second, please. I'm sorry, he's in a meeting. | Tunggu sebentar. Maaf, beliau sedang rapat.
       B: I see. Can I leave a message? | Oh begitu. Boleh titip pesan?
       A: Of course. Go ahead. | Tentu. Silakan.
       B: Please tell him I'll call back later. Thank you. | Tolong bilang nanti saya telepon lagi. Terima kasih.`,
      `Angkat bicara di telepon dan sebutkan namamu. > 1
       Kamu mau bicara dengan Mr. Brown. Minta disambungkan. > 2
       Sinyalnya jelek dan suaranya putus-putus. Beri tahu. > 5
       Kamu sedang sibuk. Bilang nanti ditelepon balik. > 6`,
      `Can I speak to ..., please? | minta disambungkan
       Maya > Can I speak to Maya, please?
       the manager > Can I speak to the manager, please?
       Doctor Sari > Can I speak to Doctor Sari, please?
       your sister > Can I speak to your sister, please?
       someone in sales > Can I speak to someone in sales, please?
       Mr. Lee > Can I speak to Mr. Lee, please? / Can I speak to Mister Lee, please?
       the teacher > Can I speak to the teacher, please?`,
      `Telepon klinik dan minta bicara dengan dokter. | Hello, this is ... Can I ...
       Titip pesan untuk temanmu yang tidak ada. | Please tell ...`),
    pack("a-idiom", "Idiom yang sering dipakai", "Artinya tidak bisa ditebak kata per kata. Pakai satu saja dalam satu obrolan.",
      `It's a piece of cake. | Gampang banget. | tugas mudah
       It cost an arm and a leg. | Mahalnya bukan main. | harga
       I'm feeling under the weather. | Aku lagi nggak enak badan. | sakit ringan
       Once in a blue moon. | Jarang banget. | frekuensi
       Let's break the ice. | Ayo cairkan suasana. | pertemuan kaku
       I'm all ears. | Aku siap mendengarkan. | mendengar cerita`,
      `A: How was the exam? | Ujiannya gimana?
       B: It was a piece of cake. | Gampang banget.
       A: Really? You look pale, though. | Masa? Tapi kamu kelihatan pucat.
       B: I'm feeling under the weather. | Aku lagi nggak enak badan.
       A: Did something happen? | Ada sesuatu?
       B: Yes, it's a long story. Are you ready to listen? | Ya, ceritanya panjang. Siap mendengar?`,
      `Ujiannya sangat mudah. Pakai idiom. > 1
       Tas itu mahal sekali. Pakai idiom. > 2
       Kamu sedang tidak enak badan. Pakai idiom. > 3
       Temanmu mau curhat. Bilang kamu siap mendengarkan. > 6`,
      `Ucapkan idiomnya | dari arti ke idiom
       semoga sukses tampilnya > Break a leg.
       gampang banget > It's a piece of cake. / A piece of cake.
       mahal sekali > It cost an arm and a leg. / It costs an arm and a leg.
       nggak enak badan > I'm feeling under the weather. / I'm under the weather.
       jarang banget > Once in a blue moon.
       siap mendengarkan > I'm all ears.
       cairkan suasana > Let's break the ice. / Break the ice.`,
      `Ceritakan satu hal yang mudah bagimu dengan idiom. | ... is a piece of cake.
       Sebutkan hal yang sangat jarang kamu lakukan. | I ... once in a blue moon.`),
    pack("a-rapat", "Bicara di rapat", "Menyela boleh, asal ada pintunya.",
      `Sorry to interrupt, but I have a question. | Maaf menyela, tapi saya ada pertanyaan. | menyela
       Could I add something here? | Boleh saya tambahkan sesuatu? | menambah
       Let's move on to the next point. | Mari lanjut ke poin berikutnya. | mengarahkan
       Could you go over that again? | Bisa dijelaskan sekali lagi? | belum paham
       What do you suggest? | Apa saranmu? | meminta ide
       To sum up, we need more time. | Kesimpulannya, kita butuh waktu lebih. | menyimpulkan`,
      `A: So, we will open the new shop in July. | Jadi, toko barunya dibuka bulan Juli.
       B: Sorry to interrupt, but I have a question. | Maaf menyela, tapi saya ada pertanyaan.
       A: Sure, go ahead. | Silakan.
       B: Is the budget ready for July? | Anggarannya siap untuk Juli?
       A: Not yet. What do you suggest? | Belum. Apa saranmu?
       B: Let's open in August. To sum up, we need more time. | Kita buka bulan Agustus. Kesimpulannya, kita butuh waktu lebih.`,
      `Kamu mau bertanya di tengah presentasi orang. > 1
       Kamu mau menambahkan satu hal. Minta izin. > 2
       Pembahasannya terlalu lama. Ajak lanjut ke poin berikutnya. > 3
       Tutup rapat dengan kesimpulan: butuh waktu lebih. > 6`,
      `Can I ask a question about ...? | bertanya di rapat
       the budget > Can I ask a question about the budget?
       the schedule > Can I ask a question about the schedule?
       the price > Can I ask a question about the price?
       page two > Can I ask a question about page two?
       the team > Can I ask a question about the team?
       the plan > Can I ask a question about the plan?
       your idea > Can I ask a question about your idea?`,
      `Sela rapat untuk bertanya soal jadwal. | Sorry to interrupt, but ...
       Simpulkan hasil diskusi kelompokmu. | To sum up, ...`),
    pack("a-andai", "Andai", "Untuk hal yang tidak nyata sekarang: if ditambah bentuk lampau, lalu would.",
      `If I had more time, I would travel. | Kalau punya lebih banyak waktu, aku bakal jalan-jalan. | andai sekarang
       If I were rich, I would build a school. | Kalau aku kaya, aku bakal membangun sekolah. | andai jadi
       What would you do if you won the lottery? | Apa yang kamu lakukan kalau menang undian? | bertanya
       I wish I could fly. | Andai aku bisa terbang. | keinginan
       If it rains, we'll stay home. | Kalau hujan, kita di rumah. | mungkin terjadi
       Imagine living on an island. | Bayangkan tinggal di pulau. | mengajak membayangkan`,
      `A: What would you do if you won a million dollars? | Apa yang kamu lakukan kalau menang sejuta dolar?
       B: If I were rich, I would build a school. | Kalau aku kaya, aku bakal membangun sekolah.
       A: That's so kind! Nothing for yourself? | Baik banget! Nggak ada buat dirimu sendiri?
       B: Well, if I had more time, I would travel too. | Hmm, kalau punya lebih banyak waktu, aku juga bakal jalan-jalan.
       A: Where would you go first? | Pertama ke mana?
       B: I would go to Japan. I wish I could go now! | Aku bakal ke Jepang. Andai bisa pergi sekarang!`,
      `Kamu sibuk. Bilang apa yang kamu lakukan kalau punya waktu lebih: jalan-jalan. > 1
       Tanya temanmu: apa yang dia lakukan kalau menang undian. > 3
       Ungkapkan keinginan yang mustahil: bisa terbang. > 4
       Rencana besok tergantung hujan. Bilang kalau hujan di rumah saja. > 5`,
      `If I had ..., I would ... | andai sekarang
       money, travel > If I had money, I would travel.
       a car, drive to Bali > If I had a car, I would drive to Bali.
       more time, learn piano > If I had more time, I would learn piano.
       wings, fly home > If I had wings, I would fly home.
       a big house, get a dog > If I had a big house, I would get a dog.
       a garden, grow vegetables > If I had a garden, I would grow vegetables.
       a day off, sleep all day > If I had a day off, I would sleep all day.`,
      `Apa yang kamu lakukan kalau bisa pergi ke mana saja? | If I could go anywhere, I would ...
       Apa yang kamu ubah kalau jadi kepala sekolah? | If I were the principal, I would ...`),
    pack("a-pamit", "Pujian, terima kasih, dan pamit", "Kesan terakhir paling diingat. Sebutkan hal yang spesifik.",
      `You did a great job today. | Hari ini kamu hebat. | memuji
       Thank you for being so patient. | Terima kasih sudah sabar. | berterima kasih, spesifik
       I couldn't have done it without you. | Aku nggak bakal bisa tanpa kamu. | sangat berterima kasih
       I learned a lot from you. | Aku belajar banyak dari kamu. | kepada guru atau teman
       Let's keep in touch. | Tetap saling kabar ya. | berpisah
       Take care, and good luck. | Jaga diri, dan semoga sukses. | pamit`,
      `A: So, today is your last day. | Jadi, hari ini hari terakhirmu.
       B: Yes. Thank you for being so patient with me. | Ya. Terima kasih sudah sabar sama aku.
       A: You did a great job. Your English is much better now. | Kamu hebat. Bahasa Inggrismu sekarang jauh lebih bagus.
       B: I couldn't have done it without you. I learned a lot. | Aku nggak bakal bisa tanpa kamu. Aku belajar banyak.
       A: Let's keep in touch, okay? | Tetap saling kabar ya?
       B: Of course. Take care, and good luck. | Tentu. Jaga diri, dan semoga sukses.`,
      `Temanmu selesai presentasi dengan bagus. Puji dia. > 1
       Ucapkan terima kasih kepada guru yang sabar. > 2
       Sampaikan bahwa kamu belajar banyak darinya. > 4
       Kalian akan berpisah kota. Ajak tetap berkabar. > 5`,
      `Thanks for ...ing ... | berterima kasih untuk satu hal
       help me > Thanks for helping me. / Thank you for helping me.
       wait > Thanks for waiting. / Thank you for waiting.
       listen > Thanks for listening. / Thank you for listening.
       come today > Thanks for coming today. / Thank you for coming today.
       tell me > Thanks for telling me. / Thank you for telling me.
       teach us > Thanks for teaching us. / Thank you for teaching us.
       call back > Thanks for calling back. / Thank you for calling back.`,
      `Ucapkan terima kasih kepada satu orang yang membantumu belajar. | Thank you for ...
       Ucapkan salam perpisahan untuk teman sekelas. | It was great ... Let's ...`)
  ];

  return { AMBANG, SOUNDS, PACKS, ...B };
})();
if (typeof module !== "undefined") module.exports = SPEAKING;
