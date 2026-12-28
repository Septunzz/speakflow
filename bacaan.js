/* Bacaan santai: 40 teks tanpa soal, untuk membiasakan mata membaca dan menambah verb.
   Semuanya ditulis sendiri untuk SpeakFlow. Yang berjenis Fakta dan Sejarah memakai kejadian nyata, yang berjenis Cerita adalah karangan.
   Format:  # id | jenis | Judul | keterangan        id tidak boleh berubah, karena dipakai di data kemajuan
            > Kalimat.|Artinya.                       paragraf baru
            + Kalimat.|Artinya.                       kalimat lanjutan di paragraf yang sama
            [stumbled=terhuyung]                      verb yang digarisbawahi, artinya sesuai kalimat itu. V1-nya dicari sendiri di verbs.js
            [teks:lemma=arti]                         kalau V1-nya perlu disebut
            {hallway=lorong}                          kosakata lain (benda, sifat, frasa) */
const BACAAN = (() => {
  "use strict";
  const list = [];
  const MARK = /\[([^\]=:]+)(?::([^\]=]+))?=([^\]]+)\]|\{([^}=]+)=([^}]+)\}/g;

  /** Tandanya dilepas dari kalimat, letaknya dicatat. */
  function line(raw, start) {
    const [src, id] = raw.split("|"), marks = [];
    let en = "", at = 0;
    for (const m of src.matchAll(MARK)) {
      en += src.slice(at, m.index);
      const verb = !!m[1], text = m[1] || m[4];
      marks.push({ from: en.length, to: en.length + text.length, text, lemma: m[2] || "", id: m[3] || m[5], verb });
      en += text;
      at = m.index + m[0].length;
    }
    return { en: en + src.slice(at), id, start, marks };
  }
  function level(n, text) {
    let t = null;
    text.trim().split("\n").map((l) => l.trim()).filter(Boolean).forEach((l) => {
      const c = l[0], rest = l.slice(1).trim();
      if (c === "#") {
        const [id, kind, title, about] = rest.split(" | ");
        t = { id, kind, title, about, level: n, lines: [] };
        return list.push(t);
      }
      t.lines.push(line(rest, c === ">"));
    });
  }

  // ==================== Mudah ====================
  level(1, `
# kucing-bus | Cerita | The Cat on the Bus | Seekor kucing naik bus yang sama setiap pagi.
> Every morning, a gray cat waited at the bus stop near the market.|Setiap pagi, seekor kucing abu-abu menunggu di halte dekat pasar.
+ When the bus stopped, the cat [leaped=melompat] inside and sat on the front seat.|Ketika busnya berhenti, kucing itu melompat masuk dan duduk di kursi depan.
+ Some passengers [giggled=tertawa kecil], and others [stared=menatap lama] at it.|Beberapa penumpang tertawa kecil, dan yang lain menatapnya lama.
> The driver, Mr. Karno, did not mind.|Sopirnya, Pak Karno, tidak keberatan.
+ "This cat is my best customer," he said. "It never complains."|"Kucing ini pelanggan terbaik saya," katanya. "Dia tidak pernah mengeluh."
+ The cat looked out of the window, [blinked=berkedip], and [yawned=menguap].|Kucing itu melihat ke luar jendela, berkedip, lalu menguap.
> After six stops, the cat always [hopped=melompat kecil] off near the river.|Sesudah enam halte, kucing itu selalu melompat turun di dekat sungai.
+ Mr. Karno was {curious=penasaran}, so one day he followed it.|Pak Karno penasaran, jadi suatu hari dia mengikutinya.
+ The cat [strolled=berjalan santai] past the shops and stopped at a small door.|Kucing itu berjalan santai melewati toko-toko dan berhenti di depan sebuah pintu kecil.
+ An old woman opened it and smiled.|Seorang nenek membuka pintu itu dan tersenyum.
> "You are late today," she told the cat.|"Kamu terlambat hari ini," katanya kepada si kucing.
+ She [stroked=mengelus] its head and gave it a small fish.|Dia mengelus kepalanya dan memberinya seekor ikan kecil.
+ Then she saw the driver and [chuckled=terkekeh].|Lalu dia melihat sopir itu dan terkekeh.
+ "My cat lives with my daughter," she said, "but it [insists=bersikeras] on having breakfast with me."|"Kucing saya tinggal dengan anak perempuan saya," katanya, "tetapi dia bersikeras sarapan bersama saya."
> From that day, Mr. Karno kept the front seat empty every morning.|Sejak hari itu, Pak Karno selalu mengosongkan kursi depan setiap pagi.

# madu | Fakta | Why Honey Lasts | Makanan lain basi, madu tidak. Kenapa?
> Most food goes bad after a few days or weeks.|Kebanyakan makanan basi setelah beberapa hari atau minggu.
+ Milk turns {sour=asam}, and bread becomes {moldy=berjamur}.|Susu menjadi asam, dan roti menjadi berjamur.
+ Honey is different, because it can stay good for many years.|Madu berbeda, karena bisa tetap baik selama bertahun-tahun.
> Why does this happen?|Mengapa bisa begitu?
+ Honey [consists=terdiri] mostly of sugar, and it has very little water.|Madu sebagian besar terdiri dari gula, dan airnya sangat sedikit.
+ Tiny living things, such as {bacteria=bakteri}, need water to [survive=bertahan hidup].|Makhluk hidup yang sangat kecil, seperti bakteri, butuh air untuk bertahan hidup.
+ In honey, the sugar pulls the water out of them, so they [perish=mati].|Di dalam madu, gulanya menarik air keluar dari tubuh mereka, sehingga mereka mati.
+ Honey is also slightly {acidic=bersifat asam}, and most bacteria cannot [tolerate=tahan terhadap] that.|Madu juga sedikit bersifat asam, dan kebanyakan bakteri tidak tahan terhadap itu.
> Bees do an important part of the work.|Lebah mengerjakan bagian yang penting.
+ They [gather=mengumpulkan] {nectar=nektar, cairan manis bunga} from flowers, and then they move their wings to dry it.|Mereka mengumpulkan nektar dari bunga, lalu menggerakkan sayapnya untuk mengeringkannya.
+ When the honey is ready, they cover it with {wax=lilin lebah}.|Ketika madunya sudah siap, mereka menutupnya dengan lilin lebah.
> If your honey becomes hard, do not [discard=membuang] it.|Kalau madumu mengeras, jangan dibuang.
+ Put the jar in warm water, and the {crystals=kristal} will [dissolve=larut].|Taruh stoplesnya di air hangat, dan kristalnya akan larut.
+ But always close the lid, because honey can [absorb=menyerap] water from the air and begin to [ferment=mengalami fermentasi].|Tetapi selalu tutup rapat, karena madu bisa menyerap air dari udara dan mulai berfermentasi.
+ And never give honey to a baby under one year old, because it can make the baby very sick.|Dan jangan pernah memberi madu kepada bayi di bawah satu tahun, karena bisa membuatnya sakit parah.

# malam-hujan | Cerita | A Rainy Night in the Dorm | Lampu padam, lalu ada bunyi aneh di lorong.
> It was almost midnight, and the rain would not stop.|Waktu itu hampir tengah malam, dan hujannya tidak mau berhenti.
+ Dina was studying alone in her room when the lights went out.|Dina sedang belajar sendirian di kamarnya ketika lampu padam.
+ She [gasped=terkesiap, menahan napas karena kaget] and [grabbed=menyambar, meraih cepat] her phone.|Dia terkesiap dan menyambar ponselnya.
> Then she heard a strange sound from the {hallway=lorong}.|Lalu dia mendengar bunyi aneh dari lorong.
+ Something was [scratching=menggaruk, menggesek] the floor outside her door.|Ada sesuatu yang menggesek lantai di luar pintunya.
+ Dina [crept=berjalan mengendap-endap] to the door and listened.|Dina mengendap-endap ke pintu dan mendengarkan.
+ The sound stopped, and someone [whispered=berbisik], "Dina, are you awake?"|Bunyi itu berhenti, dan seseorang berbisik, "Dina, kamu masih bangun?"
> It was her friend Rani, [dragging=menyeret] a pair of wet shoes behind her.|Ternyata itu temannya, Rani, yang menyeret sepasang sepatu basah di belakangnya.
+ She was holding a candle that had already [melted=meleleh] halfway.|Dia memegang lilin yang sudah meleleh setengahnya.
+ "My umbrella is broken, and I [spilled=menumpahkan] my noodles," Rani said, and she [sighed=menghela napas].|"Payungku rusak, dan mi-ku tumpah," kata Rani, lalu dia menghela napas.
+ Dina tried to be serious, but then she [burst=meledak, tiba-tiba (tertawa)] out laughing.|Dina berusaha serius, tetapi kemudian tawanya meledak.
> They shared one bowl of hot noodles by {candlelight=cahaya lilin}.|Mereka makan semangkuk mi panas berdua diterangi cahaya lilin.
+ The sound of the rain slowly [faded=memudar, makin pelan], but they kept talking until morning.|Bunyi hujan perlahan memudar, tetapi mereka terus mengobrol sampai pagi.
+ Sometimes a bad night can [turn out=berakhir, ternyata menjadi] to be a good memory.|Kadang malam yang buruk ternyata bisa menjadi kenangan yang indah.

# pisang-goreng | Cerita | The Last Fried Banana | Tinggal satu di piring, dan dua orang sama-sama lapar.
> There was only one fried banana left on the plate.|Hanya tersisa satu pisang goreng di piring.
+ Bimo looked at it, and his sister Lala looked at it too.|Bimo memandanginya, dan adiknya, Lala, juga memandanginya.
+ Nobody said a word.|Tidak ada yang bicara sepatah kata pun.
> "You can have it," Bimo said {politely=dengan sopan}.|"Buat kamu saja," kata Bimo dengan sopan.
+ "No, you take it," Lala answered.|"Tidak, buat kamu," jawab Lala.
+ Both of them [intended=berniat] to be kind, but both of them were very hungry.|Dua-duanya berniat baik, tetapi dua-duanya sangat lapar.
> Lala [leaned=mencondongkan badan] a little closer to the plate.|Lala mencondongkan badan sedikit lebih dekat ke piring.
+ "Let's [compromise=saling mengalah, ambil jalan tengah]," Bimo said at last. "We can cut it in half."|"Ayo kita ambil jalan tengah," kata Bimo akhirnya. "Kita bisa membelahnya jadi dua."
+ Lala agreed and went to the kitchen to get a knife.|Lala setuju dan pergi ke dapur mengambil pisau.
> When she came back, the plate was empty.|Ketika dia kembali, piringnya sudah kosong.
+ Bimo lifted both hands and [swore=bersumpah] that he had not touched it.|Bimo mengangkat kedua tangannya dan bersumpah bahwa dia tidak menyentuhnya.
+ Lala [glared=melotot] at him.|Lala melotot kepadanya.
> Then they heard a soft sound under the table.|Lalu mereka mendengar suara pelan di bawah meja.
+ Their little brother was sitting there, [chewing=mengunyah] happily, with oil on his {cheeks=pipi}.|Adik bungsu mereka duduk di sana, mengunyah dengan gembira, pipinya penuh minyak.
+ "Nobody wanted it," he [mumbled=bergumam tidak jelas] with his mouth full.|"Kan tidak ada yang mau," gumamnya dengan mulut penuh.
+ Bimo and Lala laughed, and then they [persuaded=membujuk] their mother to fry some more.|Bimo dan Lala tertawa, lalu mereka membujuk ibu mereka untuk menggoreng lagi.

# menguap | Fakta | Why Do We Yawn? | Hati-hati, bacaan ini bisa membuatmu menguap.
> Read this text carefully, because it may make you [yawn=menguap].|Baca teks ini hati-hati, karena bisa membuatmu menguap.
+ When you yawn, your mouth opens wide, you [inhale=menarik napas] deeply, and your ears feel strange for a second.|Ketika kamu menguap, mulutmu terbuka lebar, kamu menarik napas dalam-dalam, dan telingamu terasa aneh sesaat.
> People usually yawn when they are tired or bored.|Orang biasanya menguap ketika lelah atau bosan.
+ But athletes sometimes yawn before a race, and even babies yawn before they are born.|Tetapi atlet kadang menguap sebelum lomba, dan bayi bahkan sudah menguap sebelum lahir.
+ So what is it for?|Jadi, apa gunanya?
> Scientists still [debate=memperdebatkan] the answer.|Para ilmuwan masih memperdebatkan jawabannya.
+ Some of them [claim=menyatakan] that yawning cools the brain.|Sebagian dari mereka menyatakan bahwa menguap mendinginkan otak.
+ Others think it helps the body to [shift=beralih] from rest to action.|Yang lain berpendapat bahwa menguap membantu tubuh beralih dari istirahat ke bergerak.
> One thing is certain: yawning is {contagious=menular}.|Satu hal yang pasti: menguap itu menular.
+ If you [glimpse=melihat sekilas] someone yawning, you may [struggle=bersusah payah] to stop yourself.|Kalau kamu melihat sekilas orang menguap, kamu mungkin bersusah payah menahan diri.
+ Some studies [indicate=menunjukkan] that we catch yawns more easily from family and close friends.|Beberapa penelitian menunjukkan bahwa kita lebih mudah tertular menguap dari keluarga dan teman dekat.
+ Even dogs can yawn after they [observe=mengamati] a person doing it.|Anjing pun bisa menguap setelah mengamati orang yang menguap.
> So if a friend yawns while you are talking, do not feel [insulted=tersinggung, terhina].|Jadi kalau temanmu menguap ketika kamu bicara, jangan tersinggung.
+ Maybe your friend is not bored.|Mungkin temanmu tidak bosan.
+ Maybe a tired brain is only trying to [adjust=menyesuaikan diri].|Mungkin otaknya yang lelah hanya sedang berusaha menyesuaikan diri.
> By the way, did you yawn?|Omong-omong, kamu tadi menguap?

# radio-kakek | Cerita | My Grandfather's Radio | Radio tua yang tidak boleh diganti.
> My grandfather owned a brown radio that was older than my father.|Kakek saya punya radio cokelat yang umurnya lebih tua dari ayah saya.
+ Every evening, he [wiped=mengelap] the dust from it and turned it on.|Setiap malam, dia mengelap debunya lalu menyalakannya.
+ The songs were old, but he [hummed=bersenandung] along with all of them.|Lagu-lagunya sudah tua, tetapi dia ikut bersenandung untuk semuanya.
> One day, the radio stopped working.|Suatu hari, radio itu mati.
+ My father wanted to [replace=mengganti] it with a new one, but Grandpa [refused=menolak].|Ayah saya ingin menggantinya dengan yang baru, tetapi Kakek menolak.
+ "This radio [accompanied=menemani] me when I was young and poor," he said.|"Radio ini menemani saya waktu saya masih muda dan miskin," katanya.
> So I decided to [mend=memperbaiki] it myself.|Jadi saya memutuskan untuk memperbaikinya sendiri.
+ I watched some videos, opened the back, and [scrubbed=menggosok kuat-kuat] the {rusty=berkarat} parts.|Saya menonton beberapa video, membuka bagian belakangnya, dan menggosok bagian-bagian yang berkarat.
+ Then I [fastened=mengencangkan, memasang erat] one loose {wire=kabel}.|Lalu saya mengencangkan satu kabel yang longgar.
+ It took me three nights.|Butuh tiga malam.
> On the fourth night, there was a small noise, and then a song came out.|Pada malam keempat, terdengar bunyi kecil, lalu keluarlah sebuah lagu.
+ Grandpa did not say anything for a long time.|Kakek tidak berkata apa-apa cukup lama.
+ He [squeezed=meremas, menggenggam erat] my hand, and I saw him [weep=menangis pelan].|Dia menggenggam erat tangan saya, dan saya melihatnya menangis pelan.
> He is gone now, but I still [cherish=menyayangi dan menjaga baik-baik] that radio.|Dia sudah tiada sekarang, tetapi saya masih menjaga baik-baik radio itu.
+ When it plays, the room feels full again.|Ketika radio itu berbunyi, ruangannya terasa penuh lagi.

# belajar-motor | Cerita | Learning to Ride a Motorbike | Pelajaran pertama di lapangan kosong.
> I was nineteen when I finally learned to ride a motorbike.|Umur saya sembilan belas ketika akhirnya belajar naik motor.
+ My cousin Arif agreed to teach me in an empty field.|Sepupu saya, Arif, setuju mengajari saya di lapangan kosong.
> "First, [grip=menggenggam erat] the handles," he said. "Then turn the {throttle=gas (di setang)} slowly."|"Pertama, genggam erat setangnya," katanya. "Lalu putar gasnya pelan-pelan."
+ I listened carefully, but my hands were [sweating=berkeringat].|Saya mendengarkan baik-baik, tetapi tangan saya berkeringat.
> I turned it too fast.|Saya memutarnya terlalu cepat.
+ The motorbike jumped forward and [dashed=melesat] across the grass.|Motornya meloncat ke depan dan melesat di atas rumput.
+ Arif [yelled=berteriak], "Brake! Brake!"|Arif berteriak, "Rem! Rem!"
+ I closed my eyes, which was a terrible idea.|Saya malah menutup mata, dan itu ide yang buruk sekali.
> The motorbike hit a {haystack=tumpukan jerami} and stopped.|Motornya menabrak tumpukan jerami dan berhenti.
+ I [stumbled=berjalan terhuyung] out with dry grass in my hair.|Saya keluar terhuyung-huyung dengan rumput kering di rambut.
+ Arif tried to look serious, but he could not [resist=menahan diri] laughing.|Arif berusaha terlihat serius, tetapi dia tidak bisa menahan tawa.
> I wanted to go home, but he [encouraged=menyemangati] me to try again.|Saya ingin pulang, tetapi dia menyemangati saya untuk mencoba lagi.
+ "Everyone falls," he said. "Good riders [get over=bangkit dari, tidak larut dalam] it."|"Semua orang pernah jatuh," katanya. "Pengendara yang baik bangkit lagi."
+ By sunset, I could [glide=meluncur mulus] around the field without fear.|Menjelang matahari terbenam, saya sudah bisa meluncur mulus mengelilingi lapangan tanpa takut.
+ My clothes were dirty, but I had never felt so proud.|Baju saya kotor, tetapi saya belum pernah merasa sebangga itu.

# surat-masa-depan | Renungan | A Letter to Future Me | Surat dari lantai kamar untuk diri sendiri lima tahun lagi.
> Hello, future me.|Halo, diriku di masa depan.
+ I am writing this on the floor of my room because my desk is full of books.|Aku menulis ini di lantai kamar karena mejaku penuh buku.
+ Today I failed a test, and I almost gave up.|Hari ini aku gagal ujian, dan aku hampir menyerah.
+ Then I decided to write to you.|Lalu aku memutuskan untuk menulis kepadamu.
> Do you still [procrastinate=menunda-nunda pekerjaan]?|Apa kamu masih suka menunda-nunda pekerjaan?
+ I hope you do not, because I do it every day.|Kuharap tidak, karena aku melakukannya setiap hari.
+ Last night I [postponed=menunda] my homework until midnight, and then I [dozed off=ketiduran] on my keyboard.|Tadi malam aku menunda PR sampai tengah malam, lalu ketiduran di atas keyboard.
> I also hope you have [overcome=mengatasi] your fear of speaking.|Aku juga berharap kamu sudah mengatasi rasa takutmu berbicara.
+ This morning I [hesitated=ragu-ragu] for ten minutes before I asked one question in class.|Pagi ini aku ragu-ragu sepuluh menit sebelum mengajukan satu pertanyaan di kelas.
+ My voice was shaking, but the teacher smiled and answered.|Suaraku gemetar, tetapi gurunya tersenyum dan menjawab.
+ It was a small {victory=kemenangan}.|Itu sebuah kemenangan kecil.
> Please do not [neglect=mengabaikan] your old friends.|Tolong jangan abaikan teman-teman lamamu.
+ Call Mom often, because she says she is fine even when she misses you.|Sering-seringlah menelepon Ibu, karena dia bilang baik-baik saja meskipun sedang rindu kamu.
+ And remember to [stretch=meregangkan badan], drink water, and sleep.|Dan ingat untuk meregangkan badan, minum air, dan tidur.
> I do not know what you have [achieved=mencapai, meraih].|Aku tidak tahu apa saja yang sudah kamu raih.
+ Maybe everything went well, or maybe some plans [fell through=gagal terlaksana].|Mungkin semuanya berjalan lancar, atau mungkin ada rencana yang gagal terlaksana.
+ I am proud of you anyway, because you started here, on this floor.|Aku tetap bangga kepadamu, karena kamu memulainya di sini, di lantai ini.

# sandal | Cerita | The Missing Sandal | Lima orang mencari satu sandal kiri.
> After evening prayer, Yusuf could not find his left sandal.|Sesudah salat magrib, Yusuf tidak bisa menemukan sandal kirinya.
+ The right one was still there, alone by the stairs.|Yang kanan masih ada, sendirian di dekat tangga.
+ He [peered=mengintip, melihat dengan saksama] under the bench and behind the {flowerpots=pot bunga}.|Dia mengintip ke bawah bangku dan ke belakang pot bunga.
> An old man saw him and offered to help.|Seorang bapak tua melihatnya dan menawarkan bantuan.
+ Soon five people were looking for one sandal.|Tak lama kemudian, lima orang sibuk mencari satu sandal.
+ Someone even [accused=menuduh] the neighbor's cat.|Ada yang bahkan menuduh kucing tetangga.
+ The cat was [snoring=mendengkur] loudly, so it was probably {innocent=tidak bersalah}.|Kucing itu sedang mendengkur keras, jadi mungkin dia tidak bersalah.
> Then a small boy [nudged=menyenggol] Yusuf and pointed at the road.|Lalu seorang anak kecil menyenggol Yusuf dan menunjuk ke jalan.
+ A young man was [limping=berjalan pincang] back toward the {mosque=masjid}.|Seorang pemuda berjalan pincang kembali ke arah masjid.
+ He was wearing two different sandals, and both were for the left foot.|Dia memakai dua sandal yang berbeda, dan dua-duanya untuk kaki kiri.
> "I am so sorry," he said. "I was in a hurry, and I [grabbed=menyambar] the wrong one."|"Maaf sekali," katanya. "Saya buru-buru, dan saya menyambar sandal yang salah."
+ Everybody laughed, and the two men [swapped=bertukar] sandals.|Semua orang tertawa, dan kedua orang itu bertukar sandal.
> Yusuf walked home happily, and he [regretted=menyesali] only one thing.|Yusuf pulang dengan senang, dan hanya satu hal yang dia sesali.
+ He had forgotten to ask the young man's name.|Dia lupa menanyakan nama pemuda itu.

# ayam-jago | Cerita | The Noisy Rooster | Ayam yang berkokok pukul dua pagi.
> In my village, there was a {rooster=ayam jantan} named Jagur.|Di desa saya, ada ayam jantan bernama Jagur.
+ Most roosters wake people at five in the morning.|Kebanyakan ayam jantan membangunkan orang pukul lima pagi.
+ Jagur started at two.|Jagur mulai pukul dua.
> He stood on the {fence=pagar} and [shrieked=memekik] until every baby in the village was crying.|Dia berdiri di atas pagar dan memekik sampai semua bayi di desa menangis.
+ The neighbors [begged=memohon] his owner, Mrs. Ijah, to sell him.|Para tetangga memohon kepada pemiliknya, Bu Ijah, supaya menjualnya.
+ Mrs. Ijah [ignored=mengabaikan] them.|Bu Ijah mengabaikan mereka.
> One night, Jagur was louder than ever.|Suatu malam, Jagur lebih berisik daripada biasanya.
+ People ran out of their houses to [tell off=memarahi] Mrs. Ijah.|Orang-orang berlari keluar rumah untuk memarahi Bu Ijah.
+ Then they smelled smoke.|Lalu mereka mencium bau asap.
+ Fire was [creeping=merayap] up the wall of the {rice barn=lumbung padi}.|Api sedang merayap naik di dinding lumbung padi.
> Everyone brought water, and they stopped the fire in time.|Semua orang membawa air, dan mereka berhasil memadamkan apinya tepat waktu.
+ Nobody was hurt, and the rice was saved.|Tidak ada yang terluka, dan padinya selamat.
> The next day, the neighbors brought corn for Jagur, and he [devoured=melahap] all of it.|Keesokan harinya, para tetangga membawakan jagung untuk Jagur, dan dia melahap semuanya.
+ He still sings at two in the morning.|Dia masih berkokok pukul dua pagi.
+ Now people just [sigh=menghela napas], smile, and go back to sleep.|Sekarang orang-orang hanya menghela napas, tersenyum, lalu tidur lagi.

# nelayan | Cerita | The Fisherman and the Storm | Langitnya biru, tetapi burung-burung pergi.
> Old Salim had been a fisherman for forty years.|Pak Tua Salim sudah empat puluh tahun menjadi nelayan.
+ One morning, the sea was calm, but he did not take his boat out.|Suatu pagi, lautnya tenang, tetapi dia tidak membawa perahunya melaut.
+ "The birds are [fleeing=melarikan diri] from the sea," he said. "A storm is coming."|"Burung-burung melarikan diri dari laut," katanya. "Badai akan datang."
> A young fisherman named Dodi [mocked=mengejek] him.|Seorang nelayan muda bernama Dodi mengejeknya.
+ "The sky is blue," Dodi said. "You are just old and lazy."|"Langitnya biru," kata Dodi. "Bapak cuma sudah tua dan malas."
+ He pushed his boat into the water and went out alone.|Dia mendorong perahunya ke air dan pergi sendirian.
> By noon, black clouds had [emerged=muncul] from the west.|Menjelang siang, awan hitam sudah muncul dari barat.
+ The wind [intensified=makin kuat], and the waves [swelled=membesar].|Anginnya makin kuat, dan ombaknya membesar.
+ Dodi's boat [swayed=bergoyang] left and right, and he was [terrified=sangat ketakutan].|Perahu Dodi bergoyang ke kiri dan ke kanan, dan dia sangat ketakutan.
> Then he saw a small light.|Lalu dia melihat cahaya kecil.
+ Salim was standing on the {shore=tepi pantai}, holding a lamp above his head.|Salim berdiri di tepi pantai, mengangkat lampu di atas kepalanya.
+ Dodi followed the light and used all his strength to reach the beach.|Dodi mengikuti cahaya itu dan mengerahkan seluruh tenaganya untuk mencapai pantai.
> He [crawled=merangkak] out of the boat, [shivering=menggigil] with cold.|Dia merangkak keluar dari perahu, menggigil kedinginan.
+ Salim [wrapped=membungkus, menyelimuti] him in a dry cloth and gave him hot tea.|Salim menyelimutinya dengan kain kering dan memberinya teh panas.
+ He did not [lecture=menceramahi] the young man.|Dia tidak menceramahi pemuda itu.
+ He only said, "Next time, ask the birds."|Dia hanya berkata, "Lain kali, tanyalah kepada burung."

# tanpa-ponsel | Cerita | A Day Without a Phone | Ponselnya masuk ember, dan harinya berubah.
> Last Sunday, my phone fell into a bucket of water.|Minggu lalu, ponsel saya jatuh ke ember berisi air.
+ The screen went black and stayed black.|Layarnya menjadi hitam dan tetap hitam.
+ At first, I was [frustrated=frustrasi, kesal], and my hand kept looking for the phone in my pocket.|Awalnya saya kesal, dan tangan saya terus mencari ponsel di saku.
> But after lunch, something [shifted=berubah, bergeser].|Tetapi sesudah makan siang, ada yang berubah.
+ I sat outside and [gazed=memandang lama] at the sky.|Saya duduk di luar dan memandang langit lama sekali.
+ I heard birds, children, and a man selling ice cream.|Saya mendengar burung, anak-anak, dan penjual es krim.
+ Had these sounds always been there?|Apakah suara-suara ini selalu ada di sana?
> In the afternoon, I [ran into=bertemu tanpa sengaja] my neighbor, Mr. Hasan.|Sore harinya, saya bertemu tanpa sengaja dengan tetangga saya, Pak Hasan.
+ We had lived next to each other for two years, but we had never really talked.|Kami sudah dua tahun tinggal bersebelahan, tetapi belum pernah benar-benar mengobrol.
+ He showed me his {orchids=anggrek} and [recounted=menceritakan] funny stories about his old job.|Dia menunjukkan anggreknya dan menceritakan kisah-kisah lucu tentang pekerjaan lamanya.
> At night, I [skimmed=membaca sekilas] the first page of a book, and then I could not stop reading.|Malamnya, saya membaca sekilas halaman pertama sebuah buku, lalu tidak bisa berhenti membaca.
> On Monday, a shop fixed my phone.|Hari Senin, sebuah toko memperbaiki ponsel saya.
+ There were eighty-six messages, and only two of them were important.|Ada delapan puluh enam pesan, dan hanya dua yang penting.
+ Now I turn my phone off every Sunday afternoon.|Sekarang saya mematikan ponsel setiap Minggu sore.
+ I was afraid of missing the world, but it [turned out=ternyata] that the world was outside.|Saya takut ketinggalan dunia, tetapi ternyata dunianya ada di luar.
`);

  // ==================== Sedang ====================
  level(2, `
# peta-perpustakaan | Cerita | The Map in the Library Book | Selembar peta buatan tangan jatuh dari buku tua.
> Nadia was [skimming=membaca sekilas] an old history book in the campus library when a piece of paper fell out.|Nadia sedang membaca sekilas buku sejarah tua di perpustakaan kampus ketika selembar kertas jatuh dari dalamnya.
+ It had been [folded=dilipat] many times, and its edges had begun to [fray=berjumbai, rusak di tepinya].|Kertas itu sudah dilipat berkali-kali, dan tepinya mulai berjumbai.
+ It was a map of the campus, drawn by hand, with a red cross behind the old {water tower=menara air}.|Itu peta kampus yang digambar dengan tangan, dengan tanda silang merah di belakang menara air tua.
> At first, she [assumed=mengira] it was a joke.|Awalnya, dia mengira itu lelucon.
+ But the date in the corner said 1978, and the ink had almost [faded=pudar].|Tetapi tanggal di sudutnya tertulis 1978, dan tintanya hampir pudar.
+ Nadia [convinced=meyakinkan] her friend Tom to help her, and that evening they [sneaked=menyelinap] past the security post.|Nadia meyakinkan temannya, Tom, untuk membantunya, dan malam itu mereka menyelinap melewati pos satpam.
> Behind the tower, the ground was covered with {weeds=rumput liar}.|Di belakang menara, tanahnya tertutup rumput liar.
+ Tom [dug=menggali] for almost an hour while Nadia held the light.|Tom menggali hampir satu jam sementara Nadia memegang senter.
+ He was about to [call off=membatalkan] the search when his {shovel=sekop} hit something hard.|Dia hampir membatalkan pencarian ketika sekopnya mengenai sesuatu yang keras.
+ They [scraped=mengikis] the soil away and [hauled=menarik dengan susah payah] out a metal box.|Mereka mengikis tanahnya dan menarik keluar sebuah kotak logam dengan susah payah.
> The lock had [rusted=berkarat], so they had to [smash=menghantam sampai pecah] it with a stone.|Gemboknya sudah berkarat, jadi mereka harus menghantamnya dengan batu.
+ There was no gold inside.|Tidak ada emas di dalamnya.
+ Instead, they found letters, photographs, and a note from five students who had [graduated=lulus] in 1978.|Yang mereka temukan adalah surat, foto, dan sebuah catatan dari lima mahasiswa yang lulus pada 1978.
+ "If you found this, you are curious, and curious people should become friends," it said.|"Kalau kamu menemukan ini, kamu orang yang penasaran, dan orang-orang yang penasaran sebaiknya berteman," begitu isinya.
+ "Please add something of your own and [bury=mengubur] the box again."|"Tolong tambahkan sesuatu milikmu dan kubur lagi kotak ini."
> Nadia and Tom looked at each other and smiled.|Nadia dan Tom saling memandang dan tersenyum.
+ The next night, they returned with a photograph, a letter, and a new map.|Malam berikutnya, mereka kembali membawa foto, surat, dan peta baru.
+ Somewhere in the library, an old book is waiting for the next reader.|Di suatu tempat di perpustakaan, sebuah buku tua menunggu pembaca berikutnya.

# krakatau | Sejarah | The Loudest Sound in History | Letusan yang terdengar hampir lima ribu kilometer jauhnya.
> On the morning of August 27, 1883, a volcano between Java and Sumatra [erupted=meletus] with terrible force.|Pada pagi 27 Agustus 1883, sebuah gunung api di antara Jawa dan Sumatra meletus dengan kekuatan dahsyat.
+ Its name was Krakatoa, or Krakatau in Indonesian.|Namanya Krakatoa, atau Krakatau dalam bahasa Indonesia.
> For months, the volcano had been [emitting=mengeluarkan] steam and {ash=abu}, but few people [anticipated=menduga sebelumnya] what would happen next.|Berbulan-bulan sebelumnya, gunung itu sudah mengeluarkan uap dan abu, tetapi hanya sedikit orang yang menduga apa yang akan terjadi.
+ The final {explosion=ledakan} was so powerful that most of the island [collapsed=runtuh] into the sea.|Ledakan terakhirnya begitu kuat sehingga sebagian besar pulau itu runtuh ke laut.
+ People heard it on an island almost five thousand kilometers away, and they thought it was the sound of guns from a ship.|Orang-orang mendengarnya di sebuah pulau yang jaraknya hampir lima ribu kilometer, dan mereka mengira itu suara meriam kapal.
> The explosion [triggered=memicu] giant waves, and some of them were about thirty meters high.|Ledakan itu memicu gelombang raksasa, dan sebagian tingginya sekitar tiga puluh meter.
+ They [devastated=menghancurkan, meluluhlantakkan] towns and villages along the coast, and more than thirty-six thousand people [perished=tewas].|Gelombang itu meluluhlantakkan kota dan desa di sepanjang pantai, dan lebih dari tiga puluh enam ribu orang tewas.
> Ash [soared=membubung tinggi] into the sky and [drifted=terbawa angin] around the world.|Abunya membubung tinggi ke langit dan terbawa angin mengelilingi dunia.
+ It [reflected=memantulkan] sunlight, so the whole planet became slightly cooler for a time.|Abu itu memantulkan sinar matahari, sehingga seluruh planet menjadi sedikit lebih dingin untuk sementara waktu.
+ In many countries, the evening sky turned so red that some people thought a city was burning.|Di banyak negara, langit sore menjadi begitu merah sampai ada orang yang mengira sebuah kota sedang terbakar.
> For decades, the sea there was quiet.|Selama puluhan tahun, laut di sana tenang.
+ Then, in 1927, fishermen saw steam [gushing=menyembur] from the water.|Lalu, pada 1927, para nelayan melihat uap menyembur dari air.
+ A new island was [emerging=muncul], and people called it Anak Krakatau, the child of Krakatau.|Sebuah pulau baru sedang muncul, dan orang-orang menamainya Anak Krakatau.
+ It is still active today, and scientists [monitor=memantau] it closely.|Pulau itu masih aktif sampai sekarang, dan para ilmuwan memantaunya dengan ketat.

# kereta-malam | Cerita | The Empty Birdcage | Seorang bapak tua membawa sangkar kosong di kereta malam.
> The night train to Surabaya left twenty minutes late, and every seat was taken.|Kereta malam ke Surabaya berangkat terlambat dua puluh menit, dan semua kursi terisi.
+ Across from me sat an old man with an empty {birdcage=sangkar burung} on his lap.|Di seberang saya duduk seorang bapak tua dengan sangkar burung kosong di pangkuannya.
+ He [clutched=mencengkeram, memegang erat] it as if it were made of glass.|Dia memegangnya erat-erat seolah-olah sangkar itu terbuat dari kaca.
> Around midnight, most passengers had [nodded off=tertidur tanpa sengaja].|Sekitar tengah malam, kebanyakan penumpang sudah tertidur.
+ The train [swayed=bergoyang], and the lights were {dim=redup}.|Keretanya bergoyang, dan lampunya redup.
+ I could not sleep, so I [gathered=mengumpulkan] my courage and asked him about the cage.|Saya tidak bisa tidur, jadi saya mengumpulkan keberanian dan bertanya tentang sangkar itu.
> "Thirty years ago, I [quarreled=bertengkar] with my brother," he said.|"Tiga puluh tahun yang lalu, saya bertengkar dengan adik saya," katanya.
+ "I was so angry that I opened this cage and let his favorite bird go."|"Saya begitu marah sampai saya membuka sangkar ini dan melepaskan burung kesayangannya."
+ "We stopped talking, and each of us [resented=menyimpan rasa kesal terhadap] the other."|"Kami berhenti bicara, dan masing-masing menyimpan rasa kesal terhadap yang lain."
+ He [sighed=menghela napas] and looked at his own face in the dark window.|Dia menghela napas dan memandangi wajahnya sendiri di jendela yang gelap.
> "Last week, he called me," the old man continued.|"Minggu lalu, dia menelepon saya," lanjut bapak tua itu.
+ "He is ill, and he wants to [reconcile=berbaikan]."|"Dia sakit, dan dia ingin berbaikan."
+ "So I am bringing the cage back, but I do not know what to say."|"Jadi saya mengembalikan sangkar ini, tetapi saya tidak tahu harus berkata apa."
> I [pondered=memikirkan dalam-dalam] this for a while.|Saya memikirkannya dalam-dalam beberapa saat.
+ "Maybe you do not need to say anything," I told him. "Maybe the cage says enough."|"Mungkin Bapak tidak perlu berkata apa-apa," kata saya. "Mungkin sangkar itu sudah cukup berbicara."
> When we arrived, the sun was rising over the {platform=peron}.|Ketika kami tiba, matahari sedang terbit di atas peron.
+ A thin man in a {wheelchair=kursi roda} was waiting, and there was a small box on his knees.|Seorang pria kurus di kursi roda sedang menunggu, dan ada kotak kecil di pangkuannya.
+ Something inside the box was singing.|Ada sesuatu yang bernyanyi di dalam kotak itu.
+ The two brothers [stared=menatap lama] at each other, and then they both began to laugh and [sob=terisak] at the same time.|Kedua bersaudara itu saling menatap lama, lalu dua-duanya mulai tertawa dan terisak bersamaan.
+ I walked past them quietly, because some moments do not need a {witness=saksi}.|Saya berjalan melewati mereka diam-diam, karena ada momen yang tidak membutuhkan saksi.

# bau-hujan | Fakta | The Smell of Rain | Bau tanah yang kena hujan ternyata punya nama.
> After a long dry season, the first rain has a special smell.|Sesudah musim kemarau yang panjang, hujan pertama punya bau yang khas.
+ Many people love it, and some even run outside to [inhale=menghirup] it.|Banyak orang menyukainya, dan ada yang bahkan berlari keluar untuk menghirupnya.
+ The smell has a name, petrichor, and two scientists invented the word in 1964.|Bau itu punya nama, petrichor, dan dua ilmuwan menciptakan kata itu pada 1964.
> Where does it come from?|Dari mana asalnya?
+ During dry weather, oils from some plants [accumulate=menumpuk] in soil and rocks.|Selama cuaca kering, minyak dari beberapa tumbuhan menumpuk di tanah dan batu.
+ At the same time, {microbes=mikroba, makhluk sangat kecil} in the soil make a substance called geosmin.|Pada saat yang sama, mikroba di dalam tanah membuat zat yang disebut geosmin.
> When a {raindrop=tetes hujan} hits dry ground, it [traps=menjebak] small bubbles of air.|Ketika setetes hujan mengenai tanah kering, ia menjebak gelembung-gelembung udara kecil.
+ The bubbles rise and [burst=pecah], just like the bubbles in a glass of soda.|Gelembung itu naik dan pecah, persis seperti gelembung di segelas soda.
+ They [scatter=menebarkan] the oils and the geosmin into the air, and the wind carries them away.|Gelembung itu menebarkan minyak dan geosmin ke udara, lalu angin membawanya pergi.
+ That is why you can sometimes smell rain before it arrives.|Itulah sebabnya kamu kadang bisa mencium bau hujan sebelum hujannya datang.
> Humans can [detect=mendeteksi] geosmin even when there is almost none of it in the air.|Manusia bisa mendeteksi geosmin meskipun hampir tidak ada di udara.
+ Nobody knows exactly why, but some scientists [speculate=menduga-duga] that the smell helped our {ancestors=nenek moyang} to [locate=menemukan letak] water.|Tidak ada yang tahu persis alasannya, tetapi sebagian ilmuwan menduga bahwa bau itu membantu nenek moyang kita menemukan air.
> Of course, the smell means different things to different people.|Tentu saja, bau itu berarti lain bagi orang yang berbeda.
+ For farmers, it means that seeds will soon [sprout=bertunas].|Bagi petani, itu berarti benih akan segera bertunas.
+ For children, it means {puddles=genangan air}.|Bagi anak-anak, itu berarti genangan air.
+ And for anyone who has just [hung=menjemur, menggantung] the {laundry=cucian} outside, it means trouble.|Dan bagi siapa saja yang baru menjemur cucian di luar, itu berarti masalah.

# wawancara-buruk | Cerita | The Worst Interview | Seminggu berlatih, lalu semuanya berantakan.
> Reza had practiced his answers for a week.|Reza sudah melatih jawabannya selama seminggu.
+ He had [polished=menyemir] his shoes and [memorized=menghafal] the company's history.|Dia sudah menyemir sepatunya dan menghafal sejarah perusahaannya.
+ Nothing could go wrong.|Tidak mungkin ada yang salah.
> Then everything did.|Lalu semuanya salah.
+ On the way, a truck drove through a puddle and [soaked=membasahi sampai kuyup] his trousers.|Di jalan, sebuah truk melewati genangan air dan membasahi celananya sampai kuyup.
+ In the {elevator=lift}, someone's coffee cup [tilted=miring], and his white shirt got a brown spot in the shape of a duck.|Di lift, cangkir kopi seseorang miring, dan kemeja putihnya kena noda cokelat berbentuk bebek.
> "Tell us about yourself," said the manager.|"Ceritakan tentang diri Anda," kata manajernya.
+ Reza [stammered=tergagap], [fumbled=meraba-raba dengan kikuk] with his papers, and dropped them all over the floor.|Reza tergagap, memegang kertasnya dengan kikuk, dan menjatuhkan semuanya ke lantai.
+ He [bent=membungkuk] down to pick them up and hit his head on the table.|Dia membungkuk untuk memungutnya dan kepalanya terbentur meja.
+ Somebody [giggled=terkikik].|Seseorang terkikik.
> Reza took a deep breath.|Reza menarik napas dalam-dalam.
+ He could not possibly [embarrass=mempermalukan] himself any more, and that thought [comforted=menenangkan, menghibur] him.|Dia tidak mungkin mempermalukan dirinya lebih jauh lagi, dan pikiran itu menenangkannya.
+ "I prepared a perfect speech," he said, "but you have already seen how I work under pressure."|"Saya sudah menyiapkan pidato yang sempurna," katanya, "tetapi Bapak dan Ibu sudah melihat bagaimana saya bekerja di bawah tekanan."
+ The room went quiet, and then the manager [chuckled=terkekeh].|Ruangan menjadi sunyi, lalu manajernya terkekeh.
> He told them honestly about a project that had failed and what he had learned from it.|Dia bercerita dengan jujur tentang proyek yang gagal dan apa yang dia pelajari darinya.
+ He did not [exaggerate=melebih-lebihkan], and he did not [flatter=menyanjung] anybody.|Dia tidak melebih-lebihkan, dan dia tidak menyanjung siapa pun.
> Three days later, the phone rang.|Tiga hari kemudian, teleponnya berdering.
+ "We interviewed twelve perfect people," the manager said, "and we cannot remember any of them."|"Kami mewawancarai dua belas orang yang sempurna," kata manajernya, "dan kami tidak ingat satu pun dari mereka."
+ "But the whole office is still talking about the man with the duck."|"Tetapi seluruh kantor masih membicarakan pria dengan noda bebek itu."

# menanam-hutan | Fakta | The Man Who Grew a Forest | Seorang remaja menemukan ular-ular mati di pasir panas.
> In 1979, a teenager named Jadav Payeng was walking along a river in the northeast of India.|Pada 1979, seorang remaja bernama Jadav Payeng berjalan menyusuri sungai di timur laut India.
+ A flood had just [subsided=surut, mereda], and he [came across=menemukan tanpa sengaja] many dead snakes on the hot sand.|Banjir baru saja surut, dan dia menemukan banyak ular mati di pasir yang panas.
+ There were no trees to give them {shade=keteduhan}, so the heat had killed them.|Tidak ada pohon yang memberi keteduhan, jadi panas telah membunuh mereka.
> He asked some older people for help, and they told him that perhaps only bamboo would grow there.|Dia meminta tolong kepada beberapa orang tua, dan mereka berkata bahwa mungkin hanya bambu yang bisa tumbuh di sana.
+ So he planted bamboo, and he returned again and again to water it.|Jadi dia menanam bambu, dan dia kembali lagi dan lagi untuk menyiramnya.
> Years later, the bamboo was [thriving=tumbuh subur].|Bertahun-tahun kemudian, bambunya tumbuh subur.
+ Payeng [gathered=mengumpulkan] seeds and planted other kinds of trees.|Payeng mengumpulkan biji dan menanam jenis pohon lain.
+ He even carried red ants to the sand, because he believed that ants improve the soil.|Dia bahkan membawa semut merah ke pasir itu, karena dia percaya semut memperbaiki tanah.
+ Slowly, roots [penetrated=menembus] the ground, fallen leaves [decomposed=membusuk, terurai], and the sand [transformed=berubah wujud] into rich earth.|Perlahan-lahan, akar menembus tanah, daun-daun yang gugur terurai, dan pasirnya berubah menjadi tanah yang subur.
> Animals began to [inhabit=menghuni] the new forest.|Hewan-hewan mulai menghuni hutan baru itu.
+ Deer [grazed=merumput] under the trees, and birds [flocked=datang berbondong-bondong] to the branches.|Rusa merumput di bawah pohon, dan burung-burung datang berbondong-bondong ke dahannya.
+ Later, even elephants and tigers came.|Belakangan, gajah dan harimau pun datang.
> Today the forest [exceeds=melebihi] five hundred hectares, so it is larger than Central Park in New York.|Sekarang luas hutannya melebihi lima ratus hektare, jadi lebih luas daripada Central Park di New York.
+ For many years, almost nobody outside the area knew about it.|Selama bertahun-tahun, hampir tidak ada orang di luar daerah itu yang mengetahuinya.
+ Payeng did not do it for money or {fame=ketenaran}.|Payeng tidak melakukannya demi uang atau ketenaran.
+ He simply [persisted=terus melakukannya, gigih], one tree at a time, for more than thirty years.|Dia hanya terus melakukannya, satu pohon demi satu pohon, selama lebih dari tiga puluh tahun.

# mercusuar | Cerita | The Lighthouse Keeper | Mesin baru datang untuk menggantikan penjaga tua.
> For thirty-one years, Elias had lived alone in a {lighthouse=mercusuar} on a small island.|Selama tiga puluh satu tahun, Elias tinggal sendirian di sebuah mercusuar di pulau kecil.
+ Every evening, he [ascended=menaiki] the two hundred steps, [polished=menggosok sampai mengilap] the glass, and lit the great lamp.|Setiap malam, dia menaiki dua ratus anak tangga, menggosok kacanya sampai mengilap, dan menyalakan lampu besarnya.
> One day in October, a letter arrived.|Suatu hari di bulan Oktober, datanglah sepucuk surat.
+ The government had decided to [automate=mengotomatiskan] all the lighthouses, and a machine would [take over=mengambil alih] his job.|Pemerintah memutuskan untuk mengotomatiskan semua mercusuar, dan sebuah mesin akan mengambil alih pekerjaannya.
+ Elias read the letter twice, [folded=melipat] it carefully, and told only the {seagulls=burung camar}.|Elias membaca surat itu dua kali, melipatnya dengan hati-hati, dan hanya bercerita kepada burung camar.
> On his last night, thick {fog=kabut} [surrounded=mengelilingi] the island.|Pada malam terakhirnya, kabut tebal mengelilingi pulau itu.
+ The new machine had already been [installed=dipasang], and it [hummed=berdengung] softly in the corner.|Mesin barunya sudah dipasang, dan berdengung pelan di sudut.
+ Elias [dozed off=ketiduran] in his chair.|Elias ketiduran di kursinya.
> At two in the morning, the silence woke him.|Pukul dua pagi, keheningan membangunkannya.
+ The machine had [malfunctioned=rusak, tidak berfungsi], and the lamp was dark.|Mesinnya rusak, dan lampunya mati.
+ Somewhere in the fog, a ship was coming closer.|Di suatu tempat di dalam kabut, sebuah kapal makin mendekat.
+ Elias ran up the stairs, lit the old oil lamp, and [rotated=memutar] the heavy glass with his own hands.|Elias berlari menaiki tangga, menyalakan lampu minyak lama, dan memutar kaca yang berat itu dengan tangannya sendiri.
+ He did not stop until the sun came up.|Dia tidak berhenti sampai matahari terbit.
> In the morning, the captain [showed up=muncul, datang] on the island to see the wonderful new machine.|Paginya, sang kapten muncul di pulau itu untuk melihat mesin baru yang hebat.
+ Instead, he found an old man asleep on the floor with black hands.|Yang dia temukan malah seorang bapak tua tertidur di lantai dengan tangan hitam.
> A week later, the government [reversed=membatalkan, membalik] its decision.|Seminggu kemudian, pemerintah membatalkan keputusannya.
+ The machine is still there, but Elias uses it to dry his socks.|Mesinnya masih ada di sana, tetapi Elias memakainya untuk mengeringkan kaus kaki.

# batik | Indonesia | Drawing with Wax | Dari kain putih polos sampai menjadi batik tulis.
> A piece of hand-drawn batik can take weeks or even months to finish.|Selembar batik tulis bisa memakan waktu berminggu-minggu, bahkan berbulan-bulan.
+ The work begins with a plain white cloth, which is washed and dried.|Pekerjaannya dimulai dengan kain putih polos yang dicuci dan dikeringkan.
+ Then the artist [drafts=membuat rancangan] a {pattern=pola} on it with a pencil.|Lalu pembatik membuat rancangan pola di atasnya dengan pensil.
> Next comes the most difficult part.|Berikutnya bagian yang paling sulit.
+ The artist melts wax in a small pan and [scoops=menciduk] it up with a tool called a canting.|Pembatik melelehkan malam di wajan kecil dan menciduknya dengan alat yang disebut canting.
+ Hot wax flows through its thin {spout=cucuk, ujung untuk menuang}, and the artist slowly [traces=mengikuti garis, menjiplak] every line.|Malam panas mengalir lewat cucuknya yang tipis, dan pembatik mengikuti setiap garis pelan-pelan.
+ If a drop of wax [spills=tumpah, menetes], the mistake is hard to [conceal=menyembunyikan].|Kalau setetes malam tumpah, kesalahannya sulit disembunyikan.
> After that, the cloth is [soaked=direndam] in {dye=pewarna}.|Sesudah itu, kainnya direndam dalam pewarna.
+ The wax [resists=menolak, menahan] the color, so the covered parts stay white.|Malam menahan warnanya, jadi bagian yang tertutup tetap putih.
+ These steps are repeated for each new color.|Langkah-langkah ini diulang untuk setiap warna baru.
+ Finally, the cloth goes into boiling water, the wax [melts=meleleh] away, and the cloth is [rinsed=dibilas] and dried in the shade.|Terakhir, kainnya masuk ke air mendidih, malamnya meleleh, lalu kainnya dibilas dan dikeringkan di tempat teduh.
> Many patterns [convey=menyampaikan] a message or a hope.|Banyak pola menyampaikan pesan atau harapan.
+ In the past, some of them were [forbidden=dilarang] to ordinary people, because only the royal family could wear them.|Pada zaman dulu, sebagian pola dilarang bagi rakyat biasa, karena hanya keluarga kerajaan yang boleh memakainya.
> In 2009, UNESCO [acknowledged=mengakui] Indonesian batik as part of the world's cultural {heritage=warisan}.|Pada 2009, UNESCO mengakui batik Indonesia sebagai bagian dari warisan budaya dunia.
+ Today, machines can print a similar cloth in minutes.|Sekarang, mesin bisa mencetak kain serupa dalam hitungan menit.
+ But if you look closely, handmade batik [reveals=memperlihatkan] small differences, and those differences are the {signature=tanda tangan} of a human hand.|Tetapi kalau kamu perhatikan baik-baik, batik tulis memperlihatkan perbedaan-perbedaan kecil, dan perbedaan itulah tanda tangan tangan manusia.

# mendaki-malam | Cerita | Climbing at Midnight | Lima orang mengejar matahari terbit.
> We began to climb at midnight, because we wanted to reach the {summit=puncak} before sunrise.|Kami mulai mendaki tengah malam, karena ingin mencapai puncak sebelum matahari terbit.
+ There were five of us, and only two had climbed a mountain before.|Kami berlima, dan hanya dua orang yang pernah mendaki gunung.
> For the first hour, we joked and sang.|Satu jam pertama, kami bercanda dan bernyanyi.
+ Then the path became {steep=curam}, and the singing [ceased=berhenti].|Lalu jalannya menjadi curam, dan nyanyian pun berhenti.
+ My legs [ached=pegal, nyeri], my fingers were cold, and my backpack seemed to grow heavier with each step.|Kaki saya pegal, jari saya dingin, dan ransel saya terasa makin berat di setiap langkah.
> At three o'clock, Sinta sat down on a rock and [refused=menolak] to move.|Pukul tiga, Sinta duduk di atas batu dan menolak bergerak.
+ "Go without me," she said. "I will only [hinder=menghambat] you."|"Pergilah tanpa aku," katanya. "Aku hanya akan menghambat kalian."
+ Nobody [argued=membantah, berdebat] with her.|Tidak ada yang membantahnya.
+ Instead, we all sat down, shared some chocolate, and waited.|Kami malah ikut duduk, berbagi cokelat, dan menunggu.
+ After ten minutes, Sinta stood up and [muttered=menggerutu], "You are all very annoying."|Sesudah sepuluh menit, Sinta berdiri dan menggerutu, "Kalian semua menyebalkan sekali."
> We [trudged=berjalan dengan berat] through the last part in silence.|Kami menempuh bagian terakhir dengan langkah berat, tanpa bicara.
+ There were so many loose stones that we had to [crawl=merangkak] on our hands and knees.|Ada begitu banyak batu lepas sampai kami harus merangkak.
> Then, suddenly, there was no more mountain above us.|Lalu, tiba-tiba, tidak ada lagi gunung di atas kami.
+ The sky turned purple, then orange, and the sun [pierced=menembus] a sea of clouds.|Langit menjadi ungu, lalu jingga, dan matahari menembus lautan awan.
+ Nobody took a photo for a whole minute.|Selama satu menit penuh, tidak ada yang mengambil foto.
> Sinta was the first to speak.|Sinta yang pertama berbicara.
+ "If you ever [tempt=membujuk, menggoda] me to do this again," she said, [wiping=mengusap] her eyes, "please do it soon."|"Kalau kalian suatu saat membujukku melakukan ini lagi," katanya sambil mengusap mata, "tolong segera."
> Going down was slow, because we [lingered=berlama-lama] at every view.|Turunnya lambat, karena kami berlama-lama di setiap pemandangan.
+ I have forgotten most of the pain, but I have never forgotten that minute.|Saya sudah lupa sebagian besar rasa sakitnya, tetapi saya tidak pernah lupa menit itu.

# hachiko | Sejarah | The Dog at the Station | Anjing yang menunggu di stasiun hampir sepuluh tahun.
> In the 1920s, a professor in Tokyo [adopted=mengadopsi, memelihara] a young dog and named him Hachiko.|Pada 1920-an, seorang profesor di Tokyo memelihara seekor anjing muda dan menamainya Hachiko.
+ Every morning, Hachiko [accompanied=menemani] the professor to Shibuya Station.|Setiap pagi, Hachiko menemani sang profesor ke Stasiun Shibuya.
+ Every afternoon, he returned to meet him.|Setiap sore, dia kembali untuk menjemputnya.
> One day in May 1925, the professor did not come back.|Suatu hari di bulan Mei 1925, sang profesor tidak kembali.
+ He had [collapsed=ambruk] at work and died.|Dia ambruk di tempat kerja dan meninggal.
+ Hachiko could not [comprehend=memahami] this, so he waited.|Hachiko tidak bisa memahami hal ini, jadi dia menunggu.
+ He came back the next day, and the day after that, for almost ten years.|Dia kembali keesokan harinya, dan hari berikutnya lagi, selama hampir sepuluh tahun.
> At first, some people at the station [bullied=mengganggu, merundung] him.|Awalnya, sebagian orang di stasiun mengganggunya.
+ Then a newspaper told his story in 1932, and it [captivated=memikat] the whole country.|Lalu sebuah koran memuat kisahnya pada 1932, dan kisah itu memikat seluruh negeri.
+ Visitors brought him food, and children [stroked=mengelus] his head.|Pengunjung membawakannya makanan, dan anak-anak mengelus kepalanya.
+ In 1934, a {bronze=perunggu} {statue=patung} of him was [erected=didirikan] in front of the station, and Hachiko himself [attended=menghadiri] the ceremony.|Pada 1934, patung perunggunya didirikan di depan stasiun, dan Hachiko sendiri menghadiri upacaranya.
> Hachiko died the following year.|Hachiko mati pada tahun berikutnya.
+ The statue was melted down during the war, but a new one [replaced=menggantikan] it in 1948.|Patungnya dilebur pada masa perang, tetapi yang baru menggantikannya pada 1948.
> Today, thousands of people walk past it every day, and many friends choose it as their meeting place.|Sekarang, ribuan orang melewatinya setiap hari, dan banyak teman menjadikannya tempat bertemu.
+ A small ceremony [commemorates=memperingati] the dog every April.|Sebuah upacara kecil memperingati anjing itu setiap April.
+ Some say that he was only waiting for food.|Ada yang bilang dia hanya menunggu makanan.
+ Most people [regard=menganggap] him as something more: {proof=bukti} that love does not look at the clock.|Kebanyakan orang menganggapnya lebih dari itu: bukti bahwa cinta tidak melihat jam.

# benang-laba | Fakta | The Thread of a Spider | Lebih kuat dari baja, kalau beratnya sama.
> Look closely at a {spider web=jaring laba-laba} in the morning, when it is covered with {dew=embun}.|Perhatikan baik-baik jaring laba-laba di pagi hari, ketika tertutup embun.
+ It seems weak, but some spider {silk=sutra} is stronger than steel of the same weight.|Kelihatannya lemah, tetapi sebagian sutra laba-laba lebih kuat daripada baja yang beratnya sama.
> A spider [generates=menghasilkan] silk inside its body as a liquid.|Laba-laba menghasilkan sutra di dalam tubuhnya dalam bentuk cairan.
+ When the silk leaves the body, it becomes a solid thread.|Ketika keluar dari tubuh, sutra itu menjadi benang padat.
+ The spider lets the wind carry the first thread to a branch or a wall and then [tightens=mengencangkan] it.|Laba-laba membiarkan angin membawa benang pertama ke dahan atau dinding, lalu mengencangkannya.
+ After that, it [constructs=membangun] a frame and [weaves=menganyam, menenun] circles of {sticky=lengket} thread.|Sesudah itu, ia membangun kerangka dan menganyam lingkaran-lingkaran dari benang yang lengket.
> Then it waits.|Lalu ia menunggu.
+ When an insect [collides=bertabrakan] with the web, the threads [transmit=meneruskan, menghantarkan] every movement.|Ketika seekor serangga menabrak jaring, benang-benangnya meneruskan setiap gerakan.
+ The spider feels the {vibration=getaran}, [dashes=melesat] across the web, and [wraps=membungkus] its dinner.|Laba-laba merasakan getarannya, melesat di atas jaring, dan membungkus makan malamnya.
> Building a web uses a lot of energy, so many spiders do not waste the old one.|Membuat jaring menghabiskan banyak tenaga, jadi banyak laba-laba tidak menyia-nyiakan yang lama.
+ They eat it, [digest=mencerna] the silk, and [recycle=mendaur ulang] it into a new web.|Mereka memakannya, mencerna sutranya, dan mendaur ulangnya menjadi jaring baru.
> Engineers [admire=mengagumi] this material and have tried to [replicate=meniru, membuat ulang] it for years.|Para insinyur mengagumi bahan ini dan sudah bertahun-tahun mencoba menirunya.
+ They [envision=membayangkan] stronger {bandages=perban}, lighter clothes, and better safety equipment.|Mereka membayangkan perban yang lebih kuat, pakaian yang lebih ringan, dan alat keselamatan yang lebih baik.
> So before you [sweep=menyapu] away the next web in your room, take a moment to look at it.|Jadi sebelum kamu menyapu jaring berikutnya di kamarmu, luangkan waktu sejenak untuk memperhatikannya.
+ It is one of the cleverest structures in nature, and its builder probably worked in the dark.|Itu salah satu bangunan paling cerdas di alam, dan pembuatnya mungkin bekerja dalam gelap.

# desa-terang | Cerita | The Night the Village Lit Up | Sungai kecil yang tidak pernah tidur.
> Until last year, there was no electricity in my grandmother's village.|Sampai tahun lalu, tidak ada listrik di desa nenek saya.
+ After sunset, families lit oil lamps, and children [squinted=menyipitkan mata] at their homework.|Sesudah matahari terbenam, keluarga-keluarga menyalakan lampu minyak, dan anak-anak menyipitkan mata melihat PR mereka.
> Then three engineering students came to do a project.|Lalu tiga mahasiswa teknik datang untuk mengerjakan proyek.
+ They walked along the river and [calculated=menghitung] the power of the water.|Mereka berjalan menyusuri sungai dan menghitung daya airnya.
+ "This river is small, but it never sleeps," one of them [remarked=berkomentar].|"Sungai ini kecil, tetapi tidak pernah tidur," komentar salah satu dari mereka.
> The plan was simple.|Rencananya sederhana.
+ A pipe would carry water down the hill, and the water would turn a {turbine=turbin}.|Sebuah pipa akan membawa air menuruni bukit, dan airnya akan memutar turbin.
+ The turbine would drive a generator, which would [convert=mengubah] the movement into electricity.|Turbinnya akan menggerakkan generator, yang mengubah gerakan itu menjadi listrik.
> The work was not simple at all.|Pekerjaannya sama sekali tidak sederhana.
+ The villagers [hauled=mengangkut] pipes up the hill, [dug=menggali] a {channel=saluran}, and [stacked=menumpuk] stones until their hands [bled=berdarah].|Warga desa mengangkut pipa ke atas bukit, menggali saluran, dan menumpuk batu sampai tangan mereka berdarah.
+ Twice, heavy rain [wrecked=merusak parah] everything, and twice they [set:set up=memasang, menyiapkan] it up again.|Dua kali hujan deras merusak semuanya, dan dua kali mereka memasangnya lagi.
+ When people lost hope, my grandmother [urged=mendesak, menyemangati] them to go on, usually with fried {cassava=singkong}.|Ketika orang-orang putus asa, nenek saya menyemangati mereka untuk terus, biasanya dengan singkong goreng.
> On the last evening, everyone met in front of the small school.|Pada malam terakhir, semua orang berkumpul di depan sekolah kecil.
+ A student [adjusted=menyetel] the {valve=katup}, and the turbine began to [hum=berdengung].|Seorang mahasiswa menyetel katupnya, dan turbinnya mulai berdengung.
+ One lamp [blinked=berkedip], then ten, then all of them.|Satu lampu berkedip, lalu sepuluh, lalu semuanya.
+ Nobody [applauded=bertepuk tangan] at first.|Awalnya tidak ada yang bertepuk tangan.
+ People just looked at each other's faces, as if they were meeting for the first time.|Orang-orang hanya memandangi wajah satu sama lain, seolah-olah baru pertama kali bertemu.
> My grandmother turned her lamp off and on seven times.|Nenek saya mematikan dan menyalakan lampunya tujuh kali.
+ "I am only [verifying=memastikan] it," she said.|"Nenek cuma memastikan," katanya.

# salah-beruntung | Sejarah | Three Lucky Mistakes | Penisilin, microwave, dan kertas tempel lahir dari kesalahan.
> Some of the most useful things in our lives were never planned.|Beberapa benda paling berguna dalam hidup kita tidak pernah direncanakan.
+ They [emerged=muncul] from mistakes, and somebody was clever enough to notice.|Benda-benda itu muncul dari kesalahan, dan ada orang yang cukup cerdas untuk menyadarinya.
> In 1928, the scientist Alexander Fleming returned from a holiday and found {mold=jamur, kapang} in one of his dishes.|Pada 1928, ilmuwan Alexander Fleming pulang dari liburan dan menemukan jamur di salah satu cawannya.
+ Instead of [discarding=membuang] it, he [examined=memeriksa] it.|Bukannya membuangnya, dia memeriksanya.
+ The mold had killed the bacteria around it.|Jamur itu telah membunuh bakteri di sekitarnya.
+ This discovery led to penicillin, a medicine that has [rescued=menyelamatkan] millions of people.|Penemuan ini melahirkan penisilin, obat yang telah menyelamatkan jutaan orang.
> In the 1940s, an engineer named Percy Spencer was working near a machine that [generated=menghasilkan] {microwaves=gelombang mikro}.|Pada 1940-an, seorang insinyur bernama Percy Spencer sedang bekerja di dekat mesin yang menghasilkan gelombang mikro.
+ He noticed that the candy bar in his pocket had [melted=meleleh].|Dia menyadari bahwa permen batang di sakunya meleleh.
+ Another person might have been [irritated=jengkel], but Spencer was [intrigued=tertarik, penasaran].|Orang lain mungkin akan jengkel, tetapi Spencer malah penasaran.
+ He put some corn near the machine, and soon there was popcorn everywhere.|Dia menaruh jagung di dekat mesin itu, dan tak lama kemudian popcorn bertebaran di mana-mana.
> Then there is the {sticky note=kertas tempel}.|Lalu ada kertas tempel.
+ In 1968, a {chemist=ahli kimia} called Spencer Silver was trying to [devise=merancang] a very strong glue.|Pada 1968, seorang ahli kimia bernama Spencer Silver sedang berusaha merancang lem yang sangat kuat.
+ He made the opposite: a glue so weak that you could [peel=mengelupas] it off easily.|Yang dia buat malah kebalikannya: lem yang begitu lemah sampai bisa dikelupas dengan mudah.
+ Years later, a {colleague=rekan kerja} used it to keep paper {bookmarks=pembatas buku} in his song book, and the bad glue finally found a job.|Bertahun-tahun kemudian, seorang rekan kerja memakainya untuk menahan pembatas kertas di buku nyanyiannya, dan lem yang jelek itu akhirnya menemukan pekerjaannya.
> These stories do not [imply=menyiratkan] that mistakes are always lucky.|Kisah-kisah ini tidak menyiratkan bahwa kesalahan selalu membawa keberuntungan.
+ They [demonstrate=menunjukkan] something else.|Kisah-kisah ini menunjukkan hal lain.
+ Luck visits everyone, but it stays with people who pay attention.|Keberuntungan mendatangi semua orang, tetapi menetap pada orang yang memperhatikan.

# ingatan-gajah | Fakta | The Memory of Elephants | Kenapa pemimpin yang tua bisa menyelamatkan keluarganya.
> An elephant family follows its oldest and wisest female.|Keluarga gajah mengikuti betina yang paling tua dan paling bijak.
+ She decides when to rest, where to go, and what to do when there is danger.|Dia menentukan kapan beristirahat, ke mana pergi, dan apa yang harus dilakukan ketika ada bahaya.
> Her memory can save the whole family.|Ingatannya bisa menyelamatkan seluruh keluarga.
+ In 1993, there was a terrible {drought=kekeringan} in a park in Tanzania, and the water holes [shrank=menyusut].|Pada 1993, terjadi kekeringan parah di sebuah taman di Tanzania, dan kubangan airnya menyusut.
+ Families with older leaders left the park to look for water, and most of their babies [survived=selamat, bertahan hidup].|Keluarga dengan pemimpin yang lebih tua meninggalkan taman untuk mencari air, dan sebagian besar bayinya selamat.
+ A family with a younger leader stayed, and it lost many more.|Keluarga dengan pemimpin yang lebih muda tetap tinggal, dan kehilangan jauh lebih banyak.
+ Scientists [surmise=menduga] that the older females remembered another drought, more than thirty years before.|Para ilmuwan menduga bahwa betina-betina yang lebih tua ingat kekeringan lain, lebih dari tiga puluh tahun sebelumnya.
> Elephants also seem to know their friends after years apart.|Gajah juga tampaknya mengenali temannya sesudah bertahun-tahun terpisah.
+ When they [encounter=berjumpa dengan] an old companion, they lift their ears and make deep sounds.|Ketika berjumpa dengan teman lama, mereka mengangkat telinga dan mengeluarkan suara yang dalam.
+ Some of these sounds are too low for humans to hear, but other elephants can [perceive=menangkap, merasakan] them from kilometers away.|Sebagian suara itu terlalu rendah untuk didengar manusia, tetapi gajah lain bisa menangkapnya dari jarak berkilo-kilometer.
> Something strange happens when elephants find the bones of another elephant.|Sesuatu yang aneh terjadi ketika gajah menemukan tulang gajah lain.
+ They stop, become quiet, and [stroke=mengusap] the bones gently with their {trunks=belalai}.|Mereka berhenti, menjadi tenang, dan mengusap tulang itu dengan lembut memakai belalainya.
+ Sometimes they [linger=berlama-lama] there for a long time.|Kadang mereka berlama-lama di sana.
+ Are they [grieving=berduka]?|Apakah mereka berduka?
+ Scientists [hesitate=ragu] to use that word, because we cannot ask an elephant how it feels.|Para ilmuwan ragu memakai kata itu, karena kita tidak bisa bertanya kepada gajah bagaimana perasaannya.
> What we do know is that elephants are in danger.|Yang kita tahu pasti, gajah sedang dalam bahaya.
+ People still kill them for their {tusks=gading}, and farms [displace=menggusur] their forests.|Orang masih membunuh mereka demi gadingnya, dan lahan pertanian menggusur hutan mereka.
+ When an old female dies, the family does not only lose a mother.|Ketika seekor betina tua mati, keluarganya tidak hanya kehilangan ibu.
+ It loses a library.|Mereka kehilangan sebuah perpustakaan.
`);

  // ==================== Menantang ====================
  level(3, `
# pencuri-jujur | Cerita | The Honest Thief | Ada orang asing di dapur, dan dia sedang mencuci piring.
> Mr. Wirya woke up at two in the morning because somebody was in his kitchen.|Pak Wirya terbangun pukul dua pagi karena ada orang di dapurnya.
+ He [seized=menyambar] an umbrella, [tiptoed=berjalan berjinjit] down the stairs, and [peeked=mengintip] around the corner.|Dia menyambar payung, berjalan berjinjit menuruni tangga, dan mengintip dari balik sudut.
+ A thin young man was standing there with a {flashlight=senter} in his mouth.|Seorang pemuda kurus berdiri di sana dengan senter di mulutnya.
+ He was not stealing anything.|Dia tidak sedang mencuri apa pun.
+ He was [scrubbing=menggosok kuat-kuat] the sink.|Dia sedang menggosok bak cuci piring.
> "What are you doing?" asked Mr. Wirya.|"Kamu sedang apa?" tanya Pak Wirya.
+ The young man [shrieked=menjerit] and dropped the flashlight into the soup.|Pemuda itu menjerit dan menjatuhkan senternya ke dalam sup.
+ "I came to [rob=merampok] you," he [confessed=mengaku], "but your kitchen was so dirty that I could not [concentrate=berkonsentrasi]."|"Saya datang untuk merampok Bapak," akunya, "tetapi dapur Bapak begitu kotor sampai saya tidak bisa berkonsentrasi."
> Mr. Wirya looked around.|Pak Wirya melihat ke sekeliling.
+ The plates were clean and [stacked=ditumpuk] on the shelf, and the floor had been [mopped=dipel].|Piring-piring sudah bersih dan ditumpuk di rak, dan lantainya sudah dipel.
+ Since his wife's death, the house had slowly [deteriorated=memburuk], and he had stopped noticing.|Sejak istrinya meninggal, rumah itu perlahan memburuk, dan dia tidak lagi menyadarinya.
> "Sit down," he said at last, and the young man [obeyed=menurut].|"Duduk," katanya akhirnya, dan pemuda itu menurut.
+ He had been [laid off=diberhentikan (karena pengurangan pegawai)] by a hotel two months before, and he had never stolen anything in his life.|Dia diberhentikan dari sebuah hotel dua bulan sebelumnya, dan belum pernah mencuri apa pun seumur hidupnya.
+ "That is {obvious=jelas sekali}," said Mr. Wirya. "You are terrible at it."|"Itu jelas sekali," kata Pak Wirya. "Kamu payah."
> They [sipped=menyesap] tea until the sky turned gray.|Mereka menyesap teh sampai langit menjadi kelabu.
+ Mr. Wirya [contemplated=mempertimbangkan, merenungkan] calling the police, as any {sensible=berakal sehat} person would.|Pak Wirya mempertimbangkan untuk menelepon polisi, seperti yang akan dilakukan orang berakal sehat mana pun.
+ Then he [glanced=melirik] at the clean window, through which he could see his garden for the first time in a year.|Lalu dia melirik jendela yang bersih, dan lewat jendela itu dia bisa melihat kebunnya untuk pertama kali dalam setahun.
> "I will not have you [arrested=ditangkap]," he said, "but the bathroom is worse."|"Saya tidak akan membuatmu ditangkap," katanya, "tetapi kamar mandinya lebih parah."
+ The young man smiled, rolled up his {sleeves=lengan baju}, and asked for a brush.|Pemuda itu tersenyum, menggulung lengan bajunya, dan meminta sikat.
+ He has worked there every Tuesday since then, and he always comes in through the front door.|Sejak itu dia bekerja di sana setiap Selasa, dan dia selalu masuk lewat pintu depan.

# kutub-selatan | Sejarah | The Race to the South Pole | Dua tim, satu tujuan, dan satu surat yang ditinggalkan.
> In 1911, two teams [set off=berangkat] to reach a place where no human had ever stood.|Pada 1911, dua tim berangkat untuk mencapai tempat yang belum pernah diinjak manusia.
+ One was led by Roald Amundsen of Norway, and the other by Robert Falcon Scott of Britain.|Yang satu dipimpin Roald Amundsen dari Norwegia, dan yang lain oleh Robert Falcon Scott dari Inggris.
> Their methods [varied=berbeda-beda] greatly.|Cara mereka sangat berbeda.
+ Amundsen had learned from people who lived in the Arctic, and he [adopted=menerapkan, mengadopsi] their fur clothing and their dog {sleds=kereta luncur}.|Amundsen belajar dari orang-orang yang tinggal di Arktik, dan dia mengadopsi pakaian bulu serta kereta luncur anjing mereka.
+ Scott [opted=memilih] for a mixture of motor sleds, {ponies=kuda poni}, and dogs, but the motors [broke down=mogok, rusak] and the ponies [sank=terperosok] into the snow.|Scott memilih campuran kereta motor, kuda poni, dan anjing, tetapi motornya rusak dan kuda poninya terperosok ke dalam salju.
+ In the end, his men [dragged=menyeret] their heavy sleds themselves.|Akhirnya, anak buahnya menyeret sendiri kereta luncur yang berat itu.
> On December 14, 1911, Amundsen's team reached the Pole, raised a flag, and left a letter for Scott.|Pada 14 Desember 1911, tim Amundsen mencapai Kutub, mengibarkan bendera, dan meninggalkan surat untuk Scott.
+ Scott and four companions arrived about five weeks later.|Scott dan empat rekannya tiba sekitar lima minggu kemudian.
+ When they [glimpsed=melihat sekilas] a black flag in the distance, they knew that they had been [defeated=dikalahkan].|Ketika mereka melihat sekilas bendera hitam di kejauhan, mereka tahu bahwa mereka sudah kalah.
+ "Great God! This is an awful place," Scott wrote in his diary.|"Ya Tuhan! Tempat ini mengerikan," tulis Scott di buku hariannya.
> The journey home was worse.|Perjalanan pulangnya lebih buruk.
+ Temperatures [plummeted=anjlok], food [dwindled=makin menipis], and the men [weakened=melemah].|Suhu anjlok, makanan makin menipis, dan orang-orangnya melemah.
+ One of them, Lawrence Oates, could hardly walk, and he [dreaded=sangat takut] becoming a {burden=beban}.|Salah satu dari mereka, Lawrence Oates, hampir tidak bisa berjalan, dan dia sangat takut menjadi beban.
+ One morning he said, "I am just going outside and may be some time," and he walked out into a {blizzard=badai salju}.|Suatu pagi dia berkata, "Saya hanya mau keluar sebentar dan mungkin agak lama," lalu dia berjalan keluar ke tengah badai salju.
+ He was never seen again.|Dia tidak pernah terlihat lagi.
> Scott and his last two companions [struggled=berjuang susah payah] on, but a storm [trapped=menjebak] them in their tent.|Scott dan dua rekan terakhirnya terus berjuang, tetapi badai menjebak mereka di dalam tenda.
+ They [perished=tewas] only about eighteen kilometers from a large store of food.|Mereka tewas hanya sekitar delapan belas kilometer dari gudang makanan yang besar.
> Historians still [scrutinize=meneliti dengan cermat] Scott's decisions.|Para sejarawan masih meneliti keputusan-keputusan Scott dengan cermat.
+ Some [attribute=menganggap ... disebabkan oleh] the disaster to poor planning, while others [emphasize=menekankan] the unusually cold weather.|Sebagian menganggap bencana itu disebabkan oleh perencanaan yang buruk, sementara yang lain menekankan cuacanya yang luar biasa dingin.
+ Amundsen won the race, but Scott's diary, found months later, [ensured=memastikan] that neither name would be forgotten.|Amundsen memenangkan perlombaan, tetapi buku harian Scott, yang ditemukan berbulan-bulan kemudian, memastikan bahwa kedua nama itu tidak akan dilupakan.

# laut-plastik | Fakta | The Sea of Small Things | Pulau sampah yang sebenarnya bukan pulau.
> In 1997, a sailor named Charles Moore was crossing the Pacific Ocean when he [encountered=menjumpai] something strange.|Pada 1997, seorang pelaut bernama Charles Moore sedang menyeberangi Samudra Pasifik ketika dia menjumpai sesuatu yang aneh.
+ Day after day, pieces of plastic [drifted=hanyut] past his boat: bottles, caps, and broken toys.|Hari demi hari, potongan plastik hanyut melewati perahunya: botol, tutup, dan mainan rusak.
+ He had sailed into what is now called the Great Pacific Garbage Patch.|Dia telah berlayar masuk ke tempat yang sekarang disebut Hamparan Sampah Pasifik Besar.
> Many people [envision=membayangkan] an island of trash that you could walk on.|Banyak orang membayangkan sebuah pulau sampah yang bisa diinjak.
+ The truth is harder to see.|Kenyataannya lebih sulit dilihat.
+ Most of the pieces are smaller than a {grain=butir} of rice, because the plastic has [crumbled=hancur menjadi remah], and they [float=mengapung] just below the surface like pepper in soup.|Kebanyakan potongannya lebih kecil dari sebutir beras, karena plastiknya sudah hancur, dan semuanya mengapung tepat di bawah permukaan seperti lada di dalam sup.
> Plastic does not [rot=membusuk] as wood and paper do.|Plastik tidak membusuk seperti kayu dan kertas.
+ Sunlight and waves [crack=meretakkan] it and [grind=menggiling] it down, but the pieces [persist=tetap ada, bertahan].|Sinar matahari dan ombak meretakkan dan menggilingnya, tetapi potongannya tetap ada.
+ Fish and birds think that they are food and [swallow=menelan] them.|Ikan dan burung mengiranya makanan lalu menelannya.
+ Old fishing nets continue to [trap=menjebak] turtles long after they have been [discarded=dibuang].|Jaring ikan tua terus menjebak penyu lama sesudah jaringnya dibuang.
> Several groups have [launched=meluncurkan] projects to [retrieve=mengambil kembali] the trash with long floating {barriers=penghalang}.|Beberapa kelompok telah meluncurkan proyek untuk mengambil sampah itu dengan penghalang panjang yang terapung.
+ Their work is useful, but critics [point out=mengingatkan, menunjukkan] a problem.|Pekerjaan mereka berguna, tetapi para pengkritik mengingatkan satu masalah.
+ Cleaning the sea while new plastic arrives every day is like [mopping=mengepel] the floor while the tap is still running.|Membersihkan laut sementara plastik baru datang setiap hari seperti mengepel lantai sementara kerannya masih mengalir.
> Most ocean plastic begins its journey on land.|Sebagian besar plastik di laut memulai perjalanannya di darat.
+ It [leaks=bocor, lolos] into rivers from places where waste is badly managed.|Plastik itu lolos ke sungai dari tempat-tempat yang pengelolaan sampahnya buruk.
+ So the most effective tools are rather boring: trash trucks, good laws, and companies that are [compelled=dipaksa] to use less {packaging=kemasan}.|Jadi alat yang paling ampuh justru agak membosankan: truk sampah, hukum yang baik, dan perusahaan yang dipaksa memakai lebih sedikit kemasan.
> None of us can [restore=memulihkan] an ocean alone.|Tidak seorang pun dari kita bisa memulihkan lautan sendirian.
+ But every river has a beginning, and so does every habit.|Tetapi setiap sungai punya awal, begitu juga setiap kebiasaan.

# tukang-jam | Cerita | The Clockmaker's Secret | Empat puluh tiga jam, dan tidak satu pun yang benar.
> There were forty-three clocks on the walls of Mr. Arman's shop, and none of them showed the right time.|Ada empat puluh tiga jam di dinding toko Pak Arman, dan tidak satu pun menunjukkan waktu yang benar.
+ Visitors [teased=meledek] him about it, and children [whispered=berbisik] that he was mad.|Para pengunjung meledeknya, dan anak-anak berbisik bahwa dia gila.
> One year, a girl named Lila began to work in the shop after school.|Suatu tahun, seorang gadis bernama Lila mulai bekerja di toko itu sepulang sekolah.
+ She [swept=menyapu] the floor, [lubricated=melumasi] tiny wheels, and learned to [align=menyejajarkan] parts that were thinner than a hair.|Dia menyapu lantai, melumasi roda-roda kecil, dan belajar menyejajarkan bagian yang lebih tipis dari rambut.
+ But the wrong clocks [baffled=membingungkan] her.|Tetapi jam-jam yang salah itu membingungkannya.
+ One evening, while he was out, she [adjusted=menyetel] one of them to the correct time.|Suatu malam, ketika Pak Arman pergi, dia menyetel salah satunya ke waktu yang benar.
> When Mr. Arman returned, he [halted=berhenti mendadak] at the door, and his face turned {pale=pucat}.|Ketika kembali, Pak Arman berhenti mendadak di pintu, dan wajahnya menjadi pucat.
+ He did not [yell=membentak, berteriak].|Dia tidak membentak.
+ He took the clock down, [fumbled=meraba-raba dengan kikuk] for his glasses, and turned it back to ten past four.|Dia menurunkan jam itu, meraba-raba mencari kacamatanya, dan mengembalikannya ke pukul empat lewat sepuluh.
> "Each of these belonged to someone who never came back for it," he [murmured=berkata lirih].|"Setiap jam ini milik seseorang yang tidak pernah kembali mengambilnya," katanya lirih.
+ "This one stopped at the hour when a young sailor left it here."|"Yang ini berhenti pada jam ketika seorang pelaut muda menitipkannya di sini."
+ "That one belonged to a teacher, and this one to my wife."|"Yang itu milik seorang guru, dan yang ini milik istri saya."
+ "I can [mend=memperbaiki] a clock, Lila, but I cannot mend an hour. I can only [preserve=menjaga, melestarikan] it."|"Saya bisa memperbaiki jam, Lila, tetapi saya tidak bisa memperbaiki waktu yang sudah lewat. Saya hanya bisa menjaganya."
> Lila [sobbed=terisak] and said that she was sorry.|Lila terisak dan meminta maaf.
+ The old man [consoled=menghibur] her with a cup of very sweet tea.|Bapak tua itu menghiburnya dengan secangkir teh yang sangat manis.
> Years later, Lila [inherited=mewarisi] the shop.|Bertahun-tahun kemudian, Lila mewarisi toko itu.
+ She never [altered=mengubah] the forty-three clocks, although customers still laughed at them.|Dia tidak pernah mengubah keempat puluh tiga jam itu, meskipun pelanggan masih menertawakannya.
+ But on the day Mr. Arman was [buried=dimakamkan], she put one more clock on the wall.|Tetapi pada hari Pak Arman dimakamkan, dia memasang satu jam lagi di dinding.
+ She stopped it at half past five, the hour when he had always told her to go home.|Dia menghentikannya pada pukul setengah enam, jam ketika Pak Arman selalu menyuruhnya pulang.
+ Then she turned off the lamp and [lingered=berlama-lama] in the dark for a moment, with all the time in the world.|Lalu dia mematikan lampu dan berlama-lama sejenak dalam gelap, dengan semua waktu di dunia.

# mona-lisa | Sejarah | The Theft of the Mona Lisa | Lukisan itu hilang, dan baru ketahuan keesokan harinya.
> On a Monday morning in August 1911, the Louvre in Paris was closed to visitors.|Pada suatu Senin pagi di bulan Agustus 1911, Museum Louvre di Paris tutup untuk pengunjung.
+ A small man in a white work coat took a painting from the wall, removed its heavy frame on the stairs, [concealed=menyembunyikan] the picture, and walked out.|Seorang pria kecil berbaju kerja putih mengambil sebuah lukisan dari dinding, melepas bingkainya yang berat di tangga, menyembunyikan gambarnya, dan berjalan keluar.
+ Nobody stopped him.|Tidak ada yang menghentikannya.
> In fact, nobody even noticed until the next day.|Bahkan, tidak ada yang menyadarinya sampai keesokan harinya.
+ People had seen the empty space on the wall, but they [assumed=mengira] that the painting had been taken away to be photographed.|Orang-orang sudah melihat tempat kosong di dinding, tetapi mereka mengira lukisannya dibawa untuk dipotret.
> The police [investigated=menyelidiki] everyone they could think of.|Polisi menyelidiki semua orang yang terpikir oleh mereka.
+ They [arrested=menangkap] a poet and even questioned a young artist named Pablo Picasso.|Mereka menangkap seorang penyair dan bahkan menanyai seniman muda bernama Pablo Picasso.
+ Newspapers [speculated=berspekulasi], and crowds [flocked=datang berbondong-bondong] to the museum to [gaze=memandang] at the empty wall.|Koran-koran berspekulasi, dan orang banyak datang berbondong-bondong ke museum untuk memandangi dinding kosong itu.
+ Strangely, the {theft=pencurian} [transformed=mengubah] a famous painting into the most famous painting on Earth.|Anehnya, pencurian itu mengubah sebuah lukisan terkenal menjadi lukisan paling terkenal di dunia.
> The thief, Vincenzo Peruggia, was a worker who had once helped to build glass cases for the museum.|Pencurinya, Vincenzo Peruggia, adalah pekerja yang pernah ikut membuat kotak kaca untuk museum itu.
+ For more than two years, he kept the Mona Lisa in his small room in Paris.|Selama lebih dari dua tahun, dia menyimpan Mona Lisa di kamar kecilnya di Paris.
+ The police had even questioned him there, but they had [overlooked=luput memperhatikan] the painting.|Polisi bahkan pernah menanyainya di sana, tetapi mereka luput melihat lukisannya.
> In December 1913, he tried to sell it to an {art dealer=pedagang karya seni} in Florence.|Pada Desember 1913, dia mencoba menjualnya kepada seorang pedagang karya seni di Florence.
+ The dealer had an expert [verify=memeriksa kebenaran] the work, and then he [summoned=memanggil] the police.|Pedagang itu meminta seorang ahli memeriksa keasliannya, lalu memanggil polisi.
> In court, Peruggia [insisted=bersikeras] that he had only wanted to return the painting to Italy.|Di pengadilan, Peruggia bersikeras bahwa dia hanya ingin mengembalikan lukisan itu ke Italia.
+ Many Italians were [delighted=sangat senang] by this {excuse=alasan, dalih}, and he was [imprisoned=dipenjara] for only a few months.|Banyak orang Italia sangat senang dengan dalih ini, dan dia dipenjara hanya beberapa bulan.
+ The painting went home to Paris, where thick glass, cameras, and guards now protect it from its {admirers=pengagum}.|Lukisannya pulang ke Paris, tempat kaca tebal, kamera, dan penjaga sekarang melindunginya dari para pengagumnya.

# lereng-merapi | Indonesia | Living on a Volcano | Kenapa orang tetap tinggal di lereng Merapi?
> From a distance, Mount Merapi often looks peaceful, with a thin line of smoke at its top.|Dari kejauhan, Gunung Merapi sering terlihat damai, dengan garis asap tipis di puncaknya.
+ It is, however, one of the most active volcanoes on Earth.|Namun, gunung ini adalah salah satu gunung api paling aktif di dunia.
+ In 2010, it [erupted=meletus] so violently that hundreds of thousands of people had to be [evacuated=dievakuasi], and more than three hundred died.|Pada 2010, Merapi meletus begitu dahsyat sehingga ratusan ribu orang harus dievakuasi, dan lebih dari tiga ratus orang meninggal.
> Why, then, do so many families [dwell=bermukim] on its {slopes=lereng}?|Lalu, mengapa begitu banyak keluarga bermukim di lerengnya?
+ The first answer is the soil.|Jawaban pertama adalah tanahnya.
+ Volcanic ash is full of {minerals=mineral}, and over many years, it [nourishes=menyuburkan, memberi makan] the fields.|Abu gunung api kaya akan mineral, dan selama bertahun-tahun, abu itu menyuburkan ladang.
+ Rice, vegetables, and coffee [flourish=tumbuh subur] there, and grass [sprouts=bertunas] quickly, so cows have plenty to eat.|Padi, sayuran, dan kopi tumbuh subur di sana, dan rumput cepat bertunas, jadi sapi punya banyak makanan.
+ Even the sand that the rivers carry down is [gathered=dikumpulkan] and sold for building.|Bahkan pasir yang dibawa turun oleh sungai dikumpulkan dan dijual untuk bangunan.
> The second answer cannot be [quantified=diukur dengan angka].|Jawaban kedua tidak bisa diukur dengan angka.
+ Many people [inherited=mewarisi] their land from their grandparents, and they do not [regard=menganggap] the mountain as an enemy.|Banyak orang mewarisi tanahnya dari kakek-nenek mereka, dan mereka tidak menganggap gunung itu musuh.
+ They speak of it with respect, as if it were an old and powerful neighbor.|Mereka membicarakannya dengan hormat, seolah-olah gunung itu tetangga yang tua dan berkuasa.
+ Every year, the palace of Yogyakarta sends {offerings=sesaji} to the mountain in a ceremony called Labuhan.|Setiap tahun, Keraton Yogyakarta mengirim sesaji ke gunung itu dalam upacara yang disebut Labuhan.
> This does not mean that they [disregard=mengabaikan] the danger.|Ini tidak berarti mereka mengabaikan bahayanya.
+ Scientists [monitor=memantau] the volcano day and night, because the ground often [swells=menggembung] before an {eruption=letusan}.|Para ilmuwan memantau gunung itu siang dan malam, karena tanahnya sering menggembung sebelum letusan.
+ Villages practice their escape, keep the roads clear, and [assign=menugaskan] people to help the old and the sick.|Desa-desa berlatih menyelamatkan diri, menjaga jalan tetap terbuka, dan menugaskan orang untuk membantu yang tua dan yang sakit.
+ When the warning level rises, trucks arrive, and even the cows are moved.|Ketika tingkat peringatannya naik, truk-truk datang, dan sapi-sapi pun ikut dipindahkan.
> Still, some farmers [sneak=menyelinap] back during the day to feed their animals.|Meski begitu, sebagian petani menyelinap kembali pada siang hari untuk memberi makan ternaknya.
+ Outsiders may call it {reckless=nekat}.|Orang luar mungkin menyebutnya nekat.
+ To the farmers, it is an old agreement: the mountain takes, but it also gives.|Bagi para petani, itu perjanjian lama: gunung mengambil, tetapi juga memberi.

# seni-diam | Renungan | The Art of Doing Nothing | Kenapa ide bagus sering datang saat kita sedang santai.
> We live in an age that [despises=memandang rendah, membenci] {boredom=kebosanan}.|Kita hidup di zaman yang membenci kebosanan.
+ The moment we have to wait for a bus, a friend, or a bowl of noodles, we [grab=menyambar] our phones.|Begitu harus menunggu bus, teman, atau semangkuk mi, kita langsung menyambar ponsel.
+ Every empty minute must be filled.|Setiap menit yang kosong harus diisi.
> Yet the brain does not [cease=berhenti] working when we stop giving it tasks.|Padahal otak tidak berhenti bekerja ketika kita berhenti memberinya tugas.
+ When we stare out of a window or [wander=berjalan tanpa tujuan] around the block, it quietly sorts memories and [combines=menggabungkan] old ideas.|Ketika kita menatap ke luar jendela atau berjalan-jalan tanpa tujuan di sekitar rumah, otak diam-diam memilah ingatan dan menggabungkan gagasan lama.
+ Sometimes it even returns to a problem that we thought we had [abandoned=meninggalkan].|Kadang otak bahkan kembali ke masalah yang kita kira sudah kita tinggalkan.
+ This may explain why good ideas so often arrive in the shower.|Mungkin inilah sebabnya ide bagus sering datang saat mandi.
> Rest also [sustains=menopang, menjaga] attention.|Istirahat juga menjaga perhatian.
+ In a long task, a tired mind [drifts=melantur], [wavers=goyah], and finally [rebels=memberontak].|Dalam tugas yang panjang, pikiran yang lelah melantur, goyah, dan akhirnya memberontak.
+ A short break can [restore=memulihkan] some of its strength.|Istirahat singkat bisa memulihkan sebagian kekuatannya.
> Of course, doing nothing is harder than it sounds.|Tentu saja, tidak melakukan apa-apa lebih sulit daripada kedengarannya.
+ Try to sit still for five minutes, and you will [yearn=sangat mendambakan] for something to check.|Cobalah duduk diam lima menit, dan kamu akan sangat mendambakan sesuatu untuk dicek.
+ Thoughts that you have [evaded=menghindari] all week will [seep=merembes, masuk perlahan] in.|Pikiran-pikiran yang kamu hindari sepanjang minggu akan merembes masuk.
+ That {discomfort=rasa tidak nyaman} is exactly why it is worth doing.|Justru rasa tidak nyaman itulah yang membuatnya layak dilakukan.
> This is not an excuse for {laziness=kemalasan}.|Ini bukan alasan untuk bermalas-malasan.
+ A farmer who lets a field rest is not [neglecting=menelantarkan] it.|Petani yang membiarkan ladangnya beristirahat tidak sedang menelantarkannya.
+ The soil needs time to [recover=pulih] so that the next seed can [flourish=tumbuh subur].|Tanah butuh waktu untuk pulih supaya benih berikutnya bisa tumbuh subur.
> So once a day, [refrain=menahan diri] from being useful.|Jadi sekali sehari, tahan dirimu untuk tidak berguna.
+ Leave the phone in another room, sit down, and [resist=menahan, melawan] the {urge=dorongan} to improve anything.|Tinggalkan ponsel di ruangan lain, duduklah, dan tahan dorongan untuk memperbaiki apa pun.
+ You are not [squandering=menyia-nyiakan] time.|Kamu tidak sedang menyia-nyiakan waktu.
+ You are [cultivating=mengolah, menyuburkan] it.|Kamu sedang menyuburkannya.

# perang-arus | Sejarah | The War of the Currents | Edison lawan Westinghouse dan Tesla.
> In the 1880s, two ideas were [competing=bersaing] to light up America.|Pada 1880-an, dua gagasan bersaing untuk menerangi Amerika.
+ Thomas Edison believed in {direct current=arus searah (DC)}, which flows in one direction.|Thomas Edison percaya pada arus searah, yang mengalir ke satu arah.
+ His rival, George Westinghouse, [advocated=membela, mendukung] {alternating current=arus bolak-balik (AC)}, which [reverses=berbalik] its direction many times every second.|Pesaingnya, George Westinghouse, mendukung arus bolak-balik, yang berbalik arah berkali-kali setiap detik.
> Edison's system worked, but it had a serious weakness.|Sistem Edison berhasil, tetapi punya kelemahan serius.
+ At low {voltage=tegangan}, too much energy was lost in the wires, so his power stations could only serve customers who lived nearby.|Pada tegangan rendah, terlalu banyak energi hilang di kabel, jadi pembangkitnya hanya bisa melayani pelanggan yang tinggal di dekatnya.
+ Alternating current could be raised to a high voltage by a {transformer=trafo}, [transmitted=disalurkan] over a long distance with little loss, and then lowered again near people's homes.|Arus bolak-balik bisa dinaikkan ke tegangan tinggi oleh trafo, disalurkan jarak jauh dengan sedikit kerugian, lalu diturunkan lagi di dekat rumah penduduk.
+ Westinghouse also [acquired=memperoleh] the rights to a motor that a brilliant engineer, Nikola Tesla, had [devised=merancang].|Westinghouse juga memperoleh hak atas motor yang dirancang seorang insinyur cemerlang, Nikola Tesla.
> Edison did not [surrender=menyerah].|Edison tidak menyerah.
+ He [highlighted=menyoroti] the dangers of high voltage, and an ally [conducted=mengadakan] cruel public demonstrations in which animals were killed with alternating current.|Dia menyoroti bahaya tegangan tinggi, dan seorang sekutunya mengadakan pertunjukan kejam di depan umum, tempat hewan dibunuh dengan arus bolak-balik.
+ They hoped to [deter=membuat jera, mencegah] the public.|Mereka berharap masyarakat menjadi takut memakainya.
> It did not work for long.|Itu tidak berhasil lama.
+ In 1893, Westinghouse lit the World's Fair in Chicago, and visitors [gasped=ternganga kagum] at the sight of so many electric lamps.|Pada 1893, Westinghouse menerangi Pameran Dunia di Chicago, dan para pengunjung ternganga melihat begitu banyak lampu listrik.
+ Three years later, power from Niagara Falls reached the city of Buffalo, about forty kilometers away.|Tiga tahun kemudian, listrik dari Air Terjun Niagara sampai ke kota Buffalo, sekitar empat puluh kilometer jauhnya.
+ Alternating current had [conquered=menaklukkan] the market.|Arus bolak-balik telah menaklukkan pasar.
> The story has a surprise at the end, however.|Namun, cerita ini punya kejutan di akhir.
+ Direct current never really [vanished=lenyap].|Arus searah tidak pernah benar-benar lenyap.
+ Phones, laptops, solar panels, and batteries all [operate=bekerja] on it, and engineers now use it at very high voltage to carry power under the sea.|Ponsel, laptop, panel surya, dan baterai semuanya bekerja dengan arus searah, dan para insinyur sekarang memakainya pada tegangan sangat tinggi untuk menyalurkan listrik di bawah laut.
+ More than a century later, the two rivals have finally learned to [cooperate=bekerja sama].|Lebih dari seabad kemudian, kedua pesaing itu akhirnya belajar bekerja sama.

# istana-ingatan | Fakta | The Palace in Your Mind | Cara lama menghafal banyak hal dengan membayangkan rumah.
> According to an old Greek story, the poet Simonides had just left a dinner party when the roof of the hall [collapsed=runtuh].|Menurut sebuah cerita Yunani kuno, penyair Simonides baru saja meninggalkan jamuan makan malam ketika atap aulanya runtuh.
+ The guests were [crushed=remuk tertimpa], and their families could not [identify=mengenali] them.|Para tamunya remuk tertimpa, dan keluarga mereka tidak bisa mengenali mereka.
+ Simonides closed his eyes and found that he could still see the room.|Simonides menutup mata dan mendapati bahwa dia masih bisa melihat ruangan itu.
+ By remembering where each person had sat, he was able to name them all.|Dengan mengingat tempat duduk setiap orang, dia bisa menyebutkan nama mereka semua.
> Whether it is true or not, the story [illustrates=menggambarkan] a powerful idea: the mind [grasps=menangkap, memahami] places more easily than lists.|Benar atau tidak, cerita itu menggambarkan gagasan yang kuat: pikiran lebih mudah menangkap tempat daripada daftar.
+ The method that [evolved=berkembang] from it is called a memory palace.|Cara yang berkembang darinya disebut istana ingatan.
> Here is how it works.|Begini cara kerjanya.
+ First, choose a place that you know well, such as your house.|Pertama, pilih tempat yang kamu kenal baik, misalnya rumahmu.
+ Then imagine walking through it, and leave the things that you need to remember along the way.|Lalu bayangkan kamu berjalan di dalamnya, dan taruh hal-hal yang perlu kamu ingat di sepanjang jalan.
+ Suppose you must buy eggs, soap, and a fish.|Misalkan kamu harus membeli telur, sabun, dan ikan.
+ Picture an {enormous=sangat besar} egg [obstructing=menghalangi] your front door.|Bayangkan sebutir telur raksasa menghalangi pintu depanmu.
+ In the next room, soap bubbles [gush=menyembur] from the lamp, and on your bed, a fish in a suit is [snoring=mendengkur].|Di ruangan berikutnya, gelembung sabun menyembur dari lampu, dan di tempat tidurmu, seekor ikan berjas sedang mendengkur.
+ The stranger the picture is, the longer it [lingers=tertinggal lama] in your mind.|Makin aneh gambarnya, makin lama gambar itu tertinggal di pikiranmu.
+ When you need the list, simply [stroll=berjalan santai] through the house again.|Ketika kamu membutuhkan daftarnya, cukup berjalan santai lagi di dalam rumah itu.
> Roman speakers used this method to [recite=mengucapkan di luar kepala] long speeches without notes.|Para orator Romawi memakai cara ini untuk mengucapkan pidato panjang di luar kepala tanpa catatan.
+ Modern memory champions use it too, and most of them [assert=menegaskan] that they were not born with unusual brains.|Para juara ingatan modern juga memakainya, dan kebanyakan menegaskan bahwa mereka tidak lahir dengan otak yang luar biasa.
+ In a study from 2017, ordinary people who practiced it for six weeks roughly [doubled=melipatgandakan] the number of words that they could remember.|Dalam sebuah penelitian pada 2017, orang biasa yang melatihnya selama enam minggu bisa mengingat kira-kira dua kali lebih banyak kata.
> It will not help you to [comprehend=memahami] a difficult formula.|Cara ini tidak akan membantumu memahami rumus yang sulit.
+ But the next time you have to learn twenty new verbs, do not just [mutter=bergumam] them again and again.|Tetapi lain kali kamu harus mempelajari dua puluh verb baru, jangan hanya menggumamkannya berulang-ulang.
+ Open a door in your mind, and let a verb [crawl=merangkak] in.|Bukalah pintu di pikiranmu, dan biarkan sebuah verb merangkak masuk.

# satu-koper | Cerita | One Suitcase | Ibu berangkat dua tahun, lalu menjadi enam.
> When my mother left to work in Taiwan, she took one suitcase.|Ketika ibu saya berangkat bekerja ke Taiwan, dia membawa satu koper.
+ I was seven, and I helped her to pack it.|Umur saya tujuh tahun, dan saya membantunya berkemas.
+ She [squeezed=menjejalkan] in three shirts, a {prayer mat=sajadah}, and a photograph of me with no front teeth.|Dia menjejalkan tiga kemeja, sebuah sajadah, dan foto saya yang ompong gigi depan.
> She had [pledged=berjanji sungguh-sungguh] to return in two years, but two years became six.|Dia berjanji akan pulang dalam dua tahun, tetapi dua tahun menjadi enam.
+ Every month she sent money, and my grandmother [allocated=membagi, mengalokasikan] it carefully: school, rice, medicine, and a little for the roof.|Setiap bulan dia mengirim uang, dan nenek saya membaginya dengan hati-hati: sekolah, beras, obat, dan sedikit untuk atap.
+ Every Sunday she called, and I [recounted=menceritakan] my week in a cheerful voice.|Setiap Minggu dia menelepon, dan saya menceritakan minggu saya dengan suara ceria.
+ I never [admitted=mengakui] that I could no longer remember the smell of her hair.|Saya tidak pernah mengaku bahwa saya sudah tidak ingat lagi bau rambutnya.
> Other children had mothers who waited at the school gate, and I [envied=iri kepada] them.|Anak-anak lain punya ibu yang menunggu di gerbang sekolah, dan saya iri kepada mereka.
+ I envied even the ones who were [told off=dimarahi].|Saya bahkan iri kepada anak-anak yang dimarahi.
> When I was thirteen, she came home.|Ketika saya berumur tiga belas, dia pulang.
+ At the airport, I [hesitated=ragu-ragu], because the woman in front of me was smaller than the one in my memory.|Di bandara, saya ragu-ragu, karena perempuan di depan saya lebih kecil daripada yang ada di ingatan saya.
+ Her hands were {rough=kasar}, and there was a burn on her arm that she had never [disclosed=mengungkapkan].|Tangannya kasar, dan ada luka bakar di lengannya yang tidak pernah dia ceritakan.
+ We did not [embrace=berpelukan] at once.|Kami tidak langsung berpelukan.
+ We stood there, two {strangers=orang asing} with the same nose.|Kami berdiri di sana, dua orang asing dengan hidung yang sama.
> That night, she opened the old suitcase.|Malam itu, dia membuka koper tua itu.
+ Inside were all my letters and the photograph, so old that my face had almost [worn off=luntur, terhapus].|Di dalamnya ada semua surat saya dan foto itu, yang sudah begitu tua sampai wajah saya hampir luntur.
+ "I looked at it whenever I was [overwhelmed=kewalahan]," she said.|"Ibu melihatnya setiap kali Ibu kewalahan," katanya.
+ Something hard inside me [dissolved=luluh, larut].|Sesuatu yang keras di dalam diri saya luluh.
> I am at university now, and that suitcase is mine.|Sekarang saya kuliah, dan koper itu milik saya.
+ It is [dented=penyok], one wheel [wobbles=goyang], and the lock no longer works.|Koper itu penyok, satu rodanya goyang, dan kuncinya sudah tidak berfungsi.
+ My friends [urge=mendesak] me to buy a new one.|Teman-teman mendesak saya untuk membeli yang baru.
+ I tell them that this one already knows the way home.|Saya bilang kepada mereka bahwa koper ini sudah tahu jalan pulang.

# cacar | Sejarah | The Boy Who Did Not Get Sick | Awal mula vaksin, dari tangan pemerah susu.
> For many centuries, {smallpox=cacar} was one of the most [dreaded=ditakuti] diseases in the world.|Selama berabad-abad, cacar adalah salah satu penyakit yang paling ditakuti di dunia.
+ It [infected=menulari, menginfeksi] rich and poor alike, killed about three in ten of its victims, and left many survivors with deep {scars=bekas luka}.|Penyakit itu menulari yang kaya maupun yang miskin, membunuh sekitar tiga dari sepuluh korbannya, dan meninggalkan bekas luka yang dalam pada banyak yang selamat.
> In the English countryside, however, people told a curious story.|Namun di pedesaan Inggris, orang-orang menceritakan kisah yang aneh.
+ Women who milked cows often caught {cowpox=cacar sapi}, a mild disease that made their hands [swell=bengkak].|Perempuan yang memerah sapi sering tertular cacar sapi, penyakit ringan yang membuat tangan mereka bengkak.
+ After they had [recovered=sembuh], they seemed to be safe from smallpox.|Sesudah sembuh, mereka tampaknya aman dari cacar.
> A doctor named Edward Jenner decided to test the story.|Seorang dokter bernama Edward Jenner memutuskan untuk menguji cerita itu.
+ In May 1796, he [extracted=mengambil] a little fluid from a {blister=lepuh} on a woman's hand.|Pada Mei 1796, dia mengambil sedikit cairan dari lepuh di tangan seorang perempuan.
+ Then he [scratched=menggoreskan] it into the arm of James Phipps, the eight-year-old son of his gardener.|Lalu dia menggoreskannya ke lengan James Phipps, anak tukang kebunnya yang berumur delapan tahun.
+ The boy had a slight {fever=demam} but soon felt well.|Anak itu sedikit demam, tetapi segera merasa sehat.
+ Weeks later, Jenner [exposed=memaparkan] him to smallpox itself, and the boy did not get sick.|Beberapa minggu kemudian, Jenner memaparkannya kepada cacar yang sebenarnya, dan anak itu tidak sakit.
> Today, nobody would [permit=mengizinkan] such an experiment on a child, and rightly so.|Sekarang, tidak ada yang akan mengizinkan percobaan seperti itu pada anak-anak, dan memang seharusnya begitu.
+ Yet the idea behind it was brilliant: a weak enemy can teach the body to [defeat=mengalahkan] a strong one.|Tetapi gagasan di baliknya cemerlang: musuh yang lemah bisa mengajari tubuh mengalahkan musuh yang kuat.
> Not everybody was [persuaded=diyakinkan].|Tidak semua orang percaya.
+ Some people [protested=memprotes], and one famous {cartoon=kartun} showed small cows [bursting=menyembul keluar] from the arms of patients.|Sebagian orang memprotes, dan satu kartun terkenal memperlihatkan sapi-sapi kecil menyembul keluar dari lengan pasien.
+ But the method spread, because it worked.|Tetapi cara itu menyebar, karena berhasil.
> In 1967, the World Health Organization [intensified=menggencarkan] its campaign to [eradicate=memberantas] the disease.|Pada 1967, Organisasi Kesehatan Dunia menggencarkan kampanyenya untuk memberantas penyakit itu.
+ Health workers [traced=melacak] every case, [isolated=mengisolasi] the sick, and [vaccinated=memvaksinasi] the people around them.|Petugas kesehatan melacak setiap kasus, mengisolasi yang sakit, dan memvaksinasi orang-orang di sekitarnya.
+ In 1980, the world was officially free of smallpox.|Pada 1980, dunia resmi bebas dari cacar.
+ It is still the only human disease that has been completely [eradicated=diberantas].|Sampai sekarang, cacar adalah satu-satunya penyakit manusia yang sudah diberantas sepenuhnya.

# jakarta-turun | Indonesia | The Sinking City | Penyebab utamanya bukan laut, melainkan sumur.
> Every year, parts of Jakarta [sink=turun, tenggelam] a little deeper.|Setiap tahun, sebagian wilayah Jakarta turun sedikit lebih dalam.
+ In some northern areas, the ground has dropped by several meters since the 1970s.|Di beberapa daerah utara, tanahnya sudah turun beberapa meter sejak 1970-an.
+ Walls that once stood high above the sea can now hardly keep it out.|Tembok yang dulu berdiri tinggi di atas laut sekarang hampir tidak mampu menahannya.
> The rising ocean [worsens=memperparah] the problem, but it is not the main cause.|Laut yang makin tinggi memperparah masalahnya, tetapi itu bukan penyebab utamanya.
+ The main cause lies under people's feet.|Penyebab utamanya ada di bawah kaki orang-orang.
+ Because pipes do not bring clean water to every home, many residents and businesses have [drilled=mengebor] wells and [extracted=menyedot, mengambil] {groundwater=air tanah}.|Karena pipa tidak membawa air bersih ke setiap rumah, banyak penduduk dan perusahaan mengebor sumur dan menyedot air tanah.
+ When the water is gone, the soft soil [shrinks=menyusut] like an old {sponge=spons}.|Ketika airnya habis, tanah yang lunak menyusut seperti spons tua.
+ Heavy buildings [aggravate=memperburuk] the effect, and concrete stops rain from [seeping=meresap] back into the ground.|Bangunan berat memperburuk akibatnya, dan beton menghalangi hujan meresap kembali ke tanah.
> The results are easy to see.|Akibatnya mudah dilihat.
+ When the {tide=air pasang} is high, sea water [overflows=meluap] into the streets, [corrodes=membuat berkarat] motorbikes, and [ruins=merusak] furniture.|Ketika air pasang tinggi, air laut meluap ke jalan, membuat motor berkarat, dan merusak perabotan.
+ Some families have raised their floors so many times that their ceilings now seem low.|Sebagian keluarga sudah meninggikan lantainya berkali-kali sampai langit-langitnya terasa rendah.
+ Others have [relocated=pindah], but many do not have the money to do so.|Yang lain sudah pindah, tetapi banyak yang tidak punya uang untuk itu.
> The government has [reinforced=memperkuat] the sea walls and [restricted=membatasi] the use of groundwater in some areas.|Pemerintah sudah memperkuat tanggul laut dan membatasi pemakaian air tanah di beberapa daerah.
+ Meanwhile, a new capital is being [constructed=dibangun] on the island of Borneo.|Sementara itu, ibu kota baru sedang dibangun di Pulau Kalimantan.
+ But millions of people will continue to [reside=tinggal, menetap] in Jakarta.|Tetapi jutaan orang akan tetap tinggal di Jakarta.
> There is a reason for hope.|Ada alasan untuk berharap.
+ In the last century, Tokyo had the same problem, and it [curbed=menekan, mengendalikan] the sinking by strictly [regulating=mengatur] its wells.|Pada abad lalu, Tokyo punya masalah yang sama, dan kota itu menekan penurunannya dengan mengatur sumur-sumurnya secara ketat.
+ A city that has been [undermined=digerogoti dari bawah] by thirst can still be saved by better pipes.|Kota yang digerogoti dari bawah oleh kehausan masih bisa diselamatkan oleh pipa yang lebih baik.

# bahasa-diam | Fakta | When a Language Falls Silent | Penutur terakhir, dan cara sebuah bahasa bisa hidup lagi.
> About seven thousand languages are spoken in the world today, and more than seven hundred of them belong to Indonesia.|Sekitar tujuh ribu bahasa dipakai di dunia saat ini, dan lebih dari tujuh ratus di antaranya milik Indonesia.
+ Experts [dread=sangat khawatir] that many of them will not [survive=bertahan] this century.|Para ahli sangat khawatir bahwa banyak di antaranya tidak akan bertahan sampai akhir abad ini.
> In January 2008, an old woman named Marie Smith Jones died in Alaska.|Pada Januari 2008, seorang perempuan tua bernama Marie Smith Jones meninggal di Alaska.
+ She was the last person who had grown up speaking Eyak, the language of her people.|Dia orang terakhir yang tumbuh besar dengan berbicara bahasa Eyak, bahasa kaumnya.
+ When she died, the language [vanished=lenyap] as a {mother tongue=bahasa ibu}.|Ketika dia meninggal, bahasa itu lenyap sebagai bahasa ibu.
> Languages rarely die because people forget them.|Bahasa jarang mati karena orang melupakannya.
+ They die because parents stop teaching them to their children.|Bahasa mati karena orang tua berhenti mengajarkannya kepada anak-anak mereka.
+ Some parents [presume=beranggapan] that a bigger language will help their children to [compete=bersaing] for jobs.|Sebagian orang tua beranggapan bahwa bahasa yang lebih besar akan membantu anaknya bersaing mencari kerja.
+ Some schools have [prohibited=melarang] local languages, and children who are [mocked=diejek] for their {accent=logat} learn to hide it.|Sebagian sekolah pernah melarang bahasa daerah, dan anak-anak yang diejek karena logatnya belajar menyembunyikannya.
+ Within two or three generations, a whole vocabulary can [wither=layu, mati perlahan].|Dalam dua atau tiga generasi, seluruh kosakata bisa layu.
> Does it matter?|Apakah itu penting?
+ A language can [distinguish=membedakan] ten kinds of rain, or [preserve=melestarikan] the name of a plant that [heals=menyembuhkan] a {wound=luka}.|Sebuah bahasa bisa membedakan sepuluh jenis hujan, atau melestarikan nama tumbuhan yang menyembuhkan luka.
+ When it disappears, that knowledge is very difficult to [retrieve=mengambil kembali].|Ketika bahasanya hilang, pengetahuan itu sangat sulit didapatkan kembali.
> Fortunately, silence can be [reversed=dibalikkan].|Untungnya, kesunyian itu bisa dibalikkan.
+ For centuries, Hebrew was used mainly for prayer and study, but it was [revived=dihidupkan kembali], and millions of people now speak it every day.|Selama berabad-abad, bahasa Ibrani dipakai terutama untuk berdoa dan belajar, tetapi bahasa itu dihidupkan kembali, dan sekarang jutaan orang memakainya setiap hari.
+ Elsewhere, communities [compile=menyusun] dictionaries, [document=mendokumentasikan] old songs, and [enroll=mendaftarkan] young children in special classes.|Di tempat lain, masyarakat menyusun kamus, mendokumentasikan lagu-lagu lama, dan mendaftarkan anak-anak kecil ke kelas khusus.
> Experts can help, but they cannot do the most important part.|Para ahli bisa membantu, tetapi mereka tidak bisa mengerjakan bagian yang terpenting.
+ A language lives only when someone uses it to [tease=menggoda, meledek] a brother, [soothe=menenangkan] a baby, or order lunch.|Sebuah bahasa hanya hidup ketika ada orang yang memakainya untuk meledek adiknya, menenangkan bayi, atau memesan makan siang.
+ If your grandmother has a language that you do not speak, ask her to teach you one sentence today.|Kalau nenekmu punya bahasa yang tidak kamu kuasai, mintalah dia mengajarimu satu kalimat hari ini.

# mesin-sandi | Sejarah | The Secret Machine | Orang-orang yang memecahkan sandi Enigma.
> During the Second World War, the German army [encrypted=menyandikan] its messages with a machine called Enigma.|Selama Perang Dunia Kedua, tentara Jerman menyandikan pesan-pesannya dengan mesin bernama Enigma.
+ It looked like a {typewriter=mesin tik}, but every time a key was pressed, its wheels [rotated=berputar] and the code changed.|Bentuknya seperti mesin tik, tetapi setiap kali satu tombol ditekan, roda-rodanya berputar dan sandinya berubah.
+ The number of possible settings was so large that the Germans [deemed=menganggap] it {unbreakable=tidak bisa dipecahkan}.|Jumlah kemungkinan setelannya begitu besar sehingga orang Jerman menganggapnya tidak bisa dipecahkan.
> They were wrong.|Mereka salah.
+ In the 1930s, three Polish {mathematicians=ahli matematika} had already [deciphered=memecahkan (sandi)] many early Enigma messages.|Pada 1930-an, tiga ahli matematika Polandia sudah memecahkan banyak pesan Enigma yang awal.
+ In 1939, just before Poland was [invaded=diserbu], they [disclosed=mengungkapkan] their methods to Britain and France.|Pada 1939, tepat sebelum Polandia diserbu, mereka mengungkapkan cara mereka kepada Inggris dan Prancis.
> At Bletchley Park, a country house north of London, Britain [recruited=merekrut] an unusual army.|Di Bletchley Park, sebuah rumah besar di utara London, Inggris merekrut pasukan yang tidak biasa.
+ There were mathematicians, language experts, chess players, and people who [excelled=sangat unggul] at {crossword puzzles=teka-teki silang}.|Di sana ada ahli matematika, ahli bahasa, pemain catur, dan orang-orang yang sangat unggul mengerjakan teka-teki silang.
+ Among them was Alan Turing, who helped to design a machine that could quickly [eliminate=menyingkirkan] wrong settings.|Di antara mereka ada Alan Turing, yang ikut merancang mesin yang bisa menyingkirkan setelan yang salah dengan cepat.
> Human habits also helped.|Kebiasaan manusia juga membantu.
+ Some operators [transmitted=mengirimkan] the same phrases again and again, especially in weather reports.|Sebagian operator mengirimkan frasa yang sama berulang-ulang, terutama dalam laporan cuaca.
+ The codebreakers [exploited=memanfaatkan] these habits and [narrowed down=mempersempit] the possibilities.|Para pemecah sandi memanfaatkan kebiasaan ini dan mempersempit kemungkinannya.
> Once they could read the messages, a new problem [emerged=muncul].|Begitu mereka bisa membaca pesannya, muncul masalah baru.
+ If they acted on every secret, the enemy would understand and change the machines.|Kalau mereka bertindak atas setiap rahasia, musuh akan paham dan mengganti mesinnya.
+ So they had to [conceal=menyembunyikan] what they knew, even when it was painful to do so.|Jadi mereka harus menyembunyikan apa yang mereka ketahui, meskipun itu menyakitkan.
> The work remained secret for about thirty years.|Pekerjaan itu tetap rahasia selama sekitar tiga puluh tahun.
+ Thousands of people, most of them women, had [sworn=bersumpah] to stay silent, and they [complied=patuh].|Ribuan orang, kebanyakan perempuan, sudah bersumpah untuk tetap diam, dan mereka patuh.
+ Some never told even their own families.|Sebagian bahkan tidak pernah memberi tahu keluarganya sendiri.
+ Many historians [contend=berpendapat] that these quiet people made the war shorter and saved countless lives.|Banyak sejarawan berpendapat bahwa orang-orang yang diam ini membuat perang lebih singkat dan menyelamatkan nyawa yang tak terhitung.
`);

  return list;
})();

if (typeof module !== "undefined") module.exports = BACAAN;
