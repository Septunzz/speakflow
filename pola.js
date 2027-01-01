/* Materi Structure per pola: aturan, cara mengenali, contoh dengan artinya, pasangan yang sering tertukar, batas aturan, dan soal pendek.
   Dibuat oleh pola/gabung.js dari berkas di folder pola. Ubah berkas di sana, bukan di sini.
   =materi, #id|judul, r rumus, a aturan, k cara mengenali, c contoh|arti, b pembanding|penjelasan, x batas aturan, t soal|benar|salah|penjelasan. i istilah|arti|contoh */
const POLA = (() => {
  "use strict";
  const files = ["aposisi","ar","banding","bd","benda","gt","hb","inversi","jl","jm","kt","lb","paralel","partisip","pl","pr","s01","s02","s03","s04","s05","s06","s07","s08","s09","s10","s11","s12","s13","s14","s15","s16","s17","s18","s19","s20","s21","s22","s23","s24","s25","s26","s27","s28","s29","s30","sambung","sifat","subjek","susun","sv","ti","toing","ur","vb","verb"];
  const topics = {}, pola = {}, istilah = [];
  let topic = null, p = null;
  String.raw`i: Subject (subjek)|Yang dibicarakan dalam kalimat: siapa atau apa.|**The river** is wide.
i: Predicate (predikat)|Bagian klausa yang menyatakan tindakan atau keadaan subjek. Pada *The river flows to the sea*, predikat lengkapnya *flows to the sea*.|The river **flows** to the sea.
i: Object (objek)|Yang dikenai tindakan. Letaknya sesudah verb atau preposisi.|Bees make **honey**.
i: Phrase (frasa)|Beberapa kata yang menjadi satu kesatuan, tetapi belum punya subjek dan predikat.|**in the old house**
i: Clause (klausa)|Satuan dengan predikat. Pada klausa non-finite, subjek bisa tersirat.|**the bell rings**
i: Main clause (kalimat utama)|Klausa yang bisa berdiri sebagai kalimat. Kalimat lengkap dapat memuat satu atau beberapa klausa utama.|**We stayed home** because it rained.
i: Subordinate clause (anak kalimat)|Klausa yang bergantung pada bagian lain. Tandanya bisa *because*, *when*, atau *that*. Dalam *I know she left*, *that* tersirat.|We stayed home **because it rained**.
i: Finite verb|Bentuk yang menandai tense atau modalitas pada kelompok verb. Dalam *has been measured*, hanya *has* yang finite. Ubah waktunya menjadi *had been measured*.|She **writes** letters. They **were** late.
i: Non-finite verb|Bentuk tanpa penanda tense sendiri. Termasuk infinitif dengan atau tanpa *to*, bentuk *-ing*, dan V3. Dalam *can write*, *can* finite dan *write* non-finite.|**to write**, **writing**, **written**
i: V1, V2, V3|V1 bentuk dasar, V2 bentuk lampau, V3 past participle. V2 dan V3 bisa tampak sama. Bandingkan *they built*, *they have built*, dan *bridges built in May*.|**write**, **wrote**, **written**
i: Infinitive|V1 dengan *to* atau tanpa *to*. Dengan *to* sesudah *decide*, *want*, *plan*. Tanpa *to* sesudah *can*, *let*, *make*.|They decided **to leave**. Let them **leave**.
i: Gerund|Bentuk *-ing* yang dipakai sebagai kata benda: bisa menjadi subjek, objek, atau sesudah preposisi.|**Swimming** is healthy. He left without **speaking**.
i: Present participle|Bentuk *-ing* yang menjelaskan benda, atau dipakai sesudah *be* untuk yang sedang berlangsung.|the **sleeping** child, the child is **sleeping**
i: Past participle|V3 yang menjelaskan benda yang dikenai, atau dipakai sesudah *have* dan *be*.|a **broken** window, the window was **broken**
i: Auxiliary (kata bantu)|Kata di depan verb utama: *be*, *have*, *do*.|The work **has** ended. **Did** they come?
i: Modal|Kata bantu *can*, *could*, *will*, *would*, *may*, *might*, *must*, *should*. Sesudahnya selalu V1.|Cats **can** see at night.
i: Active (aktif)|Subjeknya melakukan tindakan.|The storm **destroyed** the bridge.
i: Passive (pasif)|Subjeknya dikenai tindakan: *be* + V3.|The bridge **was destroyed** by the storm.
i: Transitive verb|Verb yang butuh objek.|They **built** a dam.
i: Intransitive verb|Verb yang tidak memakai objek, jadi tidak bisa dipasifkan.|The sun **rises**. Accidents **happen**.
i: Noun (kata benda)|Nama orang, benda, tempat, atau gagasan.|**teacher**, **river**, **freedom**
i: Countable, uncountable|Countable bisa dihitung satu per satu, uncountable tidak.|three **chairs**, some **water**
i: Adjective (kata sifat)|Menjelaskan kata benda. Letaknya di depan benda atau sesudah *be*.|a **quiet** street, the street is **quiet**
i: Adverb (kata keterangan)|Menjelaskan verb, kata sifat, atau keterangan lain. Banyak yang berakhiran *-ly*.|It moves **slowly**. It is **extremely** cold.
i: Pronoun (kata ganti)|Menggantikan kata benda yang sudah disebut.|The birds left because **they** were cold.
i: Preposition (preposisi)|Kata seperti *in*, *of*, *by*, *during*. Sering diikuti frasa benda atau *-ing*. Beberapa juga menerima klausa seperti *what happened* dalam *think about what happened*.|**during** the war, **by** working hard
i: Conjunction (kata sambung)|Menyambung dua bagian. *And*, *but*, *or* menyambung yang setara. *Because*, *although*, *when* mengawali anak kalimat.|**Although** it was late, they stayed.
i: Conjunctive adverb|Kata penghubung gagasan seperti *however* dan *therefore*. Tidak bisa menyambung dua kalimat hanya dengan koma.|It was late; **however**, they stayed.
i: Relative clause (anak kalimat sifat)|Anak kalimat yang menjelaskan benda di depannya, diawali *who*, *which*, *that*, *whose*, atau *where*.|the man **who repairs clocks**
i: Noun clause (anak kalimat benda)|Anak kalimat yang menempati tempat subjek atau objek.|**What he said** was true.
i: Appositive (aposisi)|Nama lain untuk benda di sebelahnya, biasanya diapit koma dan tanpa predikat.|Jakarta, **a large city**, is hot.
i: Parallel structure (bentuk sejajar)|Bagian yang disambung *and*, *or*, *but* harus sebentuk.|She likes **reading** and **painting**.
i: Inversion (susunan terbalik)|Kata bantu atau *be* berada di depan subjek.|Never **have they** seen snow.
i: Comparative, superlative|Comparative membandingkan dua hal. Superlative untuk yang paling di antara tiga atau lebih.|**taller than** his brother, **the tallest** of all
i: Agreement (kesesuaian)|Predikat dan kata ganti mengikuti jumlah bendanya.|The box **is** heavy. The boxes **are** heavy.
=subjek
tujuan: Menemukan siapa atau apa yang dibicarakan (subjek), lalu kata yang menyatakan kejadiannya (predikat), walaupun keduanya dipisahkan penjelas yang panjang.
#subjek.predikat|Predikat yang hilang
r: **subjek** + verb yang membawa waktu (*is, was, has, makes, grew*)
a: Cari predikat klausa utama. Pada *The tank can hold water*, subjeknya *the tank*, predikatnya *can hold water*. Modal *can* adalah unsur finite, sedangkan *hold* menyatakan tindakannya.
a: Dalam *has been tested*, hanya *has* yang finite. *Been* dan *tested* tetap non-finite walau ada kata bantu. Infinitif dengan atau tanpa *to* serta bentuk *-ing* juga non-finite. Cari unsur finite lain jika bentuk itu berdiri sendiri di kalimat berita.
k: Tutup bagian yang diapit koma dan bagian yang diawali *of*, *in*, *with*, atau *that*. Baca subjeknya, lalu tanyakan: "Dia kenapa?" Kalau belum ada jawabannya, yang hilang predikat.
c: The bridge, a gift from the king, **crosses** the river.|Jembatan itu, hadiah dari raja, melintasi sungai.
c: The soil in this valley **is** dark and rich.|Tanah di lembah ini gelap dan subur.
c: The engineers **have finished** the tunnel.|Para insinyur sudah menyelesaikan terowongan itu.
b: The boat **is carrying** rice.|*Is* membawa waktu, *carrying* membawa arti. Berdua menjadi predikat.
b: The boat **carrying** rice **is** old.|*Carrying rice* hanya menjelaskan perahu yang mana. Predikatnya *is*.
x: Bentuk *-ed* bisa menjadi predikat (*The king ordered a bridge*) atau penjelas (*the bridge ordered by the king*). Lihat apakah subjeknya melakukan atau dikenai.
t: The microscope, a gift from former students, ___ in the main laboratory.|stands|standing|Tutup sisipannya: *The microscope stands in the main laboratory*. *Standing* butuh *is* di depannya.
t: The roof of the old station, damaged by last year's storm, ___ repairs.|needs|to need|Intinya *The roof needs repairs*. *To need* tidak membawa waktu, jadi tidak bisa menjadi predikat.
t: The wind that blows from the desert ___ sand over the fields.|carries|which carries|*That blows from the desert* sudah menjadi anak kalimat. Subjek *the wind* masih butuh predikat: *carries*.
t: The oldest house on this street, now a small museum, ___ in 1790.|was built|built|Rumahnya dibangun, jadi *was built*. *Built* saja belum punya *be*.
#subjek.subjek|Subjek yang hilang
r: **subjek** + predikat yang sudah ada di soal
a: Kalau predikatnya sudah ada di belakang titik-titik, yang dibutuhkan hanya subjek: satu kata benda, atau kata benda dengan penjelasnya.
a: Jangan menambah kata sambung (*when*, *because*, *that*) karena kalimatnya berubah menjadi anak kalimat. Jangan pula menambah verb baru (*it is*, *there are*) karena predikatnya menjadi dua.
k: Cari kata kerja yang membawa waktu sesudah titik-titik, lalu tanyakan: "Siapa atau apa yang melakukannya?"
c: **Honey** keeps for many years.|Madu tahan bertahun-tahun.
c: In 1903, **two brothers** built the first airplane.|Pada tahun 1903, dua bersaudara membuat pesawat terbang pertama.
b: **Salt** was once used as money.|*Salt* subjek, *was used* predikat. Lengkap.
b: **Salt, which** was once used as money, is cheap today.|Dengan *which*, *was used* masuk ke anak kalimat. Karena itu harus ada predikat baru: *is*.
x: Kalimat seperti *It was Fleming who discovered penicillin* benar, karena *who* ada di sana. Tanpa *who* atau *that*, kalimatnya punya dua predikat yang tidak tersambung.
t: For centuries, ___ guided sailors across the open sea.|the stars|when the stars|Predikatnya *guided*. Yang kurang hanya subjek. *When* membuat seluruhnya menjadi anak kalimat.
t: ___ grows best in deep, sandy soil.|The carrot|The carrot which|Dengan *which*, *grows* menjadi milik anak kalimat dan predikat utamanya hilang.
t: Near the top of the mountain, ___ are replaced by small bushes.|trees|there are trees|Predikatnya sudah ada, yaitu *are replaced*. *There are* menambah predikat kedua.
#subjek.lengkap|Subjek dan predikat sama-sama hilang
r: (keterangan) + **subjek** + **predikat**
a: Kalau di luar titik-titik hanya ada keterangan atau penjelas, pilih jawaban yang berisi subjek dan predikat sekaligus.
a: Pilihan yang salah biasanya kehilangan predikat (*the platypus laying*), mengubahnya menjadi anak kalimat (*the platypus, which lays*), atau hanya berupa frasa benda (*the migration of birds*).
k: Cari kata kerja yang membawa waktu di luar titik-titik, dan jangan hitung yang ada di dalam *which*, *that*, *when*, atau *although*. Kalau tidak ada, jawabannya harus membawa subjek dan predikat.
c: Every autumn, **the leaves turn** red.|Setiap musim gugur daun-daun menjadi merah.
c: **Venus is** the hottest planet, although it is not the closest to the Sun.|Venus planet terpanas, walaupun bukan yang terdekat dengan Matahari.
b: In winter, **the lake freezes**.|Subjek *the lake*, predikat *freezes*. Lengkap.
b: In winter, **the lake, which freezes**, ...|Pembaca masih menunggu: danau itu kenapa? Predikat utamanya belum ada.
t: Every evening, just before sunset, ___ from the cave.|thousands of bats fly|thousands of bats flying|Di luar titik-titik tidak ada predikat. *Flying* belum membawa waktu.
t: ___ the longest river in Asia, although the Yellow River is better known for its floods.|The Yangtze is|The Yangtze, which is|Setelah *which*, predikat *is* menjadi milik anak kalimat. Kalimat utamanya belum punya predikat.
t: Without enough sunlight, ___ pale and thin.|the young plants become|that the young plants become|*That* mengubahnya menjadi anak kalimat, padahal kalimat utamanya belum ada.
#subjek.there|There is dan there are
r: *there* + *is, are, was, were* + benda
a: *There is* dan *there are* berarti "ada". Subjek yang sebenarnya ada di belakangnya, dan *be* mengikuti benda itu.
k: Lihat benda sesudah titik-titik. Satu atau tidak bisa dihitung: *there is*. Lebih dari satu: *there are*.
c: There **is** very little water in the well.|Ada sangat sedikit air di sumur itu.
c: There **are** three wells in the village.|Ada tiga sumur di desa itu.
b: There **are** many fish in the lake.|*Fish* di sini jamak, jadi *are*.
b: The lake **has** many fish.|*Have* dipakai kalau pemiliknya menjadi subjek: danau itu punya banyak ikan.
t: There ___ no evidence that the city was ever attacked.|is|are|*Evidence* tidak bisa dihitung, jadi *is*.
t: There ___ more than forty bridges in the city.|are|has|*Bridges* jamak, jadi *there are*. *There has* harus diikuti V3, misalnya *there has been*.
#subjek.balik|Subjek di belakang verb
r: keterangan tempat + verb + **subjek**
a: Kalau kalimat dibuka dengan keterangan tempat atau kelompok (*on the hill*, *among the gifts*), subjeknya boleh ditulis di belakang predikat.
a: Predikatnya tetap mengikuti subjek yang di belakang itu, bukan benda di dalam keterangan tempatnya.
k: Kalau kalimat dibuka preposisi dan belum ada subjeknya, baca benda sesudah titik-titik. Itulah subjeknya.
c: On the hill **stands a church**.|Di atas bukit berdiri sebuah gereja.
c: Among the guests **were two writers**.|Di antara para tamu ada dua penulis.
b: Near the gate **grow two tall trees**.|Subjeknya *two tall trees*, jadi *grow*.
b: Near the gate **grows a tall tree**.|Subjeknya *a tall tree*, jadi *grows*.
x: Ini berlaku untuk kata kerja keadaan atau gerak seperti *be*, *stand*, *lie*, *live*, *come*. Kalau ada objek, urutannya biasa: *On the hill the farmers built a church*.
t: In the middle of the square ___ a fountain built in 1750.|is|it is|Subjeknya *a fountain*, di belakang. *It* menambah subjek kedua.
t: Behind the curtain ___ two small doors.|were|was|Subjeknya *two small doors*, jamak, jadi *were*.
t: At the bottom of the lake ___ the remains of an ancient village.|lie|lies|Subjeknya *the remains*, jamak, jadi *lie*.
#subjek.it|It sebagai pengisi subjek
r: *it is* + kata sifat + *that* + kalimat, atau *it is* + kata sifat + *to* + V1
a: *It* kadang hanya mengisi tempat subjek. Isi yang sebenarnya ada di belakang, berupa *to* + V1 atau *that* + kalimat.
k: Tanyakan "apa yang butuh waktu?" atau "apa yang diperkirakan?". Kalau jawabannya ada di belakang, subjeknya *it*.
c: **It took** ten years to build the canal.|Butuh sepuluh tahun untuk membangun kanal itu.
c: **It is believed** that the coin is Roman.|Koin itu dipercaya berasal dari Romawi.
b: **It takes** an hour to reach the lake.|Lama waktunya memakai *it takes*.
b: **There is** an hour left.|*There is* menyatakan sesuatu yang ada.
t: ___ three hours to cross the desert by car.|It takes|There takes|Lama waktu memakai *it takes ... to*. *There* dipakai bersama *be*.
t: It ___ that the forest is two thousand years old.|is thought|thinks|*It* tidak bisa berpikir. Orang yang memperkirakannya, jadi pasif: *is thought*.
#subjek.klausa|Anak kalimat sebagai subjek
r: [*that, what, how, whether* + kalimat] + verb tunggal
a: Subjek tidak selalu satu benda. Anak kalimat yang dibuka *what*, *how*, *whether*, *which*, atau *that* bisa menjadi subjek, dan dihitung tunggal.
a: Anak kalimat itu sudah punya subjek dan predikat sendiri. Kalimat utamanya tetap butuh satu predikat lagi.
k: Cari batas akhir anak kalimatnya. Ganti seluruhnya dengan *this*. Kalau *This ___ ...* terasa kosong, yang hilang predikatnya.
c: **What the letter says** is a secret.|Apa isi surat itu adalah rahasia.
c: **How birds find their way** remains a puzzle.|Cara burung menemukan jalannya masih menjadi teka-teki.
b: **What she wrote** was true.|*What she wrote* satu hal, jadi *was*.
b: **The letters she wrote** were true.|Intinya *the letters*, jamak, jadi *were*.
t: How the stones were carried up the hill ___ unknown.|is|being|Ganti dengan *this*: *This is unknown*. *Being* belum membawa waktu.
t: Whether the bridge is safe ___ decided by the engineers.|will be|which will be|Predikat utamanya belum ada. *Which* malah membuat anak kalimat lagi.
=sv
tujuan: Mencocokkan verb dengan inti subjeknya, bukan dengan benda yang kebetulan paling dekat.
#sv.of|Inti subjek ada sebelum of
r: **inti subjek** + (*of* + benda) + verb ikut inti subjek
a: Kalau subjeknya berbentuk *A of B*, yang menentukan verb adalah *A*. Benda sesudah *of*, *in*, *for*, atau *between* hanya penjelas.
k: Coret semua mulai dari preposisi pertama sampai sebelum verb, lalu baca sisanya: *The results ... suggest*.
c: The **color** of the walls **is** too dark.|Warna dinding-dinding itu terlalu gelap.
c: The **walls** of the room **are** too dark.|Dinding-dinding ruangan itu terlalu gelap.
b: The **price** of the tickets **has** gone up.|Yang naik *the price*, satu hal.
b: The **tickets** for the concert **have** sold out.|Yang habis *the tickets*, lebih dari satu.
x: Aturan ini tidak berlaku untuk *some of*, *most of*, *half of*, dan persen. Di sana yang dihitung justru benda sesudah *of*.
t: The size of the islands ___ from year to year.|varies|vary|Inti subjeknya *the size*, tunggal. *Islands* hanya penjelas.
t: The causes of the fire ___ still unknown.|are|is|Inti subjeknya *the causes*, jamak. *Fire* hanya penjelas.
t: The taste of these oranges ___ on the soil.|depends|depend|Yang bergantung *the taste*, tunggal, bukan *oranges*.
#sv.sisip|Subjek yang dipisahkan penjelas panjang
r: **subjek** + (penjelas) + verb ikut subjek
a: Di antara subjek dan verb sering ada sisipan: anak kalimat *which ...* atau *that ...*, frasa V3 atau *-ing*, atau nama lain di antara dua koma. Semuanya tidak mengubah jumlah subjek.
k: Lompati sisipannya, lalu hubungkan subjek langsung dengan verb.
c: The **boats** that we saw this morning **belong** to my uncle.|Perahu-perahu yang kita lihat tadi pagi milik paman saya.
c: The **museum**, built by two brothers, **opens** at nine.|Museum itu, yang dibangun dua bersaudara, buka pukul sembilan.
b: The **man** who sells flowers **lives** here.|*Lives* mengikuti *the man*. *Flowers* ada di dalam anak kalimat.
b: The **flowers** that the man sells **are** fresh.|*Are* mengikuti *the flowers*. *The man* ada di dalam anak kalimat.
t: The letters written by the young soldier ___ in the museum.|are kept|is kept|Yang disimpan *the letters*, jamak. *Soldier* hanya ada di dalam penjelas.
t: The forest, home to hundreds of birds, ___ every year.|shrinks|shrink|Yang menyusut *the forest*, tunggal. *Birds* ada di dalam sisipan.
t: The students who study at this library ___ quietly.|work|works|Yang bekerja *the students*, jamak.
#sv.bersama|Together with, along with, as well as
r: **subjek** + (*together with* + benda) + verb ikut subjek
a: *Together with*, *along with*, *as well as*, *in addition to*, dan *like* hanya menambah keterangan. Verb tetap mengikuti subjek yang pertama.
k: Kalau penambahnya bukan *and*, abaikan seluruh bagian itu.
c: The **captain**, together with his men, **was** rescued.|Kapten itu, bersama anak buahnya, diselamatkan.
c: The **paintings**, along with the old map, **were** sold.|Lukisan-lukisan itu, beserta peta tuanya, dijual.
b: The teacher **and** the students **are** ready.|*And* menjumlahkan, jadi jamak.
b: The teacher, **as well as** the students, **is** ready.|*As well as* tidak menjumlahkan. Subjeknya tetap *the teacher*.
t: The manager, along with two assistants, ___ the office at six.|leaves|leave|*Along with* hanya tambahan. Subjeknya *the manager*, tunggal.
t: Rice, as well as corn and beans, ___ grown in the valley.|is|are|Subjeknya *rice*. *Corn and beans* hanya tambahan.
#sv.tiap|Each, every, one of, neither of, anyone
r: *each, every* + benda tunggal + verb tunggal; *each of the, one of the, neither of the* + benda jamak + verb tunggal
a: *Each*, *every*, *one of*, *either of*, *neither of*, *anyone*, *everyone*, dan *nobody* selalu tunggal, walaupun sesudahnya ada benda jamak.
a: *Every* dan *each* langsung diikuti benda tunggal: *every island has*. *One of the* dan *each of the* diikuti benda jamak: *one of the islands has*.
a: *Every* tetap tunggal walaupun diikuti dua benda: *every plant and animal has*.
k: Begitu melihat salah satu kata itu di depan subjek, langsung pilih verb tunggal: *is*, *was*, *has*, atau bentuk *-s*.
c: **Each** of the rooms **has** a window.|Setiap ruangan punya jendela.
c: **One** of the oldest bridges **is** closed.|Salah satu jembatan tertua ditutup.
b: **Each** of the boys **has** a book.|*Each* menghitung satu per satu.
b: **Both** of the boys **have** books.|*Both*, *few*, *several*, dan *many* selalu jamak.
t: Every door and window ___ locked at night.|is|are|*Every* selalu tunggal, walaupun ada dua benda.
t: One of the islands ___ no fresh water.|has|have|Intinya *one*, tunggal. *Islands* hanya penjelas.
t: Few of the houses ___ damaged by the storm.|were|was|*Few* selalu jamak.
#sv.jumlah|The number of dan a number of
r: *the number of* + benda jamak + verb tunggal; *a number of* + benda jamak + verb jamak
a: *The number of* berarti "jumlah", satu angka, jadi tunggal. *A number of* berarti "sejumlah" atau "beberapa", jadi jamak.
a: *The amount of*, *a collection of*, *a series of*, *a group of*, dan *a pair of* juga biasanya tunggal.
k: Lihat artikelnya. *The number* tunggal, *a number* jamak.
c: **The number** of visitors **has** doubled.|Jumlah pengunjung sudah menjadi dua kali lipat.
c: **A number** of visitors **have** complained.|Sejumlah pengunjung sudah mengeluh.
b: **The number** of cars **is** rising.|Yang naik satu angka.
b: **A number** of cars **are** parked outside.|Yang parkir beberapa mobil.
t: The number of wild elephants ___ falling.|is|are|*The number*, satu angka, jadi tunggal.
t: A number of wild elephants ___ seen near the river.|were|was|*A number of* berarti beberapa, jadi jamak.
t: A series of small earthquakes ___ reported last night.|was|were|*A series*, satu rangkaian, jadi tunggal.
#sv.bagian|Some of, most of, half of, percent
r: *some, most, half, percent* + *of* + **benda** + verb ikut benda itu
a: Sesudah *some of*, *most of*, *all of*, *half of*, *two thirds of*, dan *... percent of*, verb mengikuti benda sesudah *of*.
k: Benda sesudah *of* jamak: verb jamak. Tidak bisa dihitung atau tunggal: verb tunggal.
c: Most of the **water** **is** clean.|Sebagian besar air itu bersih.
c: Most of the **wells** **are** dry.|Sebagian besar sumur itu kering.
b: Half of the **bread** **was** eaten.|*Bread* tidak bisa dihitung, jadi *was*.
b: Half of the **apples** **were** eaten.|*Apples* jamak, jadi *were*.
t: Some of the sugar ___ imported from Brazil.|is|are|*Sugar* tidak bisa dihitung, jadi tunggal.
t: Two thirds of the students ___ by bus.|come|comes|*Students* jamak, jadi *come*.
t: Ninety percent of the forest ___ been protected.|has|have|*The forest* tunggal, jadi *has*.
#sv.there|There is, there are, there has been
r: *there is* + benda tunggal; *there are* + benda jamak
a: *There* bukan subjek. Verb sesudahnya mengikuti benda di belakangnya.
k: Lompat ke benda sesudah *there is/are*, lalu cocokkan jumlahnya.
c: There **is** a **letter** on the table.|Ada sepucuk surat di meja.
c: There **have been** several **fires** this year.|Sudah ada beberapa kebakaran tahun ini.
b: There **was** only one **bridge**.|Satu jembatan, jadi *was*.
b: There **were** only two **bridges**.|Dua jembatan, jadi *were*.
t: There ___ many ways to cross the river.|are|is|*Ways* jamak, jadi *are*.
t: There ___ been two floods this year.|have|has|*Floods* jamak, jadi *there have been*.
#sv.balik|Subjek ada di belakang verb
r: keterangan tempat + verb ikut subjek + **subjek**
a: Kalau kalimat dibuka *among*, *in*, *on*, *beyond*, atau keterangan tempat lain, subjeknya bisa ada di belakang verb. Verb tetap mengikuti subjek itu.
k: Benda di dalam keterangan tempat tidak pernah menjadi subjek. Cari benda pertama sesudah verb.
c: Under the bridge **were** two small **boats**.|Di bawah jembatan ada dua perahu kecil.
c: Among the gifts **was** a silver **ring**.|Di antara hadiah itu ada sebuah cincin perak.
b: On the wall **hangs** an old **map**.|Subjeknya *an old map*, tunggal.
b: On the wall **hang** several old **maps**.|Subjeknya *several old maps*, jamak.
t: Near the temple ___ three ancient trees.|stand|stands|Subjeknya *three ancient trees*, jamak.
t: Inside the box ___ a letter and two photographs.|were|was|Subjeknya dua benda yang disambung *and*, jadi jamak.
#sv.pasangan|Neither ... nor, either ... or, not only ... but also
r: *neither* X *nor* **Y** + verb ikut Y
a: Kalau dua subjek disambung *neither ... nor*, *either ... or*, atau *not only ... but also*, verb mengikuti subjek yang paling dekat dengannya.
k: Lihat benda tepat sebelum verb.
c: Neither the king nor his **ministers** **were** present.|Raja maupun para menterinya tidak hadir.
c: Not only the students but also the **teacher** **was** surprised.|Bukan hanya para siswa, gurunya pun terkejut.
b: Either the brothers or their **father** **keeps** the key.|Yang terdekat *father*, tunggal.
b: Either the father or his **sons** **keep** the key.|Yang terdekat *sons*, jamak.
x: *Both ... and* berbeda: selalu jamak.
t: Neither the doctor nor the nurses ___ the answer.|know|knows|Yang terdekat *the nurses*, jamak.
t: Not only the walls but also the roof ___ repaired.|was|were|Yang terdekat *the roof*, tunggal.
#sv.dan|Dua subjek atau dua predikat dengan and
r: X *and* Y + verb jamak
a: Dua subjek yang disambung *and* menjadi jamak: *the heart and the lungs are*.
a: Satu subjek boleh punya dua predikat. Keduanya harus sama-sama cocok dengan subjek itu: *the cat sleeps and hunts*.
k: Kalau ada *and*, tentukan dulu apa yang disambung: dua benda di depan verb, atau dua verb sesudah subjek.
c: The river **and** the lake **are** frozen.|Sungai dan danau itu membeku.
c: The bird builds a nest **and lays** two eggs.|Burung itu membuat sarang dan bertelur dua butir.
b: Bread and butter **are** sold here.|Dua benda, jadi jamak.
b: The color of bread and butter **is** pale.|Intinya *the color*, tunggal.
t: The wind and the rain ___ the walls slowly.|damage|damages|Dua subjek disambung *and*, jadi jamak.
t: The farmer milks the cows and ___ the fences.|repairs|repair|Subjeknya tetap *the farmer*, jadi verb kedua juga memakai *-s*.
#sv.s|Berakhiran -s tetapi tunggal
r: *news, physics, measles* + verb tunggal
a: Nama ilmu (*economics*, *physics*, *mathematics*), nama penyakit (*measles*), *news*, dan nama negara (*the Netherlands*, *the United States*) dihitung tunggal.
a: Lama waktu, jarak, dan jumlah uang sebagai satu kesatuan juga tunggal: *thirty years is a long time*.
k: Jangan melihat huruf *-s*-nya. Tanyakan apakah yang dimaksud satu hal.
c: **Physics is** my favorite subject.|Fisika pelajaran kesukaanku.
c: The **news is** good.|Beritanya bagus.
b: **Ten kilometers is** too far to walk.|Satu jarak, jadi tunggal.
b: **Ten kilometers of road are** being repaired.|Ruas jalannya sedang diperbaiki, jadi jamak.
t: Mathematics ___ taught in every school.|is|are|Nama ilmu dihitung tunggal.
t: The news about the floods ___ everyone.|worries|worry|*News* selalu tunggal.
#sv.relatif|Verb sesudah who, which, dan that
r: **benda** + *who, which, that* + verb ikut benda itu
a: Verb di dalam anak kalimat *who*, *which*, atau *that* mengikuti benda yang dijelaskan anak kalimat itu.
a: Pola *it is ... that* juga begitu: verb sesudah *that* mengikuti benda di antara *is* dan *that*.
k: Ganti *who*, *which*, atau *that* dengan bendanya: *the people who live* berasal dari *the people live*.
c: The **birds** that **nest** here come from Siberia.|Burung-burung yang bersarang di sini datang dari Siberia.
c: It is the **roots** that **hold** the soil.|Akar-akarnyalah yang menahan tanah.
b: a **man** who **works** at night|*A man works*, jadi *works*.
b: **men** who **work** at night|*Men work*, jadi *work*.
t: The rivers that ___ through the city are polluted.|flow|flows|*The rivers flow*, jadi *flow*.
t: It is the oldest child who ___ the farm.|inherits|inherit|*The oldest child inherits*, jadi *inherits*.
#sv.klausa|Anak kalimat dan gerund sebagai subjek
r: [*what* + kalimat] atau V-ing + verb tunggal
a: Anak kalimat (*what ...*, *how ...*) dan gerund (*learning new words*) yang menjadi subjek dihitung tunggal.
k: Ganti seluruh bagian itu dengan *it*. Kalau cocok, verb-nya tunggal.
c: **What they need is** more time.|Yang mereka butuhkan adalah waktu lebih banyak.
c: **Reading** old letters **takes** patience.|Membaca surat-surat lama butuh kesabaran.
b: **Growing** roses **is** difficult.|Yang sulit kegiatannya, *growing*.
b: **Growing roses need** water.|Di sini *growing* menjelaskan mawar yang sedang tumbuh. Intinya *roses*, jamak.
t: Collecting stamps ___ a popular hobby.|is|are|Subjeknya kegiatan *collecting*, tunggal.
t: What the visitors remember ___ the food.|is|are|Anak kalimat *what ...* dihitung tunggal.
=verb
tujuan: Memilih bentuk verb yang tepat dari tiga petunjuk: siapa yang melakukan, kapan terjadinya, dan kata apa yang ada di depannya.
#verb.pasif|Aktif atau pasif
r: **yang dikenai tindakan** + *be* + V3 (+ *by* pelaku)
a: Kalau subjeknya melakukan tindakan, pakai bentuk aktif: *The king built a bridge*. Kalau subjeknya dikenai tindakan, pakai pasif, yaitu *be* + V3: *The bridge was built*.
a: *Be* menunjukkan waktu (*is*, *was*, *has been*, *will be*), sedangkan V3 tidak berubah.
k: Tanyakan: "Apakah subjek ini melakukannya sendiri?" Benda mati seperti *letter*, *bridge*, atau *coin* biasanya dikenai tindakan. *By* + pelaku juga petunjuk pasif.
c: The letter **was written** by a soldier.|Surat itu ditulis oleh seorang tentara.
c: Rice **is grown** in the valley.|Padi ditanam di lembah itu.
c: The road **has been repaired**.|Jalan itu sudah diperbaiki.
b: The museum **opened** in 1950.|Beberapa verb seperti *open*, *begin*, dan *change* juga bisa aktif tanpa objek.
b: The museum **was opened** by the mayor.|Ada pelakunya (*by the mayor*), jadi pasif.
x: Verb tanpa objek tidak punya bentuk pasif: *happen*, *appear*, *exist*, *occur*, *rise*. Jadi *was happened* selalu salah.
t: The first stamps ___ in England in 1840.|were printed|printed|Perangkonya dicetak orang, jadi pasif: *were printed*.
t: The accident ___ near the bridge.|happened|was happened|*Happen* tidak punya objek, jadi tidak bisa dipasifkan.
t: The gate ___ every evening by a guard.|is locked|locks|*By a guard* menunjukkan pelakunya. Gerbangnya dikunci, jadi *is locked*.
#verb.perfect|Has atau have + V3
r: *has, have* + V3 (sering dengan *since* atau *for*); pasif: *has been, have been* + V3
a: *Has/have* + V3 dipakai untuk kejadian yang dimulai dulu dan masih berhubungan dengan sekarang.
a: Pasifnya *has/have been* + V3: *Tea has been grown here for centuries*.
k: Cari *since* + titik awal, *for* + lama waktu sampai sekarang, *over the past ... years*, *in recent years*, atau *yet*.
c: The town **has grown** since 1990.|Kota itu berkembang sejak 1990.
c: They **have lived** here for ten years.|Mereka sudah tinggal di sini sepuluh tahun.
b: She **has worked** here **since 2015**.|Masih bekerja sampai sekarang.
b: She **worked** here **in 2015**.|Waktunya sudah selesai, jadi bentuk lampau.
x: *For* saja belum cukup. *He lived there for ten years* benar kalau sekarang sudah tidak tinggal di sana.
t: The river ___ much cleaner since the factory closed.|has become|became|*Since* sampai sekarang, jadi *has* + V3.
t: Over the past century, the forest ___ by half.|has shrunk|shrinks|*Over the past century* berlangsung sampai sekarang, jadi *has* + V3.
t: The song ___ for more than two hundred years.|has been sung|has sung|Lagunya dinyanyikan orang, jadi pasif: *has been sung*.
#verb.lampau|Bentuk lampau dengan waktu yang sudah selesai
r: V2, *was*, *were* + waktu yang sudah selesai
a: Kalau waktunya sudah selesai, pakai bentuk lampau (V2, *was*, *were*), bukan *has/have* + V3.
k: Petunjuknya tahun yang sudah lewat (*in 1896*), *ago*, *last year*, *from 1790 to 1800*, *in the nineteenth century*.
c: The war **ended** in 1945.|Perang itu berakhir pada tahun 1945.
c: The tower **was** the tallest in the world until 1930.|Menara itu yang tertinggi di dunia sampai 1930.
b: The bridge **was built** in 1937.|Waktunya selesai, jadi *was*.
b: The bridge **has been used** since 1937.|*Since* sampai sekarang, jadi *has been*.
t: The library ___ in 1820 and still stands today.|was built|has been built|*In 1820* waktu yang sudah selesai, jadi *was built*.
t: Farmers ___ this tool until the 1950s.|used|have used|*Until the 1950s* sudah selesai, jadi bentuk lampau.
#verb.had|Had + V3, lebih dulu dari kejadian lampau lain
r: *had* + V3, lalu kejadian berikutnya V2
a: *Had* + V3 dipakai untuk kejadian yang selesai sebelum kejadian lampau lainnya.
a: Kalau kejadiannya berlangsung terus sampai titik itu, dipakai *had been* + *-ing*.
k: Cari dua kejadian lampau. Petunjuknya *by the time*, *before*, *by 1900*, *when ... arrived*, *for ... when*.
c: The train **had left** when we arrived.|Keretanya sudah berangkat ketika kami tiba.
c: They **had been walking** for hours before they found water.|Mereka sudah berjalan berjam-jam sebelum menemukan air.
b: When we arrived, the film **had started**.|Filmnya mulai dulu, lalu kami tiba.
b: When we arrived, the film **started**.|Kami tiba dulu, lalu filmnya mulai.
t: By the time the doctor came, the fever ___.|had gone|has gone|Demamnya hilang sebelum dokter datang (lampau), jadi *had* + V3.
t: By 1850, the company ___ three ships.|had bought|has bought|*By 1850* berarti sebelum titik di masa lampau, jadi *had* + V3.
t: The men ___ for two days when the rope broke.|had been climbing|have been climbing|Pendakiannya berlangsung sampai talinya putus di masa lampau, jadi *had been* + *-ing*.
#verb.modal|Can, must, should, may + V1
r: *can, must, should* + V1; pasif: *can, must, should* + *be* + V3
a: Sesudah modal (*can*, *could*, *may*, *might*, *must*, *should*, *will*, *would*) selalu dipakai V1, tanpa *to*, tanpa *-s*, tanpa *-ed*.
a: Pasifnya modal + *be* + V3: *can be made*. Dugaan tentang masa lampau memakai modal + *have* + V3: *may have moved*.
k: Begitu melihat modal, cek kata sesudahnya. Harus V1, *be*, atau *have*.
c: Visitors **must leave** before six.|Pengunjung harus pergi sebelum pukul enam.
c: The paint **can be removed** with water.|Cat itu bisa dihilangkan dengan air.
c: The farmers **may have moved** the stones.|Para petani itu mungkin yang memindahkan batunya.
b: The glass **can break**.|Gelasnya bisa pecah sendiri.
b: The glass **can be broken** by heat.|Gelasnya bisa dipecahkan oleh panas.
t: The seeds should ___ in a dry place.|be kept|kept|Sesudah *should* dipakai *be* + V3, karena bijinya disimpan orang.
t: Early sailors may ___ this island.|have visited|visited|Dugaan tentang masa lampau: modal + *have* + V3.
#verb.if1|If + present, will atau may + V1
r: *if* + bentuk sekarang, lalu *will, can, may* + V1
a: Untuk hal yang memang bisa terjadi, bagian *if* memakai bentuk sekarang dan bagian utamanya memakai *will*, *may*, *can* + V1.
a: Untuk fakta yang selalu benar, kedua bagian memakai bentuk sekarang: *If water is heated, it boils*.
a: *Unless* berarti "kecuali kalau", dan *until*, *when*, *after* untuk masa depan juga memakai bentuk sekarang, bukan *will*.
k: Lihat verb di bagian *if*. Kalau bentuknya sekarang (*drops*, *is*), jawabannya *will*, *may*, atau bentuk sekarang.
c: If it **rains** tonight, the roads **will be** slippery.|Kalau malam ini hujan, jalannya akan licin.
c: If ice **is heated**, it **melts**.|Kalau es dipanaskan, es itu mencair.
b: If he **comes**, we **will start**.|Mungkin terjadi.
b: If he **came**, we **would start**.|Pengandaian, kecil kemungkinannya.
t: If the river rises again, the village ___ flooded.|will be|would be|*Rises* bentuk sekarang, jadi pasangannya *will*.
t: The seeds will not grow until the soil ___ warm.|is|will be|Sesudah *until* untuk masa depan dipakai bentuk sekarang.
t: If metal is heated, it ___.|expands|would expand|Fakta yang selalu benar: kedua bagian memakai bentuk sekarang.
#verb.if2|If + past atau were, would + V1
r: *if* + V2 atau *were*, lalu *would, could* + V1
a: Untuk pengandaian yang tidak nyata sekarang, bagian *if* memakai bentuk lampau dan bagian utamanya memakai *would*, *could*, *might* + V1.
a: *Be* menjadi *were* untuk semua subjek: *if the Moon were closer*. *If* boleh dihilangkan dengan membalik urutan: *Were the Moon closer*.
k: Lihat verb di bagian *if*: *were*, *did not turn*, *had more money*. Pasangannya *would* + V1.
c: If the lake **were** deeper, large ships **could enter** it.|Kalau danaunya lebih dalam, kapal besar bisa masuk.
c: If people **walked** more, the city **would be** quieter.|Kalau orang lebih sering berjalan kaki, kotanya akan lebih tenang.
b: If I **had** time, I **would help**.|Sekarang tidak punya waktu.
b: If I **had had** time, I **would have helped**.|Dulu tidak punya waktu.
t: If the walls were thicker, the house ___ cooler.|would be|will be|*Were* menandai pengandaian, jadi *would* + V1.
t: If the road ___ wider, buses could use it.|were|is|Pasangannya *could*, jadi pengandaian: *were*.
#verb.if3|If + had V3, would have + V3
r: *if* + *had* + V3, lalu *would have* + V3
a: Untuk pengandaian tentang masa lampau yang tidak terjadi, bagian *if* memakai *had* + V3 dan bagian utamanya *would have*, *could have*, *might have* + V3.
a: Pasifnya *had been* + V3 dan *would have been* + V3.
k: Salah satu bagian pasti terlihat di soal. Kalau ada *had* + V3, pasangannya *would have* + V3, dan sebaliknya.
c: If the guard **had seen** the smoke, the house **would have been saved**.|Kalau penjaga itu melihat asapnya, rumah itu pasti selamat.
c: If they **had taken** a map, they **would have found** the village.|Kalau mereka membawa peta, mereka pasti menemukan desa itu. Kenyataannya mereka tidak membawanya.
b: If they **had left** early, they **would have caught** the train.|Kenyataannya mereka terlambat.
b: If they **leave** early, they **will catch** the train.|Masih bisa terjadi.
t: If the bridge had been stronger, it ___ the flood.|would have survived|would survive|*Had been* menandai masa lampau, jadi *would have* + V3.
t: If the letter ___ on time, the war might have ended sooner.|had arrived|arrived|Pasangannya *might have ended*, jadi *had* + V3.
#verb.subj|Recommend, require, essential + that + V1
r: *recommend, require, essential* + *that* + subjek + V1
a: Sesudah *recommend*, *suggest*, *insist*, *require*, *order*, *demand* dan sesudah *it is important/essential/necessary* + *that*, verb memakai V1 untuk semua subjek. Ini disebut subjungtif.
a: *Be* tetap *be*, tidak menjadi *is* atau *was*. Pasifnya *be* + V3: *that the law be changed*.
k: Cari kata yang berarti meminta, menyarankan, atau mengharuskan, lalu *that*. Sesudah subjeknya langsung V1.
c: The doctor suggested that he **rest**.|Dokter menyarankan agar ia beristirahat.
c: It is essential that the door **be** closed.|Pintunya harus ditutup.
b: The rule requires that she **wear** a hat.|Meminta atau mengharuskan: V1, tanpa *-s*.
b: The report shows that she **wears** a hat.|*Show* hanya melaporkan fakta, jadi verb biasa dengan *-s*.
x: *Insist* dan *suggest* juga bisa berarti "bersikeras bahwa" atau "menunjukkan bahwa". Kalau isinya fakta, bukan permintaan, verb-nya biasa: *The witness insisted that the man was there*.
t: The teacher requested that every student ___ a dictionary.|bring|brings|*Request that* meminta sesuatu, jadi V1 tanpa *-s*.
t: It is necessary that the water ___ boiled first.|be|is|*It is necessary that* diikuti V1, jadi *be*.
t: The law requires that the food ___ inspected daily.|be|must|*Require that* diikuti V1. Pasifnya *be inspected*.
#verb.progresif|Was atau were + -ing
r: *while* + subjek + *was, were* + V-ing, lalu V2
a: *Was/were* + *-ing* dipakai untuk kegiatan yang sedang berlangsung ketika kejadian lampau lain terjadi.
k: Cari *while*, *when*, atau *at the time of* dengan kejadian singkat di masa lampau.
c: She **was reading** when the lights went out.|Ia sedang membaca ketika lampunya padam.
c: The children **were playing** outside while it was snowing.|Anak-anak sedang bermain di luar ketika salju turun.
b: While they **were eating**, the phone rang.|Kegiatan panjang: *were eating*. Kejadian singkat: *rang*.
b: They **ate**, then they left.|Dua kejadian berurutan, jadi bentuk lampau biasa.
t: While the men ___ the well, they found a gold ring.|were digging|have dug|Kegiatan yang sedang berlangsung di masa lampau: *were* + *-ing*.
t: At the time of the fire, the family ___ in the garden.|was working|works|*At the time of the fire* menunjuk masa lampau, dan kegiatannya sedang berlangsung.
#verb.depan|Will dan will have + V3
r: *will* + V1; *by* + waktu depan: *will have* + V3
a: *Will* + V1 untuk kejadian di masa depan. *Will have* + V3 untuk yang sudah selesai sebelum titik waktu di masa depan.
k: *Next spring* atau *in the future* memakai *will*. *By the end of this century* atau *by 2050* memakai *will have* + V3.
c: The school **will open** next month.|Sekolah itu akan dibuka bulan depan.
c: By 2050, the city **will have doubled** in size.|Pada tahun 2050, kota itu sudah menjadi dua kali lebih besar.
b: **In** 2050, the bridge **will be** old.|Keadaan pada tahun itu.
b: **By** 2050, the bridge **will have closed**.|Sudah selesai sebelum tahun itu.
t: By next June, the workers ___ the tunnel.|will have finished|have finished|*By next June* titik di masa depan, jadi *will have* + V3.
t: The results ___ next week.|will be announced|were announced|*Next week* masa depan, dan hasilnya diumumkan orang, jadi *will be* + V3.
#verb.fakta|Bentuk sekarang untuk fakta umum
r: *he, she, it* atau benda tunggal + V1 dengan *-s*; *I, you, we, they* atau benda jamak + V1
a: Fakta ilmiah, kebiasaan, dan keadaan tetap memakai bentuk sekarang. Akhiran *-s* atau *-es* dipakai untuk *he*, *she*, *it*, dan benda tunggal: *she works*, *the heart beats*. Untuk *I*, *you*, *we*, *they*, dan benda jamak tidak dipakai: *I work*.
k: Tidak ada keterangan waktu lampau, dan isinya selalu benar: *Iron rusts*, *Magnets attract iron*.
c: Water **freezes** at zero degrees.|Air membeku pada nol derajat.
c: Most birds **build** nests.|Kebanyakan burung membuat sarang.
b: The report **shows** the results.|Subjek tunggal.
b: The reports **show** the results.|Subjek jamak.
t: The heart ___ blood to every part of the body.|pumps|is pumped|Jantung yang memompa, jadi aktif dan memakai *-s*.
t: Studies ___ that sleep improves memory.|show|showing|Subjeknya jamak dan fakta umum: *show*. *Showing* tidak membawa waktu.
#verb.dikenal|Is known, is believed, is thought + to
r: subjek + *is believed* + *to* + V1, atau *to have* + V3
a: Sesudah verb pasif seperti *is known*, *is believed*, *is said*, *is thought* dipakai *to* + V1.
a: Kalau kejadiannya lebih dulu, dipakai *to have* + V3: *is believed to have started*.
k: Lihat kata sesudah *is believed* atau *is known*. Bukan *that*, karena subjeknya sudah dipakai di depan.
c: The coin is believed **to be** Roman.|Koin itu dipercaya berasal dari Romawi.
c: The fire is thought **to have started** in the kitchen.|Kebakaran itu diduga bermula di dapur.
b: **The fire** is thought **to have** started here.|Subjeknya *the fire*, jadi *to have*.
b: **It** is thought **that** the fire started here.|Subjeknya *it*, jadi *that* + kalimat.
t: The game is said ___ in Persia.|to have begun|have begun|Sesudah *is said* dipakai *to*. Kejadiannya dulu, jadi *to have* + V3.
t: The plant is known ___ dangerous to sheep.|to be|that it is|Subjeknya sudah *the plant*, jadi *to be*.
#verb.used|Used to, be used to, be used to -ing
r: *used to* + V1; *be used to* + V-ing
a: *Used to* + V1 berarti "dulu biasa". Pasifnya *used to be* + V3.
a: *Be used to* + V1 berarti "dipakai untuk". *Be used to* + *-ing* berarti "sudah terbiasa".
k: Lihat ada tidaknya *be*, lalu lihat apakah subjeknya orang atau alat.
c: Salt **used to be** expensive.|Garam dulu mahal.
c: The knife **is used to cut** paper.|Pisau itu dipakai untuk memotong kertas.
c: The workers **are used to getting** up early.|Para pekerja itu sudah terbiasa bangun pagi.
b: People **used to travel** by horse.|Kebiasaan dulu.
b: People **are used to traveling** by car.|Sudah terbiasa.
t: Ice ___ sold from door to door.|used to be|was used to be|Kebiasaan di masa lampau: *used to* + V1, pasifnya *used to be sold*.
t: The machine ___ stones.|is used to break|is used to breaking|Mesinnya dipakai untuk memecah batu: *be used to* + V1.
#verb.objek|Rise dan raise, lie dan lay
r: *rise, lie* tanpa objek; *raise, lay* + objek
a: *Rise, rose, risen* berarti naik sendiri, tanpa objek. *Raise, raised, raised* berarti menaikkan sesuatu, dengan objek.
a: *Lie, lay, lain* berarti terletak atau berbaring, tanpa objek. *Lay, laid, laid* berarti meletakkan sesuatu, dengan objek.
k: Lihat apakah ada benda langsung sesudah verb. Ada objek: *raise*, *lay*. Tidak ada: *rise*, *lie*.
c: Prices **rose** last year.|Harga naik tahun lalu.
c: The company **raised** its prices.|Perusahaan itu menaikkan harganya.
c: The town **lies** near the coast.|Kota itu terletak di dekat pantai.
b: The dog **is lying** on the floor.|Berbaring, tanpa objek.
b: The worker **is laying** bricks.|Memasang, objeknya *bricks*.
t: The sun ___ at six this morning.|rose|raised|Matahari naik sendiri, tanpa objek, jadi *rose*.
t: The hen ___ two eggs yesterday.|laid|lay|Ada objeknya, *two eggs*, jadi *laid*.
#verb.bentuk|Have + V3, do + V1, be + V3
r: *have* + V3; *do* + V1; *be* + V3 atau V-ing
a: Kata bantu menentukan bentuk kata sesudahnya. Sesudah *have, has, had* dipakai V3. Sesudah *do, does, did* dipakai V1. Sesudah *be* dipakai V3 (pasif) atau *-ing* (sedang).
k: Temukan kata bantunya dulu, baru cek kata sesudahnya. Adverb di tengah (*never*, *recently*) tidak mengubah aturan ini.
c: The artist has **written** two books.|Seniman itu sudah menulis dua buku.
c: The bird did not **return**.|Burung itu tidak kembali.
b: The river **has frozen**.|*Has* + V3.
b: The river **did freeze**.|*Did* + V1.
x: *Have* juga bisa berarti "punya" (*has a car*), dan *be* juga diikuti kata sifat atau benda (*is useful*, *is a teacher*).
t: The workers have already ___ the roof.|repaired|repairing|Sesudah *have* dipakai V3. *Already* tidak mengubahnya.
t: The machine did not ___ after the storm.|work|worked|Sesudah *did* dipakai V1.
t: The window was ___ by a stone.|broken|broke|Sesudah *was* untuk arti pasif dipakai V3: *broken*.
=benda
tujuan: Mengenali anak kalimat yang berfungsi sebagai benda, memilih kata pembukanya, dan menyusun kata di dalamnya.
#benda.that|That untuk isi yang sudah lengkap
r: verb + *that* + kalimat lengkap
a: *That* berarti "bahwa". Sesudahnya harus kalimat yang sudah lengkap, dengan subjek dan predikat.
a: *That* hanya menyambung. Kata ini tidak menjadi subjek atau objek di dalam anak kalimatnya.
k: Tutup titik-titiknya, lalu baca bagian sesudahnya. Kalau bisa berdiri sendiri sebagai kalimat, pilih *that*. Sering muncul sesudah *believe, show, agree, find, learn, suggest* dan sesudah *it is said*.
c: The tests show **that** the water is safe.|Tes itu menunjukkan bahwa airnya aman.
c: It is believed **that** the city was rich.|Dipercaya bahwa kota itu kaya.
b: We know **that** he found the ring.|Lengkap: *he found the ring*.
b: We know **what** he found.|Belum lengkap: *he found ...* butuh objek, dan *what* mengisinya.
x: *That* tidak dipakai langsung sesudah preposisi seperti *of* atau *on*, kecuali di ungkapan seperti *in that* dan *except that*.
t: The report says ___ the bridge needs repairs.|that|what|*The bridge needs repairs* sudah lengkap, jadi *that*.
t: Many people believe ___ the lake was once a town.|that|which|Isinya lengkap dan artinya "bahwa", jadi *that*.
t: The children described ___ they saw in the cave.|what|that|*They saw* belum punya objek, jadi *what*.
#benda.what|What berarti hal yang
r: *what* + verb, atau *what* + subjek + verb tanpa objek
a: *What* berarti "hal yang" atau "apa yang". Kata ini membuka anak kalimat dan sekaligus mengisi subjek atau objek di dalamnya.
k: Kalau sesudah titik-titik langsung ada verb, subjeknya masih kosong. Kalau ada subjek dan verb tanpa objek, objeknya kosong. Dua-duanya diisi *what*.
c: **What** makes the cave unusual is its size.|Hal yang membuat gua itu tidak biasa adalah ukurannya.
c: Nobody knows **what** caused the fire.|Tidak ada yang tahu apa penyebab kebakaran itu.
b: **What** surprised us was the price.|*What* menjadi subjek *surprised*.
b: **That** the price was high surprised us.|*The price was high* sudah lengkap, jadi *that*.
x: *What* tidak dipakai sesudah benda. *The book what I read* salah, yang benar *the book that I read*.
t: ___ worries the farmers is the lack of rain.|What|That|*Worries* butuh subjek, jadi *what*.
t: The boy told us ___ happened at school.|what|that|*Happened* belum punya subjek, jadi *what*.
#benda.fakta|The fact that, the idea that
r: *the fact, the idea* + *that* + kalimat lengkap
a: Benda seperti *fact, idea, belief, discovery, theory, doubt* bisa diikuti *that* + kalimat lengkap. Anak kalimat ini menjelaskan isi bendanya.
k: Cek bagian sesudah titik-titik. Kalau sudah lengkap, pakai *that*. *Which* hanya dipakai kalau kata itu menggantikan bendanya di dalam anak kalimat.
c: The idea **that** plants feel pain is not proved.|Gagasan bahwa tumbuhan merasakan sakit belum terbukti.
c: The fact **that** the lake is shallow surprises many visitors.|Kenyataan bahwa danau itu dangkal mengejutkan banyak pengunjung.
b: The fact **that** he lied hurt her.|Isi faktanya: *he lied*, sudah lengkap.
b: The fact **which** he told her was sad.|*Which* menggantikan *the fact*, objek dari *told*.
t: The news ___ the school would close shocked the town.|that|which|*The school would close* sudah lengkap dan menjadi isi beritanya, jadi *that*.
t: There is no doubt ___ exercise improves health.|that|of|Sesudahnya ada subjek dan predikat, jadi *that*. *Of* diikuti benda.
#benda.urut|Urutan kata: subjek dulu, baru verb
r: kata tanya + **subjek** + verb
a: Pertanyaan yang masuk ke dalam kalimat lain memakai urutan biasa: kata tanya + subjek + verb.
a: *Do, does, did* dari kalimat tanya hilang, dan verb-nya kembali membawa waktu: *Where did he go?* menjadi *where he went*.
k: Kalau di depannya ada *know, explain, ask, show, decide, learn*, cari pilihan yang subjeknya di depan verb.
c: We do not know **how old the tree is**.|Kami tidak tahu berapa umur pohon itu.
c: The map shows **where the river begins**.|Peta itu menunjukkan tempat sungai itu bermula.
b: **Where does** the river begin?|Kalimat tanya berdiri sendiri, jadi *does* di depan subjek.
b: I know **where** the river **begins**.|Di dalam kalimat lain, jadi urutan biasa.
t: The guide explained how ___.|the clock works|does the clock work|Di dalam kalimat lain: subjek dulu, lalu verb.
t: No one remembers when ___.|the shop opened|did the shop open|Tanpa *did*, dan verb-nya membawa waktu: *opened*.
t: Please tell me what ___.|the price is|is the price|Subjek *the price* ditulis dulu, baru *is*.
#benda.tanya|How, why, when, where sesuai artinya
r: *how, why, when, where* + kalimat lengkap
a: *How, why, when, where* mengisi keterangan, jadi bagian sesudahnya sudah punya subjek dan predikat. Pilih menurut artinya: cara, alasan, waktu, atau tempat.
k: Bandingkan dengan *what*. *What* mengisi subjek atau objek yang kosong. Kalau tidak ada yang kosong, pilih kata yang artinya cocok.
c: Scientists study **how** bees find their way home.|Para ilmuwan mempelajari cara lebah menemukan jalan pulang.
c: The letter explains **why** he left the army.|Surat itu menjelaskan alasan ia keluar dari tentara.
b: We know **why** the ship sank.|Alasannya.
b: We know **that** the ship sank.|Faktanya saja.
t: The teacher showed us ___ the machine works.|how|what|*The machine works* sudah lengkap. Yang dimaksud caranya, jadi *how*.
t: Nobody is sure ___ the family left the village.|when|which|Yang dibutuhkan keterangan waktu, jadi *when*.
#benda.subjek|Anak kalimat sebagai subjek
r: [*that, what, how, whether* + kalimat] + verb tunggal
a: Anak kalimat dengan *that, what, how, whether* bisa menjadi subjek. Subjek seperti ini dihitung tunggal, jadi predikatnya *is*, *was*, atau verb dengan *-s*.
a: Predikat utama langsung menyusul. Jangan menambah *it* di depannya.
k: Cari akhir anak kalimatnya, lalu lihat apakah sesudahnya sudah ada predikat utama.
c: **That the letter was lost** is not true.|Bahwa surat itu hilang tidaklah benar.
c: **How the birds find the island** remains a mystery.|Cara burung-burung itu menemukan pulau itu masih menjadi misteri.
b: **That he won** was a surprise.|Subjeknya anak kalimat, lalu langsung *was*.
b: **It** was a surprise **that** he won.|*It* mengisi subjek, dan anak kalimatnya pindah ke belakang.
t: How much people sleep ___ their health.|affects|it affects|Subjeknya sudah ada, *how much people sleep*. *It* tidak perlu.
t: ___ the earth moves was once hard to believe.|That|It|*The earth moves* harus menjadi subjek *was*, jadi dibuka *that*.
#benda.whether|Whether untuk dua kemungkinan
r: *whether* + X *or* Y; *whether to* + V1
a: *Whether* berarti "apakah". Dipakai kalau ada dua kemungkinan, sering dengan *or*.
a: *Whether* boleh di awal kalimat, sesudah preposisi, dan di depan *to* + V1. *If* tidak boleh di tiga tempat itu.
k: Cari *or*, atau kata seperti *decide, ask, wonder, doubt*.
c: The council must decide **whether** to sell the land.|Dewan harus memutuskan apakah tanah itu dijual.
c: **Whether** the plan will work is not clear.|Apakah rencana itu akan berhasil belum jelas.
b: They asked **whether** he was ready.|Belum tahu jawabannya.
b: They knew **that** he was ready.|Sudah pasti.
t: She could not decide ___ to stay or to leave.|whether|if|Di depan *to* + V1 dipakai *whether*, bukan *if*.
t: The doctor asked ___ the patient smoked.|whether|that|Yang ditanyakan dua kemungkinan, ya atau tidak, jadi *whether*.
#benda.who|Who sebagai subjek anak kalimat
r: *who* + verb; *whom* + subjek + verb
a: *Who* dipakai kalau kata itu menjadi subjek di dalam anak kalimat. *Whom* dipakai kalau menjadi objek.
a: Preposisi di depannya tidak menentukan. Yang menentukan fungsinya di dalam anak kalimat.
k: Lihat kata sesudahnya. Langsung verb: *who*. Ada subjek lain lalu verb: *whom*.
c: Nobody knows **who** wrote the song.|Tidak ada yang tahu siapa yang menulis lagu itu.
c: The story depends on **who** tells it.|Ceritanya bergantung pada siapa yang menceritakannya.
b: We know **who** called her.|*Who* subjek dari *called*.
b: We know **whom** she called.|*She* subjeknya, *whom* objeknya.
t: The police do not know ___ stole the painting.|who|whom|Sesudahnya langsung verb *stole*, jadi *who* subjeknya.
t: They argued about ___ should pay.|who|whom|*Who* menjadi subjek *should pay*. Preposisi *about* tidak mengubahnya.
#benda.howto|How to, where to, what to + V1
r: *how, where, what* + *to* + V1
a: Kata tanya bisa langsung diikuti *to* + V1 tanpa subjek: *how to*, *what to*, *where to*, *when to*, *whether to*. *Why to* tidak dipakai.
k: Kalau sesudah titik-titik tidak ada subjek, cari pola kata tanya + *to* + V1.
c: The book explains **how to grow** rice.|Buku itu menjelaskan cara menanam padi.
c: They did not know **where to go**.|Mereka tidak tahu harus pergi ke mana.
b: He showed me **how to open** it.|Tanpa subjek, jadi *to* + V1.
b: He showed me **how he opened** it.|Ada subjek, jadi verb yang membawa waktu.
x: Perintah yang dilaporkan memakai *tell* + orang + *(not) to* + V1: *She told us not to run*.
t: The sign tells visitors how ___ the museum.|to reach|reach|Tidak ada subjek, jadi *how to* + V1.
t: The coach told them not ___ late.|to be|be|*Tell* + orang + *not to* + V1.
#benda.how|How + kata sifat, how much, how many
r: *how* + kata sifat + **subjek** + verb
a: *How* langsung diikuti kata sifat atau jumlahnya, baru subjek dan verb: *how old the house is*, *how much water it holds*.
a: *How much* untuk benda yang tidak bisa dihitung, *how many* untuk benda jamak.
k: Jangan pisahkan *how* dari kata sifatnya. Periksa juga apakah verb-nya ada dan letaknya di belakang subjek.
c: We were surprised at **how small the room was**.|Kami heran betapa kecilnya ruangan itu.
c: The price depends on **how much sugar it contains**.|Harganya bergantung pada banyaknya gula di dalamnya.
b: **How deep** the lake is, nobody knows.|*How* + kata sifat.
b: **What** the lake hides, nobody knows.|*What* menjadi objek dari *hides*.
t: No one knew ___ the river was.|how deep|what deep|Kata sifat *deep* berpasangan dengan *how*.
t: The cost depends on ___ people attend.|how many|how much|*People* jamak, jadi *how many*.
=sifat
tujuan: Menyambung keterangan tentang sebuah benda dengan kata yang tepat: who, which, that, whose, whom, where, atau preposisi + which.
#sifat.subjek|Who, which, that sebagai subjek
r: orang + *who* + verb; benda + *which* atau *that* + verb
a: Anak kalimat sifat menjelaskan benda di depannya. Kalau sesudah titik-titik langsung ada verb, kata penghubungnya sekaligus menjadi subjek.
a: *Who* untuk orang, *which* untuk benda dan hewan, *that* untuk keduanya.
k: Lihat dua hal: benda yang dijelaskan (orang atau bukan) dan kata sesudah titik-titik (verb atau subjek baru).
c: The woman **who** wrote the book lives here.|Perempuan yang menulis buku itu tinggal di sini.
c: The bridge **which** crosses the river is old.|Jembatan yang melintasi sungai itu tua.
b: The man **who** called is here.|*Who* subjek dari *called*.
b: The man **whom** we called is here.|*We* subjeknya, *whom* objeknya.
x: *What* tidak pernah menjelaskan benda di depannya. Pronoun seperti *he* atau *it* juga tidak bisa menyambung dua kalimat.
t: The bird ___ sings at night is a nightingale.|that|it|*Sings* butuh subjek yang sekaligus menyambung. *It* tidak menyambung.
t: The soldiers ___ guarded the gate were young.|who|which|*The soldiers* orang, jadi *who*.
t: The tools ___ were found in the cave are made of bone.|that|what|*What* tidak menjelaskan benda di depannya.
#sifat.koma|Sesudah koma: who dan which, bukan that
r: benda yang sudah jelas, *who* atau *which* + verb, predikat utama
a: Kalau keterangannya diapit koma, isinya hanya tambahan, karena bendanya sudah jelas. Di sini dipakai *who* untuk orang dan *which* untuk benda.
a: *That* hanya dipakai tanpa koma, untuk keterangan yang menentukan benda mana yang dimaksud.
k: Nama orang, kota, atau benda yang sudah jelas biasanya diikuti koma. Kalau ada koma di depan titik-titik, coret *that*.
c: Paris, **which** lies on the Seine, is the capital of France.|Paris, yang terletak di tepi Sungai Seine, adalah ibu kota Prancis.
c: My father, **who** was a farmer, loved music.|Ayah saya, yang seorang petani, suka musik.
b: The city **that** he loved was destroyed.|Tanpa koma, jadi menentukan kota yang mana.
b: Rome, **which** he loved, was far away.|Dengan koma. *Rome* sudah jelas.
t: The Amazon, ___ flows through Brazil, carries more water than any other river.|which|that|Ada koma dan nama yang sudah jelas, jadi *which*.
t: Mozart, ___ wrote his first music at five, died young.|who|he|*He* memulai kalimat baru, padahal *died* sudah predikatnya.
#sifat.whose|Whose untuk milik
r: **pemilik** + *whose* + benda tanpa artikel + verb
a: *Whose* menyatakan milik dan langsung diikuti benda tanpa artikel: *whose name*, *whose roots*.
a: *Whose* dipakai untuk orang, hewan, dan benda.
k: Kalau sesudah titik-titik ada benda tanpa *the* atau *a*, dan benda itu milik benda di depannya, pilih *whose*.
c: The artist **whose** paintings hang here is my aunt.|Seniman yang lukisannya dipajang di sini adalah bibi saya.
c: Trees **whose** roots are deep survive the wind.|Pohon yang akarnya dalam tahan terhadap angin.
b: The man **whose** car was stolen called the police.|Mobil milik orang itu.
b: The man **who** stole the car ran away.|*Who* subjek dari *stole*.
x: *His, her, its, their* juga menyatakan milik, tetapi tidak menyambung dua kalimat.
t: The writer ___ books are read by children lives alone.|whose|who|*Books* milik *the writer*, jadi *whose*.
t: A country ___ coast is long needs many ships.|whose|its|*Its* tidak menyambung dua kalimat, jadi *whose*.
#sifat.prep|Preposisi + which atau whom
r: benda + preposisi + *which* atau *whom* + kalimat lengkap
a: Kalau anak kalimatnya butuh preposisi, preposisi itu boleh ditulis di depan: *in which*, *by which*, *to whom*, *with whom*.
a: Sesudah preposisi dipakai *which* untuk benda dan *whom* untuk orang. *That* dan *who* tidak dipakai di sini.
k: Kembalikan anak kalimatnya ke bentuk biasa: *sound travels at this speed*, jadi *the speed at which sound travels*.
c: The house **in which** he was born is a museum.|Rumah tempat ia lahir sekarang menjadi museum.
c: The friend **to whom** she wrote never answered.|Teman yang ia surati tidak pernah membalas.
b: The box **in which** the letters were kept is lost.|Lengkap: *the letters were kept in the box*.
b: The box **which** held the letters is lost.|*Which* menjadi subjek *held*.
t: The pen with ___ he signed the paper is in the museum.|which|that|Sesudah preposisi *with* dipakai *which*.
t: The doctor ___ she worked was from Egypt.|with whom|whom|*She worked with the doctor*, jadi *with* harus ada.
t: The speed ___ light travels never changes.|at which|which|*Light travels at this speed*, jadi *at which*.
#sifat.where|Where, when, why sesudah benda
r: tempat + *where* + kalimat lengkap; waktu + *when* + kalimat lengkap
a: *Where* dipakai sesudah benda tempat, *when* sesudah benda waktu, dan *why* sesudah *reason*. Artinya sama dengan preposisi + *which*.
a: Anak kalimat sesudahnya sudah punya subjek dan predikat yang lengkap.
k: Jangan pilih *where* hanya karena ada nama tempat. Kalau sesudahnya langsung verb, yang dibutuhkan subjek: *which* atau *that*.
c: The valley **where** the coffee grows is cool.|Lembah tempat kopi itu tumbuh udaranya sejuk.
c: The day **when** the war ended was sunny.|Hari ketika perang berakhir itu cerah.
b: The town **where** he lived was small.|*He lived* lengkap, jadi keterangan tempat.
b: The town **which** lies there is small.|*Lies* butuh subjek, jadi *which*.
t: The lake ___ we swam was cold.|where|which|*We swam* sudah lengkap. Yang kurang keterangan tempat.
t: Cuba, ___ is famous for its sugar, is an island.|which|where|*Is* butuh subjek, jadi *which*, walaupun *Cuba* nama tempat.
t: The reason ___ the shop closed is not known.|why|which|*The shop closed* sudah lengkap. Sesudah *reason* dipakai *why*.
#sifat.sebagian|Most of which, some of whom
r: benda, *most, some, all* + *of which* atau *of whom* + verb
a: Kata jumlah + *of which* (benda) atau *of whom* (orang) menyambung keterangan tentang sebagian dari benda di depannya: *most of which*, *many of whom*, *all of which*.
k: Lihat koma di depannya. Kalau tidak ada *and* atau *but*, *them* tidak bisa dipakai, karena tidak menyambung.
c: The ship carried ninety people, **some of whom** were children.|Kapal itu membawa sembilan puluh orang, sebagian di antaranya anak-anak.
c: She owns many maps, **most of which** are old.|Ia punya banyak peta, yang kebanyakan sudah tua.
b: He has three sons, all **of whom** are doctors.|Satu kalimat, disambung *whom*.
b: He has three sons, **and** all **of them** are doctors.|Sudah ada *and*, jadi *them* benar.
t: The museum has 200 paintings, many of ___ were gifts.|which|them|Tidak ada *and*, jadi dibutuhkan *which* untuk menyambung.
t: The club has forty members, most of ___ are students.|whom|who|Sesudah preposisi *of* untuk orang dipakai *whom*.
#sifat.objek|Penghubung sebagai objek
r: benda + (*that*, *which*) + subjek + verb
a: Kalau sesudah titik-titik sudah ada subjek dan verb, kata penghubungnya menjadi objek. Untuk benda dipakai *which* atau *that*, untuk orang *whom* atau *that*.
a: Tanpa koma, penghubung yang menjadi objek boleh dihilangkan: *the words we use*.
k: Objeknya sudah diwakili penghubung, jadi jangan ditulis lagi: *the words that we use*, bukan *the words that we use them*.
c: Rice, **which** many people eat daily, needs much water.|Padi, yang dimakan banyak orang setiap hari, butuh banyak air.
c: The songs **we sing** are old.|Lagu yang kami nyanyikan sudah tua.
b: The letter **that** he wrote is lost.|*That* objek dari *wrote*, boleh dihilangkan.
b: The letter **that** arrived is lost.|*That* subjek dari *arrived*, tidak boleh dihilangkan.
t: The tea, ___ the British bought in China, was expensive.|which|it|*Which* menyambung dan menjadi objek *bought*.
t: The stories ___ to children are often very old.|we tell|we tell them|Objeknya sudah *the stories*, jadi *them* tidak perlu.
#sifat.hilang|Keterangan tanpa penghubung
r: **benda** + *that, who, which* + verb + predikat utama
a: Dua verb yang sama-sama membawa waktu tidak bisa ditempel begitu saja. Kalau yang kedua menjelaskan benda, pakai penghubung: *a gas that is light*. Kalau keduanya setara, pakai *and*: *a bird sings and flies*.
k: Cari predikat kalimat utamanya dulu. Kalau sudah ada, pilihan yang langsung verb pasti salah, kecuali dibuka *who*, *which*, atau *that*.
a: Sesudah *the first*, *the last*, *the only* + benda, keterangannya bisa memakai *to* + V1: *the first person to fly*.
c: A clock is a machine **that measures** time.|Jam adalah mesin yang mengukur waktu.
c: She was the first woman **to climb** the mountain.|Ia perempuan pertama yang mendaki gunung itu.
b: The man **who sells** fruit is old.|Predikatnya *is*. *Sells* dibuka *who*.
b: The man **sells** fruit.|Predikatnya *sells*.
t: The river ___ through the city is polluted.|that flows|flows|Predikatnya sudah *is*, jadi *flows* butuh penghubung.
t: He was the last student ___ the room.|to leave|left|Sesudah *the last* + benda dipakai *to* + V1.
#sifat.kalimat|Which untuk seluruh pernyataan
r: kalimat, *which* + verb tunggal
a: Sesudah koma, *which* bisa menunjuk seluruh kalimat di depannya, bukan hanya satu benda. Artinya "dan hal itu". Predikatnya tunggal.
k: Cek apa yang ditunjuk. Kalau yang ditunjuk seluruh kejadian, pilih *which*, bukan *that*, *it*, atau *what*.
c: He lost his map, **which** made the journey harder.|Petanya hilang, dan hal itu membuat perjalanannya lebih sulit.
c: The well dried up, **which** forced the family to move.|Sumurnya kering, dan hal itu memaksa keluarga tersebut pindah.
b: It rained all day, **which** pleased the farmers.|*Which* menunjuk *it rained all day*.
b: It rained all day. **This** pleased the farmers.|Kalimat baru, jadi *this*.
t: The river froze early, ___ surprised everyone.|which|that|Menunjuk seluruh kejadian dan ada koma, jadi *which*.
t: The price fell by half, ___ helped the poor.|which|it|*It* memulai kalimat baru tanpa kata sambung.
=sambung
tujuan: Memilih penghubung yang tepat dengan dua pemeriksaan: bentuk kata sesudahnya, lalu artinya.
#sambung.jenis|Kata sambung, preposisi, atau kata keterangan
r: kata sambung + subjek + verb; preposisi + benda; kata keterangan, di awal kalimat baru
a: Kata sambung (*because, although, when, while*) diikuti subjek dan predikat. Preposisi (*because of, despite, during, without*) diikuti benda. Kata keterangan (*however, therefore*) tidak menyambung dua kalimat.
k: Lihat kata sesudah titik-titik. Ada subjek dan verb: pilih kata sambung. Hanya benda: pilih preposisi. Ada titik atau titik koma di depannya dan koma di belakangnya: pilih kata keterangan.
c: **Without** rain, the crops will die.|Tanpa hujan, tanamannya akan mati.
c: **When** the rain stops, we will go.|Kalau hujannya berhenti, kita akan pergi.
b: **Although** it was late, he kept working.|*It was late* punya subjek dan predikat.
b: **Despite** the late hour, he kept working.|*The late hour* hanya benda.
x: *Before, after, until, since* bisa menjadi kata sambung dan preposisi, jadi keduanya boleh: *before he left*, *before the war*.
t: ___ the noise, the baby slept well.|Despite|Although|*The noise* hanya benda, jadi preposisi *despite*.
t: ___ the noise was loud, the baby slept well.|Although|Despite|*The noise was loud* punya subjek dan predikat, jadi *although*.
t: The shop was small. ___, it sold everything.|However|Although|Berdiri di awal kalimat baru dengan koma, jadi kata keterangan *however*.
#sambung.sebab|Because, since, as dan because of, due to
r: *because, since, as* + subjek + verb; *because of, due to, owing to* + benda
a: Keduanya berarti "karena". Yang berbeda bentuk sesudahnya: kalimat atau benda.
k: Cari verb yang membawa waktu sesudah titik-titik. Kalau ada, pilih *because*, *since*, atau *as*. Kalau tidak ada, pilih *because of* atau *due to*.
c: The road is closed **because** the bridge fell.|Jalan itu ditutup karena jembatannya runtuh.
c: The road is closed **because of** the flood.|Jalan itu ditutup karena banjir.
b: He stayed home **because he was ill**.|Kalimat: *he was ill*.
b: He stayed home **because of his illness**.|Benda: *his illness*.
x: *Since* juga bisa berarti "sejak", dan *as* juga bisa berarti "ketika" atau "seperti". Lihat isi kalimatnya.
t: The plants died ___ the soil was too dry.|because|because of|*The soil was too dry* punya subjek dan predikat.
t: The game was stopped ___ heavy rain.|because of|because|*Heavy rain* hanya benda.
t: ___ gold is rare, it is expensive.|Since|Due to|*Gold is rare* punya subjek dan predikat. *Since* di sini berarti "karena".
#sambung.lawan|Although, even though dan despite, in spite of
r: *although, even though, though* + subjek + verb; *despite, in spite of* + benda
a: Keduanya berarti "walaupun". *Although* diikuti kalimat, *despite* diikuti benda atau *-ing*.
a: Kalau sudah ada *although*, jangan menambah *but* di kalimat yang sama.
k: Cek arti dulu: apakah hasilnya berlawanan dengan dugaan? Lalu cek bentuk sesudahnya.
c: **Although** he was tired, he finished the work.|Walaupun lelah, ia menyelesaikan pekerjaannya.
c: **In spite of** the rain, they played.|Walaupun hujan, mereka tetap bermain.
b: **Although** she is small, she is strong.|Tanpa *but*.
b: She is small, **but** she is strong.|Tanpa *although*.
x: *Despite of* tidak ada. Yang benar *despite* atau *in spite of*.
t: ___ the house is old, it is warm in winter.|Although|In spite of|*The house is old* punya subjek dan predikat.
t: ___ its age, the clock still works.|Despite|Although|*Its age* hanya benda.
t: Although the test was long, ___ finished early.|everyone|but everyone|*Although* sudah menyambung, jadi *but* tidak perlu.
#sambung.waktu|When, while, before, after, until dan during
r: *when, while, as, before, after, until* + subjek + verb; *during, by, prior to* + benda
a: *During* berarti "selama" dan hanya diikuti benda. *When* dan *while* diikuti kalimat, atau langsung *-ing* kalau subjeknya sama: *while working*.
a: *Until* berarti "sampai". *By the time* berarti "pada saat ... sudah".
k: Lihat bentuk sesudahnya, lalu urutan kejadiannya: bersamaan, lebih dulu, atau sesudahnya.
c: **While** the soup cooked, she set the table.|Sementara supnya dimasak, ia menata meja.
c: **During** the night, the wind stopped.|Selama malam itu, anginnya berhenti.
b: He slept **during** the film.|*The film* benda.
b: He slept **while** we watched the film.|*We watched* subjek dan predikat.
x: *Until* dan *not* sering berpasangan: *did not open until 1950* berarti baru dibuka tahun 1950.
t: The birds left ___ winter began.|before|during|*Winter began* punya subjek dan predikat.
t: Nobody spoke ___ the meal.|during|while|*The meal* hanya benda.
t: The town had no school ___ 1920.|until|when|Keadaannya berlangsung sampai 1920, jadi *until*.
#sambung.tujuan|So that, in order to, to
r: *so that* + subjek + *can, could, will, would* + V1; *to, in order to, so as to* + V1
a: *So that* berarti "supaya" dan diikuti kalimat, biasanya dengan *can* atau *will*. *To* dan *in order to* berarti "untuk" dan langsung diikuti V1.
k: Lihat kata sesudah titik-titik. Ada subjek: *so that*. Langsung V1: *to* atau *in order to*.
c: He spoke slowly **so that** we could understand.|Ia berbicara pelan supaya kami bisa mengerti.
c: She saved money **to buy** a horse.|Ia menabung untuk membeli kuda.
b: They left early **so that** they would not be late.|Ada subjek *they*.
b: They left early **in order not to** be late.|Tanpa subjek, langsung V1.
x: *For* + V1 tidak dipakai untuk tujuan. *For to buy* dan *for buy* salah.
t: The farmer built a wall ___ the sheep could not escape.|so that|in order to|Ada subjek *the sheep*, jadi *so that*.
t: The boy climbed the tree ___ the nest.|to see|for see|Tujuan tanpa subjek: *to* + V1.
#sambung.beda|While, whereas dan unlike
r: kalimat + *while, whereas* + kalimat; *unlike* + benda + koma + kalimat
a: *While* dan *whereas* membandingkan dua kalimat yang berbeda, artinya "sedangkan". *Unlike* berarti "tidak seperti" dan diikuti benda.
k: Cari dua subjek yang dibandingkan. Kalau keduanya punya predikat sendiri, pilih *while* atau *whereas*.
c: Cats like to be alone, **whereas** dogs like company.|Kucing suka sendirian, sedangkan anjing suka ditemani.
c: **Unlike** his brother, he cannot swim.|Tidak seperti saudaranya, ia tidak bisa berenang.
b: **While** some birds sing, others are silent.|*Some birds sing* punya predikat.
b: **Unlike** other birds, this one is silent.|*Other birds* hanya benda.
x: *While* juga bisa berarti "ketika". Kalau isinya dua hal yang berbeda, artinya "sedangkan".
t: The north is dry, ___ the south is wet.|whereas|unlike|*The south is wet* punya subjek dan predikat.
t: ___ most metals, mercury is liquid at room temperature.|Unlike|While|*Most metals* hanya benda.
#sambung.syarat|If, unless, as long as, whether
r: *if, unless, as long as* + subjek + verb
a: *If* berarti "kalau", *unless* berarti "kecuali kalau", *as long as* berarti "selama" atau "asalkan". Semuanya diikuti kalimat.
a: *Whether* berarti "apakah" atau "entah ... atau". Kata ini tidak menyatakan syarat.
k: Cek apakah bagian itu syarat untuk bagian lainnya. *Unless* sudah mengandung arti tidak, jadi jangan menambah *not*.
c: The seeds will grow **if** you water them.|Bijinya akan tumbuh kalau kamu menyiramnya.
c: The ice will not melt **unless** it gets warmer.|Esnya tidak akan mencair kecuali kalau udaranya lebih hangat.
b: **Unless** it rains, we will walk.|Sama dengan *if it does not rain*.
b: **If** it rains, we will stay.|Syarat biasa.
t: The machine will not start ___ you press both buttons.|unless|without|Sesudahnya ada subjek dan predikat. *Without* diikuti benda.
t: You may stay ___ you are quiet.|as long as|as long|Bentuk lengkapnya *as long as*.
#sambung.setara|And, but, or, yet, nor, so
r: kalimat, *and, but, or, yet, so* + kalimat; kalimat negatif, *nor* + kata bantu + subjek
a: Kata ini menyambung dua bagian yang setara. *But* dan *yet* berarti "tetapi", *or* berarti "atau" atau "kalau tidak", *so* berarti "jadi".
a: *Nor* berarti "dan juga tidak". Sesudahnya kata bantu ditulis di depan subjek: *nor do they*.
k: Lihat apakah dua bagiannya sama bentuknya dan di antaranya hanya ada koma. *However* tidak bisa dipakai di antara dua kalimat dengan koma saja.
c: The coat was old, **but** it was warm.|Mantelnya tua, tetapi hangat.
c: He does not smoke, **nor** does he drink.|Ia tidak merokok, dan juga tidak minum minuman keras.
b: It was cold, **yet** nobody left.|Koma, lalu *yet*.
b: It was cold; **however**, nobody left.|Titik koma, lalu *however* dengan koma.
t: Hurry, ___ you will miss the train.|or|unless|Artinya "kalau tidak", jadi *or*.
t: The soup was hot, ___ it had no taste.|but|despite|Sesudahnya kalimat lengkap dan artinya berlawanan, jadi *but*.
t: She cannot read, ___ can she write.|nor|and not|Kata bantu *can* di depan subjek menandakan *nor*.
#sambung.adverb|However, therefore, nevertheless
r: kalimat; *however, therefore, nevertheless*, kalimat
a: Kata ini menghubungkan arti dua kalimat, tetapi bukan kata sambung. Kalau letaknya di antara dua kalimat, di depannya ada titik atau titik koma, dan di belakangnya koma. Kata ini juga bisa disisipkan di tengah: *The ship, however, arrived*.
a: *However* dan *nevertheless* menandai hal yang berlawanan. *Therefore* dan *as a result* menandai akibat.
k: Cari tanda titik koma di depan dan koma di belakang. Kalau ada, pilih kata dari kelompok ini.
c: The storm was strong; **nevertheless**, the ship arrived.|Badainya kuat. Walaupun begitu, kapalnya tiba.
c: The road was closed; **therefore**, the bus took a longer route.|Jalannya ditutup. Karena itu, busnya mengambil rute yang lebih panjang.
b: The road was bad; **therefore**, we went by boat.|Titik koma, lalu koma.
b: The road was bad, **so** we went by boat.|Koma saja, jadi *so*.
t: The food was cheap; ___, it was very good.|however|although|Ada titik koma di depan dan koma di belakang, jadi *however*.
t: The well was dry; ___, the family moved.|therefore|because|Menyatakan akibat dengan titik koma dan koma: *therefore*.
#sambung.so|So ... that dan such ... that
r: *so* + kata sifat atau kata keterangan + *that*; *such* + (*a*) + kata sifat + benda + *that*
a: Pola ini berarti "begitu ... sampai". *So* diikuti kata sifat atau kata keterangan, *such* diikuti benda.
k: Kalau ada *so* atau *such*, cari *that* dengan akibatnya. Bukan *than*, *as*, atau *which*.
c: The box was **so heavy that** nobody could lift it.|Kotaknya begitu berat sampai tidak ada yang bisa mengangkatnya.
c: It was **such a cold night that** the river froze.|Malam itu begitu dingin sampai sungainya membeku.
b: **so** dark that we got lost|*Dark* kata sifat.
b: **such** darkness that we got lost|*Darkness* benda.
x: *Too ... to* berarti "terlalu ... untuk": *too heavy to lift*. Pola ini tidak memakai *that*.
t: The lake is ___ clear that you can see the bottom.|so|such|*Clear* kata sifat, jadi *so*.
t: It was so hot ___ the paint melted.|that|as|*So* + kata sifat berpasangan dengan *that*.
=partisip
tujuan: Memilih -ing atau V3 untuk menjelaskan benda, dengan satu pertanyaan: bendanya melakukan atau dikenai tindakan?
#partisip.v3|V3 di belakang benda
r: benda + V3 + keterangan + predikat
a: V3 yang langsung ditulis di belakang benda berarti bendanya dikenai tindakan: *a letter written by hand*, "surat yang ditulis tangan".
a: Bentuk penuhnya memakai penghubung dan *be*: *a letter that was written by hand*. Keduanya boleh dihilangkan, tetapi harus dua-duanya.
k: Cari dulu predikat kalimatnya. Kalau sudah ada, bagian kosong hanya penjelas. Sesudahnya sering ada *by*, *in*, atau *from*.
c: The bread **baked** here is famous.|Roti yang dipanggang di sini terkenal.
c: The houses **damaged** by the storm were repaired.|Rumah yang rusak karena badai diperbaiki.
b: The story **told** by the old man was true.|Cerita *diceritakan*: V3.
b: The old man **telling** the story was blind.|Orang tua itu yang *bercerita*: *-ing*.
x: V3 dan V2 sering sama bentuknya: *found*, *built*, *made*. Lihat predikat lain di kalimat itu untuk tahu tugasnya.
t: The fish ___ in this lake are small.|caught|catching|Ikan ditangkap orang, jadi V3. Predikatnya sudah ada, *are*.
t: The wall ___ in 1850 is still strong.|built|was built|Predikatnya sudah ada, *is*. Jadi cukup V3 tanpa *was*.
#partisip.ing|Bentuk -ing di belakang benda
r: benda + V-*ing* + keterangan + predikat
a: *-ing* yang ditulis di belakang benda berarti bendanya sendiri yang melakukan: *the man standing there*, "orang yang berdiri di sana".
a: Bentuk penuhnya *the man who is standing there* atau *the man who stands there*.
k: Cari dulu predikat kalimatnya. Lalu tanya: bendanya melakukan sendiri? Kalau sesudahnya ada objek, biasanya *-ing*.
c: The river **crossing** the city is clean.|Sungai yang melintasi kota itu bersih.
c: Students **living** far away come by bus.|Siswa yang tinggal jauh datang naik bus.
b: a road **leading** to the sea|Jalannya menuju laut: *-ing*.
b: a road **closed** by snow|Jalannya ditutup salju: V3.
x: Verb tanpa objek seperti *live*, *exist*, *consist*, *flow* tidak punya pasif, jadi sebagai penjelas memakai *-ing*.
t: Birds ___ near the sea eat fish.|living|live|Predikatnya sudah ada, *eat*. Burungnya yang tinggal, jadi *-ing*.
t: The path ___ to the temple is steep.|leading|led|Jalannya sendiri yang menuju kuil, jadi *-ing*.
#partisip.depanv3|V3 di depan kalimat
r: V3 + keterangan, subjek + predikat
a: Bagian di depan koma tanpa subjek selalu menjelaskan subjek sesudah koma. Kalau subjek itu dikenai tindakan, dipakai V3.
k: Lihat subjek sesudah koma, lalu tanya: ia melakukan atau dikenai tindakan? *Built in 1900, the house ...*: rumahnya dibangun, jadi V3.
c: **Written** in simple English, the book is easy to read.|Karena ditulis dalam bahasa Inggris sederhana, buku itu mudah dibaca.
c: **Surrounded** by water, the castle was safe.|Karena dikelilingi air, istana itu aman.
b: **Painted** in 1700, the picture is still bright.|Lukisannya dilukis orang: V3.
b: **Painting** the picture, he used only three colors.|Ia yang melukis: *-ing*.
x: Subjek sesudah koma harus benar-benar yang dijelaskan. *Built in 1900, he bought the house* salah, karena artinya orang itu yang dibangun.
t: ___ by her teacher, the girl kept writing.|Praised|Praising|Anak itu dipuji gurunya, jadi V3.
t: ___ in a cool place, the fruit stays fresh.|Kept|It is kept|Di depan koma cukup keterangan tanpa subjek. Buahnya disimpan orang, jadi V3.
#partisip.depaning|Bentuk -ing di depan kalimat
r: V-*ing* + keterangan, subjek + predikat
a: Kalau subjek sesudah koma yang melakukan tindakan di depan, dipakai *-ing*. Artinya sering "sambil", "ketika", atau "karena".
k: Tanya: siapa yang melakukan tindakan di depan koma? Kalau subjek sesudah koma, pilih *-ing*.
c: **Walking** home, she found a ring.|Ketika berjalan pulang, ia menemukan cincin.
c: **Knowing** the danger, they turned back.|Karena tahu bahayanya, mereka kembali.
b: **Seeing** the dog, the cat ran away.|Kucingnya yang melihat: *-ing*.
b: **Seen** from a distance, the cat looks like a dog.|Kucingnya yang dilihat orang: V3.
t: ___ quietly, the hunter came near the deer.|Moving|Moved|Pemburunya yang bergerak, jadi *-ing*.
t: ___ no money, he walked to work.|Having|Had|Di depan koma tidak ada subjek, jadi dipakai *-ing*.
#partisip.having|Having + V3
r: *having* + V3, subjek + predikat; pasif: *having been* + V3
a: *Having* + V3 dipakai kalau tindakan di depan sudah selesai sebelum tindakan di kalimat utama. Pelakunya sama.
k: Urutkan kejadiannya. Kalau yang di depan jelas selesai lebih dulu, dan subjeknya yang melakukan, pilih *having* + V3.
c: **Having finished** the work, they went home.|Sesudah menyelesaikan pekerjaan, mereka pulang.
c: **Having lost** the key, he waited at the door.|Karena sudah kehilangan kunci, ia menunggu di depan pintu.
b: **Having eaten**, the child fell asleep.|Anak itu yang makan, lebih dulu.
b: **Having been fed**, the child fell asleep.|Anak itu disuapi, lebih dulu.
t: ___ the letter twice, she understood it.|Having read|Having been read|Ia yang membaca surat itu, jadi bentuk aktif.
#partisip.sambung|When, while, if, unless, although, after + -ing atau V3
r: *when, while, if, unless, although* + *-ing* atau V3, subjek + predikat; *before, after* + *-ing*
a: Kalau subjek kedua bagian sama, subjek dan *be* sesudah kata sambung boleh dihilangkan: *when (it is) heated*.
a: Yang tersisa *-ing* kalau subjeknya melakukan, V3 kalau dikenai tindakan. Sesudah *before* dan *after* dipakai *-ing*. Pasifnya *after being* + V3.
k: Sesudah kata sambung tidak ada subjek. Lihat subjek kalimat utama, lalu tanya: melakukan atau dikenai tindakan?
c: **While crossing** the river, he lost his hat.|Ketika menyeberangi sungai, ia kehilangan topinya.
c: **If stored** well, rice lasts for years.|Kalau disimpan dengan baik, beras tahan bertahun-tahun.
b: **When cooking** rice, she adds salt.|Ia yang memasak: *-ing*.
b: **When cooked**, rice becomes soft.|Nasinya dimasak: V3.
x: Kalau subjeknya ditulis, verb-nya harus lengkap: *when it is heated*, bukan *when it heated*.
t: When ___, the metal becomes soft.|heated|heating|Logamnya dipanaskan orang, jadi V3.
t: Before ___ the house, he locked the door.|leaving|left|Sesudah *before* tanpa subjek dipakai *-ing*.
#partisip.sifat|Kata sifat sebagai keterangan
r: kata sifat + keterangan, subjek + predikat; benda + kata sifat + keterangan
a: Kata sifat yang punya keterangan sendiri, seperti *famous for*, *responsible for*, *unknown to*, bisa menjelaskan benda tanpa *who is* atau *which is*.
k: Lihat preposisi sesudah titik-titik: *famous for*, *full of*, *known to*. Predikat kalimatnya sudah ada di tempat lain.
c: **Full** of fish, the lake feeds the whole village.|Karena penuh ikan, danau itu memberi makan seluruh desa.
c: The man **responsible** for the accident ran away.|Orang yang bertanggung jawab atas kecelakaan itu lari.
b: the person **responsible** for the plan|Tanpa *who*: cukup kata sifatnya.
b: the person **who is responsible** for the plan|Dengan *who*: harus ada *is*.
t: ___ for its cheese, the town attracts many visitors.|Famous|It is famous|Di depan koma cukup kata sifat, karena subjeknya ada sesudah koma.
#partisip.akibat|Bentuk -ing sesudah koma di akhir kalimat
r: kalimat lengkap, V-*ing* + keterangan
a: *-ing* di akhir kalimat, sesudah koma, menyatakan akibat atau hal yang terjadi bersamaan: "sehingga ..." atau "sambil ...".
k: Sebelum koma kalimatnya sudah lengkap, dan sesudah koma tidak ada *and* atau subjek baru. Pilih *-ing*.
c: The dam broke, **flooding** the town.|Bendungannya jebol, sehingga kotanya kebanjiran.
c: The factory closed, **leaving** two hundred people without work.|Pabriknya tutup, sehingga dua ratus orang kehilangan pekerjaan.
b: The fire spread, **destroying** the barn.|Satu kalimat, akibatnya memakai *-ing*.
b: The fire spread, **and it destroyed** the barn.|Dua kalimat, jadi butuh *and* dan subjek.
t: The volcano erupted, ___ the village with ash.|covering|it covered|Sesudah koma tidak ada kata sambung, jadi dipakai *-ing*.
#partisip.with|With + benda + -ing atau V3
r: *with* + benda + *-ing* atau V3, kalimat utama
a: *With* membuka keterangan. Benda sesudahnya dijelaskan *-ing* kalau melakukan, dan V3 kalau dikenai tindakan. Tidak ada predikat lengkap di bagian ini.
k: Kalimat dimulai dengan *with* + benda, lalu titik-titik. Jangan memilih bentuk dengan *is* atau subjek baru.
c: **With** his eyes **closed**, he listened to the music.|Dengan mata tertutup, ia mendengarkan musik.
c: **With** the wind **blowing** from the north, the boats stayed in the harbor.|Karena angin bertiup dari utara, perahu-perahu tetap di pelabuhan.
b: with the engine **running**|Mesinnya hidup sendiri: *-ing*.
b: with the door **locked**|Pintunya dikunci orang: V3.
t: With its wings ___, the bird dried itself in the sun.|spread|are spread|Sesudah *with* + benda cukup V3, tanpa *are*.
=aposisi
tujuan: Mengenali frasa benda yang hanya menjelaskan benda lain, supaya tidak tertukar dengan subjek atau predikat.
#aposisi.tengah|Frasa benda di antara dua koma
r: subjek, frasa benda, predikat
a: Benda boleh dijelaskan langsung dengan frasa benda lain di antara dua koma: *Paris, the capital of France, is old*. Keterangan seperti ini disebut aposisi.
a: Di dalamnya tidak ada *is* atau *was*, karena predikat kalimatnya ada sesudah koma kedua.
k: Tutup bagian di antara dua koma. Kalau sisanya sudah menjadi kalimat, yang kosong hanya keterangan: pilih frasa benda saja.
c: Mr. Lee, **our new teacher**, comes from Seoul.|Pak Lee, guru baru kami, berasal dari Seoul.
c: The mango, **a sweet fruit**, grows here.|Mangga, buah yang manis, tumbuh di sini.
b: My uncle, **a doctor**, lives in Medan.|Cukup frasa benda.
b: My uncle, **who is a doctor**, lives in Medan.|Kalau memakai *who*, harus ada *is*.
x: *Who a doctor* dan *which a fruit* salah, karena sesudah *who* dan *which* harus ada verb.
t: Lake Toba, ___, lies in Sumatra.|a very deep lake|is a very deep lake|Predikatnya sudah ada, *lies*. Jadi cukup frasa benda.
t: Mercury, ___ closest to the Sun, has no moon.|the planet|it is the planet|Di antara dua koma cukup frasa benda, tanpa subjek baru.
#aposisi.depan|Frasa benda di depan kalimat
r: frasa benda, subjek + predikat
a: Keterangan berupa frasa benda boleh ditulis di depan. Subjek yang sebenarnya ada sesudah koma, dan harus menunjuk orang atau benda yang sama.
k: Kalimat dimulai dengan frasa benda lalu koma. Periksa bagian sesudah koma: harus ada subjek dan predikat.
c: **A fast runner**, Budi won the race.|Sebagai pelari cepat, Budi memenangkan lomba itu.
c: **The largest city in Japan**, Tokyo has many parks.|Tokyo, kota terbesar di Jepang, punya banyak taman.
b: A skilled cook, **Ana** opened a restaurant.|Subjeknya *Ana*.
b: A skilled cook opened a restaurant.|Tanpa koma, *a skilled cook* sendiri yang menjadi subjek.
x: Jangan menambah *and*, *he*, atau *who* di depan atau di belakang subjek sesudah koma.
t: The oldest boy in the class, ___ helps the others.|Tono|Tono he|Cukup satu subjek untuk *helps*.
t: ___, the whale breathes air.|A mammal|It is a mammal|Di depan koma cukup frasa benda, karena kalimat utamanya mulai dari *the whale*.
#aposisi.artikel|Artikel + kata sifat + benda
r: *a, an* + kata sifat + benda tunggal; *the only, the first* + benda
a: Benda tunggal yang bisa dihitung butuh artikel. Kata sifat ditulis di antara artikel dan bendanya: *a useful tool*.
a: Yang menjelaskan benda harus kata sifat, bukan adverb: *a serious problem*, bukan *a seriously problem*.
k: Periksa tiga hal: ada artikelnya, bendanya tunggal, dan kata di depan benda itu kata sifat.
c: A hammer is **a useful tool**.|Palu adalah alat yang berguna.
c: It was **the only house** on the hill.|Itu satu-satunya rumah di bukit.
b: a **highly** dangerous animal|*Highly* menjelaskan kata sifat *dangerous*.
b: a **dangerous** animal|*Dangerous* menjelaskan benda *animal*.
t: The knife is ___ for cutting bread.|a good tool|good tool|*Tool* benda tunggal yang bisa dihitung, jadi butuh *a*.
t: The bat is ___ that can fly.|the only mammal|only mammal|*Only* di depan benda memakai *the*.
=toing
tujuan: Memilih bentuk kata kerja kedua: to + V1 (infinitif), V1 tanpa to, atau -ing (gerund).
#toing.istilah|Infinitif, gerund, dan verb utama
r: infinitif = *to* + V1; infinitif tanpa *to* = V1; gerund = V-*ing* yang bertugas sebagai benda
a: Dalam satu kalimat biasanya ada satu verb utama yang membawa waktu, misalnya *wants*, *was*, *decided*. Verb seperti ini disebut *finite verb*.
a: Kata kerja lain yang menempel padanya tidak membawa waktu. Bentuknya infinitif (*to go*), V1 (*go*), atau gerund (*going*). Yang menentukan bentuknya kata di depannya.
k: Temukan dulu verb utamanya. Lalu lihat kata tepat sebelum titik-titik: verb, preposisi, kata sifat, atau objek. Dari situ pilih bentuknya.
c: She **wants to sleep**.|Ia ingin tidur.
c: She **enjoys swimming**.|Ia suka berenang.
b: **Swimming** is good exercise.|Gerund: *swimming* menjadi subjek, seperti benda.
b: The boy **swimming** in the river is Adi.|Partisip: *swimming* menjelaskan *the boy*.
b: The boy **is swimming**.|Bagian predikat: *is* yang membawa waktu.
x: Bentuk *-ing* punya tiga tugas: sebagai benda (gerund), sebagai penjelas benda (partisip), dan bagian predikat sesudah *be*.
t: He hopes ___ a doctor.|to become|becomes|*Hopes* sudah verb utama. Sesudahnya dipakai *to* + V1.
#toing.verbto|Verb + to + V1
r: *want, decide, learn, plan, hope, tend, refuse, attempt, agree* + *to* + V1
a: Sesudah verb seperti ini dipakai *to* + V1. Artinya sering menunjuk hal yang akan atau ingin dilakukan.
k: Lihat verb tepat sebelum titik-titik. Kalau ada di daftar ini, pilih *to* + V1.
c: They **decided to wait**.|Mereka memutuskan untuk menunggu.
c: The boy **learned to swim**.|Anak itu belajar berenang.
b: He **plans to sell** the farm.|*Plan* + *to* + V1.
b: He **avoids selling** the farm.|*Avoid* + *-ing*.
t: The old man refused ___ the money.|to take|taking|*Refuse* diikuti *to* + V1.
t: Iron tends ___ in wet air.|to rust|rusting|*Tend* diikuti *to* + V1.
#toing.verbing|Verb + -ing
r: *avoid, enjoy, finish, consider, practice, suggest, keep, have difficulty* + V-*ing*
a: Sesudah verb seperti ini dipakai *-ing*. Kalau subjeknya dikenai tindakan, dipakai *being* + V3: *avoid being seen*.
k: Lihat verb tepat sebelum titik-titik. *Avoid*, *consider*, *practice*, dan *finish* adalah yang paling sering muncul.
c: She **finished reading** the letter.|Ia selesai membaca surat itu.
c: They **had difficulty finding** water.|Mereka kesulitan menemukan air.
b: The cat avoids **touching** water.|Kucing yang menyentuh: aktif.
b: The cat avoids **being touched**.|Kucing disentuh orang: pasif.
t: The team considered ___ the game.|stopping|to stop|*Consider* diikuti *-ing*.
t: He practices ___ every morning.|singing|to sing|*Practice* diikuti *-ing*.
#toing.duaarti|Stop, remember, forget, try: artinya berubah
r: *stop* + V-*ing* (berhenti melakukan); *stop* + *to* + V1 (berhenti supaya bisa melakukan)
a: Beberapa verb boleh diikuti *-ing* atau *to* + V1, tetapi artinya berbeda. *Remember* + *-ing*: ingat pernah melakukan. *Remember* + *to*: ingat harus melakukan.
a: *Begin*, *start*, *continue*, *like* boleh dua-duanya dan artinya hampir sama.
k: Tanya: kegiatan itu sudah terjadi, atau baru akan dilakukan? Yang sudah terjadi memakai *-ing*, yang akan dilakukan memakai *to* + V1.
c: He **stopped smoking**.|Ia berhenti merokok.
c: He **stopped to smoke**.|Ia berhenti berjalan supaya bisa merokok.
b: I **remember locking** the door.|Saya ingat sudah menguncinya.
b: **Remember to lock** the door.|Jangan lupa menguncinya.
x: *Used to* + V1 berarti dulu sering. *Be used to* + *-ing* berarti sudah terbiasa.
t: The factory stopped ___ cars, so the workers lost their jobs.|making|to make|Kegiatan membuat mobil berhenti, jadi *-ing*.
#toing.objto|Verb + objek + to + V1
r: *allow, enable, cause, require, want, ask, teach* + objek + *to* + V1
a: Objeknya yang melakukan verb kedua: *The law allows people to vote*, "orang yang memilih".
a: *Help* boleh dua-duanya: *help people to learn* atau *help people learn*.
k: Ada verb, lalu benda, lalu titik-titik. Cek apakah verb-nya termasuk kelompok ini.
c: The rain **caused the river to rise**.|Hujan membuat sungainya naik.
c: The teacher **asked us to be** quiet.|Guru itu meminta kami diam.
b: They **allow** visitors **to enter**.|Aktif: objeknya *visitors*.
b: Visitors **are allowed to enter**.|Pasif: *to* tetap ada.
t: Good roads enable farmers ___ their fruit in the city.|to sell|selling|*Enable* + objek + *to* + V1.
t: The heat caused the ice ___.|to melt|melted|*Cause* + objek + *to* + V1.
#toing.make|Make, let, see, hear + objek + V1
r: *make, let, have* + objek + V1; *see, hear, watch* + objek + V1 atau V-*ing*
a: Sesudah *make* dan *let* + objek dipakai V1 tanpa *to*. Sesudah *see*, *hear*, *watch* boleh V1 atau *-ing*.
a: Dalam bentuk pasif *make* memakai *to* lagi: *They made him leave*, tetapi *He was made to leave*. *Let* biasanya diganti *be allowed to*: *He was allowed to leave*.
k: Lihat verb di depan objeknya. Kalau *make* atau *let*, jangan memakai *to*.
c: The smell **made me feel** sick.|Baunya membuat saya mual.
c: We **heard the bell ring**.|Kami mendengar loncengnya berbunyi.
b: The coach **made us run**.|Aktif: V1 tanpa *to*.
b: We **were made to run**.|Pasif: memakai *to*.
t: The story made the children ___.|laugh|to laugh|*Make* + objek + V1, tanpa *to*.
#toing.prep|Preposisi + -ing, termasuk to sebagai preposisi
r: preposisi (*by, for, in, of, without, after*) + V-*ing* atau benda; *accustomed to, devoted to, the key to* + V-*ing* atau benda
a: Kata kerja sesudah preposisi memakai *-ing*. Preposisi juga boleh langsung diikuti benda.
a: *To* kadang preposisi, bukan penanda V1, misalnya di *be used to*, *be accustomed to*, *devote ... to*, *the key to*, *look forward to*.
k: Lihat kata tepat sebelum titik-titik. Untuk *to*, coba ganti dengan benda: *accustomed to cold weather* bisa, jadi *to* di situ preposisi.
c: He left **without saying** a word.|Ia pergi tanpa berkata apa-apa.
c: She is **used to getting** up early.|Ia terbiasa bangun pagi.
b: She is used to **living** alone.|Terbiasa: *to* preposisi.
b: She used to **live** alone.|Dulu: *used to* + V1.
t: Birds keep warm by ___ their feathers.|raising|raise|Sesudah preposisi *by* dipakai *-ing*.
t: The singer devoted her life to ___ poor children.|helping|help|*To* sesudah *devoted her life* preposisi, jadi *-ing*.
#toing.tujuan|To + V1 untuk tujuan
r: kalimat + *to* + V1; *in order to* + V1
a: *To* + V1 sesudah kalimat yang sudah lengkap menjawab pertanyaan "untuk apa?". *In order to* artinya sama.
k: Kalimat sebelum titik-titik sudah punya predikat dan objek, dan bagian sesudahnya menyatakan tujuan. Pilih *to* + V1, bukan *for* + V1.
c: He went to the river **to catch** fish.|Ia pergi ke sungai untuk menangkap ikan.
c: **In order to save** water, they wash at night.|Untuk menghemat air, mereka mencuci pada malam hari.
b: a knife **to cut** bread|Tujuan dengan *to* + V1.
b: a knife **for cutting** bread|Kegunaan dengan *for* + *-ing*.
t: The farmer built a fence ___ the goats out.|to keep|for keep|Tujuan memakai *to* + V1.
#toing.sifat|Kata sifat atau benda + to + V1
r: *able, easy, ready, likely* + *to* + V1; *the way, the first, an agreement, the purpose is* + *to* + V1; *capable of* + V-*ing*
a: Sesudah kata sifat seperti *able* dan *easy*, dan sesudah benda seperti *way* dan *the first*, dipakai *to* + V1.
a: *Capable* berbeda: pasangannya *of* + *-ing*.
k: Lihat kata sifat atau benda tepat sebelum titik-titik. *Able* memakai *to*, *capable* memakai *of*.
c: The child is **able to read**.|Anak itu bisa membaca.
c: She was **the first to arrive**.|Ia yang pertama tiba.
b: He is **able to lift** the box.|*Able* + *to* + V1.
b: He is **capable of lifting** the box.|*Capable* + *of* + *-ing*.
t: The easiest way ___ the island is by boat.|to reach|reaching|*The way* diikuti *to* + V1.
#toing.it|It ... to + V1
r: *it is* + kata sifat + *to* + V1; *make it* + kata sifat + *to* + V1; *it takes* + orang + waktu + *to* + V1
a: *It* di sini hanya pengisi tempat. Isi yang sebenarnya *to* + V1 di belakang: *It is hard to sleep*, "tidur itu sulit".
a: Pelakunya ditulis dengan *for*: *It is hard for babies to sleep*.
k: Ada *it is*, *make it*, atau *it takes*, lalu kata sifat atau waktu. Yang dicari *to* + V1.
c: It is dangerous **to swim** here.|Berenang di sini berbahaya.
c: The map makes it easy **to find** the house.|Peta itu memudahkan kita menemukan rumahnya.
b: It took him an hour **to walk** home.|Dengan *it took*.
b: **Walking** home took him an hour.|Dengan gerund sebagai subjek.
t: It is impossible ___ the top in one day.|to reach|reach|*It is* + kata sifat + *to* + V1.
#toing.subjek|Kegiatan sebagai subjek
r: V-*ing* + keterangan + predikat tunggal
a: Kalau yang dibicarakan sebuah kegiatan, subjeknya memakai *-ing* (gerund). Satu kegiatan dihitung tunggal.
k: Predikatnya sudah ada, dan di depannya tidak ada subjek. Kalau artinya kegiatan, pilih *-ing*.
c: **Cooking** rice takes twenty minutes.|Menanak nasi butuh dua puluh menit.
c: **Learning** two languages at once is possible.|Belajar dua bahasa sekaligus itu mungkin.
b: **Reading** books is useful.|Kegiatan: tunggal, *is*.
b: Books **are** useful.|Benda: jamak, *are*.
t: ___ early helps farmers avoid the heat.|Starting|Start|*Helps* butuh subjek. Kegiatan memakai *-ing*.
=paralel
tujuan: Menyamakan bentuk kata dalam daftar, pasangan kata sambung, dan perbandingan.
#paralel.daftar|A, B, and C harus sama bentuknya
r: A, B, *and* C: semuanya benda, semuanya verb, semuanya kata sifat, atau semuanya *-ing*
a: Bagian yang disambung *and*, *but*, atau *or* punya tugas yang sama di kalimat, jadi bentuknya juga sama.
k: Lihat bagian pertama dan kedua di daftar, bukan hanya yang terakhir. Tentukan bentuknya, lalu pilih yang sama.
c: She likes **reading, singing, and cooking**.|Ia suka membaca, bernyanyi, dan memasak.
c: The box is **old, heavy, and dirty**.|Kotak itu tua, berat, dan kotor.
b: He came **to eat, to talk, and to rest**.|Semuanya *to* + V1.
b: He came **to eat, talk, and rest**.|*To* cukup sekali di depan. Keduanya benar.
x: Yang harus sama bentuk tata bahasanya, bukan panjangnya: *a house, a car, and the boat that he bought* tetap sejajar.
t: The soup was hot, thick, and ___.|salty|salt|*Hot* dan *thick* kata sifat, jadi *salty*.
t: The farmer feeds the cows, cleans the barn, and ___ the milk.|sells|selling|*Feeds* dan *cleans* verb dengan *-s*, jadi *sells*.
t: The job requires patience, skill, and ___.|good eyes|to see well|*Patience* dan *skill* kata benda, jadi yang terakhir juga benda.
#paralel.pasangan|Both ... and, not only ... but also, either ... or
r: *both* A *and* B; *not only* A *but also* B; *either* A *or* B; *neither* A *nor* B; *whether* A *or* B
a: Kata di pasangan ini tidak boleh ditukar. Bentuk sesudah kata pertama juga harus sama dengan bentuk sesudah kata kedua.
k: Cari kata pertamanya di kalimat: *both*, *not only*, *either*, *neither*, atau *whether*. Lalu pilih pasangannya dan samakan bentuk sesudahnya.
c: The island has **neither** roads **nor** electricity.|Pulau itu tidak punya jalan maupun listrik.
c: He speaks **not only** French **but also** Arabic.|Ia tidak hanya bisa berbahasa Prancis, tetapi juga Arab.
b: **both** to teach **and** to learn|*To* + V1 di kedua sisi.
b: **both** in Asia **and** in Africa|Preposisi di kedua sisi.
t: The bridge is used both by cars ___ by trains.|and|or|*Both* berpasangan dengan *and*.
t: The plant grows not only in sand ___ in salt water.|but also|and also|*Not only* berpasangan dengan *but also*.
#paralel.not|Not A but B, atau A, not B
r: *not* A *but* B; A *but not* B; A, *not* B
a: Dua hal dipertentangkan: bukan yang satu, melainkan yang lain. Bentuk A dan B harus sama, termasuk preposisinya.
k: Cari *not* tanpa *only*. Pasangannya *but*. Samakan preposisi sesudah *not* dan sesudah *but*.
c: The box is made **not of wood but of stone**.|Kotak itu terbuat bukan dari kayu, melainkan dari batu.
c: He came on Monday, **not on Friday**.|Ia datang hari Senin, bukan hari Jumat.
b: **not** in the house **but** in the garden|Preposisi *in* di kedua sisi.
b: **not only** in the house **but also** in the garden|Dengan *only*, artinya dua-duanya.
t: The cave was formed not by wind ___ by water.|but|and|*Not by wind* dipertentangkan dengan *by water*, jadi *but*.
#paralel.dua|Dua bagian dengan and atau but
r: bagian 1 + *and, but* + bagian 2 dengan bentuk yang sama
a: Walaupun hanya dua, bagian yang disambung tetap harus sejajar: *slowly but clearly*, *with stones but without mortar*.
k: Lihat kata tepat sebelum *and* atau *but*, tentukan bentuknya, lalu cari bentuk yang sama sesudahnya.
c: He spoke **slowly but clearly**.|Ia berbicara pelan tetapi jelas.
c: The guide was **friendly and patient**.|Pemandunya ramah dan sabar.
b: She is **rich but unhappy**.|Kata sifat dan kata sifat.
b: She lives **richly but unhappily**.|Adverb dan adverb.
t: The machine works quietly and ___.|quickly|quick|*Quietly* adverb, jadi *quickly*.
#paralel.banding|Dua hal yang dibandingkan harus sama bentuknya
r: *to* + V1 ... *than to* + V1; V-*ing* ... *than* V-*ing*; *prefer* V-*ing to* V-*ing*
a: Bagian sebelum dan sesudah *than* harus sama bentuknya. Begitu juga dua pilihan di *prefer A to B*.
k: Cari bentuk kegiatan yang pertama: *to* + V1 atau *-ing*. Sesudah *than* atau *to*, pakai bentuk yang sama.
c: It is easier **to break** a glass than **to make** one.|Memecahkan gelas lebih mudah daripada membuatnya.
c: He prefers **walking** to **driving**.|Ia lebih suka berjalan daripada menyetir.
x: *To* yang kedua kadang dihilangkan: *It is easier to start than (to) finish*. Yang tidak boleh adalah mencampur *to* + V1 dengan *-ing*.
b: **Buying** a house costs more than **renting** one.|*-ing* dan *-ing*.
b: It costs more **to buy** a house than **to rent** one.|*To* + V1 dan *to* + V1.
t: It is cheaper to walk than ___ the bus.|to take|taking|Bagian pertama *to walk*, jadi *to take*.
=banding
tujuan: Memilih bentuk perbandingan dan pasangannya: than, as, the most, atau the ... the.
#banding.than|Lebih dari: -er atau more + than
r: kata sifat + *-er than*; *more* + kata sifat panjang + *than*
a: Untuk membandingkan dua hal, kata sifat pendek memakai *-er* dan kata sifat panjang memakai *more*. Pasangannya *than*.
a: Jangan memakai *more* dan *-er* bersama-sama: *more higher* salah.
k: Cari *than* atau hal kedua yang dibandingkan. Kalau ada, pilih bentuk *-er* atau *more*. *Much*, *far*, dan *slightly* boleh ditulis di depannya.
c: Iron is **heavier than** wood.|Besi lebih berat daripada kayu.
c: This book is **more interesting than** that one.|Buku ini lebih menarik daripada yang itu.
b: The river is **longer than** the canal.|Dua hal: *longer than*.
b: The river is **the longest** in the country.|Dari semua: *the longest*.
x: Yang tidak beraturan: *good, better, best*; *bad, worse, worst*; *far, farther, farthest*.
t: The new lamp is ___ than the old one.|brighter|brightest|Ada *than*, jadi *brighter*.
t: This road is ___ than the other.|more dangerous|dangerouser|*Dangerous* kata panjang, jadi memakai *more*.
#banding.paling|Paling: -est atau the most
r: *the* + kata sifat *-est*; *the most* + kata sifat panjang; *the* + kata sifat *-er* (atau *the more* + kata sifat panjang) + *of the two*
a: Bentuk paling dipakai untuk satu dari tiga atau lebih. Kelompoknya sering disebut dengan *of all*, *in the world*, atau *among*.
a: Kalau hanya ada dua, dipakai *the* + bentuk perbandingan: *the older of the two*.
k: Cari kelompoknya: *of the seven continents*, *in the country*. Lalu hitung: dua atau lebih dari dua?
c: It is **the oldest** tree in the park.|Itu pohon tertua di taman.
c: Of the two sisters, Rina is **the taller**.|Dari dua bersaudara itu, Rina yang lebih tinggi.
b: **the larger** of the two boxes|Dua: bentuk perbandingan.
b: **the largest** of the three boxes|Tiga: bentuk paling.
t: Of all the students, Budi runs ___.|the fastest|faster|Kelompoknya *all the students*, lebih dari dua.
t: Of the two roads, this one is ___.|the shorter|the shortest|Hanya dua, jadi *the shorter*.
#banding.as|Sama: as ... as, dan kelipatan
r: *as* + kata sifat atau adverb + *as*; *twice, half, three times* + *as* ... *as*
a: *As ... as* berarti "sama ... dengan". Kedua *as* harus ada, dan di tengahnya dipakai bentuk biasa, bukan *-er*.
a: Dengan benda: *as much water as* untuk yang tidak bisa dihitung, *as many books as* untuk yang bisa dihitung.
a: Ukuran yang sama juga bisa ditulis *the same* + benda + *as*: *the same size as*.
k: Kalau ada *twice*, *half*, *nearly*, *almost*, atau *not nearly* di depan titik-titik, cari *as ... as* yang lengkap.
c: The boy is **as tall as** his father.|Anak itu setinggi ayahnya.
c: The new house is **twice as large as** the old one.|Rumah baru itu dua kali lebih besar.
b: **as** old **as** the town|Bentuk biasa di antara dua *as*.
b: old**er than** the town|Bentuk *-er* dengan *than*.
x: *As ... than* dan *more ... as* salah, karena pasangannya tercampur.
t: The lake is almost ___ the sea.|as salty as|as salty than|Pasangan *as* adalah *as*.
t: The train is three times ___ the bus.|as fast as|faster as|Kelipatan memakai *as ... as*.
#banding.the|The more ..., the more ...
r: *the* + perbandingan + subjek + verb, *the* + perbandingan + subjek + verb
a: Pola ini berarti "makin ..., makin ...". Kedua bagian dimulai dengan *the* dan bentuk perbandingan.
a: Bentuknya mengikuti tugasnya: kata sifat kalau menjelaskan benda (*the colder the air is*), adverb kalau menjelaskan verb (*the more slowly it moves*).
k: Kalimat dimulai dengan *the* + perbandingan, lalu ada koma. Bagian sesudah koma juga harus dimulai dengan *the*.
c: **The older** the wine, **the better** it tastes.|Makin tua anggurnya, makin enak rasanya.
c: **The longer** you wait, **the harder** the decision becomes.|Makin lama kamu menunggu, makin sulit keputusannya.
b: **The more** you read, **the more** you know.|Dua-duanya memakai *the*.
b: You know **more** when you read **more**.|Kalimat biasa, tanpa *the*.
t: The longer we waited, ___ we became.|the colder|colder|Bagian kedua juga butuh *the*.
t: The harder he works, ___ he sleeps.|the more deeply|the deeper sleep|Yang dijelaskan verb *sleeps*, jadi adverb.
#banding.that|That of dan those of
r: benda tunggal ... *than that of* ...; benda jamak ... *than those of* ...
a: Yang dibandingkan harus sejenis: cuaca dengan cuaca, bukan cuaca dengan kota. Supaya bendanya tidak diulang, dipakai *that* untuk tunggal dan *those* untuk jamak.
k: Ada *of* atau *in* sesudah titik-titik. Cari benda yang dibandingkan, lalu hitung: tunggal atau jamak?
c: The price of gold is higher than **that of** silver.|Harga emas lebih tinggi daripada harga perak.
c: The legs of a horse are longer than **those of** a dog.|Kaki kuda lebih panjang daripada kaki anjing.
b: the **climate** of Java ... **that** of Bali|Tunggal: *that*.
b: the **roads** of Java ... **those** of Bali|Jamak: *those*.
t: The population of India is larger than ___ of Japan.|that|those|Yang dibandingkan *population*, tunggal.
t: The eggs of a hen are smaller than ___ of a duck.|those|that|Yang dibandingkan *eggs*, jamak.
#banding.any|Any other, all of, either
r: *-er than any other* + benda tunggal; *-er than all of the* + benda
a: *Any other* berarti "yang lain mana pun" dan diikuti benda tunggal: *taller than any other building*.
a: *All of* dipakai untuk semuanya sekaligus. *Either* dipakai untuk salah satu dari dua.
k: Lihat bentuk benda sesudahnya dan apakah ada *of*. *Every* dan *whole* tidak bisa langsung diikuti *of*.
c: She sings better than **any other student** in the class.|Ia bernyanyi lebih baik daripada siswa lain mana pun di kelas.
c: This lake is deeper than **any other lake** in the country.|Danau ini lebih dalam daripada danau lain mana pun di negara itu.
b: older than **any other** tree|Benda tunggal: *tree*.
b: older than **all the other** trees|Benda jamak: *trees*.
t: The tower is higher than ___ in the city.|any other building|any others building|*Any other* diikuti benda tunggal, tanpa *-s* pada *other*.
#banding.bantu|Than ... does, than ... is
r: verb biasa ... *than* + subjek + *do, does, did*; *be* ... *than* + subjek + *is, are, was*
a: Supaya predikat tidak diulang, bagian kedua cukup memakai kata bantunya. Kata bantunya mengikuti verb di bagian pertama.
k: Cari verb pertama. Kalau *is* atau *are*, bagian kedua memakai *is* atau *are*. Kalau verb biasa seperti *runs*, pakai *does* atau *do*.
c: A dog **runs** faster than a cat **does**.|Anjing berlari lebih cepat daripada kucing.
c: Lead **is** heavier than iron **is**.|Timbal lebih berat daripada besi.
b: He **eats** more than I **do**.|Verb biasa: *do*.
b: He **is** older than I **am**.|*Be*: *am*.
t: A whale lives longer than a shark ___.|does|is|Verb pertama *lives*, jadi *does*.
#banding.adverb|Perbandingan untuk kata sifat atau untuk verb
r: benda + *be* + *quicker*; verb + *more quickly*
a: Kalau yang dijelaskan verb, dipakai adverb: *more quickly*, *more easily*. Kalau yang dijelaskan benda, dipakai kata sifat.
k: Cari kata yang dijelaskan. Kalau verb seperti *grow* atau *move*, pilih bentuk *more* + *-ly*.
c: The plant grows **more slowly** in winter.|Tanaman itu tumbuh lebih lambat pada musim dingin.
c: The new train runs **more quietly** than the old one.|Kereta yang baru berjalan lebih tenang daripada yang lama.
b: The river is **slower** here.|Menjelaskan *river*.
b: The river moves **more slowly** here.|Menjelaskan *moves*.
x: *Fast*, *hard*, *early*, dan *late* bentuk adverb-nya sama dengan kata sifatnya: *runs faster*.
t: Prices rose ___ last year than this year.|more rapidly|more rapid|Yang dijelaskan verb *rose*, jadi adverb.
#banding.enough|Enough, too, dan so
r: kata sifat + *enough to* + V1; *too* + kata sifat + *to* + V1; *enough* + benda
a: *Enough* ditulis sesudah kata sifat, tetapi sebelum benda: *strong enough*, *enough food*.
a: *Too ... to* berarti "terlalu ... untuk". *Enough to* berarti "cukup ... untuk".
k: Ada *to* + V1 sesudah titik-titik? Pilih *enough* atau *too* menurut artinya, lalu periksa urutannya.
c: The boy is **old enough to** drive.|Anak itu cukup umur untuk menyetir.
c: The soup is **too hot to** eat.|Supnya terlalu panas untuk dimakan.
b: **warm enough** to swim|Sesudah kata sifat.
b: **enough time** to swim|Sebelum benda.
t: The rope is ___ to hold a man.|strong enough|enough strong|*Enough* ditulis sesudah kata sifat.
#banding.like|Like, alike, similar to
r: *like* + benda; A *and* B *are alike*; *similar to* + benda
a: *Like* preposisi yang berarti "seperti", jadi langsung diikuti benda. *Alike* ditulis sesudah *be* dan tidak diikuti benda. *Similar* butuh *to*.
k: Ada benda tepat sesudah titik-titik? Pilih *like* atau *similar to*. Tidak ada benda dan subjeknya dua? Pilih *alike*.
c: **Like** his father, he became a doctor.|Seperti ayahnya, ia menjadi dokter.
c: The two houses are **alike**.|Kedua rumah itu serupa.
b: The twins look **alike**.|Tanpa benda sesudahnya.
b: She looks **like** her mother.|Ada benda sesudahnya.
t: ___ most birds, the owl lays eggs.|Like|Alike|Ada benda *most birds*, jadi *like*.
=inversi
tujuan: Mengenali kata di depan kalimat yang membuat kata bantu atau verb ditulis sebelum subjek.
#inversi.negatif|Never, rarely, seldom, nowhere, under no circumstances
r: kata negatif di depan + kata bantu + subjek + verb
a: Kalau kalimat dimulai dengan ungkapan yang artinya negatif atau hampir negatif, urutannya seperti kalimat tanya: *Never have I seen*.
a: Kata bantunya *do, does, did* kalau kalimatnya tidak punya kata bantu lain. Sesudah *do, does, did* dipakai V1.
k: Lihat kata pertama kalimat: *never, rarely, seldom, hardly ever, not once, at no time, nowhere, no longer, little, in no other*. Lalu pilih yang kata bantunya di depan subjek.
c: **Never have I seen** such a big fish.|Saya tidak pernah melihat ikan sebesar itu.
c: **Rarely does she** eat meat.|Jarang sekali ia makan daging.
b: **Seldom does he** speak.|*Seldom* di depan: terbalik.
b: He **seldom speaks**.|*Seldom* di tengah: urutan biasa.
x: Kalau kata negatifnya bagian dari subjek, urutannya tetap biasa: *Not a single tree was left*.
t: Nowhere ___ such beautiful birds.|can you find|you can find|*Nowhere* di depan, jadi *can* sebelum subjek.
t: Seldom ___ in this desert.|does it rain|it rains|*Seldom* di depan, jadi *does* sebelum subjek dan *rain* V1.
#inversi.until|Not until
r: *not until* + waktu atau kejadian + kata bantu + subjek + verb
a: *Not until* berarti "baru pada" atau "baru setelah". Yang dibalik kalimat utamanya, bukan bagian sesudah *until*.
k: Cari akhir keterangan *not until*. Tepat sesudah itu tulis kata bantu, lalu subjek.
c: **Not until 1960 did** the town **have** electricity.|Baru pada 1960 kota itu punya listrik.
c: **Not until** he left **did I** understand.|Baru setelah ia pergi saya mengerti.
b: Not until midnight **did the rain stop**.|Terbalik.
b: The rain did not stop **until midnight**.|Urutan biasa.
t: Not until the sun rose ___ the damage.|did they see|they saw|Kalimat utamanya dibalik: *did* + subjek + V1.
#inversi.only|Only + keterangan di depan
r: *only* + waktu, cara, atau *when, if, after* ... + kata bantu + subjek + verb
a: *Only* yang diikuti keterangan di depan kalimat membuat kalimat utamanya terbalik: *Only then did he speak*.
a: Kalau *only* menjelaskan subjek, urutannya biasa: *Only the children were awake*.
k: Cek kata sesudah *only*. Keterangan seperti *by*, *in*, *when*, *after*, *if*: terbalik. Benda yang menjadi subjek: biasa.
c: **Only in winter does** the lake freeze.|Hanya pada musim dingin danau itu membeku.
c: **Only when** he smiled **did I** recognize him.|Baru ketika ia tersenyum saya mengenalinya.
b: **Only by boat can you** reach the island.|*Only* + cara: terbalik.
b: **Only boats can** reach the island.|*Only* + subjek: biasa.
t: Only after the war ___ home.|did he return|he returned|*Only after the war* keterangan waktu, jadi terbalik.
#inversi.notonly|Not only ... but also di depan kalimat
r: *not only* + kata bantu + subjek + verb, *but* + subjek + *also* + verb
a: Kalau *not only* di depan kalimat, bagian pertama terbalik. Bagian kedua tetap urutan biasa.
k: Lihat apakah sesudah *not only* ada subjek dan verb. Kalau ada, kata bantu harus di depan subjek.
c: **Not only is** the food cheap, but it is also good.|Makanannya bukan hanya murah, tetapi juga enak.
c: **Not only did he** win, but he also broke the record.|Ia bukan hanya menang, tetapi juga memecahkan rekor.
b: Not only **does she sing**, but she also dances.|Dua kalimat: bagian pertama terbalik.
b: She **not only sings** but also dances.|Satu subjek: urutan biasa.
t: Not only ___ the piano, but he also writes songs.|does he play|he plays|*Not only* di depan, jadi *does* sebelum subjek.
#inversi.nosooner|No sooner ... than, hardly ... when
r: *no sooner had* + subjek + V3 + *than*; *hardly, scarcely had* + subjek + V3 + *when*
a: Artinya "baru saja ... ketika". Kejadian yang lebih dulu memakai *had* + V3, dan *had* ditulis sebelum subjek.
k: Cari pasangannya: *no sooner* dengan *than*, *hardly* dan *scarcely* dengan *when*.
c: **No sooner had** we sat down **than** the bell rang.|Baru saja kami duduk, belnya berbunyi.
c: **Hardly had** he slept **when** the baby cried.|Baru saja ia tidur, bayinya menangis.
b: no sooner ... **than**|Karena *sooner* bentuk perbandingan.
b: hardly ... **when**|Bukan *than*.
t: No sooner ___ the door than the phone rang.|had she opened|she had opened|*Had* ditulis sebelum subjek.
t: No sooner had the play begun ___ the lights went out.|than|when|*No sooner* berpasangan dengan *than*.
#inversi.tempat|Keterangan tempat di depan
r: keterangan tempat + verb (*is, are, lies, stands*) + subjek
a: Kalau keterangan tempat ditulis di depan, subjeknya boleh pindah ke belakang verb: *On the hill stands a castle*. Di sini tidak dipakai *do* atau *does*.
a: Jumlah verb mengikuti subjek di belakangnya, bukan benda di keterangan tempat.
k: Kalimat dimulai dengan preposisi seperti *in, on, under, between*. Cari bendanya sesudah titik-titik: itu subjeknya.
c: Under the bridge **live two old men**.|Di bawah jembatan tinggal dua orang tua.
c: Next to the school **is a small park**.|Di sebelah sekolah ada taman kecil.
b: On the wall **hangs a picture**.|Satu: *hangs*.
b: On the wall **hang three pictures**.|Tiga: *hang*.
x: Kalau subjeknya kata ganti, tidak dibalik: *There he is*, *In the garden she sat*.
t: Behind the house ___ a deep well.|is|are|Subjeknya *a deep well*, tunggal.
t: In the forest ___ many wild pigs.|live|lives|Subjeknya *many wild pigs*, jamak.
#inversi.v3|V3, -ing, atau kata sifat di depan
r: V3, V-*ing*, atau kata sifat + keterangan tempat + *be* + subjek
a: Bagian predikat bisa dipindah ke depan: *Hidden in the box were two letters* berasal dari *Two letters were hidden in the box*.
k: Kalimat dimulai dengan V3 atau *-ing*, dan sesudah koma tidak ada subjek dengan predikat lengkap. Cari *be*, lalu subjeknya di belakang.
c: **Lying on the floor was** a broken cup.|Di lantai tergeletak cangkir pecah.
c: **Equally important is** the weather.|Yang sama pentingnya adalah cuaca.
b: **Written on the door was** his name.|Terbalik: subjeknya *his name*.
b: **Written in 1900, the book** is still read.|Tidak terbalik: subjeknya sesudah koma.
t: Buried under the tree ___ a box of coins.|was|it was|Subjeknya *a box of coins*, di belakang *was*.
#inversi.so|So atau such di depan, dengan that
r: *so* + kata sifat atau adverb + kata bantu + subjek + *that*; *such* + *be* + subjek + *that*
a: Kalau *so* + kata sifat ditulis di depan, *be* pindah ke depan subjek. Kalau *so* + adverb, dipakai *did* atau *does*.
k: Kalimat dimulai dengan *so* atau *such*, dan di belakang ada *that*.
c: **So cold was the water** that nobody swam.|Airnya begitu dingin sampai tidak ada yang berenang.
c: **So quietly did he speak** that we heard nothing.|Ia berbicara begitu pelan sampai kami tidak mendengar apa-apa.
b: **So heavy was** the box that ...|*So* di depan: terbalik.
b: The box was **so heavy** that ...|Urutan biasa.
t: So dark ___ that we lost the path.|was the night|the night was|*So dark* di depan, jadi *was* sebelum subjek.
#inversi.syarat|Pengandaian tanpa if: had, were, should
r: *had* + subjek + V3; *were* + subjek; *should* + subjek + V1
a: *If* boleh dihilangkan kalau *had*, *were*, atau *should* dipindah ke depan subjek: *Had I known* sama dengan *If I had known*.
k: Kalimat dimulai dengan titik-titik, lalu subjek, lalu V3 atau kata sifat, dan di bagian lain ada *would* atau *will*.
c: **Were I rich**, I would travel.|Seandainya saya kaya, saya akan bepergian.
c: **Should you need** help, call me.|Kalau kamu butuh bantuan, telepon saya.
b: **Had he** left earlier, he would have arrived.|Tanpa *if*.
b: **If he had** left earlier, he would have arrived.|Dengan *if*.
t: ___ they asked, we would have helped.|Had|If|*Had they asked* sama dengan *if they had asked*.
#inversi.nor|Nor dan neither di awal kalimat kedua
r: kalimat negatif, *nor* + kata bantu + subjek + verb
a: *Nor* berarti "dan juga tidak". Sesudahnya kata bantu ditulis sebelum subjek.
k: Bagian pertama negatif (*no*, *not*), lalu ada *nor*. Pilih yang kata bantunya di depan subjek.
c: He has no car, **nor does he want** one.|Ia tidak punya mobil, dan juga tidak menginginkannya.
c: She did not write, **nor did she call**.|Ia tidak menulis surat, dan juga tidak menelepon.
b: She cannot swim, **nor can her brother**.|Dengan *nor*: terbalik.
b: She cannot swim, **and her brother cannot** either.|Dengan *and*: biasa.
t: The soup was not hot, nor ___ fresh.|was it|it was|Sesudah *nor*, *was* ditulis sebelum subjek.
=susun
tujuan: Memilih kata dan urutan yang tepat untuk jumlah, ukuran, letak, dan waktu.
#susun.semua|All, every, each, most, half
r: *all* + benda jamak atau tak terhitung; *every, each* + benda tunggal; *all the, half the* + benda
a: *Every* dan *each* langsung diikuti benda tunggal. *All* diikuti benda jamak atau benda yang tidak bisa dihitung.
a: *All of*, *most of*, dan *half of* harus diikuti *the*, *their*, atau penentu lain: *most of the students*. *Half* juga boleh tanpa *of*: *half the students*.
k: Lihat benda sesudah titik-titik: tunggal, jamak, atau tak terhitung? Lalu lihat apakah ada *the* atau *of*.
c: **Every house** has a garden.|Setiap rumah punya kebun.
c: **All the houses** have gardens.|Semua rumah punya kebun.
b: **all** the water|Tak terhitung: *all*.
b: **every** drop of water|Tunggal: *every*.
t: ___ student must bring a book.|Every|All|*Student* tunggal, jadi *every*.
t: She read ___ the books in one week.|all|every|Sesudahnya *the* + benda jamak, jadi *all*.
#susun.preposisi|In, on, at, for, without, except
r: *in* + tahun, bulan, tempat luas, air; *on* + hari, tanggal; *at* + jam, titik tempat
a: *In* untuk ruang atau waktu yang luas, *on* untuk permukaan dan hari, *at* untuk titik. *For* menyatakan tujuan atau yang dicari, *without* "tanpa", *except* "kecuali".
k: Baca benda sesudah titik-titik, lalu tanya: waktu, tempat, tujuan, atau pengecualian?
c: The ship arrived **at** the harbor **on** Monday.|Kapal itu tiba di pelabuhan pada hari Senin.
c: He was born **in** 1950.|Ia lahir pada 1950.
b: **in** 1950|Tahun.
b: **on** May 2, 1950|Tanggal lengkap.
x: *Except* boleh diikuti preposisi lain: *except on Sundays*.
t: The shop opens ___ nine o'clock.|at|in|Jam memakai *at*.
t: The bird went down to the river ___ water.|for|at|*For* menyatakan yang dicari.
#susun.ukuran|Angka, satuan, dan ukuran
r: angka + satuan jamak + *tall, long, deep, away*; angka + satuan + *of* + benda
a: Ukuran ditulis angka, satuan, lalu kata sifat: *two meters tall*. Jumlah benda ditulis *a kilo of rice*, *ten liters of water*.
a: Angka biasa (*six*) menghitung. Angka urutan (*sixth*) menunjuk nomor: *six days*, tetapi *the sixth day*.
k: Cek tiga hal: angkanya untuk menghitung, satuannya jamak, dan urutannya benar.
c: The wall is **three meters high**.|Temboknya setinggi tiga meter.
c: She bought **a kilo of** sugar.|Ia membeli satu kilo gula.
b: **five** books|Lima buku.
b: the **fifth** book|Buku kelima.
t: The well is ten meters ___.|deep|depth|Sesudah angka dan satuan dipakai kata sifat.
t: He drank two ___ of milk.|glasses|glass|Lebih dari satu, jadi *glasses*.
#susun.hampir|Almost, nearly, about, more than, only di depan angka dan jumlah
r: *almost, nearly, about, more than, only* + angka atau jumlah; *almost* + *nothing, none, all*
a: Kata seperti *almost* dan *about* ditulis tepat di depan jumlah yang dijelaskannya: *almost half*, *about eight minutes*.
a: *More than* tidak boleh dipendekkan menjadi *more*: *more than a hundred*.
k: Lihat kata sesudah titik-titik. Kalau ada *of the*, pilih kata ganti seperti *none* atau *half*. Kalau ada *but*, pola *nothing but* berarti "hanya".
c: **Almost none** of the seeds grew.|Hampir tidak ada biji yang tumbuh.
c: The boy eats **nothing but** rice.|Anak itu hanya makan nasi.
b: **almost no** water|Langsung diikuti benda: *no*.
b: **almost none** of the water|Diikuti *of*: *none*.
t: The trip took ___ ten hours.|nearly|near|*Nearly* berarti "hampir". *Near* berarti "dekat".
t: Almost ___ of the guests came.|none|no|Sesudahnya ada *of*, jadi *none*.
#susun.neither|Neither, either, none, any
r: *neither* = tidak satu pun dari dua; *none* = tidak satu pun dari tiga atau lebih; *not ... any*
a: *Neither* dan *either* dipakai untuk dua. *None* dan *any* dipakai untuk tiga atau lebih, atau benda yang tidak bisa dihitung.
a: Satu kalimat cukup satu kata negatif. Sesudah *not* dipakai *any*, bukan *no* atau *none*.
k: Hitung dulu jumlahnya, lalu cek apakah sudah ada *not* di kalimat itu.
c: **Neither** of his parents drives.|Kedua orang tuanya tidak bisa menyetir.
c: She did not eat **any** of the cake.|Ia tidak makan kuenya sedikit pun.
b: He has **no** money.|Negatifnya di *no*.
b: He does **not** have **any** money.|Negatifnya di *not*.
t: We did not see ___ of the animals.|any|none|Sudah ada *not*, jadi *any*.
#susun.letak|Letak always, only, once, still
r: *be* + *always, still, only* + keterangan; *once every* + waktu
a: Kata seperti *always*, *often*, *still* ditulis sesudah *be* dan sebelum verb biasa: *is always cold*, *always rains*.
a: *Once every ten years* berarti "sekali setiap sepuluh tahun".
k: Cari *be* atau verb yang dijelaskan, lalu pilih kata keterangan waktu, bukan kata sifat atau kata bilangan.
c: The valley is **always** green.|Lembah itu selalu hijau.
c: The train comes **once every** hour.|Kereta datang sekali setiap jam.
b: She **is often** late.|Sesudah *be*.
b: She **often comes** late.|Sebelum verb biasa.
t: The river was not ___ this wide.|always|every|Yang dijelaskan waktu: "tidak selalu", jadi *always*.
=jm
tujuan: Menentukan apakah sebuah benda harus tunggal, jamak, atau tidak bisa dihitung.
#jm.angka|Angka, many, several, few, both + benda jamak
r: *two, ten, many, several, few, a few, both, these, all* + benda jamak
a: Kalau jumlahnya lebih dari satu, bendanya jamak. Dalam bahasa Inggris *-s* tetap dipakai walaupun sudah ada angka: *six legs*, bukan *six leg*.
k: Cari angka atau kata jumlah di depan benda. Kata sifat bisa menyelip di antaranya: *several important factors*.
c: The house has **four small windows**.|Rumah itu punya empat jendela kecil.
c: **Several students** were absent.|Beberapa siswa tidak hadir.
b: **one** year|Satu: tunggal.
b: **ten** years|Lebih dari satu: jamak.
x: Kalau angka dan bendanya menjadi kata sifat, *-s* hilang: *a ten-year plan*.
t: The boy bought three red ___.|pencils|pencil|*Three* lebih dari satu, jadi *pencils*.
t: These ___ are very old.|types|type|*These* dipakai dengan benda jamak.
#jm.oneof|One of the, among the, most of the + benda jamak
r: *one of the, each of the, many of the, among the* + (kata sifat) + benda jamak
a: *One of the* berarti "salah satu dari beberapa". Kelompoknya lebih dari satu, jadi bendanya jamak, walaupun verb-nya tunggal.
k: Setelah *one of*, lompati kata sifat sampai bertemu bendanya. Benda itu harus jamak.
c: **One of the tallest buildings** is in this city.|Salah satu gedung tertinggi ada di kota ini.
c: He sat **among the trees**.|Ia duduk di antara pohon-pohon.
b: **one** tall building|Satu benda.
b: **one of the** tall buildings|Satu dari beberapa.
t: It is one of the oldest ___ in the country.|schools|school|*One of the* diikuti benda jamak.
#jm.tiap|Every, each, another, one + benda tunggal
r: *every, each, another, one, a, an* + benda tunggal
a: *Every* dan *each* berarti "setiap", satu per satu, jadi bendanya tunggal. *Another* berarti "satu lagi", jadi juga tunggal.
k: Lihat kata tepat di depan benda. Hati-hati: artinya banyak, tetapi bentuknya tunggal.
c: **Every child** has a name.|Setiap anak punya nama.
c: We need **another chair**.|Kami butuh satu kursi lagi.
b: **every** student|Tunggal.
b: **all** students|Jamak.
t: Each ___ has its own key.|room|rooms|*Each* diikuti benda tunggal.
#jm.takterhitung|Benda yang tidak bisa dihitung
r: *information, equipment, advice, homework, furniture, research, knowledge*: tanpa *-s*, tanpa *a*
a: Benda ini tidak punya bentuk jamak, walaupun dalam bahasa Indonesia terasa banyak.
a: Kalau mau dihitung, pakai satuan: *a piece of advice*, *two pieces of equipment*.
k: Hafalkan kelompok yang sering muncul: *information, equipment, advice, homework, furniture, luggage, news, progress, research*.
c: She gave me useful **advice**.|Ia memberi saya nasihat yang berguna.
c: The **equipment** is new.|Peralatannya baru.
b: much **information**|Tak terhitung.
b: many **facts**|Bisa dihitung.
t: They bought new ___ for the kitchen.|furniture|furnitures|*Furniture* tidak memakai *-s*.
#jm.bentuk|Jamak tidak beraturan
r: *child, children*; *man, men*; *woman, women*; *foot, feet*; *tooth, teeth*; *leaf, leaves*; *mouse, mice*
a: Beberapa benda tidak memakai *-s* untuk jamak. Bentuknya berubah sendiri, dan tidak ditambah *-s* lagi: *children*, bukan *childrens*.
a: Benda berakhir *-y* sesudah huruf mati menjadi *-ies*: *city, cities*. Benda berakhir *-f* sering menjadi *-ves*: *leaf, leaves*.
k: Kalau benda itu ada di daftar, cek jumlahnya dulu, lalu bentuknya. Verb-nya juga bisa menjadi petunjuk.
c: The **children** have small **feet**.|Anak-anak itu punya kaki kecil.
c: The **leaves** are green.|Daunnya hijau.
b: one **woman**|Tunggal.
b: two **women**|Jamak.
t: The dog has strong ___.|teeth|tooths|Jamak *tooth* adalah *teeth*.
t: Many ___ are larger than villages.|cities|citys|*City* menjadi *cities*.
#jm.puluhan|Hundreds of, a hundred, two million
r: angka + *hundred, thousand, million* + benda jamak; *hundreds of, thousands of, millions of* + benda jamak
a: Kalau ada angka di depannya, *hundred*, *thousand*, *million* tidak memakai *-s* dan tidak memakai *of*: *two hundred people*.
a: Kalau tidak ada angka, dipakai *-s* dan *of*: *hundreds of people*, "ratusan orang".
k: Lihat kata di depannya. Ada angka: tanpa *-s*. Tidak ada angka dan diikuti *of*: dengan *-s*.
c: The town has **five thousand** people.|Kota itu berpenduduk lima ribu orang.
c: **Thousands of** people came.|Ribuan orang datang.
b: **three million** years|Ada angka.
b: **millions of** years|Tanpa angka.
t: The book is ___ of years old.|hundreds|hundred|Tidak ada angka dan diikuti *of*, jadi *hundreds*.
t: The ship carried two ___ sailors.|hundred|hundreds|Ada angka *two*, jadi *hundred*.
#jm.umum|Benda umum tanpa a atau the
r: benda jamak tanpa *the* = hal pada umumnya; benda tunggal harus memakai *a, an, the*, atau penentu lain
a: Benda yang bisa dihitung tidak boleh berdiri sendiri dalam bentuk tunggal. Tulis *a forest*, *the forest*, atau *forests*.
k: Kalau benda tunggal tidak punya *a*, *the*, atau kata milik di depannya, kemungkinan besar harus jamak. Lihat juga verb dan kata gantinya: *are*, *their*, *them* menunjuk jamak.
c: **Dogs** are loyal.|Anjing itu setia.
c: She writes **letters** to her friends.|Ia menulis surat kepada teman-temannya.
b: **A dog** is loyal.|Satu, mewakili jenisnya.
b: **Dogs** are loyal.|Semua pada umumnya.
t: ___ need water to live.|Plants|Plant|*Need* untuk jamak, dan *plant* tidak bisa berdiri sendiri.
=kt
tujuan: Memilih jenis kata yang tepat: kata benda, kata sifat, kata keterangan, atau kata kerja.
#kt.adverb|Kata keterangan untuk kata kerja
r: kata kerja + adverb (-*ly*): *speak clearly*, *grow rapidly*
a: Yang menjelaskan kata kerja adalah kata keterangan (adverb). Kebanyakan dibentuk dari kata sifat + *-ly*: *clear, clearly*.
a: Beberapa adverb tidak memakai *-ly*: *fast, hard, late, early, well*.
k: Tanyakan "bagaimana?" kepada kata kerjanya. *Grows* bagaimana? *Rapidly*. Kalau jawabannya menjelaskan benda, itu kata sifat.
c: She sings **beautifully**.|Ia bernyanyi dengan indah.
c: The river flows **slowly**.|Sungai itu mengalir pelan.
b: a **quick** answer|Menjelaskan benda *answer*: kata sifat.
b: He answered **quickly**.|Menjelaskan *answered*: adverb.
x: *Friendly, lonely, lovely, costly* berakhir *-ly*, tetapi kata sifat.
t: The old man walks very ___.|slowly|slow|Yang dijelaskan *walks*, kata kerja, jadi *slowly*.
t: The teacher explained the lesson ___.|clearly|clear|Yang dijelaskan *explained*, jadi *clearly*.
#kt.tingkat|Kata keterangan di depan kata sifat atau V3
r: adverb + kata sifat: *extremely hot*; adverb + V3: *carefully written*; adverb + adverb: *surprisingly well*
a: Yang menjelaskan kata sifat atau V3 juga kata keterangan. Artinya "seberapa" atau "dengan cara apa".
k: Kalau ada dua kata di depan benda, tanya: yang pertama menjelaskan kata berikutnya atau bendanya? *A relatively small state*: *relatively* menjelaskan *small*.
c: The soup is **extremely** hot.|Supnya sangat panas.
c: It was a **beautifully** painted box.|Itu kotak yang dicat dengan indah.
b: an **unusual** name|Menjelaskan benda *name*.
b: an **unusually** long name|Menjelaskan kata sifat *long*.
t: The test was ___ difficult.|surprisingly|surprising|Yang dijelaskan *difficult*, kata sifat, jadi *surprisingly*.
t: The letter was ___ written.|badly|bad|Yang dijelaskan V3 *written*, jadi *badly*.
#kt.sifat|Kata sifat di depan benda
r: (*a, the*) + kata sifat + benda: *a dangerous road*
a: Yang menjelaskan benda adalah kata sifat, bukan adverb dan bukan kata benda. Letaknya di depan bendanya.
k: Cari benda tepat sesudahnya. Lalu cek akhirannya: kata sifat sering berakhir *-ous, -ful, -al, -ive, -able, -ant, -ent, -y*.
c: He took a **dangerous** road.|Ia mengambil jalan yang berbahaya.
c: She gave a **powerful** speech.|Ia berpidato dengan kuat.
b: **industry**|Kata benda: industri.
b: an **industrial** city|Kata sifat: kota industri.
x: Kadang benda menjelaskan benda lain: *a stone wall*, *a music teacher*.
t: It is a ___ problem.|serious|seriously|Yang dijelaskan benda *problem*, jadi *serious*.
t: They enjoyed the ___ view.|beautiful|beauty|Yang dijelaskan benda *view*, jadi *beautiful*.
#kt.sesudahbe|Kata sifat sesudah be, become, look, feel, make
r: *be, become, seem, look, feel, remain* + kata sifat; *make, find, keep* + objek + kata sifat
a: Sesudah verb seperti ini yang dijelaskan subjeknya, bukan kegiatannya, jadi dipakai kata sifat.
a: Sesudah *make* + objek juga kata sifat: *made him famous*, *made it possible*.
k: Ganti verb-nya dengan *is*. Kalau kalimatnya masih masuk akal, sesudahnya kata sifat.
c: The water is **deep**.|Airnya dalam.
c: The news made her **happy**.|Berita itu membuatnya senang.
b: He looks **angry**.|Ia kelihatan marah: menjelaskan *he*.
b: He spoke **angrily**.|Ia berbicara dengan marah: menjelaskan *spoke*.
t: The road became ___.|dangerous|dangerously|Sesudah *became* dipakai kata sifat.
t: The rain made the trip ___.|difficult|difficulty|*Make* + objek + kata sifat.
#kt.benda|Kata benda sesudah the, a, kata sifat, dan preposisi
r: *the* + benda + *of*; (*a, the, its*) + kata sifat + benda; preposisi + benda
a: Di antara *the* dan *of* harus ada kata benda: *the discovery of gold*. Begitu juga sesudah preposisi dan sesudah kata sifat di akhir frasa.
k: Cek akhirannya: kata benda sering berakhir *-tion, -ment, -ness, -ity, -ance, -ence, -th, -al*.
c: **The arrival of** the train was late.|Kedatangan kereta itu terlambat.
c: She spoke with great **kindness**.|Ia berbicara dengan sangat ramah.
b: They **discovered** gold.|Kata kerja.
b: the **discovery** of gold|Kata benda.
t: The ___ of the bridge took two years.|construction|construct|Di antara *the* dan *of* dibutuhkan kata benda.
t: We were surprised by his ___.|strength|strong|Sesudah kata milik *his* dibutuhkan kata benda.
#kt.orang|Orang, bidang, dan benda
r: *music* (bidang), *musician* (orang), *musical* (kata sifat)
a: Banyak bidang punya kata sendiri untuk orangnya: *geology, geologist*; *poetry, poet*; *science, scientist*.
k: Lihat verb dan kata *who*. Kalau yang dilakukan hanya bisa dilakukan orang (*wrote, studied, won*), pilih kata untuk orangnya.
c: The **musician** plays the piano.|Pemusik itu bermain piano.
c: She studies **chemistry**.|Ia belajar kimia.
b: a **photographer**|Orang yang memotret.
b: a **photograph**|Hasilnya, foto.
t: The ___ painted this picture in 1900.|artist|art|Yang melukis orang, jadi *artist*.
t: ___ study the stars.|Astronomers|Astronomy|Yang meneliti orang, jadi *astronomers*.
#kt.kerja|Tempat kata kerja
r: subjek + kata kerja + objek; *to* + V1 + objek
a: Kata benda seperti *explanation* atau *performance* tidak bisa menjadi predikat. Yang dipakai kata kerjanya: *explains*, *performed*.
k: Cari predikatnya. Kalau tempat predikat atau tempat sesudah *to* berisi kata benda, ganti dengan kata kerja.
c: The guide **explains** the rules.|Pemandu itu menjelaskan peraturannya.
c: They want to **encourage** him.|Mereka ingin menyemangatinya.
b: a clear **explanation**|Kata benda.
b: He **explained** it clearly.|Kata kerja.
t: The book ___ the history of the town.|describes|description|Dibutuhkan predikat, jadi *describes*.
#kt.ed|Kata sifat -ed dan -ing
r: *-ed* = yang merasakan atau dikenai: *surprised, skilled*; *-ing* = yang menyebabkan: *surprising, amazing*
a: Orang yang merasakan memakai *-ed*: *I am interested*. Hal yang menyebabkan memakai *-ing*: *an interesting book*.
k: Tanya: benda ini merasakan atau menyebabkan? Merasakan atau dikenai: *-ed*. Menyebabkan: *-ing*.
c: The **tired** workers went home.|Para pekerja yang lelah pulang.
c: It was a **tiring** day.|Hari itu melelahkan.
b: an **amazing** story|Ceritanya membuat orang kagum.
b: an **amazed** child|Anaknya yang kagum.
t: We were ___ to see snow in May.|surprised|surprising|*We* yang merasakan, jadi *surprised*.
#kt.mirip|Near dan nearly, hard dan hardly, most dan almost
r: *near* = dekat, *nearly* = hampir; *hard* = keras, *hardly* = hampir tidak; *late* = terlambat, *lately* = akhir-akhir ini
a: Pasangan ini mirip bentuknya, tetapi artinya berbeda. Jadi tidak cukup melihat *-ly*.
k: Coba terjemahkan. Kalau artinya "hampir", pilih *nearly*. Kalau artinya "hampir tidak", pilih *hardly*.
c: The glass is **nearly** full.|Gelasnya hampir penuh.
c: I can **hardly** hear you.|Saya hampir tidak bisa mendengarmu.
b: He works **hard**.|Ia bekerja keras.
b: He **hardly** works.|Ia hampir tidak bekerja.
t: The trip took ___ five hours.|nearly|near|Artinya "hampir", jadi *nearly*.
=gt
tujuan: Mencari benda yang ditunjuk kata ganti, lalu mencocokkan jumlah dan bentuknya.
#gt.jumlah|It, its atau they, their
r: benda tunggal: *it, its, itself*; benda jamak: *they, them, their, themselves*
a: Kata ganti harus cocok dengan benda yang ditunjuknya. *Each*, *every*, dan nama satu jenis seperti *the elephant* dihitung tunggal.
k: Tarik garis dari kata ganti ke bendanya. Bendanya sering jauh di depan. Lalu hitung: satu atau lebih?
c: The tree loses **its** leaves in winter.|Pohon itu kehilangan daunnya pada musim dingin.
c: The trees lose **their** leaves in winter.|Pohon-pohon itu kehilangan daunnya pada musim dingin.
b: **Elephants** use **their** trunks.|Jamak.
b: **The elephant** uses **its** trunk.|Tunggal.
x: Untuk satu orang dipakai *he, his* atau *she, her*, sesuai orangnya.
t: The bird carries food to ___ nest.|its|their|*The bird* tunggal, jadi *its*.
t: Cats clean ___ fur every day.|their|its|*Cats* jamak, jadi *their*.
#gt.bentuk|He atau him, they atau them
r: subjek: *I, he, she, we, they, who*; objek, sesudah verb dan preposisi: *me, him, her, us, them, whom*
a: Sebelum verb dipakai bentuk subjek. Sesudah verb atau preposisi dipakai bentuk objek.
k: Lihat kata di depannya. Ada verb atau preposisi: bentuk objek. Ada verb di belakangnya: bentuk subjek.
c: **She** helped **him**.|Ia menolongnya.
c: He came with **us**.|Ia datang bersama kami.
b: **They** called.|Sebelum verb.
b: I called **them**.|Sesudah verb.
t: The teacher gave ___ a new book.|them|they|Sesudah verb *gave*, jadi bentuk objek.
t: This is between you and ___.|me|I|Sesudah preposisi *between*, jadi bentuk objek.
#gt.milik|Kata milik: my, his, her, its, our, their, whose
r: *my, your, his, her, its, our, their, whose* + benda
a: Kalau sesudahnya langsung ada benda, dipakai kata milik, bukan *he, him, they, them, it*.
k: Cek kata sesudahnya. Benda: kata milik. Verb: bentuk subjek.
c: **His** brother is a doctor.|Kakaknya dokter.
c: The dog hurt **its** foot.|Anjing itu melukai kakinya.
b: **its** tail|Milik.
b: **it's** raining|Singkatan *it is*.
t: The farmers sold ___ animals.|their|they|Sesudahnya benda *animals*, jadi kata milik.
#gt.sendiri|Himself, itself, themselves, by himself
r: subjek dan objek sama: verb + *-self* atau *-selves*; *by himself, by themselves* = sendirian
a: Bentuk *-self* dipakai kalau yang melakukan dan yang dikenai sama: *He cut himself*. Jamaknya *-selves*: *themselves*.
a: *Theirselves*, *themself*, dan *hisself* tidak dipakai.
k: Tanya: objeknya orang atau benda yang sama dengan subjeknya? Ya: *-self*. Tidak: *him, them, it*.
c: The cat cleans **itself**.|Kucing itu membersihkan dirinya.
c: She lives **by herself**.|Ia tinggal sendirian.
b: He saw **himself** in the mirror.|Orang yang sama.
b: He saw **him** on the bus.|Orang lain.
t: The children dressed ___.|themselves|them|Yang memakaikan dan yang dipakaikan sama, jadi *themselves*.
t: The old man lives by ___.|himself|him|*By himself* berarti "sendirian".
#gt.who|Who, whom, whose, which, that
r: orang: *who*; objek orang: *whom*; milik: *whose* + benda; benda dan hewan: *which, that*
a: Lihat dulu yang ditunjuk: orang atau bukan. Lalu lihat tugasnya: subjek, objek, atau milik.
k: Benda tepat di depan kata itu adalah yang ditunjuk. Kalau sesudahnya verb, kata itu menjadi subjek. Kalau sesudahnya benda yang dimilikinya, pakai *whose*.
c: The man **who** lives here is a doctor.|Orang yang tinggal di sini dokter.
c: The book **that** fell is mine.|Buku yang jatuh itu milik saya.
b: the nurse **who** helped me|Orang.
b: the medicine **which** helped me|Benda.
t: The farmer ___ owns the land is old.|who|which|*The farmer* orang, jadi *who*.
t: The birds ___ live here are blue.|that|who|*The birds* bukan orang, jadi *that*.
t: The girl ___ father is a pilot is my friend.|whose|who|Sesudahnya benda *father*, miliknya, jadi *whose*.
#gt.that|That of dan those of
r: benda tunggal: *that of*; benda jamak: *those of*
a: Dalam perbandingan, *that* dan *those* menggantikan benda yang sudah disebut supaya tidak diulang.
k: Cari benda yang dibandingkan di depan. Tunggal atau tak terhitung: *that*. Jamak: *those*.
c: The price of gold is higher than **that of** silver.|Harga emas lebih tinggi daripada harga perak.
c: The streets here are wider than **those of** the old town.|Jalan di sini lebih lebar daripada jalan di kota tua.
b: the **weather** ... **that of**|Tak terhitung.
b: the **houses** ... **those of**|Jamak.
t: The leaves of this tree are larger than ___ of that one.|those|that|Yang digantikan *leaves*, jamak, jadi *those*.
=ar
tujuan: Memilih a, an, the, atau tanpa artikel.
#ar.an|A atau an
r: *a* + bunyi konsonan: *a book, a university*; *an* + bunyi vokal: *an egg, an hour*
a: Yang dilihat bunyinya, bukan hurufnya. *Hour* dibaca tanpa *h*, jadi *an hour*. *University* dibaca "yu", jadi *a university*.
k: Ucapkan kata tepat sesudah artikel, walaupun itu kata sifat: *an old man*, *a young artist*.
c: She is **an** honest woman.|Ia perempuan yang jujur.
c: He bought **a** uniform.|Ia membeli seragam.
b: **an** apple|Bunyi vokal.
b: **a** green apple|*Green* dimulai bunyi konsonan.
t: It was ___ unusual day.|an|a|*Unusual* dimulai bunyi vokal.
t: He works at ___ European bank.|a|an|*European* dibaca "yu", bunyi konsonan.
#ar.the|The untuk yang sudah tertentu
r: *the* + *-est, most, first, same, only*; *the* + benda + *of*; *the* + benda yang hanya ada satu
a: *The* dipakai kalau pembaca tahu yang mana: paling tinggi, pertama, yang sama, atau hanya ada satu, seperti *the world*, *the Sun*.
a: Bagian dari satu benda juga memakai *the*: *the top of the tree*, *the brain*.
k: Cek kata sesudahnya: *first*, *same*, *largest*, atau ada *of the* di belakang? Kalau ya, pakai *the*.
c: He was **the first** man on the Moon.|Ia orang pertama di Bulan.
c: We live in **the same** street.|Kami tinggal di jalan yang sama.
b: **a** tall building|Salah satu, belum tentu yang mana.
b: **the** tallest building|Hanya satu.
t: This is ___ oldest house in town.|the|an|Bentuk paling, jadi *the*.
t: She sat at ___ end of the table.|the|an|Bagian tertentu, *the end of*.
#ar.tunggal|Benda tunggal harus punya a, an, atau the
r: *a, an, the, my, this, each* + benda tunggal yang bisa dihitung
a: Benda tunggal yang bisa dihitung tidak boleh berdiri sendiri: *He is a teacher*, bukan *He is teacher*. Pekerjaan juga begitu.
k: Cari benda tunggal yang di depannya tidak ada apa-apa. Kalau bisa dihitung, artikelnya hilang.
c: She works as **a nurse**.|Ia bekerja sebagai perawat.
c: They live in **a small house**.|Mereka tinggal di rumah kecil.
b: He drinks **water**.|Tak terhitung: tanpa *a*.
b: He drinks **a glass** of water.|Bisa dihitung: *a*.
t: My father is ___.|a doctor|doctor|Pekerjaan memakai *a* atau *an*.
#ar.nol|Tanpa artikel
r: benda tak terhitung atau jamak secara umum: tanpa *the*; *most* + benda: tanpa *the*
a: Kalau yang dimaksud pada umumnya, benda tak terhitung dan benda jamak tidak memakai artikel: *Honey is sweet*.
a: *A* dan *an* tidak pernah dipakai dengan benda jamak atau tak terhitung.
k: Tanya: umum atau tertentu? Umum: tanpa artikel. Tertentu, misalnya ada *of* atau *that* di belakang: *the*.
c: **Iron** is heavy.|Besi itu berat.
c: **Children** like games.|Anak-anak suka permainan.
b: **Life** is short.|Umum.
b: **the life of** a farmer|Tertentu.
t: ___ is important for health.|Sleep|The sleep|Umum dan tak terhitung, jadi tanpa *the*.
t: She likes ___.|flowers|a flowers|Jamak, jadi tidak memakai *a*.
#ar.nama|Nama orang, negara, gunung, laut
r: tanpa *the*: orang, kota, kebanyakan negara, benua, satu gunung, satu danau, planet; dengan *the*: laut, sungai, pegunungan, kepulauan, *the United States, the Netherlands*
a: Nama orang dan kebanyakan tempat sudah tertentu, jadi tidak memakai artikel. Negara yang namanya jamak atau berisi *states, kingdom, republic* memakai *the*.
k: Ingat kelompoknya. Air yang luas dan kelompok pulau atau gunung memakai *the*. Satu gunung, kota, dan planet tidak.
c: **Egypt** is in Africa.|Mesir ada di Afrika.
c: **The Nile** is a long river.|Nil adalah sungai yang panjang.
b: **Mount Merapi**|Satu gunung.
b: **the Alps**|Pegunungan.
x: Planet tidak memakai *the*, kecuali *the Earth*, yang boleh dengan atau tanpa *the*.
t: They sailed across ___.|the Pacific Ocean|Pacific Ocean|Laut memakai *the*.
t: He was born in ___.|France|the France|Nama negara biasa, tanpa *the*.
=pr
tujuan: Memilih preposisi yang menjadi pasangan kata, waktu, atau tempat.
#pr.kerja|Kata kerja + preposisi
r: *depend on, consist of, belong to, believe in, result in, differ from, insist on, object to, rely on*
a: Banyak kata kerja punya satu preposisi tetap. Preposisinya tidak bisa ditebak dari bahasa Indonesia, jadi dihafal satu paket.
k: Lihat kata kerja di depan preposisi, lalu ingat pasangannya sebagai satu kata: *depend-on*.
c: Plants **depend on** water.|Tumbuhan bergantung pada air.
c: The team **consists of** five people.|Timnya terdiri dari lima orang.
b: result **in** a loss|Menghasilkan, akibatnya.
b: result **from** a mistake|Berasal dari, sebabnya.
t: This land belongs ___ my uncle.|to|for|*Belong to* pasangan tetap.
t: They rely ___ the rain.|on|in|*Rely on* pasangan tetap.
#pr.lindung|Protect from, provide with, connect to, divide into
r: *protect, prevent, shield* A *from* B; *provide, supply* A *with* B; *connect* A *to* B; *divide* A *into* B
a: Kata kerja ini punya dua bagian, dan di tengahnya ada objek. Preposisinya sering jauh dari kata kerjanya.
k: Cari kata kerjanya dulu, lalu lompati objeknya.
c: The roof **protects** us **from** the rain.|Atap melindungi kita dari hujan.
c: The school **provides** students **with** books.|Sekolah memberi siswa buku.
b: provide people **with** food|Orang dulu, lalu bendanya.
b: provide food **for** people|Benda dulu, lalu orangnya.
t: The cake was divided ___ six pieces.|into|in|*Divide into* berarti dibagi menjadi beberapa bagian.
t: The wall prevents animals ___ entering.|from|to|*Prevent* + objek + *from* + *-ing*.
#pr.sifat|Kata sifat + preposisi
r: *famous for, similar to, different from, afraid of, full of, rich in, interested in, familiar with, capable of, responsible for*
a: Kata sifat juga punya pasangan preposisi tetap. Sesudah preposisinya dipakai benda atau *-ing*.
k: Lihat kata sifat di depan preposisi, lalu ingat satu paketnya.
c: The town is **famous for** its cheese.|Kota itu terkenal karena kejunya.
c: She is **afraid of** dogs.|Ia takut anjing.
b: known **for** his novels|Terkenal karena.
b: known **as** a writer|Dikenal sebagai.
t: This fruit is rich ___ vitamin C.|in|of|*Rich in* pasangan tetap.
t: He is responsible ___ the animals.|for|of|*Responsible for* pasangan tetap.
#pr.waktu|In, on, at untuk waktu
r: *in* + tahun, bulan, musim, abad; *on* + hari, tanggal; *at* + jam, *night, the age of, the end of*
a: Waktu yang panjang memakai *in*. Hari dan tanggal memakai *on*. Titik waktu memakai *at*.
k: Cek apakah ada tanggalnya. *July 1776*: *in*. *July 4, 1776*: *on*.
c: The school opened **in** 1990.|Sekolah itu dibuka tahun 1990.
c: We met **on** Monday **at** eight.|Kami bertemu hari Senin pukul delapan.
b: **in** May 1950|Bulan dan tahun.
b: **on** May 3, 1950|Tanggal lengkap.
t: She was born ___ March.|in|on|Bulan memakai *in*.
t: The party is ___ June 5.|on|in|Tanggal memakai *on*.
#pr.lama|For, since, until, from ... to
r: *for* + lamanya waktu; *since* + titik awal; *until* + titik akhir; *from* A *to* B
a: *For three days* menjawab "berapa lama?". *Since 1990* menjawab "sejak kapan?". *Until 1990* berarti berhenti di tahun itu.
a: Untuk jarak dan rentang dipakai *from ... to*, bukan *until*: *from Java to Bali*.
k: Lihat benda sesudahnya. Angka + satuan waktu: *for*. Tahun atau kejadian: *since* atau *until*.
c: He waited **for** two hours.|Ia menunggu selama dua jam.
c: They have lived here **since** 2001.|Mereka tinggal di sini sejak 2001.
b: **for** ten years|Lamanya.
b: **since** ten years ago|Titik awalnya.
t: The rain lasted ___ a week.|for|since|*A week* lamanya waktu.
t: The road goes from the village ___ the sea.|to|until|Jarak memakai *from ... to*.
#pr.tempat|In, on, at, into, through untuk tempat
r: *in* = di dalam; *on* = di permukaan, jalan, sisi; *at* = titik tempat; *into* = masuk ke; *through* = melewati bagian dalam; *to* = ke tujuan
a: Bedakan letak dan gerak. *In the lake* letaknya di dalam. *Into the lake* bergerak masuk. *To the lake* menuju.
k: Tanya: diam atau bergerak? Di dalam, di permukaan, atau di satu titik?
c: The fish live **in** the river.|Ikan itu hidup di sungai.
c: The river flows **into** the sea.|Sungai itu mengalir ke laut.
b: **on** the wall|Permukaan.
b: **in** the wall|Di dalamnya.
t: The ship sank ___ the bottom of the sea.|to|at|Ada gerak ke suatu tempat, jadi *to*.
t: The light passes ___ the glass.|through|of|Melewati bagian dalam, jadi *through*.
#pr.sebab|Because of, despite, in spite of, according to, during
r: *because of, despite, in spite of, according to, during* + benda; *because, although, while* + subjek + verb
a: Preposisi diikuti benda. Kata sambung diikuti kalimat. Maksudnya sama, bentuk sesudahnya berbeda.
a: *Despite* tidak memakai *of*. *In spite* harus memakai *of*. *According* harus memakai *to*.
k: Lihat sesudahnya: ada predikat atau hanya benda?
c: **Because of** the rain, we stayed home.|Karena hujan, kami di rumah.
c: **According to** the map, the road ends here.|Menurut peta, jalannya berakhir di sini.
b: **because of** the cold|Benda.
b: **because** it was cold|Subjek dan verb.
t: ___ the noise, the baby slept.|Despite|Although|*The noise* hanya benda, jadi *despite*.
t: The shop closed ___ the war.|during|while|*The war* hanya benda, jadi *during*.
#pr.tanpa|Kata kerja tanpa preposisi
r: *discuss, emphasize, lack, reach, enter, approach, around, unlike, near* + benda langsung
a: Kata ini langsung diikuti benda. Jangan menambah preposisi karena terjemahannya memakai "pada", "dengan", atau "tentang".
k: Kalau ada preposisi sesudah salah satu kata ini, kemungkinan besar preposisinya harus dihapus.
c: They **discussed the plan**.|Mereka membahas rencana itu.
c: The desert **lacks water**.|Gurun itu kekurangan air.
b: He **lacks** money.|Kata kerja: tanpa *of*.
b: a **lack of** money|Kata benda: memakai *of*.
t: We ___ the village at noon.|reached|reached to|*Reach* langsung diikuti tempatnya.
#pr.as|As dan like, by dan with, between dan among
r: *as* = sebagai; *like* = seperti; *by* + pelaku atau cara; *with* + alat; *between* dua; *among* tiga atau lebih
a: *He works as a driver* berarti pekerjaannya sopir. *He drives like a racer* hanya mirip.
a: Dalam kalimat pasif, pelakunya memakai *by*: *written by a child*. Alatnya memakai *with*: *written with a pencil*.
k: Terjemahkan dulu: "sebagai" atau "seperti"? "Oleh" atau "dengan"?
c: She worked **as** a guide.|Ia bekerja sebagai pemandu.
c: The bread is cut **with** a knife.|Rotinya dipotong dengan pisau.
b: **between** the two houses|Dua.
b: **among** the trees|Banyak.
t: He is known ___ the father of the nation.|as|like|Artinya "sebagai", jadi *as*.
t: The bridge was built ___ the army.|by|with|*The army* pelakunya, jadi *by*.
=jl
tujuan: Memilih kata jumlah yang cocok dengan bendanya.
#jl.muchmany|Many, few atau much, little
r: benda jamak: *many, few, a few, fewer, several*; benda tak terhitung: *much, little, a little, less*
a: *Few* dan *little* berarti "hampir tidak ada". *A few* dan *a little* berarti "ada sedikit".
a: *Fewer* dan *less* untuk perbandingan: *fewer cars*, *less traffic*.
k: Cari benda yang dihitung. Bisa diberi angka (*three stars*)? Pakai kelompok *many*. Tidak bisa (*three rains*)? Pakai kelompok *much*.
c: There are **many** stars tonight.|Malam ini banyak bintang.
c: We have **little** time.|Waktu kita hanya sedikit.
b: **few** books|Bisa dihitung.
b: **little** money|Tidak bisa dihitung.
x: *People* dan *fish* tidak memakai *-s*, tetapi bisa dihitung: *few people*, *many fish*.
t: The garden needs ___ water.|less|fewer|*Water* tidak bisa dihitung, jadi *less*.
t: Only ___ students passed.|a few|a little|*Students* bisa dihitung, jadi *a few*.
#jl.amount|A number of atau an amount of
r: *a large number of, a great many* + benda jamak; *a large amount of, a great deal of* + benda tak terhitung
a: *Number* menghitung satu per satu. *Amount* mengukur banyaknya.
k: Lihat benda sesudah *of*. Jamak: *number*. Tak terhitung: *amount*.
c: **A large number of** birds live here.|Banyak burung hidup di sini.
c: The plant needs **a large amount of** light.|Tumbuhan itu butuh banyak cahaya.
b: the **number** of cars|Bisa dihitung.
b: the **amount** of gas|Tidak bisa dihitung.
t: The ___ of visitors is growing.|number|amount|*Visitors* bisa dihitung, jadi *number*.
t: They use a great ___ of oil.|deal|many|*Oil* tidak bisa dihitung, jadi *a great deal of*.
#jl.kelompok|Each, every, both, all, neither, none
r: dua: *both, either, neither*; tiga atau lebih: *all, any, none*; satu per satu: *each of the* + benda jamak
a: *Every* tidak pernah langsung diikuti *of*. Yang benar *each of* atau *every one of*.
k: Hitung dulu berapa bendanya, lalu lihat apakah sesudahnya ada *of*.
c: **Both** of my parents work.|Kedua orang tua saya bekerja.
c: **None** of the five shops was open.|Tidak satu pun dari lima toko itu buka.
b: **neither** of the two|Dua.
b: **none** of the three|Tiga atau lebih.
t: ___ of the rooms has a window.|Each|Every|Sesudahnya *of*, jadi *each*.
t: He has four cats, and ___ of them are black.|all|both|Empat, jadi *all*.
#jl.almost|Almost all, a lot of, most of
r: *almost all (of) the* + benda; *most of the* + benda; *a lot of* + benda
a: *Almost* berarti "hampir", jadi harus menjelaskan kata jumlah: *almost all*, *almost every*. *Almost of* tidak ada.
a: *A lot* selalu memakai *of* sebelum benda.
k: Kalau *almost* atau *a lot* langsung bertemu benda, ada kata yang hilang.
c: **Almost all** of the houses are new.|Hampir semua rumahnya baru.
c: She drinks **a lot of** tea.|Ia banyak minum teh.
b: **most** of the food|Sebagian besar.
b: **almost all** of the food|Hampir semua.
t: ___ of the milk was gone.|Almost all|Almost|*Almost* butuh *all* sebelum *of*.
#jl.other|Another, other, the other, each other
r: *another* + benda tunggal; *other* + benda jamak atau tak terhitung; *each other, one another* = saling
a: *Another* berasal dari *an + other*, jadi hanya untuk satu: *another book*. Untuk jamak: *other books*.
k: Lihat benda sesudahnya: tunggal atau jamak?
c: I want **another** cup of tea.|Saya ingin secangkir teh lagi.
c: **Other** people like coffee.|Orang lain suka kopi.
b: **another** city|Tunggal.
b: **other** cities|Jamak.
x: Dengan angka, *another* boleh diikuti jamak: *another ten minutes*.
t: Some birds sing, but ___ birds do not.|other|another|*Birds* jamak, jadi *other*.
t: The two friends help each ___.|other|another|Pasangan tetapnya *each other*.
=lb
tujuan: Menemukan kata yang harus dihapus karena tugas atau artinya sudah ada.
#lb.subjek|Subjek yang ditulis dua kali
r: subjek + (keterangan) + predikat, tanpa *it, he, she, they* lagi
a: Kalau subjek sudah ditulis sebagai benda, jangan ditambah kata ganti untuk hal yang sama: *The boy is tall*, bukan *The boy he is tall*.
k: Lompati keterangan di antara koma, lalu baca subjek dan predikatnya saja. Kalau ada kata ganti tepat sebelum verb, hapus.
c: **My uncle**, who lives in Bandung, **is** a doctor.|Paman saya, yang tinggal di Bandung, seorang dokter.
c: **The dogs** in the yard **bark** at night.|Anjing di halaman itu menggonggong pada malam hari.
b: **The book** is old.|Subjek: *the book*.
b: **It** is old.|Subjek: *it*. Pilih salah satu.
x: *It* tetap benar kalau benda sebelumnya bukan subjek: *When the book fell, it broke*.
t: The river, which is very long, ___ into the sea.|flows|it flows|Subjeknya sudah ada, *the river*.
#lb.arti|Dua kata dengan arti yang sama
r: *return* tanpa *back*; *repeat* tanpa *again*; *advance* tanpa *forward*; *annually* atau *every year*
a: Sebuah arti cukup ditulis sekali. *Return* sudah berarti "kembali", jadi *return back* mengulang.
k: Terjemahkan kedua kata yang berdekatan. Kalau artinya sama, hapus satu.
c: They **returned** home.|Mereka kembali ke rumah.
c: The fair is held **every year**.|Pasar malam diadakan setiap tahun.
b: **enough** food|Cukup.
b: **sufficient** food|Juga cukup. Jangan dipakai bersama.
t: Please ___ the question.|repeat|repeat again|*Repeat* sudah berarti "mengulang".
#lb.reason|The reason is that, the cause is
r: *the reason (that)* ... *is that* + kalimat; *the cause of* ... *is* + benda
a: *The reason* sudah berarti "alasan", jadi sesudah *is* dipakai *that*, bukan *because*. Begitu juga *the cause was*, tanpa *due to*.
k: Kalau subjeknya *the reason* atau *the cause*, lihat kata sesudah *is* atau *was*.
c: **The reason** he left **is that** he was sick.|Alasan ia pergi adalah karena ia sakit.
c: **The cause** of the fire **was** a candle.|Penyebab kebakaran itu lilin.
b: He left **because** he was sick.|Tanpa *the reason*.
b: **The reason** he left is **that** he was sick.|Dengan *the reason*.
t: The reason the road is closed is ___ it is flooded.|that|because|Sudah ada *the reason*, jadi *that*.
#lb.klausa|Kata ganti berlebih di anak kalimat
r: benda + *who, which, that* + verb; benda + *that* + subjek + verb (tanpa objek lagi)
a: *Who*, *which*, dan *that* sudah menjadi subjek atau objek di anak kalimatnya. Jangan ditambah *he*, *it*, atau *them* untuk hal yang sama.
k: Baca anak kalimatnya: siapa yang melakukan, apa yang dikenai? Kalau sudah diwakili *that*, hapus kata gantinya.
c: The man **who fixed** the car is here.|Orang yang memperbaiki mobil itu ada di sini.
c: The bread **that she made** was good.|Roti yang ia buat enak.
b: the letter **that he wrote**|Benar: *that* menjadi objek.
b: He wrote **it**.|Tanpa *that*, baru memakai *it*.
t: The song that we ___ was old.|heard|heard it|*That* sudah menjadi objek *heard*.
#lb.sambung|Satu kata sambung untuk dua bagian
r: *although* A, B; atau A, *but* B; *because* A, B; atau A, *so* B
a: Dalam bahasa Indonesia "walaupun ... tetapi" dan "karena ... maka" biasa dipakai. Dalam bahasa Inggris cukup satu.
k: Kalau kalimat dimulai dengan *although*, *because*, atau *since*, cek awal bagian kedua. Kalau ada *but* atau *so*, hapus.
c: **Although** it rained, we went out.|Walaupun hujan, kami tetap pergi.
c: It rained, **but** we went out.|Hujan, tetapi kami tetap pergi.
b: **Because** he was tired, he slept.|Satu: *because*.
b: He was tired, **so** he slept.|Satu: *so*.
t: Although the box is small, ___ is heavy.|it|but it|Sudah ada *although*, jadi tanpa *but*.
#lb.banding|More dan -er sekaligus
r: *-er than* atau *more ... than*, salah satu
a: Kata pendek memakai *-er*, kata panjang memakai *more*. Keduanya tidak dipakai bersama.
k: Kalau ada *more* di depan kata berakhiran *-er*, hapus *more*.
c: This bag is **lighter** than that one.|Tas ini lebih ringan daripada yang itu.
c: This bag is **more expensive**.|Tas ini lebih mahal.
b: **quieter**|Dengan *-er*.
b: **more difficult**|Dengan *more*.
t: The new road is ___.|safer|more safer|*Safer* sudah berarti "lebih aman".`.split("\n").forEach((l) => {
    if (!l.trim()) return;
    if (l[0] === "=") { topic = topics[l.slice(1)] = { id: l.slice(1), goal: "", list: [] }; p = null; return; }
    if (l[0] === "#") { const [id, title] = l.slice(1).split("|"); p = pola[id] = { id, topic: topic.id, title, r: "", a: [], k: [], c: [], b: [], x: [], t: [] }; topic.list.push(p); return; }
    const m = /^(tujuan|[rakcbxti]): (.*)$/.exec(l);
    if (!m) throw new Error(`baris materi: ${l}`);
    if (m[1] === "tujuan") topic.goal = m[2];
    else if (m[1] === "r") p.r = m[2];
    else if (m[1] === "i") istilah.push(m[2].split("|"));
    else p[m[1]].push(/[cbt]/.test(m[1]) ? m[2].split("|") : m[2]);
  });
  return { files, topics, pola, istilah, get: (id) => pola[id] || null };
})();

if (typeof module !== "undefined") module.exports = POLA;
