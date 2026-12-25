/* =========================================================
   SpeakFlow: materi latihan ucapan dan obrolan
   ========================================================= */

const SPEAKFLOW_DATA = {
  // 0. AI CHAT TOPIC STARTERS
  aiTopics: [
    {
      id: "intro",
      label: "Perkenalan (Dasar)",
      openingEn: "Hi {name}! Nice to meet you. I'm Alex, your English speaking coach. How are you feeling today?",
      openingId: "Hai {name}! Senang bertemu denganmu. Saya Alex, coach speaking bahasa Inggrismu. Gimana perasaanmu hari ini?",
      suggestions: [
        "I am good, thank you! How are you?",
        "I'm a little tired, but excited to learn English!",
        "I'm doing great today!"
      ]
    },
    {
      id: "daily",
      label: "Aktivitas Harian",
      openingEn: "Hey {name}! Let's talk about your daily routine. What time do you usually wake up in the morning?",
      openingId: "Hei {name}! Yuk ngobrol soal rutinitas harianmu. Kamu biasanya bangun jam berapa pagi hari?",
      suggestions: [
        "I usually wake up at 6 AM.",
        "I wake up around 7 o'clock and take a shower.",
        "It depends, usually around 6:30."
      ]
    },
    {
      id: "food",
      label: "Makanan Favorit",
      openingEn: "Hi {name}! I love talking about food. What is your favorite Indonesian food, and why do you like it?",
      openingId: "Hai {name}! Saya suka banget bahas makanan. Apa makanan Indonesia favoritmu, dan kenapa kamu suka?",
      suggestions: [
        "My favorite food is fried rice because it's delicious.",
        "I really love satay and meatballs!",
        "I like spicy food, especially rendang."
      ]
    },
    {
      id: "hobby",
      label: "Hobi & Waktu Luang",
      openingEn: "Hey {name}! What do you like to do in your free time? Do you like music, movies, or games?",
      openingId: "Hei {name}! Apa yang suka kamu lakukan di waktu luang? Suka musik, film, atau game?",
      suggestions: [
        "In my free time, I like watching movies.",
        "I love listening to music and playing games.",
        "I enjoy hanging out with my friends."
      ]
    },
    {
      id: "study",
      label: "Kuliah / Kerja",
      openingEn: "Hi {name}! Are you a student or working right now? Tell me a little bit about what you do every day!",
      openingId: "Hai {name}! Kamu sekarang mahasiswa atau sudah kerja? Ceritakan sedikit apa yang kamu kerjakan tiap hari!",
      suggestions: [
        "I am a university student.",
        "I'm working on my final project right now.",
        "I'm studying and learning new skills every day."
      ]
    },
    {
      id: "travel",
      label: "Liburan Impian",
      openingEn: "Hey {name}! If you could travel anywhere in the world tomorrow, where would you go?",
      openingId: "Hei {name}! Kalau besok kamu bisa jalan-jalan ke mana saja di dunia, kamu mau pergi ke mana?",
      suggestions: [
        "I would love to visit Japan!",
        "I want to go to Bali and relax at the beach.",
        "I'd like to travel to Europe someday."
      ]
    }
  ],

  // 1. KURIKULUM SPEAKING DARI DASAR BANGET (LEVEL 1 - 5)
  basicsLevels: [
    {
      id: "lv1",
      tag: "Level 1, Pemula Nol",
      tagClass: "easy",
      title: "Salam, Perkenalan & Sopan Santun",
      desc: "Fondasi paling dasar! Kuasai 6 kalimat ini dulu agar langsung berani buka percakapan.",
      lessons: [
        {
          id: "lv1-1",
          en: "Hello! My name is Dina. Nice to meet you.",
          read: "Hel-lo! Mai neim iz Dina. Nais tu mit yu.",
          indo: "Halo! Nama saya Dina. Senang bertemu denganmu.",
          tip: "Ucapkan 'Nice to meet you' dengan senyum saat baru pertama kali kenal."
        },
        {
          id: "lv1-2",
          en: "How are you doing today?",
          read: "Hau ar yu du-ing tu-dei?",
          indo: "Gimana kabarmu hari ini?",
          tip: "Lebih natural dan ramah daripada 'How are you?' saja."
        },
        {
          id: "lv1-3",
          en: "I am doing great, thank you. How about you?",
          read: "Ai em du-ing greit, tengk-yu. Hau e-baut yu?",
          indo: "Saya baik banget, terima kasih. Kalau kamu gimana?",
          tip: "Selalu akhiri dengan 'How about you?' agar obrolan terus berlanjut!"
        },
        {
          id: "lv1-4",
          en: "Excuse me, could you speak a little slower, please?",
          read: "Iks-kyuz mi, kud yu spik e li-tel slo-wer, pliz?",
          indo: "Permisi, bisakah bicara sedikit lebih pelan?",
          tip: "Kalimat penyelamat nomor 1 kalau lawan bicara ngomong terlalu cepat!"
        },
        {
          id: "lv1-5",
          en: "Sorry, I didn't catch that. Could you repeat it?",
          read: "So-ri, ai di-dent kec det. Kud yu ri-pit it?",
          indo: "Maaf, saya kurang jelas dengarnya. Bisa diulang?",
          tip: "'Didn't catch that' artinya tidak menangkap/kurang dengar. Sangat natural."
        },
        {
          id: "lv1-6",
          en: "Thank you so much for your help!",
          read: "Tengk-yu so mac for yor help!",
          indo: "Terima kasih banyak atas bantuanmu!",
          tip: "Tekankan kata 'so much' agar terdengar tulus."
        }
      ]
    },
    {
      id: "lv2",
      tag: "Level 2, Dasar",
      tagClass: "easy",
      title: "Pola Kalimat Wajib Sehari-hari",
      desc: "Cukup hafal 6 pola ini, kamu sudah bisa bilang keinginan, kesukaan, dan minta sesuatu.",
      lessons: [
        {
          id: "lv2-1",
          en: "I would like a glass of water, please.",
          read: "Ai wud laik e glas ov wo-ter, pliz.",
          indo: "Saya mau segelas air, tolong.",
          tip: "'I would like...' jauh lebih sopan daripada 'I want...' saat memesan."
        },
        {
          id: "lv2-2",
          en: "I really like listening to music.",
          read: "Ai ri-li laik li-se-ning tu myu-zik.",
          indo: "Saya sangat suka mendengarkan musik.",
          tip: "Jangan pakai 'I very like', tapi pakai 'I really like'!"
        },
        {
          id: "lv2-3",
          en: "Can I ask you a quick question?",
          read: "Ken ai ask yu e kwik kwes-cen?",
          indo: "Boleh saya tanya satu hal sebentar?",
          tip: "Sangat berguna saat mau bertanya ke guru, teman, atau orang baru."
        },
        {
          id: "lv2-4",
          en: "I'm still learning English, so please be patient with me.",
          read: "Aim stil ler-ning Ing-glisy, so pliz bi pei-syent wit mi.",
          indo: "Saya masih belajar bahasa Inggris, jadi mohon sabar ya.",
          tip: "Kalimat ini bikin lawan bicara langsung menghargai usahamu!"
        },
        {
          id: "lv2-5",
          en: "I don't know yet, let me check first.",
          read: "Ai dont no yet, let mi cek ferst.",
          indo: "Saya belum tahu, biar saya cek dulu ya.",
          tip: "Lebih sopan daripada cuma bilang 'I don't know'."
        },
        {
          id: "lv2-6",
          en: "That sounds great! Let's do it.",
          read: "Det saundz greit! Lets du it.",
          indo: "Kedengarannya bagus! Ayo kita lakukan.",
          tip: "Dipakai untuk menyetujui ajakan teman dengan antusias."
        }
      ]
    },
    {
      id: "lv3",
      tag: "Level 3, Tanya Jawab",
      tagClass: "medium",
      title: "Jago Bertanya & Menjawab (5W + 1H)",
      desc: "Kunci ngobrol lancar adalah bisa melempar pertanyaan balik! Latih 6 pertanyaan inti ini.",
      lessons: [
        {
          id: "lv3-1",
          en: "What do you do for a living?",
          read: "Wot du yu du for e li-ving?",
          indo: "Apa pekerjaanmu sehari-hari?",
          tip: "Cara paling natural menanyakan pekerjaan orang dewasa."
        },
        {
          id: "lv3-2",
          en: "Where are you from originally?",
          read: "Wer ar yu from o-ri-ji-ne-li?",
          indo: "Kamu aslinya berasal dari mana?",
          tip: "Cocok buat membuka obrolan dengan orang baru."
        },
        {
          id: "lv3-3",
          en: "What did you do last weekend?",
          read: "Wot did yu du last wik-end?",
          indo: "Kamu ngapain aja akhir pekan kemarin?",
          tip: "Pakai 'did' untuk menanyakan kejadian yang sudah lewat."
        },
        {
          id: "lv3-4",
          en: "How long have you been living here?",
          read: "Hau long hev yu bin li-ving hir?",
          indo: "Sudah berapa lama kamu tinggal di sini?",
          tip: "Pola 'How long have you been...' sangat sering dipakai native."
        },
        {
          id: "lv3-5",
          en: "Why do you like that movie so much?",
          read: "Wai du yu laik det mu-vi so mac?",
          indo: "Kenapa kamu suka banget sama film itu?",
          tip: "Bertanya 'Why' bikin obrolan jadi lebih seru dan panjang."
        },
        {
          id: "lv3-6",
          en: "How much does this cost?",
          read: "Hau mac daz dis kost?",
          indo: "Berapa harga barang ini?",
          tip: "Wajib hafal untuk belanja di mana saja!"
        }
      ]
    },
    {
      id: "lv4",
      tag: "Level 4, Bercerita",
      tagClass: "medium",
      title: "Cerita Masa Lalu, Sekarang & Rencana",
      desc: "Latih cara membedakan waktu (kemarin, sekarang, besok) tanpa ribet mikirin rumus grammar.",
      lessons: [
        {
          id: "lv4-1",
          en: "Every morning, I wake up early and drink coffee.",
          read: "Ev-ri mor-ning, ai weik ap er-li en dringk ko-fi.",
          indo: "Setiap pagi, saya bangun pagi dan minum kopi.",
          tip: "Kebiasaan rutin pakai kata kerja bentuk pertama (wake, drink)."
        },
        {
          id: "lv4-2",
          en: "Right now, I am practicing my English speaking skills.",
          read: "Rait nau, ai em prek-ti-sing mai Ing-glisy spi-king skilz.",
          indo: "Saat ini, saya sedang melatih kemampuan speaking bahasa Inggris saya.",
          tip: "Sedang berlangsung pakai 'am + verb-ing'."
        },
        {
          id: "lv4-3",
          en: "Yesterday, I went to a cafe with my friends.",
          read: "Yes-ter-dei, ai went tu e ka-fei wit mai frendz.",
          indo: "Kemarin, saya pergi ke kafe bersama teman-teman.",
          tip: "Masa lalu dari 'go' adalah 'went' (bukan 'goed')."
        },
        {
          id: "lv4-4",
          en: "Tomorrow, I'm going to finish my assignment.",
          read: "Tu-mo-ro, aim go-ing tu fi-nisy mai e-sain-ment.",
          indo: "Besok, saya berencana menyelesaikan tugas saya.",
          tip: "Rencana yang sudah pasti pakai 'I'm going to...'."
        },
        {
          id: "lv4-5",
          en: "In my opinion, practicing every day is the best way to improve.",
          read: "In mai o-pi-nyen, prek-ti-sing ev-ri dei iz de best wei tu im-pruv.",
          indo: "Menurut pendapat saya, latihan setiap hari adalah cara terbaik untuk berkembang.",
          tip: "Gunakan 'In my opinion' untuk menyampaikan pendapat."
        }
      ]
    },
    {
      id: "lv5",
      tag: "Level 5, Bunyi Native",
      tagClass: "hard",
      title: "Latihan Bunyi Sulit & Sambungan Kata",
      desc: "Biar aksenmu makin jelas dan terdengar natural seperti penutur asli.",
      lessons: [
        {
          id: "lv5-1",
          en: "I think this Thursday is the third of the month.",
          read: "Ai tingk dis Terz-dei iz de terd ov de mant.",
          indo: "Saya rasa Kamis ini adalah tanggal tiga bulan ini.",
          tip: "Latihan bunyi 'TH': letakkan ujung lidah sedikit di antara gigi atas & bawah."
        },
        {
          id: "lv5-2",
          en: "I'd like a cup of coffee and a piece of cake.",
          read: "Aid laik e ka-pov ko-fi en e pi-sov keik.",
          indo: "Saya mau secangkir kopi dan sepotong kue.",
          tip: "Linking sound: 'cup of' dibaca menyambung jadi 'ka-pov'."
        },
        {
          id: "lv5-3",
          en: "What are you going to do tonight?",
          read: "Wo-tar-yu go-na du tu-nait?",
          indo: "Kamu mau ngapain malam ini?",
          tip: "Dalam obrolan santai, 'going to' sering diucapkan 'gonna'."
        },
        {
          id: "lv5-4",
          en: "The restaurant serves very comfortable and fresh food.",
          read: "De res-te-ront servz ve-ri kamf-ter-bel en fresy fud.",
          indo: "Restoran itu menyajikan makanan yang sangat nyaman dan segar.",
          tip: "Perhatikan 'comfortable' dibaca 3 suku kata: 'kamf-ter-bel', bukan 'kom-for-te-bel'."
        }
      ]
    }
  ],

  // 2. MENU OBROLAN SEHARI-HARI (8 SKENARIO LENGKAP)
  scenarios: [
    {
      id: "new-friend",
      title: "Kenalan Sama Teman Baru",
      level: "Dasar Banget",
      levelClass: "easy",
      partnerName: "Teman Baru (Liam)",
      description: "Latihan perkenalan pertama kali, asal daerah, dan hobi.",
      turns: [
        {
          ai: "Hi! I don't think we've met before. I'm Liam. What's your name?",
          id: "Hai! Kayaknya kita belum pernah kenalan. Saya Liam. Siapa namamu?",
          hints: ["Hi Liam! My name is Dina. Nice to meet you!", "Hello, I'm Dina. Nice to meet you too."],
          keywords: ["hi", "hello", "name", "nice", "meet"]
        },
        {
          ai: "Nice to meet you! Where are you from?",
          id: "Senang bertemu denganmu! Kamu berasal dari mana?",
          hints: ["I'm from Indonesia.", "I live in Indonesia. How about you?"],
          keywords: ["from", "indonesia", "live", "city", "you"]
        },
        {
          ai: "Oh cool! I've always wanted to visit Indonesia. What do you like to do in your free time?",
          id: "Wah keren! Saya selalu ingin ke Indonesia. Apa yang suka kamu lakukan di waktu luang?",
          hints: ["I like watching movies and listening to music.", "I enjoy playing games and hanging out with friends."],
          keywords: ["like", "love", "enjoy", "music", "movies", "games", "friends", "read", "sport"]
        },
        {
          ai: "That sounds awesome! Let's stay in touch and hang out sometime!",
          id: "Kedengarannya seru banget! Mari tetap kontak dan main bareng kapan-kapan!",
          hints: ["Sure! That sounds great.", "Yes, I'd love to! See you around."],
          keywords: ["sure", "yes", "sounds", "great", "love", "see", "thanks"]
        }
      ]
    },
    {
      id: "coffee-shop",
      title: "Pesan Kopi di Kafe",
      level: "Dasar",
      levelClass: "easy",
      partnerName: "Barista (Alex)",
      description: "Memesan minuman, ukuran gelas, makanan ringan, dan bayar.",
      turns: [
        {
          ai: "Hi there! Welcome to Morning Brew. What can I get for you today?",
          id: "Halo! Selamat datang di Morning Brew. Mau pesan apa hari ini?",
          hints: ["Hi! Could I get an iced latte, please?", "Hello, I'd like a medium cappuccino."],
          keywords: ["latte", "coffee", "cappuccino", "americano", "tea", "please", "like", "get", "have"]
        },
        {
          ai: "Great choice! What size would you like, small, medium, or large?",
          id: "Pilihan bagus! Mau ukuran apa, kecil, sedang, atau besar?",
          hints: ["Medium, please.", "I'll take a large one, please."],
          keywords: ["small", "medium", "large", "please", "one"]
        },
        {
          ai: "Got it! Would you like anything to eat? We have fresh croissants.",
          id: "Siap! Mau sekalian makan? Kami punya croissant hangat.",
          hints: ["Yes, one croissant please.", "No, thank you. Just the drink."],
          keywords: ["yes", "no", "thank", "croissant", "just", "drink", "please"]
        },
        {
          ai: "Awesome! That'll be $5.50. Will you pay by card or cash?",
          id: "Mantap! Totalnya $5.50. Mau bayar pakai kartu atau tunai?",
          hints: ["By card, please.", "I'll pay with cash."],
          keywords: ["card", "cash", "pay", "please", "thank"]
        }
      ]
    },
    {
      id: "shopping",
      title: "Belanja di Toko / Mall",
      level: "Dasar",
      levelClass: "easy",
      partnerName: "Penjaga Toko (Chloe)",
      description: "Cari ukuran baju, tanya harga, dan minta coba di kamar pas.",
      turns: [
        {
          ai: "Hello! Welcome to our store. Are you looking for anything specific today?",
          id: "Halo! Selamat datang di toko kami. Sedang cari barang tertentu hari ini?",
          hints: ["Hi! I'm looking for a casual jacket.", "Hello, I'm just looking around, thanks."],
          keywords: ["looking", "jacket", "shirt", "shoes", "around", "thanks", "hi", "hello"]
        },
        {
          ai: "We have some great ones right over here! What size do you usually wear?",
          id: "Kami punya beberapa yang bagus di sini! Kamu biasanya pakai ukuran apa?",
          hints: ["I usually wear a medium.", "Large, please. Can I try it on?"],
          keywords: ["small", "medium", "large", "size", "try", "wear"]
        },
        {
          ai: "Sure! The fitting room is on your left. Let me know how it fits!",
          id: "Tentu! Kamar pas ada di sebelah kiri. Beri tahu ya kalau sudah dicoba!",
          hints: ["It fits great! How much is it?", "Thank you! Do you have this in black?"],
          keywords: ["fits", "great", "much", "price", "color", "black", "thank"]
        },
        {
          ai: "It's $35, and it's on 10% discount today! Would you like to take it?",
          id: "Harganya $35, dan hari ini ada diskon 10%! Mau kamu ambil?",
          hints: ["Yes, I'll take it! Thank you.", "Awesome, I'll buy this one."],
          keywords: ["yes", "take", "buy", "great", "awesome", "thank"]
        }
      ]
    },
    {
      id: "directions",
      title: "Tanya Arah Jalan",
      level: "Dasar",
      levelClass: "easy",
      partnerName: "Pejalan Kaki (Ben)",
      description: "Bertanya arah ke stasiun atau tempat wisata dengan sopan.",
      turns: [
        {
          ai: "Oh, hi there! You look a bit lost. Can I help you find something?",
          id: "Oh, hai! Kamu kelihatan agak bingung. Bisa saya bantu cari sesuatu?",
          hints: ["Excuse me, how do I get to the train station?", "Yes please, where is the nearest bus stop?"],
          keywords: ["station", "bus", "where", "how", "get", "nearest", "help", "please"]
        },
        {
          ai: "Sure! Just walk straight for two blocks, then turn right at the traffic light. Do you see that tall building?",
          id: "Tentu! Jalan lurus dua blok, lalu belok kanan di lampu merah. Kelihatan gedung tinggi itu?",
          hints: ["Yes, I see it! Is it far from here?", "Got it. How long does it take to walk there?"],
          keywords: ["yes", "see", "far", "long", "walk", "minutes", "got"]
        },
        {
          ai: "Not far at all, only about a five-minute walk. You can't miss it!",
          id: "Nggak jauh kok, cuma sekitar 5 menit jalan kaki. Pasti langsung kelihatan!",
          hints: ["Thank you so much for your help!", "That's really helpful, thanks a lot!"],
          keywords: ["thank", "thanks", "help", "helpful", "great", "appreciate"]
        }
      ]
    },
    {
      id: "campus-work",
      title: "Obrolan Santai di Kampus / Kantor",
      level: "Menengah",
      levelClass: "medium",
      partnerName: "Teman (Daniel)",
      description: "Ngobrol soal akhir pekan, kesibukan, dan ajakan makan siang.",
      turns: [
        {
          ai: "Hey! Long time no see. How was your weekend?",
          id: "Hei! Lama nggak ketemu. Gimana akhir pekanmu kemarin?",
          hints: ["It was relaxing! I stayed home and watched movies.", "Pretty good, thanks! How about yours?"],
          keywords: ["good", "great", "relaxing", "awesome", "busy", "home", "friends", "movies", "yours"]
        },
        {
          ai: "Nice! Mine was pretty chill too. By the way, how is your current project going?",
          id: "Asik! Punya saya juga santai. Ngomong-ngomong, proyekmu gimana kabarnya?",
          hints: ["It's going well, making good progress!", "A bit challenging, but I'm learning a lot."],
          keywords: ["well", "good", "progress", "busy", "challenging", "learning", "almost", "fine"]
        },
        {
          ai: "You've got this! Hey, want to grab lunch together around noon?",
          id: "Pasti bisa! Hei, mau makan siang bareng jam 12 nanti?",
          hints: ["I'd love to! Where should we go?", "Count me in! Sounds great."],
          keywords: ["love", "yes", "sure", "count", "sounds", "great", "where", "lunch"]
        }
      ]
    },
    {
      id: "hotel-checkin",
      title: "Check-in Hotel & Liburan",
      level: "Menengah",
      levelClass: "medium",
      partnerName: "Resepsionis (Maya)",
      description: "Konfirmasi reservasi, paspor, jam sarapan, dan Wi-Fi.",
      turns: [
        {
          ai: "Good evening! Welcome to Grand Horizon Hotel. How may I assist you?",
          id: "Selamat malam! Selamat datang di Grand Horizon Hotel. Ada yang bisa saya bantu?",
          hints: ["Good evening! I have a reservation under my name.", "Hi, I'd like to check in, please."],
          keywords: ["check", "reservation", "booked", "room", "name", "evening", "hi"]
        },
        {
          ai: "I see your booking for two nights. May I see your ID or passport, please?",
          id: "Saya lihat reservasi Anda untuk 2 malam. Boleh lihat KTP atau paspor?",
          hints: ["Sure, here is my passport.", "Of course, here you go."],
          keywords: ["sure", "here", "passport", "id", "course", "yes"]
        },
        {
          ai: "Thank you. Here is your key card for room 408. Any questions about our facilities?",
          id: "Terima kasih. Ini kunci kamar 408. Ada pertanyaan soal fasilitas kami?",
          hints: ["What time is breakfast served tomorrow?", "Is Wi-Fi free in the room?"],
          keywords: ["breakfast", "time", "wifi", "wi-fi", "pool", "free", "thank"]
        },
        {
          ai: "Breakfast is from 7 to 10 AM on the second floor, and Wi-Fi is free. Enjoy your stay!",
          id: "Sarapan jam 7–10 pagi di lantai 2, dan Wi-Fi gratis. Selamat beristirahat!",
          hints: ["That sounds great. Thank you so much!", "Perfect, thanks for your help!"],
          keywords: ["thank", "thanks", "great", "perfect", "awesome"]
        }
      ]
    },
    {
      id: "job-interview",
      title: "Interview Kerja / Magang",
      level: "Menengah",
      levelClass: "medium",
      partnerName: "HR Manager (Sarah)",
      description: "Latihan menjawab pertanyaan interview paling umum dengan percaya diri.",
      turns: [
        {
          ai: "Good morning! Thanks for coming in. Could you tell me a little bit about yourself?",
          id: "Selamat pagi! Terima kasih sudah hadir. Bisa ceritakan sedikit tentang dirimu?",
          hints: ["Good morning! I'm passionate about technology and solving real-world problems.", "Thanks for having me. I'm a fast learner who enjoys teamwork."],
          keywords: ["morning", "thanks", "passionate", "student", "graduate", "work", "experience", "learn", "love"]
        },
        {
          ai: "That's great. What would you say is your biggest strength?",
          id: "Bagus sekali. Menurutmu apa kelebihan terbesarmu?",
          hints: ["My biggest strength is clear communication and staying organized.", "I stay calm under pressure and focus on solutions."],
          keywords: ["strength", "communication", "team", "learner", "organized", "problem", "solution", "calm"]
        },
        {
          ai: "Awesome! Before we wrap up, do you have any questions for me?",
          id: "Mantap! Sebelum kita tutup, ada pertanyaan untuk saya?",
          hints: ["Yes, what does a typical day look like in this role?", "Could you tell me more about the team culture?"],
          keywords: ["yes", "typical", "day", "team", "role", "culture", "growth", "question"]
        }
      ]
    },
    {
      id: "tech-pitch",
      title: "Presentasi & Diskusi Ide Proyek",
      level: "Lanjutan",
      levelClass: "hard",
      partnerName: "Mentor (Dr. Elena)",
      description: "Menjelaskan tujuan proyek, tantangan teknis, dan rencana ke depan.",
      turns: [
        {
          ai: "Thanks for meeting with me. In a nutshell, what problem is your project solving?",
          id: "Terima kasih sudah hadir. Singkatnya, masalah apa yang diselesaikan proyekmu?",
          hints: ["Our project helps users save time by automating tasks.", "We're building a smart system to improve efficiency."],
          keywords: ["problem", "solve", "help", "build", "goal", "improve", "system", "users", "efficiency"]
        },
        {
          ai: "Solid vision! What's the biggest challenge you've faced so far?",
          id: "Visi yang kuat! Apa tantangan terbesar yang kamu hadapi sejauh ini?",
          hints: ["Balancing performance and reliability has been quite challenging.", "Testing edge cases took longer than expected."],
          keywords: ["challenge", "difficult", "tricky", "time", "testing", "performance", "design", "balance"]
        },
        {
          ai: "Makes total sense. What are your next milestones for next month?",
          id: "Masuk akal. Apa target berikutnya untuk bulan depan?",
          hints: ["Next month, we plan to finish testing and launch a demo.", "Our priority is gathering user feedback and polishing the features."],
          keywords: ["next", "plan", "launch", "feedback", "testing", "demo", "finish", "improve"]
        }
      ]
    }
  ],

  // 3. PRONUNCIATION & SHADOWING
  shadowing: [
    {
      category: "Daily Life",
      text: "Could you please repeat that a little bit more slowly?",
      read: "Kud yu pliz ri-pit det e li-tel bit mor slo-li?",
      ipa: "/kʊd juː pliːz rɪˈpiːt ðæt ə ˈlɪt.əl bɪt mɔːr ˈsloʊ.li/",
      id: "Bisakah kamu mengulangi itu sedikit lebih pelan?"
    },
    {
      category: "Daily Life",
      text: "I usually wake up early and make a cup of coffee.",
      read: "Ai yu-zyu-e-li weik ap er-li en meik e ka-pov ko-fi.",
      ipa: "/aɪ ˈjuː.ʒu.ə.li weɪk ʌp ˈɜːr.li ænd meɪk ə kʌp əv ˈkɔː.fi/",
      id: "Saya biasanya bangun pagi dan membuat secangkir kopi."
    },
    {
      category: "Daily Life",
      text: "It looks like it's going to rain later this afternoon.",
      read: "It luks laik its go-ing tu rein lei-ter dis af-ter-nun.",
      ipa: "/ɪt lʊks laɪk ɪts ˈɡoʊ.ɪŋ tuː reɪn ˈleɪ.tər ðɪs ˌæf.tərˈnuːn/",
      id: "Sepertinya sore nanti akan turun hujan."
    },
    {
      category: "Work & Study",
      text: "Let me double-check the schedule and get back to you.",
      read: "Let mi da-bel cek de ske-jul en get bek tu yu.",
      ipa: "/let miː ˈdʌb.əl tʃek ðə ˈskedʒ.uːl ænd ɡet bæk tuː juː/",
      id: "Biar saya cek ulang jadwalnya dan kabari kamu lagi."
    },
    {
      category: "Work & Study",
      text: "I appreciate your feedback, it really helps me improve.",
      read: "Ai e-pri-syi-eit yor fid-bek, it ri-li helps mi im-pruv.",
      ipa: "/aɪ əˈpriː.ʃi.eɪt jʊr ˈfiːd.bæk ɪt ˈrɪə.li helps miː ɪmˈpruːv/",
      id: "Saya menghargai masukanmu, itu sangat membantu saya berkembang."
    },
    {
      category: "Travel",
      text: "Excuse me, could you tell me how to get to the train station?",
      read: "Iks-kyuz mi, kud yu tel mi hau tu get tu de trein stei-syen?",
      ipa: "/ɪkˈskjuːz miː kʊd juː tel miː haʊ tuː ɡet tuː ðə treɪn ˈsteɪ.ʃən/",
      id: "Permisi, bisakah Anda beri tahu cara menuju stasiun kereta?"
    },
    {
      category: "Tricky Sounds",
      text: "I thought about thirty-three things through Thursday.",
      read: "Ai tot e-baut ter-ti tri tingz tru Terz-dei.",
      ipa: "/aɪ θɔːt əˈbaʊt ˈθɜːr.ti θriː θɪŋz θruː ˈθɜːrz.deɪ/",
      id: "Latihan bunyi 'TH': Saya memikirkan 33 hal sepanjang hari Kamis."
    },
    {
      category: "Tricky Sounds",
      text: "The vegetable restaurant serves very comfortable meals.",
      read: "De vej-te-bel res-te-ront servz ve-ri kamf-ter-bel milz.",
      ipa: "/ðə ˈvedʒ.tə.bəl ˈres.tə.rɑːnt sɜːrvz ˈver.i ˈkʌmf.tər.bəl miːlz/",
      id: "Latihan kata sering salah ucap: vegetable, restaurant, comfortable."
    },
    {
      category: "Tricky Sounds",
      text: "Regular practice makes speaking English feel completely natural.",
      read: "Re-gyu-ler prek-tis meiks spi-king Ing-glisy fil kem-plit-li ne-ce-rel.",
      ipa: "/ˈreɡ.jə.lər ˈpræk.tɪs meɪks ˈspiː.kɪŋ ˈɪŋ.ɡlɪʃ fiːl kəmˈpliːt.li ˈnætʃ.rəl/",
      id: "Latihan rutin membuat berbicara bahasa Inggris terasa benar-benar alami."
    }
  ],

  // 4. DAILY SPEAKING PROMPTS
  prompts: [
    {
      category: "Everyday Life",
      question: "Describe your ideal weekend from morning to night.",
      bullets: ["What time do you wake up?", "Who do you spend time with?", "What activities help you recharge?"]
    },
    {
      category: "Self Growth",
      question: "Why do you want to become fluent in English?",
      bullets: ["How will English help your study or career?", "What is the hardest part for you right now?", "How often do you plan to practice?"]
    },
    {
      category: "Food & Culture",
      question: "If a foreign friend visited Indonesia, what food would you recommend?",
      bullets: ["Describe the taste and ingredients.", "When do people usually eat it?", "Why is it your favorite?"]
    },
    {
      category: "Travel & Memories",
      question: "Talk about a memorable trip or place you have visited.",
      bullets: ["Where did you go and when?", "What made the place special?", "Would you recommend it to others?"]
    },
    {
      category: "Technology",
      question: "How does AI or technology help you learn faster?",
      bullets: ["Give one positive example.", "Mention one challenge or distraction.", "How do you use it wisely?"]
    }
  ],

  // 5. ESSENTIAL PHRASES & IDIOMS
  phrases: [
    { category: "Daily", phrase: "Sounds good to me!", meaning: "Kedengarannya bagus / Oke buat saya!", example: '"Let\'s meet at 3 PM." "Sounds good to me!"' },
    { category: "Daily", phrase: "I'm running a bit late.", meaning: "Saya agak terlambat sedikit.", example: "Sorry, I'm running a bit late because of traffic." },
    { category: "Daily", phrase: "Could you do me a favor?", meaning: "Bisa minta tolong sesuatu?", example: "Hey, could you do me a favor and check this?" },
    { category: "Conversation", phrase: "To be honest, ...", meaning: "Jujur saja, ...", example: "To be honest, I was nervous at first, but now I'm okay." },
    { category: "Conversation", phrase: "That makes total sense.", meaning: "Itu sangat masuk akal.", example: "Oh, now I understand why! That makes total sense." },
    { category: "Conversation", phrase: "Let me think for a second.", meaning: "Biar saya pikir sebentar ya.", example: "Good question, let me think for a second." },
    { category: "Work", phrase: "We're on the same page.", meaning: "Kita sudah sepaham / satu frekuensi.", example: "Just to make sure we're on the same page, the deadline is Friday." },
    { category: "Work", phrase: "I'll get right on it.", meaning: "Saya akan langsung mengerjakannya.", example: "Thanks for the update, I'll get right on it!" },
    { category: "Idioms", phrase: "Piece of cake", meaning: "Gampang banget / sangat mudah", example: "With daily practice, speaking English will be a piece of cake." },
    { category: "Idioms", phrase: "Break a leg!", meaning: "Semoga sukses!", example: "Good luck on your presentation today, break a leg!" },
    { category: "Idioms", phrase: "Call it a day", meaning: "Cukup sekian untuk hari ini", example: "We've practiced a lot today. Let's call it a day!" }
  ]
};
