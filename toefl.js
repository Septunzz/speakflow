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
! "I don't own a car, and most of the cheap places are far."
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
! "Everything before the year 2000 was moved to storage."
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
! "I'd like to graduate a semester early."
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
! "I'll offer free coffee."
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
! "Bring me a copy of your letter tomorrow."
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
! "Collect them at the main desk after this meeting."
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
! "I'll send you a message by six in the morning."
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
! "Only the first floor will be open after midnight."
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
! "The longer she shakes, the farther away the food is."
? What does the speaker say about von Frisch's discovery?
= People doubted it in the beginning.
- It was made by accident.
- It was proved wrong in 1973.
- It took only one year to complete the work.
! "At first, many people refused to believe..."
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
! "Tudor lost a great deal of money."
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
! "It switches quickly from one to the other."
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
! "They are stretched before they are fixed to the ground."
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
! "Originally a farm building, not a classroom."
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
! "He moved to another city."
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
! "Look away from the screen every twenty minutes."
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
! "Send me a short letter explaining why you want to go."
`], ["umum", `
# Listen to an announcement in a writing class.
m|I've read your first essays, and overall I'm pleased. Most of you have interesting ideas, but many of the introductions are too long.|Saya sudah membaca esai pertama kalian, dan secara umum saya puas. Kebanyakan idenya menarik, tapi banyak pendahuluannya terlalu panjang.
m|So on Wednesday, bring two printed copies of your first paragraph only. You'll trade with a partner and try to cut it in half.|Jadi hari Rabu, bawa dua salinan cetak paragraf pertama saja. Kalian bertukar dengan pasangan dan mencoba memangkasnya jadi separuh.
? What does the speaker say about the essays?
= Their introductions need to be shorter.
- Their topics are not interesting.
- They were handed in late.
- They have too many spelling mistakes.
! "Many of the introductions are too long."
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
! "Workers are replacing a pipe."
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
! "In fact, it's an animal... thousands of tiny animals living together."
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
