/* 30 bacaan sepanjang TOEFL ITP untuk latihan harian, masing-masing 10 soal. Ditulis sendiri untuk SpeakFlow, bukan soal resmi ETS.
   Formatnya sama dengan reading.js. Bacaan ini tidak dipakai di paket simulasi. */
(() => {
  const R = typeof module !== "undefined" ? require("./reading.js") : READING;
  R.part("utuh", "Bacaan ITP", "Satu bacaan sepanjang TOEFL ITP dengan sepuluh soal.");
  R.set(`
# Biologi | The Engineers of the Stream
> Few animals change their surroundings as much as the beaver.|Hanya sedikit hewan yang mengubah lingkungannya sebanyak berang-berang.
+ Using only its front teeth, a single beaver can cut down a small tree in less than half an hour.|Hanya dengan gigi depannya, seekor berang-berang bisa menebang pohon kecil dalam waktu kurang dari setengah jam.
+ It then drags the branches to a stream and piles them up with mud and stones until the water can no longer pass freely.|Lalu ia menyeret dahan-dahannya ke sungai kecil dan menumpuknya bersama lumpur dan batu sampai airnya tidak bisa lagi mengalir bebas.
> The purpose of the dam is safety.|Tujuan bendungan itu adalah keamanan.
+ Beavers are slow and clumsy on land, where wolves and bears can easily catch them, but they are excellent swimmers.|Berang-berang lambat dan kikuk di darat, tempat serigala dan beruang mudah menangkapnya, tetapi mereka perenang yang hebat.
+ The deep pond behind the dam surrounds their home, called a lodge, whose entrances are all under water.|Kolam dalam di belakang bendungan mengelilingi rumahnya, yang disebut pondok, dan semua pintu masuknya ada di bawah air.
+ In winter, when the surface freezes, the animals can still swim out below the ice to reach branches they stored on the bottom in autumn.|Pada musim dingin, saat permukaannya membeku, mereka tetap bisa berenang keluar di bawah es untuk mengambil dahan yang mereka simpan di dasar pada musim gugur.
> A beaver pond benefits many other species.|Kolam berang-berang menguntungkan banyak spesies lain.
+ Ducks nest beside it, frogs lay their eggs in it, and fish shelter there during dry summers.|Bebek bersarang di sampingnya, katak bertelur di dalamnya, dan ikan berlindung di sana selama musim panas yang kering.
+ The pond also slows the stream, so that soil carried by the water settles instead of washing away.|Kolam itu juga memperlambat aliran sungai, sehingga tanah yang terbawa air mengendap, bukan hanyut.
+ Eventually the pond fills with this rich soil, the beavers move on, and a green meadow takes its place.|Akhirnya kolam itu penuh dengan tanah subur ini, berang-berangnya pindah, dan padang rumput hijau menggantikannya.
> For centuries, however, people valued beavers mainly for their thick fur, which was made into hats.|Namun, selama berabad-abad orang menghargai berang-berang terutama karena bulunya yang tebal, yang dibuat menjadi topi.
+ By 1900 the animals had nearly vanished from much of North America.|Menjelang tahun 1900, hewan ini hampir lenyap dari sebagian besar Amerika Utara.
+ Laws now protect them, and in some dry regions officials even bring beavers back on purpose, because a dam built by an animal costs nothing.|Sekarang hukum melindungi mereka, dan di beberapa daerah kering, para pejabat bahkan sengaja mendatangkan kembali berang-berang, karena bendungan buatan hewan tidak memakan biaya apa pun.
~ drags = menyeret
~ lodge = pondok, sarang berang-berang
~ shelter = berlindung
~ meadow = padang rumput
~ on purpose = dengan sengaja
? ide | What is the passage mainly about?
@ 1,8,14
= How beavers affect the places where they live
- Why beavers are difficult to catch on land
- The history of the fur trade in North America
- Different kinds of animals that build homes
! Kalimat pertama adalah gagasan pokoknya: berang-berang mengubah lingkungannya. Paragraf lain memberi rinciannya.
? rinci | According to the passage, what do beavers use to cut down trees?
@ 2
= Their front teeth
- Their strong tails
- Sharp stones
- Their claws
! "Using only its front teeth."
? kata | The word "clumsy" in the passage is closest in meaning to
@ 5
= awkward
- heavy
- nervous
- careful
! "Clumsy" berarti kikuk. Petunjuknya: di darat mereka lambat dan mudah ditangkap.
? hubung | Why do beavers build dams?
@ 4,6
= To make deep water that protects them
- To trap fish for the winter
- To keep their home warm
- To prevent the soil from being washed away
! Tujuannya keamanan: kolam yang dalam mengelilingi rumahnya. Tanah yang mengendap hanyalah akibat sampingan.
? rinci | How do beavers get food when the pond is frozen?
@ 7
= They collect branches kept at the bottom of the pond.
- They cut holes in the ice in order to catch fish below it.
- They walk to the nearest forest at night.
- They eat the mud that covers the dam.
! Dahan yang disimpan di dasar kolam sejak musim gugur diambil lewat bawah es.
? rujuk | The word "it" in the passage refers to
@ 9
= the pond
- the lodge
- the dam
- the stream
! Kalimat sebelumnya membicarakan "a beaver pond". Bebek bersarang di samping kolam itu.
? kecuali | All of the following are mentioned as benefits of beaver ponds EXCEPT
@ 9,10
= They give wolves a place to drink.
- They provide a place for fish in dry weather.
- They give frogs a place to lay eggs.
- They keep soil from being carried off.
! Serigala disebut hanya sebagai pemangsa. Tidak ada keterangan bahwa mereka minum di kolam itu.
? kata | The word "vanished" in the passage is closest in meaning to
@ 13
= disappeared
- escaped
- increased
- suffered
! "Vanished" berarti lenyap.
? tujuan | Why does the author mention hats?
@ 12,13
= To explain why so many beavers were killed
- To show that beaver fur is still popular
- To give an example of early American fashion
- To compare beaver fur with other materials
! Bulunya dibuat topi, dan karena itu jumlah berang-berang hampir habis.
? simpul | What can be inferred about the officials mentioned in the last paragraph?
@ 14
= They want beavers to help keep water in dry areas.
- They plan to sell beaver fur again.
- They believe beavers damage farmland.
- They have already built many dams of their own there.
! Berang-berang didatangkan ke daerah kering karena bendungannya gratis. Artinya yang dicari adalah air yang tertahan.
`);
  R.set(`
# Sejarah teknologi | The Story of Glass
> Nature made glass long before people did.|Alam membuat kaca jauh sebelum manusia.
+ When lava cools very quickly, it can turn into a shiny black glass called obsidian, and early humans broke it into knives and arrowheads.|Kalau lava mendingin sangat cepat, ia bisa berubah menjadi kaca hitam mengilap yang disebut obsidian, dan manusia purba memecahnya menjadi pisau dan mata panah.
> The first glass objects made by people appeared about four thousand years ago in Mesopotamia and Egypt.|Benda kaca pertama buatan manusia muncul sekitar empat ribu tahun lalu di Mesopotamia dan Mesir.
+ Workers melted sand with plant ash, which lowers the temperature at which sand turns liquid.|Para pekerja melelehkan pasir bersama abu tumbuhan, yang menurunkan suhu saat pasir berubah menjadi cair.
+ They wound the hot, sticky material around a core of clay and scraped the clay out after the glass had cooled.|Mereka melilitkan bahan panas yang lengket itu pada inti tanah liat, lalu mengerik tanah liatnya keluar setelah kacanya dingin.
+ The process was so slow that a small glass bottle was a treasure only the rich could own.|Prosesnya begitu lambat sehingga sebuah botol kaca kecil menjadi harta yang hanya bisa dimiliki orang kaya.
> Everything changed in the first century B.C., when craftsmen on the eastern coast of the Mediterranean discovered that hot glass could be blown like a bubble through a long iron tube.|Semuanya berubah pada abad pertama sebelum Masehi, saat para perajin di pesisir timur Laut Tengah menemukan bahwa kaca panas bisa ditiup seperti gelembung lewat pipa besi panjang.
+ A skilled blower could finish a cup in minutes rather than days.|Peniup yang terampil bisa menyelesaikan satu cangkir dalam hitungan menit, bukan hari.
+ Under the Romans, glass became so cheap that it was found in ordinary kitchens, and a few wealthy families even placed thick, greenish panes of it in their windows.|Di bawah bangsa Romawi, kaca menjadi begitu murah sehingga ada di dapur-dapur biasa, dan beberapa keluarga kaya bahkan memasang lembaran kaca tebal kehijauan di jendela mereka.
> Clear glass was harder to achieve, since tiny amounts of iron in sand give glass a green color.|Kaca bening lebih sulit dibuat, karena sedikit saja zat besi dalam pasir memberi warna hijau pada kaca.
+ In the fifteenth century, glassmakers on the island of Murano, near Venice, solved the problem by choosing very pure materials.|Pada abad kelima belas, para pembuat kaca di pulau Murano, dekat Venesia, memecahkan masalah itu dengan memilih bahan yang sangat murni.
+ Their success had consequences far beyond the dinner table.|Keberhasilan mereka punya akibat yang jauh melampaui meja makan.
+ Without clear glass there would have been no useful eyeglasses, telescopes, or microscopes, and scientists could not have seen either distant planets or living cells.|Tanpa kaca bening tidak akan ada kacamata, teleskop, atau mikroskop yang berguna, dan para ilmuwan tidak akan bisa melihat planet yang jauh maupun sel hidup.
~ arrowheads = mata panah
~ ash = abu
~ scraped = mengerik
~ blown = ditiup
~ panes = lembaran kaca
~ consequences = akibat
? ide | What does the passage mainly discuss?
@ 1,3,7,10
= How the making of glass developed over time
- Why glass was important to the Romans
- The differences between obsidian and modern glass
- How scientists use glass instruments
! Urutannya dari kaca alam, Mesir, tiup kaca, sampai kaca bening. Itu perkembangan pembuatan kaca.
? rinci | According to the passage, what is obsidian?
@ 2
= Glass formed naturally from lava
- A tool used for cutting glass
- A kind of sand found in Egypt
- The clay used inside glass bottles
! Lava yang mendingin sangat cepat menjadi kaca hitam, yaitu obsidian.
? hubung | Why did early glassmakers add plant ash to sand?
@ 4
= It allowed the sand to melt at a lower temperature.
- It made the finished glass stronger.
- It gave the glass a pleasant color.
- It stopped the hot glass from sticking to the clay core.
! "Which lowers the temperature at which sand turns liquid."
? kata | The word "core" in the passage is closest in meaning to
@ 5
= center
- pot
- layer
- bottom
! "Core" berarti inti, bagian tengah.
? simpul | What can be inferred about glass bottles in ancient Egypt?
@ 6
= They were expensive because they took a long time to make.
- They were used mainly in ordinary kitchens.
- They were usually completely clear.
- They were brought there by Roman traders.
! Prosesnya lambat, jadi barangnya mahal dan hanya dimiliki orang kaya.
? rinci | What was new about the method discovered in the first century B.C.?
@ 7
= Air was used to shape the glass.
- Glass was made without any heat.
- Iron was mixed into the sand.
- Glass was poured into clay cups.
! Kaca ditiup seperti gelembung lewat pipa besi, jadi yang membentuknya udara.
? rujuk | The word "it" in the phrase "panes of it" in the passage refers to
@ 9
= glass
- iron
- a tube
- a kitchen
! Lembaran yang dipasang di jendela itu adalah kaca.
? rinci | What caused glass to look green?
@ 10
= Small amounts of iron in the sand
- The plant ash added by workers
- The clay left inside the bottle
- The very high temperature of the fire
! "Tiny amounts of iron in sand give glass a green color."
? kata | The word "consequences" in the passage is closest in meaning to
@ 12
= effects
- causes
- prices
- problems
! "Consequences" berarti akibat.
? tujuan | Why does the author mention telescopes and microscopes?
@ 12,13
= To show why the invention of clear glass mattered
- To explain how glass is blown today
- To prove that Murano was a center of science
- To describe the first products that were made in Venice
! Keduanya contoh akibat besar dari kaca bening.
`);
  R.set(`
# Ilmu bumi | How Glaciers Shape the Land
> A glacier begins with snow that does not melt.|Gletser bermula dari salju yang tidak mencair.
+ In high mountains and near the poles, each winter adds a new layer, and the weight of the upper layers slowly presses the lower ones into solid ice.|Di pegunungan tinggi dan di dekat kutub, setiap musim dingin menambah lapisan baru, dan berat lapisan atas perlahan menekan lapisan bawah menjadi es padat.
+ When the ice becomes about thirty meters thick, it starts to move downhill under its own weight.|Saat esnya mencapai ketebalan sekitar tiga puluh meter, ia mulai bergerak menuruni lereng karena beratnya sendiri.
> The motion is usually too slow to notice.|Gerakannya biasanya terlalu lambat untuk disadari.
+ Most glaciers advance less than a meter a day, yet they are among the most powerful forces on the surface of the Earth.|Kebanyakan gletser maju kurang dari satu meter sehari, tetapi mereka termasuk kekuatan terbesar di permukaan Bumi.
+ As the ice slides, it picks up rocks of every size, from fine powder to boulders as large as houses.|Selagi meluncur, es itu mengangkut batu segala ukuran, dari bubuk halus sampai bongkahan sebesar rumah.
+ These frozen stones act like sandpaper, scratching and polishing the ground beneath them.|Batu-batu beku ini bekerja seperti amplas, menggores dan menghaluskan tanah di bawahnya.
> The results can be seen long after the ice has gone.|Hasilnya bisa dilihat lama setelah esnya hilang.
+ A river usually cuts a narrow valley in the shape of a V, whereas a glacier, which fills the whole valley, widens it into the shape of a U.|Sungai biasanya memotong lembah sempit berbentuk V, sedangkan gletser, yang mengisi seluruh lembah, melebarkannya menjadi bentuk U.
+ Where such valleys reached the coast and were later flooded by the sea, they became the steep inlets known as fjords, for which Norway is famous.|Di tempat lembah seperti itu mencapai pantai dan kemudian digenangi laut, lembahnya menjadi teluk curam yang dikenal sebagai fyord, yang membuat Norwegia terkenal.
> Glaciers also leave things behind.|Gletser juga meninggalkan sesuatu.
+ When the ice melts, it drops its load of rock in long ridges called moraines.|Saat esnya mencair, ia menjatuhkan muatan batunya dalam bentuk punggungan panjang yang disebut morena.
+ Long Island, in New York, consists largely of material that glaciers deposited about twenty thousand years ago.|Long Island, di New York, sebagian besar terdiri atas bahan yang diendapkan gletser sekitar dua puluh ribu tahun lalu.
+ The Great Lakes, too, owe their existence to the ice, which dug out their basins and then filled them with melted water.|Danau-Danau Besar pun ada berkat es, yang menggali cekungannya lalu mengisinya dengan air lelehan.
~ boulders = bongkahan batu besar
~ sandpaper = amplas
~ steep = curam
~ ridges = punggungan bukit
~ deposited = mengendapkan
~ basins = cekungan
? ide | What is the main topic of the passage?
@ 5,8,11
= The effects of moving ice on the landscape
- The best places to see glaciers today
- The reasons that glaciers are melting
- The difference between old snow and solid ice
! Setelah menjelaskan terbentuknya gletser, bacaan membahas apa yang diperbuat es pada permukaan tanah.
? hubung | What turns snow into solid ice in a glacier?
@ 2
= The pressure of the layers above
- The movement down the mountain
- The cold water flowing beneath it
- The rocks mixed with the snow
! Berat lapisan atas menekan lapisan bawah menjadi es padat.
? rinci | When does a glacier begin to move?
@ 3
= When it is about thirty meters thick
- When the first layer of snow starts to melt
- When it reaches the sea
- When the summer becomes warm
! "When the ice becomes about thirty meters thick, it starts to move."
? kata | The word "advance" in the passage is closest in meaning to
@ 5
= move forward
- melt away
- grow taller
- break apart
! "Advance" berarti maju.
? tujuan | Why does the author mention sandpaper?
@ 7
= To explain how rocks in the ice wear down the ground
- To describe the color of the frozen stones
- To suggest a good way of polishing stones by hand
- To show that glaciers carry fine sand
! Batu di dalam es menggores tanah seperti amplas. Itu perbandingan supaya mudah dibayangkan.
? rujuk | The word "it" in the passage refers to
@ 9
= the valley
- the river
- the glacier
- the shape
! Gletser melebarkan lembah menjadi bentuk U, jadi "it" adalah lembahnya.
? rinci | According to the passage, how were fjords formed?
@ 10
= The sea filled valleys made by glaciers.
- Rivers cut deep channels along the coast.
- Moraines blocked the mouths of rivers.
- Ice broke away and fell into the ocean.
! Lembah buatan gletser yang digenangi laut menjadi fyord.
? kata | The word "load" in the passage is closest in meaning to
@ 12
= burden
- speed
- layer
- track
! "Load" berarti muatan atau beban yang dibawa.
? kecuali | All of the following are described as results of glaciers EXCEPT
@ 9,12,14
= valleys in the shape of a V
- the basins of the Great Lakes
- ridges of rock
- much of the land of Long Island
! Lembah berbentuk V dibuat oleh sungai, bukan gletser.
? simpul | What can be inferred about the area that is now New York?
@ 13
= It was once reached by glaciers.
- It has the steepest valleys in America.
- It is still covered by ice in winter.
- It was formed later than Norway.
! Long Island terbuat dari bahan endapan gletser, jadi gletser pernah sampai di sana.
`);
  R.set(`
# Arsitektur | A House Above a Waterfall
> In 1934 the American architect Frank Lloyd Wright visited a piece of forest in Pennsylvania owned by Edgar Kaufmann, who ran a large department store in Pittsburgh.|Pada tahun 1934, arsitek Amerika Frank Lloyd Wright mengunjungi sebidang hutan di Pennsylvania milik Edgar Kaufmann, yang mengelola toserba besar di Pittsburgh.
+ Kaufmann wanted a weekend house with a view of his favorite waterfall.|Kaufmann menginginkan rumah akhir pekan dengan pemandangan ke air terjun kesukaannya.
> For months Wright produced nothing.|Selama berbulan-bulan Wright tidak menghasilkan apa-apa.
+ According to a well-known story, Kaufmann then telephoned to say that he was on his way to see the plans, and Wright calmly sat down and drew the entire house in about two hours.|Menurut cerita yang terkenal, Kaufmann lalu menelepon untuk mengatakan bahwa ia sedang dalam perjalanan melihat gambarnya, dan Wright dengan tenang duduk lalu menggambar seluruh rumah itu dalam waktu sekitar dua jam.
+ The drawings surprised his client.|Gambar itu mengejutkan kliennya.
+ Instead of facing the waterfall, the house stood directly on top of it.|Alih-alih menghadap air terjun, rumahnya berdiri tepat di atasnya.
+ Wright explained that he wanted the family to live with the falls, not merely look at them.|Wright menjelaskan bahwa ia ingin keluarga itu hidup bersama air terjunnya, bukan sekadar memandangnya.
> Fallingwater, as the house was named, seems to grow out of the rock.|Fallingwater, begitu rumah itu dinamai, seolah tumbuh dari batunya.
+ Its walls are made of stone taken from the site, and a boulder on which the Kaufmanns used to sit rises through the living room floor beside the fireplace.|Dindingnya terbuat dari batu yang diambil dari lokasi itu, dan bongkahan batu tempat keluarga Kaufmann dulu biasa duduk menyembul dari lantai ruang tamu di samping perapian.
+ Wide concrete terraces reach out over the stream with no visible support at their outer ends.|Teras beton yang lebar menjorok di atas sungai tanpa penyangga yang terlihat di ujung luarnya.
> These terraces were daring, perhaps too daring.|Teras-teras ini berani, mungkin terlalu berani.
+ Engineers warned that they needed more steel, and cracks appeared as soon as the wooden supports were removed.|Para insinyur memperingatkan bahwa teras itu butuh lebih banyak baja, dan retakan muncul begitu penyangga kayunya dilepas.
+ Over the years the ends slowly sank, and in 2002 workers had to strengthen the main floor with steel cables.|Selama bertahun-tahun ujungnya perlahan turun, dan pada tahun 2002 para pekerja harus memperkuat lantai utamanya dengan kabel baja.
> The Kaufmann family gave the building to a conservation group in 1963.|Keluarga Kaufmann memberikan bangunan itu kepada kelompok pelestarian pada tahun 1963.
+ Since then, millions of visitors have walked through its rooms, where the sound of falling water is never absent.|Sejak itu, jutaan pengunjung telah berjalan melewati ruangan-ruangannya, tempat suara air jatuh tidak pernah hilang.
~ waterfall = air terjun
~ client = klien
~ merely = sekadar
~ fireplace = perapian
~ cracks = retakan
~ sank = turun, ambles
? ide | What is the passage mainly about?
@ 6,8,11
= The design and history of an unusual house
- The life of Frank Lloyd Wright
- The dangers of building near rivers
- The growth of tourism in the forests of Pennsylvania
! Semua paragraf membahas satu rumah, yaitu Fallingwater: rancangannya, masalahnya, dan nasibnya.
? rinci | What did Kaufmann expect when he asked for a house?
@ 2
= A house from which he could see the waterfall
- A house in which the employees of his store could stay
- A house that looked like his store
- A house built entirely of wood
! Ia menginginkan rumah dengan pemandangan ke air terjun.
? tujuan | Why does the author mention the telephone call?
@ 3,4
= To show how quickly Wright finally drew the plans
- To explain why Kaufmann almost chose another architect
- To prove that Wright was a careful planner
- To describe how clients behaved in the 1930s
! Berbulan-bulan tidak ada gambar, lalu setelah telepon itu selesai dalam dua jam.
? hubung | Why was Kaufmann surprised by the drawings?
@ 5,6
= The house was placed over the waterfall.
- The house was much too small.
- The plans were not finished.
- The cost was much higher than he had expected.
! Rumahnya berdiri di atas air terjun, bukan menghadapnya.
? rujuk | The word "them" in the passage refers to
@ 7
= the falls
- the drawings
- the family
- the terraces
! "Live with the falls, not merely look at them." Yang dipandang adalah air terjunnya.
? kata | The word "visible" in the passage means that something can be
@ 10
= seen
- moved
- trusted
- repaired
! "Visible" berarti terlihat.
? rinci | According to the passage, what is unusual about the living room?
@ 9
= Part of a large rock comes up through its floor.
- Its walls are made completely of glass.
- A stream flows across it.
- It has no fireplace.
! Bongkahan batu menyembul dari lantai ruang tamu.
? kata | The word "daring" in the passage is closest in meaning to
@ 11
= bold
- costly
- lovely
- modern
! "Daring" berarti berani mengambil risiko.
? hubung | What did workers do in 2002?
@ 13
= They added steel cables to support the floor.
- They removed the wooden supports.
- They built a new terrace over the stream.
- They opened the house to visitors for the first time.
! Lantai utamanya diperkuat dengan kabel baja karena ujung terasnya turun.
? simpul | What does the passage suggest about the engineers' warning?
@ 12,13
= It turned out to be correct.
- It was accepted by Wright at once.
- It was given after the family had left.
- It concerned the stone walls.
! Mereka memperingatkan kurang baja, lalu terasnya memang retak dan turun.
`);
  R.set(`
# Biologi | The Bird That Leads People to Honey
> In parts of Africa, people looking for wild honey sometimes have an unexpected partner.|Di beberapa bagian Afrika, orang yang mencari madu liar kadang punya rekan yang tak terduga.
+ A small brown bird called the greater honeyguide knows where bees have built their nests, and it is willing to share the information.|Seekor burung cokelat kecil bernama pemandu madu besar tahu di mana lebah membangun sarangnya, dan ia mau membagikan informasinya.
> The bird has a good reason to do so.|Burung itu punya alasan yang bagus.
+ It loves to eat beeswax, which few other animals can digest, but it cannot open a nest by itself without being stung.|Ia suka makan lilin lebah, yang hanya bisa dicerna sedikit hewan lain, tetapi ia tidak bisa membuka sarang sendirian tanpa disengat.
+ People, on the other hand, have smoke to calm the bees and axes to cut the tree, but they often fail to find a nest hidden high among the leaves.|Sebaliknya, manusia punya asap untuk menenangkan lebah dan kapak untuk memotong pohon, tetapi sering gagal menemukan sarang yang tersembunyi tinggi di antara daun.
> The search begins with a call.|Pencarian dimulai dengan panggilan.
+ The bird approaches a person, makes a special chattering sound, and flies a short distance to another tree, waiting for the person to follow.|Burung itu mendekati seseorang, membuat bunyi berceloteh khusus, lalu terbang sebentar ke pohon lain dan menunggu orang itu mengikuti.
+ This is repeated until they reach the nest.|Ini diulang sampai mereka tiba di sarangnya.
+ After the hunters have taken the honey, they leave pieces of wax on the ground as a reward.|Setelah para pemburu mengambil madunya, mereka meninggalkan potongan lilin di tanah sebagai hadiah.
> Communication works in both directions.|Komunikasinya berjalan dua arah.
+ The Yao people of Mozambique attract the birds with a loud trill followed by a short grunt.|Orang Yao di Mozambik memanggil burung itu dengan bunyi getar yang keras diikuti dengusan pendek.
+ In 2016 researchers played recordings of various sounds in the forest and found that this traditional call more than doubled the chance of being led to a nest, while ordinary human words had little effect.|Pada tahun 2016, para peneliti memutar rekaman berbagai bunyi di hutan dan menemukan bahwa panggilan tradisional ini melipatgandakan peluang dibawa ke sarang lebih dari dua kali, sedangkan kata-kata biasa manusia hampir tidak berpengaruh.
> Such cooperation between people and a wild animal is extremely rare.|Kerja sama seperti ini antara manusia dan hewan liar sangatlah langka.
+ Unlike dogs, honeyguides are never trained or kept.|Tidak seperti anjing, burung pemandu madu tidak pernah dilatih atau dipelihara.
+ Sadly, the custom is disappearing in areas where people now buy sugar in shops.|Sayangnya, kebiasaan ini menghilang di daerah tempat orang sekarang membeli gula di toko.
~ beeswax = lilin lebah
~ digest = mencerna
~ stung = disengat
~ axes = kapak
~ grunt = dengusan
~ custom = kebiasaan, adat
? ide | What does the passage mainly discuss?
@ 1,2,13
= A partnership between a wild bird and people
- The ways in which bees protect their nests
- The dangers of collecting wild honey in Africa
- Methods of training birds to hunt
! Seluruh bacaan tentang kerja sama burung pemandu madu dan manusia.
? kata | The word "unexpected" in the passage is closest in meaning to
@ 1
= surprising
- helpful
- noisy
- expensive
! "Unexpected" berarti tak terduga.
? rinci | What does the honeyguide want from a bees' nest?
@ 4
= Wax
- Honey
- Young bees
- Leaves
! "It loves to eat beeswax." Madunya untuk manusia.
? hubung | Why does the bird need the help of people?
@ 4,5
= It could be stung if it opened a nest alone.
- It cannot find the nests in the trees without them.
- It is unable to fly very high.
- It is afraid of larger birds.
! Burungnya bisa menemukan sarang, tetapi akan disengat kalau membukanya sendiri.
? rujuk | The word "they" in the passage refers to
@ 5
= people
- bees
- axes
- other animals
! Yang punya asap dan kapak tetapi gagal menemukan sarang adalah manusia.
? rinci | What does the bird do after it makes its special sound?
@ 7
= It moves to a nearby tree and waits.
- It returns to its own nest to eat the wax.
- It lands on the person's hand.
- It attacks the bees.
! Ia terbang sebentar ke pohon lain lalu menunggu diikuti.
? rinci | What did the study in 2016 show?
@ 12
= The Yao call was more effective than ordinary words.
- The birds respond to any human voice.
- The birds have stopped helping hunters.
- The Yao call frightened most of the birds in the forest.
! Panggilan Yao melipatgandakan peluang, sedangkan kata biasa hampir tak berpengaruh.
? kata | The word "rare" in the passage is closest in meaning to
@ 13
= uncommon
- important
- difficult
- ancient
! "Rare" berarti langka.
? tujuan | Why does the author mention dogs?
@ 14
= To contrast honeyguides with trained animals
- To describe another animal that finds honey
- To explain how the Yao people protect their homes
- To suggest that dogs frighten the birds
! "Unlike dogs" menandai perbandingan: anjing dilatih, burung ini tidak.
? simpul | What can be inferred about places where sugar is sold in shops?
@ 15
= Fewer people there search for wild honey.
- More honeyguides live there now.
- Bees there have lost their nests.
- Honey there is cheaper than sugar.
! Kebiasaan mencari madu menghilang karena orang bisa membeli gula.
`);
  R.set(`
# Sejarah | The Coffeehouses of London
> When the first coffeehouse opened in London in 1652, few of its customers had ever tasted the dark, bitter drink.|Saat kedai kopi pertama dibuka di London tahun 1652, hanya sedikit pelanggannya yang pernah mencicipi minuman gelap dan pahit itu.
+ Within fifty years, the city had hundreds of such places.|Dalam lima puluh tahun, kota itu punya ratusan tempat seperti itu.
> Part of the attraction was the price.|Sebagian daya tariknya adalah harganya.
+ For a single penny, a man could buy a cup of coffee, sit by a warm fire, read the latest newspapers, and join any conversation in the room.|Dengan satu penny saja, seorang laki-laki bisa membeli secangkir kopi, duduk di dekat api yang hangat, membaca koran terbaru, dan ikut percakapan mana pun di ruangan itu.
+ For this reason, coffeehouses were nicknamed "penny universities."|Karena itu, kedai kopi dijuluki "universitas satu penny".
+ In theory, a shopkeeper could sit beside a lord, since seats were taken in the order in which guests arrived.|Secara teori, seorang pemilik toko bisa duduk di samping bangsawan, karena kursi diisi menurut urutan kedatangan tamu.
+ Women, however, were generally not among the customers, although many of the shops were run by them.|Namun, perempuan umumnya tidak termasuk pelanggannya, walaupun banyak kedai dikelola oleh mereka.
> Before long, each house attracted its own kind of guest.|Tidak lama kemudian, tiap kedai menarik jenis tamunya sendiri.
+ Writers gathered at Will's, scientists at the Grecian, and merchants who bought and sold shares at Jonathan's, which later grew into the London Stock Exchange.|Para penulis berkumpul di Will's, ilmuwan di Grecian, dan pedagang yang berjual beli saham di Jonathan's, yang kemudian tumbuh menjadi Bursa Efek London.
+ Sailors and ship owners met at a house kept by Edward Lloyd.|Para pelaut dan pemilik kapal bertemu di kedai milik Edward Lloyd.
+ There they exchanged news of storms and lost cargoes and arranged to share the risks of long voyages; out of these meetings came Lloyd's of London, still one of the best-known names in insurance.|Di sana mereka bertukar kabar tentang badai dan muatan yang hilang serta mengatur pembagian risiko pelayaran panjang; dari pertemuan inilah lahir Lloyd's of London, yang sampai kini termasuk nama paling terkenal di bidang asuransi.
> The government was less enthusiastic.|Pemerintah kurang antusias.
+ In 1675 King Charles II, fearing that people were criticizing him over their cups, ordered all coffeehouses to close.|Pada tahun 1675, Raja Charles II, yang takut orang-orang mengkritiknya sambil minum kopi, memerintahkan semua kedai kopi ditutup.
+ The public was so angry that the order was withdrawn within days.|Masyarakat begitu marah sehingga perintah itu ditarik kembali dalam beberapa hari.
~ bitter = pahit
~ nicknamed = dijuluki
~ merchants = pedagang
~ cargoes = muatan kapal
~ voyages = pelayaran
~ withdrawn = ditarik kembali
? ide | What is the main idea of the passage?
@ 2,5,11
= Coffeehouses became important centers of London life.
- Coffee was more popular than tea in London.
- London coffeehouses were mainly visited by the very rich.
- Coffeehouses caused serious trouble for merchants.
! Kedai kopi menjadi tempat berita, ilmu, saham, dan asuransi. Itu berarti pusat kehidupan kota.
? rinci | How many coffeehouses were there in London about fifty years after 1652?
@ 2
= Hundreds
- Only a few
- About fifty
- Several thousand
! "Within fifty years, the city had hundreds of such places."
? hubung | Why were coffeehouses called "penny universities"?
@ 4,5
= People could learn and talk there for very little money.
- University students received free coffee there.
- Professors from the university gave lectures there every evening.
- They were owned by schools in the city.
! Dengan satu penny orang bisa membaca koran dan ikut percakapan, seperti belajar di universitas.
? simpul | What does the passage suggest about the seating in coffeehouses?
@ 6
= People of different classes could sit together.
- The best seats were kept for lords.
- Guests had to pay more in order to sit near the fire.
- Seats had to be reserved in advance.
! Kursi diisi menurut urutan datang, jadi pemilik toko bisa duduk di samping bangsawan.
? rujuk | The word "them" in the passage refers to
@ 7
= women
- customers
- shops
- guests
! Banyak kedai dikelola oleh perempuan, walaupun mereka jarang menjadi pelanggan.
? rinci | Where did people who traded shares meet?
@ 9
= At Jonathan's
- At Will's
- At the Grecian
- At Edward Lloyd's house
! Pedagang saham berkumpul di Jonathan's.
? kata | The word "exchanged" in the passage is closest in meaning to
@ 11
= shared
- invented
- wrote
- feared
! "Exchanged news" berarti saling memberi kabar.
? tujuan | Why does the author mention Edward Lloyd?
@ 10,11
= To show how a coffeehouse led to a famous business
- To identify the owner of the first coffeehouse
- To give an example of a man who opposed the king
- To explain how ships carried coffee to London
! Dari pertemuan di kedainya lahir perusahaan asuransi Lloyd's.
? hubung | Why did Charles II want to close the coffeehouses?
@ 13
= He was afraid that people there spoke against him.
- He believed that coffee was harmful to health.
- He wanted to raise the tax on coffee.
- He thought that they were much too noisy at night.
! "Fearing that people were criticizing him over their cups."
? kata | The word "withdrawn" in the passage is closest in meaning to
@ 14
= canceled
- repeated
- published
- obeyed
! "Withdrawn" berarti ditarik kembali, jadi dibatalkan.
`);
  R.set(`
# Biologi | A Plant That Can Count
> In the wet, sandy ground of North and South Carolina grows a small plant that has reversed the usual order of nature.|Di tanah basah berpasir Carolina Utara dan Selatan tumbuh tanaman kecil yang membalik urutan alam yang biasa.
+ It eats insects.|Ia memakan serangga.
+ Charles Darwin called the Venus flytrap one of the most wonderful plants in the world.|Charles Darwin menyebut Venus flytrap salah satu tanaman paling menakjubkan di dunia.
> The plant has a good reason for its strange diet.|Tanaman ini punya alasan bagus untuk makanannya yang aneh.
+ The soil in which it lives contains very little nitrogen, which every plant needs, and insects are rich in it.|Tanah tempat hidupnya mengandung sangat sedikit nitrogen, yang dibutuhkan setiap tanaman, dan serangga kaya akan nitrogen.
> Each leaf ends in a trap with two red halves that smell faintly of fruit.|Setiap daun berujung pada perangkap dengan dua belahan merah yang berbau samar seperti buah.
+ On the inner side of each half stand three stiff hairs.|Di sisi dalam setiap belahan berdiri tiga rambut kaku.
+ If something touches one of them, nothing happens.|Kalau sesuatu menyentuh salah satunya, tidak terjadi apa-apa.
+ But if a second touch follows within about twenty seconds, the trap closes in a tenth of a second.|Tetapi kalau sentuhan kedua menyusul dalam waktu sekitar dua puluh detik, perangkapnya menutup dalam sepersepuluh detik.
+ In this way the plant does not waste its strength on a drop of rain or a falling leaf.|Dengan cara ini tanaman tidak membuang tenaga untuk setetes hujan atau daun jatuh.
> The counting goes on.|Hitungannya berlanjut.
+ A very small insect can escape through the gaps between the teeth, and the trap opens again the next day.|Serangga yang sangat kecil bisa lolos lewat celah di antara giginya, dan perangkapnya terbuka lagi keesokan harinya.
+ A larger one struggles, touches the hairs again and again, and after about five touches the plant begins to produce the juice that will digest it.|Yang lebih besar meronta, menyentuh rambutnya berkali-kali, dan sesudah sekitar lima sentuhan tanaman mulai menghasilkan cairan yang akan mencernanya.
+ A week later only a dry shell is left.|Seminggu kemudian hanya cangkang kering yang tersisa.
> A single trap can do this only a few times before it turns black.|Satu perangkap hanya bisa melakukannya beberapa kali sebelum menghitam.
+ Visitors who tickle it with a finger for fun are therefore slowly starving the plant.|Karena itu pengunjung yang menggelitiknya dengan jari untuk iseng sebenarnya perlahan membuatnya kelaparan.
~ reversed = membalik
~ trap = perangkap
~ stiff = kaku
~ waste = membuang percuma
~ digest = mencerna
~ starving = membuat kelaparan
? ide | What does the passage mainly describe?
@ 2,9,13
= How an unusual plant catches its food
- Why plants need nitrogen to stay alive
- How insects damage plants in wet soil
- What Charles Darwin found in Carolina
! Bacaan menjelaskan cara Venus flytrap menangkap serangga.
? simpul | What does the author mean by "the usual order of nature"?
@ 1,2
= Animals eat plants.
- Plants grow slowly.
- Insects avoid flowers.
- Rain falls on dry ground.
! Biasanya hewan memakan tumbuhan; di sini sebaliknya.
? hubung | Why does the plant need insects?
@ 5
= The ground gives it too little nitrogen.
- The ground is too wet for its roots.
- It cannot use the light of the sun.
- It needs them to carry its seeds.
! Tanahnya miskin nitrogen, dan serangga kaya nitrogen.
? rinci | What happens when a hair is touched only once?
@ 8
= The trap stays open.
- The trap closes slowly.
- The leaf turns black.
- The juice begins to flow.
! "Nothing happens."
? hubung | What is the advantage of waiting for a second touch?
@ 10
= The plant does not close for no reason.
- The insect has more time to escape.
- The plant can catch two insects at once.
- The trap closes with much more force.
! Tenaga tidak terbuang untuk hujan atau daun jatuh.
? rujuk | The word "one" in the phrase "A larger one struggles" in the passage refers to
@ 12,13
= an insect
- a trap
- a tooth
- a hair
! Serangga yang lebih besar meronta.
? kata | The word "struggles" in the passage is closest in meaning to
@ 13
= fights to get free
- falls asleep
- grows larger
- makes a noise
! "Struggles" berarti meronta untuk lepas.
? rinci | When does the plant begin to digest an insect?
@ 13
= After it has moved several times
- As soon as the trap has closed
- On the day after it was caught
- When a week has gone by
! Sesudah sekitar lima sentuhan.
? kata | The word "gaps" in the passage is closest in meaning to
@ 12
= openings
- edges
- leaves
- drops
! "Gaps" berarti celah.
? simpul | What does the author suggest that visitors should do?
@ 15,16
= Leave the traps alone
- Feed the plant by hand
- Give the plant more water
- Remove the black leaves
! Menggelitik perangkap menghabiskan tenaganya.
`);
  R.set(`
# Sejarah ilmu | The Man Who Named the Clouds
> Until the beginning of the nineteenth century people thought that clouds were too changeable to be described.|Sampai awal abad kesembilan belas orang mengira awan terlalu berubah-ubah untuk digambarkan.
+ A sailor might speak of "mares' tails" and a farmer of "wool," but no two countries used the same words.|Seorang pelaut mungkin menyebutnya "ekor kuda" dan seorang petani "wol", tetapi tidak ada dua negara yang memakai kata yang sama.
> Luke Howard, a chemist in London, had stared out of the window through most of his school years.|Luke Howard, ahli kimia di London, melamun menatap jendela hampir sepanjang masa sekolahnya.
+ One evening in December 1802 he read a paper to a small club of friends who met to discuss science.|Suatu malam di bulan Desember 1802 ia membacakan makalah kepada perkumpulan kecil teman-temannya yang bertemu untuk membahas ilmu.
+ Clouds, he said, have only three basic forms.|Awan, katanya, hanya punya tiga bentuk dasar.
+ He called them cirrus, a curl of hair; cumulus, a heap; and stratus, a layer.|Ia menyebutnya cirrus, ikal rambut; cumulus, tumpukan; dan stratus, lapisan.
+ A cloud that brings rain he named nimbus.|Awan yang membawa hujan ia namai nimbus.
> The choice of Latin was wise, since scholars in every country could read it.|Pilihan bahasa Latin itu bijak, karena para cendekiawan di setiap negara bisa membacanya.
+ Wiser still was the idea that the names could be joined.|Lebih bijak lagi gagasan bahwa namanya bisa digabung.
+ When heaps spread into a layer, for example, they become stratocumulus.|Saat tumpukan menyebar menjadi lapisan, misalnya, namanya menjadi stratocumulus.
+ In this way a few words could describe a sky that never stands still.|Dengan begitu beberapa kata bisa menggambarkan langit yang tidak pernah diam.
> The paper was printed, and Howard, a shy man, was astonished to find himself famous.|Makalah itu dicetak, dan Howard, seorang pemalu, tercengang mendapati dirinya terkenal.
+ The poet Goethe wrote verses in his honor, and the painter Constable covered sheet after sheet with studies of the sky.|Penyair Goethe menulis sajak untuk menghormatinya, dan pelukis Constable memenuhi lembar demi lembar dengan sketsa langit.
> More was gained than a set of names.|Yang didapat lebih dari sekadar kumpulan nama.
+ Once observers everywhere used the same words, their reports could be compared, and it became clear that clouds follow rules and that they tell what the weather will do next.|Begitu para pengamat di mana-mana memakai kata yang sama, laporannya bisa dibandingkan, dan menjadi jelas bahwa awan mengikuti aturan dan menunjukkan cuaca berikutnya.
+ Weather offices still use Howard's system today, with ten chief kinds.|Kantor cuaca masih memakai sistem Howard sampai sekarang, dengan sepuluh jenis utama.
~ changeable = berubah-ubah
~ heap = tumpukan
~ layer = lapisan
~ scholars = cendekiawan
~ shy = pemalu
~ observers = pengamat
? ide | What is the passage mainly about?
@ 5,6,15
= The origin of the names we use for clouds
- The way in which rain is formed in clouds
- The poems that were written about the sky
- The clubs of scientists in old London
! Bacaan membahas Luke Howard dan nama-nama awan.
? hubung | Why had nobody described clouds in a scientific way before Howard?
@ 1
= Their shapes seemed to change too much.
- Scientists were not interested in rain.
- The words for them were all in Latin.
- They could not be seen from the city.
! Awan dianggap terlalu berubah-ubah.
? simpul | What can be inferred about Howard as a schoolboy?
@ 3
= He was interested in the sky.
- He was the best in his class.
- He often did not go to school.
- He wanted to become a sailor.
! Ia terus menatap ke luar jendela.
? kata | The word "basic" in the passage is closest in meaning to
@ 5
= main
- strange
- beautiful
- low
! "Basic" berarti dasar, utama.
? rinci | What does the name "cumulus" refer to?
@ 6
= A pile
- A curl
- A layer
- A storm
! "Cumulus, a heap."
? hubung | Why was Latin a good choice?
@ 8
= Educated people everywhere knew it.
- Ordinary sailors could speak it.
- It had more words for the weather.
- It was easier to print than English.
! Cendekiawan di setiap negara bisa membacanya.
? tujuan | Why does the author mention stratocumulus?
@ 9,10
= To show how two names could be combined
- To describe the most beautiful kind of cloud
- To give an example of a word that has been lost
- To explain which clouds bring heavy rain
! Contoh nama yang digabung.
? rujuk | The word "they" in the phrase "that they tell what the weather will do" in the passage refers to
@ 15
= clouds
- observers
- reports
- words
! Awan menunjukkan cuaca berikutnya.
? simpul | How did Howard react to his success?
@ 12
= It surprised him.
- It made him proud.
- It did not interest him.
- It changed his profession.
! "Astonished to find himself famous."
? kata | The word "chief" in the passage is closest in meaning to
@ 16
= most important
- newly found
- quite different
- very large
! "Chief kinds" berarti jenis utama.
`);
  R.set(`
# Bahasa | The Stone with Three Voices
> For fourteen hundred years nobody alive could read the writing of ancient Egypt.|Selama seribu empat ratus tahun tidak ada orang hidup yang bisa membaca tulisan Mesir kuno.
+ Travelers admired the birds, eyes, and snakes on the temple walls and believed that each picture was a secret idea.|Para pelancong mengagumi burung, mata, dan ular di dinding kuil dan percaya bahwa setiap gambar adalah gagasan rahasia.
> In July 1799 French soldiers who were repairing a fort near the town of Rosetta pulled a dark, broken stone out of an old wall.|Pada Juli 1799 tentara Prancis yang memperbaiki benteng di dekat kota Rosetta mencabut batu gelap yang pecah dari sebuah tembok tua.
+ It carried the same message three times: in the sacred picture signs, in a quick Egyptian handwriting, and in Greek.|Batu itu memuat pesan yang sama tiga kali: dalam tanda gambar suci, dalam tulisan tangan Mesir yang cepat, dan dalam bahasa Yunani.
+ Since scholars could read Greek, they expected to understand the rest within a few weeks.|Karena para ahli bisa membaca Yunani, mereka mengira akan memahami sisanya dalam beberapa minggu.
+ It took more than twenty years.|Butuh lebih dari dua puluh tahun.
> The English scientist Thomas Young made the first step.|Ilmuwan Inggris Thomas Young membuat langkah pertama.
+ He showed that the signs inside certain ovals spelled the name of a king, Ptolemy, by their sounds.|Ia menunjukkan bahwa tanda di dalam lonjongan tertentu mengeja nama seorang raja, Ptolemy, menurut bunyinya.
+ But he thought that this was true only of foreign names.|Tetapi ia mengira itu hanya berlaku untuk nama asing.
> Jean-Francois Champollion, the son of a poor bookseller, had prepared for the task since he was a boy.|Jean-Francois Champollion, putra penjual buku yang miskin, sudah mempersiapkan diri untuk tugas itu sejak kecil.
+ He had learned a dozen languages, among them Coptic, the last form of Egyptian, which was still used in churches.|Ia sudah belajar selusin bahasa, di antaranya Koptik, bentuk terakhir bahasa Mesir, yang masih dipakai di gereja.
+ In September 1822 he saw in one oval a sun, which is "ra" in Coptic, and after it the signs for "m" and "s": Ramses, an Egyptian king.|Pada September 1822 ia melihat di satu lonjongan gambar matahari, yang dalam bahasa Koptik "ra", dan sesudahnya tanda untuk "m" dan "s": Ramses, raja Mesir.
+ The pictures were letters and ideas at once.|Gambar-gambar itu huruf dan gagasan sekaligus.
+ He ran to his brother's office, cried, "I've got it!" and fainted.|Ia berlari ke kantor kakaknya, berseru, "Aku berhasil!" lalu pingsan.
> The message itself is dull, a list of the good deeds of a king and of taxes that need not be paid.|Pesannya sendiri membosankan, daftar jasa seorang raja dan pajak yang tidak perlu dibayar.
+ But it gave back to the world three thousand years of voices.|Tetapi batu itu mengembalikan kepada dunia suara dari tiga ribu tahun.
~ temple = kuil
~ fort = benteng
~ sacred = suci
~ ovals = lonjongan
~ dozen = selusin
~ fainted = pingsan
? ide | What does the passage mainly discuss?
@ 1,4,13
= How an ancient writing was understood again
- How a temple in Egypt was repaired by soldiers
- How the Greek language spread through Egypt
- How a poor boy became the king of a country
! Bacaan membahas pemecahan tulisan Mesir kuno.
? simpul | What mistake did early travelers make?
@ 2
= They did not think that the signs stood for sounds.
- They believed that the pictures had no meaning.
- They thought that the temples were not very old.
- They tried to read the signs as if they were Greek.
! Mereka mengira setiap gambar adalah gagasan rahasia.
? hubung | Why was the stone so useful?
@ 4,5
= One of its texts could already be read.
- It was the largest stone in Egypt.
- It had been kept in a dry temple.
- It listed all of the picture signs.
! Teks Yunaninya bisa dibaca.
? kata | The word "sacred" in the passage is closest in meaning to
@ 4
= holy
- hidden
- simple
- frightening
! "Sacred" berarti suci.
? rinci | What did Thomas Young discover?
@ 8
= Some signs showed the sound of a name.
- The stone was a copy of an older one.
- The three texts did not say the same thing.
- Coptic was related to ancient Greek.
! Tanda di dalam lonjongan mengeja nama Ptolemy.
? hubung | Why was Coptic important for Champollion's work?
@ 11,12
= It had come from the language of the ancient Egyptians.
- It was the language in which the stone was written.
- It was spoken by the soldiers who had found the stone.
- It used the same picture signs as those in temples.
! Koptik adalah bentuk terakhir bahasa Mesir.
? rujuk | The word "it" in the phrase "and after it the signs" in the passage refers to
@ 12
= the picture of a sun
- the oval
- the name of a king
- the Coptic language
! Sesudah gambar matahari ada tanda m dan s.
? tujuan | Why does the author mention that Champollion fainted?
@ 14
= To show how excited he was
- To explain why he stopped working
- To suggest that he was very old
- To describe a disease of that time
! Ia terlalu gembira.
? simpul | What does the author say about the message on the stone?
@ 15,16
= It is less important than what it made possible.
- It is a secret that has never been explained.
- It is a story about three thousand soldiers.
- It is more interesting than people had expected.
! Isinya membosankan, tetapi membuka tiga ribu tahun tulisan.
? kata | The word "dull" in the passage is closest in meaning to
@ 15
= not interesting
- not clear
- very long
- quite false
! "Dull" berarti membosankan.
`);
  R.set(`
# Musik | The Sound of New Orleans
> Jazz has no birthday and no single father, but it does have a birthplace.|Jazz tidak punya tanggal lahir dan tidak punya satu bapak, tetapi punya tempat lahir.
+ Around 1900 New Orleans was unlike any other city in the United States.|Sekitar tahun 1900 New Orleans tidak seperti kota lain mana pun di Amerika Serikat.
+ French opera, Spanish dances, African drums, church songs, and the blues of the cotton fields could be heard within a few streets of one another.|Opera Prancis, tarian Spanyol, genderang Afrika, lagu gereja, dan blues dari ladang kapas bisa terdengar dalam jarak beberapa jalan saja.
> Music was used for everything.|Musik dipakai untuk segala hal.
+ A brass band played when a shop opened, when a club had a picnic, and above all when someone was buried.|Grup musik tiup bermain saat toko dibuka, saat perkumpulan bertamasya, dan terutama saat seseorang dimakamkan.
+ On the way to the cemetery it played slowly and sadly.|Dalam perjalanan ke pemakaman permainannya lambat dan sedih.
+ On the way back it broke into a fast, happy tune, and people danced behind it, for the dead had been released from their troubles.|Dalam perjalanan pulang permainannya berubah menjadi lagu cepat dan riang, dan orang menari di belakangnya, karena yang mati sudah terbebas dari kesusahannya.
> Many players could not read notes.|Banyak pemain tidak bisa membaca not.
+ They learned a melody by ear and then changed it as they went along, each listening to what the others were doing.|Mereka belajar melodi dengan mendengar lalu mengubahnya sambil bermain, masing-masing menyimak apa yang dilakukan yang lain.
+ This playing without a plan, called improvisation, is the heart of jazz.|Bermain tanpa rencana ini, yang disebut improvisasi, adalah jantung jazz.
+ The cornet carried the tune, the clarinet danced around it, and the trombone slid along below.|Kornet membawakan lagunya, klarinet menari di sekelilingnya, dan trombon meluncur di bawahnya.
> The first king of the new sound was Buddy Bolden, a cornet player so loud, people said, that he could be heard across the river.|Raja pertama bunyi baru itu adalah Buddy Bolden, pemain kornet yang begitu keras, kata orang, sampai terdengar dari seberang sungai.
+ No record of him exists.|Tidak ada rekamannya.
+ The first jazz record was made in 1917 by five white musicians, and it sold a million copies, while the Black players who had invented the style were hardly known outside their city.|Rekaman jazz pertama dibuat pada tahun 1917 oleh lima pemusik kulit putih, dan terjual sejuta keping, sementara pemain kulit hitam yang menciptakan gayanya hampir tidak dikenal di luar kotanya.
> That soon changed, for by then thousands of them were moving north, and the music went with them to Chicago and New York.|Hal itu segera berubah, karena saat itu ribuan dari mereka pindah ke utara, dan musiknya ikut ke Chicago dan New York.
~ birthplace = tempat lahir
~ buried = dimakamkan
~ cemetery = pemakaman
~ released = terbebas
~ melody = melodi
~ improvisation = improvisasi
? ide | What is the main topic of the passage?
@ 1,2,10
= The beginnings of a kind of music
- The life of a famous cornet player
- The customs at funerals in America
- The history of the French opera
! Bacaan membahas lahirnya jazz di New Orleans.
? simpul | Why does the author list so many kinds of music in the first paragraph?
@ 2,3
= To show what jazz grew out of
- To complain about the noise of the city
- To explain why people came to visit
- To compare rich and poor musicians
! Jazz lahir dari campuran semua itu.
? kata | The word "buried" in the passage is closest in meaning to
@ 5
= laid in the ground
- married
- born
- asked to sing
! "Buried" berarti dimakamkan.
? hubung | Why was happy music played on the way back from a funeral?
@ 7
= The dead person was believed to be free from pain.
- The players were glad that their work was done.
- The family had asked the people to dance.
- The way back was much shorter than the way there.
! Yang mati sudah terbebas dari kesusahan.
? rujuk | The word "it" in the phrase "danced behind it" in the passage refers to
@ 5,6,7
= the band
- the cemetery
- the tune
- the picnic
! Orang menari di belakang grup musiknya.
? rinci | How did many of the players learn a melody?
@ 9
= By listening to it
- By reading the notes
- By writing it down
- By asking a teacher
! "They learned a melody by ear."
? rinci | Which instrument played the main tune?
@ 11
= The cornet
- The clarinet
- The trombone
- The drum
! "The cornet carried the tune."
? simpul | What can be inferred about our knowledge of Buddy Bolden?
@ 12,13
= It comes from the stories of others.
- It comes from his own letters.
- It comes from an old recording.
- It comes from a book about Chicago.
! Tidak ada rekamannya, jadi hanya dari cerita orang.
? hubung | How did jazz reach other cities?
@ 15
= Musicians moved there from the South.
- Records were sent there by the first players.
- Visitors took the music home with them.
- Radio stations played it every evening.
! Ribuan orang pindah ke utara membawa musiknya.
? kata | The word "style" in the passage is closest in meaning to
@ 14
= way of playing
- kind of clothes
- musical instrument
- place to dance
! "Style" berarti gaya bermain.
`);
  R.set(`
# Sejarah Amerika | When the Soil Blew Away
> On Sunday, April 14, 1935, the sky over Kansas was clear for the first time in weeks, and families went out for a picnic.|Pada hari Minggu, 14 April 1935, langit di atas Kansas cerah untuk pertama kali dalam beberapa minggu, dan keluarga-keluarga keluar bertamasya.
+ In the afternoon birds began to fly south in great numbers.|Sore harinya burung-burung mulai terbang ke selatan berbondong-bondong.
+ Behind them came a black wall two thousand feet high.|Di belakangnya datang tembok hitam setinggi dua ribu kaki.
+ It was not a storm of rain but of earth.|Itu bukan badai hujan melainkan badai tanah.
+ People could not see their own hands, and some believed that the world was ending.|Orang tidak bisa melihat tangannya sendiri, dan sebagian mengira dunia sedang kiamat.
> The disaster had been prepared by human beings.|Bencana itu disiapkan oleh manusia.
+ For thousands of years the southern plains had been covered with short grass, whose roots held the soil and the little water that fell.|Selama ribuan tahun dataran selatan tertutup rumput pendek, yang akarnya menahan tanah dan sedikit air yang turun.
+ During the First World War the price of wheat was high, and farmers with new tractors plowed up millions of acres.|Selama Perang Dunia Pertama harga gandum tinggi, dan petani dengan traktor baru membajak jutaan ekar.
+ Then the price fell, the fields were left empty, and in 1931 the rain stopped.|Lalu harganya jatuh, ladangnya dibiarkan kosong, dan pada tahun 1931 hujan berhenti.
+ There was nothing to keep the soil in its place.|Tidak ada yang menahan tanah di tempatnya.
> The dust came through every crack.|Debunya masuk lewat setiap celah.
+ Mothers hung wet sheets over the windows and turned the plates upside down until the meal was served.|Para ibu menggantung seprai basah di jendela dan menelungkupkan piring sampai makanan dihidangkan.
+ Cattle died with their stomachs full of sand, and children of a new kind of pneumonia.|Sapi mati dengan perut penuh pasir, dan anak-anak mati karena jenis radang paru baru.
+ A quarter of a million people left, many for California, where they were not welcome.|Seperempat juta orang pergi, banyak yang ke California, tempat mereka tidak disambut.
> In Washington a scientist, Hugh Bennett, was asking Congress for money to save the land.|Di Washington seorang ilmuwan, Hugh Bennett, sedang meminta uang kepada Kongres untuk menyelamatkan tanah itu.
+ It is said that he talked slowly, for he knew that a storm was on its way, and when the sky outside turned dark, he pointed to the window.|Konon ia berbicara pelan-pelan, karena tahu sebuah badai sedang menuju ke sana, dan saat langit di luar menggelap, ia menunjuk ke jendela.
+ He got his money.|Ia mendapat uangnya.
+ Farmers were paid to plow along the curves of the land and to plant grass and trees, and by 1938 much less soil was blowing.|Petani dibayar untuk membajak mengikuti lekuk tanah dan menanam rumput serta pohon, dan menjelang 1938 jauh lebih sedikit tanah yang beterbangan.
~ disaster = bencana
~ roots = akar
~ plowed = membajak
~ crack = celah
~ welcome = disambut
~ curves = lekuk
? ide | What does the passage mainly discuss?
@ 4,6,10
= The causes and effects of great dust storms
- The best season for a picnic in Kansas
- The price of wheat during a long war
- The journey of poor families to California
! Bacaan membahas badai debu 1930-an.
? simpul | Why does the author mention the birds?
@ 2,3
= They were fleeing from something terrible.
- They usually fly south at that time.
- They were looking for grain in the fields.
- They had been frightened by the families.
! Burung lari dari tembok debu.
? hubung | What had protected the soil in earlier times?
@ 7
= The roots of the grass
- The heavy rain
- The work of farmers
- The walls of houses
! Akar rumput pendek menahan tanah.
? hubung | Why did farmers plow so much new land?
@ 8
= They could earn a lot with wheat.
- The government had ordered it.
- The old fields had been destroyed.
- They wanted to remove the dust.
! Harga gandum tinggi selama perang.
? rinci | Why were plates turned upside down?
@ 11,12
= To keep them clean
- To show that the meal was over
- To dry them more quickly
- To stop them from breaking
! Debu masuk lewat setiap celah.
? rujuk | The word "they" in the phrase "where they were not welcome" in the passage refers to
@ 14
= the people who left
- the farmers of California
- the sick children
- the members of Congress
! Seperempat juta orang yang pergi.
? kata | The word "served" in the passage is closest in meaning to
@ 12
= brought to the table
- cooked
- paid for
- finished
! "Served" berarti dihidangkan.
? simpul | Why did Bennett talk slowly?
@ 16
= He was waiting for a storm to arrive.
- He was afraid of speaking in public.
- He wanted everyone to write down his words.
- He had forgotten part of his speech.
! Ia tahu badai sedang menuju Washington.
? rinci | What were farmers later paid to do?
@ 18
= Change the way they used the land
- Leave their farms and move west
- Sell their cattle to the government
- Grow more wheat than before
! Membajak mengikuti lekuk tanah, menanam rumput dan pohon.
? kata | The word "disaster" in the passage is closest in meaning to
@ 6
= terrible event
- long journey
- new machine
- secret plan
! "Disaster" berarti bencana.
`);
  R.set(`
# Biologi | Seeing with Sound
> In the 1790s an Italian priest, Lazzaro Spallanzani, noticed that an owl was helpless in a completely dark room but that a bat flew about without touching the walls.|Pada tahun 1790-an seorang pastor Italia, Lazzaro Spallanzani, melihat bahwa burung hantu tidak berdaya di ruangan gelap gulita, tetapi kelelawar terbang ke sana kemari tanpa menyentuh dinding.
+ He covered the eyes of some bats, and they flew just as well.|Ia menutup mata beberapa kelelawar, dan mereka terbang sama baiknya.
+ But when their ears were closed with wax, they struck everything in their way.|Tetapi saat telinganya disumbat lilin, mereka menabrak semua yang menghalangi.
+ Did bats see with their ears?|Apakah kelelawar melihat dengan telinganya?
+ Other scientists laughed.|Ilmuwan lain tertawa.
> The answer came in 1938, when a young student at Harvard, Donald Griffin, took a cage of bats to a physicist who had built a machine that could detect sounds too high for the human ear.|Jawabannya datang pada tahun 1938, saat mahasiswa muda di Harvard, Donald Griffin, membawa sekandang kelelawar kepada fisikawan yang membuat mesin pendeteksi bunyi yang terlalu tinggi bagi telinga manusia.
+ The silent animals turned out to be shouting.|Hewan yang tampak diam itu ternyata berteriak-teriak.
+ A bat sends out short cries, listens to the echoes, and learns from them where a thing is, how large it is, and whether it is moving.|Kelelawar mengeluarkan teriakan pendek, menyimak gemanya, dan mengetahui darinya di mana suatu benda, seberapa besar, dan apakah bergerak.
+ As it comes near an insect, the cries follow each other faster and faster, up to two hundred in a second.|Saat mendekati serangga, teriakannya makin lama makin rapat, sampai dua ratus dalam sedetik.
> The cries are so loud that the bat would be deafened by its own voice.|Teriakannya begitu keras sehingga kelelawar akan tuli oleh suaranya sendiri.
+ A tiny muscle in its ear therefore shuts off the hearing at each cry and opens it again in time for the echo.|Karena itu otot mungil di telinganya mematikan pendengaran pada setiap teriakan dan membukanya lagi tepat waktu untuk gemanya.
> Some of the hunted have learned to listen.|Sebagian mangsanya sudah belajar mendengarkan.
+ Certain moths hear the bat coming and drop to the ground, and one kind clicks back so rapidly that the hunter is confused.|Ngengat tertentu mendengar kelelawar datang lalu menjatuhkan diri ke tanah, dan satu jenis membalas dengan bunyi klik begitu cepat sehingga pemburunya bingung.
> Bats are neither blind nor eager to fly into anyone's hair.|Kelelawar tidak buta dan tidak pula ingin terbang ke rambut siapa pun.
+ A single one may eat a thousand insects in an hour, and farmers who lose their bats soon have to buy more poison.|Seekor saja bisa makan seribu serangga dalam sejam, dan petani yang kehilangan kelelawarnya segera harus membeli lebih banyak racun.
~ helpless = tidak berdaya
~ wax = lilin
~ detect = mendeteksi
~ echoes = gema
~ deafened = menjadi tuli
~ moths = ngengat
? ide | What does the passage mainly explain?
@ 4,7,8
= How bats find their way in the dark
- Why owls hunt only during the night
- How scientists protect rare animals
- Why insects are harmful to farmers
! Bacaan menjelaskan cara kelelawar "melihat" dengan bunyi.
? rinci | What happened when Spallanzani closed the ears of the bats?
@ 3
= They could no longer avoid objects.
- They could no longer make a sound.
- They flew better than they had before.
- They stayed on the ground and slept.
! Mereka menabrak semua yang menghalangi.
? simpul | Why did other scientists laugh?
@ 4,5
= The idea seemed impossible to them.
- The bats behaved in an amusing way.
- They had already discovered the reason.
- They did not trust priests in general.
! "Melihat dengan telinga" terdengar mustahil.
? kata | The word "detect" in the passage is closest in meaning to
@ 6
= notice
- produce
- stop
- copy
! "Detect" berarti mendeteksi, menangkap.
? hubung | Why had nobody heard the cries of the bats before?
@ 6,7
= They are too high for people to hear.
- They are much too soft and too short.
- Bats cry only when they are in a cage.
- Bats make them only far from houses.
! Bunyinya di atas batas pendengaran manusia.
? hubung | What is the job of the small muscle in the ear?
@ 11
= It protects the bat from its own noise.
- It makes the cries of the bat louder.
- It turns the ear toward the insect.
- It keeps water out of the ear in rain.
! Pendengaran dimatikan setiap kali berteriak.
? rujuk | The word "them" in the phrase "learns from them" in the passage refers to
@ 8
= the echoes
- the cries
- the insects
- the ears
! Kelelawar belajar dari gemanya.
? rinci | How do some moths escape from bats?
@ 13
= They fall to the ground.
- They fly higher than bats.
- They hide in dark rooms.
- They close their wings.
! Sebagian menjatuhkan diri ke tanah.
? simpul | What does the last sentence suggest about bats?
@ 15
= They are useful to farmers.
- They are dangerous to crops.
- They are killed by insects.
- They need very little food.
! Tanpa kelelawar, petani butuh lebih banyak racun serangga.
? kata | The word "rapidly" in the passage is closest in meaning to
@ 13
= quickly
- loudly
- clearly
- suddenly
! "Rapidly" berarti cepat.
`);
  R.set(`
# Sejarah Amerika | The Day of Two Noons
> Until 1883 noon was the moment when the sun stood highest over one's own town.|Sampai 1883 tengah hari adalah saat matahari berdiri paling tinggi di atas kota masing-masing.
+ When it was twelve o'clock in Chicago, it was therefore 12:07 in Indianapolis and 11:50 in St. Louis.|Karena itu, saat pukul dua belas di Chicago, di Indianapolis pukul 12.07 dan di St. Louis pukul 11.50.
+ As long as people traveled on horseback, nobody minded.|Selama orang bepergian dengan kuda, tidak ada yang keberatan.
> The railroads changed that.|Kereta api mengubahnya.
+ Each company ran its trains by the clock of its home city, so that there were about fifty railroad times in the country.|Setiap perusahaan menjalankan keretanya menurut jam kota asalnya, sehingga ada sekitar lima puluh waktu kereta di negeri itu.
+ The station in Pittsburgh had six clocks on the wall, each showing something else.|Stasiun di Pittsburgh punya enam jam di dinding, masing-masing menunjukkan waktu lain.
+ Travelers missed their connections, and now and then two trains met on a single track.|Penumpang ketinggalan kereta sambungannya, dan sesekali dua kereta bertemu di satu rel.
> A schoolteacher named Charles Dowd had long proposed a cure, and in 1883 the companies at last accepted a plan of four zones, each exactly one hour from the next.|Seorang guru bernama Charles Dowd sudah lama mengusulkan obatnya, dan pada tahun 1883 perusahaan-perusahaan itu akhirnya menerima rencana empat zona, masing-masing berselisih tepat satu jam dari yang berikutnya.
+ The change was made on Sunday, November 18.|Perubahannya dilakukan pada hari Minggu, 18 November.
+ In the eastern part of each zone clocks were stopped at noon and started again a few minutes later, and so the day had two noons.|Di bagian timur setiap zona jam dihentikan pada tengah hari dan dijalankan lagi beberapa menit kemudian, sehingga hari itu punya dua tengah hari.
> Not everybody obeyed.|Tidak semua orang patuh.
+ The mayor of Bangor, in Maine, said that no railroad could change the laws of God, and a newspaper complained that the sun would now be asked to rise by a timetable.|Wali kota Bangor, di Maine, berkata bahwa tidak ada kereta api yang bisa mengubah hukum Tuhan, dan sebuah koran mengeluh bahwa matahari kini akan disuruh terbit menurut jadwal.
+ Congress itself did not make the zones a law until 1918.|Kongres sendiri baru menjadikan zona itu undang-undang pada tahun 1918.
> By then no one could imagine anything else.|Saat itu tidak ada lagi yang bisa membayangkan cara lain.
+ A business had done what no government had dared to do: it had told a whole continent what time it was.|Sebuah bisnis melakukan apa yang tidak berani dilakukan pemerintah mana pun: memberi tahu seluruh benua jam berapa sekarang.
~ connections = kereta sambungan
~ track = rel
~ zones = zona
~ mayor = wali kota
~ timetable = jadwal
~ dared = berani
? ide | What is the main topic of the passage?
@ 1,8,15
= How a common system of time was introduced
- How clocks were made in the last century
- How the railroads were built in the West
- How the sun moves across the continent
! Bacaan membahas lahirnya zona waktu.
? simpul | Why does the author give the times of three cities?
@ 2
= To show that every place had its own time
- To show how fast the trains could travel
- To show which city had the best clocks
- To show where the zones were later drawn
! Tiap kota memakai matahari sendiri.
? hubung | Why did the difference in time not matter before the railroads?
@ 3
= People moved slowly from place to place.
- People did not own any clocks or watches.
- People never left the town they were born in.
- People asked the mayor what time it was.
! Selama naik kuda, tidak ada yang keberatan.
? kata | The word "minded" in the passage is closest in meaning to
@ 3
= objected
- remembered
- understood
- noticed
! "Nobody minded" berarti tidak ada yang keberatan.
? hubung | What was one dangerous result of having many railroad times?
@ 7
= Trains sometimes ran toward each other.
- Stations became too crowded to enter.
- Travelers jumped off the moving trains.
- Clocks fell from the walls of stations.
! Dua kereta bertemu di satu rel.
? rinci | What happened in some places on November 18, 1883?
@ 10
= Noon came twice.
- The trains stood still.
- The sun rose later.
- The schools were closed.
! Jam dihentikan lalu dijalankan lagi.
? tujuan | Why does the author mention the mayor of Bangor?
@ 11,12
= To give an example of someone against the plan
- To name the person who had invented the zones
- To show how the law was explained to people
- To prove that the zones were not correct
! Contoh orang yang tidak patuh.
? rujuk | The word "it" in the phrase "it had told a whole continent" in the passage refers to
@ 15
= a business
- a government
- the time
- the sun
! Bisnis kereta api yang menentukan waktu.
? simpul | What does the passage say about the law of 1918?
@ 13,14
= It confirmed what people were already doing.
- It changed the number of zones once again.
- It was refused by the railroad companies.
- It gave every town its own time again.
! Saat itu tidak ada yang bisa membayangkan cara lain.
? kata | The word "proposed" in the passage is closest in meaning to
@ 8
= suggested
- refused
- married
- looked for
! "Proposed" berarti mengusulkan.
`);
  R.set(`
# Ilmu bumi | Old Faithful and Its Relatives
> A geyser is a hot spring with a narrow throat.|Geiser adalah mata air panas dengan leher sempit.
+ There are only about a thousand of them on the Earth, and half are in Yellowstone National Park, because three things must come together: a great deal of water, hot rock not far below, and a pipe strong enough not to burst.|Hanya ada sekitar seribu di Bumi, dan separuhnya di Taman Nasional Yellowstone, karena tiga hal harus bertemu: banyak air, batuan panas yang tidak jauh di bawah, dan pipa yang cukup kuat supaya tidak pecah.
> In an open pot, water boils at one hundred degrees.|Di panci terbuka, air mendidih pada seratus derajat.
+ At the bottom of a long, narrow pipe the weight of the water above prevents this, and it can grow much hotter and still remain liquid.|Di dasar pipa yang panjang dan sempit, berat air di atasnya mencegah hal ini, dan airnya bisa menjadi jauh lebih panas dan tetap cair.
+ At last a few bubbles push some water out at the top.|Akhirnya beberapa gelembung mendorong sedikit air keluar di atas.
+ The weight becomes less, and in an instant the water below turns into steam, which needs more than a thousand times as much room.|Beratnya berkurang, dan dalam sekejap air di bawah berubah menjadi uap, yang butuh ruang lebih dari seribu kali lipat.
+ Everything shoots into the air.|Semuanya menyembur ke udara.
> Then the pipe fills again, and the play begins from the start.|Lalu pipanya terisi lagi, dan permainannya dimulai dari awal.
+ The most famous geyser, Old Faithful, throws up its water to a height of about forty meters every hour and a half or so.|Geiser yang paling terkenal, Old Faithful, menyemburkan airnya setinggi sekitar empat puluh meter kira-kira setiap satu setengah jam.
+ It is not the largest, only the most punctual, and even that is changing: in the nineteenth century the wait was about an hour, but earthquakes have moved the cracks through which it is fed.|Ia bukan yang terbesar, hanya yang paling tepat waktu, dan itu pun berubah: pada abad kesembilan belas jedanya sekitar sejam, tetapi gempa menggeser retakan yang mengalirkan airnya.
> Early visitors washed their clothes in it; the hot water returned the cotton clean and tore the wool to pieces.|Pengunjung zaman dulu mencuci baju di dalamnya; air panasnya mengembalikan kain katun dalam keadaan bersih dan merobek-robek wol.
+ Others threw in trees and stones to see them fly, and several geysers were blocked forever.|Yang lain melempar pohon dan batu supaya melihatnya terbang, dan beberapa geiser tersumbat selamanya.
+ Elsewhere geysers have died because their heat was used for power stations.|Di tempat lain geiser mati karena panasnya dipakai untuk pembangkit listrik.
+ What took thousands of years to build can be stopped in an afternoon.|Yang butuh ribuan tahun untuk terbentuk bisa dihentikan dalam satu sore.
~ throat = leher, kerongkongan
~ burst = pecah
~ bubbles = gelembung
~ steam = uap
~ punctual = tepat waktu
~ earthquakes = gempa bumi
? ide | What does the passage mainly discuss?
@ 1,4,14
= How geysers work and what can stop them
- How visitors should behave in a national park
- How power stations use the heat of the Earth
- How water is boiled in different countries
! Bacaan membahas cara kerja geiser dan rapuhnya.
? hubung | Why are geysers so rare?
@ 2
= Several conditions are necessary at once.
- Most of them have been closed by visitors.
- They are found only in national parks.
- They need water that is extremely clean.
! Air, batuan panas, dan pipa yang kuat harus bertemu.
? hubung | Why does the water at the bottom of the pipe not boil at one hundred degrees?
@ 4
= The water on top presses down on it.
- The rock around it is not hot enough.
- The pipe is open at both of its ends.
- The bubbles carry the heat away.
! Berat air di atas mencegahnya mendidih.
? rujuk | The word "it" in the phrase "it can grow much hotter" in the passage refers to
@ 4
= the water
- the weight
- the pipe
- the pot
! Air di dasar pipa menjadi jauh lebih panas.
? kata | The phrase "in an instant" in the passage is closest in meaning to
@ 6
= very quickly
- after an hour
- for example
- at the bottom
! "In an instant" berarti dalam sekejap.
? simpul | What makes the water shoot into the air?
@ 6,7
= The sudden growth of steam
- The pull of the wind above
- The falling of heavy stones
- The movement of the ground
! Uap butuh ruang seribu kali lebih besar.
? rinci | What is special about Old Faithful?
@ 10
= It is fairly regular.
- It is the highest of all.
- It is the oldest in the park.
- It never changes at all.
! "Only the most punctual."
? hubung | Why has the time between the eruptions of Old Faithful become longer?
@ 10
= Movements of the ground have changed its water supply.
- Visitors have thrown trees and stones into its throat.
- The rock below it has slowly become cool.
- A power station has been built near the park.
! Gempa menggeser retakan sumber airnya.
? tujuan | Why does the author mention cotton and wool?
@ 11
= To show how people once treated the geyser
- To explain what visitors ought to wear
- To describe the color of the hot water
- To compare the prices of two materials
! Pengunjung dulu mencuci baju di geiser.
? kata | The word "blocked" in the passage is closest in meaning to
@ 12
= closed up
- discovered
- painted
- made larger
! "Blocked" berarti tersumbat.
`);
  R.set(`
# Seni | An American in Paris
> In 1877 a young American woman stood with her nose against the window of a Paris art dealer and looked at some pastels by Edgar Degas.|Pada tahun 1877 seorang perempuan Amerika muda berdiri dengan hidung menempel di jendela pedagang seni di Paris dan memandangi beberapa lukisan pastel karya Edgar Degas.
+ "It changed my life," Mary Cassatt said later; "I saw art then as I wanted to see it."|"Itu mengubah hidupku," kata Mary Cassatt kemudian; "saat itu kulihat seni seperti yang ingin kulihat."
> She was the daughter of a rich banker in Pennsylvania, who had said that he would almost rather see her dead than a painter.|Ia putri bankir kaya di Pennsylvania, yang pernah berkata hampir lebih suka melihatnya mati daripada menjadi pelukis.
+ In Philadelphia women students were not allowed to draw from living models, and so she went to Europe and taught herself by copying old pictures in the museums.|Di Philadelphia mahasiswi tidak boleh menggambar dari model hidup, maka ia pergi ke Eropa dan belajar sendiri dengan menyalin lukisan lama di museum.
> Degas invited her to show her work with a group of painters whom the newspapers laughed at, the Impressionists.|Degas mengajaknya memamerkan karya bersama sekelompok pelukis yang ditertawakan koran, kaum Impresionis.
+ She was the only American among them.|Ia satu-satunya orang Amerika di antara mereka.
+ Like them she used light colors and quick strokes, but she could not sit alone in a café and paint the crowd, as the men did.|Seperti mereka ia memakai warna terang dan sapuan cepat, tetapi ia tidak bisa duduk sendirian di kafe dan melukis keramaian, seperti para lelaki.
+ She painted what she was able to see: women reading, pouring tea, or sitting in a box at the opera.|Ia melukis apa yang bisa dilihatnya: perempuan membaca, menuang teh, atau duduk di balkon opera.
> Above all she painted mothers with children.|Terutama ia melukis ibu bersama anak.
+ They are not saints or angels.|Mereka bukan orang suci atau malaikat.
+ A tired child is washed, a baby pulls at a dress, and the mother looks not at us but at what her hands are doing.|Seorang anak yang lelah dimandikan, seorang bayi menarik baju, dan ibunya tidak memandang kita melainkan apa yang sedang dikerjakan tangannya.
+ Cassatt herself never married.|Cassatt sendiri tidak pernah menikah.
> Her other work can be seen in American museums, though it does not bear her name.|Pekerjaannya yang lain bisa dilihat di museum Amerika, walaupun tidak memuat namanya.
+ She told her wealthy friends at home which pictures to buy, and many a Monet and Degas crossed the ocean on her advice, long before the public cared for them.|Ia memberi tahu teman-temannya yang kaya di tanah air lukisan mana yang harus dibeli, dan banyak Monet dan Degas menyeberangi lautan atas sarannya, jauh sebelum masyarakat menyukainya.
~ dealer = pedagang
~ models = model
~ strokes = sapuan
~ crowd = keramaian
~ saints = orang suci
~ advice = saran
? ide | What does the passage mainly discuss?
@ 2,5,9
= The life and art of a woman painter
- The opening of a museum in Pennsylvania
- The friendship between two rich families
- The rules for students at an art school
! Bacaan membahas Mary Cassatt.
? simpul | How did Cassatt's father feel about her plans?
@ 3
= He was strongly against them.
- He was proud of her courage.
- He offered to pay for them.
- He did not know about them.
! Ia hampir lebih suka putrinya mati daripada jadi pelukis.
? hubung | Why did Cassatt go to Europe?
@ 4
= She could not study properly at home.
- She had been invited there by Degas.
- She wanted to buy pictures for friends.
- She was looking for her family's bank.
! Mahasiswi tidak boleh menggambar dari model hidup.
? rinci | What does the passage say about the Impressionists?
@ 5
= They were not taken seriously by the press.
- They were all from the city of Philadelphia.
- They did not want women in their group.
- They copied old pictures in the museums.
! Koran menertawakan mereka.
? kata | The word "strokes" in the passage refers to movements of
@ 7
= a brush
- a boat
- a clock
- a crowd
! "Quick strokes" berarti sapuan kuas yang cepat.
? simpul | Why did Cassatt paint mostly scenes from the life of women?
@ 7,8
= She was not free to go everywhere.
- She did not like the company of men.
- She was asked to do so by dealers.
- She had many children of her own.
! Perempuan tidak bisa duduk sendirian di kafe.
? tujuan | Why does the author say that the mothers are "not saints or angels"?
@ 10,11
= To show that they are painted as ordinary people
- To suggest that they do not love their children
- To explain why the pictures were not religious enough
- To describe pictures that hang in old churches
! Yang digambar ibu biasa dalam kegiatan sehari-hari.
? rujuk | The word "it" in the phrase "it does not bear her name" in the passage refers to
@ 13
= her other work
- the museum
- the ocean
- her advice
! Pekerjaan lain: memberi saran kepada kolektor.
? hubung | How did Cassatt influence American museums?
@ 14
= She advised people who bought pictures.
- She left them all of her own pictures.
- She worked in them as a teacher.
- She wrote books about their history.
! Teman-teman kayanya membeli Monet dan Degas atas sarannya.
? kata | The word "bear" in the passage is closest in meaning to
@ 13
= carry
- dislike
- protect
- remember
! "Bear her name" berarti memuat namanya.
`);
  R.set(`
# Biologi | The Way Back to the Loft
> Take a pigeon that has lived in a certain house, put it in a closed box, drive it five hundred kilometers in a direction it has never seen, and open the lid.|Ambil merpati yang tinggal di rumah tertentu, masukkan ke kotak tertutup, bawa lima ratus kilometer ke arah yang belum pernah dilihatnya, dan buka tutupnya.
+ It circles once or twice and flies home, often on the same day.|Ia berputar sekali dua kali lalu terbang pulang, sering pada hari yang sama.
> People have used this gift for at least two thousand years.|Orang memakai bakat ini setidaknya selama dua ribu tahun.
+ Before the telegraph was finished, the news agency of Paul Reuter carried the prices of the stock market between two cities by pigeon, and the birds were faster than the train.|Sebelum telegraf selesai, kantor berita Paul Reuter membawa harga pasar saham antara dua kota dengan merpati, dan burungnya lebih cepat daripada kereta.
+ In the First World War a hen called Cher Ami is said to have saved nearly two hundred American soldiers by carrying a message, although she had been shot through the breast and had lost a leg.|Dalam Perang Dunia Pertama seekor betina bernama Cher Ami konon menyelamatkan hampir dua ratus tentara Amerika dengan membawa pesan, walaupun dadanya tertembus peluru dan ia kehilangan satu kaki.
> How do they know the way?|Bagaimana mereka tahu jalannya?
+ They have more than one answer.|Mereka punya lebih dari satu jawaban.
+ On clear days they use the sun as a compass, and they allow for its movement by a clock inside the body.|Pada hari cerah mereka memakai matahari sebagai kompas, dan memperhitungkan geraknya dengan jam di dalam tubuh.
+ If they are kept for a week in a room where the lights go on six hours late, they fly off in the wrong direction.|Kalau dikurung seminggu di ruangan yang lampunya dinyalakan enam jam terlambat, mereka terbang ke arah yang salah.
+ Under clouds they feel the magnetism of the Earth; a small magnet tied to the head confuses them then, but not in sunshine.|Di bawah awan mereka merasakan kemagnetan Bumi; magnet kecil yang diikat di kepala membingungkan mereka saat itu, tetapi tidak saat matahari bersinar.
+ Smell helps as well.|Penciuman juga membantu.
> Near home they do as we do.|Di dekat rumah mereka berbuat seperti kita.
+ Birds followed by satellite have been seen to fly along a highway and to turn off at the proper exit.|Burung yang diikuti lewat satelit terlihat terbang menyusuri jalan raya dan berbelok di pintu keluar yang tepat.
> Yet a compass is of no use without a map, and how a bird in a strange place knows whether home lies north or south of it is still argued about.|Namun kompas tidak berguna tanpa peta, dan bagaimana burung di tempat asing tahu apakah rumahnya di utara atau selatannya masih diperdebatkan.
~ lid = tutup
~ gift = bakat
~ hen = burung betina
~ compass = kompas
~ confuses = membingungkan
~ exit = pintu keluar
? ide | What does the passage mainly discuss?
@ 2,6,14
= The ability of a bird to find its home
- The use of animals by armies in wartime
- The speed of messages before the telegraph
- The dangers that birds meet on highways
! Bacaan membahas kemampuan merpati pulang.
? kata | The word "gift" in the passage is closest in meaning to
@ 3
= natural ability
- present
- message
- old custom
! "Gift" di sini berarti bakat.
? simpul | Why did Reuter use pigeons?
@ 4
= They brought news more quickly than other means.
- They were cheaper to keep than a telegraph line.
- They could carry heavier letters than a horse.
- They were able to fly at night and in storms.
! Lebih cepat daripada kereta.
? tujuan | Why does the author mention Cher Ami?
@ 5
= To give an example of a pigeon's service
- To explain how pigeons are trained at home
- To show that pigeons are often badly treated
- To describe the best kind of pigeon for races
! Contoh jasa merpati dalam perang.
? hubung | Why did some pigeons fly in the wrong direction?
@ 8,9
= Their inner clock had been changed.
- They had been kept without any food.
- Their home had been moved away.
- They had never seen the sun before.
! Lampu yang terlambat enam jam menggeser jam tubuhnya.
? rinci | When does a magnet on the head confuse a pigeon?
@ 10
= When the sky is covered
- When the sun is shining
- When it is close to home
- When it flies with others
! Hanya saat berawan.
? simpul | What does the author mean by saying "Near home they do as we do"?
@ 12,13
= They follow familiar roads.
- They rest during the night.
- They ask others for the way.
- They travel by satellite.
! Mereka menyusuri jalan raya dan berbelok di pintu keluar.
? rujuk | The word "it" in the phrase "south of it" in the passage refers to
@ 14
= the strange place where the bird is
- the home of the bird
- the compass inside the bird
- the map used by scientists
! Utara atau selatan dari tempat burung itu berada.
? simpul | What is still not understood about pigeons?
@ 14
= How they know where they are
- How they use the light of the sun
- How they recognize a highway
- How they can fly for so long
! Kompas ada, petanya yang masih diperdebatkan.
? kata | The word "proper" in the passage is closest in meaning to
@ 13
= right
- last
- polite
- narrow
! "Proper exit" berarti pintu keluar yang tepat.
`);
  R.set(`
# Ilmu manusia | The Chemist Who Wore Scarlet
> John Dalton, who gave us the modern idea of the atom, was a serious man and a Quaker, and Quakers dressed in gray and brown.|John Dalton, yang memberi kita gagasan modern tentang atom, adalah orang serius dan seorang Quaker, dan kaum Quaker berpakaian abu-abu dan cokelat.
+ It is told that he once bought silk stockings for his mother.|Konon ia pernah membelikan ibunya stoking sutra.
+ "They are the color of a cherry, John," she cried.|"Ini warnanya seperti ceri, John," serunya.
+ To him they were a dull blue.|Bagi John warnanya biru kusam.
> In 1794 he described his own eyes to a learned society in Manchester, the first scientific report on color blindness.|Pada tahun 1794 ia menggambarkan matanya sendiri kepada perkumpulan ilmiah di Manchester, laporan ilmiah pertama tentang buta warna.
+ Grass and blood, he wrote, looked much alike to him.|Rumput dan darah, tulisnya, tampak hampir sama baginya.
+ He supposed that the liquid in his eyes must be blue and asked that they be examined after his death.|Ia menduga cairan di matanya pasti biru dan meminta matanya diperiksa sesudah ia meninggal.
+ It was as clear as water.|Cairannya sejernih air.
> The real cause lies in the back of the eye.|Penyebab sebenarnya ada di bagian belakang mata.
+ There most of us have three kinds of cells for color, which answer best to red, green, and blue light, and the brain compares their messages.|Di sana kebanyakan kita punya tiga jenis sel warna, yang paling peka terhadap cahaya merah, hijau, dan biru, dan otak membandingkan pesannya.
+ If one kind is missing or weak, certain colors cannot be told apart.|Kalau satu jenis tidak ada atau lemah, warna tertentu tidak bisa dibedakan.
+ In 1995 a bit of Dalton's eye, which had been kept in a jar for a century and a half, was tested, and the cells for green were found to be missing.|Pada tahun 1995 secuil mata Dalton, yang disimpan dalam stoples selama satu setengah abad, diperiksa, dan ternyata sel untuk hijaunya tidak ada.
> The plan for these cells is carried on the X chromosome.|Rancangan sel ini dibawa di kromosom X.
+ A woman has two of these, so that one can make up for a fault in the other; a man has only one.|Perempuan punya dua, sehingga yang satu bisa menutupi kekurangan yang lain; lelaki hanya punya satu.
+ That is why about one man in twelve is affected, but only one woman in two hundred.|Itu sebabnya sekitar satu dari dua belas lelaki terkena, tetapi hanya satu dari dua ratus perempuan.
> When Dalton was presented to the king, he wore a university robe of bright scarlet, a color forbidden to Quakers.|Saat Dalton diperkenalkan kepada raja, ia memakai jubah universitas berwarna merah menyala, warna yang terlarang bagi kaum Quaker.
+ To his eyes it was the color of mud.|Di matanya warnanya seperti lumpur.
~ stockings = stoking
~ learned = terpelajar
~ examined = diperiksa
~ told apart = dibedakan
~ jar = stoples
~ scarlet = merah menyala
? ide | What does the passage mainly discuss?
@ 5,9,15
= The discovery and cause of color blindness
- The clothes worn by Quakers in England
- The modern idea of the atom in chemistry
- The laws about dress at the royal court
! Bacaan membahas buta warna lewat kisah Dalton.
? tujuan | Why does the author tell the story of the stockings?
@ 2,3,4
= To show how Dalton saw colors
- To show how kind Dalton was
- To show how rich Dalton's family was
- To show how strict his mother was
! Merah ceri tampak biru kusam baginya.
? rinci | What did Dalton believe about his eyes?
@ 7
= They contained a colored liquid.
- They would become weaker with age.
- They were like those of his mother.
- They could be cured by a doctor.
! Ia menduga cairan matanya biru.
? rujuk | The word "It" in the phrase "It was as clear as water" in the passage refers to
@ 7,8
= the liquid
- the grass
- the report
- the blood
! Ternyata cairan matanya jernih.
? kata | The phrase "told apart" in the passage is closest in meaning to
@ 11
= seen as different
- spoken about
- taken to pieces
- mixed together
! "Told apart" berarti dibedakan.
? rinci | What was discovered in 1995?
@ 12
= Dalton had lacked one kind of cell.
- Dalton's theory of atoms was wrong.
- Dalton's eyes had been blue in color.
- Dalton had not really been color-blind.
! Sel untuk hijau tidak ada.
? hubung | Why are fewer women than men color-blind?
@ 14,15
= A second chromosome can correct a mistake.
- Women have more color cells than men do.
- Women learn the names of colors earlier.
- The disease is weakened by age in women.
! Dua kromosom X, yang satu menutupi kekurangan yang lain.
? kata | The word "affected" in the passage is closest in meaning to
@ 15
= touched by the problem
- tested by a doctor
- interested in color
- unhappy with himself
! "Affected" berarti terkena.
? simpul | Why did Dalton probably not mind wearing the robe?
@ 16,17
= It did not look bright to him.
- He had stopped being a Quaker.
- The king had told him to wear it.
- He wanted everyone to look at him.
! Di matanya warnanya seperti lumpur.
? simpul | What can be inferred about Quakers of that time?
@ 1,16
= They avoided bright colors.
- They did not study science.
- They were often color-blind.
- They refused to meet the king.
! Mereka berpakaian abu-abu dan cokelat; merah menyala terlarang.
`);
  R.set(`
# Sejarah ilmu | The Story of Nothing
> The Romans built an empire without a sign for nothing.|Bangsa Romawi membangun kekaisaran tanpa tanda untuk "tidak ada".
+ Their numbers, such as XXIV, were good for writing on stone but dreadful for multiplying, and merchants did their sums with pebbles on a board.|Angkanya, seperti XXIV, bagus untuk ditulis di batu tetapi payah untuk perkalian, dan para pedagang berhitung dengan kerikil di atas papan.
> The trouble is one of place.|Masalahnya soal tempat.
+ In 27 the 2 means twenty, and in 207 it means two hundred, but only because something stands between it and the 7.|Dalam 27 angka 2 berarti dua puluh, dan dalam 207 berarti dua ratus, tetapi hanya karena ada sesuatu di antara angka itu dan angka 7.
+ The Babylonians, who first counted by places, simply left a gap, and the reader had to guess.|Bangsa Babilonia, yang pertama berhitung dengan nilai tempat, hanya mengosongkan celah, dan pembacanya harus menebak.
+ Later they put two small marks there.|Belakangan mereka menaruh dua tanda kecil di situ.
+ The Maya of Central America, quite independently, drew a shell.|Bangsa Maya di Amerika Tengah, sama sekali terpisah, menggambar kerang.
> All these were signs for an empty place, not numbers.|Semua ini tanda untuk tempat kosong, bukan bilangan.
+ The great step was taken in India.|Langkah besarnya diambil di India.
+ In the year 628 the astronomer Brahmagupta wrote down rules for zero as for any other number: a number taken from itself is zero, and zero added to a number leaves it unchanged.|Pada tahun 628 astronom Brahmagupta menuliskan aturan untuk nol seperti untuk bilangan lain: bilangan yang dikurangi dirinya sendiri adalah nol, dan nol yang ditambahkan ke suatu bilangan tidak mengubahnya.
+ Only division defeated him, and it has no answer still.|Hanya pembagian yang mengalahkannya, dan sampai sekarang pun tidak ada jawabannya.
> The Arabs carried the ten signs to the west, together with the word sifr, "empty," from which we have both "zero" and "cipher."|Orang Arab membawa sepuluh tanda itu ke barat, bersama kata sifr, "kosong", yang menurunkan kata "zero" dan "cipher".
+ Europe did not trust them.|Eropa tidak mempercayainya.
+ In 1299 the bankers of Florence were forbidden to use them in their books, because a 0 could so easily be turned into a 6 or a 9.|Pada tahun 1299 para bankir Florence dilarang memakainya dalam pembukuan, karena angka 0 begitu mudah diubah menjadi 6 atau 9.
+ The merchants used them all the same, in secret, for they were quick.|Para pedagang tetap memakainya, diam-diam, karena cepat.
> Today every picture, song, and letter in a computer is written with two signs, and one of them is nothing.|Sekarang setiap gambar, lagu, dan surat di komputer ditulis dengan dua tanda, dan salah satunya adalah "tidak ada".
~ empire = kekaisaran
~ pebbles = kerikil
~ gap = celah
~ independently = secara terpisah
~ division = pembagian
~ merchants = pedagang
? ide | What is the main topic of the passage?
@ 4,9,10
= The development of the idea of zero
- The numbers that were used by Romans
- The first bankers in the city of Florence
- The way in which a computer is built
! Bacaan membahas sejarah angka nol.
? simpul | What was the disadvantage of Roman numbers?
@ 2
= They were hard to calculate with.
- They could not be written on stone.
- They were known only to merchants.
- They were too similar to letters.
! Payah untuk perkalian.
? tujuan | Why does the author mention 27 and 207?
@ 4
= To explain why a sign for an empty place is needed
- To show how the Babylonians wrote large numbers
- To give an example of a mistake made by a banker
- To compare the numbers of two different countries
! Nilai angka 2 bergantung pada adanya nol.
? rinci | How did the Babylonians first show an empty place?
@ 5
= They did not write anything there.
- They drew the picture of a shell.
- They put a small circle there.
- They used a sign for the number one.
! Mereka hanya mengosongkan celah.
? kata | The word "independently" in the passage is closest in meaning to
@ 7
= without contact with others
- a long time afterward
- with great difficulty
- in a careless way
! "Independently" berarti terpisah, tanpa pengaruh yang lain.
? simpul | What was new about Brahmagupta's work?
@ 8,10
= He treated zero as a real number.
- He invented the word that we use for zero.
- He used zero only to mark an empty place.
- He showed how to divide by zero.
! Ia menulis aturan nol seperti bilangan lain.
? rujuk | The word "them" in the phrase "Europe did not trust them" in the passage refers to
@ 12,13
= the ten signs
- the Arabs
- the words
- the bankers
! Sepuluh tanda angka dari India.
? hubung | Why were the new signs forbidden in Florence?
@ 14
= They could be changed by dishonest people.
- They were difficult for merchants to read.
- They had come from a distant country.
- They took too long to write in a book.
! Angka 0 mudah diubah menjadi 6 atau 9.
? simpul | What is the "nothing" mentioned in the last sentence?
@ 16
= The sign 0
- An empty page
- A lost letter
- The sign 1
! Komputer memakai 0 dan 1.
? kata | The word "dreadful" in the passage is closest in meaning to
@ 2
= very bad
- quite new
- useful
- too short
! "Dreadful" berarti payah, buruk sekali.
`);
  R.set(`
# Sejarah Amerika | The Last Spike
> Before 1869 a traveler from New York to California could choose among three evils: six months in a wagon, six months in a ship around Cape Horn, or a shorter way through the fever swamps of Panama.|Sebelum 1869 orang yang pergi dari New York ke California bisa memilih satu dari tiga keburukan: enam bulan naik gerobak, enam bulan naik kapal mengitari Tanjung Horn, atau jalan lebih pendek melalui rawa demam di Panama.
> In 1862 Congress decided to join the two coasts by rail.|Pada tahun 1862 Kongres memutuskan menghubungkan kedua pantai dengan rel.
+ One company, the Union Pacific, would build west from Nebraska; another, the Central Pacific, would build east from Sacramento.|Satu perusahaan, Union Pacific, akan membangun ke barat dari Nebraska; yang lain, Central Pacific, akan membangun ke timur dari Sacramento.
+ Each was paid in land and loans for every mile, and so the work became a race.|Masing-masing dibayar dengan tanah dan pinjaman untuk setiap mil, sehingga pekerjaan itu menjadi perlombaan.
> The two halves were not equal.|Kedua bagiannya tidak sebanding.
+ The Union Pacific crossed the open plains, often laying several miles in a day.|Union Pacific melintasi dataran terbuka, sering memasang beberapa mil dalam sehari.
+ The Central Pacific met a wall of granite, the Sierra Nevada, almost at once.|Central Pacific hampir langsung bertemu tembok granit, Sierra Nevada.
+ Few white men would do such work for long, and the company hired Chinese laborers, in the end more than ten thousand.|Sedikit orang kulit putih mau lama mengerjakan pekerjaan seperti itu, dan perusahaan mempekerjakan buruh Tionghoa, akhirnya lebih dari sepuluh ribu orang.
+ With hammers and black powder they cut fifteen tunnels, in some places no more than a foot a day, and they lived through two winters under the snow.|Dengan palu dan mesiu mereka menggali lima belas terowongan, di beberapa tempat tidak lebih dari satu kaki sehari, dan mereka melewati dua musim dingin di bawah salju.
> On May 10, 1869, the lines met at Promontory, Utah.|Pada 10 Mei 1869 kedua jalur itu bertemu di Promontory, Utah.
+ A gold spike was put into the last tie, and a telegraph operator sent a single word to the whole nation: "Done."|Paku emas dipasang di bantalan terakhir, dan seorang operator telegraf mengirim satu kata ke seluruh negeri: "Selesai."
+ In the famous photograph of that day hardly a Chinese face can be seen.|Dalam foto terkenal dari hari itu hampir tidak terlihat satu pun wajah Tionghoa.
> The journey now took a week.|Perjalanannya sekarang memakan seminggu.
+ For the peoples of the plains, whose land had been given away and whose bison were soon shot from the windows of the trains, it was the beginning of the end.|Bagi bangsa-bangsa di dataran, yang tanahnya dibagi-bagikan dan yang bisonnya segera ditembaki dari jendela kereta, itulah awal dari akhir.
~ evils = keburukan
~ swamps = rawa
~ loans = pinjaman
~ laborers = buruh
~ tunnels = terowongan
~ spike = paku besar
? ide | What does the passage mainly discuss?
@ 2,3,10
= The building of a railroad across a continent
- The best way to travel to New York by sea
- The discovery of gold in the state of Utah
- The photographs of famous railroad stations
! Bacaan membahas jalur kereta lintas benua.
? simpul | What does the author mean by "three evils"?
@ 1
= Every way of traveling was unpleasant.
- Every way of traveling was forbidden.
- Travelers were often robbed on the road.
- Travelers could not decide where to live.
! Ketiga jalannya sama-sama buruk.
? hubung | Why did the work become a race?
@ 4
= More miles brought a company more money.
- The first train was to leave within a year.
- The workers were paid only by the hour.
- Each company wanted to use the best land.
! Dibayar per mil.
? rinci | What difficulty did the Central Pacific meet?
@ 7
= Mountains of hard rock
- Large herds of bison
- Swamps full of fever
- Wide and open plains
! Tembok granit Sierra Nevada.
? rujuk | The word "they" in the phrase "they cut fifteen tunnels" in the passage refers to
@ 8,9
= the Chinese laborers
- the two companies
- the hammers
- the white men
! Buruh Tionghoa menggali terowongan.
? kata | The word "hired" in the passage is closest in meaning to
@ 8
= employed
- dismissed
- trained
- carried
! "Hired" berarti mempekerjakan.
? tujuan | Why does the author mention the photograph?
@ 12
= To suggest that some workers were not given credit
- To prove that the ceremony took place in the morning
- To explain how the news was sent to the nation
- To show that the last spike was made of gold
! Buruh Tionghoa hampir tidak terlihat di foto.
? kecuali | All of the following are mentioned about the ceremony at Promontory EXCEPT
@ 10,11
= a speech by the president
- a spike of gold
- a message by telegraph
- the meeting of the lines
! Pidato presiden tidak disebut.
? simpul | How did the railroad affect the peoples of the plains?
@ 14
= It destroyed their way of life.
- It gave them work in the stations.
- It allowed them to travel cheaply.
- It brought them back their land.
! "The beginning of the end."
? kata | The word "whole" in the passage is closest in meaning to
@ 11
= entire
- new
- distant
- proud
! "The whole nation" berarti seluruh negeri.
`);
  R.set(`
# Biologi | Two Lives in One
> On a bare rock near the South Pole, where nothing else can live, there may be a patch of orange no bigger than a coin.|Di batu gundul dekat Kutub Selatan, tempat tidak ada yang lain bisa hidup, mungkin ada bercak jingga yang tidak lebih besar daripada koin.
+ It is a lichen, and it is not one living thing but two.|Itu lumut kerak, dan ia bukan satu makhluk hidup melainkan dua.
> When the Swiss botanist Simon Schwendener said this in 1867, his colleagues were insulted.|Saat ahli botani Swiss Simon Schwendener mengatakan hal ini pada tahun 1867, rekan-rekannya merasa terhina.
+ They had spent their lives giving names to lichens as if these were ordinary plants.|Mereka menghabiskan hidupnya menamai lumut kerak seakan-akan itu tumbuhan biasa.
+ But the microscope was on his side.|Tetapi mikroskop memihak kepadanya.
+ Threads of a fungus form a tiny house, and in it live thousands of green cells of an alga.|Benang-benang jamur membentuk rumah mungil, dan di dalamnya hidup ribuan sel hijau ganggang.
+ The alga makes sugar from light and feeds both; the fungus holds on to the rock, keeps in the water, and gives shade.|Ganggang membuat gula dari cahaya dan memberi makan keduanya; jamurnya berpegangan pada batu, menahan air, dan memberi keteduhan.
> Together they can stand what neither could bear alone.|Bersama-sama mereka tahan terhadap apa yang tidak sanggup ditanggung sendirian.
+ A lichen can dry out until it breaks like old bread, wait for months, and begin to work again a few minutes after rain.|Lumut kerak bisa mengering sampai patah seperti roti lama, menunggu berbulan-bulan, dan mulai bekerja lagi beberapa menit sesudah hujan.
+ In 2005 some were carried into space and left outside for two weeks; they came home alive.|Pada tahun 2005 beberapa dibawa ke antariksa dan dibiarkan di luar selama dua minggu; mereka pulang dalam keadaan hidup.
> They pay for this strength with slowness.|Mereka membayar kekuatan ini dengan kelambatan.
+ Many grow less than a millimeter in a year, and by measuring them one can tell how long ago a glacier left a stone.|Banyak yang tumbuh kurang dari satu milimeter setahun, dan dengan mengukurnya orang bisa tahu berapa lama yang lalu gletser meninggalkan sebuah batu.
> One thing they cannot stand is dirty air, since they have no roots and take everything from the wind.|Satu hal yang tidak bisa mereka tahan adalah udara kotor, karena mereka tidak berakar dan mengambil segalanya dari angin.
+ In the last century they vanished from the trees of large cities.|Pada abad lalu mereka lenyap dari pepohonan di kota besar.
+ Where the air has been cleaned, a gray or yellow spot on a park bench is a sign of good news.|Di tempat yang udaranya sudah bersih, bercak kelabu atau kuning di bangku taman adalah tanda kabar baik.
~ patch = bercak
~ insulted = terhina
~ threads = benang
~ shade = keteduhan
~ vanished = lenyap
~ bench = bangku
? ide | What is the passage mainly about?
@ 2,8
= A living partnership and its qualities
- The discovery of life near the South Pole
- The naming of plants by Swiss scientists
- The effect of long journeys into space
! Bacaan membahas lumut kerak, gabungan dua makhluk.
? hubung | Why were Schwendener's colleagues insulted?
@ 3,4
= His idea made their work look mistaken.
- He had used their names without asking.
- He had not allowed them to use his microscope.
- His work was written in a foreign language.
! Mereka menamai lumut kerak seakan-akan tumbuhan biasa.
? simpul | What does the author mean by saying that "the microscope was on his side"?
@ 5
= It showed that he was right.
- It stood next to him.
- It had been made by him.
- It was better than theirs.
! Mikroskop membuktikan pendapatnya.
? rinci | What does the alga do for the fungus?
@ 7
= It produces food.
- It holds on to the rock.
- It keeps in the water.
- It gives shade.
! Ganggang membuat gula dari cahaya.
? tujuan | Why does the author mention "old bread"?
@ 9
= To describe how dry a lichen can become
- To explain what lichens usually feed on
- To give an example of a common fungus
- To show how lichens can be prepared as food
! Lumut kerak kering patah seperti roti lama.
? simpul | What did the experiment of 2005 show?
@ 10
= Lichens can survive extreme conditions.
- Lichens grow much faster in space.
- Lichens came to the Earth from space.
- Lichens change their color without air.
! Mereka pulang dalam keadaan hidup.
? hubung | How can lichens help to date a stone?
@ 12
= Their size shows how long they have been growing.
- Their color changes with every winter.
- Their threads contain a piece of the glacier.
- Their cells die when the ice has gone.
! Tumbuhnya sangat pelan dan teratur.
? kata | The word "bear" in the passage is closest in meaning to
@ 8
= endure
- carry away
- produce
- understand
! "Bear" berarti menanggung, tahan.
? simpul | What does a lichen on a park bench indicate?
@ 13,15
= The air is fairly clean.
- The bench is made of old wood.
- The park needs more trees.
- The winter has been long.
! Lumut kerak tidak tahan udara kotor.
? kata | The word "vanished" in the passage is closest in meaning to
@ 14
= disappeared
- spread
- fell down
- turned black
! "Vanished" berarti lenyap.
`);
  R.set(`
# Sejarah Amerika | The Man Who Gave Away Libraries
> Andrew Carnegie came to Pennsylvania from Scotland in 1848, a boy of twelve, and earned a dollar and twenty cents a week in a cotton mill.|Andrew Carnegie datang ke Pennsylvania dari Skotlandia pada tahun 1848, anak umur dua belas tahun, dan mendapat satu dolar dua puluh sen seminggu di pabrik kapas.
+ He had no money for books.|Ia tidak punya uang untuk buku.
+ A certain Colonel Anderson, however, opened his own library of four hundred volumes to working boys every Saturday, and Carnegie promised himself that, if wealth ever came to him, other poor boys should have the same chance.|Namun seorang Kolonel Anderson membuka perpustakaan pribadinya yang berisi empat ratus jilid untuk anak-anak pekerja setiap Sabtu, dan Carnegie berjanji pada dirinya bahwa, kalau kelak kaya, anak miskin lain harus punya kesempatan yang sama.
> Wealth came, from steel.|Kekayaan datang, dari baja.
+ In 1901 he sold his mills and was perhaps the richest man on Earth.|Pada tahun 1901 ia menjual pabriknya dan mungkin menjadi orang terkaya di Bumi.
+ "The man who dies rich," he had written, "dies disgraced."|"Orang yang mati dalam keadaan kaya," tulisnya dulu, "mati dalam kehinaan."
> He paid for more than twenty-five hundred library buildings around the world, nearly seventeen hundred of them in the United States.|Ia membiayai lebih dari dua ribu lima ratus gedung perpustakaan di seluruh dunia, hampir seribu tujuh ratus di antaranya di Amerika Serikat.
+ The gift had a condition.|Hadiahnya bersyarat.
+ The town had to provide the land and promise a tenth of the cost every year for books and staff, for Carnegie did not wish to support people who would not support themselves.|Kotanya harus menyediakan tanah dan menjanjikan sepersepuluh biayanya setiap tahun untuk buku dan pegawai, karena Carnegie tidak ingin menyokong orang yang tidak mau menyokong dirinya sendiri.
> The buildings changed the way in which people read.|Gedung-gedung itu mengubah cara orang membaca.
+ In older libraries a clerk fetched the book from behind a counter.|Di perpustakaan lama seorang pegawai mengambilkan bukunya dari balik meja.
+ In many of Carnegie's the shelves were open, there was a room for children, and one librarian at a desk in the middle could see everything.|Di banyak perpustakaan Carnegie raknya terbuka, ada ruang untuk anak-anak, dan satu pustakawan di meja tengah bisa melihat semuanya.
> Not every town said yes.|Tidak semua kota menerimanya.
+ The steelworkers had not forgotten that in 1892, when they had gone on strike at Homestead, armed guards had been sent against them, and that they worked twelve hours a day.|Para pekerja baja tidak lupa bahwa pada tahun 1892, saat mereka mogok di Homestead, penjaga bersenjata dikirim melawan mereka, dan bahwa mereka bekerja dua belas jam sehari.
+ "What good is a book," one of them asked, "to a man who has no time to read it?"|"Apa gunanya buku," tanya salah seorang, "bagi orang yang tidak punya waktu membacanya?"
~ mill = pabrik
~ volumes = jilid
~ wealth = kekayaan
~ disgraced = terhina
~ condition = syarat
~ on strike = mogok kerja
? ide | What does the passage mainly discuss?
@ 3,7,10
= A rich man's gift of libraries to towns
- The life of children in a cotton mill
- The production of steel in Pennsylvania
- The training of librarians in Scotland
! Bacaan membahas perpustakaan Carnegie.
? hubung | What gave Carnegie the idea for his gift?
@ 3
= He had been helped by a private library.
- He had worked in a library as a young man.
- He had been unable to sell all of his books.
- He had read about it in a Scottish newspaper.
! Kolonel Anderson membuka perpustakaannya bagi anak pekerja.
? kata | The word "volumes" in the passage is closest in meaning to
@ 3
= books
- sounds
- rooms
- visitors
! "Volumes" di sini berarti jilid buku.
? simpul | What did Carnegie believe about wealth?
@ 6
= It should be given away during one's life.
- It should be kept safely for one's children.
- It should be shared only with one's workers.
- It should be spent on large private houses.
! "The man who dies rich dies disgraced."
? rinci | What did a town have to do to receive a library?
@ 9
= Pay part of the cost every year
- Build the library itself
- Name it after Colonel Anderson
- Collect four hundred books
! Menyediakan tanah dan sepersepuluh biaya setiap tahun.
? rujuk | The word "them" in the phrase "nearly seventeen hundred of them" in the passage refers to
@ 7
= the buildings
- the towns
- the books
- the states
! Gedung perpustakaannya.
? hubung | How were many of Carnegie's libraries different from older ones?
@ 11,12
= Readers could take books from the shelves themselves.
- Readers had to pay a small amount for each book.
- Children were not allowed to enter the main room.
- Several clerks stood behind a long counter.
! Raknya terbuka.
? kata | The word "fetched" in the passage is closest in meaning to
@ 11
= brought
- hid
- bought
- repaired
! "Fetched" berarti mengambilkan.
? simpul | Why did some workers not welcome the libraries?
@ 14,15
= They thought that Carnegie had treated workers badly.
- They believed that the books were too difficult for them.
- They preferred to buy their books with their own money.
- They wanted the buildings to be made of steel.
! Mereka ingat pemogokan Homestead dan jam kerja yang panjang.
? simpul | What does the worker's question at the end imply?
@ 15
= Workers needed shorter hours more than books.
- Workers did not think that reading was useful.
- Workers wanted the libraries to be open at night.
- Workers had never been taught how to read.
! Buku tidak berguna tanpa waktu luang.
`);
  R.set(`
# Ilmu bumi | The Breathing of the Sea
> Twice a day the sea climbs up the beach and twice it goes away again.|Dua kali sehari laut memanjat pantai dan dua kali ia pergi lagi.
+ Sailors knew long ago that this had something to do with the moon, but not until Isaac Newton did anyone know what.|Para pelaut sudah lama tahu bahwa ini ada hubungannya dengan bulan, tetapi baru pada masa Isaac Newton orang tahu apa hubungannya.
> The moon pulls the Earth, and it pulls most strongly at what is nearest.|Bulan menarik Bumi, dan tarikannya paling kuat pada yang paling dekat.
+ The water on the side that faces the moon is therefore drawn up in a low, wide hill.|Karena itu air di sisi yang menghadap bulan tertarik naik menjadi bukit yang rendah dan lebar.
+ On the far side there is a second hill, for there the pull is weakest, and the water is, so to speak, left behind.|Di sisi jauhnya ada bukit kedua, karena di sana tarikannya paling lemah, dan airnya, bisa dibilang, tertinggal.
+ The Earth turns under both of them in the course of a day.|Bumi berputar di bawah keduanya dalam sehari.
+ Since the moon has moved on a little in the meantime, high water comes about fifty minutes later each day.|Karena bulan sudah bergeser sedikit sementara itu, air pasang datang sekitar lima puluh menit lebih lambat setiap hari.
> The sun pulls too, though less than half as strongly, because it is so far away.|Matahari juga menarik, walaupun kurang dari setengah kuatnya, karena sangat jauh.
+ When sun, moon, and Earth stand in one line, the tides are highest; when they form a corner, they are lowest.|Saat matahari, bulan, dan Bumi berdiri segaris, pasangnya paling tinggi; saat membentuk sudut, paling rendah.
> In the open ocean the hill is hardly half a meter.|Di samudra terbuka bukitnya hampir tidak sampai setengah meter.
+ The shape of the coast does the rest.|Bentuk pantai mengerjakan sisanya.
+ In the Bay of Fundy, in Canada, which grows narrower like a funnel, the water rises sixteen meters, and fishing boats that floated at noon stand on the mud by evening.|Di Teluk Fundy, di Kanada, yang makin menyempit seperti corong, airnya naik enam belas meter, dan perahu nelayan yang terapung pada tengah hari berdiri di lumpur menjelang malam.
> All this movement costs something.|Semua gerakan ini ada harganya.
+ The rubbing of the water slows the Earth, and the day grows longer by about two thousandths of a second in a century.|Gesekan airnya memperlambat Bumi, dan hari menjadi lebih panjang sekitar dua per seribu detik dalam seabad.
+ Certain corals, which add a thin line every day, show that four hundred million years ago a year had about four hundred days.|Karang tertentu, yang menambah satu garis tipis setiap hari, menunjukkan bahwa empat ratus juta tahun yang lalu setahun punya sekitar empat ratus hari.
~ tides = pasang surut
~ faces = menghadap
~ funnel = corong
~ mud = lumpur
~ rubbing = gesekan
~ corals = karang
? ide | What is the main topic of the passage?
@ 2,3,9
= The causes and effects of the tides
- The dangers of fishing in Canada
- The discoveries of Isaac Newton
- The age of the oldest corals in the sea
! Bacaan membahas pasang surut.
? hubung | Why is there a hill of water on the side away from the moon?
@ 5
= The moon's pull is weakest there.
- The sun's pull is strongest there.
- The ocean is much deeper there.
- The Earth turns more slowly there.
! Airnya tertinggal karena tarikannya paling lemah.
? rujuk | The word "them" in the phrase "under both of them" in the passage refers to
@ 4,5,6
= the hills of water
- the sun and the moon
- the sides of the moon
- the days
! Dua bukit air.
? hubung | Why does high water come later every day?
@ 7
= The moon changes its position.
- The Earth moves away from the sun.
- The water becomes heavier.
- The coast changes its shape.
! Bulan sudah bergeser sedikit.
? rinci | When are the tides highest?
@ 9
= When the three bodies are in a row
- When the three bodies form a corner
- When the moon cannot be seen at all
- When the sun is far from the Earth
! Saat matahari, bulan, dan Bumi segaris.
? kata | The word "drawn" in the passage is closest in meaning to
@ 4
= pulled
- painted
- pushed
- turned
! "Drawn up" berarti tertarik naik.
? tujuan | Why does the author mention the Bay of Fundy?
@ 11,12
= To show how the coast can increase a tide
- To show where the tides were first measured
- To give an example of a very quiet harbor
- To compare Canada with other countries
! Teluk seperti corong membuat pasangnya enam belas meter.
? hubung | What makes the day longer?
@ 14
= The friction of moving water
- The heat of the sun in summer
- The growth of corals in the sea
- The weight of the moon's rocks
! Gesekan air memperlambat Bumi.
? simpul | What do the corals show?
@ 15
= The Earth once turned faster.
- The sea was once much colder.
- The moon was once much smaller.
- The year was once much shorter in hours.
! Empat ratus hari setahun berarti harinya lebih pendek.
? kata | The word "hardly" in the passage is closest in meaning to
@ 10
= not quite
- strongly
- exactly
- more than
! "Hardly half a meter" berarti hampir tidak sampai setengah meter.
`);
  R.set(`
# Sastra | A Spring Evening in Harlem
> In March 1924 a hundred and ten people sat down to dinner in a club in New York.|Pada Maret 1924 seratus sepuluh orang duduk makan malam di sebuah klub di New York.
+ They had been invited by the sociologist Charles Johnson, and the seating was his secret art: beside each young Black writer he had placed a white editor or publisher.|Mereka diundang sosiolog Charles Johnson, dan pengaturan tempat duduknya adalah seni rahasianya: di samping setiap penulis kulit hitam muda ia menempatkan seorang editor atau penerbit kulit putih.
+ By midnight poems had been read, hands had been shaken, and a movement had a beginning.|Menjelang tengah malam sajak sudah dibacakan, tangan sudah berjabatan, dan sebuah gerakan punya permulaan.
> The writers came from everywhere, for Harlem was where one went.|Para penulis itu datang dari mana-mana, karena Harlem adalah tempat yang dituju orang.
+ In a few streets north of Central Park lived doctors, waiters, musicians, and students from the South and from the islands of the Caribbean.|Di beberapa jalan di utara Central Park tinggal dokter, pelayan, pemusik, dan mahasiswa dari Selatan dan dari kepulauan Karibia.
+ Langston Hughes, twenty years old, came up the steps of the subway, he remembered, took a deep breath, and felt happy.|Langston Hughes, berumur dua puluh tahun, menaiki tangga kereta bawah tanah, kenangnya, menarik napas dalam-dalam, dan merasa bahagia.
> They did not agree on what to write.|Mereka tidak sepakat tentang apa yang harus ditulis.
+ The older leaders wanted books that would show educated, polite people and so win respect.|Para pemimpin yang lebih tua menginginkan buku yang menampilkan orang terpelajar dan sopan sehingga memenangkan rasa hormat.
+ Hughes put the rhythm of the blues into his verse and wrote about cooks, elevator boys, and rent parties.|Hughes memasukkan irama blues ke dalam sajaknya dan menulis tentang juru masak, penjaga lift, dan pesta patungan sewa.
+ Zora Neale Hurston collected the tall stories that were told on the porch of a store in her Florida village, and she wrote them down in the language in which she had heard them.|Zora Neale Hurston mengumpulkan cerita bualan yang dituturkan di beranda toko di desanya di Florida, dan menuliskannya dalam bahasa saat ia mendengarnya.
> The money ended with the crash of 1929, and many of the books went out of print.|Uangnya habis bersama kejatuhan bursa 1929, dan banyak bukunya tidak dicetak lagi.
+ Hurston died poor in 1960 and was buried without a stone.|Hurston meninggal dalam kemiskinan pada tahun 1960 dan dimakamkan tanpa nisan.
+ In 1973 a young novelist, Alice Walker, walked through the high grass of a Florida cemetery, calling her name, and set one up.|Pada tahun 1973 seorang novelis muda, Alice Walker, berjalan di rumput tinggi sebuah pemakaman di Florida, memanggil namanya, dan mendirikan nisan itu.
+ Today schoolchildren read them both.|Sekarang anak sekolah membaca karya keduanya.
~ publisher = penerbit
~ movement = gerakan
~ breath = napas
~ rhythm = irama
~ porch = beranda
~ cemetery = pemakaman
? ide | What does the passage mainly discuss?
@ 3,4,7
= A group of Black writers and their work
- The history of a famous club in New York
- The journey of students to the Caribbean
- The rules for writing a good modern poem
! Bacaan membahas para penulis Harlem.
? simpul | What was the purpose of Johnson's seating plan?
@ 2
= To bring writers and publishers together
- To keep old friends from talking too much
- To honor the oldest writers in the room
- To make the dinner end before midnight
! Penulis duduk di samping penerbit.
? simpul | What does the author mean by "Harlem was where one went"?
@ 4
= Many people were attracted to it.
- It was the only place with a subway.
- Everyone in New York had to visit it.
- It was easy to get lost in its streets.
! Harlem menjadi tujuan banyak orang.
? hubung | Why did older leaders want books about educated people?
@ 8
= They thought that such books would earn respect.
- They thought that such books would be cheaper.
- They were all doctors and teachers themselves.
- They did not enjoy the rhythm of the blues.
! Supaya memenangkan rasa hormat.
? kecuali | According to the passage, Hughes wrote about all of the following EXCEPT
@ 9
= doctors
- cooks
- elevator boys
- parties
! Dokter disebut sebagai penghuni Harlem, bukan bahan sajaknya.
? rinci | What did Zora Neale Hurston collect?
@ 10
= Stories told by ordinary people
- Old books that were out of print
- Letters from other young writers
- Songs that were heard in the subway
! Cerita yang dituturkan di beranda toko.
? hubung | Why did the movement lose its support?
@ 11
= The economy collapsed.
- The writers left New York.
- The club was closed down.
- The leaders grew too old.
! Kejatuhan bursa 1929.
? rujuk | The word "one" in the phrase "set one up" in the passage refers to
@ 12,13
= a stone
- a name
- a store
- a novel
! Hurston dimakamkan tanpa nisan; Walker mendirikannya.
? kata | The word "win" in the passage is closest in meaning to
@ 8
= gain
- defeat
- lose
- demand
! "Win respect" berarti memperoleh rasa hormat.
? kata | The word "verse" in the passage is closest in meaning to
@ 9
= poetry
- voice
- music
- a letter
! "Verse" berarti sajak.
`);
  R.set(`
# Biologi | The Butterfly's Long Journey
> Every autumn a butterfly that weighs half a gram sets out from Canada for a mountain in Mexico, which it has never seen.|Setiap musim gugur kupu-kupu seberat setengah gram berangkat dari Kanada menuju gunung di Meksiko, yang belum pernah dilihatnya.
> For more than a century nobody knew where the monarchs went.|Selama lebih dari seabad tidak ada yang tahu ke mana kupu-kupu raja itu pergi.
+ Fred Urquhart, a zoologist in Toronto, began in the 1930s to look for a mark that would stay on a wing, and after many failures he found one: a tiny paper label with a number and the words "Send to Zoology University Toronto."|Fred Urquhart, ahli hewan di Toronto, mulai pada tahun 1930-an mencari tanda yang mau menempel di sayap, dan sesudah banyak kegagalan ia menemukannya: label kertas mungil berisi nomor dan tulisan "Kirim ke Zoologi Universitas Toronto".
+ Thousands of volunteers stuck on labels, and the finds led south, to Texas, and there stopped.|Ribuan relawan menempelkan label, dan temuannya mengarah ke selatan, ke Texas, lalu berhenti di situ.
> In January 1975 two of his helpers climbed a mountain west of Mexico City.|Pada Januari 1975 dua pembantunya mendaki gunung di sebelah barat Mexico City.
+ At three thousand meters the fir trees seemed to be covered with dead leaves.|Di ketinggian tiga ribu meter pohon-pohon cemaranya tampak tertutup daun mati.
+ Then the sun came out, and the leaves opened: millions upon millions of orange wings.|Lalu matahari muncul, dan daun-daunnya membuka: berjuta-juta sayap jingga.
+ Urquhart went to see it a year later, and while he sat resting, a branch broke under the weight and fell in front of him, and on it was a butterfly with a white label from Minnesota.|Urquhart datang melihatnya setahun kemudian, dan saat ia duduk beristirahat, sebuah dahan patah karena beratnya dan jatuh di depannya, dan di situ ada kupu-kupu berlabel putih dari Minnesota.
> None of these travelers will see Canada again.|Tidak satu pun pengelana ini akan melihat Kanada lagi.
+ In March they fly to Texas, lay their eggs on milkweed, and die.|Pada bulan Maret mereka terbang ke Texas, bertelur di tanaman milkweed, dan mati.
+ Their children live only a few weeks and move farther north, and so do theirs.|Anak-anaknya hidup hanya beberapa minggu dan bergerak lebih jauh ke utara, begitu pula cucunya.
+ The great-grandchildren, born as the days grow short, live for eight months and make the whole journey back.|Cicitnya, yang lahir saat hari-hari memendek, hidup delapan bulan dan menempuh seluruh perjalanan kembali.
> The way is not learned but inherited.|Jalannya tidak dipelajari melainkan diwariskan.
+ But where milkweed is killed on the farms and firs are cut on the mountains, there are fewer each year to inherit it.|Tetapi di tempat milkweed dibasmi di ladang dan cemara ditebang di gunung, makin sedikit setiap tahun yang mewarisinya.
~ label = label
~ volunteers = relawan
~ wings = sayap
~ branch = dahan
~ milkweed = tanaman milkweed
~ inherited = diwariskan
? ide | What does the passage mainly describe?
@ 1,2,12
= The yearly journey of a kind of butterfly
- The work of volunteers in a Mexican forest
- The many different kinds of milkweed plants
- The life of a zoologist who lived in Texas
! Bacaan membahas perjalanan kupu-kupu raja.
? rinci | What did Urquhart try to find for many years?
@ 3
= A label that would not fall off
- A forest where butterflies feed
- A way of keeping butterflies alive
- A group of people to help him
! Tanda yang mau menempel di sayap.
? simpul | Why did the finds stop in Texas?
@ 4,5
= Nobody was looking for labels farther south.
- The butterflies spend the winter in Texas.
- The labels came off in the warm weather.
- The volunteers had no more labels left.
! Kupu-kupunya meneruskan ke Meksiko, tetapi tidak ada yang melapor dari sana.
? simpul | What did the "dead leaves" turn out to be?
@ 6,7
= Butterflies with closed wings
- Labels that had been lost
- The leaves of the fir trees
- Pieces of orange paper
! Saat matahari muncul, "daun" itu membuka menjadi sayap.
? tujuan | Why does the author mention the white label from Minnesota?
@ 8
= It proved that the butterflies had come from the north.
- It showed that the branch had been too weak.
- It was the first label that Urquhart had made.
- It had been lost by one of Urquhart's helpers.
! Bukti bahwa kupu-kupu di Meksiko datang dari utara.
? rujuk | The word "theirs" in the passage refers to
@ 11
= the children of the children
- the eggs of the travelers
- the weeks in the north
- the plants in Texas
! "So do theirs" berarti begitu pula anak dari anak-anaknya.
? rinci | How are the great-grandchildren different from their parents?
@ 11,12
= They live much longer.
- They do not eat milkweed.
- They are larger and darker.
- They stay in one place.
! Delapan bulan, bukan beberapa minggu.
? kata | The word "whole" in the passage is closest in meaning to
@ 12
= complete
- difficult
- short
- secret
! "The whole journey" berarti seluruh perjalanan.
? hubung | Why is the number of monarchs falling?
@ 14
= They are losing the plants they need.
- They are caught by too many volunteers.
- They no longer remember the way.
- They are killed by the cold of Canada.
! Milkweed dibasmi dan cemara ditebang.
? kata | The word "failures" in the passage is closest in meaning to
@ 3
= attempts that did not work
- long journeys
- broken wings
- questions without answers
! "Failures" berarti kegagalan.
`);
  R.set(`
# Teknologi | The Stone That Heals Itself
> The largest dome of plain concrete in the world is in Rome, and it is nineteen hundred years old.|Kubah beton polos terbesar di dunia ada di Roma, dan umurnya seribu sembilan ratus tahun.
+ No steel holds up the Pantheon.|Tidak ada baja yang menyangga Pantheon.
+ Modern concrete, which is full of steel, is often in trouble after fifty.|Beton modern, yang penuh baja, sering bermasalah sesudah lima puluh tahun.
> What did the Romans know?|Apa yang diketahui bangsa Romawi?
+ Their builders were good judges of weight.|Para pembangunnya pandai menimbang berat.
+ At the foot of the dome they mixed in heavy stone, higher up broken brick, and near the top pumice, a rock so full of air that it floats.|Di kaki kubah mereka mencampurkan batu berat, lebih ke atas pecahan bata, dan dekat puncak batu apung, batu yang begitu penuh udara sampai bisa terapung.
+ In the middle they left a round hole, nine meters wide, through which the sun and the rain come in.|Di tengahnya mereka menyisakan lubang bundar selebar sembilan meter, tempat matahari dan hujan masuk.
> The rest is chemistry.|Sisanya soal kimia.
+ They burned limestone and mixed it with ash from the volcanoes near Naples.|Mereka membakar batu kapur dan mencampurnya dengan abu dari gunung berapi di dekat Napoli.
+ Such concrete hardens even under water, and in the walls of their harbors the sea has not eaten it away but has made it stronger, since new crystals have grown in the gaps.|Beton seperti itu mengeras bahkan di bawah air, dan pada tembok pelabuhannya laut tidak menggerogotinya melainkan membuatnya lebih kuat, karena kristal baru tumbuh di celahnya.
> Small white lumps can be seen in the mixture everywhere.|Gumpalan putih kecil terlihat di mana-mana dalam campurannya.
+ For a long time these were taken for signs of careless work.|Lama sekali gumpalan ini dikira tanda pekerjaan yang ceroboh.
+ In 2023 a team of engineers suggested something else.|Pada tahun 2023 sekelompok insinyur mengajukan hal lain.
+ When a crack opens and water runs in, the lumps, which are lime, dissolve, and the lime fills the crack again.|Saat sebuah retakan terbuka dan air masuk, gumpalan itu, yang berupa kapur, larut, dan kapurnya mengisi retakan itu lagi.
+ In their tests a gap of half a millimeter closed within two weeks.|Dalam percobaan mereka celah setengah milimeter menutup dalam dua minggu.
> The making of cement today gives off more carbon dioxide than all the airplanes in the sky.|Pembuatan semen sekarang melepaskan lebih banyak karbon dioksida daripada semua pesawat di langit.
+ A wall that lasts ten times as long would have to be built only once.|Tembok yang tahan sepuluh kali lebih lama cukup dibangun sekali saja.
~ dome = kubah
~ pumice = batu apung
~ harbors = pelabuhan
~ lumps = gumpalan
~ dissolve = larut
~ cement = semen
? ide | What is the main topic of the passage?
@ 1,4,10
= Why Roman concrete has lasted so long
- Why the Romans did not build with steel
- How the Pantheon was used by the Romans
- How volcanoes are formed near Naples
! Bacaan menjelaskan ketahanan beton Romawi.
? simpul | What is said about modern concrete?
@ 3
= It often does not last very long.
- It cannot be used for a dome.
- It is lighter than Roman concrete.
- It contains no steel inside.
! Sering bermasalah sesudah lima puluh tahun.
? hubung | Why did the builders use pumice near the top?
@ 6
= It made the dome lighter there.
- It let the sun shine through.
- It was cheaper than broken brick.
- It kept the rain out of the building.
! Batu apung penuh udara sehingga ringan.
? rinci | What did the Romans mix with burned limestone?
@ 9
= Volcanic ash
- Sea water
- Steel dust
- White crystals
! Abu gunung berapi di dekat Napoli.
? simpul | What is surprising about the Roman harbor walls?
@ 10
= Sea water has improved them.
- They were built without any stone.
- They have been moved by the sea.
- They are older than the volcanoes.
! Laut justru membuatnya lebih kuat.
? rujuk | The word "these" in the phrase "these were taken for signs" in the passage refers to
@ 11,12
= the white lumps
- the harbors
- the engineers
- the gaps
! Gumpalan putih dikira tanda kecerobohan.
? kata | The word "careless" in the passage is closest in meaning to
@ 12
= not done with attention
- done at a low price
- done a long time ago
- not finished in time
! "Careless" berarti ceroboh.
? hubung | According to the engineers, how is a crack closed?
@ 14
= Lime from the lumps fills it.
- Steel inside the wall expands.
- Workers put new ash into it.
- The weight above presses it together.
! Kapur larut lalu mengisi retakannya.
? tujuan | Why does the author mention airplanes?
@ 16
= To show how much harm cement production does
- To suggest a faster way of carrying stone
- To compare two inventions of modern times
- To explain how pictures of the dome were taken
! Sebagai pembanding besarnya emisi semen.
? kata | The word "lasts" in the passage is closest in meaning to
@ 17
= continues to exist
- comes at the end
- rises
- weighs
! "Lasts" berarti bertahan.
`);
  R.set(`
# Antariksa | Visitors with Long Hair
> In 1456 church bells were rung all over Europe against a comet.|Pada tahun 1456 lonceng gereja dibunyikan di seluruh Eropa untuk melawan sebuah komet.
+ Such things came without warning, hung over the houses with a tail like a sword, and were blamed for wars and sickness.|Benda seperti itu datang tanpa peringatan, menggantung di atas rumah dengan ekor seperti pedang, dan disalahkan atas perang dan penyakit.
+ The very word comes from the Greek for "long-haired."|Katanya sendiri berasal dari kata Yunani untuk "berambut panjang".
> The man who took away the fear was Edmond Halley.|Orang yang menghilangkan ketakutan itu adalah Edmond Halley.
+ He had persuaded his friend Newton to publish the laws of motion, and had paid the printer himself.|Ia membujuk temannya, Newton, untuk menerbitkan hukum gerak, dan membayar sendiri percetakannya.
+ With these laws he calculated the paths of twenty-four comets, and he noticed that those of 1531, 1607, and 1682 were almost the same.|Dengan hukum itu ia menghitung lintasan dua puluh empat komet, dan ia melihat bahwa lintasan tahun 1531, 1607, dan 1682 hampir sama.
+ It was one comet, he said, and it would return at the end of 1758.|Itu satu komet, katanya, dan ia akan kembali pada akhir 1758.
+ Halley knew that he would not live to see it.|Halley tahu ia tidak akan hidup untuk melihatnya.
+ On Christmas night of that year a farmer in Saxony found it in his telescope.|Pada malam Natal tahun itu seorang petani di Saxony menemukannya lewat teleskopnya.
> A comet is a dirty snowball a few kilometers across, left over from the time when the planets were made.|Komet adalah bola salju kotor selebar beberapa kilometer, sisa dari masa planet-planet dibentuk.
+ Far from the sun it is dark and frozen.|Jauh dari matahari ia gelap dan beku.
+ As it comes closer, the ice turns into gas and carries dust with it, and light and wind from the sun blow both away.|Saat makin dekat, esnya berubah menjadi gas dan membawa debu, dan cahaya serta angin dari matahari meniup keduanya.
+ A comet that is leaving therefore flies with its tail in front, like a girl walking with the wind behind her.|Karena itu komet yang sedang pergi terbang dengan ekor di depan, seperti gadis yang berjalan dengan angin dari belakang.
> Mark Twain was born in 1835, when Halley's comet stood in the sky.|Mark Twain lahir pada tahun 1835, saat komet Halley ada di langit.
+ "It is coming again," he said in 1909, "and I expect to go out with it."|"Ia akan datang lagi," katanya pada tahun 1909, "dan kuharap aku pergi bersamanya."
+ He died the next April, one day after it had passed nearest to the sun.|Ia meninggal bulan April berikutnya, sehari sesudah komet itu melintas paling dekat dengan matahari.
~ sword = pedang
~ blamed = disalahkan
~ persuaded = membujuk
~ paths = lintasan
~ frozen = beku
~ dust = debu
? ide | What does the passage mainly discuss?
@ 4,7,10
= What comets are and how they were understood
- Why church bells were rung in the Middle Ages
- How Mark Twain became interested in the stars
- How Newton discovered the laws of motion
! Bacaan membahas komet, dari ketakutan sampai pemahaman.
? simpul | Why were church bells rung in 1456?
@ 1,2
= People were afraid of the comet.
- People wished to welcome the comet.
- A long war had come to an end.
- A new church had just been opened.
! Komet dianggap pembawa perang dan penyakit.
? rinci | What did Halley do for Newton?
@ 5
= He helped to have his work published.
- He corrected a mistake in his laws.
- He lent him a powerful telescope.
- He taught him about the paths of comets.
! Ia membujuk Newton dan membayar percetakannya.
? hubung | What made Halley think that he was dealing with one comet?
@ 6,7
= Three paths were nearly identical.
- Three tails had the same length.
- Three farmers had told him so.
- Three comets came in one year.
! Lintasan 1531, 1607, dan 1682 hampir sama.
? rujuk | The word "those" in the phrase "those of 1531" in the passage refers to
@ 6
= the paths
- the laws
- the years
- the friends
! Lintasan komet tahun-tahun itu.
? kata | The word "persuaded" in the passage is closest in meaning to
@ 5
= convinced
- forbidden
- helped
- paid
! "Persuaded" berarti membujuk sampai mau.
? hubung | What gives a comet its tail?
@ 12
= The sun drives gas and dust away from it.
- Its speed becomes greater near the planets.
- Pieces of ice are pulled off by the Earth.
- The wind of the Earth moves the snow.
! Cahaya dan angin matahari meniup gas dan debu.
? tujuan | Why does the author mention a girl walking in the wind?
@ 13
= To make the direction of the tail clear
- To explain the origin of the word "comet"
- To describe the speed at which a comet moves
- To show that comets can be seen by children
! Seperti rambut yang tertiup ke depan.
? simpul | What can be inferred about Mark Twain?
@ 14,15,16
= His wish came true.
- He was a friend of Halley.
- He feared the comet.
- He never saw a comet.
! Ia berharap pergi bersama komet itu, dan itu terjadi.
? kata | The word "blamed" in the passage is closest in meaning to
@ 2
= held responsible
- remembered
- well known
- paid
! "Blamed for" berarti disalahkan atas.
`);
  R.set(`
# Sastra | The Woman in White
> When Emily Dickinson died in 1886, only about ten of her poems had been printed, all without her name.|Saat Emily Dickinson meninggal pada tahun 1886, hanya sekitar sepuluh sajaknya yang pernah dicetak, semuanya tanpa namanya.
+ Then her sister opened a drawer.|Lalu saudarinya membuka sebuah laci.
+ In it lay nearly eighteen hundred, many of them sewn together by hand into little books.|Di dalamnya ada hampir seribu delapan ratus sajak, banyak yang dijahit tangan menjadi buku-buku kecil.
> She had spent almost all her life in her father's house in Amherst, Massachusetts.|Ia menghabiskan hampir seluruh hidupnya di rumah ayahnya di Amherst, Massachusetts.
+ In later years she wore white, spoke to visitors from behind a half-open door, and let down cakes in a basket from her window to the children of the street.|Pada tahun-tahun akhir ia berpakaian putih, berbicara kepada tamu dari balik pintu yang setengah terbuka, dan menurunkan kue dalam keranjang dari jendelanya untuk anak-anak di jalan itu.
+ The town called her the Myth.|Kota itu menjulukinya Sang Mitos.
> She was not cut off from the world, however.|Namun ia tidak terputus dari dunia.
+ She wrote more than a thousand letters, read the newspaper daily, and was known as the best baker of bread in the county.|Ia menulis lebih dari seribu surat, membaca koran setiap hari, dan dikenal sebagai pembuat roti terbaik di daerahnya.
+ Lines of poems have been found on the backs of recipes and shopping lists.|Baris-baris sajak ditemukan di balik resep dan daftar belanja.
> In 1862 she sent four poems to a critic, Thomas Higginson, and asked whether they "breathed."|Pada tahun 1862 ia mengirim empat sajak kepada seorang kritikus, Thomas Higginson, dan bertanya apakah sajak itu "bernapas".
+ He was kind and puzzled.|Ia ramah dan bingung.
+ Her rhymes were not quite rhymes, dashes stood where commas should have been, and any noun might be given a capital letter.|Rimanya bukan rima yang utuh, tanda pisah berdiri di tempat yang seharusnya koma, dan kata benda mana pun bisa diberi huruf besar.
+ He advised her to wait before publishing.|Ia menyarankan supaya jangan menerbitkan dulu.
> The first editors, among them Higginson himself, repaired these "mistakes," and the book of 1890 sold out again and again.|Para editor pertama, termasuk Higginson sendiri, memperbaiki "kesalahan" itu, dan buku tahun 1890 itu habis terjual berkali-kali.
+ Not until 1955 could readers see what she had really written.|Baru pada tahun 1955 pembaca bisa melihat apa yang sebenarnya ia tulis.
+ By then poetry had caught up with her, and the dashes looked like breath.|Saat itu puisi sudah menyusulnya, dan tanda-tanda pisah itu tampak seperti napas.
~ drawer = laci
~ sewn = dijahit
~ basket = keranjang
~ recipes = resep
~ puzzled = bingung
~ rhymes = rima
? ide | What is the passage mainly about?
@ 1,3,15
= A poet whose work became known after her death
- A critic who helped young writers to publish
- A town that was famous for its bread and cakes
- A family that collected rare books of poetry
! Bacaan membahas Emily Dickinson.
? simpul | What can be inferred about Dickinson's sister?
@ 2,3
= She was surprised by what she found.
- She had written some of the poems.
- She had sewn the little books herself.
- She did not like the poems at all.
! Hanya sepuluh yang pernah dicetak; di laci ada 1.800.
? tujuan | Why does the author mention the cakes in the basket?
@ 5
= To give an example of her unusual habits
- To show that she earned money by baking
- To explain why children were afraid of her
- To suggest that she ate very little
! Contoh kebiasaannya yang tidak biasa.
? kata | The phrase "cut off" in the passage is closest in meaning to
@ 7
= separated
- hurt
- tired
- protected
! "Cut off from" berarti terputus dari.
? simpul | What do the backs of the recipes show?
@ 9
= She wrote whenever an idea came to her.
- She could not afford to buy any paper.
- She wrote mostly about food and cooking.
- She wanted to hide her poems from others.
! Ia menulis di kertas apa pun yang ada di dekatnya.
? rujuk | The word "they" in the passage refers to
@ 10
= the poems
- the letters
- the critics
- the newspapers
! Ia bertanya apakah keempat sajaknya "bernapas".
? hubung | Why was Higginson puzzled?
@ 11,12
= The poems did not follow the usual rules.
- The poems were written in white ink.
- The poet had not told him her name.
- The poet had asked for a lot of money.
! Rima, tanda baca, dan huruf besarnya tidak biasa.
? kata | The word "repaired" in the passage is closest in meaning to
@ 14
= corrected
- collected
- printed
- noticed
! "Repaired" berarti memperbaiki.
? rinci | What happened in 1955?
@ 15
= The poems appeared in their original form.
- The poems were sold out for the first time.
- The drawer with the poems was discovered.
- The house in Amherst became a museum.
! Pembaca baru bisa melihat tulisan aslinya.
? simpul | What does the author mean by "poetry had caught up with her"?
@ 16
= Later taste accepted her way of writing.
- Later poets copied her poems by hand.
- Later readers learned about her death.
- Later critics wrote more quickly than she did.
! Cara menulisnya mendahului zamannya.
`);
  R.set(`
# Biologi | The Web Under the Trees
> A walker in a forest sees the trees and, after rain, a few mushrooms.|Orang yang berjalan di hutan melihat pepohonan dan, sesudah hujan, beberapa jamur.
+ The mushroom is only the fruit.|Jamur itu hanya buahnya.
+ The body of the fungus lies below, in threads finer than hair, and a single handful of soil may hold several kilometers of them.|Tubuh jamurnya ada di bawah, berupa benang yang lebih halus daripada rambut, dan segenggam tanah saja bisa memuat beberapa kilometer benang itu.
> Many of these threads grow into the roots of trees, and there a trade takes place.|Banyak benang ini tumbuh ke dalam akar pohon, dan di situ terjadi perdagangan.
+ The tree pays in sugar, up to a fifth of all that it makes.|Pohon membayar dengan gula, sampai seperlima dari semua yang dibuatnya.
+ The fungus pays in water and phosphorus, which it can fetch from cracks too small for any root.|Jamur membayar dengan air dan fosfor, yang bisa diambilnya dari celah yang terlalu kecil bagi akar mana pun.
+ The bargain is more than four hundred million years old; without it plants might never have left the water.|Kesepakatan ini berumur lebih dari empat ratus juta tahun; tanpanya tumbuhan mungkin tidak pernah meninggalkan air.
> In 1997 Suzanne Simard, a Canadian who came from a family of loggers, reported something more.|Pada tahun 1997 Suzanne Simard, orang Kanada dari keluarga penebang kayu, melaporkan sesuatu yang lebih jauh.
+ She had put bags over young birches and firs and had given each a different kind of marked carbon.|Ia menyungkup pohon birch dan cemara muda dengan kantong dan memberi masing-masing karbon bertanda yang berbeda.
+ After some days she found carbon from the birch in the fir.|Sesudah beberapa hari ia menemukan karbon dari birch di dalam cemara.
+ The more the fir stood in the shade, the more it had received.|Makin teduh tempat cemara itu, makin banyak yang diterimanya.
> Newspapers wrote of a "wood wide web" in which mother trees feed their children and warn their neighbors.|Koran menulis tentang "jaringan hutan" tempat pohon induk memberi makan anaknya dan memperingatkan tetangganya.
+ Here many botanists ask for patience.|Di sini banyak ahli botani meminta kesabaran.
+ That carbon moves is certain; how much of it goes through the threads and how much through the soil, and whether it does the smaller tree any good, has been measured in only a few forests.|Bahwa karbon berpindah sudah pasti; berapa yang lewat benang dan berapa yang lewat tanah, dan apakah itu berguna bagi pohon yang lebih kecil, baru diukur di beberapa hutan.
+ A beautiful story, they say, must be tested twice.|Cerita yang indah, kata mereka, harus diuji dua kali.
~ mushrooms = jamur
~ handful = segenggam
~ trade = perdagangan
~ bargain = kesepakatan
~ loggers = penebang kayu
~ patience = kesabaran
? ide | What does the passage mainly discuss?
@ 4,8,14
= The connection between trees and fungi
- The best mushrooms to collect in a forest
- The work of loggers in the west of Canada
- The first plants that grew under the water
! Bacaan membahas hubungan pohon dan jamur di bawah tanah.
? simpul | Why does the author call the mushroom "only the fruit"?
@ 2,3
= Most of the fungus cannot be seen.
- Most mushrooms can be eaten raw.
- Mushrooms grow on the branches of trees.
- Mushrooms appear only once in many years.
! Tubuh jamurnya ada di dalam tanah.
? rujuk | The word "them" in the phrase "several kilometers of them" in the passage refers to
@ 3
= threads
- trees
- roots
- mushrooms
! Benang jamurnya.
? rinci | What does a tree give to the fungus?
@ 5
= Sugar
- Water
- Shade
- Phosphorus
! "The tree pays in sugar."
? hubung | Why can the fungus reach things that a root cannot?
@ 3,6
= It is much thinner.
- It is much stronger.
- It lives much longer.
- It grows only at night.
! Benangnya bisa masuk ke celah yang sangat kecil.
? kata | The word "bargain" in the passage is closest in meaning to
@ 7
= agreement
- low price
- forest
- discovery
! "Bargain" di sini berarti kesepakatan.
? rinci | What did Simard discover?
@ 10
= Carbon had passed from one kind of tree to another.
- Birches grow faster when they are covered by bags.
- Firs do not need any light in order to make sugar.
- Loggers had damaged the roots of the young trees.
! Karbon dari birch ditemukan di cemara.
? simpul | Which tree received the most carbon?
@ 11
= One that got little light
- One that was very old
- One that stood in the sun
- One that had no roots
! Makin teduh, makin banyak yang diterima.
? simpul | What is the attitude of many botanists toward the newspaper stories?
@ 13,14,15
= They are cautious about them.
- They are completely against them.
- They are proud of having written them.
- They are not aware of them.
! Mereka meminta kesabaran dan pengujian ulang.
? kata | The word "marked" in the passage is closest in meaning to
@ 9
= able to be recognized
- written on paper
- very expensive
- full of holes
! "Marked carbon" berarti karbon yang diberi tanda.
`);
  R.set(`
# Sejarah ilmu | A Dish by the Window
> In September 1928 Alexander Fleming came back to his untidy laboratory in London after a holiday.|Pada September 1928 Alexander Fleming kembali ke laboratoriumnya yang berantakan di London sesudah berlibur.
+ Glass dishes in which he had been growing bacteria stood in a pile, and on one of them was a spot of mold.|Cawan kaca tempat ia membiakkan bakteri bertumpuk, dan di salah satunya ada bercak kapang.
+ He was about to wash it when he stopped.|Ia hampir mencucinya saat ia berhenti.
+ Around the mold the bacteria had disappeared.|Di sekeliling kapang itu bakterinya lenyap.
+ "That's funny," he said.|"Aneh," katanya.
> He named the unknown substance penicillin, and he showed that it killed many dangerous germs but did no harm to living cells.|Ia menamai zat yang tidak dikenal itu penisilin, dan menunjukkan bahwa zat itu membunuh banyak kuman berbahaya tetapi tidak merusak sel hidup.
+ He could not make it pure, however, or keep it for long, and after a few years he turned to other work.|Namun ia tidak bisa memurnikannya atau menyimpannya lama, dan sesudah beberapa tahun ia beralih ke pekerjaan lain.
> Ten years later Howard Florey and Ernst Chain, in Oxford, read his paper.|Sepuluh tahun kemudian Howard Florey dan Ernst Chain, di Oxford, membaca makalahnya.
+ War had begun, and they had almost no money; their helper Norman Heatley grew the mold in hospital bedpans and milk cans.|Perang sudah mulai, dan mereka hampir tidak punya uang; pembantunya, Norman Heatley, membiakkan kapang itu di pispot rumah sakit dan kaleng susu.
+ Their first patient, in February 1941, was a policeman named Albert Alexander, who was dying of an infection.|Pasien pertamanya, pada Februari 1941, adalah polisi bernama Albert Alexander, yang sekarat karena infeksi.
+ In a day his fever fell and he asked for food.|Dalam sehari demamnya turun dan ia minta makan.
+ But there was so little of the drug that they had to win it back from his urine, and on the fifth day it was gone.|Tetapi obatnya begitu sedikit sehingga mereka harus mengambilnya kembali dari air seninya, dan pada hari kelima obatnya habis.
+ He died a month later.|Ia meninggal sebulan kemudian.
> Florey carried the mold to America, where a better kind was found on a melon in a market in Peoria, Illinois.|Florey membawa kapang itu ke Amerika, tempat jenis yang lebih baik ditemukan pada melon di pasar Peoria, Illinois.
+ By the summer of 1944 there was enough for every wounded soldier of the Allies.|Menjelang musim panas 1944 obatnya cukup untuk setiap tentara Sekutu yang terluka.
> When Fleming received the Nobel Prize with Florey and Chain, he gave a warning: whoever takes too little teaches the germs to resist.|Saat Fleming menerima Hadiah Nobel bersama Florey dan Chain, ia memberi peringatan: siapa yang minum terlalu sedikit mengajari kumannya untuk melawan.
~ untidy = berantakan
~ mold = kapang
~ germs = kuman
~ fever = demam
~ wounded = terluka
~ resist = melawan
? ide | What is the main topic of the passage?
@ 6,8,15
= How a great medicine was found and developed
- How doctors treated wounded soldiers in 1914
- How the Nobel Prize was given for the first time
- How a laboratory in London was kept clean
! Bacaan membahas penemuan dan pengembangan penisilin.
? simpul | Why did Fleming not wash the dish?
@ 3,4
= He noticed something unusual.
- He had no clean water left.
- He was called away by a friend.
- He wanted to keep the pile in order.
! Bakteri di sekeliling kapang lenyap.
? rujuk | The word "them" in the phrase "on one of them" in the passage refers to
@ 2
= dishes
- bacteria
- laboratories
- holidays
! Salah satu cawan kaca.
? hubung | Why did Fleming give up his work on penicillin?
@ 7
= He could not produce it in a useful form.
- He found that it was harmful to living cells.
- He had been asked to work in Oxford instead.
- He did not think that germs were dangerous.
! Tidak bisa dimurnikan atau disimpan lama.
? tujuan | Why does the author mention bedpans and milk cans?
@ 9
= To show how simple the equipment was
- To show how the mold was discovered
- To explain why the patients became ill
- To describe the hospitals of that time
! Mereka hampir tidak punya uang.
? hubung | Why did the policeman die?
@ 12,13
= There was not enough of the drug.
- The drug had made his fever rise.
- The doctors had chosen the wrong mold.
- He had refused to take any more of it.
! Pada hari kelima obatnya habis.
? kata | The phrase "about to" in the passage is closest in meaning to
@ 3
= ready to
- afraid to
- unable to
- asked to
! "Was about to wash" berarti hampir, baru mau mencuci.
? rinci | Where was a better kind of mold found?
@ 14
= On a piece of fruit
- In a hospital in Oxford
- On a wounded soldier
- In an old milk can
! Pada melon di pasar Peoria.
? simpul | What did Fleming warn against?
@ 16
= Using too small an amount of the drug
- Giving the drug to people without fever
- Sending the drug to other countries
- Growing the mold in dirty rooms
! Dosis kurang membuat kumannya kebal.
? kata | The word "pure" in the passage is closest in meaning to
@ 7
= not mixed with anything
- not expensive
- strong and heavy
- easy to see
! "Pure" berarti murni.
`);
  R.set(`
# Ilmu bumi | The Man Who Moved the Continents
> At Christmas in 1910 Alfred Wegener, a German weather scientist, was looking at a friend's new atlas.|Pada Natal 1910 Alfred Wegener, ilmuwan cuaca Jerman, sedang melihat atlas baru milik temannya.
+ Did not the coast of Brazil, he wrote to the woman whom he later married, fit the coast of Africa as if they had once been joined?|Bukankah pantai Brasil, tulisnya kepada perempuan yang kelak dinikahinya, cocok dengan pantai Afrika seakan-akan keduanya pernah bersatu?
> Others had seen this before him.|Orang lain sudah melihatnya sebelum dia.
+ Wegener went on to collect proofs.|Wegener melanjutkannya dengan mengumpulkan bukti.
+ The same small reptile, which could not have swum an ocean, lay in the rocks of both sides.|Reptil kecil yang sama, yang tidak mungkin berenang menyeberangi samudra, ada di batuan kedua sisi.
+ Mountains that broke off at the shore of one land went on in the other.|Pegunungan yang terputus di pantai daratan yang satu berlanjut di daratan yang lain.
+ There was coal, made from warm forests, in the ice of Spitsbergen, and there were scratches of glaciers in the heat of India.|Ada batu bara, yang terbentuk dari hutan hangat, di es Spitsbergen, dan ada goresan gletser di panasnya India.
+ It was, he said, like matching the torn pieces of a newspaper by the lines of print.|Ini, katanya, seperti mencocokkan sobekan koran menurut baris cetakannya.
> His book of 1915 was met with anger.|Bukunya tahun 1915 disambut dengan kemarahan.
+ "If we are to believe this," said an American geologist, "we must forget everything we have learned in the last seventy years."|"Kalau kita harus percaya ini," kata seorang geolog Amerika, "kita harus melupakan semua yang kita pelajari dalam tujuh puluh tahun terakhir."
+ The critics had one good argument: Wegener could not say what force was strong enough to push a continent.|Para pengkritik punya satu alasan bagus: Wegener tidak bisa mengatakan gaya apa yang cukup kuat untuk mendorong sebuah benua.
> In November 1930 he set out by dog sled from a station in the middle of Greenland, to which he had brought supplies, and never reached the coast.|Pada November 1930 ia berangkat dengan kereta anjing dari stasiun di tengah Greenland, yang ia kirimi perbekalan, dan tidak pernah sampai ke pantai.
+ He had just turned fifty.|Ia baru berumur lima puluh tahun.
> The missing force was found on the floor of the sea.|Gaya yang hilang itu ditemukan di dasar laut.
+ In the 1960s ships discovered that new rock rises along a crack in the middle of the Atlantic and spreads to both sides, about as fast as a fingernail grows.|Pada tahun 1960-an kapal-kapal menemukan bahwa batuan baru naik di sepanjang retakan di tengah Atlantik dan menyebar ke kedua sisi, kira-kira secepat kuku tumbuh.
+ Europe and America are farther apart this evening than they were this morning.|Eropa dan Amerika lebih berjauhan malam ini daripada tadi pagi.
~ atlas = atlas
~ coast = pantai
~ scratches = goresan
~ torn = sobek
~ argument = alasan
~ sled = kereta luncur
? ide | What does the passage mainly discuss?
@ 2,9,14
= A theory that was accepted only much later
- A journey that led to the middle of Greenland
- A map that contained a number of mistakes
- A newspaper that was read by many scientists
! Bacaan membahas gagasan Wegener tentang benua yang bergerak.
? simpul | How was Wegener different from others who had noticed the coasts?
@ 3,4
= He looked for evidence.
- He made better maps.
- He was the first to publish an atlas.
- He traveled to Brazil and Africa.
! Ia mengumpulkan bukti.
? hubung | Why was the small reptile important?
@ 5
= It could not have crossed the sea by itself.
- It was the first animal that lived in Africa.
- It could live in warm and in cold countries.
- It was still alive on both of the continents.
! Reptil yang sama ada di kedua sisi samudra.
? kecuali | All of the following are mentioned as evidence EXCEPT
@ 5,6,7
= similar languages
- fossils of an animal
- lines of mountains
- traces of ice
! Bahasa tidak disebut.
? tujuan | Why does the author mention a torn newspaper?
@ 8
= To explain how the pieces of evidence fit together
- To show where Wegener's theory was first printed
- To describe the condition of Wegener's old atlas
- To suggest that the critics had destroyed his work
! Potongan yang cocok menurut baris cetakannya.
? hubung | What was the weak point of Wegener's theory?
@ 11
= It did not explain the cause of the movement.
- It was based on animals that nobody had seen.
- It had been known for more than seventy years.
- It was written in a language few could read.
! Ia tidak bisa menyebut gaya pendorongnya.
? simpul | What probably happened to Wegener in 1930?
@ 12,13
= He died on the ice.
- He gave up his theory.
- He moved to America.
- He built a new station.
! Ia tidak pernah sampai ke pantai.
? kata | The word "met" in the passage is closest in meaning to
@ 9
= received
- introduced
- finished
- compared
! "Was met with anger" berarti disambut dengan kemarahan.
? rinci | What did ships discover in the 1960s?
@ 15
= New rock is formed under the ocean.
- The Atlantic is becoming less deep.
- Fingernails and rocks are similar.
- Greenland was once a warm forest.
! Batuan baru naik di tengah Atlantik.
? kata | The word "spreads" in the passage is closest in meaning to
@ 15
= moves outward
- sinks slowly
- breaks up
- becomes warm
! "Spreads to both sides" berarti menyebar ke dua sisi.
`);
})();
