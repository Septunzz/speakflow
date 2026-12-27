/* Materi Speaking tahap 3 sampai 6: gambar, cerita, tebak kata, roleplay, jawaban panjang, kartu, masalah, debat, pidato, wawancara, TOEFL, dan tes lisan.
   Semua kalimat ditulis sendiri. Setelah mengubahnya jalankan: node uji/uji-bicara.js */
const SPEAKING_B = (() => {
  "use strict";
  const lines = (t) => t.trim().split("\n").map((x) => x.trim()).filter(Boolean);
  const cells = (t) => lines(t).map((x) => x.split("|").map((c) => c.trim()));
  const list = (t) => t.split(",").map((x) => x.trim()).filter(Boolean);
  /** "lost/lose, umbrella": tiap isi boleh punya beberapa kata yang sama-sama diterima. */
  const keys = (t) => list(t).map((x) => x.split("/").map((y) => y.trim()));

  // ---------- Tahap 3: gambar ----------
  /** ask: pertanyaan | arti | kata yang menandakan sudah terjawab */
  const scene = (id, title, art, words, ask, model) => ({ id, kind: "gambar", title, art, sec: 45, words: cells(words), ask: cells(ask).map(([en, id_, k]) => ({ en, id: id_, any: list(k) })), model: cells(model) });
  const SCENES = [
    scene("g-1", "Pagi di dapur", "dapur",
      `kitchen | dapur
       stove | kompor
       frying pan | wajan
       newspaper | koran
       school uniform | seragam sekolah
       breakfast | sarapan
       under the table | di bawah meja
       next to | di sebelah`,
      `Where are they? | Mereka ada di mana? | kitchen, home, house, dining room
       Who can you see? | Siapa saja yang kamu lihat? | mother, father, boy, son, woman, man, family, cat, parents, child, kid, mom, dad, people
       What are they doing? | Mereka sedang apa? | cooking, reading, eating, drinking, sitting, frying, having, breakfast, making
       What do you think will happen next? | Menurutmu, apa yang akan terjadi berikutnya? | will, going to, maybe, might, school, leave`,
      `In this picture, I can see a family in the kitchen. | Di gambar ini, aku melihat satu keluarga di dapur.
       It's half past six in the morning. | Sekarang jam setengah tujuh pagi.
       The mother is cooking at the stove. | Ibunya sedang memasak di kompor.
       The father is sitting at the table and reading a newspaper. | Ayahnya duduk di meja sambil membaca koran.
       Next to him, a boy in a school uniform is eating breakfast. | Di sebelahnya, seorang anak berseragam sedang sarapan.
       There is a cat under the table. Maybe it's hungry. | Ada kucing di bawah meja. Mungkin dia lapar.
       I think the boy will go to school after this, so everyone is busy. | Menurutku setelah ini anak itu berangkat sekolah, jadi semuanya sibuk.`),
    scene("g-2", "Minggu di taman", "taman",
      `park | taman
       bench | bangku
       kite | layang-layang
       badminton | bulu tangkis
       ice cream cart | gerobak es krim
       behind | di belakang
       in front of | di depan
       sunny | cerah`,
      `Where is this place? | Tempat apa ini? | park, garden, field, playground, outside
       What are the people doing? | Orang-orang itu sedang apa? | playing, reading, flying, selling, sitting, relaxing, enjoying
       What is the weather like? | Cuacanya bagaimana? | sunny, nice, warm, hot, clear, beautiful, sun, bright, good
       What do you think will happen next? | Menurutmu apa yang terjadi setelah ini? | will, going to, maybe, might, buy, ice cream`,
      `This picture shows a park on a sunny Sunday. | Gambar ini menunjukkan taman di hari Minggu yang cerah.
       A woman is sitting on a bench and reading a book. | Seorang perempuan duduk di bangku sambil membaca buku.
       Near the tree, a boy is flying a kite. | Di dekat pohon, seorang anak menerbangkan layang-layang.
       Two friends are playing badminton. | Dua orang teman sedang bermain bulu tangkis.
       On the right, a man is selling ice cream. | Di sebelah kanan, seorang lelaki berjualan es krim.
       The weather is warm, so everyone looks relaxed. | Cuacanya hangat, jadi semua kelihatan santai.
       I think the boy will buy some ice cream after this. | Menurutku setelah ini anak itu akan membeli es krim.`),
    scene("g-3", "Di pasar", "pasar",
      `market | pasar
       seller | penjual
       customer | pembeli
       vegetables | sayuran
       basket | keranjang
       sack | karung
       heavy | berat
       bargain | menawar`,
      `Where are they? | Mereka ada di mana? | market, stall
       What is the seller selling? | Penjual itu menjual apa? | vegetables, fruit, tomatoes, carrots, bananas, cabbage, food
       What is the customer doing? | Pembelinya sedang apa? | buying, pointing, asking, choosing, bargaining, holding, shopping, looking, picking
       What is the man on the right doing? | Lelaki di sebelah kanan sedang apa? | carrying, sack, bag, heavy, walking, lifting, bringing, rice`,
      `I can see a traditional market in this picture. | Aku melihat pasar tradisional di gambar ini.
       The seller is standing behind a table full of vegetables. | Penjualnya berdiri di belakang meja penuh sayuran.
       She sells tomatoes, carrots, and bananas. | Dia menjual tomat, wortel, dan pisang.
       A customer is pointing at the tomatoes and holding a basket. | Seorang pembeli menunjuk tomat sambil memegang keranjang.
       Maybe she is asking for a better price. | Mungkin dia sedang menawar harganya.
       On the right, a man is carrying a heavy sack on his shoulder. | Di sebelah kanan, seorang lelaki memanggul karung berat.
       It looks busy because people usually shop in the morning. | Kelihatan ramai karena orang biasanya belanja pagi hari.`),
    scene("g-4", "Kelas yang hujan", "kelas",
      `classroom | ruang kelas
       whiteboard | papan tulis
       raise a hand | mengangkat tangan
       take notes | mencatat
       fall asleep | tertidur
       desk | meja belajar
       outside | di luar
       at the back | di belakang`,
      `Where are they? | Mereka ada di mana? | classroom, class, school
       What is the teacher doing? | Gurunya sedang apa? | teaching, pointing, explaining, standing, writing, talking, lesson
       What are the students doing? | Para siswanya sedang apa? | raising, writing, sleeping, listening, notes, hand, studying, learning, asking
       What do you think will happen next? | Menurutmu, apa yang akan terjadi berikutnya? | will, going to, maybe, might, wake, answer`,
      `This is a classroom with one teacher and three students. | Ini ruang kelas dengan satu guru dan tiga siswa.
       The teacher is pointing at the whiteboard. | Gurunya menunjuk papan tulis.
       The first student is raising her hand. She wants to ask a question. | Siswa pertama mengangkat tangan. Dia mau bertanya.
       The second student is taking notes. | Siswa kedua sedang mencatat.
       The student at the back is sleeping on his desk. | Siswa di belakang tertidur di mejanya.
       It is raining outside, so the room is probably cold. | Di luar hujan, jadi ruangannya mungkin dingin.
       I think he is tired because he studied until midnight. | Menurutku dia capek karena belajar sampai tengah malam.
       Maybe the teacher will wake him up soon. | Mungkin sebentar lagi gurunya akan membangunkannya.`),
    scene("g-5", "Halte saat hujan", "halte",
      `bus stop | halte bus
       umbrella | payung
       puddle | genangan air
       cover his head | menutupi kepalanya
       get wet | kebasahan
       wait for | menunggu
       arrive | datang
       heavy rain | hujan deras`,
      `Where are the people waiting? | Orang-orang itu menunggu di mana? | bus stop, stop, station, shelter
       What is the weather like? | Cuacanya bagaimana? | rain, raining, rainy, wet, storm, bad
       What is the running man doing, and why? | Lelaki yang berlari itu sedang apa, dan kenapa? | running, cover, covering, head, bag, wet, late
       What do you think will happen next? | Menurutmu, apa yang akan terjadi berikutnya? | will, going to, maybe, might, get on, catch, miss`,
      `It's raining hard, and some people are waiting at a bus stop. | Hujan deras, dan beberapa orang menunggu di halte.
       A woman is holding a big umbrella. | Seorang perempuan memegang payung besar.
       An old man is sitting on the bench under the roof. | Seorang kakek duduk di bangku di bawah atap.
       Another man is running and covering his head with a bag. | Lelaki lain berlari sambil menutupi kepalanya dengan tas.
       He forgot his umbrella, so he is getting wet. | Dia lupa membawa payung, jadi dia kebasahan.
       The bus is coming from the left. | Busnya datang dari kiri.
       I think he will catch it, because it is moving slowly. | Menurutku dia akan sempat naik, karena busnya berjalan pelan.`),
    scene("g-6", "Pesawat terlambat", "bandara",
      `airport | bandara
       delayed | terlambat, ditunda
       suitcase | koper
       check the time | melihat jam
       stand in line | mengantre
       counter | loket
       through the window | lewat jendela
       annoyed | kesal`,
      `Where are they? | Mereka ada di mana? | airport, waiting room, terminal
       What does the screen say? | Apa tulisan di layarnya? | delayed, late, delay
       What are the people doing? | Orang-orang itu sedang apa? | waiting, standing, sitting, checking, looking, holding, line
       How do they feel, and what would you do? | Bagaimana perasaan mereka, dan apa yang akan kamu lakukan? | annoyed, tired, bored, angry, worried, would, sad, upset, unhappy, frustrated`,
      `This picture was taken at an airport. | Gambar ini diambil di bandara.
       The screen says that the flight is delayed. | Layarnya menunjukkan bahwa penerbangannya ditunda.
       A man is standing in line and checking the time. | Seorang lelaki berdiri di antrean sambil melihat jam.
       He looks annoyed because he has been waiting for hours. | Dia kelihatan kesal karena sudah menunggu berjam-jam.
       A little girl is sitting on a suitcase with her teddy bear. | Seorang anak perempuan duduk di atas koper dengan bonekanya.
       Through the window, I can see a plane. | Lewat jendela, aku melihat pesawat.
       If I were them, I would find a seat and read a book. | Kalau jadi mereka, aku akan mencari kursi dan membaca buku.`)
  ];

  // ---------- Tahap 3: cerita ----------
  /** ask: pertanyaan | arti | kata kunci jawaban | contoh jawaban. keys: empat kata bekal. points: isi pokok. view: pertanyaan pendapat | arti | contoh | arti. */
  const opinion = (row) => { const [q, id, m, mid] = cells(row)[0]; return { q: [q, id], model: [m, mid] }; };
  const tale = (id, title, voice, level, text, ask, words, points, view) => ({ id, kind: "cerita", title, voice, level, sec: 60, view: opinion(view), lines: cells(text), ask: cells(ask).map(([en, id_, k, a]) => ({ en, id: id_, any: list(k), answer: a })), keys: list(words), points: keys(points) });
  const TALES = [
    tale("c-1", "Payung yang Tertukar", "f", 1,
      `Last Monday, Rina left her black umbrella in a small cafe. | Senin lalu, payung hitam Rina ketinggalan di sebuah kafe kecil.
       An hour later, she went back and took a black umbrella from the door. | Sejam kemudian, dia kembali dan mengambil payung hitam dari dekat pintu.
       On the way home, it started to rain, so she opened it. | Di jalan pulang, hujan turun, jadi dia membukanya.
       Inside the umbrella, there was a small note with a phone number. | Di dalam payung itu ada catatan kecil dengan nomor telepon.
       It was not her umbrella! | Itu bukan payungnya!
       She called the number, and an old man answered. | Dia menelepon nomor itu, dan seorang kakek menjawab.
       He laughed and said, "I have yours, and it has a hole in it." | Kakek itu tertawa dan berkata, "Payungmu ada padaku, dan bolong."
       They met at the cafe and drank tea together. | Mereka bertemu di kafe itu dan minum teh bersama.`,
      `Where did Rina leave her umbrella? | Payung Rina ketinggalan di mana? | cafe, coffee shop | She left it in a small cafe.
       Why did she open the umbrella? | Kenapa dia membuka payungnya? | rain, raining | She opened it because it started to rain.
       What was inside the umbrella? | Apa yang ada di dalam payung itu? | note, number, paper, message | There was a note with a phone number.
       Who answered the phone? | Siapa yang menjawab telepon? | old man, man, grandfather, owner | An old man answered.
       What was wrong with her own umbrella? | Payung Rina sendiri kenapa? | hole, broken, torn, leak | It had a hole in it.
       What did they do in the end? | Akhirnya mereka melakukan apa? | tea, met, meet, drank | They met at the cafe and drank tea.`,
      "cafe, note, old man, tea", "umbrella, cafe, note/number, old man/man, tea/met/meet",
      "What would you do if you found a stranger's umbrella? | Apa yang akan kamu lakukan kalau menemukan payung orang lain? | I would take it back to the cafe, because the owner might come back for it. | Aku akan mengembalikannya ke kafe, karena pemiliknya mungkin kembali mencarinya."),
    tale("c-2", "Kelas yang Salah", "m", 1,
      `It was Dimas's first day at a language school. | Hari itu hari pertama Dimas di sekolah bahasa.
       He was late, so he ran into the first open classroom. | Dia terlambat, jadi dia berlari masuk ke kelas pertama yang terbuka.
       The teacher spoke very fast, and Dimas understood nothing. | Gurunya bicara cepat sekali, dan Dimas tidak paham apa-apa.
       He thought, "My English is terrible!" | Dia berpikir, "Bahasa Inggrisku parah!"
       After twenty minutes, he asked the girl next to him for help. | Setelah dua puluh menit, dia minta bantuan gadis di sebelahnya.
       She smiled and said, "This is a Japanese class." | Gadis itu tersenyum dan berkata, "Ini kelas bahasa Jepang."
       Everyone laughed, and the teacher gave him a candy. | Semua orang tertawa, dan gurunya memberinya permen.
       Now Dimas studies English in the morning and Japanese at night. | Sekarang Dimas belajar bahasa Inggris pagi hari dan bahasa Jepang malam hari.`,
      `Why did Dimas run? | Kenapa Dimas berlari? | late | He ran because he was late.
       How much did he understand? | Seberapa banyak yang dia pahami? | nothing, not understand, anything, zero, none | He understood nothing.
       When did he ask for help? | Kapan dia minta bantuan? | twenty, minutes | He asked after twenty minutes.
       Who helped him? | Siapa yang menolongnya? | girl, student, next to him, classmate, friend | The girl next to him helped him.
       What class was it? | Itu kelas apa? | Japanese | It was a Japanese class.
       What does he study now? | Sekarang dia belajar apa? | Japanese, both, two languages | He studies English and Japanese.`,
      "late, nothing, Japanese, candy", "late, first day/school/class/classroom, nothing/not understand/fast, girl/asked/ask, Japanese",
      "What would you do if you walked into the wrong class? | Apa yang akan kamu lakukan kalau salah masuk kelas? | I would say sorry and leave, because my own teacher would be waiting. | Aku akan minta maaf lalu keluar, karena guruku sendiri pasti menunggu."),
    tale("c-3", "Bubur Pak Hadi", "f", 1,
      `Mr. Hadi sells rice porridge near a college. | Pak Hadi berjualan bubur di dekat kampus.
       One morning, a student sat down, but he had no money. | Suatu pagi, seorang mahasiswa duduk, tetapi dia tidak punya uang.
       Mr. Hadi gave him a bowl and said, "Pay me when you can." | Pak Hadi memberinya semangkuk dan berkata, "Bayar kalau sudah bisa."
       The student came every day for a month. | Mahasiswa itu datang setiap hari selama sebulan.
       Then he disappeared, and Mr. Hadi forgot about him. | Lalu dia menghilang, dan Pak Hadi melupakannya.
       Five years later, a young man stopped at the cart. | Lima tahun kemudian, seorang pemuda berhenti di gerobaknya.
       He paid for thirty bowls and fixed the broken wheel. | Dia membayar tiga puluh mangkuk dan memperbaiki roda yang rusak.
       "I'm an engineer now," he said, "and I'm still hungry." | "Sekarang saya insinyur," katanya, "dan saya masih lapar."`,
      `What does Mr. Hadi sell? | Pak Hadi berjualan apa? | porridge, rice, food | He sells rice porridge.
       What was the student's problem? | Apa masalah mahasiswa itu? | no money, money, pay, poor | He had no money.
       How long did the student come to eat? | Berapa lama mahasiswa itu datang makan? | month, thirty | He came every day for a month.
       When did he come back? | Kapan dia kembali? | five years, five | He came back five years later.
       What did he fix? | Apa yang dia perbaiki? | wheel, cart | He fixed the broken wheel.
       What is the student's job now? | Apa pekerjaan mahasiswa itu sekarang? | engineer | He is an engineer now.`,
      "porridge, no money, five years, wheel", "porridge/food, student/young man, money/pay/paid, years, wheel/cart/engineer",
      "Would you give free food to a stranger? Why or why not? | Apakah kamu mau memberi makanan gratis kepada orang asing? Kenapa? | Yes, I would, because one bowl of rice can change someone's day. | Ya, mau, karena semangkuk nasi bisa mengubah hari seseorang."),
    tale("c-4", "Kucing di Kereta", "m", 2,
      `Sari was taking a train to Yogyakarta for a short holiday. | Sari naik kereta ke Yogyakarta untuk liburan singkat.
       Her bag felt heavier than usual, but she was too sleepy to check. | Tasnya terasa lebih berat dari biasanya, tetapi dia terlalu mengantuk untuk memeriksanya.
       In the middle of the trip, the bag moved. | Di tengah perjalanan, tas itu bergerak.
       The woman beside her screamed. | Perempuan di sebelahnya menjerit.
       Sari opened the bag and found her neighbor's orange cat. | Sari membuka tasnya dan menemukan kucing oranye milik tetangganya.
       It was sleeping on her sweater. | Kucing itu tidur di atas sweternya.
       The train staff gave the cat some fish and a paper ticket with its name. | Petugas kereta memberi kucing itu ikan dan tiket kertas bertuliskan namanya.
       When Sari got home, her neighbor asked, "Did Oyen enjoy the holiday?" | Waktu Sari pulang, tetangganya bertanya, "Oyen menikmati liburannya?"`,
      `Where was Sari going? | Sari pergi ke mana? | Yogyakarta, Jogja, holiday, Jogjakarta | She was going to Yogyakarta.
       Why didn't she check her bag? | Kenapa dia tidak memeriksa tasnya? | sleepy, tired, sleep | She was too sleepy.
       When did the bag move? | Kapan tas itu bergerak? | middle, trip, on the way | It moved in the middle of the trip.
       What was inside the bag? | Apa yang ada di dalam tas? | cat | Her neighbor's orange cat was inside.
       What did the train staff give the cat? | Petugas kereta memberi apa kepada kucing itu? | fish, ticket, food | They gave it some fish and a ticket.
       Who asked about the holiday? | Siapa yang bertanya soal liburannya? | neighbor, neighbour | Her neighbor asked about it.`,
      "bag, moved, orange cat, ticket", "train, bag, cat, fish/ticket, neighbor",
      "What would you do if you found a cat in your bag? | Apa yang akan kamu lakukan kalau ada kucing di tasmu? | I would call the owner first, because they must be worried. | Aku akan menelepon pemiliknya dulu, karena mereka pasti khawatir."),
    tale("c-5", "Malam Tanpa Listrik", "f", 2,
      `Last night, the electricity went out on our whole street. | Tadi malam, listrik di seluruh jalan kami padam.
       At first, everyone complained because there was no internet. | Awalnya semua orang mengeluh karena tidak ada internet.
       Then my father lit some candles and brought out his old guitar. | Lalu ayahku menyalakan lilin dan mengeluarkan gitar lamanya.
       Our neighbors heard the music and came to our yard with snacks. | Tetangga kami mendengar musiknya dan datang ke halaman membawa camilan.
       The children told ghost stories, and my grandmother sang an old song. | Anak-anak bercerita tentang hantu, dan nenekku menyanyikan lagu lama.
       Nobody looked at a phone for three hours. | Tidak ada yang melihat HP selama tiga jam.
       When the lights came back, everyone said, "Oh no." | Waktu lampunya menyala lagi, semua orang bilang, "Yah."
       So we turned them off again and kept singing. | Jadi kami mematikannya lagi dan terus bernyanyi.`,
      `What happened last night? | Apa yang terjadi tadi malam? | electricity, power, lights, dark, blackout | The electricity went out.
       Why did people complain at first? | Kenapa orang-orang awalnya mengeluh? | internet, wifi, wi-fi | There was no internet.
       What did the father bring out? | Ayahnya mengeluarkan apa? | guitar, candles | He brought out his old guitar.
       What did the neighbors bring? | Tetangganya membawa apa? | snacks, food | They brought snacks.
       Who sang an old song? | Siapa yang menyanyikan lagu lama? | grandmother, grandma | The grandmother sang an old song.
       What did they do when the lights came back? | Apa yang mereka lakukan waktu lampunya menyala lagi? | turned them off, turn off, singing, sing, sang | They turned them off and kept singing.`,
      "electricity, guitar, neighbors, singing", "electricity/power/lights, internet/phone, guitar/music, neighbor, sing/sang/song/off",
      "Could you live without your phone for one day? Why or why not? | Bisakah kamu hidup tanpa HP selama sehari? Kenapa? | I think I could, because I would have more time for my family. | Kurasa bisa, karena aku akan punya lebih banyak waktu untuk keluarga."),
    tale("c-6", "Burung Beo dan Pencuri", "m", 2,
      `My neighbor has a green parrot that can talk. | Tetanggaku punya burung beo hijau yang bisa bicara.
       Every morning, it shouts, "Good morning! You are late!" | Setiap pagi, dia berteriak, "Selamat pagi! Kamu terlambat!"
       One night, a thief entered the house through the kitchen window. | Suatu malam, seorang pencuri masuk ke rumah lewat jendela dapur.
       The house was dark and quiet. | Rumahnya gelap dan sepi.
       Suddenly, a loud voice said, "Good evening! I can see you!" | Tiba-tiba, ada suara keras berkata, "Selamat malam! Aku bisa melihatmu!"
       The thief dropped his bag and ran out of the house. | Pencuri itu menjatuhkan tasnya dan lari keluar rumah.
       In the bag, the police found three phones and his ID card. | Di dalam tas itu, polisi menemukan tiga HP dan KTP-nya.
       Now the whole village brings fruit for the parrot. | Sekarang seluruh desa membawakan buah untuk si beo.`,
      `What can the parrot do? | Burung beo itu bisa apa? | talk, speak, shout, say | It can talk.
       How did the thief get in? | Bagaimana pencurinya masuk? | window, kitchen | He entered through the kitchen window.
       What did the loud voice say? | Suara keras itu bilang apa? | see you, good evening | It said, "Good evening! I can see you!"
       What did the thief do when he heard the voice? | Apa yang dilakukan pencuri waktu mendengar suara itu? | dropped, drop, ran, run, escaped | He dropped his bag and ran out.
       What did the police find? | Polisi menemukan apa? | phones, ID card, ID, card, handphones, cellphones | They found three phones and his ID card.
       What do the villagers bring now? | Sekarang warga membawa apa? | fruit | They bring fruit for the parrot.`,
      "parrot, thief, voice, ID card", "parrot/bird, thief, voice/talk/said, ran/run/dropped, police/card/phone/fruit",
      "What would you do if you heard a strange voice at night? | Apa yang akan kamu lakukan kalau mendengar suara aneh malam-malam? | I would turn on all the lights, because thieves don't like bright places. | Aku akan menyalakan semua lampu, karena pencuri tidak suka tempat terang."),
    tale("c-7", "Dua Ikan Kecil", "f", 2,
      `A boy and his grandfather went fishing early in the morning. | Seorang anak dan kakeknya pergi memancing pagi-pagi sekali.
       After four hours, they had only two small fish. | Setelah empat jam, mereka cuma dapat dua ikan kecil.
       On the way home, they met a man with a full bucket. | Di jalan pulang, mereka bertemu orang dengan ember penuh.
       He said, "I can sell you some big ones, so nobody will laugh." | Orang itu berkata, "Kujual yang besar, supaya tidak ada yang menertawakan."
       The boy looked at his grandfather and shook his head. | Anak itu melihat kakeknya, lalu menggeleng.
       At home, his mother asked, "Only two?" | Di rumah, ibunya bertanya, "Cuma dua?"
       "Yes," he said, "but we also have four hours of stories." | "Ya," katanya, "tapi kami juga punya cerita empat jam."
       They talked until midnight, and the soup was delicious. | Mereka mengobrol sampai tengah malam, dan supnya enak sekali.`,
      `Who did the boy go fishing with? | Anak itu memancing dengan siapa? | grandfather, grandpa, granddad | He went with his grandfather.
       How long did they fish? | Berapa lama mereka memancing? | four hours, four | They fished for four hours.
       How many fish did they catch? | Berapa ikan yang mereka dapat? | two | They caught only two small fish.
       What did the man want to do? | Orang itu mau melakukan apa? | sell, buy, offer | He wanted to sell them some big fish.
       What did the boy bring home besides the fish? | Selain ikan, anak itu membawa pulang apa? | stories, story | He brought home four hours of stories.
       How was the soup? | Supnya bagaimana? | delicious, good, great, tasty, nice, yummy | It was delicious.`,
      "fishing, two, bucket, stories", "grandfather/grandpa, fish/fishing, two/small, sell/man/bucket, story/stories/talked",
      "Why do you think the boy said no to the man? | Menurutmu, kenapa anak itu menolak tawaran orang itu? | I think he said no because he wanted to be honest. | Menurutku dia menolak karena ingin jujur."),
    tale("c-8", "Surat dari Masa Lalu", "m", 3,
      `When Nina was twelve, her teacher gave the class a strange assignment. | Waktu Nina berumur dua belas, gurunya memberi kelas tugas yang aneh.
       They had to write a letter to themselves, ten years in the future. | Mereka harus menulis surat untuk diri sendiri sepuluh tahun ke depan.
       The teacher kept all the letters in a metal box. | Gurunya menyimpan semua surat itu di kotak besi.
       Nina forgot about it completely. | Nina benar-benar melupakannya.
       Ten years later, on a very bad day, she received an envelope. | Sepuluh tahun kemudian, di hari yang sangat buruk, dia menerima amplop.
       The letter said, "Are you still afraid of the dark? I hope you are brave now." | Suratnya berbunyi, "Kamu masih takut gelap? Semoga sekarang kamu berani."
       Nina read it three times and started to laugh. | Nina membacanya tiga kali, lalu mulai tertawa.
       The next morning, she called her teacher to say thank you. | Keesokan paginya, dia menelepon gurunya untuk berterima kasih.`,
      `How old was Nina when she wrote the letter? | Umur berapa Nina waktu menulis surat itu? | twelve | She was twelve.
       Who was the letter for? | Surat itu untuk siapa? | herself, themselves, future, Nina | It was for herself in the future.
       Where did the teacher keep the letters? | Gurunya menyimpan surat-surat itu di mana? | box | She kept them in a metal box.
       What was she afraid of when she was a child? | Waktu kecil, dia takut apa? | dark, darkness | She was afraid of the dark.
       How many times did she read it? | Berapa kali dia membacanya? | three | She read it three times.
       Why did she call her teacher? | Kenapa dia menelepon gurunya? | thank, thanks, grateful | She wanted to say thank you.`,
      "letter, ten years, bad day, teacher", "letter, teacher/class, years/future/later, bad day/envelope/received, laugh/thank/called",
      "What would you tell yourself ten years from now? | Apa yang ingin kamu sampaikan ke dirimu sepuluh tahun lagi? | I would tell myself to worry less, because most problems pass with time. | Aku akan bilang supaya jangan terlalu khawatir, karena kebanyakan masalah berlalu seiring waktu.")
  ];

  // ---------- Tahap 3: tebak kata ----------
  /** kata | arti | dua kata terlarang | petunjuk yang membantu | contoh penjelasan */
  const guess = (id, title, text) => ({ id, kind: "tebak", title, sec: 30, words: cells(text).map(([w, id_, ban, clues, model]) => ({ w: w.split(" / ")[0], alt: w.split(" / ").slice(1), id: id_, ban: list(ban), clues: list(clues), model })) });
  const TABOO = [
    guess("t-1", "Tebak kata: benda di rumah",
      `umbrella | payung | rain, wet | hand, hold, open, weather, carry, dry, sun, bag, protect, sky, cloudy, water | You hold it in your hand and open it in bad weather. It keeps you dry.
       pillow | bantal | bed, sleep | head, soft, night, neck, room, white, comfortable, bedroom, tired, rest, lie | It's something soft. You put your head on it at night.
       refrigerator / fridge | kulkas | cold, food | kitchen, milk, ice, vegetables, fresh, door, machine, electric, electricity, meat, eggs, drinks, keep, freeze | It's a big machine in the kitchen. It keeps milk and vegetables fresh.
       mirror | cermin | face, look | see, glass, wall, bathroom, hair, yourself, makeup, make up, comb, reflection | It's made of glass. You can see yourself in it when you comb your hair.
       broom | sapu | clean, floor | sweep, dust, stick, long, dirty, witch, hand, house, room, yard, trash | You hold the long stick and sweep the dust with it. A witch flies on it.
       key | kunci | door, open | lock, metal, small, house, car, pocket, lose, enter, room, motorbike | It's small and made of metal. You use it to lock your house.`),
    guess("t-2", "Tebak kata: tempat dan pekerjaan",
      `library | perpustakaan | book, read | borrow, quiet, students, study, shelf, building, novels, silent, campus | It's a quiet building. Students study there, and they can borrow things for a week.
       doctor | dokter | hospital, sick | medicine, white, health, patient, check, better, help, healthy, clinic, hurt, pain, nurse | This person wears a white coat, checks your health, and gives you medicine.
       airport | bandara | plane, fly | ticket, passport, travel, suitcase, wait, country, trip, flight, bags, abroad | You go there with a suitcase and a passport when you travel to another country.
       farmer | petani | rice, plant | field, vegetables, grow, animals, cow, village, morning, work, fruit, harvest | This person works in the field and grows vegetables in the village.
       beach | pantai | sand, sea | swim, wave, sun, holiday, water, hot, vacation, island, walk | People go there on holiday to swim and enjoy the sun.
       teacher | guru | school, student | class, learn, lesson, explain, homework, board, job, classroom | This person stands in front of a class, explains the lesson, and gives homework.`),
    guess("t-3", "Tebak kata: lebih sulit",
      `birthday | ulang tahun | cake, year | party, born, candles, gift, present, friends, sing, special, day, age, old, celebrate | It's the day you were born. People have a party and give you a gift.
       photo | foto | camera, picture | phone, smile, memory, wall, remember, selfie, take, instagram, post, album, frame, image | You take it with your phone. People smile, and it helps you remember the moment.
       dream | mimpi | sleep, night | mind, bed, story, wake, real, strange, eyes, close, nightmare, happen | It's a strange story in your mind when your eyes are closed. It isn't real.
       money | uang | buy, rich | wallet, bank, pay, work, paper, coin, save, market, shop, earn, salary, price, need | You keep it in your wallet or in a bank. People work to get it.
       friend | teman | like, best | person, together, help, talk, trust, laugh, secret, play, share, meet | It's a person you trust. You laugh together and tell your secrets.
       weekend | akhir pekan | saturday, sunday | holiday, relax, two days, rest, sleep, free, family, days, work, home, play | It's two days when most people are free. They relax with their family.`)
  ];

  // ---------- Tahap 4: roleplay ----------
  /** turns: ucapan lawan main | arti | contoh jawaban ; contoh lain. Baris pertama adalah pembukanya. */
  const mission = (id, title, who, goal, tasks, ph, turns, scene_) => {
    const t = cells(turns);
    return {
      id, kind: "misi", title, who, goal, need: 3, tasks: lines(tasks), ph: cells(ph), open: t[0].slice(0, 2), q: t.slice(1).map((x) => x.slice(0, 2)), hints: t.map((x) => x[2].split(";").map((y) => y.trim())),
      alex: ["Good question. Let me check that for you.", "Pertanyaan bagus. Saya cek dulu ya."],
      scene: `Role-play. You are now playing this person: ${who[0]}. ${scene_} Stay in this role for the whole conversation. Ask one short question at a time and wait for the answer.`
    };
  };
  const MISSIONS = [
    mission("m-1", "Memesan di kafe", ["the cashier at a small cafe", "kasir kafe"], "Pesan makanan dan minuman sampai selesai membayar.",
      `Pesan satu minuman dan satu makanan
       Minta satu hal diubah, misalnya tanpa gula
       Tanyakan total harganya, lalu bayar`,
      `Can I get ... | Boleh pesan ...
       without ... | tanpa ...
       What do you recommend | Rekomendasinya apa
       How much is it | Semuanya berapa
       Can I pay by card | Bisa bayar pakai kartu
       That's all | Itu saja`,
      `Hi there! Welcome to Sunny Cafe. What can I get for you today? | Hai! Selamat datang di Sunny Cafe. Mau pesan apa hari ini? | Hi! Can I get an iced coffee, please? ; What do you recommend?
       Sure. Would you like it small or large? | Boleh. Mau ukuran kecil atau besar? | Large, please. ; A small one, without sugar, please.
       Got it. Would you like something to eat as well? | Siap. Mau sekalian makan? | Yes, can I get a cheese sandwich? ; Yes, please. What do you recommend?
       Good choice. Is that for here or to go? | Pilihan bagus. Makan di sini atau dibawa pulang? | For here, please. ; To go, please. That's all.
       All right. Anything else before I ring you up? | Oke. Ada lagi sebelum saya hitung? | That's all. How much is it? ; No, thanks. Can I pay by card?
       That's fifty thousand in total. How would you like to pay? | Totalnya lima puluh ribu. Mau bayar pakai apa? | Can I pay by card? ; Here you are. Keep the change.`,
      "The cafe sells coffee, tea, juice, sandwiches, and cakes. The total is fifty thousand rupiah."),
    mission("m-2", "Check-in di hotel", ["the receptionist at a hotel", "resepsionis hotel"], "Masuk hotel dan tanyakan yang kamu butuhkan.",
      `Sebutkan pesananmu dan berapa malam
       Tanyakan sarapan atau wifi
       Tanyakan jam check-out`,
      `I have a reservation | Saya sudah pesan
       under the name ... | atas nama ...
       Is breakfast included | Sudah termasuk sarapan
       What time is ... | Jam berapa ...
       Could I have ... | Boleh saya minta ...
       Thank you for your help | Terima kasih bantuannya`,
      `Good afternoon, and welcome to Green Hotel. How can I help you? | Selamat siang, selamat datang di Green Hotel. Ada yang bisa saya bantu? | Good afternoon. I have a reservation. ; Hi, I'd like to check in, please.
       Of course. What name is it under? | Tentu. Atas nama siapa? | It's under the name {name}. ; My name is {name}.
       Thank you. How many nights will you stay? | Terima kasih. Menginap berapa malam? | Two nights. Is breakfast included? ; I'll stay for three nights.
       I see. May I have your ID card or passport, please? | Baik. Boleh pinjam KTP atau paspornya? | Sure, here you are. ; Here is my passport.
       Your room is on the third floor. Do you have any questions? | Kamarnya di lantai tiga. Ada pertanyaan? | Yes. What time is breakfast? ; What time is check-out?
       It's at noon. Would you like some help with your bags? | Jam dua belas siang. Mau dibantu membawa tasnya? | Yes, please. Thank you for your help. ; No, thanks. Could I have an extra towel?`,
      "Breakfast is included, from six to ten. The wifi password is green123. Check-out is at noon."),
    mission("m-3", "Imigrasi di bandara", ["an immigration officer at an airport in Singapore", "petugas imigrasi"], "Jawab pertanyaan petugas dengan singkat dan jelas.",
      `Sebutkan tujuan kedatanganmu
       Sebutkan berapa lama dan menginap di mana
       Tunjukkan bahwa kamu punya tiket pulang`,
      `I'm here for ... | Saya di sini untuk ...
       I'll be staying ... | Saya akan menginap ...
       for ... days | selama ... hari
       Here is my ... | Ini ... saya
       I have a return ticket | Saya punya tiket pulang
       I'm traveling with ... | Saya bepergian dengan ...`,
      `Good morning. Passport, please. What is the purpose of your visit? | Selamat pagi. Tolong paspornya. Apa tujuan kunjungannya? | Good morning. I'm here for a holiday. ; Here is my passport. I'm here for a short course.
       How long will you be staying? | Berapa lama tinggalnya? | I'll be staying for five days. ; For one week.
       Where will you be staying? | Menginap di mana? | I'll be staying at a hotel in Chinatown. ; I'm staying with my cousin.
       Are you traveling alone? | Bepergian sendiri? | Yes, I am. ; No, I'm traveling with two friends.
       What do you do in Indonesia? | Apa pekerjaannya di Indonesia? | I'm a student. ; I work at a small company.
       Do you have a return ticket? | Punya tiket pulang? | Yes, I have a return ticket. Here it is. ; Yes, for next Sunday.`,
      "You are serious but polite. Ask about the purpose, the length of stay, the address, the job, and the return ticket. At the end, stamp the passport and say: Enjoy your stay."),
    mission("m-4", "Di apotek", ["a pharmacist", "apoteker"], "Jelaskan sakitmu dan pahami cara minum obatnya.",
      `Jelaskan gejalanya dan sejak kapan
       Sebutkan alergi atau obat yang sedang diminum
       Tanyakan cara minum obatnya`,
      `I have a ... | Saya sakit ...
       since ... | sejak ...
       I'm allergic to ... | Saya alergi ...
       How often should I take it | Berapa kali diminum
       before or after meals | sebelum atau sesudah makan
       Do you have anything for ... | Ada obat untuk ...`,
      `Hello. You don't look well. What seems to be the problem? | Halo. Kelihatannya kurang sehat. Keluhannya apa? | I have a sore throat and a fever. ; Do you have anything for a headache?
       I'm sorry to hear that. How long have you had it? | Semoga lekas sembuh. Sudah berapa lama? | Since yesterday. ; For three days.
       Are you allergic to any medicine? | Ada alergi obat? | Yes, I'm allergic to penicillin. ; No, I don't think so.
       All right. Are you taking anything else right now? | Baik. Sedang minum obat lain? | No, only vitamins. ; Not at the moment.
       This one should help. It might make you sleepy. | Yang ini bisa membantu. Mungkin bikin mengantuk. | How often should I take it? ; Should I take it before or after meals?
       Take one tablet three times a day, after meals. Do you need anything else? | Minum satu tablet tiga kali sehari, sesudah makan. Ada lagi? | No, that's all. How much is it? ; Thank you. I'll take this one.`,
      "You sell simple medicine for a cold, headache, fever, and cough. Always ask how long and about allergies. If it sounds serious, advise the person to see a doctor."),
    mission("m-5", "Barang yang rusak", ["the customer service staff at an electronics shop", "petugas layanan pelanggan"], "Kembalikan barang rusak tanpa marah-marah.",
      `Jelaskan barang apa dan rusaknya di mana
       Sebutkan kapan kamu membelinya
       Minta ganti barang atau uang kembali`,
      `I bought this ... | Saya beli ini ...
       It doesn't work | Barangnya nggak berfungsi
       There's a problem with ... | Ada masalah dengan ...
       Here is my receipt | Ini notanya
       I'd like a refund | Saya mau uangnya kembali
       Could you replace it | Bisa diganti`,
      `Good morning. How can I help you today? | Selamat pagi. Ada yang bisa saya bantu? | Hi. I bought this fan here, but it doesn't work. ; Good morning. There's a problem with this phone.
       I'm sorry about that. What exactly is wrong with it? | Mohon maaf. Rusaknya bagaimana? | It makes a loud noise and then stops. ; It doesn't turn on at all.
       I see. When did you buy it? | Baik. Belinya kapan? | I bought this three days ago. ; Last Saturday.
       Do you have the receipt with you? | Notanya dibawa? | Yes, here is my receipt. ; I lost it, but I paid by card.
       Thank you. We can repair it, but it will take two weeks. | Terima kasih. Bisa kami perbaiki, tapi butuh dua minggu. | That's too long. Could you replace it? ; I'm sorry, but I need it now. I'd like a refund.
       I understand. Let me see what I can do. Would you like a new one or your money back? | Saya paham. Saya usahakan. Mau barang baru atau uang kembali? | A new one, please. ; I'd like a refund, please.`,
      "First offer to repair the item in two weeks. If the customer politely refuses, offer a new one or a refund."),
    mission("m-6", "Rapat kantor", ["the team leader in a small meeting", "ketua tim"], "Sampaikan perkembangan tugas, satu masalah, dan satu usul.",
      `Laporkan apa yang sudah selesai
       Sebutkan satu masalah
       Usulkan jalan keluarnya`,
      `I've finished ... | Saya sudah menyelesaikan ...
       I'm working on ... | Saya sedang mengerjakan ...
       The problem is ... | Masalahnya ...
       I suggest ... | Saya usul ...
       by Friday | paling lambat Jumat
       Could I add something | Boleh saya tambahkan`,
      `Good morning, everyone. Let's start with you. How is your part of the project going? | Selamat pagi semuanya. Mulai dari kamu. Bagaimana bagianmu? | Good morning. I've finished the first design. ; It's going well. I'm working on the report.
       Good. What are you working on this week? | Bagus. Minggu ini mengerjakan apa? | I'm working on the presentation. ; This week, I'm testing the app.
       Is anything slowing you down? | Ada yang menghambat? | Yes. The problem is the budget. ; The problem is that we don't have enough people.
       I see. What do you suggest? | Oh begitu. Apa usulmu? | I suggest asking for one more week. ; I suggest working with another team.
       That could work. When can you finish it? | Boleh juga. Kapan bisa selesai? | I can finish it by Friday. ; By the end of this month.
       Great. Does anyone want to add something? | Bagus. Ada yang mau menambahkan? | Could I add something about the schedule? ; No, that's everything from me.`,
      "The team is preparing a small product launch next month. You are friendly and want clear answers with dates."),
    mission("m-7", "Naik taksi", ["a friendly taxi driver", "sopir taksi"], "Sampai ke tujuan sambil mengobrol ringan.",
      `Sebutkan tujuanmu dan minta lewat jalan tertentu
       Tanyakan berapa lama perjalanannya
       Minta berhenti di tempat yang tepat, lalu bayar`,
      `Could you take me to ... | Bisa antar saya ke ...
       How long does it take | Berapa lama
       I'm in a hurry | Saya buru-buru
       Turn left ... | Belok kiri ...
       You can stop here | Berhenti di sini saja
       Keep the change | Ambil saja kembaliannya`,
      `Hello! Hop in. Where are you going today? | Halo! Silakan masuk. Mau ke mana hari ini? | Could you take me to the train station, please? ; To the museum, please.
       No problem. Are you in a hurry? | Siap. Buru-buru? | Yes, I'm in a hurry. How long does it take? ; Not really. I have plenty of time.
       It takes about twenty minutes. Is this your first time here? | Sekitar dua puluh menit. Baru pertama ke sini? | Yes, it's my first time. ; No, I came here last year.
       Nice! What do you think of our city? | Asyik! Gimana menurutmu kota kami? | It's beautiful, but the traffic is crazy. ; I love the food here.
       Ha, I agree. Okay, we're almost there. Where should I stop? | Ha, setuju. Oke, hampir sampai. Berhenti di mana? | You can stop here, please. ; Turn left, then stop near the gate.
       Here we are. That's thirty thousand, please. | Sudah sampai. Tiga puluh ribu. | Here you are. Keep the change. ; Thank you. Have a good day!`,
      "The trip takes about twenty minutes and costs thirty thousand rupiah. You love small talk about food and the city."),
    mission("m-8", "Mencari kos", ["the owner of a boarding house", "pemilik kos"], "Tanyakan kamar, tawar harganya, lalu putuskan.",
      `Tanyakan harga dan apa saja yang termasuk
       Tanyakan satu aturan kos
       Tawar harganya, lalu putuskan`,
      `I'm looking for ... | Saya mencari ...
       How much is ... | Berapa harga ...
       Does it include ... | Sudah termasuk ...
       Am I allowed to ... | Boleh nggak saya ...
       Is there any discount | Ada potongan harga
       I'll take it | Saya ambil`,
      `Good afternoon! Are you here about the room? | Selamat siang! Mau lihat kamar? | Yes. I'm looking for a room for one month. ; Hi! I'm looking for a quiet room.
       Come in, please. It has a bed, a desk, and a fan. What do you think? | Silakan masuk. Ada kasur, meja, dan kipas. Bagaimana? | It looks nice. How much is it? ; It's a bit small, but I like it.
       It's six hundred thousand a month. | Enam ratus ribu sebulan. | Does it include electricity? ; Is there any discount for two months?
       Water and wifi are included, but electricity is not. Do you cook? | Air dan wifi termasuk, listrik tidak. Kamu masak? | Sometimes. Am I allowed to use the kitchen? ; No, I usually eat out.
       You can use the kitchen until nine. Any other questions? | Dapur boleh dipakai sampai jam sembilan. Ada pertanyaan lain? | Am I allowed to have guests? ; What time does the gate close?
       The gate closes at ten. So, would you like to take the room? | Gerbang tutup jam sepuluh. Jadi, mau ambil kamarnya? | Yes, I'll take it. ; Let me think about it. I'll call you tomorrow.`,
      "The room costs six hundred thousand a month. You can go down to five hundred and fifty thousand for two months. The gate closes at ten.")
  ];

  // ---------- Tahap 5: jawaban panjang ----------
  /** pertanyaan | arti | kata topik ; tiga baris berikutnya: jawaban, alasan, contoh */
  const are = (id, title, text) => {
    const c = cells(text), items = [];
    for (let i = 0; i < c.length; i += 4) items.push({ q: c[i].slice(0, 2), topic: list(c[i][2]), model: c.slice(i + 1, i + 4) });
    return { id, kind: "are", title, sec: 45, items };
  };
  const ARE = [
    are("j-1", "Jawab, alasan, contoh: ringan",
      `Do you prefer coffee or tea? | Kamu lebih suka kopi atau teh? | coffee, tea, drink
       I prefer tea, especially in the morning. | Aku lebih suka teh, apalagi pagi hari.
       The main reason is that coffee makes my heart beat too fast. | Alasan utamanya, kopi membuat jantungku berdebar terlalu cepat.
       For example, last week I drank one cup and I couldn't sleep until two. | Contohnya, minggu lalu aku minum secangkir dan tidak bisa tidur sampai jam dua.
       What is your favorite day of the week? | Hari apa yang paling kamu suka? | day, friday, saturday, sunday, monday, tuesday, wednesday, thursday, weekend
       My favorite day is Saturday. | Hari favoritku Sabtu.
       I like it because I don't have to wake up early. | Aku suka karena tidak harus bangun pagi.
       For instance, last Saturday I read a whole book in bed. | Contohnya, Sabtu lalu aku membaca satu buku sampai habis di kasur.
       Would you rather live in a small town or a big city? | Kamu lebih suka tinggal di kota kecil atau kota besar? | town, city, village, live
       I would rather live in a small town. | Aku lebih suka tinggal di kota kecil.
       It's quieter there because there is less traffic. | Di sana lebih tenang karena lalu lintasnya lebih sepi.
       When I was in Jakarta, for example, I spent three hours on the road every day. | Waktu di Jakarta, misalnya, aku menghabiskan tiga jam di jalan setiap hari.
       Is it better to eat at home or eat out? | Lebih baik makan di rumah atau di luar? | eat, home, food, cook, restaurant
       In my opinion, it's better to eat at home. | Menurutku, lebih baik makan di rumah.
       It's cheaper and healthier because you choose the ingredients yourself. | Lebih murah dan sehat karena kamu memilih bahannya sendiri.
       For example, my mother can feed five people with fifty thousand rupiah. | Contohnya, ibuku bisa memberi makan lima orang dengan lima puluh ribu rupiah.`),
    are("j-2", "Jawab, alasan, contoh: pendapat",
      `Should students use their phones in class? | Bolehkah siswa memakai HP di kelas? | phone, class, student
       I think students can use phones, but only for learning. | Menurutku siswa boleh memakai HP, tetapi hanya untuk belajar.
       The reason is that a phone is also a dictionary and a library. | Alasannya, HP juga kamus dan perpustakaan.
       For example, in my class we use it to check new words. | Contohnya, di kelasku kami memakainya untuk mengecek kata baru.
       Is it better to study alone or in a group? | Lebih baik belajar sendiri atau berkelompok? | study, alone, group, friends, learn
       I prefer studying in a group. | Aku lebih suka belajar berkelompok.
       I learn faster because my friends explain things in a simple way. | Aku belajar lebih cepat karena temanku menjelaskan dengan sederhana.
       Last month, for instance, a friend helped me pass my math test. | Bulan lalu, misalnya, seorang teman membantuku lulus ujian matematika.
       Should people save money or enjoy it now? | Lebih baik menabung atau menikmati uang sekarang? | money, save, enjoy, spend
       I believe people should save first and enjoy later. | Aku yakin orang sebaiknya menabung dulu, baru menikmati.
       That's because emergencies can happen at any time. | Itu karena keadaan darurat bisa terjadi kapan saja.
       For example, last year our roof broke, and my father's savings fixed it. | Contohnya, tahun lalu atap kami rusak, dan tabungan ayahku memperbaikinya.
       Is social media good for teenagers? | Apakah media sosial baik untuk remaja? | social media, teenagers, internet, online, media
       I think social media is good if teenagers use it wisely. | Menurutku media sosial baik kalau dipakai dengan bijak.
       It can be useful because they can learn and sell things there. | Bisa berguna karena mereka bisa belajar dan berjualan di sana.
       For instance, my cousin sells her drawings online and pays for school with it. | Contohnya, sepupuku menjual gambarnya secara online dan membayar sekolah dari situ.`),
    are("j-3", "Jawab, alasan, contoh: lebih dalam",
      `What makes a good teacher? | Apa yang membuat seorang guru itu baik? | teacher, teach, students, learn, class
       A good teacher is patient and explains things clearly. | Guru yang baik itu sabar dan menjelaskan dengan jelas.
       This matters because students are often afraid to ask. | Ini penting karena siswa sering takut bertanya.
       When I was in high school, for example, my teacher repeated one lesson four times for me. | Waktu SMA, misalnya, guruku mengulang satu pelajaran empat kali untukku.
       Is failure important for success? | Apakah kegagalan penting untuk sukses? | fail, failure, success, mistake, try, learn
       Yes, I think failure is an important teacher. | Ya, menurutku kegagalan itu guru yang penting.
       We remember it longer because it hurts. | Kita mengingatnya lebih lama karena rasanya sakit.
       For example, I failed my first speaking test, so I practiced every day after that. | Contohnya, aku gagal tes speaking pertamaku, jadi setelah itu aku latihan setiap hari.
       Should everyone go to university? | Apakah semua orang harus kuliah? | university, college, study, job, degree, school
       In my view, not everyone needs to go to university. | Menurutku, tidak semua orang perlu kuliah.
       That's because some jobs need skills more than a degree. | Itu karena sebagian pekerjaan lebih butuh keterampilan daripada ijazah.
       My uncle, for example, never went to college, but he has a successful repair shop. | Pamanku, misalnya, tidak pernah kuliah, tetapi punya bengkel yang sukses.
       Does technology make people lonely? | Apakah teknologi membuat orang kesepian? | technology, phone, lonely, people, internet, alone
       I think technology can make people lonely if they use it too much. | Menurutku teknologi bisa membuat orang kesepian kalau dipakai berlebihan.
       It happens because we look at the screen and not at each other. | Itu terjadi karena kita melihat layar, bukan saling melihat.
       Last week, for instance, I had dinner with four friends, and nobody talked for ten minutes. | Minggu lalu, misalnya, aku makan malam dengan empat teman, dan tidak ada yang bicara selama sepuluh menit.`)
  ];

  // ---------- Tahap 5: kartu bicara ----------
  /** topik | arti | kata topik | tiga pancingan | awal kalimat */
  const cards = (kind, text) => cells(text).map(([en, id_, topic, help, start], i) => ({ id: `${kind}-${i + 1}`, kind, t: [en, id_], topic: list(topic), help: help.split(";").map((x) => x.trim()), start }));
  const CARDS = [
    ...cards("tanya",
      `Describe one person in your family. | Ceritakan satu anggota keluargamu. | family, mother, father, brother, sister, grandmother, grandfather, uncle, aunt, he, she, parents, cousin, husband, wife, son, daughter, grandma, grandpa | siapa dan seperti apa; yang sering dia lakukan; kenapa kamu memilih dia | I'd like to talk about my ...
       What food could you eat every day? | Makanan apa yang bisa kamu makan setiap hari? | food, eat, rice, noodles, chicken, delicious, taste | nama makanannya; rasanya dan cara membuatnya; di mana kamu memakannya | I could eat ... every day because ...
       Talk about an animal you like or are afraid of. | Bicarakan hewan yang kamu suka atau kamu takuti. | animal, cat, dog, bird, snake, pet, fish, lizard, spider | hewan apa; pengalamanmu dengannya; apa yang kamu rasakan | One animal that I really ... is ...
       How do you stay healthy? | Bagaimana caramu menjaga kesehatan? | healthy, health, exercise, eat, sleep, run, sport, water | makanan; olahraga; kebiasaan yang mau diubah | To stay healthy, I usually ...
       What was the most useful lesson you learned at school? | Pelajaran paling berguna apa yang kamu dapat di sekolah? | school, teacher, lesson, learn, study, class | pelajaran atau kejadian apa; siapa yang mengajarkan; gunanya sekarang | The most useful lesson I learned was ...
       How do you use social media? | Bagaimana kamu memakai media sosial? | social media, instagram, whatsapp, youtube, tiktok, phone, online, media, facebook, telegram, twitter, app, video, message | aplikasi yang dipakai; berapa lama sehari; baik atau buruknya | I use ... almost every day.
       What makes a good friend? | Teman yang baik itu seperti apa? | friend, friendship, trust, help | sifatnya; satu contoh temanmu; yang harus dihindari | For me, a good friend is someone who ...
       Describe your hometown to a foreigner. | Gambarkan kampung halamanmu untuk orang asing. | hometown, town, city, village, live, place | letaknya; yang terkenal di sana; kapan sebaiknya datang | My hometown is ...
       What do you do when you feel stressed? | Apa yang kamu lakukan saat stres? | stress, stressed, relax, feel, music, sleep, walk | penyebab stresmu; cara mengatasinya; apakah berhasil | When I feel stressed, I ...
       Talk about something you want to buy. | Bicarakan barang yang ingin kamu beli. | buy, money, price, expensive, save, phone, laptop, motorbike, shop | barang apa; kenapa butuh; kapan bisa membelinya | If I have enough money, I want to buy ...
       What is your dream job? | Apa pekerjaan impianmu? | job, work, dream, company, office, business | pekerjaannya; kenapa cocok untukmu; langkahmu sekarang | My dream job is ...
       Describe a place that makes you calm. | Gambarkan tempat yang membuatmu tenang. | place, calm, quiet, peaceful, beach, mosque, room, park, mountain, home | di mana; apa yang kamu lihat dan dengar; kapan terakhir ke sana | There is a place where I always feel calm.
       What technology can you not live without? | Teknologi apa yang tidak bisa kamu tinggalkan? | technology, phone, internet, laptop, computer, machine, app, live without, motorbike, motorcycle, electricity, camera, fan | apa bendanya; dipakai untuk apa; bagaimana kalau rusak | I can't live without my ...
       How do people celebrate a holiday in your town? | Bagaimana orang di kotamu merayakan hari raya? | holiday, celebrate, eid, family, food, visit, christmas, festival, prayer | hari raya apa; makanan dan kegiatannya; bagian yang paling kamu suka | In my town, people celebrate ...
       What do you usually do on a rainy day? | Biasanya kamu melakukan apa saat hujan? | rain, rainy, home, sleep, umbrella, wet | kegiatanmu; makanan atau minuman yang cocok; suka atau tidak | On a rainy day, I usually ...
       What advice would you give to your younger self? | Saran apa yang akan kamu berikan ke dirimu yang lebih muda? | advice, younger, tell, myself, should, study, learn | umur berapa; sarannya apa; kenapa penting | I would tell my younger self to ...`),
    ...cards("cerita",
      `Once upon a time, there was a boy who could talk to animals. | Pada suatu hari, ada anak lelaki yang bisa bicara dengan hewan. | boy, animal, talk, cat, dog, bird | hewan pertama yang dia ajak bicara; masalah yang muncul; akhirnya | Once upon a time, there was a boy who could talk to animals. One day, ...
       Once upon a time, a phone fell from the sky. | Pada suatu hari, ada telepon jatuh dari langit. | phone, sky, call, message, found | siapa yang menemukannya; pesan apa yang muncul; apa yang terjadi | Once upon a time, a phone fell from the sky. A girl found it and ...
       Tell a story about a day when everything went wrong. | Ceritakan hari ketika semuanya berantakan. | day, wrong, late, lost, forgot, broke, bad | kejadian pertama; lalu apa lagi; bagaimana akhirnya | It started when I woke up late.
       Tell a story about a lost wallet. | Ceritakan kisah dompet yang hilang. | wallet, lost, money, found | hilang di mana; siapa yang menemukannya; pelajarannya | Last month, a man lost his wallet ...
       Tell a story about the kindest person you have met. | Ceritakan orang paling baik yang pernah kamu temui. | kind, kindest, help, helped, person, gave | di mana bertemu; apa yang dia lakukan; kenapa kamu ingat | The kindest person I have ever met is ...
       Once upon a time, a village had no water. | Pada suatu hari, sebuah desa kehabisan air. | village, water, river, dry, well | kenapa airnya habis; siapa yang mencari jalan keluar; akhirnya | Once upon a time, a village had no water. An old woman ...
       Tell a story about your first day at a new place. | Ceritakan hari pertamamu di tempat baru. | first, day, new, place, school, met | tempatnya di mana; perasaanmu; siapa yang kamu temui | I still remember my first day at ...
       Once upon a time, a chair wanted to travel. | Pada suatu hari, ada kursi yang ingin jalan-jalan. | chair, travel, went, wanted | ke mana dia pergi; siapa yang dia temui; apakah dia pulang | Once upon a time, a chair wanted to travel. One night, ...
       Tell a story about a trip you will never forget. | Ceritakan perjalanan yang tidak akan kamu lupakan. | trip, went, travel, beach, mountain, bus, train, holiday | ke mana dan dengan siapa; kejadian paling seru; kenapa tidak terlupakan | The trip I will never forget was ...
       Tell a story about a mistake that taught you something. | Ceritakan kesalahan yang memberimu pelajaran. | mistake, learned, wrong, learn, sorry | kesalahannya apa; akibatnya; pelajarannya | A few years ago, I made a big mistake.
       Once upon a time, all the clocks stopped. | Pada suatu hari, semua jam berhenti. | clock, time, stopped, stop | apa yang orang lakukan; siapa yang memperbaikinya; akhirnya | Once upon a time, all the clocks in the city stopped.
       Tell a story about an embarrassing moment. | Ceritakan kejadian yang membuatmu malu. | embarrassed, embarrassing, laughed, laugh, everyone, people, wrong, fell, forgot | di mana dan siapa yang melihat; apa yang terjadi; apa yang kamu lakukan sesudahnya | My most embarrassing moment was when ...
       Tell a story about a gift you gave or received. | Ceritakan hadiah yang kamu beri atau terima. | gift, gave, received, birthday, present | hadiahnya apa; dari atau untuk siapa; reaksinya | The best gift I have ever received was ...
       Once upon a time, a shy girl had to sing in public. | Pada suatu hari, gadis pemalu harus menyanyi di depan umum. | girl, sing, shy, song, sang, people | kenapa harus menyanyi; apa yang dia takutkan; akhirnya | Once upon a time, a shy girl had to sing in public.
       Tell a story about a time you helped someone. | Ceritakan saat kamu menolong orang. | help, helped, someone, person | siapa yang kamu tolong; apa masalahnya; perasaanmu sesudahnya | One day, I helped ...
       Once upon a time, a robot came to school. | Pada suatu hari, ada robot masuk sekolah. | robot, school, teacher, students, class | kenapa dia datang; apa yang dia pelajari; masalah yang dia buat | Once upon a time, a robot came to my school.`),
    ...cards("andai",
      `What if you could speak every language in the world? | Bagaimana kalau kamu bisa semua bahasa di dunia? | language, speak, country, world, talk | negara pertama yang dikunjungi; pekerjaanmu; siapa yang kamu bantu | If I could speak every language, I would ...
       What if there were no internet for a year? | Bagaimana kalau setahun tidak ada internet? | internet, phone, year, online, people | yang paling sulit; yang justru membaik; yang kamu lakukan | If there were no internet for a year, I would ...
       What if you won one billion rupiah? | Bagaimana kalau kamu menang satu miliar rupiah? | money, billion, buy, give, save, won, win | yang pertama kamu lakukan; untuk keluarga; untuk orang lain | If I won one billion rupiah, first I would ...
       What if you could travel back in time? | Bagaimana kalau kamu bisa kembali ke masa lalu? | time, past, go back, year, travel | ke tahun berapa; siapa yang kamu temui; apa yang kamu ubah | If I could travel back in time, I would go to ...
       What if animals could talk? | Bagaimana kalau hewan bisa bicara? | animal, talk, cat, dog, cow, chicken, say | hewan apa yang paling cerewet; apa keluhannya; dunia jadi seperti apa | If animals could talk, I think ...
       What if you were the president for one day? | Bagaimana kalau kamu jadi presiden sehari? | president, country, people, law, school, hospital, change | aturan pertama; siapa yang kamu bantu; yang kamu larang | If I were the president for one day, I would ...
       What if people didn't need to sleep? | Bagaimana kalau manusia tidak perlu tidur? | sleep, night, time, work, hours | yang kamu lakukan malam hari; baiknya; buruknya | If people didn't need to sleep, we would ...
       What if you could be invisible? | Bagaimana kalau kamu bisa tidak terlihat? | invisible, see, people, go | tempat yang kamu datangi; yang kamu hindari; akibatnya | If I could be invisible, I would ...
       What if money didn't exist? | Bagaimana kalau uang tidak ada? | money, trade, buy, people, work, exchange | cara orang mendapat barang; pekerjaan orang; lebih baik atau tidak | If money didn't exist, people would ...
       What if you had to live on an island with one friend? | Bagaimana kalau kamu harus tinggal di pulau dengan satu teman? | island, friend, live, sea, fish, bring | siapa temannya; tiga barang yang dibawa; kegiatan sehari-hari | If I had to live on an island, I would bring ...
       What if you could change one thing about your school? | Bagaimana kalau kamu bisa mengubah satu hal di sekolahmu? | school, class, change, teacher, students, lesson | apa yang diubah; kenapa; siapa yang senang | If I could change one thing about my school, I would ...
       What if it rained every day? | Bagaimana kalau setiap hari hujan? | rain, rained, wet, umbrella, water, flood | pakaian dan transportasi; pekerjaan orang; perasaanmu | If it rained every day, people would ...
       What if you met your favorite person? | Bagaimana kalau kamu bertemu tokoh idolamu? | meet, met, person, ask, favorite | siapa orangnya; pertanyaanmu; yang kamu lakukan bersama | If I met ..., I would ask ...
       What if cars could fly? | Bagaimana kalau mobil bisa terbang? | car, fly, sky, traffic, road, accident | baiknya; bahayanya; ke mana kamu pergi | If cars could fly, there would be ...
       What if you could only eat one food forever? | Bagaimana kalau kamu cuma boleh makan satu makanan selamanya? | food, eat, one, forever, rice, noodles | makanan apa; kenapa itu; yang paling kamu rindukan | If I could only eat one food forever, I would choose ...
       What if everyone in the world spoke English? | Bagaimana kalau semua orang di dunia berbahasa Inggris? | english, language, speak, world, people, culture | yang jadi mudah; yang hilang; pendapatmu | If everyone spoke English, it would be ...`)
  ];
  const DECKS = [
    { id: "k-tanya", kind: "kartu", deck: "tanya", title: "Kartu pertanyaan", about: "Topik sehari-hari: keluarga, makanan, sekolah, media sosial.", prep: 10, sec: 60 },
    { id: "k-cerita", kind: "kartu", deck: "cerita", title: "Kartu Once upon a time", about: "Mengarang atau mengenang cerita, memakai bentuk lampau.", prep: 10, sec: 90 },
    { id: "k-andai", kind: "kartu", deck: "andai", title: "Kartu What if", about: "Berandai-andai, memakai if dan would.", prep: 10, sec: 90 }
  ];

  // ---------- Tahap 5: memecahkan masalah ----------
  const problem = (id, title, t, topic, ideas, model) => ({
    id, kind: "masalah", title, sec: 75, t: t.split("|").map((x) => x.trim()), topic: list(topic), ideas: cells(ideas), model: cells(model),
    points: [["problem", "trouble", "issue"], ["first", "one solution", "one way", "could", "should"], ["another", "second", "or he", "or she", "also", "other"], ["best", "better", "choose", "prefer", "i would"]]
  });
  const PROBLEMS = [
    problem("p-1", "Teman sekamar yang berisik", "Bima has an exam tomorrow, but his roommate plays loud music every night. | Besok Bima ujian, tetapi teman sekamarnya memutar musik keras setiap malam.",
      "roommate, music, loud, noise, exam, study",
      `talk to the roommate politely | bicara baik-baik dengan teman sekamarnya
       study at the library | belajar di perpustakaan
       buy earplugs | membeli penyumbat telinga`,
      `The problem is that Bima can't study because his roommate is too loud. | Masalahnya, Bima tidak bisa belajar karena teman sekamarnya terlalu berisik.
       First, he could talk to him politely and ask him to use headphones. | Pertama, dia bisa bicara baik-baik dan memintanya memakai headphone.
       Another solution is to study at the library tonight. | Jalan keluar lain, belajar di perpustakaan malam ini.
       I think the first one is better because it solves the problem for every night, not just today. | Menurutku yang pertama lebih baik karena menyelesaikan masalahnya untuk setiap malam, bukan hari ini saja.`),
    problem("p-2", "Dompet hilang sebelum berangkat", "Lina's train leaves in one hour, but she can't find her wallet and ID card. | Kereta Lina berangkat satu jam lagi, tetapi dia tidak menemukan dompet dan KTP-nya.",
      "wallet, train, card, ticket, lost, find",
      `check the last place she visited | memeriksa tempat terakhir yang dia datangi
       call the station and explain | menelepon stasiun dan menjelaskan
       change the ticket to a later train | mengganti tiket ke kereta berikutnya`,
      `Lina's problem is that she lost her wallet and her train leaves soon. | Masalah Lina, dompetnya hilang dan keretanya segera berangkat.
       First, she should check the last place she visited, maybe the food stall. | Pertama, dia sebaiknya memeriksa tempat terakhir yang dia datangi, mungkin warung makan.
       Another way is to call the station and change her ticket to a later train. | Cara lain, menelepon stasiun dan mengganti tiketnya ke kereta berikutnya.
       I would choose the second one because losing an ID card is more serious than being late. | Aku akan memilih yang kedua karena kehilangan KTP lebih serius daripada terlambat.`),
    problem("p-3", "Teman yang belum membayar utang", "Your close friend borrowed some money two months ago and never talks about it. | Teman dekatmu meminjam uang dua bulan lalu dan tidak pernah membahasnya.",
      "friend, money, borrow, pay, debt",
      `ask him directly but kindly | menanyakannya langsung, tetapi baik-baik
       let him pay little by little | mengizinkannya mencicil
       forget the money and don't lend again | merelakan uangnya dan tidak meminjamkan lagi`,
      `The problem is that my friend hasn't paid me back, and I feel uncomfortable. | Masalahnya, temanku belum mengembalikan uangku, dan aku merasa tidak enak.
       One solution is to ask him kindly when we are alone. | Salah satu jalan keluar, menanyakannya baik-baik saat kami berdua saja.
       Another solution is to let him pay little by little every week. | Jalan keluar lain, membiarkannya mencicil setiap minggu.
       I think the best way is to do both, because the friendship is more important than the money. | Menurutku cara terbaik adalah melakukan keduanya, karena pertemanan lebih penting daripada uang.`),
    problem("p-4", "Ban bocor sebelum wawancara", "Rudi has a job interview in thirty minutes, but his motorbike has a flat tire. | Rudi ada wawancara kerja tiga puluh menit lagi, tetapi ban motornya bocor.",
      "interview, motorbike, tire, late, job, taxi",
      `order an online taxi | memesan ojek online
       call the company and explain | menelepon perusahaannya dan menjelaskan
       borrow a neighbor's motorbike | meminjam motor tetangga`,
      `Rudi has a problem because his tire is flat and his interview starts soon. | Rudi punya masalah karena bannya bocor dan wawancaranya segera mulai.
       First, he should leave the motorbike and order an online taxi. | Pertama, dia sebaiknya meninggalkan motornya dan memesan ojek online.
       He could also call the company and tell them he might be ten minutes late. | Dia juga bisa menelepon perusahaannya dan bilang mungkin terlambat sepuluh menit.
       In my opinion, the best choice is to do both, because being honest shows responsibility. | Menurutku pilihan terbaik adalah melakukan keduanya, karena jujur menunjukkan tanggung jawab.`),
    problem("p-5", "Anggota kelompok yang tidak bekerja", "One member of your group never comes to the meetings, and the project is due on Friday. | Satu anggota kelompokmu tidak pernah ikut rapat, dan proyeknya dikumpulkan hari Jumat.",
      "group, project, member, meeting, work, friday",
      `talk to him and ask why | bicara dengannya dan tanya alasannya
       give him one small, clear task | memberinya satu tugas kecil yang jelas
       tell the teacher | memberi tahu guru`,
      `Our problem is that one member never comes, and we have little time. | Masalah kami, satu anggota tidak pernah datang, dan waktunya sedikit.
       First, we should call him and ask what is wrong. Maybe he is sick or working. | Pertama, kami sebaiknya meneleponnya dan bertanya ada apa. Mungkin dia sakit atau bekerja.
       Another idea is to give him one small task that he can do from home. | Ide lain, memberinya satu tugas kecil yang bisa dikerjakan dari rumah.
       I think the second idea is better because the project must be finished by Friday. | Menurutku ide kedua lebih baik karena proyeknya harus selesai hari Jumat.`),
    problem("p-6", "Terlalu banyak main HP", "Tia sleeps at two every night because she can't stop watching videos. | Tia tidur jam dua setiap malam karena tidak bisa berhenti menonton video.",
      "phone, sleep, video, night, tired, watch",
      `put the phone in another room | menaruh HP di ruangan lain
       set a time limit on the app | memasang batas waktu di aplikasinya
       read a book before bed | membaca buku sebelum tidur`,
      `Tia's problem is that her phone keeps her awake, so she is tired every day. | Masalah Tia, HP membuatnya terjaga, jadi dia capek setiap hari.
       One way is to charge the phone in another room at ten o'clock. | Salah satu caranya, mengisi daya HP di ruangan lain jam sepuluh.
       Another way is to set a time limit on the app. | Cara lain, memasang batas waktu di aplikasinya.
       I prefer the first way because a time limit is easy to ignore. | Aku lebih suka cara pertama karena batas waktu mudah diabaikan.`)
  ];

  // ---------- Tahap 5: debat ----------
  /** pro dan con masing-masing tiga argumen Alex: pembuka, serangan, penutup. */
  const debate = (id, title, t, topic, pro, con) => ({ id, kind: "debat", title, sec: 40, t: t.split("|").map((x) => x.trim()), topic: list(topic), pro: cells(pro), con: cells(con) });
  const DEBATES = [
    debate("d-1", "Debat: PR dihapus saja", "Schools should stop giving homework. | Sekolah sebaiknya berhenti memberi PR.", "homework, school, student, study, teacher",
      `I believe homework should go. Students are already at school for eight hours, and they need time to rest. | Menurutku PR harus dihapus. Siswa sudah delapan jam di sekolah, dan mereka butuh istirahat.
       But many students just copy their friends' homework. So what do they really learn? | Tapi banyak siswa cuma menyalin PR temannya. Jadi apa yang benar-benar mereka pelajari?
       To sum up, learning happens in class, and free time is for growing in other ways. | Kesimpulannya, belajar itu di kelas, dan waktu luang untuk berkembang dengan cara lain.`,
      `I think homework is important. We forget new lessons quickly, and homework helps us remember. | Menurutku PR itu penting. Kita cepat lupa pelajaran baru, dan PR membantu mengingat.
       But without homework, how can the teacher know who needs help? | Tapi tanpa PR, bagaimana guru tahu siapa yang butuh bantuan?
       To sum up, a little homework every day builds discipline for life. | Kesimpulannya, sedikit PR setiap hari membangun disiplin seumur hidup.`),
    debate("d-2", "Debat: kelas online", "Online classes are better than classroom classes. | Kelas online lebih baik daripada kelas tatap muka.", "online, class, classroom, teacher, student, internet",
      `I think online classes are better. You save time and money because you don't have to travel. | Menurutku kelas online lebih baik. Kamu hemat waktu dan uang karena tidak perlu bepergian.
       But in an online class, you can watch the lesson again. Can you do that in a classroom? | Tapi di kelas online, kamu bisa menonton pelajarannya lagi. Bisa begitu di kelas biasa?
       To sum up, online classes give everyone a chance, even in small villages. | Kesimpulannya, kelas online memberi kesempatan untuk semua orang, bahkan di desa kecil.`,
      `I prefer real classrooms. It's hard to focus at home with a phone and a bed next to you. | Aku lebih suka kelas sungguhan. Susah fokus di rumah dengan HP dan kasur di sebelahmu.
       But not everyone has a good internet connection. Is that fair for them? | Tapi tidak semua orang punya internet yang bagus. Apa itu adil buat mereka?
       To sum up, a teacher in front of you can see your face and help you right away. | Kesimpulannya, guru di depanmu bisa melihat wajahmu dan langsung membantu.`),
    debate("d-3", "Debat: tinggal di desa", "Living in a village is better than living in a city. | Tinggal di desa lebih baik daripada di kota.", "village, city, live, job, air, traffic, quiet",
      `I believe life in a village is better. The air is clean, and people know their neighbors. | Menurutku hidup di desa lebih baik. Udaranya bersih, dan orang mengenal tetangganya.
       But in a city, you lose hours in traffic every day. Is that really a better life? | Tapi di kota, kamu kehilangan berjam-jam di kemacetan setiap hari. Apa itu hidup yang lebih baik?
       To sum up, a calm and healthy life is worth more than a big mall. | Kesimpulannya, hidup yang tenang dan sehat lebih berharga daripada mal besar.`,
      `I think living in a city is better. There are more jobs, schools, and hospitals. | Menurutku tinggal di kota lebih baik. Ada lebih banyak pekerjaan, sekolah, dan rumah sakit.
       But what happens if you get very sick in a village, far from a hospital? | Tapi bagaimana kalau kamu sakit parah di desa, jauh dari rumah sakit?
       To sum up, a city gives young people more chances to grow. | Kesimpulannya, kota memberi anak muda lebih banyak kesempatan berkembang.`),
    debate("d-4", "Debat: seragam sekolah", "Students should wear uniforms. | Siswa sebaiknya memakai seragam.", "uniform, school, student, clothes, wear, same",
      `I support uniforms. Everyone looks equal, so nobody feels poor or rich at school. | Aku mendukung seragam. Semua terlihat sama, jadi tidak ada yang merasa miskin atau kaya di sekolah.
       But if students choose their own clothes, won't they spend too much time and money on them? | Tapi kalau siswa memilih baju sendiri, bukankah mereka menghabiskan terlalu banyak waktu dan uang?
       To sum up, uniforms keep the focus on learning, not on fashion. | Kesimpulannya, seragam menjaga fokus pada belajar, bukan pada mode.`,
      `I don't think uniforms are necessary. Clothes are one way to show who you are. | Menurutku seragam tidak perlu. Baju itu salah satu cara menunjukkan siapa dirimu.
       But uniforms also cost money, and children grow fast. Is it really cheaper? | Tapi seragam juga butuh biaya, dan anak-anak cepat besar. Apa benar lebih murah?
       To sum up, good students are made by good teachers, not by the same shirt. | Kesimpulannya, siswa yang baik dibentuk oleh guru yang baik, bukan oleh baju yang sama.`),
    debate("d-5", "Debat: wajib bahasa Inggris", "Everyone in Indonesia should learn English. | Semua orang di Indonesia sebaiknya belajar bahasa Inggris.", "english, learn, language, job, indonesia, people",
      `I think everyone should learn English. It opens the door to more jobs and more knowledge. | Menurutku semua orang sebaiknya belajar bahasa Inggris. Itu membuka pintu ke lebih banyak pekerjaan dan ilmu.
       But so much information on the internet is in English. Without it, don't we miss a lot? | Tapi banyak sekali informasi di internet berbahasa Inggris. Tanpa itu, bukankah kita ketinggalan banyak?
       To sum up, learning English doesn't take away your own language. It adds one more. | Kesimpulannya, belajar bahasa Inggris tidak menghilangkan bahasamu. Itu menambah satu lagi.`,
      `I don't think everyone needs English. A farmer or a tailor can be successful without it. | Menurutku tidak semua orang butuh bahasa Inggris. Petani atau penjahit bisa sukses tanpanya.
       But if everyone spends years on English, who will take care of our local languages? | Tapi kalau semua orang menghabiskan bertahun-tahun untuk bahasa Inggris, siapa yang menjaga bahasa daerah kita?
       To sum up, English should be a choice, not a duty. | Kesimpulannya, bahasa Inggris sebaiknya jadi pilihan, bukan kewajiban.`),
    debate("d-6", "Debat: HP untuk anak SD", "Children under twelve should not have their own phone. | Anak di bawah dua belas tahun sebaiknya tidak punya HP sendiri.", "children, phone, parents, child, kids, game",
      `I agree with this idea. Young children need to play outside, not sit with a screen. | Aku setuju dengan gagasan ini. Anak kecil perlu bermain di luar, bukan duduk dengan layar.
       But can a ten-year-old really understand what is dangerous on the internet? | Tapi apa anak sepuluh tahun benar-benar paham apa yang berbahaya di internet?
       To sum up, a phone can wait, but childhood can't. | Kesimpulannya, HP bisa menunggu, masa kecil tidak.`,
      `I don't agree. A phone helps parents contact their children after school. | Aku tidak setuju. HP membantu orang tua menghubungi anaknya sepulang sekolah.
       But children will use technology anyway. Isn't it better to teach them early? | Tapi anak-anak toh akan memakai teknologi. Bukankah lebih baik diajari sejak dini?
       To sum up, the problem is not the phone. It's how we guide our children. | Kesimpulannya, masalahnya bukan HP-nya, tetapi cara kita membimbing anak.`)
  ];

  // ---------- Tahap 6: pidato ----------
  /** hook, isi, dan penutup: pilihan kalimat pembuka. model: pidato lengkap per bagian. */
  const speech = (id, title, topic, hook, points, close, model) => ({ id, kind: "pidato", title, sec: 120, topic: list(topic), hook: cells(hook), points: cells(points), close: cells(close), model: cells(model) });
  const SPEECHES = [
    speech("s-1", "Pidato: kekuatan kebiasaan kecil", "habit, small, day, minutes, change, every",
      `Have you ever started something big and stopped after three days? | Pernahkah kamu memulai sesuatu yang besar lalu berhenti setelah tiga hari?
       Two years ago, I couldn't run for even one minute. | Dua tahun lalu, aku bahkan tidak bisa lari satu menit.
       I'm going to give you the smallest advice you will hear today. | Aku akan memberimu nasihat terkecil yang kamu dengar hari ini.`,
      `Small habits are easy to start. | Kebiasaan kecil mudah dimulai.
       They grow without us noticing. | Kebiasaan itu tumbuh tanpa kita sadari.
       They change how we see ourselves. | Kebiasaan itu mengubah cara kita melihat diri sendiri.`,
      `So tonight, don't change your life. Change five minutes of it. | Jadi malam ini, jangan ubah hidupmu. Ubah lima menitnya.
       Start small, but start today. Thank you. | Mulai dari yang kecil, tetapi mulai hari ini. Terima kasih.`,
      `Have you ever started something big and stopped after three days? I have, many times. | Pernahkah kamu memulai sesuatu yang besar lalu berhenti setelah tiga hari? Aku pernah, berkali-kali.
       Today I want to talk about the power of small habits. First, small habits are easy to start. Reading one page takes two minutes, so there is no excuse. Second, they grow. One page becomes five, and five becomes a book. Finally, they change how we see ourselves. After a month, I didn't say "I want to read." I said "I am a reader." | Hari ini aku mau bicara tentang kekuatan kebiasaan kecil. Pertama, kebiasaan kecil mudah dimulai. Membaca satu halaman butuh dua menit, jadi tidak ada alasan. Kedua, kebiasaan itu tumbuh. Satu halaman jadi lima, dan lima jadi satu buku. Terakhir, kebiasaan itu mengubah cara kita melihat diri sendiri. Setelah sebulan, aku tidak bilang "aku ingin membaca". Aku bilang "aku seorang pembaca".
       So tonight, don't change your life. Change five minutes of it. Thank you. | Jadi malam ini, jangan ubah hidupmu. Ubah lima menitnya. Terima kasih.`),
    speech("s-2", "Pidato: gagal itu perlu", "fail, failure, mistake, try, learn, success",
      `Raise your hand if you have never failed. | Angkat tangan kalau kamu tidak pernah gagal.
       The best teacher I ever had was a red zero on my test paper. | Guru terbaikku adalah angka nol merah di kertas ujianku.
       What would you try if you were not afraid to fail? | Apa yang akan kamu coba kalau tidak takut gagal?`,
      `Failure shows us what doesn't work. | Kegagalan menunjukkan apa yang tidak berhasil.
       Failure makes us patient. | Kegagalan membuat kita sabar.
       Failure makes success sweeter. | Kegagalan membuat sukses terasa lebih manis.`,
      `So the next time you fail, say thank you, and try again. | Jadi lain kali kamu gagal, ucapkan terima kasih, lalu coba lagi.
       Don't be afraid of falling. Be afraid of never standing up. | Jangan takut jatuh. Takutlah kalau tidak pernah bangkit.`,
      `Raise your hand if you have never failed. I don't see any hands, and that's good news. | Angkat tangan kalau kamu tidak pernah gagal. Aku tidak melihat satu tangan pun, dan itu kabar baik.
       Failure has given me three gifts. First, it showed me what doesn't work. I failed my first interview because I talked too much. Second, it made me patient. I tried again five times. And third, it made success sweeter. When I finally got the job, I called my mother and we both cried. | Kegagalan memberiku tiga hadiah. Pertama, menunjukkan apa yang tidak berhasil. Aku gagal wawancara pertama karena terlalu banyak bicara. Kedua, membuatku sabar. Aku mencoba lagi lima kali. Dan ketiga, membuat sukses lebih manis. Waktu akhirnya diterima, aku menelepon ibuku dan kami berdua menangis.
       So the next time you fail, say thank you, and try again. | Jadi lain kali kamu gagal, ucapkan terima kasih, lalu coba lagi.`),
    speech("s-3", "Pidato: sehari tanpa HP", "phone, day, screen, time, people, without",
      `When was the last time you ate without looking at a screen? | Kapan terakhir kali kamu makan tanpa melihat layar?
       Last Sunday, I turned off my phone for twenty-four hours. | Hari Minggu lalu, aku mematikan HP selama dua puluh empat jam.
       I want you to imagine a very quiet morning. | Aku ingin kamu membayangkan pagi yang sangat tenang.`,
      `We notice the people around us. | Kita jadi memperhatikan orang di sekitar.
       We have more time than we think. | Waktu kita lebih banyak daripada yang kita kira.
       We sleep better. | Kita tidur lebih nyenyak.`,
      `So here is my challenge: choose one day, turn it off, and look up. | Jadi ini tantanganku: pilih satu hari, matikan, dan angkat wajahmu.
       Your phone will wait for you. Your family might not. | HP-mu akan menunggumu. Keluargamu belum tentu.`,
      `Last Sunday, I turned off my phone for twenty-four hours. The first hour was terrible. | Hari Minggu lalu, aku mematikan HP selama dua puluh empat jam. Satu jam pertama rasanya parah.
       But then three things happened. First, I noticed the people around me. My little brother told me a joke, and I heard all of it. Second, I found time. I cooked, I cleaned my room, and it was only noon. Third, I slept better because there was no blue light in my eyes. | Tapi kemudian tiga hal terjadi. Pertama, aku memperhatikan orang di sekitarku. Adikku menceritakan lelucon, dan aku mendengar semuanya. Kedua, aku menemukan waktu. Aku memasak, membersihkan kamar, dan ternyata baru tengah hari. Ketiga, aku tidur lebih nyenyak karena tidak ada cahaya biru di mataku.
       So here is my challenge: choose one day, turn it off, and look up. | Jadi ini tantanganku: pilih satu hari, matikan, dan angkat wajahmu.`),
    speech("s-4", "Pidato: orang yang mengubahku", "person, taught, me, because, life, he, she",
      `Some people change your life with one sentence. | Ada orang yang mengubah hidupmu dengan satu kalimat.
       The smartest person I know never finished school. | Orang terpintar yang kukenal tidak pernah lulus sekolah.
       Who comes to your mind when you hear the word "hero"? | Siapa yang terlintas saat kamu mendengar kata "pahlawan"?`,
      `What this person is like. | Seperti apa orangnya.
       One moment I will never forget. | Satu kejadian yang tidak akan kulupakan.
       What I learned from it. | Apa yang kupelajari darinya.`,
      `So tonight, call the person who changed you, and say thank you. | Jadi malam ini, telepon orang yang mengubahmu, dan ucapkan terima kasih.
       I hope one day I can be that person for someone else. | Semoga suatu hari aku bisa jadi orang itu untuk orang lain.`,
      `The smartest person I know never finished school. She is my grandmother. | Orang terpintar yang kukenal tidak pernah lulus sekolah. Dia nenekku.
       She wakes up at four every day and sells vegetables at the market. One day, I told her that I wanted to quit my course because English was too hard. She didn't get angry. She just said, "A heavy basket makes your arms strong." I went back to class the next morning. From her, I learned that hard things are not a sign to stop. | Dia bangun jam empat setiap hari dan berjualan sayur di pasar. Suatu hari, aku bilang ingin berhenti kursus karena bahasa Inggris terlalu sulit. Dia tidak marah. Dia cuma bilang, "Keranjang yang berat membuat lenganmu kuat." Keesokan paginya aku kembali ke kelas. Darinya aku belajar bahwa hal yang sulit bukan tanda untuk berhenti.
       So tonight, call the person who changed you, and say thank you. | Jadi malam ini, telepon orang yang mengubahmu, dan ucapkan terima kasih.`),
    speech("s-5", "Pidato: berani bicara", "speak, speaking, english, afraid, mistake, language, talk",
      `Let me tell you a secret: I was afraid of this stage. | Kuberi tahu satu rahasia: aku takut dengan panggung ini.
       How many English words do you know, and how many did you use today? | Berapa kata Inggris yang kamu tahu, dan berapa yang kamu pakai hari ini?
       A baby falls down hundreds of times before it can walk. | Bayi jatuh ratusan kali sebelum bisa berjalan.`,
      `Speaking is a skill, not a talent. | Bicara itu keterampilan, bukan bakat.
       Mistakes are free lessons. | Kesalahan itu pelajaran gratis.
       People listen to your message, not your grammar. | Orang mendengarkan pesanmu, bukan grammarmu.`,
      `So speak today, even if your voice is shaking. | Jadi bicaralah hari ini, walaupun suaramu gemetar.
       Your first hundred sentences will be bad. Say them quickly, and start number one hundred and one. | Seratus kalimat pertamamu akan jelek. Ucapkan cepat-cepat, lalu mulai kalimat keseratus satu.`,
      `Let me tell you a secret: I was afraid of this stage. My hands are still cold. | Kuberi tahu satu rahasia: aku takut dengan panggung ini. Tanganku masih dingin.
       But I'm here because of three ideas. First, speaking is a skill, not a talent. You can practice it like riding a bike. Second, mistakes are free lessons. Last month I said "tree" instead of "three" and everyone laughed, but I will never forget that sound again. Third, people listen to your message, not your grammar. | Tapi aku di sini karena tiga hal. Pertama, bicara itu keterampilan, bukan bakat. Kamu bisa melatihnya seperti naik sepeda. Kedua, kesalahan itu pelajaran gratis. Bulan lalu aku bilang "tree", padahal maksudku "three", dan semua orang tertawa, tapi aku tidak akan lupa bunyi itu lagi. Ketiga, orang mendengarkan pesanmu, bukan grammarmu.
       So speak today, even if your voice is shaking. Thank you. | Jadi bicaralah hari ini, walaupun suaramu gemetar. Terima kasih.`),
    speech("s-6", "Pidato: mengenalkan daerahku", "town, city, place, food, people, visit, come",
      `Close your eyes and smell fried rice and fresh rain. | Tutup matamu dan cium aroma nasi goreng dan hujan.
       Where do you go when you want to feel at home? | Ke mana kamu pergi kalau ingin merasa seperti di rumah?
       My hometown is not on any famous list, and I'm happy about that. | Kampung halamanku tidak ada di daftar terkenal mana pun, dan aku senang.`,
      `The food you must try. | Makanan yang harus dicoba.
       The people you will meet. | Orang-orang yang akan kamu temui.
       The best time to come. | Waktu terbaik untuk datang.`,
      `So when you are tired of big cities, come and visit us. | Jadi kalau kamu lelah dengan kota besar, datanglah berkunjung.
       You will come as a guest and leave as family. | Kamu datang sebagai tamu dan pulang sebagai keluarga.`,
      `My hometown is not on any famous list, and I'm happy about that. | Kampung halamanku tidak ada di daftar terkenal mana pun, dan aku senang.
       Let me tell you why you should visit. First, the food. For one dollar, you can eat rice with vegetables and peanut sauce, and it's delicious. Second, the people. If you look lost, three strangers will help you at the same time. Finally, the mornings. Come in June, when the air is cool and the rice fields are green. | Kuberi tahu kenapa kamu harus berkunjung. Pertama, makanannya. Dengan satu dolar, kamu bisa makan nasi dengan sayur dan sambal kacang, dan rasanya lezat. Kedua, orang-orangnya. Kalau kamu kelihatan tersesat, tiga orang asing akan membantumu sekaligus. Terakhir, paginya. Datanglah bulan Juni, saat udaranya sejuk dan sawahnya hijau.
       You will come as a guest and leave as family. Thank you. | Kamu datang sebagai tamu dan pulang sebagai keluarga. Terima kasih.`)
  ];

  // ---------- Tahap 6: wawancara ----------
  /** pertanyaan | arti | tips | contoh jawaban | kata topik */
  const interview = (id, title, about, text) => ({ id, kind: "wawancara", title, about, sec: 45, items: cells(text).map(([en, id_, tip, model, topic]) => ({ q: [en, id_], tip, model, topic: list(topic) })) });
  const INTERVIEWS = [
    interview("w-1", "Wawancara kerja pertama", "Kamu melamar sebagai staf di sebuah perusahaan kecil. Maya mewawancaraimu.",
      `Can you tell me a little about yourself? | Bisa ceritakan sedikit tentang dirimu? | Sekarang apa, sebelumnya apa, dan kenapa di sini. Cukup tiga kalimat. | I'm a fresh graduate in business. During college, I worked part-time at a small shop. Now I'm looking for a job where I can use my communication skills. | graduate, student, work, study, name, job
       Why do you want to work here? | Kenapa kamu ingin bekerja di sini? | Sebutkan satu hal nyata tentang tempat itu, lalu hubungkan denganmu. | I want to work here because your company helps small shops sell online. I worked in one, so I know their problems. I think I can help. | company, work, because, help, here
       What are your strengths? | Apa kelebihanmu? | Satu kelebihan, lalu buktinya. Jangan menyebut lima sekaligus. | My strength is that I'm organized. For example, at the shop I made a simple list for the stock. After that, we never ran out of anything. | strength, good, organized, patient, learn, team, example
       What is your biggest weakness? | Apa kelemahan terbesarmu? | Kelemahan yang jujur, lalu apa yang sedang kamu lakukan untuk memperbaikinya. | I get nervous when I speak in front of many people. So I joined a speaking class, and I practice every week. It's getting better. | weakness, nervous, improve, better, learn, practice
       Tell me about a problem you solved. | Ceritakan masalah yang pernah kamu selesaikan. | Pakai STAR: keadaannya, tugasmu, tindakanmu, hasilnya. | Last year, our event lost its speaker one day before the date. I was the leader, so I called three teachers that night. One of them said yes, and eighty people came. | problem, solved, because, then, result, called, helped
       Where do you see yourself in five years? | Lima tahun lagi kamu ingin jadi apa? | Tunjukkan arah yang masuk akal dan masih berhubungan dengan pekerjaannya. | In five years, I hope to lead a small team. Before that, I want to learn how every part of this company works. That's why I'm happy to start from a junior position. | years, lead, learn, want, hope, team, manager
       Why should we hire you? | Kenapa kami harus menerimamu? | Sebut dua hal terkuatmu, lalu satu bukti. Di wawancara, itu bukan sombong. | You should hire me because I already know how small shops work. I also learn fast, and I'm careful with numbers. For example, I learned the cashier system at my last job in one day. | hire, because, learn, work, help, experience, skill, fast, careful, hard
       Do you have any questions for us? | Ada pertanyaan untuk kami? | Selalu punya satu pertanyaan. Jangan mulai dari gaji. | Yes, I do. What does a normal day look like in this position? And who would I work with? | what, who, how, when, question, team, day`),
    interview("w-2", "Wawancara beasiswa", "Kamu mendaftar beasiswa kuliah ke luar negeri. Maya salah satu pewawancaranya.",
      `Please introduce yourself and your background. | Silakan perkenalkan diri dan latar belakangmu. | Sebut bidangmu dan satu hal yang membuatmu berbeda. | My name is {name}, and I study engineering. I grew up in a small town with many power cuts. That's why I became interested in energy. | study, name, engineering, university, student, grew
       Why did you choose this field? | Kenapa memilih bidang ini? | Mulai dari pengalaman, bukan dari definisi. | When I was a child, we often had no electricity at night. I wanted to know why. Now I want to be one of the people who fix it. | because, field, wanted, interested, study, child
       Why do you want to study abroad? | Kenapa ingin kuliah di luar negeri? | Sebut yang tidak bisa kamu dapat di dalam negeri. | I want to study abroad because some laboratories are only available there. For example, my research needs a large wave tank, and we don't have one on my campus. I also want to learn how people from different countries work together. | abroad, study, country, because, learn, university
       What will you do if you feel homesick? | Apa yang kamu lakukan kalau kangen rumah? | Tunjukkan bahwa kamu sudah memikirkannya. | I think everyone feels homesick sometimes. I will cook my own food, call my family on weekends, and join a student group. I did the same when I moved to another city for university, and it worked after a few weeks. | homesick, family, call, friends, cook, join
       Tell us about your leadership experience. | Ceritakan pengalaman memimpinmu. | Pakai STAR. Pemimpin tidak harus ketua. | In my second year, I led a team that taught math to children in a village. At first only five children came. We added games, and after a month we had thirty. | leader, team, led, lead, members, project
       How will your study help Indonesia? | Bagaimana studimu membantu Indonesia? | Spesifik: untuk siapa, dan dengan cara apa. | After I finish, I want to build small water power plants for villages. They are cheap, and people can take care of them on their own. For example, one small plant can give light to fifty houses. | indonesia, help, village, people, build, country
       What is your biggest achievement so far? | Apa pencapaian terbesarmu sejauh ini? | Boleh sederhana, asal kamu bisa menjelaskan usahanya. | My biggest achievement is finishing my final project on time while working part-time. I slept less, but I learned how to manage my day. My teacher even showed my project to the next class as an example. | achievement, finished, won, project, proud, passed
       Why should we choose you? | Kenapa kami harus memilihmu? | Rangkum dua hal terkuat, lalu tutup dengan tegas. | You should choose me because I know the problem, and I have already started working on it. For example, I built a small water turbine with my friends last year. This scholarship will help me finish what I started. | because, choose, scholarship, will, help, work`)
  ];

  // ---------- Tahap 6: TOEFL iBT 2026 ----------
  /** repeat: 7 kalimat, makin panjang. ask: 4 pertanyaan, dari pengalaman sampai pendapat. */
  const toefl = (id, title, place, rep, topic, ask) => ({ id, kind: "toefl", title, place: place.split("|").map((x) => x.trim()), repeat: cells(rep), topic: topic.split("|").map((x) => x.trim()), ask: cells(ask).map(([en, id_, model, k]) => ({ q: [en, id_], model, topic: list(k) })) });
  const TOEFL = [
    toefl("i-1", "TOEFL Speaking 1", "You are learning to give a tour of the campus library. Listen to your manager and repeat what she says. | Kamu belajar memandu tur perpustakaan kampus. Dengarkan manajermu, lalu ulangi persis.",
      `Welcome to the main library. | Selamat datang di perpustakaan utama.
       Please keep your voice low here. | Tolong pelankan suara di sini.
       The computers are next to the front desk. | Komputernya ada di sebelah meja depan.
       You can borrow five books for two weeks. | Kamu bisa meminjam lima buku selama dua minggu.
       The study rooms on the third floor are open until midnight. | Ruang belajar di lantai tiga buka sampai tengah malam.
       If you need a quiet place to work, go to the reading room upstairs. | Kalau butuh tempat tenang untuk bekerja, pergilah ke ruang baca di atas.
       Students who return their books late have to pay a small fee before they can borrow again. | Siswa yang terlambat mengembalikan buku harus membayar denda kecil sebelum bisa meminjam lagi.`,
      "You have agreed to take part in a research study about study habits. A researcher will ask you some questions. | Kamu setuju ikut penelitian tentang kebiasaan belajar. Seorang peneliti akan bertanya.",
      `Thank you for joining us. First, where do you usually study, and why? | Terima kasih sudah bergabung. Pertama, biasanya kamu belajar di mana, dan kenapa? | I usually study in my room because it's quiet in the evening. I have a small desk near the window. When the house is noisy, I go to the campus library instead. | study, room, library, home, desk, cafe, read, bedroom, house, quiet, campus
       Can you describe the last time you prepared for a difficult test? | Bisa ceritakan terakhir kali kamu bersiap untuk ujian sulit? | Last month, I had a difficult math test. I made a plan for five days and studied two chapters a day. On the last night, a friend asked me questions, and that helped the most. | test, exam, studied, prepared, last, practiced, learned
       Some people like to listen to music while they study. Do you think music helps students learn? Why or why not? | Sebagian orang suka mendengar musik sambil belajar. Menurutmu musik membantu siswa belajar? Kenapa? | I think it depends on the music. Songs with words make it hard to read because I start to sing. But soft music without words can help me relax. For example, I listen to piano music when I draw. | music, study, song, listen, focus, concentrate, quiet
       Finally, should universities replace all printed books with digital books? Explain your opinion. | Terakhir, sebaiknya universitas mengganti semua buku cetak dengan buku digital? Jelaskan pendapatmu. | In my opinion, universities should keep both. Digital books are cheaper and easy to carry. However, many people remember better when they read on paper. If the electricity goes out, a printed book still works. | books, digital, printed, paper, university, library, students, laptop, read, ebook, phone, screen`),
    toefl("i-2", "TOEFL Speaking 2", "You are training to be a volunteer at a science museum. Listen to the coordinator and repeat what he says. | Kamu berlatih jadi relawan di museum sains. Dengarkan koordinatormu, lalu ulangi persis.",
      `The museum opens at nine. | Museumnya buka jam sembilan.
       Children must stay with an adult. | Anak-anak harus bersama orang dewasa.
       Please don't touch the old machines. | Tolong jangan menyentuh mesin-mesin tua itu.
       The space show starts every hour in the round hall. | Pertunjukan luar angkasa mulai setiap jam di aula bundar.
       You can leave your bags in the lockers near the main entrance. | Kamu bisa menitipkan tas di loker dekat pintu masuk utama.
       When the fire alarm rings, everyone should walk quietly to the nearest exit. | Kalau alarm kebakaran berbunyi, semua orang harus berjalan tenang ke pintu keluar terdekat.
       Visitors who want to see the new robot, which arrived last week, need a separate ticket. | Pengunjung yang ingin melihat robot baru, yang datang minggu lalu, perlu tiket terpisah.`,
      "You are being interviewed for a survey about transportation in your city. | Kamu diwawancarai untuk survei tentang transportasi di kotamu.",
      `Hello, and thank you for your time. How do you usually travel to school or work? | Halo, terima kasih atas waktunya. Biasanya kamu naik apa ke sekolah atau tempat kerja? | I usually ride a motorbike to work. It takes about fifteen minutes. On rainy days, I take the bus because it's safer and I stay dry. | motorbike, bus, bike, walk, train, car, travel, ride, motorcycle, bicycle, on foot, taxi, drive, angkot
       Tell me about a trip that was more difficult than you expected. | Ceritakan perjalanan yang ternyata lebih sulit dari dugaanmu. | Two years ago, I went to my cousin's wedding by bus. The road was closed because of a flood, so the trip took nine hours. I missed the ceremony, but I arrived in time for dinner. | trip, bus, train, road, hours, travel, went, flight, lost, late, traffic
       Do you think your city should build more roads or improve public transportation? Why? | Menurutmu kotamu sebaiknya membangun lebih banyak jalan atau memperbaiki transportasi umum? Kenapa? | I think the city should improve public transportation. New roads fill up with cars very quickly. A good train can carry hundreds of people at once, so there would be less traffic and cleaner air. | public, transportation, roads, bus, train, city, traffic, cars, motorcycles
       How do you think people will travel twenty years from now? | Menurutmu bagaimana orang bepergian dua puluh tahun lagi? | I think most people will use electric vehicles, and many cars will drive themselves. People may not own a car at all. They will just order one with a phone. I hope walking will still be popular, because it's healthy. | future, will, cars, electric, people, travel, drive, robot, plane`),
    toefl("i-3", "TOEFL Speaking 3", "You are a new worker at the campus sports center. Listen to your supervisor and repeat what she says. | Kamu pekerja baru di pusat olahraga kampus. Dengarkan atasanmu, lalu ulangi persis.",
      `The pool is closed today. | Kolamnya tutup hari ini.
       Clean towels are on the shelf. | Handuk bersih ada di rak.
       Members need to show their cards. | Anggota harus menunjukkan kartunya.
       The yoga class meets in the small room downstairs. | Kelas yoga berkumpul di ruang kecil di bawah.
       Please wipe the machines after you finish using them. | Tolong lap alatnya setelah selesai dipakai.
       New members get a free lesson with a trainer during their first week. | Anggota baru mendapat satu pelajaran gratis dengan pelatih di minggu pertama.
       If someone feels dizzy or gets hurt, call the front desk before you do anything else. | Kalau ada yang pusing atau cedera, telepon meja depan sebelum melakukan hal lain.`,
      "A student magazine is interviewing people about free time and technology. | Majalah mahasiswa mewawancarai orang tentang waktu luang dan teknologi.",
      `Hi, thanks for talking with us. What do you like to do in your free time? | Hai, terima kasih sudah mau mengobrol. Apa yang suka kamu lakukan di waktu luang? | In my free time, I like cooking and watching short films. I usually cook on Sundays with my sister. We try one new recipe every week. | free, time, like, watch, play, read, cook, music, sleep, friends, game, sport, walk, clean
       Describe an activity you enjoyed as a child but don't do anymore. | Gambarkan kegiatan yang kamu nikmati waktu kecil tetapi tidak lagi sekarang. | When I was a child, I loved flying kites with my neighbors. We made them from paper and bamboo. I stopped because the field near my house became a shop. | child, played, kite, used to, loved, when i was, games, kid, little
       Some people say that young people spend too much time online. Do you agree? | Ada yang bilang anak muda terlalu banyak menghabiskan waktu online. Kamu setuju? | I partly agree. Many of my friends sleep late because of their phones. On the other hand, they also learn there. My cousin learned to edit videos online, and now it's his job. | online, time, phone, young, agree, internet, social media, screen, game
       If your city could build one new place for young people, what should it be, and why? | Kalau kotamu bisa membangun satu tempat baru untuk anak muda, sebaiknya apa, dan kenapa? | I would build a free sports park with lights. Young people need a safe place to meet at night. It would keep them healthy, and families could use it on weekends too. | build, place, park, young, people, center, library, pool, field, gym, cafe, museum, should be`)
  ];

  // ---------- Tes lisan ----------
  const EXAMS = [
    { id: "x-1", kind: "tes", title: "Tes lisan 1", about: "Sesudah kelas 1 sampai 9.", deck: "tanya", talk: 60, speech: "cerita", long: 60, face: cells(`Can you tell me about yourself? | Bisa ceritakan tentang dirimu? | name, from, live, student, work, family
       What do you usually do in the morning? | Biasanya apa yang kamu lakukan pagi hari? | morning, wake, breakfast, usually, shower
       What did you do last weekend? | Akhir pekan lalu kamu ngapain? | weekend, went, watched, played, visited, last, stayed`) },
    { id: "x-2", kind: "tes", title: "Tes lisan 2", about: "Sesudah kelas 11 sampai 19.", deck: "tanya", talk: 60, speech: "cerita", long: 90, face: cells(`What are you good at, and what do you want to improve? | Kamu pandai dalam hal apa, dan apa yang ingin kamu tingkatkan? | good, improve, want, learn, better
       Tell me about a day you will never forget. | Ceritakan hari yang tidak akan kamu lupakan. | day, never, remember, went, when, was
       What do you do when you disagree with a friend? | Apa yang kamu lakukan saat tidak sependapat dengan teman? | friend, disagree, talk, listen, say`) },
    { id: "x-3", kind: "tes", title: "Tes lisan akhir", about: "Sesudah kelas 21 sampai 29. Pos terakhirnya pidato If dua menit.", deck: "tanya", talk: 90, speech: "andai", long: 120, face: cells(`How has your English changed since you started? | Bagaimana perubahan bahasa Inggrismu sejak mulai belajar? | english, now, before, better, speak, learn
       What is your opinion about learning a language online? | Apa pendapatmu tentang belajar bahasa secara online? | online, learn, language, class, teacher, internet
       Where do you see yourself in five years? | Lima tahun lagi kamu ingin jadi apa? | years, job, work, want, hope, will`) }
  ].map((x) => ({ ...x, face: x.face.map(([en, id_, k]) => ({ q: [en, id_], topic: list(k) })) }));

  /** Bagian Bicara untuk kelas 1 sampai 30, dari yang paling mudah. */
  const CLASSES = ["g-1", "c-1", "g-2", "m-1", "c-2", "t-1", "m-2", "g-3", "j-1", "x-1", "c-3", "k-tanya", "m-3", "g-4", "j-2", "t-2", "m-4", "c-4", "k-cerita", "x-2", "m-5", "p-1", "k-andai", "d-1", "c-6", "s-1", "m-6", "w-1", "i-1", "x-3"];

  return { SCENES, TALES, TABOO, MISSIONS, ARE, CARDS, DECKS, PROBLEMS, DEBATES, SPEECHES, INTERVIEWS, TOEFL, EXAMS, CLASSES };
})();
if (typeof module !== "undefined") module.exports = SPEAKING_B;
