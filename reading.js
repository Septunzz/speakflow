/* Soal reading bergaya TOEFL. Bacaan dan soalnya ditulis sendiri untuk SpeakFlow, bukan soal resmi ETS.
   Di sini isinya latihan harian: 30 bacaan akademik, sekitar 200 kata dengan 5 soal. 30 bacaan sepanjang ITP ada di reading-itp.js, dan paket simulasinya di folder itp.
   Format:  # Bidang | Judul                          awal satu bacaan
            > Kalimat.|Artinya.                       paragraf baru
            + Kalimat.|Artinya.                       kalimat lanjutan di paragraf yang sama
            ~ kata = arti                             kata penting, bisa ditekan di bacaan
            ? jenis | Pertanyaan                      lalu "@ nomor kalimat bukti", "= benar", tiga "- pengecoh", "! pembahasan"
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
      if (c === "@") q.at = rest.split(",").map((x) => +x - 1);
      else if (c === "=") q.right = rest; else if (c === "-") q.wrong.push(rest); else if (c === "!") q.why = rest;
    });
    groups.forEach((x) => x.qs.filter((y) => y.type === "letak").forEach((y) => {
      y.spots = {};
      const head = (n) => { const w = x.lines[n - 1].en.split(" "), text = `"${w.slice(0, 6).join(" ").replace(/[,;:.]$/, "")}${w.length > 6 ? " ..." : ""}"`; y.spots[text] = n - 1; return text; };
      y.right = head(+y.right); y.wrong = y.wrong.map((n) => head(+n));
    }));
    return groups;
  }
  const part = (id, title, about) => parts.push({ id, title, about, sets: [] });
  const set = (text) => { const p = parts[parts.length - 1]; const id = `${p.id}${p.sets.length + 1}`; p.sets.push({ id, groups: parse(id, p.id, text) }); };

  // ======================= BACAAN AKADEMIK (iBT 2026: Read an Academic Passage, ITP: Reading Comprehension) =======================
  part("akademik", "Bacaan akademik", "Satu bacaan sekitar 200 kata tentang sains, sejarah, atau seni, dengan lima soal. Lebih ringan daripada bacaan ITP, jadi cocok untuk pemanasan.");
  set(`
# Biologi | Camels in the Desert
> Camels live in some of the driest places on Earth.|Unta hidup di beberapa tempat paling kering di Bumi.
+ Many people believe that a camel stores water in its hump, but this is not true.|Banyak orang percaya unta menyimpan air di punuknya, tetapi itu tidak benar.
+ The hump is made of fat.|Punuk itu terbuat dari lemak.
+ When food is hard to find, the camel uses this fat for energy, and the hump becomes smaller.|Saat makanan sulit ditemukan, unta memakai lemak ini sebagai energi, dan punuknya mengecil.
> Camels save water in other ways.|Unta menghemat air dengan cara lain.
+ They sweat very little, even when the weather is extremely hot.|Mereka sangat sedikit berkeringat, bahkan saat cuaca sangat panas.
+ They can also lose a lot of water without becoming sick.|Mereka juga bisa kehilangan banyak air tanpa jatuh sakit.
+ When they finally find water, they may drink more than 100 liters in about fifteen minutes.|Saat akhirnya menemukan air, mereka bisa minum lebih dari 100 liter dalam sekitar lima belas menit.
> The rest of the camel's body is also made for the desert.|Bagian lain tubuh unta juga cocok untuk gurun.
+ Its eyes have two rows of long lashes, and its nose can close when the wind blows sand.|Matanya punya dua baris bulu mata panjang, dan hidungnya bisa menutup saat angin meniup pasir.
+ Its feet are wide and soft, so it does not sink into the ground.|Kakinya lebar dan lunak, jadi ia tidak terbenam ke tanah.
+ At night the camel lets its body become cool, and during the day it warms up slowly.|Pada malam hari unta membiarkan tubuhnya menjadi dingin, dan pada siang hari tubuhnya menghangat perlahan.
+ A horse would be in danger after two or three days without water in the same heat.|Seekor kuda akan terancam sesudah dua atau tiga hari tanpa air dalam panas yang sama.
+ A camel can walk for more than a week, and it can still carry a person or a heavy load.|Unta bisa berjalan lebih dari seminggu, dan masih sanggup membawa orang atau beban berat.
~ hump = punuk
~ store = menyimpan
~ fat = lemak
~ sweat = berkeringat
~ sink = terbenam
~ load = beban
? ide | What is the passage mainly about?
@ 1,5
= How camels survive in dry places.
- Why people keep camels as farm animals.
- The kinds of food that camels like to eat.
- How to find water in the desert.
! Paragraf 1 membahas punuk, paragraf 2 membahas cara menghemat air. Keduanya tentang cara unta bertahan hidup. Pilihan lain tidak dibahas.
? rinci | What is inside a camel's hump?
@ 3
= Fat
- Water
- Blood
- Milk
! "The hump is made of fat." Jebakannya "water": itu justru anggapan yang disebut tidak benar.
? kata | The word "extremely" in the passage is closest in meaning to
@ 6
= very
- rarely
- quickly
- usually
! "Extremely hot" berarti sangat panas, jadi sama dengan "very".
? rujuk | The word "they" in the phrase "they may drink" refers to
@ 8
= camels
- liters
- people
- minutes
! Yang menemukan air dan minum adalah unta. Kata ganti "they" menunjuk benda jamak yang sedang dibicarakan sebelumnya.
? simpul | What can be inferred about a camel with a small hump?
@ 4
= It has not eaten enough for some time.
- It has just drunk a large amount of water.
- It is still very young.
- It lives in a cold place.
! Lemak dipakai saat makanan sulit, lalu punuknya mengecil. Jadi punuk kecil menandakan unta itu kurang makan. Ini tidak ditulis langsung, harus disimpulkan.
`);
  set(`
# Ilmu bumi | Why the Sea Is Salty
> Rivers carry fresh water to the sea, so why is the sea salty?|Sungai membawa air tawar ke laut, jadi mengapa laut asin?
+ The answer begins with rain.|Jawabannya bermula dari hujan.
+ Rain is slightly acidic, and it slowly breaks down rocks on land.|Air hujan sedikit asam, dan perlahan mengikis batuan di darat.
+ Tiny amounts of salt from these rocks enter the rivers and travel to the sea.|Sedikit garam dari batuan ini masuk ke sungai dan terbawa ke laut.
> River water does not taste salty because the amount of salt is very small.|Air sungai tidak terasa asin karena jumlah garamnya sangat sedikit.
+ In the sea, however, the salt stays.|Namun di laut, garamnya tetap tinggal.
+ The sun heats the water, and some of it rises into the air, but the salt is left behind.|Matahari memanaskan air, dan sebagian naik ke udara, tetapi garamnya tertinggal.
+ This process has continued for millions of years, so the sea has become much saltier than any river.|Proses ini telah berlangsung jutaan tahun, sehingga laut menjadi jauh lebih asin daripada sungai mana pun.
> Some salt also comes from the ocean floor.|Sebagian garam juga berasal dari dasar laut.
+ In certain places, sea water goes down through cracks in the rock, becomes very hot, and comes out again with minerals in it.|Di tempat tertentu, air laut turun lewat retakan batuan, menjadi sangat panas, lalu keluar lagi membawa mineral.
> Not every sea is equally salty.|Tidak semua laut sama asinnya.
+ The Baltic Sea gets water from many rivers and much rain, so its water has little salt.|Laut Baltik mendapat air dari banyak sungai dan banyak hujan, jadi airnya mengandung sedikit garam.
+ The Dead Sea, which is really a lake, has no way out for its water.|Laut Mati, yang sebenarnya danau, tidak punya jalan keluar bagi airnya.
+ In the hot, dry air the water disappears quickly, and the salt becomes stronger.|Di udara yang panas dan kering airnya cepat hilang, dan garamnya makin pekat.
+ Today it is almost ten times as salty as the ocean, and people float on it without trying.|Sekarang asinnya hampir sepuluh kali samudra, dan orang mengapung di atasnya tanpa berusaha.
~ fresh water = air tawar
~ break down = mengikis, mengurai
~ tiny = sangat kecil
~ left behind = tertinggal
~ cracks = retakan
~ float = mengapung
? ide | What question does the passage answer?
@ 1
= Where the salt in the sea comes from.
- How people take salt from the sea.
- Why sea water is dangerous to drink.
- Where the longest rivers begin.
! Pertanyaannya ada di kalimat pertama: mengapa laut asin. Sisa bacaan menjelaskan asal garamnya.
? rinci | According to the passage, what does rain do to rocks?
@ 3
= It slowly breaks them down.
- It makes them harder.
- It covers them with salt from the sea.
- It moves them all the way to the sea.
! "It slowly breaks down rocks on land." Yang terbawa ke laut adalah garamnya, bukan batunya.
? kata | The word "tiny" in the passage is closest in meaning to
@ 4
= very small
- very old
- dangerous
- different
! "Tiny amounts" berarti jumlah yang sangat kecil. Paragraf 2 mengulanginya: "the amount of salt is very small".
? rujuk | The word "it" in "some of it rises into the air" refers to
@ 7
= the water
- the sun
- the salt
- the river
! Yang dipanaskan lalu naik ke udara adalah air. Garamnya justru tertinggal.
? hubung | Why does river water not taste salty?
@ 5
= It contains too little salt.
- It is colder than sea water.
- It moves too fast to break down any rocks.
- It comes from deep under the ground.
! Kata "because" menandai alasannya: "the amount of salt is very small".
`);
  set(`
# Sejarah | The Invention of Paper
> Before paper, people wrote on many different materials.|Sebelum ada kertas, orang menulis di banyak bahan yang berbeda.
+ The Egyptians used a plant called papyrus, and the Chinese wrote on bamboo and silk.|Orang Mesir memakai tanaman bernama papirus, dan orang Tiongkok menulis di bambu dan sutra.
+ Bamboo was heavy, and silk was expensive.|Bambu berat, dan sutra mahal.
> Around the year 105, a Chinese official named Cai Lun presented a better way to make paper.|Sekitar tahun 105, pejabat Tiongkok bernama Cai Lun memperkenalkan cara yang lebih baik untuk membuat kertas.
+ He used cheap materials such as tree bark, old cloth, and fishing nets.|Dia memakai bahan murah seperti kulit kayu, kain bekas, dan jaring ikan.
+ Workers mixed them with water, spread the mixture on a screen, and let it dry.|Para pekerja mencampurnya dengan air, meratakan campuran itu di atas saringan, lalu membiarkannya kering.
+ The new paper was light and easy to carry.|Kertas baru itu ringan dan mudah dibawa.
+ It took more than a thousand years for this skill to reach most of Europe.|Butuh lebih dari seribu tahun sampai keterampilan ini mencapai sebagian besar Eropa.
> The secret moved slowly along the trade roads to the west.|Rahasia itu bergerak pelan di sepanjang jalan dagang ke barat.
+ In the eighth century, paper was made in Samarkand, and soon after that in Baghdad, where there was a whole street of shops for paper and books.|Pada abad kedelapan kertas dibuat di Samarkand, dan segera sesudah itu di Baghdad, tempat ada satu jalan penuh toko kertas dan buku.
+ The first paper mills in Spain and Italy used water power and old linen clothes.|Pabrik kertas pertama di Spanyol dan Italia memakai tenaga air dan pakaian linen bekas.
+ Some rulers did not trust the new material, and one emperor ordered that important documents must be written on animal skin.|Beberapa penguasa tidak percaya pada bahan baru itu, dan seorang kaisar memerintahkan dokumen penting harus ditulis di kulit hewan.
+ Paper won in the end because it was cheap.|Akhirnya kertas menang karena murah.
+ Wood became the usual material only in the nineteenth century, when there were not enough old clothes for all the newspapers.|Kayu baru menjadi bahan yang biasa pada abad kesembilan belas, saat pakaian bekas tidak cukup untuk semua koran.
~ silk = sutra
~ official = pejabat
~ bark = kulit kayu
~ screen = saringan
~ mills = pabrik
~ rulers = penguasa
? ide | What is the main topic of the passage?
@ 4
= How a better writing material was developed.
- The life of a famous Chinese writer.
- Why the Egyptians stopped using papyrus.
- How silk was made in ancient China.
! Seluruh bacaan bergerak dari bahan tulis lama ke kertas yang lebih baik. Cai Lun hanya tokohnya, dan dia pejabat, bukan penulis.
? rinci | What problem did silk have as a writing material?
@ 3
= It cost a lot.
- It was too heavy to carry.
- It was difficult to find in China.
- It broke when it became wet.
! "Silk was expensive." Yang berat adalah bambu. Soal seperti ini sering menukar dua benda yang disebut berdekatan.
? kecuali | All of the following were used in the new paper EXCEPT
@ 5
= bamboo
- old cloth
- tree bark
- fishing nets
! Soal EXCEPT mencari yang TIDAK disebut. Bambu adalah bahan tulis lama, bukan bahan kertas baru di bacaan ini.
? rujuk | The word "them" in the passage refers to
@ 5,6
= the cheap materials
- the workers
- the fishermen
- the screens
! Yang dicampur dengan air adalah bahan-bahan murah di kalimat sebelumnya.
? simpul | What does the passage suggest about Europe?
@ 8
= It learned to make this paper long after China did.
- It invented paper at the same time as China.
- It used only bamboo for writing.
- It sold cheap paper to China for a thousand years.
! "More than a thousand years ... to reach most of Europe" berarti Eropa jauh terlambat dibanding Tiongkok.
`);
  set(`
# Biologi | The Clever Octopus
> The octopus is one of the most unusual animals in the sea.|Gurita adalah salah satu hewan paling tidak biasa di laut.
+ It has three hearts, blue blood, and eight arms.|Gurita punya tiga jantung, darah biru, dan delapan lengan.
+ It has no bones, so even a large octopus can move through a very small hole.|Gurita tidak bertulang, jadi gurita besar pun bisa melewati lubang yang sangat kecil.
> Scientists are especially interested in how octopuses think.|Para ilmuwan terutama tertarik pada cara gurita berpikir.
+ In laboratories, they have learned to open jars to get food.|Di laboratorium, mereka belajar membuka stoples untuk mendapat makanan.
+ Some have even escaped from their tanks at night.|Sebagian bahkan pernah kabur dari akuariumnya pada malam hari.
+ Most of an octopus's nerve cells are not in its head but in its arms.|Sebagian besar sel saraf gurita tidak berada di kepala, melainkan di lengannya.
+ As a result, each arm can taste, touch, and even react without waiting for the brain.|Akibatnya, setiap lengan bisa mengecap, meraba, bahkan bereaksi tanpa menunggu otak.
> The skin of an octopus is just as surprising.|Kulit gurita sama mengejutkannya.
+ It contains thousands of tiny bags of color that open and close in less than a second.|Kulitnya berisi ribuan kantong warna mungil yang membuka dan menutup dalam waktu kurang dari sedetik.
+ With their help, the animal can look like sand, a rock, or a plant.|Dengan bantuannya, hewan ini bisa tampak seperti pasir, batu, atau tumbuhan.
+ If an enemy still finds it, the octopus sends out a cloud of black ink and swims away.|Kalau musuh tetap menemukannya, gurita menyemburkan awan tinta hitam lalu berenang pergi.
> The life of an octopus is short.|Hidup gurita itu singkat.
+ Most kinds live for only one or two years.|Kebanyakan jenis hanya hidup satu atau dua tahun.
+ A mother guards her eggs for weeks or months without eating, and she dies soon after the young ones come out.|Induknya menjaga telurnya berminggu-minggu atau berbulan-bulan tanpa makan, dan mati tidak lama sesudah anak-anaknya keluar.
~ jar = stoples
~ escape = kabur
~ nerve cell = sel saraf
~ react = bereaksi
~ ink = tinta
~ guards = menjaga
? ide | What would be the best title for the passage?
@ 1,4
= The Unusual Body and Mind of the Octopus
- How to Take Care of an Octopus
- Dangerous Animals That Live in the Deep Sea
- Why Octopuses Have Blue Blood
! Paragraf 1 tentang tubuhnya, paragraf 2 tentang cara berpikirnya. Judul yang baik mencakup keduanya. Darah biru hanya satu rincian.
? hubung | Why can a large octopus go through a small hole?
@ 3
= It has no bones.
- It has eight long arms.
- It has three hearts.
- It can make the hole larger with its arms.
! "It has no bones, so ..." Kata "so" menghubungkan sebab dan akibat.
? rinci | What have octopuses learned to do in laboratories?
@ 5
= Open containers
- Use tools to build homes
- Recognize human voices
- Count small objects
! "Open jars" sama dengan "open containers". Jawaban TOEFL sering memakai kata lain dengan arti yang sama.
? kata | The word "react" in the passage is closest in meaning to
@ 8
= respond
- grow
- rest
- hide
! "React" berarti bereaksi atau menanggapi, sama dengan "respond".
? simpul | What can be inferred about an octopus's arms?
@ 7,8
= They can act partly on their own.
- They are stronger than human arms.
- They stop working when it is dark.
- They need the brain for every small movement.
! Lengan bisa bereaksi "without waiting for the brain", jadi lengannya sebagian bekerja sendiri. Pilihan terakhir justru kebalikannya.
`);
  set(`
# Astronomi | One Side of the Moon
> If you look at the Moon every night, you always see the same side.|Kalau kamu melihat Bulan setiap malam, kamu selalu melihat sisi yang sama.
+ This happens because the Moon turns once in the same time that it travels once around the Earth.|Itu terjadi karena Bulan berputar satu kali dalam waktu yang sama dengan sekali mengelilingi Bumi.
+ Both take about twenty-seven days.|Keduanya memakan waktu sekitar dua puluh tujuh hari.
> For most of history, nobody knew what the other side looked like.|Sepanjang sebagian besar sejarah, tidak ada yang tahu seperti apa sisi lainnya.
+ In 1959, a Soviet spacecraft took the first photographs of it.|Tahun 1959, pesawat antariksa Soviet mengambil foto pertamanya.
+ The pictures were a surprise.|Gambarnya mengejutkan.
+ The side we see has large dark areas, but the far side has very few of them and many more craters.|Sisi yang kita lihat punya daerah gelap yang luas, tetapi sisi jauhnya hanya punya sedikit dan kawahnya jauh lebih banyak.
+ Some people call it the "dark side," but this name is wrong, because it receives as much sunlight as the near side.|Sebagian orang menyebutnya "sisi gelap", tetapi nama itu salah, karena sisi itu menerima sinar matahari sama banyaknya dengan sisi dekat.
> The Moon did not always move like this.|Bulan tidak selalu bergerak seperti ini.
+ Long ago, it turned faster.|Dahulu kala ia berputar lebih cepat.
+ The Earth's gravity slowed it down, little by little, until the two movements were equal.|Gravitasi Bumi memperlambatnya, sedikit demi sedikit, sampai kedua gerakan itu sama.
+ Many other moons in the solar system also show only one face to their planets.|Banyak bulan lain di tata surya juga hanya memperlihatkan satu wajah kepada planetnya.
> In January 2019, a Chinese spacecraft landed on the far side for the first time.|Pada Januari 2019 sebuah wahana antariksa Tiongkok mendarat di sisi jauh untuk pertama kali.
+ Radio signals cannot pass through the Moon, so a second spacecraft had to send the messages home.|Sinyal radio tidak bisa menembus Bulan, jadi wahana kedua harus mengirimkan pesannya pulang.
+ Scientists would like to build a radio telescope there one day, because no noise from the Earth can reach that place.|Para ilmuwan ingin membangun teleskop radio di sana suatu hari, karena tidak ada gangguan dari Bumi yang bisa sampai ke tempat itu.
~ spacecraft = pesawat antariksa
~ crater = kawah
~ far side = sisi jauh
~ receive = menerima
~ gravity = gravitasi
~ landed = mendarat
? rinci | How long does the Moon take to go around the Earth?
@ 2,3
= About twenty-seven days
- About one night
- About one year
- About fifty-nine days
! "Both take about twenty-seven days." Kata "both" menunjuk dua hal: berputar dan mengelilingi Bumi.
? hubung | Why do we always see the same side of the Moon?
@ 2
= Its turning and its trip around the Earth take equal time.
- It does not turn at all.
- Its other side is always dark.
- The Earth moves faster than the Moon does every night.
! "Turns once in the same time that it travels once around the Earth." Jebakannya "does not turn": Bulan tetap berputar.
? rujuk | The word "it" in "the first photographs of it" refers to
@ 4,5
= the other side of the Moon
- the Soviet spacecraft
- the Earth
- history
! Yang difoto adalah hal yang belum diketahui di kalimat sebelumnya: sisi lain Bulan.
? kecuali | Which of the following is NOT true about the far side?
@ 7,8
= It never gets sunlight.
- It has many craters.
- It has few dark areas.
- It was first photographed in 1959.
! Kalimat terakhir berkata sisi itu menerima sinar matahari sama banyaknya. Untuk soal NOT, tiga pilihan lain benar menurut bacaan.
? kata | The word "receives" in the passage is closest in meaning to
@ 8
= gets
- sends
- needs
- loses
! "Receive sunlight" berarti mendapat sinar matahari.
`);
  set(`
# Sejarah | How Tea Traveled
> Tea is the most popular drink in the world after water.|Teh adalah minuman paling populer di dunia setelah air.
+ It was first grown in China, where people used it as a medicine.|Teh pertama kali ditanam di Tiongkok, dan orang memakainya sebagai obat.
+ Later, they began to drink it simply because they enjoyed it.|Kemudian mereka mulai meminumnya hanya karena suka.
> Dutch traders brought tea to Europe in the early 1600s.|Pedagang Belanda membawa teh ke Eropa pada awal 1600-an.
+ At first, only rich families could afford it.|Awalnya hanya keluarga kaya yang mampu membelinya.
+ Some of them kept their tea in a locked box so that servants could not take it.|Sebagian menyimpan tehnya di kotak terkunci supaya pelayan tidak bisa mengambilnya.
+ As trade grew, the price fell, and by the 1800s ordinary workers in Britain drank tea every day.|Saat perdagangan berkembang, harganya turun, dan pada 1800-an pekerja biasa di Inggris minum teh setiap hari.
+ Today, India and China grow more tea than any other countries.|Sekarang India dan Tiongkok menanam teh lebih banyak daripada negara mana pun.
> Tea also changed history.|Teh juga mengubah sejarah.
+ In 1773, people in Boston were angry about a tax on tea, and one night they threw more than three hundred boxes of it into the harbor.|Pada tahun 1773 orang di Boston marah karena pajak teh, dan suatu malam mereka melempar lebih dari tiga ratus peti teh ke pelabuhan.
+ This event helped to start the American Revolution.|Peristiwa ini ikut memicu Revolusi Amerika.
+ In the nineteenth century, fast ships raced from China to London, because the first tea of the year brought the most money.|Pada abad kesembilan belas kapal-kapal cepat berlomba dari Tiongkok ke London, karena teh pertama tahun itu menghasilkan uang paling banyak.
> The tea bag began almost by chance.|Teh celup bermula hampir secara kebetulan.
+ Around 1908, an American seller sent small samples of tea in silk bags, and his customers put the whole bag in hot water.|Sekitar tahun 1908 seorang penjual Amerika mengirim contoh teh dalam kantong sutra, dan pelanggannya memasukkan seluruh kantong itu ke air panas.
~ trader = pedagang
~ afford = mampu membeli
~ servant = pelayan
~ ordinary = biasa
~ tax = pajak
~ samples = contoh barang
? ide | What does the passage mainly discuss?
@ 1,4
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
@ 5,6
= Because it was valuable
- Because it had a strong smell
- Because it was not legal to drink
- Because it became bad in sunlight
! Hanya orang kaya yang mampu membeli, dan pelayan mungkin mengambilnya. Artinya teh saat itu berharga.
? kata | The word "ordinary" in the passage is closest in meaning to
@ 7
= common
- hungry
- young
- skilled
! "Ordinary workers" berarti pekerja biasa, lawan dari "rich families".
? hubung | What caused the price of tea to fall?
@ 7
= More trade
- Better boxes
- Fewer tea drinkers
- A new kind of tea from India
! "As trade grew, the price fell." Kata "as" di sini berarti seiring.
`);
  set(`
# Arsitektur | Borobudur
> Borobudur, in Central Java, is the largest Buddhist temple in the world.|Borobudur, di Jawa Tengah, adalah candi Buddha terbesar di dunia.
+ It was built around the ninth century from about two million blocks of stone.|Candi ini dibangun sekitar abad kesembilan dari kira-kira dua juta balok batu.
+ The builders did not use cement; the blocks fit together like pieces of a puzzle.|Para pembangunnya tidak memakai semen; balok-baloknya saling mengunci seperti kepingan puzzle.
> Visitors walk around the temple level by level until they reach the top.|Pengunjung berjalan mengelilingi candi tingkat demi tingkat sampai mencapai puncak.
+ On the way, they pass thousands of pictures cut into the stone, which tell stories from Buddhist teaching and show daily life in ancient Java.|Di perjalanan, mereka melewati ribuan gambar yang dipahat di batu, yang mengisahkan ajaran Buddha dan menampilkan kehidupan sehari-hari di Jawa kuno.
> For centuries the temple was hidden under trees and volcanic ash.|Selama berabad-abad candi ini tersembunyi di bawah pepohonan dan abu vulkanik.
+ Rain later damaged the stone, so between 1975 and 1982 workers took apart many of the lower levels, cleaned the blocks, and added pipes to carry water away.|Hujan kemudian merusak batunya, jadi antara 1975 dan 1982 para pekerja membongkar banyak bagian tingkat bawah, membersihkan baloknya, dan menambahkan pipa untuk mengalirkan air.
> Nobody knows exactly why the temple was left alone.|Tidak ada yang tahu pasti kenapa candi itu ditinggalkan.
+ In the tenth century the kings moved their capital to East Java, and volcanoes may have been one reason.|Pada abad kesepuluh para raja memindahkan ibu kotanya ke Jawa Timur, dan gunung berapi mungkin salah satu alasannya.
+ In 1814, Thomas Stamford Raffles, who governed Java for the British, heard about a great monument in the forest and sent a Dutch engineer to find it.|Pada tahun 1814 Thomas Stamford Raffles, yang memerintah Jawa untuk Inggris, mendengar tentang monumen besar di hutan dan mengirim seorang insinyur Belanda untuk mencarinya.
+ About two hundred men cut down trees and removed the earth.|Sekitar dua ratus orang menebang pohon dan menyingkirkan tanahnya.
+ Today the temple is a World Heritage Site, and thousands of Buddhists meet there every year on the day of Waisak.|Sekarang candi itu menjadi Situs Warisan Dunia, dan ribuan umat Buddha berkumpul di sana setiap tahun pada hari Waisak.
~ temple = candi, kuil
~ block = balok
~ volcanic ash = abu vulkanik
~ took apart = membongkar
~ governed = memerintah
~ removed = menyingkirkan
? rinci | How do the blocks of the temple stay together?
@ 3
= Their shapes fit one another.
- They are joined with cement.
- They are tied with metal pipes.
- They are held by the roots of large trees.
! "Fit together like pieces of a puzzle", dan disebut jelas tidak memakai semen.
? rinci | What can visitors learn from the pictures in the stone?
@ 5
= How people lived in ancient Java
- How the stones were carried to the site
- How volcanoes are formed
- How the temple was discovered
! Gambarnya "show daily life in ancient Java". Pilihan lain tidak disebut.
? kata | The phrase "took apart" in the passage is closest in meaning to
@ 7
= separated into pieces
- painted again
- covered with trees
- looked at closely
! "Take apart" berarti membongkar menjadi bagian-bagian.
? tujuan | Why were pipes added to the temple?
@ 7
= To protect the stone from rain water
- To bring drinking water to visitors
- To make the lower levels taller and stronger
- To clean the ash from the pictures every day
! Masalahnya "rain later damaged the stone", dan solusinya pipa "to carry water away".
? simpul | What can be inferred about the temple before modern times?
@ 6
= Few people saw it for a long time.
- It was used as a school.
- It was destroyed and built again.
- It had no pictures on its walls.
! "Hidden under trees and volcanic ash" selama berabad-abad, jadi jarang ada yang melihatnya.
`);
  set(`
# Psikologi | Sleep and Memory
> Many students stay awake all night before an exam.|Banyak mahasiswa begadang semalaman sebelum ujian.
+ Research suggests that this is a poor plan.|Penelitian menunjukkan bahwa ini rencana yang buruk.
+ While we sleep, the brain does not simply rest.|Saat kita tidur, otak tidak sekadar beristirahat.
+ It goes over the events of the day and makes important memories stronger.|Otak mengulang kejadian hari itu dan memperkuat ingatan yang penting.
> In one type of experiment, two groups learn the same list of words.|Dalam satu jenis percobaan, dua kelompok mempelajari daftar kata yang sama.
+ One group then sleeps, and the other stays awake for the same number of hours.|Satu kelompok lalu tidur, dan yang lain tetap terjaga selama jumlah jam yang sama.
+ When both groups are tested, the people who slept usually remember more.|Saat kedua kelompok diuji, orang yang tidur biasanya mengingat lebih banyak.
+ Sleep also prepares the brain for new information, so a tired student learns less the next day.|Tidur juga menyiapkan otak untuk informasi baru, jadi mahasiswa yang lelah belajar lebih sedikit keesokan harinya.
> Not all sleep is the same.|Tidak semua tidur itu sama.
+ During the night, the brain passes through several stages again and again, and each round takes about ninety minutes.|Sepanjang malam otak melewati beberapa tahap berulang-ulang, dan setiap putaran memakan sekitar sembilan puluh menit.
+ Deep sleep comes mostly in the first half of the night and seems to help with facts, such as names and dates.|Tidur dalam terutama datang di paruh pertama malam dan tampaknya membantu fakta, seperti nama dan tanggal.
+ The dreaming stage becomes longer toward the morning and may help with skills and feelings.|Tahap mimpi menjadi lebih panjang menjelang pagi dan mungkin membantu keterampilan dan perasaan.
+ A person who sleeps for only four hours therefore loses a large part of the second kind.|Karena itu orang yang tidur hanya empat jam kehilangan sebagian besar jenis yang kedua.
+ Short sleep is useful, too: in some studies, people who slept for twenty minutes after lunch made fewer mistakes.|Tidur singkat juga berguna: dalam beberapa penelitian, orang yang tidur dua puluh menit sesudah makan siang membuat lebih sedikit kesalahan.
~ stay awake = tetap terjaga
~ suggest = menunjukkan, mengisyaratkan
~ experiment = percobaan
~ remember = mengingat
~ stages = tahap
~ skills = keterampilan
? ide | What is the main idea of the passage?
@ 2,4
= Sleep helps people remember and learn.
- Exams should be given in the afternoon.
- Students need more time to study words.
- The brain stops working when we are asleep at night.
! Kedua paragraf mendukung satu gagasan: tidur membantu ingatan dan belajar. Pilihan terakhir bertentangan dengan "does not simply rest".
? kata | The word "poor" in the passage is closest in meaning to
@ 2
= bad
- cheap
- simple
- sad
! "Poor" bisa berarti miskin, tetapi "a poor plan" berarti rencana yang buruk. Selalu lihat kalimatnya.
? rinci | How are the two groups in the experiment different?
@ 6
= Only one group sleeps after learning.
- Only one group takes the test.
- They learn different words.
- They study for a different number of hours before the test.
! Daftar katanya sama dan jumlah jamnya sama. Bedanya hanya tidur atau tidak.
? tujuan | Why does the author describe an experiment?
@ 5,7
= To support the claim that sleep improves memory
- To explain how to write a good list of words
- To show that tests are often unfair
- To suggest that students should sleep during class
! Percobaannya adalah bukti untuk pernyataan di paragraf 1. Soal "why does the author" menanyakan fungsi, bukan isi.
? simpul | What would the author probably tell a student before an exam?
@ 1,2,8
= Study earlier and get a good night's sleep.
- Study until morning and sleep after the exam.
- Learn only short lists of words.
- Ask to take the exam in a group.
! Begadang disebut "a poor plan", jadi sarannya belajar lebih awal lalu tidur cukup.
`);
  set(`
# Ekonomi | Before Money
> Long ago, people did not use money.|Dahulu kala orang tidak memakai uang.
+ They traded one thing for another, for example, rice for salt.|Mereka menukar satu barang dengan barang lain, misalnya beras dengan garam.
+ This system, called barter, had a serious weakness.|Sistem ini, yang disebut barter, punya kelemahan serius.
+ If you had rice and wanted salt, you had to find a person who had salt and wanted rice at the same moment.|Kalau kamu punya beras dan ingin garam, kamu harus menemukan orang yang punya garam dan ingin beras pada saat yang sama.
> To solve this problem, people started to use objects that everyone accepted.|Untuk mengatasi masalah ini, orang mulai memakai benda yang diterima semua orang.
+ In parts of Africa and Asia, small shells called cowries were used for hundreds of years.|Di sebagian Afrika dan Asia, kerang kecil bernama kauri dipakai selama ratusan tahun.
+ They were light, strong, and difficult to copy.|Kerang itu ringan, kuat, dan sulit ditiru.
+ Metal coins appeared later, and paper money was first used in China about a thousand years ago.|Koin logam muncul kemudian, dan uang kertas pertama kali dipakai di Tiongkok sekitar seribu tahun lalu.
> At first, a coin was worth the metal that it was made of.|Mula-mula sebuah koin bernilai sebesar logam pembuatnya.
+ Paper was a new idea, since a piece of paper has almost no value.|Kertas adalah gagasan baru, karena selembar kertas hampir tidak bernilai.
+ It works only if people trust the government that prints it.|Uang kertas hanya berjalan kalau orang percaya kepada pemerintah yang mencetaknya.
+ Chinese traders liked paper because a thousand metal coins were too heavy for a long journey.|Para pedagang Tiongkok menyukai kertas karena seribu koin logam terlalu berat untuk perjalanan jauh.
+ When the Italian traveler Marco Polo described this money in his book, many readers in Europe did not believe him.|Saat pengelana Italia Marco Polo menggambarkan uang ini dalam bukunya, banyak pembaca di Eropa tidak mempercayainya.
+ Today most money is not even paper.|Sekarang kebanyakan uang bahkan bukan kertas.
+ It is a number in a computer, and we use it because others accept it.|Uang itu angka di komputer, dan kita memakainya karena orang lain menerimanya.
~ trade = menukar, berdagang
~ weakness = kelemahan
~ accept = menerima
~ shell = kerang
~ worth = bernilai
~ prints = mencetak
? rinci | What is barter?
@ 2,3
= Exchanging goods without money
- Selling goods at a low price
- Collecting shells from the sea
- Borrowing food from a neighbor and returning it later
! "They traded one thing for another ... This system, called barter." Definisi sering ada tepat sebelum atau sesudah kata "called".
? rinci | What was the main problem with barter?
@ 4
= Both people had to want what the other had.
- Rice and salt were too heavy to carry.
- Goods became old before people could trade them.
- People did not know the names of the goods.
! Kamu harus menemukan orang yang punya barangmu dan sekaligus ingin barangmu.
? rujuk | The word "They" in "They were light, strong" refers to
@ 6,7
= cowries
- coins
- people
- parts of Africa
! Kalimat sebelumnya membahas kerang kauri. Koin baru disebut sesudahnya.
? kata | The word "serious" in the passage is closest in meaning to
@ 3
= important
- quiet
- funny
- secret
! "A serious weakness" berarti kelemahan yang besar atau penting, bukan soal raut wajah.
? hubung | In what order did these forms of money appear in the passage?
@ 6,8
= Shells, metal coins, paper money
- Metal coins, shells, paper money
- Paper money, shells, metal coins
- Shells, paper money, metal coins
! Kerang dibahas dulu, lalu "metal coins appeared later", kemudian uang kertas. Kata waktu seperti "later" membantu mengurutkan.
`);
  set(`
# Geografi | Cold Deserts
> When people hear the word "desert," they usually imagine hot sand and a bright sun.|Saat mendengar kata "gurun", orang biasanya membayangkan pasir panas dan matahari terik.
+ In fact, a desert is any place that gets very little rain or snow.|Sebenarnya, gurun adalah tempat mana pun yang mendapat sangat sedikit hujan atau salju.
+ Temperature does not matter.|Suhu tidak menentukan.
> The largest desert on Earth is Antarctica.|Gurun terbesar di Bumi adalah Antarktika.
+ Most of it is covered with ice, but new snow is rare in the center of the continent.|Sebagian besar tertutup es, tetapi salju baru jarang turun di tengah benua itu.
+ The Gobi Desert in Asia is another example.|Gurun Gobi di Asia adalah contoh lain.
+ In winter, the temperature there can fall to forty degrees below zero.|Pada musim dingin, suhu di sana bisa turun sampai empat puluh derajat di bawah nol.
> Life in cold deserts is difficult, but not impossible.|Hidup di gurun dingin itu sulit, tetapi bukan mustahil.
+ Some plants grow close to the ground, where the wind is weaker, and many animals have thick fur.|Sebagian tumbuhan tumbuh dekat tanah, tempat angin lebih lemah, dan banyak hewan berbulu tebal.
> The largest animal that stays on the land of Antarctica all year is an insect without wings, less than one centimeter long.|Hewan terbesar yang tinggal di daratan Antarktika sepanjang tahun adalah serangga tak bersayap yang panjangnya kurang dari satu sentimeter.
+ In the Gobi, wild camels eat snow when they cannot find water.|Di Gobi, unta liar memakan salju saat tidak menemukan air.
+ People live there as well.|Manusia juga tinggal di sana.
+ Many families in Mongolia move with their sheep and horses several times a year, and their round tents can be taken down in about an hour.|Banyak keluarga di Mongolia berpindah bersama domba dan kudanya beberapa kali setahun, dan tenda bundarnya bisa dibongkar dalam sekitar sejam.
+ The dry ground also keeps old secrets.|Tanah kering itu juga menyimpan rahasia lama.
+ In 1923, American explorers in the Gobi found a nest of eggs that dinosaurs had left there millions of years before.|Pada tahun 1923 para penjelajah Amerika di Gobi menemukan sarang telur yang ditinggalkan dinosaurus jutaan tahun sebelumnya.
~ imagine = membayangkan
~ matter = berpengaruh, penting
~ rare = jarang
~ fur = bulu hewan
~ tents = tenda
~ nest = sarang
? ide | What is the author's main point?
@ 2,3
= A desert is defined by dryness, not by heat.
- Antarctica is colder than the Gobi Desert.
- Deserts are becoming larger every year.
- Animals cannot live in very dry places.
! "Any place that gets very little rain or snow. Temperature does not matter." Contoh-contoh sesudahnya mendukung gagasan ini.
? rinci | Why is Antarctica called a desert?
@ 2,5
= It gets very little new snow.
- It has a lot of sand under the ice.
- It is the coldest continent on Earth.
- It has no plants or animals at all.
! Gurun ditentukan oleh sedikitnya hujan atau salju. Dinginnya bukan alasannya.
? kata | The word "rare" in the passage is closest in meaning to
@ 5
= not common
- not clean
- very deep
- very soft
! "Rare" berarti jarang, sama dengan "not common".
? hubung | Why do some plants in cold deserts grow close to the ground?
@ 9
= The wind is not as strong there.
- The ground is covered with fur.
- Animals cannot see them there.
- They need to be near the ice to find water.
! "Close to the ground, where the wind is weaker." Anak kalimat "where ..." memberi alasannya.
? tujuan | Why does the author mention the Gobi Desert?
@ 6,7
= To give another example of a cold desert
- To show that all deserts are in Asia
- To compare two very hot places
- To explain where Antarctica's snow comes from
! "Another example" langsung memberi tahu fungsinya.
`);
  set(`
# Biologi | Why Leaves Fall
> In many parts of the world, trees lose their leaves every autumn.|Di banyak bagian dunia, pohon kehilangan daunnya setiap musim gugur.
+ This may look like a sign of illness, but it is actually a way to survive the winter.|Ini mungkin tampak seperti tanda penyakit, padahal sebenarnya cara untuk bertahan melewati musim dingin.
> Leaves use sunlight to make food for the tree, but they also lose water through tiny openings.|Daun memakai sinar matahari untuk membuat makanan bagi pohon, tetapi juga kehilangan air lewat lubang-lubang kecil.
+ In winter, the ground is often frozen, so the roots cannot replace that water.|Pada musim dingin tanah sering membeku, jadi akar tidak bisa mengganti air itu.
+ A tree with thousands of leaves would dry out and die.|Pohon dengan ribuan daun akan mengering dan mati.
> Before the leaves fall, the tree takes back useful materials from them.|Sebelum daunnya gugur, pohon mengambil kembali zat-zat yang berguna dari daun itu.
+ The green color disappears first, and yellow colors that were hidden all summer can finally be seen.|Warna hijau hilang lebih dulu, dan warna kuning yang tersembunyi sepanjang musim panas akhirnya terlihat.
+ A thin layer then forms at the bottom of each leaf, and the wind does the rest.|Lapisan tipis lalu terbentuk di pangkal setiap daun, dan angin menyelesaikan sisanya.
> Not all trees follow this plan.|Tidak semua pohon mengikuti rencana ini.
+ Pines and firs keep their needles through the winter.|Pinus dan cemara mempertahankan daun jarumnya selama musim dingin.
+ A needle has a small surface and a cover of wax, so it loses very little water, and snow slides off it easily.|Daun jarum punya permukaan kecil dan lapisan lilin, jadi hanya kehilangan sangat sedikit air, dan salju mudah meluncur darinya.
+ In parts of Africa and Asia, trees drop their leaves in the hot, dry months instead, also to save water.|Di sebagian Afrika dan Asia, pohon justru menggugurkan daun pada bulan-bulan panas dan kering, juga untuk menghemat air.
> The fallen leaves are not wasted.|Daun yang gugur tidak terbuang sia-sia.
+ Worms, insects, and fungi break them into small pieces, and in a year or two the materials are back in the soil, where the roots of the same tree can take them up again.|Cacing, serangga, dan jamur memecahnya menjadi potongan kecil, dan dalam satu atau dua tahun bahannya kembali ke tanah, tempat akar pohon yang sama bisa menyerapnya lagi.
~ survive = bertahan hidup
~ frozen = beku
~ replace = mengganti
~ layer = lapisan
~ needles = daun jarum
~ wasted = terbuang sia-sia
? ide | What does the passage mainly explain?
@ 2
= Why losing leaves helps trees live through winter
- How trees produce new leaves in spring
- Why some trees become sick in autumn
- How sunlight changes the color of a tree's roots
! Kalimat kedua menyebut intinya: "a way to survive the winter". Dugaan "sakit" justru dibantah.
? hubung | According to the passage, why can't trees replace lost water in winter?
@ 4
= The ground is frozen.
- The leaves have fallen.
- There is less sunlight during the day.
- The wind dries the roots.
! "The ground is often frozen, so the roots cannot replace that water." Tanahnya beku, jadi akar tidak bisa mengambil air pengganti.
? rinci | What happens to the yellow colors in the leaves?
@ 7
= They become visible when the green is gone.
- They are made by the cold autumn wind.
- They move back into the roots of the tree.
- They turn green in the summer.
! Warna kuningnya sudah ada, hanya "hidden all summer". Setelah hijaunya hilang, barulah terlihat.
? kata | The word "replace" in the passage is closest in meaning to
@ 4
= put back
- throw away
- slow down
- clean up
! Akar tidak bisa mengganti air yang hilang, yaitu mengembalikannya seperti semula.
? simpul | What does the phrase "the wind does the rest" suggest?
@ 8
= The leaves are now easy to blow off.
- The tree can finally stop working.
- The layer protects the leaf from the wind.
- The wind carries water to the leaves.
! Setelah lapisan tipis terbentuk di pangkal, daun tinggal ditiup angin lalu lepas.
`);
  set(`
# Sejarah | The Printing Press
> Before the fifteenth century, most books in Europe were copied by hand.|Sebelum abad kelima belas, sebagian besar buku di Eropa disalin dengan tangan.
+ A single Bible could take more than a year to finish, so books were extremely rare and belonged mainly to churches and the rich.|Satu Alkitab bisa memakan waktu lebih dari setahun, jadi buku sangat langka dan terutama dimiliki gereja serta orang kaya.
> Around 1450, Johannes Gutenberg, a German metalworker, combined several existing ideas into one efficient system.|Sekitar 1450, Johannes Gutenberg, pengrajin logam Jerman, menggabungkan beberapa gagasan yang sudah ada menjadi satu sistem yang efisien.
+ He made small metal letters that could be arranged, covered with ink, pressed onto paper, and then used again for a different page.|Dia membuat huruf-huruf logam kecil yang bisa disusun, diolesi tinta, ditekan ke kertas, lalu dipakai lagi untuk halaman lain.
> The effect was enormous.|Dampaknya luar biasa besar.
+ Within fifty years, printers had produced millions of books.|Dalam lima puluh tahun, para pencetak telah menghasilkan jutaan buku.
+ Prices fell, more people learned to read, and scientists in different countries could study exactly the same text.|Harganya turun, lebih banyak orang belajar membaca, dan ilmuwan di berbagai negara bisa mempelajari teks yang persis sama.
> Not everyone was pleased.|Tidak semua orang senang.
+ Men who copied books by hand feared for their work, and some rulers soon demanded to read every text before it was printed.|Orang yang menyalin buku dengan tangan mencemaskan pekerjaannya, dan beberapa penguasa segera menuntut membaca setiap naskah sebelum dicetak.
+ Gutenberg himself did not become rich.|Gutenberg sendiri tidak menjadi kaya.
+ He had borrowed a large amount of money from a businessman, Johann Fust, and when he could not pay it back in time, he lost his machines and many of his Bibles in court.|Ia meminjam banyak uang dari seorang pengusaha, Johann Fust, dan saat tidak bisa mengembalikannya tepat waktu, ia kehilangan mesin dan banyak Alkitabnya di pengadilan.
+ Fewer than fifty of those Bibles are known today.|Kurang dari lima puluh Alkitab itu yang diketahui sekarang.
+ They are among the most expensive books in the world, although they were once cheaper than any copy made by hand.|Kitab itu termasuk buku termahal di dunia, walaupun dulu lebih murah daripada salinan tangan mana pun.
~ copy = menyalin
~ combine = menggabungkan
~ arrange = menyusun
~ enormous = sangat besar
~ demanded = menuntut
~ court = pengadilan
? ide | What is the passage mainly about?
@ 3,5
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
- They were made from old church bells.
! "Then used again for a different page." Harga hurufnya tidak dibahas.
? kata | The word "enormous" in the passage is closest in meaning to
@ 5
= very large
- very sudden
- unexpected
- dangerous
! Kalimat berikutnya menyebut jutaan buku, jadi dampaknya sangat besar.
? kecuali | Which of the following is NOT mentioned as a result of printing?
@ 6,7
= Books became smaller.
- Books became cheaper.
- More people could read.
- Scientists could share the same text.
! Harga turun, pembaca bertambah, teks ilmuwan sama. Ukuran buku tidak pernah disebut.
`);
  set(`
# Teknik | The Strength of an Arch
> For thousands of years, builders faced a simple problem: how to cross an open space with stone.|Selama ribuan tahun, para pembangun menghadapi masalah sederhana: bagaimana menyeberangi ruang terbuka dengan batu.
+ A long flat piece of stone breaks easily in the middle, because stone is strong when it is pressed but weak when it is pulled.|Batu datar yang panjang mudah patah di tengah, karena batu kuat saat ditekan tetapi lemah saat ditarik.
> The arch solves this problem.|Lengkungan mengatasi masalah ini.
+ In an arch, the stones push against each other, and the weight above travels along the curve down to the ground.|Pada lengkungan, batu-batunya saling menekan, dan beban di atasnya mengalir mengikuti lengkungan sampai ke tanah.
+ Every stone is pressed, and none is pulled.|Setiap batu ditekan, dan tidak ada yang ditarik.
> The Romans did not invent the arch, but they used it more widely than anyone before them.|Orang Romawi tidak menemukan lengkungan, tetapi memakainya lebih luas daripada siapa pun sebelumnya.
+ They built bridges, sports arenas, and long channels that carried water into cities.|Mereka membangun jembatan, arena olahraga, dan saluran panjang yang membawa air ke kota.
+ Several of their bridges still carry people today, about two thousand years after they were completed.|Beberapa jembatan mereka masih dilewati orang sampai sekarang, sekitar dua ribu tahun setelah selesai dibangun.
> An arch cannot stand until its last stone is in place.|Lengkungan tidak bisa berdiri sebelum batu terakhirnya terpasang.
+ Roman workers therefore built a wooden frame first and laid the stones on it from both sides.|Karena itu para pekerja Romawi membuat rangka kayu dulu dan menyusun batu di atasnya dari kedua sisi.
+ The stone at the top, called the keystone, closed the curve, and only then could the wood be removed and used again for the next arch.|Batu di puncak, yang disebut batu kunci, menutup lengkungnya, dan baru sesudah itu kayunya bisa dilepas dan dipakai lagi untuk lengkungan berikutnya.
+ The idea did not stop there.|Gagasan itu tidak berhenti di situ.
+ A row of arches becomes a tunnel, and an arch that is turned around its center becomes a dome.|Sederet lengkungan menjadi terowongan, dan lengkungan yang diputar pada pusatnya menjadi kubah.
~ press = menekan
~ pull = menarik
~ curve = lengkungan
~ channel = saluran
~ frame = rangka
~ dome = kubah
? hubung | Why does a long flat stone break in the middle?
@ 2
= It is weak when it is pulled.
- It is too heavy to be lifted.
- It becomes soft in the rain.
- It is pressed equally from both of its sides.
! Batu "strong when it is pressed but weak when it is pulled". Bagian bawah batu datar tertarik, lalu patah.
? rinci | What happens to the weight above an arch?
@ 4
= It moves down through the curve to the ground.
- It stays in the center of the arch.
- It pulls the stones apart from each other.
- It is carried only by the highest stone.
! "The weight above travels along the curve down to the ground." Beban di atas mengalir mengikuti lengkungan sampai ke tanah.
? rinci | According to the passage, what is true about the Romans?
@ 6
= They used the arch in many kinds of buildings.
- They were the first people to build an arch.
- They preferred flat stones for their bridges.
- They learned to pull stones up with animals.
! "The Romans did not invent the arch." Jadi pilihan "the first people" salah. Yang benar: memakainya secara luas.
? kata | The word "completed" in the passage is closest in meaning to
@ 8
= finished
- damaged
- discovered
- planned
! "Completed" berarti selesai dibangun.
? tujuan | Why does the author mention bridges that still carry people today?
@ 8
= To show how strong arches are
- To explain why the Romans left the cities
- To suggest that modern bridges are too expensive
- To describe how people traveled in Roman times
! Jembatan yang bertahan dua ribu tahun adalah bukti kekuatan lengkungan, dan itu topik bacaannya.
`);
  set(`
# Ekologi | Mangrove Forests
> Along many tropical coasts, forests grow directly in salt water.|Di sepanjang banyak pantai tropis, hutan tumbuh langsung di air asin.
+ These trees, called mangroves, stand on tall roots that look like legs.|Pohon-pohon ini, yang disebut bakau, berdiri di atas akar tinggi yang tampak seperti kaki.
+ Indonesia has more mangrove forest than any other country.|Indonesia memiliki hutan bakau lebih luas daripada negara mana pun.
> Mangroves are valuable for several reasons.|Bakau berharga karena beberapa alasan.
+ First, their roots slow down waves, which protects villages during storms.|Pertama, akarnya memperlambat ombak, sehingga melindungi desa saat badai.
+ Second, young fish hide among the roots, where larger fish cannot easily follow.|Kedua, ikan muda bersembunyi di antara akarnya, tempat yang sulit dimasuki ikan besar.
+ Third, the mud under the trees stores large amounts of carbon that would otherwise warm the planet.|Ketiga, lumpur di bawah pohonnya menyimpan banyak karbon yang jika tidak akan menghangatkan planet.
> Despite these benefits, many mangrove forests have been cut down to make space for shrimp farms.|Meskipun manfaatnya demikian, banyak hutan bakau ditebang untuk dijadikan tambak udang.
+ In some places, local people are now planting the trees again.|Di beberapa tempat, warga setempat kini menanam kembali pohonnya.
> The trees themselves are well prepared for a new start.|Pohonnya sendiri siap untuk mulai lagi.
+ Some kinds keep most of the salt out at their roots, while others send it to their leaves, where it can be seen as small white crystals.|Beberapa jenis menahan sebagian besar garam di akarnya, sedangkan yang lain mengirimnya ke daun, tempat garam itu terlihat sebagai kristal putih kecil.
+ Their seeds begin to grow while they are still on the tree.|Bijinya mulai tumbuh saat masih di pohon.
+ When they fall, they float for days or weeks until they reach soft mud and stand up.|Saat jatuh, biji itu mengapung berhari-hari atau berminggu-minggu sampai mencapai lumpur lunak lalu tegak.
+ In this way a forest can travel to a new coast.|Dengan cara ini hutan bisa berpindah ke pantai baru.
+ The villagers have a good reason to look after the trees: crabs live between the roots, and bees make honey from the flowers.|Penduduk desa punya alasan bagus untuk merawat pohonnya: kepiting hidup di sela akarnya, dan lebah membuat madu dari bunganya.
~ coast = pantai
~ wave = ombak
~ mud = lumpur
~ benefit = manfaat
~ float = mengapung
~ look after = merawat
? ide | What is the main purpose of the passage?
@ 4
= To explain why mangroves are important
- To teach readers how to plant a mangrove
- To compare Indonesia with other countries
- To describe the daily work of shrimp farmers
! Kalimat "valuable for several reasons" adalah gagasan utamanya, lalu disusul tiga alasan.
? hubung | How do mangroves protect villages?
@ 5
= Their roots make waves slower.
- Their leaves stop heavy rain.
- Their mud keeps the houses warm.
- Their roots keep large fish away from the houses.
! "Their roots slow down waves, which protects villages during storms." Akarnya memperlambat ombak, sehingga desa terlindung saat badai.
? rinci | Why do young fish stay among the roots?
@ 6
= Bigger fish cannot reach them easily.
- The water there is less salty.
- Shrimp farmers feed them there.
- The mud there is rich in carbon.
! "Where larger fish cannot easily follow." Sisanya mencampur rincian dari kalimat lain.
? kata | The word "Despite" in the passage is closest in meaning to
@ 8
= In spite of
- Because of
- Instead of
- As well as
! "Despite" berarti meskipun. Manfaatnya banyak, tetapi hutannya tetap ditebang.
? simpul | What can be inferred about cutting down mangroves?
@ 5,7,8
= It may leave villages in more danger from storms.
- It increases the number of young fish.
- It is no longer done in any country.
- It helps the mud store more carbon than before.
! Akar bakau meredam ombak. Kalau ditebang, pelindung desanya hilang.
`);
  set(`
# Seni | Paint in a Tube
> Until the 1840s, painters had to mix their own colors.|Sampai 1840-an, pelukis harus mencampur warnanya sendiri.
+ They ground dry powder with oil and kept the paint in small bags made from animal skin.|Mereka menggiling bubuk kering dengan minyak dan menyimpan catnya di kantong kecil dari kulit hewan.
+ The bags often broke, and the paint dried quickly, so most artists worked indoors.|Kantongnya sering pecah dan catnya cepat kering, jadi sebagian besar seniman bekerja di dalam ruangan.
> In 1841, an American painter named John Rand invented a metal tube with a cap that could be closed again.|Tahun 1841, pelukis Amerika bernama John Rand menciptakan tabung logam bertutup yang bisa ditutup kembali.
+ Paint now stayed fresh for a long time and could be carried anywhere.|Cat kini tetap segar untuk waktu lama dan bisa dibawa ke mana saja.
> This small invention helped to change the history of art.|Penemuan kecil ini ikut mengubah sejarah seni.
+ Young painters in France, later known as the Impressionists, took their tubes to rivers, fields, and train stations.|Para pelukis muda di Prancis, yang kelak dikenal sebagai kaum Impresionis, membawa tabung catnya ke sungai, ladang, dan stasiun kereta.
+ There they could paint the changing light as they saw it.|Di sana mereka bisa melukis cahaya yang berubah-ubah sebagaimana mereka melihatnya.
> The painter Auguste Renoir is said to have remarked that without paint in tubes there would have been no Impressionism.|Pelukis Auguste Renoir konon berkata bahwa tanpa cat dalam tabung tidak akan ada Impresionisme.
+ The tube was not the only thing that had changed.|Tabung itu bukan satu-satunya yang berubah.
+ Chemists had discovered strong new colors, among them a deep blue that cost much less than the old one, which was made from a stone from Afghanistan.|Ahli kimia menemukan warna baru yang kuat, di antaranya biru tua yang jauh lebih murah daripada yang lama, yang dibuat dari batu asal Afganistan.
+ Railroads could take a painter from Paris to the sea in a few hours.|Kereta api bisa membawa pelukis dari Paris ke laut dalam beberapa jam.
+ With everything ready in a small box, an artist could finish a picture in one morning.|Dengan semuanya siap dalam kotak kecil, seorang seniman bisa menyelesaikan lukisan dalam satu pagi.
+ Many visitors to the first exhibitions laughed, because the pictures looked unfinished to them.|Banyak pengunjung pameran pertama tertawa, karena lukisannya tampak belum selesai bagi mereka.
~ powder = bubuk
~ indoors = di dalam ruangan
~ cap = tutup
~ field = ladang
~ remarked = berkata
~ exhibitions = pameran
? ide | What is the passage mainly about?
@ 6
= How a simple object influenced painting
- The childhood of John Rand
- Why oil paint is better than other paint
- The most famous rivers painted in France
! "This small invention helped to change the history of art" adalah intinya.
? hubung | Why did most artists work indoors before 1841?
@ 3
= Their paint was hard to carry and keep.
- The light outside changed too fast.
- They were not allowed to paint in public.
- Animal skin became too hot in the sun.
! Kantongnya pecah dan catnya cepat kering, "so most artists worked indoors".
? rinci | What was important about the design of the tube?
@ 4,5
= It could be closed after use.
- It was made from animal skin.
- It mixed the colors by itself.
- It was large enough for several painters to share.
! "With a cap that could be closed again", sehingga catnya tetap segar.
? kata | The word "fresh" in the passage is closest in meaning to
@ 5
= not dry
- brightly colored
- newly invented
- pleasant to smell
! Lawannya ada di kalimat 3: "the paint dried quickly". Jadi "fresh" di sini berarti belum kering.
? rujuk | The word "There" in the phrase "There they could paint" refers to
@ 7,8
= rivers, fields, and train stations
- museums in the United States
- the artists' rooms at home
- small bags and metal tubes
! "There" menunjuk tempat yang baru disebut di kalimat sebelumnya.
`);
  set(`
# Astronomi | What Happened to Pluto?
> For seventy-six years, schoolchildren learned that the solar system had nine planets.|Selama tujuh puluh enam tahun, anak sekolah belajar bahwa tata surya punya sembilan planet.
+ In 2006, the number changed to eight.|Tahun 2006, jumlahnya berubah menjadi delapan.
+ Pluto had not disappeared; astronomers had simply agreed on a clearer definition of the word "planet."|Pluto tidak menghilang; para astronom hanya menyepakati definisi yang lebih jelas untuk kata "planet".
> According to the new definition, a planet must travel around the Sun, be round, and be large enough to clear other objects from its path.|Menurut definisi baru, planet harus mengelilingi Matahari, berbentuk bulat, dan cukup besar untuk membersihkan benda lain dari lintasannya.
+ Pluto passes the first two tests but fails the third, because it shares its region with many other icy bodies.|Pluto lolos dua syarat pertama tetapi gagal di syarat ketiga, karena berbagi wilayah dengan banyak benda es lain.
+ It is now called a dwarf planet.|Sekarang Pluto disebut planet kerdil.
> The decision was not popular with everyone.|Keputusan itu tidak disukai semua orang.
+ Still, many scientists believe it was necessary, since telescopes were finding more and more objects similar to Pluto.|Meski begitu, banyak ilmuwan yakin keputusan itu perlu, karena teleskop terus menemukan benda-benda yang mirip Pluto.
> Pluto itself turned out to be far more interesting than anyone had expected.|Pluto sendiri ternyata jauh lebih menarik daripada dugaan siapa pun.
+ In July 2015, after a journey of more than nine years, the spacecraft New Horizons flew past it.|Pada Juli 2015, sesudah perjalanan lebih dari sembilan tahun, wahana New Horizons terbang melewatinya.
+ The photographs showed mountains of ice as high as the Rocky Mountains and a wide, pale plain in the shape of a heart.|Fotonya memperlihatkan pegunungan es setinggi Pegunungan Rocky dan dataran luas berwarna pucat berbentuk hati.
+ The ice of that plain is frozen nitrogen, and it moves slowly, like a glacier.|Es di dataran itu adalah nitrogen beku, dan bergerak pelan seperti gletser.
+ The spacecraft also carried a small part of the ashes of Clyde Tombaugh, a farmer's son from Kansas, who had discovered Pluto in 1930 before he had ever attended a university.|Wahana itu juga membawa sedikit abu Clyde Tombaugh, anak petani dari Kansas, yang menemukan Pluto pada tahun 1930 sebelum ia pernah kuliah.
~ solar system = tata surya
~ definition = definisi, batasan arti
~ path = lintasan
~ dwarf = kerdil
~ plain = dataran
~ ashes = abu jenazah
? rinci | What changed in 2006?
@ 3
= The meaning of the word "planet"
- The size of Pluto
- The path of Pluto around the Sun
- The number of telescopes in the world
! Pluto-nya tetap sama. Yang berubah definisinya: "a clearer definition of the word 'planet'".
? rinci | Why is Pluto not called a planet today?
@ 4,5
= There are many other objects in its area.
- It does not travel around the Sun.
- It is not round like the other planets.
- It is too far away to be seen with a telescope.
! Pluto lolos dua syarat pertama (mengelilingi Matahari dan bulat), jadi dua pilihan itu salah. Yang gagal syarat ketiga.
? kata | The word "region" in the passage is closest in meaning to
@ 5
= area
- light
- name
- weight
! "Shares its region" berarti berbagi wilayah.
? hubung | Why did many scientists think the decision was necessary?
@ 8
= More objects like Pluto were being found.
- Schools wanted a shorter list of planets.
- Pluto was becoming smaller every year.
- The old telescopes were no longer working.
! Kata "since" di sini berarti karena: teleskop terus menemukan benda serupa. Tanpa definisi baru, daftar planet akan terus bertambah.
? simpul | What can be inferred about people's reaction to the decision?
@ 7
= Some people were unhappy with it.
- Nobody outside science heard about it.
- Most children agreed with it at once.
- Astronomers changed it back a year later.
! "Not popular with everyone" adalah cara halus mengatakan sebagian orang tidak suka.
`);
  set(`
# Kesehatan | The Doctor Who Washed His Hands
> In the 1840s, a young doctor named Ignaz Semmelweis worked in a hospital in Vienna.|Pada 1840-an, dokter muda bernama Ignaz Semmelweis bekerja di sebuah rumah sakit di Wina.
+ He was troubled by a mystery.|Dia terganggu oleh sebuah misteri.
+ In one part of the hospital, doctors helped mothers give birth, and many of the women died of fever.|Di satu bagian rumah sakit, dokter membantu ibu melahirkan, dan banyak ibu meninggal karena demam.
+ In another part, where midwives worked, far fewer women died.|Di bagian lain, tempat para bidan bekerja, jauh lebih sedikit ibu yang meninggal.
> Semmelweis noticed that the doctors often came directly from examining dead bodies.|Semmelweis memperhatikan bahwa para dokter sering datang langsung setelah memeriksa mayat.
+ He suspected that they carried something harmful on their hands, so he ordered them to wash with a chlorine solution.|Dia curiga mereka membawa sesuatu yang berbahaya di tangan, jadi dia memerintahkan mereka mencuci tangan dengan larutan klorin.
+ The number of deaths dropped sharply.|Jumlah kematian turun tajam.
> Sadly, most doctors at the time rejected his idea.|Sayangnya, sebagian besar dokter saat itu menolak gagasannya.
+ Germs had not yet been discovered as a cause of disease, and he could not explain why washing worked.|Kuman belum dikenal sebagai penyebab penyakit, dan dia tidak bisa menjelaskan mengapa mencuci tangan berhasil.
> Semmelweis became bitter.|Semmelweis menjadi getir.
+ He wrote angry letters in which he called well-known doctors murderers, and this did not help him.|Ia menulis surat-surat marah yang menyebut dokter-dokter terkenal pembunuh, dan ini tidak menolongnya.
+ In 1865, he was taken to a mental hospital, and he died there two weeks later of an infected wound, the same kind of illness that he had tried to prevent.|Pada tahun 1865 ia dibawa ke rumah sakit jiwa, dan meninggal di sana dua minggu kemudian karena luka yang terinfeksi, jenis penyakit yang sama dengan yang ia coba cegah.
+ In those years, Louis Pasteur in France was showing what tiny living things can do, and an English surgeon, Joseph Lister, began to clean wounds with acid.|Pada tahun-tahun itu Louis Pasteur di Prancis sedang menunjukkan apa yang bisa dilakukan makhluk hidup mungil, dan seorang ahli bedah Inggris, Joseph Lister, mulai membersihkan luka dengan asam.
+ Within a few decades, clean hands had become a rule in every hospital.|Dalam beberapa dekade, tangan bersih menjadi aturan di setiap rumah sakit.
~ midwives = bidan
~ suspect = mencurigai, menduga
~ harmful = berbahaya
~ germ = kuman
~ bitter = getir
~ wound = luka
? rinci | What mystery troubled Semmelweis?
@ 3,4
= Death rates were different in two parts of the hospital.
- Midwives refused to work with doctors.
- Some mothers had fever before they came to Vienna.
- Doctors did not know how to examine patients.
! Bagian dokter banyak kematian, bagian bidan jauh lebih sedikit. Perbedaan itulah misterinya.
? hubung | What did Semmelweis believe caused the deaths?
@ 6
= Something on the doctors' hands
- A chlorine solution
- The cold weather in Vienna
- Poor food in one part of the hospital
! "He suspected that they carried something harmful on their hands." Klorin adalah solusinya, bukan penyebabnya.
? kata | The word "sharply" in the passage is closest in meaning to
@ 7
= quickly and by a large amount
- slowly and with difficulty
- painfully
- in secret
! "Dropped sharply" berarti turun tajam: cepat dan banyak.
? hubung | Why did other doctors reject the idea?
@ 8,9
= He could not give a reason for its success.
- Washing took too much of their time.
- It did not reduce the number of deaths.
- He was not a real doctor.
! "He could not explain why washing worked." Penurunan kematiannya nyata, jadi pilihan ketiga salah.
? simpul | What can be inferred about the midwives?
@ 4,5
= They did not usually examine dead bodies.
- They had better medicine than the doctors.
- They already used a chlorine solution.
- They had more patients than the doctors.
! Dokter membawa penyakit dari mayat, sedangkan di bagian bidan kematian sedikit. Kesimpulannya, bidan tidak menangani mayat.
`);
  set(`
# Bahasa | How New Languages Are Born
> When groups of people who speak different languages must work together, they often create a pidgin.|Saat kelompok orang yang berbeda bahasa harus bekerja bersama, mereka sering menciptakan pijin.
+ A pidgin has a small vocabulary and simple grammar, and it is nobody's first language.|Pijin punya kosakata sedikit dan tata bahasa sederhana, dan bukan bahasa ibu siapa pun.
+ People use it for limited purposes, such as trade.|Orang memakainya untuk keperluan terbatas, misalnya berdagang.
> Something remarkable happens when children grow up hearing a pidgin every day.|Sesuatu yang luar biasa terjadi saat anak-anak tumbuh mendengar pijin setiap hari.
+ They do not simply copy it.|Mereka tidak sekadar menirunya.
+ They add new words and regular grammar until it can express anything that people want to say.|Mereka menambahkan kata baru dan tata bahasa yang teratur sampai bahasa itu bisa mengungkapkan apa saja.
+ The result is called a creole, and it is as complete as any other language.|Hasilnya disebut kreol, dan kreol sama lengkapnya dengan bahasa lain.
> Tok Pisin, which began as a pidgin, is now one of the official languages of Papua New Guinea.|Tok Pisin, yang bermula sebagai pijin, kini menjadi salah satu bahasa resmi Papua Nugini.
+ It is used in newspapers, on the radio, and in parliament.|Bahasa itu dipakai di koran, radio, dan parlemen.
> An example with signs instead of sounds comes from Nicaragua.|Contoh yang memakai isyarat, bukan bunyi, datang dari Nikaragua.
+ Before the late 1970s, deaf children there lived at home and used only a few simple gestures with their families.|Sebelum akhir 1970-an anak-anak tuli di sana tinggal di rumah dan hanya memakai beberapa gerak tangan sederhana dengan keluarganya.
+ Then the first large schools for them were opened.|Lalu sekolah besar pertama untuk mereka dibuka.
+ The teachers tried to teach Spanish words, without much success, but on the playground and in the buses the children put their gestures together.|Para guru mencoba mengajarkan kata Spanyol, tanpa banyak hasil, tetapi di tempat bermain dan di bus anak-anak itu menggabungkan gerak tangannya.
+ The younger ones who came later made the signs quicker and gave them clear rules.|Anak-anak lebih muda yang datang belakangan membuat isyaratnya lebih cepat dan memberinya aturan yang jelas.
+ In a few years a full language had appeared, and no adult had planned it.|Dalam beberapa tahun muncullah bahasa yang utuh, dan tidak ada orang dewasa yang merencanakannya.
~ vocabulary = kosakata
~ limited = terbatas
~ remarkable = luar biasa
~ express = mengungkapkan
~ gestures = gerak tangan
~ deaf = tuli
? ide | What does the passage mainly discuss?
@ 1,7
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
- It is the only language that traders can speak.
! "It is nobody's first language." Kosakatanya justru sedikit.
? kata | The word "remarkable" in the passage is closest in meaning to
@ 4
= surprising
- difficult
- common
- noisy
! "Remarkable" berarti luar biasa atau mengejutkan.
? rinci | What do children do to a pidgin?
@ 5,6
= They make it richer and more regular.
- They copy it without making any change.
- They stop using it when they start school.
- They replace it with their parents' language.
! Mereka menambah kata dan tata bahasa. Kalimat 5 membantah pilihan "copy".
? tujuan | Why does the author mention newspapers, radio, and parliament?
@ 8,9
= To show that Tok Pisin is used for serious purposes
- To explain why Tok Pisin is hard to learn
- To compare Tok Pisin with English and German
- To suggest that pidgins should be taught in school
! Bahasa yang dulu hanya untuk keperluan terbatas kini dipakai di lembaga resmi. Contoh itu membuktikan kelengkapannya.
`);
  set(`
# Geologi | The Year Without a Summer
> In April 1815, Mount Tambora, on the Indonesian island of Sumbawa, erupted.|Pada April 1815, Gunung Tambora di Pulau Sumbawa, Indonesia, meletus.
+ It was the most powerful eruption in recorded history.|Itu letusan paling dahsyat dalam sejarah yang tercatat.
+ Tens of thousands of people died, many of them from hunger after ash destroyed their crops.|Puluhan ribu orang meninggal, banyak di antaranya karena kelaparan setelah abu menghancurkan tanaman pangan mereka.
> The effects reached far beyond Indonesia.|Dampaknya menjangkau jauh melampaui Indonesia.
+ Gas from the volcano rose high into the air, spread around the world, and blocked part of the Sun's light.|Gas dari gunung itu naik tinggi ke udara, menyebar ke seluruh dunia, dan menghalangi sebagian cahaya Matahari.
+ In 1816, snow fell in June in the northeastern United States, and crops failed across much of Europe.|Tahun 1816, salju turun pada bulan Juni di timur laut Amerika Serikat, dan panen gagal di sebagian besar Eropa.
> People at the time did not know the cause.|Orang pada masa itu tidak tahu penyebabnya.
+ Only in the twentieth century did scientists connect the cold summer with a volcano on the other side of the world.|Baru pada abad kedua puluh para ilmuwan menghubungkan musim panas yang dingin itu dengan gunung berapi di belahan dunia lain.
> The strange weather left its mark in unexpected places.|Cuaca aneh itu meninggalkan jejak di tempat yang tidak terduga.
+ In New England, many farmers gave up after the cold summer and moved west to Ohio and Indiana.|Di New England banyak petani menyerah sesudah musim panas yang dingin itu dan pindah ke barat, ke Ohio dan Indiana.
+ At a lake in Switzerland, a group of young English writers had to stay indoors because of the rain.|Di tepi sebuah danau di Swiss, sekelompok penulis muda Inggris harus tinggal di dalam rumah karena hujan.
+ They passed the time with ghost stories, and one of them, Mary Shelley, who was only eighteen, began to write Frankenstein.|Mereka mengisi waktu dengan cerita hantu, dan salah satunya, Mary Shelley, yang baru delapan belas tahun, mulai menulis Frankenstein.
+ In Germany, food for horses became so expensive that an inventor may have been led to build a machine with two wheels, which a person pushed with the feet.|Di Jerman pakan kuda menjadi begitu mahal sehingga seorang penemu mungkin terdorong membuat mesin beroda dua, yang didorong orang dengan kakinya.
+ It was an ancestor of the bicycle.|Mesin itu nenek moyang sepeda.
~ erupt = meletus
~ ash = abu
~ crop = tanaman pangan, hasil panen
~ block = menghalangi
~ gave up = menyerah
~ ancestor = nenek moyang
? ide | What is the main idea of the passage?
@ 4
= One eruption affected weather around the world.
- Snow is common in the United States in June.
- Volcanoes are easier to predict than before.
- Indonesia has more volcanoes than Europe.
! "The effects reached far beyond Indonesia" lalu dijelaskan dampaknya ke cuaca dunia.
? rinci | According to the passage, what caused many deaths after the eruption?
@ 3
= A lack of food
- Very cold weather
- Dirty drinking water
- Diseases brought by ships from Europe
! "From hunger after ash destroyed their crops." "Hunger" sama dengan "a lack of food".
? hubung | How did the eruption make other countries colder?
@ 5
= Gas in the air reduced sunlight.
- Ash covered the ground like snow.
- Cold wind came from the volcano.
- The sea around Sumbawa froze.
! Gasnya "blocked part of the Sun's light". Lebih sedikit cahaya berarti lebih dingin.
? kata | The word "failed" in the passage is closest in meaning to
@ 6
= did not grow well
- were sold cheaply
- were stolen
- arrived too early
! "Crops failed" berarti panennya gagal, tanamannya tidak tumbuh baik.
? simpul | What can be inferred about people in Europe in 1816?
@ 7,8
= They did not connect the cold weather with Tambora.
- They had read detailed reports about Tambora.
- They enjoyed a longer winter holiday that year.
- They moved to Indonesia to find food.
! "People at the time did not know the cause", dan hubungannya baru ditemukan pada abad ke-20.
`);
  set(`
# Pendidikan | The Power of Testing Yourself
> Ask students how they prepare for a test, and most will say that they read their notes again and again.|Tanya mahasiswa bagaimana mereka bersiap untuk ujian, dan sebagian besar akan bilang membaca catatan berulang-ulang.
+ Rereading feels effective, because the material becomes familiar.|Membaca ulang terasa manjur, karena materinya menjadi akrab.
+ Unfortunately, recognizing a sentence is not the same as remembering it.|Sayangnya, mengenali sebuah kalimat tidak sama dengan mengingatnya.
> In a well-known study from 2006, one group of students read a text four times, while another group read it once and then tried three times to write down what they remembered.|Dalam sebuah penelitian terkenal tahun 2006, satu kelompok mahasiswa membaca teks empat kali, sedangkan kelompok lain membacanya sekali lalu tiga kali mencoba menuliskan yang mereka ingat.
+ Five minutes later, the first group performed somewhat better.|Lima menit kemudian, kelompok pertama sedikit lebih baik.
+ After one week, however, the second group remembered much more.|Namun setelah seminggu, kelompok kedua mengingat jauh lebih banyak.
> The effort of pulling information out of memory seems to make that memory stronger.|Upaya menarik informasi keluar dari ingatan tampaknya membuat ingatan itu lebih kuat.
+ Therefore, a short quiz is not only a way to measure learning; it is also a way to learn.|Karena itu, kuis singkat bukan hanya cara mengukur belajar, melainkan juga cara belajar.
> The spacing of the work is important as well.|Jarak antarwaktu belajar juga penting.
+ Students who study for one hour on three different days usually remember more than those who study for three hours on one day.|Siswa yang belajar satu jam pada tiga hari berbeda biasanya mengingat lebih banyak daripada yang belajar tiga jam dalam satu hari.
+ Between the sessions they forget a little, and the work of finding the information again makes it last.|Di antara sesinya mereka lupa sedikit, dan usaha menemukan kembali informasinya membuatnya bertahan.
+ Such methods feel slow and uncomfortable, and for this reason many learners do not trust them.|Cara seperti ini terasa lambat dan tidak nyaman, dan karena itu banyak pelajar tidak mempercayainya.
+ A simple plan is enough: close the book, write down three important points, and look only afterward to see what was missing.|Rencana sederhana sudah cukup: tutup bukunya, tulis tiga hal penting, dan baru sesudahnya lihat apa yang terlewat.
~ familiar = akrab, dikenal
~ recognize = mengenali
~ effort = usaha
~ measure = mengukur
~ sessions = sesi
~ last = bertahan
? ide | What is the main point of the passage?
@ 7,8
= Trying to recall information improves learning.
- Students should read each text exactly four times.
- Tests make students too nervous to learn.
- Taking good notes is the most important skill for a student.
! Paragraf terakhir merangkumnya: mengeluarkan informasi dari ingatan membuat ingatan lebih kuat.
? hubung | Why does rereading feel effective?
@ 2
= The text becomes easy to recognize.
- The text becomes shorter each time.
- Students usually get a higher score a week later.
- Teachers tell students that it works.
! "Because the material becomes familiar." Terasa akrab, tetapi belum tentu diingat.
? rinci | What happened after one week?
@ 6
= The group that had tested itself did better.
- The group that had read four times did better.
- Both groups remembered the same amount.
- Neither group could remember anything about the text.
! Kelompok kedua membaca sekali lalu menguji diri. Awas, hasil lima menit dan seminggu berlawanan.
? kata | The word "somewhat" in the passage is closest in meaning to
@ 5
= a little
- much
- surely
- hardly ever
! "Somewhat better" berarti sedikit lebih baik.
? tujuan | Why does the author use the word "however" in the passage?
@ 5,6
= To show that the result changed over time
- To give another example of the same result
- To explain how the students were chosen
- To repeat the most important point in the text
! "However" menandai pertentangan: di awal kelompok pertama unggul, seminggu kemudian kelompok kedua.
`);
  set(`
# Biologi | The Longest Journey
> The Arctic tern weighs only about one hundred grams, yet it makes the longest migration of any animal.|Dara laut Arktik beratnya hanya sekitar seratus gram, tetapi melakukan migrasi terpanjang di antara semua hewan.
+ Each year it flies from its breeding grounds in the far north to the seas around Antarctica and back again.|Setiap tahun burung ini terbang dari tempat berkembang biaknya di utara jauh ke laut di sekitar Antarktika, lalu kembali lagi.
> For a long time, nobody could say exactly how far the birds traveled.|Lama sekali tidak ada yang bisa memastikan sejauh apa burung ini terbang.
+ That changed when researchers attached tiny devices, each lighter than a small coin, to the legs of several terns.|Itu berubah ketika para peneliti memasang alat sangat kecil, masing-masing lebih ringan dari koin kecil, di kaki beberapa burung.
+ The results showed that some individuals covered more than seventy thousand kilometers in a year.|Hasilnya menunjukkan bahwa sebagian burung menempuh lebih dari tujuh puluh ribu kilometer dalam setahun.
> Surprisingly, the terns did not take the shortest route.|Yang mengejutkan, burung ini tidak mengambil rute terpendek.
+ Instead, they followed a huge S-shaped path across the Atlantic, which allowed them to use strong winds and save energy.|Sebaliknya, mereka mengikuti jalur besar berbentuk S melintasi Atlantik, yang memungkinkan mereka memanfaatkan angin kencang dan menghemat tenaga.
+ Because the birds spend summer at both ends of the planet, they probably see more daylight than any other creature.|Karena melewati musim panas di kedua ujung planet, burung ini mungkin melihat siang lebih banyak daripada makhluk lain mana pun.
> The journey is repeated every year of a long life.|Perjalanan itu diulang setiap tahun sepanjang umur yang panjang.
+ Some terns have been found alive thirty years after they were marked as chicks, and in that time such a bird may have flown as far as three trips to the Moon and back.|Beberapa dara laut ditemukan masih hidup tiga puluh tahun sesudah ditandai saat masih anak, dan selama itu seekor burung mungkin sudah terbang sejauh tiga kali pulang pergi ke Bulan.
+ The young birds learn the way quickly.|Burung mudanya cepat mengenal jalannya.
+ One chick that was marked in the north of England reached Australia only about three months after its first flight.|Seekor anak burung yang ditandai di Inggris utara sampai di Australia hanya sekitar tiga bulan sesudah terbang pertama kali.
+ At their nests the small birds are surprisingly brave.|Di sarangnya burung kecil ini ternyata sangat berani.
+ They dive at foxes, polar bears, and people who come too close.|Mereka menukik ke arah rubah, beruang kutub, dan orang yang datang terlalu dekat.
~ migration = perpindahan musiman
~ breeding ground = tempat berkembang biak
~ device = alat
~ route = rute
~ chick = anak burung
~ dive at = menukik ke arah
? ide | What does the passage mainly discuss?
@ 1,3
= The remarkable yearly trip of a small bird
- The dangers that birds face over the Atlantic
- How to attach devices to wild animals safely
- Why Antarctica is a good place for raising young birds
! Kalimat pertama memperkenalkan migrasinya, dan paragraf lain menjelaskan jarak serta rutenya.
? rinci | How did researchers learn the real distance?
@ 4,5
= By putting small devices on the birds
- By following the birds in airplanes
- By counting the birds in Antarctica
- By studying maps of winds over the Atlantic
! "Attached tiny devices ... to the legs of several terns", lalu hasilnya menunjukkan jaraknya.
? kata | The word "covered" in the passage is closest in meaning to
@ 5
= traveled
- hid
- protected
- counted
! "Cover" biasanya berarti menutupi, tetapi "cover a distance" berarti menempuh jarak.
? hubung | Why do the terns take a longer route?
@ 7
= The winds there help them use less energy.
- There is more food along the coast.
- They want to avoid the cold weather.
- They cannot find their way in a straight line.
! "Which allowed them to use strong winds and save energy." Di jalur yang lebih jauh ada angin kencang yang membantu, jadi tenaganya hemat.
? simpul | Why do terns probably see so much daylight?
@ 8
= They are always near the poles during the long summer days.
- They fly above the clouds.
- They sleep only while flying at night.
- They cross the Atlantic faster than other birds do.
! Musim panas di dekat kutub siangnya sangat panjang. Burung ini mengalaminya dua kali setahun.
`);
  set(`
# Geografi kota | Hot Cities
> On a summer evening, the center of a large city may be several degrees warmer than the villages around it.|Pada malam musim panas, pusat kota besar bisa beberapa derajat lebih hangat daripada desa di sekitarnya.
+ Scientists call this difference the urban heat island effect.|Para ilmuwan menyebut perbedaan ini efek pulau panas perkotaan.
> Several factors are responsible.|Ada beberapa faktor penyebabnya.
+ Dark materials such as asphalt absorb sunlight during the day and release it slowly as heat after sunset.|Bahan gelap seperti aspal menyerap sinar matahari di siang hari dan melepaskannya perlahan sebagai panas setelah matahari terbenam.
+ Tall buildings trap this heat and block the wind.|Gedung tinggi menjebak panas ini dan menghalangi angin.
+ In addition, cars and air conditioners produce heat of their own.|Selain itu, mobil dan pendingin ruangan menghasilkan panas sendiri.
+ Meanwhile, cities have fewer trees, which normally cool the air by releasing water from their leaves.|Sementara itu, kota punya lebih sedikit pohon, yang biasanya mendinginkan udara dengan melepaskan air dari daunnya.
> The problem is serious, since extreme heat can be deadly for elderly people.|Masalah ini serius, karena panas ekstrem bisa mematikan bagi orang lanjut usia.
+ Some solutions, however, are fairly simple.|Namun sebagian solusinya cukup sederhana.
+ Cities can plant more trees, paint roofs white so that they reflect sunlight, and leave open spaces for wind to pass through.|Kota bisa menanam lebih banyak pohon, mengecat atap putih supaya memantulkan sinar matahari, dan menyisakan ruang terbuka agar angin bisa lewat.
+ The Colombian city of Medellin gives an example.|Kota Medellin di Kolombia memberi contoh.
+ Beginning in 2016, it planted thousands of trees and other plants along its main roads and rivers, and people without work were trained as gardeners.|Mulai tahun 2016 kota itu menanam ribuan pohon dan tanaman lain di sepanjang jalan utama dan sungainya, dan orang yang tidak punya pekerjaan dilatih menjadi tukang kebun.
+ In a few years the air along these green paths became about two degrees cooler.|Dalam beberapa tahun udara di sepanjang jalur hijau ini menjadi sekitar dua derajat lebih sejuk.
+ A city can also help at once: in some places libraries and schools stay open as cool rooms on the hottest days, and neighbors are asked to visit people who live alone.|Sebuah kota juga bisa membantu saat itu juga: di beberapa tempat perpustakaan dan sekolah tetap buka sebagai ruang sejuk pada hari terpanas, dan tetangga diminta menengok orang yang tinggal sendirian.
~ absorb = menyerap
~ release = melepaskan
~ trap = menjebak
~ reflect = memantulkan
~ trained = dilatih
~ solutions = penyelesaian
? rinci | What is the urban heat island effect?
@ 1,2
= A temperature difference between cities and nearby areas
- A warm island near a large city
- A period of hot weather that lasts several days
- An increase in the use of air conditioners
! Definisinya ada di kalimat 1, lalu diberi nama di kalimat 2.
? kecuali | Which of the following is NOT given as a cause of heat in cities?
@ 4,5,6,7
= White roofs
- Dark materials
- Tall buildings
- Air conditioners
! Atap putih adalah solusi karena memantulkan sinar matahari, bukan penyebab.
? kata | The word "elderly" in the passage is closest in meaning to
@ 8
= old
- poor
- sick
- busy
! "Elderly people" berarti orang lanjut usia.
? hubung | How do trees normally lower the temperature?
@ 7
= They release water into the air.
- They absorb the heat of car engines.
- They reflect sunlight like a mirror.
- They stop warm wind from entering the city.
! "Which normally cool the air by releasing water from their leaves." Pohon melepaskan air dari daunnya, dan itu mendinginkan udara.
? tujuan | What is the purpose of the last paragraph?
@ 8,9,10
= To explain the importance of the problem and possible answers
- To argue that cities should stop growing
- To describe how the effect was first discovered
- To show that nothing can be done about heat in large cities
! Paragraf terakhir menyebut bahayanya (serius) lalu solusinya. Pilihan terakhir bertentangan dengan "fairly simple".
`);
  set(`
# Arkeologi | A Clock Inside Dead Things
> How do archaeologists know the age of an old bone or a piece of wood?|Bagaimana arkeolog mengetahui umur tulang tua atau sepotong kayu?
+ One method was developed in the late 1940s by the American chemist Willard Libby.|Satu metode dikembangkan pada akhir 1940-an oleh ahli kimia Amerika, Willard Libby.
> All living things take in carbon, and a tiny part of it is a radioactive form called carbon-14.|Semua makhluk hidup menyerap karbon, dan sebagian sangat kecil darinya adalah bentuk radioaktif bernama karbon-14.
+ When a plant or an animal dies, it stops taking in carbon, and the carbon-14 already inside it slowly disappears.|Saat tumbuhan atau hewan mati, ia berhenti menyerap karbon, dan karbon-14 yang sudah ada di dalamnya perlahan menghilang.
+ After about 5,700 years, only half of the original amount remains.|Setelah sekitar 5.700 tahun, hanya tersisa setengah dari jumlah semula.
+ By measuring what is left, scientists can calculate when the plant or animal died.|Dengan mengukur sisanya, ilmuwan bisa menghitung kapan tumbuhan atau hewan itu mati.
> The method has limits.|Metode ini punya batas.
+ It cannot date stone or metal, which were never alive, and it does not work well for objects older than about fifty thousand years, because almost no carbon-14 is left in them.|Metode ini tidak bisa menentukan umur batu atau logam, yang tidak pernah hidup, dan kurang berhasil untuk benda yang lebih tua dari sekitar lima puluh ribu tahun, karena hampir tidak ada karbon-14 yang tersisa.
+ Nevertheless, it transformed archaeology.|Meski begitu, metode ini mengubah arkeologi.
> When two hikers found a body in the ice of the Alps in 1991, the police thought that a climber had died there a few years earlier.|Saat dua pendaki menemukan mayat di es Pegunungan Alpen pada tahun 1991, polisi mengira seorang pemanjat meninggal di sana beberapa tahun sebelumnya.
+ Carbon-14 showed that the man had lived more than five thousand years ago.|Karbon-14 menunjukkan bahwa orang itu hidup lebih dari lima ribu tahun yang lalu.
+ To make such dates more exact, scientists compare them with the rings of very old trees, since each ring keeps the carbon of one particular year.|Supaya tanggal seperti itu lebih tepat, para ilmuwan membandingkannya dengan lingkaran pohon yang sangat tua, karena setiap lingkaran menyimpan karbon dari satu tahun tertentu.
+ This is necessary because the amount of carbon-14 in the air has not always been the same.|Ini perlu karena jumlah karbon-14 di udara tidak selalu sama.
+ Libby received the Nobel Prize in 1960, and today a piece no larger than a grain of rice is enough for a test.|Libby menerima Hadiah Nobel pada tahun 1960, dan sekarang potongan yang tidak lebih besar daripada sebutir beras sudah cukup untuk satu pengujian.
~ method = metode, cara
~ remain = tersisa
~ calculate = menghitung
~ limit = batas
~ hikers = pendaki
~ exact = tepat
? ide | What is the passage mainly about?
@ 1,2
= A way to find the age of ancient objects
- The life and work of Willard Libby
- Why some animals live longer than others
- How carbon is used to make modern metal tools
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
@ 8
= Metal was never alive.
- Metal is too heavy to measure.
- Metal contains too much carbon-14.
- Metal is always older than fifty thousand years.
! "Stone or metal, which were never alive." Metode ini bergantung pada karbon yang diserap makhluk hidup.
? kata | The word "transformed" in the passage is closest in meaning to
@ 9
= completely changed
- carefully studied
- nearly ended
- clearly named
! "Transform" berarti mengubah secara besar.
`);
  set(`
# Ekologi | Sea Otters and the Kelp Forest
> Off the west coast of North America, forests of kelp, a giant brown seaweed, grow up from the ocean floor.|Di lepas pantai barat Amerika Utara, hutan kelp, rumput laut cokelat raksasa, tumbuh dari dasar laut.
+ They shelter hundreds of kinds of fish and other animals.|Hutan ini menaungi ratusan jenis ikan dan hewan lain.
> In the eighteenth and nineteenth centuries, hunters killed almost all of the sea otters in this region for their thick fur.|Pada abad kedelapan belas dan kesembilan belas, pemburu membunuh hampir semua berang-berang laut di wilayah ini demi bulunya yang tebal.
+ No one expected what followed.|Tidak ada yang menduga kelanjutannya.
+ Otters eat sea urchins, small round animals covered with spines, and urchins eat kelp.|Berang-berang memakan bulu babi, hewan bulat kecil berduri, dan bulu babi memakan kelp.
+ Without otters, the urchins multiplied and ate entire forests, leaving the ocean floor bare.|Tanpa berang-berang, bulu babi berkembang biak dan memakan habis seluruh hutan, menyisakan dasar laut yang gundul.
+ The fish that depended on the kelp disappeared as well.|Ikan yang bergantung pada kelp juga menghilang.
> When laws finally protected the otters and their numbers grew, the kelp returned.|Ketika hukum akhirnya melindungi berang-berang dan jumlahnya bertambah, kelp kembali tumbuh.
+ Ecologists call an animal like the otter a keystone species: one whose influence is far greater than its numbers would suggest.|Ahli ekologi menyebut hewan seperti berang-berang spesies kunci: spesies yang pengaruhnya jauh lebih besar daripada jumlahnya.
> The return of the otters began with a surprise.|Kembalinya berang-berang laut dimulai dengan sebuah kejutan.
+ In 1911, when hunting was forbidden, perhaps two thousand were left in the whole Pacific, and people believed that none had survived in California.|Pada tahun 1911, saat perburuan dilarang, mungkin tersisa dua ribu ekor di seluruh Pasifik, dan orang mengira tidak ada yang selamat di California.
+ Then, in 1938, a man who was trying out a telescope at his house near Monterey saw a group of them floating in the kelp.|Lalu pada tahun 1938 seorang lelaki yang sedang mencoba teleskop di rumahnya di dekat Monterey melihat sekawanan berang-berang mengapung di antara kelp.
+ All the otters of that coast today come from this small group.|Semua berang-berang di pantai itu sekarang berasal dari kawanan kecil ini.
+ An otter must eat about a quarter of its own weight every day, so even a few of them can keep the urchins under control.|Seekor berang-berang harus makan sekitar seperempat berat tubuhnya setiap hari, jadi beberapa ekor saja sudah bisa mengendalikan jumlah bulu babi.
~ seaweed = rumput laut
~ shelter = menaungi, melindungi
~ multiply = berkembang biak
~ bare = gundul, kosong
~ forbidden = dilarang
~ under control = terkendali
? ide | What is the main idea of the passage?
@ 9
= One species can control the health of a whole ecosystem.
- Hunting sea otters was an important business.
- Kelp grows faster than any other plant in the ocean.
- Sea urchins should be removed from the ocean floor.
! Seluruh cerita berang-berang menjadi contoh untuk definisi di kalimat terakhir: spesies kunci.
? hubung | What happened as a direct result of the loss of otters?
@ 6
= The number of urchins increased.
- The kelp became taller.
- The fish began to eat urchins.
- Hunters started to collect seaweed.
! Urutannya: berang-berang hilang, bulu babi bertambah, kelp habis, ikan hilang. Yang langsung adalah bulu babi bertambah.
? kata | The word "bare" in the passage is closest in meaning to
@ 6
= empty
- deep
- dirty
- cold
! Hutannya habis dimakan, jadi dasar laut kosong tanpa tumbuhan.
? hubung | Why did the kelp return?
@ 8
= More otters ate the urchins again.
- People planted new kelp by hand.
- The fish moved to another region.
- The ocean became warmer after the hunting ended.
! Berang-berang dilindungi dan bertambah, lalu memakan bulu babi, sehingga kelp bisa tumbuh.
? simpul | According to the definition in the passage, which animal would be a keystone species?
@ 9
= A small group of animals that many others depend on
- The largest animal in an ocean
- The most common fish in a river
- An animal that is hunted for its fur or its meat
! Kuncinya: pengaruhnya jauh lebih besar daripada jumlahnya. Ukuran atau banyaknya bukan syarat.
`);
  set(`
# Sosiologi | The Bicycle and Freedom
> The bicycle that we know today, with two wheels of equal size and a chain, appeared in England in 1885.|Sepeda seperti yang kita kenal sekarang, dengan dua roda sama besar dan rantai, muncul di Inggris pada 1885.
+ Earlier models had an enormous front wheel, and falling from one could cause serious injury.|Model sebelumnya punya roda depan sangat besar, dan jatuh darinya bisa menyebabkan cedera parah.
+ The new design was therefore sold as the "safety bicycle."|Karena itu desain baru dijual dengan nama "sepeda aman".
> Its social effects went well beyond transportation.|Dampak sosialnya jauh melampaui urusan transportasi.
+ Workers could now live farther from their factories.|Pekerja kini bisa tinggal lebih jauh dari pabriknya.
+ People in villages met and married partners from more distant places.|Orang desa bertemu dan menikah dengan pasangan dari tempat yang lebih jauh.
+ For women, the change was especially significant.|Bagi perempuan, perubahannya terutama besar.
+ A woman with a bicycle could travel alone, without asking a husband or a brother to drive a carriage.|Perempuan yang punya sepeda bisa bepergian sendiri, tanpa meminta suami atau saudara laki-lakinya mengemudikan kereta kuda.
+ Because long, heavy skirts were dangerous near a turning wheel, many women also began to wear more practical clothing.|Karena rok panjang yang berat berbahaya di dekat roda yang berputar, banyak perempuan juga mulai memakai pakaian yang lebih praktis.
> In 1896, the American activist Susan B. Anthony said that the bicycle had done more to free women than anything else in the world.|Pada 1896, aktivis Amerika Susan B. Anthony berkata bahwa sepeda telah berbuat lebih banyak untuk membebaskan perempuan daripada hal lain di dunia.
> The new riders also changed the roads.|Para pengendara baru itu juga mengubah jalan.
+ American cyclists had a national club, and in the 1890s it demanded smooth streets, long before there were many cars to use them.|Para pesepeda Amerika punya perkumpulan nasional, dan pada tahun 1890-an perkumpulan itu menuntut jalan yang mulus, jauh sebelum ada banyak mobil yang memakainya.
+ The Wright brothers paid for their first experiments in flight with the money from their bicycle shop in Ohio.|Wright bersaudara membiayai percobaan terbang pertamanya dengan uang dari toko sepedanya di Ohio.
+ Some doctors warned that cycling would give women a tired and ugly "bicycle face," but the riders only laughed.|Beberapa dokter memperingatkan bahwa bersepeda akan memberi perempuan "wajah sepeda" yang lelah dan jelek, tetapi para pengendaranya hanya tertawa.
+ In some countries, the machine still has this power: where a school is far away, a girl who is given a bicycle is more likely to stay in school.|Di beberapa negara mesin ini masih punya kekuatan itu: di tempat yang sekolahnya jauh, anak perempuan yang diberi sepeda lebih mungkin terus bersekolah.
~ equal = sama
~ injury = cedera
~ significant = penting, besar
~ carriage = kereta kuda
~ smooth = mulus
~ warned = memperingatkan
? ide | What does the passage mainly discuss?
@ 4
= How a machine changed society
- Why early bicycles were dangerous
- The life of Susan B. Anthony
- How to choose a safe bicycle for daily travel
! "Its social effects went well beyond transportation" adalah gagasan utamanya. Model lama hanya latar belakang.
? hubung | Why was the 1885 model called the "safety bicycle"?
@ 2,3
= It was less dangerous than older models.
- It was sold only to women.
- It could not go very fast.
- It was tested by the government of England.
! Model lama bisa menyebabkan cedera parah, "therefore" desain baru dijual sebagai sepeda aman.
? kata | The word "significant" in the passage is closest in meaning to
@ 7
= important
- slow
- expensive
- unfair
! "Especially significant" berarti terutama penting atau besar.
? hubung | According to the passage, why did women's clothing change?
@ 9
= Long skirts were unsafe on a bicycle.
- Heavy cloth became too expensive.
- Factories required a new uniform.
- Women wanted to look like American activists.
! "Because long, heavy skirts were dangerous near a turning wheel." Rok panjang berbahaya di dekat roda yang berputar, jadi modelnya berubah.
? tujuan | Why does the author include the words of Susan B. Anthony?
@ 10
= To support the claim that bicycles gave women freedom
- To show that some people disliked bicycles
- To explain who designed the safety bicycle
- To give an example of a woman who was hurt by a bicycle
! Kutipan tokoh dipakai sebagai penguat pernyataan sebelumnya tentang kebebasan perempuan.
`);
  set(`
# Musik | Gamelan in Paris
> In 1889, millions of people visited a world fair in Paris, for which the Eiffel Tower had been built.|Tahun 1889, jutaan orang mengunjungi pekan raya dunia di Paris, yang untuk itulah Menara Eiffel dibangun.
+ Among the attractions was a small Javanese village, where musicians played gamelan, an orchestra made up mostly of bronze gongs and metal bars.|Salah satu daya tariknya adalah kampung Jawa kecil, tempat para musisi memainkan gamelan, orkes yang sebagian besar terdiri atas gong perunggu dan bilah logam.
> One of the visitors was Claude Debussy, a French composer in his twenties.|Salah satu pengunjungnya adalah Claude Debussy, komponis Prancis berusia dua puluhan.
+ He returned again and again to listen.|Dia datang berkali-kali untuk mendengarkan.
+ European music of the time was built on chords that move toward a clear ending.|Musik Eropa saat itu dibangun di atas akor yang bergerak menuju akhir yang jelas.
+ Gamelan was different: many layers of melody moved at different speeds and seemed to float in a circle.|Gamelan berbeda: banyak lapisan melodi bergerak dengan kecepatan berlainan dan seakan melayang berputar.
> Debussy never copied gamelan directly.|Debussy tidak pernah meniru gamelan secara langsung.
+ Nevertheless, many listeners hear its influence in piano pieces such as "Pagodes," written in 1903.|Meski begitu, banyak pendengar merasakan pengaruhnya dalam karya piano seperti "Pagodes" yang ditulis tahun 1903.
+ In a letter, he once reminded a friend that Javanese music could express every shade of meaning.|Dalam sepucuk surat, dia pernah mengingatkan seorang teman bahwa musik Jawa mampu mengungkapkan setiap nuansa makna.
> The sound was hard to bring to the piano, an instrument with fixed notes.|Bunyi itu sulit dibawa ke piano, alat musik dengan nada tetap.
+ Debussy found his own ways.|Debussy menemukan caranya sendiri.
+ He used scales of only five notes, let the low strings ring on like a great gong, and placed quick, light figures high above a slow melody.|Ia memakai tangga nada yang hanya terdiri dari lima nada, membiarkan senar rendah terus bergaung seperti gong besar, dan menaruh nada-nada cepat dan ringan tinggi di atas melodi yang lambat.
+ In 1900, a second fair brought gamelan players to Paris, and he went to hear them again.|Pada tahun 1900 pameran kedua mendatangkan pemain gamelan ke Paris, dan ia pergi mendengarkan mereka lagi.
+ Thirteen years later he wrote that, next to such drums and gongs, the music of Europe sounded like the noise of a traveling circus.|Tiga belas tahun kemudian ia menulis bahwa, di samping gendang dan gong seperti itu, musik Eropa terdengar seperti kebisingan sirkus keliling.
~ attraction = daya tarik
~ composer = komponis
~ layer = lapisan
~ influence = pengaruh
~ scales = tangga nada
~ ring on = terus bergaung
? ide | What is the passage mainly about?
@ 3,8
= How Javanese music influenced a French composer
- How the Eiffel Tower was built for a world fair
- The differences between bronze and other metals
- Why gamelan became more popular than piano music in Paris
! Menara Eiffel hanya latar. Tokoh dan pengaruh gamelan pada musiknya adalah intinya.
? rinci | According to the passage, how was gamelan different from European music?
@ 5,6
= Its melodies seemed to move in a circle.
- It was played much more loudly.
- It always moved toward a clear ending.
- It was performed by only one musician at a time.
! Musik Eropa menuju akhir yang jelas, sedangkan gamelan "seemed to float in a circle". Pilihan ketiga milik musik Eropa.
? simpul | What can be inferred from the fact that Debussy "returned again and again"?
@ 4
= He was deeply interested in the music.
- He worked at the world fair.
- He did not understand the first performance.
- He was teaching the Javanese musicians.
! Orang yang datang berkali-kali untuk mendengar berarti sangat tertarik.
? kata | The word "directly" in the passage is closest in meaning to
@ 7
= exactly as it was
- without permission
- very quickly
- in public
! "Never copied directly" berarti tidak menirunya persis, hanya terpengaruh.
? rujuk | The word "its" in "hear its influence" refers to
@ 7,8
= gamelan's
- the piano's
- the world fair's
- the friend's
! Kalimat sebelumnya membahas gamelan yang tidak ditiru langsung. Pengaruh gamelanlah yang terdengar.
`);
  set(`
# Ilmu kelautan | When Coral Turns White
> Coral reefs cover less than one percent of the ocean floor, but about a quarter of all sea species depend on them.|Terumbu karang menutupi kurang dari satu persen dasar laut, tetapi sekitar seperempat dari semua spesies laut bergantung padanya.
> A coral may look like a plant or a rock, yet it is a colony of tiny animals.|Karang mungkin tampak seperti tumbuhan atau batu, padahal merupakan koloni hewan sangat kecil.
+ Inside their bodies live even smaller algae.|Di dalam tubuhnya hidup alga yang lebih kecil lagi.
+ The algae use sunlight to produce food, and they share most of it with the coral.|Alga memakai sinar matahari untuk menghasilkan makanan, dan membagikan sebagian besarnya kepada karang.
+ They also give the coral its bright colors.|Alga juga memberi karang warna cerahnya.
> When the water becomes only one or two degrees warmer than usual for several weeks, this partnership breaks down.|Ketika air menjadi satu atau dua derajat saja lebih hangat dari biasanya selama beberapa minggu, kerja sama ini rusak.
+ The coral pushes the algae out and turns white, a process known as bleaching.|Karang mengeluarkan alganya dan memutih, proses yang dikenal sebagai pemutihan.
+ A bleached coral is not dead, but it is starving.|Karang yang memutih belum mati, tetapi sedang kelaparan.
+ If the water cools in time, the algae can return; if not, the coral dies.|Kalau airnya mendingin tepat waktu, alganya bisa kembali; kalau tidak, karangnya mati.
> Because oceans are warming, bleaching now happens far more often than it did forty years ago.|Karena lautan menghangat, pemutihan kini terjadi jauh lebih sering daripada empat puluh tahun lalu.
> Scientists are looking for ways to help.|Para ilmuwan mencari cara untuk membantu.
+ Some corals can stand warm water better than others, and their young are raised in tanks and then placed on damaged reefs.|Beberapa karang lebih tahan air hangat daripada yang lain, dan anak-anaknya dibesarkan di tangki lalu ditempatkan di terumbu yang rusak.
+ Near the Indonesian island of Sulawesi, workers have put thousands of small steel frames on the sea floor and fixed pieces of living coral to them.|Di dekat pulau Sulawesi di Indonesia, para pekerja menaruh ribuan rangka baja kecil di dasar laut dan memasang potongan karang hidup di atasnya.
+ After four years, these reefs were growing as fast as healthy ones nearby.|Sesudah empat tahun, terumbu ini tumbuh secepat terumbu sehat di dekatnya.
+ Such work is slow and expensive, however, and most experts agree that it cannot save the reefs if the water goes on getting warmer.|Namun pekerjaan seperti itu lambat dan mahal, dan kebanyakan ahli sepakat bahwa cara itu tidak bisa menyelamatkan terumbu kalau airnya terus memanas.
~ species = spesies
~ colony = koloni
~ partnership = kerja sama
~ starve = kelaparan
~ reefs = terumbu
~ damaged = rusak
? rinci | According to the passage, what is a coral?
@ 2
= A group of very small animals
- A plant that needs sunlight
- A kind of colorful rock
- A home built by fish and algae together
! "It is a colony of tiny animals." Tumbuhan dan batu hanya "look like", yaitu penampilannya.
? hubung | How do the algae help the coral?
@ 4
= They supply it with food.
- They keep the water cool.
- They protect it from hungry fish.
- They clean the sand from its surface every day.
! "Produce food, and they share most of it with the coral." Alga membuat makanan dan membagikan sebagian besarnya ke karang.
? kata | The phrase "breaks down" in the passage is closest in meaning to
@ 6
= stops working
- becomes smaller
- starts again
- moves deeper
! "Break down" untuk mesin atau kerja sama berarti rusak, berhenti berjalan.
? rinci | What is true about a coral that has just turned white?
@ 8,9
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
- Algae would become more expensive for people to buy.
! Seperempat spesies laut bergantung pada karang. Kalau karangnya hilang, mereka ikut terancam.
`);
  set(`
# Ekonomi | The Tulip Story
> In the 1630s, people in the Netherlands paid extraordinary prices for tulips.|Pada 1630-an, orang di Belanda membayar harga luar biasa untuk tulip.
+ The most admired flowers had petals with flames of color, and nobody knew how to produce them reliably.|Bunga yang paling dikagumi memiliki kelopak bercorak seperti lidah api, dan tidak ada yang tahu cara menghasilkannya dengan pasti.
+ We now know that a virus caused these patterns.|Kini kita tahu bahwa virus yang menyebabkan corak ini.
> Since tulips spend most of the year underground, traders bought and sold written promises to deliver bulbs later.|Karena tulip hampir sepanjang tahun berada di dalam tanah, pedagang memperjualbelikan janji tertulis untuk menyerahkan umbinya kelak.
+ Prices climbed through the winter of 1636.|Harganya naik terus sepanjang musim dingin 1636.
+ Then, in February 1637, buyers at one sale refused to pay, and within days the market had collapsed.|Lalu pada Februari 1637, para pembeli di satu penjualan menolak membayar, dan dalam hitungan hari pasarnya runtuh.
> For many years, writers claimed that the crash ruined the whole country.|Selama bertahun-tahun, para penulis menyatakan bahwa kejatuhan itu menghancurkan seluruh negeri.
+ Modern historians disagree.|Sejarawan modern tidak setuju.
+ After examining old contracts, they found that the trade involved a fairly small number of wealthy people, and that few of them lost everything.|Setelah memeriksa kontrak-kontrak lama, mereka menemukan bahwa perdagangan itu melibatkan cukup sedikit orang kaya, dan hanya sedikit yang kehilangan segalanya.
+ The story survives mainly because it is a useful warning.|Kisah itu bertahan terutama karena menjadi peringatan yang berguna.
> The flower had come a long way.|Bunga itu datang dari jauh.
+ Tulips grow wild in the mountains of Central Asia, and the sultans in Istanbul had loved them long before the first bulbs arrived in Dutch gardens around 1590.|Tulip tumbuh liar di pegunungan Asia Tengah, dan para sultan di Istanbul sudah mencintainya jauh sebelum umbi pertama tiba di kebun Belanda sekitar tahun 1590.
+ A tulip grown from a seed needs about seven years to flower, and a bulb makes only a few new bulbs each year.|Tulip yang ditanam dari biji butuh sekitar tujuh tahun untuk berbunga, dan satu umbi hanya menghasilkan beberapa umbi baru setiap tahun.
+ A beautiful kind could therefore not be produced quickly, no matter how much was offered for it.|Karena itu jenis yang indah tidak bisa diperbanyak dengan cepat, berapa pun yang ditawarkan untuknya.
+ The Dutch did not lose their love of the flower, and today they sell billions of bulbs every year.|Orang Belanda tidak kehilangan cintanya pada bunga itu, dan sekarang mereka menjual miliaran umbi setiap tahun.
~ extraordinary = luar biasa
~ bulb = umbi
~ collapse = runtuh
~ claim = menyatakan
~ wild = liar
~ offered = ditawarkan
? ide | What is the main purpose of the passage?
@ 7,8
= To compare a famous story with what historians found
- To explain how to grow colorful tulips
- To warn readers not to buy flowers in winter
- To describe daily life in the Netherlands today
! Bacaan menceritakan kisah populernya, lalu mengoreksinya: "Modern historians disagree."
? hubung | What caused the patterns on the most admired tulips?
@ 3
= A virus
- Cold winters
- A secret method
- A special kind of soil
! "A virus caused these patterns." Dulu tidak ada yang tahu, jadi bukan metode rahasia.
? kata | The word "collapsed" in the passage is closest in meaning to
@ 6
= suddenly failed
- slowly improved
- moved away
- opened again
! "The market had collapsed" berarti pasarnya runtuh tiba-tiba.
? rinci | What did modern historians learn from old contracts?
@ 9
= Not many people took part in the trade.
- Most Dutch families lost their homes.
- The prices of tulips never increased.
- The government had bought most of the bulbs.
! "A fairly small number of wealthy people", dan hanya sedikit yang kehilangan segalanya.
? simpul | What does the author suggest about the old version of the story?
@ 7,8,10
= It is exaggerated but still popular.
- It was written by the tulip traders.
- It is supported by new evidence.
- It has been forgotten by almost everyone.
! Sejarawan membantahnya, tetapi "the story survives". Jadi dilebih-lebihkan, namun tetap terkenal.
`);
  set(`
# Pertanian | The Seed Bank in the Ice
> On a frozen Norwegian island about 1,300 kilometers from the North Pole, a concrete door leads into a mountain.|Di sebuah pulau beku di Norwegia, sekitar 1.300 kilometer dari Kutub Utara, sebuah pintu beton menuju ke dalam gunung.
+ Behind it lies the Svalbard Global Seed Vault, which opened in 2008.|Di baliknya ada Svalbard Global Seed Vault, yang dibuka tahun 2008.
+ Its purpose is to protect the seeds of the world's food plants.|Tujuannya melindungi benih tanaman pangan dunia.
> Almost every country keeps its own collection of seeds, but such collections can be lost through war, flood, or simple lack of money.|Hampir setiap negara menyimpan koleksi benihnya sendiri, tetapi koleksi seperti itu bisa hilang karena perang, banjir, atau sekadar kekurangan dana.
+ Svalbard holds copies.|Svalbard menyimpan salinannya.
+ The location was chosen with care: the ground stays frozen all year, so the seeds would remain cold for a long time even if the electricity failed.|Lokasinya dipilih dengan cermat: tanahnya beku sepanjang tahun, jadi benih akan tetap dingin untuk waktu lama meskipun listriknya mati.
> The vault proved its value sooner than expected.|Gudang ini membuktikan nilainya lebih cepat dari perkiraan.
+ In 2015, scientists who had been forced by war to leave their center in Syria asked for some of their seeds back.|Tahun 2015, para ilmuwan yang terpaksa meninggalkan pusat penelitiannya di Suriah karena perang meminta kembali sebagian benihnya.
+ They planted them in Lebanon and Morocco, and later returned fresh copies to the ice.|Mereka menanamnya di Lebanon dan Maroko, lalu mengembalikan salinan baru ke dalam es.
> The idea of guarding seeds is not new.|Gagasan menjaga benih bukan hal baru.
+ In the 1920s and 1930s, the Russian scientist Nikolai Vavilov collected seeds on five continents and built a great seed bank in Leningrad.|Pada tahun 1920-an dan 1930-an ilmuwan Rusia Nikolai Vavilov mengumpulkan benih di lima benua dan membangun bank benih besar di Leningrad.
+ During the Second World War the city was surrounded for almost nine hundred days, and hundreds of thousands of people starved.|Selama Perang Dunia Kedua kota itu dikepung hampir sembilan ratus hari, dan ratusan ribu orang kelaparan.
+ The workers of the bank sat among tons of rice, corn, and wheat, and several died of hunger, but they did not eat the collection.|Para pekerja bank itu duduk di antara berton-ton padi, jagung, dan gandum, dan beberapa mati kelaparan, tetapi mereka tidak memakan koleksinya.
+ A forgotten sort of rice may hold the quality that farmers will need when a new disease appears.|Jenis padi yang terlupakan mungkin menyimpan sifat yang dibutuhkan petani saat penyakit baru muncul.
~ vault = gudang penyimpanan yang kuat
~ seed = benih
~ flood = banjir
~ location = lokasi
~ surrounded = dikepung
~ starved = kelaparan
? ide | What does the passage mainly describe?
@ 3
= A place that keeps food plants safe for the future
- A farm that grows plants near the North Pole
- A war that destroyed the food of many countries
- A new kind of seed that can grow in ice
! "Its purpose is to protect the seeds of the world's food plants." Benihnya disimpan, bukan ditanam, di sana.
? hubung | Why is the frozen ground an advantage?
@ 6
= It would keep the seeds cold without electricity.
- It makes the seeds grow faster.
- It stops people from visiting the island.
- It makes the mountain easier to dig into.
! "The seeds would remain cold for a long time even if the electricity failed." Walaupun listrik mati, benihnya tetap dingin lama karena tanahnya beku.
? kata | The phrase "with care" in the passage is closest in meaning to
@ 6
= after much thought
- in a hurry
- by accident
- with great sadness
! "Chosen with care" berarti dipilih dengan pertimbangan matang.
? tujuan | Why does the author mention Syria?
@ 7,8
= To give an example of the vault being useful
- To show where most seeds come from
- To explain why the vault was built in 2008
- To describe the best place for growing food plants
! Kalimat sebelumnya: "proved its value sooner than expected". Cerita Suriah adalah buktinya.
? rujuk | The word "them" in "They planted them" refers to
@ 8,9
= the seeds
- the scientists
- the countries
- the copies in the ice
! Yang ditanam di Lebanon dan Maroko adalah benih yang diminta kembali.
`);
  set(`
# Biologi | The Toughest Animal
> Tardigrades, sometimes called water bears, are animals with eight legs and a body usually less than one millimeter long.|Tardigrada, kadang disebut beruang air, adalah hewan berkaki delapan dengan tubuh biasanya kurang dari satu milimeter.
+ They live almost everywhere that is wet, from ocean mud to the moss on a garden wall.|Mereka hidup hampir di semua tempat basah, dari lumpur laut sampai lumut di tembok taman.
> What makes them famous is their ability to survive conditions that would kill nearly any other animal.|Yang membuatnya terkenal adalah kemampuannya bertahan dalam kondisi yang akan membunuh hampir semua hewan lain.
+ When its surroundings dry out, a tardigrade pulls in its legs, loses almost all of its water, and becomes a tiny dry ball.|Saat lingkungannya mengering, tardigrada menarik kakinya, kehilangan hampir semua airnya, dan menjadi bola kering yang sangat kecil.
+ In this state, its body activity falls to nearly zero.|Dalam keadaan ini, kegiatan tubuhnya turun hampir ke nol.
+ It can wait for years, and a single drop of water may bring it back to life within hours.|Ia bisa menunggu bertahun-tahun, dan setetes air bisa menghidupkannya kembali dalam hitungan jam.
> In 2007, European researchers sent dried tardigrades into space and exposed them to the vacuum outside the spacecraft.|Tahun 2007, peneliti Eropa mengirim tardigrada kering ke antariksa dan memaparkannya ke ruang hampa di luar pesawat.
+ Many were still alive when they returned.|Banyak yang masih hidup saat kembali.
+ Researchers hope that understanding this ability will one day allow vaccines to be stored without refrigerators.|Para peneliti berharap memahami kemampuan ini suatu hari memungkinkan vaksin disimpan tanpa lemari pendingin.
> How do they do it?|Bagaimana mereka melakukannya?
+ As it dries, the animal fills its cells with substances that hold everything in place, almost like glass.|Saat mengering, hewan ini mengisi selnya dengan zat yang menahan semuanya di tempat, hampir seperti kaca.
+ In addition, it has a protein that wraps around its DNA and protects it from radiation.|Selain itu, ia punya protein yang membungkus DNA-nya dan melindunginya dari radiasi.
+ When Japanese scientists put this protein into human cells in a laboratory, the cells suffered clearly less damage from X-rays.|Saat ilmuwan Jepang memasukkan protein ini ke sel manusia di laboratorium, sel itu jelas lebih sedikit rusak oleh sinar X.
+ A tardigrade is not impossible to kill, however.|Namun tardigrada bukan mustahil dibunuh.
+ While it is wet and active, hot water is dangerous to it, and most kinds live for only a few months.|Saat basah dan aktif, air panas berbahaya baginya, dan kebanyakan jenis hanya hidup beberapa bulan.
+ Its strength lies in its ability to stop and wait.|Kekuatannya terletak pada kemampuannya berhenti dan menunggu.
~ moss = lumut
~ survive = bertahan hidup
~ expose = memaparkan
~ vacuum = ruang hampa
~ wraps = membungkus
~ damage = kerusakan
? ide | What is the passage mainly about?
@ 3
= An animal that can survive extreme conditions
- The history of animals in space
- How small animals find food in ocean mud
- Why vaccines must be kept cold
! "Their ability to survive conditions that would kill nearly any other animal" adalah pokok bahasannya.
? rinci | What does a tardigrade do when its environment becomes dry?
@ 4
= It loses water and turns into a ball.
- It moves to a wetter place.
- It lays eggs under the moss.
- It drinks as much water as it can.
! "Pulls in its legs, loses almost all of its water, and becomes a tiny dry ball." Hewan ini kehilangan hampir semua airnya lalu mengerut menjadi bola kecil.
? rujuk | The phrase "this state" in the passage refers to
@ 4,5
= being a dry ball
- living in wet places
- being in space
- having eight legs
! "In this state" menunjuk keadaan yang baru dijelaskan di kalimat sebelumnya: menjadi bola kering.
? kata | The word "exposed" in the passage is closest in meaning to
@ 7
= left without protection
- carefully hidden
- quickly returned
- taught
! "Exposed them to the vacuum" berarti membiarkannya terkena ruang hampa tanpa pelindung.
? simpul | Why might tardigrades be useful for medicine?
@ 9
= They may show how to keep things safe in a dry form.
- They can be used to clean hospital equipment.
- They carry vaccines from one person to another.
- They can live inside a refrigerator for many years.
! Tardigrada bertahan dalam keadaan kering tanpa pendingin. Kalau caranya ditiru, vaksin mungkin bisa disimpan kering juga.
`);

  return { parts, tests, parse, part, set };
})();

if (typeof module !== "undefined") module.exports = READING;
