/* 30 bacaan sepanjang TOEFL ITP untuk latihan harian, masing-masing 10 soal. Ditulis sendiri untuk SpeakFlow, bukan soal resmi ETS.
   Formatnya sama dengan reading.js. Bacaan ini tidak dipakai di paket simulasi. */
(() => {
  const R = typeof module !== "undefined" ? require("./reading.js") : READING;
  R.part("utuh", "Bacaan ITP", "Satu bacaan sepanjang TOEFL ITP dengan sepuluh soal.");
  R.set(`
# Biologi | The Engineers of the Stream
> Few animals transform their surroundings as extensively as the beaver.|Hanya sedikit hewan yang mengubah lingkungannya sebanyak berang-berang.
+ Using only its front teeth, a single beaver can fell a small tree in less than half an hour, after which it drags the branches to a stream and accumulates them with mud and stones until the water can no longer pass freely.|Hanya dengan gigi depannya, seekor berang-berang bisa menumbangkan pohon kecil dalam waktu kurang dari setengah jam, lalu ia menyeret dahan-dahannya ke sungai dan menumpuknya dengan lumpur dan batu sampai air tidak bisa lagi lewat dengan bebas.
> The purpose of the dam is security.|Tujuan bendungan itu adalah keamanan.
+ Beavers are slow and clumsy on land, where wolves and bears can easily capture them, but they are excellent swimmers; the deep pond behind the dam surrounds their home, called a lodge, whose entrances are all submerged.|Berang-berang lambat dan kikuk di darat, tempat serigala dan beruang mudah menangkapnya, tetapi mereka perenang yang hebat; kolam dalam di belakang bendungan mengelilingi rumahnya, yang disebut pondok, dan semua pintu masuknya ada di bawah air.
+ In winter, when the surface freezes, the animals can still swim out below the ice to reach branches they stored on the bottom in autumn.|Pada musim dingin, saat permukaannya membeku, mereka tetap bisa berenang keluar di bawah es untuk mengambil dahan yang mereka simpan di dasar pada musim gugur.
> A beaver pond benefits numerous other species, since ducks nest beside it, frogs deposit their eggs in it, and fish shelter there during dry summers.|Kolam berang-berang menguntungkan banyak spesies lain, sebab bebek bersarang di sampingnya, katak meletakkan telurnya di dalamnya, dan ikan berlindung di sana selama musim panas yang kering.
+ The pond also slows the stream, so that soil transported by the water settles instead of washing away.|Kolam itu juga memperlambat aliran sungai, sehingga tanah yang terbawa air mengendap, bukan hanyut.
+ Eventually the pond fills with this fertile soil, the beavers move on, and a green meadow takes its place.|Akhirnya kolam itu penuh dengan tanah subur ini, berang-berangnya pindah, dan padang rumput hijau menggantikannya.
> For centuries, however, people valued beavers mainly for their thick fur, which was manufactured into hats; by 1900 the animals had nearly vanished from much of North America.|Namun, selama berabad-abad orang menghargai berang-berang terutama karena bulunya yang tebal, yang dibuat menjadi topi; menjelang tahun 1900, hewan ini hampir lenyap dari sebagian besar Amerika Utara.
+ Laws now protect them, and in some arid regions officials even reintroduce beavers on purpose, because a dam constructed by an animal costs nothing.|Sekarang hukum melindungi mereka, dan di beberapa daerah kering, para pejabat bahkan sengaja mendatangkan kembali berang-berang, karena bendungan buatan hewan tidak memakan biaya apa pun.
> The benefits became especially clear when scientists compared photographs taken from satellites before and after large fires in the western United States.|Manfaatnya terlihat jelas terutama ketika para ilmuwan membandingkan foto satelit sebelum dan sesudah kebakaran besar di bagian barat Amerika Serikat.
+ Along streams without dams the plants had turned brown and burned, whereas the land around the ponds, soaked by water that had spread underground, remained green and served as a refuge for animals that could not outrun the flames.|Di sepanjang sungai tanpa bendungan tumbuhannya menjadi cokelat dan terbakar, sedangkan tanah di sekitar kolam, yang basah oleh air yang menyebar di bawah tanah, tetap hijau dan menjadi tempat berlindung bagi hewan yang tidak bisa berlari lebih cepat daripada api.
+ Not every neighbor is pleased, of course, since a pond may flood a road or a field of corn overnight.|Tentu tidak semua tetangga senang, karena sebuah kolam bisa membanjiri jalan atau ladang jagung dalam semalam.
+ In such cases a simple pipe, hidden in the dam, can keep the water at an acceptable level without driving away the builders, who usually fail to discover where it is escaping.|Dalam keadaan seperti itu sebuah pipa sederhana yang disembunyikan di bendungan bisa menjaga tinggi air pada batas yang bisa diterima tanpa mengusir para pembangunnya, yang biasanya gagal menemukan di mana air itu keluar.
~ drags = menyeret
~ lodge = pondok, sarang berang-berang
~ shelter = berlindung
~ meadow = padang rumput
~ on purpose = dengan sengaja
~ acceptable = bisa diterima
~ extensively = secara luas
~ accumulates = menumpuk
~ submerged = terendam
~ numerous = banyak
~ fertile = subur
~ arid = kering
? ide | What is the passage mainly about?
@ 1,6,10
= How beavers affect the places where they live
- Why beavers are difficult to catch on land
- The history of the fur trade in North America
- Different kinds of animals that build homes
! Kalimat pertama adalah gagasan pokoknya: berang-berang mengubah lingkungannya. Paragraf lain memberi rinciannya.
? kata | The word "clumsy" in the passage is closest in meaning to
@ 4
= awkward
- heavy
- nervous
- careful
! "Clumsy" berarti kikuk. Petunjuknya: di darat mereka lambat dan mudah ditangkap.
? hubung | Why do beavers build dams?
@ 3,4
= To make deep water that protects them
- To trap fish for the winter
- To keep their home warm
- To prevent the soil from being washed away
! Tujuannya keamanan: kolam yang dalam mengelilingi rumahnya. Tanah yang mengendap hanyalah akibat sampingan.
? rinci | How do beavers get food when the pond is frozen?
@ 5
= They collect branches kept at the bottom of the pond.
- They cut holes in the ice in order to catch fish below it.
- They walk to the nearest forest at night.
- They eat the mud that covers the dam.
! Dahan yang disimpan di dasar kolam sejak musim gugur diambil lewat bawah es.
? rujuk | The word "it" in the phrase "nest beside it" in the passage refers to
@ 6
= the pond
- the lodge
- the dam
- the stream
! Kalimat sebelumnya membicarakan "a beaver pond". Bebek bersarang di samping kolam itu.
? kecuali | All of the following are mentioned as benefits of beaver ponds EXCEPT
@ 6,7
= They give wolves a place to drink.
- They provide a place for fish in dry weather.
- They give frogs a place to lay eggs.
- They keep soil from being carried off.
! Serigala disebut hanya sebagai pemangsa. Tidak ada keterangan bahwa mereka minum di kolam itu.
? kata | The word "arid" in the passage is closest in meaning to
@ 10
= dry
- remote
- rocky
- crowded
! "Arid regions" adalah daerah kering. Di sana bendungan alami sangat berguna.
? tujuan | Why does the author mention hats?
@ 9
= To explain why so many beavers were killed
- To show that beaver fur is still popular
- To give an example of early American fashion
- To compare beaver fur with other materials
! Bulunya dibuat topi, dan karena itu jumlah berang-berang hampir habis.
? simpul | What can be inferred about the officials who bring beavers back?
@ 10
= They want beavers to help keep water in dry areas.
- They plan to sell beaver fur again.
- They believe beavers damage farmland.
- They have already built many dams of their own there.
! Berang-berang didatangkan ke daerah kering karena bendungannya gratis. Artinya yang dicari adalah air yang tertahan.
? letak | Where in the passage does the author mention a disadvantage of beaver ponds?
@ 13
= 13
- 3
- 6
- 8
! "A pond may flood a road or a field of corn overnight": itu kerugiannya.
`);
  R.set(`
# Sejarah teknologi | The Story of Glass
> Nature manufactured glass long before people did, for when lava cools very rapidly, it can turn into a shiny black glass called obsidian, which early humans broke into knives and arrowheads.|Alam membuat kaca jauh sebelum manusia, sebab ketika lava mendingin sangat cepat, ia bisa berubah menjadi kaca hitam mengilap yang disebut obsidian, yang oleh manusia purba dipecah menjadi pisau dan mata panah.
> The first glass objects made by people appeared approximately four thousand years ago in Mesopotamia and Egypt.|Benda kaca pertama buatan manusia muncul sekitar empat ribu tahun lalu di Mesopotamia dan Mesir.
+ Workers melted sand with plant ash, which lowers the temperature at which sand turns liquid.|Para pekerja melelehkan pasir bersama abu tumbuhan, yang menurunkan suhu saat pasir berubah menjadi cair.
+ They wound the hot, adhesive material around a core of clay and scraped the clay out after the glass had cooled.|Mereka melilitkan bahan panas yang lengket itu pada inti tanah liat, lalu mengerik tanah liatnya keluar setelah kacanya dingin.
+ The process was so laborious that a small glass bottle was a treasure only the wealthy could possess.|Prosesnya begitu lambat sehingga sebuah botol kaca kecil menjadi harta yang hanya bisa dimiliki orang kaya.
> Everything changed in the first century B.C., when craftsmen on the eastern coast of the Mediterranean discovered that hot glass could be blown like a bubble through a long iron tube; a skilled blower could finish a cup in minutes rather than days.|Semuanya berubah pada abad pertama sebelum Masehi, saat para perajin di pesisir timur Laut Tengah menemukan bahwa kaca panas bisa ditiup seperti gelembung lewat pipa besi panjang; peniup yang terampil bisa menyelesaikan satu cangkir dalam hitungan menit, bukan hari.
+ Under the Romans, glass became so inexpensive that it was found in ordinary kitchens, and a few prosperous families even placed thick, greenish panes of it in their windows.|Di bawah bangsa Romawi, kaca menjadi begitu murah sehingga ada di dapur-dapur biasa, dan beberapa keluarga kaya bahkan memasang lembaran kaca tebal kehijauan di jendela mereka.
> Transparent glass was more difficult to achieve, since tiny amounts of iron in sand give glass a green color.|Kaca bening lebih sulit dibuat, karena sedikit saja zat besi dalam pasir memberi warna hijau pada kaca.
+ In the fifteenth century, glassmakers on the island of Murano, near Venice, solved the problem by selecting exceptionally pure materials.|Pada abad kelima belas, para pembuat kaca di pulau Murano, dekat Venesia, memecahkan masalah itu dengan memilih bahan yang sangat murni.
+ Their success had consequences far beyond the dinner table, because without transparent glass there would have been no useful eyeglasses, telescopes, or microscopes, and scientists could not have observed either distant planets or living cells.|Keberhasilan mereka punya akibat yang jauh melampaui meja makan, karena tanpa kaca bening tidak akan ada kacamata, teleskop, atau mikroskop yang berguna, dan para ilmuwan tidak akan bisa melihat planet yang jauh maupun sel hidup.
> The manufacture of large, perfectly flat sheets remained difficult until the 1950s, when the English engineer Alastair Pilkington had the idea of pouring melted glass onto a bath of liquid tin.|Pembuatan lembaran besar yang benar-benar rata tetap sulit sampai tahun 1950-an, ketika insinyur Inggris Alastair Pilkington mendapat gagasan menuangkan kaca leleh ke atas kolam timah cair.
+ Because the two do not mix and the surface of the metal is completely level, the glass spreads over it evenly and hardens without needing to be polished.|Karena keduanya tidak bercampur dan permukaan logam itu benar-benar datar, kaca menyebar merata di atasnya dan mengeras tanpa perlu dipoles.
+ It took seven years and a fortune to perfect the process, but nearly all the windows in modern cities are now produced in this way.|Perlu tujuh tahun dan biaya sangat besar untuk menyempurnakan proses itu, tetapi hampir semua jendela di kota modern kini dibuat dengan cara ini.
+ The material that once held the perfume of queens has meanwhile been drawn into threads thinner than a hair, through which flashes of light carry telephone calls and films around the world.|Sementara itu bahan yang dulu menyimpan minyak wangi para ratu telah ditarik menjadi benang yang lebih tipis daripada rambut, dan lewat benang itu kilatan cahaya membawa percakapan telepon dan film ke seluruh dunia.
~ arrowheads = mata panah
~ ash = abu
~ scraped = mengerik
~ blown = ditiup
~ panes = lembaran kaca
~ consequences = akibat
~ polished = dipoles
~ adhesive = lengket
~ laborious = berat dan memakan waktu
~ inexpensive = murah
~ prosperous = makmur
~ transparent = bening
? ide | What does the passage mainly discuss?
@ 1,2,6,8
= How the making of glass developed over time
- Why glass was important to the Romans
- The differences between obsidian and modern glass
- How scientists use glass instruments
! Urutannya dari kaca alam, Mesir, tiup kaca, sampai kaca bening. Itu perkembangan pembuatan kaca.
? rinci | According to the passage, what is obsidian?
@ 1
= Glass formed naturally from lava
- A tool used for cutting glass
- A kind of sand found in Egypt
- The clay used inside glass bottles
! Lava yang mendingin sangat cepat menjadi kaca hitam, yaitu obsidian.
? hubung | Why did early glassmakers add plant ash to sand?
@ 3
= It allowed the sand to melt at a lower temperature.
- It made the finished glass stronger.
- It gave the glass a pleasant color.
- It stopped the hot glass from sticking to the clay core.
! "Which lowers the temperature at which sand turns liquid."
? kata | The word "laborious" in the passage is closest in meaning to
@ 5
= requiring much work
- kept secret
- rather dangerous
- easily learned
! "Laborious" berarti memakan banyak tenaga dan waktu.
? simpul | What can be inferred about glass bottles in ancient Egypt?
@ 5
= They were expensive because they took a long time to make.
- They were used mainly in ordinary kitchens.
- They were usually completely clear.
- They were brought there by Roman traders.
! Prosesnya lambat, jadi barangnya mahal dan hanya dimiliki orang kaya.
? rujuk | The word "it" in the phrase "panes of it" in the passage refers to
@ 7
= glass
- iron
- a tube
- a kitchen
! Lembaran yang dipasang di jendela itu adalah kaca.
? rinci | What caused glass to look green?
@ 8
= Small amounts of iron in the sand
- The plant ash added by workers
- The clay left inside the bottle
- The very high temperature of the fire
! "Tiny amounts of iron in sand give glass a green color."
? kata | The word "consequences" in the passage is closest in meaning to
@ 10
= effects
- causes
- prices
- problems
! "Consequences" berarti akibat.
? tujuan | Why does the author mention telescopes and microscopes?
@ 10
= To show why the invention of clear glass mattered
- To explain how glass is blown today
- To prove that Murano was a center of science
- To describe the first products that were made in Venice
! Keduanya contoh akibat besar dari kaca bening.
? hubung | Why is liquid tin useful in making window glass?
@ 12
= Its surface is perfectly flat.
- It gives the glass a clear color.
- It mixes easily with melted sand.
- It cools the glass very slowly.
! "The surface of the metal is completely level", jadi kacanya ikut rata.
`);
  R.set(`
# Ilmu bumi | How Glaciers Shape the Land
> A glacier begins with snow that does not melt. In high mountains and near the poles, each winter adds a new layer, and the weight of the upper layers gradually compresses the lower ones into solid ice.|Gletser berawal dari salju yang tidak meleleh. Di pegunungan tinggi dan di dekat kutub, setiap musim dingin menambah lapisan baru, dan berat lapisan atas perlahan memampatkan lapisan bawah menjadi es padat.
+ When the ice becomes about thirty meters thick, it starts to move downhill under its own weight.|Saat esnya mencapai ketebalan sekitar tiga puluh meter, ia mulai bergerak menuruni lereng karena beratnya sendiri.
> The motion is usually too slow to be perceived; most glaciers advance less than a meter a day, yet they are among the most powerful forces on the surface of the Earth.|Gerakannya biasanya terlalu lambat untuk disadari; kebanyakan gletser maju kurang dari satu meter sehari, tetapi mereka termasuk kekuatan terbesar di permukaan Bumi.
+ As the ice slides, it acquires rocks of every size, from fine powder to boulders as large as houses, and these frozen stones act like sandpaper, scratching and polishing the ground beneath them.|Ketika esnya meluncur, ia membawa serta batu segala ukuran, dari bubuk halus sampai bongkah sebesar rumah, dan batu-batu beku ini bekerja seperti amplas, menggores dan menghaluskan tanah di bawahnya.
> The results remain visible long after the ice has gone.|Hasilnya bisa dilihat lama setelah esnya hilang.
+ A river usually cuts a narrow valley in the shape of a V, whereas a glacier, which occupies the entire valley, widens it into the shape of a U.|Sungai biasanya memotong lembah sempit berbentuk V, sedangkan gletser, yang mengisi seluruh lembah, melebarkannya menjadi bentuk U.
+ Where such valleys reached the coast and were subsequently flooded by the sea, they became the steep inlets known as fjords, for which Norway is famous.|Di tempat lembah seperti itu mencapai pantai dan kemudian digenangi laut, lembahnya menjadi teluk curam yang dikenal sebagai fyord, yang membuat Norwegia terkenal.
> Glaciers also leave things behind, for when the ice melts, it deposits its load of rock in long ridges called moraines.|Gletser juga meninggalkan sesuatu, sebab saat esnya mencair, ia menjatuhkan muatan batunya dalam bentuk punggungan panjang yang disebut morena.
+ Long Island, in New York, consists largely of material that glaciers deposited approximately twenty thousand years ago.|Long Island, di New York, sebagian besar terdiri atas bahan yang diendapkan gletser sekitar dua puluh ribu tahun lalu.
+ The Great Lakes, too, owe their existence to the ice, which excavated their basins and then filled them with melted water.|Danau-Danau Besar pun ada berkat es, yang menggali cekungannya lalu mengisinya dengan air lelehan.
> The idea that ice had once covered much of the northern continents was at first considered absurd.|Gagasan bahwa es pernah menutupi sebagian besar benua utara mula-mula dianggap tidak masuk akal.
+ Scholars had explained the great boulders scattered over the plains of Europe as material carried there by an enormous flood, until the Swiss naturalist Louis Agassiz, who had spent several summers in a hut on a moving glacier, argued in 1840 that only ice could have transported them so far.|Para ahli menjelaskan batu-batu besar yang berserakan di dataran Eropa sebagai bahan yang dibawa banjir raksasa, sampai naturalis Swiss Louis Agassiz, yang beberapa musim panas tinggal di gubuk di atas gletser yang bergerak, berpendapat pada 1840 bahwa hanya es yang bisa mengangkutnya sejauh itu.
+ Today the glaciers that remain are studied for a different reason.|Sekarang gletser yang tersisa dipelajari karena alasan lain.
+ They store the water on which hundreds of millions of people depend during the dry season, and since most of them are losing ice more quickly than snow can replace it, their retreat is measured every year with growing concern.|Gletser menyimpan air yang diandalkan ratusan juta orang pada musim kering, dan karena kebanyakan gletser kehilangan es lebih cepat daripada yang bisa digantikan salju, penyusutannya diukur setiap tahun dengan rasa khawatir yang makin besar.
~ boulders = bongkahan batu besar
~ sandpaper = amplas
~ steep = curam
~ ridges = punggungan bukit
~ deposited = mengendapkan
~ basins = cekungan
~ gradually = perlahan
~ compresses = memampatkan
~ perceived = terlihat, terasa
~ occupies = mengisi
~ subsequently = kemudian
~ excavated = menggali
? ide | What is the main topic of the passage?
@ 3,5,8
= The effects of moving ice on the landscape
- The best places to see glaciers today
- The reasons that glaciers are melting
- The difference between old snow and solid ice
! Setelah menjelaskan terbentuknya gletser, bacaan membahas apa yang diperbuat es pada permukaan tanah.
? hubung | What turns snow into solid ice in a glacier?
@ 1
= The weight of the layers above
- The heat of the ground below
- The movement of rivers
- The salt in sea water
! Berat lapisan atas menekan lapisan bawah menjadi es padat.
? rinci | When does a glacier begin to move?
@ 2
= When it is about thirty meters thick
- When the first layer of snow starts to melt
- When it reaches the sea
- When the summer becomes warm
! "When the ice becomes about thirty meters thick, it starts to move."
? kata | The word "advance" in the passage is closest in meaning to
@ 3
= move forward
- melt away
- grow taller
- break apart
! "Advance" berarti maju.
? tujuan | Why does the author mention sandpaper?
@ 4
= To explain how rocks in the ice wear down the ground
- To describe the color of the frozen stones
- To suggest a good way of polishing stones by hand
- To show that glaciers carry fine sand
! Batu di dalam es menggores tanah seperti amplas. Itu perbandingan supaya mudah dibayangkan.
? rujuk | The word "it" in the phrase "widens it" in the passage refers to
@ 6
= the valley
- the river
- the glacier
- the shape
! Gletser melebarkan lembah menjadi bentuk U, jadi "it" adalah lembahnya.
? kata | The word "load" in the passage is closest in meaning to
@ 8
= burden
- speed
- layer
- track
! "Load" berarti muatan atau beban yang dibawa.
? kecuali | All of the following are described as results of glaciers EXCEPT
@ 6,8,10
= valleys in the shape of a V
- the basins of the Great Lakes
- ridges of rock
- much of the land of Long Island
! Lembah berbentuk V dibuat oleh sungai, bukan gletser.
? simpul | What can be inferred about the area that is now New York?
@ 9
= It was once reached by glaciers.
- It has the steepest valleys in America.
- It is still covered by ice in winter.
- It was formed later than Norway.
! Long Island terbuat dari bahan endapan gletser, jadi gletser pernah sampai di sana.
? letak | Where in the passage does the author mention a theory that is no longer accepted?
@ 12
= 12
- 2
- 5
- 8
! Dulu batu besar itu dijelaskan sebagai bahan yang "carried there by an enormous flood".
`);
  R.set(`
# Arsitektur | A House Above a Waterfall
> In 1934 the American architect Frank Lloyd Wright visited a portion of forest in Pennsylvania owned by Edgar Kaufmann, who directed a large department store in Pittsburgh and wanted a weekend residence with a view of his favorite waterfall.|Pada 1934 arsitek Amerika Frank Lloyd Wright mengunjungi sebidang hutan di Pennsylvania milik Edgar Kaufmann, yang memimpin toko serba ada besar di Pittsburgh dan menginginkan rumah akhir pekan yang menghadap air terjun kesukaannya.
> For months Wright produced nothing.|Selama berbulan-bulan Wright tidak menghasilkan apa-apa.
+ According to a celebrated story, Kaufmann then telephoned to announce that he was on his way to see the plans, and Wright calmly sat down and drew the entire house in about two hours.|Menurut cerita yang terkenal, Kaufmann lalu menelepon untuk mengatakan bahwa ia sedang dalam perjalanan melihat gambarnya, dan Wright dengan tenang duduk lalu menggambar seluruh rumah itu dalam waktu sekitar dua jam.
+ The drawings astonished his client. Instead of facing the waterfall, the house stood directly on top of it, for Wright, as he explained, wanted the family to live with the falls, not merely look at them.|Gambarnya mengejutkan kliennya. Rumah itu tidak menghadap air terjun, melainkan berdiri tepat di atasnya, sebab Wright, seperti yang ia jelaskan, ingin keluarga itu hidup bersama air terjun, bukan sekadar memandanginya.
> Fallingwater, as the house was named, appears to grow out of the rock.|Fallingwater, begitu rumah itu dinamai, seolah tumbuh dari batunya.
+ Its walls are constructed of stone taken from the site, and a boulder on which the Kaufmanns used to sit rises through the living room floor beside the fireplace.|Dindingnya terbuat dari batu yang diambil dari lokasi itu, dan bongkahan batu tempat keluarga Kaufmann dulu biasa duduk menyembul dari lantai ruang tamu di samping perapian.
+ Wide concrete terraces extend over the stream with no visible support at their outer ends.|Teras beton yang lebar menjorok di atas sungai tanpa penyangga yang terlihat di ujung luarnya.
> These terraces were audacious, perhaps excessively so.|Teras-teras ini berani, mungkin terlalu berani.
+ Engineers warned that they required more steel, and cracks appeared as soon as the wooden supports were removed; over the years the ends gradually sank, and in 2002 workers had to reinforce the main floor with steel cables.|Para insinyur memperingatkan bahwa teras itu butuh lebih banyak baja, dan retakan muncul begitu penyangga kayunya dilepas; selama bertahun-tahun ujungnya perlahan turun, dan pada tahun 2002 para pekerja harus memperkuat lantai utamanya dengan kabel baja.
> The Kaufmann family presented the building to a conservation group in 1963.|Keluarga Kaufmann memberikan bangunan itu kepada kelompok pelestarian pada tahun 1963.
+ Since then, millions of visitors have walked through its rooms, where the sound of falling water is never absent.|Sejak itu, jutaan pengunjung telah berjalan melewati ruangan-ruangannya, tempat suara air jatuh tidak pernah hilang.
> The commission came at a critical moment in the career of the architect.|Pesanan ini datang pada saat genting dalam karier sang arsitek.
+ Wright was nearly seventy, had received hardly any work since the beginning of the economic crisis, and was regarded by many younger colleagues as a figure of the past.|Wright hampir berumur tujuh puluh, nyaris tidak mendapat pekerjaan sejak awal krisis ekonomi, dan dianggap banyak rekan yang lebih muda sebagai tokoh masa lalu.
+ Photographs of the house, which appeared in newspapers and magazines throughout the country in 1938, restored his reputation almost overnight, and more than a third of all his buildings were completed in the two decades that remained to him.|Foto rumah itu, yang muncul di surat kabar dan majalah di seluruh negeri pada 1938, memulihkan nama baiknya hampir dalam semalam, dan lebih dari sepertiga dari semua bangunannya selesai dalam dua puluh tahun sisa hidupnya.
+ The client, for his part, had expected to spend about thirty-five thousand dollars and eventually paid more than four times that sum, yet he never seems to have regretted the expense.|Sang pemesan sendiri memperkirakan akan mengeluarkan sekitar tiga puluh lima ribu dolar dan akhirnya membayar lebih dari empat kali jumlah itu, tetapi ia tampaknya tidak pernah menyesali biayanya.
~ waterfall = air terjun
~ client = klien
~ merely = sekadar
~ fireplace = perapian
~ critical = genting, menentukan
~ regretted = menyesali
~ residence = tempat tinggal
~ astonished = mengejutkan
~ audacious = berani
~ excessively = berlebihan
~ gradually = perlahan
~ reinforce = memperkuat
? ide | What is the passage mainly about?
@ 4,5,8
= The design and history of an unusual house
- The life of Frank Lloyd Wright
- The dangers of building near rivers
- The growth of tourism in the forests of Pennsylvania
! Semua paragraf membahas satu rumah, yaitu Fallingwater: rancangannya, masalahnya, dan nasibnya.
? rinci | What did Kaufmann expect when he asked for a house?
@ 1
= A house from which he could see the waterfall
- A house in which the employees of his store could stay
- A house that looked like his store
- A house built entirely of wood
! Ia menginginkan rumah dengan pemandangan ke air terjun.
? tujuan | Why does the author mention the telephone call?
@ 2,3
= To show how quickly Wright finally drew the plans
- To explain why Kaufmann almost chose another architect
- To prove that Wright was a careful planner
- To describe how clients behaved in the 1930s
! Berbulan-bulan tidak ada gambar, lalu setelah telepon itu selesai dalam dua jam.
? hubung | Why was Kaufmann surprised by the drawings?
@ 4
= The house was placed over the waterfall.
- The house was much too small.
- The plans were not finished.
- The cost was much higher than he had expected.
! Rumahnya berdiri di atas air terjun, bukan menghadapnya.
? rujuk | The word "them" in the phrase "look at them" in the passage refers to
@ 4
= the falls
- the drawings
- the family
- the terraces
! "Live with the falls, not merely look at them." Yang dipandang adalah air terjunnya.
? kata | The word "visible" in the passage means that something can be
@ 7
= seen
- moved
- trusted
- repaired
! "Visible" berarti terlihat.
? rinci | According to the passage, what is unusual about the living room?
@ 6
= Part of a large rock comes up through its floor.
- Its walls are made completely of glass.
- A stream flows across it.
- It has no fireplace.
! Bongkahan batu menyembul dari lantai ruang tamu.
? kata | The word "audacious" in the passage is closest in meaning to
@ 8
= bold
- costly
- lovely
- modern
! "Audacious" berarti berani mengambil risiko.
? simpul | What does the passage suggest about the engineers' warning?
@ 9
= It turned out to be correct.
- It was accepted by Wright at once.
- It was given after the family had left.
- It concerned the stone walls.
! Mereka memperingatkan kurang baja, lalu terasnya memang retak dan turun.
? rinci | What does the passage say about Wright before he designed Fallingwater?
@ 13
= He had received very little work for years.
- He was the best-paid architect in America.
- He had just begun his career as an architect.
- He had already built a house for Kaufmann.
! Ia "had received hardly any work since the beginning of the economic crisis".
`);
  R.set(`
# Biologi | The Bird That Leads People to Honey
> In parts of Africa, people searching for wild honey sometimes have an unexpected partner, a small brown bird called the greater honeyguide, which knows where bees have constructed their nests and is willing to share the information.|Di beberapa bagian Afrika, orang yang mencari madu liar kadang punya rekan yang tak terduga, yaitu burung cokelat kecil bernama pemandu madu besar, yang tahu di mana lebah membuat sarangnya dan mau membagi informasi itu.
> The bird has an excellent reason to do so, for it loves to eat beeswax, which few other animals can digest, but it is incapable of opening a nest by itself without being stung.|Burung itu punya alasan yang bagus, sebab ia suka makan lilin lebah, yang hanya bisa dicerna sedikit hewan lain, tetapi ia tidak bisa membuka sarang sendirian tanpa disengat.
+ People, on the other hand, possess smoke to calm the bees and axes to cut the tree, but they frequently fail to find a nest concealed high among the leaves.|Sebaliknya, manusia punya asap untuk menenangkan lebah dan kapak untuk memotong pohon, tetapi sering gagal menemukan sarang yang tersembunyi tinggi di antara daun.
> The search begins with a call. The bird approaches a person, produces a distinctive chattering sound, and flies a short distance to another tree, waiting for the person to follow.|Pencarian dimulai dengan panggilan. Burung itu mendekati orang, mengeluarkan bunyi berceloteh yang khas, dan terbang sebentar ke pohon lain, menunggu orang itu mengikutinya.
+ This is repeated until they reach the nest.|Ini diulang sampai mereka tiba di sarangnya.
+ After the hunters have extracted the honey, they leave pieces of wax on the ground as a reward.|Setelah para pemburu mengambil madunya, mereka meninggalkan potongan lilin di tanah sebagai hadiah.
> Communication operates in both directions.|Komunikasinya berjalan dua arah.
+ The Yao people of Mozambique attract the birds with a loud trill followed by a short grunt.|Orang Yao di Mozambik memanggil burung itu dengan bunyi getar yang keras diikuti dengusan pendek.
+ In 2016 researchers played recordings of various sounds in the forest and discovered that this traditional call more than doubled the probability of being led to a nest, while ordinary human words had little effect.|Pada tahun 2016, para peneliti memutar rekaman berbagai bunyi di hutan dan menemukan bahwa panggilan tradisional ini melipatgandakan peluang dibawa ke sarang lebih dari dua kali, sedangkan kata-kata biasa manusia hampir tidak berpengaruh.
> Such cooperation between people and a wild animal is exceptional; unlike dogs, honeyguides are never trained or kept.|Kerja sama seperti ini antara manusia dan hewan liar sangatlah langka; tidak seperti anjing, burung pemandu madu tidak pernah dilatih atau dipelihara.
+ Regrettably, the custom is disappearing in areas where people now purchase sugar in shops.|Sayangnya, kebiasaan ini menghilang di daerah tempat orang sekarang membeli gula di toko.
> The helpful guide has a darker side, however.|Namun, pemandu yang suka menolong ini punya sisi gelap.
+ It never builds a nest of its own but lays its eggs in the burrows of other birds, and the chick, which hatches blind and naked, is equipped with a sharp hook at the end of its beak, with which it kills the young of its hosts in the darkness.|Burung ini tidak pernah membuat sarang sendiri, tetapi bertelur di lubang sarang burung lain, dan anaknya, yang menetas dalam keadaan buta dan tanpa bulu, dilengkapi kait tajam di ujung paruhnya, yang dipakainya membunuh anak-anak burung tuan rumah dalam kegelapan.
+ How a creature raised by strangers comes to understand human calls has long puzzled biologists.|Bagaimana makhluk yang dibesarkan burung asing bisa memahami panggilan manusia sudah lama membingungkan para ahli biologi.
+ An experiment published in 2023 provided part of the answer, for birds in Tanzania and in Mozambique responded far more readily to the signals of their local hunters than to those used in the other country, which suggests that the meaning of the calls is learned rather than inherited.|Percobaan yang terbit pada 2023 memberi sebagian jawabannya, sebab burung di Tanzania dan di Mozambik jauh lebih cepat menanggapi isyarat pemburu setempat daripada isyarat yang dipakai di negara lain itu, yang menunjukkan bahwa arti panggilan itu dipelajari, bukan diwariskan.
~ beeswax = lilin lebah
~ digest = mencerna
~ stung = disengat
~ axes = kapak
~ grunt = dengusan
~ custom = kebiasaan, adat
~ incapable = tidak mampu
~ concealed = tersembunyi
~ distinctive = khas
~ extracted = mengambil
~ probability = kemungkinan
~ exceptional = luar biasa, jarang
? ide | What does the passage mainly discuss?
@ 1,10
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
@ 2
= Wax
- Honey
- Young bees
- Leaves
! "It loves to eat beeswax." Madunya untuk manusia.
? hubung | Why does the bird need the help of people?
@ 2,3
= It could be stung if it opened a nest alone.
- It cannot find the nests in the trees without them.
- It is unable to fly very high.
- It is afraid of larger birds.
! Burungnya bisa menemukan sarang, tetapi akan disengat kalau membukanya sendiri.
? rujuk | The word "they" in the phrase "but they frequently fail" in the passage refers to
@ 3
= people
- bees
- axes
- other animals
! Yang punya asap dan kapak tetapi gagal menemukan sarang adalah manusia.
? rinci | What did the study in 2016 show?
@ 9
= The Yao call was more effective than ordinary words.
- The birds respond to any human voice.
- The birds have stopped helping hunters.
- The Yao call frightened most of the birds in the forest.
! Panggilan Yao melipatgandakan peluang, sedangkan kata biasa hampir tak berpengaruh.
? kata | The word "exceptional" in the passage is closest in meaning to
@ 10
= very unusual
- quite harmful
- difficult
- ancient
! "Exceptional" berarti luar biasa, sangat jarang terjadi.
? tujuan | Why does the author mention dogs?
@ 10
= To contrast honeyguides with trained animals
- To describe another animal that finds honey
- To explain how the Yao people protect their homes
- To suggest that dogs frighten the birds
! "Unlike dogs" menandai perbandingan: anjing dilatih, burung ini tidak.
? simpul | What can be inferred about places where sugar is sold in shops?
@ 11
= Fewer people there search for wild honey.
- More honeyguides live there now.
- Bees there have lost their nests.
- Honey there is cheaper than sugar.
! Kebiasaan mencari madu menghilang karena orang bisa membeli gula.
? simpul | What does the experiment of 2023 suggest about the birds?
@ 15
= They learn the calls used in their own area.
- They are born knowing every human signal.
- They prefer the hunters of another country.
- They are taught the calls by their parents.
! Burungnya lebih menanggapi isyarat pemburu setempat, jadi artinya "learned rather than inherited".
`);
  R.set(`
# Sejarah | The Coffeehouses of London
> When the first coffeehouse opened in London in 1652, few of its customers had ever tasted the dark, bitter beverage, but within fifty years, the city had hundreds of such places.|Ketika kedai kopi pertama dibuka di London pada 1652, sedikit pelanggannya yang pernah mencicipi minuman gelap dan pahit itu, tetapi dalam lima puluh tahun kota itu punya ratusan tempat seperti itu.
> Part of the attraction was the price, for with a single penny a man could purchase a cup of coffee, sit by a warm fire, read the latest newspapers, and participate in any conversation in the room, and this is why coffeehouses were nicknamed "penny universities."|Sebagian daya tariknya adalah harganya, sebab dengan satu penny saja orang bisa membeli secangkir kopi, duduk di dekat api yang hangat, membaca koran terbaru, dan ikut dalam percakapan apa pun di ruangan itu, dan itulah sebabnya kedai kopi dijuluki "universitas satu penny".
+ In theory, a shopkeeper could sit beside a lord, since seats were occupied in the order in which guests arrived.|Secara teori, seorang pemilik toko bisa duduk di samping bangsawan, karena kursi diisi menurut urutan kedatangan tamu.
+ Women, however, were generally not among the customers, although many of the shops were managed by them.|Namun, perempuan umumnya tidak termasuk pelanggannya, walaupun banyak kedai dikelola oleh mereka.
> Before long, each house attracted its own category of guest.|Tidak lama kemudian, tiap kedai menarik jenis tamunya sendiri.
+ Writers assembled at Will's, scientists at the Grecian, and merchants who bought and sold shares at Jonathan's, which later developed into the London Stock Exchange.|Para penulis berkumpul di Will's, ilmuwan di Grecian, dan pedagang yang berjual beli saham di Jonathan's, yang kemudian tumbuh menjadi Bursa Efek London.
+ Sailors and ship owners met at an establishment kept by Edward Lloyd.|Para pelaut dan pemilik kapal bertemu di kedai milik Edward Lloyd.
+ There they exchanged news of storms and lost cargoes and arranged to share the risks of long voyages; out of these meetings emerged Lloyd's of London, still one of the best-known names in insurance.|Di sana mereka bertukar kabar tentang badai dan muatan yang hilang serta mengatur pembagian risiko pelayaran panjang; dari pertemuan inilah lahir Lloyd's of London, yang sampai kini termasuk nama paling terkenal di bidang asuransi.
> The government was less enthusiastic. In 1675 King Charles II, fearing that people were criticizing him over their cups, ordered all coffeehouses to close.|Pemerintah kurang antusias. Pada tahun 1675 Raja Charles II, yang takut orang-orang mengkritiknya sambil minum kopi, memerintahkan semua kedai kopi ditutup.
+ The public was so indignant that the order was withdrawn within days.|Masyarakat begitu marah sehingga perintah itu ditarik kembali dalam beberapa hari.
> Historians have disagreed about how open these places really were.|Para sejarawan berbeda pendapat tentang seberapa terbuka tempat-tempat ini sebenarnya.
+ Some have described them as the birthplace of public opinion, where for the first time private citizens discussed affairs of state as equals, while others point out that a penny was a considerable sum for a laborer and that many houses came to be controlled by small circles who did not welcome strangers.|Sebagian menggambarkannya sebagai tempat lahir pendapat umum, tempat warga biasa untuk pertama kalinya membahas urusan negara sebagai orang yang setara, sedangkan yang lain menunjukkan bahwa satu penny cukup besar bagi buruh dan bahwa banyak rumah kopi akhirnya dikuasai lingkaran kecil yang tidak menyambut orang asing.
+ By the end of the eighteenth century the most fashionable of them had in fact turned into private clubs.|Pada akhir abad kedelapan belas yang paling bergengsi di antaranya memang sudah berubah menjadi klub tertutup.
+ Coffee itself had lost ground to tea, which was easier to prepare at home, was promoted by the powerful East India Company, and could be enjoyed by the whole family.|Kopi sendiri sudah kalah dari teh, yang lebih mudah disiapkan di rumah, dipromosikan oleh East India Company yang berkuasa, dan bisa dinikmati seluruh keluarga.
~ bitter = pahit
~ nicknamed = dijuluki
~ merchants = pedagang
~ withdrawn = ditarik kembali
~ considerable = cukup besar
~ promoted = dipromosikan
~ beverage = minuman
~ participate = ikut serta
~ assembled = berkumpul
~ establishment = tempat usaha
~ emerged = lahir
~ indignant = marah karena merasa diperlakukan tidak adil
? ide | What is the main idea of the passage?
@ 1,2,8
= Coffeehouses became important centers of London life.
- Coffee was more popular than tea in London.
- London coffeehouses were mainly visited by the very rich.
- Coffeehouses caused serious trouble for merchants.
! Kedai kopi menjadi tempat berita, ilmu, saham, dan asuransi. Itu berarti pusat kehidupan kota.
? rinci | How many coffeehouses were there in London about fifty years after 1652?
@ 1
= Hundreds
- Only a few
- About fifty
- Several thousand
! "Within fifty years, the city had hundreds of such places."
? hubung | Why were coffeehouses called "penny universities"?
@ 2
= People could learn and talk there for very little money.
- University students received free coffee there.
- Professors from the university gave lectures there every evening.
- They were owned by schools in the city.
! Dengan satu penny orang bisa membaca koran dan ikut percakapan, seperti belajar di universitas.
? simpul | What does the passage suggest about the seating in coffeehouses?
@ 3
= People of different classes could sit together.
- The best seats were kept for lords.
- Guests had to pay more in order to sit near the fire.
- Seats had to be reserved in advance.
! Kursi diisi menurut urutan datang, jadi pemilik toko bisa duduk di samping bangsawan.
? rujuk | The word "them" in the phrase "managed by them" in the passage refers to
@ 4
= women
- customers
- shops
- guests
! Banyak kedai dikelola oleh perempuan, walaupun mereka jarang menjadi pelanggan.
? kata | The word "indignant" in the passage is closest in meaning to
@ 10
= angry
- numerous
- surprised
- obedient
! "So indignant that the order was withdrawn": rakyat begitu marah sampai perintahnya dicabut.
? tujuan | Why does the author mention Edward Lloyd?
@ 7,8
= To show how a coffeehouse led to a famous business
- To identify the owner of the first coffeehouse
- To give an example of a man who opposed the king
- To explain how ships carried coffee to London
! Dari pertemuan di kedainya lahir perusahaan asuransi Lloyd's.
? hubung | Why did Charles II want to close the coffeehouses?
@ 9
= He was afraid that people there spoke against him.
- He believed that coffee was harmful to health.
- He wanted to raise the tax on coffee.
- He thought that they were much too noisy at night.
! "Fearing that people were criticizing him over their cups."
? kata | The word "withdrawn" in the passage is closest in meaning to
@ 10
= canceled
- repeated
- published
- obeyed
! "Withdrawn" berarti ditarik kembali, jadi dibatalkan.
? kecuali | All of the following are given as reasons for the success of tea EXCEPT
@ 14
= It cost less than coffee.
- It was simple to make at home.
- A large company supported it.
- All members of a family could drink it.
! Tiga alasan disebut di kalimat terakhir. Harga teh tidak disebut.
`);
  R.set(`
# Biologi | A Plant That Can Count
> In the wet, sandy ground of North and South Carolina grows a small plant that has reversed the usual order of nature by eating insects, and Charles Darwin considered this plant, the Venus flytrap, one of the most wonderful in the world.|Di tanah basah berpasir di Carolina Utara dan Selatan tumbuh tanaman kecil yang membalik urutan alam yang biasa dengan memakan serangga, dan Charles Darwin menganggap tanaman ini, perangkap lalat Venus, salah satu yang paling menakjubkan di dunia.
> The plant has a compelling reason for its strange diet, since the soil in which it lives contains very little nitrogen, which every plant requires, and insects are rich in it.|Tanaman ini punya alasan kuat untuk makanannya yang aneh, sebab tanah tempat hidupnya mengandung sangat sedikit nitrogen, yang dibutuhkan setiap tanaman, dan serangga kaya akan nitrogen.
> Each leaf terminates in a trap with two red halves that smell faintly of fruit, and on the inner side of each half stand three stiff hairs.|Setiap daun berujung pada perangkap dengan dua belahan merah yang berbau samar seperti buah, dan di sisi dalam tiap belahan berdiri tiga rambut kaku.
+ If something touches one of them, nothing happens; but if a second touch follows within approximately twenty seconds, the trap closes in a tenth of a second.|Kalau sesuatu menyentuh salah satunya, tidak terjadi apa-apa; tetapi kalau sentuhan kedua menyusul dalam waktu sekitar dua puluh detik, perangkapnya menutup dalam sepersepuluh detik.
+ In this way the plant does not squander its strength on a drop of rain or a falling leaf.|Dengan cara ini tanaman tidak membuang tenaga untuk setetes hujan atau daun jatuh.
> The counting continues, for a very small insect can escape through the gaps between the teeth, and the trap opens again the next day.|Hitungannya berlanjut, sebab serangga yang sangat kecil bisa lolos lewat celah di antara giginya, dan perangkapnya terbuka lagi keesokan harinya.
+ A larger one struggles, touches the hairs repeatedly, and after about five touches the plant begins to secrete the juice that will digest it.|Yang lebih besar meronta, menyentuh rambutnya berkali-kali, dan sesudah sekitar lima sentuhan tanaman mulai menghasilkan cairan yang akan mencernanya.
+ A week later only a dry shell remains.|Seminggu kemudian hanya cangkang kering yang tersisa.
> A single trap can accomplish this only a few times before it turns black.|Satu perangkap hanya bisa melakukannya beberapa kali sebelum menghitam.
+ Visitors who tickle it with a finger for amusement are therefore slowly starving the plant.|Karena itu pengunjung yang menggelitiknya dengan jari untuk iseng sebenarnya perlahan membuatnya kelaparan.
> The movement itself is a remarkable piece of engineering, for a plant has no muscles.|Gerakannya sendiri adalah rekayasa yang luar biasa, sebab tumbuhan tidak punya otot.
+ Each half of the open trap is bent slightly outward, like the lid of a jar that has been pressed, and the touch sends an electrical signal that causes water to shift between the cells, whereupon the whole surface suddenly snaps into the opposite curve.|Tiap belahan perangkap yang terbuka melengkung sedikit ke luar, seperti tutup stoples yang ditekan, dan sentuhan itu mengirim sinyal listrik yang membuat air berpindah antarsel, lalu seluruh permukaannya tiba-tiba membalik ke lengkung sebaliknya.
+ The plant also avoids eating the insects that serve it, for its white flowers stand on a stalk far above the traps, and a study of its visitors found hardly any of the pollinating bees and beetles among the victims below.|Tumbuhan ini juga menghindari memakan serangga yang berjasa baginya, sebab bunga putihnya berdiri di tangkai jauh di atas perangkap, dan penelitian atas pengunjungnya hampir tidak menemukan lebah dan kumbang penyerbuk di antara korban di bawahnya.
+ Collectors have been a greater danger to it than hunger, and digging it up in the wild has been treated as a serious crime in North Carolina since 2014.|Para kolektor lebih berbahaya baginya daripada kelaparan, dan menggalinya di alam liar diperlakukan sebagai kejahatan berat di North Carolina sejak 2014.
~ reversed = membalik
~ trap = perangkap
~ stiff = kaku
~ digest = mencerna
~ starving = membuat kelaparan
~ whereupon = lalu, setelah itu
~ victims = korban
~ compelling = kuat, meyakinkan
~ terminates = berakhir
~ squander = menyia-nyiakan
~ secrete = mengeluarkan cairan
~ accomplish = melakukan
? ide | What does the passage mainly describe?
@ 1,4,7
= How an unusual plant catches its food
- Why plants need nitrogen to stay alive
- How insects damage plants in wet soil
- What Charles Darwin found in Carolina
! Bacaan menjelaskan cara Venus flytrap menangkap serangga.
? simpul | What does the author mean by "the usual order of nature"?
@ 1
= Animals eat plants.
- Plants grow slowly.
- Insects avoid flowers.
- Rain falls on dry ground.
! Biasanya hewan memakan tumbuhan; di sini sebaliknya.
? hubung | Why does the plant need insects?
@ 2
= The ground gives it too little nitrogen.
- The ground is too wet for its roots.
- It cannot use the light of the sun.
- It needs them to carry its seeds.
! Tanahnya miskin nitrogen, dan serangga kaya nitrogen.
? rinci | What happens when a hair is touched only once?
@ 4
= The trap stays open.
- The trap closes slowly.
- The leaf turns black.
- The juice begins to flow.
! "Nothing happens."
? hubung | What is the advantage of waiting for a second touch?
@ 5
= The plant does not close without a reason.
- The insect has time to escape.
- The trap can close more slowly.
- The rain can clean the hairs.
! Tenaga tidak terbuang untuk hujan atau daun jatuh.
? rujuk | The word "one" in the phrase "A larger one struggles" in the passage refers to
@ 6,7
= an insect
- a trap
- a tooth
- a hair
! Serangga yang lebih besar meronta.
? kata | The word "struggles" in the passage is closest in meaning to
@ 7
= fights to get free
- falls asleep
- grows larger
- makes a noise
! "Struggles" berarti meronta untuk lepas.
? rinci | When does the plant begin to digest an insect?
@ 7
= After it has moved several times
- As soon as the trap has closed
- On the day after it was caught
- When a week has gone by
! Sesudah sekitar lima sentuhan.
? kata | The word "squander" in the passage is closest in meaning to
@ 5
= waste
- increase
- test
- hide
! "Squander its strength" berarti membuang tenaganya percuma.
? hubung | Why are the flowers of the plant placed far above the traps?
@ 13
= To protect the insects that pollinate it
- To attract larger insects to the leaves
- To receive more light than the leaves do
- To keep collectors from finding the plant
! Tumbuhan ini "avoids eating the insects that serve it", yaitu penyerbuknya.
`);
  R.set(`
# Sejarah ilmu | The Man Who Named the Clouds
> Until the beginning of the nineteenth century people assumed that clouds were too changeable to be described; a sailor might speak of "mares' tails" and a farmer of "wool," but no two countries employed the same words.|Sampai awal abad kesembilan belas orang menganggap awan terlalu mudah berubah untuk dilukiskan; pelaut mungkin menyebut "ekor kuda" dan petani menyebut "wol", tetapi tidak ada dua negara yang memakai kata yang sama.
> Luke Howard, a chemist in London who had contemplated the sky through the window during most of his school years, read a paper one evening in December 1802 to a small club of friends who met to discuss science.|Luke Howard, ahli kimia di London yang memandangi langit lewat jendela selama sebagian besar masa sekolahnya, membacakan sebuah makalah pada suatu malam di bulan Desember 1802 kepada kelompok kecil teman-temannya yang berkumpul untuk membahas ilmu.
+ Clouds, he maintained, have only three fundamental forms, which he called cirrus, a curl of hair; cumulus, a heap; and stratus, a layer.|Awan, katanya, hanya punya tiga bentuk dasar, yang ia sebut cirrus, ikal rambut; cumulus, tumpukan; dan stratus, lapisan.
+ A cloud that brings rain he named nimbus.|Awan yang membawa hujan ia namai nimbus.
> The choice of Latin was judicious, since scholars in every country could read it; wiser still was the idea that the names could be joined.|Pilihan bahasa Latin itu bijak, karena para cendekiawan di setiap negara bisa membacanya; lebih bijak lagi gagasan bahwa namanya bisa digabung.
+ When heaps spread into a layer, for example, they become stratocumulus.|Saat tumpukan menyebar menjadi lapisan, misalnya, namanya menjadi stratocumulus.
+ In this way a few words could describe a sky that is perpetually in motion.|Dengan begitu beberapa kata bisa menggambarkan langit yang tidak pernah diam.
> The paper was printed, and Howard, a shy man, was astonished to find himself famous.|Makalah itu dicetak, dan Howard, seorang pemalu, tercengang mendapati dirinya terkenal.
+ The poet Goethe composed verses in his honor, and the painter Constable covered sheet after sheet with studies of the sky.|Penyair Goethe menulis sajak untuk menghormatinya, dan pelukis Constable memenuhi lembar demi lembar dengan sketsa langit.
> More was gained than a set of names. Once observers everywhere employed the same words, their reports could be compared, and it became evident that clouds follow rules and that they tell what the weather will do next.|Yang didapat lebih dari sekadar kumpulan nama. Begitu para pengamat di mana-mana memakai kata yang sama, laporan mereka bisa dibandingkan, dan menjadi jelas bahwa awan mengikuti aturan dan bahwa awan memberi tahu apa yang akan dilakukan cuaca berikutnya.
+ Weather offices still use Howard's system today, with ten chief kinds.|Kantor cuaca masih memakai sistem Howard sampai sekarang, dengan sepuluh jenis utama.
> The system has nevertheless had to be extended.|Meskipun begitu, sistem ini harus diperluas.
+ The international atlas of clouds, first published in 1896 so that observers might compare what they saw with standard pictures, has been revised several times, most recently in 2017, when a rough, wavelike form that had been photographed by amateurs all over the world was officially given the name asperitas.|Atlas awan internasional, yang pertama terbit pada 1896 supaya para pengamat bisa membandingkan yang mereka lihat dengan gambar baku, sudah beberapa kali diperbarui, terakhir pada 2017, ketika bentuk kasar seperti ombak yang dipotret para penggemar di seluruh dunia resmi diberi nama asperitas.
+ Clouds have meanwhile become a central problem in the study of climate, since low, thick layers reflect sunlight and cool the ground, while high, thin ones allow the light to enter but prevent the heat from leaving.|Sementara itu awan menjadi masalah utama dalam kajian iklim, karena lapisan rendah dan tebal memantulkan sinar matahari dan mendinginkan tanah, sedangkan awan tinggi dan tipis membiarkan cahaya masuk tetapi menahan panas agar tidak keluar.
+ Which of these effects will prevail in a warmer world is among the most difficult questions that computers are now asked to answer.|Dampak mana yang akan menang di dunia yang lebih hangat termasuk pertanyaan tersulit yang kini diajukan kepada komputer.
~ changeable = berubah-ubah
~ heap = tumpukan
~ layer = lapisan
~ scholars = cendekiawan
~ shy = pemalu
~ observers = pengamat
~ contemplated = memandangi
~ fundamental = dasar
~ judicious = bijaksana
~ perpetually = terus-menerus
~ composed = menggubah
~ evident = jelas
? ide | What is the passage mainly about?
@ 3,10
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
? kata | The word "maintained" in the passage is closest in meaning to
@ 3
= asserted
- preserved
- organized
- repaired
! "Fundamental" berarti mendasar, utama.
? rinci | What does the name "cumulus" refer to?
@ 3
= A pile
- A curl
- A layer
- A storm
! "Cumulus, a heap."
? hubung | Why was Latin a good choice?
@ 5
= Educated people everywhere knew it.
- Ordinary sailors could speak it.
- It had more words for the weather.
- It was easier to print than English.
! Cendekiawan di setiap negara bisa membacanya.
? tujuan | Why does the author mention stratocumulus?
@ 5,6
= To show how two names could be combined
- To describe the most beautiful kind of cloud
- To give an example of a word that has been lost
- To explain which clouds bring heavy rain
! Contoh nama yang digabung.
? rujuk | The word "they" in the phrase "that they tell what the weather will do" in the passage refers to
@ 10
= clouds
- observers
- reports
- words
! Awan menunjukkan cuaca berikutnya.
? simpul | How did Howard react to his success?
@ 8
= It surprised him.
- It made him proud.
- It did not interest him.
- It changed his profession.
! "Astonished to find himself famous."
? kata | The word "chief" in the passage is closest in meaning to
@ 11
= most important
- newly found
- quite different
- very large
! "Chief kinds" berarti jenis utama.
? rinci | According to the passage, what is the effect of high, thin clouds?
@ 14
= They keep heat near the Earth.
- They reflect most of the sunlight.
- They bring rain within a few hours.
- They cool the ground below them.
! Awan tinggi dan tipis "prevent the heat from leaving".
`);
  R.set(`
# Bahasa | The Stone with Three Voices
> For fourteen hundred years nobody alive could read the writing of ancient Egypt, and travelers who admired the birds, eyes, and snakes on the temple walls were convinced that each picture represented a secret idea.|Selama seribu empat ratus tahun tidak ada orang hidup yang bisa membaca tulisan Mesir kuno, dan para pengelana yang mengagumi burung, mata, dan ular di dinding kuil yakin bahwa setiap gambar melambangkan gagasan rahasia.
> In July 1799 French soldiers who were repairing a fort near the town of Rosetta extracted a dark, broken stone from an old wall.|Pada Juli 1799 tentara Prancis yang memperbaiki benteng di dekat kota Rosetta mencabut batu gelap yang pecah dari sebuah tembok tua.
+ It bore the same message three times, in the sacred picture signs, in a rapid Egyptian handwriting, and in Greek.|Batu itu memuat pesan yang sama tiga kali, yaitu dalam tanda gambar suci, dalam tulisan tangan Mesir yang cepat, dan dalam bahasa Yunani.
+ Since scholars could read Greek, they anticipated understanding the rest within a few weeks; it required more than twenty years.|Karena para ahli bisa membaca Yunani, mereka mengira akan memahami sisanya dalam beberapa minggu; butuh lebih dari dua puluh tahun.
> The English scientist Thomas Young made the first step when he demonstrated that the signs inside certain ovals spelled the name of a king, Ptolemy, by their sounds; but he assumed that this was true only of foreign names.|Ilmuwan Inggris Thomas Young membuat langkah pertama ketika ia membuktikan bahwa tanda-tanda di dalam oval tertentu mengeja nama seorang raja, Ptolemeus, menurut bunyinya; tetapi ia mengira ini hanya berlaku untuk nama asing.
> Jean-Francois Champollion, the son of an impoverished bookseller, had prepared for the task since he was a boy by mastering a dozen languages, among them Coptic, the last form of Egyptian, which was still used in churches.|Jean-Francois Champollion, putra penjual buku yang miskin, sudah mempersiapkan diri untuk tugas itu sejak kecil dengan menguasai selusin bahasa, di antaranya bahasa Koptik, bentuk terakhir bahasa Mesir, yang masih dipakai di gereja.
+ In September 1822 he perceived in one oval a sun, which is "ra" in Coptic, and after it the signs for "m" and "s," and so he could read the name of Ramses, an Egyptian king.|Pada September 1822 ia melihat di satu lonjongan gambar matahari, yang dalam bahasa Koptik "ra", dan sesudahnya tanda untuk "m" dan "s", sehingga ia bisa membaca nama Ramses, raja Mesir.
+ The pictures were simultaneously letters and ideas.|Gambar-gambar itu huruf dan gagasan sekaligus.
+ He ran to his brother's office, cried, "I've got it!" and fainted.|Ia berlari ke kantor kakaknya, berseru, "Aku berhasil!" lalu pingsan.
> The message itself is tedious, a list of the good deeds of a king and of taxes that need not be paid.|Pesannya sendiri membosankan, daftar jasa seorang raja dan pajak yang tidak perlu dibayar.
+ But it restored to the world three thousand years of voices.|Tetapi batu itu mengembalikan kepada dunia suara dari tiga ribu tahun.
> The stone itself soon became an object of dispute.|Batu itu sendiri segera menjadi bahan sengketa.
+ When the French army surrendered in Egypt in 1801, the British demanded the monument as part of the agreement, and it has been displayed in London since the following year, although Egyptian officials have repeatedly asked for its return.|Ketika tentara Prancis menyerah di Mesir pada 1801, Inggris menuntut monumen itu sebagai bagian dari perjanjian, dan batu itu dipamerkan di London sejak tahun berikutnya, walaupun pejabat Mesir berulang kali meminta agar dikembalikan.
+ Its fame has also given rise to a somewhat misleading impression, for many ancient scripts have been read without any such translation.|Ketenarannya juga menimbulkan kesan yang agak menyesatkan, sebab banyak tulisan kuno terbaca tanpa terjemahan seperti itu.
+ What is indispensable is a sufficient quantity of text and some knowledge of the language behind it, and where both are lacking, as in the case of the short inscriptions of the Indus Valley, even the fastest computers have so far made little progress.|Yang mutlak diperlukan adalah teks dalam jumlah cukup dan sedikit pengetahuan tentang bahasa di baliknya, dan kalau keduanya tidak ada, seperti pada tulisan pendek Lembah Indus, komputer tercepat pun sejauh ini hanya membuat sedikit kemajuan.
~ temple = kuil
~ fort = benteng
~ sacred = suci
~ ovals = lonjongan
~ misleading = menyesatkan
~ sufficient = cukup
~ anticipated = mengira akan
~ demonstrated = membuktikan
~ impoverished = miskin
~ perceived = melihat
~ simultaneously = sekaligus
~ tedious = membosankan
? ide | What does the passage mainly discuss?
@ 1,3,8
= How an ancient writing was understood again
- How a temple in Egypt was repaired by soldiers
- How the Greek language spread through Egypt
- How a poor boy became the king of a country
! Bacaan membahas pemecahan tulisan Mesir kuno.
? simpul | What mistake did early travelers make?
@ 1
= They did not think that the signs stood for sounds.
- They believed that the pictures had no meaning.
- They thought that the temples were not very old.
- They tried to read the signs as if they were Greek.
! Mereka mengira setiap gambar adalah gagasan rahasia.
? hubung | Why was the stone so useful?
@ 3,4
= One of its texts could already be read.
- It was the largest stone in Egypt.
- It had been kept in a dry temple.
- It listed all of the picture signs.
! Teks Yunaninya bisa dibaca.
? kata | The word "sacred" in the passage is closest in meaning to
@ 3
= holy
- hidden
- simple
- frightening
! "Sacred" berarti suci.
? rinci | What did Thomas Young discover?
@ 5
= Some signs showed the sound of a name.
- The stone was a copy of an older one.
- The three texts did not say the same thing.
- Coptic was related to ancient Greek.
! Tanda di dalam lonjongan mengeja nama Ptolemy.
? hubung | Why was Coptic important for Champollion's work?
@ 6,7
= It had come from the language of the ancient Egyptians.
- It was the language in which the stone was written.
- It was spoken by the soldiers who had found the stone.
- It used the same picture signs as those in temples.
! Koptik adalah bentuk terakhir bahasa Mesir.
? rujuk | The word "it" in the phrase "and after it the signs" in the passage refers to
@ 7
= the picture of a sun
- the oval
- the name of a king
- the Coptic language
! Sesudah gambar matahari ada tanda m dan s.
? tujuan | Why does the author mention that Champollion fainted?
@ 9
= To show how excited he was
- To explain why he stopped working
- To suggest that he was very old
- To describe a disease of that time
! Ia terlalu gembira.
? kata | The word "tedious" in the passage is closest in meaning to
@ 10
= boring
- unclear
- very old
- quite false
! "Tedious" berarti membosankan.
? hubung | Why have the inscriptions of the Indus Valley not been read?
@ 15
= The texts are too short and the language is unknown.
- The Egyptian government has refused to show them.
- They were written by hand on very soft stone.
- They were damaged when an army surrendered.
! Teks yang cukup dan pengetahuan bahasanya "both are lacking".
`);
  R.set(`
# Musik | The Sound of New Orleans
> Jazz has no birthday and no single father, but it does have a birthplace.|Jazz tidak punya tanggal lahir dan tidak punya satu bapak, tetapi punya tempat lahir.
+ Around 1900 New Orleans was unlike any other city in the United States, for French opera, Spanish dances, African drums, church songs, and the blues of the cotton fields could be heard within a few streets of one another.|Sekitar 1900 New Orleans tidak seperti kota lain mana pun di Amerika Serikat, sebab opera Prancis, tarian Spanyol, genderang Afrika, lagu gereja, dan blues dari ladang kapas bisa terdengar dalam jarak beberapa jalan saja.
> Music accompanied everything. A brass band played when a shop opened, when a club had a picnic, and above all when someone was buried.|Musik mengiringi segala hal. Grup musik tiup bermain saat toko dibuka, saat perkumpulan bertamasya, dan terutama saat seseorang dimakamkan.
+ On the way to the cemetery it played slowly and mournfully, but on the way back it broke into a rapid, joyful tune, and people danced behind it, for the dead had been released from their troubles.|Dalam perjalanan ke pemakaman band itu bermain pelan dan sedih, tetapi dalam perjalanan pulang ia beralih ke lagu yang cepat dan gembira, dan orang menari di belakangnya, sebab yang meninggal sudah terbebas dari kesusahannya.
> Many players could not read notes; they learned a melody by ear and then modified it as they went along, each listening to what the others were doing, and this playing without a plan, called improvisation, is the essence of jazz.|Banyak pemain tidak bisa membaca not; mereka mempelajari melodi lewat pendengaran lalu mengubahnya sambil bermain, masing-masing mendengarkan apa yang dilakukan yang lain, dan permainan tanpa rencana ini, yang disebut improvisasi, adalah inti jazz.
+ The cornet carried the tune, the clarinet danced around it, and the trombone slid along below.|Kornet membawakan lagunya, klarinet menari di sekelilingnya, dan trombon meluncur di bawahnya.
> The first king of the new sound was Buddy Bolden, a cornet player so powerful, people said, that he could be heard across the river.|Raja pertama bunyi baru itu adalah Buddy Bolden, pemain kornet yang begitu keras, kata orang, sampai terdengar dari seberang sungai.
+ No record of him exists.|Tidak ada rekamannya.
+ The first jazz record was made in 1917 by five white musicians, and it sold a million copies, while the Black players who had originated the style were virtually unknown outside their city.|Rekaman jazz pertama dibuat pada tahun 1917 oleh lima pemusik kulit putih, dan terjual sejuta keping, sementara pemain kulit hitam yang menciptakan gayanya hampir tidak dikenal di luar kotanya.
> That soon changed, for by then thousands of them were migrating north, and the music accompanied them to Chicago and New York.|Hal itu segera berubah, karena saat itu ribuan dari mereka pindah ke utara, dan musiknya ikut ke Chicago dan New York.
> In Chicago the music underwent a significant change.|Di Chicago musik ini mengalami perubahan penting.
+ Louis Armstrong, who had learned the cornet in a home for boys in New Orleans, arrived in 1922 to join the band of Joe Oliver, and his solos were so inventive that the old balance, in which all the instruments spoke at once, gave way to a style in which one player after another stepped forward.|Louis Armstrong, yang belajar kornet di rumah asuhan anak laki-laki di New Orleans, datang pada 1922 untuk bergabung dengan kelompok Joe Oliver, dan permainan tunggalnya begitu kaya gagasan sehingga keseimbangan lama, ketika semua alat musik berbunyi bersamaan, digantikan gaya yang menampilkan pemain satu per satu.
+ Newspapers and clergymen condemned the new fashion as noise that would corrupt the young.|Surat kabar dan pendeta mengutuk mode baru ini sebagai kebisingan yang akan merusak anak muda.
+ Within a lifetime the same music was being taught at universities, and in 1987 Congress passed a resolution that described it as a rare and valuable national treasure.|Dalam rentang satu umur manusia, musik yang sama diajarkan di universitas, dan pada 1987 Kongres mengesahkan pernyataan yang menyebutnya harta bangsa yang langka dan berharga.
~ birthplace = tempat lahir
~ cemetery = pemakaman
~ released = terbebas
~ improvisation = improvisasi
~ underwent = mengalami
~ accompanied = mengiringi
~ mournfully = dengan sedih
~ modified = mengubah
~ essence = inti
~ originated = menciptakan
~ virtually = hampir
~ migrating = berpindah
? ide | What is the main topic of the passage?
@ 1,2,5
= The beginnings of a kind of music
- The life of a famous cornet player
- The customs at funerals in America
- The history of the French opera
! Bacaan membahas lahirnya jazz di New Orleans.
? kata | The word "buried" in the passage is closest in meaning to
@ 3
= laid in the ground
- married
- born
- asked to sing
! "Buried" berarti dimakamkan.
? hubung | Why was happy music played on the way back from a funeral?
@ 4
= The dead person was believed to be free from pain.
- The players were glad that their work was done.
- The family had asked the people to dance.
- The way back was much shorter than the way there.
! Yang mati sudah terbebas dari kesusahan.
? rujuk | The word "it" in the phrase "danced behind it" in the passage refers to
@ 3,4
= the band
- the cemetery
- the tune
- the picnic
! Orang menari di belakang grup musiknya.
? rinci | How did many of the players learn a melody?
@ 5
= By listening to it
- By reading the notes
- By writing it down
- By asking a teacher
! "They learned a melody by ear."
? rinci | Which instrument played the main tune?
@ 6
= The cornet
- The clarinet
- The trombone
- The drum
! "The cornet carried the tune."
? simpul | What can be inferred about our knowledge of Buddy Bolden?
@ 7,8
= It comes from the stories of others.
- It comes from his own letters.
- It comes from an old recording.
- It comes from a book about Chicago.
! Tidak ada rekamannya, jadi hanya dari cerita orang.
? hubung | How did jazz reach other cities?
@ 10
= Musicians moved there from the South.
- Records were sent there by the first players.
- Visitors took the music home with them.
- Radio stations played it every evening.
! Ribuan orang pindah ke utara membawa musiknya.
? kata | The word "virtually" in the passage is closest in meaning to
@ 9
= almost
- formerly
- unfairly
- completely
! "Virtually unknown" berarti hampir tidak dikenal.
? letak | Where in the passage does the author describe how one player altered the way jazz was performed?
@ 12
= 12
- 2
- 5
- 7
! Permainan tunggal Armstrong membuat gaya lama "gave way to a style in which one player after another stepped forward".
`);
  R.set(`
# Sejarah Amerika | When the Soil Blew Away
> On Sunday, April 14, 1935, the sky over Kansas was clear for the first time in weeks, and families went out for a picnic.|Pada hari Minggu, 14 April 1935, langit di atas Kansas cerah untuk pertama kali dalam beberapa minggu, dan keluarga-keluarga keluar bertamasya.
+ In the afternoon birds began to fly south in enormous numbers; behind them advanced a black wall two thousand feet high, a storm not of rain but of earth.|Sore harinya burung mulai terbang ke selatan dalam jumlah luar biasa besar; di belakangnya bergerak maju dinding hitam setinggi dua ribu kaki, badai yang bukan hujan melainkan tanah.
+ People could not perceive their own hands, and some were convinced that the world was ending.|Orang tidak bisa melihat tangannya sendiri, dan sebagian mengira dunia sedang kiamat.
> The catastrophe had been prepared by human beings. For thousands of years the southern plains had been covered with short grass, whose roots retained the soil and the little water that fell.|Bencana itu disiapkan oleh manusia sendiri. Selama ribuan tahun dataran selatan tertutup rumput pendek, yang akarnya menahan tanah dan sedikit air yang jatuh.
+ During the First World War the price of wheat was high, and farmers with new tractors plowed up millions of acres.|Selama Perang Dunia Pertama harga gandum tinggi, dan petani dengan traktor baru membajak jutaan ekar.
+ Then the price declined, the fields were abandoned, and in 1931 the rain ceased, so that there was nothing to keep the soil in its place.|Lalu harganya turun, ladang ditinggalkan, dan pada 1931 hujan berhenti, sehingga tidak ada yang menahan tanah di tempatnya.
> The dust penetrated every crack; mothers hung wet sheets over the windows and turned the plates upside down until the meal was served.|Debunya menembus setiap celah; para ibu menggantung seprai basah di jendela dan membalikkan piring sampai makanan dihidangkan.
+ Cattle died with their stomachs full of sand, and children of a new variety of pneumonia, and a quarter of a million people left, many for California, where they were not welcome.|Ternak mati dengan perut penuh pasir, dan anak-anak meninggal karena jenis baru radang paru, dan seperempat juta orang pergi, banyak yang ke California, tempat mereka tidak diterima.
> In Washington a scientist, Hugh Bennett, was requesting money from Congress to preserve the land.|Di Washington seorang ilmuwan, Hugh Bennett, sedang meminta uang kepada Kongres untuk menyelamatkan tanah itu.
+ It is said that he talked slowly, for he knew that a storm was approaching, and when the sky outside turned dark, he pointed to the window.|Konon ia berbicara pelan-pelan, karena tahu sebuah badai sedang menuju ke sana, dan saat langit di luar menggelap, ia menunjuk ke jendela.
+ He obtained his money; farmers were compensated for plowing along the curves of the land and for planting grass and trees, and by 1938 considerably less soil was blowing.|Ia mendapat uangnya; petani dibayar untuk membajak mengikuti lekuk tanah dan menanam rumput serta pohon, dan menjelang 1938 jauh lebih sedikit tanah yang beterbangan.
> Whether the lesson has been learned for good is open to question.|Apakah pelajarannya sudah dipahami untuk selamanya masih bisa dipertanyakan.
+ After the Second World War farmers on the southern plains discovered that they no longer had to wait for rain, since powerful pumps could bring up water from an immense underground reservoir that had been filled mainly by the rains and melting ice of a distant age.|Sesudah Perang Dunia Kedua para petani di dataran selatan menemukan bahwa mereka tidak perlu lagi menunggu hujan, karena pompa yang kuat bisa menaikkan air dari cadangan bawah tanah yang sangat besar, yang terisi terutama oleh hujan dan lelehan es dari zaman yang jauh.
+ In many districts it is being emptied far more rapidly than it can be refilled, and in some the wells have already run dry.|Di banyak daerah cadangan itu dikuras jauh lebih cepat daripada bisa terisi lagi, dan di sebagian daerah sumurnya sudah kering.
+ Recent droughts have been as severe as that of the 1930s without producing comparable storms, a success that owes much to Bennett's methods, but the soil has so far been protected by a treasure that cannot be spent twice.|Kekeringan belakangan ini separah tahun 1930-an tanpa menimbulkan badai yang sebanding, keberhasilan yang banyak berutang pada cara Bennett, tetapi sejauh ini tanahnya dilindungi oleh harta yang tidak bisa dibelanjakan dua kali.
~ roots = akar
~ plowed = membajak
~ crack = celah
~ welcome = disambut
~ reservoir = cadangan air
~ comparable = sebanding
~ catastrophe = bencana besar
~ retained = menahan
~ abandoned = ditinggalkan
~ penetrated = menembus
~ compensated = dibayar
~ considerably = jauh
? ide | What does the passage mainly discuss?
@ 2,5,8
= The causes and effects of great dust storms
- The daily work of cattle farmers in Kansas
- The price of wheat during a long war
- The journey of poor families to California
! Bacaan membahas badai debu 1930-an.
? hubung | What had protected the soil in earlier times?
@ 4
= The roots of the grass
- The heavy rain
- The work of farmers
- The walls of houses
! Akar rumput pendek menahan tanah.
? hubung | Why did farmers plow so much new land?
@ 5
= They could earn a lot with wheat.
- The government had ordered it.
- The old fields had been destroyed.
- They wanted to remove the dust.
! Harga gandum tinggi selama perang.
? rinci | Why were plates turned upside down?
@ 7
= To keep them clean
- To show that the meal was over
- To dry them more quickly
- To stop them from breaking
! Debu masuk lewat setiap celah.
? rujuk | The word "they" in the phrase "where they were not welcome" in the passage refers to
@ 8
= the people who left
- the farmers of California
- the sick children
- the members of Congress
! Seperempat juta orang yang pergi.
? kata | The word "served" in the passage is closest in meaning to
@ 7
= brought to the table
- cooked
- paid for
- finished
! "Served" berarti dihidangkan.
? simpul | Why did Bennett talk slowly?
@ 10
= He was waiting for a storm to arrive.
- He was afraid of speaking in public.
- He wanted everyone to write down his words.
- He had forgotten part of his speech.
! Ia tahu badai sedang menuju Washington.
? rinci | What were farmers later paid to do?
@ 11
= Change the way they used the land
- Leave their farms and move west
- Sell their cattle to the government
- Grow more wheat than before
! Membajak mengikuti lekuk tanah, menanam rumput dan pohon.
? kata | The word "catastrophe" in the passage is closest in meaning to
@ 4
= terrible event
- long journey
- new machine
- secret plan
! "Catastrophe" berarti bencana besar.
? simpul | What does the author mean by "a treasure that cannot be spent twice"?
@ 13,14,15
= The water stored below the ground
- The money given to Bennett in Washington
- The grass that once covered the plains
- The wheat harvested before the war
! Harta itu air bawah tanah, yang dikuras "far more rapidly than it can be refilled".
`);
  R.set(`
# Biologi | Seeing with Sound
> In the 1790s an Italian priest, Lazzaro Spallanzani, observed that an owl was helpless in a completely dark room but that a bat flew about without touching the walls.|Pada tahun 1790-an seorang pastor Italia, Lazzaro Spallanzani, melihat bahwa burung hantu tidak berdaya di ruangan gelap gulita, tetapi kelelawar terbang ke sana kemari tanpa menyentuh dinding.
+ He covered the eyes of some bats, and they flew just as well, but when their ears were sealed with wax, they collided with everything in their way.|Ia menutup mata beberapa kelelawar, dan mereka terbang sama baiknya, tetapi ketika telinganya disumbat lilin, mereka menabrak segala sesuatu di jalannya.
+ Did bats see with their ears? Other scientists ridiculed the suggestion.|Apakah kelelawar melihat dengan telinganya? Ilmuwan lain menertawakan gagasan itu.
> The answer came in 1938, when a young student at Harvard, Donald Griffin, transported a cage of bats to a physicist who had constructed a machine that could detect sounds too high for the human ear.|Jawabannya datang pada tahun 1938, saat mahasiswa muda di Harvard, Donald Griffin, membawa sekandang kelelawar kepada fisikawan yang membuat mesin pendeteksi bunyi yang terlalu tinggi bagi telinga manusia.
+ The silent animals turned out to be shouting. A bat emits short cries, listens to the echoes, and learns from them where a thing is, how large it is, and whether it is moving.|Hewan yang tampak diam itu ternyata berteriak-teriak. Kelelawar mengeluarkan teriakan pendek, menyimak gemanya, dan mengetahui darinya di mana suatu benda, seberapa besar, dan apakah bergerak.
+ As it approaches an insect, the cries follow each other at an increasing rate, up to two hundred in a second.|Saat mendekati serangga, teriakannya makin lama makin rapat, sampai dua ratus dalam sedetik.
> The cries are so intense that the bat would be deafened by its own voice if a minute muscle in its ear did not shut off the hearing at each cry and open it again in time for the echo.|Jeritannya begitu keras sehingga kelelawar akan tuli oleh suaranya sendiri kalau otot sangat kecil di telinganya tidak mematikan pendengaran pada tiap jeritan dan membukanya lagi tepat waktu untuk gemanya.
> Some of the hunted have learned to listen. Certain moths hear the bat approaching and drop to the ground, and one species clicks back so rapidly that the hunter is confused.|Sebagian mangsanya belajar mendengarkan. Ngengat tertentu mendengar kelelawar mendekat lalu menjatuhkan diri ke tanah, dan satu jenis membalas dengan bunyi klik begitu cepat sampai pemburunya bingung.
> Bats are neither blind nor eager to fly into anyone's hair.|Kelelawar tidak buta dan tidak pula ingin terbang ke rambut siapa pun.
+ A single one may consume a thousand insects in an hour, and farmers who lose their bats soon have to purchase more poison.|Seekor saja bisa makan seribu serangga dalam sejam, dan petani yang kehilangan kelelawarnya segera harus membeli lebih banyak racun.
> The value of these services has become apparent through their loss.|Nilai jasa ini justru terlihat setelah hilang.
+ Since 2006 a white fungus, probably brought from Europe on the shoes or equipment of a visitor to a cave, has killed millions of bats in North America by waking them repeatedly during the winter, so that they use up the fat on which they must live until spring.|Sejak 2006 jamur putih, yang mungkin terbawa dari Eropa pada sepatu atau peralatan pengunjung gua, membunuh jutaan kelelawar di Amerika Utara dengan membangunkannya berulang kali selama musim dingin, sehingga mereka menghabiskan lemak yang menjadi bekal hidup sampai musim semi.
+ Economists who compared counties before and after the arrival of the disease found that farmers there had increased their use of insect poisons by nearly a third.|Para ekonom yang membandingkan daerah sebelum dan sesudah datangnya penyakit itu menemukan bahwa petani di sana menambah pemakaian racun serangga hampir sepertiga.
+ Because a female generally bears only one pup a year, even those species that have begun to develop resistance will require many decades to recover their former numbers.|Karena betinanya umumnya hanya melahirkan satu anak setahun, spesies yang mulai kebal pun akan memerlukan puluhan tahun untuk kembali ke jumlah semula.
~ helpless = tidak berdaya
~ wax = lilin
~ detect = mendeteksi
~ echoes = gema
~ deafened = menjadi tuli
~ apparent = terlihat jelas
~ sealed = ditutup rapat
~ collided = bertabrakan
~ ridiculed = menertawakan
~ emits = mengeluarkan
~ intense = sangat kuat
~ minute = sangat kecil
? ide | What does the passage mainly explain?
@ 3,5
= How bats find their way in the dark
- Why owls hunt only during the night
- How scientists protect rare animals
- Why insects are harmful to farmers
! Bacaan menjelaskan cara kelelawar "melihat" dengan bunyi.
? rinci | What happened when Spallanzani closed the ears of the bats?
@ 2
= They could no longer avoid objects.
- They could no longer make a sound.
- They flew better than they had before.
- They stayed on the ground and slept.
! Mereka menabrak semua yang menghalangi.
? simpul | Why did other scientists laugh?
@ 3
= The idea seemed impossible to them.
- The bats behaved in an amusing way.
- They had already discovered the reason.
- They did not trust priests in general.
! "Melihat dengan telinga" terdengar mustahil.
? kata | The word "detect" in the passage is closest in meaning to
@ 4
= notice
- produce
- stop
- copy
! "Detect" berarti mendeteksi, menangkap.
? hubung | Why had nobody heard the cries of the bats before?
@ 4,5
= They are too high for people to hear.
- They are much too soft and too short.
- Bats cry only when they are in a cage.
- Bats make them only far from houses.
! Bunyinya di atas batas pendengaran manusia.
? hubung | What is the job of the small muscle in the ear?
@ 7
= It protects the bat from its own noise.
- It makes the cries of the bat louder.
- It turns the ear toward the insect.
- It keeps water out of the ear in rain.
! Pendengaran dimatikan setiap kali berteriak.
? rujuk | The word "them" in the phrase "learns from them" in the passage refers to
@ 5
= the echoes
- the cries
- the insects
- the ears
! Kelelawar belajar dari gemanya.
? rinci | How do some moths escape from bats?
@ 8
= They fall to the ground.
- They fly higher than bats.
- They hide in dark rooms.
- They close their wings.
! Sebagian menjatuhkan diri ke tanah.
? kata | The word "emits" in the passage is closest in meaning to
@ 5
= sends out
- imitates
- avoids
- counts
! "Emits short cries" berarti mengeluarkan jeritan pendek.
? hubung | How does the white fungus cause the death of bats?
@ 12
= It makes them use their stored fat too early.
- It destroys the small muscle in their ears.
- It poisons the insects that they usually eat.
- It prevents them from waking in the spring.
! Jamur itu membangunkan mereka berulang kali "so that they use up the fat".
`);
  R.set(`
# Sejarah Amerika | The Day of Two Noons
> Until 1883 noon was the moment when the sun stood highest over one's own town, so that when it was twelve o'clock in Chicago, it was seven minutes past twelve in Indianapolis and ten minutes to twelve in St. Louis.|Sampai 1883 tengah hari adalah saat matahari berada paling tinggi di atas kota masing-masing, sehingga ketika di Chicago pukul dua belas, di Indianapolis pukul dua belas lewat tujuh menit dan di St. Louis pukul dua belas kurang sepuluh menit.
+ As long as people traveled on horseback, nobody objected.|Selama orang bepergian dengan kuda, tidak ada yang keberatan.
> The railroads altered that, for each company operated its trains by the clock of its home city, so that there were approximately fifty railroad times in the country, and the station in Pittsburgh had six clocks on the wall, each showing something different.|Kereta api mengubah itu, sebab setiap perusahaan menjalankan keretanya menurut jam kota asalnya, sehingga ada sekitar lima puluh waktu kereta di negeri itu, dan stasiun di Pittsburgh punya enam jam di dinding, masing-masing menunjukkan waktu yang berbeda.
+ Travelers missed their connections, and occasionally two trains met on a single track.|Penumpang ketinggalan kereta sambungannya, dan sesekali dua kereta bertemu di satu rel.
> A schoolteacher named Charles Dowd had long advocated a remedy, and in 1883 the companies at last accepted a plan of four zones, each exactly one hour from the next.|Seorang guru bernama Charles Dowd sudah lama mengusulkan obatnya, dan pada tahun 1883 perusahaan-perusahaan itu akhirnya menerima rencana empat zona, masing-masing berselisih tepat satu jam dari yang berikutnya.
+ The change was made on Sunday, November 18, when clocks in the eastern part of each zone were stopped at noon and started again a few minutes later, so that the day had two noons.|Perubahannya dilakukan pada hari Minggu, 18 November, ketika jam di bagian timur setiap zona dihentikan pada tengah hari dan dijalankan lagi beberapa menit kemudian, sehingga hari itu punya dua tengah hari.
> Not everybody complied. The mayor of Bangor, in Maine, declared that no railroad could change the laws of God, and a newspaper complained that the sun would now be asked to rise by a timetable.|Tidak semua orang patuh. Wali kota Bangor, di Maine, menyatakan bahwa tidak ada kereta api yang bisa mengubah hukum Tuhan, dan sebuah koran mengeluh bahwa matahari kini akan disuruh terbit menurut jadwal.
+ Congress itself did not make the zones a law until 1918.|Kongres sendiri baru menjadikan zona itu undang-undang pada tahun 1918.
> By then no one could imagine anything else. A business had accomplished what no government had dared to do, for it had told a whole continent what time it was.|Saat itu tidak ada lagi yang bisa membayangkan cara lain. Sebuah usaha telah melakukan apa yang tidak berani dilakukan pemerintah mana pun, sebab ia memberi tahu seluruh benua pukul berapa sekarang.
> The example of the railroads was soon followed on a larger scale.|Contoh perusahaan kereta api segera diikuti dalam skala lebih besar.
+ In October 1884 delegates from twenty-five nations met in Washington to select a line from which the time of the whole world might be counted, and they chose the one that passes through the observatory at Greenwich, in England, chiefly because most of the world's ships already carried maps based upon it.|Pada Oktober 1884 utusan dari dua puluh lima negara bertemu di Washington untuk memilih garis yang menjadi dasar perhitungan waktu seluruh dunia, dan mereka memilih garis yang melewati observatorium Greenwich di Inggris, terutama karena sebagian besar kapal dunia sudah membawa peta yang memakainya.
+ France, which had favored Paris, abstained from the vote and did not officially adopt the system until 1911.|Prancis, yang menghendaki Paris, tidak memberikan suara dan baru resmi memakai sistem itu pada 1911.
+ The boundaries of the zones have never been determined by the sun alone, for China, which extends over five of them, uses a single time, and several countries have shifted theirs in order to share the business hours of a neighbor.|Batas zona tidak pernah ditentukan oleh matahari saja, sebab Cina, yang membentang di lima zona, memakai satu waktu, dan beberapa negara menggeser zonanya supaya jam kerjanya sama dengan negara tetangga.
~ connections = kereta sambungan
~ track = rel
~ zones = zona
~ timetable = jadwal
~ delegates = utusan
~ boundaries = batas-batas
~ altered = mengubah
~ occasionally = kadang-kadang
~ advocated = menganjurkan
~ remedy = jalan keluar
~ complied = menurut
~ accomplished = berhasil melakukan
? ide | What is the main topic of the passage?
@ 1,5,9
= How a common system of time was introduced
- How clocks were made in the last century
- How the railroads were built in the West
- How the sun moves across the continent
! Bacaan membahas lahirnya zona waktu.
? simpul | Why does the author give the times of three cities?
@ 1
= To show that every place had its own time
- To show how fast the trains could travel
- To show which city had the best clocks
- To show where the zones were later drawn
! Tiap kota memakai matahari sendiri.
? hubung | Why did the difference in time not matter before the railroads?
@ 2
= People moved slowly from place to place.
- Every town used the same clock.
- Nobody owned a watch.
- The sun was easier to see.
! Selama naik kuda, tidak ada yang keberatan.
? kata | The word "complied" in the passage is closest in meaning to
@ 7
= obeyed
- traveled
- understood
- noticed
! "Not everybody complied" berarti tidak semua orang menurut.
? hubung | What was one dangerous result of having many railroad times?
@ 4
= Trains sometimes ran toward each other.
- Stations became too crowded to enter.
- Drivers fell asleep during the long delays.
- Trains had to stand in the stations for days.
! Dua kereta bertemu di satu rel.
? rinci | What happened in some places on November 18, 1883?
@ 6
= Noon came twice.
- The trains stood still.
- The sun rose later.
- The schools were closed.
! Jam dihentikan lalu dijalankan lagi.
? tujuan | Why does the author mention the mayor of Bangor?
@ 7
= To give an example of someone against the plan
- To name the person who had invented the zones
- To show how the law was explained to people
- To prove that the zones were not correct
! Contoh orang yang tidak patuh.
? rujuk | The word "it" in the phrase "it had told a whole continent" in the passage refers to
@ 9
= a business
- a government
- the time
- the sun
! Bisnis kereta api yang menentukan waktu.
? kata | The word "advocated" in the passage is closest in meaning to
@ 5
= recommended
- refused
- studied
- feared
! "Advocated" berarti menganjurkan.
? hubung | Why was the line through Greenwich selected?
@ 11
= Most ships were already using it on their maps.
- The delegates had met in an English observatory.
- It divided the world into two equal halves.
- It passed through the largest number of nations.
! "Chiefly because most of the world's ships already carried maps based upon it."
`);
  R.set(`
# Ilmu bumi | Old Faithful and Its Relatives
> A geyser is a hot spring with a narrow throat.|Geiser adalah mata air panas dengan leher sempit.
+ There are only about a thousand of them on the Earth, and half are in Yellowstone National Park, because three conditions must be fulfilled together, namely an abundance of water, hot rock not far below, and a pipe sufficiently strong not to burst.|Hanya ada sekitar seribu di Bumi, dan separuhnya di Taman Nasional Yellowstone, karena tiga syarat harus terpenuhi bersama, yaitu air yang melimpah, batuan panas yang tidak jauh di bawah, dan pipa yang cukup kuat supaya tidak pecah.
> In an open pot, water boils at one hundred degrees, but at the bottom of a long, narrow pipe the weight of the water above prevents this, and it can grow much hotter and still remain liquid.|Di panci terbuka air mendidih pada seratus derajat, tetapi di dasar pipa yang panjang dan sempit berat air di atasnya mencegah hal ini, dan air itu bisa menjadi jauh lebih panas dan tetap cair.
+ Eventually a few bubbles push some water out at the top; the weight diminishes, and in an instant the water below is converted into steam, which requires more than a thousand times as much room, and everything shoots into the air.|Akhirnya beberapa gelembung mendorong sebagian air keluar di puncak; beratnya berkurang, dan dalam sekejap air di bawah berubah menjadi uap, yang butuh ruang lebih dari seribu kali lipat, dan semuanya menyembur ke udara.
> Then the pipe fills again, and the performance begins from the start.|Lalu pipanya terisi lagi, dan permainannya dimulai dari awal.
+ The most celebrated geyser, Old Faithful, throws up its water to a height of about forty meters every hour and a half or so.|Geiser yang paling terkenal, Old Faithful, menyemburkan airnya setinggi sekitar empat puluh meter kira-kira setiap satu setengah jam.
+ It is not the largest, only the most punctual, and even that is changing, for in the nineteenth century the interval was about an hour, but earthquakes have moved the cracks through which it is fed.|Ia bukan yang terbesar, hanya yang paling tepat waktu, dan itu pun berubah, sebab pada abad kesembilan belas jedanya sekitar sejam, tetapi gempa menggeser retakan yang mengalirkan airnya.
> Early visitors washed their clothes in it; the hot water returned the cotton clean and tore the wool to pieces, while others threw in trees and stones to see them fly, and several geysers were obstructed forever.|Pengunjung zaman dulu mencuci pakaian di sana; air panasnya mengembalikan kain katun dalam keadaan bersih dan mengoyak-ngoyak kain wol, sedangkan yang lain melemparkan pohon dan batu untuk melihatnya terbang, dan beberapa geiser tersumbat selamanya.
+ Elsewhere geysers have died because their heat was exploited for power stations.|Di tempat lain geiser mati karena panasnya dipakai untuk pembangkit listrik.
+ What took thousands of years to build can be stopped in an afternoon.|Yang butuh ribuan tahun untuk terbentuk bisa dihentikan dalam satu sore.
> Nature, too, can bring the performance to a halt.|Alam juga bisa menghentikan pertunjukan itu.
+ Pieces of ancient wood collected on the mound around Old Faithful, where no tree can grow while hot water is falling, have been dated to the thirteenth and fourteenth centuries, and researchers conclude that the geyser must have been silent for several decades at that time.|Potongan kayu kuno yang dikumpulkan di gundukan sekitar Old Faithful, tempat pohon tidak bisa tumbuh selama air panas berjatuhan, diketahui berasal dari abad ketiga belas dan keempat belas, dan para peneliti menyimpulkan bahwa geyser itu pasti berhenti selama beberapa puluh tahun pada masa itu.
+ The rings of the wood point to a severe and lasting drought, which deprived the underground passages of water.|Lingkaran kayunya menunjukkan kekeringan parah dan lama, yang membuat saluran bawah tanahnya kekurangan air.
+ Eruptions of a similar kind are not confined to the Earth, for in 2005 a spacecraft photographed jets of ice and vapor rising hundreds of kilometers above Enceladus, a small moon of Saturn, and thereby revealed an ocean hidden beneath its frozen surface.|Letusan serupa tidak terbatas di Bumi, sebab pada 2005 sebuah wahana antariksa memotret semburan es dan uap yang naik ratusan kilometer di atas Enceladus, bulan kecil Saturnus, dan dengan begitu mengungkap samudra yang tersembunyi di bawah permukaannya yang beku.
~ throat = leher, kerongkongan
~ burst = pecah
~ bubbles = gelembung
~ punctual = tepat waktu
~ earthquakes = gempa bumi
~ revealed = mengungkap
~ abundance = kelimpahan
~ diminishes = berkurang
~ converted = diubah
~ interval = jeda
~ obstructed = tersumbat
~ exploited = dimanfaatkan
? ide | What does the passage mainly discuss?
@ 3,4,10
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
@ 3
= The water on top presses down on it.
- The rock around it is not hot enough.
- The pipe is open at both of its ends.
- The bubbles carry the heat away.
! Berat air di atas mencegahnya mendidih.
? rujuk | The word "it" in the phrase "it can grow much hotter" in the passage refers to
@ 3
= the water
- the weight
- the pipe
- the pot
! Air di dasar pipa menjadi jauh lebih panas.
? kata | The phrase "in an instant" in the passage is closest in meaning to
@ 4
= very quickly
- after an hour
- for example
- at the bottom
! "In an instant" berarti dalam sekejap.
? rinci | What is special about Old Faithful?
@ 7
= It is fairly regular.
- It is the highest of all.
- It is the oldest in the park.
- It never changes at all.
! "Only the most punctual."
? hubung | Why has the time between the eruptions of Old Faithful become longer?
@ 7
= Movements of the ground have changed its water supply.
- Visitors have thrown trees and stones into its throat.
- The rock below it has slowly become cool.
- A power station has been built near the park.
! Gempa menggeser retakan sumber airnya.
? tujuan | Why does the author mention cotton and wool?
@ 8
= To show how people once treated the geyser
- To explain what visitors ought to wear
- To describe the color of the hot water
- To compare the prices of two materials
! Pengunjung dulu mencuci baju di geiser.
? kata | The word "obstructed" in the passage is closest in meaning to
@ 8
= closed up
- discovered
- painted
- made larger
! "Obstructed" berarti tersumbat.
? simpul | How do researchers know that Old Faithful was once inactive?
@ 12
= Trees grew where hot water now falls.
- Early visitors wrote about its silence.
- The mound was once covered with ice.
- A spacecraft photographed the ground.
! Pohon tidak bisa tumbuh di sana "while hot water is falling", tetapi kayunya ada.
`);
  R.set(`
# Seni | An American in Paris
> In 1877 a young American woman stood with her nose against the window of a Paris art dealer and contemplated some pastels by Edgar Degas.|Pada tahun 1877 seorang perempuan Amerika muda berdiri dengan hidung menempel di jendela pedagang seni di Paris dan memandangi beberapa lukisan pastel karya Edgar Degas.
+ "It changed my life," Mary Cassatt said later; "I saw art then as I wanted to see it."|"Itu mengubah hidupku," kata Mary Cassatt kemudian; "saat itu kulihat seni seperti yang ingin kulihat."
> She was the daughter of a prosperous banker in Pennsylvania, who had declared that he would almost rather see her dead than a painter.|Ia putri bankir kaya di Pennsylvania, yang pernah berkata hampir lebih suka melihatnya mati daripada menjadi pelukis.
+ In Philadelphia women students were prohibited from drawing living models, and so she went to Europe and instructed herself by copying old pictures in the museums.|Di Philadelphia mahasiswi tidak boleh menggambar dari model hidup, maka ia pergi ke Eropa dan belajar sendiri dengan menyalin lukisan lama di museum.
> Degas invited her to exhibit her work with a group of painters whom the newspapers ridiculed, the Impressionists; she was the only American among them, and like them she employed light colors and quick strokes, but she could not sit alone in a café and paint the crowd, as the men did.|Degas mengundangnya memamerkan karyanya bersama kelompok pelukis yang ditertawakan koran, kaum Impresionis; ia satu-satunya orang Amerika di antara mereka, dan seperti mereka ia memakai warna terang dan sapuan cepat, tetapi ia tidak bisa duduk sendirian di kafe dan melukis keramaian, seperti yang dilakukan kaum pria.
+ She painted what was accessible to her, such as women reading, pouring tea, or sitting in a box at the opera.|Ia melukis apa yang bisa dijangkaunya, seperti perempuan membaca, menuang teh, atau duduk di balkon opera.
> Above all she painted mothers with children, who are not saints or angels; a tired child is washed, a baby pulls at a dress, and the mother looks not at us but at what her hands are doing.|Di atas segalanya ia melukis ibu dan anak, yang bukan orang suci atau malaikat; seorang anak yang lelah dimandikan, seorang bayi menarik gaun, dan ibunya tidak memandang kita melainkan apa yang dikerjakan tangannya.
+ Cassatt herself never married.|Cassatt sendiri tidak pernah menikah.
> Her other work can be observed in American museums, though it does not bear her name.|Pekerjaannya yang lain bisa dilihat di museum Amerika, walaupun tidak memuat namanya.
+ She advised her wealthy friends at home which pictures to purchase, and many a Monet and Degas crossed the ocean on her recommendation, long before the public cared for them.|Ia memberi tahu teman-temannya yang kaya di tanah air lukisan mana yang harus dibeli, dan banyak Monet dan Degas menyeberangi lautan atas sarannya, jauh sebelum masyarakat menyukainya.
> Her style altered decisively in 1890, when she visited a large exhibition of Japanese prints in Paris.|Gayanya berubah tajam pada 1890, ketika ia mengunjungi pameran besar cetakan Jepang di Paris.
+ In the following months she produced a series of ten color prints of women bathing, writing letters, and riding in a bus, in which flat areas of quiet color, firm outlines, and unusual viewpoints replace the broken light of her earlier canvases.|Dalam bulan-bulan berikutnya ia membuat seri sepuluh cetakan berwarna tentang perempuan yang mandi, menulis surat, dan naik bus, yang menampilkan bidang datar berwarna tenang, garis tepi tegas, dan sudut pandang yang tidak biasa sebagai pengganti cahaya terpecah pada kanvas sebelumnya.
+ Many critics consider them the most original of all her works.|Banyak kritikus menganggapnya yang paling orisinal di antara semua karyanya.
+ Failing eyesight compelled her to stop painting around 1914, but in the following year she lent some of her pictures to an exhibition in New York that raised money for the campaign to give women the vote, in spite of the objections of several wealthy acquaintances.|Penglihatan yang memburuk memaksanya berhenti melukis sekitar 1914, tetapi pada tahun berikutnya ia meminjamkan beberapa lukisannya untuk pameran di New York yang mengumpulkan uang bagi perjuangan hak pilih perempuan, walaupun beberapa kenalannya yang kaya berkeberatan.
~ dealer = pedagang
~ models = model
~ strokes = sapuan
~ crowd = keramaian
~ compelled = memaksa
~ acquaintances = kenalan
~ prosperous = kaya
~ prohibited = dilarang
~ exhibit = memamerkan
~ ridiculed = menertawakan
~ accessible = bisa dijangkau
~ recommendation = saran
? ide | What does the passage mainly discuss?
@ 2,5,7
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
- She hoped to join a group of women artists.
! Mahasiswi tidak boleh menggambar dari model hidup.
? kata | The word "strokes" in the passage refers to movements of
@ 5
= a brush
- a boat
- a clock
- a crowd
! "Quick strokes" berarti sapuan kuas yang cepat.
? simpul | Why did Cassatt paint mostly scenes from the life of women?
@ 5,6
= She was not free to go everywhere.
- She did not like the company of men.
- She was asked to do so by dealers.
- She had many children of her own.
! Perempuan tidak bisa duduk sendirian di kafe.
? tujuan | Why does the author say that the mothers are "not saints or angels"?
@ 7
= To show that they are painted as ordinary people
- To suggest that they do not love their children
- To explain why the pictures were not religious enough
- To describe pictures that hang in old churches
! Yang digambar ibu biasa dalam kegiatan sehari-hari.
? rujuk | The word "it" in the phrase "it does not bear her name" in the passage refers to
@ 9
= her other work
- the museum
- the ocean
- her advice
! Pekerjaan lain: memberi saran kepada kolektor.
? hubung | How did Cassatt influence American museums?
@ 10
= She advised people who bought pictures.
- She left them all of her own pictures.
- She worked in them as a teacher.
- She wrote books about their history.
! Teman-teman kayanya membeli Monet dan Degas atas sarannya.
? kata | The word "accessible" in the passage is closest in meaning to
@ 6
= available
- dear
- familiar
- attractive
! "Accessible to her" berarti bisa dijangkau olehnya.
? hubung | What influenced the color prints that Cassatt made after 1890?
@ 11,12
= An exhibition of Japanese art
- The loss of her eyesight
- The advice of her wealthy friends
- A campaign for women's rights
! Gayanya berubah setelah ia mengunjungi "a large exhibition of Japanese prints".
`);
  R.set(`
# Biologi | The Way Back to the Loft
> If a pigeon that has lived in a certain house is placed in a closed box, transported five hundred kilometers in a direction it has never seen, and released, it circles once or twice and flies home, often on the same day.|Kalau seekor merpati yang tinggal di suatu rumah dimasukkan ke kotak tertutup, dibawa lima ratus kilometer ke arah yang belum pernah dilihatnya, lalu dilepas, ia berputar sekali dua kali dan terbang pulang, sering pada hari yang sama.
> People have exploited this gift for at least two thousand years.|Orang memakai bakat ini setidaknya selama dua ribu tahun.
+ Before the telegraph was completed, the news agency of Paul Reuter transmitted the prices of the stock market between two cities by pigeon, and the birds were faster than the train.|Sebelum telegraf selesai, kantor berita Paul Reuter membawa harga pasar saham antara dua kota dengan merpati, dan burungnya lebih cepat daripada kereta.
+ In the First World War a hen called Cher Ami is reported to have saved nearly two hundred American soldiers by delivering a message, although she had been shot through the breast and had lost a leg.|Dalam Perang Dunia Pertama seekor betina bernama Cher Ami konon menyelamatkan hampir dua ratus tentara Amerika dengan membawa pesan, walaupun dadanya tertembus peluru dan ia kehilangan satu kaki.
> How do they determine the way?|Bagaimana mereka tahu jalannya?
+ They have more than one method. On clear days they use the sun as a compass, and they compensate for its movement by a clock inside the body.|Mereka punya lebih dari satu cara. Pada hari cerah mereka memakai matahari sebagai kompas, dan memperhitungkan geraknya dengan jam di dalam tubuh.
+ If they are confined for a week in a room where the lights go on six hours late, they fly off in the wrong direction.|Kalau dikurung seminggu di ruangan yang lampunya dinyalakan enam jam terlambat, mereka terbang ke arah yang salah.
+ Under clouds they perceive the magnetism of the Earth; a small magnet attached to the head confuses them then, but not in sunshine, and smell is of assistance as well.|Di bawah awan mereka merasakan magnet Bumi; magnet kecil yang dipasang di kepala membingungkan mereka saat itu, tetapi tidak ketika matahari bersinar, dan penciuman juga membantu.
> Near home they do as we do, for birds followed by satellite have been observed to fly along a highway and to turn off at the appropriate exit.|Di dekat rumah mereka berbuat seperti kita, sebab burung yang diikuti lewat satelit terlihat terbang menyusuri jalan raya dan berbelok di pintu keluar yang tepat.
> Yet a compass is of no use without a map, and how a bird in an unfamiliar place knows whether home lies north or south of it is still disputed.|Namun kompas tidak berguna tanpa peta, dan bagaimana burung di tempat asing tahu apakah rumahnya di utara atau selatannya masih diperdebatkan.
> Even the compass is less well understood than it once appeared.|Bahkan kompasnya tidak sejelas yang dulu dikira.
+ In 2004 researchers reported that cells containing iron had been found in the upper beak and proposed that these served as tiny magnetic needles, but when the work was repeated with more powerful microscopes, the cells turned out to belong to the defenses of the body and to have nothing to do with navigation.|Pada 2004 para peneliti melaporkan bahwa sel yang mengandung besi ditemukan di paruh atas dan menduga sel ini berfungsi sebagai jarum magnet kecil, tetapi ketika penelitian itu diulang dengan mikroskop yang lebih kuat, sel itu ternyata bagian dari pertahanan tubuh dan tidak ada hubungannya dengan penentuan arah.
+ The favored explanation at present involves a protein in the eye that is sensitive to both light and magnetism.|Penjelasan yang paling diterima saat ini melibatkan protein di mata yang peka terhadap cahaya dan magnet.
+ If it is correct, some birds may literally see the direction of north as a pattern of brightness laid over the landscape, although no one has yet found a way to ask them.|Kalau itu benar, sebagian burung mungkin benar-benar melihat arah utara sebagai pola terang yang menutupi pemandangan, walaupun belum ada yang menemukan cara menanyai mereka.
~ gift = bakat
~ hen = burung betina
~ confuses = membingungkan
~ sensitive = peka
~ literally = benar-benar, secara harfiah
~ exploited = memanfaatkan
~ transmitted = mengirim
~ determine = menentukan
~ compensate = menyesuaikan
~ confined = dikurung
~ disputed = diperdebatkan
~ appropriate = tepat
? ide | What does the passage mainly discuss?
@ 1,5,10
= The ability of a bird to find its home
- The use of animals by armies in wartime
- The speed of messages before the telegraph
- The dangers that birds meet on highways
! Bacaan membahas kemampuan merpati pulang.
? kata | The word "gift" in the passage is closest in meaning to
@ 2
= natural ability
- present
- message
- old custom
! "Gift" di sini berarti bakat.
? simpul | Why did Reuter use pigeons?
@ 3
= They brought news more quickly than other means.
- They were cheaper to keep than a telegraph line.
- They could carry heavier letters than a horse.
- They were able to fly at night and in storms.
! Lebih cepat daripada kereta.
? tujuan | Why does the author mention Cher Ami?
@ 4
= To give an example of a pigeon's service
- To explain how pigeons are trained at home
- To show that pigeons are often badly treated
- To describe the best kind of pigeon for races
! Contoh jasa merpati dalam perang.
? hubung | Why did some pigeons fly in the wrong direction?
@ 6,7
= Their inner clock had been changed.
- They had been kept without any food.
- Their home had been moved away.
- They had never seen the sun before.
! Lampu yang terlambat enam jam menggeser jam tubuhnya.
? simpul | What does the author mean by saying "Near home they do as we do"?
@ 9
= They follow familiar roads.
- They rest during the night.
- They ask others for the way.
- They travel by satellite.
! Mereka menyusuri jalan raya dan berbelok di pintu keluar.
? rujuk | The word "it" in the phrase "south of it" in the passage refers to
@ 10
= the strange place where the bird is
- the home of the bird
- the compass inside the bird
- the map used by scientists
! Utara atau selatan dari tempat burung itu berada.
? simpul | What is still not understood about pigeons?
@ 10
= How they know where they are
- How they use the light of the sun
- How they recognize a highway
- How they can fly for so long
! Kompas ada, petanya yang masih diperdebatkan.
? kata | The word "appropriate" in the passage is closest in meaning to
@ 9
= right
- last
- nearest
- narrow
! "The appropriate exit" berarti pintu keluar yang tepat.
? letak | Where in the passage does the author mention a scientific claim that was later shown to be wrong?
@ 12
= 12
- 2
- 5
- 7
! Sel berisi besi di paruh "turned out to belong to the defenses of the body": dugaan 2004 itu keliru.
`);
  R.set(`
# Ilmu manusia | The Chemist Who Wore Scarlet
> John Dalton, who gave us the modern concept of the atom, was a serious man and a Quaker, and since Quakers dressed in gray and brown, his mother was astonished, it is said, when he bought her silk stockings.|John Dalton, yang memberi kita konsep modern tentang atom, adalah orang yang serius dan seorang Quaker, dan karena kaum Quaker berpakaian abu-abu dan cokelat, konon ibunya tercengang ketika ia membelikannya kaus kaki sutra.
+ "They are the color of a cherry, John," she cried, but to him they were a dull blue.|"Warnanya seperti ceri, John," serunya, tetapi bagi John warnanya biru kusam.
> In 1794 he described his own eyes, to which grass and blood appeared much alike, to a learned society in Manchester, the first scientific report on color blindness.|Pada 1794 ia menggambarkan matanya sendiri, yang melihat rumput dan darah hampir serupa, kepada sebuah perkumpulan ilmiah di Manchester, laporan ilmiah pertama tentang buta warna.
+ He supposed that the liquid in his eyes must be blue and requested that they be examined after his death.|Ia menduga cairan di matanya pasti biru dan meminta matanya diperiksa sesudah ia meninggal.
+ It was as clear as water.|Cairannya sejernih air.
> The actual cause lies in the back of the eye. There most of us possess three kinds of cells for color, which respond best to red, green, and blue light, and the brain compares their messages.|Penyebab sebenarnya ada di bagian belakang mata. Di sana kebanyakan kita punya tiga jenis sel warna, yang paling peka terhadap cahaya merah, hijau, dan biru, dan otak membandingkan pesannya.
+ If one kind is absent or defective, certain colors cannot be told apart, and in 1995 a fragment of Dalton's eye, which had been preserved in a jar for a century and a half, was tested, and the cells for green were found to be missing.|Kalau satu jenis tidak ada atau cacat, warna tertentu tidak bisa dibedakan, dan pada 1995 sepotong kecil mata Dalton, yang disimpan dalam stoples selama satu setengah abad, diuji, dan sel untuk hijau ternyata tidak ada.
> The plan for these cells is carried on the X chromosome, of which a woman has two, so that one can compensate for a fault in the other, whereas a man has only one.|Rancangan sel-sel ini dibawa pada kromosom X, yang dimiliki dua buah oleh perempuan, sehingga yang satu bisa menutupi cacat pada yang lain, sedangkan laki-laki hanya punya satu.
+ That is why approximately one man in twelve is affected, but only one woman in two hundred.|Itu sebabnya sekitar satu dari dua belas lelaki terkena, tetapi hanya satu dari dua ratus perempuan.
> When Dalton was presented to the king, he wore a university robe of brilliant scarlet, a color forbidden to Quakers, which to his eyes was the color of mud.|Ketika Dalton dihadapkan kepada raja, ia memakai jubah universitas berwarna merah tua menyala, warna yang terlarang bagi kaum Quaker, yang di matanya berwarna lumpur.
> For most of history the condition passed almost unnoticed, because those who have it learn to use the right names for familiar objects.|Sepanjang sebagian besar sejarah keadaan ini hampir tidak disadari, karena orang yang mengalaminya belajar memakai nama yang benar untuk benda yang dikenal.
+ It became a matter of public safety when railroads and ships began to signal with red and green lamps, and after a serious train accident in Sweden in 1875 companies in many countries started to examine the eyes of their employees.|Keadaan ini menjadi urusan keselamatan umum ketika kereta dan kapal mulai memberi isyarat dengan lampu merah dan hijau, dan sesudah kecelakaan kereta yang parah di Swedia pada 1875, perusahaan di banyak negara mulai memeriksa mata pegawainya.
+ Even today the red of a traffic light contains a little orange and the green a little blue, so that hardly any driver will confuse the two.|Sampai sekarang warna merah lampu lalu lintas mengandung sedikit jingga dan hijaunya sedikit biru, sehingga hampir tidak ada pengemudi yang tertukar.
+ There may also be a modest compensation, for some experiments indicate that color-blind observers are less easily deceived by camouflage and can distinguish shades of brown that look identical to everybody else.|Mungkin ada juga sedikit gantinya, sebab beberapa percobaan menunjukkan bahwa pengamat buta warna tidak mudah tertipu kamuflase dan bisa membedakan rona cokelat yang tampak sama bagi orang lain.
~ stockings = stoking
~ learned = terpelajar
~ examined = diperiksa
~ told apart = dibedakan
~ compensation = ganti, pengimbang
~ deceived = tertipu
~ concept = konsep
~ astonished = tercengang
~ respond = bereaksi
~ defective = cacat
~ fragment = potongan kecil
~ preserved = disimpan
? ide | What does the passage mainly discuss?
@ 3,6,9
= The discovery and cause of color blindness
- The clothes worn by Quakers in England
- The modern idea of the atom in chemistry
- The laws about dress at the royal court
! Bacaan membahas buta warna lewat kisah Dalton.
? tujuan | Why does the author tell the story of the stockings?
@ 1,2
= To show how Dalton saw colors
- To show how kind Dalton was
- To show how rich Dalton's family was
- To show how strict his mother was
! Merah ceri tampak biru kusam baginya.
? rinci | What did Dalton believe about his eyes?
@ 4
= They contained a colored liquid.
- They would become weaker with age.
- They were like those of his mother.
- They could be cured by a doctor.
! Ia menduga cairan matanya biru.
? rujuk | The word "It" in the phrase "It was as clear as water" in the passage refers to
@ 4,5
= the liquid
- the grass
- the report
- the blood
! Ternyata cairan matanya jernih.
? kata | The phrase "told apart" in the passage is closest in meaning to
@ 7
= seen as different
- spoken about
- taken to pieces
- mixed together
! "Told apart" berarti dibedakan.
? rinci | What was discovered in 1995?
@ 7
= Dalton had lacked one kind of cell.
- Dalton's theory of atoms was wrong.
- Dalton's eyes had been blue in color.
- Dalton had not really been color-blind.
! Sel untuk hijau tidak ada.
? hubung | Why are fewer women than men color-blind?
@ 8,9
= A second chromosome can correct a mistake.
- Women have more color cells than men do.
- Women learn the names of colors earlier.
- The disease is weakened by age in women.
! Dua kromosom X, yang satu menutupi kekurangan yang lain.
? kata | The word "defective" in the passage is closest in meaning to
@ 7
= faulty
- extra
- colorful
- ancient
! "Defective" berarti cacat, tidak bekerja dengan baik.
? simpul | What can be inferred about Quakers of that time?
@ 1,10
= They avoided bright colors.
- They did not study science.
- They were often color-blind.
- They refused to meet the king.
! Mereka berpakaian abu-abu dan cokelat; merah menyala terlarang.
? hubung | Why did color blindness become a matter of public safety?
@ 12
= Colored lights were used as signals.
- Doctors discovered how it is inherited.
- Many more people were affected by it.
- Drivers refused to have their eyes examined.
! Kereta dan kapal "began to signal with red and green lamps".
`);
  R.set(`
# Sejarah ilmu | The Story of Nothing
> The Romans built an empire without a sign for nothing; their numbers, such as XXIV, were suitable for writing on stone but dreadful for multiplying, and merchants performed their calculations with pebbles on a board.|Orang Romawi membangun kekaisaran tanpa tanda untuk ketiadaan; angka mereka, seperti XXIV, cocok untuk ditulis di batu tetapi payah untuk perkalian, dan para pedagang menghitung dengan kerikil di atas papan.
> The difficulty is one of place, for in 27 the 2 signifies twenty, and in 207 it signifies two hundred, but only because something stands between it and the 7.|Kesulitannya soal tempat, sebab pada 27 angka 2 berarti dua puluh, dan pada 207 ia berarti dua ratus, tetapi hanya karena ada sesuatu yang berdiri di antaranya dan angka 7.
+ The Babylonians, who first counted by places, simply left a gap, and the reader had to guess; subsequently they put two small marks there.|Bangsa Babilonia, yang pertama berhitung dengan nilai tempat, hanya mengosongkan celah, dan pembacanya harus menebak; belakangan mereka menaruh dua tanda kecil di situ.
+ The Maya of Central America, quite independently, drew a shell.|Bangsa Maya di Amerika Tengah, sama sekali terpisah, menggambar kerang.
> All these were signs for an empty place, not numbers.|Semua ini tanda untuk tempat kosong, bukan bilangan.
+ The decisive step was taken in India, where in the year 628 the astronomer Brahmagupta formulated rules for zero as for any other number. A number subtracted from itself is zero, and zero added to a number leaves it unchanged.|Langkah yang menentukan diambil di India, tempat astronom Brahmagupta pada tahun 628 merumuskan aturan untuk nol seperti untuk bilangan lain mana pun. Bilangan yang dikurangi dirinya sendiri adalah nol, dan nol yang ditambahkan ke suatu bilangan tidak mengubahnya.
+ Only division defeated him, and it has no answer still.|Hanya pembagian yang mengalahkannya, dan sampai sekarang pun tidak ada jawabannya.
> The Arabs transmitted the ten signs to the west, together with the word sifr, "empty," from which we have both "zero" and "cipher," but Europe did not trust them.|Orang Arab meneruskan sepuluh tanda itu ke barat, bersama kata sifr, "kosong", yang menjadi asal kata "zero" dan "cipher", tetapi Eropa tidak memercayainya.
+ In 1299 the bankers of Florence were forbidden to use them in their books, because a 0 could so easily be converted into a 6 or a 9.|Pada tahun 1299 para bankir Florence dilarang memakainya dalam pembukuan, karena angka 0 begitu mudah diubah menjadi 6 atau 9.
+ The merchants employed them all the same, in secret, for they were efficient.|Para pedagang tetap memakainya, diam-diam, karena cepat.
> Today every picture, song, and letter in a computer is written with two signs, and one of them is nothing.|Sekarang setiap gambar, lagu, dan surat di komputer ditulis dengan dua tanda, dan salah satunya adalah "tidak ada".
> The absence of the sign has left a trace in the calendar.|Tidak adanya tanda itu meninggalkan jejak di kalender.
+ When a monk in Rome worked out the numbering of the years in the sixth century, zero was unknown to him, and the year 1 B.C. is therefore followed directly by A.D. 1, an arrangement that has caused confusion ever since about the moment at which a new century begins.|Ketika seorang biarawan di Roma menyusun penomoran tahun pada abad keenam, ia tidak mengenal nol, dan karena itu tahun 1 SM langsung diikuti tahun 1 M, susunan yang sejak itu membingungkan orang tentang kapan abad baru dimulai.
+ Mathematicians, on the other hand, could hardly have advanced without it.|Di sisi lain, para ahli matematika hampir tidak mungkin maju tanpa nol.
+ The calculation of speeds, orbits, and areas, as developed by Newton and Leibniz in the seventeenth century, rests on quantities that approach zero as closely as one wishes without ever quite arriving there, and practically the whole of modern engineering depends on such calculations.|Perhitungan kecepatan, lintasan, dan luas, seperti yang dikembangkan Newton dan Leibniz pada abad ketujuh belas, bertumpu pada besaran yang mendekati nol sedekat yang kita mau tanpa pernah benar-benar sampai, dan hampir seluruh teknik modern bergantung pada perhitungan seperti itu.
~ empire = kekaisaran
~ independently = secara terpisah
~ division = pembagian
~ merchants = pedagang
~ confusion = kebingungan
~ approach = mendekati
~ signifies = berarti
~ subsequently = kemudian
~ decisive = menentukan
~ formulated = merumuskan
~ transmitted = meneruskan
~ efficient = hemat waktu dan tenaga
? ide | What is the main topic of the passage?
@ 2,6
= The development of the idea of zero
- The numbers that were used by Romans
- The first bankers in the city of Florence
- The way in which a computer is built
! Bacaan membahas sejarah angka nol.
? simpul | What was the disadvantage of Roman numbers?
@ 1
= They were hard to calculate with.
- They could not be written on stone.
- They were known only to merchants.
- They were too similar to letters.
! Payah untuk perkalian.
? tujuan | Why does the author mention 27 and 207?
@ 2
= To explain why a sign for an empty place is needed
- To show how the Babylonians wrote large numbers
- To give an example of a mistake made by a banker
- To compare the numbers of two different countries
! Nilai angka 2 bergantung pada adanya nol.
? rinci | How did the Babylonians first show an empty place?
@ 3
= They did not write anything there.
- They drew the picture of a shell.
- They put a small circle there.
- They used a sign for the number one.
! Mereka hanya mengosongkan celah.
? kata | The word "independently" in the passage is closest in meaning to
@ 4
= without contact with others
- a long time afterward
- with great difficulty
- in a careless way
! "Independently" berarti terpisah, tanpa pengaruh yang lain.
? simpul | What was new about Brahmagupta's work?
@ 5,6
= He treated zero as a real number.
- He invented the word that we use for zero.
- He used zero only to mark an empty place.
- He showed how to divide by zero.
! Ia menulis aturan nol seperti bilangan lain.
? rujuk | The word "them" in the phrase "Europe did not trust them" in the passage refers to
@ 8
= the ten signs
- the Arabs
- the words
- the bankers
! Sepuluh tanda angka dari India.
? hubung | Why were the new signs forbidden in Florence?
@ 9
= They could be changed by dishonest people.
- They were difficult for merchants to read.
- They had come from a distant country.
- They took too long to write in a book.
! Angka 0 mudah diubah menjadi 6 atau 9.
? kata | The word "decisive" in the passage is closest in meaning to
@ 6
= most important
- most recent
- simplest
- boldest
! "The decisive step" berarti langkah yang paling menentukan.
? rinci | What does the passage say about the calendar used today?
@ 13
= It has no year zero.
- It was made by Newton.
- It was improved in India.
- It begins each century in secret.
! Tahun 1 SM "is therefore followed directly by A.D. 1", tanpa tahun nol.
`);
  R.set(`
# Sejarah Amerika | The Last Spike
> Before 1869 a traveler from New York to California could choose among three evils, namely six months in a wagon, six months in a ship around Cape Horn, or a shorter route through the fever swamps of Panama.|Sebelum 1869 orang yang pergi dari New York ke California bisa memilih di antara tiga keburukan, yaitu enam bulan naik gerobak, enam bulan naik kapal mengitari Tanjung Horn, atau jalan lebih pendek melalui rawa demam di Panama.
> In 1862 Congress resolved to unite the two coasts by rail. One company, the Union Pacific, would build west from Nebraska, and another, the Central Pacific, would build east from Sacramento.|Pada tahun 1862 Kongres memutuskan menghubungkan kedua pantai dengan rel. Satu perusahaan, Union Pacific, akan membangun ke barat dari Nebraska, dan yang lain, Central Pacific, akan membangun ke timur dari Sacramento.
+ Each was compensated in land and loans for every mile, and so the work became a race.|Masing-masing dibayar dengan tanah dan pinjaman untuk setiap mil, sehingga pekerjaan itu menjadi perlombaan.
> The two halves were not equal, for while the Union Pacific crossed the open plains, often laying several miles in a day, its rival encountered greater obstacles.|Kedua bagian itu tidak setara, sebab sementara Union Pacific melintasi dataran terbuka, sering memasang beberapa mil dalam sehari, saingannya menghadapi rintangan yang lebih besar.
+ The Central Pacific met a wall of granite, the Sierra Nevada, almost immediately.|Central Pacific hampir langsung bertemu tembok granit, Sierra Nevada.
+ Few white men would perform such work for long, and the company recruited Chinese laborers, ultimately more than ten thousand.|Sedikit orang kulit putih mau lama mengerjakan pekerjaan seperti itu, dan perusahaan mempekerjakan buruh Tionghoa, akhirnya lebih dari sepuluh ribu orang.
+ With hammers and black powder they cut fifteen tunnels, in some places no more than a foot a day, and they endured two winters under the snow.|Dengan palu dan mesiu mereka menggali lima belas terowongan, di beberapa tempat tidak lebih dari satu kaki sehari, dan mereka melewati dua musim dingin di bawah salju.
> On May 10, 1869, the lines met at Promontory, Utah, where a gold spike was put into the last tie, and a telegraph operator transmitted to the entire nation the single word "Done."|Pada 10 Mei 1869 kedua jalur bertemu di Promontory, Utah, tempat sebuah paku emas dimasukkan ke bantalan terakhir, dan seorang operator telegraf mengirim ke seluruh negeri satu kata, "Selesai."
+ In the celebrated photograph of that day hardly a Chinese face can be seen.|Dalam foto terkenal dari hari itu hampir tidak terlihat satu pun wajah Tionghoa.
> The journey now required a week.|Perjalanannya sekarang memakan seminggu.
+ For the peoples of the plains, whose land had been given away and whose bison were soon shot from the windows of the trains, it was the beginning of the end.|Bagi bangsa-bangsa di dataran, yang tanahnya dibagi-bagikan dan yang bisonnya segera ditembaki dari jendela kereta, itulah awal dari akhir.
> The men who directed the enterprise did not always deserve the praise that they received.|Orang-orang yang memimpin usaha ini tidak selalu layak mendapat pujian yang mereka terima.
+ In 1872 a newspaper revealed that the managers of the Union Pacific had created a construction company of their own, had charged the railroad, and therefore the public, far more than the work had cost, and had distributed shares among members of Congress in order to prevent an investigation.|Pada 1872 sebuah surat kabar mengungkap bahwa para pengelola Union Pacific membuat perusahaan bangunan sendiri, menagih perusahaan kereta, dan karena itu masyarakat, jauh lebih banyak daripada biaya pekerjaannya, dan membagikan saham kepada anggota Kongres untuk mencegah penyelidikan.
+ The Chinese workers, who had once stopped work to demand the same wages as others and had been defeated when their food was withheld, fared no better afterward.|Para pekerja Cina, yang pernah mogok untuk menuntut upah yang sama dengan pekerja lain dan kalah ketika makanan mereka ditahan, tidak bernasib lebih baik sesudahnya.
+ In 1882 a law closed the country to laborers from China, and more than a century passed before their contribution was formally acknowledged.|Pada 1882 sebuah undang-undang menutup negara itu bagi buruh dari Cina, dan lebih dari satu abad berlalu sebelum sumbangan mereka diakui secara resmi.
~ evils = keburukan
~ swamps = rawa
~ loans = pinjaman
~ laborers = buruh
~ distributed = membagikan
~ formally = secara resmi
~ resolved = bertekad
~ encountered = menghadapi
~ obstacles = rintangan
~ recruited = merekrut
~ endured = bertahan melewati
~ transmitted = mengirim
? ide | What does the passage mainly discuss?
@ 2,8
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
? rinci | What difficulty did the Central Pacific meet?
@ 5
= Mountains of hard rock
- Large herds of bison
- Swamps full of fever
- Wide and open plains
! Tembok granit Sierra Nevada.
? rujuk | The word "they" in the phrase "they cut fifteen tunnels" in the passage refers to
@ 6,7
= the Chinese laborers
- the two companies
- the hammers
- the white men
! Buruh Tionghoa menggali terowongan.
? kata | The word "recruited" in the passage is closest in meaning to
@ 6
= hired
- dismissed
- trained
- carried
! "Recruited" berarti merekrut, mempekerjakan.
? tujuan | Why does the author mention the photograph?
@ 9
= To suggest that some workers were not given credit
- To prove that the ceremony took place in the morning
- To explain how the news was sent to the nation
- To show that the last spike was made of gold
! Buruh Tionghoa hampir tidak terlihat di foto.
? kecuali | All of the following are mentioned about the ceremony at Promontory EXCEPT
@ 8
= a speech by the president
- a spike of gold
- a message by telegraph
- the meeting of the lines
! Pidato presiden tidak disebut.
? simpul | How did the railroad affect the peoples of the plains?
@ 11
= It destroyed their way of life.
- It gave them work in the stations.
- It allowed them to travel cheaply.
- It brought them back their land.
! "The beginning of the end."
? kata | The word "endured" in the passage is closest in meaning to
@ 7
= lived through
- worked through
- forgot
- predicted
! "Endured two winters" berarti bertahan melewati dua musim dingin.
? kata | The word "withheld" in the passage is closest in meaning to
@ 14
= kept back
- given away
- cooked badly
- made cheaper
! Makanan mereka ditahan, tidak diberikan, sampai mereka kalah.
`);
  R.set(`
# Biologi | Two Lives in One
> On a bare rock near the South Pole, where nothing else can survive, there may be a patch of orange no larger than a coin; it is a lichen, and it is not one living thing but two.|Di batu gundul dekat Kutub Selatan, tempat tidak ada yang lain bisa bertahan hidup, mungkin ada bercak jingga yang tidak lebih besar dari koin; itu lumut kerak, dan ia bukan satu makhluk hidup melainkan dua.
> When the Swiss botanist Simon Schwendener asserted this in 1867, he insulted his colleagues, who had devoted their lives to giving names to lichens as if these were ordinary plants.|Ketika ahli botani Swiss Simon Schwendener menyatakan ini pada 1867, ia menyinggung rekan-rekannya, yang mencurahkan hidup mereka untuk memberi nama lumut kerak seolah-olah itu tumbuhan biasa.
+ But the microscope was on his side, for it revealed that threads of a fungus form a tiny house, in which live thousands of green cells of an alga.|Tetapi mikroskop berpihak kepadanya, sebab alat itu mengungkapkan bahwa benang jamur membentuk rumah mungil, yang di dalamnya hidup ribuan sel hijau alga.
+ The alga manufactures sugar from light and nourishes both; the fungus adheres to the rock, retains the water, and provides shade.|Ganggang membuat gula dari cahaya dan memberi makan keduanya; jamurnya berpegangan pada batu, menahan air, dan memberi keteduhan.
> Together they can withstand what neither could bear alone.|Bersama-sama mereka tahan terhadap apa yang tidak sanggup ditanggung sendirian.
+ A lichen can dry out until it breaks like old bread, wait for months, and resume its work a few minutes after rain.|Lumut kerak bisa mengering sampai patah seperti roti lama, menunggu berbulan-bulan, dan mulai bekerja lagi beberapa menit sesudah hujan.
+ In 2005 some were transported into space and left outside for two weeks; they came home alive.|Pada tahun 2005 beberapa dibawa ke antariksa dan dibiarkan di luar selama dua minggu; mereka pulang dalam keadaan hidup.
> They pay for this endurance with slowness, for many grow less than a millimeter in a year, and by measuring them one can determine how long ago a glacier deposited a stone.|Mereka membayar kekuatan ini dengan kelambatan, sebab banyak yang tumbuh kurang dari satu milimeter setahun, dan dengan mengukurnya orang bisa menentukan berapa lama yang lalu gletser meninggalkan sebuah batu.
> One thing they cannot tolerate is contaminated air, since they have no roots and absorb everything from the wind, and in the last century they vanished from the trees of large cities.|Satu hal yang tidak bisa mereka tahan adalah udara tercemar, sebab mereka tidak punya akar dan menyerap segalanya dari angin, dan pada abad yang lalu mereka lenyap dari pohon-pohon di kota besar.
+ Where the air has been cleaned, a gray or yellow spot on a park bench is a sign of good news.|Di tempat yang udaranya sudah bersih, bercak kelabu atau kuning di bangku taman adalah tanda kabar baik.
> The textbook account of two partners has recently had to be corrected.|Penjelasan buku pelajaran tentang dua mitra belakangan ini harus diperbaiki.
+ In 2016 a team led by Toby Spribille, who was puzzled that two lichens with the same fungus and the same alga should differ in color and in poison, discovered in the outer skin of one of them a second fungus, a yeast, that had been overlooked for almost a hundred and fifty years.|Pada 2016 sebuah tim yang dipimpin Toby Spribille, yang heran mengapa dua liken dengan jamur dan alga yang sama bisa berbeda warna dan racunnya, menemukan di kulit luar salah satunya jamur kedua, sejenis ragi, yang terlewatkan selama hampir seratus lima puluh tahun.
+ Bacteria are also present in great numbers, though what they contribute is still uncertain.|Bakteri juga ada dalam jumlah besar, walaupun apa sumbangannya masih belum pasti.
+ Some biologists therefore prefer to regard a lichen not as an organism, nor even as a couple, but as a small landscape, held together by exchanges among many inhabitants, none of which could have produced that form alone.|Karena itu sebagian ahli biologi lebih suka memandang liken bukan sebagai satu organisme, bukan pula sebagai pasangan, melainkan sebagai bentang alam kecil yang disatukan oleh pertukaran di antara banyak penghuni, yang tidak satu pun bisa menghasilkan bentuk itu sendirian.
~ patch = bercak
~ insulted = terhina
~ threads = benang
~ vanished = lenyap
~ uncertain = belum pasti
~ inhabitants = penghuni
~ asserted = menyatakan
~ nourishes = memberi makan
~ adheres = menempel
~ resume = melanjutkan
~ endurance = ketahanan
~ contaminated = tercemar
? ide | What is the passage mainly about?
@ 1,5
= A living partnership and its qualities
- The discovery of life near the South Pole
- The naming of plants by Swiss scientists
- The effect of long journeys into space
! Bacaan membahas lumut kerak, gabungan dua makhluk.
? hubung | Why were Schwendener's colleagues insulted?
@ 2
= His idea made their work look mistaken.
- He had used their names without asking.
- He had not allowed them to use his microscope.
- His work was written in a foreign language.
! Mereka menamai lumut kerak seakan-akan tumbuhan biasa.
? simpul | What does the author mean by saying that "the microscope was on his side"?
@ 3
= It showed that he was right.
- It stood next to him.
- It had been made by him.
- It was better than theirs.
! Mikroskop membuktikan pendapatnya.
? rinci | What does the alga do for the fungus?
@ 4
= It produces food.
- It holds on to the rock.
- It keeps in the water.
- It gives shade.
! Ganggang membuat gula dari cahaya.
? tujuan | Why does the author mention "old bread"?
@ 6
= To describe how dry a lichen can become
- To explain what lichens usually feed on
- To give an example of a common fungus
- To show how lichens can be prepared as food
! Lumut kerak kering patah seperti roti lama.
? simpul | What did the experiment of 2005 show?
@ 7
= Lichens can survive extreme conditions.
- Lichens grow much faster in space.
- Lichens came to the Earth from space.
- Lichens change their color without air.
! Mereka pulang dalam keadaan hidup.
? kata | The word "bear" in the passage is closest in meaning to
@ 5
= endure
- carry away
- produce
- understand
! "Bear" berarti menanggung, tahan.
? simpul | What does a lichen on a park bench indicate?
@ 9,10
= The air is fairly clean.
- The bench is made of old wood.
- The park needs more trees.
- The winter has been long.
! Lumut kerak tidak tahan udara kotor.
? kata | The word "resume" in the passage is closest in meaning to
@ 6
= continue
- lose
- forget
- explain
! "Resume its work" berarti melanjutkan kerjanya.
? rinci | What did the team led by Spribille find?
@ 12
= A second fungus in the skin of a lichen
- A lichen that had been to space
- An alga that produces a strong poison
- A new way to clean the air of cities
! "Discovered in the outer skin of one of them a second fungus, a yeast."
`);
  R.set(`
# Sejarah Amerika | The Man Who Gave Away Libraries
> Andrew Carnegie came to Pennsylvania from Scotland in 1848, a boy of twelve, and earned a dollar and twenty cents a week in a cotton mill, a wage that left him no money for books.|Andrew Carnegie datang ke Pennsylvania dari Skotlandia pada 1848 saat berusia dua belas tahun, dan mendapat satu dolar dua puluh sen seminggu di pabrik kapas, upah yang tidak menyisakan uang untuk membeli buku.
+ A certain Colonel Anderson, however, opened his own library of four hundred volumes to working boys every Saturday, and Carnegie resolved that, if wealth ever came to him, other impoverished boys should have the same opportunity.|Namun seorang Kolonel Anderson membuka perpustakaan pribadinya yang berisi empat ratus jilid untuk anak-anak pekerja setiap Sabtu, dan Carnegie berjanji pada dirinya bahwa, kalau kelak kaya, anak miskin lain harus punya kesempatan yang sama.
> Wealth came, from steel, and when he sold his mills in 1901 he was perhaps the richest man on Earth.|Kekayaan pun datang, dari baja, dan ketika ia menjual pabrik-pabriknya pada 1901, ia mungkin orang terkaya di Bumi.
+ "The man who dies rich," he had written, "dies disgraced."|"Orang yang mati dalam keadaan kaya," tulisnya dulu, "mati dalam kehinaan."
> He financed more than twenty-five hundred library buildings around the world, nearly seventeen hundred of them in the United States.|Ia membiayai lebih dari dua ribu lima ratus gedung perpustakaan di seluruh dunia, hampir seribu tujuh ratus di antaranya di Amerika Serikat.
+ The gift had a condition, for the town had to provide the land and guarantee a tenth of the cost every year for books and staff, since Carnegie did not wish to support people who would not support themselves.|Hadiahnya bersyarat, sebab kotanya harus menyediakan tanah dan menjamin sepersepuluh biayanya setiap tahun untuk buku dan pegawai, karena Carnegie tidak ingin menyokong orang yang tidak mau menyokong dirinya sendiri.
> The buildings transformed the way in which people read, for in older libraries a clerk fetched the book from behind a counter.|Gedung-gedung itu mengubah cara orang membaca, sebab di perpustakaan lama seorang pegawai mengambilkan bukunya dari balik meja.
+ In many of Carnegie's the shelves were accessible to everyone, there was a room for children, and one librarian at a desk in the middle could supervise everything.|Di banyak perpustakaan Carnegie raknya terbuka, ada ruang untuk anak-anak, dan satu pustakawan di meja tengah bisa melihat semuanya.
> Not every town accepted, for the steelworkers had not forgotten that in 1892, when they had gone on strike at Homestead, armed guards had been sent against them, and that they worked twelve hours a day.|Tidak setiap kota menerima, sebab para pekerja baja belum lupa bahwa pada 1892, ketika mereka mogok di Homestead, penjaga bersenjata dikirim melawan mereka, dan bahwa mereka bekerja dua belas jam sehari.
+ "What good is a book," one of them inquired, "to a man who has no time to read it?"|"Apa gunanya buku," tanya salah seorang, "bagi orang yang tidak punya waktu membacanya?"
> The libraries also reflected the divisions of the society that built them.|Perpustakaan itu juga mencerminkan pemisahan dalam masyarakat yang membangunnya.
+ In much of the South Black citizens were not admitted to the handsome new buildings for which their taxes helped to pay, and it was only after their leaders had negotiated with Carnegie's secretary that a small number of separate branches were provided for them, among them one in Houston that opened in 1913 and was managed by a Black board.|Di sebagian besar Selatan, warga kulit hitam tidak boleh masuk ke gedung baru yang indah itu, yang ikut mereka biayai lewat pajak, dan baru setelah pemimpin mereka berunding dengan sekretaris Carnegie sejumlah kecil cabang terpisah disediakan bagi mereka, antara lain satu di Houston yang dibuka pada 1913 dan dikelola dewan warga kulit hitam.
+ Many of the original structures have proved too small for modern needs and have become museums, offices, or restaurants.|Banyak bangunan aslinya ternyata terlalu kecil untuk kebutuhan modern dan menjadi museum, kantor, atau restoran.
+ Several hundred, however, still lend books, and the principle that a town should tax itself for the reading of its citizens has outlived the fortune from which it came.|Namun, beberapa ratus masih meminjamkan buku, dan prinsip bahwa sebuah kota harus memungut pajak sendiri demi bacaan warganya bertahan lebih lama daripada kekayaan asalnya.
~ mill = pabrik
~ disgraced = terhina
~ condition = syarat
~ on strike = mogok kerja
~ negotiated = berunding
~ principle = prinsip
~ impoverished = miskin
~ financed = membiayai
~ guarantee = menjamin
~ accessible = terbuka, bisa dijangkau
~ supervise = mengawasi
~ inquired = bertanya
? ide | What does the passage mainly discuss?
@ 2,5,7
= A rich man's gift of libraries to towns
- The life of children in a cotton mill
- The production of steel in Pennsylvania
- The training of librarians in Scotland
! Bacaan membahas perpustakaan Carnegie.
? hubung | What gave Carnegie the idea for his gift?
@ 2
= He had been helped by a private library.
- He had worked in a library as a young man.
- He had been unable to sell all of his books.
- He had read about it in a Scottish newspaper.
! Kolonel Anderson membuka perpustakaannya bagi anak pekerja.
? kata | The word "volumes" in the passage is closest in meaning to
@ 2
= books
- sounds
- rooms
- visitors
! "Volumes" di sini berarti jilid buku.
? simpul | What did Carnegie believe about wealth?
@ 4
= It should be given away during one's life.
- It should be kept safely for one's children.
- It should be shared only with one's workers.
- It should be spent on large private houses.
! "The man who dies rich dies disgraced."
? rinci | What did a town have to do to receive a library?
@ 6
= Pay part of the cost every year
- Build the library itself
- Name it after Colonel Anderson
- Collect four hundred books
! Menyediakan tanah dan sepersepuluh biaya setiap tahun.
? rujuk | The word "them" in the phrase "nearly seventeen hundred of them" in the passage refers to
@ 5
= the buildings
- the towns
- the books
- the states
! Gedung perpustakaannya.
? hubung | How were many of Carnegie's libraries different from older ones?
@ 7,8
= Readers could take books from the shelves themselves.
- Readers had to pay for each book.
- They were open only at night.
- They had more clerks behind the counter.
! Raknya terbuka.
? kata | The word "supervise" in the passage is closest in meaning to
@ 8
= watch over
- carry out
- write down
- put away
! "Supervise everything" berarti mengawasi semuanya dari satu meja.
? simpul | Why did some workers not welcome the libraries?
@ 9,10
= They thought that Carnegie had treated workers badly.
- They believed that the books were too difficult for them.
- They preferred to buy their books with their own money.
- They wanted the buildings to be made of steel.
! Mereka ingat pemogokan Homestead dan jam kerja yang panjang.
? letak | Where in the passage does the author discuss unequal access to the libraries?
@ 12
= 12
- 2
- 6
- 7
! Warga kulit hitam "were not admitted" ke gedung yang ikut mereka biayai.
`);
  R.set(`
# Ilmu bumi | The Breathing of the Sea
> Twice a day the sea advances up the beach and twice it withdraws again, and although sailors knew long ago that this had something to do with the moon, not until Isaac Newton did anyone know what.|Dua kali sehari laut maju menaiki pantai dan dua kali pula ia mundur lagi, dan walaupun pelaut sudah lama tahu bahwa ini ada hubungannya dengan bulan, baru pada masa Isaac Newton orang tahu apa hubungannya.
> The moon attracts the Earth, and it does so most strongly at what is nearest; the water on the side that faces the moon is therefore drawn up in a low, wide hill.|Bulan menarik Bumi, dan tarikannya paling kuat pada yang paling dekat; karena itu air di sisi yang menghadap bulan tertarik naik menjadi bukit yang rendah dan lebar.
+ On the far side there is a second hill, for there the attraction is weakest, and the water is, so to speak, left behind.|Di sisi jauhnya ada bukit kedua, karena di sana tarikannya paling lemah, dan airnya, bisa dibilang, tertinggal.
+ The Earth turns under both of them in the course of a day, and since the moon has advanced a little in the meantime, high water comes about fifty minutes later each day.|Bumi berputar di bawah keduanya dalam waktu sehari, dan karena bulan sementara itu sudah maju sedikit, air pasang datang sekitar lima puluh menit lebih lambat setiap hari.
> The sun exerts an attraction too, though less than half as strongly, because it is so remote.|Matahari juga menarik, walaupun kurang dari setengah kuatnya, karena sangat jauh.
+ When sun, moon, and Earth stand in one line, the tides are highest; when they form a corner, they are lowest.|Saat matahari, bulan, dan Bumi berdiri segaris, pasangnya paling tinggi; saat membentuk sudut, paling rendah.
> In the open ocean the hill is hardly half a meter; the configuration of the coast does the rest.|Di samudra terbuka bukitnya hampir tidak sampai setengah meter; bentuk pantai mengerjakan sisanya.
+ In the Bay of Fundy, in Canada, which contracts like a funnel, the water rises sixteen meters, and fishing boats that floated at noon stand on the mud by evening.|Di Teluk Fundy, di Kanada, yang makin menyempit seperti corong, airnya naik enam belas meter, dan perahu nelayan yang terapung pada tengah hari berdiri di lumpur menjelang malam.
> All this movement has a price, since the rubbing of the water slows the Earth, and the day grows longer by about two thousandths of a second in a century.|Semua gerakan ini ada harganya, sebab gesekan airnya memperlambat Bumi, dan hari menjadi lebih panjang sekitar dua per seribu detik dalam seabad.
+ Certain corals, which add a thin line every day, indicate that four hundred million years ago a year had about four hundred days.|Karang tertentu, yang menambah satu garis tipis setiap hari, menunjukkan bahwa empat ratus juta tahun yang lalu setahun punya sekitar empat ratus hari.
> The ability to forecast the tides has occasionally been of military importance.|Kemampuan meramalkan pasang kadang penting secara militer.
+ Before the landing in Normandy in 1944 the Allies needed a morning when low water would expose the obstacles that the enemy had placed on the beaches, and the times were calculated in secret near Liverpool with two machines of brass wheels and pulleys, each wheel representing one of the motions of the sun or moon.|Sebelum pendaratan di Normandia pada 1944, Sekutu memerlukan pagi hari ketika air surut memperlihatkan rintangan yang dipasang musuh di pantai, dan waktunya dihitung secara rahasia di dekat Liverpool dengan dua mesin berisi roda kuningan dan katrol, yang tiap rodanya mewakili satu gerakan matahari atau bulan.
+ The movement of the water has also been put to peaceful use.|Gerakan air ini juga dimanfaatkan untuk tujuan damai.
+ Since 1966 a dam across the mouth of a river in Brittany has produced electricity from the rising and falling sea, with an advantage that neither wind nor sunshine can offer, namely that the supply can be predicted for centuries in advance.|Sejak 1966 sebuah bendungan di muara sungai di Bretagne menghasilkan listrik dari naik turunnya laut, dengan keunggulan yang tidak bisa diberikan angin maupun sinar matahari, yaitu pasokannya bisa diramalkan berabad-abad ke depan.
~ tides = pasang surut
~ faces = menghadap
~ funnel = corong
~ mud = lumpur
~ rubbing = gesekan
~ predicted = diramalkan
~ withdraws = mundur
~ attracts = menarik
~ exerts = memberikan (gaya)
~ remote = jauh
~ configuration = bentuk, susunan
~ contracts = menyempit
? ide | What is the main topic of the passage?
@ 1,2,6
= The causes and effects of the tides
- The dangers of fishing in Canada
- The discoveries of Isaac Newton
- The age of the oldest corals in the sea
! Bacaan membahas pasang surut.
? hubung | Why is there a hill of water on the side away from the moon?
@ 3
= The moon's pull is weakest there.
- The sun's pull is strongest there.
- The ocean is much deeper there.
- The Earth turns more slowly there.
! Airnya tertinggal karena tarikannya paling lemah.
? rujuk | The word "them" in the phrase "under both of them" in the passage refers to
@ 2,3,4
= the hills of water
- the sun and the moon
- the sides of the moon
- the days
! Dua bukit air.
? hubung | Why does high water come later every day?
@ 4
= The moon changes its position.
- The Earth moves away from the sun.
- The water becomes heavier.
- The coast changes its shape.
! Bulan sudah bergeser sedikit.
? rinci | When are the tides highest?
@ 6
= When the three bodies are in a row
- When the three bodies form a corner
- When the moon cannot be seen at all
- When the sun is far from the Earth
! Saat matahari, bulan, dan Bumi segaris.
? kata | The word "drawn" in the passage is closest in meaning to
@ 2
= pulled
- painted
- pushed
- turned
! "Drawn up" berarti tertarik naik.
? tujuan | Why does the author mention the Bay of Fundy?
@ 7,8
= To show how the coast can increase a tide
- To show where the tides were first measured
- To give an example of a very quiet harbor
- To compare Canada with other countries
! Teluk seperti corong membuat pasangnya enam belas meter.
? simpul | What do the corals show?
@ 10
= The Earth once turned faster.
- The sea was once much colder.
- The moon was once much smaller.
- The year was once much shorter in hours.
! Empat ratus hari setahun berarti harinya lebih pendek.
? kata | The word "configuration" in the passage is closest in meaning to
@ 7
= shape
- age
- color
- height
! "The configuration of the coast" berarti bentuk pantainya.
? rinci | What advantage of tidal power is mentioned in the passage?
@ 14
= It can be forecast long in advance.
- It costs less than power from the wind.
- It can be produced on every coast.
- It was useful in the war of 1944.
! "The supply can be predicted for centuries in advance."
`);
  R.set(`
# Sastra | A Spring Evening in Harlem
> In March 1924 a hundred and ten people sat down to dinner in a club in New York at the invitation of the sociologist Charles Johnson, whose secret art was the seating, for beside each young Black writer he had placed a white editor or publisher.|Pada Maret 1924 seratus sepuluh orang duduk makan malam di sebuah klub di New York atas undangan sosiolog Charles Johnson, yang seni rahasianya adalah pengaturan tempat duduk, sebab di samping setiap penulis muda kulit hitam ia menempatkan editor atau penerbit kulit putih.
+ By midnight poems had been recited, hands had been shaken, and a movement had a beginning.|Menjelang tengah malam sajak sudah dibacakan, tangan sudah berjabatan, dan sebuah gerakan punya permulaan.
> The writers came from everywhere, for Harlem was where one went. In a few streets north of Central Park resided doctors, waiters, musicians, and students from the South and from the islands of the Caribbean.|Para penulis datang dari mana-mana, sebab Harlem-lah tujuan orang. Di beberapa jalan di utara Central Park tinggal dokter, pelayan, pemusik, dan mahasiswa dari Selatan dan dari kepulauan Karibia.
+ Langston Hughes, twenty years old, came up the steps of the subway, he recalled, took a deep breath, and felt happy.|Langston Hughes, berumur dua puluh tahun, menaiki tangga kereta bawah tanah, kenangnya, menarik napas dalam-dalam, dan merasa bahagia.
> They did not agree on what to write. The older leaders wanted books that would portray educated, refined people and so win respect.|Mereka tidak sepakat tentang apa yang harus ditulis. Para pemimpin yang lebih tua menginginkan buku yang menampilkan orang terpelajar dan halus budi sehingga memenangkan rasa hormat.
+ Hughes incorporated the rhythm of the blues into his verse and wrote about cooks, elevator boys, and rent parties.|Hughes memasukkan irama blues ke dalam sajaknya dan menulis tentang juru masak, penjaga lift, dan pesta patungan sewa.
+ Zora Neale Hurston collected the tall stories that were narrated on the porch of a store in her Florida village, and she recorded them in the language in which she had heard them.|Zora Neale Hurston mengumpulkan cerita bualan yang dituturkan di beranda toko di desanya di Florida, dan menuliskannya dalam bahasa saat ia mendengarnya.
> The money ended with the crash of 1929, and many of the books went out of print; Hurston died in poverty in 1960 and was buried without a stone.|Uangnya habis bersama kejatuhan ekonomi 1929, dan banyak bukunya tidak dicetak lagi; Hurston meninggal dalam kemiskinan pada 1960 dan dimakamkan tanpa batu nisan.
+ In 1973 a young novelist, Alice Walker, walked through the high grass of a Florida cemetery, calling her name, and set one up.|Pada tahun 1973 seorang novelis muda, Alice Walker, berjalan di rumput tinggi sebuah pemakaman di Florida, memanggil namanya, dan mendirikan nisan itu.
+ Today schoolchildren read them both.|Sekarang anak sekolah membaca karya keduanya.
> The movement depended to an uncomfortable degree on white money and white curiosity.|Gerakan ini bergantung pada uang dan rasa ingin tahu orang kulit putih sampai tingkat yang tidak nyaman.
+ The most famous nightclub in Harlem, where Duke Ellington's orchestra played, admitted hardly any Black guests, and a wealthy widow who supported both Hughes and Hurston expected them to be "primitive" and claimed the right to decide what they might publish.|Kelab malam paling terkenal di Harlem, tempat orkes Duke Ellington bermain, hampir tidak menerima tamu kulit hitam, dan seorang janda kaya yang membiayai Hughes dan Hurston mengharapkan mereka tetap "primitif" dan merasa berhak menentukan apa yang boleh mereka terbitkan.
+ Hughes broke with her in 1930, at considerable cost to himself.|Hughes memutuskan hubungan dengannya pada 1930, dengan kerugian yang cukup besar bagi dirinya.
+ Later critics have accordingly judged the period in very different ways, some as a promise that was not kept, others as the moment at which Black artists, by quarreling openly about what they owed to their people and to themselves, established the questions that American literature still debates.|Karena itu para kritikus sesudahnya menilai masa itu dengan sangat berbeda, sebagian sebagai janji yang tidak ditepati, yang lain sebagai saat ketika seniman kulit hitam, dengan berdebat terbuka tentang apa yang menjadi kewajibannya kepada bangsanya dan dirinya sendiri, merumuskan pertanyaan yang masih diperdebatkan sastra Amerika.
~ publisher = penerbit
~ movement = gerakan
~ breath = napas
~ rhythm = irama
~ porch = beranda
~ cemetery = pemakaman
~ recited = dibacakan
~ resided = tinggal
~ recalled = mengenang
~ portray = menggambarkan
~ refined = halus budi
~ incorporated = memasukkan
? ide | What does the passage mainly discuss?
@ 2,3,5
= A group of Black writers and their work
- The history of a famous club in New York
- The journey of students to the Caribbean
- The rules for writing a good modern poem
! Bacaan membahas para penulis Harlem.
? simpul | What was the purpose of Johnson's seating plan?
@ 1
= To bring writers and publishers together
- To keep old friends from talking too much
- To honor the oldest writers in the room
- To make the dinner end before midnight
! Penulis duduk di samping penerbit.
? hubung | Why did older leaders want books about educated people?
@ 5
= They thought that such books would earn respect.
- They thought that such books would be cheaper.
- They were all doctors and teachers themselves.
- They did not enjoy the rhythm of the blues.
! Supaya memenangkan rasa hormat.
? kecuali | According to the passage, Hughes wrote about all of the following EXCEPT
@ 6
= doctors
- cooks
- elevator boys
- parties
! Dokter disebut sebagai penghuni Harlem, bukan bahan sajaknya.
? rinci | What did Zora Neale Hurston collect?
@ 7
= Stories told by ordinary people
- Old books that were out of print
- Letters from other young writers
- Songs that were heard in the subway
! Cerita yang dituturkan di beranda toko.
? hubung | Why did the movement lose its support?
@ 8
= The economy collapsed.
- The writers left New York.
- The club was closed down.
- The leaders grew too old.
! Kejatuhan bursa 1929.
? rujuk | The word "one" in the phrase "set one up" in the passage refers to
@ 8,9
= a stone
- a name
- a store
- a novel
! Hurston dimakamkan tanpa nisan; Walker mendirikannya.
? kata | The word "refined" in the passage is closest in meaning to
@ 5
= cultivated
- wealthy
- famous
- ordinary
! "Educated, refined people" berarti orang yang terpelajar dan halus budi.
? kata | The word "verse" in the passage is closest in meaning to
@ 6
= poetry
- voice
- music
- a letter
! "Verse" berarti sajak.
? hubung | Why did Hughes probably end his relationship with the wealthy widow?
@ 12,13
= She wanted to control what he wrote.
- She refused to support Hurston as well.
- She had lost her money in the crash.
- She did not admit him to her nightclub.
! Janda itu "claimed the right to decide what they might publish".
`);
  R.set(`
# Biologi | The Butterfly's Long Journey
> Every autumn a butterfly that weighs half a gram departs from Canada for a mountain in Mexico, which it has never seen.|Setiap musim gugur kupu-kupu seberat setengah gram berangkat dari Kanada menuju gunung di Meksiko, yang belum pernah dilihatnya.
> For more than a century nobody could determine where the monarchs went.|Selama lebih dari seabad tidak ada yang tahu ke mana kupu-kupu raja itu pergi.
+ Fred Urquhart, a zoologist in Toronto, began in the 1930s to search for a mark that would adhere to a wing, and after numerous failures he found one, a tiny paper label with a number and the words "Send to Zoology University Toronto."|Fred Urquhart, ahli hewan di Toronto, mulai pada tahun 1930-an mencari tanda yang mau menempel di sayap, dan sesudah banyak kegagalan ia menemukannya, yaitu label kertas mungil berisi nomor dan tulisan "Kirim ke Zoologi Universitas Toronto".
+ Thousands of volunteers attached labels, and the finds led south, to Texas, and there stopped.|Ribuan relawan menempelkan label, dan temuannya mengarah ke selatan, ke Texas, lalu berhenti di situ.
> In January 1975 two of his assistants climbed a mountain west of Mexico City; at three thousand meters the fir trees appeared to be covered with dead leaves, and then the sun emerged, and the leaves opened into millions upon millions of orange wings.|Pada Januari 1975 dua pembantunya mendaki gunung di sebelah barat Mexico City; pada ketinggian tiga ribu meter pohon cemaranya tampak tertutup daun mati, lalu matahari muncul, dan daun-daun itu terbuka menjadi berjuta-juta sayap jingga.
+ Urquhart went to observe it a year later, and while he sat resting, a branch broke under the weight and fell in front of him, and on it was a butterfly with a white label from Minnesota.|Urquhart datang melihatnya setahun kemudian, dan saat ia duduk beristirahat, sebuah dahan patah karena beratnya dan jatuh di depannya, dan di situ ada kupu-kupu berlabel putih dari Minnesota.
> None of these travelers will see Canada again, for in March they fly to Texas, deposit their eggs on milkweed, and die.|Tidak satu pun pengelana ini akan melihat Kanada lagi, sebab pada bulan Maret mereka terbang ke Texas, bertelur di tanaman milkweed, dan mati.
+ Their children survive only a few weeks and migrate farther north, and so do theirs, but the great-grandchildren, born as the days grow short, live for eight months and accomplish the entire journey back.|Anak-anaknya hidup hanya beberapa minggu dan berpindah lebih jauh ke utara, begitu pula anak-anak mereka, tetapi cicitnya, yang lahir ketika hari mulai pendek, hidup delapan bulan dan menempuh seluruh perjalanan pulang.
> The route is not learned but inherited, although where milkweed is eliminated from the farms and firs are cut on the mountains, there are fewer each year to inherit it.|Rutenya tidak dipelajari melainkan diwariskan, walaupun di tempat milkweed dibasmi dari ladang dan cemara ditebang di gunung, setiap tahun makin sedikit yang mewarisinya.
> How so small a brain can hold such a map is only partly understood.|Bagaimana otak sekecil itu bisa menyimpan peta seperti itu baru sebagian dipahami.
+ The butterflies steer by the sun, but since the sun moves across the sky in the course of the day, they must constantly correct their course according to the hour, and for a long time it was assumed that the necessary clock lay in the head.|Kupu-kupu ini mengarahkan diri dengan matahari, tetapi karena matahari bergerak melintasi langit sepanjang hari, mereka harus terus membetulkan arahnya sesuai jam, dan lama dikira bahwa jam yang diperlukan itu ada di kepala.
+ In 2009 a team in Massachusetts covered the antennae of some monarchs with black paint and those of others with clear paint.|Pada 2009 sebuah tim di Massachusetts menutupi antena beberapa monark dengan cat hitam dan antena yang lain dengan cat bening.
+ The latter flew southwest as usual, whereas the former, whose antennae could no longer perceive the daylight, all flew together in a wrong direction, which showed that the clock is carried not in the brain but on the feelers.|Yang terakhir terbang ke barat daya seperti biasa, sedangkan yang pertama, yang antenanya tidak bisa lagi menangkap cahaya siang, semuanya terbang ke arah yang salah, yang menunjukkan bahwa jam itu dibawa bukan di otak, melainkan di antenanya.
~ label = label
~ volunteers = relawan
~ milkweed = tanaman milkweed
~ inherited = diwariskan
~ constantly = terus-menerus
~ perceive = menangkap (dengan indra)
~ determine = memastikan
~ adhere = menempel
~ emerged = muncul
~ migrate = berpindah
~ accomplish = menyelesaikan
~ eliminated = dibasmi
? ide | What does the passage mainly describe?
@ 1,2,8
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
? simpul | What did the "dead leaves" turn out to be?
@ 5
= Butterflies with closed wings
- Labels that had been lost
- The leaves of the fir trees
- Pieces of orange paper
! Saat matahari muncul, "daun" itu membuka menjadi sayap.
? tujuan | Why does the author mention the white label from Minnesota?
@ 6
= It proved that the butterflies had come from the north.
- It showed that the branch had been too weak.
- It was the first label that Urquhart had made.
- It had been lost by one of Urquhart's helpers.
! Bukti bahwa kupu-kupu di Meksiko datang dari utara.
? rujuk | The word "theirs" in the passage refers to
@ 8
= the children of the children
- the eggs of the travelers
- the weeks in the north
- the plants in Texas
! "So do theirs" berarti begitu pula anak dari anak-anaknya.
? rinci | How are the great-grandchildren different from their parents?
@ 8
= They live much longer.
- They do not eat milkweed.
- They are larger and darker.
- They stay in one place.
! Delapan bulan, bukan beberapa minggu.
? kata | The word "adhere to" in the passage is closest in meaning to
@ 3
= stick to
- belong to
- look like
- agree with
! "Adhere to a wing" berarti menempel pada sayap.
? hubung | Why is the number of monarchs falling?
@ 9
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
? hubung | Why did some monarchs in the experiment fly in the wrong direction?
@ 12,13
= Their antennae were kept from the light.
- Their wings were too heavy with paint.
- They had never been to Mexico before.
- They could not find any milkweed.
! Antena yang dicat hitam "could no longer perceive the daylight".
`);
  R.set(`
# Teknologi | The Stone That Heals Itself
> The largest dome of plain concrete in the world, that of the Pantheon in Rome, is nineteen hundred years old and is supported by no steel; modern concrete, which is full of steel, is frequently in difficulty after fifty.|Kubah beton polos terbesar di dunia, yaitu kubah Pantheon di Roma, berumur seribu sembilan ratus tahun dan tidak ditopang baja; beton modern, yang penuh baja, sering bermasalah setelah lima puluh tahun.
> What did the Romans know?|Apa yang diketahui bangsa Romawi?
+ Their builders were excellent judges of weight, for at the foot of the dome they incorporated heavy stone, higher up broken brick, and near the top pumice, a rock so full of air that it floats.|Para pembangunnya pandai menimbang berat, sebab di kaki kubah mereka mencampurkan batu berat, lebih ke atas pecahan bata, dan dekat puncak batu apung, batu yang begitu penuh udara sampai bisa terapung.
+ In the middle they left a circular hole, nine meters wide, through which the sun and the rain enter.|Di tengahnya mereka menyisakan lubang bundar selebar sembilan meter, tempat matahari dan hujan masuk.
> The rest is chemistry, for they burned limestone and combined it with ash from the volcanoes near Naples.|Sisanya soal kimia, sebab mereka membakar batu kapur dan mencampurnya dengan abu gunung api di dekat Napoli.
+ Such concrete hardens even under water, and in the walls of their harbors the sea has not eroded it but has made it stronger, since new crystals have grown in the gaps.|Beton seperti itu mengeras bahkan di bawah air, dan pada tembok pelabuhannya laut tidak menggerogotinya melainkan membuatnya lebih kuat, karena kristal baru tumbuh di celahnya.
> Small white lumps are visible in the mixture everywhere, and for a long time these were taken for signs of negligent work.|Gumpalan putih kecil terlihat di mana-mana dalam campurannya, dan lama sekali gumpalan ini dianggap tanda pekerjaan yang ceroboh.
+ In 2023 a team of engineers proposed a different interpretation. When a crack opens and water penetrates, the lumps, which are lime, dissolve, and the lime fills the crack again.|Pada 2023 satu tim insinyur mengajukan penafsiran lain. Ketika retakan terbuka dan air masuk, gumpalan itu, yang berupa kapur, larut, dan kapurnya mengisi retakan itu lagi.
+ In their experiments a gap of half a millimeter closed within two weeks.|Dalam percobaan mereka celah setengah milimeter menutup dalam dua minggu.
> The manufacture of cement today releases more carbon dioxide than all the airplanes in the sky, and a wall that endures ten times as long would have to be constructed only once.|Pembuatan semen sekarang melepaskan lebih banyak karbon dioksida daripada semua pesawat di langit, dan tembok yang bertahan sepuluh kali lebih lama hanya perlu dibangun sekali.
> Admiration for the ancients should not be carried too far.|Kekaguman pada orang kuno tidak perlu berlebihan.
+ We see only the buildings that have survived, not the many that collapsed, and the Roman mixture hardens so slowly and bears so little pull that it would be useless for a bridge or a tall office tower, whose beams must bend slightly without breaking.|Kita hanya melihat bangunan yang bertahan, bukan banyak bangunan yang runtuh, dan campuran Romawi mengeras begitu lambat dan begitu lemah menahan tarikan sehingga tidak berguna untuk jembatan atau menara kantor yang tinggi, yang baloknya harus melentur sedikit tanpa patah.
+ Modern builders therefore place rods of steel in the concrete, and it is precisely these rods that shorten its life, for when water reaches them, they rust, swell, and split the material from within.|Karena itu pembangun modern memasang batang baja di dalam beton, dan justru batang inilah yang memperpendek umurnya, sebab ketika terkena air, batang itu berkarat, mengembang, dan memecahkan bahan itu dari dalam.
+ Several laboratories are now attempting to combine the two traditions by adding lime, or even living bacteria that produce it, to ordinary cement.|Beberapa laboratorium kini mencoba menggabungkan kedua tradisi itu dengan menambahkan kapur, atau bahkan bakteri hidup yang menghasilkannya, ke semen biasa.
~ dome = kubah
~ pumice = batu apung
~ harbors = pelabuhan
~ lumps = gumpalan
~ dissolve = larut
~ precisely = tepat, justru
~ incorporated = mencampurkan
~ eroded = mengikis
~ negligent = ceroboh
~ interpretation = penafsiran
~ penetrates = merembes masuk
~ endures = bertahan
? ide | What is the main topic of the passage?
@ 1,2,6
= Why Roman concrete has lasted so long
- Why the Romans did not build with steel
- How the Pantheon was used by the Romans
- How volcanoes are formed near Naples
! Bacaan menjelaskan ketahanan beton Romawi.
? simpul | What is said about modern concrete?
@ 1
= It often does not last very long.
- It cannot be used for a dome.
- It is lighter than Roman concrete.
- It contains no steel inside.
! Sering bermasalah sesudah lima puluh tahun.
? hubung | Why did the builders use pumice near the top?
@ 3
= It made the dome lighter there.
- It let the sun shine through.
- It was cheaper than broken brick.
- It kept the rain out of the building.
! Batu apung penuh udara sehingga ringan.
? rinci | What did the Romans mix with burned limestone?
@ 5
= Volcanic ash
- Sea water
- Steel dust
- White crystals
! Abu gunung berapi di dekat Napoli.
? simpul | What is surprising about the Roman harbor walls?
@ 6
= Sea water has improved them.
- They were built without any stone.
- They have been moved by the sea.
- They are older than the volcanoes.
! Laut justru membuatnya lebih kuat.
? rujuk | The word "these" in the phrase "these were taken for signs" in the passage refers to
@ 7
= the white lumps
- the harbors
- the engineers
- the gaps
! Gumpalan putih dikira tanda kecerobohan.
? kata | The word "negligent" in the passage is closest in meaning to
@ 7
= careless
- unskilled
- hurried
- unfinished
! "Negligent work" berarti pekerjaan yang ceroboh.
? hubung | According to the engineers, how is a crack closed?
@ 8
= Lime from the lumps fills it.
- Steel inside the wall expands.
- Workers put new ash into it.
- The weight above presses it together.
! Kapur larut lalu mengisi retakannya.
? kata | The word "endures" in the passage is closest in meaning to
@ 10
= lasts
- costs
- rises
- weighs
! "Endures ten times as long" berarti bertahan sepuluh kali lebih lama.
? hubung | How do steel rods shorten the life of modern concrete?
@ 13
= They rust and expand when they become wet.
- They make the concrete harden too slowly.
- They prevent the beams from bending at all.
- They are eaten away by living bacteria.
! Ketika terkena air, batang baja "rust, swell, and split the material from within".
`);
  R.set(`
# Antariksa | Visitors with Long Hair
> In 1456 church bells were rung throughout Europe against a comet, for such objects appeared without warning, hung over the houses with a tail like a sword, and were blamed for wars and epidemics.|Pada 1456 lonceng gereja dibunyikan di seluruh Eropa untuk melawan komet, sebab benda seperti itu muncul tanpa peringatan, menggantung di atas rumah-rumah dengan ekor seperti pedang, dan disalahkan atas perang dan wabah.
+ The very word is derived from the Greek for "long-haired."|Katanya sendiri berasal dari kata Yunani untuk "berambut panjang".
> The man who eliminated the fear was Edmond Halley, who had persuaded his friend Newton to publish the laws of motion, and had paid the printer himself.|Orang yang menghilangkan rasa takut itu adalah Edmond Halley, yang membujuk temannya, Newton, untuk menerbitkan hukum gerak, dan membayar sendiri pencetaknya.
+ With these laws he calculated the paths of twenty-four comets, and he observed that those of 1531, 1607, and 1682 were almost identical; it was one comet, he concluded, and it would return at the end of 1758.|Dengan hukum-hukum ini ia menghitung lintasan dua puluh empat komet, dan ia memperhatikan bahwa lintasan tahun 1531, 1607, dan 1682 hampir sama persis; itu satu komet, simpulnya, dan komet itu akan kembali pada akhir 1758.
+ Halley knew that he would not survive to see it, but on Christmas night of that year a farmer in Saxony located it in his telescope.|Halley tahu ia tidak akan hidup untuk melihatnya, tetapi pada malam Natal tahun itu seorang petani di Saxony menemukannya lewat teleskop.
> A comet is a dirty snowball a few kilometers across, a remnant of the time when the planets were formed.|Komet adalah bola salju kotor selebar beberapa kilometer, sisa dari masa planet-planet dibentuk.
+ Far from the sun it is dark and frozen; as it approaches, the ice is converted into gas and carries dust with it, and since light and wind from the sun blow both away, a comet that is departing flies with its tail in front, like a girl walking with the wind behind her.|Jauh dari matahari ia gelap dan beku; ketika mendekat, esnya berubah menjadi gas dan membawa debu, dan karena cahaya dan angin dari matahari meniup keduanya menjauh, komet yang sedang pergi terbang dengan ekor di depan, seperti gadis yang berjalan dengan angin di belakangnya.
> Mark Twain was born in 1835, when Halley's comet stood in the sky.|Mark Twain lahir pada tahun 1835, saat komet Halley ada di langit.
+ "It is coming again," he said in 1909, "and I expect to go out with it," and he died the next April, one day after it had passed nearest to the sun.|"Komet itu datang lagi," katanya pada 1909, "dan saya berharap pergi bersamanya," dan ia meninggal bulan April berikutnya, sehari setelah komet itu melewati titik terdekat dengan matahari.
> The latest visits have been paid in the opposite direction.|Kunjungan terakhir justru dilakukan ke arah sebaliknya.
+ When Halley's comet returned in 1986, a small fleet of spacecraft went out to meet it, and one of them, passing within six hundred kilometers, showed a body shaped like a potato and blacker than coal.|Ketika komet Halley kembali pada 1986, sekelompok kecil wahana antariksa pergi menyambutnya, dan salah satunya, yang lewat dalam jarak enam ratus kilometer, memperlihatkan benda berbentuk seperti kentang dan lebih hitam daripada batu bara.
+ In 2014 a European craft went into orbit around another comet, landed an instrument on its surface, and detected glycine, one of the substances of which living things are made.|Pada 2014 sebuah wahana Eropa mengorbit komet lain, mendaratkan alat di permukaannya, dan mendeteksi glisin, salah satu zat pembentuk makhluk hidup.
+ Some scientists accordingly suspect that the bodies once dreaded as messengers of death may have delivered to the young Earth part of the material from which life arose; Halley itself is expected again in the summer of 2061.|Karena itu sebagian ilmuwan menduga bahwa benda yang dulu ditakuti sebagai pembawa pesan kematian mungkin mengantarkan ke Bumi muda sebagian bahan asal kehidupan; Halley sendiri diperkirakan datang lagi pada musim panas 2061.
~ sword = pedang
~ blamed = disalahkan
~ persuaded = membujuk
~ paths = lintasan
~ frozen = beku
~ detected = mendeteksi
~ epidemics = wabah
~ derived = berasal
~ eliminated = menghilangkan
~ remnant = sisa
~ converted = diubah
~ identical = sama persis
? ide | What does the passage mainly discuss?
@ 1,4,6
= What comets are and how they were understood
- Why church bells were rung in the Middle Ages
- How Mark Twain became interested in the stars
- How Newton discovered the laws of motion
! Bacaan membahas komet, dari ketakutan sampai pemahaman.
? simpul | Why were church bells rung in 1456?
@ 1
= People were afraid of the comet.
- People wished to welcome the comet.
- A long war had come to an end.
- A new church had just been opened.
! Komet dianggap pembawa perang dan penyakit.
? rinci | What did Halley do for Newton?
@ 3
= He helped to have his work published.
- He corrected a mistake in his laws.
- He lent him a powerful telescope.
- He taught him about the paths of comets.
! Ia membujuk Newton dan membayar percetakannya.
? hubung | What made Halley think that he was dealing with one comet?
@ 4
= Three paths were nearly the same.
- Three comets had different colors.
- Newton had seen it before.
- A farmer had told him about it.
! Lintasan 1531, 1607, dan 1682 hampir sama.
? rujuk | The word "those" in the phrase "those of 1531" in the passage refers to
@ 4
= the paths
- the laws
- the years
- the friends
! Lintasan komet tahun-tahun itu.
? kata | The word "persuaded" in the passage is closest in meaning to
@ 3
= convinced
- forbidden
- helped
- paid
! "Persuaded" berarti membujuk sampai mau.
? hubung | What gives a comet its tail?
@ 7
= The sun drives gas and dust away from it.
- Its speed becomes greater near the planets.
- Pieces of ice are pulled off by the Earth.
- The wind of the Earth moves the snow.
! Cahaya dan angin matahari meniup gas dan debu.
? tujuan | Why does the author mention a girl walking in the wind?
@ 7
= To make the direction of the tail clear
- To explain the origin of the word "comet"
- To describe the speed at which a comet moves
- To show that comets can be seen by children
! Seperti rambut yang tertiup ke depan.
? kata | The word "remnant" in the passage is closest in meaning to
@ 6
= remaining part
- early sign
- close copy
- sudden end
! "A remnant of the time when the planets were formed" berarti sisa dari masa itu.
? simpul | Why is the discovery of glycine considered important?
@ 12,13
= It suggests that comets may have helped life begin.
- It proves that there are living things on comets.
- It explains why the surface of a comet is so black.
- It shows that comets are dangerous to the Earth.
! Glisin adalah zat pembentuk makhluk hidup, jadi komet mungkin mengantar "part of the material from which life arose".
`);
  R.set(`
# Sastra | The Woman in White
> When Emily Dickinson died in 1886, only about ten of her poems had been published, all without her name, but then her sister opened a drawer.|Ketika Emily Dickinson meninggal pada 1886, hanya sekitar sepuluh puisinya yang pernah terbit, semuanya tanpa namanya, tetapi kemudian saudara perempuannya membuka sebuah laci.
+ In it lay nearly eighteen hundred, many of them sewn together by hand into miniature books.|Di dalamnya ada hampir seribu delapan ratus sajak, banyak yang dijahit tangan menjadi buku-buku kecil.
> She had spent almost all her life in her father's residence in Amherst, Massachusetts, where in later years she dressed in white, conversed with visitors from behind a half-open door, and lowered cakes in a basket from her window to the children of the street.|Ia menghabiskan hampir seluruh hidupnya di rumah ayahnya di Amherst, Massachusetts, tempat pada tahun-tahun terakhirnya ia berpakaian putih, mengobrol dengan tamu dari balik pintu yang setengah terbuka, dan menurunkan kue dalam keranjang dari jendelanya untuk anak-anak di jalan.
+ The town called her the Myth.|Kota itu menjulukinya Sang Mitos.
> She was not isolated from the world, however.|Namun ia tidak terputus dari dunia.
+ In fact she composed more than a thousand letters, read the newspaper daily, and was regarded as the best baker of bread in the county, and lines of poems have been discovered on the backs of recipes and shopping lists.|Bahkan ia menulis lebih dari seribu surat, membaca koran setiap hari, dan dianggap pembuat roti terbaik di daerah itu, dan baris-baris puisi ditemukan di balik resep dan daftar belanja.
> In 1862 she submitted four poems to a critic, Thomas Higginson, and inquired whether they "breathed."|Pada tahun 1862 ia mengirim empat sajak kepada seorang kritikus, Thomas Higginson, dan bertanya apakah sajak itu "bernapas".
+ He was kind and perplexed, for her rhymes were not quite rhymes, dashes stood where commas should have been, and any noun might be given a capital letter, and he advised her to wait before publishing.|Ia ramah dan bingung, sebab rimanya bukan betul-betul rima, tanda hubung berdiri di tempat koma seharusnya, dan kata benda apa saja bisa diberi huruf besar, dan ia menyarankan agar Dickinson menunggu sebelum menerbitkan.
> The first editors, among them Higginson himself, corrected these "mistakes," and the book of 1890 sold out repeatedly.|Para editor pertama, termasuk Higginson sendiri, memperbaiki "kesalahan" itu, dan buku tahun 1890 itu habis terjual berkali-kali.
+ Not until 1955 could readers see what she had actually written, but by then poetry had caught up with her, and the dashes resembled breath.|Baru pada 1955 pembaca bisa melihat apa yang sebenarnya ia tulis, tetapi saat itu dunia puisi sudah menyusulnya, dan tanda hubungnya terasa seperti napas.
> What she had really written is less easily decided than it sounds.|Apa yang sebenarnya ia tulis tidak semudah kedengarannya untuk ditentukan.
+ In many of the manuscripts small crosses beside a word lead to a list of alternatives at the foot of the page, and she seldom indicated which of them she preferred, so that an editor who prints a single version makes a choice that the poet herself had declined to make.|Di banyak naskahnya, tanda silang kecil di samping sebuah kata mengarah ke daftar kata pilihan di kaki halaman, dan ia jarang menunjukkan mana yang ia sukai, sehingga penyunting yang mencetak satu versi saja membuat pilihan yang tidak mau dibuat sang penyair sendiri.
+ A quarrel within the family made matters worse, for the papers were divided between two households and later between two universities.|Pertengkaran di dalam keluarga memperburuk keadaan, sebab kertas-kertasnya terbagi di antara dua rumah tangga dan kemudian di antara dua universitas.
+ Images of nearly all of them can now be consulted on the Internet, and some scholars maintain that only there, in her own slanting hand, can the poems properly be read.|Gambar hampir semuanya kini bisa dilihat di Internet, dan sebagian ahli berpendapat bahwa hanya di sana, dalam tulisan tangannya yang miring, puisi itu bisa dibaca dengan benar.
~ drawer = laci
~ sewn = dijahit
~ basket = keranjang
~ recipes = resep
~ alternatives = pilihan lain
~ declined = tidak mau, menolak
~ miniature = mungil
~ residence = rumah
~ isolated = terasing
~ submitted = mengirimkan
~ inquired = bertanya
~ perplexed = bingung
? ide | What is the passage mainly about?
@ 1,2,10
= A poet whose work became known after her death
- A critic who helped young writers to publish
- A town that was famous for its bread and cakes
- A family that collected rare books of poetry
! Bacaan membahas Emily Dickinson.
? simpul | What can be inferred about Dickinson's sister?
@ 1,2
= She was surprised by what she found.
- She had written some of the poems.
- She had sewn the little books herself.
- She did not like the poems at all.
! Hanya sepuluh yang pernah dicetak; di laci ada 1.800.
? tujuan | Why does the author mention the cakes in the basket?
@ 3,4
= To give an example of her unusual habits
- To show that she earned money by baking
- To explain why children were afraid of her
- To suggest that she ate very little
! Contoh kebiasaannya yang tidak biasa.
? kata | The word "isolated" in the passage is closest in meaning to
@ 5
= separated
- hurt
- tired
- protected
! "Isolated from the world" berarti terasing dari dunia.
? simpul | What do the backs of the recipes show?
@ 6
= She wrote whenever an idea came to her.
- She could not afford to buy any paper.
- She wrote mostly about food and cooking.
- She wanted to hide her poems from others.
! Ia menulis di kertas apa pun yang ada di dekatnya.
? rujuk | The word "they" in the passage refers to
@ 7
= the poems
- the letters
- the critics
- the newspapers
! Ia bertanya apakah keempat sajaknya "bernapas".
? hubung | Why was Higginson unsure what to think of the poems?
@ 8
= The poems did not follow the usual rules.
- The poems were written in white ink.
- The poet had not told him her name.
- The poet had asked for a lot of money.
! Rima, tanda baca, dan huruf besarnya tidak biasa.
? kata | The word "perplexed" in the passage is closest in meaning to
@ 8
= confused
- delighted
- offended
- impatient
! "Perplexed" berarti bingung.
? simpul | What does the author mean by "poetry had caught up with her"?
@ 10
= Later taste accepted her way of writing.
- Later poets copied her poems by hand.
- Later readers learned about her death.
- Later critics wrote more quickly than she did.
! Cara menulisnya mendahului zamannya.
? letak | Where in the passage does the author explain the difficulty of choosing one correct version of a poem?
@ 12
= 12
- 2
- 5
- 6
! Penyair itu mencatat beberapa pilihan kata dan "seldom indicated which of them she preferred".
`);
  R.set(`
# Biologi | The Web Under the Trees
> A walker in a forest observes the trees and, after rain, a few mushrooms, but the mushroom is only the fruit; the body of the fungus is concealed below, in threads finer than hair, and a single handful of soil may contain several kilometers of them.|Orang yang berjalan di hutan melihat pohon-pohon dan, setelah hujan, beberapa jamur, tetapi payung jamur itu hanyalah buahnya; tubuh jamurnya tersembunyi di bawah, berupa benang yang lebih halus daripada rambut, dan segenggam tanah saja bisa berisi beberapa kilometer benang itu.
> Many of these threads penetrate the roots of trees, and there a trade takes place.|Banyak benang ini tumbuh ke dalam akar pohon, dan di situ terjadi perdagangan.
+ The tree pays in sugar, up to a fifth of all that it manufactures, while the fungus supplies water and phosphorus, which it can extract from cracks too small for any root.|Pohon membayar dengan gula, sampai seperlima dari semua yang dibuatnya, sedangkan jamur memasok air dan fosfor, yang bisa diambilnya dari celah yang terlalu sempit bagi akar mana pun.
+ The bargain is more than four hundred million years old; without it plants might never have left the water.|Kesepakatan ini berumur lebih dari empat ratus juta tahun; tanpanya tumbuhan mungkin tidak pernah meninggalkan air.
> In 1997 Suzanne Simard, a Canadian who came from a family of loggers, reported something more.|Pada tahun 1997 Suzanne Simard, orang Kanada dari keluarga penebang kayu, melaporkan sesuatu yang lebih jauh.
+ She had placed bags over young birches and firs and had supplied each with a different kind of marked carbon.|Ia menyungkup pohon birch dan cemara muda dengan kantong dan memberi masing-masing karbon bertanda yang berbeda.
+ After several days she detected carbon from the birch in the fir; the more the fir stood in the shade, the more it had received.|Sesudah beberapa hari ia menemukan karbon dari birch di dalam cemara; makin teduh tempat cemara itu, makin banyak yang diterimanya.
> Newspapers wrote of a "wood wide web" in which mother trees nourish their children and warn their neighbors.|Koran menulis tentang "jaringan hutan" tempat pohon induk memberi makan anaknya dan memperingatkan tetangganya.
+ Here many botanists recommend patience, for although it is certain that carbon moves, how much of it passes through the threads and how much through the soil, and whether it benefits the smaller tree at all, has been measured in only a few forests.|Di sini banyak ahli botani menganjurkan kesabaran, sebab meskipun pasti bahwa karbon berpindah, berapa banyak yang lewat benang jamur dan berapa banyak yang lewat tanah, dan apakah itu menguntungkan pohon yang lebih kecil, baru diukur di beberapa hutan saja.
+ A beautiful story, they maintain, must be tested twice.|Cerita yang indah, kata mereka, harus diuji dua kali.
> Their caution appears to be justified.|Kehati-hatian mereka tampaknya beralasan.
+ In 2023 three researchers who had themselves spent years on the subject examined the evidence for the most popular claims and concluded that the threads had seldom been shown to connect mature trees in the field, that no study there had proved that parents favor their own seedlings, and that scientific articles increasingly cited earlier work as support for things that it had not demonstrated.|Pada 2023 tiga peneliti yang bertahun-tahun mendalami bidang ini memeriksa bukti untuk pernyataan yang paling populer dan menyimpulkan bahwa benang itu jarang terbukti menghubungkan pohon dewasa di lapangan, bahwa tidak ada penelitian di sana yang membuktikan induk mengutamakan bibitnya sendiri, dan bahwa artikel ilmiah makin sering mengutip karya terdahulu untuk mendukung hal yang tidak dibuktikan karya itu.
+ None of this diminishes the importance of the fungi.|Semua ini tidak mengurangi pentingnya jamur.
+ Foresters who clear a slope completely often find that young trees refuse to grow there until the underground partners have returned, whatever the older trees may or may not have been saying to one another.|Para ahli kehutanan yang menebang habis satu lereng sering mendapati bahwa pohon muda tidak mau tumbuh di sana sampai mitra bawah tanahnya kembali, apa pun yang mungkin atau tidak mungkin dibicarakan pohon-pohon tua satu sama lain.
~ mushrooms = jamur
~ handful = segenggam
~ trade = perdagangan
~ patience = kesabaran
~ justified = beralasan
~ seedlings = bibit
~ concealed = tersembunyi
~ penetrate = menembus
~ extract = mengambil
~ detected = menemukan
~ nourish = memberi makan
~ benefits = menguntungkan
? ide | What does the passage mainly discuss?
@ 2,5,9
= The connection between trees and fungi
- The best mushrooms to collect in a forest
- The work of loggers in the west of Canada
- The first plants that grew under the water
! Bacaan membahas hubungan pohon dan jamur di bawah tanah.
? simpul | Why does the author call the mushroom "only the fruit"?
@ 1
= Most of the fungus cannot be seen.
- Most mushrooms can be eaten raw.
- Mushrooms grow on the branches of trees.
- Mushrooms appear only once in many years.
! Tubuh jamurnya ada di dalam tanah.
? rujuk | The word "them" in the phrase "several kilometers of them" in the passage refers to
@ 1
= threads
- trees
- roots
- mushrooms
! Benang jamurnya.
? rinci | What does a tree give to the fungus?
@ 3
= Sugar
- Water
- Shade
- Phosphorus
! "The tree pays in sugar."
? hubung | Why can the fungus reach things that a root cannot?
@ 1,3
= It is much thinner.
- It is much stronger.
- It lives much longer.
- It grows only at night.
! Benangnya bisa masuk ke celah yang sangat kecil.
? kata | The word "bargain" in the passage is closest in meaning to
@ 4
= agreement
- low price
- forest
- discovery
! "Bargain" di sini berarti kesepakatan.
? rinci | What did Simard discover?
@ 7
= Carbon had passed from one kind of tree to another.
- Birches grow faster when they are covered by bags.
- Firs do not need any light in order to make sugar.
- Loggers had damaged the roots of the young trees.
! Karbon dari birch ditemukan di cemara.
? simpul | What is the attitude of many botanists toward the newspaper stories?
@ 9,10
= They are cautious about them.
- They are completely against them.
- They are proud of having written them.
- They are not aware of them.
! Mereka meminta kesabaran dan pengujian ulang.
? kata | The word "extract" in the passage is closest in meaning to
@ 3
= take out
- keep away
- look for
- carry back
! "Extract from cracks" berarti mengambil dari celah.
? kata | The word "diminishes" in the passage is closest in meaning to
@ 13
= reduces
- explains
- supports
- repeats
! Bukti yang lemah tentang "percakapan" pohon tidak mengurangi pentingnya jamur.
`);
  R.set(`
# Sejarah ilmu | A Dish by the Window
> In September 1928 Alexander Fleming returned to his untidy laboratory in London after a holiday.|Pada September 1928 Alexander Fleming kembali ke laboratoriumnya yang berantakan di London sesudah berlibur.
+ Glass dishes in which he had been cultivating bacteria stood in a pile, and on one of them was a spot of mold.|Cawan kaca tempat ia membiakkan bakteri bertumpuk, dan di salah satunya ada bercak kapang.
+ He was about to discard it when he observed that around the mold the bacteria had disappeared.|Ia baru saja mau membuangnya ketika ia memperhatikan bahwa di sekitar kapang itu bakterinya lenyap.
+ "That's funny," he remarked.|"Aneh," katanya.
> He named the unidentified substance penicillin, and he demonstrated that it destroyed many dangerous germs but did no injury to living cells.|Ia menamai zat yang tidak dikenal itu penisilin, dan menunjukkan bahwa zat itu membunuh banyak kuman berbahaya tetapi tidak merusak sel hidup.
+ He was unable to purify it, however, or to preserve it for long, and after a few years he turned to other work.|Namun ia tidak bisa memurnikannya atau menyimpannya lama, dan sesudah beberapa tahun ia beralih ke pekerjaan lain.
> Ten years later Howard Florey and Ernst Chain, in Oxford, read his paper.|Sepuluh tahun kemudian Howard Florey dan Ernst Chain, di Oxford, membaca makalahnya.
+ War had begun, and they had virtually no money; their assistant Norman Heatley cultivated the mold in hospital bedpans and milk cans.|Perang sudah mulai, dan mereka hampir tidak punya uang; pembantunya, Norman Heatley, membiakkan kapang itu di pispot rumah sakit dan kaleng susu.
+ Their first patient, in February 1941, was a policeman named Albert Alexander, whose fever fell within a day; but the drug was so scarce that they had to recover it from his urine, and on the fifth day it was exhausted.|Pasien pertama mereka, pada Februari 1941, adalah polisi bernama Albert Alexander, yang demamnya turun dalam sehari; tetapi obatnya begitu langka sehingga mereka harus mengambilnya kembali dari air seninya, dan pada hari kelima obat itu habis.
+ He died a month later.|Ia meninggal sebulan kemudian.
> Florey transported the mold to America, where a superior variety was found on a melon in a market in Peoria, Illinois.|Florey membawa kapang itu ke Amerika, tempat jenis yang lebih baik ditemukan pada melon di pasar Peoria, Illinois.
+ By the summer of 1944 there was a sufficient supply for every wounded soldier of the Allies.|Menjelang musim panas 1944 obatnya cukup untuk setiap tentara Sekutu yang terluka.
> When Fleming received the Nobel Prize with Florey and Chain, he issued a warning that whoever takes too little teaches the germs to resist.|Saat Fleming menerima Hadiah Nobel bersama Florey dan Chain, ia memberi peringatan bahwa siapa yang minum terlalu sedikit mengajari kumannya untuk melawan.
> The warning was justified sooner than anyone had expected.|Peringatan itu terbukti lebih cepat daripada yang diduga siapa pun.
+ Bacteria multiply so rapidly that a few individuals which happen to survive a treatment can replace an entire population within days, and by the end of the 1940s some hospitals already reported that more than half of the infections of one common kind no longer responded to the drug.|Bakteri berkembang biak begitu cepat sehingga beberapa yang kebetulan selamat dari pengobatan bisa menggantikan seluruh populasi dalam hitungan hari, dan pada akhir 1940-an beberapa rumah sakit sudah melaporkan bahwa lebih dari separuh infeksi jenis tertentu yang umum tidak lagi mempan diobati.
+ New antibiotics restored the advantage for several decades, but few have been introduced since the 1980s.|Antibiotik baru memulihkan keunggulan itu selama beberapa puluh tahun, tetapi sejak 1980-an hanya sedikit yang diperkenalkan.
+ The reason is partly economic, for a medicine that is taken for a week, and that doctors are urged to prescribe as rarely as possible, earns far less than one that a patient must swallow every day for the rest of his life.|Alasannya sebagian ekonomis, sebab obat yang diminum selama seminggu, dan yang dianjurkan agar sesedikit mungkin diresepkan dokter, menghasilkan jauh lebih sedikit uang daripada obat yang harus ditelan pasien setiap hari seumur hidup.
~ untidy = berantakan
~ mold = kapang
~ germs = kuman
~ fever = demam
~ wounded = terluka
~ prescribe = meresepkan
~ cultivating = membiakkan
~ discard = membuang
~ demonstrated = membuktikan
~ purify = memurnikan
~ scarce = langka
~ exhausted = habis
? ide | What is the main topic of the passage?
@ 5,7,12
= How a great medicine was found and developed
- How doctors treated wounded soldiers in 1914
- How the Nobel Prize was given for the first time
- How a laboratory in London was kept clean
! Bacaan membahas penemuan dan pengembangan penisilin.
? simpul | Why did Fleming keep the dish?
@ 3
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
! "One of them" adalah salah satu cawan kaca yang bertumpuk.
? hubung | Why did Fleming give up his work on penicillin?
@ 6
= He could not produce it in a useful form.
- He found that it was harmful to living cells.
- He had been asked to work in Oxford instead.
- He did not think that germs were dangerous.
! Tidak bisa dimurnikan atau disimpan lama.
? hubung | Why did the policeman die?
@ 9,10
= There was not enough of the drug.
- The drug had made his fever rise.
- The doctors had chosen the wrong mold.
- He had refused to take any more of it.
! Pada hari kelima obatnya habis.
? kata | The word "discard" in the passage is closest in meaning to
@ 3
= throw away
- write about
- cover up
- clean out
! "Was about to discard it" berarti baru saja mau membuangnya.
? rinci | Where was a better kind of mold found?
@ 11
= On a piece of fruit
- In a hospital in Oxford
- On a wounded soldier
- In an old milk can
! Pada melon di pasar Peoria.
? simpul | What did Fleming warn against?
@ 13
= Using too small an amount of the drug
- Giving the drug to people without fever
- Sending the drug to other countries
- Growing the mold in dirty rooms
! Dosis kurang membuat kumannya kebal.
? kata | The word "scarce" in the passage is closest in meaning to
@ 9
= hard to obtain
- hard to swallow
- quite costly
- very strong
! "The drug was so scarce": obatnya sangat sedikit sampai harus diambil kembali dari air seni.
? hubung | Why have few new antibiotics been introduced since the 1980s?
@ 16,17
= They bring little profit to their makers.
- The old ones still cure every infection.
- Patients refuse to take them for a week.
- Bacteria have become slower to multiply.
! "The reason is partly economic": obat yang jarang dipakai menghasilkan sedikit uang.
`);
  R.set(`
# Ilmu bumi | The Man Who Moved the Continents
> At Christmas in 1910 Alfred Wegener, a German weather scientist, was examining a friend's new atlas when he observed, as he wrote to the woman whom he later married, that the coast of Brazil fits the coast of Africa as if they had once been joined.|Pada hari Natal 1910 Alfred Wegener, ilmuwan cuaca dari Jerman, sedang mengamati atlas baru milik temannya ketika ia memperhatikan, seperti yang ditulisnya kepada perempuan yang kelak dinikahinya, bahwa pantai Brasil cocok dengan pantai Afrika seolah-olah keduanya pernah menyatu.
> Others had perceived this before him, but Wegener proceeded to accumulate proofs. The same small reptile, which could not have swum an ocean, lay in the rocks of both sides.|Orang lain sudah melihat ini sebelum dia, tetapi Wegener lalu mengumpulkan bukti. Reptil kecil yang sama, yang tidak mungkin berenang menyeberangi samudra, terdapat dalam batuan di kedua sisi.
+ Mountains that terminated abruptly at the shore of one land continued in the other.|Pegunungan yang terputus di pantai daratan yang satu berlanjut di daratan yang lain.
+ There was coal, formed from warm forests, in the ice of Spitsbergen, and there were scratches of glaciers in the heat of India.|Ada batu bara, yang terbentuk dari hutan hangat, di es Spitsbergen, dan ada goresan gletser di panasnya India.
+ It was, he said, like matching the torn pieces of a newspaper by the lines of print.|Ini, katanya, seperti mencocokkan sobekan koran menurut baris cetakannya.
> His book of 1915 was met with hostility.|Bukunya tahun 1915 disambut dengan kemarahan.
+ "If we are to believe this," said an American geologist, "we must forget everything we have learned in the last seventy years."|"Kalau kita harus percaya ini," kata seorang geolog Amerika, "kita harus melupakan semua yang kita pelajari dalam tujuh puluh tahun terakhir."
+ The critics possessed one legitimate argument, which was that Wegener could not specify what force was strong enough to propel a continent.|Para pengkritik punya satu alasan yang sah, yaitu bahwa Wegener tidak bisa menyebutkan gaya apa yang cukup kuat untuk mendorong sebuah benua.
> In November 1930, when he had just turned fifty, he set out by dog sled from a station in the middle of Greenland, to which he had transported supplies, and never reached the coast.|Pada November 1930, ketika baru berusia lima puluh tahun, ia berangkat dengan kereta anjing dari sebuah pos di tengah Greenland, tempat ia mengantarkan perbekalan, dan tidak pernah sampai ke pantai.
> The missing force was discovered on the floor of the sea, where in the 1960s ships established that new rock rises along a crack in the middle of the Atlantic and spreads to both sides, about as fast as a fingernail grows.|Gaya yang hilang itu ditemukan di dasar laut, tempat kapal-kapal pada tahun 1960-an memastikan bahwa batuan baru naik di sepanjang retakan di tengah Atlantik dan menyebar ke kedua sisi, kira-kira secepat kuku tumbuh.
+ Europe and America are farther apart this evening than they were this morning.|Eropa dan Amerika lebih berjauhan malam ini daripada tadi pagi.
> The person who first saw that crack had also met with disbelief.|Orang yang pertama melihat celah itu juga tidak dipercaya.
+ Marie Tharp, who was not permitted to sail on the research ships because she was a woman, turned thousands of their measurements into drawings of the ocean floor, and in 1952 she noticed a deep valley running along the top of the underwater mountains; her partner, Bruce Heezen, dismissed the observation as "girl talk."|Marie Tharp, yang tidak boleh ikut berlayar dengan kapal penelitian karena ia perempuan, mengubah ribuan hasil pengukuran kapal itu menjadi gambar dasar laut, dan pada 1952 ia melihat lembah dalam yang membentang di puncak pegunungan bawah laut; rekannya, Bruce Heezen, menepis pengamatan itu sebagai "obrolan perempuan".
+ He was convinced only when a map of earthquakes, prepared in the same room for another purpose, showed that they occurred in exactly the same line.|Ia baru yakin ketika peta gempa, yang disiapkan di ruangan yang sama untuk keperluan lain, menunjukkan bahwa gempa terjadi tepat di garis yang sama.
+ The slow motion that Wegener had imagined is now measured by satellites from day to day, and it accounts not only for the shape of the continents but for nearly all the great earthquakes, volcanoes, and mountain chains of the world.|Gerak lambat yang dibayangkan Wegener kini diukur satelit dari hari ke hari, dan gerak itu menjelaskan bukan hanya bentuk benua, tetapi juga hampir semua gempa besar, gunung api, dan rangkaian pegunungan di dunia.
~ atlas = atlas
~ coast = pantai
~ scratches = goresan
~ argument = alasan
~ convinced = yakin
~ occurred = terjadi
~ accumulate = mengumpulkan
~ terminated = berakhir
~ abruptly = tiba-tiba
~ hostility = permusuhan
~ legitimate = sah
~ propel = mendorong
? ide | What does the passage mainly discuss?
@ 1,6,10
= A theory that was accepted only much later
- A journey that led to the middle of Greenland
- A map that contained a number of mistakes
- A newspaper that was read by many scientists
! Bacaan membahas gagasan Wegener tentang benua yang bergerak.
? simpul | How was Wegener different from others who had noticed the coasts?
@ 2
= He looked for evidence.
- He made better maps.
- He was the first to publish an atlas.
- He traveled to Brazil and Africa.
! Ia mengumpulkan bukti.
? hubung | Why was the small reptile important?
@ 2
= It could not have crossed the sea by itself.
- It was the first animal that lived in Africa.
- It could live in warm and in cold countries.
- It was still alive on both of the continents.
! Reptil yang sama ada di kedua sisi samudra.
? kecuali | All of the following are mentioned as evidence EXCEPT
@ 2,3,4
= similar languages
- fossils of an animal
- lines of mountains
- traces of ice
! Bahasa tidak disebut.
? tujuan | Why does the author mention a torn newspaper?
@ 5
= To explain how the pieces of evidence fit together
- To show where Wegener's theory was first printed
- To describe the condition of Wegener's old atlas
- To suggest that the critics had destroyed his work
! Potongan yang cocok menurut baris cetakannya.
? hubung | What was the weak point of Wegener's theory?
@ 8
= It did not explain the cause of the movement.
- It was based on animals that nobody had seen.
- It had been known for more than seventy years.
- It was written in a language few could read.
! Ia tidak bisa menyebut gaya pendorongnya.
? kata | The word "hostility" in the passage is closest in meaning to
@ 6
= strong opposition
- great surprise
- careful study
- little interest
! "Was met with hostility" berarti disambut dengan permusuhan.
? rinci | What did ships discover in the 1960s?
@ 10
= New rock is formed under the ocean.
- The Atlantic is becoming less deep.
- Fingernails and rocks are similar.
- Greenland was once a warm forest.
! Batuan baru naik di tengah Atlantik.
? kata | The word "abruptly" in the passage is closest in meaning to
@ 3
= suddenly
- gently
- partly
- finally
! "Terminated abruptly at the shore" berarti berakhir mendadak di pantai.
? hubung | What finally convinced Bruce Heezen that Tharp was right?
@ 14
= The position of earthquakes on a map
- A letter that Wegener had written
- A picture taken from a satellite
- A voyage to the middle of the Atlantic
! "A map of earthquakes ... showed that they occurred in exactly the same line."
`);
})();
