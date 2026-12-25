/* Materi Listening: cerita dua suara dan pasangan bunyi mirip.
   Baris cerita:  m Nama|English|Indonesia   (m = suara laki-laki, f = suara perempuan)
   Pertanyaan:    ? pertanyaan|jawaban benar|salah|salah   (diajukan setelah baris di atasnya) */
const STORIES = (() => {
  "use strict";
  const list = [];
  function story(id, unit, title, level, about, text) {
    const steps = text.trim().split("\n").map((l) => l.trim()).filter(Boolean).map((l) => {
      const p = l.slice(2).split("|").map((x) => x.trim());
      return l[0] === "?" ? { ask: p[0], right: p[1], wrong: p.slice(2) } : { voice: l[0], who: p[0], en: p[1], id: p[2] };
    });
    list.push({ id, unit, title, level, about, steps });
  }

  story("s1", "u1", "Teman kos baru", 1, "Maya baru pindah ke Pare.", `
m Raka|Hello! Are you new here?|Halo! Kamu baru di sini?
f Maya|Yes, I am. My name is Maya.|Iya. Nama saya Maya.
m Raka|Nice to meet you, Maya. I'm Raka.|Senang bertemu denganmu, Maya. Saya Raka.
? Siapa yang baru datang?|Maya|Raka|Keduanya
f Maya|Where are you from, Raka?|Kamu dari mana, Raka?
m Raka|I'm from Malang. And you?|Saya dari Malang. Kalau kamu?
f Maya|I'm from Medan. It's very far.|Saya dari Medan. Jauh sekali.
? Dari mana Maya berasal?|Medan|Malang|Manado
m Raka|Wow! Are you tired?|Wah! Kamu lelah?
f Maya|A little. But I'm happy to be here.|Sedikit. Tetapi saya senang ada di sini.
? Bagaimana perasaan Maya?|Lelah tetapi senang|Sedih dan lapar|Marah
`);

  story("s2", "u2", "Foto keluarga", 1, "Sari melihat foto di ponsel Budi.", `
f Sari|Who is this in the photo?|Siapa ini di foto?
m Budi|That's my father. He's a farmer.|Itu ayah saya. Dia petani.
f Sari|And the tall woman next to him?|Dan perempuan tinggi di sebelahnya?
m Budi|She's my older sister. She works in a hospital.|Dia kakak perempuan saya. Dia bekerja di rumah sakit.
? Di mana kakak Budi bekerja?|Di rumah sakit|Di sekolah|Di sawah
f Sari|Is she a doctor?|Apakah dia dokter?
m Budi|No, she's a nurse. She's very kind.|Bukan, dia perawat. Dia baik sekali.
? Apa pekerjaan kakak Budi?|Perawat|Dokter|Guru
f Sari|Do you have a brother too?|Kamu punya saudara laki-laki juga?
m Budi|Yes, I have two. They are very noisy!|Ya, saya punya dua. Mereka berisik sekali!
? Berapa saudara laki-laki Budi?|Dua|Satu|Tidak ada
`);

  story("s3", "u3", "Terlalu pedas", 1, "Alex makan siang di warung.", `
f Dina|Hi! What would you like to eat?|Hai! Mau makan apa?
m Alex|I would like fried rice, please.|Saya mau nasi goreng, tolong.
f Dina|Spicy or not spicy?|Pedas atau tidak pedas?
m Alex|Just a little spicy, please.|Sedikit pedas saja, tolong.
? Alex mau nasi goreng seperti apa?|Sedikit pedas|Sangat pedas|Manis
f Dina|Here you are. Enjoy your lunch!|Ini dia. Selamat makan siang!
m Alex|Thank you. Oh! It's too hot! Water, please!|Terima kasih. Aduh! Pedas sekali! Tolong air!
f Dina|I'm sorry! I used only five chilies.|Maaf! Saya hanya pakai lima cabai.
? Berapa cabai yang dipakai Dina?|Lima|Satu|Sepuluh
m Alex|Five? In my country, one is enough!|Lima? Di negara saya, satu saja cukup!
`);

  story("s4", "u4", "Bangun kesiangan", 1, "Pagi yang kacau di kos.", `
f Maya|Raka! Wake up! It's seven thirty!|Raka! Bangun! Sudah jam tujuh tiga puluh!
m Raka|What? My class starts at eight!|Apa? Kelas saya mulai jam delapan!
? Jam berapa kelas Raka mulai?|Jam delapan|Jam tujuh|Jam tujuh tiga puluh
f Maya|You usually wake up at five.|Kamu biasanya bangun jam lima.
m Raka|I know. I studied until two in the morning.|Iya. Saya belajar sampai jam dua pagi.
? Kenapa Raka kesiangan?|Dia belajar sampai larut|Dia sakit|Dia menonton film
f Maya|Do you want some breakfast?|Kamu mau sarapan?
m Raka|No time! Can I use your bicycle?|Tidak sempat! Boleh pakai sepedamu?
f Maya|Sure. But Raka, today is Sunday.|Boleh. Tetapi Raka, hari ini hari Minggu.
? Kenapa Raka sebenarnya tidak terlambat?|Hari itu libur|Kelasnya pindah jam|Gurunya sakit
`);

  story("s5", "u5", "Kacamata yang hilang", 2, "Budi mencari barangnya ke mana-mana.", `
m Budi|I can't find my glasses. Can you help me?|Saya tidak bisa menemukan kacamata saya. Bisa bantu?
f Sari|Are they on your desk?|Apa ada di meja belajarmu?
m Budi|No. There's only a lamp and some books.|Tidak. Hanya ada lampu dan beberapa buku.
? Apa yang ada di meja Budi?|Lampu dan buku|Kacamata|Kunci
f Sari|Did you look under the bed?|Sudah cari di bawah tempat tidur?
m Budi|Yes. I found one shoe and an old sandwich.|Sudah. Saya menemukan satu sepatu dan roti isi lama.
? Apa yang dia temukan di bawah tempat tidur?|Sepatu dan roti lama|Kacamata|Dompet
f Sari|Budi, what is that on your head?|Budi, apa itu di kepalamu?
m Budi|On my head? Oh, no.|Di kepala saya? Waduh.
? Di mana kacamatanya?|Di kepala Budi|Di dalam tas|Di bawah kursi
`);

  story("s6", "u6", "Jalan ke stasiun", 2, "Turis bertanya kepada Raka.", `
f Emma|Excuse me. How do I get to the train station?|Permisi. Bagaimana cara ke stasiun kereta?
m Raka|Go straight and turn left at the big mosque.|Lurus terus lalu belok kiri di masjid besar.
? Di mana Emma harus belok kiri?|Di masjid besar|Di bank|Di jembatan
f Emma|Is it far from here?|Apakah jauh dari sini?
m Raka|It takes about twenty minutes on foot.|Sekitar dua puluh menit jalan kaki.
f Emma|Oh, no. My train leaves in fifteen minutes!|Waduh. Kereta saya berangkat lima belas menit lagi!
? Kenapa Emma panik?|Waktunya tidak cukup kalau jalan kaki|Tiketnya hilang|Stasiunnya tutup
m Raka|Don't worry. My motorcycle is right there.|Tenang. Sepeda motor saya ada di situ.
f Emma|Really? You are very kind!|Sungguh? Kamu baik sekali!
? Bagaimana Emma akhirnya ke stasiun?|Diantar naik sepeda motor|Naik bus|Jalan kaki
`);

  story("s7", "u7", "Menawar di pasar", 2, "Alex belajar menawar.", `
m Alex|How much is this bag?|Berapa harga tas ini?
f Bu Tini|It's one hundred and fifty thousand rupiah.|Seratus lima puluh ribu rupiah.
m Alex|That's too expensive for me. Can I have it for eighty?|Itu terlalu mahal buat saya. Boleh delapan puluh?
? Berapa harga yang ditawar Alex?|Delapan puluh ribu|Seratus lima puluh ribu|Delapan belas ribu
f Bu Tini|Eighty? No, no. One hundred and twenty.|Delapan puluh? Tidak, tidak. Seratus dua puluh.
m Alex|How about one hundred? I only have cash.|Kalau seratus? Saya hanya punya uang tunai.
f Bu Tini|Okay, one hundred. You are good at this!|Oke, seratus. Kamu pandai menawar!
? Berapa harga akhirnya?|Seratus ribu|Seratus dua puluh ribu|Delapan puluh ribu
m Alex|Thank you! My students taught me.|Terima kasih! Murid saya yang mengajari.
? Siapa yang mengajari Alex menawar?|Murid-muridnya|Bu Tini|Ibunya
`);

  story("s8", "u8", "Konser gagal", 2, "Rencana akhir pekan Sari dan Budi.", `
f Sari|Are you free this Saturday? There's a concert at the town square.|Kamu luang Sabtu ini? Ada konser di alun-alun.
m Budi|I'd love to go, but it always rains in the evening.|Saya mau sekali, tetapi selalu hujan kalau petang.
? Apa yang Budi khawatirkan?|Hujan|Harga tiket|Macet
f Sari|If it rains, we can watch a movie at my house.|Kalau hujan, kita bisa menonton film di rumah saya.
m Budi|Good idea. Should I bring some snacks?|Ide bagus. Saya perlu bawa camilan?
? Apa rencana kalau hujan?|Menonton film di rumah Sari|Tetap ke konser|Makan di warung
f Sari|Yes, please. But no peanuts. I'm allergic to them.|Ya, tolong. Tetapi jangan kacang. Saya alergi.
m Budi|Okay. No peanuts, I promise.|Oke. Tidak ada kacang, janji.
? Kenapa Budi tidak boleh membawa kacang?|Sari alergi|Sari tidak suka asin|Kacang mahal
`);

  story("s9", "u9", "Salah naik kereta", 2, "Maya bercerita tentang perjalanannya.", `
m Alex|How was your trip to Yogyakarta?|Bagaimana perjalananmu ke Yogyakarta?
f Maya|It was funny. I took the wrong train.|Lucu. Saya naik kereta yang salah.
m Alex|Oh no! What happened?|Waduh! Apa yang terjadi?
f Maya|I fell asleep, and I woke up in Surabaya.|Saya ketiduran, lalu bangun di Surabaya.
? Di mana Maya bangun?|Surabaya|Yogyakarta|Solo
m Alex|What did you do then?|Lalu apa yang kamu lakukan?
f Maya|First, I cried a little. Then I ate some meatballs.|Pertama, saya menangis sedikit. Lalu saya makan bakso.
? Apa yang dilakukan Maya setelah menangis?|Makan bakso|Membeli tiket|Menelepon ibunya
m Alex|Did you go to Yogyakarta after that?|Setelah itu kamu ke Yogyakarta?
f Maya|No, I didn't. I stayed with my aunt for three days.|Tidak. Saya menginap di rumah bibi tiga hari.
? Bagaimana akhir ceritanya?|Dia menginap di rumah bibinya|Dia langsung pulang|Dia sampai di Yogyakarta
`);

  story("s10", "u10", "Lima tahun lagi", 3, "Raka dan Dina bicara soal masa depan.", `
f Dina|What are you going to do after you graduate?|Apa yang akan kamu lakukan setelah lulus?
m Raka|First, I'm going to work for two years and save some money.|Pertama, saya akan bekerja dua tahun dan menabung.
? Berapa lama Raka mau bekerja dulu?|Dua tahun|Satu tahun|Lima tahun
f Dina|And after that?|Dan setelah itu?
m Raka|I hope I can study in Germany. I want to design electric cars.|Saya berharap bisa belajar di Jerman. Saya ingin merancang mobil listrik.
? Apa yang ingin dirancang Raka?|Mobil listrik|Rumah|Pesawat
f Dina|That's a big dream. Will you come back?|Itu mimpi besar. Kamu akan kembali?
m Raka|Of course. My mother will be angry if I don't!|Tentu. Ibu saya akan marah kalau saya tidak kembali!
f Dina|Then you should start learning German now.|Kalau begitu kamu sebaiknya mulai belajar bahasa Jerman sekarang.
? Apa saran Dina?|Belajar bahasa Jerman|Mencari uang lebih banyak|Bertanya kepada ibunya
`);

  story("s11", "u11", "Tenggat malam ini", 3, "Dua teman mengerjakan laporan.", `
m Budi|Have you finished the report yet?|Kamu sudah menyelesaikan laporannya?
f Sari|Almost. I've written everything except the conclusion.|Hampir. Saya sudah menulis semuanya kecuali kesimpulan.
? Bagian apa yang belum selesai?|Kesimpulan|Pendahuluan|Grafik
m Budi|The deadline is midnight. We have to hurry.|Tenggatnya tengah malam. Kita harus cepat.
f Sari|I know. In my opinion, the second graph is confusing.|Iya. Menurut saya, grafik kedua membingungkan.
m Budi|I agree. Maybe we should use a table instead.|Saya setuju. Mungkin sebaiknya kita pakai tabel saja.
? Apa yang akan menggantikan grafik kedua?|Tabel|Foto|Peta
f Sari|Good. I'll fix it now. Can you make some coffee?|Baik. Saya perbaiki sekarang. Bisa buatkan kopi?
m Budi|Sure. This is going to be a long night.|Tentu. Malam ini bakal panjang.
? Apa tugas Budi sekarang?|Membuat kopi|Menulis kesimpulan|Mengirim laporan
`);

  story("s12", "u12", "Hari sidang", 3, "Raka menjawab pertanyaan penguji.", `
f Dr. Lina|Good morning. Please tell us the purpose of your project.|Selamat pagi. Tolong sampaikan tujuan proyek Anda.
m Raka|Good morning. We built a converter that charges a battery and also uses its energy.|Selamat pagi. Kami membuat konverter yang mengisi baterai dan juga memakai energinya.
? Apa yang dibuat Raka?|Konverter untuk baterai|Mobil listrik|Panel surya
f Dr. Lina|What was the biggest problem during the test?|Apa masalah terbesar selama pengujian?
m Raka|The switches got too hot, so the efficiency decreased.|Sakelarnya terlalu panas, jadi efisiensinya menurun.
? Kenapa efisiensinya menurun?|Sakelar terlalu panas|Baterai rusak|Kabel terlalu panjang
f Dr. Lina|And how did you solve it?|Dan bagaimana Anda memecahkannya?
m Raka|We added a bigger heat sink. After that, the efficiency was above ninety percent.|Kami menambahkan pendingin yang lebih besar. Setelah itu, efisiensinya di atas sembilan puluh persen.
f Dr. Lina|Very good. That was a clear answer.|Bagus sekali. Itu jawaban yang jelas.
? Apa solusi Raka?|Pendingin yang lebih besar|Baterai baru|Tegangan lebih rendah
`);

  return list;
})();

/* Bunyi yang sering tertukar oleh penutur Indonesia. */
const SOUND_PAIRS = [
  { id: "i", title: "i pendek dan i panjang", tip: "Bunyi pendek dibuat santai, hampir seperti e. Bunyi panjang ditarik sambil tersenyum.", pairs: [["ship", "kapal", "sheep", "domba"], ["sit", "duduk", "seat", "tempat duduk"], ["live", "tinggal", "leave", "pergi"], ["fill", "mengisi", "feel", "merasa"], ["hit", "memukul", "heat", "panas"]] },
  { id: "ae", title: "bed dan bad", tip: "Untuk bad, buka mulut lebih lebar, seperti di antara e dan a.", pairs: [["bed", "tempat tidur", "bad", "buruk"], ["men", "para lelaki", "man", "lelaki"], ["pen", "pena", "pan", "wajan"], ["said", "berkata", "sad", "sedih"], ["send", "mengirim", "sand", "pasir"]] },
  { id: "u", title: "cut dan cat", tip: "Cut memakai a pendek dan tertutup. Cat memakai mulut yang terbuka lebar.", pairs: [["cut", "memotong", "cat", "kucing"], ["cup", "cangkir", "cap", "topi"], ["much", "banyak", "match", "pertandingan"], ["bug", "serangga", "bag", "tas"], ["fun", "seru", "fan", "kipas"]] },
  { id: "th", title: "think dan sink", tip: "Untuk th, ujung lidah menyentuh gigi atas, lalu tiup.", pairs: [["think", "berpikir", "sink", "wastafel"], ["three", "tiga", "tree", "pohon"], ["thin", "tipis", "tin", "kaleng"], ["thank", "berterima kasih", "tank", "tangki"], ["mouth", "mulut", "mouse", "tikus"]] },
  { id: "dh", title: "they dan day", tip: "Lidah tetap di gigi, tetapi sekarang pita suara bergetar.", pairs: [["they", "mereka", "day", "hari"], ["then", "lalu", "den", "sarang"], ["those", "itu (jamak)", "doze", "tertidur sebentar"], ["though", "meskipun", "dough", "adonan"]] },
  { id: "fv", title: "f dan v", tip: "Keduanya memakai gigi atas di bibir bawah. V bergetar, f tidak.", pairs: [["fan", "kipas", "van", "mobil van"], ["fine", "baik", "vine", "tanaman rambat"], ["leaf", "daun", "leave", "pergi"], ["safe", "aman", "save", "menyimpan"], ["few", "sedikit", "view", "pemandangan"]] },
  { id: "end", title: "Bunyi akhir b, d, g", tip: "Sebelum b, d, g, vokalnya terdengar lebih panjang. Sebelum p, t, k lebih pendek.", pairs: [["bag", "tas", "back", "punggung"], ["feed", "memberi makan", "feet", "kaki (jamak)"], ["ride", "naik", "right", "kanan"], ["cab", "taksi", "cap", "topi"], ["bad", "buruk", "bat", "kelelawar"]] },
  { id: "sz", title: "s dan z di akhir", tip: "Z bergetar di tenggorokan, dan vokal sebelumnya lebih panjang.", pairs: [["price", "harga", "prize", "hadiah"], ["ice", "es", "eyes", "mata"], ["place", "tempat", "plays", "bermain"], ["bus", "bus", "buzz", "dengung"], ["race", "lomba", "raise", "menaikkan"]] },
  { id: "sh", title: "sh, ch, dan s", tip: "Sh terus mendesis. Ch diawali hentian pendek, seperti c di kata cari.", pairs: [["wash", "mencuci", "watch", "menonton"], ["cash", "uang tunai", "catch", "menangkap"], ["ship", "kapal", "chip", "keripik"], ["she", "dia (perempuan)", "see", "melihat"], ["shoe", "sepatu", "chew", "mengunyah"]] },
  { id: "or", title: "walk dan work", tip: "Walk memakai o terbuka. Work memakai lidah yang ditarik ke belakang.", pairs: [["walk", "berjalan", "work", "bekerja"], ["short", "pendek", "shirt", "kemeja"], ["board", "papan", "bird", "burung"], ["pull", "menarik", "pool", "kolam"], ["warm", "hangat", "worm", "cacing"]] }
];

if (typeof module !== "undefined") module.exports = { STORIES, SOUND_PAIRS };
