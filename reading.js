/* Soal reading bergaya TOEFL. Bacaan dan soalnya ditulis sendiri untuk SpeakFlow, bukan soal resmi ETS.
   Di sini isinya latihan harian: 30 bacaan akademik, sekitar 200 kata dengan 5 soal. 30 bacaan sepanjang ITP ada di reading-itp.js, dan paket simulasinya di folder itp.
   Format:  # Bidang | Judul                          awal satu bacaan
            > Kalimat.|Artinya.                       paragraf baru
            + Kalimat.|Artinya.                       kalimat lanjutan di paragraf yang sama
            ~ kata = arti                             kata penting, bisa ditekan di bacaan
            $ nomor | subjek | verb | uraian          bedah satu kalimat panjang
            ? jenis | Pertanyaan                      lalu "@ nomor kalimat bukti", "= benar", tiga "- pengecoh", "! pembahasan"
            & frasa bacaan => frasa jawaban           padanan makna
            % KODE.9 alasan                           kenapa pengecoh ke-1, 2, 3 salah. KODE: jenis jebakan di kupas.js, 9: kalimat asalnya
   Padanan dan alasan soal harian ada di folder bahas-baca dan baru dimuat saat bacaannya dibuka. Semuanya ditulis di baca-draf, lalu dipasang dengan node baca-draf/pasang.js.
   Jenis letak ("Where in the passage ..."): benar dan pengecohnya berupa nomor kalimat. Di simulasi tampil sebagai nomor baris, di tempat lain sebagai awal kalimatnya. */
const READING = (() => {
  "use strict";
  const parts = [];
  const tests = [];

  function parse(id, kind, text) {
    const groups = [];
    let g = null, q = null;
    text.trim().split("\n").map((l) => l.trim()).filter(Boolean).forEach((l) => {
      const c = l[0], rest = l.slice(1).trim();
      if (c === "#") { const [field, title] = rest.split(" | "); g = { id: `${id}.${groups.length}`, kind, field, title, lines: [], words: [], qs: [] }; q = null; groups.push(g); return; }
      if (c === ">" || c === "+") { const [en, idn] = rest.split("|"); g.lines.push({ en, id: idn, start: c === ">" }); return; }
      if (c === "~") { const [en, idn] = rest.split(" = "); g.words.push({ en, id: idn }); return; }
      if (c === "?") { const at = rest.indexOf(" | "); q = { id: `${g.id}.${g.qs.length}`, type: rest.slice(0, at), q: rest.slice(at + 3), at: [], right: "", wrong: [], why: "" }; g.qs.push(q); return; }
      if (c === "$") { g.core = core(rest); return; }
      if (c === "&") { const [a, b] = rest.split(" => "); q.pairs = [...(q.pairs || []), [a, b]]; return; }
      if (c === "%") { q.traps = [...(q.traps || []), trap(rest)]; return; }
      if (c === "@") q.at = rest.split(",").map((x) => +x - 1);
      else if (c === "=") q.right = rest; else if (c === "-") q.wrong.push(rest); else if (c === "!") q.why = rest;
    });
    groups.forEach((x) => x.qs.filter((y) => /^(letak|topik)$/.test(y.type)).forEach((y) => {
      y.spots = {};
      const head = (n) => { const w = x.lines[n - 1].en.split(" "), text = `"${w.slice(0, 6).join(" ").replace(/[,;:.]$/, "")}${w.length > 6 ? " ..." : ""}"`; y.spots[text] = n - 1; return text; };
      y.right = head(+y.right); y.wrong = y.wrong.map((n) => head(+n));
    }));
    return groups;
  }
  const core = (t) => { const [at, s, v, text] = t.split(" | "); return { at: +at - 1, s: s.split(", "), v: v.split(/ \+ |, /), text }; };
  const trap = (t) => { const [, code, line, why] = /^([A-Z]+)(?:\.(\d+))? (.+)$/.exec(t); return { code, line: line ? +line - 1 : -1, why }; };
  /** Pembahasan soal harian: { "utuh1.0": teks }. Baris "? nomor tanda" membuka satu soal. tanda: isi soalnya, supaya pembahasan lama tidak dipasang ke soal yang sudah diubah. */
  const more = {};
  function notes(all) {
    Object.entries(all).forEach(([id, text]) => {
      const out = more[id] = { core: null, qs: {} }; let q = null;
      text.trim().split("\n").forEach((l) => {
        const c = l[0], rest = l.slice(1).trim();
        if (c === "$") out.core = core(rest);
        else if (c === "?") { const [n, sign] = rest.split(" "); q = out.qs[`${id}.${n}`] = { sign, pairs: [], traps: [] }; }
        else if (c === "!") q.why = rest;
        else if (c === "&") q.pairs.push(rest.split(" => "));
        else if (c === "%") q.traps.push(trap(rest));
      });
    });
  }
  const part = (id, title, about) => parts.push({ id, title, about, sets: [] });
  const set = (text) => { const p = parts[parts.length - 1]; const id = `${p.id}${p.sets.length + 1}`; p.sets.push({ id, groups: parse(id, p.id, text) }); };

  // ======================= BACAAN AKADEMIK (iBT 2026: Read an Academic Passage, ITP: Reading Comprehension) =======================
  part("akademik", "Bacaan akademik", "Satu bacaan sekitar 200 kata tentang sains, sejarah, atau seni, dengan lima soal. Bahasanya setingkat TOEFL, hanya lebih pendek daripada bacaan ITP.");
  set(`
# Biologi | Camels in the Desert
> Camels inhabit some of the most arid places on Earth.|Unta hidup di beberapa tempat paling kering di Bumi.
+ Many people are convinced that a camel stores water in its hump, but this assumption is mistaken, for the hump is made of fat.|Banyak orang yakin bahwa unta menyimpan air di punuknya, tetapi anggapan ini keliru, sebab punuk terbuat dari lemak.
+ When food is scarce, the camel converts this fat into energy, and the hump gradually becomes smaller.|Saat makanan sulit ditemukan, unta memakai lemak ini sebagai energi, dan punuknya mengecil.
> Camels conserve water in other ways, for they perspire very little, even when the weather is extremely hot.|Unta menghemat air dengan cara lain, sebab mereka sangat sedikit berkeringat, bahkan ketika cuacanya sangat panas.
+ They can also lose a considerable quantity of water without becoming ill, and when they finally encounter a source, they may drink more than 100 liters in approximately fifteen minutes.|Mereka juga bisa kehilangan banyak air tanpa menjadi sakit, dan ketika akhirnya menemukan sumbernya, mereka bisa minum lebih dari 100 liter dalam sekitar lima belas menit.
> The rest of the camel's body is equally adapted to the desert, for its eyes are protected by two rows of long lashes, and its nose can close when the wind blows sand.|Bagian tubuh unta yang lain juga cocok dengan gurun, sebab matanya dilindungi dua baris bulu mata panjang, dan hidungnya bisa menutup ketika angin meniup pasir.
+ Its feet are wide and soft, which prevents it from sinking into the ground.|Kakinya lebar dan lunak, jadi ia tidak terbenam ke tanah.
+ At night the camel permits its body to become cool, and during the day it warms up gradually.|Pada malam hari unta membiarkan tubuhnya menjadi dingin, dan pada siang hari tubuhnya menghangat perlahan.
+ In the same heat a horse would be in danger after two or three days without water, whereas a camel can walk for more than a week and still transport a person or a heavy load.|Dalam panas yang sama seekor kuda akan terancam setelah dua atau tiga hari tanpa air, sedangkan unta bisa berjalan lebih dari seminggu dan tetap mengangkut orang atau beban berat.
~ store = menyimpan
~ fat = lemak
~ sink = terbenam
~ load = beban
~ arid = kering
~ assumption = anggapan
~ scarce = langka
~ converts = mengubah
~ conserve = menghemat
~ perspire = berkeringat
? ide | What is the passage mainly about?
@ 2,4,6
= How camels survive in dry places.
- Why people keep camels as farm animals.
- The kinds of food that camels like to eat.
- How to find water in the desert.
! Paragraf 1 membahas punuk, paragraf 2 membahas cara menghemat air. Keduanya tentang cara unta bertahan hidup. Pilihan lain tidak dibahas.
? rinci | What is inside a camel's hump?
@ 2
= Fat
- Water
- Blood
- Milk
! "The hump is made of fat." Jebakannya "water": itu justru anggapan yang disebut tidak benar.
? kata | The word "scarce" in the passage is closest in meaning to
@ 3
= hard to find
- hard to digest
- fresh
- dry
! "When food is scarce" berarti ketika makanan sulit didapat.
? rujuk | The word "they" in the phrase "they may drink" in the passage refers to
@ 5
= camels
- liters
- people
- minutes
! Yang menemukan air dan minum adalah unta. Kata ganti "they" menunjuk benda jamak yang sedang dibicarakan sebelumnya.
? simpul | What can be inferred about a camel with a small hump?
@ 3
= It has not eaten enough for some time.
- It has just drunk a large amount of water.
- It is still very young.
- It lives in a cold place.
! Lemak dipakai saat makanan sulit, lalu punuknya mengecil. Jadi punuk kecil menandakan unta itu kurang makan. Ini tidak ditulis langsung, harus disimpulkan.
`);
  set(`
# Ilmu bumi | Why the Sea Is Salty
> Rivers carry fresh water to the sea, and yet the sea is salty; the explanation begins with rain.|Sungai membawa air tawar ke laut, tetapi laut tetap asin; penjelasannya berawal dari hujan.
+ Rain is slightly acidic, and it gradually dissolves rocks on land, so that minute amounts of salt from these rocks enter the rivers and are transported to the sea.|Air hujan sedikit asam, dan perlahan melarutkan batuan di darat, sehingga garam dalam jumlah sangat kecil dari batuan ini masuk ke sungai dan terbawa ke laut.
> River water does not taste salty because the concentration of salt is extremely low; in the sea, however, the salt remains.|Air sungai tidak terasa asin karena kadar garamnya sangat rendah; namun di laut garamnya tetap tinggal.
+ The sun heats the water, and a portion of it rises into the air, but the salt is left behind.|Matahari memanaskan air, dan sebagian naik ke udara, tetapi garamnya tertinggal.
+ This process has continued for millions of years, and consequently the sea has become far saltier than any river.|Proses ini telah berlangsung jutaan tahun, sehingga laut menjadi jauh lebih asin daripada sungai mana pun.
> Additional salt originates from the ocean floor, where in certain places sea water descends through cracks in the rock, becomes very hot, and emerges again with minerals in it.|Garam tambahan berasal dari dasar laut, tempat air laut di titik-titik tertentu turun lewat celah batuan, menjadi sangat panas, dan keluar lagi dengan membawa mineral.
> Not every sea is equally salty, for the Baltic Sea, which receives water from numerous rivers and abundant rain, contains little salt.|Tidak semua laut sama asinnya, sebab Laut Baltik, yang menerima air dari banyak sungai dan hujan yang melimpah, mengandung sedikit garam.
+ The Dead Sea, which is actually a lake, has no outlet, and since the water evaporates rapidly in the hot, dry air, the salt becomes increasingly concentrated.|Laut Mati, yang sebenarnya danau, tidak punya jalan keluar, dan karena airnya cepat menguap di udara yang panas dan kering, garamnya makin pekat.
+ Today it is almost ten times as salty as the ocean, and people float on it without effort.|Sekarang asinnya hampir sepuluh kali samudra, dan orang mengapung di atasnya tanpa berusaha.
~ fresh water = air tawar
~ left behind = tertinggal
~ cracks = retakan
~ float = mengapung
~ dissolves = melarutkan
~ minute = sangat kecil
~ concentration = kadar
~ originates = berasal
~ abundant = melimpah
~ evaporates = menguap
? ide | What question does the passage answer?
@ 1,2,6
= Where the salt in the sea comes from.
- How people take salt from the sea.
- Why sea water is dangerous to drink.
- Where the longest rivers begin.
! Kalimat pertama menyatakan bahwa laut asin padahal air sungai tawar. Sisa bacaan menjelaskan asal garamnya.
? rinci | According to the passage, what does rain do to rocks?
@ 2
= It slowly wears them away.
- It covers them with salt.
- It makes them harder.
- It carries them to the ocean floor.
! Air hujan sedikit asam: "it gradually dissolves rocks on land".
? kata | The word "minute" in the passage is closest in meaning to
@ 2
= very small
- very old
- dangerous
- different
! "Minute amounts" berarti jumlah yang sangat kecil. Paragraf 2 mengulanginya: "the concentration of salt is extremely low".
? rujuk | The word "it" in the phrase "a portion of it" in the passage refers to
@ 4
= the water
- the sun
- the salt
- the river
! Yang naik ke udara adalah sebagian air: "a portion of it rises into the air". Garamnya justru tertinggal.
? hubung | Why does river water not taste salty?
@ 3
= It contains too little salt.
- It is colder than sea water.
- It moves too quickly.
- It rises into the air.
! "The concentration of salt is extremely low": kadar garamnya terlalu rendah untuk terasa.
`);
  set(`
# Sejarah | The Invention of Paper
> Before the invention of paper, people wrote on a variety of materials. The Egyptians employed a plant called papyrus, and the Chinese wrote on bamboo and silk.|Sebelum kertas ditemukan, orang menulis di berbagai bahan. Orang Mesir memakai tumbuhan bernama papirus, dan orang Cina menulis di atas bambu dan sutra.
+ Bamboo was heavy, and silk was expensive.|Bambu berat, dan sutra mahal.
> Around the year 105, a Chinese official named Cai Lun presented a superior method of manufacturing paper, which required only inexpensive materials such as tree bark, old cloth, and fishing nets.|Sekitar tahun 105 seorang pejabat Cina bernama Cai Lun memperkenalkan cara membuat kertas yang lebih baik, yang hanya butuh bahan murah seperti kulit pohon, kain tua, dan jaring ikan.
+ Workers combined them with water, spread the mixture on a screen, and allowed it to dry.|Para pekerja mencampurnya dengan air, meratakan campuran itu di atas saringan, lalu membiarkannya kering.
+ The new paper was light and easily transported, yet more than a thousand years passed before this skill reached most of Europe.|Kertas baru itu ringan dan mudah dibawa, tetapi lebih dari seribu tahun berlalu sebelum keterampilan ini sampai ke sebagian besar Eropa.
> The secret advanced slowly along the trade routes to the west. In the eighth century paper was manufactured in Samarkand, and shortly afterward in Baghdad, where an entire street was occupied by shops for paper and books.|Rahasianya bergerak pelan ke barat lewat jalur dagang. Pada abad kedelapan kertas dibuat di Samarkand, dan tak lama kemudian di Baghdad, tempat satu jalan penuh diisi toko kertas dan buku.
+ The first paper mills in Spain and Italy utilized water power and old linen clothes.|Pabrik kertas pertama di Spanyol dan Italia memakai tenaga air dan pakaian linen bekas.
+ Some rulers distrusted the new material, and one emperor ordered that important documents must be written on animal skin.|Beberapa penguasa tidak percaya pada bahan baru itu, dan seorang kaisar memerintahkan dokumen penting harus ditulis di kulit hewan.
+ Paper ultimately prevailed because it was cheap, although wood became the customary material only in the nineteenth century, when there were insufficient old clothes for all the newspapers.|Kertas akhirnya menang karena murah, walaupun kayu baru menjadi bahan yang biasa pada abad kesembilan belas, ketika kain bekas tidak cukup untuk semua koran.
~ silk = sutra
~ official = pejabat
~ bark = kulit kayu
~ screen = saringan
~ mills = pabrik
~ rulers = penguasa
~ superior = lebih baik
~ inexpensive = murah
~ transported = diangkut
~ utilized = memanfaatkan
~ prevailed = menang
~ customary = biasa
? ide | What is the main topic of the passage?
@ 2,3,5
= How a better writing material was developed.
- The life of a famous Chinese writer.
- Why the Egyptians stopped using papyrus.
- How silk was made in ancient China.
! Seluruh bacaan bergerak dari bahan tulis lama ke kertas yang lebih baik. Cai Lun hanya tokohnya, dan dia pejabat, bukan penulis.
? rinci | What problem did silk have as a writing material?
@ 2
= It cost a lot.
- It was too heavy to carry.
- It was difficult to find in China.
- It broke when it became wet.
! "Silk was expensive." Yang berat adalah bambu. Soal seperti ini sering menukar dua benda yang disebut berdekatan.
? kecuali | All of the following were used in the new paper EXCEPT
@ 3
= bamboo
- old cloth
- tree bark
- fishing nets
! Soal EXCEPT mencari yang TIDAK disebut. Bambu adalah bahan tulis lama, bukan bahan kertas baru di bacaan ini.
? rujuk | The word "them" in the passage refers to
@ 3,4
= the cheap materials
- the workers
- the bamboo and the silk
- the screens
! Yang dicampur dengan air adalah bahan-bahan murah di kalimat sebelumnya.
? simpul | What does the passage suggest about Europe?
@ 5
= It learned to make this paper long after China did.
- It invented paper at the same time as China.
- It used only bamboo for writing.
- It kept the skill secret from the East.
! "More than a thousand years ... to reach most of Europe" berarti Eropa jauh terlambat dibanding Tiongkok.
`);
  set(`
# Biologi | The Clever Octopus
> The octopus is among the most unusual animals in the sea, for it possesses three hearts, blue blood, and eight arms.|Gurita termasuk hewan paling aneh di laut, sebab ia punya tiga jantung, darah biru, dan delapan lengan.
+ It has no bones, so even a large octopus can penetrate a very small hole.|Gurita tidak bertulang, jadi gurita besar pun bisa melewati lubang yang sangat kecil.
> Scientists are particularly interested in the intelligence of octopuses, which in laboratories have learned to open jars in order to obtain food.|Para ilmuwan terutama tertarik pada kecerdasan gurita, yang di laboratorium belajar membuka stoples untuk mendapatkan makanan.
+ Some have even escaped from their tanks at night.|Sebagian bahkan pernah kabur dari akuariumnya pada malam hari.
+ The majority of an octopus's nerve cells are situated not in its head but in its arms, and as a result each arm can taste, touch, and even react without waiting for the brain.|Sebagian besar sel saraf gurita terletak bukan di kepala melainkan di lengannya, dan akibatnya setiap lengan bisa mengecap, meraba, dan bahkan bereaksi tanpa menunggu otak.
> The skin of an octopus is equally remarkable, since it contains thousands of minute bags of color that expand and contract in less than a second.|Kulit gurita sama luar biasanya, karena mengandung ribuan kantong warna yang sangat kecil yang mengembang dan mengerut dalam waktu kurang dari sedetik.
+ With their assistance, the animal can imitate the appearance of sand, a rock, or a plant, and if an enemy detects it nevertheless, it releases a cloud of black ink and swims away.|Dengan bantuan kantong itu gurita bisa meniru rupa pasir, batu, atau tumbuhan, dan kalau musuh tetap menemukannya, ia melepaskan awan tinta hitam dan berenang pergi.
> The life of an octopus is brief, as most species survive for only one or two years.|Hidup gurita singkat, sebab kebanyakan jenis hanya hidup satu atau dua tahun.
+ A mother guards her eggs for weeks or months without consuming any food, and she dies shortly after the young ones emerge.|Induknya menjaga telurnya berminggu-minggu atau berbulan-bulan tanpa makan, dan mati tidak lama sesudah anak-anaknya keluar.
~ jar = stoples
~ escape = kabur
~ nerve cell = sel saraf
~ react = bereaksi
~ ink = tinta
~ guards = menjaga
~ possesses = memiliki
~ penetrate = menembus
~ obtain = memperoleh
~ minute = sangat kecil
~ imitate = meniru
~ detects = menemukan
? ide | What would be the best title for the passage?
@ 1,3,6
= The Unusual Body and Mind of the Octopus
- How to Take Care of an Octopus
- Dangerous Animals That Live in the Deep Sea
- Why Octopuses Have Blue Blood
! Paragraf 1 tentang tubuhnya, paragraf 2 tentang cara berpikirnya. Judul yang baik mencakup keduanya. Darah biru hanya satu rincian.
? hubung | Why can a large octopus go through a small hole?
@ 2
= There is no skeleton to stop it.
- It has eight long arms.
- It has three hearts.
- It can make the hole larger with its arms.
! "It has no bones, so ..." Kata "so" menghubungkan sebab dan akibat.
? rinci | What have octopuses learned to do in laboratories?
@ 3
= Open containers
- Use tools to build homes
- Recognize human voices
- Count small objects
! "Open jars" sama dengan "open containers". Jawaban TOEFL sering memakai kata lain dengan arti yang sama.
? kata | The word "imitate" in the passage is closest in meaning to
@ 7
= copy
- avoid
- change
- clean
! "Imitate the appearance of sand" berarti meniru rupa pasir.
? simpul | What can be inferred about an octopus's arms?
@ 5
= They can act partly on their own.
- They are stronger than human arms.
- They stop working when it is dark.
- They need the brain for every small movement.
! Lengan bisa bereaksi "without waiting for the brain", jadi lengannya sebagian bekerja sendiri. Yang mengatakan otak dibutuhkan untuk setiap gerakan kecil justru kebalikannya.
`);
  set(`
# Astronomi | One Side of the Moon
> An observer on the Earth always sees the same side of the Moon, because the Moon turns once in the same time that it travels once around the Earth.|Orang yang mengamati dari Bumi selalu melihat sisi Bulan yang sama, karena Bulan berputar sekali dalam waktu yang sama dengan waktu tempuhnya sekali mengelilingi Bumi.
+ Both movements require about twenty-seven days.|Keduanya memakan waktu sekitar dua puluh tujuh hari.
> For most of history, nobody knew what the other side looked like, until in 1959 a Soviet spacecraft obtained the first photographs of it.|Sepanjang sebagian besar sejarah tidak ada yang tahu seperti apa sisi yang lain, sampai pada 1959 sebuah pesawat antariksa Soviet mendapatkan foto-foto pertamanya.
+ The pictures astonished everyone, for while the side we see has extensive dark areas, the far side has very few of them and considerably more craters.|Foto-foto itu mengejutkan semua orang, sebab sementara sisi yang kita lihat punya daerah gelap yang luas, sisi jauh hanya punya sedikit dan kawahnya jauh lebih banyak.
+ It is sometimes called the "dark side," but this name is misleading, because it receives as much sunlight as the near side.|Sebagian orang menyebutnya "sisi gelap", tetapi nama itu salah, karena sisi itu menerima sinar matahari sama banyaknya dengan sisi dekat.
> The Moon did not always behave in this manner; in the distant past, it rotated faster.|Bulan tidak selalu berperilaku seperti ini; di masa yang sangat lampau ia berputar lebih cepat.
+ The Earth's gravity gradually diminished its speed until the two movements were equal, and numerous other moons in the solar system likewise present only one face to their planets.|Gravitasi Bumi perlahan mengurangi kecepatannya sampai kedua gerakan itu sama, dan banyak bulan lain di tata surya juga hanya memperlihatkan satu sisi kepada planetnya.
> In January 2019, a Chinese spacecraft landed on the far side for the first time, and since radio signals cannot penetrate the Moon, a second spacecraft had to transmit the messages home.|Pada Januari 2019 sebuah pesawat antariksa Cina mendarat di sisi jauh untuk pertama kalinya, dan karena sinyal radio tidak bisa menembus Bulan, pesawat kedua harus meneruskan pesannya ke Bumi.
+ Scientists would like to construct a radio telescope there one day, because no interference from the Earth can reach that place.|Para ilmuwan ingin membangun teleskop radio di sana suatu hari, karena tidak ada gangguan dari Bumi yang bisa sampai ke tempat itu.
~ spacecraft = pesawat antariksa
~ crater = kawah
~ far side = sisi jauh
~ receive = menerima
~ gravity = gravitasi
~ landed = mendarat
~ extensive = luas
~ misleading = menyesatkan
~ rotated = berputar
~ diminished = mengurangi
~ transmit = mengirim
~ interference = gangguan
? rinci | How long does the Moon take to go around the Earth?
@ 1,2
= About twenty-seven days
- About seven days
- About one year
- About fifty-nine days
! "Both movements require about twenty-seven days." Kedua gerakan itu butuh waktu yang sama.
? hubung | Why do we always see the same side of the Moon?
@ 1
= Its turning and its trip around the Earth take equal time.
- It does not turn at all.
- Its other side is always dark.
- The Earth's shadow covers its other side.
! "Turns once in the same time that it travels once around the Earth." Jebakannya "does not turn": Bulan tetap berputar.
? rujuk | The word "it" in the phrase "the first photographs of it" in the passage refers to
@ 3
= the other side of the Moon
- the Soviet spacecraft
- the Earth
- history
! Yang difoto adalah hal yang belum diketahui orang di awal kalimat yang sama: sisi lain Bulan.
? kecuali | Which of the following is NOT true about the far side?
@ 4,5
= It never gets sunlight.
- It has many craters.
- It has few dark areas.
- It was first photographed in 1959.
! Kalimat terakhir berkata sisi itu menerima sinar matahari sama banyaknya. Untuk soal NOT, tiga pilihan lain benar menurut bacaan.
? kata | The word "diminished" in the passage is closest in meaning to
@ 7
= reduced
- measured
- doubled
- explained
! "Diminished its speed" berarti mengurangi kecepatannya.
`);
  set(`
# Sejarah | How Tea Traveled
> Tea is the most popular beverage in the world after water.|Teh adalah minuman paling populer di dunia setelah air.
+ It was first cultivated in China, where people used it as a medicine and only later began to drink it simply because they enjoyed it.|Teh pertama kali ditanam di Cina, tempat orang memakainya sebagai obat dan baru kemudian mulai meminumnya hanya karena suka.
> Dutch traders introduced tea to Europe in the early 1600s.|Pedagang Belanda membawa teh ke Eropa pada awal 1600-an.
+ Initially only prosperous families could afford it, and some of them kept their tea in a locked box so that servants could not take it.|Mulanya hanya keluarga kaya yang sanggup membelinya, dan sebagian menyimpan tehnya dalam kotak terkunci supaya pelayan tidak bisa mengambilnya.
+ As trade expanded, the price declined, and by the 1800s ordinary workers in Britain consumed tea every day; today, India and China cultivate more of it than any other countries.|Ketika perdagangan meluas, harganya turun, dan pada 1800-an pekerja biasa di Inggris minum teh setiap hari; sekarang India dan Cina menanam lebih banyak teh daripada negara lain mana pun.
> Tea also influenced history, for in 1773 people in Boston, indignant about a tax on tea, threw more than three hundred boxes of it into the harbor one night.|Teh juga memengaruhi sejarah, sebab pada 1773 orang-orang di Boston, yang marah karena pajak teh, suatu malam membuang lebih dari tiga ratus kotak teh ke pelabuhan.
+ This event contributed to the outbreak of the American Revolution.|Peristiwa ini ikut memicu Revolusi Amerika.
+ In the nineteenth century, rapid ships raced from China to London, because the first tea of the year commanded the highest price.|Pada abad kesembilan belas kapal-kapal cepat berlomba dari Tiongkok ke London, karena teh pertama tahun itu menghasilkan uang paling banyak.
> The tea bag originated almost by accident around 1908, when an American merchant distributed small samples of tea in silk bags, and his customers immersed the entire bag in hot water.|Teh celup muncul hampir karena kebetulan sekitar 1908, ketika seorang pedagang Amerika membagikan contoh teh dalam kantong sutra kecil, dan pelanggannya mencelupkan seluruh kantongnya ke air panas.
~ trader = pedagang
~ afford = mampu membeli
~ servant = pelayan
~ ordinary = biasa
~ tax = pajak
~ samples = contoh barang
~ beverage = minuman
~ cultivated = ditanam
~ prosperous = makmur
~ indignant = marah
~ originated = bermula
~ immersed = mencelupkan
? ide | What does the passage mainly discuss?
@ 2,4,6
= The history of tea as a drink
- The best way to prepare tea
- The health problems that tea can cause
- The life of rich families in Europe
! Bacaan mengikuti teh dari obat di Tiongkok sampai minuman sehari-hari. Itu sejarahnya.
? rinci | How did people in China first use tea?
@ 2
= To treat illness
- To pay for goods
- To color their clothes
- To welcome Dutch visitors
! "Used it as a medicine" sama dengan "to treat illness".
? simpul | Why did some families lock their tea in a box?
@ 4
= Because it was valuable
- Because it had a strong smell
- Because it was not legal to drink
- Because it became bad in sunlight
! Hanya orang kaya yang mampu membeli, dan pelayan mungkin mengambilnya. Artinya teh saat itu berharga.
? kata | The word "immersed" in the passage is closest in meaning to
@ 9
= dipped
- found
- sold
- wrapped
! "Immersed the entire bag in hot water" berarti mencelupkan seluruh kantongnya.
? hubung | What caused the price of tea to fall?
@ 5
= The growth of trade
- A new tax
- A better way of drying tea
- A lack of customers
! "As trade expanded, the price declined": perdagangan meluas, jadi harganya turun.
`);
  set(`
# Arsitektur | Borobudur
> Borobudur, in Central Java, the largest Buddhist temple in the world, was constructed around the ninth century from approximately two million blocks of stone.|Borobudur di Jawa Tengah, candi Buddha terbesar di dunia, dibangun sekitar abad kesembilan dari kira-kira dua juta balok batu.
+ The builders did not employ cement; the blocks fit together like pieces of a puzzle.|Para pembangunnya tidak memakai semen; balok-baloknya saling mengunci seperti kepingan puzzle.
> As visitors ascend level by level toward the top, they pass thousands of pictures carved into the stone, which illustrate stories from Buddhist teaching and show daily life in ancient Java.|Ketika pengunjung naik tingkat demi tingkat menuju puncak, mereka melewati ribuan gambar yang dipahat di batu, yang menggambarkan cerita dari ajaran Buddha dan menunjukkan kehidupan sehari-hari di Jawa kuno.
> For centuries the temple was concealed beneath trees and volcanic ash.|Selama berabad-abad candi ini tersembunyi di bawah pepohonan dan abu vulkanik.
+ Rain subsequently damaged the stone, so between 1975 and 1982 workers dismantled many of the lower levels, cleaned the blocks, and installed pipes to carry water away.|Hujan kemudian merusak batunya, jadi antara 1975 dan 1982 para pekerja membongkar banyak bagian tingkat bawah, membersihkan baloknya, dan menambahkan pipa untuk mengalirkan air.
> Nobody knows exactly why the temple was abandoned, although in the tenth century the kings transferred their capital to East Java, and volcanoes may have been one reason.|Tidak ada yang tahu persis mengapa candi itu ditinggalkan, walaupun pada abad kesepuluh para raja memindahkan ibu kotanya ke Jawa Timur, dan gunung api mungkin salah satu sebabnya.
+ In 1814, Thomas Stamford Raffles, who governed Java for the British, was informed of a great monument in the forest and dispatched a Dutch engineer to locate it.|Pada tahun 1814 Thomas Stamford Raffles, yang memerintah Jawa untuk Inggris, mendengar tentang monumen besar di hutan dan mengirim seorang insinyur Belanda untuk mencarinya.
+ Approximately two hundred men cut down trees and removed the earth.|Sekitar dua ratus orang menebang pohon dan menyingkirkan tanahnya.
+ Today the temple is a World Heritage Site, and thousands of Buddhists assemble there annually on the day of Waisak.|Sekarang candi itu menjadi Situs Warisan Dunia, dan ribuan umat Buddha berkumpul di sana setiap tahun pada hari Waisak.
~ temple = candi, kuil
~ block = balok
~ volcanic ash = abu vulkanik
~ governed = memerintah
~ removed = menyingkirkan
~ ascend = naik
~ concealed = tersembunyi
~ subsequently = kemudian
~ dismantled = membongkar
~ abandoned = ditinggalkan
~ dispatched = mengirim
~ annually = setiap tahun
? rinci | How do the blocks of the temple stay together?
@ 2
= Their shapes fit one another.
- They are joined with cement.
- They are tied with metal pipes.
- They are held by the roots of large trees.
! "Fit together like pieces of a puzzle", dan disebut jelas tidak memakai semen.
? rinci | What can visitors learn from the pictures in the stone?
@ 3
= How people lived in ancient Java
- How the stones were carried to the site
- How volcanoes are formed
- How the temple was discovered
! Gambarnya "show daily life in ancient Java". Pilihan lain tidak disebut.
? kata | The word "dismantled" in the passage is closest in meaning to
@ 5
= separated into pieces
- painted again
- covered with trees
- looked at closely
! "Dismantle" berarti membongkar menjadi bagian-bagian.
? tujuan | Why were pipes added to the temple?
@ 5
= To protect the stone from rain water
- To bring drinking water to visitors
- To make the lower levels taller and stronger
- To clean the ash from the pictures every day
! "Rain subsequently damaged the stone", jadi pipa dipasang "to carry water away".
? simpul | What can be inferred about the temple before modern times?
@ 4
= Few people saw it for a long time.
- The kings returned to it every year.
- It was destroyed and built again.
- It had no pictures on its walls.
! "Concealed beneath trees and volcanic ash" selama berabad-abad, jadi hampir tidak ada yang melihatnya.
`);
  set(`
# Psikologi | Sleep and Memory
> Many students remain awake all night before an examination, although research suggests that this is a poor strategy.|Banyak pelajar terjaga semalaman sebelum ujian, walaupun penelitian menunjukkan bahwa ini siasat yang buruk.
+ While we sleep, the brain does not simply rest; it reviews the events of the day and reinforces important memories.|Ketika kita tidur, otak tidak sekadar beristirahat; ia meninjau ulang kejadian hari itu dan memperkuat ingatan yang penting.
> In one type of experiment, two groups learn the same list of words, after which one group sleeps, and the other stays awake for an equal number of hours.|Dalam satu jenis percobaan, dua kelompok menghafal daftar kata yang sama, lalu satu kelompok tidur, dan yang lain tetap terjaga selama jumlah jam yang sama.
+ When both groups are tested, the people who slept usually recall more.|Saat kedua kelompok diuji, orang yang tidur biasanya mengingat lebih banyak.
+ Sleep also prepares the brain to acquire new information, so that an exhausted student learns less the following day.|Tidur juga menyiapkan otak untuk informasi baru, jadi mahasiswa yang lelah belajar lebih sedikit keesokan harinya.
> Not all sleep is identical, for during the night the brain passes through several stages repeatedly, and each cycle requires approximately ninety minutes.|Tidak semua tidur itu sama, sebab sepanjang malam otak melewati beberapa tahap berulang-ulang, dan setiap putaran butuh sekitar sembilan puluh menit.
+ Deep sleep occurs predominantly in the first half of the night and appears to assist with facts, such as names and dates.|Tidur dalam terutama datang di paruh pertama malam dan tampaknya membantu fakta, seperti nama dan tanggal.
+ The dreaming stage becomes longer toward the morning and may assist with skills and emotions, so that a person who sleeps for only four hours sacrifices a large part of it.|Tahap bermimpi menjadi lebih panjang menjelang pagi dan mungkin membantu keterampilan dan perasaan, sehingga orang yang tidur hanya empat jam mengorbankan sebagian besar tahap itu.
+ Brief sleep is beneficial, too, for in some studies people who slept for twenty minutes after lunch made fewer mistakes.|Tidur singkat juga berguna, sebab dalam beberapa penelitian orang yang tidur dua puluh menit sesudah makan siang membuat lebih sedikit kesalahan.
~ stay awake = tetap terjaga
~ suggest = menunjukkan, mengisyaratkan
~ experiment = percobaan
~ stages = tahap
~ skills = keterampilan
~ strategy = siasat
~ reinforces = memperkuat
~ recall = mengingat
~ acquire = memperoleh
~ predominantly = sebagian besar
~ beneficial = berguna
? ide | What is the main idea of the passage?
@ 2,4,5
= Sleep helps people remember and learn.
- Exams should be given in the afternoon.
- Students need more time to study words.
- The brain stops working when we are asleep at night.
! Semua paragraf mendukung satu gagasan: tidur membantu ingatan dan belajar. Otak yang berhenti bekerja saat tidur bertentangan dengan "does not simply rest".
? kata | The word "reinforces" in the passage is closest in meaning to
@ 2
= strengthens
- collects
- removes
- repeats
! "Reinforces important memories" berarti memperkuat ingatan yang penting.
? rinci | How are the two groups in the experiment different?
@ 3
= Only one group sleeps after learning.
- Only one group takes the test.
- They learn different words.
- They study for a different number of hours before the test.
! Daftar katanya sama dan jumlah jamnya sama. Bedanya hanya tidur atau tidak.
? tujuan | Why does the author describe an experiment?
@ 3,4
= To support the claim that sleep improves memory
- To explain how to write a good list of words
- To show that tests are often unfair
- To suggest that students should sleep during class
! Percobaannya adalah bukti untuk pernyataan di paragraf 1. Soal "why does the author" menanyakan fungsi, bukan isi.
? simpul | What would the author probably tell a student before an exam?
@ 1,5
= Study earlier and get a good night's sleep.
- Study until morning and sleep after the exam.
- Learn only short lists of words.
- Sleep only four hours and review at dawn.
! Begadang disebut "a poor strategy", jadi sarannya belajar lebih awal lalu tidur cukup.
`);
  set(`
# Ekonomi | Before Money
> In the distant past people did not use money but exchanged one commodity for another, for example, rice for salt.|Pada masa yang sangat lampau orang tidak memakai uang melainkan menukar satu barang dengan barang lain, misalnya beras dengan garam.
+ This system, called barter, had a fundamental weakness, for a person who had rice and wanted salt had to find someone who had salt and wanted rice at the same moment.|Sistem ini, yang disebut barter, punya kelemahan mendasar, sebab orang yang punya beras dan menginginkan garam harus menemukan orang yang punya garam dan menginginkan beras pada saat yang sama.
> To overcome this difficulty, societies adopted objects that everyone accepted, and in parts of Africa and Asia small shells called cowries circulated for hundreds of years.|Untuk mengatasi kesulitan ini, masyarakat memakai benda yang diterima semua orang, dan di beberapa bagian Afrika dan Asia cangkang kecil bernama kauri beredar selama ratusan tahun.
+ They were light, durable, and difficult to copy.|Kerang itu ringan, kuat, dan sulit ditiru.
+ Metal coins appeared subsequently, and paper money was first used in China approximately a thousand years ago.|Koin logam muncul kemudian, dan uang kertas pertama kali dipakai di Tiongkok sekitar seribu tahun lalu.
> Originally a coin was worth the metal that it was made of.|Mula-mula sebuah koin bernilai sebesar logam pembuatnya.
+ Paper was a revolutionary idea, since a piece of paper has almost no value of its own and functions only if people trust the government that prints it.|Kertas adalah gagasan yang sama sekali baru, sebab selembar kertas hampir tidak punya nilai sendiri dan hanya berfungsi kalau orang percaya pada pemerintah yang mencetaknya.
+ Chinese merchants valued paper because a thousand metal coins were too heavy for a long journey.|Para pedagang Tiongkok menyukai kertas karena seribu koin logam terlalu berat untuk perjalanan jauh.
+ When the Italian traveler Marco Polo described this money in his book, many readers in Europe were skeptical.|Saat pengelana Italia Marco Polo menggambarkan uang ini dalam bukunya, banyak pembaca di Eropa tidak mempercayainya.
+ Today most money is not even paper but a number in a computer, and we use it because others accept it.|Sekarang kebanyakan uang bahkan bukan kertas melainkan angka di komputer, dan kita memakainya karena orang lain menerimanya.
~ weakness = kelemahan
~ accept = menerima
~ shell = kerang
~ worth = bernilai
~ prints = mencetak
~ commodity = barang dagangan
~ fundamental = mendasar
~ circulated = beredar
~ durable = tahan lama
~ revolutionary = sama sekali baru
~ skeptical = tidak percaya
? rinci | What is barter?
@ 1,2
= Exchanging goods without money
- Selling goods at a low price
- Collecting shells from the sea
- Borrowing food from a neighbor and returning it later
! "They traded one thing for another ... This system, called barter." Definisi sering ada tepat sebelum atau sesudah kata "called".
? rinci | What was the main problem with barter?
@ 2
= Both people had to want what the other had.
- Rice and salt were too heavy to carry.
- Goods became old before people could trade them.
- People did not know the names of the goods.
! Kamu harus menemukan orang yang punya barangmu dan sekaligus ingin barangmu.
? rujuk | The word "They" in the phrase "They were light" in the passage refers to
@ 3,4
= cowries
- coins
- people
- parts of Africa
! "They were light, durable, and difficult to copy" menjelaskan cangkang kauri.
? kata | The word "fundamental" in the passage is closest in meaning to
@ 2
= basic
- hidden
- recent
- harmless
! "A fundamental weakness" berarti kelemahan yang mendasar.
? hubung | In what order did these forms of money appear in the passage?
@ 3,5
= Shells, metal coins, paper money
- Metal coins, shells, paper money
- Paper money, shells, metal coins
- Shells, paper money, metal coins
! Cangkang dipakai lebih dulu, "metal coins appeared subsequently", lalu uang kertas.
`);
  set(`
# Geografi | Cold Deserts
> When people hear the word "desert," they generally imagine hot sand and a brilliant sun.|Saat mendengar kata "gurun", orang biasanya membayangkan pasir panas dan matahari terik.
+ In fact, a desert is any place that receives very little rain or snow, regardless of its temperature.|Sebenarnya gurun adalah tempat mana pun yang menerima sangat sedikit hujan atau salju, tanpa memandang suhunya.
> The most extensive desert on Earth is Antarctica, for although the greater part of it is covered with ice, new snow is rare in the center of the continent.|Gurun paling luas di Bumi adalah Antarktika, sebab meskipun sebagian besarnya tertutup es, salju baru jarang turun di tengah benua itu.
+ The Gobi Desert in Asia, where the temperature in winter can descend to forty degrees below zero, is another example.|Gurun Gobi di Asia, yang suhunya pada musim dingin bisa turun sampai empat puluh derajat di bawah nol, adalah contoh lain.
> Existence in cold deserts is difficult, but not impossible. Some plants grow close to the ground, where the wind is weaker, and many animals are protected by dense fur.|Hidup di gurun dingin itu sulit, tetapi tidak mustahil. Sebagian tumbuhan tumbuh dekat tanah, tempat anginnya lebih lemah, dan banyak hewan dilindungi bulu yang lebat.
> The largest animal that remains on the land of Antarctica throughout the year is an insect without wings, less than one centimeter long.|Hewan terbesar yang tinggal di daratan Antarktika sepanjang tahun adalah serangga tak bersayap yang panjangnya kurang dari satu sentimeter.
+ In the Gobi, wild camels consume snow when they cannot locate water.|Di Gobi, unta liar memakan salju saat tidak menemukan air.
+ The region is also inhabited by people, for many families in Mongolia migrate with their sheep and horses several times a year, and their round tents can be dismantled in about an hour.|Wilayah itu juga dihuni manusia, sebab banyak keluarga di Mongolia berpindah bersama domba dan kudanya beberapa kali setahun, dan tenda bundar mereka bisa dibongkar dalam sekitar satu jam.
+ The dry ground also preserves ancient secrets, for in 1923 American explorers in the Gobi discovered a nest of eggs that dinosaurs had deposited there millions of years before.|Tanah yang kering juga menyimpan rahasia kuno, sebab pada 1923 penjelajah Amerika di Gobi menemukan sarang berisi telur yang ditinggalkan dinosaurus di sana jutaan tahun sebelumnya.
~ imagine = membayangkan
~ rare = jarang
~ fur = bulu hewan
~ tents = tenda
~ nest = sarang
~ regardless of = tanpa memandang
~ extensive = luas
~ dense = lebat
~ migrate = berpindah
~ dismantled = dibongkar
~ preserves = menyimpan
? ide | What is the author's main point?
@ 2
= A desert is defined by dryness, not by heat.
- Antarctica is colder than the Gobi Desert.
- Deserts are becoming larger every year.
- Animals cannot live in very dry places.
! "Any place that receives very little rain or snow, regardless of its temperature." Yang menentukan adalah kering, bukan panas.
? rinci | Why is Antarctica called a desert?
@ 2,3
= It gets very little new snow.
- It has a lot of sand under the ice.
- It is the coldest continent on Earth.
- It has no plants or animals at all.
! Gurun ditentukan oleh sedikitnya hujan atau salju. Dinginnya bukan alasannya.
? kata | The word "dense" in the passage is closest in meaning to
@ 5
= thick
- white
- soft
- waterproof
! "Dense fur" berarti bulu yang lebat.
? hubung | Why do some plants in cold deserts grow close to the ground?
@ 5
= The wind is not as strong there.
- The ground is covered with fur.
- Animals cannot see them there.
- They need to be near the ice to find water.
! "Close to the ground, where the wind is weaker." Anak kalimat "where ..." memberi alasannya.
? tujuan | Why does the author mention the Gobi Desert?
@ 4
= To give another example of a cold desert
- To show that all deserts are in Asia
- To compare two very hot places
- To explain where Antarctica's snow comes from
! "Another example" langsung memberi tahu fungsinya.
`);
  set(`
# Biologi | Why Leaves Fall
> In many parts of the world, trees lose their leaves every autumn, which may resemble a symptom of illness but is actually a method of surviving the winter.|Di banyak bagian dunia pohon menggugurkan daunnya setiap musim gugur, yang mungkin mirip gejala penyakit tetapi sebenarnya cara untuk bertahan melewati musim dingin.
> Leaves use sunlight to manufacture food for the tree, but they also release water through minute openings.|Daun memakai sinar matahari untuk membuat makanan bagi pohon, tetapi juga kehilangan air lewat lubang-lubang kecil.
+ In winter, the ground is frequently frozen, so that the roots cannot replace that water, and a tree with thousands of leaves would dry out and die.|Pada musim dingin tanah sering membeku, sehingga akar tidak bisa mengganti air itu, dan pohon dengan ribuan daun akan kering dan mati.
> Before the leaves fall, the tree withdraws useful materials from them.|Sebelum daunnya gugur, pohon mengambil kembali zat-zat yang berguna dari daun itu.
+ The green color disappears first, and yellow colors that were concealed all summer finally become visible, after which a thin layer forms at the base of each leaf, and the wind does the rest.|Warna hijau hilang lebih dulu, dan warna kuning yang tersembunyi sepanjang musim panas akhirnya terlihat, setelah itu lapisan tipis terbentuk di pangkal setiap daun, dan angin menyelesaikan sisanya.
> Not all trees follow this strategy, however, for pines and firs retain their needles through the winter.|Namun tidak semua pohon memakai siasat ini, sebab pinus dan cemara mempertahankan jarumnya sepanjang musim dingin.
+ A needle has a small surface and a coating of wax, so that it loses very little water, and snow slides off it easily.|Daun jarum punya permukaan kecil dan lapisan lilin, jadi hanya kehilangan sangat sedikit air, dan salju mudah meluncur darinya.
+ In parts of Africa and Asia, trees shed their leaves in the hot, dry months instead, also to conserve water.|Di sebagian Afrika dan Asia, pohon justru menggugurkan daun pada bulan-bulan panas dan kering, juga untuk menghemat air.
> The fallen leaves are not wasted, for worms, insects, and fungi decompose them, and within a year or two the materials are back in the soil, where the roots of the same tree can absorb them again.|Daun yang gugur tidak terbuang, sebab cacing, serangga, dan jamur menguraikannya, dan dalam setahun atau dua tahun bahannya kembali ke tanah, tempat akar pohon yang sama bisa menyerapnya lagi.
~ survive = bertahan hidup
~ frozen = beku
~ replace = mengganti
~ layer = lapisan
~ needles = daun jarum
~ wasted = terbuang sia-sia
~ symptom = gejala
~ withdraws = menarik kembali
~ concealed = tersembunyi
~ retain = mempertahankan
~ shed = menggugurkan
~ decompose = menguraikan
? ide | What does the passage mainly explain?
@ 1,3
= Why losing leaves helps trees live through winter
- How trees produce new leaves in spring
- Why some trees become sick in autumn
- How sunlight changes the color of a tree's roots
! "A method of surviving the winter": menggugurkan daun adalah cara bertahan di musim dingin.
? hubung | According to the passage, why can't trees replace lost water in winter?
@ 3
= Their roots cannot draw it from frozen soil.
- The leaves have fallen.
- There is less sunlight during the day.
- The winter wind dries all of the water in the roots.
! "The ground is frequently frozen, so that the roots cannot replace that water." Tanah beku, jadi akar tidak bisa mengambil air.
? rinci | What happens to the yellow colors in the leaves?
@ 5
= They can be seen when the green is gone.
- They turn into food for the roots.
- They are washed away by rain.
- They appear only on pines and firs in winter.
! Kuningnya "concealed all summer" dan baru terlihat setelah hijaunya hilang.
? kata | The word "retain" in the passage is closest in meaning to
@ 6
= keep
- drop
- bend
- protect
! "Retain their needles" berarti tetap mempertahankan daun jarumnya.
? simpul | What does the phrase "the wind does the rest" suggest?
@ 5
= The leaves are now easy to blow off.
- The tree can finally stop working.
- The layer protects the leaf from the wind.
- The wind carries water to the leaves.
! Setelah lapisan tipis terbentuk di pangkal, daun tinggal ditiup angin lalu lepas.
`);
  set(`
# Sejarah | The Printing Press
> Before the fifteenth century, most books in Europe were copied by hand.|Sebelum abad kelima belas, sebagian besar buku di Eropa disalin dengan tangan.
+ A single Bible could require more than a year to complete, so books were extremely rare and belonged predominantly to churches and the wealthy.|Satu Alkitab bisa memakan waktu lebih dari setahun, jadi buku sangat langka dan terutama dimiliki gereja serta orang kaya.
> Around 1450, Johannes Gutenberg, a German metalworker, combined several existing ideas into one efficient system.|Sekitar 1450, Johannes Gutenberg, pengrajin logam Jerman, menggabungkan beberapa gagasan yang sudah ada menjadi satu sistem yang efisien.
+ He manufactured small metal letters that could be arranged, covered with ink, pressed onto paper, and then used again for a different page.|Dia membuat huruf-huruf logam kecil yang bisa disusun, diolesi tinta, ditekan ke kertas, lalu dipakai lagi untuk halaman lain.
> The effect was immense, and within fifty years printers had produced millions of books.|Dampaknya luar biasa besar, dan dalam lima puluh tahun para pencetak sudah menghasilkan jutaan buku.
+ Prices declined, more people learned to read, and scientists in different countries could study exactly the same text.|Harganya turun, lebih banyak orang belajar membaca, dan ilmuwan di berbagai negara bisa mempelajari teks yang persis sama.
> Not everyone was pleased, for men who copied books by hand feared for their employment, and some rulers soon demanded to examine every text before it was printed.|Tidak semua orang senang, sebab orang yang menyalin buku dengan tangan takut kehilangan pekerjaan, dan beberapa penguasa segera menuntut memeriksa setiap naskah sebelum dicetak.
+ Gutenberg himself did not become wealthy; he had borrowed a considerable sum from a businessman, Johann Fust, and when he could not repay it in time, he lost his machines and many of his Bibles in court.|Gutenberg sendiri tidak menjadi kaya; ia meminjam uang dalam jumlah besar dari seorang pengusaha, Johann Fust, dan ketika ia tidak bisa mengembalikannya tepat waktu, ia kehilangan mesin dan banyak Alkitabnya di pengadilan.
+ Fewer than fifty of those Bibles are known today, and they are among the most expensive books in the world, although they were once cheaper than any copy made by hand.|Kurang dari lima puluh Alkitab itu yang diketahui masih ada sekarang, dan semuanya termasuk buku termahal di dunia, walaupun dulu lebih murah daripada salinan tangan mana pun.
~ copy = menyalin
~ combine = menggabungkan
~ arrange = menyusun
~ demanded = menuntut
~ court = pengadilan
~ predominantly = sebagian besar
~ efficient = hemat waktu dan tenaga
~ immense = sangat besar
~ declined = turun
~ considerable = cukup besar
~ repay = membayar kembali
? ide | What is the passage mainly about?
@ 1,3,5
= A technology that changed how books were made
- The religious beliefs of Johannes Gutenberg
- How metal was produced in Germany
- Why churches in Europe collected so many rare books
! Paragraf 1 keadaan sebelumnya, paragraf 2 penemuannya, paragraf 3 dampaknya. Intinya teknologi cetak.
? hubung | Why were books rare before 1450?
@ 1,2
= Copying them took a very long time.
- Few people knew how to make paper.
- Churches did not allow them to be sold.
- There was not enough ink in Europe.
! Disalin dengan tangan dan bisa lebih dari setahun, "so books were extremely rare".
? rinci | What was special about Gutenberg's metal letters?
@ 4
= They could be used many times.
- They were cheaper than wooden ones.
- They did not need any ink.
- They had to be made new for each page.
! "Then used again for a different page." Harga hurufnya tidak dibahas.
? kata | The word "immense" in the passage is closest in meaning to
@ 5
= very large
- very sudden
- unexpected
- dangerous
! Kalimatnya menyebut jutaan buku, jadi dampaknya sangat besar.
? kecuali | Which of the following is NOT mentioned as a result of printing?
@ 5,6
= Books became smaller.
- Books became cheaper.
- More people could read.
- Scientists could share the same text.
! Harga turun, pembaca bertambah, teks ilmuwan sama. Ukuran buku tidak pernah disebut.
`);
  set(`
# Teknik | The Strength of an Arch
> For thousands of years, builders confronted the simple problem of how to span an open space with stone.|Selama ribuan tahun, para pembangun menghadapi masalah sederhana, yaitu bagaimana membentangkan batu di atas ruang terbuka.
+ A long flat piece of stone fractures easily in the middle, because stone is strong when it is pressed but weak when it is pulled.|Batu datar yang panjang mudah patah di tengah, karena batu kuat saat ditekan tetapi lemah saat ditarik.
> The arch provides a solution, for in it the stones push against each other, and the weight above travels along the curve down to the ground.|Lengkungan memberi jalan keluar, sebab di dalamnya batu-batu saling mendorong, dan beban di atasnya mengalir sepanjang lengkung sampai ke tanah.
+ Every stone is pressed, and none is pulled.|Setiap batu ditekan, dan tidak ada yang ditarik.
> The Romans did not invent the arch, but they employed it more extensively than any of their predecessors, constructing bridges, sports arenas, and long channels that conveyed water into cities.|Orang Romawi tidak menemukan lengkungan, tetapi mereka memakainya lebih luas daripada para pendahulunya, dengan membangun jembatan, gelanggang olahraga, dan saluran panjang yang membawa air ke kota.
+ Several of their bridges still carry people today, approximately two thousand years after their construction was completed.|Beberapa jembatan mereka masih dilewati orang sampai sekarang, sekitar dua ribu tahun setelah selesai dibangun.
> Since an arch cannot stand until its last stone is in place, Roman workers first built a wooden frame and laid the stones on it from both sides.|Karena lengkungan tidak bisa berdiri sampai batu terakhirnya terpasang, pekerja Romawi mula-mula membuat rangka kayu dan meletakkan batunya di atas rangka itu dari kedua sisi.
+ The uppermost stone, called the keystone, terminated the curve, and only then could the wood be removed and used again for the next arch.|Batu di puncak, yang disebut batu kunci, menutup lengkungnya, dan baru sesudah itu kayunya bisa dilepas dan dipakai lagi untuk lengkungan berikutnya.
+ The principle had further applications, for a row of arches becomes a tunnel, and an arch that is rotated around its center becomes a dome.|Asas ini punya penerapan lebih jauh, sebab sederet lengkungan menjadi terowongan, dan lengkungan yang diputar mengelilingi pusatnya menjadi kubah.
~ press = menekan
~ pull = menarik
~ curve = lengkungan
~ channel = saluran
~ frame = rangka
~ dome = kubah
~ confronted = menghadapi
~ span = membentangi
~ fractures = retak, patah
~ predecessors = pendahulu
~ conveyed = membawa
~ rotated = diputar
? hubung | Why does a long flat stone break in the middle?
@ 2
= Stone does not resist pulling well.
- It is too heavy to be lifted.
- It becomes soft in the rain.
- It is pressed equally from both of its sides.
! Batu "strong when it is pressed but weak when it is pulled". Bagian bawah batu datar tertarik, lalu patah.
? rinci | What happens to the weight above an arch?
@ 3
= It moves down through the curve to the ground.
- It stays in the center of the arch.
- It pulls the stones apart from each other.
- It is carried only by the highest stone.
! "The weight above travels along the curve down to the ground." Beban di atas mengalir mengikuti lengkungan sampai ke tanah.
? rinci | According to the passage, what is true about the Romans?
@ 5
= They used the arch in many kinds of buildings.
- They were the first people to build an arch.
- They preferred flat stones for their bridges.
- They learned to pull stones up with animals.
! "The Romans did not invent the arch." Jadi pilihan "the first people" salah. Yang benar: memakainya secara luas.
? kata | The word "conveyed" in the passage is closest in meaning to
@ 5
= carried
- cleaned
- turned
- sold
! "Conveyed water into cities" berarti membawa air ke kota.
? tujuan | Why does the author mention bridges that still carry people today?
@ 6
= To show how strong arches are
- To explain why the Romans left the cities
- To suggest that modern bridges are too expensive
- To describe how people traveled in Roman times
! Jembatan yang bertahan dua ribu tahun adalah bukti kekuatan lengkungan, dan itu topik bacaannya.
`);
  set(`
# Ekologi | Mangrove Forests
> Along many tropical coasts, forests of trees called mangroves grow directly in salt water, standing on tall roots that resemble legs.|Di sepanjang banyak pantai tropis, hutan pohon yang disebut bakau tumbuh langsung di air asin, berdiri di atas akar tinggi yang mirip kaki.
+ Indonesia possesses more mangrove forest than any other country.|Indonesia memiliki hutan bakau lebih luas daripada negara mana pun.
> Mangroves are valuable for several reasons, the first of which is that their roots diminish the force of waves, which protects villages during storms.|Bakau berharga karena beberapa alasan, yang pertama adalah akarnya mengurangi kekuatan ombak, yang melindungi desa saat badai.
+ Second, young fish find shelter among the roots, where larger fish cannot easily follow, and third, the mud under the trees retains large quantities of carbon that would otherwise warm the planet.|Kedua, ikan muda berlindung di antara akarnya, tempat ikan besar sulit mengikuti, dan ketiga, lumpur di bawah pohonnya menyimpan banyak karbon yang kalau tidak akan menghangatkan planet ini.
> Despite these benefits, many mangrove forests have been eliminated to make space for shrimp farms, although in some places local people are now planting the trees again.|Meskipun bermanfaat, banyak hutan bakau dihabiskan untuk memberi tempat bagi tambak udang, walaupun di beberapa tempat warga kini menanam pohonnya lagi.
> The trees themselves are well equipped for a new start, for while some species exclude most of the salt at their roots, others transport it to their leaves, where it is visible as small white crystals.|Pohonnya sendiri siap untuk memulai lagi, sebab sementara sebagian jenis menahan sebagian besar garam di akarnya, yang lain mengirimnya ke daun, tempat garam itu terlihat sebagai kristal putih kecil.
+ Their seeds begin to grow while they are still on the tree, and when they fall, they float for days or weeks until they reach soft mud and establish themselves.|Bijinya mulai tumbuh ketika masih di pohon, dan ketika jatuh, biji itu mengapung berhari-hari atau berminggu-minggu sampai mencapai lumpur lunak dan berakar di sana.
+ In this way a forest can migrate to a new coast.|Dengan cara ini hutan bisa berpindah ke pantai baru.
+ The villagers have an excellent reason to preserve the trees, since crabs live between the roots, and bees produce honey from the flowers.|Penduduk desa punya alasan bagus untuk merawat pohonnya, sebab kepiting hidup di sela akarnya, dan lebah membuat madu dari bunganya.
~ coast = pantai
~ wave = ombak
~ mud = lumpur
~ benefit = manfaat
~ float = mengapung
~ diminish = mengurangi
~ retains = menyimpan
~ eliminated = dihabiskan
~ exclude = menahan di luar
~ establish = menetap
~ migrate = berpindah
? ide | What is the main purpose of the passage?
@ 3,4
= To explain why mangroves are important
- To teach readers how to plant a mangrove
- To compare Indonesia with other countries
- To describe the daily work of shrimp farmers
! "Mangroves are valuable for several reasons" lalu alasannya disebut satu per satu.
? hubung | How do mangroves protect villages?
@ 3
= Their roots make waves weaker.
- Their leaves stop heavy rain.
- Their mud keeps the houses warm.
- Their roots keep large fish away from the houses.
! "Their roots diminish the force of waves, which protects villages during storms."
? rinci | Why do young fish stay among the roots?
@ 4
= Bigger fish cannot reach them easily.
- The water among the roots is much less salty.
- Shrimp farmers feed them there.
- The mud there is rich in carbon.
! "Where larger fish cannot easily follow." Sisanya mencampur rincian dari kalimat lain.
? kata | The word "eliminated" in the passage is closest in meaning to
@ 5
= destroyed
- measured
- sold
- divided
! "Many mangrove forests have been eliminated" berarti banyak hutan bakau yang habis ditebang.
? simpul | What can be inferred about cutting down mangroves?
@ 3,4,5
= It may leave villages in more danger from storms.
- It increases the number of young fish.
- It is no longer done in any country.
- It helps the mud store more carbon than before.
! Akar bakau meredam ombak. Kalau ditebang, pelindung desanya hilang.
`);
  set(`
# Seni | Paint in a Tube
> Until the 1840s, painters were obliged to prepare their own colors, grinding dry powder with oil and storing the paint in small bags manufactured from animal skin.|Sampai 1840-an pelukis harus menyiapkan warnanya sendiri, menggiling bubuk kering dengan minyak dan menyimpan catnya dalam kantong kecil dari kulit hewan.
+ The bags frequently broke, and the paint dried rapidly, so most artists worked indoors.|Kantongnya sering pecah dan catnya cepat kering, jadi sebagian besar seniman bekerja di dalam ruangan.
> In 1841, an American painter named John Rand invented a metal tube with a cap that could be closed again, so that paint remained fresh for a long time and could be transported anywhere.|Pada 1841 pelukis Amerika bernama John Rand menemukan tabung logam dengan tutup yang bisa ditutup lagi, sehingga cat tetap segar untuk waktu lama dan bisa dibawa ke mana saja.
> This modest invention contributed to a transformation in the history of art.|Penemuan kecil ini ikut mengubah sejarah seni.
+ Young painters in France, later known as the Impressionists, carried their tubes to rivers, fields, and train stations.|Para pelukis muda di Prancis, yang kelak dikenal sebagai kaum Impresionis, membawa tabung catnya ke sungai, ladang, dan stasiun kereta.
+ There they could paint the changing light as they perceived it.|Di sana mereka bisa melukis cahaya yang berubah-ubah sebagaimana mereka melihatnya.
> The painter Auguste Renoir is said to have remarked that without paint in tubes there would have been no Impressionism, but the tube was not the only innovation.|Pelukis Auguste Renoir konon berkata bahwa tanpa cat dalam tabung tidak akan ada Impresionisme, tetapi tabung bukan satu-satunya hal baru.
+ Chemists had discovered intense new colors, among them a deep blue that was far less expensive than the old one, which was obtained from a stone from Afghanistan, and railroads could transport a painter from Paris to the sea in a few hours.|Ahli kimia menemukan warna-warna baru yang kuat, di antaranya biru tua yang jauh lebih murah daripada yang lama, yang dibuat dari batu dari Afganistan, dan kereta api bisa membawa pelukis dari Paris ke laut dalam beberapa jam.
+ With everything prepared in a small box, an artist could complete a picture in a single morning, although many visitors to the first exhibitions laughed, because the pictures appeared unfinished to them.|Dengan semuanya siap dalam satu kotak kecil, seorang pelukis bisa menyelesaikan lukisan dalam satu pagi, walaupun banyak pengunjung pameran-pameran pertama tertawa, karena lukisannya tampak belum selesai bagi mereka.
~ powder = bubuk
~ indoors = di dalam ruangan
~ cap = tutup
~ field = ladang
~ remarked = berkata
~ exhibitions = pameran
~ obliged = terpaksa, harus
~ modest = sederhana
~ transformation = perubahan besar
~ perceived = melihat
~ innovation = hal baru
~ intense = kuat (warna)
? ide | What is the passage mainly about?
@ 3,4,5
= How a simple object influenced painting
- The childhood of John Rand
- Why oil paint is better than other paint
- The most famous rivers painted in France
! "This modest invention contributed to a transformation in the history of art."
? hubung | Why did most artists work indoors before 1841?
@ 2
= Their paint was hard to carry and keep.
- The light outside changed too fast.
- They were not allowed to paint in public.
- Animal skin became too hot in the sun.
! Kantongnya pecah dan catnya cepat kering, "so most artists worked indoors".
? rinci | What was important about the design of the tube?
@ 3
= It could be closed after use.
- It was made from animal skin.
- It mixed the colors by itself.
- It was large enough for several painters to share.
! "With a cap that could be closed again", sehingga catnya tetap segar.
? kata | The word "obliged" in the passage is closest in meaning to
@ 1
= required
- invited
- trained
- unable
! "Were obliged to prepare their own colors" berarti harus menyiapkan warnanya sendiri.
? rujuk | The word "There" in the phrase "There they could paint" in the passage refers to
@ 5,6
= rivers, fields, and train stations
- the first exhibitions
- the artists' rooms at home
- small bags and metal tubes
! "There" menunjuk tempat yang baru disebut di kalimat sebelumnya.
`);
  set(`
# Astronomi | What Happened to Pluto?
> For seventy-six years, schoolchildren were taught that the solar system contained nine planets.|Selama tujuh puluh enam tahun, anak sekolah belajar bahwa tata surya punya sembilan planet.
+ In 2006 the number was reduced to eight, not because Pluto had disappeared, but because astronomers had agreed on a more precise definition of the word "planet."|Pada 2006 jumlahnya dikurangi menjadi delapan, bukan karena Pluto lenyap, melainkan karena para astronom menyepakati definisi kata "planet" yang lebih tepat.
> According to the new definition, a planet must travel around the Sun, be round, and be massive enough to clear other objects from its path.|Menurut definisi baru, planet harus mengelilingi Matahari, berbentuk bulat, dan cukup besar untuk membersihkan benda lain dari lintasannya.
+ Pluto satisfies the first two requirements but not the third, because it shares its region with many other icy bodies, and it is therefore now classified as a dwarf planet.|Pluto memenuhi dua syarat pertama tetapi tidak yang ketiga, karena ia berbagi wilayah dengan banyak benda es lain, dan karena itu sekarang ia digolongkan sebagai planet kerdil.
> The decision was not popular with everyone.|Keputusan itu tidak disukai semua orang.
+ Nevertheless, many scientists regard it as necessary, since telescopes were detecting an increasing number of objects similar to Pluto.|Meski begitu, banyak ilmuwan yakin keputusan itu perlu, karena teleskop terus menemukan benda-benda yang mirip Pluto.
> Pluto itself proved to be far more intriguing than anyone had anticipated.|Pluto sendiri ternyata jauh lebih menarik daripada dugaan siapa pun.
+ In July 2015, after a journey of more than nine years, the spacecraft New Horizons flew past it.|Pada Juli 2015, sesudah perjalanan lebih dari sembilan tahun, wahana New Horizons terbang melewatinya.
+ The photographs revealed mountains of ice as high as the Rocky Mountains and an extensive, pale plain in the shape of a heart.|Fotonya memperlihatkan pegunungan es setinggi Pegunungan Rocky dan dataran luas berwarna pucat berbentuk hati.
+ The ice of that plain is frozen nitrogen, and it moves gradually, like a glacier.|Es di dataran itu adalah nitrogen beku, dan bergerak pelan seperti gletser.
+ The spacecraft also transported a small portion of the ashes of Clyde Tombaugh, a farmer's son from Kansas, who had discovered Pluto in 1930 before he had ever attended a university.|Wahana itu juga membawa sedikit abu Clyde Tombaugh, anak petani dari Kansas, yang menemukan Pluto pada tahun 1930 sebelum ia pernah kuliah.
~ solar system = tata surya
~ definition = definisi, batasan arti
~ path = lintasan
~ dwarf = kerdil
~ plain = dataran
~ ashes = abu jenazah
~ precise = tepat
~ requirements = syarat
~ classified = digolongkan
~ intriguing = menarik, bikin penasaran
~ anticipated = menduga
~ extensive = luas
? rinci | What changed in 2006?
@ 2
= The meaning of the word "planet"
- The size of Pluto
- The path of Pluto around the Sun
- The number of telescopes in the world
! Pluto-nya tetap sama. Yang berubah definisinya: "a clearer definition of the word 'planet'".
? rinci | Why is Pluto not called a planet today?
@ 3,4
= There are many other objects in its area.
- It does not travel around the Sun.
- It is not round like the other planets.
- It is too far away to be seen with a telescope.
! Pluto lolos dua syarat pertama (mengelilingi Matahari dan bulat), jadi dua pilihan itu salah. Yang gagal syarat ketiga.
? kata | The word "intriguing" in the passage is closest in meaning to
@ 7
= fascinating
- distant
- ordinary
- ancient
! "Far more intriguing than anyone had anticipated" berarti jauh lebih menarik daripada yang diduga orang.
? hubung | Why did many scientists think the decision was necessary?
@ 6
= More objects like Pluto were being found.
- Schools wanted a shorter list of planets.
- Pluto was becoming smaller every year.
- The old telescopes were no longer working.
! Kata "since" di sini berarti karena: teleskop terus menemukan benda serupa. Tanpa definisi baru, daftar planet akan terus bertambah.
? simpul | What can be inferred about people's reaction to the decision?
@ 5
= Some people were unhappy with it.
- Nobody outside science heard about it.
- Most children agreed with it at once.
- Astronomers changed it back a year later.
! "Not popular with everyone" adalah cara halus mengatakan sebagian orang tidak suka.
`);
  set(`
# Kesehatan | The Doctor Who Washed His Hands
> In the 1840s, a young doctor named Ignaz Semmelweis, who was employed in a hospital in Vienna, was troubled by a mystery.|Pada 1840-an seorang dokter muda bernama Ignaz Semmelweis, yang bekerja di rumah sakit di Wina, dibuat resah oleh sebuah misteri.
+ In one part of the hospital, where doctors assisted at births, many of the women died of fever, whereas in another part, where midwives worked, the number of deaths was far lower.|Di satu bagian rumah sakit, tempat dokter membantu persalinan, banyak ibu meninggal karena demam, sedangkan di bagian lain, tempat bidan bekerja, jumlah kematiannya jauh lebih rendah.
> Semmelweis observed that the doctors frequently came directly from examining dead bodies.|Semmelweis memperhatikan bahwa para dokter sering datang langsung setelah memeriksa mayat.
+ He suspected that they carried something harmful on their hands, and when he ordered them to wash with a chlorine solution, the number of deaths declined drastically.|Ia menduga mereka membawa sesuatu yang berbahaya di tangannya, dan ketika ia menyuruh mereka mencuci tangan dengan larutan klorin, jumlah kematian turun drastis.
> Unfortunately, most doctors of the time rejected his idea, for germs had not yet been identified as a cause of disease, and he could not explain why washing worked.|Sayangnya sebagian besar dokter masa itu menolak gagasannya, sebab kuman belum dikenali sebagai penyebab penyakit, dan ia tidak bisa menjelaskan mengapa mencuci tangan berhasil.
> Semmelweis became embittered and wrote angry letters in which he called prominent doctors murderers, which did not advance his cause.|Semmelweis menjadi getir dan menulis surat-surat marah yang menyebut dokter-dokter terkemuka pembunuh, dan itu tidak membantu perjuangannya.
+ In 1865 he was confined to a mental hospital, and he died there two weeks later of an infected wound, the same kind of illness that he had attempted to prevent.|Pada tahun 1865 ia dibawa ke rumah sakit jiwa, dan meninggal di sana dua minggu kemudian karena luka yang terinfeksi, jenis penyakit yang sama dengan yang ia coba cegah.
+ In those years, Louis Pasteur in France was demonstrating what microscopic organisms can do, and an English surgeon, Joseph Lister, began to clean wounds with acid.|Pada tahun-tahun itu Louis Pasteur di Prancis sedang menunjukkan apa yang bisa dilakukan makhluk hidup mungil, dan seorang ahli bedah Inggris, Joseph Lister, mulai membersihkan luka dengan asam.
+ Within a few decades, clean hands had become a requirement in every hospital.|Dalam beberapa dekade, tangan bersih menjadi aturan di setiap rumah sakit.
~ midwives = bidan
~ suspect = mencurigai, menduga
~ harmful = berbahaya
~ germ = kuman
~ wound = luka
~ drastically = drastis
~ rejected = menolak
~ embittered = menjadi getir
~ prominent = terkemuka
~ confined = dikurung
~ demonstrating = membuktikan
? rinci | What mystery troubled Semmelweis?
@ 2
= Death rates were different in two parts of the hospital.
- Midwives refused to work with doctors.
- Some mothers had fever before they arrived.
- Doctors did not know how to examine patients.
! Bagian dokter banyak kematian, bagian bidan jauh lebih sedikit. Perbedaan itulah misterinya.
? hubung | What did Semmelweis believe caused the deaths?
@ 4
= Something on the doctors' hands
- A chlorine solution
- The cold weather in Vienna
- Poor food in one part of the hospital
! "He suspected that they carried something harmful on their hands." Klorin adalah solusinya, bukan penyebabnya.
? kata | The word "drastically" in the passage is closest in meaning to
@ 4
= very greatly
- very slowly
- temporarily
- unexpectedly
! "Declined drastically" berarti turun drastis, yaitu sangat banyak.
? hubung | Why did other doctors reject the idea?
@ 5
= He could not give a reason for its success.
- Washing took too much of their time.
- It did not reduce the number of deaths.
- He was not a real doctor.
! "He could not explain why washing worked." Penurunan kematiannya nyata, jadi "It did not reduce the number of deaths" salah.
? simpul | What can be inferred about the midwives?
@ 2,3
= They did not usually examine dead bodies.
- They had better medicine than the doctors.
- They already used a chlorine solution.
- They had more patients than the doctors.
! Dokter membawa penyakit dari mayat, sedangkan di bagian bidan kematian sedikit. Kesimpulannya, bidan tidak menangani mayat.
`);
  set(`
# Bahasa | How New Languages Are Born
> When groups of people who speak different languages must cooperate, they frequently create a pidgin.|Saat kelompok orang yang berbeda bahasa harus bekerja bersama, mereka sering menciptakan pijin.
+ A pidgin has a small vocabulary and simple grammar; it is nobody's first language, and people employ it only for restricted purposes, such as trade.|Pijin punya kosakata sedikit dan tata bahasa sederhana; ia bukan bahasa pertama siapa pun, dan orang memakainya hanya untuk keperluan terbatas, misalnya berdagang.
> Something remarkable occurs when children grow up hearing a pidgin every day.|Sesuatu yang luar biasa terjadi saat anak-anak tumbuh mendengar pijin setiap hari.
+ They do not simply imitate it but contribute new words and regular grammar until it can express anything that people want to say.|Mereka tidak sekadar menirunya melainkan menyumbang kata baru dan tata bahasa yang teratur sampai pijin itu bisa mengungkapkan apa saja yang ingin dikatakan orang.
+ The result, which is called a creole, is as complete as any other language.|Hasilnya disebut kreol, dan kreol sama lengkapnya dengan bahasa lain.
> Tok Pisin, which originated as a pidgin, is now one of the official languages of Papua New Guinea, and it is used in newspapers, on the radio, and in parliament.|Tok Pisin, yang bermula sebagai pijin, sekarang menjadi salah satu bahasa resmi Papua Nugini, dan dipakai di koran, radio, dan parlemen.
> An example with signs instead of sounds comes from Nicaragua, where before the late 1970s deaf children lived at home and communicated with their families by means of only a few simple gestures.|Contoh dengan isyarat, bukan bunyi, datang dari Nikaragua, tempat anak-anak tuli sebelum akhir 1970-an tinggal di rumah dan berkomunikasi dengan keluarganya hanya lewat beberapa gerakan tangan sederhana.
+ Then the first large schools for them were established, and although the teachers had little success with Spanish words, on the playground and in the buses the children combined their gestures.|Lalu sekolah besar pertama untuk mereka didirikan, dan walaupun guru-gurunya kurang berhasil mengajarkan kata Spanyol, di halaman bermain dan di bus anak-anak itu menggabungkan gerakan tangan mereka.
+ The younger ones who arrived later made the signs more rapid and gave them consistent rules.|Anak-anak lebih muda yang datang belakangan membuat isyaratnya lebih cepat dan memberinya aturan yang jelas.
+ Within a few years a full language had emerged, and no adult had planned it.|Dalam beberapa tahun muncullah bahasa yang utuh, dan tidak ada orang dewasa yang merencanakannya.
~ vocabulary = kosakata
~ remarkable = luar biasa
~ express = mengungkapkan
~ gestures = gerak tangan
~ deaf = tuli
~ cooperate = bekerja sama
~ restricted = terbatas
~ imitate = meniru
~ originated = bermula
~ consistent = tetap, konsisten
~ emerged = muncul
? ide | What does the passage mainly discuss?
@ 1,4,5
= How simple languages can develop into complete ones
- Why children learn languages more slowly than adults
- The history of newspapers in Papua New Guinea
- How to become a successful international trader
! Alurnya: pijin yang sederhana, lalu anak-anak mengembangkannya menjadi kreol yang lengkap.
? rinci | Which of the following is true of a pidgin?
@ 2
= No one speaks it as a first language.
- It has more words than a creole.
- It is mainly used by children.
- It is the only language traders can speak.
! "It is nobody's first language." Kosakatanya justru sedikit.
? kata | The word "restricted" in the passage is closest in meaning to
@ 2
= limited
- secret
- friendly
- traditional
! "Restricted purposes" berarti keperluan yang terbatas, misalnya hanya untuk berdagang.
? rinci | What do children do to a pidgin?
@ 4
= They make it richer and more regular.
- They copy it without making any change.
- They stop using it when they start school.
- They replace it with their parents' language.
! Mereka menambah kata dan tata bahasa. Kalimat 5 membantah pilihan "copy".
? tujuan | Why does the author mention newspapers, radio, and parliament?
@ 6
= To show that Tok Pisin is used for serious purposes
- To explain why Tok Pisin is hard to learn
- To compare Tok Pisin with English and German
- To suggest that schools should teach pidgins
! Bahasa yang dulu hanya untuk keperluan terbatas kini dipakai di lembaga resmi. Contoh itu membuktikan kelengkapannya.
`);
  set(`
# Geologi | The Year Without a Summer
> In April 1815, Mount Tambora, on the Indonesian island of Sumbawa, erupted with greater violence than any other volcano in recorded history.|Pada April 1815 Gunung Tambora di Pulau Sumbawa, Indonesia, meletus lebih dahsyat daripada gunung api lain mana pun dalam sejarah tertulis.
+ Tens of thousands of people perished, many of them from hunger after ash destroyed their crops.|Puluhan ribu orang meninggal, banyak di antaranya karena kelaparan setelah abu menghancurkan tanaman pangan mereka.
> The effects reached far beyond Indonesia.|Dampaknya menjangkau jauh melampaui Indonesia.
+ Gas from the volcano ascended high into the atmosphere, spread around the world, and obstructed part of the Sun's light.|Gas dari gunung itu naik tinggi ke udara, menyebar ke seluruh dunia, dan menghalangi sebagian cahaya Matahari.
+ In 1816, snow fell in June in the northeastern United States, and crops failed across much of Europe.|Tahun 1816, salju turun pada bulan Juni di timur laut Amerika Serikat, dan panen gagal di sebagian besar Eropa.
> People at the time did not know the cause, and only in the twentieth century did scientists connect the cold summer with a volcano on the other side of the world.|Orang pada masa itu tidak tahu penyebabnya, dan baru pada abad kedua puluh para ilmuwan menghubungkan musim panas yang dingin itu dengan gunung api di sisi lain dunia.
> The abnormal weather left its mark in unexpected places, for in New England many farmers abandoned their land after the cold summer and migrated west to Ohio and Indiana.|Cuaca yang tidak wajar itu meninggalkan jejak di tempat tak terduga, sebab di New England banyak petani meninggalkan tanahnya setelah musim panas yang dingin itu dan pindah ke barat, ke Ohio dan Indiana.
+ At a lake in Switzerland, a group of young English writers, confined to the house by the rain, passed the time with ghost stories, and one of them, Mary Shelley, who was only eighteen, began to write Frankenstein.|Di tepi danau di Swiss, sekelompok penulis muda Inggris yang terkurung di rumah karena hujan mengisi waktu dengan cerita hantu, dan salah satunya, Mary Shelley, yang baru berusia delapan belas tahun, mulai menulis Frankenstein.
+ In Germany, food for horses became so expensive that an inventor may have been prompted to construct a machine with two wheels, which a person pushed with the feet and which was an ancestor of the bicycle.|Di Jerman pakan kuda menjadi begitu mahal sehingga seorang penemu mungkin terdorong membuat mesin beroda dua, yang didorong orang dengan kakinya dan yang menjadi nenek moyang sepeda.
~ erupt = meletus
~ ash = abu
~ crop = tanaman pangan, hasil panen
~ ancestor = nenek moyang
~ perished = tewas
~ ascended = naik
~ obstructed = menghalangi
~ abnormal = tidak wajar
~ abandoned = meninggalkan
~ confined = terkurung
? ide | What is the main idea of the passage?
@ 3,4,5
= One eruption affected weather around the world.
- Snow is common in the United States in June.
- Volcanoes are easier to predict than before.
- Indonesia has more volcanoes than Europe.
! "The effects reached far beyond Indonesia" lalu dijelaskan dampaknya ke cuaca dunia.
? rinci | According to the passage, what caused many deaths after the eruption?
@ 2
= A lack of food
- Very cold weather
- Dirty drinking water
- Diseases brought by ships from Europe
! "From hunger after ash destroyed their crops." "Hunger" sama dengan "a lack of food".
? hubung | How did the eruption make other countries colder?
@ 4
= Gas in the air reduced sunlight.
- Ash covered the ground like snow.
- Cold wind came from the volcano.
- The sea around Sumbawa froze.
! Gas gunung api "obstructed part of the Sun's light", jadi sinar matahari yang sampai ke Bumi berkurang.
? kata | The word "obstructed" in the passage is closest in meaning to
@ 4
= blocked
- reflected
- divided
- warmed
! "Obstructed part of the Sun's light" berarti menghalangi sebagian sinar matahari.
? simpul | What can be inferred about people in Europe in 1816?
@ 6
= They did not connect the cold weather with Tambora.
- They had read detailed reports about Tambora.
- They enjoyed a longer winter holiday that year.
- They moved to Indonesia to find food.
! "People at the time did not know the cause", dan hubungannya baru ditemukan pada abad ke-20.
`);
  set(`
# Pendidikan | The Power of Testing Yourself
> Ask students how they prepare for an examination, and most will say that they read their notes repeatedly, a method that feels effective because the material becomes familiar.|Tanyakan kepada pelajar bagaimana mereka bersiap untuk ujian, dan kebanyakan akan berkata bahwa mereka membaca catatannya berulang-ulang, cara yang terasa manjur karena bahannya menjadi akrab.
+ Unfortunately, recognizing a sentence is not equivalent to remembering it.|Sayangnya, mengenali sebuah kalimat tidak sama dengan mengingatnya.
> In an influential study from 2006, one group of students read a text four times, while another group read it once and then attempted three times to write down what they remembered.|Dalam sebuah penelitian terkenal tahun 2006, satu kelompok mahasiswa membaca teks empat kali, sedangkan kelompok lain membacanya sekali lalu tiga kali mencoba menuliskan yang mereka ingat.
+ Five minutes later, the first group performed marginally better; after one week, however, the second group remembered considerably more.|Lima menit kemudian kelompok pertama sedikit lebih baik; namun setelah satu minggu, kelompok kedua mengingat jauh lebih banyak.
> The effort of retrieving information from memory appears to reinforce that memory, and therefore a short quiz is not only a means of measuring learning but also a means of learning.|Usaha mengambil informasi dari ingatan tampaknya memperkuat ingatan itu, dan karena itu kuis pendek bukan hanya cara mengukur belajar melainkan juga cara belajar.
> The distribution of the work is important as well, for students who study for one hour on three different days generally remember more than those who study for three hours on one day.|Pembagian waktu belajarnya juga penting, sebab pelajar yang belajar satu jam pada tiga hari berbeda umumnya mengingat lebih banyak daripada yang belajar tiga jam dalam satu hari.
+ Between the sessions they forget a little, and the work of recovering the information makes it last.|Di antara sesinya mereka lupa sedikit, dan usaha menemukan kembali informasinya membuatnya bertahan.
+ Such methods feel slow and uncomfortable, and for this reason many learners distrust them.|Cara seperti ini terasa lambat dan tidak nyaman, dan karena itu banyak pelajar tidak mempercayainya.
+ A simple procedure is sufficient, namely to close the book, write down three important points, and look only afterward to see what was missing.|Langkah sederhana sudah cukup, yaitu menutup buku, menulis tiga hal penting, dan baru sesudahnya melihat apa yang terlewat.
~ familiar = akrab, dikenal
~ recognize = mengenali
~ effort = usaha
~ measure = mengukur
~ sessions = sesi
~ last = bertahan
~ equivalent = sama nilainya
~ marginally = sedikit
~ retrieving = mengambil kembali
~ reinforce = memperkuat
~ distribution = pembagian
~ sufficient = cukup
? ide | What is the main point of the passage?
@ 4,5
= Trying to recall information improves learning.
- Students should read each text exactly four times.
- Tests make students too nervous to learn.
- Taking good notes is the most important skill.
! Paragraf terakhir merangkumnya: mengeluarkan informasi dari ingatan membuat ingatan lebih kuat.
? hubung | Why does rereading feel effective?
@ 1
= The text becomes easy to recognize.
- The text becomes shorter each time.
- Students usually get a higher score a week later.
- Teachers tell students that it works.
! "Because the material becomes familiar." Terasa akrab, tetapi belum tentu diingat.
? rinci | What happened after one week?
@ 4
= The group that had tested itself did better.
- The group that had read four times did better.
- Both groups remembered the same amount.
- Neither group could remember anything at all.
! Kelompok kedua membaca sekali lalu menguji diri. Awas, hasil lima menit dan seminggu berlawanan.
? kata | The word "marginally" in the passage is closest in meaning to
@ 4
= slightly
- clearly
- usually
- surprisingly
! "Performed marginally better" berarti hasilnya hanya sedikit lebih baik.
? tujuan | Why does the author use the word "however" in the passage?
@ 4
= To show that the result changed over time
- To give another example of the same result
- To explain how the students were chosen
- To repeat the most important point in the text
! "However" menandai pertentangan: di awal kelompok pertama unggul, seminggu kemudian kelompok kedua.
`);
  set(`
# Biologi | The Longest Journey
> The Arctic tern weighs only about one hundred grams, yet it undertakes the longest migration of any animal.|Dara laut Arktik beratnya hanya sekitar seratus gram, tetapi melakukan migrasi terpanjang di antara semua hewan.
+ Every year it flies from its breeding grounds in the far north to the seas around Antarctica and back again.|Setiap tahun burung ini terbang dari tempat berkembang biaknya di utara jauh ke laut di sekitar Antarktika, lalu kembali lagi.
> For a long time, nobody could determine exactly how far the birds traveled, until researchers attached miniature devices, each lighter than a small coin, to the legs of several terns.|Lama sekali tidak ada yang bisa memastikan sejauh apa burung ini terbang, sampai para peneliti memasang alat mungil, masing-masing lebih ringan daripada koin kecil, di kaki beberapa dara laut.
+ The results indicated that some individuals covered more than seventy thousand kilometers in a year.|Hasilnya menunjukkan bahwa sebagian burung menempuh lebih dari tujuh puluh ribu kilometer dalam setahun.
> Surprisingly, the terns did not select the shortest route but followed an enormous S-shaped path across the Atlantic, which allowed them to use strong winds and save energy.|Anehnya, dara laut tidak memilih rute terpendek melainkan mengikuti jalur besar berbentuk huruf S melintasi Atlantik, yang memungkinkan mereka memanfaatkan angin kencang dan menghemat tenaga.
+ Because the birds spend summer at both ends of the planet, they probably experience more daylight than any other creature.|Karena melewati musim panas di kedua ujung planet, burung ini mungkin melihat siang lebih banyak daripada makhluk lain mana pun.
> The journey is repeated every year of a long life, for some terns have been found alive thirty years after they were marked as chicks, and in that time such a bird may have flown the equivalent of three trips to the Moon and back.|Perjalanan ini diulang setiap tahun sepanjang hidup yang panjang, sebab beberapa dara laut ditemukan masih hidup tiga puluh tahun setelah ditandai saat masih anak, dan dalam waktu itu seekor burung mungkin sudah terbang setara tiga kali pergi pulang ke Bulan.
+ The young birds learn the way rapidly, for one chick that was marked in the north of England reached Australia only about three months after its first flight.|Burung mudanya cepat menghafal jalan, sebab seekor anak burung yang ditandai di Inggris utara sampai di Australia hanya sekitar tiga bulan setelah terbang pertama kali.
+ At their nests the small birds are remarkably courageous, and they dive at foxes, polar bears, and people who approach too closely.|Di sarangnya burung kecil ini luar biasa berani, dan mereka menukik ke arah rubah, beruang kutub, dan orang yang mendekat terlalu dekat.
~ migration = perpindahan musiman
~ breeding ground = tempat berkembang biak
~ device = alat
~ route = rute
~ chick = anak burung
~ dive at = menukik ke arah
~ undertakes = menempuh
~ determine = memastikan
~ miniature = mungil
~ indicated = menunjukkan
~ equivalent = setara
~ courageous = berani
? ide | What does the passage mainly discuss?
@ 1,2,5
= The remarkable yearly trip of a small bird
- The dangers that birds face over the Atlantic
- How to attach devices to wild animals safely
- Why Antarctica is a good place for raising young birds
! Kalimat pertama memperkenalkan migrasinya, dan paragraf lain menjelaskan jarak serta rutenya.
? rinci | How did researchers learn the real distance?
@ 3,4
= By putting small devices on the birds
- By following the birds in airplanes
- By counting the birds in Antarctica
- By studying maps of winds over the Atlantic
! "Attached tiny devices ... to the legs of several terns", lalu hasilnya menunjukkan jaraknya.
? kata | The word "covered" in the passage is closest in meaning to
@ 4
= traveled
- hid
- protected
- counted
! "Cover" biasanya berarti menutupi, tetapi "cover a distance" berarti menempuh jarak.
? hubung | Why do the terns take a longer route?
@ 5
= The winds there help them use less energy.
- There is more food along the coast.
- They want to avoid the cold weather.
- They cannot find their way in a straight line.
! "Which allowed them to use strong winds and save energy." Di jalur yang lebih jauh ada angin kencang yang membantu, jadi tenaganya hemat.
? simpul | Why do terns probably see so much daylight?
@ 6
= They are always near the poles during the long summer days.
- They fly above the clouds.
- They stay awake during the whole of their long flight.
- They cross the Atlantic faster than other birds do.
! Musim panas di dekat kutub siangnya sangat panjang. Burung ini mengalaminya dua kali setahun.
`);
  set(`
# Geografi kota | Hot Cities
> On a summer evening, the center of a large city may be several degrees warmer than the villages around it, a difference that scientists call the urban heat island effect.|Pada malam musim panas, pusat kota besar bisa beberapa derajat lebih hangat daripada desa di sekitarnya, perbedaan yang oleh ilmuwan disebut efek pulau panas perkotaan.
> Several factors are responsible.|Ada beberapa faktor penyebabnya.
+ Dark materials such as asphalt absorb sunlight during the day and release it gradually as heat after sunset.|Bahan gelap seperti aspal menyerap sinar matahari di siang hari dan melepaskannya perlahan sebagai panas setelah matahari terbenam.
+ Tall buildings trap this heat and impede the wind, and in addition, cars and air conditioners generate heat of their own.|Gedung tinggi memerangkap panas ini dan menghambat angin, dan selain itu mobil dan pendingin ruangan menghasilkan panas sendiri.
+ Meanwhile, cities have fewer trees, which normally cool the air by releasing water from their leaves.|Sementara itu, kota punya lebih sedikit pohon, yang biasanya mendinginkan udara dengan melepaskan air dari daunnya.
> The problem is serious, since extreme heat can be fatal for elderly people; some solutions, however, are fairly simple.|Masalahnya serius, sebab panas yang ekstrem bisa mematikan bagi orang lanjut usia; namun beberapa jalan keluarnya cukup sederhana.
+ Cities can plant additional trees, paint roofs white so that they reflect sunlight, and preserve open spaces for wind to pass through.|Kota bisa menanam lebih banyak pohon, mengecat atap putih supaya memantulkan sinar matahari, dan menyisakan ruang terbuka agar angin bisa lewat.
+ The Colombian city of Medellin provides an example. Beginning in 2016, it planted thousands of trees and other vegetation along its principal roads and rivers, and unemployed people were trained as gardeners.|Kota Medellin di Kolombia memberi contoh. Mulai 2016 kota itu menanam ribuan pohon dan tumbuhan lain di sepanjang jalan dan sungai utamanya, dan orang yang menganggur dilatih menjadi tukang kebun.
+ Within a few years the air along these green corridors became approximately two degrees cooler.|Dalam beberapa tahun udara di sepanjang jalur hijau ini menjadi sekitar dua derajat lebih sejuk.
+ A city can also provide immediate assistance, for in some places libraries and schools remain open as cool rooms on the hottest days, and residents are asked to visit neighbors who live alone.|Sebuah kota juga bisa membantu saat itu juga, sebab di beberapa tempat perpustakaan dan sekolah tetap buka sebagai ruang sejuk pada hari terpanas, dan warga diminta menengok tetangga yang tinggal sendirian.
~ absorb = menyerap
~ release = melepaskan
~ trap = menjebak
~ reflect = memantulkan
~ trained = dilatih
~ solutions = penyelesaian
~ impede = menghambat
~ generate = menghasilkan
~ fatal = mematikan
~ preserve = mempertahankan
~ vegetation = tumbuhan
~ residents = warga
? rinci | What is the urban heat island effect?
@ 1
= A temperature difference between cities and nearby areas
- A warm island near a large city
- A period of hot weather that lasts several days
- An increase in the number of air conditioners in use
! Definisinya ada di kalimat 1, lalu diberi nama di kalimat 2.
? kecuali | Which of the following is NOT given as a cause of heat in cities?
@ 3,4,5
= White roofs
- Dark materials
- Tall buildings
- Air conditioners
! Atap putih adalah solusi karena memantulkan sinar matahari, bukan penyebab.
? kata | The word "impede" in the passage is closest in meaning to
@ 4
= slow down
- warm up
- measure
- follow
! "Impede the wind" berarti menghambat angin.
? hubung | How do trees normally lower the temperature?
@ 5
= They release water into the air.
- They absorb the heat of car engines.
- They reflect sunlight like a mirror.
- They stop warm wind from entering the city.
! "Which normally cool the air by releasing water from their leaves." Pohon melepaskan air dari daunnya, dan itu mendinginkan udara.
? tujuan | What is the purpose of the last paragraph?
@ 6,7
= To explain the importance of the problem and possible answers
- To argue that cities should stop growing
- To describe how the effect was first discovered
- To show that nothing can be done about the heat
! Paragraf terakhir menyebut bahayanya (serius) lalu solusinya. "Nothing can be done" bertentangan dengan "fairly simple".
`);
  set(`
# Arkeologi | A Clock Inside Dead Things
> How do archaeologists determine the age of an old bone or a piece of wood?|Bagaimana arkeolog mengetahui umur tulang tua atau sepotong kayu?
+ One method was developed in the late 1940s by the American chemist Willard Libby.|Satu metode dikembangkan pada akhir 1940-an oleh ahli kimia Amerika, Willard Libby.
> All living things absorb carbon, and a minute proportion of it is a radioactive form called carbon-14.|Semua makhluk hidup menyerap karbon, dan sebagian sangat kecil darinya adalah bentuk radioaktif bernama karbon-14.
+ When a plant or an animal dies, it ceases to absorb carbon, and the carbon-14 already inside it slowly disappears.|Saat tumbuhan atau hewan mati, ia berhenti menyerap karbon, dan karbon-14 yang sudah ada di dalamnya perlahan menghilang.
+ After about 5,700 years, only half of the original amount remains, and by measuring what is left, scientists can calculate when the plant or animal died.|Setelah sekitar 5.700 tahun hanya separuh jumlah semula yang tersisa, dan dengan mengukur sisanya, para ilmuwan bisa menghitung kapan tumbuhan atau hewan itu mati.
> The method has limitations, for it cannot date stone or metal, which were never alive, and it is unreliable for objects older than approximately fifty thousand years, because almost no carbon-14 is left in them.|Cara ini punya keterbatasan, sebab ia tidak bisa menentukan umur batu atau logam, yang tidak pernah hidup, dan tidak bisa diandalkan untuk benda yang lebih tua dari sekitar lima puluh ribu tahun, karena hampir tidak ada karbon-14 yang tersisa di dalamnya.
+ Nevertheless, it revolutionized archaeology.|Meski begitu, metode ini mengubah arkeologi.
> When two hikers discovered a body in the ice of the Alps in 1991, the police assumed that a climber had died there a few years earlier, but carbon-14 demonstrated that the man had lived more than five thousand years ago.|Ketika dua pendaki menemukan jasad di es Pegunungan Alpen pada 1991, polisi mengira seorang pendaki meninggal di sana beberapa tahun sebelumnya, tetapi karbon-14 membuktikan bahwa orang itu hidup lebih dari lima ribu tahun lalu.
+ To make such dates more precise, scientists compare them with the rings of very old trees, since each ring preserves the carbon of one particular year and the amount of carbon-14 in the air has not always been constant.|Supaya umur seperti itu lebih tepat, para ilmuwan membandingkannya dengan lingkaran pohon yang sangat tua, sebab setiap lingkaran menyimpan karbon dari satu tahun tertentu dan jumlah karbon-14 di udara tidak selalu tetap.
+ Libby received the Nobel Prize in 1960, and today a fragment no larger than a grain of rice is sufficient for a test.|Libby menerima Hadiah Nobel pada tahun 1960, dan sekarang potongan yang tidak lebih besar daripada sebutir beras sudah cukup untuk satu pengujian.
~ method = metode, cara
~ remain = tersisa
~ calculate = menghitung
~ limit = batas
~ hikers = pendaki
~ determine = menentukan
~ proportion = bagian
~ ceases = berhenti
~ unreliable = tidak bisa diandalkan
~ revolutionized = mengubah total
~ precise = tepat
~ fragment = pecahan kecil
? ide | What is the passage mainly about?
@ 1,2,5
= A way to find the age of ancient objects
- The life and work of Willard Libby
- Why some animals live longer than others
- How carbon is used to make metal tools
! Kalimat pertama berbentuk pertanyaan, dan seluruh bacaan menjawabnya.
? rinci | What happens to carbon-14 after a living thing dies?
@ 4
= Its amount gradually becomes smaller.
- It changes into stone.
- It continues to enter the body.
- It disappears completely within a few days.
! "Slowly disappears." "Gradually" berarti perlahan-lahan. Kata "completely within a few days" membuat pilihan itu salah.
? simpul | A piece of wood has half of its original carbon-14. About how old is it?
@ 5
= 5,700 years
- 2,850 years
- 11,400 years
- 50,000 years
! Setelah sekitar 5.700 tahun tersisa setengahnya. Jadi kayu yang tinggal setengah berumur sekitar 5.700 tahun.
? hubung | Why can't the method be used on metal?
@ 3,6
= Metal never took in carbon.
- Metal is too heavy to measure.
- Metal contains too much carbon-14.
- Metal is always older than fifty thousand years.
! "Stone or metal, which were never alive." Metode ini bergantung pada karbon yang diserap makhluk hidup.
? kata | The word "revolutionized" in the passage is closest in meaning to
@ 7
= completely changed
- carefully studied
- nearly ended
- clearly named
! "Revolutionize" berarti mengubah secara besar-besaran.
`);
  set(`
# Ekologi | Sea Otters and the Kelp Forest
> Off the west coast of North America, forests of kelp, a giant brown seaweed, rise from the ocean floor and shelter hundreds of species of fish and other animals.|Di lepas pantai barat Amerika Utara, hutan kelp, rumput laut cokelat raksasa, menjulang dari dasar laut dan menaungi ratusan jenis ikan dan hewan lain.
> In the eighteenth and nineteenth centuries, hunters killed almost all of the sea otters in this region for their thick fur, and no one anticipated the consequences.|Pada abad kedelapan belas dan kesembilan belas, pemburu membunuh hampir semua berang-berang laut di wilayah ini demi bulunya yang tebal, dan tidak ada yang menduga akibatnya.
+ Otters eat sea urchins, small round animals covered with spines, and urchins eat kelp.|Berang-berang memakan bulu babi, hewan bulat kecil berduri, dan bulu babi memakan kelp.
+ In the absence of otters, the urchins multiplied and consumed entire forests, leaving the ocean floor bare, and the fish that depended on the kelp disappeared as well.|Tanpa berang-berang, landak laut berkembang biak dan melahap seluruh hutan itu, sehingga dasar laut menjadi gundul, dan ikan yang bergantung pada kelp ikut lenyap.
> When laws finally protected the otters and their numbers grew, the kelp returned.|Ketika hukum akhirnya melindungi berang-berang dan jumlahnya bertambah, kelp kembali tumbuh.
+ Ecologists call an animal like the otter a keystone species, which means one whose influence is far greater than its numbers would suggest.|Ahli ekologi menyebut hewan seperti berang-berang spesies kunci, artinya spesies yang pengaruhnya jauh lebih besar daripada yang diduga dari jumlahnya.
> The return of the otters began with a surprise, for in 1911, when hunting was prohibited, perhaps two thousand were left in the entire Pacific, and people believed that none had survived in California.|Kembalinya berang-berang diawali kejutan, sebab pada 1911, ketika perburuan dilarang, mungkin tinggal dua ribu ekor di seluruh Pasifik, dan orang yakin tidak ada yang selamat di California.
+ Then, in 1938, a man who was testing a telescope at his residence near Monterey observed a group of them floating in the kelp.|Lalu pada tahun 1938 seorang lelaki yang sedang mencoba teleskop di rumahnya di dekat Monterey melihat sekawanan berang-berang mengapung di antara kelp.
+ All the otters of that coast today are descended from this small group.|Semua berang-berang di pantai itu sekarang berasal dari kawanan kecil ini.
+ An otter must consume about a quarter of its own weight every day, so even a few of them can keep the urchins under control.|Seekor berang-berang harus makan sekitar seperempat berat tubuhnya setiap hari, jadi beberapa ekor saja sudah bisa mengendalikan jumlah bulu babi.
~ seaweed = rumput laut
~ shelter = menaungi, melindungi
~ multiply = berkembang biak
~ bare = gundul, kosong
~ under control = terkendali
~ anticipated = menduga
~ consequences = akibat
~ absence = ketiadaan
~ consumed = melahap
~ prohibited = dilarang
~ descended = berketurunan
? ide | What is the main idea of the passage?
@ 4,5,6
= One species can control the health of a whole ecosystem.
- Hunting sea otters was an important business.
- Kelp grows faster than any other plant in the ocean.
- Sea urchins should be removed from the ocean floor.
! Seluruh cerita berang-berang menjadi contoh untuk definisi di kalimat terakhir: spesies kunci.
? hubung | What happened as a direct result of the loss of otters?
@ 4
= The number of urchins increased.
- The kelp became taller.
- The fish began to eat urchins.
- Hunters started to collect seaweed.
! Urutannya: berang-berang hilang, bulu babi bertambah, kelp habis, ikan hilang. Yang langsung adalah bulu babi bertambah.
? kata | The word "prohibited" in the passage is closest in meaning to
@ 7
= forbidden
- completed
- encouraged
- improved
! "When hunting was prohibited" berarti ketika perburuan dilarang.
? hubung | Why did the kelp return?
@ 3,5
= More otters ate the urchins again.
- People planted new kelp by hand.
- The fish moved to another region.
- The ocean became warmer after the hunting.
! Berang-berang dilindungi dan bertambah, lalu memakan bulu babi, sehingga kelp bisa tumbuh.
? simpul | According to the definition in the passage, which animal would be a keystone species?
@ 6
= A small group of animals that many others depend on
- The largest animal in an ocean
- The most common fish in a river
- An animal that people hunt for its fur or its meat
! Kuncinya: pengaruhnya jauh lebih besar daripada jumlahnya. Ukuran atau banyaknya bukan syarat.
`);
  set(`
# Sosiologi | The Bicycle and Freedom
> The bicycle that we know today, with two wheels of equal size and a chain, appeared in England in 1885.|Sepeda seperti yang kita kenal sekarang, dengan dua roda sama besar dan rantai, muncul di Inggris pada 1885.
+ Earlier models had an enormous front wheel, and falling from one could cause serious injury; the new design was therefore marketed as the "safety bicycle."|Model sebelumnya punya roda depan yang sangat besar, dan jatuh dari situ bisa menyebabkan cedera serius; karena itu rancangan baru ini dipasarkan sebagai "sepeda aman".
> Its social effects went well beyond transportation.|Dampak sosialnya jauh melampaui urusan transportasi.
+ Workers could now reside farther from their factories, and people in villages met and married partners from more distant places.|Pekerja sekarang bisa tinggal lebih jauh dari pabriknya, dan orang desa bertemu dan menikah dengan pasangan dari tempat yang lebih jauh.
+ For women, the change was particularly profound, since a woman with a bicycle could travel alone, without asking a husband or a brother to drive a carriage.|Bagi perempuan perubahannya terutama besar, sebab perempuan yang punya sepeda bisa bepergian sendiri, tanpa meminta suami atau saudara laki-lakinya mengemudikan kereta kuda.
+ Because long, heavy skirts were dangerous near a turning wheel, many women also adopted more practical clothing.|Karena rok panjang yang berat berbahaya di dekat roda yang berputar, banyak perempuan juga mulai memakai pakaian yang lebih praktis.
> In 1896, the American activist Susan B. Anthony declared that the bicycle had done more to emancipate women than anything else in the world.|Pada 1896, aktivis Amerika Susan B. Anthony berkata bahwa sepeda telah berbuat lebih banyak untuk membebaskan perempuan daripada hal lain di dunia.
> The new riders also transformed the roads, for American cyclists had a national club, and in the 1890s it demanded smooth streets, long before there were many cars to use them.|Para pengendara baru ini juga mengubah jalan, sebab pesepeda Amerika punya perkumpulan nasional, dan pada 1890-an perkumpulan itu menuntut jalan yang mulus, jauh sebelum ada banyak mobil yang memakainya.
+ The Wright brothers financed their first experiments in flight with the income from their bicycle shop in Ohio.|Wright bersaudara membiayai percobaan terbang pertamanya dengan uang dari toko sepedanya di Ohio.
+ Some doctors warned that cycling would give women an exhausted and unattractive "bicycle face," but the riders only laughed.|Beberapa dokter memperingatkan bahwa bersepeda akan memberi perempuan "wajah sepeda" yang lelah dan jelek, tetapi para pengendaranya hanya tertawa.
+ In some countries the machine still possesses this power, for where a school is far away, a girl who is given a bicycle is more likely to continue her education.|Di beberapa negara mesin ini masih punya kekuatan itu, sebab di tempat yang sekolahnya jauh, anak perempuan yang diberi sepeda lebih mungkin terus bersekolah.
~ equal = sama
~ injury = cedera
~ carriage = kereta kuda
~ smooth = mulus
~ warned = memperingatkan
~ marketed = dipasarkan
~ reside = tinggal
~ profound = sangat besar, mendalam
~ adopted = mulai memakai
~ emancipate = membebaskan
~ financed = membiayai
? ide | What does the passage mainly discuss?
@ 3,5,8
= How a machine changed society
- Why early bicycles were dangerous
- The life of Susan B. Anthony
- How to choose a safe bicycle for daily travel
! "Its social effects went well beyond transportation" adalah gagasan utamanya. Model lama hanya latar belakang.
? hubung | Why was the 1885 model called the "safety bicycle"?
@ 2
= It was less dangerous than older models.
- It was sold only to women.
- It could not go very fast.
- It was tested by the government of England.
! Model lama bisa menyebabkan cedera parah, "therefore" desain baru dijual sebagai sepeda aman.
? kata | The word "profound" in the passage is closest in meaning to
@ 5
= far-reaching
- gradual
- costly
- unfair
! "Particularly profound" berarti perubahannya sangat besar dan luas.
? hubung | According to the passage, why did women's clothing change?
@ 6
= Long skirts were unsafe on a bicycle.
- Heavy cloth became too expensive.
- Factories required a new uniform.
- Women wanted to look like famous activists.
! "Because long, heavy skirts were dangerous near a turning wheel." Rok panjang berbahaya di dekat roda yang berputar, jadi modelnya berubah.
? tujuan | Why does the author include the words of Susan B. Anthony?
@ 7
= To support the claim that bicycles gave women freedom
- To show that some people disliked bicycles
- To explain who designed the safety bicycle
- To give an example of a woman who was hurt by a bicycle
! Kutipan tokoh dipakai sebagai penguat pernyataan sebelumnya tentang kebebasan perempuan.
`);
  set(`
# Musik | Gamelan in Paris
> In 1889, millions of people visited a world fair in Paris, for which the Eiffel Tower had been constructed.|Tahun 1889, jutaan orang mengunjungi pekan raya dunia di Paris, yang untuk itulah Menara Eiffel dibangun.
+ Among the attractions was a small Javanese village, where musicians performed gamelan, an orchestra consisting mostly of bronze gongs and metal bars.|Salah satu daya tariknya adalah kampung Jawa kecil, tempat para musisi memainkan gamelan, orkes yang sebagian besar terdiri atas gong perunggu dan bilah logam.
> One of the visitors was Claude Debussy, a French composer in his twenties, who returned again and again to listen.|Salah satu pengunjungnya adalah Claude Debussy, komponis Prancis berusia dua puluhan, yang datang berkali-kali untuk mendengarkan.
+ European music of the period was constructed on chords that progress toward a clear conclusion.|Musik Eropa saat itu dibangun di atas akor yang bergerak menuju akhir yang jelas.
+ Gamelan was different, since multiple layers of melody moved at different speeds and seemed to float in a circle.|Gamelan berbeda, sebab banyak lapisan melodi bergerak dengan kecepatan berlainan dan seakan melayang berputar.
> Debussy never copied gamelan directly; nevertheless, many listeners hear its influence in piano pieces such as "Pagodes," composed in 1903.|Debussy tidak pernah meniru gamelan mentah-mentah; meskipun begitu, banyak pendengar menangkap pengaruhnya dalam karya piano seperti "Pagodes", yang digubah pada 1903.
+ In a letter, he once reminded a friend that Javanese music could express every nuance of meaning.|Dalam sepucuk surat, dia pernah mengingatkan seorang teman bahwa musik Jawa mampu mengungkapkan setiap nuansa makna.
> The sound was difficult to transfer to the piano, an instrument with fixed notes, but Debussy discovered his own methods.|Bunyinya sulit dipindahkan ke piano, alat musik yang nadanya tetap, tetapi Debussy menemukan caranya sendiri.
+ He employed scales of only five notes, let the low strings ring on like a great gong, and placed rapid, light figures high above a slow melody.|Ia memakai tangga nada yang hanya terdiri dari lima nada, membiarkan senar rendah terus bergaung seperti gong besar, dan menaruh nada-nada cepat dan ringan tinggi di atas melodi yang lambat.
+ In 1900, a second fair brought gamelan players to Paris, and he attended their performances again.|Pada tahun 1900 pameran kedua mendatangkan pemain gamelan ke Paris, dan ia pergi mendengarkan mereka lagi.
+ Thirteen years later he wrote that, in comparison with such drums and gongs, the music of Europe resembled the noise of a traveling circus.|Tiga belas tahun kemudian ia menulis bahwa, di samping gendang dan gong seperti itu, musik Eropa terdengar seperti kebisingan sirkus keliling.
~ attraction = daya tarik
~ composer = komponis
~ layer = lapisan
~ influence = pengaruh
~ scales = tangga nada
~ ring on = terus bergaung
~ consisting = terdiri
~ progress = bergerak maju
~ multiple = banyak
~ nuance = nuansa, beda halus
~ transfer = memindahkan
~ resembled = menyerupai
? ide | What is the passage mainly about?
@ 3,6,9
= How Javanese music influenced a French composer
- How the Eiffel Tower was built for a world fair
- The differences between bronze and other metals
- Why gamelan became more popular than the piano
! Menara Eiffel hanya latar. Tokoh dan pengaruh gamelan pada musiknya adalah intinya.
? rinci | According to the passage, how was gamelan different from European music?
@ 4,5
= Its melodies seemed to move in a circle.
- It was played much more loudly.
- It always moved toward a clear ending.
- It was performed by one musician at a time.
! Musik Eropa menuju akhir yang jelas, sedangkan gamelan "seemed to float in a circle". "Moved toward a clear ending" adalah ciri musik Eropa.
? simpul | What can be inferred from the fact that Debussy "returned again and again"?
@ 3
= He was deeply interested in the music.
- He worked at the world fair.
- He did not understand the first performance.
- He was teaching the Javanese musicians.
! Orang yang datang berkali-kali untuk mendengar berarti sangat tertarik.
? kata | The word "nuance" in the passage is closest in meaning to
@ 7
= slight difference
- hidden error
- common rule
- sudden change
! "Every nuance of meaning" berarti setiap perbedaan makna yang halus.
? rujuk | The word "its" in the phrase "hear its influence" in the passage refers to
@ 6
= gamelan's
- the piano's
- the world fair's
- the friend's
! Bagian awal kalimat itu membahas gamelan, yang tidak pernah ditiru mentah-mentah. Pengaruh gamelanlah yang terdengar.
`);
  set(`
# Ilmu kelautan | When Coral Turns White
> Coral reefs occupy less than one percent of the ocean floor, but approximately a quarter of all marine species depend on them.|Terumbu karang menutupi kurang dari satu persen dasar laut, tetapi sekitar seperempat dari semua spesies laut bergantung padanya.
> A coral may look like a plant or a rock, yet it is a colony of tiny animals.|Karang mungkin tampak seperti tumbuhan atau batu, padahal merupakan koloni hewan sangat kecil.
+ Inside their bodies live even smaller algae; these use sunlight to produce food, and they share most of it with the coral.|Di dalam tubuh mereka hidup alga yang lebih kecil lagi; alga ini memakai sinar matahari untuk membuat makanan, dan membagikan sebagian besarnya kepada karang.
+ They also give the coral its brilliant colors.|Alga juga memberi karang warna cerahnya.
> When the water becomes only one or two degrees warmer than usual for several weeks, this partnership ceases to function, and the coral expels the algae and turns white, a process known as bleaching.|Ketika air menjadi satu atau dua derajat saja lebih hangat daripada biasanya selama beberapa minggu, kerja sama ini berhenti, dan karang mengusir alganya lalu menjadi putih, proses yang disebut pemutihan.
+ A bleached coral is not dead, but it is starving; if the water cools in time, the algae can return, and if not, the coral dies.|Karang yang memutih belum mati, tetapi ia kelaparan; kalau air mendingin tepat waktu, alganya bisa kembali, dan kalau tidak, karangnya mati.
> Because oceans are warming, bleaching now occurs far more frequently than it did forty years ago.|Karena lautan menghangat, pemutihan kini terjadi jauh lebih sering daripada empat puluh tahun lalu.
> Scientists are seeking remedies. Some corals can tolerate warm water better than others, and their young are raised in tanks and subsequently transplanted to damaged reefs.|Para ilmuwan mencari jalan keluar. Sebagian karang lebih tahan air hangat daripada yang lain, dan anaknya dibesarkan di akuarium lalu dipindahkan ke terumbu yang rusak.
+ Near the Indonesian island of Sulawesi, workers have installed thousands of small steel frames on the sea floor and attached fragments of living coral to them.|Di dekat pulau Sulawesi di Indonesia, para pekerja menaruh ribuan rangka baja kecil di dasar laut dan memasang potongan karang hidup di atasnya.
+ After four years, these reefs were growing as rapidly as healthy ones nearby, but such work is slow and expensive, and most experts agree that it cannot preserve the reefs if the water continues to become warmer.|Setelah empat tahun terumbu ini tumbuh secepat terumbu sehat di dekatnya, tetapi pekerjaan seperti ini lambat dan mahal, dan kebanyakan ahli sepakat bahwa cara ini tidak bisa menyelamatkan terumbu kalau airnya terus menghangat.
~ species = spesies
~ colony = koloni
~ partnership = kerja sama
~ starve = kelaparan
~ reefs = terumbu
~ marine = (hewan) laut
~ ceases = berhenti
~ expels = mengusir keluar
~ remedies = jalan keluar, obat
~ tolerate = tahan terhadap
~ transplanted = dipindahkan
~ fragments = potongan
? rinci | According to the passage, what is a coral?
@ 2
= A group of very small animals
- A plant that needs sunlight
- A kind of colorful rock
- A home that fish and algae have built together
! "It is a colony of tiny animals." Tumbuhan dan batu hanya "look like", yaitu penampilannya.
? hubung | How do the algae help the coral?
@ 3
= They supply it with food.
- They keep the water cool.
- They protect it from hungry fish.
- They clean the sand from its surface every day.
! "Produce food, and they share most of it with the coral." Alga membuat makanan dan membagikan sebagian besarnya ke karang.
? kata | The word "expels" in the passage is closest in meaning to
@ 5
= forces out
- feeds
- hides
- changes
! "Expels the algae" berarti mengeluarkan alga dari tubuhnya.
? rinci | What is true about a coral that has just turned white?
@ 6
= It can still recover.
- It is already dead.
- It produces its own food.
- It has too many algae inside its body.
! "Not dead, but it is starving." Kalau air mendingin, alga bisa kembali, jadi masih bisa pulih.
? simpul | Why is the loss of coral reefs likely to be a serious problem?
@ 1
= Many sea animals would lose a place they need.
- The ocean floor would become much warmer.
- Sunlight could no longer enter the ocean.
- Algae would cover the beaches of many islands.
! Seperempat spesies laut bergantung pada karang. Kalau karangnya hilang, mereka ikut terancam.
`);
  set(`
# Ekonomi | The Tulip Story
> In the 1630s, people in the Netherlands paid extraordinary prices for tulips.|Pada 1630-an, orang di Belanda membayar harga luar biasa untuk tulip.
+ The most admired flowers had petals with flames of color, which nobody knew how to produce reliably, although we now know that a virus caused these patterns.|Bunga yang paling dikagumi punya kelopak dengan corak warna seperti lidah api, yang tidak ada orang tahu cara menghasilkannya dengan pasti, walaupun sekarang kita tahu bahwa virus penyebab corak itu.
> Since tulips spend most of the year underground, merchants bought and sold written promises to deliver bulbs at a later date.|Karena tulip hampir sepanjang tahun berada di dalam tanah, pedagang memperjualbelikan janji tertulis untuk menyerahkan umbinya kelak.
+ Prices climbed throughout the winter of 1636, until in February 1637 buyers at one sale refused to pay, and within days the market had collapsed.|Harga naik sepanjang musim dingin 1636, sampai pada Februari 1637 para pembeli di satu penjualan menolak membayar, dan dalam beberapa hari pasarnya runtuh.
> For many years, writers claimed that the crash ruined the entire country, but modern historians disagree.|Bertahun-tahun para penulis menyatakan bahwa kejatuhan itu menghancurkan seluruh negeri, tetapi sejarawan modern tidak setuju.
+ After examining old contracts, they established that the trade involved a fairly small number of wealthy people, and that few of them lost everything.|Setelah memeriksa kontrak-kontrak lama, mereka menemukan bahwa perdagangan itu melibatkan cukup sedikit orang kaya, dan hanya sedikit yang kehilangan segalanya.
+ The story survives mainly because it is a useful warning.|Kisah itu bertahan terutama karena menjadi peringatan yang berguna.
> The flower had come a long way, for tulips grow wild in the mountains of Central Asia, and the sultans in Istanbul had cherished them long before the first bulbs arrived in Dutch gardens around 1590.|Bunga itu datang dari jauh, sebab tulip tumbuh liar di pegunungan Asia Tengah, dan para sultan di Istanbul sudah menyayanginya jauh sebelum umbi pertama tiba di kebun Belanda sekitar 1590.
+ A tulip grown from a seed requires about seven years to flower, and a bulb generates only a few new bulbs each year, so that a beautiful variety could not be produced quickly, no matter how much was offered for it.|Tulip yang ditanam dari biji butuh sekitar tujuh tahun untuk berbunga, dan satu umbi hanya menghasilkan beberapa umbi baru setiap tahun, sehingga jenis yang indah tidak bisa dihasilkan dengan cepat, berapa pun harga yang ditawarkan.
+ The Dutch did not lose their affection for the flower, and today they sell billions of bulbs every year.|Orang Belanda tidak kehilangan cintanya pada bunga itu, dan sekarang mereka menjual miliaran umbi setiap tahun.
~ extraordinary = luar biasa
~ bulb = umbi
~ collapse = runtuh
~ claim = menyatakan
~ wild = liar
~ offered = ditawarkan
~ merchants = pedagang
~ claimed = menyatakan
~ established = memastikan
~ cherished = menyayangi
~ generates = menghasilkan
~ affection = rasa sayang
? ide | What is the main purpose of the passage?
@ 5,6
= To compare a famous story with what historians found
- To explain how to grow colorful tulips
- To warn readers not to buy flowers in winter
- To describe daily life in the Netherlands today
! Bacaan menceritakan kisah populernya, lalu mengoreksinya: "Modern historians disagree."
? hubung | What caused the patterns on the most admired tulips?
@ 2
= A virus
- Cold winters
- A secret method
- A special kind of soil
! "A virus caused these patterns." Dulu tidak ada yang tahu, jadi bukan metode rahasia.
? kata | The word "cherished" in the passage is closest in meaning to
@ 8
= loved
- discovered
- painted
- exchanged
! "The sultans in Istanbul had cherished them" berarti para sultan sudah menyayangi bunga itu.
? rinci | What did modern historians learn from old contracts?
@ 6
= Not many people took part in the trade.
- Most Dutch families lost their homes.
- The prices of tulips never increased.
- The government had bought most of the bulbs.
! "A fairly small number of wealthy people", dan hanya sedikit yang kehilangan segalanya.
? simpul | What does the author suggest about the old version of the story?
@ 5,7
= It is exaggerated but still popular.
- It was written by the tulip traders.
- It is supported by new evidence.
- It has been forgotten by almost everyone.
! Sejarawan membantahnya, tetapi "the story survives". Jadi dilebih-lebihkan, namun tetap terkenal.
`);
  set(`
# Pertanian | The Seed Bank in the Ice
> On a frozen Norwegian island approximately 1,300 kilometers from the North Pole, a concrete door leads into a mountain, and behind it lies the Svalbard Global Seed Vault, which opened in 2008.|Di sebuah pulau beku milik Norwegia sekitar 1.300 kilometer dari Kutub Utara, sebuah pintu beton menuju ke dalam gunung, dan di baliknya terdapat Gudang Benih Global Svalbard, yang dibuka pada 2008.
+ Its purpose is to protect the seeds of the world's food plants.|Tujuannya melindungi benih tanaman pangan dunia.
> Almost every country maintains its own collection of seeds, but since such collections can be destroyed by war, flood, or simple lack of money, Svalbard preserves copies.|Hampir setiap negara punya koleksi benih sendiri, tetapi karena koleksi seperti itu bisa musnah akibat perang, banjir, atau sekadar kekurangan uang, Svalbard menyimpan salinannya.
+ The location was selected with care, for the ground stays frozen all year, so the seeds would remain cold for a long time even if the electricity failed.|Lokasinya dipilih dengan cermat, sebab tanahnya beku sepanjang tahun, jadi benih akan tetap dingin untuk waktu lama meskipun listriknya mati.
> The vault proved its value sooner than expected.|Gudang ini membuktikan nilainya lebih cepat dari perkiraan.
+ In 2015, scientists who had been compelled by war to abandon their center in Syria requested some of their seeds back.|Tahun 2015, para ilmuwan yang terpaksa meninggalkan pusat penelitiannya di Suriah karena perang meminta kembali sebagian benihnya.
+ They planted them in Lebanon and Morocco, and subsequently returned fresh copies to the ice.|Mereka menanamnya di Lebanon dan Maroko, lalu mengembalikan salinan baru ke dalam es.
> The idea of guarding seeds is not new, for in the 1920s and 1930s the Russian scientist Nikolai Vavilov gathered seeds on five continents and established a great seed bank in Leningrad.|Gagasan menjaga benih bukan hal baru, sebab pada 1920-an dan 1930-an ilmuwan Rusia Nikolai Vavilov mengumpulkan benih di lima benua dan mendirikan bank benih besar di Leningrad.
+ During the Second World War the city was surrounded for almost nine hundred days, and hundreds of thousands of people starved.|Selama Perang Dunia Kedua kota itu dikepung hampir sembilan ratus hari, dan ratusan ribu orang kelaparan.
+ The employees of the bank sat among tons of rice, corn, and wheat, and several died of hunger, but they did not consume the collection.|Para pekerja bank itu duduk di antara berton-ton padi, jagung, dan gandum, dan beberapa mati kelaparan, tetapi mereka tidak memakan koleksinya.
+ A forgotten variety of rice may possess the quality that farmers will need when a new disease appears.|Jenis padi yang terlupakan mungkin menyimpan sifat yang dibutuhkan petani saat penyakit baru muncul.
~ vault = gudang penyimpanan yang kuat
~ seed = benih
~ flood = banjir
~ location = lokasi
~ surrounded = dikepung
~ starved = kelaparan
~ maintains = memelihara
~ preserves = menyimpan
~ compelled = dipaksa
~ abandon = meninggalkan
~ subsequently = kemudian
~ consume = memakan
? ide | What does the passage mainly describe?
@ 2,3
= A place that keeps food plants safe for the future
- A farm that grows plants near the North Pole
- A war that destroyed the food of many countries
- A new kind of seed that can grow in ice
! "Its purpose is to protect the seeds of the world's food plants." Benihnya disimpan, bukan ditanam, di sana.
? hubung | Why is the frozen ground an advantage?
@ 4
= It would keep the seeds cold without electricity.
- It makes the seeds grow faster.
- It stops people from visiting the island.
- It makes the mountain easier for workers to dig into.
! "The seeds would remain cold for a long time even if the electricity failed." Walaupun listrik mati, benihnya tetap dingin lama karena tanahnya beku.
? kata | The word "compelled" in the passage is closest in meaning to
@ 6
= forced
- invited
- permitted
- advised
! "Compelled by war to abandon their center" berarti dipaksa perang untuk meninggalkan pusatnya.
? tujuan | Why does the author mention Syria?
@ 5,6
= To give an example of the vault being useful
- To show where most seeds come from
- To explain why the vault was built in 2008
- To describe the best place for growing food plants
! Kalimat sebelumnya: "proved its value sooner than expected". Cerita Suriah adalah buktinya.
? rujuk | The word "them" in the phrase "They planted them" in the passage refers to
@ 6,7
= the seeds
- the scientists
- the countries
- the copies in the ice
! Yang ditanam di Lebanon dan Maroko adalah benih yang diminta kembali.
`);
  set(`
# Biologi | The Toughest Animal
> Tardigrades, sometimes called water bears, are animals with eight legs and a body generally less than one millimeter long, and they inhabit almost every wet place, from ocean mud to the moss on a garden wall.|Tardigrada, kadang disebut beruang air, adalah hewan berkaki delapan dengan tubuh yang umumnya kurang dari satu milimeter, dan mereka menghuni hampir semua tempat basah, dari lumpur laut sampai lumut di tembok kebun.
> What makes them famous is their ability to survive conditions that would kill nearly any other animal.|Yang membuatnya terkenal adalah kemampuannya bertahan dalam kondisi yang akan membunuh hampir semua hewan lain.
+ When its surroundings dry out, a tardigrade pulls in its legs, loses almost all of its water, and becomes a tiny dry ball.|Saat lingkungannya mengering, tardigrada menarik kakinya, kehilangan hampir semua airnya, dan menjadi bola kering yang sangat kecil.
+ In this state, its bodily activity declines to virtually zero.|Dalam keadaan ini, kegiatan tubuhnya turun hampir ke nol.
+ It can endure for years, and a single drop of water may restore it to life within hours.|Ia bisa menunggu bertahun-tahun, dan setetes air bisa menghidupkannya kembali dalam hitungan jam.
> In 2007, European researchers sent dried tardigrades into space and exposed them to the vacuum outside the spacecraft, and many were still alive when they returned.|Pada 2007 peneliti Eropa mengirim tardigrada kering ke antariksa dan membiarkannya terkena ruang hampa di luar pesawat, dan banyak yang masih hidup ketika kembali.
+ Researchers hope that an understanding of this ability will eventually permit vaccines to be stored without refrigerators.|Para peneliti berharap memahami kemampuan ini suatu hari memungkinkan vaksin disimpan tanpa lemari pendingin.
> How do they accomplish this?|Bagaimana mereka melakukannya?
+ As it dries, the animal fills its cells with substances that hold everything in place, almost like glass, and in addition, it has a protein that surrounds its DNA and protects it from radiation.|Ketika mengering, hewan ini mengisi selnya dengan zat yang menahan semuanya di tempatnya, hampir seperti kaca, dan selain itu ia punya protein yang membungkus DNA-nya dan melindunginya dari radiasi.
+ When Japanese scientists introduced this protein into human cells in a laboratory, the cells suffered considerably less damage from X-rays.|Saat ilmuwan Jepang memasukkan protein ini ke sel manusia di laboratorium, sel itu jelas lebih sedikit rusak oleh sinar X.
+ A tardigrade is not impossible to kill, however. While it is wet and active, hot water is dangerous to it, and most species survive for only a few months.|Namun tardigrada bukan mustahil dibunuh. Ketika basah dan aktif, air panas berbahaya baginya, dan kebanyakan jenis hanya hidup beberapa bulan.
+ Its strength lies in its ability to stop and wait.|Kekuatannya terletak pada kemampuannya berhenti dan menunggu.
~ moss = lumut
~ survive = bertahan hidup
~ expose = memaparkan
~ vacuum = ruang hampa
~ damage = kerusakan
~ inhabit = menghuni
~ virtually = hampir
~ endure = bertahan
~ restore = mengembalikan
~ eventually = akhirnya
~ accomplish = melakukan
? ide | What is the passage mainly about?
@ 2,5,6
= An animal that can survive extreme conditions
- The history of animals in space
- How small animals find food in ocean mud
- Why vaccines must be kept cold
! "Their ability to survive conditions that would kill nearly any other animal" adalah pokok bahasannya.
? rinci | What does a tardigrade do when its environment becomes dry?
@ 3
= It loses water and turns into a ball.
- It moves to a wetter place.
- It lays eggs under the moss.
- It drinks as much water as it can.
! "Pulls in its legs, loses almost all of its water, and becomes a tiny dry ball." Hewan ini kehilangan hampir semua airnya lalu mengerut menjadi bola kecil.
? rujuk | The phrase "this state" in the passage refers to
@ 3,4
= being a dry ball
- living in wet places
- being in space
- having eight legs
! "In this state" menunjuk keadaan yang baru dijelaskan di kalimat sebelumnya: menjadi bola kering.
? kata | The word "exposed" in the passage is closest in meaning to
@ 6
= left without protection
- carefully hidden
- quickly returned
- taught
! "Exposed them to the vacuum" berarti membiarkannya terkena ruang hampa tanpa pelindung.
? simpul | Why might tardigrades be useful for medicine?
@ 7
= They may show how to keep things safe in a dry form.
- They can be used to clean hospital equipment.
- They carry vaccines from one person to another.
- They can live inside a refrigerator for many years.
! Tardigrada bertahan dalam keadaan kering tanpa pendingin. Kalau caranya ditiru, vaksin mungkin bisa disimpan kering juga.
`);

  return { parts, tests, parse, part, set, notes, more };
})();

if (typeof module !== "undefined") module.exports = READING;
