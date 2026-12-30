/* Soal harian Speaking: 31 paket, masing-masing 20 soal. Semuanya membuat kalimat sendiri.
   A = ucapkan dalam bahasa Inggris:  A|Indonesia|Inggris / pilihan lain
   J = jawab dengan kalimatmu:        J|pertanyaan|artinya|contoh jawaban|artinya
   P = pakai pola ini:                P|pola / pilihan lain|tugasnya|contoh|artinya
   T = kamu yang bertanya:            T|tugasnya|pertanyaan / pilihan lain
   Setelah mengubahnya jalankan: node uji/uji-harian.js. Contohnya juga harus direkam untuk web. */
const HARIAN = (() => {
  "use strict";
  const SETS = [];
  const paket = (title, point, text) => {
    const n = SETS.length + 1;
    const items = text.trim().split("\n").map((line, i) => {
      const [k, ...c] = line.split("|").map((x) => x.trim());
      const id = `${n}.${i + 1}`, all = (t) => t.split(" / ");
      if (k === "A") return { id, kind: "arti", ask: c[0], ok: all(c[1]) };
      if (k === "T") return { id, kind: "tanya", ask: c[0], ok: all(c[1]) };
      if (k === "J") return { id, kind: "jawab", q: [c[0], c[1]], model: [c[2], c[3]] };
      return { id, kind: "pola", start: c[0], ask: c[1], model: [c[2], c[3]] };
    });
    SETS.push({ n, title, point, items });
  };

  paket("Kenalan", "am, is, are", `
A|Saya dari Lamongan.|I am from Lamongan. / I come from Lamongan.
A|Umur saya dua puluh dua tahun.|I am twenty-two years old. / I am twenty-two.
J|Where are you from?|Kamu dari mana?|I am from Lamongan, a small city in East Java.|Aku dari Lamongan, kota kecil di Jawa Timur.
A|Dia (perempuan) seorang guru.|She is a teacher.
P|I am a / I am an|Sebutkan pekerjaan atau statusmu sekarang.|I am a student at an engineering school.|Aku mahasiswa di sekolah teknik.
T|Tanyakan nama Alex.|What is your name? / May I know your name? / Can I know your name?
J|What do you do every day?|Apa kegiatanmu setiap hari?|I study English in the morning and help my family in the afternoon.|Aku belajar bahasa Inggris pagi hari dan membantu keluarga sore hari.
A|Kami bukan orang Jakarta.|We are not from Jakarta. / We aren't from Jakarta. / We do not come from Jakarta.
A|Orang tua saya sangat baik.|My parents are very kind. / My parents are very nice.
J|What is your best friend like?|Sahabatmu orangnya seperti apa?|My best friend is funny, and he always helps me.|Sahabatku lucu, dan dia selalu membantuku.
P|I am good at|Sebutkan satu hal yang kamu kuasai.|I am good at playing badminton.|Aku pandai main badminton.
T|Tanyakan di mana Alex tinggal.|Where do you live?
A|Nama kakak laki-laki saya Dimas.|My older brother's name is Dimas. / My brother's name is Dimas. / My big brother's name is Dimas.
J|What makes you happy?|Apa yang membuatmu senang?|I am happy when I eat with my family.|Aku senang waktu makan bersama keluarga.
P|I am not good at|Sebutkan satu hal yang belum kamu kuasai.|I am not good at cooking.|Aku tidak pandai memasak.
A|Saya masih lajang.|I am still single. / I am single.
J|Why do you want to learn English?|Kenapa kamu mau belajar bahasa Inggris?|I want to learn English because I need it for my job.|Aku mau belajar bahasa Inggris karena aku membutuhkannya untuk pekerjaan.
T|Tanyakan apakah Alex seorang guru.|Are you a teacher?
P|People say that I am|Kata orang, kamu orangnya seperti apa?|People say that I am quiet but friendly.|Kata orang, aku pendiam tetapi ramah.
J|How are you feeling today?|Bagaimana perasaanmu hari ini?|I feel good today because I slept well.|Hari ini aku merasa enak karena tidurku nyenyak.`);

  paket("Kegiatan sehari-hari", "kebiasaan, tanpa am", `
A|Saya bangun jam lima pagi.|I wake up at five in the morning. / I get up at five in the morning. / I wake up at five. / I get up at five.
A|Saya selalu sarapan di rumah.|I always have breakfast at home. / I always eat breakfast at home.
J|What do you do after you wake up?|Apa yang kamu lakukan setelah bangun?|I drink some water, and then I take a shower.|Aku minum air, lalu mandi.
A|Saya tidak minum kopi.|I do not drink coffee. / I don't drink coffee.
P|I usually|Ceritakan kebiasaanmu di pagi hari.|I usually clean my room before breakfast.|Biasanya aku membersihkan kamar sebelum sarapan.
T|Tanyakan jam berapa Alex bangun.|What time do you wake up? / What time do you get up? / When do you wake up?
J|How do you go to school or work?|Kamu berangkat sekolah atau kerja naik apa?|I go to campus by motorcycle.|Aku ke kampus naik motor.
A|Kami makan malam bersama setiap hari.|We have dinner together every day. / We eat dinner together every day.
P|I never|Sebutkan hal yang tidak pernah kamu lakukan.|I never smoke because it is bad for my health.|Aku tidak pernah merokok karena buruk untuk kesehatanku.
J|What do you usually do on Sunday?|Biasanya kamu ngapain hari Minggu?|I usually visit my grandmother on Sunday.|Biasanya aku mengunjungi nenek hari Minggu.
A|Saya belajar bahasa Inggris dua jam sehari.|I study English for two hours a day. / I study English two hours a day. / I learn English for two hours a day. / I study English for two hours every day.
T|Tanyakan apakah Alex suka memasak.|Do you like cooking? / Do you like to cook?
A|Mereka bekerja di malam hari.|They work at night.
J|What time do you go to bed?|Kamu tidur jam berapa?|I go to bed at ten because I get up early.|Aku tidur jam sepuluh karena bangun pagi.
P|After dinner, I|Ceritakan kegiatanmu setelah makan malam.|After dinner, I watch a movie with my sister.|Setelah makan malam, aku menonton film dengan adikku.
A|Saya sering lupa membawa payung.|I often forget to bring my umbrella. / I often forget to bring an umbrella. / I often forget my umbrella.
J|Who do you talk to every day?|Kamu mengobrol dengan siapa setiap hari?|I talk to my mother every day.|Aku mengobrol dengan ibuku setiap hari.
T|Tanyakan apa yang Alex lakukan di waktu luang.|What do you do in your free time? / What do you usually do in your free time?
P|Once a week, I|Sebutkan kegiatan yang kamu lakukan seminggu sekali.|Once a week, I play football with my friends.|Seminggu sekali aku main bola dengan teman-teman.
J|What do you do when you are bored?|Kamu ngapain kalau bosan?|I listen to music when I am bored.|Aku mendengarkan musik kalau bosan.`);

  paket("Orang di sekitarku", "he dan she, kata kerjanya ditambah s", `
A|Ayah saya bekerja di sawah.|My father works in the rice field. / My father works in a rice field. / My father works in the rice fields. / My dad works in the rice field.
A|Dia (laki-laki) suka ikan bakar.|He likes grilled fish.
J|What does your mother do?|Apa pekerjaan ibumu?|My mother sells vegetables at the market.|Ibuku berjualan sayur di pasar.
A|Adik perempuan saya tidak makan daging.|My sister does not eat meat. / My sister doesn't eat meat. / My little sister doesn't eat meat. / My younger sister doesn't eat meat.
P|My father always|Ceritakan kebiasaan ayahmu.|My father always drinks coffee after dinner.|Ayahku selalu minum kopi setelah makan malam.
T|Tanyakan apakah adik Alex tinggal di Portland.|Does your sister live in Portland?
J|What does your best friend like to do?|Sahabatmu suka ngapain?|He likes to play guitar and sing.|Dia suka main gitar dan menyanyi.
A|Dia (perempuan) punya dua anak.|She has two children. / She has two kids.
P|My mother never|Sebutkan hal yang tidak pernah dilakukan ibumu.|My mother never wakes up late.|Ibuku tidak pernah bangun kesiangan.
J|Who is the funniest person in your family?|Siapa orang paling lucu di keluargamu?|My uncle is the funniest because he tells jokes every day.|Pamanku yang paling lucu karena dia melucu setiap hari.
A|Kakek saya berjalan kaki setiap pagi.|My grandfather walks every morning. / My grandpa walks every morning. / My grandfather goes for a walk every morning.
T|Tanyakan pekerjaan adik Alex.|What does your sister do? / What is your sister's job?
A|Dia (laki-laki) pergi ke kantor naik kereta.|He goes to the office by train. / He goes to work by train. / He takes the train to work.
J|What does your teacher do well?|Apa yang dilakukan gurumu dengan baik?|My teacher explains everything slowly and clearly.|Guruku menjelaskan semuanya pelan dan jelas.
P|She looks / He looks|Ceritakan penampilan seseorang yang kamu kenal.|She looks young, but she is already forty.|Dia kelihatan muda, padahal sudah empat puluh.
A|Teman saya ingin menjadi dokter.|My friend wants to be a doctor. / My friend wants to become a doctor.
J|How does your family spend the weekend?|Bagaimana keluargamu menghabiskan akhir pekan?|My family cooks together and eats in the garden.|Keluargaku memasak bersama dan makan di kebun.
T|Tanyakan apakah ibu Alex bisa bahasa Indonesia.|Does your mother speak Indonesian? / Can your mother speak Indonesian? / Does your mom speak Indonesian?
P|My best friend helps me|Ceritakan bagaimana sahabatmu membantumu.|My best friend helps me when I have a problem.|Sahabatku membantuku kalau aku punya masalah.
J|Who do you want to be like, and why?|Kamu ingin seperti siapa, dan kenapa?|I want to be like my grandmother because she never gives up.|Aku ingin seperti nenekku karena dia tidak pernah menyerah.`);

  paket("Rumah dan lingkungan", "there is dan there are", `
A|Ada dua masjid di dekat rumah saya.|There are two mosques near my house.
A|Ada satu pohon besar di depan rumah.|There is a big tree in front of the house. / There is a big tree in front of my house. / There is one big tree in front of the house.
J|What is there near your house?|Ada apa di dekat rumahmu?|There is a small market and a school near my house.|Ada pasar kecil dan sekolah di dekat rumahku.
A|Di desa saya tidak ada bioskop.|There is no cinema in my village. / There isn't a cinema in my village. / There is not a cinema in my village. / There is no movie theater in my village.
P|In my room, there is / In my room, there are|Sebutkan isi kamarmu.|In my room, there is a bed and a small desk.|Di kamarku ada tempat tidur dan meja kecil.
T|Tanyakan apakah ada bank di dekat sini.|Is there a bank near here? / Is there a bank around here? / Is there any bank near here?
J|What do you like about your neighborhood?|Apa yang kamu suka dari lingkunganmu?|I like it because it is quiet and the people are friendly.|Aku suka karena tenang dan orang-orangnya ramah.
A|Rumah kami punya tiga kamar.|Our house has three rooms. / Our house has three bedrooms.
P|I live near|Ceritakan rumahmu dekat dengan apa.|I live near the river, so it is cool in the evening.|Aku tinggal dekat sungai, jadi sore harinya sejuk.
J|How many people live in your house?|Berapa orang yang tinggal di rumahmu?|There are five people in my house.|Ada lima orang di rumahku.
A|Ada banyak motor di jalan ini.|There are many motorcycles on this street. / There are a lot of motorcycles on this street. / There are many motorcycles on this road. / There are a lot of motorcycles on this road.
T|Tanyakan ada berapa murid di kelas Alex.|How many students are there in your class? / How many students are in your class? / How many students do you have in your class?
A|Dapurnya ada di belakang rumah.|The kitchen is behind the house. / The kitchen is at the back of the house.
J|Which room do you like most in your house?|Ruangan mana yang paling kamu suka di rumahmu?|I like the kitchen most because my mother is always there.|Aku paling suka dapur karena ibuku selalu di sana.
P|There is no|Sebutkan sesuatu yang belum ada di daerahmu.|There is no train station in my town.|Di kotaku tidak ada stasiun kereta.
A|Tetangga saya sangat ramah.|My neighbors are very friendly. / My neighbor is very friendly.
J|Is your village quiet or noisy?|Desamu tenang atau ramai?|It is quiet at night, but it is noisy in the morning.|Malam hari tenang, tetapi pagi hari ramai.
T|Tanyakan seperti apa rumah Alex.|What is your house like? / What does your house look like?
P|I want to live|Kamu ingin tinggal di mana?|I want to live near the beach someday.|Suatu hari aku ingin tinggal di dekat pantai.
J|What should your town have?|Kotamu sebaiknya punya apa?|My town should have a big park for children.|Kotaku sebaiknya punya taman besar untuk anak-anak.`);

  paket("Kemarin", "kata kerja bentuk lampau", `
A|Kemarin saya pergi ke pasar.|I went to the market yesterday. / Yesterday I went to the market.
A|Tadi malam kami menonton film.|We watched a movie last night. / Last night we watched a movie. / We watched a film last night.
J|What did you eat yesterday?|Kemarin kamu makan apa?|I ate fried rice with an egg yesterday.|Kemarin aku makan nasi goreng dengan telur.
A|Dia (perempuan) tidak datang kemarin.|She did not come yesterday. / She didn't come yesterday.
P|Yesterday I|Ceritakan satu hal yang kamu lakukan kemarin.|Yesterday I helped my father in the garden.|Kemarin aku membantu ayah di kebun.
T|Tanyakan apa yang Alex lakukan tadi malam.|What did you do last night?
J|Who did you meet yesterday?|Kemarin kamu bertemu siapa?|I met my old friend at a coffee shop.|Aku bertemu teman lama di warung kopi.
A|Saya membeli sepatu baru minggu lalu.|I bought new shoes last week. / Last week I bought new shoes. / I bought a new pair of shoes last week.
P|Last night I was|Ceritakan keadaanmu tadi malam.|Last night I was very tired, so I went to bed early.|Tadi malam aku sangat lelah, jadi aku tidur lebih awal.
J|What time did you go to sleep last night?|Jam berapa kamu tidur tadi malam?|I went to sleep at eleven because I had homework.|Aku tidur jam sebelas karena ada PR.
A|Mereka tiba dua jam yang lalu.|They arrived two hours ago. / They came two hours ago.
T|Tanyakan apakah Alex tidur nyenyak.|Did you sleep well? / Did you sleep well last night?
A|Hujannya sangat deras tadi pagi.|It rained very hard this morning. / It rained heavily this morning. / The rain was very heavy this morning. / It rained very heavily this morning.
J|What was the best part of your week?|Apa bagian terbaik dari minggumu?|The best part was dinner with my cousins.|Bagian terbaiknya makan malam dengan para sepupuku.
P|I didn't|Sebutkan sesuatu yang tidak sempat kamu lakukan kemarin.|I didn't study yesterday because I was sick.|Kemarin aku tidak belajar karena sakit.
A|Saya lupa mengunci pintu.|I forgot to lock the door.
J|Did you help anyone this week?|Minggu ini kamu membantu seseorang?|Yes, I helped my neighbor carry her bags.|Ya, aku membantu tetanggaku membawa tasnya.
T|Tanyakan ke mana Alex pergi minggu lalu.|Where did you go last week?
P|Two years ago, I|Ceritakan hidupmu dua tahun lalu.|Two years ago, I lived with my grandparents.|Dua tahun lalu aku tinggal dengan kakek dan nenek.
J|What did you learn this week?|Apa yang kamu pelajari minggu ini?|I learned ten new verbs and a new song.|Aku belajar sepuluh verb baru dan satu lagu baru.`);

  paket("Makanan", "suka dan tidak suka", `
A|Saya suka makanan pedas.|I like spicy food. / I love spicy food.
A|Adik saya tidak suka sayur.|My brother does not like vegetables. / My brother doesn't like vegetables. / My sister does not like vegetables. / My sister doesn't like vegetables. / My little brother doesn't like vegetables. / My little sister doesn't like vegetables.
J|What is your favorite food?|Apa makanan kesukaanmu?|My favorite food is soto because it is warm and fresh.|Makanan kesukaanku soto karena hangat dan segar.
A|Soto ini rasanya enak sekali.|This soto tastes very good. / This soto is very delicious. / This soto is delicious. / This soto tastes really good. / This soto is very good. / This soto tastes delicious.
P|I prefer|Kamu lebih suka teh atau kopi? Pakai pola ini.|I prefer tea to coffee.|Aku lebih suka teh daripada kopi.
T|Tanyakan makanan kesukaan Alex.|What is your favorite food? / What food do you like? / What food do you like most?
J|What can you cook?|Kamu bisa masak apa?|I can cook fried rice and boiled eggs.|Aku bisa masak nasi goreng dan telur rebus.
A|Kopi ini terlalu manis.|This coffee is too sweet.
P|I can't eat|Sebutkan makanan yang tidak bisa kamu makan.|I can't eat shrimp because I am allergic to it.|Aku tidak bisa makan udang karena alergi.
J|What did you have for breakfast today?|Kamu sarapan apa hari ini?|I had rice and chicken for breakfast.|Aku sarapan nasi dan ayam.
A|Tolong jangan pakai gula.|No sugar, please. / Without sugar, please. / Please do not add sugar. / Please don't add sugar. / Please don't put sugar in it.
T|Tanyakan apakah Alex mau makan siang bersama.|Do you want to have lunch together? / Do you want to have lunch with me? / Would you like to have lunch with me? / Would you like to have lunch together? / Do you want to eat lunch together?
A|Kami minum es teh setiap siang.|We drink iced tea every afternoon. / We drink iced tea every day at noon. / We drink ice tea every afternoon.
J|Which food from your city should tourists try?|Makanan apa dari kotamu yang harus dicoba turis?|They should try soto because it is famous in my city.|Mereka harus mencoba soto karena terkenal di kotaku.
P|It tastes|Ceritakan rasa makanan yang terakhir kamu makan.|It tastes a little salty, but I like it.|Rasanya agak asin, tetapi aku suka.
A|Berapa harga satu porsi?|How much is one portion? / How much is it for one portion? / How much is one plate? / How much does one portion cost? / How much is a portion?
J|Do you like eating at home or at a restaurant?|Kamu suka makan di rumah atau di restoran?|I like eating at home because it is cheaper.|Aku suka makan di rumah karena lebih murah.
T|Tanyakan apakah makanannya pedas.|Is the food spicy? / Is it spicy?
P|When I was a child, I|Ceritakan makananmu waktu kecil.|When I was a child, I ate a lot of candy.|Waktu kecil aku banyak makan permen.
J|What do you drink when it is hot?|Kamu minum apa kalau cuaca panas?|I drink cold water with lemon.|Aku minum air dingin dengan lemon.`);

  paket("Belanja", "how much dan how many", `
A|Berapa harga baju ini?|How much is this shirt? / How much does this shirt cost? / How much is this T-shirt?
A|Saya mau membeli dua botol air.|I want to buy two bottles of water. / I would like to buy two bottles of water. / I'd like two bottles of water.
J|What did you buy last week?|Apa yang kamu beli minggu lalu?|I bought a notebook and three pens.|Aku membeli buku catatan dan tiga pulpen.
A|Sepatu ini terlalu kecil.|These shoes are too small.
P|I'm looking for|Kamu di toko. Katakan kamu mencari apa.|I'm looking for a blue jacket.|Saya mencari jaket biru.
T|Tanyakan apakah ada ukuran yang lebih besar.|Do you have a bigger size? / Do you have a larger size? / Is there a bigger size? / Do you have this in a bigger size?
J|Do you like shopping online? Why?|Kamu suka belanja online? Kenapa?|Yes, I like it because it is fast and cheap.|Ya, aku suka karena cepat dan murah.
A|Saya tidak punya banyak uang.|I do not have much money. / I don't have much money. / I do not have a lot of money. / I don't have a lot of money.
P|It costs|Sebutkan harga barang yang sering kamu beli.|It costs ten thousand rupiah for one portion.|Harganya sepuluh ribu rupiah satu porsi.
J|What is the most expensive thing you own?|Apa barang termahal yang kamu punya?|It is my laptop, and I saved money for a year to buy it.|Laptopku, dan aku menabung setahun untuk membelinya.
A|Boleh saya coba jaket ini?|Can I try this jacket? / Can I try on this jacket? / May I try this jacket? / May I try on this jacket? / Can I try this jacket on?
T|Tanyakan berapa banyak uang yang Alex bawa.|How much money do you have? / How much money do you bring? / How much money did you bring?
A|Dia (perempuan) menghabiskan terlalu banyak uang.|She spends too much money. / She spent too much money.
J|How do you save money?|Bagaimana caramu menghemat uang?|I save money by cooking at home.|Aku menghemat uang dengan memasak di rumah.
P|I need|Sebutkan barang yang kamu butuhkan dan alasannya.|I need a new bag because my old one is broken.|Aku butuh tas baru karena yang lama rusak.
A|Bisa kurang sedikit harganya?|Can you lower the price a little? / Can you make it a little cheaper? / Can you make it cheaper? / Can you give me a discount? / Could you make it a little cheaper?
J|Where do you usually buy your clothes?|Biasanya kamu beli baju di mana?|I usually buy my clothes at the market near my house.|Biasanya aku beli baju di pasar dekat rumah.
T|Tanyakan toko itu buka jam berapa.|What time does the shop open? / What time does the store open? / When does the shop open? / When does the store open?
P|If I had a lot of money, I would|Khayalkan kamu punya banyak uang.|If I had a lot of money, I would build a house for my parents.|Kalau aku punya banyak uang, aku akan membangun rumah untuk orang tuaku.
J|Is it better to buy new things or used things?|Lebih baik beli barang baru atau bekas?|I think used things are better because they are cheaper.|Menurutku barang bekas lebih baik karena lebih murah.`);

  paket("Hobi", "suka, menikmati, dan bentuk -ing", `
A|Hobi saya membaca novel.|My hobby is reading novels.
A|Saya menikmati bermain gitar.|I enjoy playing the guitar. / I enjoy playing guitar.
J|What do you enjoy doing in the evening?|Apa yang kamu nikmati di malam hari?|I enjoy walking around my village with my brother.|Aku menikmati jalan-jalan keliling desa dengan kakakku.
A|Dia (laki-laki) pandai menggambar.|He is good at drawing.
P|I enjoy|Sebutkan kegiatan yang kamu nikmati.|I enjoy watching football with my father.|Aku menikmati nonton bola dengan ayah.
T|Tanyakan hobi Alex.|What is your hobby? / What are your hobbies?
J|How often do you exercise?|Seberapa sering kamu olahraga?|I exercise three times a week.|Aku olahraga tiga kali seminggu.
A|Saya tertarik belajar fotografi.|I am interested in learning photography. / I am interested in photography. / I'm interested in studying photography.
P|I started / I began|Kapan kamu mulai hobimu?|I started playing chess when I was ten.|Aku mulai main catur waktu umur sepuluh.
J|What new hobby do you want to try?|Hobi baru apa yang ingin kamu coba?|I want to try fishing because it looks relaxing.|Aku ingin mencoba memancing karena kelihatannya santai.
A|Bermain sepak bola membuat saya senang.|Playing football makes me happy. / Playing soccer makes me happy.
T|Tanyakan apakah Alex bisa main gitar.|Can you play the guitar? / Can you play guitar? / Do you play the guitar? / Do you play guitar?
A|Kami berenang setiap hari Sabtu.|We swim every Saturday. / We go swimming every Saturday. / We swim on Saturdays.
J|What kind of music do you like?|Kamu suka musik apa?|I like slow songs because they help me relax.|Aku suka lagu pelan karena membuatku santai.
P|In my free time, I|Ceritakan kegiatanmu di waktu luang.|In my free time, I take pictures of birds.|Di waktu luang aku memotret burung.
A|Saya berhenti bermain game tahun lalu.|I stopped playing games last year. / Last year I stopped playing games. / I stopped playing video games last year.
J|Is your hobby expensive?|Hobimu mahal?|No, my hobby is cheap because I only need a ball.|Tidak, hobiku murah karena aku hanya butuh bola.
T|Tanyakan seberapa sering Alex main badminton.|How often do you play badminton?
P|My friends and I like|Ceritakan kesukaanmu bersama teman-teman.|My friends and I like cycling in the morning.|Aku dan teman-temanku suka bersepeda di pagi hari.
J|What did you like to do when you were a child?|Waktu kecil kamu suka ngapain?|I liked to climb trees when I was a child.|Waktu kecil aku suka memanjat pohon.`);

  paket("Sekarang sedang apa", "am, is, are dan bentuk -ing", `
A|Saya sedang belajar bahasa Inggris.|I am studying English. / I am learning English. / I'm studying English now. / I'm learning English now.
A|Ibu saya sedang memasak di dapur.|My mother is cooking in the kitchen. / My mom is cooking in the kitchen.
J|What are you doing right now?|Kamu sedang ngapain sekarang?|I am sitting in my room and talking to you.|Aku sedang duduk di kamar dan mengobrol denganmu.
A|Mereka tidak sedang tidur.|They are not sleeping. / They aren't sleeping.
P|Right now, I am|Ceritakan yang sedang kamu kerjakan minggu ini.|Right now, I am working on my final project.|Sekarang aku sedang mengerjakan tugas akhir.
T|Tanyakan Alex sedang apa.|What are you doing? / What are you doing now? / What are you doing right now?
J|What is your family doing now?|Keluargamu sedang apa sekarang?|My father is working, and my mother is watching TV.|Ayahku sedang bekerja, dan ibuku menonton TV.
A|Di luar sedang hujan.|It is raining outside. / It is raining.
P|I'm trying to|Sebutkan hal yang sedang kamu usahakan.|I'm trying to speak English every day.|Aku berusaha berbicara bahasa Inggris setiap hari.
J|What book or video are you enjoying these days?|Buku atau video apa yang sedang kamu nikmati akhir-akhir ini?|I am watching videos about electric cars.|Aku sedang menonton video tentang mobil listrik.
A|Dia (perempuan) sedang menunggu bus.|She is waiting for the bus. / She is waiting for a bus.
T|Tanyakan kenapa Alex tertawa.|Why are you laughing?
A|Kami sedang mencari hotel murah.|We are looking for a cheap hotel.
J|What are you wearing today?|Kamu pakai apa hari ini?|I am wearing a black shirt and jeans.|Aku memakai kaus hitam dan celana jin.
P|I'm getting better at|Kamu makin pandai dalam hal apa?|I'm getting better at listening to English.|Aku makin pandai menyimak bahasa Inggris.
A|Ponsel saya sedang diisi daya.|My phone is charging. / My phone is being charged.
J|What are you saving money for?|Kamu menabung untuk apa?|I am saving money for a trip to Bali.|Aku menabung untuk pergi ke Bali.
T|Tanyakan Alex sedang mendengarkan lagu apa.|What song are you listening to? / What are you listening to?
P|Today I feel|Ceritakan perasaanmu hari ini dan sebabnya.|Today I feel excited because my friend is coming.|Hari ini aku bersemangat karena temanku datang.
J|What is the weather like today?|Cuacanya bagaimana hari ini?|It is cloudy, but it is not raining.|Mendung, tetapi tidak hujan.`);

  paket("Rencana", "will dan going to", `
A|Besok saya akan pergi ke Surabaya.|I will go to Surabaya tomorrow. / Tomorrow I will go to Surabaya. / I am going to go to Surabaya tomorrow. / I'm going to Surabaya tomorrow.
A|Kami akan menikah tahun depan.|We will get married next year. / We are going to get married next year. / We are getting married next year.
J|What are you going to do this weekend?|Akhir pekan ini kamu mau ngapain?|I am going to visit my aunt in Malang.|Aku mau mengunjungi bibiku di Malang.
A|Saya ingin bekerja di perusahaan besar.|I want to work in a big company. / I want to work at a big company. / I want to work for a big company.
P|I'm going to|Sebutkan rencanamu besok.|I'm going to clean my room tomorrow.|Besok aku mau membersihkan kamar.
T|Tanyakan rencana Alex untuk besok.|What are you going to do tomorrow? / What will you do tomorrow? / What are your plans for tomorrow? / What is your plan for tomorrow? / What are you doing tomorrow?
J|Where will you be in five years?|Lima tahun lagi kamu di mana?|I will be an engineer in a big city.|Aku akan jadi insinyur di kota besar.
A|Mereka tidak akan datang malam ini.|They will not come tonight. / They won't come tonight. / They are not going to come tonight. / They are not coming tonight.
P|I hope I can|Sebutkan harapanmu.|I hope I can get a scholarship next year.|Semoga tahun depan aku bisa dapat beasiswa.
J|What do you want to learn next?|Setelah ini kamu ingin belajar apa?|I want to learn how to drive a car.|Aku ingin belajar menyetir mobil.
A|Saya akan meneleponmu nanti malam.|I will call you tonight. / I'll call you tonight. / I will call you later tonight.
T|Tanyakan apakah Alex akan pulang ke Portland.|Will you go back to Portland? / Are you going back to Portland? / Will you go home to Portland? / Are you going to go back to Portland? / Will you return to Portland?
A|Kalau hujan, saya akan tinggal di rumah.|If it rains, I will stay at home. / If it rains, I will stay home. / If it rains, I'll stay home. / I will stay at home if it rains.
J|What will you do after this lesson?|Setelah latihan ini kamu mau ngapain?|I will take a break and drink some tea.|Aku mau istirahat dan minum teh.
P|Next year, I|Sebutkan rencanamu tahun depan.|Next year, I will finish my study.|Tahun depan aku akan menyelesaikan kuliahku.
A|Dia (laki-laki) berencana membuka toko.|He plans to open a shop. / He plans to open a store. / He is planning to open a shop. / He is planning to open a store.
J|What country do you want to visit?|Negara mana yang ingin kamu kunjungi?|I want to visit Japan because I love its food.|Aku ingin mengunjungi Jepang karena suka makanannya.
T|Tanyakan kapan Alex akan membuka kafe.|When will you open your cafe? / When will you open a cafe? / When are you going to open your cafe? / When will you open the cafe?
P|Before I am thirty, I want to|Sebutkan target sebelum umur tiga puluh.|Before I am thirty, I want to buy a house.|Sebelum umur tiga puluh, aku ingin membeli rumah.
J|How will you improve your English?|Bagaimana caramu meningkatkan bahasa Inggrismu?|I will practice speaking for thirty minutes every day.|Aku akan latihan bicara tiga puluh menit setiap hari.`);
  if (typeof HARIAN_B !== "undefined") HARIAN_B(paket);
  else if (typeof module !== "undefined") require("./harian-b.js")(paket);
  return { SETS, byId: Object.fromEntries(SETS.flatMap((s) => s.items.map((x) => [x.id, x]))) };
})();

if (typeof module !== "undefined") module.exports = HARIAN;
