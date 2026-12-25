/* Soal listening bergaya TOEFL. Ditulis sendiri untuk SpeakFlow, bukan soal resmi ETS.
   Susunannya mengikuti dokumen ETS: iBT 2026 (47 soal: respons, percakapan, pengumuman, kuliah singkat; diputar sekali)
   dan ITP Level 1 (50 soal, 35 menit, skor 31-68).
   Format:  # pengantar narator (boleh kosong)          awal satu rekaman
            m|Inggris|Indonesia                          m = Alex, f = Maya, n = narator berlogat Inggris
            ? pertanyaan                                 lalu "= jawaban benar", tiga "- pengecoh", dan "! pembahasan" */
const TOEFL = (() => {
  "use strict";
  const parts = [];
  const tests = [];
  function parse(id, kind, text) {
    const groups = [];
    let g = null, q = null;
    text.trim().split("\n").map((l) => l.trim()).filter(Boolean).forEach((l) => {
      const c = l[0], rest = l.slice(1).trim();
      if (c === "#") { g = { id: `${id}.${groups.length}`, kind, intro: rest, lines: [], qs: [] }; q = null; groups.push(g); return; }
      if ((c === "m" || c === "f" || c === "n") && l[1] === "|") { const [, en, idn] = l.split("|"); g.lines.push({ voice: c, en: en.trim(), id: (idn || "").trim() }); return; }
      if (c === "?" || (c === "=" && kind === "respons")) { q = { id: `${g.id}.${g.qs.length}`, q: c === "?" ? rest : "", right: "", wrong: [], why: "" }; g.qs.push(q); if (c === "?") return; }
      if (c === "=") q.right = rest; else if (c === "-") q.wrong.push(rest); else if (c === "!") q.why = rest;
    });
    return groups;
  }
  const part = (id, title, about) => parts.push({ id, title, about, sets: [] });
  const set = (text) => { const p = parts[parts.length - 1]; const id = `${p.id}${p.sets.length + 1}`; p.sets.push({ id, groups: parse(id, p.id, text) }); };
  const test = (id, title, about, pieces) => tests.push({ id, title, about, groups: pieces.flatMap(([kind, text], i) => parse(`${id}${"abcdefgh"[i]}`, kind, text)) });

  // ======================= RESPONS SINGKAT (iBT: Listen and Choose a Response) =======================
  part("respons", "Respons singkat", "Dengar satu kalimat, lalu pilih balasan yang paling wajar.");
  set(`
#
f|Excuse me, is anyone sitting here?|Permisi, apa ada yang duduk di sini?
= No, go ahead.
- I sat there yesterday.
- Yes, it's a comfortable chair.
- The seats were expensive.
! Dia menanyakan apakah kursinya kosong. "Go ahead" berarti silakan. Pilihan lain hanya mengulang kata seputar kursi.
#
m|How was your trip to Bandung?|Bagaimana perjalananmu ke Bandung?
= Exhausting, but worth it.
- By train, I think.
- It's three hours away.
- I'm leaving on Friday.
! "How was" menanyakan kesan, bukan cara pergi atau jaraknya.
#
f|When is the lab report due?|Kapan laporan praktikumnya harus dikumpulkan?
= Not until next Tuesday.
- In the chemistry building.
- About ten pages long.
- Yes, I did it.
! "Due" berarti batas pengumpulan, jadi jawabannya waktu.
#
m|I left my umbrella in your car.|Payungku tertinggal di mobilmu.
= I'll bring it tomorrow.
- Yes, it's raining hard.
- My car is blue.
- I left at seven.
! Dia ingin payungnya kembali, jadi balasan yang wajar adalah berjanji membawakannya.
#
f|Do you mind if I open the window?|Keberatan tidak kalau saya buka jendelanya?
= Not at all. It's hot in here.
- Yes, please do it now.
- The window is quite large.
- I opened it last week.
! "Do you mind" berarti "apakah kamu keberatan". "Not at all" berarti sama sekali tidak keberatan, jadi silakan.
#
m|Who's teaching statistics this term?|Siapa yang mengajar statistika semester ini?
= Dr. Lewis, as far as I know.
- It's a difficult subject.
- On Monday mornings.
- I'm taking it too.
! "Who" menanyakan orang. "As far as I know" berarti setahu saya.
#
f|Why don't we study at the library tonight?|Bagaimana kalau kita belajar di perpustakaan malam ini?
= Sure, what time?
- Because it was closed.
- I studied biology.
- They don't lend books.
! "Why don't we" adalah ajakan, bukan pertanyaan alasan.
#
m|This coffee tastes a little strange.|Kopi ini rasanya agak aneh.
= Maybe the milk has gone bad.
- I drink it every day.
- Two dollars a cup.
- Yes, I'm a stranger here.
! Keluhan soal rasa dijawab dengan dugaan penyebabnya. "Gone bad" berarti sudah basi. "Stranger" hanya mirip bunyinya dengan "strange".
#
f|Have you finished the reading for class?|Kamu sudah selesai membaca bahan untuk kelas?
= I still have one chapter left.
- The class starts at nine.
- Yes, she reads a lot.
- It's on the second floor.
! Jawabannya tidak langsung: tersisa satu bab, artinya belum selesai.
#
m|Could you turn the music down a bit?|Bisa kecilkan musiknya sedikit?
= Oh, sorry. Is that better?
- I turned left at the corner.
- It's my favorite band.
- No, I can't play the guitar.
! "Turn down" berarti mengecilkan suara. Balasan yang wajar: minta maaf dan mengecilkannya.
`);
  set(`
#
m|Are you coming to the farewell party?|Kamu datang ke pesta perpisahannya?
= I wouldn't miss it.
- It was a lot of fun.
- She's moving to Canada.
- I missed the bus.
! "I wouldn't miss it" berarti pasti datang. Hati-hati dengan "missed the bus" yang memakai kata sama dengan arti lain.
#
f|The printer is out of paper again.|Kertas printernya habis lagi.
= There's more in the cabinet.
- I read it in the paper.
- It prints in color.
- We went out again after the paper came.
! "Out of" berarti kehabisan. Balasannya memberi tahu di mana persediaannya.
#
m|How long have you been waiting?|Sudah berapa lama kamu menunggu?
= Just a few minutes.
- About fifty meters.
- At the front gate.
- I'll wait here.
! "How long" di sini menanyakan lama waktu, bukan panjang.
#
f|You look tired today.|Kamu kelihatan lelah hari ini.
= I was up all night.
- I'm looking for my glasses.
- Yes, it's a nice day.
- He retired last year.
! "Up all night" berarti begadang. "Retired" hanya mirip bunyinya dengan "tired".
#
m|Is the cafeteria still open?|Kantinnya masih buka?
= It closes in ten minutes.
- The food is not bad.
- Yes, I was hungry.
- It's next to the gym.
! Tutup sepuluh menit lagi, artinya masih buka. Jawaban tidak langsung seperti ini sering muncul.
#
f|I can't find my student card anywhere.|Kartu mahasiswaku tidak ketemu di mana-mana.
= Did you check your jacket?
- I found it interesting.
- Students get a discount.
- Yes, I play cards.
! Balasan yang membantu: menyarankan tempat untuk dicari.
#
m|Which bus goes to the museum?|Bus mana yang ke museum?
= Take number twelve.
- The museum is free.
- About thirty minutes.
- I went there by bus.
! "Which bus" menanyakan bus yang mana, jadi jawabannya nomor bus.
#
f|Would you like some help with that box?|Mau dibantu mengangkat kotak itu?
= That would be great, thanks.
- It's full of books.
- I like the blue one much better.
- He helped me before.
! "Would you like some help" adalah tawaran. Jawabannya menerima atau menolak.
#
m|Didn't you get my message?|Memangnya pesanku tidak sampai?
= No, my phone was dead.
- Yes, I sent it.
- It's a short message.
- I'll get some milk.
! "My phone was dead" berarti ponselnya mati, jadi pesannya tidak terbaca.
#
f|I've never been this nervous before.|Aku belum pernah segugup ini.
= You'll do fine. Just breathe.
- I've been there twice.
- It happened a little before noon.
- No, he isn't a nurse.
! Orang yang gugup ditenangkan. "Nurse" hanya mirip bunyinya dengan "nervous".
`);
  set(`
#
f|How come you weren't in class yesterday?|Kenapa kamu tidak masuk kemarin?
= I had a doctor's appointment.
- I came by bus.
- It was a very long and boring class.
- She's coming tomorrow.
! "How come" sama artinya dengan "why". Bukan "bagaimana cara datang".
#
m|I'm afraid the tickets are sold out.|Sayangnya tiketnya sudah habis.
= What about the late show?
- Don't be afraid.
- I bought it last week.
- They sell shoes, too.
! "I'm afraid" di sini berarti sayangnya, bukan takut.
#
f|Should I email you or call you?|Sebaiknya aku kirim email atau telepon?
= Either is fine with me.
- Yes, you should.
- My email is long.
- I called him yesterday.
! Pertanyaan pilihan tidak dijawab "yes". "Either" berarti yang mana saja boleh.
#
m|Professor Gray's lecture went way over my head.|Kuliah Profesor Gray sama sekali tidak kumengerti.
= Same here. I was completely lost.
- He's taller than you.
- The ceiling is quite high.
- Turn right at the corner after the bank.
! "Go over my head" adalah idiom: terlalu sulit dipahami. "Lost" di sini berarti bingung.
#
f|Mind the wet floor.|Awas lantainya basah.
= Thanks, I almost slipped.
- No, I don't mind.
- It's on the third floor.
- Yes, it rained.
! "Mind" di sini berarti awas atau perhatikan.
#
m|Do you know if the bookstore takes credit cards?|Kamu tahu apakah toko bukunya menerima kartu kredit?
= I believe it does.
- It's a good book.
- I took three books.
- My card expired.
! Yang ditanyakan apakah tokonya menerima. "I believe it does" berarti sepertinya iya.
#
f|I'd rather walk than take the elevator.|Aku lebih suka jalan kaki daripada naik lift.
= OK, I'll meet you upstairs.
- The elevator is new.
- I walked the dog around the building.
- Yes, it's rather cold.
! "I'd rather" berarti lebih suka. Temannya naik lift dan bertemu di atas.
#
m|Weren't you going to change your major?|Bukannya kamu mau ganti jurusan?
= I decided against it.
- I have some change.
- It's a major city.
- She was going home.
! "Decided against it" berarti tidak jadi. "Change" sebagai uang kembalian adalah jebakan.
#
f|What do you say we order pizza?|Bagaimana kalau kita pesan piza?
= I'm in. I'm starving.
- I said it twice.
- It's in alphabetical order.
- She didn't say anything.
! "What do you say" adalah ajakan. "I'm in" berarti aku ikut.
#
m|You couldn't lend me ten dollars, could you?|Kamu bisa pinjamkan aku sepuluh dolar tidak?
= I'm a little short myself.
- I'm taller than him.
- It costs ten dollars.
- I borrowed the book.
! "Short" di sini berarti kekurangan uang, jadi itu penolakan halus.
`);
  set(`
#
m|The deadline has been moved up to Thursday.|Batas waktunya dimajukan ke hari Kamis.
= Then we'd better get started.
- Great, we have more time.
- I moved here in May.
- It's up on the wall.
! "Moved up" berarti dimajukan, jadi waktunya berkurang dan harus segera mulai.
#
f|Would you happen to know where Room 210 is?|Apa kamu kebetulan tahu di mana Ruang 210?
= Sorry, I'm new here too.
- It happened last night.
- There's no more room.
- At two ten, I think.
! "Would you happen to know" hanya cara sopan untuk bertanya. "Two ten" sebagai jam adalah jebakan.
#
m|I could really use a break.|Aku butuh istirahat.
= Let's get some coffee.
- I didn't break it.
- You can use mine.
- The brakes are fine.
! "I could use a break" berarti butuh istirahat. "Break" merusak dan "brakes" rem adalah jebakan bunyi.
#
f|Has the committee made up its mind?|Panitianya sudah memutuskan?
= They're still discussing it.
- She made it herself.
- I don't mind.
- Yes, she always wears makeup to work.
! "Make up one's mind" berarti memutuskan.
#
m|Hardly anyone showed up for the workshop.|Hampir tidak ada yang datang ke lokakarya itu.
= Maybe it was the weather.
- It was hard work.
- They showed me the way.
- Yes, it was crowded.
! "Hardly anyone" berarti hampir tidak ada orang. Balasannya menebak penyebabnya.
#
f|You've been a huge help this week.|Kamu sangat membantu minggu ini.
= Anytime. Glad I could do it.
- It's huge, isn't it?
- I need help.
- It was last week, if I'm not mistaken.
! Ucapan terima kasih dibalas dengan "anytime", artinya kapan saja siap.
#
m|What if it rains on the day of the picnic?|Bagaimana kalau hujan pas hari pikniknya?
= We'll move it indoors.
- It rained last night.
- Bring some sandwiches.
- On Sunday afternoon.
! "What if" menanyakan rencana cadangan.
#
f|I didn't expect the exam to be that easy.|Aku tidak menyangka ujiannya semudah itu.
= Neither did I.
- I accept it.
- Yes, it was difficult.
- So am I.
! Setuju dengan kalimat negatif memakai "neither did I".
#
m|Is there any chance you could cover my shift?|Ada kemungkinan kamu bisa menggantikan giliranku?
= It depends. Which day?
- The cover is torn.
- I'll give you a chance.
- He works at night.
! "Cover my shift" berarti menggantikan jam kerja. "Cover" sebagai sampul adalah jebakan.
#
f|Aren't you glad we left early?|Untung kita berangkat lebih awal, kan?
= Definitely. Look at that traffic.
- I left it at home.
- Yes, turn left at the next corner.
- It's still early.
! Dia setuju dan menunjuk kemacetan sebagai alasannya.
`);
  set(`
#
f|What time does your first class start?|Kelas pertamamu mulai jam berapa?
= At nine on most days.
- In the science building.
- It lasts for two hours.
- With Professor Hall.
! "What time" menanyakan jam. Pilihan lain menjawab tempat, lama, dan orang.
#
m|I forgot my wallet at home.|Dompetku ketinggalan di rumah.
= I can pay for you today.
- It's a leather wallet.
- My home is near here.
- You should buy a bigger house.
! Dia tidak bisa membayar, jadi balasan yang wajar menawarkan bantuan.
#
f|Can I borrow your pen for a minute?|Boleh pinjam pulpenmu sebentar?
= Here, you can keep it.
- It writes in blue.
- I borrowed two books.
- A minute has sixty seconds.
! Balasan paling wajar adalah memberikannya. "Keep it" berarti tidak usah dikembalikan.
#
m|Where did you put the scissors?|Guntingnya kamu taruh di mana?
= In the top drawer.
- To cut some paper.
- About an hour ago.
- They're very sharp.
! "Where" menanyakan tempat.
#
f|Your phone is ringing.|Teleponmu berbunyi.
= Could you hand it to me?
- I bought it last year.
- The ring is made of gold.
- I'll call you tonight.
! Dia memberi tahu teleponnya berbunyi. Balasan yang wajar minta diambilkan. "Ring" sebagai cincin adalah jebakan.
#
m|It's my turn to cook tonight.|Malam ini giliranku memasak.
= Great. What are we having?
- Turn left at the corner.
- I cooked it yesterday.
- The kitchen is on the first floor.
! "Turn" di sini berarti giliran, bukan belok.
#
f|How many people are in your group?|Ada berapa orang di kelompokmu?
= Four, including me.
- They're very friendly.
- We meet on Mondays.
- It's a history project.
! "How many" menanyakan jumlah.
#
m|I think it's going to rain.|Sepertinya bakal hujan.
= Let's take an umbrella.
- It rained last month.
- The train is on time.
- I think so much.
! Balasan yang wajar adalah bersiap: bawa payung. "Train" sengaja mirip bunyinya dengan "rain".
#
f|Do you live in the dormitory?|Kamu tinggal di asrama?
= No, I rent a room nearby.
- Yes, I did it well.
- It has three floors and a kitchen.
- I moved the table.
! Pertanyaan ya atau tidak soal tempat tinggal.
#
m|Thank you for the birthday card.|Terima kasih kartu ulang tahunnya.
= I'm glad you liked it.
- My birthday is in June.
- I don't play cards.
- You're twenty years old.
! Balasan untuk ucapan terima kasih.
`);
  set(`
#
f|Would you like some more rice?|Mau tambah nasinya?
= No, thanks. I'm full.
- I like the rice field.
- The price is too high.
- Yes, I would like to go.
! "I'm full" berarti sudah kenyang. "Price" sengaja mirip bunyinya dengan "rice".
#
m|The bus doesn't run on Sundays.|Busnya tidak jalan hari Minggu.
= Then how will we get there?
- I run every morning.
- Sunday is my favorite day of the week.
- Yes, it's a big bus.
! "Run" di sini berarti beroperasi. Kalau tidak ada bus, wajar bertanya cara lain ke sana.
#
f|Who is that man talking to Sarah?|Siapa pria yang bicara dengan Sarah itu?
= I think he's her uncle.
- She's talking about work.
- They met at noon.
- Sarah is very tall.
! "Who" menanyakan orangnya.
#
m|Is this your first time here?|Ini pertama kalinya kamu ke sini?
= No, I came last summer.
- It's half past ten.
- I'll be here at noon.
- Yes, the first of May.
! Dia menanyakan pernah atau belum. "Time" di sini berarti kali, bukan jam.
#
f|I can't open this jar.|Aku tidak bisa membuka stoples ini.
= Let me try.
- The store is open.
- It's strawberry jam.
- I closed the door.
! Balasan yang wajar menawarkan bantuan.
#
m|Which of these shirts do you like better?|Dari kemeja ini, kamu lebih suka yang mana?
= The one with the short sleeves.
- Yes, I like shirts.
- It feels much better than it did today.
- I'm wearing a jacket.
! "Which" meminta memilih salah satu.
#
f|I'm going to be late for the movie.|Aku bakal telat ke filmnya.
= Don't worry. We'll wait outside.
- It was a very long movie about a war.
- He is my late uncle.
- The movie won a prize.
! Balasan yang wajar menenangkan dan menunggu.
#
m|Why are you carrying so many books?|Kenapa kamu bawa buku sebanyak itu?
= I'm returning them to the library.
- There are eight of them on the shelf now.
- I read them carefully.
- In my new backpack.
! "Why" menanyakan alasan. "Eight" menjawab "how many".
#
f|Let's meet in front of the bank.|Kita ketemu di depan bank, ya.
= All right. At what time?
- I opened an account there.
- The meat is in the fridge.
- He sits in front of me.
! Setuju lalu menanyakan jamnya. "Meat" sengaja sama bunyinya dengan "meet".
#
m|My brother is getting married in May.|Kakakku menikah bulan Mei.
= How exciting! Are you giving a speech?
- He may be at home.
- I'm three years older than my brother is.
- They got it last week.
! Kabar gembira dibalas ucapan senang. "May" di sini nama bulan.
`);
  set(`
#
f|Would it be all right if I left early today?|Boleh saya pulang lebih awal hari ini?
= I don't see why not.
- Turn right, not left.
- I woke up early, too.
- She left it on the desk.
! "I don't see why not" berarti boleh, tidak ada alasan melarang.
#
m|You haven't seen my glasses, have you?|Kamu tidak lihat kacamataku, kan?
= They're on top of your head.
- I'd like a glass of cold water, please.
- Yes, I have two sisters.
- I can see very well.
! "Glasses" di sini kacamata, bukan gelas.
#
f|How was the final exam?|Bagaimana ujian akhirnya?
= Harder than I expected.
- Two hours long tomorrow.
- In Room 204.
- I'll study tonight.
! "How was" menanyakan kesan sesudah ujian.
#
m|I heard you're learning to play the guitar.|Kudengar kamu belajar main gitar.
= Yes, but my fingers hurt.
- I heard a loud noise.
- The play starts at eight.
- He sings beautifully.
! Balasannya membenarkan dan menambah cerita: jarinya sakit.
#
f|There aren't any clean cups left.|Sudah tidak ada gelas bersih.
= I'll wash a few.
- Turn left here.
- I'd like it with milk.
- They cost two dollars each.
! "Left" di sini berarti tersisa. Balasan yang wajar: mencuci beberapa.
#
m|Isn't it too cold to swim?|Apa tidak terlalu dingin buat berenang?
= Not once you're in the water.
- I caught a cold last week.
- The pool is ten meters long.
- She swims every day.
! Artinya: begitu masuk air, tidak dingin lagi. "Cold" sebagai pilek adalah jebakan.
#
f|Did anyone call while I was out?|Ada yang menelepon waktu aku keluar?
= Yes, your sister did.
- I called her Annie.
- The phone is black.
- You were out of milk.
! Pertanyaannya ada yang menelepon atau tidak. Jawabannya ya, saudaramu.
#
m|I'd like to make an appointment with Dr. Kim.|Saya ingin membuat janji dengan Dr. Kim.
= Is Tuesday morning OK?
- The point is very clear.
- He's a good doctor.
- I met him last year.
! Petugas menawarkan waktu. Itu balasan yang wajar untuk membuat janji.
#
f|You're not going out without a coat, are you?|Kamu tidak keluar tanpa mantel, kan?
= I'm only going to the mailbox.
- The boat leaves at six.
- It's a gray coat.
- Yes, I went out with my friends last night.
! Dia merasa tidak perlu mantel karena cuma sebentar. "Boat" mirip bunyinya dengan "coat".
#
m|We're almost out of gas.|Bensinnya hampir habis.
= There's a station up ahead.
- I'm almost ready.
- The gas is out there.
- He went out for lunch.
! "Out of gas" berarti kehabisan bensin. Balasannya menunjukkan pom bensin di depan.
`);
  set(`
#
f|Could you tell me how to get to the registrar's office?|Bisa beri tahu saya cara ke bagian registrasi?
= Go up the stairs and turn right.
- I registered for four classes last week.
- They open at eight.
- She works in an office.
! Dia menanyakan jalan, bukan jam buka.
#
m|I'm not sure this answer is right.|Aku tidak yakin jawaban ini benar.
= Let's check it together.
- Yes, turn right here and then go straight.
- I answered the phone.
- I'm sure you will.
! "Right" di sini berarti benar, bukan kanan.
#
f|Have you ever tried rock climbing?|Pernah mencoba panjat tebing?
= Once, and I was terrified.
- I like rock music.
- The mountain is far away from the city.
- Yes, I'll try it on.
! "Have you ever" menanyakan pengalaman. "Once" berarti pernah sekali.
#
m|What does your sister do?|Kakakmu kerja apa?
= She's a nurse.
- She's doing fine.
- She did it yesterday.
- She's in the garden.
! "What does she do?" menanyakan pekerjaan, bukan kabar atau yang sedang dilakukan.
#
f|What's your sister like?|Kakakmu orangnya bagaimana?
= Quiet, but very funny.
- She likes ice cream.
- She's at the office.
- I like her, too.
! "What is she like?" menanyakan sifat, bukan kesukaan.
#
m|I can't make it to dinner on Saturday.|Aku tidak bisa ikut makan malam hari Sabtu.
= That's too bad. Maybe next week?
- I made some soup.
- Dinner was delicious, and so was the cake.
- Then make it bigger.
! "Can't make it" berarti tidak bisa datang, bukan tidak bisa membuat.
#
f|Do you need a hand with those chairs?|Perlu dibantu angkat kursinya?
= Yes, please. They're heavier than they look.
- I hurt my hand.
- There are six chairs and one table in the room, I think.
- Please sit down here.
! "Need a hand" berarti perlu bantuan.
#
m|When was the last time you saw a dentist?|Kapan terakhir kali kamu ke dokter gigi?
= It must be over a year ago.
- At the end of the street.
- It lasted an hour.
- I'm studying to be one.
! "When was the last time" menanyakan kapan terakhir kali.
#
f|I've already seen that film twice.|Aku sudah nonton film itu dua kali.
= Let's pick a different one, then.
- Two tickets, please.
- I haven't seen her.
- The first film was a cartoon.
! Karena dia sudah menonton, wajar mengusulkan film lain.
#
m|Why is the hallway so dark?|Kenapa lorongnya gelap sekali?
= Someone needs to change the light bulb.
- I like dark colors.
- It's a very long hallway with many old doors.
- It gets dark at six.
! "Why" menanyakan sebabnya: lampunya perlu diganti.
`);
  set(`
#
f|Would you mind taking our picture?|Keberatan tidak memotret kami?
= Not at all. Say cheese!
- Yes, it's a nice picture.
- I took it home.
- We painted it ourselves.
! "Would you mind" yang dijawab "not at all" berarti bersedia.
#
m|The soup is a bit too spicy for me.|Supnya agak terlalu pedas buatku.
= Shall I get you some water?
- I'll have the soup, please.
- The soap is in the bathroom.
- It costs four dollars.
! Balasan yang wajar menawarkan air. "Soap" mirip bunyinya dengan "soup".
#
f|Have you chosen a topic for your essay?|Sudah pilih topik esaimu?
= I'm still deciding between two.
- It should be five pages, not counting the list.
- I handed it to him.
- He chose the blue one.
! Belum: masih memilih di antara dua.
#
m|I didn't get much sleep last night.|Semalam aku kurang tidur.
= Were the neighbors noisy again?
- I'll sleep there tonight if there is a bed.
- It's too much money.
- The bed was cheap.
! Balasan yang wajar menanyakan sebabnya.
#
f|Can you give me a ride home after class?|Bisa antar aku pulang sesudah kelas?
= Sorry, I came by bike today.
- I usually ride horses on weekends.
- My home is comfortable.
- The class was interesting.
! "Give a ride" berarti mengantar. Dia naik sepeda, jadi tidak bisa.
#
m|The museum is free on Fridays, isn't it?|Museumnya gratis hari Jumat, kan?
= Only after five o'clock.
- I'm free on Friday, too.
- It's an old building.
- The paintings are beautiful.
! "Free" di sini gratis. Jawabannya: hanya sesudah jam lima.
#
f|What happened to your arm?|Lenganmu kenapa?
= I fell off my bike.
- It's on the left side.
- My arm is quite long.
- It happens every year.
! "What happened to" menanyakan kejadian yang menyebabkannya.
#
m|I'd better be going now.|Aku harus pergi sekarang.
= So soon? Stay a little longer.
- I'm feeling better, thanks.
- He's going to win.
- It's better than that one.
! "I'd better be going" adalah cara pamit. "Better" di sini bukan soal lebih sehat.
#
f|Does this sweater come in other colors?|Sweter ini ada warna lain?
= We also have it in green.
- It comes from Scotland.
- I'm coming with others.
- It's too warm for a sweater.
! "Come in" di toko berarti tersedia dalam.
#
m|How far along are you with your project?|Proyekmu sudah sampai mana?
= About halfway done.
- It's not very far.
- Along the river.
- With two classmates.
! "How far along" menanyakan kemajuan, bukan jarak.
`);
  set(`
#
f|I'm sorry, but we're fully booked tonight.|Maaf, malam ini kami sudah penuh.
= Do you have a table for tomorrow?
- I've read that book.
- I'm full, thank you.
- Both of them are here with their children.
! "Fully booked" berarti semua tempat sudah dipesan.
#
m|Do you know when the results will be posted?|Tahu kapan hasilnya diumumkan?
= By Friday, from what I heard.
- On the wall near the door of Professor Hall's office.
- I sent it by post.
- The results were good.
! "When" menanyakan waktu. "On the wall" menjawab "where".
#
f|You should have told me you were sick.|Harusnya kamu bilang kalau sakit.
= I didn't want to worry you.
- I'll tell you a story.
- You should see a doctor.
- She told me yesterday.
! Teguran halus. Balasan yang wajar menjelaskan alasannya.
#
m|There's a spelling mistake in your title.|Ada salah eja di judulmu.
= Really? Thanks for catching that.
- I caught the early bus this morning.
- My title is manager.
- I can't spell his name.
! "Catch" di sini berarti menemukan kesalahan.
#
f|I don't feel like cooking tonight.|Aku lagi malas masak malam ini.
= We could get some takeout.
- I like your cooking.
- It feels very soft.
- The cook is on vacation.
! "Don't feel like" berarti sedang tidak ingin. "Takeout" berarti makanan dibawa pulang.
#
m|Has the mail come yet?|Suratnya sudah datang?
= It usually arrives after lunch.
- I sent him an email about the meeting.
- Yes, she came alone.
- The male is larger.
! Jawaban tidak langsung: belum, biasanya sesudah makan siang.
#
f|We're having a surprise party for Alan.|Kami bikin pesta kejutan buat Alan.
= My lips are sealed.
- He was very surprised.
- I'd like a small prize.
- The party was fun.
! "My lips are sealed" berarti aku tidak akan membocorkannya.
#
m|I'm having trouble hearing the speaker.|Aku susah mendengar pembicaranya.
= Let's move closer to the front.
- He's in serious trouble.
- He speaks three languages, including German.
- I'm here every day.
! Balasan yang wajar memberi solusi: pindah ke depan.
#
f|Could I have the check, please?|Boleh minta tagihannya?
= I'll bring it right away.
- Check the answers again.
- Yes, they're from Prague.
- I checked it already.
! Di restoran, "check" berarti tagihan.
#
m|What kept you so long?|Kenapa kamu lama sekali?
= The meeting ran over.
- I kept the receipt.
- It's two meters long.
- For about a year.
! "What kept you" berarti apa yang membuatmu terlambat. "Ran over" berarti melewati waktunya.
`);
  set(`
#
f|Would you rather meet before or after lunch?|Lebih suka bertemu sebelum atau sesudah makan siang?
= Before, if possible.
- I had soup for lunch.
- Yes, I would.
- We met last week.
! Pertanyaan pilihan tidak dijawab "yes". Pilih salah satunya.
#
m|I don't think I can finish this alone.|Aku rasa aku tidak bisa menyelesaikan ini sendirian.
= What part can I help with?
- I live alone, too.
- It finished at ten, and then we went home.
- I think it's long.
! Itu cara halus minta tolong, dan balasannya menawarkan bantuan.
#
f|The professor speaks so fast.|Profesornya bicaranya cepat sekali.
= I know. I record every lecture.
- I'll drive more slowly.
- She speaks French.
- The fast train is expensive.
! Balasannya setuju dan memberi caranya mengatasi: merekam kuliah.
#
m|Are you done with the washing machine?|Kamu sudah selesai pakai mesin cucinya?
= Give me five more minutes.
- It was made in Korea about ten years ago.
- I washed my hands.
- He's done it before.
! Artinya: belum, lima menit lagi.
#
f|I wonder what's in this box.|Penasaran isi kotak ini apa.
= There's only one way to find out.
- It's a wonderful city with a lot of museums.
- I put it in the bag.
- The fox is brown.
! Ungkapan itu berarti: buka saja kotaknya.
#
m|Is there somewhere I can charge my laptop?|Ada tempat buat mengisi daya laptopku?
= There's an outlet behind you.
- They charge ten dollars for a haircut.
- It's a new laptop.
- I went somewhere else.
! "Charge" di sini mengisi daya, bukan mengenakan biaya. "Outlet" berarti stopkontak.
#
f|I thought you didn't like seafood.|Kukira kamu tidak suka makanan laut.
= I don't. This is chicken.
- I saw the sea.
- I thought about it.
- It's a fish market.
! Dia memang tidak suka, dan menjelaskan yang dimakannya ayam.
#
m|What if nobody comes to our show?|Bagaimana kalau tidak ada yang datang ke pertunjukan kita?
= Relax. We've sold fifty tickets.
- I'll show you how.
- Nobody lives there now except an old man.
- It comes in two sizes.
! Balasannya menenangkan dengan bukti: tiketnya sudah terjual.
#
f|You must be Daniel's brother.|Kamu pasti saudaranya Daniel.
= Yes, people say we look alike.
- I must go home now.
- Daniel has a car.
- He must do it himself before the weekend.
! "Must be" di sini dugaan yang kuat, bukan kewajiban.
#
m|This seat has a better view.|Kursi ini pemandangannya lebih bagus.
= Then let's sit there.
- I have an interview.
- Please have a seat, sir.
- The view was painted.
! Setuju lalu mengajak duduk di sana.
`);
  set(`
#
f|How come the lights are still on?|Kenapa lampunya masih menyala?
= I forgot to turn them off.
- They're quite light, so I can carry them.
- He came by train.
- Turn on the radio.
! "How come" sama dengan "why".
#
m|It slipped my mind to call the plumber.|Aku lupa menelepon tukang ledeng.
= I'll do it first thing tomorrow.
- I slipped on the ice.
- He's a friendly man.
- I don't mind the noise from the street.
! "It slipped my mind" berarti lupa, bukan terpeleset.
#
f|I can't stand waiting in line.|Aku paling tidak tahan mengantre.
= Me neither. Let's come back later.
- Then sit down here.
- The line is straight, but it's too thin.
- I'm waiting for Tom.
! "Can't stand" berarti tidak tahan atau benci. "Sit down" menjebak karena kata "stand".
#
m|Did you hear back from the university?|Sudah dapat kabar dari universitasnya?
= Not a word so far.
- My back still hurts.
- I'm here at last.
- It has five faculties.
! "Hear back" berarti mendapat balasan. "Not a word" berarti belum ada kabar.
#
f|You're up early this morning!|Kamu bangun pagi sekali hari ini!
= I couldn't sleep.
- It's up on the shelf.
- See you in the morning.
- The sky is clear.
! "Up" di sini berarti sudah bangun.
#
m|This jacket doesn't fit me anymore.|Jaket ini sudah tidak muat lagi.
= Why don't you give it to your cousin?
- I go to the gym twice a week with my roommate.
- It fits in the drawer.
- I don't want any more.
! Balasannya memberi saran: berikan ke sepupumu.
#
f|Is it OK to park here?|Boleh parkir di sini?
= Not without a permit.
- The park is lovely.
- It's my father's car.
- I walked here.
! "Park" di sini kata kerja memarkir. Jawabannya: tidak boleh tanpa izin.
#
m|I'm so proud of my daughter.|Aku bangga sekali pada putriku.
= You have every reason to be.
- She's louder than him.
- I'm sorry to hear that.
- How much does it cost?
! "You have every reason to be" berarti memang pantas bangga.
#
f|The lecture has been moved to the main hall.|Kuliahnya dipindah ke aula utama.
= Good. We need the extra space.
- I moved last month.
- The mail is late.
- He lectures on history twice a week.
! Pindah ke aula yang lebih besar, dan balasannya senang karena ruangannya lega.
#
m|Don't you have an exam tomorrow?|Bukannya besok kamu ujian?
= It was put off until Monday.
- I put it on the table.
- Yes, I passed it.
- The classroom is on the second floor.
! "Put off" berarti ditunda.
`);
  set(`
#
f|Who should I ask about housing?|Saya harus tanya siapa soal tempat tinggal?
= Try the student services desk.
- The house has a garden and two bedrooms.
- It's about fifty.
- I asked him twice.
! "Who should I ask" dijawab dengan orang atau kantor yang tepat.
#
m|I owe you an apology.|Aku berutang maaf padamu.
= Forget it. It's no big deal.
- How much do you owe?
- I'll pay you on Friday, when I get my salary.
- You're welcome anytime.
! "No big deal" berarti tidak apa-apa. "Owe" di sini bukan utang uang.
#
f|The instructions say to wait ten minutes.|Petunjuknya bilang tunggu sepuluh menit.
= Then let's not touch it yet.
- She instructs dancers at a school downtown.
- I weigh sixty kilos.
- It's ten past two.
! Balasannya mengikuti petunjuk. "Weigh" mirip bunyinya dengan "wait".
#
m|You speak English very well.|Bahasa Inggrismu bagus sekali.
= That's kind of you to say.
- I don't feel very well.
- What kind do you want?
- He's from England.
! Balasan sopan untuk pujian.
#
f|I could eat a horse!|Aku lapar sekali!
= Dinner's almost ready.
- Horses eat grass.
- I can ride one, too.
- We don't have a farm, but my uncle does.
! "I could eat a horse" adalah ungkapan untuk lapar sekali.
#
m|Would you care to join us for coffee?|Mau ikut kami minum kopi?
= I'd love to, but I have class.
- I take care of my dog.
- We joined the two ropes.
- The coffee is from Brazil, and the tea is from Java.
! "Would you care to" adalah ajakan sopan. Balasannya menolak dengan halus.
#
f|How do I turn this projector on?|Bagaimana cara menyalakan proyektor ini?
= Press the green button on the side.
- It's your turn now.
- The project is finished, and I got an A for it.
- On the second floor.
! "How do I" menanyakan cara.
#
m|I've been working here for ten years.|Aku sudah sepuluh tahun kerja di sini.
= You must know everyone by now.
- It works perfectly.
- I'll be back in ten minutes.
- You were very young.
! Balasannya dugaan yang wajar: pasti sudah kenal semua orang.
#
f|There's something wrong with the shower.|Ada yang tidak beres dengan pancurannya.
= Did you tell the manager?
- I gave the wrong answer on the test.
- It showed a map.
- The flower is lovely.
! Masalah di kamar mandi, wajar dilaporkan ke pengelola.
#
m|Are we still on for tennis tomorrow?|Jadi main tenis besok?
= Absolutely. See you at eight.
- It's still on the table next to the window.
- I turned it on.
- Tennis is a sport.
! "Are we still on" berarti rencananya masih jadi atau tidak.
`);
  set(`
#
f|I'm not used to getting up this early.|Aku tidak biasa bangun sepagi ini.
= It gets easier after a week.
- I used it yesterday to clean the kitchen.
- He got on the bus.
- The sun is up there.
! "Be used to" berarti terbiasa, bukan memakai.
#
m|What's the weather supposed to be like tomorrow?|Besok cuacanya katanya bagaimana?
= Cloudy, with a chance of rain.
- I like it very much.
- Whether you go or not, I'm staying home.
- It was sunny.
! Ditanya cuaca besok. "It was sunny" bicara soal yang sudah lewat, dan "whether" sama bunyinya dengan "weather".
#
f|Didn't you order the salad?|Bukannya kamu pesan salad?
= Yes, but they brought me soup.
- It's in alphabetical order.
- The salad is fresh.
- I'm ready to order.
! Balasannya menjelaskan yang datang malah sup.
#
m|I'm leaning toward the smaller apartment.|Aku condong ke apartemen yang lebih kecil.
= What do you like about it?
- Don't lean on the wall. The paint is wet.
- He is quite small.
- They're apart now.
! "Leaning toward" berarti cenderung memilih, bukan bersandar.
#
f|Could you keep an eye on my bag?|Bisa titip awasi tasku?
= Sure, but don't be long.
- My eyes are brown.
- I'll keep the change for the bus.
- It's a leather bag.
! "Keep an eye on" berarti mengawasi.
#
m|The professor turned down my topic.|Profesornya menolak topikku.
= Did she say why?
- I'll turn up the sound.
- The topic is on page ten.
- Go down the stairs.
! "Turn down" berarti menolak. Wajar menanyakan alasannya.
#
f|You've got some paint on your sleeve.|Ada cat di lengan bajumu.
= Oh no, this is my best shirt!
- I'll leave at seven, right after breakfast.
- The pain is gone.
- I got it for free.
! "Sleeve" lengan baju. "Leave" dan "pain" adalah jebakan bunyi.
#
m|I can't decide what to wear to the interview.|Aku bingung mau pakai baju apa ke wawancara.
= You can't go wrong with a dark suit.
- We're at the entrance.
- The interview went well.
- I don't know where it is.
! "You can't go wrong with" berarti pasti cocok. "Where" mirip bunyinya dengan "wear".
#
f|Any idea where the others went?|Tahu tidak yang lain ke mana?
= They're probably in the cafeteria.
- I went there yesterday with the others from class.
- It's a good idea.
- They're my friends.
! "Any idea where" menanyakan tempat.
#
m|I'm afraid I broke your mug.|Maaf, cangkirmu pecah olehku.
= It's fine. It was an old one.
- Don't be afraid of it.
- The bank is closed.
- I'd like coffee, please.
! "I'm afraid" di sini cara halus menyampaikan kabar buruk, bukan takut.
`);
  set(`
#
f|Would you happen to have a phone charger?|Kebetulan kamu punya pengisi daya ponsel?
= Yes, but it's for an older model.
- It happened last night.
- I'll phone you at six.
- The charge was too high, so I didn't pay it.
! "Would you happen to have" adalah cara sopan bertanya punya atau tidak.
#
m|I ran into our old teacher at the market.|Aku kebetulan bertemu guru lama kita di pasar.
= Really? How is she doing?
- Were you hurt badly?
- I run every morning, too.
- The market is closed.
! "Ran into" berarti bertemu tanpa sengaja, bukan menabrak.
#
f|You don't have to finish it today.|Kamu tidak harus menyelesaikannya hari ini.
= I know, but I'd rather get it over with.
- No, I don't have one, but my brother has two of them.
- Today is Wednesday.
- It has a nice finish.
! "Get it over with" berarti ingin segera beres.
#
m|The train was supposed to be here by now.|Keretanya seharusnya sudah di sini.
= Let me check the app.
- I'm supposed to bring the salad.
- It rained here, too.
- I trained for a month.
! Keretanya terlambat, wajar mengecek aplikasi.
#
f|Is anybody using this computer?|Komputer ini ada yang pakai?
= I think he just stepped out.
- I used to live there when I was a child.
- It's a fast computer.
- Nobody knows her.
! Artinya: ada orangnya, hanya sedang keluar sebentar.
#
m|I'd like to return these shoes.|Saya ingin mengembalikan sepatu ini.
= Is there something wrong with them?
- I'll return at five.
- They're on the third floor.
- You should tie them.
! Pegawai toko biasanya menanyakan alasannya.
#
f|It's not like Peter to miss a meeting.|Tidak biasanya Peter absen rapat.
= Maybe I should call him.
- I miss him, too.
- He doesn't like Peter, and Peter knows it.
- The meeting is at two.
! "It's not like Peter" berarti bukan kebiasaannya. Wajar kalau khawatir lalu menelepon.
#
m|Which chapter are we supposed to read?|Kita disuruh baca bab berapa?
= Seven, but only the first half.
- I read it at night.
- The red one is mine.
- We're supposed to be quiet.
! "Which chapter" dijawab nomor bab. "Red" sama bunyinya dengan "read" bentuk lampau.
#
f|I feel terrible about what I said.|Aku menyesal sekali dengan ucapanku.
= Just tell him you're sorry.
- Take some medicine and go to bed early.
- It tastes terrible.
- I said it twice.
! "Feel terrible about" berarti merasa bersalah, bukan sakit badan.
#
m|Shall I turn off the air conditioner?|AC-nya kumatikan saja?
= Please do. I'm freezing.
- It's in good condition.
- Turn left at the light.
- The air is clean here.
! "Please do" berarti ya, silakan.
`);

  // ======================= PERCAKAPAN PENDEK (ITP Part A) =======================
  part("pendek", "Percakapan pendek", "Dua orang bicara singkat, lalu satu pertanyaan. Ini Part A di TOEFL ITP.");
  set(`
#
m|I can't believe how long the line at the registrar's office is.|Saya tidak percaya antrean di bagian registrasi sepanjang ini.
f|You should have seen it this morning.|Kamu belum lihat yang tadi pagi.
? What does the woman imply?
= The line was even longer earlier.
- The office was closed this morning.
- The man should come back tomorrow.
- She has not seen the line yet.
! "You should have seen it" dipakai untuk mengatakan yang tadi lebih parah.
#
f|Did you manage to get tickets for the concert?|Kamu berhasil dapat tiket konsernya?
m|By the time I got there, they were all gone.|Waktu aku sampai, semuanya sudah habis.
? What does the man mean?
= He was too late to buy tickets.
- He went to the concert alone.
- He gave the tickets away.
- He left before the concert ended.
! "They were all gone" merujuk ke tiketnya: sudah habis.
#
m|I'm thinking of dropping my history class.|Aku berpikir untuk membatalkan kelas sejarahku.
f|If I were you, I'd talk to the professor first.|Kalau aku jadi kamu, aku bicara dulu dengan profesornya.
? What does the woman suggest the man do?
= Speak with his professor.
- Take a different history class.
- Drop the class right away.
- Study harder for the test.
! "If I were you, I'd..." adalah cara memberi saran.
#
f|How did you like the new Italian restaurant?|Bagaimana menurutmu restoran Italia yang baru itu?
m|The food was great, but it cost me an arm and a leg.|Makanannya enak, tapi mahalnya minta ampun.
? What does the man say about the restaurant?
= It was very expensive.
- He was hurt there.
- The food was disappointing.
- The service was slow.
! "Cost an arm and a leg" adalah idiom: sangat mahal. Tidak ada yang terluka.
#
m|Is your roommate feeling any better?|Teman sekamarmu sudah baikan?
f|She's back in class, but she still tires easily.|Dia sudah masuk kelas lagi, tapi masih gampang lelah.
? What can be inferred about the roommate?
= She was sick recently.
- She dropped out of school.
- She is tired of her classes.
- She is still in the hospital.
! "Feeling any better" dan "back in class" menunjukkan dia baru saja sakit.
#
f|Aren't you going to the football game?|Kamu tidak nonton pertandingan bola?
m|I would, but I have a paper due tomorrow.|Mau sih, tapi ada makalah yang harus dikumpulkan besok.
? What will the man probably do tonight?
= Work on his paper.
- Go to the game.
- Read the newspaper.
- Play football.
! "I would, but..." berarti tidak bisa. "Paper" di sini makalah, bukan koran.
#
m|This chemistry assignment is impossible.|Tugas kimia ini mustahil dikerjakan.
f|Tell me about it. I've been stuck on the first problem for an hour.|Iya kan. Aku sudah satu jam mentok di soal pertama.
? What does the woman mean?
= She also finds the assignment difficult.
- She wants to hear more about the assignment.
- She finished the assignment an hour ago.
- She can explain the first problem.
! "Tell me about it" bukan minta diceritakan, melainkan sangat setuju.
#
f|Could you give me a ride to the station on Friday?|Bisa antar aku ke stasiun hari Jumat?
m|My car's in the shop until next week.|Mobilku di bengkel sampai minggu depan.
? What does the man mean?
= He cannot drive the woman.
- He is going shopping on Friday.
- He will meet her at the station.
- He bought a new car.
! Mobil di bengkel ("in the shop") berarti tidak bisa mengantar.
#
m|Did Karen like the present we gave her?|Karen suka hadiah dari kita?
f|Like it? She hasn't put it down since she opened it.|Suka? Dia tidak melepasnya sejak dibuka.
? What does the woman say about Karen?
= She likes the present very much.
- She has not opened the present.
- She put the present away.
- She did not like the present.
! "Hasn't put it down" berarti terus dipegang, tandanya suka sekali.
#
f|I thought the lecture was supposed to start at two.|Kukira kuliahnya mulai jam dua.
m|It was, but the speaker's flight was delayed.|Memang, tapi penerbangan pembicaranya terlambat.
? Why has the lecture not started?
= The speaker has not arrived.
- The woman has the wrong time.
- The room is not available.
- The lecture was canceled.
! "It was" berarti memang seharusnya jam dua. Penyebabnya pesawat pembicaranya terlambat.
`);
  set(`
#
m|I've got two extra copies of the syllabus.|Aku punya dua salinan silabus lebih.
f|Great, I lost mine.|Bagus, punyaku hilang.
? What does the woman imply?
= She would like a copy of the syllabus.
- She does not need the syllabus.
- She will make some copies for the whole class.
- She found the man's syllabus.
! Dia kehilangan miliknya, jadi secara tidak langsung meminta satu.
#
f|Do you think Mark will lend me his notes?|Menurutmu Mark mau meminjamkan catatannya?
m|It never hurts to ask.|Tanya saja, tidak ada ruginya.
? What does the man suggest the woman do?
= Ask Mark for his notes.
- Take her own notes.
- See a doctor.
- Avoid talking to Mark.
! "It never hurts to ask" berarti coba saja tanya. Tidak ada hubungannya dengan sakit.
#
m|How was the job interview?|Bagaimana wawancara kerjanya?
f|I'm keeping my fingers crossed.|Semoga saja berhasil.
? What does the woman mean?
= She hopes to get the job.
- She hurt her hand.
- She turned down the job.
- She missed the interview.
! "Keep one's fingers crossed" berarti berharap semoga berhasil.
#
f|The bus should have been here ten minutes ago.|Busnya mestinya sudah datang sepuluh menit yang lalu.
m|It's always late when it rains.|Kalau hujan memang selalu telat.
? What can be inferred from the conversation?
= It is raining now.
- The bus came early.
- They missed the bus.
- They will walk instead.
! Dia menjelaskan keterlambatan dengan hujan, berarti sekarang sedang hujan.
#
m|Shall we invite Paul to join our study group?|Kita ajak Paul gabung kelompok belajar kita?
f|The more, the merrier.|Makin ramai makin asyik.
? What does the woman mean?
= She would be happy to have Paul in the group.
- She thinks the group is too big.
- She prefers to study alone.
- She believes Paul is too cheerful to be a good student.
! "The more, the merrier" berarti makin banyak orang makin baik, jadi setuju.
#
f|You're wearing a suit! What's the occasion?|Kamu pakai jas! Ada acara apa?
m|I'm giving a presentation to the whole department.|Aku presentasi di depan seluruh jurusan.
? Why is the man dressed up?
= He has to give a presentation.
- He is going to his cousin's wedding.
- He started a new job.
- He was given a present.
! "Presentation" jawabannya. "Present" sebagai hadiah hanya mirip bunyinya.
#
m|I haven't seen Linda around campus lately.|Akhir-akhir ini aku tidak lihat Linda di kampus.
f|Didn't you hear? She's studying abroad this semester.|Belum dengar? Dia kuliah di luar negeri semester ini.
? What does the woman say about Linda?
= She is in another country.
- She has graduated already.
- She is on board a ship.
- She changed her schedule.
! "Abroad" berarti di luar negeri. "On board" hanya mirip bunyinya.
#
f|Are you sure this is the right way to the art building?|Kamu yakin ini jalan yang benar ke gedung seni?
m|Actually, I was following you.|Sebenarnya aku cuma mengikuti kamu.
? What can be inferred about the speakers?
= Neither of them knows the way.
- They have arrived at the art building.
- The man has been there many times.
- The woman wants to go alone.
! Perempuan itu ragu dan pria itu hanya mengikuti, jadi keduanya tidak tahu jalan.
#
m|I'm starving. Is there anything to eat?|Aku lapar sekali. Ada makanan?
f|There's some soup left over from last night.|Ada sisa sup semalam.
? What does the woman imply?
= The man can have the soup.
- She did not cook last night.
- The soup is gone.
- The man should go to a restaurant.
! "Left over" berarti tersisa. Dia menawarkannya secara tidak langsung.
#
f|I heard you're moving off campus.|Kudengar kamu pindah ke luar kampus.
m|As soon as I find an apartment I can afford.|Begitu aku dapat apartemen yang sanggup kubayar.
? What does the man mean?
= He is still looking for a place.
- He has already moved.
- He wants to stay on campus.
- He cannot find his apartment key.
! "As soon as I find" berarti belum dapat.
`);
  set(`
#
f|Professor Allen's exams are always so tricky.|Ujian Profesor Allen selalu menjebak.
m|You can say that again.|Setuju sekali.
? What does the man mean?
= He agrees with the woman.
- He did not hear the woman.
- He has not taken an exam.
- He wants to repeat the course.
! "You can say that again" artinya sangat setuju, bukan minta diulang.
#
m|Would you mind watching my laptop while I get some coffee?|Bisa jaga laptopku sebentar selagi aku beli kopi?
f|As long as you bring me one too.|Asal kamu belikan aku juga.
? What does the woman mean?
= She will watch the laptop if he gets her a coffee.
- She does not want any coffee.
- She will buy the coffee herself and watch her own laptop.
- She would mind watching the laptop.
! "As long as" berarti asalkan, jadi ada syaratnya.
#
f|Did the mechanic fix your bicycle?|Montirnya sudah membetulkan sepedamu?
m|He said it would be cheaper to buy a new one.|Katanya lebih murah beli yang baru.
? What does the man imply?
= The bicycle is not worth repairing.
- The bicycle has already been fixed for free.
- He bought a cheap bicycle.
- The mechanic sells bicycles.
! Kalau lebih murah beli baru, berarti yang lama tidak layak diperbaiki.
#
m|I only got a C on my essay.|Esaiku cuma dapat C.
f|That's still better than half the class.|Itu masih lebih bagus dari separuh kelas.
? What is the woman trying to do?
= Make the man feel better.
- Offer to rewrite the essay.
- Complain about her own grade.
- Ask for the man's advice.
! Dia menghibur dengan membandingkan nilainya dengan teman sekelas.
#
f|I wish I had signed up for the photography course.|Andai aku dulu ikut kursus fotografi itu.
m|They're offering it again in the spring.|Dibuka lagi di musim semi.
? What does the man imply?
= The woman can take the course later.
- The course was not very good.
- The woman should sell her camera.
- The course is full.
! "I wish I had" berarti dulu tidak mendaftar. Pria itu memberi tahu masih ada kesempatan.
#
m|Can I borrow your calculator for the exam?|Boleh pinjam kalkulatormu untuk ujian?
f|Sorry, I'm going to need it myself.|Maaf, aku sendiri perlu.
? What does the woman mean?
= She will be using the calculator.
- She has lost the calculator.
- She has already lent it to someone.
- Calculators are not allowed.
! "I'm going to need it myself" berarti akan dipakai sendiri.
#
f|How's your research paper coming along?|Bagaimana perkembangan makalah penelitianmu?
m|I've barely scratched the surface.|Baru sedikit sekali yang kukerjakan.
? What does the man mean?
= He has only just begun.
- He is almost finished.
- He has damaged his paper.
- He has changed his topic.
! "Barely scratched the surface" adalah idiom: baru menyentuh permukaannya, masih jauh.
#
m|Is it all right if I turn in the form on Monday?|Boleh saya serahkan formulirnya hari Senin?
f|The office stops accepting them on Friday at noon.|Kantornya berhenti menerima hari Jumat siang.
? What does the woman imply?
= Monday will be too late.
- The office is open on Monday.
- The man has the wrong form.
- The form is not necessary.
! Batasnya Jumat siang, jadi Senin sudah terlambat.
#
f|That was quite a storm last night!|Badainya hebat ya semalam!
m|Was it? I slept right through it.|Oh ya? Aku tidur nyenyak terus.
? What does the man mean?
= He did not hear the storm.
- He could not sleep.
- He was outside in the storm.
- He enjoyed the storm.
! "Slept right through it" berarti tidak terbangun sama sekali.
#
m|I'd like to return this sweater, but I've lost the receipt.|Saya mau mengembalikan sweter ini, tapi struknya hilang.
f|I can only offer you store credit in that case.|Kalau begitu saya hanya bisa memberi saldo belanja di toko ini.
? What does the woman mean?
= The man cannot get his money back.
- The man must keep the sweater.
- The man should look for the receipt.
- The store does not take credit cards.
! "Store credit" adalah saldo untuk belanja di toko itu, bukan uang tunai.
`);
  set(`
#
f|Have you decided which laptop to buy?|Sudah memutuskan mau beli laptop yang mana?
m|I'm torn between the lighter one and the cheaper one.|Aku bingung antara yang lebih ringan dan yang lebih murah.
? What does the man mean?
= He cannot decide between two laptops.
- He damaged one of the laptops.
- He will buy both laptops.
- He cannot afford a new laptop this year.
! "Torn between" berarti sulit memilih di antara dua hal.
#
m|Did you catch the name of the new teaching assistant?|Kamu tadi menangkap nama asisten dosen yang baru?
f|It went in one ear and out the other.|Masuk telinga kanan, keluar telinga kiri.
? What does the woman mean?
= She does not remember the name.
- She has a problem with her ears.
- She told him the name already.
- She has not met the assistant.
! Idiom ini sama persis dengan bahasa Indonesia: didengar tetapi langsung lupa.
#
f|The library charges fifty cents a day for overdue books.|Perpustakaan mendenda lima puluh sen per hari untuk buku yang terlambat.
m|Then I owe them a small fortune.|Kalau begitu utangku banyak sekali.
? What can be inferred about the man?
= He has kept some books for too long.
- He is rich.
- He works at the library in the evenings.
- He bought some old books.
! "A small fortune" berarti uang yang banyak: bukunya sudah lama terlambat.
#
m|I didn't know you spoke Japanese.|Aku baru tahu kamu bisa bahasa Jepang.
f|Just enough to order food.|Cuma cukup untuk pesan makanan.
? What does the woman mean?
= She speaks only a little Japanese.
- She works in a restaurant.
- She does not like Japanese food.
- She is a language teacher.
! "Just enough to" berarti hanya sebatas itu.
#
f|Why is the parking lot so empty?|Kenapa parkirannya sepi sekali?
m|It's a holiday. Only the science labs are open.|Hari libur. Cuma laboratorium sains yang buka.
? Why is the parking lot empty?
= Most of the campus is closed.
- Parking has become too expensive.
- The science labs have moved.
- It is too early in the morning.
! Hari libur dan hanya laboratorium yang buka, jadi sebagian besar kampus tutup.
#
m|You'd better take a jacket. It's freezing out there.|Sebaiknya bawa jaket. Di luar dingin sekali.
f|Thanks, but I'm only going next door.|Makasih, tapi aku cuma ke sebelah.
? What does the woman imply?
= She does not need a jacket.
- She has no jacket.
- She thinks it is warm outside.
- She will stay home.
! "Only going next door" adalah alasan menolak saran itu.
#
f|Do you still want to sell your old desk?|Meja lamamu masih mau dijual?
m|You're a day too late.|Kamu telat sehari.
? What does the man imply?
= The desk has already been sold.
- He decided to keep the desk.
- The desk will arrive tomorrow.
- The woman should pay more.
! "A day too late" berarti kemarin sudah terjual.
#
m|I've been trying to reach you all afternoon.|Aku mencoba menghubungimu dari siang.
f|Sorry, I had my phone off during the seminar.|Maaf, ponselku mati selama seminar.
? Why was the man unable to contact the woman?
= Her phone was turned off.
- She had lost her phone.
- He had the wrong number.
- She was talking to someone else.
! "Had my phone off" berarti ponselnya dimatikan.
#
f|I'm going to the drugstore. Do you need anything?|Aku mau ke apotek. Kamu perlu sesuatu?
m|Some cough drops, if it's not too much trouble.|Permen pelega batuk, kalau tidak merepotkan.
? What does the man want the woman to do?
= Buy something for his cough.
- Drive him to the drugstore.
- Stay with him at home.
- Call a doctor for him.
! "If it's not too much trouble" adalah cara sopan untuk meminta tolong.
#
m|So, are you ready for the marathon on Sunday?|Jadi, siap untuk maraton hari Minggu?
f|As ready as I'll ever be.|Sudah semaksimal yang kubisa.
? What does the woman mean?
= She is as prepared as possible.
- She will not take part.
- She needs another week.
- She has never run a long race before.
! "As ready as I'll ever be" berarti sudah siap semampunya.
`);
  set(`
#
f|You didn't have to bring dessert!|Tidak usah repot bawa hidangan penutup!
m|It's the least I could do.|Cuma ini yang bisa kubawa.
? What does the man mean?
= He was happy to bring something.
- He brought too little.
- He does not eat dessert.
- He could not find a better dessert.
! "It's the least I could do" adalah jawaban sopan: memang sudah sepantasnya.
#
m|Is Tom still upset about losing the election?|Tom masih kesal karena kalah pemilihan?
f|He's put it behind him.|Dia sudah melupakannya.
? What does the woman say about Tom?
= He is no longer upset.
- He is behind in his work.
- He won the election.
- He hid the results.
! "Put it behind him" berarti sudah tidak memikirkannya lagi.
#
f|I can't make heads or tails of these instructions.|Aku sama sekali tidak paham petunjuk ini.
m|Here, let me have a look.|Sini, coba kulihat.
? What is the woman's problem?
= She does not understand the instructions.
- She has lost the second page of the instructions.
- She has a headache.
- She is tossing a coin.
! "Can't make heads or tails of" berarti tidak mengerti sama sekali.
#
m|I hear the chemistry department is hiring lab assistants.|Kudengar jurusan kimia mencari asisten laboratorium.
f|I've already sent in my application.|Aku sudah kirim lamaran.
? What does the woman imply?
= She is interested in the job.
- She works in the laboratory now.
- She did not know about the job.
- She wants the man to apply.
! Sudah mengirim lamaran berarti berminat.
#
f|How come you're limping?|Kenapa jalanmu pincang?
m|I tripped over my own feet on the stairs.|Aku kesandung kakiku sendiri di tangga.
? What happened to the man?
= He fell on the stairs.
- He went on a trip.
- His shoes are too small.
- He walked too far.
! "Tripped" berarti tersandung. "Trip" sebagai perjalanan adalah jebakan.
#
m|Should we take a taxi to the theater?|Kita naik taksi ke teater?
f|In this traffic, we'd get there faster on foot.|Macet begini, lebih cepat jalan kaki.
? What does the woman suggest?
= Walking to the theater.
- Waiting for a taxi.
- Seeing another play.
- Driving more slowly.
! "On foot" berarti jalan kaki.
#
f|Your presentation was excellent! Were you nervous?|Presentasimu bagus sekali! Kamu gugup?
m|My knees were shaking the whole time.|Lututku gemetar terus.
? What does the man mean?
= He was very nervous.
- He has a knee injury.
- The room was cold.
- He stood for too long.
! Lutut gemetar di sini tanda gugup, jawaban atas pertanyaan perempuan itu.
#
m|I've had enough of this rain.|Aku sudah bosan dengan hujan ini.
f|The forecast says there's more on the way.|Kata ramalan cuaca masih akan hujan lagi.
? What does the woman mean?
= The rain will continue.
- The weather will improve soon.
- They should leave right away.
- There has not been enough rain.
! "More on the way" berarti hujan lagi yang akan datang.
#
f|I'm having trouble keeping up in calculus.|Aku kesulitan mengikuti kalkulus.
m|The tutoring center helped me a lot last year.|Pusat bimbingan belajar sangat membantuku tahun lalu.
? What does the man imply?
= The woman should go to the tutoring center.
- He can teach the woman calculus if she pays him.
- Calculus was easy for him.
- The tutoring center has closed.
! Dia menceritakan pengalamannya sebagai saran tidak langsung.
#
m|Didn't Steve say he would meet us here at six?|Bukannya Steve bilang mau ketemu kita di sini jam enam?
f|You know Steve. He'll be late to his own wedding.|Kamu tahu Steve. Ke pernikahannya sendiri pun dia bakal telat.
? What does the woman imply about Steve?
= He is often late.
- He is getting married soon.
- He forgot about the meeting.
- He changed the meeting time.
! Itu gurauan: Steve terkenal suka terlambat, bukan benar-benar akan menikah.
`);
  set(`
#
m|Is the gym open on Sunday mornings?|Pusat kebugarannya buka Minggu pagi?
f|Not until noon.|Baru buka tengah hari.
? What does the woman mean?
= The gym opens at twelve on Sundays.
- The gym is closed all day on Sundays.
- The gym closes at noon on Sundays.
- She has never been to the gym.
! "Not until noon" berarti belum buka sebelum pukul 12.
#
f|You look great! Have you been on vacation?|Kamu kelihatan segar! Habis liburan?
m|I wish! I've just been sleeping better.|Maunya sih! Cuma tidurku lebih nyenyak.
? What does the man imply?
= He has not had a vacation.
- He just returned from a long trip.
- He would like to sleep more.
- He is planning a trip for the summer.
! "I wish!" berarti kenyataannya tidak, walau dia ingin.
#
m|Do you want the window seat or the aisle?|Mau kursi dekat jendela atau lorong?
f|I like to stretch my legs, so the aisle, please.|Aku suka meluruskan kaki, jadi lorong saja.
? Why does the woman choose the aisle seat?
= She wants more room for her legs.
- She does not like to look outside.
- She plans to sleep during the flight.
- She wants to sit next to the man.
! "Stretch my legs" berarti meluruskan kaki.
#
f|I can't carry all these groceries by myself.|Aku tidak bisa membawa semua belanjaan ini sendirian.
m|Hold on. I'll get the cart.|Sebentar. Kuambilkan troli.
? What will the man do?
= Bring something to carry the bags.
- Buy the rest of the groceries.
- Hold the bags for the woman.
- Wait for the woman in the car.
! "Cart" berarti troli. "Hold on" berarti tunggu sebentar, bukan memegang.
#
m|I didn't see you at the library last night.|Semalam aku tidak lihat kamu di perpustakaan.
f|I was there, just on a different floor.|Aku ada di sana, cuma di lantai lain.
? What does the woman say?
= She went to the library.
- She studied at home.
- She saw the man there.
- She arrived too late to find a seat.
! "I was there" berarti dia memang datang, hanya beda lantai.
#
f|This restaurant doesn't take credit cards.|Restoran ini tidak menerima kartu kredit.
m|Then I hope you brought some cash.|Kalau begitu semoga kamu bawa uang tunai.
? What does the man imply?
= He does not have any cash.
- He will pay with his credit card.
- He wants to eat somewhere else.
- He thinks the food is too expensive.
! Dia berharap si perempuan yang membayar tunai, artinya dia sendiri tidak punya.
#
m|How do you get to campus every day?|Kamu ke kampus naik apa setiap hari?
f|I used to drive, but now I take the train.|Dulu menyetir, sekarang naik kereta.
? What can be inferred about the woman?
= She no longer drives to campus.
- She has never owned a car.
- She is late for class every day.
- She would rather drive than take the train.
! "Used to drive" berarti dulu, sekarang tidak lagi.
#
f|Your room is so tidy!|Kamarmu rapi sekali!
m|You should have seen it before my parents came.|Coba kamu lihat sebelum orang tuaku datang.
? What does the man imply?
= The room was messy earlier.
- His parents live in the room with him.
- The woman should visit his parents.
- He always keeps his room clean.
! "You should have seen it before" menyiratkan sebelumnya berantakan.
#
m|I've finished my part of the report.|Bagian laporanku sudah selesai.
f|I wish I could say the same.|Andai aku bisa bilang begitu juga.
? What does the woman mean?
= Her part is not finished.
- She has finished as well.
- She wants to read his report.
- She agrees with what he wrote in it.
! "I wish I could say the same" berarti keadaannya kebalikan: dia belum selesai.
#
f|Do you know a good place to get my hair cut?|Tahu tempat potong rambut yang bagus?
m|My sister swears by the salon on Fifth Street.|Kakakku percaya sekali sama salon di Fifth Street.
? What does the man mean?
= His sister likes that salon very much.
- His sister works at a salon downtown.
- His sister had a problem at the salon.
- His sister can cut the woman's hair.
! "Swear by" berarti sangat memercayai atau merekomendasikan, bukan mengumpat.
`);
  set(`
#
m|The printer in the lab isn't working.|Printer di lab tidak berfungsi.
f|Again? They fixed it only yesterday.|Lagi? Padahal baru kemarin dibetulkan.
? What is the woman surprised about?
= The printer has broken down again.
- The lab is closed today.
- The man knows how to fix the printer.
- Nobody has repaired the printer yet.
! "Again?" menunjukkan dia heran karena baru kemarin diperbaiki.
#
f|Aren't you cold without a jacket?|Kamu tidak kedinginan tanpa jaket?
m|I grew up in the mountains. This is nothing.|Aku besar di pegunungan. Segini tidak ada apa-apanya.
? What does the man mean?
= He is used to cold weather.
- He left his jacket in the mountains.
- He would like to borrow a jacket.
- He misses the place where he grew up.
! "This is nothing" berarti dingin segini belum seberapa baginya.
#
m|Can you help me move on Saturday?|Bisa bantu aku pindahan hari Sabtu?
f|I'll be out of town, but Joe might be free.|Aku ke luar kota, tapi Joe mungkin senggang.
? What does the woman suggest?
= The man could ask Joe for help.
- The man should move on Sunday.
- She and Joe will help the man together.
- Joe will be out of town on Saturday.
! Dia sendiri tidak bisa, lalu menyebut Joe sebagai gantinya.
#
f|That was the longest lecture I've ever sat through.|Itu kuliah terpanjang yang pernah kuikuti.
m|And he didn't even get to the main point.|Dan dia bahkan belum sampai ke intinya.
? What do the speakers imply about the lecture?
= They did not enjoy it.
- They wanted it to be longer.
- They arrived when it was almost over.
- They thought the main point was clear.
! Keduanya mengeluh: terlalu lama dan tidak sampai ke inti.
#
m|I'd like two tickets for the eight o'clock show.|Saya mau dua tiket untuk pertunjukan jam delapan.
f|I have only one left for that one, but there's plenty of room at ten.|Untuk yang itu tinggal satu, tapi jam sepuluh masih banyak.
? What does the woman imply?
= The man should see the later show.
- The man should arrive before eight.
- Both shows are completely sold out.
- The ten o'clock show is more expensive.
! Dua tiket hanya bisa didapat untuk jam sepuluh.
#
f|I hardly recognized Peter at the party.|Aku hampir tidak mengenali Peter di pesta itu.
m|I know. He's lost so much weight.|Iya. Dia kurusan sekali.
? What do the speakers say about Peter?
= He looks different from before.
- He did not come to the party.
- He is worried about his health.
- He did not recognize the woman.
! "Hardly recognized" berarti hampir tidak mengenali karena penampilannya berubah.
#
m|Should I put more sugar in this?|Perlu kutambah gulanya?
f|Any more and it will be candy!|Tambah lagi, jadi permen nanti!
? What does the woman mean?
= It is already sweet enough.
- She would like some candy.
- The man should add a little more.
- She does not eat anything sweet.
! Dia bercanda: sudah terlalu manis.
#
f|How was your weekend at the lake?|Bagaimana akhir pekanmu di danau?
m|It would have been perfect without the mosquitoes.|Sempurna, kalau saja tidak ada nyamuk.
? What does the man mean?
= Insects bothered him.
- He could not go to the lake.
- Everything about the trip was perfect.
- He wanted to stay at the lake longer.
! "Would have been" berarti kenyataannya tidak sempurna, karena nyamuk.
#
m|I'm going to ask for my money back.|Aku mau minta uangku kembali.
f|Good luck. The sign says all sales are final.|Semoga berhasil. Tulisannya, barang yang sudah dibeli tidak bisa dikembalikan.
? What does the woman imply?
= The man will probably not get a refund.
- The man is lucky to find a sale.
- The store is having its final sale.
- The man should read the price again.
! "All sales are final" berarti tidak ada pengembalian. "Good luck" di sini bernada ragu.
#
f|Have you met the new dean?|Sudah ketemu dekan yang baru?
m|Only in passing.|Cuma sekilas.
? What does the man mean?
= He met the dean very briefly.
- He passed the dean's course.
- He has never seen the dean at all.
- He had a long talk with the dean.
! "In passing" berarti sekilas, sambil lewat.
`);
  set(`
#
m|I'm sorry, but I can't read your handwriting here.|Maaf, tulisan tanganmu di sini tidak terbaca.
f|Don't feel bad. Sometimes I can't either.|Tidak apa-apa. Kadang aku juga tidak bisa.
? What does the woman mean?
= Her handwriting is hard to read.
- She does not feel well today.
- She cannot see without her glasses.
- She did not write the note herself.
! Dia mengakui tulisannya sendiri kadang tidak terbaca olehnya.
#
f|Did the committee like your proposal?|Panitianya suka usulanmu?
m|Let's just say I have some rewriting to do.|Yah, pokoknya ada yang harus kutulis ulang.
? What does the man imply?
= His proposal was not accepted as it was.
- The committee has not read his proposal yet.
- He has decided to join the committee.
- The committee liked every part of it.
! Harus menulis ulang berarti usulannya belum diterima begitu saja.
#
m|Do you have any plans for the long weekend?|Ada rencana buat libur panjang?
f|Sleeping, mostly.|Tidur, kebanyakan.
? What does the woman mean?
= She intends to rest.
- She is too tired to talk about it.
- She plans to travel at night.
- She has not been sleeping well lately.
! Rencananya hanya beristirahat.
#
f|Let me pay for lunch this time.|Biar aku yang bayar makan siang kali ini.
m|You paid last time. It's my treat.|Yang kemarin kamu. Sekarang aku yang traktir.
? What does the man want to do?
= Pay for the meal.
- Share the cost of the meal.
- Give the woman some candy.
- Have lunch another time.
! "It's my treat" berarti aku yang traktir.
#
m|Is this book any good?|Buku ini bagus tidak?
f|I couldn't put it down.|Aku tidak bisa berhenti membacanya.
? What does the woman say about the book?
= It is very interesting.
- It is too heavy to carry.
- She has not finished it yet.
- She cannot remember where she left it.
! "Couldn't put it down" berarti begitu menarik sampai tidak bisa berhenti.
#
f|I've got a terrible headache.|Kepalaku sakit sekali.
m|You've been staring at that screen for six hours.|Kamu sudah menatap layar itu enam jam.
? What does the man imply?
= The woman should take a break.
- The woman needs a bigger screen.
- He has been waiting for six hours.
- The woman should see a doctor today.
! Dia menunjukkan penyebabnya: terlalu lama di depan layar.
#
m|Why didn't you wear your new shoes?|Kenapa tidak pakai sepatu barumu?
f|In this mud? Are you kidding?|Di lumpur begini? Bercanda, ya?
? What does the woman mean?
= She does not want to get her shoes dirty.
- She has already cleaned her shoes.
- She thinks the man's joke is funny.
- She could not find her new shoes this morning.
! Pertanyaan baliknya berarti: tentu tidak, nanti kotor.
#
f|How many more pages do we have to read?|Berapa halaman lagi yang harus kita baca?
m|We're not even a third of the way through.|Sepertiganya saja belum.
? What does the man mean?
= Most of the reading is still left.
- They have three pages left.
- They have already read enough for today.
- He has read more than the woman.
! Belum sampai sepertiga berarti sebagian besar belum dibaca.
#
m|I think I'll take the shortcut through the park.|Aku mau lewat jalan pintas taman saja.
f|At night? I'd stick to the main road.|Malam-malam? Kalau aku, tetap di jalan besar.
? What does the woman suggest?
= The man should not go through the park.
- The man should wait until tomorrow morning.
- The man should walk with her to the park.
- The main road is longer but more beautiful.
! "Stick to" berarti tetap memakai. Lewat taman malam hari kurang aman.
#
f|I sent out twenty applications and got one reply.|Aku mengirim dua puluh lamaran dan dapat satu balasan.
m|Well, one is all you need.|Yah, satu juga sudah cukup.
? What does the man mean?
= The woman still has a good chance.
- The woman should send out more letters.
- He received only one reply, too.
- The woman applied to too many places.
! Dia menyemangati: untuk dapat kerja, satu balasan saja cukup.
`);
  set(`
#
m|Shouldn't we call a repairman?|Apa tidak sebaiknya panggil tukang?
f|Not before I've had a go at it.|Jangan dulu, aku mau coba sendiri.
? What does the woman want to do?
= Try to fix it herself.
- Leave before the repairman comes.
- Buy a new one instead.
- Ask the man to repair it.
! "Have a go at" berarti mencoba.
#
f|You were right about that professor.|Kamu benar soal profesor itu.
m|I told you he was tough but fair.|Sudah kubilang, dia keras tapi adil.
? What does the woman now think of the professor?
= He is strict, but he treats students fairly.
- He is one of the easiest teachers on campus.
- He is often wrong about his students.
- He does not grade papers fairly.
! Dia setuju dengan pendapat si laki-laki: "tough but fair".
#
m|I'm supposed to give a speech at my brother's wedding.|Aku harus pidato di pernikahan kakakku.
f|Keep it short, and everyone will love you.|Singkat saja, pasti semua senang.
? What advice does the woman give?
= The speech should not be long.
- The speech should be about love.
- The man should not give a speech.
- The man should practice in front of others.
! "Keep it short" berarti buat singkat.
#
f|Is the pharmacy still open?|Apoteknya masih buka?
m|If you run, you might just make it.|Kalau lari, mungkin masih sempat.
? What does the man imply?
= The pharmacy will close very soon.
- The pharmacy is too far to walk to.
- The woman should exercise more often.
- The pharmacy closed a few minutes ago.
! "Just make it" berarti nyaris terlambat tetapi masih sempat.
#
m|Did you get the notes from yesterday's class?|Kamu dapat catatan kelas kemarin?
f|I was going to ask you the same thing.|Aku baru mau tanya hal yang sama.
? What can be inferred about the woman?
= She does not have the notes.
- She took notes for the man.
- She enjoyed yesterday's class.
- She will give the notes to the man later.
! Dia juga butuh catatannya, jadi dia tidak punya.
#
f|I love your apartment! How did you find it?|Aku suka apartemenmu! Bagaimana dapatnya?
m|Pure luck. My cousin was moving out.|Murni untung. Sepupuku mau pindah.
? How did the man find his apartment?
= Through a relative.
- Through a newspaper ad.
- With the help of an agent.
- By walking around the neighborhood.
! "Cousin" (sepupu) adalah "relative" (kerabat). Soal TOEFL sering mengganti kata begini.
#
m|This coffee is stone cold.|Kopi ini sudah dingin sekali.
f|You ordered it an hour ago!|Kamu pesannya sejam yang lalu!
? What does the woman imply?
= The man waited too long to drink it.
- The man ordered cold coffee by mistake.
- The coffee took an hour to arrive.
- The man should complain to the waiter.
! Kopinya dingin karena dibiarkan satu jam.
#
f|How was the traffic coming in?|Tadi lalu lintasnya bagaimana?
m|I've had faster trips on foot.|Jalan kaki saja pernah lebih cepat.
? What does the man mean?
= The traffic was very slow.
- He walked instead of driving.
- He arrived faster than usual.
- He enjoys going places on foot.
! Dilebih-lebihkan: macetnya sampai kalah cepat dari jalan kaki.
#
m|Is Professor Lang's class worth taking?|Kelas Profesor Lang layak diambil?
f|It changed my whole way of thinking.|Kelas itu mengubah seluruh cara berpikirku.
? What does the woman imply?
= She recommends the class.
- She changed to a different class.
- She thinks the class is too hard.
- She has not made up her mind about it.
! Kelas yang mengubah cara berpikirnya tentu dia anggap layak.
#
f|I can't believe they raised the bus fare again.|Tidak percaya, tarif busnya naik lagi.
m|At this rate, it'll be cheaper to take a taxi.|Kalau begini terus, lebih murah naik taksi.
? What does the man mean?
= The bus is becoming too expensive.
- He usually goes to work by taxi.
- Taxis have become cheaper recently.
- The woman should pay the fare for him.
! Dia melebih-lebihkan untuk menyindir tarif bus yang terus naik.
`);
  set(`
#
m|Do you think we need to rehearse again?|Menurutmu kita perlu latihan lagi?
f|One more time wouldn't hurt.|Sekali lagi juga tidak ada ruginya.
? What does the woman mean?
= They should practice once more.
- She hurt herself during practice.
- They have practiced enough already.
- She does not have time for another practice.
! "Wouldn't hurt" berarti tidak ada ruginya, jadi sebaiknya dilakukan.
#
f|Did you finish the crossword puzzle?|Teka-teki silangnya selesai?
m|All but one word.|Semua, kecuali satu kata.
? What does the man mean?
= There is one word he could not find.
- He found only one word in the puzzle.
- He finished the whole puzzle by himself.
- He wants the woman to give him a clue.
! "All but one" berarti semua kecuali satu.
#
m|I'm thinking of asking Dr. Brown for a letter of recommendation.|Aku mau minta surat rekomendasi ke Dr. Brown.
f|She's leaving for Europe on Friday, you know.|Dia berangkat ke Eropa hari Jumat, lho.
? What does the woman imply?
= The man should ask her soon.
- The man should go to Europe, too.
- Dr. Brown does not write such letters.
- Dr. Brown has already left for Europe.
! Karena Dr. Brown segera pergi, permintaannya harus cepat.
#
f|You're not eating your cake.|Kuemu tidak dimakan.
m|I'm saving the best for last.|Yang terbaik disimpan buat terakhir.
? What does the man mean?
= He will eat the cake later.
- He does not like sweet food.
- He is saving money for a cake.
- He wants to give his cake to the woman.
! Kuenya dianggap paling enak, jadi dimakan terakhir.
#
m|The weather report said it would be sunny.|Ramalan cuacanya bilang bakal cerah.
f|So much for the weather report.|Ya sudah, percuma ramalan cuacanya.
? What does the woman imply?
= The report was wrong.
- The report was too long.
- She did not hear the report.
- She is glad that it is sunny.
! "So much for ..." diucapkan saat sesuatu ternyata mengecewakan atau tidak benar.
#
f|Could you turn in my form when you go downstairs?|Bisa kumpulkan formulirku waktu kamu turun?
m|Consider it done.|Beres.
? What does the man mean?
= He will do what she asks.
- He has already turned in his form.
- He is not going downstairs today.
- He needs time to think about it.
! "Consider it done" berarti anggap saja sudah beres.
#
m|I thought Nancy hated cooking.|Kukira Nancy benci memasak.
f|She did, until she took that class.|Dulu iya, sampai dia ikut kelas itu.
? What does the woman say about Nancy?
= Nancy now likes to cook.
- Nancy teaches a cooking class.
- Nancy dropped out of the class.
- Nancy still does not enjoy cooking.
! "Until" menandai perubahan: sejak ikut kelas, dia jadi suka.
#
f|Is there any news about the scholarship?|Ada kabar soal beasiswanya?
m|They're keeping us in the dark.|Kami dibiarkan tidak tahu apa-apa.
? What does the man mean?
= He has not been told anything.
- He did not get the scholarship.
- The office has turned off its lights.
- The news will be announced tonight.
! "Keep in the dark" berarti tidak diberi tahu.
#
m|How do you like your new glasses?|Bagaimana kacamata barumu?
f|I had no idea trees had so many leaves!|Aku baru tahu daun pohon sebanyak itu!
? What does the woman imply?
= She can see much better now.
- She has started to study plants.
- She needs to clean her new glasses.
- She prefers her old pair of glasses.
! Sekarang dia bisa melihat rincian yang dulu kabur.
#
f|Have you talked to your roommate about the noise?|Sudah bicara dengan teman sekamarmu soal berisiknya?
m|I might as well talk to the wall.|Sama saja bicara dengan tembok.
? What does the man mean?
= His roommate does not listen to him.
- The walls of his room are too thin.
- He has not spoken to his roommate yet.
- He and his roommate have become good friends.
! Bicara dengan tembok berarti tidak ada gunanya.
`);
  set(`
#
m|I'm surprised you're taking physics.|Kaget juga kamu ambil fisika.
f|It's not as if I had a choice.|Bukan berarti aku punya pilihan.
? What does the woman imply?
= The course is required.
- She has always liked physics.
- She chose physics over chemistry.
- She would be happy to help the man.
! Dia tidak punya pilihan, artinya mata kuliahnya wajib.
#
f|Do you think this dress is too formal?|Menurutmu gaun ini terlalu resmi?
m|It's a barbecue, not a wedding.|Ini acara bakar-bakar, bukan pernikahan.
? What does the man imply?
= The woman should wear something simpler.
- The woman should buy a wedding gift.
- The dress is perfect for the event.
- He would rather go to a wedding instead.
! Untuk acara santai, gaun itu terlalu resmi.
#
m|I'd better write down the address.|Sebaiknya kucatat alamatnya.
f|No need. You can't miss it. It's the only pink house on the block.|Tidak perlu. Pasti ketemu. Itu satu-satunya rumah merah muda di blok itu.
? What does the woman mean?
= The house is easy to find.
- The man will miss the party.
- The man should not visit the house.
- She has already written the address down.
! "You can't miss it" berarti pasti ketemu, bukan soal ketinggalan.
#
f|My flight was canceled, so I had to spend the night at the airport.|Penerbanganku dibatalkan, jadi aku harus bermalam di bandara.
m|No wonder you look so worn out.|Pantas kamu kelihatan capek sekali.
? What does the man say about the woman?
= She looks very tired.
- Her clothes look old.
- She should wear something warmer.
- She is lucky that she did not fly.
! "Worn out" untuk orang berarti kelelahan. Untuk baju baru berarti usang.
#
m|Did you ever get hold of the landlord?|Akhirnya berhasil menghubungi pemilik kos?
f|After the tenth call.|Setelah telepon kesepuluh.
? What does the woman mean?
= It was difficult to reach the landlord.
- The landlord called her ten times.
- She will call the landlord at ten.
- She has given up trying to call him.
! Berhasil, tetapi baru pada percobaan kesepuluh.
#
f|Let's take the stairs.|Lewat tangga saja, yuk.
m|To the twelfth floor? After you!|Ke lantai dua belas? Silakan duluan!
? What does the man imply?
= He does not want to climb that far.
- He will follow the woman upstairs.
- He lives on the twelfth floor.
- He thinks the stairs are faster than the elevator.
! Nada bercanda: silakan sendiri, aku tidak ikut.
#
m|Was the test as bad as everyone said?|Ujiannya separah kata orang?
f|Worse, if that's possible.|Lebih parah, kalau itu mungkin.
? What does the woman mean?
= The test was extremely difficult.
- The test was easier than she expected.
- She did not take the test.
- Everyone else did worse than she did on it.
! Lebih parah dari yang dikatakan orang.
#
f|I wish I had your talent for languages.|Andai aku punya bakat bahasamu.
m|Talent? You didn't see me studying until midnight every day.|Bakat? Kamu tidak lihat aku belajar sampai tengah malam tiap hari.
? What does the man imply?
= His success comes from hard work.
- He was born with a gift for languages.
- He does not speak any other languages well.
- The woman should study with him at night.
! Dia menolak kata "bakat": hasilnya dari belajar keras.
#
m|Is that your cat on the roof?|Itu kucingmu di atap?
f|Not again!|Aduh, lagi-lagi!
? What can be inferred from the conversation?
= The cat has done this before.
- The woman does not own a cat.
- The cat has never left the house.
- The man is afraid of the woman's cat.
! "Not again!" berarti sudah pernah terjadi sebelumnya.
#
f|I'm going to paint the kitchen yellow.|Dapurnya mau kucat kuning.
m|Yellow? Well, it's your kitchen.|Kuning? Yah, itu kan dapurmu.
? What does the man imply?
= He does not like the color.
- He thinks yellow is a cheerful color.
- He will help the woman paint the kitchen.
- He would like to paint his kitchen as well.
! "Well, it's your kitchen" adalah cara halus berkata: aku kurang setuju, tetapi terserah kamu.
`);
  set(`
#
m|I must have gained five kilos over the holidays.|Kayaknya liburan ini aku naik lima kilo.
f|You and me both.|Kita sama.
? What does the woman mean?
= She gained weight, too.
- They should both go on a diet.
- She did not notice the change.
- She spent the holidays with the man.
! "You and me both" berarti aku juga begitu.
#
f|What did Professor Diaz say about your outline?|Profesor Diaz bilang apa soal kerangka tulisanmu?
m|She gave me the green light.|Dia memberi lampu hijau.
? What does the man mean?
= He can start writing.
- He has to change his topic.
- She did not have time to read it.
- She asked him to use a different color.
! "Green light" berarti izin untuk melanjutkan.
#
m|The team hasn't won a single game this season.|Tim itu belum menang sekali pun musim ini.
f|And yet the stadium is full every week.|Tapi stadionnya tetap penuh tiap minggu.
? What does the woman find surprising?
= People still come to watch the team.
- The team has finally won a game.
- The stadium is too small for the team.
- Tickets for the games are so expensive this season.
! "And yet" menandai hal yang mengejutkan: tetap ramai walau kalah terus.
#
f|Do you want to try the new Thai place?|Mau coba restoran Thailand yang baru?
m|You had me at "Thai."|Dengar kata "Thailand" saja aku sudah mau.
? What does the man mean?
= He is happy to go there.
- He has eaten there already.
- He does not know the restaurant.
- He would prefer another kind of food.
! Ungkapan "you had me at ..." berarti langsung setuju begitu mendengar kata itu.
#
m|I can't get my computer to start.|Komputerku tidak mau menyala.
f|Did you check whether it's plugged in?|Sudah dicek kabelnya tercolok?
? What does the woman suggest?
= There may be a simple reason for the problem.
- The man should start working without a computer.
- The computer is too old to be repaired.
- The man should take it to the shop.
! Kabel belum tercolok adalah sebab paling sederhana.
#
f|Has the plumber come yet?|Tukang ledengnya sudah datang?
m|He came, he looked, and he said he'd be back tomorrow.|Datang, lihat-lihat, lalu bilang besok kembali.
? What can be inferred from the conversation?
= The problem has not been fixed.
- The plumber never came to the house.
- The man repaired the problem himself.
- The plumber finished the job quickly.
! Dia hanya melihat dan akan kembali besok, jadi belum dibetulkan.
#
m|Your brother seems to know everyone here.|Kakakmu sepertinya kenal semua orang di sini.
f|He's never met a stranger.|Buat dia tidak ada orang asing.
? What does the woman say about her brother?
= He makes friends easily.
- He does not like to meet new people.
- He has lived here all his life.
- He was told not to talk to strangers as a child.
! Artinya orang asing pun langsung jadi teman.
#
f|I think I'll drop by the bakery before it closes.|Aku mau mampir ke toko roti sebelum tutup.
m|Pick up a loaf for me, will you?|Belikan satu buatku, ya?
? What does the man ask the woman to do?
= Buy some bread for him.
- Pick him up at the bakery.
- Drop him off at his house.
- Close the door when she leaves.
! "Pick up a loaf" berarti membelikan roti, bukan menjemput.
#
m|I left three messages, and she still hasn't called back.|Sudah tiga pesan kutinggalkan, dia belum menelepon balik.
f|Maybe she's trying to tell you something.|Mungkin itu isyarat buatmu.
? What does the woman imply?
= The person does not want to talk to the man.
- The person has lost her telephone.
- The person will call the man back very soon.
- The man should leave one more message.
! Tidak menelepon balik adalah pesan tersendiri: dia tidak mau bicara.
#
f|So, was the hotel as nice as in the pictures?|Jadi, hotelnya sebagus di foto?
m|The lobby was.|Lobinya sih iya.
? What does the man imply?
= The rest of the hotel was disappointing.
- The hotel was better than in the pictures.
- He took many pictures of the lobby.
- He did not stay at the hotel in the end.
! Hanya lobinya yang disebut, jadi bagian lain mengecewakan.
`);

  // ======================= PERCAKAPAN PANJANG (ITP Part B) =======================
  part("panjang", "Percakapan panjang", "Satu percakapan agak panjang dengan empat pertanyaan. Ini Part B di TOEFL ITP.");
  set(`
# Listen to a conversation between two students about housing.
f|Hi, Mark. You look worried. What's wrong?|Hai, Mark. Kamu kelihatan khawatir. Ada apa?
m|I just found out that the dorm is raising its fees next semester. I don't think I can afford to stay.|Aku baru tahu biaya asrama naik semester depan. Rasanya aku tidak sanggup bertahan di sana.
f|Have you thought about sharing an apartment off campus? My cousin pays much less than I do.|Sudah terpikir berbagi apartemen di luar kampus? Sepupuku bayarnya jauh lebih murah dari aku.
m|I have, but I don't own a car, and most of the cheap places are far from here.|Sudah, tapi aku tidak punya mobil, dan tempat yang murah kebanyakan jauh dari sini.
f|There's a free shuttle bus from Oak Street, you know. It runs every fifteen minutes until midnight.|Ada bus antar-jemput gratis dari Oak Street, lho. Jalan tiap lima belas menit sampai tengah malam.
m|Really? I had no idea. That would solve my biggest problem.|Masa? Aku tidak tahu. Itu menyelesaikan masalah terbesarku.
f|The housing office keeps a list of students who are looking for roommates. You should stop by before Friday. The good places go fast.|Kantor perumahan punya daftar mahasiswa yang mencari teman sekamar. Mampirlah sebelum Jumat. Tempat yang bagus cepat habis.
m|I'll go right after lunch. Thanks a lot.|Aku ke sana habis makan siang. Makasih banyak.
? What is the man's problem?
= His dormitory is becoming too expensive.
- He does not get along with his roommate.
- His dormitory is too far from campus.
- He missed the deadline for housing.
! Di awal dia bilang biaya asrama naik dan dia tidak sanggup membayarnya.
? Why did the man hesitate to live off campus?
= He does not have a car.
- He wants to live alone.
- He dislikes the apartments there.
- He heard the area was noisy.
! "I don't own a car, and most of the cheap places are far." Dia tidak punya mobil, padahal tempat kos yang murah letaknya jauh.
? What does the woman say about the shuttle bus?
= It does not cost anything.
- It stops running at noon.
- It comes once an hour.
- It is always crowded.
! "Free shuttle bus" berarti gratis. Jalannya tiap lima belas menit sampai tengah malam, bukan siang.
? What will the man probably do this afternoon?
= Visit the housing office.
- Take a bus to Oak Street.
- Have lunch with the woman.
- Call the woman's cousin.
! "I'll go right after lunch" merujuk ke kantor perumahan.
`);
  set(`
# Listen to a conversation between a student and a librarian.
m|Excuse me. I'm looking for an article from a journal called Marine Life, but the 1998 volume isn't on the shelf.|Permisi. Saya mencari artikel dari jurnal Marine Life, tapi jilid 1998 tidak ada di rak.
f|Let me check. Oh, everything before the year 2000 was moved to storage last summer.|Saya cek dulu. Oh, semua terbitan sebelum tahun 2000 dipindahkan ke gudang musim panas lalu.
m|Oh no. Does that mean I can't read it?|Aduh. Berarti saya tidak bisa membacanya?
f|No, not at all. You fill out a request form, and we bring it here within two days.|Bisa kok. Isi formulir permintaan, lalu kami bawakan ke sini dalam dua hari.
m|Two days? I have to present on Thursday, and that's tomorrow.|Dua hari? Saya harus presentasi hari Kamis, itu besok.
f|In that case, try the online database. Many of the older articles have been scanned.|Kalau begitu, coba basis data daring. Banyak artikel lama sudah dipindai.
m|I tried from home last night, but it asked me for a password.|Semalam saya coba dari rumah, tapi diminta kata sandi.
f|It's free on the library computers. There's one open by the window. Just type in the title of the article.|Di komputer perpustakaan gratis. Ada satu yang kosong dekat jendela. Ketik saja judul artikelnya.
? What does the man need?
= An article from an old journal.
- A book about computers.
- A new library card.
- A place to give his presentation.
! Dia mencari artikel dari jurnal tahun 1998.
? What happened to the older journals?
= They were put in storage.
- They were sold last summer.
- They were damaged by water.
- They were sent to another library.
! "Everything before the year 2000 was moved to storage." "Moved to storage" artinya dipindahkan ke gudang penyimpanan.
? Why can't the man wait two days?
= He has to give a presentation tomorrow.
- He is leaving town on Thursday.
- The library will be closed.
- His library card is about to expire this week.
! Presentasinya hari Kamis, dan itu besok.
? What does the woman suggest that the man do?
= Use a computer in the library.
- Buy the journal online.
- Ask for a new password.
- Fill out the request form at home.
! Basis datanya gratis kalau dibuka dari komputer perpustakaan.
`);
  set(`
# Listen to a conversation between a student and her advisor.
f|Professor Hall, do you have a minute? I'd like to talk about my schedule for the fall.|Profesor Hall, ada waktu sebentar? Saya ingin membicarakan jadwal saya untuk musim gugur.
m|Of course, Anna. Have a seat. I see you've signed up for six courses. That's a lot.|Tentu, Anna. Silakan duduk. Kamu mendaftar enam mata kuliah. Itu banyak.
f|I know, but I'd like to graduate a semester early so I can start working.|Saya tahu, tapi saya ingin lulus satu semester lebih cepat supaya bisa mulai bekerja.
m|I understand. But two of these are laboratory courses, and each lab meets for four hours a week.|Saya mengerti. Tapi dua di antaranya kuliah praktikum, dan tiap praktikum empat jam seminggu.
f|Is there another way to finish early?|Ada cara lain supaya cepat selesai?
m|You could take one of the labs in the summer. The classes are smaller, and you'd get more help.|Kamu bisa ambil salah satu praktikum di musim panas. Kelasnya lebih kecil, dan kamu lebih banyak dibantu.
f|I hadn't thought of that. But I'm supposed to work at my uncle's shop this summer.|Tidak terpikir oleh saya. Tapi musim panas ini saya mestinya bekerja di toko paman.
m|The summer lab meets only in the mornings, so you might be able to do both.|Praktikum musim panas cuma pagi hari, jadi mungkin kamu bisa menjalani keduanya.
f|That sounds perfect. I'll call my uncle tonight.|Pas sekali. Saya telepon paman nanti malam.
? Why does the woman want to take six courses?
= She wants to finish her degree sooner.
- Her advisor recommended it.
- She failed two of her courses last year.
- She enjoys laboratory work.
! "I'd like to graduate a semester early." Dia ingin lulus satu semester lebih cepat, jadi harus mengambil lebih banyak kelas.
? What is the professor concerned about?
= The laboratory courses take a lot of time.
- The woman's grades have been getting lower lately.
- The courses are already full.
- The woman has chosen the wrong major.
! Dia menekankan tiap praktikum memakan empat jam seminggu.
? What does the professor say about summer classes?
= They have fewer students.
- They are more expensive.
- They meet in the evening.
- They are taught by assistants.
! "The classes are smaller" berarti muridnya lebih sedikit.
? What will the woman probably talk to her uncle about?
= Working only in the afternoons.
- Lending her money for school.
- Closing the shop for the summer.
- Driving her to the laboratory.
! Praktikumnya pagi, jadi dia perlu bekerja siang hari. Ini soal menarik kesimpulan.
`);
  set(`
# Listen to a conversation between two friends about a trip.
m|So, how was the camping trip? I heard it rained all weekend.|Jadi, bagaimana kemahnya? Kudengar hujan terus sepanjang akhir pekan.
f|Only on Saturday night. The real problem was the tent. We forgot the poles!|Cuma Sabtu malam. Masalah sebenarnya tendanya. Kami lupa bawa tiangnya!
m|You're kidding! What did you do?|Bercanda kamu! Terus gimana?
f|We tied a rope between two trees and hung the tent over it. It actually worked, until the wind picked up.|Kami ikat tali di antara dua pohon lalu menggantungkan tendanya. Sempat berhasil, sampai anginnya kencang.
m|So you slept in the car?|Jadi kalian tidur di mobil?
f|No, a family at the next site had an extra tent. They even cooked breakfast for us.|Tidak, keluarga di sebelah punya tenda lebih. Mereka bahkan memasakkan kami sarapan.
m|That was nice of them. Would you go again?|Baik sekali mereka. Kamu mau pergi lagi?
f|In a heartbeat. The view from the lake at sunrise was unbelievable. But next time I'm writing a list.|Mau banget. Pemandangan dari danau waktu matahari terbit luar biasa. Tapi lain kali aku bikin daftar.
? What went wrong on the trip?
= Part of the tent was left behind.
- The car broke down.
- They could not find the way to the lake.
- It rained the whole weekend.
! Tiang tendanya tertinggal. Hujannya hanya Sabtu malam.
? How did they first try to solve the problem?
= They used a rope and some trees.
- They slept in the car.
- They bought another tent in a nearby town.
- They moved to a hotel.
! Tali diikat di antara dua pohon, lalu tendanya digantung.
? Who helped them?
= People who were camping nearby.
- Workers at the park.
- The man, his wife, and their children.
- A driver on the road.
! "A family at the next site" berarti keluarga yang berkemah di sebelah.
? What does the woman mean when she says "in a heartbeat"?
= She would gladly go again.
- She was very frightened.
- The trip was too short.
- Her heart is not strong.
! "In a heartbeat" berarti tanpa berpikir dua kali.
`);
  set(`
# Listen to a conversation between two students about a class project.
f|Have you picked a topic for the psychology project yet?|Sudah pilih topik untuk proyek psikologi?
m|I was going to do dreams, but half the class is doing that. Now I'm leaning toward memory.|Tadinya aku mau soal mimpi, tapi separuh kelas mengambil itu. Sekarang aku condong ke ingatan.
f|Memory is a huge topic. Professor Kim said we have to be specific.|Ingatan itu topik yang luas sekali. Profesor Kim bilang harus spesifik.
m|Right. So I want to test whether music helps people remember lists of words.|Betul. Jadi aku mau menguji apakah musik membantu orang mengingat daftar kata.
f|That's clever. How many people do you need?|Cerdik juga. Butuh berapa orang?
m|At least twenty. Ten will study in silence, and ten will listen to music. I only have twelve so far.|Paling sedikit dua puluh. Sepuluh belajar dalam hening, sepuluh sambil dengar musik. Sejauh ini baru dua belas.
f|You can count me in. And why don't you put up a notice in the student center?|Aku ikut. Dan kenapa tidak pasang pengumuman di pusat kegiatan mahasiswa?
m|Good idea. I'll offer free coffee. That always works.|Ide bagus. Aku tawarkan kopi gratis. Itu selalu manjur.
? Why did the man change his topic?
= Too many students chose the same one.
- His professor did not like it.
- He could not find enough books in the library.
- It was too specific.
! "Half the class is doing that" berarti banyak yang memilih topik mimpi.
? What will the man's project examine?
= The effect of music on memory.
- The reason people dream.
- The history of popular music.
- The number of words people know.
! Dia menguji apakah musik membantu orang mengingat kata.
? How many more people does the man need?
= At least eight, including the woman.
- Twelve.
- Exactly ten, not counting the woman.
- Twenty.
! Butuh dua puluh, baru ada dua belas, jadi kurang delapan. Perempuan itu salah satunya.
? What will the man give to people who take part?
= Something to drink.
- A small amount of money.
- A list of words.
- Tickets to a concert.
! "I'll offer free coffee." Kopi gratis termasuk minuman, jadi "something to drink".
`);
  set(`
# Listen to a conversation between a student and a clerk in the financial aid office.
m|Hi, I got a letter saying my scholarship payment is on hold.|Halo, saya dapat surat yang bilang pembayaran beasiswa saya ditahan.
f|Let me look you up. It seems we never received your grades from last semester.|Saya cari dulu datanya. Sepertinya kami belum menerima nilai semester lalu.
m|That's strange. I spent last semester at a university in Spain. Maybe that's why.|Aneh. Semester lalu saya kuliah di universitas di Spanyol. Mungkin itu sebabnya.
f|That explains it. Foreign grades have to be approved by the international office before they reach us.|Pantas. Nilai dari luar negeri harus disahkan kantor internasional dulu sebelum sampai ke kami.
m|How long does that take? My tuition is due on the first of the month.|Berapa lama? Uang kuliah saya jatuh tempo tanggal satu.
f|Usually three weeks. But I can give you an extension, so you won't be charged a late fee.|Biasanya tiga minggu. Tapi saya bisa beri perpanjangan, jadi kamu tidak kena denda.
m|That's a relief. Is there a form for that?|Lega rasanya. Ada formulirnya?
f|Yes, right here. Sign at the bottom, and bring me a copy of your letter tomorrow.|Ada, ini. Tanda tangan di bawah, dan besok bawakan salinan suratmu.
? Why did the man come to the office?
= His scholarship money has not been paid.
- He wants to study in Spain.
- He lost the grade report from his last semester.
- He needs a part-time job.
! "My scholarship payment is on hold" berarti pembayarannya ditahan.
? What caused the problem?
= His grades came from a foreign university.
- He did not sign a form.
- He failed one of his courses last semester.
- He paid his tuition late.
! Nilai luar negeri harus disahkan dulu oleh kantor internasional.
? What does the woman offer to do?
= Give the man more time to pay.
- Call the university in Spain.
- Lower his tuition.
- Approve his grades herself.
! "Extension" berarti perpanjangan waktu.
? What must the man do tomorrow?
= Bring a copy of the letter.
- Pay a late fee.
- Visit the international office.
- Fill out a second form.
! "Bring me a copy of your letter tomorrow." Dia diminta membawa salinan suratnya besok.
`);
  set(`
# Listen to a conversation between a student and a professor about a paper.
f|Professor Webb, do you have a minute? I'm having trouble with my paper on Roman roads.|Profesor Webb, ada waktu sebentar? Saya kesulitan dengan makalah saya tentang jalan Romawi.
m|Of course. What seems to be the problem?|Tentu. Apa masalahnya?
f|I've found too much. I have thirty pages of notes, and I don't know where to begin.|Saya menemukan terlalu banyak. Catatan saya tiga puluh halaman, dan saya tidak tahu harus mulai dari mana.
m|That usually means the topic is too big. You can't cover every road in the empire in eight pages.|Itu biasanya berarti topiknya terlalu besar. Kamu tidak bisa membahas semua jalan di kekaisaran dalam delapan halaman.
f|So I should choose one road?|Jadi saya pilih satu jalan saja?
m|Or one question. For example, who paid for the repairs? That's something few students think about.|Atau satu pertanyaan. Misalnya, siapa yang membayar perbaikannya? Jarang ada mahasiswa yang memikirkan itu.
f|Oh, I like that. I actually have two articles about it already.|Wah, saya suka itu. Saya malah sudah punya dua artikel tentang itu.
m|Then you're further along than you think. Write one page and show it to me on Thursday.|Berarti kamu sudah lebih jauh dari yang kamu kira. Tulis satu halaman dan tunjukkan ke saya hari Kamis.
? What is the student's problem?
= She has more information than she can use.
- She cannot find any articles on her topic.
- She has lost her notes about Roman roads.
- She wrote more pages than the professor allows.
! "I've found too much": catatannya tiga puluh halaman dan dia bingung mulai dari mana.
? What does the professor say about the topic?
= It is too large for a short paper.
- It is not suitable for a history class.
- It has been used by many other students.
- It is too difficult to research.
! "The topic is too big" untuk makalah delapan halaman.
? What does the professor suggest the student write about?
= Who paid to repair the roads.
- How the longest road was built.
- Who traveled on the roads.
- Why the empire came to an end.
! Contohnya: "who paid for the repairs?"
? What will the student probably do by Thursday?
= Write one page.
- Read two more articles.
- Finish the whole paper.
- Choose a different subject.
! "Write one page and show it to me on Thursday." Dosen memintanya menulis satu halaman dan menunjukkannya hari Kamis.
`);
  set(`
# Listen to a conversation between two roommates.
m|What's that smell? Did something burn?|Bau apa itu? Ada yang gosong?
f|My rice. I was on the phone with my mom, and I completely forgot about it.|Nasiku. Aku lagi telepon ibuku, dan lupa sama sekali.
m|Again? That's the third time this month.|Lagi? Itu ketiga kalinya bulan ini.
f|I know. At least the pot survived this time.|Aku tahu. Setidaknya pancinya selamat kali ini.
m|Why don't we get a rice cooker? It turns itself off when the rice is done.|Kenapa tidak beli penanak nasi listrik saja? Mati sendiri kalau nasinya matang.
f|Aren't they expensive?|Bukannya mahal?
m|I saw one at the student market for fifteen dollars. It's used, but it works. We could split the cost.|Aku lihat satu di pasar mahasiswa, lima belas dolar. Bekas, tapi berfungsi. Kita bisa patungan.
f|Deal. In the meantime, how about I buy us some noodles downstairs?|Setuju. Sementara itu, bagaimana kalau aku belikan mi di bawah?
m|Now you're talking. And open a window before you go, please.|Nah, begitu dong. Dan tolong buka jendela sebelum pergi.
? Why did the rice burn?
= The woman was talking on the phone.
- The rice cooker was not working.
- The man forgot to turn it off.
- The pot was too old to use.
! "I was on the phone with my mom, and I completely forgot about it." Dia sedang menelepon ibunya sampai lupa pada nasinya.
? What does the man say about a rice cooker?
= It stops by itself.
- It cooks faster than a pot.
- It is easy to clean.
- It uses less water.
! "It turns itself off when the rice is done." "Turns itself off" artinya mati sendiri, sama dengan "stops by itself".
? How will they pay for the rice cooker?
= Each of them will pay part of it.
- The man will pay for all of it.
- The woman's mother will pay for it.
- They will sell the old pot first.
! "Split the cost" berarti membagi biayanya.
? What will the woman probably do next?
= Open a window and go out.
- Call her mother once more.
- Go to the student market.
- Cook another pot of rice.
! Dia akan membeli mi di bawah, dan diminta membuka jendela dulu.
`);
  set(`
# Listen to a conversation between a student and a worker at a campus job office.
m|Hi, I'm looking for a part-time job. Something in the evening, if possible.|Hai, saya mencari kerja paruh waktu. Kalau bisa malam hari.
f|Let's see. The library needs someone at the front desk, but that's mornings only.|Coba lihat. Perpustakaan butuh orang di meja depan, tapi hanya pagi.
m|I have classes until three every day.|Saya kuliah sampai jam tiga setiap hari.
f|Then how about the sports center? They want someone from five to nine, three days a week. You'd hand out towels and check cards.|Kalau begitu, pusat olahraga? Mereka mau orang dari jam lima sampai sembilan, tiga hari seminggu. Tugasnya membagikan handuk dan memeriksa kartu.
m|That sounds easy enough. Could I study when it's quiet?|Kedengarannya cukup mudah. Boleh belajar kalau lagi sepi?
f|The last person did. He even finished his thesis there.|Orang sebelumnya begitu. Skripsinya malah selesai di sana.
m|Perfect! What do I need to do?|Pas sekali! Saya harus bagaimana?
f|Fill in this form, and take it to Mr. Ortiz at the center. He likes to meet people in person.|Isi formulir ini, lalu bawa ke Pak Ortiz di pusat olahraga. Dia lebih suka bertemu langsung.
? Why can't the student take the library job?
= He is in class at that time.
- He does not enjoy quiet places.
- He has never worked at a desk.
- He lives too far from the library.
! Pekerjaannya hanya pagi, sedangkan dia kuliah sampai jam tiga.
? What would the student do at the sports center?
= Give people towels.
- Teach a sports class.
- Clean the changing rooms.
- Repair the equipment at night.
! "Hand out towels and check cards." "Hand out" artinya membagikan, jadi tugasnya memberi handuk kepada pengunjung.
? What does the woman imply about the job?
= It leaves some time for studying.
- It is only for graduate students.
- It pays more than the library job.
- It is too difficult for a new student.
! Pekerja sebelumnya bahkan menyelesaikan skripsi di sana.
? What should the student do with the form?
= Take it to Mr. Ortiz himself.
- Send it to the library by mail.
- Leave it with the woman.
- Give it to the previous worker.
! "He likes to meet people in person", jadi diantar sendiri.
`);
  set(`
# Listen to a conversation between two students about a presentation.
f|You look worried. What's going on?|Kamu kelihatan cemas. Ada apa?
m|I have to give a presentation tomorrow, and I get so nervous that my mind goes blank.|Besok aku harus presentasi, dan aku begitu gugup sampai pikiranku kosong.
f|I used to be like that. Do you write out every word?|Dulu aku juga begitu. Kamu menulis setiap katanya?
m|Yes, the whole thing. Then I try to memorize it.|Ya, semuanya. Lalu kuhafal.
f|That's the problem. If you forget one word, you're stuck. Just write five or six key words on a card.|Nah, itu masalahnya. Lupa satu kata, langsung macet. Tulis saja lima atau enam kata kunci di kartu.
m|Only five words? What if I leave something out?|Cuma lima kata? Kalau ada yang terlewat?
f|Nobody will know except you. The audience hasn't seen your plan.|Tidak ada yang tahu selain kamu. Pendengar belum pernah lihat rencanamu.
m|I never thought of it that way.|Aku tidak pernah berpikir begitu.
f|Come on, let's find an empty classroom. You talk, and I'll pretend to be fifty people.|Ayo, cari kelas kosong. Kamu bicara, aku pura-pura jadi lima puluh orang.
? What is the man worried about?
= Speaking in front of a class.
- Finding an empty classroom.
- Finishing an essay by tomorrow.
- Meeting fifty new people.
! Dia gugup karena besok harus presentasi.
? According to the woman, what is the man doing wrong?
= He tries to remember every word.
- He speaks too quietly in class.
- He never writes a plan.
- He uses too many cards.
! Menghafal seluruh teks membuat macet kalau lupa satu kata.
? Why does the woman say that nobody will know?
= Listeners do not know what he planned to say.
- Listeners usually do not pay attention.
- The man will not tell anyone about his problem.
- The classroom will be almost empty.
! Kalau ada yang terlewat, pendengar tidak sadar karena tidak tahu rencananya.
? What will they do next?
= Practice the presentation.
- Write a longer text.
- Go to a lecture together.
- Ask the teacher for more time.
! Mereka mencari kelas kosong supaya dia bisa berlatih di depan si perempuan.
`);
  set(`
# Listen to a conversation between a student and a bicycle shop owner.
f|Hi. My brakes make a horrible noise every time I stop.|Hai. Rem saya bunyinya mengerikan setiap kali berhenti.
m|Let me take a look. Ah, yes. The rubber is completely worn down. When did you last change it?|Coba saya lihat. Ah, ya. Karetnya habis sama sekali. Kapan terakhir diganti?
f|Change it? I've never changed anything. I've had this bike for four years.|Diganti? Saya tidak pernah mengganti apa pun. Sepeda ini sudah empat tahun.
m|Then you've been lucky. In the rain, these might not stop you at all.|Berarti kamu beruntung. Kalau hujan, rem ini bisa-bisa tidak berfungsi sama sekali.
f|Oh dear. I ride down the hill to campus every morning. How long will it take?|Aduh. Saya turun bukit ke kampus tiap pagi. Berapa lama perbaikannya?
m|Twenty minutes, and twelve dollars. I'd change the chain too, but that can wait until next month.|Dua puluh menit, dua belas dolar. Rantainya juga sebaiknya diganti, tapi itu bisa menunggu sampai bulan depan.
f|Just the brakes for now, please. Is there somewhere I can get a coffee?|Remnya dulu saja. Ada tempat beli kopi?
m|Right next door. Tell them I sent you, and they'll give you a cookie.|Persis di sebelah. Bilang saya yang menyuruh, nanti dikasih kue kering.
? What is wrong with the bicycle?
= The brakes are worn out.
- The chain has broken.
- The wheels make a noise.
- The seat is too low.
! "The rubber is completely worn down" pada remnya.
? Why does the man say the woman has been lucky?
= She could have had an accident.
- She bought the bicycle very cheaply.
- She has never ridden in the rain.
- She came before the shop closed.
! Rem seperti itu bisa tidak berfungsi saat hujan, jadi berbahaya.
? What does the man say about the chain?
= It should be changed later.
- It must be changed today.
- It is still in perfect condition.
- It costs more than the brakes.
! "That can wait until next month": perlu diganti, tapi tidak mendesak.
? What will the woman probably do while she waits?
= Have a drink next door.
- Walk down the hill to campus.
- Look at some new bicycles.
- Bake cookies for the owner.
! Dia bertanya soal kopi, dan kedainya "right next door".
`);
  set(`
# Listen to a conversation between two students about a language exchange.
m|Hey, Ana, your Japanese sounds so natural now. What's your secret?|Hai, Ana, bahasa Jepangmu sekarang terdengar alami sekali. Apa rahasianya?
f|I have a language partner. We meet twice a week. We speak Japanese for half an hour, and then English for half an hour.|Aku punya teman tukar bahasa. Kami bertemu dua kali seminggu. Setengah jam bahasa Jepang, lalu setengah jam bahasa Inggris.
m|How did you find him?|Bagaimana kamu menemukannya?
f|Her, actually. The language center has a list. You write down what you speak and what you want to learn.|Perempuan, sebenarnya. Pusat bahasa punya daftarnya. Kamu tulis bahasa yang kamu kuasai dan yang ingin kamu pelajari.
m|Is it free?|Gratis?
f|Totally. You pay with your own time. The hard part is the first meeting. We both ran out of things to say after ten minutes.|Gratis. Bayarnya pakai waktumu sendiri. Yang susah pertemuan pertama. Kami berdua kehabisan bahan setelah sepuluh menit.
m|So what did you do?|Jadi bagaimana?
f|We started cooking together. When your hands are busy, talking gets easier.|Kami mulai masak bersama. Kalau tangan sibuk, bicara jadi lebih mudah.
m|I'm sold. Is the language center open now?|Aku tertarik. Pusat bahasanya buka sekarang?
? How does the woman practice Japanese?
= She talks regularly with a partner.
- She takes a class at the center.
- She watches cooking programs.
- She writes letters to a friend in Japan.
! "I have a language partner. We meet twice a week." Dia punya teman belajar bahasa dan mereka bertemu dua kali seminggu.
? What do people have to do to find a partner?
= Put their languages on a list.
- Pay a small fee each week.
- Take a short test in English.
- Join a cooking class.
! "You write down what you speak and what you want to learn." Orang menulis bahasa yang dikuasai dan bahasa yang ingin dipelajari.
? What was difficult at the beginning?
= They did not have enough to talk about.
- They could not find time to meet.
- They did not understand each other.
- They disagreed about the rules.
! "We both ran out of things to say after ten minutes." "Ran out of things to say" artinya kehabisan bahan obrolan.
? What does the man mean when he says "I'm sold"?
= He wants to try it, too.
- He has bought something.
- He thinks it costs too much.
- He does not believe her story.
! "I'm sold" berarti aku yakin, aku mau. Lalu dia langsung menanyakan jam bukanya.
`);
  set(`
# Listen to a conversation between a student and a museum guide.
f|Excuse me. I'm writing about this painting for my class, but I don't understand why it's so dark.|Permisi. Saya menulis tentang lukisan ini untuk kelas, tapi saya tidak paham kenapa gelap sekali.
m|A lot of visitors ask that. It wasn't dark when it was painted. What you see is old varnish.|Banyak pengunjung bertanya begitu. Waktu dilukis tidak gelap. Yang kamu lihat itu lapisan pernis tua.
f|Varnish? You mean the shiny layer on top?|Pernis? Maksudnya lapisan mengilap di atasnya?
m|Exactly. It protects the paint, but after a hundred years or so it turns brown.|Betul. Pernis melindungi catnya, tapi setelah seratus tahun atau lebih jadi cokelat.
f|Can't you just clean it off?|Tidak bisa dibersihkan saja?
m|We can, very slowly, with tiny pieces of cotton. The painting next to it took eleven months.|Bisa, pelan sekali, dengan kapas kecil-kecil. Lukisan di sebelahnya butuh sebelas bulan.
f|Eleven months! So is this one next?|Sebelas bulan! Jadi yang ini berikutnya?
m|It starts in June. If you come back next year, you might need to write a different paper!|Mulai bulan Juni. Kalau kamu kembali tahun depan, mungkin kamu harus menulis makalah yang berbeda!
f|I'd better take a photo now, then.|Kalau begitu sebaiknya kufoto sekarang.
? What does the student want to know?
= Why the painting is so dark.
- Who painted the picture.
- When the museum was built.
- How long the painting took to paint.
! Dia menulis makalah dan heran kenapa lukisannya gelap.
? What does the guide say about varnish?
= It changes color over time.
- It was added last year.
- It makes paintings lighter.
- It is no longer used by painters.
! "After a hundred years or so it turns brown." Setelah sekitar seratus tahun pernisnya menjadi cokelat, jadi warnanya berubah.
? Why does cleaning take so long?
= It is done with small pieces of cotton.
- The museum has too many paintings.
- The workers are only there in June.
- The varnish has to dry for months.
! "Very slowly, with tiny pieces of cotton." Pembersihannya memakai potongan kapas kecil sekali, sehingga lama.
? What does the guide imply about the painting?
= It will look very different next year.
- It will be moved to another museum.
- It is the darkest one in the building.
- It will never be shown again.
! Setelah dibersihkan, tampilannya berubah sampai makalahnya pun harus berbeda.
`);
  set(`
# Listen to a conversation between two students planning a trip home.
m|Have you booked your ticket home for the holidays yet?|Sudah pesan tiket pulang buat liburan?
f|Not yet. I was hoping the prices would come down.|Belum. Aku berharap harganya turun.
m|They won't. My brother waited last year, and he paid double.|Tidak bakal. Kakakku menunggu tahun lalu, dan bayarnya dua kali lipat.
f|Double? Maybe I should take the bus instead. It's only nine hours.|Dua kali lipat? Mungkin aku naik bus saja. Cuma sembilan jam.
m|Only? Listen, I'm driving that way on the twentieth. There's room for one more person.|Cuma? Dengar, aku menyetir ke arah sana tanggal dua puluh. Masih muat satu orang.
f|Really? But my last exam is on the twentieth, in the morning.|Sungguh? Tapi ujian terakhirku tanggal dua puluh, pagi.
m|That's fine. I'm not leaving until two. You could help me pay for gas.|Tidak apa-apa. Aku baru berangkat jam dua. Kamu bisa bantu bayar bensin.
f|Of course. I'll bring the snacks, too. But I should warn you, I sing in the car.|Tentu. Aku bawa camilannya juga. Tapi kuperingatkan, aku suka menyanyi di mobil.
m|Then I'll bring earplugs.|Kalau begitu aku bawa penyumbat telinga.
? Why hasn't the woman bought a ticket yet?
= She wanted to find a lower price.
- She does not know when her exam is.
- She has decided to stay on campus.
- She prefers to travel at night.
! "I was hoping the prices would come down." Dia menunggu harga tiketnya turun.
? What happened to the man's brother last year?
= He bought his ticket too late.
- He missed his flight home.
- He traveled by bus for nine hours.
- He sold his ticket for double the price.
! Dia menunggu terlalu lama sehingga membayar dua kali lipat.
? When will the man leave?
= After the woman's exam.
- Early on the twentieth.
- Before the holidays begin.
- As soon as the gas is cheaper.
! Ujiannya pagi, dan dia baru berangkat jam dua.
? What will the woman do in return?
= Share the cost of the gas.
- Drive half of the way.
- Buy him a pair of earplugs.
- Teach him some new songs.
! "You could help me pay for gas." "Of course." "Gas" di sini berarti bensin. Dia setuju ikut membayar bensinnya.
`);
  set(`
# Listen to a conversation between a student and a professor after class.
m|Professor Hahn, I wanted to ask about something you said today, that plants can warn each other.|Profesor Hahn, saya ingin bertanya soal yang Anda sebut tadi, bahwa tumbuhan bisa saling memperingatkan.
f|Yes, isn't it wonderful? When insects attack some plants, the leaves release chemicals into the air.|Ya, menakjubkan, bukan? Saat serangga menyerang sebagian tumbuhan, daunnya melepaskan zat kimia ke udara.
m|And the other plants smell them?|Dan tumbuhan lain menciumnya?
f|Not the way we do, of course. But they react. They begin to make their own leaves taste bad before the insects arrive.|Tentu tidak seperti kita. Tapi mereka bereaksi. Mereka mulai membuat daunnya sendiri tidak enak sebelum serangganya datang.
m|So they're helping each other?|Jadi mereka saling menolong?
f|That's the big question. Maybe the first plant is only protecting its own leaves, and the neighbors are listening in.|Itu pertanyaan besarnya. Mungkin tumbuhan pertama hanya melindungi daunnya sendiri, dan tetangganya ikut menguping.
m|That would make a great topic for my final project.|Itu bakal jadi topik bagus buat proyek akhir saya.
f|It would. Start with the tomato studies. They're the easiest to read, and I can lend you two of them.|Betul. Mulailah dari penelitian tomat. Itu yang paling mudah dibaca, dan saya bisa meminjamkan dua.
? What are the speakers discussing?
= How plants react to danger.
- How insects choose their food.
- How to grow better tomatoes.
- How leaves get their smell and taste.
! Topiknya tumbuhan yang "warn each other" saat diserang serangga.
? What do the neighboring plants do?
= They make their leaves taste unpleasant.
- They drop all of their leaves.
- They attract more insects.
- They grow away from the danger.
! "They begin to make their own leaves taste bad." Tanaman di sekitarnya membuat daunnya sendiri terasa tidak enak.
? What is still not certain, according to the professor?
= Whether the plants mean to help each other.
- Whether plants release any chemicals.
- Whether insects can damage tomatoes.
- Whether the neighbors react at all.
! Mungkin tumbuhan pertama hanya melindungi diri dan tetangganya "listening in".
? What will the professor do for the student?
= Lend him some studies.
- Give him a tomato plant.
- Change his final grade.
- Write part of his project.
! "I can lend you two of them", yaitu penelitian tentang tomat.
`);

  // ======================= PENGUMUMAN KAMPUS (iBT: Listen to an Announcement) =======================
  part("umum", "Pengumuman kampus", "Pengumuman pendek di kelas atau kampus, masing-masing dua pertanyaan.");
  set(`
# Listen to an announcement in a classroom.
f|Before we begin, I have some news about next week. I'll be at a conference on Tuesday, so there won't be a lecture that day.|Sebelum mulai, ada kabar tentang minggu depan. Hari Selasa saya ada di konferensi, jadi tidak ada kuliah hari itu.
f|Instead, please watch the recorded talk on the course website and write a one-page response.|Sebagai gantinya, tonton rekaman kuliah di situs mata kuliah dan tulis tanggapan satu halaman.
f|Bring the response with you on Thursday. We'll use it for our discussion, so I can't accept late papers this time.|Bawa tanggapannya hari Kamis. Kita pakai untuk diskusi, jadi kali ini saya tidak menerima yang terlambat.
? Why is there no lecture on Tuesday?
= The instructor will be away.
- The classroom is being repaired.
- It is a holiday.
- Students have an exam.
! Pengajarnya menghadiri konferensi.
? What should students bring on Thursday?
= A one-page written response.
- A recording of a talk.
- Questions for the conference.
- Their textbooks.
! Tanggapan satu halaman dipakai untuk diskusi hari Kamis.
# Listen to an announcement at a student center.
m|Attention, students. The swimming pool will be closed from Monday through Wednesday while we repair the heating system.|Perhatian, mahasiswa. Kolam renang ditutup dari Senin sampai Rabu selama perbaikan sistem pemanas.
m|The gym and the tennis courts will stay open as usual.|Pusat kebugaran dan lapangan tenis tetap buka seperti biasa.
m|If you have a swimming class, meet your instructor in Room 12 instead. Classes will cover water safety. We expect the pool to reopen on Thursday morning.|Kalau kamu ada kelas renang, temui pelatihmu di Ruang 12. Kelasnya membahas keselamatan di air. Kolam diperkirakan buka lagi Kamis pagi.
? What is the main purpose of the announcement?
= To tell students that the pool is closed.
- To invite students to watch a tennis match.
- To introduce a new instructor.
- To explain the rules of the gym.
! Inti pengumumannya: kolam renang ditutup sementara.
? What will happen to swimming classes this week?
= They will be held in a different place.
- They will be canceled.
- They will start one hour later on Thursday.
- They will move to another pool.
! Kelasnya tetap ada, tetapi di Ruang 12.
`);
  set(`
# Listen to an announcement at an orientation meeting.
f|Welcome to the university! Your student cards are ready, and you can collect them at the main desk after this meeting.|Selamat datang di universitas! Kartu mahasiswa kalian sudah siap dan bisa diambil di meja utama setelah pertemuan ini.
f|You'll need the card to enter the library and to ride the campus bus for free.|Kalian perlu kartu itu untuk masuk perpustakaan dan naik bus kampus gratis.
f|Please check that your name is spelled correctly before you leave the desk. Corrections are free today, but after today there is a ten-dollar charge.|Tolong periksa ejaan nama kalian sebelum meninggalkan meja. Perbaikan hari ini gratis, tapi setelah hari ini dikenai sepuluh dolar.
? What will students do after the meeting?
= Pick up their student cards.
- Take a tour of the library.
- Buy tickets for the bus.
- Meet their professors.
! "Collect them at the main desk after this meeting." "Them" merujuk ke kartu mahasiswa, yang diambil di meja utama setelah pertemuan.
? Why should students check their names today?
= Fixing a mistake later will cost money.
- The desk closes at noon.
- Their names will be announced at the main desk.
- The library needs a list.
! Hari ini gratis, besok-besok kena sepuluh dolar.
# Listen to an announcement from a biology instructor.
m|Just a reminder about Saturday's field trip to Pine Lake. The bus leaves from the science building at seven thirty sharp, and it will not wait.|Sekadar mengingatkan soal kunjungan lapangan ke Pine Lake hari Sabtu. Bus berangkat dari gedung sains jam tujuh tiga puluh tepat, dan tidak akan menunggu.
m|Wear boots, because the ground near the lake is muddy. Lunch is provided, but bring your own water.|Pakai sepatu bot, karena tanah di dekat danau berlumpur. Makan siang disediakan, tapi bawa air minum sendiri.
m|If the weather is bad, I'll send you a message by six in the morning.|Kalau cuacanya buruk, saya kirim pesan paling lambat jam enam pagi.
? What are students asked to bring?
= Water.
- Lunch.
- A map.
- An umbrella.
! Makan siang disediakan, tetapi air dibawa sendiri.
? How will students know if the trip is canceled?
= They will get a message early that morning.
- They should call the science building.
- They must check the course website on Friday night.
- The bus driver will tell them.
! "I'll send you a message by six in the morning." Pesannya dikirim paling lambat pukul enam pagi.
`);
  set(`
# Listen to an announcement at a university library.
f|Good evening. The library will close in thirty minutes. If you would like to borrow books, please bring them to the front desk now.|Selamat malam. Perpustakaan tutup tiga puluh menit lagi. Kalau ingin meminjam buku, silakan bawa ke meja depan sekarang.
f|Starting tomorrow, we will stay open until two in the morning for the exam period. Only the first floor will be open after midnight.|Mulai besok, kami buka sampai jam dua pagi selama masa ujian. Setelah tengah malam hanya lantai satu yang buka.
f|You will need your student card to enter after ten.|Setelah jam sepuluh kalian perlu kartu mahasiswa untuk masuk.
? What will change tomorrow?
= The library will stay open later.
- The library will move to a new building.
- Students can borrow more books.
- The front desk will be closed.
! Masa ujian: buka sampai jam dua pagi.
? What is true about the library after midnight?
= Only one floor can be used.
- Nobody may enter.
- Books cannot be read there.
- It is open to the public.
! "Only the first floor will be open after midnight." Lewat tengah malam hanya lantai satu yang buka.
# Listen to an announcement about a campus job fair.
m|The spring job fair takes place this Friday in Miller Hall, from ten to four. More than sixty companies will be there.|Bursa kerja musim semi diadakan Jumat ini di Miller Hall, jam sepuluh sampai empat. Lebih dari enam puluh perusahaan hadir.
m|Many of them will interview students on the spot, so dress neatly and bring several copies of your résumé.|Banyak di antaranya mewawancarai mahasiswa saat itu juga, jadi berpakaianlah rapi dan bawa beberapa salinan riwayat hidup.
m|Not sure your résumé is ready? The career office will review it for free on Wednesday and Thursday. No appointment is needed.|Belum yakin riwayat hidupmu siap? Kantor karier memeriksanya gratis hari Rabu dan Kamis. Tidak perlu janji.
? What does the speaker say about the companies?
= Some of them will hold interviews at the fair.
- They are all from the local area.
- They are looking for teachers.
- They will visit the career office on Wednesday.
! "Interview students on the spot" berarti wawancara di tempat saat itu juga.
? Why should students go to the career office before Friday?
= To have their résumés checked.
- To sign up for the fair.
- To get a list of companies.
- To make an appointment.
! Kantor karier memeriksa riwayat hidup gratis hari Rabu dan Kamis.
`);
  set(`
# Listen to an announcement in a chemistry class.
m|Good morning, everyone. Before we start, please check the new seating chart by the door. You will have a new lab partner from today.|Selamat pagi semuanya. Sebelum mulai, tolong lihat denah tempat duduk baru di dekat pintu. Mulai hari ini kalian punya pasangan lab baru.
m|Some of you asked why. In a real laboratory, you can't always choose the people you work with, so this is good practice.|Sebagian bertanya kenapa. Di laboratorium sungguhan, kalian tidak selalu bisa memilih rekan kerja, jadi ini latihan yang baik.
m|Exchange phone numbers with your partner today, because your first report together is due in one week.|Bertukarlah nomor telepon dengan pasangan kalian hari ini, karena laporan pertama kalian bersama harus dikumpulkan seminggu lagi.
? What is the announcement mainly about?
= New lab partners.
- A new laboratory building.
- Rules for using phones in class.
- A change in the class schedule.
! Denah tempat duduk hanya cara melihatnya. Intinya pasangan lab yang baru.
? What does the instructor say about working with others?
= People cannot always choose their co-workers.
- Students should work only with their friends.
- Real laboratories do not allow teamwork.
- It is faster to write a report alone.
! "You can't always choose the people you work with." Kita tidak selalu bisa memilih rekan kerja.
# Listen to an announcement on a campus bus.
f|Good afternoon. This is the green line to the main campus. Because of road work on College Avenue, we will not stop at the art museum today.|Selamat siang. Ini jalur hijau menuju kampus utama. Karena ada perbaikan jalan di College Avenue, hari ini kami tidak berhenti di museum seni.
f|If you are going to the museum, please get off at the post office. It is a five-minute walk from there.|Kalau Anda mau ke museum, silakan turun di kantor pos. Dari sana lima menit berjalan kaki.
f|We are sorry for the trouble. The normal route will return on Monday.|Maaf atas ketidaknyamanannya. Jalur biasa kembali berlaku hari Senin.
? Why will the bus not stop at the museum?
= The road is being repaired.
- The museum is closed today.
- The bus is already full.
- The driver has to go to the post office.
! "Because of road work on College Avenue." "Road work" artinya perbaikan jalan.
? What should passengers do to reach the museum?
= Walk from the post office.
- Wait until the next bus arrives.
- Take the green line back.
- Get off at the main campus.
! Turun di kantor pos, lalu berjalan lima menit.
`);
  set(`
# Listen to an announcement from a history professor.
m|I've read your first essays, and most of you have interesting ideas. But many of you didn't tell me where your facts came from.|Esai pertama kalian sudah saya baca, dan sebagian besar punya gagasan menarik. Tapi banyak yang tidak menyebutkan dari mana faktanya.
m|In this course, every fact needs a source. If you don't give one, I have to treat it as a guess.|Di mata kuliah ini, setiap fakta perlu sumber. Kalau tidak ada, saya terpaksa menganggapnya tebakan.
m|You may correct your essay and hand it in again by next Wednesday. I'll use the higher of the two grades.|Kalian boleh memperbaiki esainya dan mengumpulkannya lagi paling lambat Rabu depan. Saya pakai nilai yang lebih tinggi.
? What problem did the professor find in the essays?
= The sources were missing.
- The ideas were not interesting.
- The essays were much too short.
- The essays were handed in late.
! "Didn't tell me where your facts came from" sama dengan sumbernya tidak ada.
? What can students do by next Wednesday?
= Improve their grade.
- Choose a new topic.
- Meet the professor alone.
- Guess the answers to a quiz.
! Esai boleh diperbaiki, dan nilai yang lebih tinggi yang dipakai.
# Listen to an announcement in a campus theater.
f|Welcome to tonight's performance. The play will begin in five minutes. It lasts about two hours, with one break of fifteen minutes.|Selamat datang di pertunjukan malam ini. Dramanya mulai lima menit lagi. Lamanya sekitar dua jam, dengan satu jeda lima belas menit.
f|Please turn off your phones. The light from a screen disturbs the actors, even when there is no sound.|Tolong matikan ponsel. Cahaya dari layar mengganggu para pemain, walaupun tidak ada suaranya.
f|After the show, the director will stay to answer questions. If you'd like to join, just move to the front rows.|Setelah pertunjukan, sutradara akan tinggal untuk menjawab pertanyaan. Kalau ingin ikut, pindah saja ke barisan depan.
? Why should people turn off their phones?
= The light can bother the actors.
- Taking pictures is against the law.
- The phones do not work in the theater.
- The sound will be recorded tonight.
! Yang disebut mengganggu adalah cahayanya, bahkan tanpa suara.
? What can people do after the show?
= Speak with the director.
- Meet the actors outside.
- Buy tickets for another play.
- Watch the last part again.
! Sutradara tinggal untuk menjawab pertanyaan.
`);
  set(`
# Listen to an announcement at an airport.
m|Attention, passengers on Flight 82 to Denver. Your gate has changed. Please go to Gate 15 instead of Gate 4.|Perhatian, penumpang Penerbangan 82 ke Denver. Gerbang Anda berubah. Silakan ke Gerbang 15, bukan Gerbang 4.
m|Gate 15 is in the other building. You can take the free train downstairs, which leaves every three minutes.|Gerbang 15 ada di gedung lain. Anda bisa naik kereta gratis di lantai bawah, yang berangkat setiap tiga menit.
m|Boarding will still begin at two twenty, so we recommend that you leave now.|Naik pesawat tetap dimulai pukul dua dua puluh, jadi kami sarankan berangkat sekarang.
? What has changed about the flight?
= The place where passengers get on.
- The time when boarding begins.
- The city where the plane will land.
- The number of the flight.
! Hanya gerbangnya yang berubah. Jamnya "still" pukul 2.20.
? How does the speaker suggest passengers get to Gate 15?
= By train.
- By bus.
- On foot.
- By taxi.
! "You can take the free train downstairs." Pembicara menyarankan kereta gratis di lantai bawah.
# Listen to an announcement in an art class.
f|Next week we'll be painting outside, by the river, so there are a few things to remember.|Minggu depan kita melukis di luar, di tepi sungai, jadi ada beberapa hal yang harus diingat.
f|Bring only three colors. I know that sounds strange, but having fewer colors teaches you to mix them.|Bawa tiga warna saja. Saya tahu kedengarannya aneh, tapi warna yang sedikit mengajari kalian mencampurnya.
f|Wear old clothes, and bring something to sit on. The grass is often wet in the morning.|Pakai baju lama, dan bawa alas duduk. Rumputnya sering basah di pagi hari.
? Why should students bring only three colors?
= To learn how to mix colors.
- To make their bags lighter.
- To save money on paint.
- To finish their work sooner.
! "Having fewer colors teaches you to mix them." Dengan warna yang sedikit, murid belajar mencampur warna.
? What does the instructor say about the place?
= The ground may be wet.
- It is far from the school.
- The river is dangerous.
- There are chairs for everyone.
! Rumputnya sering basah, karena itu bawa alas duduk.
`);
  set(`
# Listen to an announcement in a computer lab.
m|May I have your attention, please? We need to restart all the computers in ten minutes to install a security update.|Mohon perhatiannya. Sepuluh menit lagi semua komputer harus kami nyalakan ulang untuk memasang pembaruan keamanan.
m|Please save your work now, and save it online or on your own drive. Anything left on these computers will be erased.|Tolong simpan pekerjaan kalian sekarang, dan simpan di internet atau di diska sendiri. Apa pun yang tertinggal di komputer ini akan terhapus.
m|The update takes about twenty minutes. If you can't wait, the lab on the third floor is open.|Pembaruannya sekitar dua puluh menit. Kalau tidak bisa menunggu, lab di lantai tiga buka.
? What are students told to do right away?
= Save their work somewhere else.
- Go home until the next day.
- Restart their own computers.
- Install a new program.
! Yang mendesak: simpan sekarang, karena isi komputernya akan terhapus.
? What can students do if they are in a hurry?
= Use a different lab.
- Ask for more time.
- Skip the security update.
- Borrow a computer from the office.
! Lab di lantai tiga tetap buka.
# Listen to an announcement from a student housing office.
f|Hello, everyone. Room selection for next year opens on Monday at eight in the morning. You'll choose your room online.|Halo semuanya. Pemilihan kamar untuk tahun depan dibuka hari Senin pukul delapan pagi. Kalian memilih kamar secara daring.
f|Students in their last year choose first, on Monday. Everyone else starts on Tuesday.|Mahasiswa tahun terakhir memilih lebih dulu, hari Senin. Yang lain mulai hari Selasa.
f|If you'd like to live with a friend, only one of you needs to log in, but have both student numbers ready.|Kalau ingin tinggal dengan teman, cukup satu orang yang masuk, tetapi siapkan kedua nomor mahasiswanya.
? Who can choose a room on Monday?
= Students in their final year.
- Students who are new.
- All students with a friend.
- Students who pay early.
! "Students in their last year choose first, on Monday." "In their last year" sama dengan "final year", yaitu mahasiswa tahun terakhir.
? What do two friends need in order to live together?
= Both of their student numbers.
- A letter from the housing office.
- Two computers in the same room.
- Permission from their parents.
! Cukup satu orang yang masuk, tetapi kedua nomor mahasiswa harus siap.
`);
  set(`
# Listen to an announcement in a language class.
f|Starting this week, the first ten minutes of every class will be for conversation only. No books, no notes, just talking.|Mulai minggu ini, sepuluh menit pertama setiap kelas hanya untuk percakapan. Tanpa buku, tanpa catatan, bicara saja.
f|Don't worry about mistakes. I won't correct you during that time, and it won't be graded.|Jangan khawatir soal salah. Saya tidak akan mengoreksi selama waktu itu, dan tidak dinilai.
f|What I do ask is that you come on time. If half the class is missing, there's nobody to talk to.|Yang saya minta, datanglah tepat waktu. Kalau separuh kelas tidak ada, tidak ada yang bisa diajak bicara.
? What will happen at the beginning of each class?
= Students will talk to each other.
- Students will take a short quiz.
- The teacher will correct homework.
- Students will read from their books.
! Sepuluh menit pertama untuk percakapan.
? What does the teacher want students to do?
= Arrive on time.
- Bring more notes.
- Avoid making mistakes.
- Speak only to the teacher.
! "What I do ask is that you come on time." "Come on time" sama dengan "arrive on time", yaitu datang tepat waktu.
# Listen to an announcement at a health center.
m|The flu season has started, and the health center is offering free vaccinations to all students this month.|Musim flu sudah mulai, dan pusat kesehatan menawarkan vaksinasi gratis untuk semua mahasiswa bulan ini.
m|You don't need an appointment. Just come in any weekday between nine and four. It takes about five minutes.|Tidak perlu janji. Datang saja di hari kerja mana pun antara pukul sembilan dan empat. Cuma sekitar lima menit.
m|If you already have a fever, please wait until you feel better before you come.|Kalau kalian sudah demam, tunggulah sampai membaik sebelum datang.
? What is true about the vaccinations?
= Students do not have to pay for them.
- Students must call before they come.
- They are given on weekends.
- They take about an hour.
! "Free vaccinations to all students." Tidak perlu janji dan hanya hari kerja.
? Who should wait before coming?
= Students who are sick now.
- Students who had the flu last year.
- Students who have classes until four.
- Students who live off campus.
! Yang sedang demam diminta menunggu sampai sehat.
`);
  set(`
# Listen to an announcement from a sports coach.
m|Listen up, team. Saturday's game has been moved from two o'clock to ten in the morning, because a storm is expected in the afternoon.|Dengar, tim. Pertandingan Sabtu dipindah dari jam dua ke jam sepuluh pagi, karena sorenya diperkirakan ada badai.
m|That means we meet at the gym at eight, not at noon. Eat a good breakfast, but nothing heavy.|Jadi kita kumpul di gedung olahraga jam delapan, bukan tengah hari. Sarapan yang cukup, tapi jangan yang berat.
m|And please tell your families. Last time, some parents arrived after the game was over.|Dan tolong beri tahu keluarga kalian. Terakhir kali, ada orang tua yang tiba setelah pertandingan selesai.
? Why was the time of the game changed?
= Bad weather is expected later.
- The other team asked for it.
- The gym is not free at noon.
- Many parents work in the afternoon.
! "Because a storm is expected in the afternoon." Badai diperkirakan datang pada sore hari, jadi jamnya diubah.
? What happened at an earlier game?
= Some parents came too late.
- Some players forgot to eat.
- The game was stopped by rain.
- The team arrived at the wrong gym.
! "Some parents arrived after the game was over." Sebagian orang tua baru datang setelah pertandingan selesai.
# Listen to an announcement in a psychology class.
f|Our department is looking for volunteers for a study on memory. You would look at some pictures and answer questions about them.|Jurusan kita mencari relawan untuk penelitian tentang ingatan. Kalian akan melihat beberapa gambar dan menjawab pertanyaan.
f|It takes about forty minutes, and you'll receive a ten-dollar gift card for the bookstore.|Lamanya sekitar empat puluh menit, dan kalian mendapat kartu hadiah sepuluh dolar untuk toko buku.
f|I should add that this has nothing to do with your grade in my class. It's completely up to you.|Perlu saya tambahkan, ini tidak ada hubungannya dengan nilai kalian di kelas saya. Sepenuhnya terserah kalian.
? What would volunteers do in the study?
= Answer questions about pictures.
- Write a report about memory.
- Work in the bookstore.
- Draw pictures for the department.
! "Look at some pictures and answer questions about them." Peserta melihat beberapa gambar lalu menjawab pertanyaan tentang gambar itu.
? What does the speaker say about students' grades?
= The study will not affect them.
- They will be higher for volunteers.
- They will be sent with a gift card.
- They depend on a memory test.
! "This has nothing to do with your grade." "Has nothing to do with" artinya tidak ada hubungannya, jadi nilai mereka aman.
`);
  set(`
# Listen to an announcement in a university cafeteria.
f|Hello, everybody. This week the cafeteria is trying something new: Meatless Wednesday. All the main dishes tomorrow will be made without meat.|Halo semuanya. Minggu ini kantin mencoba hal baru: Rabu Tanpa Daging. Semua menu utama besok dibuat tanpa daging.
f|The idea came from students in the environmental club, who also helped to choose the recipes.|Idenya dari mahasiswa klub lingkungan, yang juga membantu memilih resepnya.
f|Tell us what you think. There will be a short survey at the exit, and if most of you like it, we'll do it every week.|Beri tahu pendapat kalian. Ada survei singkat di pintu keluar, dan kalau sebagian besar suka, kami adakan setiap minggu.
? Where did the idea come from?
= A student club.
- A famous cook.
- A survey of teachers.
- The owner of the cafeteria.
! Dari mahasiswa klub lingkungan.
? What will happen if most students like the change?
= It will become a weekly event.
- The recipes will be sold in a book.
- The cafeteria will stop selling meat.
- The club will open its own cafeteria.
! "We'll do it every week." Kalau banyak yang suka, kegiatannya diadakan setiap minggu.
# Listen to an announcement on a guided tour.
m|All right, everyone, this is the end of our walk through the old town. I hope you enjoyed it.|Baik semuanya, inilah akhir jalan-jalan kita di kota tua. Semoga kalian menikmatinya.
m|You have ninety minutes before the bus leaves. The market behind me is a good place for lunch, but keep an eye on the time.|Kalian punya sembilan puluh menit sebelum bus berangkat. Pasar di belakang saya cocok untuk makan siang, tapi perhatikan waktunya.
m|The bus is parked by the fountain, not where we got off this morning. If you get lost, my number is on your ticket.|Busnya parkir di dekat air mancur, bukan di tempat kita turun tadi pagi. Kalau tersesat, nomor saya ada di tiket kalian.
? What can the visitors do now?
= Have lunch at the market.
- Get on the bus at once.
- Take a second walking tour.
- Return their tickets.
! Ada waktu bebas 90 menit, dan pasar disarankan untuk makan siang.
? What does the guide say about the bus?
= It is waiting in a different place.
- It will leave in fifteen minutes.
- It has a phone number on it.
- It will take them to the fountain.
! "By the fountain, not where we got off this morning." Busnya menunggu di dekat air mancur, bukan di tempat turun tadi pagi.
`);
  set(`
# Listen to an announcement in a business class.
f|I have good news about Thursday. Our guest speaker will be the woman who started the Blue Door coffee shops.|Ada kabar baik soal hari Kamis. Pembicara tamu kita adalah perempuan yang mendirikan kedai kopi Blue Door.
f|She began with one small cart outside this very campus, and now she owns thirty shops.|Dia mulai dengan satu gerobak kecil di luar kampus ini juga, dan sekarang punya tiga puluh kedai.
f|Please prepare two questions each. And don't ask how much money she makes. Ask what went wrong. You'll learn much more.|Tolong siapkan masing-masing dua pertanyaan. Dan jangan tanya berapa penghasilannya. Tanyakan apa yang pernah gagal. Kalian akan belajar jauh lebih banyak.
? What does the instructor say about the guest?
= Her business started very small.
- She is a former student of the class.
- She sells carts to other companies.
- She plans to open a shop on campus.
! "She began with one small cart", sekarang tiga puluh kedai.
? What kind of questions does the instructor recommend?
= Questions about mistakes.
- Questions about income.
- Questions about making coffee.
- Questions about studying abroad.
! "Ask what went wrong" berarti tanyakan kesalahan atau kegagalannya.
# Listen to an announcement at a train station.
m|Ladies and gentlemen, the four fifteen train to Lakeside will leave about forty minutes late because of a fallen tree on the track.|Bapak dan Ibu, kereta pukul empat lima belas ke Lakeside akan terlambat sekitar empat puluh menit karena pohon tumbang di rel.
m|Passengers for Riverton can take the local train on Platform 2, which is leaving in five minutes.|Penumpang ke Riverton bisa naik kereta lokal di Peron 2, yang berangkat lima menit lagi.
m|Passengers for all other stations, please stay in the waiting room. Free water is available at the information desk.|Penumpang ke stasiun lain, silakan tetap di ruang tunggu. Air minum gratis tersedia di meja informasi.
? What caused the delay?
= A tree on the railroad.
- A problem with the engine.
- Heavy traffic near the station.
- A train that broke down at Riverton.
! "Because of a fallen tree on the track." Ada pohon tumbang di atas rel.
? What should passengers for Riverton do?
= Go to Platform 2 quickly.
- Stay in the waiting room.
- Buy a new ticket at the desk.
- Take the four fifteen train.
! Kereta lokalnya berangkat lima menit lagi, jadi harus segera.
`);
  set(`
# Listen to an announcement from a biology professor.
f|A quick word about the midterm. It will cover chapters one through six, but not chapter four, which we skipped.|Sedikit soal ujian tengah semester. Bahannya bab satu sampai enam, tapi tidak termasuk bab empat, yang kita lewati.
f|There are forty questions, and you'll have one hour. You may bring one page of notes, written by hand.|Ada empat puluh soal, dan waktunya satu jam. Kalian boleh membawa satu halaman catatan, tulisan tangan.
f|Students often tell me that they hardly look at their notes during the test. Writing them is what helps.|Mahasiswa sering bilang mereka hampir tidak melihat catatannya saat ujian. Justru menulisnya yang membantu.
? What will NOT be on the test?
= Chapter four.
- Chapter one.
- Chapter five.
- Chapter six.
! "But not chapter four, which we skipped." Dengarkan kata "but".
? What does the professor suggest about the page of notes?
= Preparing it is a good way to study.
- It should be typed on a computer.
- Most students forget to bring it.
- Students need it to pass the test.
! "Writing them is what helps": yang bermanfaat proses menulisnya.
# Listen to an announcement at a campus bookstore.
m|Good afternoon, shoppers. All notebooks and pens are half price today, and today only.|Selamat siang, para pembeli. Semua buku tulis dan pulpen setengah harga hari ini, dan hanya hari ini.
m|If you're looking for used textbooks, they've moved upstairs, next to the elevator.|Kalau mencari buku pelajaran bekas, tempatnya pindah ke atas, di sebelah lift.
m|We also buy books back. Bring your old ones to the counter with your student card, and we'll pay you in cash.|Kami juga membeli kembali buku. Bawa buku lama kalian ke kasir dengan kartu mahasiswa, dan kami bayar tunai.
? What is special about today?
= Some items are cheaper.
- The store closes early.
- New textbooks have arrived.
- The elevator is being repaired.
! Buku tulis dan pulpen setengah harga, hanya hari ini.
? How can students get cash at the store?
= By selling their old books.
- By returning used pens.
- By working upstairs.
- By showing their student card.
! Toko membeli kembali buku bekas. Kartu mahasiswa hanya syaratnya.
`);
  set(`
# Listen to an announcement at a science museum.
f|Good morning, and welcome to the science museum. Our planetarium show, Journey to Mars, begins at eleven and at two.|Selamat pagi, dan selamat datang di museum sains. Pertunjukan planetarium kami, Perjalanan ke Mars, mulai pukul sebelas dan pukul dua.
f|The show is free, but you need a ticket, because there are only eighty seats. Tickets are at the desk under the big clock.|Pertunjukannya gratis, tapi perlu tiket, karena hanya ada delapan puluh kursi. Tiketnya di meja di bawah jam besar.
f|The morning show usually fills up with school groups, so you may have better luck in the afternoon.|Pertunjukan pagi biasanya penuh oleh rombongan sekolah, jadi mungkin lebih beruntung di siang hari.
? Why do visitors need a ticket for the show?
= The number of seats is limited.
- The show is rather expensive.
- The desk closes at eleven.
- Children are not allowed to enter.
! Gratis, tetapi kursinya hanya delapan puluh.
? What does the speaker suggest?
= Going to the show at two.
- Coming with a school group.
- Buying a ticket for Mars online.
- Waiting for the show under the clock.
! Pagi biasanya penuh, jadi siang (pukul dua) lebih berpeluang.
# Listen to an announcement in a writing center.
m|Welcome to the writing center. Our tutors are students, just like you, and they've all been trained to help with papers in any subject.|Selamat datang di pusat menulis. Tutor kami mahasiswa seperti kalian, dan semuanya sudah dilatih membantu makalah bidang apa pun.
m|They won't write your paper or fix every mistake. They'll ask you questions, so that you can find the problems yourself.|Mereka tidak akan menuliskan makalahmu atau membetulkan setiap kesalahan. Mereka akan bertanya, supaya kamu menemukan sendiri masalahnya.
m|A visit lasts thirty minutes. Bring your assignment sheet, because the tutor needs to know what your professor asked for.|Satu kunjungan tiga puluh menit. Bawa lembar tugasmu, karena tutornya perlu tahu apa yang diminta dosenmu.
? How do the tutors help students?
= They ask them questions.
- They correct every mistake.
- They write part of the paper.
- They talk to their professors.
! "They'll ask you questions, so that you can find the problems yourself." Tutor memberi pertanyaan supaya mahasiswa menemukan sendiri letak salahnya.
? What should students bring?
= The instructions for their paper.
- A list of their mistakes.
- A letter from their professor.
- A book about the subject.
! "Assignment sheet" berarti lembar petunjuk tugas dari dosen.
`);
  set(`
# Listen to an announcement at an apartment building.
f|This is a message for all residents. Tomorrow between one and three, we will test the fire alarms on every floor.|Pesan untuk semua penghuni. Besok antara pukul satu dan tiga, kami akan menguji alarm kebakaran di setiap lantai.
f|You will hear the alarm several times. Each test lasts less than a minute, and you do not need to leave the building.|Anda akan mendengar alarmnya beberapa kali. Setiap uji kurang dari semenit, dan Anda tidak perlu keluar gedung.
f|If you have a pet that is afraid of loud sounds, you may want to take it for a walk at that time.|Kalau punya hewan peliharaan yang takut suara keras, mungkin sebaiknya diajak jalan pada jam itu.
? What will happen tomorrow afternoon?
= The alarms will be checked.
- The residents will practice leaving.
- The fire department will visit each home.
- The building will be closed for two hours.
! "We will test the fire alarms on every floor." Alarm kebakaran akan diuji di setiap lantai. "Test" di sini sama dengan "check".
? Why might some residents go for a walk?
= Their pets may be frightened.
- The elevators will be turned off.
- They must be outside during the test.
- They want to meet their neighbors.
! Suara alarm bisa membuat hewan peliharaan takut.
# Listen to an announcement in a geography class.
m|Let's talk about the map project. You'll make a map of a place you know well, such as your street or your village.|Mari bahas proyek peta. Kalian akan membuat peta tempat yang kalian kenal baik, misalnya jalan atau desa kalian.
m|I don't want a copy of an online map. Show me something it can't show, like where people meet, or which road is dark at night.|Saya tidak mau salinan peta internet. Tunjukkan yang tidak bisa ditampilkannya, misalnya tempat orang berkumpul, atau jalan mana yang gelap di malam hari.
m|You'll present your maps in two weeks. Neat drawing is nice, but I'm more interested in what you noticed.|Kalian mempresentasikan petanya dua minggu lagi. Gambar yang rapi itu bagus, tapi saya lebih tertarik pada yang kalian amati.
? What should students put on their maps?
= Things that online maps do not show.
- The names of all the streets in a city.
- Places that they have never visited.
- Copies of maps from the internet.
! "Show me something it can't show." "It" merujuk ke peta di internet. Peta buatan mahasiswa harus menunjukkan hal yang tidak ada di sana.
? What matters most to the instructor?
= What the students observed.
- How well the maps are drawn.
- How large the maps are.
- How quickly the students finish.
! "I'm more interested in what you noticed." "Noticed" sama dengan "observed".
`);
  set(`
# Listen to an announcement from a music teacher.
f|Before you pack up, a word about the spring concert. We still need people to help behind the stage.|Sebelum berkemas, sedikit soal konser musim semi. Kita masih butuh orang untuk membantu di belakang panggung.
f|You don't have to play an instrument. We need someone for the lights, two people for the doors, and someone who can carry chairs.|Kalian tidak harus bisa main alat musik. Kita butuh satu orang untuk lampu, dua orang untuk pintu, dan satu yang bisa mengangkat kursi.
f|Helpers get two free tickets for their family. Write your name on the list on the piano before you leave.|Yang membantu dapat dua tiket gratis untuk keluarganya. Tulis nama kalian di daftar di atas piano sebelum pergi.
? What is the teacher looking for?
= People to help at a concert.
- Students who can play the piano.
- Families who want to buy tickets.
- A new place for the spring concert.
! "We still need people to help behind the stage." Guru masih mencari orang yang mau membantu di belakang panggung.
? What will the helpers receive?
= Free tickets.
- Music lessons.
- Extra credit for the class.
- A list of the musicians.
! "Helpers get two free tickets for their family." Setiap orang yang membantu mendapat dua tiket gratis untuk keluarganya.
# Listen to an announcement at a public library.
m|Good news for our readers. Starting in March, the library will no longer charge a fine for late books.|Kabar baik untuk para pembaca. Mulai Maret, perpustakaan tidak lagi mengenakan denda untuk buku yang terlambat.
m|We found that fines did not bring books back faster. They only kept some people from coming back at all.|Kami menemukan bahwa denda tidak membuat buku kembali lebih cepat. Denda malah membuat sebagian orang tidak datang lagi sama sekali.
m|You still have to return your books, of course. If a book is more than a month late, you can't borrow others until it comes home.|Buku tentu tetap harus dikembalikan. Kalau terlambat lebih dari sebulan, kalian tidak bisa meminjam yang lain sampai buku itu pulang.
? What will change in March?
= Readers will not pay for late books.
- Readers can keep books for one year.
- The library will charge higher fines.
- The library will close on some days.
! "Will no longer charge a fine for late books." "No longer charge a fine" artinya tidak lagi menarik denda.
? Why was the change made?
= Fines kept some readers away.
- Too many books were lost.
- The library needed more money.
- Readers were returning books too early.
! Denda tidak mempercepat pengembalian, malah membuat orang enggan datang.
`);

  // ======================= KULIAH SINGKAT (ITP Part C, iBT: Listen to an Academic Talk) =======================
  part("kuliah", "Kuliah singkat", "Penjelasan dosen sekitar satu menit dengan empat pertanyaan. Ini Part C di TOEFL ITP.");
  set(`
# Listen to part of a talk in a biology class.
f|Today I want to talk about how honeybees tell each other where to find food. They can't speak, of course. Instead, they dance.|Hari ini saya ingin membahas cara lebah madu saling memberi tahu tempat makanan. Mereka tentu tidak bisa bicara. Mereka menari.
f|When a worker bee finds flowers close to the hive, she comes home and runs in a small circle. This is called the round dance. It simply means that food is nearby.|Saat lebah pekerja menemukan bunga di dekat sarang, dia pulang dan berlari membentuk lingkaran kecil. Ini disebut tarian bundar. Artinya sederhana: makanan ada di dekat sini.
f|But if the flowers are more than about a hundred meters away, she does something more interesting. She walks in a straight line while shaking her body, then circles back and repeats it. We call this the waggle dance.|Tapi kalau bunganya lebih dari sekitar seratus meter, dia melakukan hal yang lebih menarik. Dia berjalan lurus sambil menggoyangkan tubuh, lalu memutar kembali dan mengulanginya. Kita menyebutnya tarian goyang.
f|The direction of the straight line shows the direction of the food compared with the sun. And the longer she shakes, the farther away the food is.|Arah garis lurusnya menunjukkan arah makanan dibandingkan dengan matahari. Makin lama dia bergoyang, makin jauh makanannya.
f|The scientist who worked this out, Karl von Frisch, won a Nobel Prize in 1973. At first, many people refused to believe that an insect could use something so close to a language.|Ilmuwan yang memecahkannya, Karl von Frisch, memenangi Hadiah Nobel tahun 1973. Awalnya banyak orang tidak percaya serangga bisa memakai sesuatu yang begitu mirip bahasa.
? What is the talk mainly about?
= How bees communicate about food.
- Why bees need flowers.
- How to build a beehive.
- The life of a famous scientist.
! Kalimat pembuka menyebut topiknya: cara lebah memberi tahu tempat makanan.
? When does a bee perform the round dance?
= When food is close to the hive.
- When the weather is cloudy.
- When the hive is in danger from other insects.
- When food is very far away.
! Tarian bundar berarti makanan dekat. Yang jauh memakai tarian goyang.
? What does the length of the shaking show?
= The distance to the food.
- The amount of food.
- The type of flower.
- The position of the sun.
! "The longer she shakes, the farther away the food is." Makin lama lebah itu bergetar, makin jauh letak makanannya.
? What does the speaker say about von Frisch's discovery?
= People doubted it in the beginning.
- It was made by accident.
- It was proved wrong in 1973.
- It took only one year to complete the work.
! "At first, many people refused to believe..." Awalnya banyak orang menolak percaya, artinya mereka meragukannya.
`);
  set(`
# Listen to part of a talk in a history class.
m|Last time we discussed trade by land. Today we'll look at a product that changed trade by sea: ice.|Terakhir kita membahas perdagangan lewat darat. Hari ini kita melihat barang yang mengubah perdagangan lewat laut: es.
m|Before refrigerators existed, people in hot countries had almost no way to keep food cold. In 1806, a young man from Boston named Frederic Tudor had a strange idea. He would cut ice from frozen lakes in winter and ship it to the Caribbean.|Sebelum ada kulkas, orang di negara panas hampir tidak punya cara menjaga makanan tetap dingin. Tahun 1806, pemuda Boston bernama Frederic Tudor punya ide aneh. Dia memotong es dari danau beku di musim dingin lalu mengapalkannya ke Karibia.
m|Everyone laughed at him, and at first they seemed to be right. Much of the ice melted, and buyers didn't know what to do with it. Tudor lost a great deal of money.|Semua orang menertawakannya, dan awalnya mereka tampak benar. Banyak es meleleh, dan pembeli tidak tahu harus diapakan. Tudor rugi besar.
m|But he kept experimenting. He discovered that sawdust, the waste from cutting wood, was excellent for keeping ice from melting. It was also free, because sawmills usually threw it away.|Tapi dia terus bereksperimen. Dia menemukan bahwa serbuk gergaji, limbah pemotongan kayu, sangat bagus mencegah es meleleh. Itu juga gratis, karena penggergajian biasanya membuangnya.
m|By 1833 his ships were carrying ice all the way to India, a journey of four months. So the next time you put ice in your drink, remember that it was once a luxury that crossed oceans.|Pada 1833 kapalnya sudah membawa es sampai ke India, perjalanan empat bulan. Jadi lain kali kamu memasukkan es ke minuman, ingatlah bahwa dulu itu barang mewah yang menyeberangi samudra.
? What is the main topic of the talk?
= The beginning of the ice trade.
- The invention of the refrigerator.
- The history of Boston.
- Ways to cross the ocean safely.
! Seluruh ceritanya tentang Tudor yang mulai menjual es lewat laut.
? What happened to Tudor at first?
= He lost a lot of money.
- He became famous quickly.
- He could not find any ice.
- His ship sank near India.
! "Tudor lost a great deal of money." "A great deal of" artinya sangat banyak. Dia rugi besar.
? Why was sawdust useful?
= It kept the ice from melting.
- It made the ice cleaner.
- It could be sold in India.
- It made the ships lighter.
! Serbuk gergaji menahan panas sehingga es tidak cepat meleleh.
? What does the speaker imply about ice in the 1830s?
= It was expensive and special in hot countries.
- It was mainly used by doctors to keep medicine cold.
- It was made by machines.
- It was too dangerous to ship.
! "Once a luxury" berarti dulu barang mewah.
`);
  set(`
# Listen to part of a talk in an environmental science class.
f|Many of you live in the city, so you may have noticed that it feels warmer there than in the countryside, especially at night. This is known as the urban heat island effect.|Banyak dari kalian tinggal di kota, jadi mungkin kalian merasa di sana lebih hangat daripada di pedesaan, terutama malam hari. Ini disebut efek pulau panas perkotaan.
f|There are several causes. First, dark surfaces such as roads and roofs absorb sunlight all day and slowly release the heat after sunset.|Penyebabnya beberapa. Pertama, permukaan gelap seperti jalan dan atap menyerap sinar matahari sepanjang hari dan perlahan melepaskan panasnya setelah matahari terbenam.
f|Second, there are fewer trees. Trees cool the air by giving off water through their leaves. And third, cars and air conditioners produce heat of their own.|Kedua, pohonnya lebih sedikit. Pohon mendinginkan udara dengan melepaskan air lewat daunnya. Dan ketiga, mobil dan pendingin ruangan menghasilkan panas sendiri.
f|What can a city do about it? One cheap solution is to paint roofs white, because light colors reflect the sun. In New York, volunteers have painted hundreds of thousands of square meters of roof.|Apa yang bisa dilakukan kota? Satu solusi murah adalah mengecat atap menjadi putih, karena warna terang memantulkan sinar matahari. Di New York, relawan sudah mengecat ratusan ribu meter persegi atap.
f|Another solution is the green roof, which is covered with plants. It costs more, but it also holds rainwater, so it reduces flooding as well.|Solusi lain adalah atap hijau yang ditutupi tanaman. Biayanya lebih mahal, tapi juga menampung air hujan, jadi sekaligus mengurangi banjir.
? What is the "urban heat island effect"?
= Cities are warmer than the areas around them.
- Islands are getting hotter every year.
- People in large cities use far too much electricity.
- Buildings protect people from the sun.
! Kalimat pertama menjelaskannya: kota lebih hangat daripada pedesaan.
? Why are cities warm at night?
= Roads and roofs give back the heat of the day.
- The wind stops after sunset.
- Lights are left on all night.
- Trees keep the warm air near the ground.
! Permukaan gelap menyerap panas siang hari dan melepaskannya setelah matahari terbenam.
? What is one advantage of painting roofs white?
= It does not cost much.
- It makes the roofs stronger.
- It keeps buildings warm in winter.
- It helps plants grow.
! "One cheap solution" berarti murah.
? According to the speaker, how are green roofs better than white roofs?
= They also help prevent floods.
- They are easier to build.
- They reflect more sunlight.
- They need no water.
! Atap hijau menampung air hujan, jadi mengurangi banjir.
`);
  set(`
# Listen to part of a talk in a psychology class.
m|Have you ever tried to do two things at once, such as texting while listening to a lecture? I hope nobody is doing that right now.|Pernah mencoba mengerjakan dua hal sekaligus, misalnya mengirim pesan sambil mendengarkan kuliah? Semoga sekarang tidak ada yang begitu.
m|We call this multitasking, and most people believe they are good at it. Research suggests that they are wrong.|Kita menyebutnya multitugas, dan kebanyakan orang yakin mereka jago. Penelitian menunjukkan mereka keliru.
m|The brain cannot really pay attention to two difficult tasks at the same time. Instead, it switches quickly from one to the other. And every switch has a cost: a little time is lost, and mistakes become more likely.|Otak sebenarnya tidak bisa memperhatikan dua tugas sulit pada saat yang sama. Otak berpindah cepat dari satu ke yang lain. Dan setiap perpindahan ada harganya: sedikit waktu hilang, dan kesalahan makin mungkin terjadi.
m|In one study, students who used a laptop for other things during class scored lower on a test. What surprised the researchers was that the students sitting behind them also scored lower, because they were distracted by the screens.|Dalam satu penelitian, mahasiswa yang memakai laptop untuk hal lain selama kelas mendapat nilai ujian lebih rendah. Yang mengejutkan peneliti, mahasiswa yang duduk di belakang mereka juga nilainya lebih rendah, karena terganggu layarnya.
m|There is one exception. If a task is automatic, like walking, you can combine it with something else. That's why you can walk and talk, but you shouldn't text and drive.|Ada satu pengecualian. Kalau tugasnya otomatis, seperti berjalan, kamu bisa menggabungkannya dengan hal lain. Karena itu kamu bisa berjalan sambil bicara, tapi jangan mengirim pesan sambil menyetir.
? What does the speaker say about most people?
= They think they multitask better than they do.
- They refuse to use laptops in class.
- They cannot walk and talk together.
- They never try to do two things at once.
! Kebanyakan orang merasa jago, padahal penelitian menunjukkan sebaliknya.
? What does the brain do when we multitask?
= It moves quickly between tasks.
- It handles both tasks equally well.
- It stops paying attention completely.
- It makes both tasks automatic.
! "It switches quickly from one to the other." Otak tidak mengerjakan keduanya sekaligus, tetapi berpindah cepat dari satu ke yang lain.
? What result surprised the researchers?
= Students near the laptop users also did worse.
- Students who used laptops in class got higher scores.
- The test was too difficult for everyone.
- Students did not notice the screens.
! Yang duduk di belakang pun nilainya turun karena terganggu layar.
? Why does the speaker mention walking?
= To give an example of an automatic activity.
- To suggest a way to stay healthy.
- To show that regular exercise improves our memory.
- To explain how the study was done.
! Berjalan adalah contoh tugas otomatis, yaitu pengecualiannya.
`);
  set(`
# Listen to part of a talk in an astronomy class.
f|When you look at the Moon, you always see the same face. For thousands of years, nobody knew what the other side looked like.|Saat melihat Bulan, kamu selalu melihat sisi yang sama. Selama ribuan tahun, tidak ada yang tahu seperti apa sisi lainnya.
f|People sometimes call it the dark side of the Moon, but that name is misleading. It gets just as much sunlight as the side we see. A better name is the far side.|Orang kadang menyebutnya sisi gelap Bulan, tapi nama itu menyesatkan. Sisi itu mendapat sinar matahari sama banyaknya dengan sisi yang kita lihat. Nama yang lebih tepat adalah sisi jauh.
f|So why do we never see it? Because the Moon turns once on its own axis in exactly the same time that it takes to travel once around the Earth, about twenty-seven days.|Lalu kenapa kita tidak pernah melihatnya? Karena Bulan berputar sekali pada porosnya dalam waktu yang persis sama dengan sekali mengelilingi Bumi, sekitar dua puluh tujuh hari.
f|The first pictures of the far side were taken by a Soviet spacecraft in 1959. They surprised everyone. The near side has large, smooth, dark areas, but the far side has almost none. It is covered with craters.|Foto pertama sisi jauh diambil pesawat antariksa Soviet tahun 1959. Semua orang terkejut. Sisi dekat punya daerah gelap yang luas dan rata, tapi sisi jauh hampir tidak punya. Sisi itu dipenuhi kawah.
f|In 2019, a Chinese spacecraft became the first to land there. Because the Moon itself blocks radio signals, engineers first had to place a satellite in space to pass messages back to Earth.|Tahun 2019, pesawat antariksa Tiongkok menjadi yang pertama mendarat di sana. Karena Bulan sendiri menghalangi sinyal radio, para insinyur harus menempatkan satelit dulu untuk meneruskan pesan ke Bumi.
? Why does the speaker dislike the name "the dark side of the Moon"?
= That side receives plenty of sunlight.
- The name is too old.
- That side is easy to see.
- Scientists cannot agree on what the name means.
! Sisi itu mendapat cahaya matahari sama banyaknya.
? Why do we always see the same side of the Moon?
= It rotates once each time it circles the Earth.
- It does not rotate at all.
- The Earth always blocks our view of the other side.
- The far side reflects no light.
! Waktu berputar pada poros sama dengan waktu mengelilingi Bumi.
? How is the far side different from the near side?
= It has more craters and few smooth areas.
- It has large dark seas.
- It is much colder.
- It is completely flat and has no craters at all.
! "Covered with craters", hampir tanpa daerah gelap yang rata.
? Why was a satellite needed for the 2019 landing?
= Radio signals cannot pass through the Moon.
- The spacecraft did not have a camera of its own.
- The landing site was too bright.
- Engineers wanted to find water.
! Bulan menghalangi sinyal radio, jadi perlu satelit perantara.
`);
  set(`
# Listen to part of a talk in an art history class.
m|Let's turn to a color that was once more valuable than gold: blue.|Mari beralih ke warna yang dulu lebih berharga daripada emas: biru.
m|In medieval Europe, the best blue paint was called ultramarine. It was made from a stone, lapis lazuli, which came from mines in what is now Afghanistan. The name ultramarine means "beyond the sea."|Di Eropa abad pertengahan, cat biru terbaik disebut ultramarin. Terbuat dari batu, lapis lazuli, yang datang dari tambang di wilayah yang sekarang Afganistan. Nama ultramarin berarti "di seberang laut".
m|Because the stone traveled so far, the paint was extremely expensive. Painters usually saved it for the most important figures in a picture. When you see a bright blue robe in an old painting, you are looking at a lot of money.|Karena batunya menempuh jarak sangat jauh, catnya amat mahal. Pelukis biasanya menyimpannya untuk tokoh terpenting dalam lukisan. Kalau kamu melihat jubah biru terang di lukisan lama, kamu sedang melihat uang yang banyak.
m|Customers even wrote it into their contracts. They stated exactly how much ultramarine the artist had to use, so that he could not secretly replace it with a cheaper blue.|Pelanggan bahkan menulisnya di kontrak. Mereka menetapkan persis berapa banyak ultramarin yang harus dipakai, supaya pelukis tidak diam-diam menggantinya dengan biru yang lebih murah.
m|This changed in the 1820s, when a French society offered a prize to anyone who could make an artificial version. A chemist succeeded, and the price fell sharply. After that, even a poor student could paint a blue sky.|Ini berubah pada 1820-an, ketika sebuah perkumpulan di Prancis menawarkan hadiah bagi siapa saja yang bisa membuat versi buatannya. Seorang ahli kimia berhasil, dan harganya turun tajam. Setelah itu, mahasiswa miskin pun bisa melukis langit biru.
? Where did the stone for ultramarine come from?
= A region that is now Afghanistan.
- The south of France.
- An island in the sea.
- The mountains in the north of Italy.
! "Beyond the sea" hanya arti namanya. Batunya dari tambang di Afganistan.
? How did painters usually use ultramarine?
= For the most important people in a painting.
- For large areas of sky and water in a painting.
- For the background only.
- For their first drawings.
! Karena mahal, cat itu disimpan untuk tokoh terpenting.
? Why did customers mention the paint in contracts?
= To make sure the artist did not use a cheaper color.
- To help the artist save money.
- To choose the subject and the size of the painting.
- To receive the painting sooner.
! Supaya pelukis tidak diam-diam menggantinya dengan yang lebih murah.
? What happened in the 1820s?
= An artificial blue was invented.
- The mines in Afghanistan closed.
- Blue went out of fashion.
- A new kind of contract was written.
! Ada hadiah untuk pembuat versi buatan, dan seorang ahli kimia berhasil.
`);
  set(`
# Listen to part of a talk in an engineering class.
f|Imagine a bridge that is one kilometer long. On a hot summer day, that bridge can be almost half a meter longer than it is in winter.|Bayangkan jembatan sepanjang satu kilometer. Di hari musim panas yang terik, jembatan itu bisa hampir setengah meter lebih panjang daripada di musim dingin.
f|This happens because steel and concrete expand when they get warm and shrink when they get cold. If engineers ignored this, the road would bend or crack.|Ini terjadi karena baja dan beton memuai saat hangat dan menyusut saat dingin. Kalau insinyur mengabaikannya, jalannya akan melengkung atau retak.
f|So they leave small gaps between the sections of a bridge. These gaps are called expansion joints. You have probably heard them. They make that regular thumping sound when you drive across a bridge.|Jadi mereka menyisakan celah kecil di antara bagian-bagian jembatan. Celah ini disebut sambungan muai. Kamu mungkin pernah mendengarnya. Itulah bunyi duk-duk teratur saat kamu menyeberangi jembatan naik mobil.
f|Railways used to have the same problem. In the past, trains made a clicking noise because of the gaps between the rails. Modern rails are welded together into very long pieces, and they are stretched before they are fixed to the ground.|Rel kereta dulu punya masalah yang sama. Dahulu kereta berbunyi klik-klik karena celah di antara rel. Rel modern dilas menjadi potongan yang sangat panjang, dan ditarik dulu sebelum dipasang ke tanah.
f|Because they are already stretched, a hot day simply lets them relax instead of pushing them out of shape.|Karena sudah ditarik lebih dulu, hari yang panas hanya membuatnya mengendur, bukan mendorongnya sampai bengkok.
? What is the talk mainly about?
= How engineers deal with changes in temperature.
- Why bridges are so much more expensive than roads.
- How to make steel stronger.
- The history of train travel.
! Jembatan dan rel sama-sama contoh cara mengatasi pemuaian karena suhu.
? What are expansion joints?
= Spaces between parts of a bridge.
- Tools for measuring heat.
- Machines that stretch steel before it is used.
- Cracks caused by heavy cars.
! Celah kecil yang sengaja dibuat di antara bagian jembatan.
? Why did older trains make a clicking noise?
= There were gaps between the rails.
- Their wheels were made of wood.
- The rails were too long.
- The tracks were not flat.
! Bunyi klik muncul karena celah antarrel.
? What is done to modern rails before they are fixed to the ground?
= They are stretched.
- They are painted white.
- They are cooled with water.
- They are cut into short pieces.
! "They are stretched before they are fixed to the ground." Rel ditarik dulu sebelum dipasang ke tanah.
`);
  set(`
# Listen to part of a talk in a linguistics class.
m|How many languages are spoken in the world today? The usual answer is about seven thousand. But here is the worrying part: nearly half of them are in danger of disappearing.|Berapa banyak bahasa yang dituturkan di dunia saat ini? Jawaban umumnya sekitar tujuh ribu. Tapi ini bagian yang mengkhawatirkan: hampir separuhnya terancam punah.
m|A language rarely dies because all its speakers die. Usually, parents stop using it with their children. They want the children to do well at school or find a good job, so they choose a more powerful language at home.|Bahasa jarang mati karena semua penuturnya meninggal. Biasanya, orang tua berhenti memakainya dengan anak mereka. Mereka ingin anaknya sukses di sekolah atau mendapat pekerjaan bagus, jadi mereka memilih bahasa yang lebih kuat di rumah.
m|Does it matter? Many linguists say yes. A language holds knowledge about local plants, weather, and history that may not be written down anywhere.|Apakah itu penting? Banyak ahli bahasa bilang ya. Sebuah bahasa menyimpan pengetahuan tentang tanaman setempat, cuaca, dan sejarah yang mungkin tidak tertulis di mana pun.
m|The good news is that a dying language can sometimes be saved. In New Zealand, the Maori people opened preschools in the 1980s where only Maori was spoken. Grandparents who still knew the language became the teachers.|Kabar baiknya, bahasa yang sekarat kadang bisa diselamatkan. Di Selandia Baru, orang Maori membuka prasekolah pada 1980-an yang hanya memakai bahasa Maori. Kakek nenek yang masih menguasainya menjadi guru.
m|Today, those children have grown up, and some of them are raising their own children in Maori.|Kini anak-anak itu sudah dewasa, dan sebagian membesarkan anak mereka sendiri dengan bahasa Maori.
? According to the speaker, how do languages usually disappear?
= Parents stop speaking them to their children.
- Governments make them illegal.
- All of the speakers die in wars or natural disasters.
- Teachers refuse to teach them.
! Orang tua memilih bahasa yang lebih kuat untuk anaknya.
? Why do many linguists think that losing a language matters?
= Unwritten knowledge would be lost with it.
- Schools would have to close or change their programs.
- Dictionaries would become useless.
- Travel would become more difficult.
! Bahasa menyimpan pengetahuan yang mungkin tidak tertulis di mana pun.
? Who taught in the Maori preschools?
= Older people who still spoke the language.
- Linguists from other countries.
- University students who wanted extra money.
- The parents of the children.
! Kakek nenek yang masih menguasai bahasanya.
? What does the speaker suggest about the Maori program?
= It has been successful.
- It was too expensive.
- It began too late.
- It should be stopped.
! Anak-anak dulu sekarang membesarkan anaknya dengan bahasa Maori, tanda berhasil.
`);
  set(`
# Listen to part of a talk in a geology class.
m|Let's look at how caves are made. Most of the large caves in the world are found in limestone, and they begin with something very ordinary: rain.|Mari lihat bagaimana gua terbentuk. Sebagian besar gua besar di dunia ada di batu kapur, dan bermula dari sesuatu yang sangat biasa: hujan.
m|As rain falls and sinks into the ground, it picks up carbon dioxide. This turns the water into a very weak acid. It wouldn't hurt your skin, but it can slowly dissolve limestone.|Saat hujan turun dan meresap ke tanah, airnya menyerap karbon dioksida. Ini mengubah air menjadi asam yang sangat lemah. Tidak melukai kulit, tapi perlahan bisa melarutkan batu kapur.
m|The water moves through small cracks, and over thousands of years the cracks become tunnels, and the tunnels become rooms.|Airnya mengalir lewat retakan kecil, dan selama ribuan tahun retakan itu menjadi terowongan, dan terowongan menjadi ruangan.
m|Later, when the water level drops, air fills the cave. Now the opposite happens. Each drop that falls from the ceiling leaves a little stone behind, and long shapes begin to grow, like icicles.|Kemudian, saat permukaan air turun, udara mengisi gua. Sekarang terjadi kebalikannya. Setiap tetes yang jatuh dari langit-langit meninggalkan sedikit batu, dan bentuk panjang mulai tumbuh, seperti tetesan es.
m|They grow only about one centimeter in a hundred years. So please, if you visit a cave, look, but don't touch.|Tumbuhnya hanya sekitar satu sentimeter dalam seratus tahun. Jadi kalau kalian mengunjungi gua, lihat saja, jangan disentuh.
? What is the talk mainly about?
= How caves form and change.
- Where to find the largest cave.
- Why rain is good for the soil.
- How to explore a cave safely.
! Dari hujan, retakan, ruangan, sampai bentuk batu yang tumbuh.
? What makes rainwater able to dissolve limestone?
= The carbon dioxide in it.
- The heat under the ground.
- The salt that it carries.
- The speed at which it falls.
! Karbon dioksida mengubah air menjadi asam lemah.
? What happens after the water level drops?
= Stone shapes begin to grow.
- The cave fills with ice.
- The ceiling of the cave falls down.
- New cracks open in the floor.
! "Each drop leaves a little stone behind, and long shapes begin to grow." Setiap tetes meninggalkan sedikit batu, lama-lama terbentuk batu yang panjang.
? Why does the speaker ask students not to touch anything?
= The shapes take a very long time to grow.
- The acid in the water can hurt their skin.
- The stones are too sharp to hold.
- Touching the walls can make a cave collapse.
! Satu sentimeter butuh sekitar seratus tahun. Asamnya justru tidak melukai kulit.
`);
  set(`
# Listen to part of a talk in a media studies class.
f|When television arrived in American homes around 1950, many people were sure that radio was finished. Why would anyone listen to a voice when they could see a face?|Saat televisi masuk ke rumah-rumah Amerika sekitar 1950, banyak orang yakin radio sudah tamat. Untuk apa mendengar suara kalau bisa melihat wajah?
f|And in fact, radio did lose its evening audience very quickly. The famous comedies and dramas all moved to television.|Dan memang, radio cepat kehilangan pendengar malamnya. Komedi dan drama terkenal semuanya pindah ke televisi.
f|But radio changed. It stopped trying to be the center of the living room. New, small radios with transistors could go anywhere: to the beach, to the kitchen, and above all into the car.|Tapi radio berubah. Radio berhenti berusaha menjadi pusat ruang keluarga. Radio kecil baru dengan transistor bisa dibawa ke mana saja: ke pantai, ke dapur, dan terutama ke mobil.
f|The programs changed as well. Instead of one long show for the whole family, stations played music for a particular group, especially teenagers.|Acaranya juga berubah. Alih-alih satu acara panjang untuk seluruh keluarga, stasiun memutar musik untuk kelompok tertentu, terutama remaja.
f|The lesson is that old media rarely die. They find something the new one can't do.|Pelajarannya, media lama jarang mati. Media lama menemukan sesuatu yang tidak bisa dilakukan yang baru.
? What did many people believe around 1950?
= Radio would disappear.
- Television would be too expensive.
- Teenagers would stop listening to music.
- Radio would become more popular than television.
! "Many people were sure that radio was finished." "Finished" di sini berarti tamat. Orang mengira radio akan hilang.
? What happened to radio comedies and dramas?
= They moved to television.
- They became longer.
- They were played in cars.
- They were made for teenagers.
! "The famous comedies and dramas all moved to television." Acara komedi dan drama yang terkenal pindah ke televisi.
? Why were transistor radios important?
= People could carry them anywhere.
- They could also show pictures.
- They had a much better sound.
- They were made for the living room.
! Radio kecil bisa dibawa ke pantai, dapur, dan mobil.
? What is the main point of the talk?
= Old media can survive by changing.
- New media are always better than old ones.
- Families should spend evenings together.
- Television was invented too early.
! Kalimat penutupnya: "old media rarely die".
`);
  set(`
# Listen to part of a talk in a nutrition class.
f|Everybody knows that carrots help you see in the dark, right? Well, the story behind that idea is more interesting than the idea itself.|Semua orang tahu wortel membantu melihat dalam gelap, kan? Nah, cerita di balik gagasan itu lebih menarik daripada gagasannya.
f|During the Second World War, British pilots became very good at finding enemy planes at night. The real reason was a new kind of radar, but the government wanted to keep that secret.|Selama Perang Dunia Kedua, pilot Inggris menjadi sangat pandai menemukan pesawat musuh di malam hari. Alasan sebenarnya adalah radar jenis baru, tapi pemerintah ingin merahasiakannya.
f|So newspapers reported that the pilots ate a lot of carrots. Whether the enemy believed it, nobody knows. But the British public certainly did, and people planted carrots everywhere.|Jadi koran memberitakan bahwa para pilot banyak makan wortel. Apakah musuh percaya, tidak ada yang tahu. Tapi masyarakat Inggris jelas percaya, dan orang menanam wortel di mana-mana.
f|Now, there is some truth in it. Carrots contain a substance that the body turns into vitamin A, and without enough vitamin A, people really do lose their night vision.|Nah, ada benarnya sedikit. Wortel mengandung zat yang diubah tubuh menjadi vitamin A, dan tanpa cukup vitamin A, orang memang kehilangan penglihatan malamnya.
f|But if you already eat well, extra carrots won't give you the eyes of a cat.|Tapi kalau makanmu sudah baik, tambahan wortel tidak akan memberimu mata kucing.
? What is the talk mainly about?
= The origin of a popular belief.
- The best way to grow carrots.
- The history of British radar.
- The food that pilots eat today.
! Dosen menceritakan asal-usul kepercayaan bahwa wortel membuat bisa melihat dalam gelap.
? Why did newspapers write about pilots and carrots?
= To hide the use of radar.
- To help farmers sell more food.
- To teach people about vitamins.
- To make young men become pilots.
! Alasan sebenarnya radar baru, yang ingin dirahasiakan pemerintah.
? What did many British people do after reading the story?
= They grew more carrots.
- They stopped eating carrots.
- They learned to fly at night.
- They wrote to the newspapers.
! "People planted carrots everywhere." Orang menanam wortel di mana-mana. "Planted" di sini sama dengan "grew".
? What does the speaker say about carrots and eyesight?
= They help only people who lack vitamin A.
- They give everyone better night vision.
- They have no effect on the body.
- They are harmful if people eat too many.
! Kalau makannya sudah baik, tambahan wortel tidak menambah penglihatan.
`);
  set(`
# Listen to part of a talk in an architecture class.
m|Here's a building problem. You live in a hot desert, and you have no electricity. How do you keep a house cool?|Ini soal bangunan. Kalian tinggal di gurun yang panas, tanpa listrik. Bagaimana caranya membuat rumah tetap sejuk?
m|Builders in Iran solved this long ago with something called a wind catcher. From the outside, it looks like a tall chimney with openings at the top.|Para pembangun di Iran memecahkannya sejak lama dengan sesuatu yang disebut penangkap angin. Dari luar, bentuknya seperti cerobong tinggi dengan lubang di puncaknya.
m|The wind is stronger and cleaner high above the street. The tower catches it and sends it down into the rooms below.|Angin lebih kuat dan lebih bersih jauh di atas jalan. Menara itu menangkapnya dan mengalirkannya ke ruangan di bawah.
m|In many houses, the air then passes over a pool of water. As some of the water evaporates, the air becomes cooler, the same way your skin feels cool when you step out of a shower.|Di banyak rumah, udaranya lalu melewati kolam air. Saat sebagian air menguap, udara menjadi lebih sejuk, sama seperti kulit terasa dingin saat keluar dari pancuran.
m|And when there's no wind? The tower still works. Hot air rises and leaves through the top. Some modern architects are now copying this idea to save energy.|Dan kalau tidak ada angin? Menaranya tetap bekerja. Udara panas naik dan keluar lewat puncaknya. Sebagian arsitek modern kini meniru gagasan ini untuk menghemat energi.
? What is the main topic of the talk?
= A traditional way to cool buildings.
- The problems of living in a desert.
- How to build a safe chimney.
- The use of electricity in Iran.
! Menara penangkap angin adalah cara tradisional menyejukkan rumah.
? Why are the openings at the top of the tower?
= The wind is better there.
- The rain cannot enter there.
- People can look out from there.
- It is easier to clean them there.
! "The wind is stronger and cleaner high above the street." Di tempat tinggi, anginnya lebih kencang dan lebih bersih.
? Why does the speaker mention stepping out of a shower?
= To explain how water cools the air.
- To describe a room in the house.
- To show that water was easy to find.
- To warn students about cold air.
! Perumpamaan: air yang menguap membuat dingin.
? What happens when there is no wind?
= Hot air still goes out through the tower.
- The tower has to be closed.
- The pool of water becomes warmer.
- People turn on a machine in the tower.
! "Hot air rises and leaves through the top." Udara panas naik dan keluar lewat puncak menara, walaupun tidak ada angin.
`);
  set(`
# Listen to part of a talk in an animal behavior class.
f|Every autumn, a small gray bird called Clark's nutcracker does something amazing. It hides tens of thousands of pine seeds in the ground, a few at a time, in thousands of different places.|Setiap musim gugur, burung kecil abu-abu bernama Clark's nutcracker melakukan hal menakjubkan. Dia menyembunyikan puluhan ribu biji pinus di tanah, sedikit demi sedikit, di ribuan tempat berbeda.
f|Months later, when the mountains are covered with snow, it comes back and finds most of them. How?|Berbulan-bulan kemudian, saat pegunungan tertutup salju, dia kembali dan menemukan sebagian besarnya. Bagaimana caranya?
f|It isn't smell. In one experiment, researchers let the birds hide seeds in a room with some large objects, such as rocks and logs. Then they moved some of the objects a short distance to one side.|Bukan dari bau. Dalam satu percobaan, peneliti membiarkan burung menyembunyikan biji di ruangan dengan beberapa benda besar, seperti batu dan kayu. Lalu mereka menggeser sebagian bendanya sedikit ke satu sisi.
f|The birds searched in the wrong place, and they were wrong by the same distance. In other words, they were using the objects as a map.|Burung-burung itu mencari di tempat yang salah, dan melesetnya sejauh itu juga. Dengan kata lain, mereka memakai benda-benda itu sebagai peta.
f|The seeds that they never collect aren't wasted, by the way. Many of them grow into new trees.|Biji yang tidak pernah mereka ambil tidak terbuang, omong-omong. Banyak yang tumbuh menjadi pohon baru.
? What is the talk mainly about?
= How a bird finds its hidden food.
- How pine trees survive the winter.
- Why some birds fly to warmer places.
- How researchers train small birds.
! Pertanyaan pokoknya "How?": bagaimana burung menemukan lagi biji yang disembunyikan.
? What did the researchers do in the experiment?
= They moved some large objects.
- They took away the birds' seeds.
- They covered the floor with snow.
- They changed the smell of the seeds.
! "They moved some of the objects a short distance to one side." Peneliti menggeser beberapa benda sedikit ke satu sisi.
? What did the experiment show?
= The birds remember places by looking at objects.
- The birds have an excellent sense of smell.
- The birds forget where most seeds are.
- The birds learn from watching each other.
! Melesetnya sejauh pergeseran benda, jadi bendanya dipakai sebagai peta.
? What does the speaker say about the seeds that are left in the ground?
= Some of them become trees.
- Other birds usually eat them.
- They are collected in spring.
- They die because of the snow.
! "Many of them grow into new trees." Banyak biji yang tertinggal tumbuh menjadi pohon baru.
`);
  set(`
# Listen to part of a talk in a business history class.
m|In 1956, a truck company owner named Malcom McLean put fifty-eight metal boxes on an old ship and sent it from New Jersey to Texas. That trip changed the world economy.|Tahun 1956, pemilik perusahaan truk bernama Malcom McLean menaruh lima puluh delapan kotak logam di kapal tua dan mengirimnya dari New Jersey ke Texas. Perjalanan itu mengubah ekonomi dunia.
m|Before that, ships were loaded by hand. Workers carried bags, barrels, and boxes of every size, one by one. A ship could spend a week or more in the harbor, and things were often broken or stolen.|Sebelumnya, kapal dimuati dengan tangan. Pekerja mengangkut karung, tong, dan kotak berbagai ukuran satu per satu. Kapal bisa seminggu atau lebih di pelabuhan, dan barang sering rusak atau dicuri.
m|McLean's idea was simple: don't unload the truck, just lift the whole box onto the ship. Loading that way cost less than a twentieth of the old price.|Gagasan McLean sederhana: jangan bongkar truknya, angkat saja seluruh kotaknya ke kapal. Memuat dengan cara itu biayanya kurang dari seperdua puluh harga lama.
m|But a box is only useful if it fits everywhere. The real success came when companies around the world agreed on the same size. Then one crane could work with any box, on any ship.|Tapi kotak hanya berguna kalau muat di mana saja. Keberhasilan sebenarnya datang saat perusahaan di seluruh dunia menyepakati ukuran yang sama. Lalu satu derek bisa bekerja dengan kotak apa pun, di kapal apa pun.
m|Look at your shirt or your phone. It almost certainly reached you in one of McLean's boxes.|Lihat baju atau ponsel kalian. Hampir pasti barang itu sampai ke kalian dalam salah satu kotak McLean.
? What is the talk mainly about?
= An invention that changed shipping.
- The life of a famous ship captain.
- The history of trucks in Texas.
- The reasons why harbors were dangerous.
! Kotak logam (peti kemas) yang mengubah cara barang dikirim.
? What was a problem with the old way of loading ships?
= It took a lot of time.
- It needed very large cranes.
- It used too much metal.
- It could only be done at night.
! Seminggu atau lebih di pelabuhan, dan barang sering rusak atau dicuri.
? According to the speaker, when did the boxes become truly successful?
= When everyone used the same size.
- When they were made of lighter metal.
- When ships became much faster.
- When trucks were no longer needed.
! "The real success came when companies around the world agreed on the same size." Peti kemas baru benar-benar berhasil setelah semua perusahaan sepakat memakai satu ukuran.
? Why does the speaker mention shirts and phones?
= To show that the boxes affect everyone's life.
- To compare old products with new ones.
- To give examples of things that were stolen.
- To explain what McLean sold in his shop.
! Barang sehari-hari pendengar pun datang dalam peti kemas.
`);
  set(`
# Listen to part of a talk in a health science class.
f|Have you ever wondered why yawning is so contagious? You see someone yawn, and a moment later you're yawning, too. Some of you are doing it right now.|Pernah heran kenapa menguap begitu menular? Kalian melihat orang menguap, dan sesaat kemudian kalian ikut menguap. Sebagian dari kalian sedang melakukannya sekarang.
f|For a long time, textbooks said that we yawn because the body needs more oxygen. It sounds reasonable, but when researchers tested it, giving people extra oxygen did not make them yawn less.|Lama sekali buku pelajaran mengatakan kita menguap karena tubuh butuh lebih banyak oksigen. Kedengarannya masuk akal, tapi saat diuji peneliti, memberi oksigen tambahan tidak membuat orang lebih jarang menguap.
f|A newer idea is that yawning cools the brain. In one study, people who held a cold pack against their forehead yawned far less than people who held a warm one.|Gagasan yang lebih baru: menguap mendinginkan otak. Dalam satu penelitian, orang yang menempelkan kompres dingin di dahi jauh lebih jarang menguap daripada yang menempelkan kompres hangat.
f|And why does it spread? Perhaps because we copy each other without thinking. Children under four hardly ever catch a yawn, so it seems to be something that develops with age.|Dan kenapa menular? Mungkin karena kita saling meniru tanpa berpikir. Anak di bawah empat tahun hampir tidak pernah tertular menguap, jadi tampaknya itu berkembang seiring usia.
f|I should be honest, though: the debate isn't over.|Tapi saya harus jujur: perdebatannya belum selesai.
? What is the talk mainly about?
= Possible reasons for yawning.
- How to stay awake in class.
- The importance of clean air.
- Why children need more sleep.
! Dosen membahas gagasan lama (oksigen), gagasan baru (pendinginan), dan penularannya.
? What did researchers learn about oxygen?
= Extra oxygen did not reduce yawning.
- The brain needs less oxygen than we think.
- Yawning brings in a lot of oxygen.
- Textbooks were right about oxygen.
! "Giving people extra oxygen did not make them yawn less." Diberi oksigen tambahan pun orang tetap menguap sama seringnya.
? What did the study with cold and warm packs suggest?
= Yawning may cool the brain.
- Cold weather makes people yawn.
- Warm packs can stop a headache.
- People yawn more after exercise.
! Yang dahinya didinginkan jauh lebih jarang menguap.
? What does the speaker say about young children?
= They rarely yawn when others yawn.
- They yawn more often than adults.
- They yawn only when they are tired.
- They learn to yawn at the age of four.
! "Children under four hardly ever catch a yawn." "Catch a yawn" berarti tertular menguap.
`);

  // ======================= SIMULASI ITP 1 =======================
  const ITP = "50 soal, paling lama 20 menit. Susunan soalnya sama dengan TOEFL ITP Level 1 yang biasa dipakai kampus, tetapi rekamannya lebih pendek.";
  test("itp1", "TOEFL ITP, paket 1", ITP, [["pendek", `
#
m|The elevator is out of order again.|Liftnya rusak lagi.
f|I guess we could use the exercise.|Ya sudah, sekalian olahraga.
? What does the woman imply?
= They will take the stairs.
- They should call a repairman.
- She exercises every day.
- The elevator will be fixed soon.
! Lift rusak dan "use the exercise" berarti naik tangga sekalian olahraga.
#
f|Did you enjoy the play last night?|Dramanya bagus semalam?
m|I couldn't keep my eyes open.|Mataku tidak kuat melek.
? What does the man mean?
= He found the play boring.
- He could not see the stage.
- He watched it twice.
- He has a problem with his eyes.
! Mengantuk saat menonton berarti dramanya membosankan.
#
m|Do you have change for a twenty?|Ada tukaran dua puluh dolar?
f|I just spent my last dollar on lunch.|Dolar terakhirku baru saja habis untuk makan siang.
? What does the woman mean?
= She has no money with her.
- She wants to have lunch.
- She will change her plans.
- She needs twenty dollars.
! Dolar terakhirnya habis, jadi dia tidak punya uang untuk menukar.
#
f|Shouldn't we wait for Daniel?|Kita tidak menunggu Daniel?
m|He said to start without him.|Dia bilang mulai saja tanpa dia.
? What will the speakers probably do next?
= Begin without Daniel.
- Call Daniel.
- Wait for a while.
- Go to Daniel's house.
! Daniel sudah mempersilakan mulai tanpa dirinya.
#
m|I have a feeling I failed the quiz.|Rasanya aku gagal di kuis itu.
f|You always say that, and you always get an A.|Kamu selalu bilang begitu, dan selalu dapat A.
? What does the woman imply?
= The man probably did well.
- The man should study more.
- The quiz was very difficult.
- She got a better grade.
! Dari pengalaman, dia selalu dapat A meskipun khawatir.
#
f|Is it always this noisy on your floor?|Lantaimu selalu seberisik ini?
m|You get used to it after a while.|Lama-lama juga terbiasa.
? What does the man mean?
= The noise no longer bothers him.
- It is usually quiet.
- He plans to move to another floor soon.
- He is making the noise.
! "Get used to" berarti terbiasa.
#
m|Could I see you about my paper this afternoon, Professor?|Boleh saya menemui Anda soal makalah saya siang ini, Profesor?
f|I'm tied up until four.|Saya sibuk sampai jam empat.
? What does the woman imply?
= She can meet the man after four.
- She will be away all day.
- She has not read the paper.
- She wants the man to wait outside.
! "Tied up" berarti sibuk, bukan terikat. Setelah jam empat dia bebas.
#
f|These shoes are killing me.|Sepatu ini menyiksa sekali.
m|Why don't you take them off for a minute?|Lepas saja dulu sebentar.
? What is the woman's problem?
= Her shoes are uncomfortable.
- She bought the wrong color.
- She lost her shoes.
- She walked too slowly.
! "Killing me" di sini berarti sangat sakit dipakai.
#
m|I heard that Lisa won first prize.|Kudengar Lisa juara satu.
f|Nobody deserves it more.|Tidak ada yang lebih pantas.
? What does the woman think about Lisa?
= She should have won.
- She was just lucky.
- She did not work hard.
- She should share the prize.
! "Nobody deserves it more" berarti dia yang paling pantas.
#
f|When will the photos be ready?|Kapan fotonya jadi?
m|They were supposed to be done yesterday, but the machine broke down.|Mestinya jadi kemarin, tapi mesinnya rusak.
? What can be inferred about the photos?
= They are not finished yet.
- They were lost.
- They are being mailed.
- They are of poor quality.
! "Were supposed to be done" berarti seharusnya selesai, kenyataannya belum.
#
m|Would you like to see the new exhibit on Sunday?|Mau lihat pameran baru hari Minggu?
f|I've got my hands full with final exams.|Aku sedang sibuk sekali dengan ujian akhir.
? What does the woman mean?
= She is too busy to go.
- She will carry the paintings.
- She has seen the exhibit.
- She prefers to go on Monday.
! "Have one's hands full" berarti sangat sibuk.
#
f|This map doesn't make any sense.|Peta ini tidak masuk akal.
m|That's because you're holding it upside down.|Itu karena kamu memegangnya terbalik.
? What does the man point out?
= The woman is looking at the map the wrong way.
- The map is out of date.
- They have reached a city that is not on the map.
- The woman should buy another map.
! "Upside down" berarti terbalik.
#
m|Have you paid the electric bill yet?|Tagihan listriknya sudah dibayar?
f|Oh no! It completely slipped my mind.|Aduh! Aku lupa sama sekali.
? What does the woman mean?
= She forgot to pay the bill.
- She paid the bill yesterday.
- The bill was too high.
- She slipped on the floor.
! "Slip one's mind" berarti terlupa. Tidak ada yang terpeleset.
#
f|I thought you were a vegetarian.|Kukira kamu vegetarian.
m|I used to be.|Dulu iya.
? What can be inferred about the man?
= He eats meat now.
- He has never eaten meat.
- He wants to become a vegetarian.
- He is used to eating vegetables.
! "Used to be" berarti dulu iya, sekarang tidak.
#
m|Let me help you with those bags.|Sini kubantu bawa tasnya.
f|Thanks, but they're lighter than they look.|Makasih, tapi lebih ringan dari kelihatannya.
? What does the woman mean?
= She does not need any help.
- The bags are very heavy.
- She wants a lighter color.
- The man should take one bag.
! Lebih ringan dari kelihatannya, jadi dia bisa membawanya sendiri.
#
f|Did you hear the weather report?|Sudah dengar ramalan cuaca?
m|Sunny and clear, but I'll believe it when I see it.|Cerah katanya, tapi aku baru percaya kalau sudah lihat.
? What does the man imply?
= He doubts the weather report.
- He can see the sun now.
- He did not hear the report.
- He enjoys sunny weather.
! "I'll believe it when I see it" berarti ragu.
#
m|How many people signed the petition?|Berapa orang yang menandatangani petisinya?
f|Not nearly as many as we had hoped.|Jauh lebih sedikit dari harapan kami.
? What does the woman mean?
= Fewer people signed than expected.
- Nobody signed the petition.
- Nearly everyone signed it.
- She hopes that everyone will sign it soon.
! "Not nearly as many as" berarti jauh lebih sedikit dari.
#
f|If I don't get some sleep, I'll never make it through tomorrow.|Kalau tidak tidur, aku tidak akan kuat besok.
m|Then turn off the computer and go to bed.|Kalau begitu matikan komputernya dan tidur.
? What does the man advise the woman to do?
= Stop working and rest.
- Wake up earlier tomorrow.
- Fix her computer.
- Finish her work first.
! Dia menyuruh mematikan komputer dan tidur.
#
m|Is Professor Reed still accepting students for the seminar?|Profesor Reed masih menerima mahasiswa untuk seminarnya?
f|There's a waiting list a mile long.|Daftar tunggunya panjang sekali.
? What does the woman imply?
= The man is unlikely to get a place.
- The seminar is held far away.
- The professor is not strict.
- The man should wait in the hall.
! "A mile long" adalah melebih-lebihkan: antreannya panjang, peluangnya kecil.
#
f|I'm sorry I snapped at you this morning.|Maaf ya tadi pagi aku membentakmu.
m|Don't give it another thought.|Tidak usah dipikirkan.
? What does the man mean?
= He is not angry with the woman.
- He wants the woman to think again.
- He was not there this morning.
- He will apologize too.
! "Don't give it another thought" berarti lupakan saja.
#
m|The copy machine on this floor only takes coins.|Mesin fotokopi di lantai ini cuma menerima koin.
f|The one downstairs takes cards.|Yang di bawah menerima kartu.
? What does the woman suggest?
= The man could use the machine downstairs.
- The man should get some coins.
- The man should print fewer pages to save money.
- Both machines are broken.
! Memberi tahu ada mesin lain yang menerima kartu adalah saran tidak langsung.
#
f|I finally finished reading that novel.|Akhirnya aku selesai membaca novel itu.
m|It took you long enough!|Lama banget!
? What does the man imply?
= The woman read the novel slowly.
- The novel was too short.
- He has not started the novel.
- The woman should read it again.
! "It took you long enough" adalah sindiran bercanda: lama sekali.
#
m|Do you think it'll be hard to find a parking space downtown?|Susah tidak ya cari parkir di pusat kota?
f|On a Saturday? You'd be better off taking the subway.|Hari Sabtu? Mending naik kereta bawah tanah.
? What does the woman mean?
= Parking will be difficult to find.
- The subway is closed on Saturday.
- She will drive the man downtown.
- Parking is free on weekends.
! "You'd be better off" berarti sebaiknya, karena parkir pasti sulit.
#
f|Was the museum worth the trip?|Museumnya sepadan dengan perjalanannya?
m|I'd go back tomorrow if I could.|Kalau bisa besok aku ke sana lagi.
? What does the man say about the museum?
= He liked it very much.
- He has to return tomorrow.
- It was closed.
- It was too far away.
! Ingin kembali besok tandanya sangat suka.
#
m|I can't get this window open.|Jendela ini tidak bisa kubuka.
f|It's been stuck ever since it was painted.|Macet sejak dicat.
? What does the woman say about the window?
= It has not opened since it was painted.
- It needs to be painted.
- It was broken by the man who painted the room.
- It should be kept closed.
! "Stuck ever since it was painted" berarti macet sejak dicat.
#
f|Why didn't you tell me the meeting was canceled?|Kenapa tidak bilang rapatnya batal?
m|I only found out myself a minute ago.|Aku sendiri baru tahu semenit yang lalu.
? What does the man mean?
= He did not know earlier.
- He canceled the meeting.
- He forgot to tell the woman.
- He arrived a minute late.
! "Only found out a minute ago" berarti baru saja tahu.
#
m|Are you going to take the job in Chicago?|Kamu ambil pekerjaan di Chicago itu?
f|I'd have to be crazy to turn it down.|Gila kalau kutolak.
? What does the woman imply?
= She will accept the job.
- She thinks the job is strange.
- She has refused the offer.
- She is afraid to move.
! "I'd have to be crazy to turn it down" berarti pasti diterima.
#
f|You look different. Did you get a haircut?|Kamu kelihatan beda. Potong rambut?
m|No, I finally got rid of my glasses.|Tidak, akhirnya aku lepas kacamata.
? Why does the man look different?
= He is not wearing glasses.
- He has cut his hair.
- He bought new clothes.
- He has lost weight.
! "Got rid of my glasses" berarti sudah tidak pakai kacamata.
#
m|I'll never understand how this camera works.|Aku tidak akan pernah paham cara kerja kamera ini.
f|Have you tried reading the manual?|Sudah coba baca buku petunjuknya?
? What does the woman suggest the man do?
= Read the instructions.
- Buy a simpler camera.
- Ask a photographer.
- Return the camera.
! "Manual" berarti buku petunjuk.
#
f|The heating in this room has two settings: freezing and boiling.|Pemanas ruangan ini cuma punya dua setelan: beku dan mendidih.
m|And today it's stuck on boiling.|Dan hari ini macet di mendidih.
? What does the man mean?
= The room is too hot.
- The room is too cold.
- The water is ready.
- The heating was repaired.
! "Stuck on boiling" berarti ruangannya terlalu panas.
`], ["panjang", `
# Questions 31 through 34. Listen to a conversation between two students.
m|Is this the line for the campus radio auditions?|Ini antrean audisi radio kampus?
f|Yes, but they're running about an hour behind. I'm Carol, by the way.|Iya, tapi molor sekitar satu jam. Omong-omong, aku Carol.
m|I'm Peter. Which show are you trying out for?|Aku Peter. Kamu audisi untuk acara apa?
f|The evening news. I'm studying journalism, and I need experience before I apply for an internship. How about you?|Berita malam. Aku kuliah jurnalistik dan butuh pengalaman sebelum melamar magang. Kamu?
m|I just want to play jazz records. My grandfather left me more than three hundred of them, and it seems a shame to keep them in boxes.|Aku cuma ingin memutar piringan hitam jaz. Kakekku mewariskan lebih dari tiga ratus, dan sayang kalau cuma disimpan di kardus.
f|That's wonderful. I think the only free time slot is five in the morning, though.|Bagus sekali. Tapi kayaknya slot yang kosong cuma jam lima pagi.
m|That's fine with me. I deliver newspapers, so I'm up at four anyway.|Tidak apa-apa. Aku mengantar koran, jadi jam empat memang sudah bangun.
? What are the students waiting to do?
= Try out for the campus radio station.
- Interview for an internship.
- Buy tickets for a jazz concert.
- Register for a class in radio journalism.
! "Campus radio auditions" berarti uji coba menjadi penyiar radio kampus.
? Why does the woman want to be on the evening news?
= To gain experience for her career.
- To meet famous musicians.
- To earn some extra money for school.
- To please her grandfather.
! Dia butuh pengalaman sebelum melamar magang.
? Where did the man get his records?
= From a family member.
- From a radio station.
- From a store on campus.
- From another student.
! Kakeknya yang mewariskan.
? Why doesn't the early hour bother the man?
= His job already makes him get up early.
- He cannot sleep at night.
- His classes begin at five in the morning too.
- He lives next to the station.
! Dia mengantar koran dan sudah bangun jam empat.
# Questions 35 through 38. Listen to a conversation between a student and her professor.
f|Professor Lee, I'm having trouble with the bird project. I went to the park three mornings in a row, and I only saw pigeons.|Profesor Lee, saya kesulitan dengan proyek burung. Tiga pagi berturut-turut saya ke taman, dan cuma melihat merpati.
m|What time did you go?|Jam berapa kamu ke sana?
f|Around ten, after my first class.|Sekitar jam sepuluh, setelah kuliah pertama.
m|That's your problem. Most birds feed at dawn. By ten o'clock they're resting in the shade. And where did you stand?|Itu masalahnya. Kebanyakan burung makan saat fajar. Jam sepuluh mereka sudah istirahat di tempat teduh. Lalu kamu berdiri di mana?
f|Near the fountain, because there's a bench.|Dekat air mancur, karena ada bangku.
m|Try the edge of the woods instead. Birds like places where two kinds of environment meet, because there's more to eat.|Coba di tepi hutan. Burung suka tempat pertemuan dua jenis lingkungan, karena makanannya lebih banyak.
f|I see. Do I need special equipment?|Oh begitu. Saya perlu alat khusus?
m|Just binoculars. You can borrow a pair from the department. And wear dull colors. That red jacket can be seen from a mile away.|Teropong saja. Kamu bisa pinjam di jurusan. Dan pakai warna kusam. Jaket merah itu kelihatan dari jauh.
? What is the woman's problem?
= She has not seen many kinds of birds.
- She does not like getting up early.
- She has lost her notes.
- She is afraid of pigeons.
! Tiga pagi berturut-turut dia hanya melihat merpati.
? When should the woman go to the park?
= Very early in the morning.
- At ten o'clock, after breakfast.
- After her last class.
- Late at night.
! Burung mencari makan saat fajar.
? Why does the professor recommend the edge of the woods?
= Birds can find more food there.
- It has a comfortable bench.
- It is much closer to the campus.
- It is usually sunny.
! Di pertemuan dua lingkungan, makanannya lebih banyak.
? What does the professor say about the woman's jacket?
= Its color is too bright.
- It is not warm enough.
- It belongs to the department.
- It looks very expensive.
! "Wear dull colors": jaket merahnya terlalu mencolok.
`], ["kuliah", `
# Questions 39 through 42. Listen to a talk about chocolate.
f|Most of us think of chocolate as something sweet to eat. But for most of its history, chocolate was a drink, and a bitter one.|Kebanyakan dari kita menganggap cokelat makanan manis. Tapi dalam sebagian besar sejarahnya, cokelat adalah minuman, dan pahit rasanya.
f|The people of ancient Mexico and Central America crushed cacao beans, mixed them with water and chili pepper, and poured the liquid from one cup to another to make foam.|Orang Meksiko dan Amerika Tengah kuno menumbuk biji kakao, mencampurnya dengan air dan cabai, lalu menuangnya dari satu cangkir ke cangkir lain supaya berbusa.
f|The beans were so valuable that the Aztecs used them as money. According to one early document, a rabbit cost about ten beans.|Bijinya sangat berharga sampai suku Aztek memakainya sebagai uang. Menurut satu dokumen lama, seekor kelinci harganya sekitar sepuluh biji.
f|When the Spanish brought cacao to Europe in the sixteenth century, they replaced the chili with sugar. It became fashionable among the rich, but it was still only a drink.|Saat orang Spanyol membawa kakao ke Eropa pada abad keenam belas, cabainya diganti gula. Minuman itu jadi mode di kalangan orang kaya, tapi tetap hanya minuman.
f|The solid chocolate bar did not appear until 1847, when an English company found a way to mix cocoa powder with melted cocoa butter. Milk was added about thirty years later, in Switzerland.|Cokelat batangan baru muncul tahun 1847, ketika sebuah perusahaan Inggris menemukan cara mencampur bubuk kakao dengan lemak kakao cair. Susu ditambahkan sekitar tiga puluh tahun kemudian, di Swiss.
? What is the main topic of the talk?
= How chocolate changed over time.
- Why chocolate is healthy.
- How the Aztecs traded animals.
- The best way to make a chocolate drink.
! Ceritanya bergerak dari minuman pahit sampai cokelat batangan.
? How did people in ancient Mexico drink chocolate?
= With chili pepper.
- With milk.
- With sugar.
- With butter and salt.
! Dicampur air dan cabai. Gula datang belakangan di Eropa.
? Why does the speaker mention a rabbit?
= To show that cacao beans were used as money.
- To explain what the Aztecs ate.
- To describe a kind of chocolate candy for children.
- To compare two old recipes.
! Harga kelinci dalam biji kakao menunjukkan biji itu dipakai sebagai uang.
? What happened in 1847?
= The first solid chocolate bar was made.
- Milk was added to chocolate.
- The Spanish discovered cacao beans in Mexico.
- Sugar replaced chili pepper.
! Cokelat batangan muncul tahun 1847. Susu baru sekitar tiga puluh tahun kemudian.
# Questions 43 through 46. Listen to a talk about earthquakes.
m|Yesterday we talked about what causes earthquakes. Today I'd like to discuss how buildings can survive them.|Kemarin kita membahas penyebab gempa. Hari ini saya ingin membahas bagaimana bangunan bisa selamat.
m|You might think that the strongest building is the stiffest one. In fact, a stiff building may break, while a flexible one bends and returns to its shape.|Kamu mungkin mengira bangunan terkuat adalah yang paling kaku. Nyatanya, bangunan kaku bisa patah, sedangkan yang lentur menekuk lalu kembali ke bentuknya.
m|Traditional wooden temples in Japan are a good example. Many of them have stood for more than a thousand years, although the country has frequent earthquakes. Their wooden joints move slightly, and this movement uses up the energy of the shaking.|Kuil kayu tradisional di Jepang contoh yang bagus. Banyak yang sudah berdiri lebih dari seribu tahun, padahal negaranya sering gempa. Sambungan kayunya sedikit bergerak, dan gerakan ini menghabiskan energi guncangannya.
m|Modern engineers use the same principle. Some tall buildings sit on huge rubber pads, so the ground can move without moving the building very much.|Insinyur modern memakai prinsip yang sama. Beberapa gedung tinggi berdiri di atas bantalan karet raksasa, jadi tanahnya bisa bergerak tanpa terlalu menggerakkan gedungnya.
m|Others have a heavy weight near the top, which swings in the opposite direction from the building and reduces the motion. One in Taiwan weighs more than six hundred tons, and visitors can go up and look at it.|Yang lain punya beban berat di dekat puncak, yang berayun ke arah berlawanan dan mengurangi gerakan. Salah satunya di Taiwan beratnya lebih dari enam ratus ton, dan pengunjung boleh naik melihatnya.
? What is the talk mainly about?
= How buildings are protected from earthquakes.
- What causes earthquakes.
- Why traditional wooden temples are still popular.
- The tallest buildings in Asia.
! Penyebab gempa dibahas kemarin. Hari ini cara bangunan bertahan.
? What does the speaker say about stiff buildings?
= They may break during an earthquake.
- They are always the strongest kind of building.
- They are cheaper to build.
- They are made of wood.
! Yang kaku bisa patah, yang lentur bertahan.
? Why have the Japanese temples survived for so long?
= Their joints can move a little.
- They were built on rubber.
- They are far from earthquake areas.
- They have been rebuilt many times.
! Sambungan kayunya bergerak sedikit dan menghabiskan energi guncangan.
? What does the heavy weight in some buildings do?
= It reduces the building's movement.
- It measures the strength of earthquakes.
- It keeps the ground from moving.
- It supports the roof.
! Beban itu berayun ke arah berlawanan sehingga gerakan gedung berkurang.
# Questions 47 through 50. Listen to a talk by a campus guide.
f|Welcome, everyone. The building in front of you is the oldest on campus. It was finished in 1871 and was originally a farm building, not a classroom.|Selamat datang semuanya. Bangunan di depan kalian adalah yang tertua di kampus. Selesai tahun 1871 dan awalnya bangunan pertanian, bukan ruang kelas.
f|At that time, every student had to work two hours a day on the college farm. That was how the school kept its fees low. The rule ended in 1910, but we still have a small apple garden, and students sell apple juice every October.|Waktu itu, setiap mahasiswa harus bekerja dua jam sehari di ladang kampus. Begitulah kampus menjaga biayanya tetap murah. Aturan itu berakhir tahun 1910, tapi kami masih punya kebun apel kecil, dan mahasiswa menjual sari apel tiap Oktober.
f|Now look at the clock tower. You'll notice that the clock is five minutes fast. That's no accident. Years ago, a president of the college grew tired of students arriving late, so he had it changed. Nobody has ever changed it back.|Sekarang lihat menara jamnya. Kalian akan lihat jamnya lebih cepat lima menit. Itu disengaja. Dulu, seorang rektor bosan dengan mahasiswa yang terlambat, jadi dia minta jamnya diubah. Tidak ada yang mengembalikannya.
f|Next we'll visit the library. Please leave your drinks outside, and keep your voices down, since it's exam week.|Berikutnya kita ke perpustakaan. Tolong tinggalkan minuman di luar dan pelankan suara, karena sedang pekan ujian.
? What was the oldest building first used for?
= Farming.
- Teaching.
- Storing books.
- Housing students.
! "Originally a farm building, not a classroom." Awalnya gedung itu bangunan pertanian, bukan ruang kelas.
? Why did students have to work in the past?
= To help keep the cost of school low.
- To learn how to grow apples.
- To pay for the clock tower.
- To punish them for arriving late to class.
! Kerja dua jam sehari membuat biaya kuliah tetap murah.
? Why is the clock five minutes fast?
= To make students come on time.
- Because it is very old.
- Because it was broken in 1910.
- To help visitors find it.
! Rektornya bosan dengan mahasiswa yang terlambat.
? What are the visitors asked to do next?
= Be quiet in the library.
- Buy some apple juice.
- Climb the tower.
- Take an exam.
! Mereka diminta meninggalkan minuman dan memelankan suara.
`]]);

  // ======================= SIMULASI ITP 2 =======================
  test("itp2", "TOEFL ITP, paket 2", ITP, [["pendek", `
#
f|How long does it take to get to the airport from here?|Berapa lama dari sini ke bandara?
m|At this time of day? Allow at least an hour.|Jam segini? Siapkan paling sedikit satu jam.
? What does the man imply?
= The traffic is heavy now.
- The airport is closed.
- The woman has already missed her flight.
- He will drive the woman there.
! "At this time of day" menyiratkan jam ini jalanan padat.
#
m|Did you understand the last part of the lecture?|Kamu paham bagian akhir kuliahnya?
f|I was hoping you could explain it to me.|Aku malah berharap kamu yang menjelaskan.
? What does the woman mean?
= She did not understand it either.
- She can explain it to the man.
- She was not in class.
- She hopes the lecture will end soon.
! Dia berharap dijelaskan, artinya sama-sama tidak paham.
#
f|I'm thinking about buying a used car.|Aku kepikiran beli mobil bekas.
m|Make sure someone looks under the hood first.|Pastikan ada yang memeriksa mesinnya dulu.
? What does the man advise the woman to do?
= Have the car checked before buying it.
- Buy a new car instead.
- Look for a cheaper car in the newspaper.
- Learn how to drive first.
! "Look under the hood" berarti memeriksa mesinnya.
#
m|I'm sorry, I didn't mean to wake you.|Maaf, aku tidak bermaksud membangunkanmu.
f|Don't worry. I had to get up to answer the phone anyway.|Tidak apa-apa. Aku memang harus bangun mengangkat telepon.
? What does the woman imply?
= She is not upset.
- She has not slept all night.
- She was expecting the man.
- She wants to go back to sleep.
! "Anyway" menandakan itu bukan masalah.
#
f|Has your brother found a job yet?|Kakakmu sudah dapat kerja?
m|He's still pounding the pavement.|Dia masih keliling mencari.
? What does the man say about his brother?
= He is still looking for work.
- He repairs roads.
- He enjoys running.
- He started a job yesterday.
! "Pound the pavement" berarti berkeliling mencari kerja.
#
m|The soup needs something. Maybe salt?|Supnya kurang sesuatu. Garam mungkin?
f|I'd say pepper. It's salty enough.|Menurutku merica. Asinnya sudah cukup.
? What does the woman think about the soup?
= It should have more pepper.
- It needs a lot more salt than pepper.
- It is not hot enough.
- It is perfect.
! "Salty enough" berarti garamnya sudah cukup.
#
f|Would you rather sit near the window or by the door?|Lebih suka duduk dekat jendela atau dekat pintu?
m|It makes no difference to me.|Buatku sama saja.
? What does the man mean?
= Either place is fine.
- He prefers the window.
- He wants to stand.
- The tables are different.
! "Makes no difference" berarti sama saja.
#
m|I wonder why Janet didn't say hello.|Kenapa ya Janet tidak menyapa.
f|She probably didn't recognize you with that beard.|Mungkin dia tidak mengenalimu dengan janggut itu.
? What can be inferred about the man?
= He looks different from before.
- He does not know Janet.
- He was rude to Janet the last time.
- He has just shaved.
! Janggut membuatnya tidak dikenali, jadi penampilannya berubah.
#
f|The professor extended the deadline by a week.|Profesornya memperpanjang batas waktu seminggu.
m|What a relief! I haven't even started.|Lega! Aku mulai saja belum.
? How does the man feel?
= Glad to have more time.
- Angry about the change.
- Worried about his grade.
- Sorry for the professor.
! "What a relief" berarti lega.
#
m|Can you recommend a good book for the flight?|Bisa sarankan buku bagus untuk di pesawat?
f|Once you open this one, you won't notice the hours.|Begitu kamu buka yang ini, tidak akan terasa berjam-jam.
? What does the woman imply about the book?
= It is very interesting.
- It takes hours to understand.
- It is about airplanes.
- It is too long.
! Waktu tidak terasa berarti bukunya sangat menarik.
#
f|Did you remember to lock the door?|Kamu ingat mengunci pintunya?
m|Now that you mention it, I'm not so sure.|Setelah kamu bilang, aku jadi tidak yakin.
? What will the man probably do?
= Check the door.
- Buy a new lock.
- Leave the door open.
- Call the woman later.
! Karena tidak yakin, dia mungkin memeriksanya.
#
m|You certainly picked a good day for a picnic.|Kamu pintar memilih hari untuk piknik.
f|I can't take credit for the weather.|Cuacanya bukan jasaku.
? What can be inferred about the weather?
= It is pleasant.
- It is about to rain.
- It is unusually cold.
- It has just changed.
! Pujian "a good day" berarti cuacanya bagus.
#
f|Are you still planning to run for class president?|Kamu masih berniat maju jadi ketua kelas?
m|I've had second thoughts.|Aku jadi ragu.
? What does the man mean?
= He may not run after all.
- He has already won.
- He finished in second place.
- He thought of a new plan for the class.
! "Have second thoughts" berarti ragu dan mungkin batal.
#
m|This apartment is a bit small, isn't it?|Apartemen ini agak kecil, ya?
f|At this price, what did you expect?|Dengan harga segini, kamu harap apa?
? What does the woman imply?
= The apartment is cheap.
- The apartment is too expensive.
- The man has never seen the apartment.
- The man should have come earlier.
! Dengan harga semurah itu, wajar kalau kecil.
#
f|I've been trying to lose weight, but it isn't working.|Aku mencoba menurunkan berat badan, tapi tidak berhasil.
m|Have you thought about giving up those midnight snacks?|Sudah terpikir berhenti ngemil tengah malam?
? What does the man suggest the woman do?
= Stop eating late at night.
- Join a gym.
- Go to bed earlier on weekdays.
- Cook her own meals.
! "Give up" berarti berhenti. "Midnight snacks" camilan tengah malam.
#
m|How did the soccer team do?|Bagaimana hasil tim sepak bolanya?
f|Let's just say it's a good thing you weren't there.|Pokoknya untung kamu tidak di sana.
? What does the woman imply?
= The team played badly.
- The team won easily.
- The game was canceled.
- The man is a bad player.
! Untung tidak menonton berarti mainnya buruk.
#
f|Excuse me, is this seat taken?|Permisi, kursi ini ada orangnya?
m|My friend just went to get a drink.|Temanku cuma pergi ambil minum.
? What does the man mean?
= Someone is using the seat.
- The woman may sit down.
- He would like a drink.
- The seat is broken.
! Temannya akan kembali, jadi kursinya terpakai.
#
m|I can hardly hear you. The connection is terrible.|Suaramu hampir tidak terdengar. Sambungannya jelek.
f|Hang up, and I'll call you right back.|Tutup dulu, nanti langsung kutelepon lagi.
? What are the speakers doing?
= Talking on the phone.
- Listening to the radio.
- Sitting in a noisy cafeteria.
- Hanging pictures.
! "Hang up" menutup telepon. Mereka sedang bertelepon.
#
f|I thought Bill was going to help us move the piano.|Kukira Bill mau membantu kita memindahkan piano.
m|He did, too, until he hurt his back.|Tadinya begitu, sampai punggungnya cedera.
? What does the man say about Bill?
= He can no longer help them.
- He moved the piano by himself.
- He will be back soon.
- He never promised to help.
! Punggungnya cedera, jadi batal membantu. "Back" punggung, bukan kembali.
#
m|Have you seen the price of textbooks this year?|Sudah lihat harga buku kuliah tahun ini?
f|That's why I buy mine from last year's students.|Makanya aku beli dari mahasiswa tahun lalu.
? What does the woman do to save money?
= She buys used books.
- She borrows books from the library.
- She shares books with a classmate.
- She buys books early.
! Membeli dari mahasiswa tahun lalu berarti buku bekas.
#
f|Do I need a reservation for tonight?|Saya perlu pesan tempat untuk malam ini?
m|On a Monday, you can walk right in.|Hari Senin bisa langsung masuk.
? What does the man mean?
= A reservation is not necessary.
- The restaurant is closed on Monday.
- The woman should come on foot.
- There are no tables left.
! "Walk right in" berarti langsung masuk tanpa memesan.
#
m|I've lost my notes for the whole semester!|Catatanku satu semester hilang!
f|Calm down and think. Where did you have them last?|Tenang dan ingat-ingat. Terakhir ada di mana?
? What is the woman trying to do?
= Help the man find his notes.
- Lend the man her notes.
- Teach the man how to study.
- Finish the semester quickly.
! Dia membantu mengingat tempat terakhirnya.
#
f|Our flight leaves at six, so we should be there by four.|Pesawat kita jam enam, jadi kita harus sampai jam empat.
m|Let's make it three thirty, to be on the safe side.|Setengah empat saja, biar aman.
? What does the man want to do?
= Arrive earlier than the woman suggested.
- Take a later flight.
- Sit on the other side of the plane.
- Meet the woman at six.
! "To be on the safe side" berarti untuk berjaga-jaga.
#
m|Is Kate a good tennis player?|Kate jago main tenis?
f|Is she! She's won every match this year.|Wah, banget! Dia menang di semua pertandingan tahun ini.
? What does the woman mean?
= Kate plays extremely well.
- She does not know Kate.
- Kate has stopped playing.
- She is not sure about Kate.
! "Is she!" dengan nada turun adalah penegasan kuat, bukan pertanyaan.
#
f|I could have sworn I left my keys on the table.|Aku yakin sekali menaruh kunci di meja.
m|Check your coat. That's where they were last time.|Cek mantelmu. Terakhir kali di situ.
? What can be inferred about the woman?
= She has lost her keys before.
- She left her coat on the table.
- She promised to find the keys.
- She has two sets of keys.
! "Last time" menunjukkan ini pernah terjadi.
#
m|I don't see how you can study with the television on.|Aku heran kamu bisa belajar sambil TV menyala.
f|It helps me concentrate, believe it or not.|Percaya atau tidak, itu membantuku berkonsentrasi.
? What does the woman mean?
= She studies better with the television on.
- She does not watch television.
- She will turn the television off after this program.
- She does not believe the man.
! "Believe it or not" menandai hal yang mengejutkan tetapi benar.
#
f|Your paper was good, but it was twice as long as it should have been.|Makalahmu bagus, tapi dua kali lebih panjang dari seharusnya.
m|I guess I got carried away.|Rasanya aku kebablasan.
? What does the man mean?
= He wrote more than he had planned.
- He carried the paper home.
- He did not finish the paper.
- He wants to write another one.
! "Get carried away" berarti kebablasan karena terlalu bersemangat.
#
m|There's a new student in our physics lab.|Ada mahasiswa baru di praktikum fisika kita.
f|I know. We go way back.|Aku tahu. Kami teman lama.
? What does the woman imply?
= She has known the student for a long time.
- She always sits in the back of the physics lab.
- She took physics long ago.
- She has not met the student.
! "Go way back" berarti sudah lama saling kenal.
#
f|Could you possibly drive a little slower?|Bisa tolong menyetir lebih pelan sedikit?
m|But we're already running late.|Tapi kita sudah terlambat.
? What does the man imply?
= He does not want to slow down.
- He is a careful driver.
- He is tired of driving.
- He will let the woman drive.
! Alasan "sudah terlambat" berarti dia keberatan memelankan mobil.
#
m|What did you think of the guest speaker?|Bagaimana menurutmu pembicara tamunya?
f|To be honest, I've heard it all before.|Jujur saja, semuanya sudah pernah kudengar.
? What does the woman mean?
= The speaker said nothing new.
- She has met the speaker before.
- She arrived before the speaker.
- She heard every word clearly.
! "I've heard it all before" berarti isinya tidak ada yang baru.
`], ["panjang", `
# Questions 31 through 34. Listen to a conversation between two students about a photography class.
f|How's your photography class going, Alan?|Bagaimana kelas fotografimu, Alan?
m|I love it, but the final assignment is driving me crazy. We have to take ten pictures that tell a story, without any words.|Aku suka, tapi tugas akhirnya bikin pusing. Kami harus mengambil sepuluh foto yang bercerita, tanpa kata-kata.
f|That sounds like fun. What's your story about?|Kedengarannya asyik. Ceritamu tentang apa?
m|I started with a day in the life of a street musician. He was great for two days, and then he moved to another city.|Aku mulai dengan sehari dalam hidup pemusik jalanan. Dua hari lancar, lalu dia pindah ke kota lain.
f|Oh no! What about the bakery on Second Street? The owner starts work at three in the morning. By six the whole street smells of bread.|Aduh! Bagaimana dengan toko roti di Second Street? Pemiliknya mulai kerja jam tiga pagi. Jam enam seluruh jalan sudah wangi roti.
m|That could be beautiful, with the light changing outside the window. Do you know the owner?|Itu bisa indah, dengan cahaya yang berubah di luar jendela. Kamu kenal pemiliknya?
f|She's my aunt. I'll ask her tonight, but I'm sure she'll say yes. She loves attention.|Dia bibiku. Nanti malam kutanya, tapi pasti mau. Dia suka jadi pusat perhatian.
? What must the man do for his class?
= Tell a story using only photographs.
- Write about a musician.
- Take pictures of ten different people.
- Interview the owner of a shop.
! Sepuluh foto yang bercerita, tanpa kata-kata.
? Why couldn't the man finish his first idea?
= The musician left town.
- The musician refused to be photographed.
- His camera stopped working.
- His professor rejected the idea.
! "He moved to another city." Musisi yang mau dibahas pindah ke kota lain.
? What does the woman say about the bakery?
= Work begins there very early.
- It has recently closed.
- It sells the best bread in town.
- It is next to her house.
! Pemiliknya mulai bekerja jam tiga pagi.
? How does the woman know the owner of the bakery?
= They are related.
- They were classmates.
- She used to work there.
- They met through the man.
! "She's my aunt" berarti kerabat.
# Questions 35 through 38. Listen to a conversation at a campus health center.
m|I'd like to see a doctor, please. I've had a headache for almost a week.|Saya ingin bertemu dokter. Saya sakit kepala hampir seminggu.
f|I'm sorry to hear that. Do you have a fever or a cough?|Turut prihatin. Ada demam atau batuk?
m|No, nothing like that. It usually starts in the evening, when I'm working on my computer.|Tidak. Biasanya mulai malam hari, waktu saya kerja di depan komputer.
f|How many hours a day do you spend in front of the screen?|Berapa jam sehari di depan layar?
m|Lately? Ten, maybe twelve. I'm finishing my thesis.|Belakangan ini? Sepuluh, mungkin dua belas. Saya sedang menyelesaikan skripsi.
f|It might be your eyes, then. When did you last have them tested?|Mungkin mata Anda. Kapan terakhir diperiksa?
m|I can't remember. High school, I think.|Saya lupa. SMA, kayaknya.
f|The eye clinic has an opening at two today. It's free with your student insurance. In the meantime, look away from the screen every twenty minutes.|Klinik mata ada jadwal kosong jam dua hari ini. Gratis dengan asuransi mahasiswa. Sementara itu, alihkan pandangan dari layar tiap dua puluh menit.
? What is wrong with the man?
= His head has been hurting.
- He has a high fever.
- He cannot sleep at night.
- He has a bad cough.
! Sakit kepala hampir seminggu, tanpa demam atau batuk.
? What does the woman think may be the cause?
= Too many hours at the computer.
- Stress about high school.
- Not enough food.
- A cold he caught last week.
! Sepuluh sampai dua belas jam di depan layar, jadi mungkin matanya.
? What does the woman tell the man about the eye clinic?
= He can be seen there today.
- It is only open in the evening.
- It is quite expensive.
- He needs a letter from a doctor.
! "Has an opening at two today" berarti ada jadwal kosong jam dua.
? What should the man do every twenty minutes?
= Rest his eyes.
- Drink some water.
- Take some medicine.
- Save his work.
! "Look away from the screen every twenty minutes." Mengalihkan pandangan dari layar berarti mengistirahatkan mata.
`], ["kuliah", `
# Questions 39 through 42. Listen to a talk about sleep in animals.
m|All animals seem to need some kind of sleep, but they solve the problem in very different ways.|Semua hewan tampaknya butuh tidur dalam bentuk tertentu, tapi cara mereka sangat berbeda.
m|Take dolphins. They live in water, but they breathe air. If a dolphin fell into a deep sleep the way we do, it would drown. So it rests one half of its brain at a time. The other half stays awake to control breathing and to watch for sharks.|Contohnya lumba-lumba. Mereka hidup di air, tapi bernapas dengan udara. Kalau tidur lelap seperti kita, mereka tenggelam. Jadi mereka mengistirahatkan separuh otak bergantian. Separuh lainnya tetap terjaga untuk mengatur napas dan mengawasi hiu.
m|Some birds do something similar. When ducks sleep in a row, the ones at the ends keep one eye open, while the ones in the middle close both.|Beberapa burung melakukan hal serupa. Saat bebek tidur berjajar, yang di ujung membuka satu mata, sedangkan yang di tengah menutup keduanya.
m|The amount of sleep varies, too. A brown bat sleeps about twenty hours a day, and an elephant in the wild sleeps only about two.|Lama tidurnya juga beragam. Kelelawar cokelat tidur sekitar dua puluh jam sehari, dan gajah liar hanya sekitar dua jam.
m|One explanation is food. Elephants eat plants, which contain little energy, so they must spend most of the day eating. A bat gets rich food in a few hours and saves energy by resting.|Salah satu penjelasannya makanan. Gajah makan tumbuhan yang energinya sedikit, jadi hampir seharian harus makan. Kelelawar mendapat makanan kaya energi dalam beberapa jam dan menghemat tenaga dengan beristirahat.
? What is the main topic of the talk?
= Different ways in which animals sleep.
- Why dolphins live in the sea.
- How elephants find food.
- The dangers that birds and dolphins face at night.
! Semua contohnya tentang cara dan lama tidur hewan.
? Why does a dolphin keep half of its brain awake?
= So that it can continue to breathe.
- So that it can catch fish.
- So that it can swim faster.
- So that it can talk to other dolphins.
! Lumba-lumba bernapas dengan udara. Kalau tidur lelap, ia tenggelam.
? Which ducks keep one eye open?
= The ones at the ends of the row.
- The youngest ones.
- The ones in the middle.
- The ones that have not eaten yet.
! Bebek di ujung baris berjaga.
? According to the speaker, why do elephants sleep so little?
= They need many hours to eat.
- They are afraid of lions.
- They dislike the dark.
- They walk long distances for water.
! Makanannya berenergi rendah, jadi hampir seharian harus makan.
# Questions 43 through 46. Listen to a talk about the pencil.
f|Look at the pencil in your hand. It seems simple, but it took more than two hundred years to develop.|Lihat pensil di tanganmu. Kelihatannya sederhana, tapi perlu lebih dari dua ratus tahun untuk mengembangkannya.
f|The story begins in England in the 1560s, when a storm knocked down some trees and people found a strange black material under the roots. They thought it was a kind of lead, and we still say "pencil lead" today. In fact, it was graphite, which contains no lead at all.|Ceritanya bermula di Inggris pada 1560-an, saat badai menumbangkan pohon dan orang menemukan bahan hitam aneh di bawah akarnya. Mereka mengira itu sejenis timbal, dan sampai kini kita masih bilang "pencil lead". Nyatanya itu grafit, yang sama sekali tidak mengandung timbal.
f|Local farmers used it to mark their sheep. Later, people wrapped pieces of it in string or put them between strips of wood.|Petani setempat memakainya untuk menandai domba. Belakangan, orang melilitnya dengan tali atau menjepitnya di antara bilah kayu.
f|The next step came from France in 1795. France was at war and could not buy English graphite. A man named Conté mixed powdered graphite with clay and baked it in an oven. He found that more clay made a harder pencil with a lighter line.|Langkah berikutnya datang dari Prancis tahun 1795. Prancis sedang perang dan tidak bisa membeli grafit Inggris. Seorang bernama Conté mencampur bubuk grafit dengan tanah liat lalu membakarnya. Dia menemukan bahwa makin banyak tanah liat, pensil makin keras dan garisnya makin tipis.
f|We still use his method. So when you choose a hard or a soft pencil for your next drawing, you can thank a war.|Kita masih memakai caranya. Jadi saat kamu memilih pensil keras atau lunak untuk menggambar, berterima kasihlah pada perang.
? What mistake did people make about graphite?
= They believed it was lead.
- They thought it was a tree root.
- They used it as fuel.
- They sold it to France.
! Mereka mengira grafit itu sejenis timbal ("lead").
? How was graphite first used?
= To put marks on animals.
- To draw maps.
- To build walls and houses.
- To paint pictures.
! Petani memakainya untuk menandai domba.
? Why did Conté develop a new method?
= France could not get graphite from England.
- French graphite was too soft.
- He wanted to make a pencil without using any wood.
- Artists asked him for new colors.
! Karena perang, Prancis tidak bisa membeli grafit Inggris.
? What happens when more clay is added?
= The pencil becomes harder.
- The line becomes darker.
- The pencil becomes cheaper.
- The wood breaks easily.
! Lebih banyak tanah liat berarti lebih keras dan garisnya lebih tipis.
# Questions 47 through 50. Listen to a talk in a business class.
m|Why do so many prices end in the number nine? A shirt costs nineteen dollars and ninety-nine cents, not twenty dollars. This is called charm pricing.|Kenapa banyak harga berakhiran angka sembilan? Kemeja harganya sembilan belas dolar sembilan puluh sembilan sen, bukan dua puluh dolar. Ini disebut charm pricing.
m|We read from left to right, so the first number we see has the strongest effect. Our brain remembers "nineteen" and pays little attention to the rest.|Kita membaca dari kiri ke kanan, jadi angka pertama yang kita lihat paling berpengaruh. Otak kita mengingat "sembilan belas" dan kurang memperhatikan sisanya.
m|In one well-known experiment, a company sold the same dress at three prices: thirty-four, thirty-nine, and forty-four dollars. Which one sold best? Not the cheapest. It was the one at thirty-nine.|Dalam satu percobaan terkenal, sebuah perusahaan menjual gaun yang sama dengan tiga harga: tiga puluh empat, tiga puluh sembilan, dan empat puluh empat dolar. Mana yang paling laku? Bukan yang termurah, melainkan yang tiga puluh sembilan.
m|However, expensive shops often avoid the number nine. They prefer round prices, such as two hundred dollars, because a nine makes people think of a discount, and that could hurt the image of the product.|Namun toko mahal sering menghindari angka sembilan. Mereka lebih suka harga bulat, seperti dua ratus dolar, karena angka sembilan membuat orang teringat diskon, dan itu bisa merusak citra produknya.
m|For next week, visit two different stores and write down twenty prices. We'll compare them in class.|Untuk minggu depan, kunjungi dua toko berbeda dan catat dua puluh harga. Kita bandingkan di kelas.
? What is charm pricing?
= Using prices that end in nine.
- Selling the same product everywhere.
- Lowering prices once a year.
- Hiding prices from customers.
! Harga yang berakhiran sembilan, seperti $19.99.
? Why does the first number matter most?
= People notice it more than the other numbers.
- It is printed in larger type.
- It shows customers the exact size of the discount.
- It is the easiest one to change.
! Karena membaca dari kiri, angka pertama yang paling diingat.
? What was surprising about the experiment?
= The cheapest dress was not the most popular.
- All three dresses sold equally well.
- Nobody bought the dress for thirty-nine dollars.
- Customers preferred the most expensive dress.
! Yang paling laku $39, padahal ada yang $34.
? Why do expensive shops use round prices?
= They do not want to seem cheap.
- They want to make adding easier.
- They give larger discounts.
- Their customers ask for them.
! Angka sembilan mengingatkan orang pada diskon dan bisa merusak citra.
`]]);

  // ======================= SIMULASI iBT 2026 =======================
  test("ibt1", "TOEFL iBT 2026", "47 soal, paling lama 25 menit. Susunan iBT terbaru: respons, percakapan, pengumuman, dan kuliah singkat.", [["respons", `
#
f|Is it far to the train station?|Stasiun keretanya jauh?
= Just around the corner.
- The train was late.
- Two tickets, please.
- I've never trained.
! "Around the corner" berarti dekat sekali.
#
m|I got the internship!|Aku dapat magangnya!
= Congratulations! When do you start?
- It's a big ship.
- I'm in a hurry.
- Yes, please turn it in by Friday.
! Kabar baik dibalas dengan ucapan selamat.
#
f|Whose jacket is this?|Jaket siapa ini?
= I think it's Kevin's.
- It's on the chair.
- I like the pockets.
- It's made of wool.
! "Whose" menanyakan pemilik.
#
m|How often does the shuttle run?|Seberapa sering bus antar-jemputnya lewat?
= Every fifteen minutes.
- Since last year.
- To the main gate.
- It's rather slow.
! "How often" menanyakan keseringan.
#
f|Sorry I'm late. The traffic was awful.|Maaf terlambat. Macetnya parah.
= No problem. We just started.
- I'd like some more, please, if possible.
- It's on Tuesday.
- Turn off the lights.
! Permintaan maaf dibalas "no problem".
#
m|Would you prefer tea or coffee?|Mau teh atau kopi?
= Tea, if you have it.
- Yes, I would.
- The cup is hot.
- I've had it for years.
! Pertanyaan pilihan dijawab dengan pilihannya.
#
f|Why is the gate locked?|Kenapa gerbangnya dikunci?
= They close it at nine.
- I have a key ring.
- Next to the fountain.
- Yes, it's a gate.
! "Why" menanyakan alasan: memang ditutup jam sembilan.
#
m|You've met my roommate, haven't you?|Kamu sudah pernah ketemu teman sekamarku, kan?
= Yes, at your birthday party.
- There's room for one more.
- I'll meet you there.
- The room is upstairs.
! Pertanyaan pastian "haven't you" dijawab dengan kapan bertemunya.
#
f|I'm having second thoughts about the trip.|Aku jadi ragu soal perjalanan itu.
= Why? What's bothering you?
- It takes a second.
- I thought so too.
- The trip was wonderful.
! "Second thoughts" berarti ragu. Balasannya menanyakan sebabnya.
#
m|How do you like living off campus?|Bagaimana rasanya tinggal di luar kampus?
= It's quieter, but I miss my friends.
- By bicycle, usually.
- I like it with a little sugar, please.
- About a mile from here.
! "How do you like" menanyakan pendapat.
#
f|Could you save me a seat at the lecture?|Bisa simpankan aku kursi di kuliah nanti?
= Sure. Front row or back?
- I saved the file.
- The seat costs ten dollars.
- He's a good lecturer.
! "Save me a seat" berarti menjagakan tempat duduk.
#
m|It looks like we're lost.|Kayaknya kita tersesat.
= Let me check the map.
- I lost my wallet.
- It looks great on you.
- We won the last game.
! Tersesat diatasi dengan melihat peta. "Lost" sebagai kehilangan atau kalah adalah jebakan.
#
f|Has anyone turned in a pair of glasses?|Ada yang menyerahkan kacamata temuan?
= What do they look like?
- Two glasses of water, please.
- I turned around.
- Yes, she's a pair.
! Di bagian barang hilang, petugas menanyakan ciri-cirinya.
#
m|I don't think this road goes to the beach.|Kayaknya jalan ini tidak ke pantai.
= Let's ask that man over there.
- The beach was crowded.
- I went there on Sunday with my family.
- She rode a horse.
! Kalau ragu soal jalan, bertanya pada orang.
#
f|You'll never guess who I just saw.|Kamu tidak akan menyangka aku baru lihat siapa.
= Who? Tell me!
- I guess it's five.
- I'll never do that.
- It was just a saw.
! Kalimat itu memancing rasa penasaran, jadi balasannya "Siapa?"
#
m|The article is due in an hour, and I'm only halfway through.|Artikelnya harus jadi sejam lagi, dan aku baru setengah jalan.
= Then I won't keep you.
- It's halfway to the city.
- I read it an hour ago.
- Go through that door.
! "I won't keep you" berarti aku tidak akan menahanmu, supaya dia bisa lanjut bekerja.
#
f|Do you want me to go over your essay?|Mau kuperiksa esaimu?
= If you have the time.
- I went over there.
- It's over at five.
- No, I don't have one.
! "Go over" berarti memeriksa. Jawabannya menerima dengan sopan.
`], ["panjang", `
# Listen to a conversation between two students.
f|Is the chemistry study group still meeting tonight?|Kelompok belajar kimia tetap kumpul malam ini?
m|Yes, but not in the library. All the group rooms were taken, so we're using the lounge in my dorm.|Iya, tapi bukan di perpustakaan. Semua ruang kelompok penuh, jadi kita pakai ruang santai asramaku.
f|Great, that's closer for me. Should I bring anything?|Bagus, itu lebih dekat buatku. Perlu bawa sesuatu?
m|Your notes from Monday. I was at the dentist and missed the whole class.|Catatanmu hari Senin. Aku di dokter gigi dan tidak masuk seharian.
? Why was the meeting place changed?
= No group rooms were available in the library.
- The library closes early tonight.
- The man lives too far away from the library.
- The group has become too large.
! "All the group rooms were taken" berarti sudah terpakai semua.
? Why does the man want the woman's notes?
= He was absent on Monday.
- He lost his own notes.
- He wants to check her work.
- He is preparing a test.
! Hari Senin dia ke dokter gigi.
# Listen to a conversation in a coffee shop.
m|Excuse me, I ordered a large coffee, but this is a small one.|Permisi, saya pesan kopi besar, tapi ini yang kecil.
f|Oh, I'm so sorry about that. Let me make you a new one.|Aduh, maaf sekali. Saya buatkan yang baru.
m|Thanks. Actually, I'm in a bit of a rush. Could you just pour it into a bigger cup and fill it up?|Makasih. Sebenarnya saya agak buru-buru. Bisa dituang ke gelas lebih besar lalu dipenuhi saja?
f|Of course. And here's a coupon for a free drink next time.|Tentu. Dan ini kupon minuman gratis untuk lain kali.
? What is the man's problem?
= He was given the wrong size.
- His coffee is cold.
- He was charged too much for his coffee.
- He forgot his coupon.
! Dia memesan ukuran besar, dapat yang kecil.
? What does the man ask the woman to do?
= Add more coffee to his drink.
- Give him his money back.
- Make a completely new drink.
- Bring the drink to his table.
! Dia buru-buru, jadi minta ditambah saja, bukan dibuatkan baru.
# Listen to a conversation between two coworkers at a campus bookstore.
f|Tom, can you switch shifts with me on Saturday? My sister is graduating.|Tom, bisa tukar jadwal kerja denganku hari Sabtu? Kakakku wisuda.
m|I'd love to help, but I'm working a double shift that day already.|Aku ingin bantu, tapi hari itu aku sudah kerja dua giliran.
f|Oh, right. Do you know if Nina is free?|Oh iya. Kamu tahu Nina kosong tidak?
m|She was just saying that she needs more hours. I'd call her now, before the manager prints the schedule.|Dia baru saja bilang butuh tambahan jam kerja. Telepon sekarang saja, sebelum manajer mencetak jadwalnya.
? Why does the woman want to change her shift?
= To attend a family event.
- To study for a difficult exam.
- To work more hours.
- To meet the manager.
! Kakaknya wisuda, itu acara keluarga.
? What does the man imply about Nina?
= She would probably like to work on Saturday.
- She has already left her job at the bookstore.
- She made the schedule.
- She is graduating soon.
! Nina butuh tambahan jam kerja, jadi mungkin mau.
# Listen to a conversation between neighbors.
m|Hi, I'm your new neighbor in 4B. Do you know where I can do my laundry?|Hai, saya tetangga baru di 4B. Kamu tahu di mana bisa mencuci baju?
f|There are machines in the basement, but one of them eats your money. Use the one on the left.|Ada mesin di lantai bawah tanah, tapi salah satunya suka menelan uang. Pakai yang kiri.
m|Good to know. Is it usually busy?|Untung diberi tahu. Biasanya ramai?
f|On weekends, very. I go on Tuesday nights, and I'm almost always alone.|Akhir pekan ramai sekali. Aku biasanya Selasa malam, hampir selalu sendirian.
? What does the woman say about one of the machines?
= It does not work properly.
- It is very old.
- It costs more than the other.
- It is only for people in 4B.
! "Eats your money" berarti uang masuk tetapi mesinnya tidak jalan.
? What does the woman suggest about Tuesday nights?
= The laundry room is quiet then.
- The machines are cheaper then.
- The basement is locked then.
- She is not at home then.
! Selasa malam dia hampir selalu sendirian, jadi sepi.
# Listen to a conversation between a student and a professor.
f|Professor Ortiz, I'm interested in the research trip to Peru, but I've never studied Spanish.|Profesor Ortiz, saya tertarik ikut perjalanan riset ke Peru, tapi saya belum pernah belajar bahasa Spanyol.
m|That's not a requirement. What matters more is that you can hike for several hours at a high altitude.|Itu bukan syarat. Yang lebih penting, kamu sanggup mendaki beberapa jam di dataran tinggi.
f|I run every day, so I think I'll be all right.|Saya lari tiap hari, jadi rasanya bisa.
m|Good. Then send me a short letter explaining why you want to go. I can only take six students, and I've received four letters already.|Bagus. Kirim surat pendek tentang alasanmu ingin ikut. Saya hanya bisa membawa enam mahasiswa, dan sudah ada empat surat.
? What is necessary for the trip?
= Being in good physical condition.
- Speaking Spanish well.
- Having done research in Peru before.
- Paying a fee in advance.
! Syaratnya sanggup mendaki berjam-jam di dataran tinggi.
? What should the woman do next?
= Write a letter to the professor.
- Begin a running program.
- Sign up for a language class.
- Wait until there is more space.
! "Send me a short letter explaining why you want to go." Dia diminta menulis surat pendek berisi alasan ingin ikut.
`], ["umum", `
# Listen to an announcement in a writing class.
m|I've read your first essays, and overall I'm pleased. Most of you have interesting ideas, but many of the introductions are too long.|Saya sudah membaca esai pertama kalian, dan secara umum saya puas. Kebanyakan idenya menarik, tapi banyak pendahuluannya terlalu panjang.
m|So on Wednesday, bring two printed copies of your first paragraph only. You'll trade with a partner and try to cut it in half.|Jadi hari Rabu, bawa dua salinan cetak paragraf pertama saja. Kalian bertukar dengan pasangan dan mencoba memangkasnya jadi separuh.
? What does the speaker say about the essays?
= Their introductions need to be shorter.
- Their topics are not interesting.
- They were handed in late.
- They have too many spelling mistakes.
! "Many of the introductions are too long." Banyak bagian pembukanya terlalu panjang, jadi perlu dipendekkan.
? What will students do on Wednesday?
= Work in pairs to improve a paragraph.
- Write a completely new essay in class.
- Listen to a guest speaker.
- Receive their final grades.
! Bertukar dengan pasangan lalu memangkas paragrafnya.
# Listen to an announcement in a dormitory.
f|Hello, residents. The water will be turned off tomorrow from nine in the morning until noon, because workers are replacing a pipe on the second floor.|Halo, para penghuni. Air akan dimatikan besok jam sembilan pagi sampai tengah hari, karena pekerja mengganti pipa di lantai dua.
f|If you need water during that time, you can use the bathrooms in the building next door. Please don't leave any taps open, or your room may be flooded when the water comes back on.|Kalau butuh air selama itu, silakan pakai kamar mandi di gedung sebelah. Jangan biarkan keran terbuka, atau kamarmu bisa banjir saat airnya menyala lagi.
? Why will the water be turned off?
= A pipe has to be replaced.
- A room was flooded.
- The bathrooms are being cleaned.
- The building is closing.
! "Workers are replacing a pipe." Pekerja sedang mengganti pipa, jadi airnya dimatikan.
? What are residents told to do?
= Make sure that their taps are closed.
- Stay in their rooms until the work is done.
- Report leaks to the workers.
- Collect water tonight.
! Keran yang terbuka bisa membuat kamar banjir.
# Listen to an announcement at a museum.
m|Good afternoon, visitors. The free guided tour of the dinosaur hall begins in ten minutes at the main staircase.|Selamat siang, para pengunjung. Tur berpemandu gratis di aula dinosaurus mulai sepuluh menit lagi di tangga utama.
m|The tour lasts about forty minutes. Photographs are welcome, but please turn off your flash, since bright light can damage the older bones.|Turnya sekitar empat puluh menit. Boleh memotret, tapi tolong matikan lampu kilat, karena cahaya terang bisa merusak tulang yang tua.
? Where does the tour start?
= At the main staircase.
- In the dinosaur hall.
- At the ticket office.
- Outside the museum.
! Turnya tentang aula dinosaurus, tetapi mulainya di tangga utama.
? What are visitors asked not to do?
= Use a camera flash.
- Take any photographs.
- Touch the staircase.
- Leave the tour early.
! Memotret boleh, lampu kilatnya yang tidak.
# Listen to an announcement from a student club.
f|Hi, everyone. The cooking club is looking for new members, and no, you don't have to know how to cook!|Hai semuanya. Klub memasak mencari anggota baru, dan tidak, kalian tidak harus bisa masak!
f|We meet every other Thursday at six in the kitchen of the community center. This month we're learning dishes from Thailand.|Kami kumpul dua minggu sekali hari Kamis jam enam di dapur pusat komunitas. Bulan ini kami belajar masakan Thailand.
f|The first class is free. After that, it's five dollars each time to cover the ingredients.|Kelas pertama gratis. Setelah itu lima dolar tiap pertemuan untuk bahan-bahannya.
? Who is the announcement for?
= People who want to learn to cook.
- Professional cooks.
- Students from Thailand.
- Workers at the community center.
! Tidak harus bisa masak, jadi untuk siapa saja yang mau belajar.
? How often does the club meet?
= Once every two weeks.
- Every Thursday.
- Once a month.
- Twice a week in summer.
! "Every other Thursday" berarti Kamis selang-seling, dua minggu sekali.
`], ["kuliah", `
# Listen to part of a talk in a marine biology class.
f|Coral reefs cover less than one percent of the ocean floor, yet about a quarter of all sea animals depend on them. So what exactly is a coral?|Terumbu karang menutupi kurang dari satu persen dasar laut, tapi sekitar seperempat hewan laut bergantung padanya. Jadi apa sebenarnya karang itu?
f|Many people think it's a plant or a rock. In fact, it's an animal, or rather, thousands of tiny animals living together. Each one builds a hard cup of limestone around itself. When it dies, the cup remains, and a new coral grows on top. That's how a reef gets bigger, only about one centimeter a year.|Banyak orang mengira itu tumbuhan atau batu. Nyatanya itu hewan, atau tepatnya ribuan hewan kecil yang hidup bersama. Masing-masing membangun cangkang kapur yang keras di sekelilingnya. Saat mati, cangkangnya tertinggal, dan karang baru tumbuh di atasnya. Begitulah terumbu membesar, hanya sekitar satu sentimeter setahun.
f|Now, where does the color come from? Not from the coral itself. Tiny plants called algae live inside it. They get a safe home, and in return they give the coral most of its food.|Lalu dari mana warnanya? Bukan dari karangnya. Tumbuhan sangat kecil bernama alga hidup di dalamnya. Mereka mendapat rumah yang aman, dan sebagai balasannya memberi karang sebagian besar makanannya.
f|When the water becomes too warm, however, the coral pushes the algae out and turns white. This is known as bleaching. A bleached coral isn't dead yet, but it is starving. If the water cools down within a few weeks, the algae may return.|Namun saat air terlalu hangat, karang mendorong alganya keluar dan menjadi putih. Ini disebut pemutihan. Karang yang memutih belum mati, tapi kelaparan. Kalau airnya mendingin dalam beberapa minggu, alganya bisa kembali.
? What does the speaker say about coral?
= It is made up of small animals.
- It is a type of plant.
- It covers most of the ocean floor.
- It grows very quickly.
! "In fact, it's an animal... thousands of tiny animals living together." Karang itu hewan, yaitu ribuan hewan kecil yang hidup bersama.
? How does a coral reef become larger?
= New corals grow on top of old ones.
- Pieces of rock are carried by the water.
- Algae turn into stone.
- Fish bring limestone to the reef.
! Cangkang yang tertinggal menjadi dasar bagi karang baru.
? What do the algae give the coral?
= Food.
- Protection from fish.
- Cooler water.
- A hard surface.
! Alga memberi hampir semua makanan karang.
? What can be inferred about a bleached coral?
= It can still recover.
- It has died.
- It is no longer hungry.
- It lives in cold water.
! Belum mati, dan alganya bisa kembali kalau air cepat mendingin.
# Listen to part of a talk in an economics class.
m|In 1930, the economist John Maynard Keynes made a famous prediction. He believed that by now we would all be working just fifteen hours a week.|Tahun 1930, ekonom John Maynard Keynes membuat ramalan terkenal. Dia yakin sekarang kita semua hanya bekerja lima belas jam seminggu.
m|His reasoning was simple. Machines would become better, each worker would produce more, and people would choose to have more free time.|Alasannya sederhana. Mesin makin baik, tiap pekerja menghasilkan lebih banyak, dan orang akan memilih punya lebih banyak waktu luang.
m|He was right about the first two points. A worker today produces many times more than a worker in his day. But he was wrong about the third. So where did all that free time go?|Dia benar soal dua hal pertama. Pekerja sekarang menghasilkan berkali lipat dibanding zamannya. Tapi dia salah soal yang ketiga. Jadi ke mana waktu luang itu?
m|One answer is that our needs grew. In 1930, few families owned a car, and nobody had a mobile phone. As we became richer, we wanted more, and we worked to pay for it.|Salah satu jawabannya, kebutuhan kita bertambah. Tahun 1930, sedikit keluarga punya mobil, dan tidak ada yang punya ponsel. Makin kaya, kita makin banyak mau, dan kita bekerja untuk membayarnya.
m|Another answer is that work isn't only about money. For many people, a job brings friends, respect, and a reason to get up in the morning. Keynes, it seems, understood machines better than he understood people.|Jawaban lain, bekerja bukan cuma soal uang. Bagi banyak orang, pekerjaan memberi teman, rasa hormat, dan alasan bangun pagi. Tampaknya Keynes lebih memahami mesin daripada manusia.
? What did Keynes predict?
= People would work far fewer hours.
- Machines would replace all workers.
- Families would own several cars.
- Workers would produce less.
! Ramalannya: hanya lima belas jam kerja seminggu.
? Which part of his prediction came true?
= Workers became much more productive.
- People chose to have more free time.
- Prices stayed the same.
- Jobs became more enjoyable.
! Dua hal pertama benar: mesin membaik dan pekerja menghasilkan lebih banyak.
? Why does the speaker mention cars and mobile phones?
= To show that people began to want more things.
- To give examples of dangerous machines.
- To explain how factories changed.
- To argue that life was simpler and better in 1930.
! Contoh barang yang dulu tidak dibutuhkan, sekarang dibeli dari hasil kerja.
? What does the speaker imply at the end of the talk?
= Keynes did not consider why people value work.
- Keynes did not know very much about modern machines.
- People should follow Keynes's advice.
- Most people dislike their jobs.
! "Understood machines better than he understood people" berarti dia kurang memperhitungkan sisi manusianya.
# Listen to part of a talk in a music history class.
f|Every orchestra tunes to one note, the A above middle C. Today that note is set at 440 vibrations per second. But this standard is surprisingly recent.|Setiap orkestra menyetem ke satu nada, yaitu A di atas C tengah. Kini nada itu ditetapkan 440 getaran per detik. Tapi standar ini ternyata masih baru.
f|In the eighteenth century, every city had its own idea of A. An organ in one German town might be tuned much higher than an organ just fifty kilometers away. Traveling singers had a terrible time, because the same song could suddenly become too high for them.|Pada abad kedelapan belas, tiap kota punya nada A sendiri. Organ di satu kota Jerman bisa jauh lebih tinggi daripada organ yang hanya berjarak lima puluh kilometer. Penyanyi keliling sangat kerepotan, karena lagu yang sama bisa mendadak terlalu tinggi.
f|Then, in the nineteenth century, orchestras started to raise the pitch little by little. Higher notes sounded brighter, and every orchestra wanted to sound more brilliant than the next. Singers complained that their voices were being damaged.|Lalu pada abad kesembilan belas, orkestra mulai menaikkan nadanya sedikit demi sedikit. Nada yang lebih tinggi terdengar lebih cerah, dan tiap orkestra ingin terdengar lebih gemilang dari yang lain. Para penyanyi mengeluh suara mereka rusak.
f|Finally, in 1939, an international meeting in London agreed on 440. Even so, not everyone follows it. Some European orchestras still play slightly higher, and groups that perform old music often play much lower.|Akhirnya, tahun 1939, pertemuan internasional di London menyepakati 440. Meski begitu, tidak semua mengikutinya. Beberapa orkestra Eropa masih main sedikit lebih tinggi, dan kelompok yang memainkan musik lama sering jauh lebih rendah.
? What is the talk mainly about?
= How a musical standard was established.
- How to tune an organ.
- Why most orchestras work with famous singers.
- The life of a German musician.
! Ceritanya dari tiap kota berbeda sampai disepakati 440.
? What problem did singers have in the eighteenth century?
= The pitch was different from place to place.
- The songs were written in German.
- The organs were too loud.
- They were not paid for the time they spent traveling.
! Lagu yang sama bisa jadi terlalu tinggi di kota lain.
? Why did orchestras raise their pitch in the nineteenth century?
= They wanted a brighter sound.
- Singers asked them to do so.
- Their instruments were getting older.
- A new law required it.
! "Higher notes sounded brighter." Penyanyi justru mengeluh.
? What is true about the 1939 agreement?
= Some orchestras do not follow it.
- It was canceled after a few years.
- It lowered the pitch of old music.
- It was made in Germany.
! "Not everyone follows it": sebagian lebih tinggi, sebagian lebih rendah.
`]]);

  return { parts, tests };
})();

if (typeof module !== "undefined") module.exports = TOEFL;
