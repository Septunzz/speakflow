/* Tanggapan Alex di web, tanpa AI: ia menanggapi isi jawaban user, lalu bertanya lebih dalam tentang hal itu.
   Satu bahasan:  # nama = pola (dicocokkan dengan ucapan yang sudah huruf kecil dan tanpa singkatan). Tanda * berarti tetap berlaku walaupun kalimatnya memakai not atau never.
   + tanggapan|artinya
   ? pertanyaan|artinya|lewati kalau ucapannya sudah memuat ini|hanya kalau ucapannya memuat ini
   Urutannya penting: yang di atas didahulukan. Semua kalimatnya direkam untuk web. Ujinya: node uji/uji-sambung.js */
const SAMBUNG = (() => {
  "use strict";
  const FAMILY = "father|mother|dad|mom|brother|sister|uncle|aunt|grandfather|grandmother|grandpa|grandma|cousin|husband|wife|son|daughter|parents|grandparents";
  const TEXT = `
# duka* = (?:pass(?:ed)? away|died|dead|death|funeral)(?! of (?:laughter|hunger))|lost my (?:${FAMILY})|(?:${FAMILY}|cat|dog|friend) (?:has )?(?:die|pass)
+ I'm so sorry to hear that. Thank you for telling me.|Saya turut berduka. Terima kasih sudah bercerita.
? What is your favorite memory together?|Apa kenangan kesukaanmu bersama?|memory|remember
? How are you doing now?|Bagaimana keadaanmu sekarang?|now
# kecelakaan* = accident|fell (?:down|off|from)|broke my (?:arm|leg|hand|foot)|crash
+ Oh no, that sounds scary!|Aduh, kedengarannya menakutkan!
? Did anyone help you?|Apakah ada yang menolongmu?|help
? Are you okay now?|Apakah kamu baik-baik saja sekarang?|okay|fine
# sakit* = (?:am|is|are|was|were|got|get|feel|felt) (?:very |so |still |really )?(?:sick|ill)|fever|headache|stomachache|toothache|flu|in the hospital|(?:have|had|has) a (?:cold|cough)
+ I'm sorry to hear that. Being sick is never fun.|Saya turut prihatin. Sakit itu tidak enak.
? Did you see a doctor?|Apakah kamu ke dokter?|doctor|hospital
? What helps you feel better?|Apa yang membuatmu merasa lebih baik?|medicine|better
# kehilangan* = (?:lost|broke|broken|stolen|stole) .*(?:phone|wallet|money|key|keys|bag|laptop|motorcycle|bike|helmet)|(?:phone|laptop|motorcycle|bike) (?:is |was )?(?:broken|lost|stolen)
+ Oh no, that is annoying!|Aduh, itu menyebalkan!
? What did you do after that?|Apa yang kamu lakukan setelah itu?|after that|then
? Did you find a way to fix it?|Apakah kamu menemukan jalan keluarnya?|found|fixed
# gagal* = fail(?:ed)?|did not pass|not pass|lost the (?:game|match|competition)|bad (?:score|grade|mark)
+ That must be hard, but everyone fails sometimes.|Pasti berat, tetapi semua orang pernah gagal.
? What will you do differently next time?|Apa yang akan kamu ubah lain kali?|next time
? What did you learn from it?|Apa yang kamu pelajari dari itu?|learned|learnt
# berhasil = won|(?:i|we|he|she) (?:finally )?passed|graduated|got (?:a|the) (?:job|scholarship|prize|good score|high score)|accepted|first place|champion
+ Congratulations! You should be proud.|Selamat! Kamu patut bangga.
? How did you celebrate?|Bagaimana kamu merayakannya?|celebrat
? Who did you tell first?|Siapa yang pertama kamu beri tahu?|told
# nikah = married|wedding|marry
+ Oh, weddings are such happy days!|Oh, pernikahan itu hari yang sangat bahagia!
? What are weddings like in your town?|Seperti apa pernikahan di kotamu?|wedding (?:is|are)
? What food do people eat at a wedding?|Makanan apa yang disajikan di pernikahan?|food|eat
# bayi = baby|pregnant|newborn|niece|nephew
+ Aw, babies are so sweet!|Aduh, bayi itu lucu sekali!
? What is the baby's name?|Siapa nama bayinya?|name
? Do you like taking care of children?|Apakah kamu suka mengasuh anak-anak?|take care|taking care
# marah* = angry|fight|fought|argue|argued|mad at
+ I understand. That can happen to anyone.|Saya mengerti. Itu bisa terjadi pada siapa saja.
? What started it?|Apa penyebabnya?|because
? How did you solve it?|Bagaimana kamu menyelesaikannya?|solve|sorry|apologi
# gugup* = nervous|shy|afraid|scared|not confident|lack of confidence|anxious|worried|worry
+ A lot of my students feel the same way.|Banyak murid saya merasakan hal yang sama.
? What helps you feel calm?|Apa yang membuatmu tenang?|calm|breath
? When do you feel it the most?|Kapan kamu paling merasakannya?|when
# lelah* = (?:am|was|is|were|feel|felt|so|very|really) (?:very |so |really )?(?:tired|exhausted|sleepy)|stress(?:ed|ful)?|did not sleep|not sleep
+ You need some rest. Be kind to yourself.|Kamu butuh istirahat. Jangan terlalu keras pada dirimu.
? What time did you go to bed last night?|Jam berapa kamu tidur tadi malam?|sleep at|bed at|slept
? What do you do to relax?|Apa yang kamu lakukan untuk bersantai?|relax
# rindu* = (?:i|we) (?:really |always |also )?miss(?:ed)? (?:my|our|them|him|her|home|you)|homesick|far from (?:home|my family)
+ I know the feeling. I miss my sister too.|Saya tahu rasanya. Saya juga rindu adik saya.
? How often do you call them?|Seberapa sering kamu menelepon mereka?|call
? What do you miss the most?|Apa yang paling kamu rindukan?|most
# tidaksuka* = (?:do not|did not|does not) (?:really )?(?:like|enjoy|love)|hate|boring
+ Ha, I like that you are honest!|Ha, saya suka kejujuranmu!
? What do you like better?|Lalu apa yang lebih kamu suka?|prefer|better
? Was it always like that?|Apakah dari dulu begitu?|always|since
# belumpernah* = (?:have|has) never|never (?:tried|been|seen|eaten|had|gone)
+ Really? Then it is something for your list!|Benarkah? Berarti itu bisa masuk daftarmu!
? Would you like to try it one day?|Apakah kamu ingin mencobanya suatu hari?|want to|would like
# tidakbisa* = (?:can not|cannot|could not) (?:swim|cook|drive|sing|dance|speak|play|ride|draw|write|read)
+ That's okay. Everybody starts from zero.|Tidak apa-apa. Semua orang mulai dari nol.
? Would you like to learn it?|Apakah kamu ingin mempelajarinya?|want to learn|learning
# skripsi = thesis|final project|capstone|research|prototype
+ Wow, that sounds like serious work!|Wah, kedengarannya kerja yang serius!
? What is your project about?|Proyekmu tentang apa?|about|make|making|build
? When do you have to finish it?|Kapan kamu harus menyelesaikannya?|finish|deadline
? Which part is the most difficult?|Bagian mana yang paling sulit?|difficult|hard
# toefl = toefl|ielts|english test|scholarship
+ That is a great goal. Practice every day and you can do it.|Itu target yang bagus. Latihan setiap hari, pasti bisa.
? When will you take the test?|Kapan kamu akan ikut tesnya?|next (?:week|month|year)|in (?:january|february|march|april|may|june|july|august)
? What score do you need?|Berapa skor yang kamu butuhkan?|score|[0-9]{3}|hundred
# mesin = electric(?:al|ity)?|engineer(?:ing)?|machine|electronics|robot|programming|programmer|computer science|coding
+ Cool! I don't know much about that, so please teach me.|Keren! Saya tidak banyak tahu soal itu, jadi ajari saya.
? What made you choose it?|Apa yang membuatmu memilihnya?|because|choose|chose
? Can you explain it in easy words?|Bisa jelaskan dengan kata-kata yang mudah?|
# kampus = university|college|campus|semester|major|lecturer|(?:am|was) a student|student at
+ Student life is busy, but it is fun.|Kehidupan mahasiswa itu sibuk, tetapi seru.
? Which subject do you like the most?|Mata kuliah apa yang paling kamu suka?|subject|favorite
? What do you do after class?|Apa yang kamu lakukan setelah kelas?|after class
# inggris = (?:learn|learning|study|studying|speak|speaking|practice|improve|improving) (?:my |the )?(?:english|speaking|grammar|listening|vocabulary)|my english|english (?:is|course|camp)
+ You are already speaking it with me right now!|Sekarang pun kamu sudah berbicara bahasa Inggris dengan saya!
? What is the hardest part for you?|Bagian apa yang paling sulit untukmu?|hard|difficult
? How do you practice at home?|Bagaimana kamu berlatih di rumah?|every day|practice (?:with|by)|at home
# usaha = business|my (?:shop|store)|online shop|sell(?:s|ing)?|sold|customer|entrepreneur
+ Running a business takes courage!|Menjalankan usaha itu butuh keberanian!
? What do people buy the most?|Apa yang paling banyak dibeli orang?|most
? How did it start?|Bagaimana awalnya?|start|began
# tani = farm(?:er|ers|ing)?|rice field|harvest|corn|cattle|cow|goat|chicken farm|fisherman
+ That is hard work. We all eat because of farmers.|Itu kerja keras. Kita semua makan berkat petani.
? Do you ever help with the work?|Apakah kamu pernah ikut membantu?|help
? What time does the work start?|Jam berapa pekerjaannya mulai?|morning|o clock
# cariKerja = (?:look|looking|search|searching|apply|applied|applying) for (?:a |an )?(?:new )?job|job interview|get a (?:good |better )?job
+ Good luck! I'm sure the right job will come.|Semoga berhasil! Pekerjaan yang tepat pasti datang.
? What kind of job do you want?|Pekerjaan seperti apa yang kamu inginkan?|want to be|as an?
? What are you good at?|Apa keahlianmu?|good at
# kerja = (?:i|he|she) works? (?:as|in|at|for)|my job|my office|my boss|my company|(?:am|is) an? (?:teacher|driver|nurse|doctor|engineer|technician|policeman|soldier|cashier|waiter|waitress|seller|trader|housewife|tailor|mechanic)
+ That sounds like an important job.|Kedengarannya itu pekerjaan yang penting.
? What is the hardest part of the job?|Apa bagian tersulit dari pekerjaan itu?|hard|difficult
? What time does the work day start?|Jam berapa kerjanya mulai?|o clock|[0-9] (?:am|pm)|morning
# bola = football|soccer|futsal|world cup|goalkeeper
+ Nice! I watch football with my students, but I'm not good at it.|Asyik! Saya nonton bola dengan murid-murid, tetapi tidak jago.
? What position do you play?|Kamu main di posisi apa?|position|keeper|striker|defender|midfielder|watch
? Which team do you support?|Tim mana yang kamu dukung?|team|support|fan
# badminton = badminton
+ I play badminton every Friday, and I'm terrible at it!|Saya main badminton tiap Jumat, dan payah sekali!
? Who do you usually play with?|Biasanya kamu main dengan siapa?|with
? Can you give me one tip?|Bisa beri saya satu tips?|
# olahraga = swim(?:ming)?|run(?:ning)|jogging|gym|exercise|workout|volleyball|basketball|cycling|martial|karate|silat|chess|tennis
+ That's great for your body and your mind.|Itu bagus untuk badan dan pikiranmu.
? How often do you do it?|Seberapa sering kamu melakukannya?|every|once|twice|times
? How do you feel after that?|Bagaimana rasanya setelah itu?|feel|fresh
# musik = guitar|piano|drum|violin|sing(?:ing|er)?|songs?|music|band|concert|karaoke
+ I love music! I play the guitar when I'm bored.|Saya suka musik! Saya main gitar kalau bosan.
? What song do you like the most?|Lagu apa yang paling kamu suka?|song (?:is|called)
? Who is your favorite singer?|Siapa penyanyi kesukaanmu?|singer|by
# film = movies?|films?|drama|series|anime|cinema|netflix
+ Oh, I'm always looking for something good to watch.|Oh, saya selalu mencari tontonan yang bagus.
? What is the story about?|Ceritanya tentang apa?|about|story
? Who is your favorite character?|Siapa tokoh kesukaanmu?|character
# buku = novels?|books?|comics?|(?:i|like|love|enjoy) (?:to read|reading)|library
+ I studied books in college, so I'm happy to hear that!|Saya kuliah sastra, jadi senang mendengarnya!
? What was the last book you read?|Buku apa yang terakhir kamu baca?|last
? Do you like happy endings or sad endings?|Kamu suka akhir yang bahagia atau sedih?|ending
# gim = games?|mobile legends|playstation|gaming
+ My students play games too. They are much faster than me!|Murid saya juga main gim. Mereka jauh lebih cepat dari saya!
? Which game do you play the most?|Gim apa yang paling sering kamu mainkan?|mobile legends|called|chess
? How long do you usually play?|Biasanya kamu main berapa lama?|hours?|minutes?
# gambar = draw(?:ing)?|paint(?:ing)?|photo(?:s|graphy)?|pictures?|design(?:er|ing)?|camera
+ You have an artist's eye!|Kamu punya mata seorang seniman!
? What do you like to draw or photograph?|Apa yang suka kamu gambar atau potret?|(?:draw|paint|photos? of|pictures? of) \\w+
? Do you share your work with other people?|Apakah kamu membagikan karyamu ke orang lain?|instagram|share
# mancing = fishing|garden(?:ing)?|plants?|flowers?
+ That sounds so peaceful.|Kedengarannya tenang sekali.
? Where do you usually do it?|Biasanya kamu melakukannya di mana?|river|sea|behind|garden|home
? What do you enjoy most about it?|Apa yang paling kamu nikmati dari itu?|because
# hewan = cats?|dogs?|birds?|rabbits?|hamster|pets?|kitten|puppy
+ I love animals, but I'm afraid of geckos. Don't laugh!|Saya suka hewan, tetapi takut cicak. Jangan tertawa!
? What is its name?|Siapa namanya?|name|birds
? Is it easy to take care of?|Mudahkah merawatnya?|easy|take care
# kopi = coffee|tea
+ Now I want some coffee too!|Sekarang saya jadi ingin minum kopi!
? How many cups do you drink a day?|Berapa cangkir yang kamu minum sehari?|cups?|once|twice
? Do you like it sweet or strong?|Kamu suka yang manis atau yang kuat?|sweet|strong|sugar|bitter
# masak = cook(?:s|ed|ing)?|bake|baking|recipe
+ Mmm, I'm getting hungry!|Mmm, saya jadi lapar!
? What is the best dish you can make?|Apa masakan terbaik yang bisa kamu buat?|(?:cook|make|bake)(?:s|ed|ing)? (?:fried|soup|noodles?|rice|chicken|fish|cake|egg|soto|rendang|vegetables)
? Who taught you to cook?|Siapa yang mengajarimu memasak?|taught|teach|she cooks|he cooks|mother cook
# pedas = spicy|sambal|chili
+ Spicy food makes me cry, but I still try it!|Makanan pedas membuat saya menangis, tetapi tetap saya coba!
? How many chilies can you eat?|Berapa cabai yang sanggup kamu makan?|chil(?:i|ies)
? What do you drink after spicy food?|Kamu minum apa setelah makan pedas?|drink|milk
# makanan = fried rice|nasi|soto|rendang|bakso|noodles?|satay|sate|pecel|gado|tempe|tofu|chicken|fish|meatballs?|soup|breakfast|lunch|dinner|delicious
+ That sounds delicious!|Kedengarannya enak!
? Do you eat at home or buy it outside?|Kamu makan di rumah atau beli di luar?|at home|buy|bought|restaurant|warung|cook
? What does it taste like?|Rasanya seperti apa?|taste|sweet|salty|spicy|savory
# pantai = beach|sea|ocean|island|bali|lombok
+ I love the sound of the sea.|Saya suka suara laut.
? Can you swim in the sea?|Kamu bisa berenang di laut?|swim|swam
? Who did you go with?|Kamu pergi dengan siapa?|with|friends|family|alone|want|will|going to|would|dream|live|from|born|islands|(?:is|are) (?:an? )?(?:island|beach)|went to|went
# gunung = mountains?|hiking|climb(?:ed|ing)?|bromo|semeru|camping
+ Wow, the view must be beautiful!|Wah, pemandangannya pasti indah!
? How long does it take to reach the top?|Berapa lama untuk sampai ke puncak?|hours?
? What do you bring when you go there?|Apa yang kamu bawa kalau ke sana?|bring|brought
# liburan = holiday|vacation|trip|travel(?:l?ing|l?ed)?|tourists?|went to (?:jakarta|surabaya|malang|jogja|yogyakarta|bandung|semarang|solo|kediri|batu)
+ I love hearing about trips!|Saya suka mendengar cerita perjalanan!
? What was the best moment?|Apa momen terbaiknya?|best|want|will|going to|would|dream
? How do you like to travel, by train or by bus?|Kamu suka bepergian naik kereta atau bus?|train|bus|plane|motorcycle|car
? What do you always bring with you?|Apa yang selalu kamu bawa?|bring
# negara = japan|korea|america|england|australia|germany|malaysia|singapore|turkey|egypt|mecca|abroad|overseas|another country|other countries
+ What an exciting place to think about!|Tempat yang seru untuk dibayangkan!
? What do you want to see there first?|Apa yang ingin kamu lihat pertama di sana?|see|visit
? Do you know anyone who lives there?|Apakah kamu kenal orang yang tinggal di sana?|friend|cousin|uncle
# saudara = (?:older|younger|little|big|my|a|one|two|three|four|have) (?:brothers?|sisters?)|siblings|only child
+ I have a younger sister too. Her name is Emma.|Saya juga punya adik perempuan. Namanya Emma.
? Are you alike or very different?|Apakah kalian mirip atau sangat berbeda?|different|same|alike|only child
? What do you do when you are together?|Apa yang kalian lakukan saat bersama?|together|only child
? What is it like to be the only child?|Bagaimana rasanya jadi anak tunggal?||only child
# ibu = my (?:mother|mom|mum)
+ Your mother sounds wonderful.|Ibumu kedengarannya luar biasa.
? What does she always tell you?|Apa yang selalu dia katakan kepadamu?|says?|tells?|told
? How are you similar to her?|Apa persamaanmu dengannya?|similar|like my mother|like my mom
# ayah = my (?:father|dad)
+ Your father sounds like a good man.|Ayahmu kedengarannya orang yang baik.
? What did he teach you?|Apa yang dia ajarkan kepadamu?|taught|teach
? What do you two talk about?|Apa yang biasa kalian obrolkan?|talk
# kakek = grand(?:father|mother|pa|ma|parents)
+ Grandparents have the best stories.|Kakek dan nenek punya cerita terbaik.
? What story do they tell you?|Cerita apa yang mereka ceritakan kepadamu?|story|stories|tell
? How often do you visit them?|Seberapa sering kamu mengunjungi mereka?|visit|every|live with
# pacar = girlfriend|boyfriend|my (?:wife|husband)|fall in love|fell in love
+ Oh, that's sweet!|Oh, manis sekali!
? How did you two meet?|Bagaimana kalian bertemu?|met
? What do you like about each other?|Apa yang kalian suka dari satu sama lain?|like about
# teman = my (?:best |close |old )?friends?|(?:best|close) friend|roommates?|classmates?
+ Good friends make life easier.|Teman baik membuat hidup lebih mudah.
? How did you become friends?|Bagaimana kalian menjadi teman?|met|since|become|became
? What do you usually do together?|Apa yang biasa kalian lakukan bersama?|together|play|hang out
# anak = children|kids|teach(?:es|ing)?|students
+ Children always ask the best questions.|Anak-anak selalu punya pertanyaan terbaik.
? What is the funniest thing a child has told you?|Apa ucapan terlucu dari seorang anak kepadamu?|funny
? What do they like to learn?|Apa yang suka mereka pelajari?|learn
# ibadah = pray(?:ed|ing|er)?|mosque|church|ramadan|fasting|eid|quran|koran|islamic|christmas
+ I like how calm it feels in Pare at that time.|Saya suka suasana Pare yang tenang di saat seperti itu.
? How does it make you feel?|Bagaimana perasaanmu?|feel|calm
? Do you do it with your family?|Apakah kamu melakukannya bersama keluarga?|family|together
# ponsel = phone|social media|instagram|tiktok|youtube|whatsapp|internet|apps?
+ I should use my phone less too!|Saya juga harus mengurangi main ponsel!
? How many hours a day do you use it?|Berapa jam sehari kamu memakainya?|hours?
? What do you usually watch or read there?|Apa yang biasa kamu tonton atau baca di sana?|watch|read
# bangun = (?:wake|woke|get|got) up
+ Mornings are hard for me without coffee!|Pagi hari itu berat bagi saya tanpa kopi!
? What is the first thing you do after that?|Apa yang pertama kamu lakukan setelah itu?|then|after that|first
? Do you need an alarm?|Apakah kamu butuh alarm?|alarm
# motor = motorcycles?|motorbike|bicycle|bike|cars?|driv(?:e|ing)
+ I ride an old bicycle to work every day.|Saya naik sepeda tua ke tempat kerja setiap hari.
? How long is your trip every day?|Berapa lama perjalananmu setiap hari?|minutes?|hours?
? Is the traffic bad there?|Apakah lalu lintasnya padat di sana?|traffic
# uang = money|expensive|cheap|saving|save|salary
+ Money is always a big topic, isn't it?|Uang memang selalu jadi topik besar, ya?
? What are you saving for?|Kamu menabung untuk apa?|sav(?:e|ing) .*for|buy
? What was the last thing you bought?|Apa yang terakhir kamu beli?|bought
# cuaca = rain(?:y|ing|ed)?|hot|sunny|windy|flood|weather
+ In Portland it rains almost all year, so I understand!|Di Portland hampir sepanjang tahun hujan, jadi saya mengerti!
? What do you do on days like that?|Apa yang kamu lakukan di hari seperti itu?|stay|when it
? Which season do you like more?|Musim apa yang lebih kamu suka?|season
# pare = pare
+ Oh, we are neighbors! I live in Pare too.|Oh, kita bertetangga! Saya juga tinggal di Pare.
? What do you like about this town?|Apa yang kamu suka dari kota ini?|like|because
? Where do you like to eat here?|Kamu suka makan di mana di sini?|eat|warung
# desa = village|countryside|small town
+ I love quiet places like that.|Saya suka tempat tenang seperti itu.
? What do people do there in the evening?|Apa yang dilakukan orang di sana pada sore hari?|evening|night
? What is the best thing about it?|Apa hal terbaik dari tempat itu?|best|quiet|because
# kota = (?:live|lives|lived|stay|born|grew up) in|(?:am|come|is) from|my (?:city|town|hometown)
+ I'd like to visit it one day!|Saya ingin ke sana suatu hari!
? What is it famous for?|Terkenal dengan apa?|famous
? How long have you lived there?|Sudah berapa lama kamu tinggal di sana?|years?|months?|since
? What should I see there first?|Apa yang harus saya lihat pertama di sana?|see
# rencana = (?:want|hope|plan|would like|going) to (?:be|become|go|get|buy|open|work|study|build|visit|make|have|continue|speak|travel)|my (?:dream|goal|plan|target)
+ I like that plan!|Saya suka rencana itu!
? What is your first step?|Apa langkah pertamamu?|first
? What makes it important to you?|Kenapa itu penting untukmu?|because|important
? When do you want to start?|Kapan kamu mau mulai?|tomorrow|next|soon|tonight
# setuju* = (?:i )?(?:do not |dis)?agree|i think|in my opinion|i believe
+ That's an interesting way to see it.|Itu cara pandang yang menarik.
? What makes you think so?|Apa yang membuatmu berpikir begitu?|because|reason
? Can you give me an example from your life?|Bisa beri contoh dari hidupmu?|example|when i|last
# senang = happy|excited|glad|proud|amazing|wonderful|fun|enjoy(?:ed)?
+ I can hear the smile in your voice!|Saya bisa mendengar senyum di suaramu!
? What was the best part?|Apa bagian terbaiknya?|best|because
? Who was there with you?|Siapa yang bersamamu waktu itu?|with
# suka = (?:like|love|favorite)
+ Good choice!|Pilihan yang bagus!
? What do you like most about it?|Apa yang paling kamu suka dari itu?|because|most
? When did you start to like it?|Kapan kamu mulai menyukainya?|since|when i
# kemarin = yesterday|last (?:night|week|month|year)|ago
+ Tell me more, I want to know the whole story!|Ceritakan lagi, saya ingin tahu seluruh ceritanya!
? What happened next?|Lalu apa yang terjadi?|then|next
? How did you feel about it?|Bagaimana perasaanmu tentang itu?|felt|feel|happy|sad`;
  const cut = (s) => s.split("|").map((x) => x.trim());
  const list = [];
  TEXT.trim().split("\n").forEach((line) => {
    if (line[0] === "#") { const m = line.match(/^# (\w+)(\*?) = (.+)$/); list.push({ id: m[1], always: !!m[2], re: new RegExp(`\\b(?:${m[3]})\\b`), say: [], ask: [] }); return; }
    const x = list[list.length - 1];
    if (line[0] === "+") { const [en, id] = cut(line.slice(1)); x.say.push([en, id]); return; }
    // Kolom ketiga dan keempat adalah pola yang juga memakai garis tegak, jadi dipisah dengan "||" untuk syarat "hanya kalau".
    const [head, need = ""] = line.slice(1).split("||"), [en, id, ...skip] = cut(head);
    x.ask.push({ say: [en, id], skip: skip.join("|"), need });
  });
  list.forEach((x) => x.ask.forEach((q) => { q.skip = q.skip ? new RegExp(`\\b(?:${q.skip})`) : null; q.need = q.need ? new RegExp(`\\b(?:${q.need.trim()})\\b`) : null; }));
  // Pertanyaan yang tidak ada di daftar: Alex jujur, lalu mengembalikan pertanyaannya.
  const DUNNO = [["Good question! I have to think about that one. What about you?", "Pertanyaan bagus! Saya harus memikirkannya dulu. Kalau kamu?"], ["Let me think about that for a while. What is your answer?", "Biar saya pikirkan sebentar. Kalau jawabanmu apa?"]];
  const SMALL = new Set("a an the is are was were do does did you your it of to in on at for and or what who how when where why which with there that this have has can will would like most best me i my about any".split(" "));
  const heavy = (t) => t.toLowerCase().replace(/[^a-z ]/g, " ").split(/\s+/).filter((w) => w && !SMALL.has(w));
  /** Pertanyaan yang isinya mirip dengan pertanyaan yang sudah ada di hari itu. */
  function alike(a, b) { const x = heavy(a), y = new Set(heavy(b)); return x.length ? x.filter((w) => y.has(w)).length / x.length >= 0.6 : a === b; }
  /** Kabar yang tidak pantas dilewati begitu saja: selalu ditanya lebih lanjut, walaupun baru saja ada pertanyaan tambahan. */
  const HEAVY = new Set(["duka", "kecelakaan", "sakit", "kehilangan", "gagal", "berhasil"]);
  const NOT = /\b(?:not|never|nobody|nothing|no)\b/;

  /** sentences: ucapan user per kalimat, sudah dinormalkan. Hasilnya {topic, say, ask}, atau null kalau tidak ada yang cocok. */
  function find(sentences, { asked = [], coming = [], used = [] } = {}) {
    const all = sentences.join(" ");
    for (const x of list) {
      const s = sentences.find((t) => x.re.test(t) && (x.always || !NOT.test(t)));
      if (!s) continue;
      const q = x.ask.find((o) => !(o.skip && o.skip.test(all)) && !(o.need && !o.need.test(all)) && !asked.includes(o.say[0]) && !coming.some((c) => alike(o.say[0], c)));
      const say = x.say.find((o) => !used.includes(o[0]));
      if (!q && !say) continue;
      return { topic: x.id, say: say || null, ask: q ? q.say : null, heavy: HEAVY.has(x.id) };
    }
    return null;
  }
  return { list, find, DUNNO, alike };
})();

if (typeof module !== "undefined") module.exports = SAMBUNG;
