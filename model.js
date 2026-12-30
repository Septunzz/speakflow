/* Model soal Part A TOEFL ITP. Ditulis sendiri untuk SpeakFlow, bukan soal resmi ETS. Tiga model pertama menjadi 15 soal harian.
   Format:  m|Inggris|Indonesia        dua atau tiga baris percakapan, m = laki-laki, f = perempuan
            ?pertanyaan                 wm, mm = What does the woman atau man mean?  wi, mi = imply?
            =jawaban benar              lalu tiga -pengecoh
            ~kata=arti;kata=arti        kunci soalnya. sinonim: kata di rekaman = kata di jawaban. bunyi: kata di rekaman = kata mirip di pengecoh. Lainnya: ungkapan = artinya
            !pembahasan
   Antarsoal dipisah satu baris kosong, dan setiap 10 soal menjadi satu latihan. Aturannya dijaga uji/uji-inti.js. */
(() => {
  "use strict";
  const T = typeof module !== "undefined" ? require("./toefl.js") : TOEFL;
  const ASK = { wm: "What does the woman mean?", mm: "What does the man mean?", wi: "What does the woman imply?", mi: "What does the man imply?" };
  const model = (id, title, about, text) => {
    const sets = [];
    text.trim().split(/\n\s*\n/).forEach((block, i) => {
      if (i % 10 === 0) sets.push({ id: `${id}${sets.length + 1}`, groups: [] });
      const set = sets[sets.length - 1], g = { id: `${set.id}.${i % 10}`, kind: id, intro: "", lines: [], qs: [] };
      const q = { id: `${g.id}.0`, q: "", right: "", wrong: [], why: "", pairs: [] };
      block.split("\n").forEach((l) => {
        const c = l[0], rest = l.slice(1).trim();
        if (/^[mf]\|/.test(l)) { const [voice, en, id] = l.split("|"); g.lines.push({ voice, en, id }); }
        else if (c === "?") q.q = ASK[rest] || rest;
        else if (c === "=") q.right = rest;
        else if (c === "-") q.wrong.push(rest);
        else if (c === "~") q.pairs = rest.split(";").map((p) => { const k = p.indexOf("="); return [p.slice(0, k), p.slice(k + 1)]; });
        else if (c === "!") q.why = rest;
      });
      g.qs.push(q);
      set.groups.push(g);
    });
    T.parts.push({ id, title, about, model: true, sets });
  };

  model("sinonim", "Sinonim", "Jawaban yang benar memakai kata lain untuk arti yang sama. Pilihan yang mengulang kata dari rekaman biasanya jebakan.", `
m|Did you watch the documentary last night?|Semalam nonton film dokumenternya?
f|I was too exhausted. I went straight to bed.|Aku terlalu capek. Aku langsung tidur.
?wm
=She was very tired.
-She watched it in bed.
-She had to study last night.
-She thought it was too long.
~exhausted=very tired
!Kata "bed" dan "last night" diulang di pilihan lain supaya terdengar benar.

f|Where did you get that jacket?|Jaket itu dapat dari mana?
m|I purchased it at the student store on Monday.|Aku membelinya di toko mahasiswa hari Senin.
?mm
=He bought it in a shop on campus.
-He works at the student store.
-He is returning it on Monday.
-He got it from another student.
~purchased=bought
!Toko mahasiswa ada di kampus, dan "purchased" berarti membeli.

m|What time does the orientation commence?|Jam berapa orientasinya dimulai?
f|At nine, but you should arrive a little early.|Jam sembilan, tapi sebaiknya datang agak awal.
?What does the man want to know?
=When the orientation starts
-Where the orientation is held
-Why he should arrive early
-How long the orientation will last
~commence=start
!Yang ditanyakan jam mulainya. "Arrive early" hanya saran tambahan dari perempuan itu.

f|Is the new roommate working out?|Teman sekamar yang baru cocok?
m|He's friendly, but he's frequently late with the rent.|Orangnya ramah, tapi dia sering telat bayar sewa.
?What does the man say about his roommate?
=He is often slow to pay his share.
-He comes home late at night.
-He is not very friendly.
-He wants to rent another room.
~frequently=often
!Yang telat adalah uang sewanya, bukan jam pulangnya.

m|I heard Paula isn't at the bakery anymore.|Kudengar Paula sudah tidak di toko roti lagi.
f|That's right. She quit last week.|Benar. Dia keluar minggu lalu.
?What does the woman say about Paula?
=She decided to leave her job.
-She was ill last week.
-She is late for work today.
-She opened her own bakery.
~quit=leave her job
!"Quit" berarti berhenti bekerja atas kemauan sendiri.

f|These boxes are heavier than I expected.|Kotak-kotak ini lebih berat dari dugaanku.
m|Would you like me to assist you?|Mau aku bantu?
?What does the man offer to do?
=Help the woman
-Weigh the boxes
-Find some lighter boxes
-Look for an assistant
~assist=help
!"Assistant" mirip dengan "assist", tetapi laki-laki itu menawarkan dirinya sendiri.

m|How was your trip to the canyon?|Bagaimana perjalananmu ke ngarai?
f|Amazing. I had no idea it was so enormous.|Luar biasa. Aku tidak menyangka tempatnya sebesar itu.
?What does the woman say about the canyon?
=It was very large and impressive.
-It was hard to reach.
-She had no idea where it was.
-It was colder than she expected.
~enormous=very large
!"I had no idea" berarti dia tidak menyangka ngarainya sebesar itu.

f|Is Marcus going to give the speech?|Marcus jadi menyampaikan pidatonya?
m|He's reluctant, but I think he'll agree in the end.|Dia enggan, tapi kurasa akhirnya dia mau.
?What does the man say about Marcus?
=He does not really want to speak.
-He has already given the speech.
-He disagrees with the speaker.
-He is writing the end of the speech.
~reluctant=not really want
!"Reluctant" berarti enggan. Dia belum menolak dan belum berpidato.

m|Are we still having the review session this afternoon?|Sore ini kita tetap ada kelas tinjauan?
f|It's been postponed until Friday.|Kelasnya diundur sampai Jumat.
?wm
=The session will be held later.
-The session has already ended.
-She will review the notes on Friday.
-The session was canceled for good.
~postponed=held later
!Diundur tidak sama dengan dibatalkan. Kelasnya tetap ada, hanya lebih lambat.

f|My printer has stopped working again.|Printerku mati lagi.
m|My cousin repairs machines like that. I'll give you her number.|Sepupuku memperbaiki mesin seperti itu. Nanti kuberi nomornya.
?What does the man's cousin do?
=She fixes machines.
-She sells printers.
-She prints phone books.
-She teaches mechanics.
~repairs=fixes
!"Printer" dan "number" dipakai lagi di pilihan lain, tetapi pekerjaannya memperbaiki mesin.

m|I followed the map, but I ended up at the stadium.|Aku ikut peta, tapi malah sampai di stadion.
f|The directions on that map are incorrect.|Petunjuk di peta itu keliru.
?What does the woman say about the map?
=It gives the wrong information.
-It is hard to fold.
-It does not show the stadium.
-It is not hers.
~incorrect=wrong
!"Incorrect" berarti salah. Stadionnya tetap ada di peta itu.

f|Who was the actor in that movie?|Siapa aktor di film itu?
m|I can picture his face, but I can't recall his name.|Wajahnya terbayang, tapi aku tidak ingat namanya.
?mm
=He does not remember who the actor was.
-He has a picture of the actor.
-He called the actor by the wrong name.
-He has never seen the movie.
~recall=remember
!"Picture his face" berarti membayangkan wajahnya, bukan punya fotonya.

m|Did the librarian locate the journal for you?|Petugas perpustakaannya berhasil menemukan jurnalnya?
f|Yes, it was on the wrong shelf.|Ya, ternyata ada di rak yang salah.
?wm
=The journal has already been found.
-The journal was checked out.
-The librarian bought a new shelf.
-The library is in a different location.
~locate=found
!"Locate" berarti menemukan. "Location" di pilihan lain hanya mirip bentuknya.

f|What do I need for the biology lab?|Apa yang kubutuhkan untuk praktikum biologi?
m|Only goggles are required. The rest is provided.|Hanya kacamata pelindung yang wajib. Sisanya disediakan.
?What must the woman bring to the lab?
=Something to protect her eyes
-Her own biology book
-A completed form
-All of the lab equipment
~goggles=protect her eyes
!"The rest is provided" berarti alat lain sudah disiapkan.

m|Could I talk with you about my schedule, Dr. Hart?|Boleh saya bicara soal jadwal saya, Dr. Hart?
f|Certainly, as long as it's brief. I have a class at two.|Tentu, asal singkat. Saya ada kelas jam dua.
?wi
=She has only a short time to talk.
-She wants to see the man after class.
-She will change the man's schedule.
-She teaches two classes today.
~brief=short
!"At two" adalah jam kelasnya, bukan jumlah kelasnya.

f|How did your father react when you dented his car?|Ayahmu bagaimana waktu kamu bikin mobilnya penyok?
m|He was furious at first, but he's all right now.|Awalnya dia marah besar, tapi sekarang sudah biasa.
?What does the man say about his father?
=He was very angry about the car.
-He was hurt in the accident.
-He bought another car.
-He was the first to notice the dent.
~furious=very angry
!"All right now" berarti marahnya sudah reda, bukan sembuh dari cedera.

m|What did Professor Lane think of your proposal?|Apa kata Profesor Lane soal proposalmu?
f|She was delighted with it.|Beliau senang sekali.
?What does the woman say about the professor?
=She was very pleased.
-She was slow to answer.
-She asked for more details.
-She gave the proposal to someone else.
~delighted=very pleased
!"Delighted" berarti sangat senang. Bunyinya sedikit mirip "delayed", hati-hati.

f|Can I borrow your calculator for a minute?|Boleh pinjam kalkulatormu sebentar?
m|I would lend it to you, but I've misplaced it.|Mau kupinjamkan, tapi aku lupa menaruhnya di mana.
?mm
=He does not know where his calculator is.
-He needs his calculator right now.
-He lent his calculator to a friend.
-He put new batteries in his calculator.
~misplaced=does not know where
!"Misplaced" berarti salah taruh sehingga tidak ketemu.

m|Is anyone living in the apartment upstairs?|Apartemen di atas ada yang menempati?
f|It's been vacant since the summer.|Sudah kosong sejak musim panas.
?What does the woman say about the apartment?
=There are no tenants at the moment.
-It is rented only in the summer.
-Her family is on vacation there.
-It is too warm in the summer.
~vacant=no tenants
!"Vacant" berarti kosong. Jangan tertukar dengan "vacation".

f|When does the next train to Boston depart?|Kapan kereta berikutnya ke Boston berangkat?
m|In ten minutes, from platform six.|Sepuluh menit lagi, dari peron enam.
?What does the woman want to know?
=What time the train leaves
-Which platform to go to
-How far it is to Boston
-How long the trip takes
~depart=leaves
!Yang ditanyakan waktunya. Nomor peron hanya informasi tambahan.

m|You've been coughing all week.|Kamu batuk terus seminggu ini.
f|I know. I'm seeing a physician this afternoon.|Iya. Sore ini aku ke dokter.
?What will the woman do this afternoon?
=Visit a doctor's office
-Take a physics class
-Buy some cough medicine
-Stay home and rest
~physician=doctor
!"Physician" adalah dokter, bukan ahli fisika.

f|Why wasn't Todd at practice?|Kenapa Todd tidak ikut latihan?
m|His coach said he was ill.|Kata pelatihnya dia sakit.
?What does the man say about Todd?
=He was sick.
-He was late.
-He was arguing with his coach.
-He will practice by himself.
~ill=sick
!"Ill" berarti sakit. Pelatihnya hanya yang memberi kabar.

m|Who paid for the new wing of the museum?|Siapa yang membiayai sayap baru museum itu?
f|A wealthy alumnus. He wants to stay anonymous.|Seorang alumnus kaya. Dia tidak mau disebut namanya.
?What does the woman say about the person who paid?
=He has a great deal of money.
-He is an artist.
-He works at the museum.
-He wants the wing named after him.
~wealthy=a great deal of money
!"Anonymous" berarti tanpa nama, jadi dia tidak mau namanya dipakai.

f|How was the guest lecture?|Bagaimana kuliah tamunya?
m|Surprisingly humorous for a talk about taxes.|Ternyata kocak, padahal soal pajak.
?What does the man say about the lecture?
=It was funnier than he expected.
-It was hard to follow.
-It surprised the professor.
-It was not about taxes.
~humorous=funnier
!Topiknya memang pajak, tetapi cara menyampaikannya lucu.

m|Would you recommend the hotel you stayed at?|Hotel tempatmu menginap itu bagus?
f|Yes. It was affordable, and the staff was kind.|Ya. Harganya terjangkau, dan pegawainya baik.
?What does the woman say about the hotel?
=It was not expensive.
-It was full of tourists.
-She could not afford to stay there.
-She knows someone on the staff.
~affordable=not expensive
!"Affordable" berarti terjangkau, kebalikan dari "could not afford".

f|How much are the snacks at the reception?|Camilan di acara penyambutan itu harganya berapa?
m|They're complimentary for new students.|Untuk mahasiswa baru cuma-cuma.
?What does the man say about the snacks?
=They are given away for free.
-They taste very good.
-They were made by new students.
-They are sold at the reception.
~complimentary=free
!"Complimentary" berarti gratis, bukan pujian.

m|Shall we eat at the cafeteria?|Kita makan di kantin saja?
f|At noon? It'll be packed.|Siang bolong begini? Pasti penuh sesak.
?wi
=The cafeteria will be very crowded.
-She brought her own lunch.
-She has to pack her things.
-The cafeteria closes at noon.
~packed=very crowded
!"Packed" di sini berarti penuh orang, bukan mengemas barang.

f|Do you ever go to the campus theater?|Kamu pernah ke teater kampus?
m|I seldom have time for plays these days.|Belakangan ini aku jarang ada waktu untuk nonton drama.
?mm
=He does not often see plays.
-He acts in plays at the theater.
-He goes to the theater every day.
-He prefers the theater to sports.
~seldom=not often
!"Seldom" berarti jarang, jadi maknanya negatif walau tidak ada kata "not".

m|Why did you stop taking those allergy pills?|Kenapa kamu berhenti minum pil alergi itu?
f|They made me drowsy in class.|Bikin aku mengantuk di kelas.
?What was wrong with the pills?
=They made the woman sleepy.
-They were too expensive.
-They made her allergies worse.
-They were difficult to swallow.
~drowsy=sleepy
!"Drowsy" berarti mengantuk.

f|Do you want to wait for the others before we order?|Mau menunggu yang lain dulu sebelum pesan?
m|I'd rather not. I'm starving.|Jangan deh. Aku lapar sekali.
?mi
=He is very hungry right now.
-He has already eaten.
-He does not want to order anything.
-He would like to wait a while.
~starving=very hungry
!"I'd rather not" berarti dia tidak mau menunggu, karena sangat lapar.

m|I checked your figures twice.|Angka-angkamu sudah kuperiksa dua kali.
f|And? Are they accurate?|Lalu? Sudah tepat?
?What does the woman want to know?
=If her numbers are correct
-If the man will check again
-If the figures are hers
-If she needs two copies
~accurate=correct
!"Figures" berarti angka, dan "accurate" berarti tepat.

f|This jar won't open.|Toples ini tidak bisa dibuka.
m|Let me have a try.|Sini, biar aku coba.
?What will the man probably do?
=Attempt to get the lid off
-Throw the jar away
-Buy a new jar
-Open the door for the woman
~have a try=Attempt
!"Attempt" adalah kata lain untuk mencoba.

m|I don't understand how this software works.|Aku tidak paham cara kerja program ini.
f|Professor Diaz will demonstrate it tomorrow.|Profesor Diaz akan memperagakannya besok.
?What does the woman say about the professor?
=He will show how to use the software.
-He wrote the software himself.
-He does not understand the software.
-He will work on something else tomorrow.
~demonstrate=show
!"Demonstrate" berarti menunjukkan cara memakainya.

f|What happened to all those old magazines?|Majalah-majalah lama itu ke mana?
m|I discarded them when I cleaned the office.|Kubuang waktu aku membersihkan kantor.
?What did the man do with the magazines?
=He got rid of all of them.
-He gave them to the library.
-He read them in his office.
-He put them in order.
~discarded=got rid of
!"Discarded" berarti membuang.

m|Did you finish the novel for English class?|Novel untuk kelas Bahasa Inggris sudah selesai?
f|I gave up. It was awfully dull.|Aku menyerah. Membosankan sekali.
?wm
=She found the book boring.
-She gave the book to a classmate.
-She finished the book quickly.
-She could not find the book.
~dull=boring
!"Gave up" berarti menyerah, tidak ada hubungannya dengan memberikan buku.

f|Do I really need a reservation?|Apa aku benar-benar perlu pesan tempat?
m|On weekends it's essential.|Kalau akhir pekan, wajib.
?mm
=The woman has to have one.
-The place is closed on weekends.
-The weekend is the best time to go.
-Reservations are not accepted on weekends.
~essential=has to have
!"Essential" berarti sangat perlu.

m|What are they building behind the gym?|Mereka membangun apa di belakang gedung olahraga?
f|Nothing new. They're expanding the parking lot.|Bukan yang baru. Tempat parkirnya diperluas.
?What does the woman say about the parking lot?
=It is being made larger.
-It is being moved to a new place.
-It will be closed soon.
-It is too expensive.
~expanding=made larger
!"Expanding" berarti memperluas. Jangan tertukar dengan "expensive".

f|Can we bring coffee into the computer lab?|Boleh bawa kopi ke lab komputer?
m|No, food and drinks are prohibited.|Tidak, makanan dan minuman dilarang.
?mm
=The woman may not drink in the lab.
-The coffee in the lab is not good.
-The lab provides food and drinks.
-The woman should drink less coffee.
~prohibited=may not
!"Prohibited" berarti dilarang.

m|Are visitors permitted in the greenhouse?|Pengunjung boleh masuk rumah kaca?
f|Only on the first Sunday of the month.|Hanya hari Minggu pertama tiap bulan.
?wm
=It is open to the public once a month.
-Visitors must pay on Sundays.
-The greenhouse is open every Sunday.
-A permit takes a month to get.
~permitted=open to the public
!Hanya Minggu pertama, jadi sebulan sekali, bukan setiap Minggu.

f|Your laptop looks just like mine.|Laptopmu persis punyaku.
m|They're identical. Even the scratches!|Kembar. Sampai goresannya juga!
?What does the man say about the laptops?
=They are exactly the same.
-They have different scratches.
-His is older than hers.
-They were bought at different times.
~identical=exactly the same
!"Identical" berarti sama persis.

m|When do you need this form back?|Formulir ini kapan harus kembali?
f|Immediately, if possible.|Segera, kalau bisa.
?What does the woman want the man to do?
=Return the form right away
-Fill out a different form
-Explain the form to her
-Keep the form as long as possible
~Immediately=right away
!"Possible" muncul lagi di pilihan lain, tetapi artinya jadi kebalikan.

f|I saw the ambulance outside the rink. What happened?|Aku lihat ambulans di luar arena. Ada apa?
m|A skater was injured during practice.|Ada pemain sepatu es yang cedera waktu latihan.
?mm
=Someone got hurt on the ice.
-Someone lost her skates.
-The rink was closed for repairs.
-Practice had to be moved.
~injured=got hurt
!"Injured" berarti terluka.

m|Do you think Elena will solve the puzzle?|Menurutmu Elena bisa memecahkan teka-tekinya?
f|If anyone can, she can. She's brilliant.|Kalau ada yang bisa, dialah orangnya. Dia cerdas sekali.
?What does the woman say about Elena?
=She is a very smart person.
-She has already solved the puzzle.
-She needs someone to help her.
-She is wearing bright colors.
~brilliant=very smart
!"Brilliant" di sini tentang kecerdasan, bukan warna yang terang.

f|How is the volunteer program going?|Program relawannya lancar?
m|We have money, but we lack drivers.|Uangnya ada, tapi kami kekurangan sopir.
?What is the problem with the program?
=It does not have enough drivers.
-It is running out of money.
-Its drivers are not careful.
-It pays its drivers too much.
~lack=does not have enough
!"Lack" berarti kekurangan. Uangnya justru ada.

m|I might skip the safety training.|Mungkin aku tidak ikut pelatihan keselamatan.
f|You can't. Attendance is mandatory.|Tidak bisa. Kehadirannya wajib.
?wm
=The man is required to go.
-The training has been canceled.
-The man is too late to sign up.
-Few people will attend the training.
~mandatory=required
!"Mandatory" berarti wajib.

f|You look worried.|Kamu kelihatan cemas.
m|I'm anxious about the interview tomorrow.|Aku deg-degan soal wawancara besok.
?mm
=He feels nervous about it.
-He forgot about the interview.
-He is looking for his notes.
-He wants to change the date.
~anxious=nervous
!"Anxious about" berarti cemas atau gugup.

m|How are the reviews of the new play?|Ulasan drama barunya bagaimana?
f|Outstanding, all of them.|Luar biasa, semuanya.
?What does the woman say about the play?
=It received excellent reviews.
-The audience had to stand outside.
-It has not been reviewed yet.
-All of the seats are taken.
~Outstanding=excellent
!"Outstanding" berarti luar biasa bagus. Tidak ada hubungannya dengan berdiri di luar.

f|There's no name on this paper.|Makalah ini tidak ada namanya.
m|Oh, it's mine. I must have overlooked that.|Oh, itu punyaku. Aku pasti kelewatan.
?mm
=He failed to notice the mistake.
-He looked over the paper carefully.
-He does not know whose paper it is.
-He forgot to finish the paper.
~overlooked=failed to notice
!"Overlook" berarti terlewat, kebalikan dari "look over" yang berarti memeriksa.

m|Why aren't Sam and Lucy talking?|Kenapa Sam dan Lucy tidak saling bicara?
f|They quarreled about the rent.|Mereka bertengkar soal uang sewa.
?What does the woman say about Sam and Lucy?
=They had an argument.
-They have moved out.
-They are looking for an apartment.
-They forgot to pay the rent.
~quarreled=had an argument
!"Quarrel" berarti bertengkar. Sewa hanya penyebabnya.

f|Which printer should I get?|Sebaiknya aku beli printer yang mana?
m|I'd recommend the smaller one.|Kusarankan yang lebih kecil.
?What does the man do?
=He suggests a printer.
-He sells the woman a printer.
-He asks for a smaller size.
-He offers to share his printer.
~recommend=suggests
!"Recommend" berarti menyarankan.

m|The heating bill is higher than ever.|Tagihan pemanas makin tinggi saja.
f|We could reduce it by closing the windows at night.|Bisa kita kurangi dengan menutup jendela malam-malam.
?What does the woman suggest?
=A way to cut the cost
-A way to clean the windows
-Paying the bill at night
-Buying a new heater
~reduce=cut
!"Reduce" berarti mengurangi, sama dengan "cut the cost".

f|Is that your brother in the photograph?|Itu abangmu yang di foto?
m|No, but everyone says he resembles me.|Bukan, tapi semua orang bilang dia mirip aku.
?What does the man say about the person in the photograph?
=He looks like the man.
-He is the man's brother.
-He took the photograph.
-He is known by everyone.
~resembles=looks like
!"Resemble" berarti mirip. Kata "No" menolak bahwa itu saudaranya.

m|Where should I deliver these flowers?|Bunga ini harus kuantar ke mana?
f|To the president's residence, on Oak Street.|Ke kediaman rektor, di Oak Street.
?Where will the man take the flowers?
=To the president's home
-To the president's office
-To the hospital
-To the florist
~residence=home
!"Residence" berarti tempat tinggal, bukan kantor.

f|You cleaned the kitchen!|Kamu membersihkan dapurnya!
m|Every inch. It's spotless now.|Sampai ke sudut-sudutnya. Sekarang kinclong.
?What does the man say about the kitchen?
=There is no dirt anywhere.
-It is only an inch wide.
-It has a spot on the floor.
-It still needs some work.
~spotless=no dirt
!"Spotless" berarti tanpa noda sama sekali, bukan ada nodanya.

m|You jumped when I came in!|Kamu kaget waktu aku masuk!
f|I was startled. I thought I was alone.|Aku terkejut. Kukira aku sendirian.
?wm
=The man surprised her.
-She was glad to see the man.
-She started without the man.
-She wanted to be alone.
~startled=surprised
!"Startled" berarti terkejut. Bunyinya mirip "started", tetapi artinya jauh berbeda.

f|Did you go up to the glass floor of the tower?|Kamu naik sampai lantai kaca di menara itu?
m|I did, and I was terrified.|Naik, dan aku takut setengah mati.
?mm
=He was very frightened.
-He was not allowed to go up.
-He broke some of the glass.
-He thought the view was terrible.
~terrified=very frightened
!"Terrified" berarti sangat takut. Bukan "terrible" dan bukan "terrific".

m|Did your sister get into medical school?|Kakakmu diterima di fakultas kedokteran?
f|She did, and we're all thrilled.|Diterima, dan kami semua senang bukan main.
?What does the woman say about her family?
=They are very excited.
-They all went to medical school.
-They were not told the news.
-They are worried about the cost.
~thrilled=very excited
!"Thrilled" berarti sangat gembira.

f|I can always find things on your desk.|Barang di mejamu selalu gampang dicari.
m|I like to keep it tidy.|Aku suka menjaganya tetap rapi.
?mm
=He likes everything to be neat.
-He rarely uses his desk.
-He would like a bigger desk.
-He cannot find his keys.
~tidy=neat
!"Tidy" dan "neat" sama-sama berarti rapi.

m|Weren't there cookies in this box?|Bukannya tadi ada kue di kotak ini?
f|There were. They vanished as soon as the boys came home.|Ada. Langsung lenyap begitu anak-anak pulang.
?What does the woman say about the cookies?
=They disappeared quickly.
-They were baked by the boys.
-They were too hard to eat.
-They are in another box.
~vanished=disappeared
!"Vanished" berarti lenyap. Lenyapnya saat anak-anak pulang, jadi merekalah yang memakannya.

f|Did you sign up for five courses?|Kamu ambil lima mata kuliah?
m|I did, but I consulted my advisor first.|Iya, tapi aku konsultasi dulu dengan dosen waliku.
?What did the man do before he signed up?
=He talked to his advisor.
-He dropped one of the courses.
-He bought all of the books.
-He took some of the courses before.
~consulted=talked to
!"Consult" berarti meminta pendapat, sama dengan berbicara dengan dosen walinya.

m|Is Kevin still trying to learn the violin?|Kevin masih belajar biola?
f|He abandoned it after a month.|Sebulan saja sudah ditinggalkan.
?What does the woman say about Kevin?
=He stopped taking lessons.
-He plays better every month.
-He lost his violin.
-He started a month ago.
~abandoned=stopped
!"Abandon" berarti meninggalkan atau berhenti melakukannya.

f|Should we take more chairs to the hall?|Perlu bawa kursi lagi ke aula?
m|No, there are ample seats for everyone.|Tidak, kursinya cukup banyak untuk semua orang.
?mm
=There are plenty of places to sit.
-Everyone will have to stand.
-The chairs are too small.
-The hall is already full.
~ample=plenty of
!"Ample" berarti lebih dari cukup. Bunyinya mirip "simple", artinya berbeda.

m|How many people work at the observatory?|Berapa orang yang bekerja di observatorium itu?
f|Approximately forty, I believe.|Kira-kira empat puluh, kurasa.
?What does the woman say about the observatory?
=It has about forty employees.
-Fewer than fourteen people work there.
-It was built forty years ago.
-It is close to the campus.
~Approximately=about
!"Approximately" berarti kira-kira. "Forty" (40) jangan tertukar dengan "fourteen" (14).

f|The landlord won't return my deposit.|Pemilik rumah tidak mau mengembalikan uang jaminanku.
m|You should talk to an attorney.|Kamu sebaiknya bicara dengan pengacara.
?What does the man suggest the woman do?
=Get help from a lawyer
-Move to another place
-Talk to the landlord again
-Put her money in the bank
~attorney=lawyer
!"Attorney" adalah pengacara.

m|Has the construction noise ceased yet?|Suara bangunannya sudah berhenti?
f|Finally. I can hear myself think again.|Akhirnya. Sekarang aku bisa berpikir lagi.
?wm
=It is quiet outside now.
-The building is finished.
-The noise is getting louder.
-She cannot hear the man.
~ceased=quiet
!"Finally" menjawab pertanyaan: ya, suaranya sudah berhenti.

f|Are you free at four?|Jam empat kamu ada waktu?
m|No, I have to pick up my nephew at the airport.|Tidak, aku harus menjemput keponakanku di bandara.
?What will the man do at four?
=Meet someone in his family
-Fly home from the airport
-Choose a gift for his nephew
-Return to his office
~nephew=someone in his family
!Keponakan adalah anggota keluarga. "Pick up" di sini menjemput, bukan memilih.

m|Did you understand the instructions?|Kamu paham petunjuknya?
f|Not really. They're quite complicated.|Tidak begitu. Lumayan rumit.
?What does the woman say about the instructions?
=They are not simple to follow.
-They are not complete.
-She has not read the instructions.
-They are quietly explained.
~complicated=not simple
!"Complicated" berarti rumit, bukan "complete" (lengkap).

f|Did Ellen know about the party in advance?|Ellen sudah tahu soal pestanya dari awal?
m|I'm afraid so. I'm terrible at concealing things.|Sayangnya iya. Aku payah kalau disuruh merahasiakan.
?mi
=He cannot hide a secret well.
-He was not invited to the party.
-He plans terrible parties.
-He was afraid to tell Ellen.
~concealing=hide
!"Conceal" berarti menyembunyikan. Dia payah melakukannya, jadi rahasianya bocor.

m|What time will the ceremony conclude?|Upacaranya selesai jam berapa?
f|Around noon, if the speeches aren't too long.|Sekitar tengah hari, kalau pidatonya tidak kepanjangan.
?What does the man ask about?
=When the ceremony will end
-Who will speak at the ceremony
-Where the ceremony will be held
-Why the speeches are so long
~conclude=end
!"Conclude" berarti berakhir.

f|Why did you hang your coat over the heater?|Kenapa jasmu digantung di atas pemanas?
m|It's still damp from the storm.|Masih lembap kena badai tadi.
?What does the man say about his coat?
=It is a little wet.
-It is too warm.
-It was lost in the storm.
-It has just been cleaned.
~damp=wet
!"Damp" berarti lembap atau agak basah.

m|How was the food on the ship?|Makanan di kapalnya bagaimana?
f|Dreadful. I lived on crackers for a week.|Parah. Seminggu aku cuma makan biskuit.
?What does the woman imply about the food?
=She thought it was very bad.
-It was served only once a week.
-It was more than she could eat.
-It was full of salt.
~Dreadful=very bad
!"Lived on crackers" berarti dia hanya mau makan biskuit karena makanannya buruk.

f|What are you doing with all those sweaters?|Sweater sebanyak itu mau kamu apakan?
m|Donating them. They no longer fit.|Mau kusumbangkan. Sudah tidak muat.
?What is the man going to do with the sweaters?
=Give them away to other people
-Sell them to a friend
-Exchange them for sweaters that fit
-Wear them for one more winter
~Donating=Give them away
!"Donate" berarti menyumbangkan. Tidak muat adalah alasannya, bukan ingin menukar ukuran.

m|Is the bookstore looking for workers?|Toko bukunya sedang cari pegawai?
f|They hired two students yesterday, so I doubt it.|Kemarin mereka menerima dua mahasiswa, jadi kayaknya tidak.
?What does the woman say about the bookstore?
=It has just given jobs to two people.
-It will open again in two days.
-It lost two workers yesterday.
-It is looking for used books.
~hired=given jobs to
!"Hire" berarti menerima pegawai. "I doubt it" berarti dia ragu masih ada lowongan.

f|How can you study with that music on?|Kok kamu bisa belajar dengan musik sekeras itu?
m|I can't. I've been enduring it for an hour.|Tidak bisa. Sudah sejam aku menahannya.
?mm
=He has been putting up with the music.
-He enjoys studying with music.
-He turned the music on an hour ago.
-He has studied music for years.
~enduring=putting up with
!"Endure" berarti menahan sesuatu yang tidak enak.

m|Do you think the mayor will win again?|Menurutmu walikotanya bakal menang lagi?
f|It seems evident to me.|Menurutku sudah jelas.
?wm
=She thinks the result is clear.
-She has not voted yet.
-She has seen some new evidence.
-She doubts that the mayor will win.
~evident=clear
!"Evident" berarti jelas. "Evidence" (bukti) hanya mirip bunyinya.

f|Can we add three more names to the bus list?|Boleh tambah tiga nama lagi di daftar bus?
m|That would exceed the limit.|Itu melebihi batasnya.
?mm
=There would be too many people.
-The bus has not arrived yet.
-The names are not on the list.
-Three people have canceled.
~exceed the limit=too many
!"Exceed" berarti melebihi, jadi penumpangnya akan terlalu banyak.

m|May I hold that vase?|Boleh kupegang vas itu?
f|Carefully, please. It's extremely fragile.|Hati-hati ya. Itu gampang sekali pecah.
?What does the woman say about the vase?
=It breaks easily.
-It is extremely heavy.
-It is worth a lot of money.
-It is already broken.
~fragile=breaks easily
!"Fragile" berarti mudah pecah, bukan sudah pecah.

f|Where does the chess club meet?|Klub catur kumpulnya di mana?
m|We gather in the lounge on Wednesdays.|Kami berkumpul di ruang santai tiap Rabu.
?What does the man say about the club?
=It gets together once a week.
-It needs a larger room.
-Its members come from other schools.
-It met for the first time on Wednesday.
~gather=gets together
!"On Wednesdays" (pakai -s) berarti setiap Rabu, jadi seminggu sekali.

m|Your uncle drove you all the way here?|Pamanmu mengantarmu sejauh ini?
f|Yes, and I'm so grateful to him.|Ya, dan aku berterima kasih sekali padanya.
?What does the woman say about her uncle?
=She is thankful for his help.
-He is a great driver.
-He drove much too fast.
-She has to meet him soon.
~grateful=thankful
!"Grateful" berarti berterima kasih. Bunyinya mirip "great", artinya bukan hebat.

f|Who will arrange the hotel rooms?|Siapa yang mengatur kamar hotelnya?
m|Don't worry. I'll handle it.|Tenang saja. Biar aku yang urus.
?mm
=He will take care of the rooms.
-He is worried about the hotel.
-He will carry the bags upstairs.
-He broke the handle on the door.
~handle=take care of
!"Handle" di sini kata kerja: mengurus. Bukan gagang pintu.

m|Could you read the doctor's note to me?|Bisa bacakan catatan dokternya?
f|I wish I could. It's illegible.|Maunya sih. Tulisannya tidak terbaca.
?wi
=The writing is too hard to read.
-The note is not for the man.
-She left her glasses at the doctor's.
-The doctor did not write a note.
~illegible=hard to read
!"Illegible" berarti tidak terbaca.

f|Who taught you to swim so well?|Siapa yang mengajarimu berenang sebagus itu?
m|I had a very patient instructor.|Aku punya pelatih yang sabar sekali.
?What does the man say about his swimming?
=A good teacher helped him.
-He learned it by himself.
-He swims with his patients.
-He is an instructor now.
~instructor=teacher
!"Patient" di sini berarti sabar, bukan pasien.

m|Is my essay ready to turn in?|Esaiku sudah siap dikumpulkan?
f|Almost. I would modify the first sentence.|Hampir. Kalau aku, kalimat pertamanya kuubah.
?What does the woman suggest?
=Changing the beginning
-Adding a second page
-Turning the essay in right away
-Writing about a different topic
~modify=Changing
!"Modify" berarti mengubah sebagian, bukan mengganti topiknya.

f|Has the dean made a decision?|Dekan sudah memutuskan?
m|Yes. He'll notify everyone by mail.|Sudah. Beliau akan memberi tahu semuanya lewat surat.
?What does the man say about the dean?
=He will let people know by letter.
-He has not decided yet.
-He will answer everyone's questions.
-He asked everyone to write to him.
~notify=let people know
!"Notify" berarti memberi tahu.

m|Where can I get a parking pass?|Kartu parkir bisa didapat di mana?
f|You can obtain one at the security desk.|Bisa diperoleh di meja keamanan.
?What does the woman tell the man?
=Where he can get one
-Where to park his car
-How much a pass costs
-How to pass the driving test
~obtain=get
!"Obtain" berarti memperoleh. "Pass" di sini kartu izin, bukan lulus.

f|The recipe on your blog didn't work for me.|Resep di blogmu gagal waktu kucoba.
m|Sorry! I omitted the baking powder.|Maaf! Baking powder-nya tidak kutulis.
?What does the man say about the recipe?
=He left something out of it.
-He used too much powder.
-He has not tried it himself.
-He copied it from a friend.
~omitted=left something out
!"Omit" berarti tidak mencantumkan.

m|Do I have to write a term paper?|Apa aku harus menulis makalah akhir?
f|You have the option of giving a talk instead.|Kamu punya pilihan untuk presentasi saja.
?wm
=The man can choose to give a talk.
-The man must do both assignments.
-The paper is about public speaking.
-She will talk to the professor for him.
~option=choose
!"Instead" berarti sebagai gantinya, jadi tidak perlu dua-duanya.

f|Are you going to run in the charity race?|Kamu ikut lari amal?
m|I participated last year, and once was enough.|Tahun lalu aku ikut, dan sekali saja sudah cukup.
?mi
=He will not take part this year.
-He won the race last year.
-He runs once a week.
-He did not have enough money.
~participated=take part
!"Once was enough" berarti dia tidak mau ikut lagi.

m|I thought Ann wasn't coming to the lake with us.|Kukira Ann tidak ikut ke danau.
f|Peter persuaded her.|Peter membujuknya.
?What does the woman say about Peter?
=He talked Ann into going.
-He is going to the lake alone.
-He followed Ann to the lake.
-He told Ann to stay home.
~persuaded=talked Ann into
!"Persuade" berarti membujuk sampai mau, sama dengan "talk someone into".

f|So the meeting is around three?|Jadi rapatnya sekitar jam tiga?
m|Ten after three, to be precise.|Jam tiga lewat sepuluh, tepatnya.
?What does the man do?
=He gives the exact time.
-He asks for a later time.
-He invites ten people.
-He says that the meeting is over.
~precise=exact
!"To be precise" berarti lebih tepatnya.

m|When should I take this medicine?|Obat ini diminum kapan?
f|Prior to each meal.|Sebelum makan.
?What does the woman tell the man to do?
=Swallow it before he eats
-Take the medicine with some milk
-Eat less at each meal
-Try another kind of medicine
~Prior to=before
!"Prior to" berarti sebelum.

f|Did you accept the job in Chicago?|Kamu terima pekerjaan di Chicago itu?
m|I declined. The salary was too low.|Kutolak. Gajinya terlalu kecil.
?mm
=He said no to the offer.
-He starts work next week.
-He asked for more time to decide.
-He has never been to Chicago.
~declined=said no
!"Decline" berarti menolak dengan sopan.

m|The student lounge looks different.|Ruang santai mahasiswanya kelihatan beda.
f|They renovated it over the break.|Direnovasi waktu liburan.
?What does the woman say about the lounge?
=It was remodeled recently.
-It was broken into.
-It is closed for the spring break.
-It has moved to another floor.
~renovated=remodeled
!"Over the break" berarti selama liburan, bukan rusak.

f|I'd like to see the opera on Saturday.|Aku ingin nonton opera hari Sabtu.
m|Then you'd better reserve seats today.|Kalau begitu sebaiknya pesan tempat hari ini.
?What does the man suggest the woman do?
=Book seats right away
-Read the book before the opera
-Go to the opera today
-Wait until Saturday
~reserve=Book
!"Book" di sini kata kerja: memesan. Bukan buku.

m|Is the dormitory a good place to live?|Asramanya enak ditinggali?
f|I used to reside there, but I found a place downtown.|Dulu tinggal di sana, tapi aku dapat tempat di pusat kota.
?What does the woman say about the dormitory?
=She does not live there anymore.
-She is looking for a room there.
-It is located downtown.
-It is used only by first-year students.
~reside=live
!"Used to" berarti dulu iya, sekarang tidak.

f|Why is everyone in the office so upset?|Kenapa orang kantor pada sedih?
m|The manager resigned this morning.|Manajernya mengundurkan diri tadi pagi.
?mm
=The manager gave up his position.
-The manager signed the papers.
-The manager was angry this morning.
-The manager assigned more work.
~resigned=gave up his position
!"Resigned" (mundur) mirip "signed" dan "assigned". Itu jebakannya.

m|Do you want your ticket stub?|Sobekan karcismu masih mau?
f|Yes, I always retain them.|Ya, selalu kusimpan.
?What does the woman do with her ticket stubs?
=She keeps every one of them.
-She sells tickets at the door.
-She returns them to the theater.
-She throws them out.
~retain=keeps
!"Retain" berarti menyimpan, bukan "return" (mengembalikan).

f|What did you think of the waiter?|Menurutmu pelayannya bagaimana?
m|He was awfully rude to us.|Dia kasar sekali pada kita.
?What does the man say about the waiter?
=He was not polite.
-He was very slow.
-He brought the wrong food.
-He was an awful cook.
~rude=not polite
!"Awfully" di sini berarti sangat.

m|Can you stay and chat?|Bisa mengobrol dulu?
f|I'm in a rush. Can we do it tomorrow?|Aku buru-buru. Besok saja ya?
?wm
=She is in a hurry now.
-She does not like to chat.
-She will be away tomorrow.
-She wants the man to wait here.
~in a rush=in a hurry
!"In a rush" dan "in a hurry" sama-sama berarti terburu-buru.

f|Are you satisfied with your exam results?|Kamu puas dengan hasil ujianmu?
m|More than satisfied. I even framed them.|Lebih dari puas. Sampai kubingkai.
?What does the man say about his results?
=He is very pleased with them.
-He is not satisfied with them.
-He expected to do better.
-He was blamed for them.
~More than satisfied=very pleased
!"Framed" (dibingkai) mirip "blamed" (disalahkan).

m|Did you find any wild mushrooms?|Ketemu jamur liarnya?
f|Hardly any. They're scarce this year.|Hampir tidak ada. Tahun ini langka.
?What does the woman say about the mushrooms?
=They are difficult to find.
-They are dangerous to eat.
-They grow better every year.
-They scared her a little.
~scarce=difficult to find
!"Scarce" berarti langka. "Scared" (takut) hanya mirip bunyinya.

f|What brings you to the career center?|Ada perlu apa ke pusat karier?
m|I'm seeking a summer position.|Aku sedang mencari pekerjaan musim panas.
?mm
=He is looking for a job.
-He works there every summer.
-He is planning a summer trip.
-He wants to change his major.
~seeking=looking for
!"Position" di sini berarti pekerjaan.

m|What was that noise in the kitchen?|Suara apa itu di dapur?
f|A glass shattered when I poured hot water into it.|Ada gelas yang pecah waktu kutuangi air panas.
?What happened in the kitchen?
=A container broke into pieces.
-The woman burned her hand.
-Water covered the floor.
-Someone turned on the radio.
~shattered=broke
!"Shattered" berarti pecah berkeping-keping. Air panas hanya penyebabnya.

f|Will this ladder hold me?|Tangga ini kuat menahanku?
m|Of course. It's quite sturdy.|Tentu. Lumayan kokoh kok.
?What does the man say about the ladder?
=It is strong enough for her.
-It is too short.
-It should be held.
-It belongs in the study.
~sturdy=strong
!"Sturdy" (kokoh) mirip "study" (ruang belajar).

m|Do we need more gas for the trip?|Perlu tambah bensin untuk perjalanannya?
f|What we have is sufficient.|Yang ada sudah mencukupi.
?wm
=They already have enough gas.
-They should take the train.
-They have to stop for gas.
-The trip will take a long time.
~sufficient=enough
!"Sufficient" berarti cukup.

f|Did the mechanic look at your brakes?|Montirnya sudah memeriksa remmu?
m|Yes, he inspected them thoroughly.|Sudah, dia memeriksanya dengan teliti.
?What does the man say about the mechanic?
=He checked the brakes carefully.
-He put in new brakes.
-He went through the wrong door.
-He took a break before he started.
~inspected them thoroughly=checked the brakes carefully
!"Thoroughly" berarti teliti. "Brake" (rem) dan "break" (istirahat) bunyinya sama.

m|Was the climb to the top difficult?|Pendakian ke puncaknya susah?
f|The last mile was really tough.|Satu mil terakhirnya berat sekali.
?wm
=The end of the climb was hard.
-The climb was only a mile long.
-She did not reach the top.
-The path was too rough for cars.
~tough=hard
!"Tough" berarti berat atau sulit. "Rough" hanya mirip bunyinya.

f|How did you know Lisa was nervous?|Kok kamu tahu Lisa gugup?
m|Her hands were trembling.|Tangannya gemetar.
?How did the man know that Lisa was nervous?
=He saw her hands shaking.
-She said that she was nervous.
-She was holding his hand.
-She was speaking too fast.
~trembling=shaking
!"Trembling" berarti gemetar.

m|Have you met the people next door?|Sudah kenalan dengan orang sebelah rumah?
f|Not yet. Their name isn't familiar to me.|Belum. Namanya saja asing buatku.
?wm
=She does not know the neighbors.
-The neighbors are her relatives.
-She has forgotten the man's name.
-The neighbors have a large family.
~isn't familiar=does not know
!"Familiar" (dikenal) mirip "family" (keluarga).

f|There's a message from the bank on your desk.|Ada pesan dari bank di mejamu.
m|Is it urgent?|Mendesak tidak?
?What does the man want to know?
=If he must reply quickly
-If the bank is open now
-If the message is for him
-If the woman read the message
~urgent=quickly
!"Urgent" berarti mendesak, jadi dia ingin tahu apakah harus segera dibalas.

m|Did the tour guide help you?|Pemandu wisatanya membantu?
f|He was useless. He got lost twice.|Tidak berguna. Dia sendiri dua kali tersesat.
?What does the woman say about the guide?
=He was no help at all.
-He helped her two times.
-He lost her suitcase.
-He knew the area well.
~useless=no help
!Pemandunya sendiri tersesat, jadi sama sekali tidak membantu.

f|Do all the campuses have the same rules?|Aturan di semua kampus sama?
m|No, they vary quite a bit.|Tidak, lumayan berbeda-beda.
?What does the man say about the rules?
=They are not the same everywhere.
-They are very strict.
-They were changed a bit.
-They are easy to remember.
~vary=not the same
!"Vary" berarti berbeda-beda. Bunyinya mirip "very", artinya bukan sangat.

m|The officer wants to speak with you.|Petugas ingin bicara denganmu.
f|I know. I witnessed the accident.|Iya. Aku menyaksikan kecelakaannya.
?wm
=She saw the accident.
-She caused the accident.
-She was hurt in the accident.
-She heard about the accident on the news.
~witnessed=saw
!"Witness" berarti menyaksikan langsung.

f|Is the harvest festival held in the spring?|Festival panennya diadakan musim semi?
m|It's an annual event, but it's always in October.|Itu acara tahunan, tapi selalu di bulan Oktober.
?What does the man say about the festival?
=It is held only once a year.
-It takes place every spring.
-It lasts the whole month.
-It will not be held this year.
~annual=once a year
!"Annual" berarti setahun sekali. "Spring" ditolak dengan "but it's always in October".

m|How do I get to the language lab?|Ke laboratorium bahasa lewat mana?
f|It's adjacent to the main library.|Letaknya persis di sebelah perpustakaan utama.
?What does the woman say about the lab?
=It is next to the library.
-It is inside the library.
-It is across from the library.
-It is a long way from the library.
~adjacent to=next to
!"Adjacent" berarti bersebelahan.

f|Will there be a big crowd at the reading?|Pembacaan karyanya bakal ramai?
m|We anticipate about fifty people.|Kami perkirakan sekitar lima puluh orang.
?mm
=They expect a group of fifty.
-They invited fifteen people.
-Fifty people are already there.
-The room holds fifty people.
~anticipate=expect
!"Anticipate" berarti memperkirakan. "Fifty" (50) jangan tertukar dengan "fifteen" (15).

m|Are you and Rosa friends again?|Kamu dan Rosa sudah baikan?
f|Yes. She apologized for what she said.|Sudah. Dia minta maaf atas ucapannya.
?What does the woman say about Rosa?
=She said she was sorry.
-She said nothing to the woman.
-She is studying biology.
-She has made new friends.
~apologized=said she was sorry
!"Apologize" (minta maaf) mirip bunyinya dengan "biology".

f|Are you going to stay with your aunt all year?|Kamu tinggal di rumah tantemu setahun penuh?
m|No, the arrangement is only temporary.|Tidak, itu hanya sementara.
?mm
=He will stay there for a short time.
-His aunt will move in with him.
-He has arranged a trip for his aunt.
-His aunt is only away this year.
~temporary=for a short time
!"Temporary" berarti sementara.

m|Which of these answers is the right one?|Dari jawaban-jawaban ini mana yang benar?
f|It's obvious if you read the question again.|Jelas sekali kalau pertanyaannya dibaca lagi.
?wi
=The man can find the answer easily.
-The question has two answers.
-The man asked the same thing before.
-The question is not fair.
~obvious=easily
!"Obvious" berarti jelas, jadi jawabannya mudah ditemukan.

f|How long did it take to paint the fence?|Mengecat pagarnya berapa lama?
m|The entire weekend.|Seluruh akhir pekan.
?mm
=He painted for two whole days.
-He painted the fence last week.
-He is tired of painting.
-He will finish it next weekend.
~entire=whole
!"Entire" berarti seluruh. Bunyinya sedikit mirip "tired".

m|Will the package get there by Friday?|Paketnya sampai sebelum Jumat?
f|I can't guarantee it.|Aku tidak bisa menjamin.
?wm
=She is not sure it will arrive on time.
-She cannot find the package.
-She will deliver it herself.
-She thinks it was sent on Friday.
~can't guarantee=not sure
!Tidak bisa menjamin berarti tidak yakin, belum tentu terlambat.

f|I don't see any mistakes in your report.|Aku tidak melihat ada kesalahan di laporanmu.
m|Good. I revised it three times.|Bagus. Sudah tiga kali kuperbaiki.
?What does the man say about his report?
=He rewrote it several times.
-He found three mistakes in it.
-He handed it in late.
-He read it to three people.
~revised=rewrote
!"Revise" berarti memperbaiki tulisan.

m|You look relieved.|Kamu kelihatan lega.
f|I am. My passport finally turned up.|Memang. Pasporku akhirnya ketemu.
?wm
=She found what she was looking for.
-She applied for a passport.
-She turned her passport in.
-She does not need a passport.
~turned up=found
!"Turn up" berarti muncul atau ketemu. "Turn in" berarti menyerahkan.

f|How is the soil in this valley?|Tanah di lembah ini bagaimana?
m|Very fertile. Anything will grow here.|Subur sekali. Apa saja bisa tumbuh.
?What does the man say about the soil?
=It is good for growing things.
-Nothing will grow in it.
-It is being tested.
-It is full of stones.
~fertile=good for growing
!"Fertile" berarti subur.

m|The committee turned down our plan.|Panitianya menolak rencana kita.
f|All of it?|Semuanya?
?What does the woman want to know?
=If the whole plan was rejected
-If the plan will cost more
-If all of the members were there
-If the man voted for the plan
~turned down=rejected
!"Turn down" berarti menolak, sama dengan "reject".

f|This elevator takes forever.|Lift ini lama sekali.
m|It's ancient. It was here before my grandfather.|Sudah kuno. Lebih tua dari kakekku.
?What does the man say about the elevator?
=It has been there for a very long time.
-It is out of order.
-It was built by his grandfather.
-It goes only to this floor.
~ancient=very long time
!Kakeknya disebut hanya untuk menekankan betapa tuanya lift itu.

m|What did the critics say about her novel?|Apa kata kritikus soal novelnya?
f|They praised the ending but not the title.|Mereka memuji akhirnya, tapi tidak judulnya.
?wm
=They liked the last part.
-They did not finish the novel.
-They gave the title a prize.
-They said the price was too high.
~praised=liked
!"Praised" (memuji) mirip "prize" (hadiah) dan "price" (harga).

f|Is the coffee machine still broken?|Mesin kopinya masih rusak?
m|No, it functions perfectly now.|Tidak, sekarang jalan dengan baik.
?What does the man say about the machine?
=It works as it should.
-It needs a new part.
-It makes perfect coffee.
-It was thrown away.
~functions=works
!Yang sempurna adalah kerjanya mesin, bukan rasa kopinya.

m|I need some extra cash this semester.|Semester ini aku perlu uang tambahan.
f|Why don't you tutor? It's quite profitable.|Kenapa tidak jadi tutor? Lumayan menguntungkan.
?What does the woman imply about tutoring?
=The man can earn good money that way.
-It costs extra cash.
-It is offered by the college.
-It takes the whole semester.
~profitable=earn good money
!"Profitable" berarti menguntungkan.

f|Was the lecture hall full?|Ruang kuliahnya penuh?
m|No, only a handful of people showed up.|Tidak, cuma segelintir orang yang datang.
?mm
=Very few people came.
-People had their hands full.
-The lecture was not given.
-He showed people to their seats.
~a handful of=few
!"A handful" berarti segelintir. "Have your hands full" artinya sibuk, itu jebakannya.

m|Can we cut through the garden?|Boleh kita lewat kebun?
f|No, the gate is always locked at dusk.|Tidak, gerbangnya selalu dikunci waktu senja.
?wm
=The garden is closed in the evening.
-The gate is covered with dust.
-The garden needs to be cut.
-She lost the key to the gate.
~dusk=evening
!"Dusk" (senja) mirip "dust" (debu).

f|The new science building is impressive.|Gedung sains barunya mengesankan.
m|I agree. I admire the design.|Setuju. Aku kagum pada rancangannya.
?mm
=He likes how the building looks.
-He designed the building himself.
-He has a class in the building.
-He would rather have the old building.
~admire=likes
!"Admire" berarti mengagumi. Bukan dia yang merancangnya.

m|Why did they shut the ski trail?|Kenapa jalur skinya ditutup?
f|It was too hazardous after the ice storm.|Terlalu berbahaya setelah badai es.
?What does the woman say about the trail?
=It was dangerous.
-It was shut by mistake.
-It had no more snow.
-It was crowded with skiers.
~hazardous=dangerous
!"Hazardous" berarti berbahaya.

f|Are you going to buy the blue bicycle?|Kamu jadi beli sepeda yang biru?
m|I can't make up my mind. The red one appeals to me too.|Aku belum bisa memutuskan. Yang merah juga menarik.
?mm
=He likes both bicycles.
-He already has a red bicycle.
-He peeled the paint off the bicycle.
-He does not mind waiting for the red one.
~appeals to me too=likes both
!"Appeal to" berarti menarik bagi seseorang. "Peel" hanya mirip bunyinya.

m|Did you hear what the witness told the judge?|Kamu dengar yang dikatakan saksi ke hakim?
f|Every word. I found it hard to believe.|Semuanya. Menurutku susah dipercaya.
?wm
=She doubts that it is true.
-She could not hear the judge.
-She believes every word.
-She finds the judge unfair.
~hard to believe=doubts
!"Every word" berarti dia mendengar semuanya, bukan mempercayai semuanya.

f|Can I turn on the fan?|Boleh kunyalakan kipasnya?
m|Please do. It's stuffy in here.|Silakan. Di sini pengap.
?mm
=The room needs fresh air.
-The fan is too noisy.
-There are too many things in the room.
-He would like some more food.
~stuffy=needs fresh air
!"Stuffy" berarti pengap. "Stuff" (barang) hanya mirip bentuknya.

m|Is the lab assistant always this strict?|Asisten labnya selalu seketat ini?
f|Only on the first day. He's lenient after that.|Hanya di hari pertama. Setelah itu dia longgar.
?What does the woman say about the lab assistant?
=He becomes less strict later.
-He leans on the desk all day.
-He is absent after the first day.
-He was hired only recently.
~lenient=less strict
!"Lenient" berarti longgar, lawan dari "strict". "Lean" (bersandar) hanya mirip.

f|Did Mike tell you why he missed the game?|Mike cerita kenapa dia tidak ikut pertandingan?
m|He did, but his excuse was ridiculous.|Cerita, tapi alasannya konyol.
?What does the man say about Mike's excuse?
=It sounded very silly.
-It was a secret.
-It was about the game.
-It was the same as before.
~ridiculous=silly
!"Ridiculous" berarti konyol atau tidak masuk akal.

m|I'm looking for a quiet place to live.|Aku cari tempat tinggal yang tenang.
f|My building is peaceful, but there's a waiting list.|Gedungku tenang, tapi ada daftar tunggunya.
?What does the woman say about her building?
=It is a calm place.
-It has a quiet waiting room.
-A piece of it is being repaired.
-She will leave it soon.
~peaceful=calm
!"Peaceful" berarti tenang. "Piece" hanya mirip bunyinya. Daftar tunggu berarti tidak ada kamar kosong.

f|The children are too quiet. What are they up to?|Anak-anak terlalu sepi. Sedang apa mereka?
m|Relax. They're occupied with a puzzle.|Santai. Mereka asyik dengan teka-teki gambar.
?What does the man say about the children?
=They are busy with a game.
-They are asleep upstairs.
-They are puzzled by the noise.
-They are in someone else's room.
~occupied=busy
!"Occupied" di sini berarti sibuk, bukan menempati ruangan.

m|How do you feel about the merger of the two departments?|Bagaimana pendapatmu soal penggabungan dua jurusan itu?
f|I'm opposed to it.|Aku menentangnya.
?wm
=She is against the change.
-She works in both departments.
-She is supposed to attend a meeting.
-She does not know about the change.
~opposed to=against
!"Opposed" (menentang) mirip "supposed" (seharusnya).

f|Did the reporter get the story right?|Beritanya ditulis dengan benar?
m|Not quite. He distorted a few facts.|Tidak juga. Dia memutarbalikkan beberapa fakta.
?What does the man say about the reporter?
=He changed some of the facts.
-He told a very short story.
-He was quiet during the interview.
-He stored the facts on a computer.
~distorted=changed
!"Distorted" berarti memutarbalikkan. "Stored" dan "story" hanya mirip bunyinya.

m|Why does the soup taste so strange?|Kenapa rasa supnya aneh?
f|I substituted honey for sugar.|Gulanya kuganti dengan madu.
?wm
=She changed one of the ingredients.
-She put in too much sugar.
-She ran out of honey.
-She made the soup for a friend.
~substituted=changed
!"Substitute A for B" berarti memakai A sebagai pengganti B.

f|You've read all of her poems?|Kamu sudah baca semua puisinya?
m|Every one. Her style is unique.|Semuanya. Gayanya tidak ada duanya.
?What does the man say about the poet?
=No one else writes like her.
-No one has read all of her work.
-She wrote only one poem.
-Her poems are usually short.
~unique=No one else
!"Unique" berarti satu-satunya, tidak ada yang menyamai.

m|Will the new law help small farms?|Undang-undang barunya membantu petani kecil?
f|On the contrary, it will be a burden to them.|Justru sebaliknya, itu akan jadi beban buat mereka.
?wi
=The law will make things harder for farmers.
-The law will help farmers in the country.
-The farms have become larger.
-The law was written by farmers.
~burden=harder
!"On the contrary" berarti sebaliknya. "Country" hanya mirip bunyinya.

f|Did you see how Nora calmed that angry customer?|Kamu lihat cara Nora menenangkan pelanggan yang marah itu?
m|She has a remarkable way with people.|Dia punya cara luar biasa menghadapi orang.
?What does the man say about Nora?
=She is unusually good with people.
-She made a rude remark.
-She should work somewhere else.
-She was angry at the customer.
~remarkable=unusually good
!"Remarkable" (luar biasa) mirip "remark" (komentar).

m|Did the two scientists work together?|Kedua ilmuwan itu bekerja sama?
f|Briefly. Later they became rivals.|Sebentar. Setelah itu mereka jadi saingan.
?What does the woman say about the scientists?
=They competed with each other later.
-They worked together all their lives.
-They arrived at the same time.
-They lived near a river.
~rivals=competed
!"Rivals" berarti saingan. "Arrive" dan "river" hanya mirip bunyinya.

f|Is there anything I can do about this stain?|Noda ini bisa diapakan ya?
m|I'm afraid it's permanent.|Sepertinya itu tidak akan hilang.
?mm
=The stain will not come out.
-He has used the wrong soap.
-The stain will fade by itself.
-He is afraid to wash it.
~permanent=will not come out
!"Permanent" berarti menetap selamanya. "I'm afraid" di sini bukan takut, melainkan sayangnya.

m|Were the instructions for the assignment clear?|Petunjuk tugasnya jelas?
f|No, they were vague. Everyone did something different.|Tidak, samar. Setiap orang mengerjakannya beda-beda.
?What does the woman say about the instructions?
=They were not clear enough.
-They were given to everyone.
-They were different from last year's.
-They were easy to follow.
~vague=not clear
!"Vague" berarti samar, tidak jelas.

f|I hear the council finally settled the dispute.|Katanya dewan kota akhirnya membereskan perselisihannya.
m|They did. Both sides compromised.|Benar. Kedua pihak sama-sama mengalah.
?mm
=Each side gave up something.
-One side won the argument.
-Both sides promised to meet again.
-The council took no side.
~compromised=gave up something
!"Compromised" (sama-sama mengalah) mirip "promised" (berjanji).
`);

  model("idiom", "Idiom", "Artinya tidak bisa ditebak dari kata per kata. Pilihan yang mengartikan idiomnya mentah-mentah pasti salah.", `
f|You don't look so good this morning.|Kamu kelihatan kurang sehat pagi ini.
m|I've been under the weather since Sunday.|Aku tidak enak badan sejak Minggu.
?mm
=He has been feeling sick.
-He was caught in the rain.
-He dislikes cold weather.
-He slept too long on Sunday.
~under the weather=tidak enak badan
!Tidak ada hubungannya dengan cuaca atau hujan.

m|How was the placement test?|Tes penempatannya bagaimana?
f|A piece of cake.|Gampang banget.
?wm
=The test was very easy.
-She had a snack during the test.
-The test was only one page long.
-She baked something for the class.
~a piece of cake=gampang sekali
!Bukan soal kue. Pilihan "snack" dan "baked" mengartikannya mentah-mentah.

f|Do you ever hear from your old roommate?|Kamu masih dapat kabar dari teman sekamarmu yang dulu?
m|Once in a blue moon.|Jarang sekali.
?mm
=They are rarely in touch.
-They write to each other every month.
-They only talk at night.
-They were unhappy together.
~once in a blue moon=jarang sekali
!"Moon" dan "blue" di sini tidak berarti bulan, malam, atau sedih.

m|Are you coming to the bowling alley?|Kamu ikut main boling?
f|Not tonight. I have to hit the books.|Malam ini tidak. Aku harus belajar.
?What is the woman going to do tonight?
=Study
-Go bowling
-Put her books away
-Shop for textbooks
~hit the books=belajar dengan serius
!Dia menolak karena mau belajar, bukan memukul atau membeli buku.

f|Did you really meet the president?|Kamu benar bertemu presiden?
m|No, I was just pulling your leg.|Tidak, aku cuma bercanda.
?mm
=He was only joking.
-He hurt his leg.
-He helped the woman stand up.
-He met the president by accident.
~pulling your leg=bercanda, menggoda
!Tidak ada kaki yang ditarik. Dia mengaku ceritanya tidak benar.

m|Nobody was talking at the start of the meeting.|Di awal rapat tidak ada yang bicara.
f|Then Joel told a joke and broke the ice.|Lalu Joel melucu dan suasananya cair.
?What does the woman say about Joel?
=He helped people feel relaxed.
-He dropped a glass of ice.
-He arrived late at the meeting.
-He made everyone angry.
~broke the ice=mencairkan suasana
!Yang cair adalah suasana yang kaku, bukan es sungguhan.

f|How did Tina take the news about the scholarship?|Bagaimana reaksi Tina soal beasiswanya?
m|She's been on top of the world all day.|Seharian dia senang bukan main.
?What does the man say about Tina?
=She is extremely happy.
-She is traveling abroad.
-She was at the top of her class.
-She has not heard the news.
~on top of the world=senang sekali
!Bukan sedang di puncak dunia atau peringkat atas kelas.

m|Does Grandma know about the surprise party?|Nenek tahu soal pesta kejutannya?
f|Yes. My little brother let the cat out of the bag.|Tahu. Adikku membocorkannya.
?What does the woman say about her brother?
=He revealed the secret.
-He lost the family cat.
-He opened the presents.
-He forgot to go to the party.
~let the cat out of the bag=membocorkan rahasia
!Tidak ada kucing di cerita ini.

f|Is something wrong with Carl?|Carl kenapa?
m|He's been down in the dumps since his team lost.|Dia murung sejak timnya kalah.
?What does the man say about Carl?
=He is feeling sad.
-He is cleaning the basement.
-He threw something away.
-He fell during the game.
~down in the dumps=murung
!"Dump" biasanya tempat sampah, tetapi idiom ini berarti sedih.

m|That's a great camera. Was it expensive?|Kameranya bagus. Mahal?
f|Not at all. At that price it was a steal.|Sama sekali tidak. Dengan harga segitu, murah banget.
?wm
=She paid very little for the camera.
-The camera was stolen.
-Someone gave her the camera.
-She paid much more than she wanted to.
~a steal=sangat murah
!"Steal" (mencuri) di sini berarti barang yang harganya murah sekali.

f|How did you finish the lab report on time?|Kok laporan praktikummu bisa selesai tepat waktu?
m|I burned the midnight oil.|Aku begadang.
?What did the man do?
=He worked late into the night.
-He burned some papers.
-He used oil in the experiment.
-He finished the report by noon.
~burned the midnight oil=begadang untuk bekerja atau belajar
!Zaman dulu orang belajar malam memakai lampu minyak, jadi artinya begadang.

m|Did you pass your driving test?|Kamu lulus tes mengemudi?
f|By the skin of my teeth.|Nyaris tidak lulus.
?wm
=She barely passed.
-She failed the test.
-She went to the dentist instead.
-She passed with a very high score.
~by the skin of my teeth=nyaris sekali
!Tidak ada hubungannya dengan gigi. Dia lulus, tetapi nyaris gagal.

f|I still have two papers to write this week.|Minggu ini aku masih harus menulis dua makalah.
m|We're in the same boat.|Nasib kita sama.
?mm
=He has the same problem.
-He will go sailing with her.
-He wrote about the same topic.
-He can lend her his notes.
~in the same boat=senasib
!Bukan naik perahu. Dia juga punya banyak tugas.

m|Should we walk to the theater?|Kita jalan kaki saja ke teater?
f|Look outside. It's raining cats and dogs.|Lihat ke luar. Hujannya deras sekali.
?wi
=They should not walk in this weather.
-There are many stray animals on the street.
-The rain will stop soon.
-The play is about animals.
~raining cats and dogs=hujan deras sekali
!Tidak ada binatang. Hujannya deras, jadi jangan jalan kaki.

f|You're on stage in five minutes!|Lima menit lagi kamu naik panggung!
m|I know. I have butterflies in my stomach.|Iya. Aku deg-degan.
?mm
=He is nervous.
-He is hungry.
-He ate something bad.
-He forgot his costume.
~butterflies in my stomach=gugup
!Perutnya tidak sakit dan tidak lapar. Dia gugup karena mau tampil.

m|Why did the new bridge develop cracks so soon?|Kenapa jembatan barunya cepat retak?
f|The builders cut corners.|Pembangunnya asal murah.
?What does the woman say about the builders?
=They did not do the work properly.
-They made the bridge too narrow.
-They finished ahead of time.
-They took a shorter road.
~cut corners=bekerja asal cepat atau asal murah
!Bukan memotong sudut jembatan. Mereka menghemat dengan mengurangi mutu.

f|Six courses and a part-time job?|Enam mata kuliah ditambah kerja paruh waktu?
m|I think I bit off more than I can chew.|Kayaknya aku kebanyakan ambil.
?mm
=He took on too much work.
-He eats too fast.
-He has a toothache.
-He wants a different job.
~bit off more than I can chew=mengambil lebih dari kemampuan
!Yang terlalu banyak adalah pekerjaannya, bukan makanannya.

m|It's almost nine, and we still have two chapters left.|Sudah hampir jam sembilan, dan masih ada dua bab.
f|Let's call it a day.|Kita sudahi saja dulu.
?What does the woman suggest?
=Stopping for now
-Making a phone call
-Working until morning
-Choosing another day to meet
~call it a day=menyudahi pekerjaan hari itu
!Tidak ada telepon. Dia mengajak berhenti dulu.

f|How do you like living next to the train tracks?|Bagaimana rasanya tinggal di dekat rel kereta?
m|The noise is driving me up the wall.|Berisiknya bikin aku gila.
?mm
=The noise annoys him a lot.
-He hit a wall with his car.
-He built a wall to keep out the noise.
-He likes to watch the trains.
~driving me up the wall=membuat sangat kesal
!"Driving" di sini bukan menyetir.

m|I broke my neighbor's window yesterday.|Kemarin aku memecahkan jendela tetanggaku.
f|Then you'll have to face the music.|Kalau begitu kamu harus menghadapinya.
?wm
=The man must accept what comes next.
-The man should listen to some music.
-The neighbor plays music too loudly.
-The man should repair the window at night.
~face the music=menanggung akibat perbuatan sendiri
!Tidak ada musik di sini. Dia harus bertanggung jawab.

f|Is Gail still working at that restaurant?|Gail masih kerja di restoran itu?
m|No, she was fed up with the hours.|Tidak, dia muak dengan jam kerjanya.
?What does the man say about Gail?
=She was tired of the schedule.
-She ate there for hours.
-She fed the customers well.
-She was asked to work fewer hours.
~fed up with=muak dengan
!"Fed" tidak ada hubungannya dengan memberi makan.

m|Did Omar sing at the talent show?|Omar jadi menyanyi di pentas bakat?
f|He was going to, but he got cold feet.|Tadinya mau, tapi dia jadi takut.
?What does the woman say about Omar?
=He became too nervous to sing.
-He forgot to wear warm socks.
-He caught a cold before the show.
-He hurt his foot on the stage.
~got cold feet=mendadak takut dan batal
!Bukan kakinya yang dingin dan bukan sakit flu.

f|This sewing machine is impossible.|Mesin jahit ini susah sekali.
m|Don't worry. You'll get the hang of it.|Tenang. Nanti juga terbiasa.
?mm
=The woman will learn how to use it.
-The woman should hang up her clothes.
-The machine needs to be repaired.
-The woman should buy a better machine.
~get the hang of it=mulai bisa, terbiasa
!Bukan menggantung pakaian.

m|I can't move this sofa by myself.|Aku tidak bisa memindahkan sofa ini sendirian.
f|Hold on. I'll give you a hand.|Sebentar. Aku bantu.
?What will the woman do?
=Help the man
-Hold the man's hand
-Give the sofa away
-Sit down for a while
~give you a hand=membantu
!"Give a hand" berarti membantu, bukan memberi tangan.

f|I don't think I can finish this course.|Rasanya aku tidak sanggup menyelesaikan mata kuliah ini.
m|Hang in there. It's almost over.|Bertahanlah. Sebentar lagi selesai.
?What does the man tell the woman to do?
=Keep trying
-Take the course again
-Hang a sign on the door
-Wait for him in the hall
~Hang in there=bertahan, jangan menyerah
!Dia menyemangati supaya tidak berhenti.

m|You put four sugars in your tea?|Kamu pakai empat gula di tehmu?
f|What can I say? I have a sweet tooth.|Mau bagaimana lagi? Aku suka yang manis-manis.
?wm
=She loves sweet things.
-She has a problem with her teeth.
-She does not like tea.
-She is trying to eat less sugar.
~have a sweet tooth=suka makanan manis
!Giginya baik-baik saja.

f|Is it true that Ray is getting married?|Benar Ray mau menikah?
m|Yes, he's head over heels about her.|Benar, dia tergila-gila padanya.
?What does the man say about Ray?
=He is very much in love.
-He fell down the stairs.
-He bought new shoes for the wedding.
-He is taller than his fiancee.
~head over heels=jatuh cinta setengah mati
!Bukan jatuh terguling dan bukan soal hak sepatu.

m|I think the group failed because nobody was in charge.|Menurutku kelompok itu gagal karena tidak ada yang memimpin.
f|You've hit the nail on the head.|Tepat sekali.
?wm
=The man is exactly right.
-The man hurt his head.
-The man should be the leader.
-The group was building something.
~hit the nail on the head=tepat sekali
!Tidak ada paku atau palu. Dia setuju penuh.

f|It's getting dark.|Sudah mulai gelap.
m|You're right. We'd better hit the road.|Iya. Sebaiknya kita berangkat.
?What does the man suggest?
=Leaving now
-Turning on the lights
-Fixing the road
-Staying until morning
~hit the road=berangkat, pulang
!Tidak ada yang memukul atau memperbaiki jalan.

m|What did your boss say about the broken window?|Apa kata bosmu soal jendela yang pecah?
f|She hit the ceiling.|Dia marah besar.
?What does the woman say about her boss?
=She became very angry.
-She bumped her head.
-She had the ceiling repaired.
-She was not in the office.
~hit the ceiling=marah besar
!Kepalanya tidak terbentur langit-langit.

f|Come on, let's order. I want the steak!|Ayo pesan. Aku mau steak!
m|Hold your horses. I haven't even opened the menu.|Sabar dulu. Menunya saja belum kubuka.
?mm
=The woman should wait a little.
-They serve horse meat there.
-He does not want to eat meat.
-The menu is hard to understand.
~Hold your horses=sabar dulu
!Tidak ada kuda. Dia minta waktu untuk membaca menu.

m|Why is Doug in the dean's office?|Kenapa Doug ada di kantor dekan?
f|He's in hot water for copying a paper.|Dia kena masalah karena menyalin makalah.
?What does the woman say about Doug?
=He is in trouble.
-He is making some tea.
-He is making copies for the dean.
-He spilled something on a paper.
~in hot water=kena masalah
!Bukan air panas untuk teh.

f|Has the company announced the prices?|Perusahaannya sudah mengumumkan harganya?
m|No. The newspaper jumped the gun.|Belum. Korannya yang terlalu cepat.
?What does the man say about the newspaper?
=It printed the news too early.
-It wrote a long story about guns.
-It raised its price.
-It was delivered late.
~jumped the gun=bertindak terlalu cepat
!Asalnya dari pelari yang mulai sebelum pistol start berbunyi.

m|Kate isn't here. She must be angry with us.|Kate tidak ada. Pasti dia marah pada kita.
f|Don't jump to conclusions.|Jangan cepat menyimpulkan.
?What does the woman mean?
=The man should not decide too quickly.
-The meeting has not ended.
-The man should jump higher.
-Kate will come at the end.
~jump to conclusions=menyimpulkan terlalu cepat
!Tidak ada yang melompat. Alasannya belum diketahui.

f|I need to make a phone call. Can you keep an eye on my bag?|Aku mau menelepon. Bisa jaga tasku?
m|Sure, no problem.|Boleh, tidak masalah.
?What does the woman want the man to do?
=Watch her bag
-Look inside her bag
-Carry her bag
-Lend her his phone
~keep an eye on=menjaga, mengawasi
!Menjaga tasnya, bukan melihat isinya.

m|I can't believe we're graduating tomorrow.|Tidak terasa besok kita wisuda.
f|Promise me we'll keep in touch.|Janji ya, kita tetap saling berkabar.
?What does the woman want to do?
=Continue to contact the man
-Graduate with the man
-Touch the diploma
-Keep something of the man's
~keep in touch=tetap saling berkabar
!Tidak ada yang disentuh.

f|I didn't get the part in the play.|Aku tidak dapat peran di drama itu.
m|Keep your chin up. There's another one in May.|Tetap semangat. Bulan Mei ada lagi.
?What does the man do?
=He encourages the woman.
-He tells the woman how to stand.
-He offers the woman a part.
-He asks the woman to help him.
~Keep your chin up=tetap semangat
!Bukan petunjuk cara berdiri. Dia menghibur.

m|Your train doesn't leave until six.|Keretamu baru berangkat jam enam.
f|I know. I'm just killing time in the bookstore.|Iya. Aku cuma mengisi waktu di toko buku.
?What is the woman doing?
=Waiting for her train
-Looking for a watch
-Working at the bookstore
-Reading about a crime
~killing time=mengisi waktu sambil menunggu
!Tidak ada kejahatan. Dia menunggu keretanya.

f|Do you need the words to the song?|Kamu perlu lirik lagunya?
m|No, I know it by heart.|Tidak, aku sudah hafal.
?mm
=He has memorized the song.
-He wrote the song himself.
-The song makes him sad.
-He has a weak heart.
~know it by heart=hafal di luar kepala
!Bukan soal jantung atau perasaan.

m|I've had a terrible week.|Mingguku berat sekali.
f|If you want to talk, I can lend you an ear.|Kalau mau cerita, aku siap mendengarkan.
?What does the woman offer to do?
=Listen to the man
-Lend the man some money
-Take the man to a doctor
-Talk to someone for the man
~lend you an ear=mendengarkan curhat
!Tidak ada yang dipinjamkan.

f|Are those two sisters?|Mereka berdua kakak beradik?
m|Yes. They're like two peas in a pod.|Iya. Mereka mirip sekali.
?mm
=The sisters are very much alike.
-The sisters are growing vegetables.
-The sisters are very short.
-The sisters do not like each other.
~like two peas in a pod=mirip sekali
!Bukan soal kacang polong.

m|My flight's been delayed four hours.|Penerbanganku ditunda empat jam.
f|Look on the bright side. You can finish your novel.|Lihat sisi baiknya. Novelmu bisa selesai.
?wi
=The delay has an advantage.
-The man should sit near a window.
-The man will miss his flight.
-The novel is very funny.
~Look on the bright side=lihat sisi baiknya
!"Bright" di sini bukan cahaya.

f|Was the referee fair?|Wasitnya adil?
m|No, and that's why our coach lost his temper.|Tidak, makanya pelatih kami naik darah.
?What does the man say about the coach?
=He got angry.
-He lost the game.
-He forgot the rules.
-He had a high temperature.
~lost his temper=naik darah
!"Temper" (emosi) mirip "temperature" (suhu).

m|Why does Nina work two jobs?|Kenapa Nina punya dua pekerjaan?
f|It's the only way she can make ends meet.|Cuma begitu caranya supaya cukup buat hidup.
?What does the woman say about Nina?
=She needs the money to live on.
-She likes to meet many people at work.
-Her jobs will end soon.
-She enjoys being busy.
~make ends meet=mencukupi kebutuhan hidup
!"Meet" di sini bukan bertemu orang.

f|So, is it law school or business school?|Jadi, hukum atau bisnis?
m|I still haven't made up my mind.|Aku belum memutuskan.
?mm
=He has not decided yet.
-He made a mistake.
-He does not want to study.
-He was not accepted by either school.
~made up my mind=memutuskan
!"Haven't" membuat artinya belum memutuskan.

m|Can I still apply for the exchange program?|Aku masih bisa daftar pertukaran pelajar?
f|I'm afraid you've missed the boat.|Sayangnya kamu sudah terlambat.
?wm
=The man is too late to apply.
-The man should travel by ship.
-The program is held on a boat.
-The man has to change his schedule.
~missed the boat=terlambat, kehilangan kesempatan
!Tidak ada kapal. Kesempatannya sudah lewat.

f|Do you want to join our opera club?|Mau gabung klub opera kami?
m|Thanks, but opera isn't my cup of tea.|Makasih, tapi opera bukan seleraku.
?mm
=He does not care for opera.
-He would rather have coffee.
-He is too busy to join.
-He cannot sing very well.
~isn't my cup of tea=bukan selera
!Bukan soal teh atau kopi.

m|Did Professor Wynn make you rewrite the essay?|Profesor Wynn menyuruhmu menulis ulang esainya?
f|No, she let me off the hook this time.|Tidak, kali ini aku dilepaskan.
?wm
=She does not have to do it again.
-She hung her coat on a hook.
-She got a book from the professor.
-She will finish it at another time.
~let me off the hook=dibebaskan dari hukuman atau kewajiban
!"Hook" (kait) mirip "book". Itu jebakannya.

f|When will you know about the job?|Kapan kamu dapat kabar soal pekerjaannya?
m|Tomorrow. I've been on pins and needles all week.|Besok. Seminggu ini aku cemas menunggu.
?mm
=He is nervous about the result.
-He has been sewing his clothes.
-He had some shots at the clinic.
-He has worked hard all week.
~on pins and needles=cemas menunggu
!Tidak ada jarum atau jahitan.

m|Is Mr. Cole usually on time?|Pak Cole biasanya tepat waktu?
f|He's here at eight on the dot every day.|Setiap hari jam delapan tepat dia sudah di sini.
?What does the woman say about Mr. Cole?
=He always arrives exactly at eight.
-He is often a little late for meetings.
-He has eight things to do.
-He draws dots on the paper.
~on the dot=tepat pada jamnya
!"Dot" (titik) di sini berarti tepat waktu.

f|We didn't order this dessert.|Kami tidak pesan hidangan penutup ini.
m|It's on the house, because you waited so long.|Ini gratis dari kami, karena Anda menunggu lama.
?mm
=The woman does not have to pay for it.
-The dessert was made at the waiter's house.
-The woman should wait outside.
-The dessert is for another table.
~on the house=gratis dari restoran
!"House" di sini berarti pihak restoran, bukan rumah.

m|Which candidate are you voting for?|Kamu pilih calon yang mana?
f|I'm still sitting on the fence.|Aku masih bimbang.
?wm
=She has not chosen anyone yet.
-She is resting in the yard.
-She does not plan to vote.
-She likes the first candidate.
~sitting on the fence=belum memihak, masih bimbang
!Tidak ada pagar. Dia belum menentukan pilihan.

f|I didn't know Greg was going to call.|Aku tidak tahu Greg mau menelepon.
m|Neither did I. It came out of the blue.|Aku juga. Tiba-tiba saja.
?mm
=The call was a surprise.
-Greg sounded unhappy.
-Greg called the wrong number.
-He expected the call earlier.
~out of the blue=tiba-tiba
!"Blue" di sini bukan warna dan bukan sedih.

m|Are you all right? It's only one flight of stairs.|Kamu tidak apa-apa? Cuma satu lantai lho.
f|I know. I'm so out of shape.|Iya. Aku jarang olahraga.
?wi
=She needs more exercise.
-The stairs are badly built.
-She is afraid of heights.
-She missed her flight.
~out of shape=badan tidak bugar
!"Flight of stairs" adalah tangga, bukan penerbangan.

f|I'm going to swim across the lake in January.|Januari nanti aku mau berenang menyeberangi danau.
m|Are you out of your mind?|Kamu sudah gila ya?
?mm
=He thinks the plan is foolish.
-He wants to swim with her.
-He forgot about the plan.
-He would not mind going.
~out of your mind=gila, tidak waras
!Bentuknya pertanyaan, tetapi maksudnya: rencana itu tidak masuk akal.

m|Did you follow the lecture on black holes?|Kamu paham kuliah tentang lubang hitam tadi?
f|Not a word. It was way over my head.|Sama sekali tidak. Itu di luar kemampuanku.
?wm
=The lecture was too difficult for her.
-She sat too far from the front.
-Someone tall was sitting in front of her.
-She missed the first part.
~over my head=terlalu sulit untuk dipahami
!Bukan soal posisi duduk.

f|That's a nice apartment, right on the park.|Apartemennya bagus, persis di tepi taman.
m|Yes, and they pay through the nose for it.|Ya, dan mereka bayar mahal sekali.
?What does the man say about the apartment?
=The rent is very high.
-It has a bad smell.
-The rent is paid late.
-He knows the owner.
~pay through the nose=membayar terlalu mahal
!Bukan soal hidung atau bau.

m|Have you planned the whole trip?|Seluruh perjalanannya sudah kamu rencanakan?
f|No, we're going to play it by ear.|Belum, lihat nanti saja.
?wm
=They will decide as they go along.
-They will listen to music on the way.
-They will ask a travel agent.
-They will go to a concert.
~play it by ear=lihat keadaan nanti
!Bukan soal telinga atau musik.

f|How did Ben get a room in the new dormitory?|Kok Ben bisa dapat kamar di asrama baru?
m|His uncle pulled some strings.|Pamannya memakai koneksi.
?mm
=Ben's uncle used his influence.
-Ben's uncle plays the guitar.
-Ben's uncle built the dormitory.
-Ben's uncle moved his furniture.
~pulled some strings=memakai koneksi
!Tidak ada tali atau senar.

m|You look terrible. Didn't you sleep?|Kamu kelihatan kacau. Tidak tidur?
f|No, I pulled an all-nighter for the physics exam.|Tidak, aku begadang semalaman demi ujian fisika.
?What did the woman do last night?
=She studied until morning.
-She worked at a hospital.
-She took a physics exam.
-She pulled a muscle.
~pulled an all-nighter=begadang semalam suntuk
!Ujiannya belum tentu semalam. Yang dilakukan semalam adalah belajar.

f|I asked Mrs. Bell when her baby was due, and she isn't pregnant!|Aku tanya Bu Bell kapan lahiran, ternyata dia tidak hamil!
m|Oh no. You really put your foot in your mouth.|Aduh. Kamu benar-benar salah omong.
?mm
=The woman said something embarrassing.
-The woman ate something strange.
-The woman hurt her foot.
-The woman should visit Mrs. Bell and the baby.
~put your foot in your mouth=salah omong yang memalukan
!Tidak ada kaki di mulut. Dia salah bicara.

m|Would you like to have dinner with us tonight?|Mau makan malam bersama kami nanti?
f|I have to work. Can I take a rain check?|Aku harus kerja. Lain kali boleh?
?wm
=She would like to come another time.
-She is worried about driving in the rain.
-She will pay for the dinner.
-She wants to check the menu.
~take a rain check=menunda, lain kali saja
!Bukan soal hujan atau cek. Dia menolak dengan sopan untuk malam ini.

f|His letter says that everything is fine.|Suratnya bilang semuanya baik-baik saja.
m|Read between the lines. He's homesick.|Coba tangkap maksudnya. Dia rindu rumah.
?mi
=The letter has a hidden meaning.
-The letter is hard to read.
-Some lines are missing from the letter.
-The writer is in the hospital.
~Read between the lines=menangkap maksud tersembunyi
!"Homesick" berarti rindu rumah, bukan sakit.

m|Do you know a singer named Tony Vance?|Kamu tahu penyanyi namanya Tony Vance?
f|The name rings a bell.|Namanya tidak asing.
?wm
=She thinks she has heard of him.
-She heard someone at the door.
-He plays the bells in a band.
-He called her on the phone.
~rings a bell=terdengar tidak asing
!Tidak ada bel yang berbunyi.

f|Should I complain about my schedule?|Perlu tidak aku protes soal jadwalku?
m|You're new here. I wouldn't rock the boat.|Kamu orang baru. Kalau aku, jangan cari masalah.
?What does the man suggest?
=The woman should not cause trouble.
-The woman should take a boat to work.
-The woman should ask for a new job.
-The woman should listen to rock music.
~rock the boat=bikin masalah, mengganggu ketenangan
!Dia menyarankan supaya diam dulu.

m|Do you spend all the money you earn?|Uang yang kamu dapat dihabiskan semua?
f|No, I save some of it for a rainy day.|Tidak, sebagian kusimpan untuk jaga-jaga.
?wm
=She keeps some money for emergencies.
-She spends more when it rains.
-She needs a new umbrella.
-She does not earn enough money to save.
~for a rainy day=untuk keadaan darurat
!"Rainy day" di sini berarti masa sulit.

f|How's the pizza at Leo's?|Pizza di tempat Leo bagaimana?
m|It's second to none.|Tidak ada duanya.
?mm
=It is the best.
-It is not very good.
-It comes in two sizes.
-None was left.
~second to none=paling bagus, tidak ada duanya
!Terdengar negatif karena ada "none", padahal ini pujian tertinggi.

m|Why did you two stop writing songs together?|Kenapa kalian berhenti menulis lagu bersama?
f|We never saw eye to eye.|Kami tidak pernah sepaham.
?wm
=They did not agree with each other.
-They never met in person.
-They both had trouble with their eyes.
-They lost interest in music.
~saw eye to eye=sepaham
!Bukan soal mata atau bertemu langsung.

f|Was the student expelled for cheating?|Mahasiswa yang menyontek itu dikeluarkan?
m|No, he only got a slap on the wrist.|Tidak, dia cuma ditegur ringan.
?What does the man say about the student?
=His punishment was light.
-He hurt his wrist.
-Someone hit him.
-He left the school.
~a slap on the wrist=hukuman ringan
!Tidak ada yang dipukul.

m|Did Amy tell you what we bought for you?|Amy bilang kami beli apa untukmu?
f|No, she refused to spill the beans.|Tidak, dia tidak mau membocorkannya.
?What does the woman say about Amy?
=She would not tell the secret.
-She dropped her dinner.
-She did not buy anything.
-She cooked some beans.
~spill the beans=membocorkan rahasia
!Bukan menumpahkan kacang.

f|Are you sure the museum is closing?|Kamu yakin museumnya mau tutup?
m|I got it straight from the horse's mouth. The director told me.|Aku dengar dari sumbernya langsung. Direkturnya sendiri yang bilang.
?mm
=His information is reliable.
-He saw a horse at the museum.
-He does not believe the director.
-He read about it in the newspaper.
~straight from the horse's mouth=langsung dari sumbernya
!Tidak ada kuda. Sumbernya direktur museum itu sendiri.

m|I'm going to clean the garage, then fix the roof.|Aku mau bersihkan garasi, lalu memperbaiki atap.
f|Take it easy. You just got out of the hospital.|Santai saja. Kamu baru keluar dari rumah sakit.
?What does the woman tell the man to do?
=Rest more
-Go back to the hospital
-Do the easy jobs first
-Take the garbage out
~Take it easy=santai, jangan memaksakan diri
!Bukan disuruh memilih pekerjaan yang mudah, melainkan istirahat.

f|Eric says he caught a fish as long as his arm.|Eric bilang dia dapat ikan sepanjang lengannya.
m|I'd take that with a grain of salt.|Aku sih tidak terlalu percaya.
?mi
=The story may not be true.
-The fish needs more salt.
-He would like to try the fish.
-Eric is a good cook.
~take that with a grain of salt=jangan terlalu dipercaya
!Bukan soal garam atau memasak.

m|Have they agreed to the price?|Mereka setuju dengan harganya?
f|I made an offer. Now the ball is in their court.|Aku sudah menawar. Sekarang giliran mereka.
?wm
=They have to make the next decision.
-They play tennis together.
-They will go to court.
-They refused the offer.
~the ball is in their court=sekarang giliran mereka memutuskan
!Bukan soal tenis atau pengadilan.

f|Why did you finally move out?|Kenapa akhirnya kamu pindah?
m|The leaking roof was the last straw.|Atap bocor itu puncaknya.
?mm
=He could not put up with any more problems.
-The roof was made of straw.
-He was the last person to leave.
-He could not pay for the repairs to the roof.
~the last straw=puncak kesabaran
!Artinya masalah terakhir yang membuat dia tidak tahan lagi.

m|I found a few mistakes in the budget.|Aku menemukan beberapa kesalahan di anggaran.
f|That's just the tip of the iceberg.|Itu baru sebagian kecilnya.
?wi
=There are many more mistakes.
-The mistakes are not important.
-The office is too cold.
-She has corrected the mistakes.
~the tip of the iceberg=baru sebagian kecil dari masalah
!Bagian gunung es yang terbesar ada di bawah air, jadi masalahnya jauh lebih besar.

f|Is Hugo still running for class president?|Hugo masih mencalonkan diri jadi ketua kelas?
m|No, he threw in the towel yesterday.|Tidak, kemarin dia menyerah.
?What does the man say about Hugo?
=He gave up.
-He won.
-He went swimming.
-He did his laundry.
~threw in the towel=menyerah
!Dalam tinju, melempar handuk berarti menyerah.

m|You're up early. And jogging!|Kamu bangun pagi. Joging pula!
f|I've decided to turn over a new leaf.|Aku memutuskan untuk berubah.
?wm
=She wants to change her habits.
-She is collecting leaves.
-She has started a new book.
-She is about to leave town.
~turn over a new leaf=memulai kebiasaan baru yang lebih baik
!"Leaf" di sini bukan daun, dan bukan "leave" (pergi).

f|One more slice of pie?|Mau sepotong pai lagi?
m|Well, if you twist my arm.|Ya sudah, kalau dipaksa.
?mi
=He would like some more pie.
-His arm hurts.
-He is too full to eat.
-He will cut the pie himself.
~twist my arm=memaksa
!Dia bercanda pura-pura dipaksa, padahal mau.

m|Is Dana ready to lead the team?|Dana sudah siap memimpin tim?
f|She has ten years of experience under her belt.|Dia sudah punya pengalaman sepuluh tahun.
?wi
=Dana is qualified for the job.
-Dana needs a larger belt.
-Dana is only ten years old.
-Dana will retire soon.
~under her belt=sudah dimiliki atau dicapai
!Bukan soal ikat pinggang. Pengalamannya sudah cukup.

f|Are you moving to Denver or not?|Kamu jadi pindah ke Denver atau tidak?
m|It's still up in the air.|Masih belum pasti.
?mm
=Nothing has been decided.
-He is going there by plane.
-He likes the air in Denver.
-He will look for a high building.
~up in the air=belum pasti
!Bukan soal pesawat atau udara.

m|Your team won! How do you feel?|Timmu menang! Bagaimana rasanya?
f|I'm walking on air.|Aku senang sekali.
?wm
=She is very happy.
-She is very tired.
-She needs some fresh air.
-She would rather walk home.
~walking on air=senang sekali
!Bukan jalan kaki.

f|Did you find the store Jack told us about?|Ketemu toko yang diceritakan Jack?
m|No. It was a wild goose chase.|Tidak. Cari sia-sia saja.
?mm
=He looked for the store without success.
-He saw some geese on the way.
-Jack followed him all the way to the store.
-The store sells birds.
~a wild goose chase=pencarian yang sia-sia
!Tidak ada angsa. Tokonya tidak ketemu.

m|How did your sister do on the bar exam?|Ujian pengacara kakakmu bagaimana?
f|She passed with flying colors.|Lulus dengan gemilang.
?What does the woman say about her sister?
=She did extremely well.
-She painted a flag.
-She passed, but not easily.
-She flew home after the exam.
~with flying colors=dengan hasil gemilang
!Bukan warna atau terbang. Kebalikannya "by the skin of one's teeth".

f|Phil says he can get us backstage.|Kata Phil dia bisa bawa kita ke belakang panggung.
m|Don't listen to him. He's full of hot air.|Jangan didengarkan. Dia cuma besar omong.
?What does the man say about Phil?
=He talks big but does nothing.
-He is too warm.
-He works behind the stage.
-He flies hot air balloons.
~full of hot air=besar omong
!Bukan soal udara panas atau balon.

m|Good morning! Lovely day, isn't it?|Selamat pagi! Harinya cerah ya?
f|Leave me alone.|Jangan ganggu aku.
m|Somebody got up on the wrong side of the bed.|Ada yang bangun-bangun sudah kesal nih.
?mi
=The woman is in a bad mood.
-The woman fell out of bed.
-The woman got up too early.
-The woman lives by herself.
~got up on the wrong side of the bed=bangun dengan suasana hati buruk
!Bukan soal sisi ranjang. Dia melihat perempuan itu sedang kesal.

f|All my plants die, but yours are beautiful.|Tanamanku mati semua, punyamu cantik-cantik.
m|My mother gave me her green thumb.|Bakat berkebunku turun dari ibuku.
?mm
=He is good at growing plants.
-He painted his thumb green.
-His mother gave him the plants.
-He uses a special kind of water.
~green thumb=pandai berkebun
!Bukan jempol yang hijau.

m|Mrs. Ortiz paid for my books when I couldn't.|Bu Ortiz membayari bukuku waktu aku tidak mampu.
f|That doesn't surprise me. She has a heart of gold.|Tidak heran. Hatinya mulia.
?What does the woman say about Mrs. Ortiz?
=She is very kind.
-She is very rich.
-She wears gold jewelry.
-She has a weak heart.
~a heart of gold=berhati mulia
!Bukan soal emas atau kekayaan.

f|Can I call you after eleven?|Boleh kutelepon lewat jam sebelas malam?
m|Of course. I'm a night owl.|Boleh. Aku memang suka tidur larut.
?mi
=He usually stays up late.
-He works at the zoo.
-He goes to bed before eleven.
-He keeps birds as pets.
~a night owl=orang yang suka tidur larut
!Tidak ada burung hantu.

m|I have an idea for the science fair.|Aku punya ide untuk pameran sains.
f|Go ahead. I'm all ears.|Silakan. Aku mendengarkan.
?wm
=She is ready to listen.
-She has large ears.
-She has heard the idea before.
-She has a hearing problem.
~I'm all ears=siap mendengarkan baik-baik
!Bukan soal ukuran telinga.

f|Could you tie this ribbon for me?|Bisa ikatkan pita ini?
m|I'd better not. I'm all thumbs.|Sebaiknya jangan. Tanganku kaku.
?mm
=He is clumsy with his hands.
-He has hurt his thumb.
-He is wearing gloves.
-He gave the ribbon away.
~all thumbs=canggung, tidak terampil
!Jangan tertukar dengan "green thumb" (pandai berkebun).

m|Would your roommate drive us to the beach?|Teman sekamarmu mau mengantar kita ke pantai?
f|Sure. He'll go anywhere at the drop of a hat.|Pasti. Diajak ke mana saja dia langsung mau.
?What does the woman say about her roommate?
=He is always ready to go.
-He dropped his hat at the beach.
-He does not like to drive.
-He needs a hat for the sun.
~at the drop of a hat=langsung, tanpa pikir panjang
!Bukan soal topi.

f|How's the new design for the robot arm?|Rancangan baru lengan robotnya bagaimana?
m|It failed the test. We're back to square one.|Gagal di pengujian. Kami mulai dari nol lagi.
?mm
=They have to start over.
-The arm should be square.
-They need one more test.
-They moved to another building.
~back to square one=mulai dari nol lagi
!Bukan soal bentuk persegi.

m|Look, about the car... well, it's a nice car, and I like it, but...|Begini, soal mobilnya... mobilnya bagus, aku suka, tapi...
f|Stop beating around the bush. What happened?|Jangan berbelit-belit. Ada apa?
?What does the woman want the man to do?
=Get to the point
-Work in the garden
-Drive more slowly
-Stop asking questions
~beating around the bush=berbelit-belit
!Bukan soal semak. Dia ingin laki-laki itu langsung ke intinya.

f|Did you know that Pam complained about you?|Kamu tahu Pam mengeluhkan kamu?
m|Yes, and she did it behind my back.|Tahu, dan dia melakukannya di belakangku.
?What does the man say about Pam?
=She did not talk to him directly.
-She was standing behind him.
-She will be back soon.
-She has a pain in her back.
~behind my back=diam-diam, tanpa sepengetahuannya
!Bukan soal posisi berdiri.

m|I finally sent Aunt May a thank-you card. It's been a year!|Akhirnya aku kirim kartu terima kasih ke Bibi May. Sudah setahun!
f|Well, better late than never.|Ya, lebih baik telat daripada tidak sama sekali.
?wm
=It was good that he sent it at all.
-He should never have sent it.
-His aunt is always late.
-He should send another card next year.
~better late than never=lebih baik terlambat daripada tidak sama sekali
!Kata "late" dan "never" dipakai lagi di pilihan yang salah.

f|I was so sad when I lost that job.|Aku sedih sekali waktu kehilangan pekerjaan itu.
m|But then you started your own company. It was a blessing in disguise.|Tapi kamu jadi mendirikan perusahaan sendiri. Itu berkah terselubung.
?mm
=Losing the job turned out well.
-The woman should wear a costume.
-The woman should look for a job.
-The company is having problems.
~a blessing in disguise=musibah yang ternyata membawa berkah
!"Disguise" biasanya penyamaran, tetapi idiom ini berarti berkah tersembunyi.

m|This watch is real gold, and it's only ten dollars.|Jam ini emas asli, cuma sepuluh dolar.
f|Do you think I was born yesterday?|Memangnya aku anak kemarin sore?
?wi
=She does not believe the man.
-Yesterday was her birthday.
-She is too young to buy it.
-She has only ten dollars.
~born yesterday=mudah ditipu, anak kemarin sore
!Bentuknya pertanyaan, tetapi maksudnya dia tidak bisa dibohongi.

f|Let's go out for seafood.|Kita makan hidangan laut di luar yuk.
m|I can't. I'm broke until payday.|Tidak bisa. Aku bokek sampai gajian.
?mm
=He has no money right now.
-His car is not working.
-He broke his arm.
-He does not eat fish.
~I'm broke=tidak punya uang
!"Broke" di sini kata sifat: bokek. Bukan bentuk lampau dari "break".

m|Weren't Lou and his brother fighting?|Bukannya Lou dan saudaranya bertengkar?
f|They buried the hatchet last summer.|Musim panas lalu mereka sudah berdamai.
?What does the woman say about Lou and his brother?
=They are friends again.
-They dug a hole in the yard.
-They have not spoken since summer.
-They lost some of their tools.
~buried the hatchet=berdamai
!Bukan mengubur kapak sungguhan.

f|Is your German getting any better?|Bahasa Jermanmu ada kemajuan?
m|It's improving by leaps and bounds.|Maju pesat.
?mm
=He is making fast progress.
-He is jumping for exercise.
-He is bound to fail.
-He has just begun to learn.
~by leaps and bounds=dengan pesat
!Bukan soal melompat.

m|Why did you buy this painting?|Kenapa kamu beli lukisan ini?
f|I don't know. It just caught my eye.|Entahlah. Menarik perhatianku saja.
?wm
=The painting attracted her attention.
-Something got into her eye.
-The painting was easy to carry.
-She painted it herself.
~caught my eye=menarik perhatian
!Matanya tidak kelilipan.

f|How do they know who took the money?|Dari mana mereka tahu siapa yang mengambil uangnya?
m|The guard caught him red-handed.|Penjaga menangkap basah dia.
?mm
=The guard saw him do it.
-The man had paint on his hands.
-The guard hurt his hand.
-The money was in a red bag.
~caught him red-handed=menangkap basah
!Bukan tangan yang merah.

m|Should I pack this flashlight?|Senter ini perlu kubawa?
f|Definitely. It'll come in handy on the trail.|Pasti. Bakal berguna di jalur pendakian.
?What does the woman say about the flashlight?
=It will be useful.
-It is easy to hold.
-It should be repaired by hand.
-It is too heavy for the trail.
~come in handy=berguna
!"Handy" berarti berguna, bukan dibuat atau dipegang dengan tangan.

f|What if they don't accept our plan?|Bagaimana kalau rencana kita tidak diterima?
m|We'll cross that bridge when we come to it.|Itu dipikirkan nanti saja kalau terjadi.
?mm
=They should not worry about it yet.
-They should take another road.
-They should plan a new bridge.
-They should cross out the plan.
~cross that bridge when we come to it=dipikirkan nanti kalau sudah terjadi
!Tidak ada jembatan. Dia mengajak tidak cemas dulu.

m|First let me tell you how we chose the name, then...|Pertama kuceritakan dulu cara kami memilih namanya, lalu...
f|Can you cut to the chase? I have a class.|Bisa langsung ke intinya? Aku ada kelas.
?What does the woman want the man to do?
=Say the main point quickly
-Run after someone
-Cut the paper in half
-Change the name
~cut to the chase=langsung ke inti
!Bukan soal memotong atau mengejar.

f|Your brother borrows your car, your clothes, your laptop.|Adikmu pinjam mobilmu, bajumu, laptopmu.
m|I draw the line at my toothbrush.|Kalau sikat gigi, tidak boleh.
?mi
=There is a limit to what he will share.
-He is good at drawing.
-He needs a new toothbrush.
-His brother never returns things on time.
~draw the line=menetapkan batas
!Bukan menggambar garis.

m|Have a wonderful year abroad!|Semoga setahunmu di luar negeri menyenangkan!
f|Thanks! Drop me a line when you have time.|Makasih! Kabari aku kalau sempat.
?What does the woman ask the man to do?
=Write to her
-Wait in line for her
-Give her a ride
-Visit her next year
~Drop me a line=kirim kabar atau surat
!"Line" di sini berarti beberapa baris tulisan, bukan antrean.

f|How often do you water the garden?|Seberapa sering kamu menyiram kebun?
m|Every other day in the summer.|Dua hari sekali kalau musim panas.
?mm
=He waters it on alternate days.
-He waters it twice a day.
-He lets others water it.
-He waters it only in the spring.
~Every other day=dua hari sekali, selang sehari
!Selang sehari, bukan dua kali sehari.

m|How does this hotel compare with the last one?|Hotel ini dibanding yang kemarin bagaimana?
f|It's a far cry from it. Look at that view!|Jauh berbeda. Lihat pemandangannya!
?wm
=This hotel is much better.
-This hotel is too far away.
-The two hotels are nearly the same.
-Someone was crying in the hall.
~a far cry from=jauh berbeda dari
!Tidak ada yang menangis. Dia memuji pemandangannya, jadi yang ini lebih bagus.

f|Can we stop for gas soon?|Bisa berhenti isi bensin sebentar lagi?
m|We'd better do it here. Stations are few and far between after this.|Sebaiknya di sini. Setelah ini pom bensin jarang sekali.
?mm
=There are not many gas stations ahead.
-Gas is cheaper farther down the road.
-The next station is not far.
-They have enough gas for the trip.
~few and far between=jarang ditemui
!Dia menyarankan isi sekarang karena nanti sulit.

m|This bread is delicious. Which bakery is it from?|Rotinya enak. Dari toko roti mana?
f|I made it from scratch.|Aku bikin sendiri dari nol.
?wm
=She baked the bread herself.
-She has a scratch on her hand.
-She bought it this morning.
-She used an old recipe book.
~from scratch=dari nol, dari bahan dasar
!Bukan goresan.

f|Do your kids like the science museum?|Anak-anakmu suka museum sains?
m|They get a kick out of the robots.|Mereka senang sekali dengan robotnya.
?What does the man say about his children?
=They enjoy the robots.
-They kicked the robots.
-They are afraid of the robots.
-They are building robots.
~get a kick out of=sangat menikmati
!Tidak ada yang menendang.

m|How are you getting along with your new lab partner?|Kamu cocok dengan rekan lab barumu?
f|We didn't get off on the right foot, but it's fine now.|Awalnya kurang mulus, tapi sekarang baik-baik saja.
?wm
=They had a bad beginning.
-He stepped on her foot.
-They still dislike each other.
-They walk to the lab together.
~get off on the right foot=memulai dengan baik
!Ada "didn't", jadi awalnya kurang baik.

f|Why did the police come to the party?|Kenapa polisi datang ke pestanya?
m|Things got out of hand.|Keadaannya tidak terkendali.
?What does the man say about the party?
=It became difficult to control.
-It ended too early.
-The police were invited.
-Someone hurt his hand.
~got out of hand=tidak terkendali
!Bukan soal tangan.

m|Is Jill mad at you?|Jill marah padamu?
f|I think so. She gave me the cold shoulder at lunch.|Sepertinya. Waktu makan siang aku dicuekin.
?What does the woman say about Jill?
=She was unfriendly to the woman.
-She caught a cold.
-She served cold meat for lunch.
-She hurt her shoulder.
~gave me the cold shoulder=bersikap dingin, mencuekkan
!Bukan bahu yang dingin.

f|Let me pay for the pizza.|Biar aku yang bayar pizzanya.
m|No, no. Let's go Dutch.|Jangan. Bayar sendiri-sendiri saja.
?What does the man suggest?
=They should each pay for themselves.
-They should eat Dutch food.
-They should travel to Holland.
-He should pay for both of them.
~go Dutch=bayar sendiri-sendiri
!Bukan soal Belanda.

m|I've told the boys to lock the door a hundred times.|Sudah seratus kali kubilang ke anak-anak untuk mengunci pintu.
f|With them, everything goes in one ear and out the other.|Kalau mereka, masuk telinga kiri keluar telinga kanan.
?What does the woman say about the boys?
=They do not pay attention.
-They cannot hear well.
-They come in by the other door.
-They have lost the key.
~goes in one ear and out the other=masuk telinga kiri keluar telinga kanan
!Pendengarannya normal, mereka hanya tidak peduli.

f|Alan forgot the meeting again.|Alan lupa rapat lagi.
m|He always has his head in the clouds.|Dia memang suka melamun.
?What does the man say about Alan?
=He is a daydreamer.
-He is a pilot.
-He is quite tall.
-He is afraid of flying.
~has his head in the clouds=suka melamun
!Bukan soal awan atau terbang.

m|How did your blind date go?|Kencan butamu bagaimana?
f|We really hit it off.|Kami langsung cocok.
?wm
=They liked each other right away.
-They had an accident.
-They had a big fight.
-They turned off the lights.
~hit it off=langsung cocok
!Terdengar seperti berkelahi, padahal artinya langsung akrab.

f|So what did the professor say in those two hours?|Jadi profesornya bilang apa selama dua jam itu?
m|In a nutshell, we need more data.|Singkatnya, kita butuh data lebih banyak.
?What does the man do?
=He gives a short summary.
-He offers the woman some nuts.
-He repeats the whole talk.
-He complains about the professor.
~In a nutshell=singkatnya
!Bukan soal kacang.

m|These light bulbs cost three times as much.|Lampu ini harganya tiga kali lipat.
f|But they'll save you money in the long run.|Tapi untuk jangka panjang lebih hemat.
?What does the woman say about the bulbs?
=They will be cheaper over time.
-They are a waste of money.
-They are good for runners.
-They should be turned off often.
~in the long run=dalam jangka panjang
!Bukan soal lari.

f|My new boss went to high school with my father!|Bos baruku ternyata teman SMA ayahku!
m|It's a small world.|Dunia memang sempit.
?mi
=It is an interesting coincidence.
-The office is too small.
-The school was in a small town.
-He knows the woman's father.
~It's a small world=dunia ini sempit
!Diucapkan waktu menemukan kebetulan yang tidak disangka.

m|Did you laugh when he fell off the chair?|Kamu tertawa waktu dia jatuh dari kursi?
f|I tried to keep a straight face, but I couldn't.|Aku berusaha menahan tawa, tapi tidak bisa.
?What did the woman do?
=She laughed.
-She fell too.
-She made the chair straight.
-She looked the other way.
~keep a straight face=menahan tawa
!"But I couldn't" berarti akhirnya dia tertawa.

f|How is the new assistant doing?|Asisten barunya bagaimana?
m|She's still learning the ropes.|Dia masih belajar seluk-beluknya.
?What does the man say about the assistant?
=She is getting used to the job.
-She is tied up at the moment.
-She climbs mountains.
-She wants to quit.
~learning the ropes=belajar seluk-beluk pekerjaan
!Bukan soal tali.

m|Should I ask her about the argument we had last year?|Perlu tidak kutanya soal pertengkaran kami tahun lalu?
f|No. Let sleeping dogs lie.|Jangan. Biarkan saja yang sudah lewat.
?What does the woman suggest?
=He should not bring up the subject.
-He should tell a lie.
-He should buy her a dog.
-He should call her in the morning.
~Let sleeping dogs lie=jangan mengungkit masalah lama
!"Lie" di sini berbaring, bukan berbohong.

f|It's after midnight!|Sudah lewat tengah malam!
m|Really? I was reading and lost track of time.|Masa? Aku membaca sampai lupa waktu.
?mm
=He did not notice how late it was.
-He lost his watch.
-He missed the last train.
-He could not find his book.
~lost track of time=lupa waktu
!"Track" di sini bukan rel kereta.

m|What happened to your trip to Peru?|Bagaimana perjalananmu ke Peru?
f|To make a long story short, I lost my passport and flew home.|Singkat cerita, pasporku hilang dan aku pulang.
?What does the woman say about her trip?
=It ended early because of a problem.
-It was longer than she wanted.
-She wrote a story about it.
-She will leave as soon as she can.
~make a long story short=singkat cerita
!Yang dipersingkat adalah ceritanya.

f|A free phone? What do I have to sign?|Ponsel gratis? Aku harus tanda tangan apa?
m|Nothing. There are no strings attached.|Tidak ada. Tanpa syarat apa pun.
?mm
=The offer has no hidden conditions.
-The phone does not need a cable.
-The phone is not working.
-The woman must pay later.
~no strings attached=tanpa syarat
!Bukan soal tali atau kabel.

m|How was the island resort?|Resor di pulau itu bagaimana?
f|Nothing to write home about.|Biasa saja.
?wm
=It was not very special.
-She forgot to send a letter.
-There was no post office.
-She was homesick there.
~Nothing to write home about=biasa saja, tidak istimewa
!Bukan soal surat.

f|How many people live in this county?|Berapa penduduk kabupaten ini?
m|Off the top of my head, I'd say sixty thousand.|Tanpa cek dulu, kira-kira enam puluh ribu.
?mm
=He is making a guess.
-He counted the people himself.
-He looked it up yesterday.
-He has a headache.
~Off the top of my head=menjawab spontan tanpa mengecek
!Bukan soal kepala.

m|How did you make a film while you were in college?|Kok bisa kamu bikin film waktu kuliah?
f|We did it on a shoestring.|Modalnya kecil sekali.
?wm
=They spent very little money.
-They filmed people's shoes.
-They tied the camera to a tree.
-They borrowed money from the college.
~on a shoestring=dengan modal sangat kecil
!Bukan soal tali sepatu.

f|Your refrigerator is making a strange noise.|Kulkasmu bunyinya aneh.
m|I know. It's on its last legs.|Iya. Umurnya tinggal sebentar.
?What does the man say about the refrigerator?
=It will probably stop working soon.
-It is missing one of its legs.
-He has just bought it.
-He is going to move it.
~on its last legs=hampir rusak, umurnya tinggal sebentar
!Bukan soal kaki kulkas.

m|Professor Shaw asks questions when you least expect it.|Profesor Shaw suka bertanya waktu kita lengah.
f|He likes to keep us on our toes.|Beliau mau kita selalu siap.
?What does the woman say about the professor?
=He wants the students to stay alert.
-He makes the students stand up.
-He teaches a dance class.
-He is taller than most students.
~keep us on our toes=membuat selalu siap dan waspada
!Bukan berjinjit atau menari.

f|You and Jeff have argued about this for weeks.|Kamu dan Jeff sudah berminggu-minggu berdebat soal ini.
m|Today we're going to settle it once and for all.|Hari ini kami selesaikan sampai tuntas.
?mm
=They will end the argument today.
-They have argued only once.
-They want everyone to join them.
-They will meet again next week.
~once and for all=sekali untuk selamanya, sampai tuntas
!"Once" di sini bukan satu kali bertengkar.

m|Dad, may I drive to Alaska with my friends?|Yah, boleh aku ke Alaska naik mobil dengan teman-teman?
f|It's out of the question. You're sixteen.|Tidak bisa. Kamu baru enam belas tahun.
?wm
=She will not allow it.
-She has no more questions.
-She did not hear the question.
-She will ask his friends' parents.
~out of the question=mustahil, tidak boleh
!"Question" di sini bukan pertanyaan. Artinya jelas tidak boleh.

f|You've started a business before, haven't you?|Kamu pernah merintis usaha kan?
m|Twice. Why?|Dua kali. Kenapa?
f|I'd like to pick your brain over lunch.|Aku mau tanya-tanya sambil makan siang.
?What does the woman want?
=The man's advice
-The man's lunch
-The man's money
-The man's old office
~pick your brain=meminta ilmu atau saran
!Bukan soal otak sungguhan.

m|I can't go on stage. I just can't!|Aku tidak bisa naik panggung. Tidak bisa!
f|Pull yourself together. You know every line.|Tenangkan dirimu. Kamu hafal semua dialognya.
?What does the woman tell the man to do?
=Calm down
-Pull the curtain
-Stand in line
-Join another group
~Pull yourself together=menenangkan diri
!Tidak ada yang ditarik.

f|How did you stop drinking coffee?|Bagaimana caramu berhenti minum kopi?
m|I quit cold turkey.|Langsung berhenti total.
?mm
=He stopped all at once.
-He drinks cold coffee now.
-He ate turkey in place of coffee.
-He has not really stopped.
~cold turkey=berhenti total sekaligus
!Bukan soal kalkun atau minuman dingin.

m|Was the award dinner special?|Makan malam penghargaannya istimewa?
f|No, just your run-of-the-mill banquet.|Tidak, cuma jamuan biasa.
?wm
=The dinner was ordinary.
-The dinner was held in an old mill.
-The dinner ran too long.
-She did not go to the dinner.
~run-of-the-mill=biasa saja
!Bukan soal penggilingan atau lari.

f|Are there any of those lunch boxes left?|Kotak makannya masih ada?
m|No, they're selling like hotcakes.|Tidak, laris manis.
?What does the man say about the lunch boxes?
=People are buying them quickly.
-They have hot cakes inside.
-They are too hot to touch.
-Nobody wants to buy them.
~selling like hotcakes=laris manis
!Bukan soal kue panas.

m|Did they train you before your first class?|Kamu dilatih dulu sebelum mengajar pertama kali?
f|Not at all. It was sink or swim.|Sama sekali tidak. Bisa tidak bisa, harus bisa.
?wm
=She had to manage without any help.
-She taught swimming first.
-She was trained near the water.
-She did not teach the class.
~sink or swim=dilepas sendiri, berhasil atau gagal
!Bukan soal berenang.

f|Can you join us for a movie?|Bisa ikut nonton?
m|I wish I could, but I'm snowed under with work.|Maunya, tapi kerjaanku menumpuk.
?mm
=He has too much to do.
-He is stuck in the snow.
-He does not like movies.
-He works outdoors.
~snowed under=kewalahan karena banyak pekerjaan
!Bukan soal salju.

m|Did anyone defend you at the meeting?|Ada yang membelamu di rapat?
f|Only Ruth. She really stuck her neck out for me.|Cuma Ruth. Dia benar-benar ambil risiko demi aku.
?What does the woman say about Ruth?
=She took a risk to help.
-She hurt her neck.
-She looked out of the window.
-She disagreed with the woman.
~stuck her neck out=mengambil risiko demi orang lain
!Bukan soal leher.

f|Have you solved the last problem?|Soal terakhir sudah terpecahkan?
m|Not yet. It's a tough nut to crack.|Belum. Soalnya susah.
?What does the man say about the problem?
=It is difficult to solve.
-It is about food.
-It was solved long ago.
-It has a small mistake in it.
~a tough nut to crack=masalah yang sulit dipecahkan
!Bukan soal kacang.

m|Do you mind if I work on the crossword with you?|Boleh aku ikut mengisi teka-teki silangnya?
f|Please do. Two heads are better than one.|Silakan. Dua kepala lebih baik daripada satu.
?wm
=She is glad to have his help.
-She has a headache.
-She would rather work alone.
-She has finished two puzzles.
~Two heads are better than one=berpikir berdua lebih baik
!Dia menerima bantuannya.

f|Why didn't they let Ted speak to the clients?|Kenapa Ted tidak boleh bicara dengan klien?
m|He's still wet behind the ears.|Dia masih hijau.
?What does the man say about Ted?
=He lacks experience.
-He has just washed his hair.
-He cannot hear very well.
-He was caught in the rain.
~wet behind the ears=masih hijau, belum berpengalaman
!Bukan soal telinga yang basah.

m|I'm going to the post office and then to see Grandpa.|Aku mau ke kantor pos, lalu menjenguk Kakek.
f|Mail this from his building and kill two birds with one stone.|Kirim ini dari gedungnya saja, sekali jalan beres dua-duanya.
?What does the woman suggest?
=Doing both things in one trip
-Taking a bird to Grandpa
-Going to the post office first
-Mailing two letters
~kill two birds with one stone=sekali jalan, dua urusan beres
!Tidak ada burung.

f|Your store stays open just for one customer?|Tokomu tetap buka demi satu pelanggan?
m|We always go the extra mile.|Kami selalu berusaha lebih.
?mm
=They do more than they have to.
-The store is a mile away.
-They deliver only to nearby homes.
-They charge extra for late hours.
~go the extra mile=berusaha lebih dari yang diminta
!Bukan soal jarak.

m|Did you reach the bank before it closed?|Sempat sampai bank sebelum tutup?
f|Just in the nick of time.|Pas-pasan.
?wm
=She got there at the last moment.
-The bank was already closed.
-A man named Nick helped her.
-She will go there tomorrow.
~in the nick of time=tepat di saat terakhir
!Tidak ada orang bernama Nick.
`);

  model("bunyi", "Bunyi yang mirip", "Pengecohnya memakai kata yang bunyinya hampir sama dengan kata di rekaman. Pegang arti seluruh kalimat, bukan satu kata.", `
m|Why couldn't Mark come along?|Kenapa Mark tidak bisa ikut?
f|He's searching for a new apartment.|Dia sedang mencari apartemen baru.
?What does the woman say about Mark?
=He is looking for a place to live.
-He has a doctor's appointment.
-He is doing research for a class.
-He is in the art department.
~searching=research;apartment=appointment;apartment=department
!Mencari apartemen berarti mencari tempat tinggal.

f|What are you doing up on the deck?|Kamu sedang apa di dek atas?
m|The captain let me steer the ship.|Kapten membolehkanku mengemudikan kapal.
?mm
=He is controlling the boat.
-He is staring at the water.
-He is feeding the sheep.
-He is climbing the stairs.
~steer=staring;ship=sheep;steer=stairs
!"Steer" berarti mengemudikan.

m|What did you have after dinner?|Kamu makan apa setelah makan malam?
f|Just a small dessert.|Cuma hidangan penutup sedikit.
?wm
=She ate something sweet.
-She drove through the desert.
-She hurt her finger.
-She went to a small concert.
~dessert=desert;dessert=concert;dinner=finger
!"Dessert" (hidangan penutup) dan "desert" (gurun) hanya beda satu huruf dan tekanan.

f|You don't sound very happy.|Suaramu kedengaran tidak senang.
m|My flight was canceled because of the fog.|Penerbanganku dibatalkan karena kabut.
?What is the man's problem?
=He could not leave because of the weather.
-He had a fight with a friend.
-He canceled dinner with a frog.
-He could not find the light.
~flight=fight;fog=frog;flight=light
!Kabut adalah cuaca, jadi pesawatnya tidak bisa berangkat.

m|Did you mail my letter?|Suratku sudah kamu kirim?
f|I put it in the box this morning.|Sudah kumasukkan ke kotak tadi pagi.
?wm
=She has sent the letter.
-She made the meal later.
-She put the ladder away.
-She lost her books this morning.
~mail=meal;letter=later;letter=ladder;box=books
!Memasukkan ke kotak pos berarti sudah mengirim.

f|Where did Peter go?|Peter ke mana?
m|He's in the lab, washing the test tubes.|Dia di lab, mencuci tabung reaksi.
?What is Peter doing?
=Cleaning equipment
-Watching television
-Taking a nap
-Tasting the food
~washing=Watching;lab=nap;test=Tasting
!Tabung reaksi adalah peralatan lab, dan dia sedang mencucinya.

m|Why is the baby crying?|Kenapa bayinya menangis?
f|I think she's hungry.|Kurasa dia lapar.
?wm
=The baby wants to eat.
-The baby is angry.
-The baby is in a hurry.
-The baby is trying to talk.
~hungry=angry;hungry=hurry;crying=trying
!"Hungry" (lapar) dan "angry" (marah) hanya beda bunyi awalnya.

f|How was the soup?|Supnya bagaimana?
m|Too salty. I left most of it in the bowl.|Terlalu asin. Sebagian besar kutinggal di mangkuk.
?mm
=He did not like the taste.
-He bought some soap.
-He lived near the ball park.
-He is sorry that it is all gone.
~soup=soap;left=lived;bowl=ball;salty=sorry
!Karena terlalu asin, dia tidak menghabiskannya.

m|Is your office near the park?|Kantormu dekat taman?
f|Yes, just past the bakery.|Ya, persis setelah toko roti.
?What does the woman say about her office?
=It is close to a bread shop.
-It is dark in the evening.
-It was in the back of the store.
-It is where she passed the test.
~bakery=back;past=passed;park=dark;just=test
!"Bakery" menjual roti. "Past" di sini berarti melewati, bukan lulus.

f|Did you reach Professor Kim?|Kamu berhasil menghubungi Profesor Kim?
m|I phoned her twice, but nobody answered.|Kutelepon dua kali, tapi tidak ada yang mengangkat.
?mm
=He could not talk to the professor.
-He found the right answer.
-The professor is rich.
-The professor told him to be nice.
~reach=rich;phoned=found;twice=nice
!"Reach" di sini berarti menghubungi.

m|You're all wet!|Kamu basah kuyup!
f|I left my umbrella on the bus.|Payungku ketinggalan di bus.
?wm
=She had nothing to keep her dry.
-She left a note for her boss.
-She was waiting for the man.
-She lifted the box on the bus.
~bus=boss;wet=waiting;left=lifted
!Payungnya tertinggal, jadi dia kehujanan.

f|Did you ever fix that lamp?|Lampunya jadi kamu perbaiki?
m|No, I need a new switch.|Belum, aku perlu sakelar baru.
?What does the man say about the lamp?
=It still does not work.
-He sent it by fax.
-He traded it for a sweet.
-It is too damp.
~fix=fax;switch=sweet;lamp=damp
!Dia masih butuh sakelar, jadi lampunya belum menyala.

m|How much was the fare to the airport?|Berapa ongkos ke bandara?
f|Thirty dollars, including the tip.|Tiga puluh dolar, termasuk tip.
?What are the speakers discussing?
=The cost of a ride
-The county fair
-A trip on a ship
-A dirty street
~fare=fair;tip=trip;Thirty=dirty
!"Fare" (ongkos) dan "fair" (pasar malam atau adil) bunyinya sama persis.

f|Can you hear the speaker from back here?|Dari belakang sini pembicaranya kedengaran?
m|Barely. Let's move closer.|Hampir tidak. Kita maju yuk.
?What does the man suggest?
=Sitting nearer to the front
-Closing the window
-Buying some clothes
-Going to a movie
~closer=Closing;closer=clothes;move=movie
!"Closer" (lebih dekat) mirip "closing" (menutup) dan "clothes" (baju).

m|What did you do with the old coat?|Jas lama itu kamu apakan?
f|I gave it to my younger cousin.|Kuberikan ke sepupuku yang lebih muda.
?What happened to the coat?
=A relative has it now.
-It was caught in a door.
-It was sold in a court.
-It is covered with dozens of cats.
~coat=caught;coat=court;cousin=dozens
!Sepupu adalah kerabat, jadi sekarang dia yang punya.

f|I can't find the new history book.|Buku sejarah yang baru tidak ketemu.
m|Ask at the desk. They may have a copy.|Tanya di meja depan. Mungkin ada satu eksemplar.
?What does the man suggest?
=Getting help at the counter
-Having a cup of coffee
-Reading a mystery
-Finishing the task alone
~copy=coffee;history=mystery;Ask=task
!"Desk" di sini meja layanan, sama dengan "counter".

m|Did the rain ruin the picnic?|Hujannya merusak piknik?
f|No, we ran to the tent and had fun anyway.|Tidak, kami lari ke tenda dan tetap asyik.
?wm
=They enjoyed the picnic in spite of the weather.
-They rented a room near the park.
-They ruined the food in the sun.
-There were ten fans at the picnic.
~tent=ten;rain=ruined;ran=rented;fun=fans
!"Anyway" berarti tetap, walaupun hujan.

f|What's that on your sleeve?|Itu apa di lengan bajumu?
m|Paint. I've been working on the fence.|Cat. Aku habis mengerjakan pagar.
?What has the man been doing?
=Painting something outdoors
-Sleeping on a bench
-Studying in France
-Walking with a pain in his leg
~sleeve=Sleeping;fence=France;working=Walking;Paint=pain
!Ada cat di lengannya karena dia mengecat pagar.

m|Why did Emma leave so early?|Kenapa Emma pulang cepat?
f|She has to catch the last train.|Dia harus mengejar kereta terakhir.
?What does the woman say about Emma?
=She does not want to miss her ride.
-She lives near the airport.
-She will be late for the class.
-She had to cash a check for a loan.
~leave=lives;last=class;catch=cash
!Kereta terakhir tidak boleh terlewat, jadi dia pulang cepat.

f|Is the pool open now?|Kolam renangnya sudah buka?
m|Not until they fill it on Monday.|Belum, baru diisi hari Senin.
?What does the man say about the pool?
=It has no water in it yet.
-It feels too cold.
-It costs a lot of money.
-It is full on Mondays.
~fill=feels;Monday=money;fill=full
!"Fill" (mengisi) mirip "feel" (terasa) dan "full" (penuh).

m|Did the plumber come?|Tukang ledingnya sudah datang?
f|Yes, and the sink works fine now.|Sudah, dan bak cucinya sekarang beres.
?What does the woman say about the sink?
=It has been repaired.
-It is covered with plums.
-The plumber thinks it is old.
-She had to pay a fine for it.
~plumber=plums;sink=thinks;fine=fine
!"Works fine" berarti berfungsi baik. "Fine" juga bisa berarti denda, itu jebakannya.

f|Where are the glasses?|Gelasnya di mana?
m|On the top shelf, next to the plates.|Di rak paling atas, sebelah piring.
?What does the man tell the woman?
=Where the dishes are kept
-How to cut the grass
-When the class will stop
-Where to find a place to sit
~glasses=grass;glasses=class;top=stop;plates=place
!Gelas dan piring termasuk "dishes".

m|How are your new boots?|Sepatu botmu yang baru bagaimana?
f|A little tight, but warm.|Agak sempit, tapi hangat.
?What does the woman say about her boots?
=They are slightly small.
-They were made for a boat.
-They look dirty in this light.
-They have been worn for years.
~boots=boat;tight=light;warm=worn
!"Tight" berarti sempit.

f|Did you like the play?|Kamu suka dramanya?
m|The cast was wonderful.|Para pemerannya luar biasa.
?mm
=The actors did a good job.
-The cost was reasonable.
-He plans to go last.
-The place was full.
~cast=cost;play=place;cast=last
!"Cast" adalah para pemain. "Cost" adalah biaya.

m|Do you want to go fishing with us?|Mau ikut memancing?
f|I'd love to, but I have a physics test.|Mau sekali, tapi aku ada ujian fisika.
?wm
=She has to prepare for an exam.
-She needs a physical checkup.
-She wants to taste the fish.
-She will be busy fixing something.
~physics=physical;test=taste;fishing=fixing
!"I'd love to, but..." selalu berarti tidak bisa.

f|Who's the man with the gray beard?|Siapa laki-laki berjanggut abu-abu itu?
m|He runs the art gallery.|Dia yang mengelola galeri seni.
?What does the man say about the other man?
=He manages a place that shows paintings.
-He feeds the birds every day.
-He gets a good salary.
-He got a great deal on a car.
~beard=birds;gallery=salary;gray=great
!"Run" di sini berarti mengelola, bukan berlari.

m|My back has been sore all week.|Punggungku pegal seminggu ini.
f|Then don't lift those bags.|Kalau begitu jangan angkat tas-tas itu.
?What does the woman tell the man?
=Not to pick up the bags
-Not to leave the bags behind
-To turn left at the bank
-To pack before the trip
~lift=left;bags=bank;back=pack;lift=leave
!"Lift" (mengangkat) mirip "left" (kiri).

f|Is Tom still working at the bank?|Tom masih kerja di bank?
m|No, he's a pilot now.|Tidak, sekarang dia pilot.
?What does the man say about Tom?
=He flies planes.
-He is polite to everyone.
-He is a private person.
-He is walking to the bank.
~pilot=polite;pilot=private;working=walking
!"Pilot" dan "polite" (sopan) hanya beda tekanan dan vokal akhir.

m|Did you hear the thunder last night?|Semalam dengar guntur?
f|No, I was sound asleep.|Tidak, aku tidur pulas.
?wm
=The storm did not wake her up.
-She was under the bed.
-She was south of the city.
-She heard a sound on the ship.
~thunder=under;sound=south;asleep=ship
!"Sound asleep" berarti tidur nyenyak, bukan mendengar suara.

f|What time does the store close?|Jam berapa tokonya tutup?
m|It's hard to say. It's a holiday.|Susah dipastikan. Ini hari libur.
?mm
=He is not certain about the hours.
-He heard about a new store.
-He has a stiff hand today.
-He bought clothes for the holiday.
~hard=heard;close=clothes;say=today
!"It's hard to say" berarti tidak yakin.

m|Is there any bread left?|Rotinya masih ada?
f|Only the crust.|Tinggal pinggirannya.
?wm
=Most of the bread is gone.
-She crossed the bridge.
-She has read the book.
-The bird flew to the left.
~crust=crossed;bread=read;bread=bird
!Tinggal pinggirannya berarti hampir habis.

f|Why did you turn off the heat?|Kenapa pemanasnya kamu matikan?
m|The room was getting too warm.|Ruangannya jadi terlalu hangat.
?What does the man say about the room?
=It was uncomfortable.
-It had a worm in it.
-It was hit by a truck.
-It needs a new broom.
~warm=worm;heat=hit;room=broom
!"Warm" (hangat) dan "worm" (cacing) beda vokalnya.

m|What did the vet say about your dog?|Apa kata dokter hewan soal anjingmu?
f|He'll be running again in a week.|Seminggu lagi dia sudah bisa lari.
?What does the woman say about her dog?
=He will get well soon.
-He is too weak to eat.
-He is wet from the rain.
-He dug a hole last week.
~week=weak;vet=wet;dog=dug
!"Week" (minggu) dan "weak" (lemah) bunyinya sama, artinya jauh.

f|Shall I give you some more rice?|Kutambah nasinya ya?
m|No, thanks. I'm full.|Tidak, makasih. Aku kenyang.
?mm
=He has had enough to eat.
-He won the race.
-He is a fool.
-He wants the price to rise.
~rice=race;full=fool;rice=price
!"Full" (kenyang) dan "fool" (bodoh) hampir sama bunyinya.

m|Did Sue like the pearls?|Sue suka mutiaranya?
f|She wore them all evening.|Dia pakai semalaman.
?What does the woman imply?
=Sue was pleased with the gift.
-Sue ate a pear in the evening.
-Sue was worn out.
-Sue wrote to them.
~pearls=pear;wore=worn;wore=wrote
!Dipakai semalaman berarti dia suka.

f|I'm waiting for the mail.|Aku menunggu kiriman surat.
m|The truck just pulled up.|Truknya baru saja berhenti di depan.
?mm
=The mail is arriving now.
-The male students have left.
-He fell in the pool.
-The track team just finished.
~mail=male;truck=track;pulled=pool
!"Pull up" berarti berhenti di depan tempat tujuan.

m|I thought you were on a diet.|Kukira kamu sedang diet.
f|I am. This cake is for my niece.|Memang. Kue ini buat keponakanku.
?wm
=Someone else will eat the cake.
-She thinks the cake is nice.
-Her knees hurt from running.
-She will try it tomorrow.
~niece=nice;niece=knees;diet=try it
!"Niece" (keponakan perempuan) mirip "nice" dan "knees".

f|Did they find the lost hikers?|Pendaki yang hilang sudah ditemukan?
m|Yes, in a cave near the lake.|Sudah, di gua dekat danau.
?mm
=The hikers have been located.
-The hikers gave up near the top.
-The hikers like to go there.
-The bikers were lost.
~cave=gave;lake=like;hikers=bikers
!"Lost" dipakai lagi di pilihan lain, padahal mereka sudah ditemukan.

m|Is the soccer field dry enough?|Lapangan bolanya sudah cukup kering?
f|No, there's mud everywhere.|Belum, di mana-mana lumpur.
?What does the woman say about the field?
=It is too wet for a game.
-Everyone there is mad.
-It was filled with flowers.
-It is a long drive from here.
~mud=mad;field=filled;dry=drive
!"Mud" (lumpur) dan "mad" (marah) beda vokalnya.

f|Where did you buy that pen?|Pena itu beli di mana?
m|It was a gift from my students.|Itu hadiah dari murid-muridku.
?What does the man say about the pen?
=His students gave it to him.
-He found it in a pan.
-He left it at the stadium.
-It got stuck in his pocket.
~pen=pan;gift=left;students=stadium;students=stuck
!Itu hadiah, jadi dia tidak membelinya.

m|How was the test?|Ujiannya bagaimana?
f|I guessed on half of it.|Separuhnya aku menebak.
?wi
=She did not know many of the answers.
-She was a guest at the party.
-She tasted half of the cake.
-She has to rest today.
~guessed=guest;test=tasted;test=rest
!"Guessed" (menebak) dan "guest" (tamu) bunyinya sama persis.

f|Is anyone using this seat?|Kursi ini dipakai orang?
m|No, go right ahead.|Tidak, silakan saja.
?mm
=The woman may sit there.
-The woman should turn right.
-He has a sheet of paper.
-He hit his head.
~seat=sheet;ahead=head;right=right
!"Go right ahead" berarti silakan. Tidak ada belok kanan.

m|How do I get to the clinic?|Ke klinik lewat mana?
f|Walk two blocks and cross the bridge.|Jalan dua blok lalu seberangi jembatan.
?What does the woman do?
=She gives the man directions.
-She tells the man to work harder.
-She offers the man some bread.
-She shows the man her clean black shoes.
~Walk=work;bridge=bread;blocks=black;clinic=clean
!"Walk" (jalan) dan "work" (kerja) sering tertukar.

f|You're holding your arm funny.|Lenganmu kok begitu.
m|I fell on the ice on my way here.|Aku jatuh di es waktu ke sini.
?What happened to the man?
=He slipped outside.
-He got something in his eyes.
-He felt warm all day.
-He was in the army.
~ice=eyes;fell=felt;arm=army
!Jatuh di es berarti terpeleset.

m|Did you choose a color for the walls?|Sudah pilih warna untuk dindingnya?
f|I'm leaning toward pale green.|Aku condong ke hijau muda.
?wm
=She will probably pick a light color.
-She is learning to paint.
-She spilled a pail of water.
-She is standing against the wall.
~leaning=learning;pale=pail;walls=wall
!"Lean toward" di sini berarti cenderung memilih.

f|Is the meeting still on Thursday?|Rapatnya tetap hari Kamis?
m|No, they moved it up to Tuesday.|Tidak, dimajukan ke Selasa.
?mm
=The meeting will be earlier.
-The meeting lasts two days.
-He was thirsty after the meeting.
-He saw a movie on Tuesday.
~Tuesday=two days;Thursday=thirsty;moved=movie
!"Move up" berarti dimajukan.

m|What's burning?|Apa yang gosong?
f|I left the toast in too long.|Rotinya kelamaan kupanggang.
?wm
=She cooked the bread too much.
-She was born a long time ago.
-She lost her coat.
-She has a toe that hurts.
~burning=born;toast=lost;toast=toe
!"Toast" adalah roti panggang.

f|Does Ted ever call home?|Ted pernah menelepon ke rumah?
m|Every Sunday, without fail.|Setiap Minggu, tidak pernah absen.
?mm
=Ted calls his family every week.
-Ted failed a class on Sunday.
-Ted feels cold at home.
-Ted fell some days ago.
~fail=failed;call=cold;fail=fell;Sunday=some days
!"Without fail" berarti pasti, tidak ada hubungannya dengan gagal.

m|When did that cough start?|Batukmu mulai kapan?
f|Since the camping trip.|Sejak kemping.
?wm
=She got sick when she was camping.
-She left her cap at the camp.
-She drank a cup of coffee.
-She was on campus all day.
~cough=coffee;camping=campus;trip=cap
!"Cough" (batuk) mirip bunyi awal "coffee".

f|I need to weigh this package.|Aku perlu menimbang paket ini.
m|There's a scale in the back.|Ada timbangan di belakang.
?mm
=The woman can use the scale.
-The woman should wait outside.
-The package is for a school.
-The packers are on their way.
~weigh=wait;scale=school;package=packers;weigh=way
!"Weigh" (menimbang) dan "way" (jalan) bunyinya sama persis.

m|Did the boss like your plan?|Bosmu suka rencanamu?
f|He thought it was sensible.|Menurutnya masuk akal.
?What does the woman say about her boss?
=He considered the plan reasonable.
-He is a sensitive person.
-He taught her to play.
-He sent the plants back.
~sensible=sensitive;thought=taught;plan=plants
!"Sensible" (masuk akal) sering tertukar dengan "sensitive" (peka).

f|What's the matter with the car?|Mobilnya kenapa?
m|The battery is dead.|Akinya mati.
?What does the man say about the car?
=It will not start.
-It needs a better driver.
-Its owner is in debt.
-It was hit by a cart.
~battery=better;dead=debt;car=cart
!Aki mati berarti mobilnya tidak bisa dinyalakan.

m|Did your team win the debate?|Timmu menang debat?
f|We tied for first place.|Kami seri di tempat pertama.
?What does the woman say about her team?
=It shared the top position.
-It tried for the first time.
-It lost because everyone was tired.
-It was given the wrong date.
~tied=tried;tied=tired;debate=date
!"Tied for first" berarti juara bersama.

f|Can I use your ruler?|Boleh pinjam penggarismu?
m|Sorry, I lent it to Ruth.|Maaf, sudah kupinjamkan ke Ruth.
?mm
=Someone else has it now.
-It is on the roof.
-He knows the rules.
-He bent it by accident.
~Ruth=roof;ruler=rules;lent=bent
!"Ruth" nama orang, bunyinya mirip "roof" (atap).

m|Where will you be this summer?|Musim panas ini kamu di mana?
f|On a farm, picking berries.|Di pertanian, memetik buah beri.
?What will the woman do this summer?
=Gather fruit
-Work for a law firm
-Pack boxes in a library
-Bury some seeds
~farm=firm;picking=Pack;berries=Bury;berries=library
!"Farm" (pertanian) dan "firm" (kantor) beda vokalnya.

f|What did the dentist tell you?|Apa kata dokter gigi?
m|I have to come back for a filling.|Aku harus balik lagi untuk ditambal.
?mm
=He needs more work on his teeth.
-He is feeling much better.
-He fell on his back.
-He has to go to a dance.
~filling=feeling;filling=fell;dentist=dance
!"Filling" (tambalan gigi) mirip "feeling" (merasa).

m|Is Kim still in bed?|Kim masih tidur?
f|No, she's sweeping the porch.|Tidak, dia lagi menyapu teras.
?What is Kim doing?
=Cleaning
-Sleeping
-Weeping
-Speaking to someone
~sweeping=Sleeping;sweeping=Weeping;sweeping=Speaking
!"Sweeping" (menyapu) mirip "sleeping" (tidur) dan "weeping" (menangis).

f|You're limping. What happened?|Jalanmu pincang. Kenapa?
m|I got a blister from these shoes.|Kakiku lecet karena sepatu ini.
?What is the man's problem?
=His foot is sore.
-His sister lost her shoes.
-He has to choose a pair.
-He is waiting for a list.
~blister=sister;shoes=choose;blister=list
!"Blister" berarti lecet atau melepuh.

m|How was the drive over the mountain?|Perjalanan lewat gunungnya bagaimana?
f|Awful. The road was all curves.|Parah. Jalannya berkelok-kelok.
?What does the woman say about the road?
=It was not straight.
-It was full of cars.
-It was covered with leaves.
-It was wide all the way.
~curves=covered;curves=cars;road=wide
!"Curves" berarti tikungan.

f|Did you get the lights to work?|Lampunya sudah bisa menyala?
m|Yes, it was only a loose wire.|Sudah, ternyata cuma kabel kendur.
?mm
=He found a small problem and fixed it.
-He will lose weight.
-He works late at night.
-He was wearing a loose shirt.
~loose=lose;lights=late;wire=wearing
!"Loose" (kendur) dan "lose" (kehilangan) beda bunyi akhirnya.

m|Would you hang this picture for me?|Bisa gantungkan gambar ini?
f|Sure. Hand me the hammer.|Boleh. Sini palunya.
?What does the woman want?
=A tool
-A ham sandwich
-A pitcher of water
-A better camera
~hammer=ham;picture=pitcher;hammer=camera
!Palu adalah alat ("tool").

f|Why is the hall so quiet?|Kenapa aulanya sepi sekali?
m|The choir already left for the concert.|Paduan suaranya sudah berangkat ke konser.
?What does the man say about the singers?
=They have gone.
-They are being quiet.
-They bought dessert.
-They are in the wrong hole.
~choir=quiet;concert=dessert;hall=hole
!"Choir" (paduan suara) mirip "quiet" (sepi).

m|I'd like to thank you for the lovely gift.|Terima kasih ya untuk hadiahnya yang cantik.
f|I'm glad the size was right.|Syukurlah ukurannya pas.
?What can be inferred about the gift?
=It fits the man.
-It was made of glass.
-It was left on a tank.
-It is too light for him.
~glad=glass;thank=tank;right=light
!Ukurannya pas, jadi hadiahnya mungkin pakaian yang muat.

f|How did the two cars crash?|Kok bisa dua mobil itu bertabrakan?
m|One of the drivers ran the red light.|Salah satu sopirnya menerobos lampu merah.
?What does the man say about the accident?
=A driver did not stop.
-A diver was hurt.
-The driver had read all night.
-The cars were bought for cash.
~drivers=diver;light=night;crash=cash;red=read
!"Run a red light" berarti menerobos lampu merah.

m|Is the tea ready?|Tehnya sudah siap?
f|Let it steep a few more minutes.|Diamkan beberapa menit lagi.
?What does the woman tell the man to do?
=Wait a little longer
-Step to one side
-Sleep for a few minutes
-Read about tea
~steep=Step;steep=Sleep;ready=Read
!"Steep" di sini berarti merendam daun teh.

f|Did you talk to the landlord about the noise?|Kamu sudah bicara dengan pemilik rumah soal berisiknya?
m|Yes, he promised to replace the pump.|Sudah, dia janji mengganti pompanya.
?mm
=The owner will put in a new machine.
-The owner lost his place.
-The owner is a prominent lawyer.
-The owner hurt his nose.
~replace=place;promised=prominent;noise=nose
!Pompanya yang akan diganti, supaya tidak berisik.

m|What's all this sand doing on the floor?|Kenapa banyak pasir di lantai?
f|The kids just came back from the beach.|Anak-anak baru pulang dari pantai.
?What does the woman imply?
=The children brought the sand in.
-The children are sitting on a bench.
-The children sent some flowers.
-The children ate a peach.
~beach=bench;sand=sent;floor=flowers;beach=peach
!Mereka pulang dari pantai, jadi pasirnya terbawa.

f|Did Bob pass the bar exam?|Bob lulus ujian pengacara?
m|He won't know until the letter arrives.|Dia belum tahu sampai suratnya datang.
?What does the man say about Bob?
=He is waiting for the result.
-He will drive there later.
-He passed a bar on the way.
-He wants a new ladder.
~letter=later;arrives=drive;letter=ladder;pass=passed
!"Won't know until" berarti belum tahu sampai suratnya datang.

m|Can you make it to my recital?|Kamu bisa datang ke resitalku?
f|I'll be there if my shift ends by six.|Aku datang kalau giliran kerjaku selesai jam enam.
?wm
=She may have to work.
-She will meet him on a ship.
-She has been sick all day.
-She lost the receipt.
~shift=ship;six=sick;recital=receipt
!"Shift" adalah giliran kerja. Ada "if", jadi belum pasti.

f|How do you like your coffee?|Kopimu mau bagaimana?
m|Black, with a little sugar.|Hitam, dengan sedikit gula.
?mm
=He does not want any milk in it.
-He has a bad cough.
-He lost his little finger.
-He wants a bigger block of ice.
~coffee=cough;sugar=finger;Black=block
!Kopi hitam berarti tanpa susu.

m|Is the hill hard to climb?|Bukitnya susah didaki?
f|It's steeper than it looks.|Lebih curam daripada kelihatannya.
?What does the woman say about the hill?
=It is not easy to go up.
-It is a good place to sleep.
-It takes a week to heal.
-It has a lake at the top.
~steeper=sleep;hill=heal;looks=lake
!"Steep" berarti curam.

f|Do you have the notes from Tuesday?|Kamu punya catatan hari Selasa?
m|I was absent, but Walt took some.|Aku tidak masuk, tapi Walt mencatat.
?What does the man suggest?
=The woman can ask Walt.
-The woman should vote today.
-The woman should wait two days.
-The woman should take the salt.
~Walt=salt;notes=vote;Tuesday=two days
!"Walt" nama orang. Dia yang punya catatannya.

m|What did you think of the speech?|Menurutmu pidatonya bagaimana?
f|He should have been brief.|Mestinya dia singkat saja.
?wm
=The speech was too long.
-The speaker was very brave.
-The speaker could not breathe.
-She will spend a week at the beach.
~brief=brave;brief=breathe;speech=beach
!"Should have been brief" berarti kenyataannya terlalu panjang.

f|What are those holes in your sweater?|Lubang-lubang di sweatermu itu kenapa?
m|Moths got into my closet.|Ngengat masuk ke lemariku.
?mm
=Insects damaged his clothes.
-He is good at math.
-He was sweating all month.
-He closed the door on it.
~Moths=math;Moths=month;closet=closed;sweater=sweating
!"Moth" (ngengat) mirip "math" dan "month".

m|Where can I leave my bike?|Sepedaku bisa ditaruh di mana?
f|Lock it to the rack behind the gym.|Kunci saja di rak belakang gedung olahraga.
?What does the woman tell the man to do?
=Secure his bicycle
-Look behind the rock
-Buy some jam
-Live near the lake
~rack=rock;Lock=Look;gym=jam;leave=Live
!"Lock" berarti mengunci. Bunyinya mirip "look" (lihat).

f|Did you apply for the loan?|Kamu sudah mengajukan pinjamannya?
m|The bank said I don't earn enough.|Kata bank penghasilanku tidak cukup.
?What does the man imply?
=He could not borrow the money.
-He lives alone near the bank.
-He learned enough about banks.
-He burned the supply of paper.
~loan=alone;earn=learned;earn=burned;apply=supply
!Penghasilan tidak cukup berarti pinjamannya ditolak.

m|Does this jacket come in a medium?|Jaket ini ada ukuran sedang?
f|No, that's the last one we have in stock.|Tidak, itu satu-satunya yang tersisa.
?wm
=The store has only that size.
-The jacket was put on sale last week.
-The jacket was packed in a sock.
-The man should try a medicine.
~stock=sock;medium=medicine;last=last;jacket=packed
!"In stock" berarti tersedia di toko.

f|You sound terrible!|Suaramu parah!
m|I yelled too much at the game.|Aku kebanyakan teriak di pertandingan.
?mm
=He lost his voice.
-He prefers the yellow one.
-He lost the game.
-He came in the back door.
~yelled=yellow;game=came;much=back;game=game
!Teriak terlalu banyak membuat suaranya serak.

m|What is the crew doing down there?|Awak kapalnya sedang apa di bawah sana?
f|They're loading the crates.|Mereka memuat peti-peti.
?What are the men doing?
=Putting boxes on a ship
-Waiting for the grades
-Reading a loud speech
-Growing grapes
~crates=grades;loading=loud;crew=Growing;crates=grapes
!"Crate" adalah peti kayu.

f|Is Professor Dunn's class hard?|Kelas Profesor Dunn susah?
m|He grades fairly, but he assigns a lot.|Nilainya adil, tapi tugasnya banyak.
?What does the man say about the class?
=There is much work to do.
-The professor signs every paper.
-The class meets at a fair.
-There is a great parking lot.
~assigns=signs;fairly=fair;grades=great;lot=lot
!"Assign" (memberi tugas) mirip "sign" (tanda tangan).

m|How was the weather on the coast?|Cuaca di pantai bagaimana?
f|It was so foggy we could hardly see the ocean.|Kabutnya tebal sampai laut hampir tidak kelihatan.
?wm
=The view was not clear.
-They saw some frogs.
-The coats were heavy.
-They put lotion on their hands.
~foggy=frogs;coast=coats;ocean=lotion
!"Hardly" berarti hampir tidak.

f|Shall I throw out these papers?|Kertas-kertas ini kubuang saja?
m|Wait, I need the ones that are stapled.|Tunggu, yang distaples masih kuperlukan.
?mm
=He wants to keep some of the papers.
-He will wash the table.
-He needs some pepper.
-He is on a new diet to lose weight.
~stapled=table;papers=pepper;Wait=weight
!Hanya yang distaples yang mau disimpan.

m|Where's the fire extinguisher?|Alat pemadamnya di mana?
f|On the wall by the stove.|Di dinding dekat kompor.
?Where is the extinguisher?
=In the kitchen
-Near the tire store
-Under the stairs
-Behind the waterfall
~stove=store;fire=tire;stove=stairs;wall=waterfall
!Kompor ada di dapur.

f|Why did you quit the band?|Kenapa kamu keluar dari band?
m|I couldn't stand the late hours.|Aku tidak tahan jam malamnya.
?mm
=The schedule did not suit him.
-He sat down for an hour.
-He was at the bend in the road.
-He heard a quiet sound.
~hours=hour;band=bend;stand=sound;quit=quiet
!"Can't stand" berarti tidak tahan, bukan tidak bisa berdiri.

m|This knife won't cut the bread.|Pisau ini tidak mempan buat rotinya.
f|Try the sharper one in the drawer.|Coba yang lebih tajam di laci.
?What does the woman suggest?
=Using another knife
-Drawing a chart
-Finding a better shop
-Traveling by night
~drawer=Drawing;sharper=shop;knife=night;sharper=chart
!"Drawer" (laci) mirip "drawing" (menggambar).

f|Did they ever catch the thief?|Pencurinya jadi tertangkap?
m|Yes, he tried to sell the ring.|Ya, dia mencoba menjual cincinnya.
?What does the man say about the thief?
=The police have him now.
-He was put in a cell with his chief.
-He heard the phone ring.
-He was tired and could not catch the train.
~thief=chief;sell=cell;tried=tired;ring=ring
!"Sell" (menjual) dan "cell" (sel) bunyinya sama.

m|Do you know the name of that tune?|Kamu tahu judul lagu itu?
f|No, but my mother used to hum it.|Tidak, tapi dulu ibuku suka menyenandungkannya.
?wm
=She has heard the song before.
-Her mother is not at home.
-She visited the town with her mother.
-She will turn it off soon.
~hum=home;tune=town;tune=turn
!"Hum" berarti bersenandung.

f|Why are you so late?|Kenapa kamu telat sekali?
m|I had a flat tire on the bridge.|Banku kempes di jembatan.
?What happened to the man?
=He had trouble with his car.
-He was too tired to drive.
-He lost his flight ticket.
-He had to put out a fire.
~tire=tired;flat=flight;tire=fire
!"Flat tire" berarti ban kempes.

m|Is the professor in?|Profesornya ada?
f|She just stepped out for lunch.|Baru saja keluar makan siang.
?What does the woman say about the professor?
=She is not here at the moment.
-She stopped the launch.
-She slept through lunch.
-She fell on the steps.
~stepped=stopped;lunch=launch;stepped=slept;stepped=steps
!"Lunch" (makan siang) dan "launch" (peluncuran) beda vokalnya.

f|Have you read the whole contract?|Kontraknya sudah kamu baca semua?
m|Only the first part. The print is tiny.|Baru bagian awal. Tulisannya kecil sekali.
?mm
=The words are hard to see.
-The contact is not in his phone.
-The printer is out of ink.
-The hole is in the first page.
~contract=contact;print=printer;whole=hole
!"Print" di sini berarti huruf cetaknya.

m|What did the judge decide?|Hakimnya memutuskan apa?
f|He had to pay a fine.|Dia harus bayar denda.
?What happened to the man they are talking about?
=He was ordered to give money.
-He felt fine after the trial.
-He found the page.
-He had to stand beside the judge.
~fine=fine;pay=page;decide=beside;fine=found
!"Fine" di sini berarti denda, bukan baik-baik saja.

f|I can't reach the top cabinet.|Aku tidak sampai ke lemari atas.
m|Here, stand on this stool.|Ini, naik ke bangku ini.
?What does the man do?
=He gives the woman something to stand on.
-He gives the woman a new tool.
-He tells the woman to look at the tall building.
-He shows the woman a rich person's cabin.
~stool=tool;stool=tall;reach=rich;cabinet=cabin
!"Stool" adalah bangku kecil tanpa sandaran.

m|How did the garden survive the winter?|Kok kebunnya bisa bertahan di musim dingin?
f|We covered the roses with straw.|Mawarnya kami tutup dengan jerami.
?wm
=They protected the plants.
-They discovered a new flower.
-They threw stones over the wall.
-They stored the hose in the garage.
~covered=discovered;straw=threw;straw=stored;roses=hose
!Menutup dengan jerami berarti melindungi dari dingin.

f|Why isn't Sarah eating?|Kenapa Sarah tidak makan?
m|She had her wisdom teeth pulled.|Gigi bungsunya baru dicabut.
?What does the man say about Sarah?
=She has been to the dentist.
-She is with him in the pool.
-She is a wise teacher.
-She is full.
~pulled=pool;wisdom=wise;teeth=teacher;pulled=full
!Cabut gigi dilakukan dokter gigi.

m|Did the package arrive safely?|Paketnya sampai dengan selamat?
f|The corner was bent, but nothing broke.|Sudutnya penyok, tapi tidak ada yang pecah.
?wm
=The contents were not damaged.
-She sent the package to the bank.
-She has no money because she is broke.
-She keeps the package in a safe.
~bent=bank;broke=broke;safely=safe
!"Bent" berarti bengkok atau penyok.

f|Are you going to press charges?|Kamu mau menuntut?
m|No, he said he was sorry, and I believe him.|Tidak, dia sudah minta maaf, dan aku percaya.
?mm
=He has forgiven the other person.
-He plans to leave with him.
-He will charge his phone.
-He is reading a sad story.
~believe=leave;charges=charge;sorry=story;said=sad
!Dia percaya permintaan maafnya, jadi tidak menuntut.

m|What's the baby playing with?|Bayinya main apa?
f|Just some wooden blocks.|Cuma balok kayu.
?wm
=The baby has a safe toy.
-The baby is in the woods.
-The baby broke the clock.
-The baby is paying attention.
~wooden=woods;blocks=clock;playing=paying
!Balok kayu adalah mainan.

f|Can you see the parade from your window?|Dari jendelamu paradenya kelihatan?
m|Only if I lean way out.|Cuma kalau aku menjulurkan badan.
?mm
=It is not easy to see it.
-He won a prize at the parade.
-He is waiting outside.
-He learned about it on the way.
~window=won;way=waiting;lean=learned;parade=parade
!Harus menjulurkan badan berarti susah melihatnya.

m|How do you keep the floor so shiny?|Kok lantainya bisa mengilap begini?
f|I wax it twice a month.|Kupoles lilin dua kali sebulan.
?What does the woman do?
=She polishes the floor regularly.
-She walks on it for two weeks.
-She washes flour off the table.
-She opens her mouth twice.
~wax=weeks;floor=flour;month=mouth;wax=walks
!"Wax" berarti memoles dengan lilin.

f|Did the council approve the new bus route?|Dewan kota menyetujui rute bus baru?
m|They'll vote on it at the next session.|Mereka memutuskannya lewat suara di sidang berikutnya.
?mm
=No decision has been made yet.
-The boat has a new route.
-The bus needs a new root.
-The council gave everyone good advice.
~vote=boat;route=root;council=council
!"Vote" (pemungutan suara) mirip "boat" (perahu).

m|Did you bring your swimsuit?|Kamu bawa baju renang?
f|No, I heard the lake was still frozen.|Tidak, kudengar danaunya masih beku.
?wi
=It is too cold to swim.
-She is late for the race.
-She hurt her nose.
-She chose a different suit.
~lake=late;heard=hurt;frozen=chose;frozen=nose
!Danau yang masih beku tidak bisa dipakai berenang.

f|Is this cheese from the farmers' market?|Keju ini dari pasar petani?
m|No, a colleague of mine makes it.|Bukan, rekan kerjaku yang bikin.
?What does the man say about the cheese?
=Someone he works with made it.
-He got it at the college cafeteria.
-He bought it for a cheap price.
-It is a mild kind of milk.
~colleague=college;cheese=cheap;makes=milk;mine=mild
!"Colleague" (rekan kerja) mirip "college" (kampus).

m|Will the court hear the case today?|Pengadilan menyidangkan kasusnya hari ini?
f|The jury hasn't been chosen yet.|Jurinya belum dipilih.
?wi
=The trial cannot begin now.
-The jewelry has not been found.
-The coat is in a suitcase.
-The judge has frozen hands.
~jury=jewelry;court=coat;case=suitcase;chosen=frozen
!"Jury" (juri) mirip "jewelry" (perhiasan).

f|How did you hurt your thumb?|Jempolmu kenapa?
m|I got it caught in the drawer.|Terjepit di laci.
?What happened to the man?
=He had a small accident.
-He was drawing a picture.
-He caught a bad cold.
-He was hit by a drum.
~drawer=drawing;caught=caught;thumb=drum
!Terjepit laci adalah kecelakaan kecil.

m|The new mayor seems very popular.|Walikota barunya kelihatan disukai.
f|Yes, he won by a large margin.|Ya, dia menang telak.
?What does the woman say about the mayor?
=He got far more votes than the others.
-He owns a large mansion.
-He owes money to many people.
-He was the only one at the march.
~margin=mansion;mayor=many;won=one;margin=march
!"By a large margin" berarti selisih suaranya jauh.

f|Are the peaches ripe?|Persiknya sudah matang?
m|Not yet. They still feel firm.|Belum. Masih keras.
?mm
=The fruit needs more time.
-The farm is still far away.
-The beaches are not open.
-The man has to fill out a form.
~firm=farm;peaches=beaches;feel=fill;firm=form
!"Firm" berarti masih keras, jadi belum matang.

m|Can I borrow your notes from biology?|Boleh pinjam catatan biologimu?
f|If you can read my writing.|Kalau kamu bisa baca tulisanku.
?wi
=Her handwriting is not neat.
-She has already apologized.
-She was riding a red horse.
-She wrote to the boat owner.
~biology=apologized;writing=riding;read=red;notes=boat
!"If you can read my writing" berarti tulisannya sulit dibaca.

f|Why did the plane turn around?|Kenapa pesawatnya putar balik?
m|One of the passengers fainted.|Salah satu penumpangnya pingsan.
?mm
=Someone on board was ill.
-The plane had just been painted.
-The messenger was late.
-There was a plan to go around town.
~fainted=painted;passengers=messenger;plane=plan;turn=town
!"Fainted" (pingsan) mirip "painted" (dicat).

m|Would you like to sit by the aisle?|Mau duduk di dekat lorong?
f|I'd prefer the window, so I can sleep.|Aku lebih suka dekat jendela, supaya bisa tidur.
?What does the woman want to do?
=Rest during the trip
-Visit the island
-Slip through the window
-Wait for the wind to stop
~aisle=island;sleep=Slip;window=wind
!"Aisle" (lorong) mirip "isle" atau "island" (pulau).

f|Where's the new intern?|Anak magang yang baru di mana?
m|Upstairs, filing the reports.|Di atas, mengarsipkan laporan.
?What is the intern doing?
=Putting papers in order
-Filling a glass
-Reporting a fire
-Flying to the airport
~filing=Filling;reports=airport;filing=Flying;filing=fire
!"Filing" (mengarsipkan) mirip "filling" (mengisi) dan "flying" (terbang).

m|Do you know how to get wine out of a carpet?|Kamu tahu cara menghilangkan noda anggur di karpet?
f|Try pouring salt on it right away.|Coba langsung ditaburi garam.
?What does the woman tell the man?
=How to remove a stain
-Where the car was parked
-How to sew a white shirt
-How to pour the wine
~carpet=car;right=white;pouring=pour
!Noda anggur bisa diangkat dengan garam.

f|This path is really narrow.|Jalan setapaknya sempit sekali.
m|Stay close to the ledge and don't look down.|Tetap dekat tebing, dan jangan lihat ke bawah.
?What does the man tell the woman to do?
=Be careful
-Stop at the bath house
-Close the big gate at the edge
-Look for a book downtown
~path=bath;close=Close;ledge=edge;look=book;down=downtown
!Dia memperingatkan karena jalannya sempit dan berbahaya.

m|How does Lena stay so thin?|Kok Lena bisa tetap langsing?
f|She cycles to the office every morning.|Dia bersepeda ke kantor tiap pagi.
?What does the woman say about Lena?
=She exercises regularly.
-She is often sick in the morning.
-She thinks the officer is kind.
-She has seen the play twice.
~thin=thinks;cycles=sick;office=officer;office=often;stay=play
!Bersepeda tiap pagi adalah olahraga rutin.

f|Did you see the comet last night?|Semalam lihat kometnya?
m|No, the sky was too hazy.|Tidak, langitnya terlalu berkabut.
?mm
=He was not able to see it.
-He was too lazy to go outside.
-He was busy all night.
-He made a comment about it.
~hazy=lazy;hazy=busy;comet=comment
!"Hazy" (berkabut tipis) mirip "lazy" (malas) dan "busy" (sibuk).

m|What does your uncle do for a living?|Pamanmu kerjanya apa?
f|He raises cattle in Montana.|Dia beternak sapi di Montana.
?What does the woman say about her uncle?
=He has a ranch.
-He races cars in the mountains.
-He boils water in a kettle.
-He is leaving for the mountains.
~raises=races;Montana=mountains;cattle=kettle;living=leaving
!"Cattle" adalah sapi ternak. "Kettle" adalah ceret.

f|Your suitcase looks heavy.|Kopermu kelihatan berat.
m|It has wheels, so it's no bother.|Ada rodanya, jadi tidak repot.
?mm
=The bag is easy to move.
-His brother will carry the bag.
-He sees some whales.
-He will be there in a while.
~bother=brother;wheels=whales;wheels=while
!"No bother" berarti tidak merepotkan.

m|Did Dr. Price see you right away?|Dr. Price langsung menerimamu?
f|No, I had to wait nearly an hour.|Tidak, aku harus menunggu hampir satu jam.
?wm
=The doctor could not see her immediately.
-The doctor weighed her baby.
-The doctor is near our house.
-The doctor has gained weight in a year.
~wait=weight;hour=our;nearly=near;away=weighed
!"Wait" (menunggu) dan "weight" (berat badan) bunyinya sama.

f|How is your grandfather after the fall?|Kakekmu bagaimana setelah jatuh?
m|He's walking with a cane now.|Sekarang dia jalan pakai tongkat.
?What does the man say about his grandfather?
=He needs help to walk.
-He can walk without any help.
-He came home in the winter.
-He can find his way to the falls.
~cane=came;fall=falls;cane=can
!"Cane" adalah tongkat.

m|Where did all these crumbs come from?|Remah-remah ini dari mana?
f|Billy had crackers in here.|Billy makan biskuit di sini.
?wm
=Billy ate something in the room.
-Billy was playing the drums.
-Billy cracked the mirror here.
-Billy has a bad cramp in his leg.
~crumbs=drums;crackers=cracked;crumbs=cramp
!"Crumbs" adalah remah makanan.

f|Did your parents enjoy the cruise?|Orang tuamu senang ikut kapal pesiar?
m|They were seasick the whole time.|Mereka mabuk laut terus.
?mm
=His parents felt ill on the trip.
-His parents saw the crews on the shore.
-His parents could see six whales.
-His parents sold their home.
~cruise=crews;seasick=six;whole=home;seasick=see
!"Seasick" berarti mabuk laut.

m|Do you have this shirt in blue?|Kemeja ini ada yang biru?
f|Yes, but only with short sleeves.|Ada, tapi hanya yang lengan pendek.
?What does the woman say about the blue shirts?
=They do not have long sleeves.
-They blew away in the storm.
-They leave the store tomorrow.
-They will shrink if she sleeps in them.
~blue=blew;sleeves=leave;short=store;sleeves=sleeps
!Hanya ada lengan pendek, jadi yang panjang tidak ada.

f|What did the coach say about my dive?|Apa kata pelatih soal lompatanku?
m|He said your timing was perfect.|Katanya waktunya pas sekali.
?What does the man say about the coach?
=He praised the woman.
-He told the woman to drive.
-He timed the couch delivery.
-He is dining with the woman.
~dive=drive;coach=couch;timing=timed;timing=dining
!"Your timing was perfect" adalah pujian.

m|I can't open this file.|Berkas ini tidak bisa kubuka.
f|You need the newer version of the program.|Kamu perlu versi program yang lebih baru.
?What does the woman suggest?
=The man should update his software.
-The man should throw out the pile.
-The man should visit a nearby village.
-The man should listen to the person on the radio.
~file=pile;version=person;newer=nearby
!Versi lebih baru berarti programnya perlu diperbarui.

f|Is there a pharmacy near here?|Ada apotek di dekat sini?
m|There's one around the corner, but it closes at five.|Ada di balik tikungan, tapi tutupnya jam lima.
?mm
=The woman should go there soon.
-The farmers sell their crops nearby.
-The pharmacy is open until nine.
-The woman should buy some clothes there.
~pharmacy=farmers;closes=clothes;near=nearby;five=nine
!Tutup jam lima, jadi sebaiknya segera ke sana.

m|Why did you dye your hair?|Kenapa rambutmu kamu cat?
f|I felt like having a change.|Aku ingin ganti suasana.
?wm
=She wanted to look different.
-Someone she knew died.
-She needed coins for the bus.
-She fell off a chair.
~dye=died;change=coins;felt=fell;hair=chair
!"Dye" (mewarnai) dan "die" (mati) bunyinya sama.

f|I haven't seen Hank at the gym lately.|Belakangan ini Hank tidak kelihatan di tempat olahraga.
m|He sprained his ankle on the court.|Pergelangan kakinya terkilir di lapangan.
?What does the man say about Hank?
=He hurt himself while playing.
-He went to see his uncle.
-He was caught in the rain.
-He is angry at Jim.
~ankle=uncle;court=caught;ankle=angry;gym=Jim;sprained=rain
!"Ankle" (pergelangan kaki) mirip "uncle" (paman).

m|Did the storm do any damage?|Badainya bikin kerusakan?
f|It tore the shingles off the roof.|Genting atapnya sampai lepas.
?wm
=Part of the house was harmed.
-The store was full of single people.
-The roots of the tree were cut off.
-The tour was very rough.
~storm=store;shingles=single;roof=roots;tore=tour;roof=rough
!"Tore off" berarti merobek sampai lepas.

f|Have you met the Lees' new puppy?|Sudah lihat anak anjing baru keluarga Lee?
m|He chewed up one of my gloves.|Dia mengunyah salah satu sarung tanganku.
?What does the man say about the puppy?
=It destroyed something of his.
-It chose him first.
-It loves to play with a globe.
-It is happy with its new owner.
~chewed=chose;gloves=loves;gloves=globe;puppy=happy
!"Chewed up" berarti dikunyah sampai rusak.

m|How do you like living in the country?|Bagaimana rasanya tinggal di desa?
f|I miss the noise, believe it or not.|Percaya atau tidak, aku kangen berisiknya.
?wm
=The place is too quiet for her.
-The boys there make a mess.
-She is counting on leaving soon.
-She has missed the bus.
~noise=boys;miss=mess;country=counting;believe=leaving;miss=missed
!Dia kangen suara ramai, jadi di sana terlalu sepi.

f|That was a long exam.|Ujiannya lama ya.
m|My hand is still cramped from writing.|Tanganku masih kram gara-gara menulis.
?mm
=He wrote for a long time.
-He camped by the river last night.
-He was riding with a stamp collector.
-He had some ham at lunch.
~cramped=camped;writing=riding;exam=ham;cramped=stamp
!Tangannya kram karena menulis lama.

m|Whose turn is it to vacuum?|Giliran siapa menyedot debu?
f|Yours. I did it last week.|Kamu. Aku sudah minggu lalu.
?wm
=The man should clean the floor.
-The man should return the book.
-The man should leave for his vacation.
-The man should speak to the lady about it.
~turn=return;vacuum=vacation;week=speak
!"Vacuum" di sini berarti membersihkan lantai dengan penyedot debu.

f|Did you put the milk back in the refrigerator?|Susunya sudah dikembalikan ke kulkas?
m|There wasn't any left to put back.|Tidak ada yang tersisa.
?mm
=The milk is gone.
-The milk is on the left side.
-He packed the milk for a trip.
-He laughed when he saw the bag.
~left=left;back=packed;left=laughed;back=bag
!"Left" di sini berarti tersisa, bukan kiri.

m|What's wrong with this microphone?|Mikrofon ini kenapa?
f|The cord isn't plugged in.|Kabelnya belum dicolok.
?wm
=It has no power.
-The card was lost.
-The bug on it is long.
-A duck is in the pond.
~cord=card;plugged=bug;wrong=long;plugged=duck
!Kabelnya belum dicolok, jadi tidak ada listrik.

f|Why are you taking the stairs?|Kenapa kamu lewat tangga?
m|The lift is stuck between floors.|Liftnya macet di antara dua lantai.
?mm
=The elevator is not working.
-Four people are staring at him.
-He left his truck outside.
-He has a gift for the doctor.
~stairs=staring;lift=left;stuck=truck;lift=gift;floors=Four
!"Lift" adalah sebutan Inggris Britania untuk "elevator".

m|Did you ever learn to skate?|Kamu pernah belajar main sepatu es?
f|I tried once and bruised my knee.|Pernah coba sekali, lututku malah memar.
?wm
=She got hurt when she tried it.
-She used to live in that state.
-She needs a new broom.
-She turned off the news.
~skate=state;bruised=broom;knee=needs;bruised=used;learn=turned
!"Bruised" berarti memar.

f|How is your steak?|Steakmu bagaimana?
m|It's raw in the middle.|Tengahnya masih mentah.
?mm
=The meat was not cooked enough.
-He made a mistake in the middle.
-He is sitting in the last row.
-He won a medal.
~raw=row;steak=mistake;middle=medal;middle=middle
!"Raw" (mentah) mirip "row" (baris).

m|How do I look in this suit?|Aku kelihatan bagaimana pakai setelan ini?
f|The pants need to be hemmed.|Celananya perlu dikelim.
?What does the woman say about the pants?
=They are too long.
-They are covered with paint.
-They should go to him.
-They smell like ham.
~pants=paint;hemmed=him;hemmed=ham
!"Hem" berarti melipat ujung bawah dan menjahitnya, jadi celananya kepanjangan.

f|Did anyone claim the wallet?|Dompetnya ada yang mengaku punya?
m|No, it's still in the office safe.|Tidak ada, masih di brankas kantor.
?mm
=The owner has not come for it.
-The wall was hard to climb.
-The staff wants to save money.
-The road to the office is not safe.
~claim=climb;wallet=wall;safe=save;safe=safe
!"Safe" di sini kata benda: brankas. "Claim" berarti mengaku sebagai pemilik.

m|How many guests are you expecting?|Kamu mengundang berapa tamu?
f|Around a dozen, not counting children.|Sekitar selusin, belum termasuk anak-anak.
?wm
=About twelve adults will come.
-She does not know the county.
-The chicken is for the guests.
-The guest does not eat grapes.
~counting=county;children=chicken;guests=guest
!Selusin adalah dua belas, dan anak-anak belum dihitung.

f|What's on the menu tonight?|Menu malam ini apa?
m|Roast lamb with mint sauce.|Domba panggang dengan saus mint.
?What does the man say about the meal?
=It will include meat.
-It will be served by lamp light.
-It will cost the most tonight.
-It will take many minutes.
~lamb=lamp;Roast=most;mint=minutes;menu=many
!"Lamb" adalah daging domba. Huruf b di akhir tidak dibaca.

m|Did you hear the joke about the penguin?|Sudah dengar lelucon soal penguin?
f|Yes, but I didn't get it.|Sudah, tapi aku tidak paham.
?wm
=She did not understand the story.
-She did not get the package.
-She almost choked on her food.
-She did not get a pen.
~get=get;joke=choked;penguin=pen
!"I didn't get it" di sini berarti tidak paham, bukan tidak menerima.

f|Why is Ron limping?|Kenapa Ron pincang?
m|His new cast itches, and it's heavy.|Gipsnya gatal dan berat.
?What does the man say about Ron?
=He is wearing something on his leg.
-He is one of the actors in the cast.
-He has inches of snow in his yard.
-He heard a lamp fall.
~cast=cast;itches=inches;limping=lamp
!"Cast" di sini berarti gips, bukan para pemeran.

m|I'd like to return this blender.|Saya mau mengembalikan blender ini.
f|Do you have proof of purchase?|Ada bukti pembeliannya?
?What does the woman want to see?
=The receipt
-The purse
-The roof
-The blanket
~purchase=purse;proof=roof;blender=blanket
!"Proof of purchase" adalah struk belanja.

f|Are the twins still at camp?|Si kembar masih di perkemahan?
m|They're due back on the tenth.|Mereka dijadwalkan pulang tanggal sepuluh.
?mm
=They have not come home yet.
-They are sleeping in a tent.
-They are doing their packing.
-They win every game.
~tenth=tent;due=doing;twins=win;back=packing
!"Due back" berarti dijadwalkan kembali, jadi sekarang belum pulang.

m|This room is freezing!|Kamar ini dingin sekali!
f|I'll shut the vent.|Kututup ventilasinya.
?What will the woman do?
=Stop the cold air
-Shoot a photo of the van
-Plan a big event
-Use the phone for free
~vent=van;vent=event;shut=Shoot;freezing=free
!"Vent" adalah lubang udara.

f|Did you like the seafood place?|Kamu suka restoran hidangan laut itu?
m|The clams were good, but the crab was overcooked.|Kerangnya enak, tapi kepitingnya terlalu matang.
?What does the man say about the restaurant?
=One of the dishes was not prepared well.
-Its manager was calm.
-He grabbed his coat and left.
-The cook was overcharged.
~clams=calm;crab=grabbed;overcooked=cook;overcooked=overcharged
!"Overcooked" berarti dimasak terlalu lama.

m|Can we walk on the grass?|Boleh kita jalan di rumput?
f|Better not. It was just seeded.|Sebaiknya jangan. Baru saja ditaburi benih.
?What does the woman suggest?
=They should stay off the lawn.
-They should be seated.
-They should buy a better glass.
-They should work at night.
~seeded=seated;grass=glass;walk=work;Better=better
!"Seeded" (ditaburi benih) mirip "seated" (duduk).

f|Did the lawyer agree to help?|Pengacaranya mau membantu?
m|Yes, and he waived his fee.|Mau, dan dia tidak menarik bayaran.
?mm
=The lawyer will work for nothing.
-The lawyer waved at them.
-The lawyer feels sick.
-The lawyer is free on weekends.
~waived=waved;fee=feels;fee=free
!"Waive" (tidak menagih) dan "wave" (melambai) bunyinya sama persis.

m|Is the ferry running today?|Hari ini kapal feri jalan?
f|No, the waves are too rough.|Tidak, ombaknya terlalu besar.
?wm
=The boat cannot leave because of the sea.
-The fairy tale is too long.
-The roof is too high to reach.
-The wages are not enough.
~ferry=fairy;rough=roof;waves=wages;rough=enough
!"Rough" untuk laut berarti berombak besar.

f|Did you get my message?|Pesanku sampai?
m|Yes, but it was garbled. Who's coming to visit?|Sampai, tapi tidak jelas. Siapa yang mau datang?
?mi
=He did not understand the message well.
-He threw the message in the garbage.
-He needs a massage for his back.
-He does not know whose message it was.
~garbled=garbage;message=massage;Who's=whose
!"Garbled" berarti kacau dan tidak jelas.
`);

  model("frasa", "Kata kerja berpasangan", "Put off, run into, turn down: artinya berubah karena kata kecil di belakangnya.", `
m|Have you started your term paper?|Makalah akhirmu sudah mulai?
f|No, I keep putting it off.|Belum, aku menunda terus.
?wm
=She delays doing the work.
-She put the paper on the desk.
-She turned the paper in.
-She keeps her papers in order.
~putting it off=menunda
!"Put off" berarti menunda, bukan menaruh.

f|Is the outdoor concert still on?|Konser luar ruangnya jadi?
m|They called it off because of the wind.|Dibatalkan karena angin.
?mm
=The concert was canceled.
-The concert will be loud.
-Someone called about the concert.
-The concert was moved indoors.
~called it off=membatalkan
!"Call off" (membatalkan) berbeda dari "call" (menelepon).

m|Did you take the job at the zoo?|Pekerjaan di kebun binatang itu kamu ambil?
f|I turned it down. It was too far away.|Kutolak. Terlalu jauh.
?What did the woman do?
=She did not accept the job.
-She lost her way to the zoo.
-She lowered the volume.
-She asked for a different job.
~turned it down=menolak
!"Turn down" bisa juga mengecilkan suara, tetapi di sini menolak.

m|Did anything interesting happen today?|Ada kejadian menarik hari ini?
f|I ran into my old math teacher at the bank.|Aku ketemu guru matematikaku dulu di bank.
?wm
=She met her teacher by chance.
-She hurried to the bank.
-She had an accident near the bank.
-She was looking for her teacher.
~ran into=bertemu tanpa sengaja
!"Run into" di sini bertemu kebetulan, bukan menabrak.

m|Who has influenced you the most?|Siapa yang paling memengaruhimu?
f|My aunt. I've always looked up to her.|Tanteku. Aku selalu mengaguminya.
?What does the woman say about her aunt?
=She admires her very much.
-She is shorter than her.
-She often visits her.
-She looks like her.
~looked up to=mengagumi, menghormati
!"Look up to" berarti mengagumi. Bukan soal tinggi badan.

f|Did your dad let you use the car?|Ayahmu mengizinkan pakai mobil?
m|He said no at first, but he finally gave in.|Awalnya tidak, tapi akhirnya luluh.
?What does the man say about his father?
=He agreed to it in the end.
-He gave him a new car.
-He stayed inside the house.
-He refused to change his mind.
~gave in=menyerah, akhirnya setuju
!"Give in" berarti akhirnya mengalah.

m|Is Rita still sad about her cat?|Rita masih sedih soal kucingnya?
f|She's getting over it little by little.|Pelan-pelan dia mulai pulih.
?What does the woman say about Rita?
=She is slowly feeling better.
-She is getting another cat.
-She jumped over the fence.
-She is too little to understand.
~getting over it=pulih dari kesedihan atau sakit
!"Get over" berarti pulih, bukan melompati.

f|Why was the professor annoyed?|Kenapa profesornya kesal?
m|Someone brought up the grading system again.|Ada yang mengungkit sistem penilaian lagi.
?mm
=Someone mentioned the grading system.
-Someone carried the grades upstairs.
-The professor lost the grades.
-The grades were raised.
~brought up=mengungkit, menyebut topik
!"Bring up" di sini menyebut suatu topik, bukan membawa naik.

m|Why did you take a taxi home?|Kenapa kamu pulang naik taksi?
f|My car broke down on the highway.|Mobilku mogok di jalan tol.
?wm
=Her car stopped working.
-Someone broke into her car.
-She drove down the wrong road.
-Her car was in the shop for new brakes.
~broke down=mogok, rusak
!"Break down" berarti mogok. "Break into" berarti membobol.

f|Where did you find this old map?|Peta tua ini kamu temukan di mana?
m|I came across it in the attic.|Aku kebetulan menemukannya di loteng.
?mm
=He found it by accident.
-He brought it across the street.
-He drew it in the attic.
-He bought it from a neighbor.
~came across=menemukan tanpa sengaja
!"Come across" berarti menemukan secara kebetulan.

m|Will Steve help us move on Saturday?|Steve bakal bantu kita pindahan hari Sabtu?
f|You can always count on him.|Dia selalu bisa diandalkan.
?What does the woman say about Steve?
=He can be trusted to help.
-He is good with numbers.
-He counted the boxes.
-He is busy on Saturday.
~count on=mengandalkan
!"Count on" berarti mengandalkan, bukan menghitung.

f|Did the doctor give you any advice?|Dokter memberi saran?
m|She told me to cut down on salt.|Katanya aku harus mengurangi garam.
?What did the doctor tell the man to do?
=Use less salt than before
-Cut his food into pieces
-Stop eating salt completely
-Lose some weight
~cut down on=mengurangi
!"Cut down on" berarti mengurangi, bukan berhenti sama sekali.

m|Are you driving past the post office?|Kamu lewat kantor pos?
f|Yes. Do you want me to drop something off?|Ya. Mau kutitipkan sesuatu ke sana?
?What does the woman offer to do?
=Deliver something
-Pick up a package
-Drive more slowly
-Throw something away
~drop something off=mengantarkan, menitipkan
!"Drop off" berarti mengantar ke suatu tempat, bukan menjatuhkan.

f|I haven't seen Leo in class lately.|Belakangan Leo tidak kelihatan di kelas.
m|Didn't you hear? He dropped out.|Belum dengar? Dia berhenti kuliah.
?What does the man say about Leo?
=He is no longer a student.
-He fell from a window.
-He changed to another class.
-He forgot his homework.
~dropped out=berhenti sekolah atau kuliah
!"Drop out" berarti keluar dari sekolah.

m|Weren't you going to Spain this summer?|Bukannya musim panas ini kamu ke Spanyol?
f|Our plans fell through.|Rencana kami batal.
?wm
=The trip will not take place.
-She fell during the trip.
-She will go through Spain.
-They have not made any plans.
~fell through=batal, gagal terlaksana
!"Fall through" untuk rencana berarti gagal.

f|Do you know how to put this shelf together?|Kamu tahu cara merakit rak ini?
m|Give me a minute. I'll figure it out.|Sebentar. Nanti juga ketemu caranya.
?mm
=He will find a way to do it.
-He will draw a picture of it.
-He will add up the cost.
-He will take the shelf outside.
~figure it out=menemukan caranya
!"Figure out" berarti memecahkan atau memahami.

m|Why are you teaching Professor Ali's class today?|Kenapa kamu mengajar kelas Profesor Ali hari ini?
f|I'm filling in for him. He's at a conference.|Aku menggantikan beliau. Beliau ada konferensi.
?What is the woman doing?
=Taking the professor's place
-Completing a form
-Preparing for a conference
-Attending the professor's class
~filling in for=menggantikan sementara
!"Fill in for" menggantikan orang. "Fill in" saja berarti mengisi formulir.

f|How are things with your neighbors?|Hubunganmu dengan tetangga bagaimana?
m|We get along with everyone except the man upstairs.|Kami akur dengan semuanya, kecuali yang di atas.
?mm
=He has a problem with one neighbor.
-He lives alone upstairs.
-He does not know his neighbors.
-He gets a long letter from his neighbor.
~get along with=akur dengan
!"Except" adalah kuncinya: hanya satu yang tidak akur.

m|When do we hand in the lab reports?|Laporan praktikumnya dikumpulkan kapan?
f|By noon on Friday.|Paling lambat Jumat siang.
?What does the man want to know?
=When the reports are due
-Who will help with the reports
-How to hold the lab equipment
-Where the lab is
~hand in=mengumpulkan tugas
!"Hand in" berarti menyerahkan tugas.

f|Sorry I'm late.|Maaf aku telat.
m|What held you up?|Apa yang bikin kamu tertahan?
?What does the man want to know?
=Why the woman was delayed
-Who carried the woman
-What the woman is holding
-When the woman woke up
~held you up=membuat terlambat
!"Hold up" berarti menahan sampai terlambat.

m|Slow down! I can't keep up with you.|Pelan-pelan! Aku tidak bisa mengimbangimu.
f|Sorry, I always walk this fast.|Maaf, jalanku memang secepat ini.
?What is the man's problem?
=The woman is walking too quickly.
-He cannot stay awake.
-He has to keep the woman's things.
-He is walking uphill.
~keep up with=mengimbangi kecepatan
!"Keep up with" berarti tidak ketinggalan.

f|My paycheck is wrong again.|Gajiku salah lagi.
m|I'll look into it first thing tomorrow.|Besok pagi-pagi kuperiksa.
?What will the man do?
=Investigate the problem
-Look inside the envelope
-Pay the woman tomorrow
-Look for another job
~look into=menyelidiki, memeriksa
!"Look into" berarti menyelidiki.

m|Did that story about the bear really happen?|Cerita soal beruang itu benar terjadi?
f|No, Jack made it up.|Tidak, Jack mengarangnya.
?What does the woman say about the story?
=Jack invented all of it.
-It is about Jack.
-It has a happy ending.
-Jack wrote it down.
~made it up=mengarang cerita
!"Make up" di sini berarti mengarang.

f|Why did they stop the ceremony?|Kenapa upacaranya dihentikan?
m|One of the graduates passed out in the heat.|Ada wisudawan yang pingsan kepanasan.
?mm
=Someone fainted during the event.
-Someone gave out some papers.
-Someone passed the exam.
-Someone walked out angrily.
~passed out=pingsan
!"Pass out" bisa berarti membagikan, tetapi "in the heat" menunjukkan pingsan.

m|What's keeping Julie?|Julie kok lama?
f|She's still picking out a dress.|Dia masih memilih gaun.
?What is Julie doing?
=Choosing something to wear
-Cleaning a dress
-Collecting her dress from the store
-Taking her dress out of a box
~picking out=memilih
!"Pick out" memilih. "Pick up" mengambil atau menjemput.

f|Can you print my essay for me?|Bisa cetakkan esaiku?
m|I would, but I've run out of paper.|Mau, tapi kertasku habis.
?mm
=He has no more paper.
-He is running to the store.
-He has read the essay.
-He left his printer outside.
~run out of=kehabisan
!"Run out of" berarti kehabisan, bukan berlari.

m|How many people came to the workshop?|Berapa orang yang datang ke lokakaryanya?
f|Thirty signed up, but only ten showed up.|Tiga puluh mendaftar, tapi cuma sepuluh yang muncul.
?What does the woman say about the workshop?
=Most of the people did not come.
-Ten people showed their work.
-Forty people were there.
-It was held on the top floor.
~showed up=muncul, datang
!Hanya sepuluh dari tiga puluh, jadi sebagian besar tidak datang.

f|What do the letters on your shirt stand for?|Huruf-huruf di bajumu itu singkatan apa?
m|The name of my old school.|Nama sekolahku yang dulu.
?What does the woman ask about?
=The meaning of the letters
-The place to stand
-The color of the shirt
-The mail from his school
~stand for=singkatan dari, melambangkan
!"Stand for" berarti melambangkan, bukan berdiri.

m|Your son is so tall!|Anakmu tinggi sekali!
f|He takes after his grandfather.|Dia mirip kakeknya.
?What does the woman say about her son?
=He resembles his grandfather.
-He takes care of his grandfather.
-He was named for his grandfather.
-He lives with his grandfather.
~takes after=mirip dengan (keluarga)
!"Take after" berarti mirip. "Take care of" berarti merawat.

f|Was the weather bad for the wedding?|Cuacanya jelek waktu pernikahan?
m|It looked bad in the morning, but it turned out fine.|Paginya mendung, tapi akhirnya cerah.
?What does the man say about the weather?
=It was good in the end.
-It got worse during the day.
-It kept people away.
-It was fine until the afternoon.
~turned out=ternyata, akhirnya
!"Turn out" menunjukkan hasil akhirnya.
`);

  model("negatif", "Kalimat negatif", "Hardly dan barely hampir berarti tidak. Dua kata negatif artinya jadi positif, dan \"couldn't be better\" berarti sangat bagus.", `
m|Were you happy with the hotel?|Kamu puas dengan hotelnya?
f|It couldn't have been better.|Tidak mungkin lebih baik lagi.
?wm
=The hotel was excellent.
-The hotel was not very good.
-The hotel could be cleaner.
-She has stayed in better hotels.
~couldn't have been better=sempurna, tidak ada yang lebih baik
!Negatif + "better" berarti sangat bagus, bukan kurang bagus.

f|Do you go to the campus gym?|Kamu suka ke gym kampus?
m|I hardly ever have the energy after work.|Sepulang kerja aku hampir tidak pernah punya tenaga.
?mi
=He almost never goes there.
-He works at the gym.
-He works hard at the gym.
-He goes there after work every day.
~hardly ever=hampir tidak pernah
!"Hardly" berarti hampir tidak, bukan "hard" (keras).

m|What do you think of my idea?|Menurutmu ideku bagaimana?
f|It's not a bad one at all.|Sama sekali tidak buruk.
?wm
=She likes the idea.
-She thinks it is a bad idea.
-She has no ideas of her own.
-She did not understand the idea.
~not a bad one=lumayan bagus
!"Not" + "bad" menjadi positif: idenya bagus.

f|Did everybody finish the race?|Semua orang menyelesaikan lombanya?
m|Barely half of them did.|Separuhnya saja nyaris tidak.
?mm
=Only about half finished.
-Everybody finished in half an hour.
-They ran without shoes.
-Nobody finished the race.
~Barely half=nyaris tidak sampai separuh
!"Barely" berarti nyaris. "Barefoot" yang berarti tanpa alas kaki.

m|Is Dr. Moss a good speaker?|Dr. Moss pembicara yang bagus?
f|I've never heard a better one.|Aku belum pernah dengar yang lebih bagus.
?wm
=He is the best she has heard.
-She has never heard him speak.
-She has heard better speakers.
-He needs to speak louder.
~never heard a better one=yang terbaik yang pernah kudengar
!"Never" + "better" berarti yang terbaik.

f|Did you enjoy the party?|Kamu menikmati pestanya?
m|I didn't know a single person there.|Tidak ada satu orang pun yang kukenal.
?mm
=Everyone there was a stranger to him.
-He met only one person.
-The guests were not married.
-He did not know about the party.
~not a single person=tidak satu orang pun
!"Single" di sini berarti satu pun, bukan belum menikah.

m|It's impossible to please Mrs. Grant.|Bu Grant mustahil dibuat senang.
f|She wasn't displeased with your last report.|Dia tidak kecewa dengan laporanmu yang terakhir.
?wm
=Mrs. Grant liked the report.
-Mrs. Grant did not read the report.
-Mrs. Grant was angry about the report.
-Mrs. Grant asked for one more report.
~wasn't displeased=cukup senang
!Dua negatif ("not" + "dis-") menjadi positif.

f|Is there any cake left?|Kuenya masih ada?
m|Scarcely a crumb.|Remahnya saja hampir tidak ada.
?mm
=There is almost none left.
-The cake is still warm.
-There is enough for two people.
-He is scared to eat it.
~Scarcely=hampir tidak ada
!"Scarcely" berarti hampir tidak. "Scared" (takut) hanya mirip.

m|I'm not going to the game without you.|Tanpa kamu aku tidak mau nonton.
f|Then I guess I'm going.|Kalau begitu aku ikut deh.
?What will the speakers probably do?
=Go to the game together
-Stay home
-Watch the game separately
-Play a game at home
~not going ... without you=hanya pergi kalau kamu ikut
!"Not ... without" berarti dia hanya pergi kalau perempuan itu ikut.

f|How is your grandmother's memory?|Ingatan nenekmu bagaimana?
m|Nothing escapes her.|Tidak ada yang luput darinya.
?What does the man say about his grandmother?
=She notices everything.
-She forgets many things.
-She never leaves home.
-She does not remember him.
~Nothing escapes her=dia memperhatikan semuanya
!"Nothing" membuat artinya kuat: semua diperhatikannya.

m|Did you buy the tickets?|Tiketnya sudah kamu beli?
f|Not until I know who's coming.|Tidak sebelum aku tahu siapa saja yang ikut.
?wm
=She will wait before buying them.
-She does not know where to buy them.
-She bought them for everyone.
-She is not coming.
~Not until=tidak sebelum
!"Not until" berarti baru dilakukan setelah syaratnya terpenuhi.

f|You must be tired of eating here.|Kamu pasti bosan makan di sini.
m|On the contrary, no place makes better noodles.|Justru sebaliknya, tidak ada yang mienya lebih enak.
?mm
=The noodles here are the best.
-The noodles here are not very good.
-He is tired of noodles.
-He would like to eat somewhere else.
~no place makes better noodles=mie di sini paling enak
!"No" + "better" berarti yang terbaik.

m|Can Professor Hill see me now?|Profesor Hill bisa menemui saya sekarang?
f|She rarely sees students without an appointment.|Beliau jarang menemui mahasiswa tanpa janji.
?wi
=The man should make an appointment.
-The professor cannot see very well.
-The professor missed her appointment.
-The man may go in now.
~rarely ... without an appointment=biasanya harus ada janji dulu
!Jarang tanpa janji berarti biasanya harus membuat janji.

f|Did you have trouble finding the house?|Susah menemukan rumahnya?
m|None at all.|Sama sekali tidak.
?mm
=The house was easy to find.
-He did not find the house.
-He had no time to look for it.
-Nobody was at the house.
~None at all=sama sekali tidak
!"None" menjawab "trouble", jadi tidak ada kesulitan.

m|Should I tell Ed about the mistake?|Perlu tidak kuberi tahu Ed soal kesalahannya?
f|I don't see why not.|Kenapa tidak.
?wm
=The man should tell him.
-She cannot see the mistake.
-She does not know why it happened.
-Ed already knows about it.
~I don't see why not=boleh saja, kenapa tidak
!Terdengar negatif, padahal artinya setuju.

f|How did you do on the vocabulary quiz?|Kuis kosakatamu bagaimana?
m|I couldn't have done worse.|Tidak mungkin lebih parah lagi.
?mm
=He did very badly.
-He did better than before.
-He could not take the quiz.
-He did not do badly.
~couldn't have done worse=hasilnya sangat buruk
!Negatif + "worse" berarti yang terburuk.

m|Does Tara still play the drums?|Tara masih main drum?
f|She's no longer interested in music.|Dia sudah tidak tertarik lagi pada musik.
?What does the woman say about Tara?
=She has stopped caring about music.
-She plays longer every day.
-She would like to play the piano.
-She is not a good drummer.
~no longer=sudah tidak lagi
!"No longer" berarti dulu iya, sekarang tidak.

f|Will your brother drive us to the airport?|Abangmu mau mengantar kita ke bandara?
m|He's never refused me a favor.|Dia tidak pernah menolak permintaanku.
?mi
=His brother will probably do it.
-His brother does not like to drive.
-His brother has refused already.
-His brother asked for a favor.
~never refused=selalu mau
!"Never" + "refused" adalah dua negatif, jadi artinya selalu mau.

m|Was the exhibit crowded?|Pamerannya ramai?
f|You could barely move.|Bergerak saja susah.
?wm
=There were a lot of people.
-The exhibit was moved.
-The room was nearly empty.
-The man should not go there.
~barely move=hampir tidak bisa bergerak
!Hampir tidak bisa bergerak berarti sangat penuh.

f|I didn't expect you to be home.|Aku tidak menyangka kamu di rumah.
m|My meeting didn't last as long as usual.|Rapatku tidak selama biasanya.
?mm
=The meeting ended early.
-The meeting was at his home.
-The meeting took longer than usual.
-He did not go to the meeting.
~didn't last as long as usual=lebih singkat dari biasanya
!"Not as long as" berarti lebih singkat.

m|Do you think it's too late to apply?|Menurutmu sudah telat untuk mendaftar?
f|It's never too late to try.|Tidak pernah ada kata terlambat untuk mencoba.
?wi
=The man should apply.
-The man should have tried earlier.
-The man will be late.
-The man never tries hard.
~never too late=belum terlambat
!"Never" + "too late" berarti masih boleh dicoba.

f|Were there any problems with the new schedule?|Ada masalah dengan jadwal barunya?
m|Nobody has complained yet.|Belum ada yang mengeluh.
?mm
=People seem to accept the schedule.
-Nobody has seen the schedule.
-Everyone dislikes the schedule.
-The schedule is not complete.
~Nobody has complained=semua tampaknya menerima
!"Complained" (mengeluh) mirip "complete" (lengkap).

m|Your handwriting isn't so bad.|Tulisan tanganmu tidak jelek-jelek amat.
f|You're the only one who thinks so.|Cuma kamu yang berpendapat begitu.
?wi
=Most people find her writing hard to read.
-Many people like her handwriting.
-The man writes better than she does.
-She writes only to the man.
~the only one who thinks so=orang lain tidak setuju
!Kalau hanya dia, berarti orang lain menganggap tulisannya jelek.

f|Did your phone survive the fall?|Ponselmu selamat waktu jatuh?
m|There isn't a scratch on it.|Tidak ada goresan sedikit pun.
?What does the man say about his phone?
=It was not damaged.
-It has a small scratch.
-It cannot be repaired.
-It fell only once.
~isn't a scratch=tidak rusak sedikit pun
!Tidak ada goresan berarti ponselnya utuh.

m|Is the new nurse any good?|Perawat barunya bagus?
f|Nobody works harder than she does.|Tidak ada yang bekerja lebih keras dari dia.
?What does the woman say about the nurse?
=She works harder than the others.
-She hardly works at all.
-She does not like hard work.
-She works with nobody.
~Nobody works harder=dia yang paling rajin
!"Nobody" + "harder" berarti dia yang paling rajin.

f|Was the documentary worth watching?|Film dokumenternya layak ditonton?
m|I wouldn't miss the next one for anything.|Yang berikutnya tidak akan kulewatkan demi apa pun.
?mi
=He liked it very much.
-He missed it.
-He would not watch another one.
-He would pay nothing to see it.
~wouldn't miss ... for anything=pasti menonton
!Tidak akan melewatkan berarti dia sangat suka.

m|Did you get a word in during the meeting?|Kamu sempat bicara di rapat tadi?
f|Not a chance. Walter did all the talking.|Mana sempat. Walter yang bicara terus.
?wm
=She was not able to speak.
-She got a letter from Walter.
-She talked to Walter after the meeting.
-She did not go to the meeting.
~Not a chance=sama sekali tidak
!"Get a word in" berarti sempat ikut bicara.

f|Isn't this chair uncomfortable?|Kursi ini tidak nyaman ya?
m|I've sat in worse.|Aku pernah duduk di yang lebih parah.
?mm
=The chair is acceptable.
-The chair is the worst one.
-He would like another chair.
-He sat on the floor before.
~I've sat in worse=yang ini masih lumayan
!Pernah yang lebih parah, berarti yang ini masih bisa diterima.

m|Are you sure the store is open?|Kamu yakin tokonya buka?
f|I wouldn't have driven here if I weren't.|Kalau tidak yakin, aku tidak akan menyetir ke sini.
?wm
=She is certain that it is open.
-She did not drive here.
-She is not sure about the store.
-She wishes the store were open.
~wouldn't have ... if I weren't=pasti yakin
!Dua negatif saling meniadakan: dia yakin tokonya buka.

f|Did the twins like the museum?|Si kembar suka museumnya?
m|They were anything but bored.|Mereka sama sekali tidak bosan.
?What does the man say about the twins?
=They were very interested.
-They were bored by everything.
-They did not see anything.
-They bought something there.
~anything but=sama sekali tidak
!"Anything but bored" berarti jauh dari bosan.
`);

  model("setuju", "Setuju, saran, dan kaget", "Tangkap sikap orang kedua: setuju, ragu, menyarankan, atau terkejut.", `
m|This has been the longest winter ever.|Ini musim dingin terpanjang.
f|You can say that again.|Setuju banget.
?wm
=She agrees with the man.
-She wants the man to repeat himself.
-She did not hear the man.
-She thinks winter was short.
~You can say that again=setuju sekali
!Bukan minta diulang. Ini cara menyatakan sangat setuju.

f|I don't care for modern art.|Aku tidak suka seni modern.
m|Neither do I.|Aku juga tidak.
?mm
=He does not like it, either.
-He likes both kinds of art.
-He takes care of the art.
-He disagrees with the woman.
~Neither do I=aku juga tidak
!"Neither" dipakai untuk setuju dengan kalimat negatif.

m|I thought the ending was disappointing.|Menurutku akhirnya mengecewakan.
f|So did I.|Aku juga.
?wm
=She felt the same about the ending.
-She did not see the ending.
-She thought the ending was good.
-She wants to know how it ended.
~So did I=aku juga
!"So did I" berarti setuju dengan kalimat positif sebelumnya.

f|That was a wonderful meal, wasn't it?|Makanannya enak sekali ya?
m|Was it ever!|Banget!
?mm
=He enjoyed the meal very much.
-He has never eaten there.
-He is not sure about the meal.
-He wants to know when it was served.
~Was it ever!=banget
!Bentuknya mirip pertanyaan, padahal seruan setuju.

m|Professor Kane's tests are unfair.|Ujian Profesor Kane tidak adil.
f|I couldn't agree with you more.|Aku setuju seratus persen.
?wm
=She has the same opinion.
-She does not agree with the man.
-She would like more tests.
-She cannot take the test.
~couldn't agree with you more=setuju sepenuhnya
!Ada "couldn't", tetapi artinya sangat setuju.

f|The bus drivers deserve a raise.|Sopir bus itu pantas naik gaji.
m|I'll say they do.|Memang pantas.
?mm
=He agrees that they should be paid more.
-He will speak to the drivers.
-He thinks they earn enough.
-He will repeat what they said.
~I'll say=setuju sekali
!"I'll say" bukan janji bicara, melainkan setuju.

m|Is there an exam in this course?|Mata kuliah ini ada ujiannya?
f|Not that I know of.|Setahuku tidak.
?wm
=She does not think there is one.
-She knows the exam will be hard.
-She has already taken the exam.
-She does not know the course.
~Not that I know of=setahuku tidak
!Dia menjawab tidak, tetapi belum yakin sepenuhnya.

f|What time does the pharmacy close?|Apoteknya tutup jam berapa?
m|As far as I know, it closes at nine.|Setahuku tutupnya jam sembilan.
?mm
=He believes it closes at nine.
-It is a long way to the pharmacy.
-He is certain that it is closed.
-He has never been there.
~As far as I know=setahuku
!"Far" di sini bukan soal jarak.

m|Did Nancy get the lead role?|Nancy dapat peran utama?
f|I wouldn't be surprised.|Aku tidak akan heran.
?wm
=It is quite possible.
-She was surprised by the news.
-Nancy did not want the role.
-It would be a big surprise.
~wouldn't be surprised=kemungkinan besar iya
!Tidak heran berarti menurutnya itu mungkin sekali.

f|Does this train stop at Greenville?|Kereta ini berhenti di Greenville?
m|I'm not positive, but I think so.|Tidak yakin sih, tapi kayaknya iya.
?mm
=The train probably stops there.
-The train does not stop there.
-He has a bad feeling about the train.
-He is going to Greenville, too.
~not positive=tidak yakin
!"Positive" di sini berarti yakin.

m|I have two hours before my next class.|Aku ada waktu dua jam sebelum kelas berikutnya.
f|Why not see the photo exhibit?|Kenapa tidak lihat pameran fotonya?
?What does the woman suggest?
=Visiting the exhibit
-Taking photos of the class
-Skipping the next class
-Asking why the exhibit closed
~Why not=bagaimana kalau
!"Why not" + kata kerja adalah saran, bukan menanyakan alasan.

f|I can't decide what to give my parents.|Aku bingung mau kasih apa ke orang tuaku.
m|How about a photo album?|Bagaimana kalau album foto?
?What does the man do?
=He makes a suggestion.
-He asks about her parents.
-He shows the woman his photos.
-He buys the woman a gift.
~How about=bagaimana kalau
!"How about" adalah cara memberi saran.

m|My eyes hurt from looking at this screen.|Mataku sakit melihat layar terus.
f|Let's take a break, then.|Kalau begitu istirahat dulu.
?What does the woman suggest?
=Resting for a while
-Breaking the screen
-Buying a larger screen
-Seeing an eye doctor
~Let's=ayo, saran untuk melakukan bersama
!"Take a break" berarti istirahat, bukan merusak.

f|Harry passed the chemistry final.|Harry lulus ujian akhir kimia.
m|So he did study!|Jadi dia belajar juga ternyata!
?What had the man assumed?
=Harry had not studied.
-Harry would pass easily.
-Harry was a chemistry teacher.
-Harry had studied all week.
~So he did study=ternyata dia belajar
!"Did" ditekankan karena dia kaget. Tadinya dia mengira Harry tidak belajar.

m|I'll take my motorcycle to the interview.|Aku ke wawancara naik motor saja.
f|You do have a motorcycle!|Ternyata kamu punya motor!
?What had the woman assumed?
=The man did not own a motorcycle.
-The man would drive a car.
-The man had canceled the interview.
-The man was afraid of motorcycles.
~You do have=ternyata kamu punya
!Penekanan "do" menandakan tadinya dia mengira sebaliknya.

f|Sorry, the last bus has already left.|Maaf, bus terakhirnya sudah berangkat.
m|You mean I have to walk?|Maksudnya aku harus jalan kaki?
?What can be inferred about the man?
=He expected to take the bus.
-He enjoys walking at night.
-He got off the wrong bus.
-He is a bus driver.
~You mean=maksudnya, kaget
!Nada kagetnya menunjukkan dia tadinya mau naik bus.

m|I think we should paint the room yellow.|Menurutku kamarnya dicat kuning saja.
f|If you ask me, white would be better.|Kalau menurutku, putih lebih bagus.
?wm
=She prefers a different color.
-She wants the man to ask her again.
-She likes the man's choice.
-She has painted the room already.
~If you ask me=menurutku
!"If you ask me" bukan minta ditanya, melainkan menyampaikan pendapat.

f|Should I wear the blue tie or the gray one, for my brother?|Dasi untuk adikku, yang biru atau yang abu-abu?
m|I'd go with the blue.|Aku pilih yang biru.
?mm
=He recommends the blue tie.
-He will go with her brother.
-He is wearing a blue tie.
-He does not like either one.
~I'd go with=aku pilih
!"Go with" di sini memilih, bukan pergi bersama.

m|This course is a waste of time.|Mata kuliah ini buang-buang waktu.
f|I don't know. I've learned a lot.|Ah, masa. Aku belajar banyak.
?wi
=She does not agree with the man.
-She does not know which course to take.
-She has wasted a lot of time.
-She learned nothing in the course.
~I don't know=belum tentu, kurang setuju
!"I don't know" di sini cara halus untuk tidak setuju.

f|Everyone says the river is safe for swimming.|Semua orang bilang sungainya aman untuk berenang.
m|That's not what I heard.|Yang kudengar tidak begitu.
?mi
=The river may be dangerous.
-He cannot hear the woman.
-He swims there often.
-The river is noisy.
~That's not what I heard=aku dengar sebaliknya
!Dia mendengar informasi yang berlawanan.

m|You should enter the photo contest.|Kamu harus ikut lomba foto.
f|I might, if I can find a good subject.|Mungkin, kalau aku dapat objek yang bagus.
?wm
=She is thinking about entering.
-She has already won the contest.
-She dislikes contests.
-She is failing a subject.
~I might=mungkin
!"Might" berarti belum pasti. "Subject" di sini objek foto, bukan mata kuliah.

f|I'm sure the store will take the shoes back.|Aku yakin tokonya mau menerima sepatunya kembali.
m|Don't be so sure.|Jangan terlalu yakin.
?mi
=The store might not accept them.
-The shoes are in the back.
-The woman should buy new shoes.
-The store is surely open.
~Don't be so sure=belum tentu
!Dia meragukan keyakinan perempuan itu.

m|Shall we ask for the check?|Kita minta tagihannya?
f|What's the hurry?|Kenapa buru-buru?
?wi
=She would like to stay longer.
-She is late for something.
-She wants to pay the bill now.
-She does not know what time it is.
~What's the hurry?=kenapa buru-buru
!Pertanyaannya menyiratkan dia belum mau pergi.

f|I'm going to complain to the manager.|Aku mau protes ke manajernya.
m|I would, too, if I were you.|Kalau aku jadi kamu, aku juga begitu.
?mm
=He supports what she is going to do.
-He will complain about her.
-He is the manager.
-He wants her to calm down.
~I would, too=aku juga akan begitu
!Dia mendukung tindakannya.

m|The new menu is much healthier.|Menu barunya jauh lebih sehat.
f|Maybe so, but it's not as tasty.|Mungkin, tapi tidak seenak dulu.
?wi
=She liked the old menu better.
-She thinks the new menu is perfect.
-She has not tried the new food.
-She does not care about taste.
~Maybe so, but=mungkin benar, tetapi
!Yang penting selalu setelah "but".

f|Let's drive all night and get there by morning.|Kita menyetir semalaman saja supaya pagi sudah sampai.
m|I'd rather get some sleep.|Aku lebih suka tidur dulu.
?mm
=He does not want to drive at night.
-He has slept enough.
-He would like to get there by morning.
-He wants the woman to drive.
~I'd rather=lebih suka
!"I'd rather" di sini menolak usulannya dengan halus.

m|We could hold the picnic in the park.|Pikniknya bisa kita adakan di taman.
f|What if it rains?|Kalau hujan bagaimana?
?wi
=She is worried about the weather.
-She does not like picnics.
-She wants to park the car.
-She knows it will rain.
~What if=bagaimana kalau
!Dia menyampaikan keraguan, bukan kepastian.

f|You're from Canada? But you have no accent!|Kamu dari Kanada? Tapi logatmu tidak kelihatan!
m|I moved here when I was three.|Aku pindah ke sini waktu umur tiga tahun.
?What surprised the woman?
=The way the man speaks
-The man's age
-The man's job
-The weather in Canada
~But you have no accent!=kaget karena tidak ada logatnya
!Yang mengejutkannya adalah cara bicara laki-laki itu.

m|I'm going to be a father!|Aku mau jadi ayah!
f|You're kidding! That's wonderful.|Masa! Senangnya.
?What does the woman mean?
=She is surprised and happy.
-She thinks the man is joking.
-She does not believe the man.
-She has two kids.
~You're kidding!=masa, kaget
!"You're kidding" dipakai untuk kaget. "That's wonderful" menunjukkan dia senang.

f|I suppose we could cancel the trip.|Kurasa perjalanannya bisa kita batalkan.
m|Let's not decide until we see the forecast.|Jangan putuskan dulu sebelum lihat ramalan cuaca.
?What does the man suggest?
=Waiting for more information
-Canceling the trip now
-Leaving before the storm
-Taking a shorter trip
~Let's not=jangan dulu
!"Not ... until" berarti menunggu ramalan cuaca dulu.
`);

  model("andai", "Pengandaian", "Kalimat dengan wish dan if sering berlawanan dengan kenyataan. Cari kenyataannya, itulah jawabannya.", `
m|Are you coming to the beach on Sunday?|Minggu ikut ke pantai?
f|I wish I didn't have to work.|Andai aku tidak harus kerja.
?wm
=She has to work on Sunday.
-She does not have a job.
-She is coming to the beach.
-She wants to work at the beach.
~I wish I didn't have to work=kenyataannya harus kerja
!Kalimat "wish" selalu berlawanan dengan kenyataan.

f|Did you see the meteor shower?|Kamu lihat hujan meteornya?
m|I would have if the sky had been clear.|Pasti lihat, kalau langitnya cerah.
?mm
=He did not see it.
-He saw it clearly.
-The sky was clear all night.
-He took a shower.
~would have if ... had been clear=kenyataannya mendung
!Pengandaian masa lalu: langitnya tidak cerah, jadi dia tidak melihat.

m|Your French is so good!|Bahasa Prancismu bagus sekali!
f|I wish my teacher thought so.|Andai guruku berpendapat begitu.
?wi
=Her teacher does not think her French is good.
-Her teacher is from France.
-Her teacher praised her French.
-She wants to be a teacher.
~I wish my teacher thought so=kenyataannya gurunya tidak berpendapat begitu
!"Wish" menunjukkan kenyataannya kebalikan.

f|Were you hurt in the accident?|Kamu luka waktu kecelakaan?
m|If I hadn't been wearing a seat belt, I would have been.|Kalau tidak pakai sabuk pengaman, pasti luka.
?mm
=The seat belt protected him.
-He was not wearing a seat belt.
-He was badly hurt.
-His seat belt was broken.
~If I hadn't been wearing=kenyataannya dia memakai
!Kenyataannya dia memakai sabuk, jadi tidak luka.

m|Did Carla win the election?|Carla menang pemilihannya?
f|She would have if more students had voted.|Menang, andai lebih banyak mahasiswa yang memilih.
?What does the woman say about Carla?
=She lost.
-She won by a few votes.
-She did not vote.
-She will run again.
~would have if more ... had voted=kenyataannya kalah
!Pemilihnya kurang, jadi kenyataannya Carla kalah.

f|Is the library open late tonight?|Perpustakaannya malam ini buka sampai malam?
m|If it were exam week, it would be.|Kalau minggu ujian, iya.
?mi
=The library closes early tonight.
-It is exam week now.
-The library is always open late.
-He has an exam tonight.
~If it were exam week=kenyataannya bukan minggu ujian
!Kenyataannya bukan minggu ujian, jadi tidak buka sampai malam.

m|How was your vacation?|Liburanmu bagaimana?
f|I wish it had lasted longer.|Andai lebih lama.
?wm
=The vacation was too short.
-The vacation was too long.
-She lost something on vacation.
-She has not been on vacation yet.
~I wish it had lasted longer=kenyataannya terlalu singkat
!Ingin lebih lama berarti kenyataannya kurang lama.

f|Why didn't you tell me about the sale?|Kenapa kamu tidak bilang ada diskon?
m|Had I known, I would have called you.|Kalau tahu, pasti kutelepon.
?mm
=He did not know about the sale.
-He called the woman about the sale.
-He knew but forgot to call.
-He was not at home.
~Had I known=kalau aku tahu (kenyataannya tidak tahu)
!"Had I known" sama dengan "If I had known". Kenyataannya dia tidak tahu.

m|Can your sister translate this letter?|Kakakmu bisa menerjemahkan surat ini?
f|If only she were here.|Andai saja dia di sini.
?wi
=Her sister is away.
-Her sister wrote the letter.
-Her sister is the only one here.
-Her sister cannot read.
~If only she were here=kenyataannya dia tidak di sini
!"If only" menyatakan harapan yang berlawanan dengan kenyataan.

f|You look cold.|Kamu kelihatan kedinginan.
m|I should have brought my jacket.|Harusnya aku bawa jaket.
?mi
=He does not have his jacket.
-He should buy a jacket.
-His jacket is too thin.
-He gave his jacket to her.
~should have brought=mestinya bawa, kenyataannya tidak
!"Should have" + V3 berarti hal itu tidak dilakukan.

m|How did you like the seats?|Tempat duduknya bagaimana?
f|We could have seen better from the parking lot.|Dari tempat parkir pun lebih kelihatan.
?wi
=The seats were very bad.
-They sat in the car.
-They could see very well.
-The parking lot was full.
~could have seen better from=saking buruknya
!Dia melebih-lebihkan untuk mengatakan kursinya sangat buruk.

f|Did you stop at the bakery?|Kamu mampir ke toko roti?
m|I would have, but it was closed.|Mau mampir, tapi tutup.
?mm
=He did not buy anything there.
-He closed the bakery.
-He stopped at the bakery first.
-The bakery was too crowded.
~would have, but=tadinya mau, tetapi tidak jadi
!"Would have, but" berarti tidak jadi dilakukan.

m|I got a ticket for parking here.|Aku kena tilang gara-gara parkir di sini.
f|You wouldn't have if you had read the sign.|Tidak akan kena kalau kamu baca rambunya.
?wi
=The man did not read the sign.
-The man read the wrong ticket.
-The sign was taken down.
-The man should buy a ticket.
~if you had read the sign=kenyataannya tidak membaca
!Kenyataannya dia tidak membaca rambu itu.

f|Is your roommate moving in with us?|Teman sekamarmu ikut tinggal bersama kita?
m|I hope so.|Semoga.
?mm
=He would like the roommate to move in.
-He knows the roommate will move in.
-He wants to move out.
-He is sure there is no room.
~I hope so=semoga (belum pasti)
!"Hope" masih mungkin terjadi, berbeda dari "wish" yang berlawanan dengan kenyataan.

m|Why did you leave the concert early?|Kenapa kamu pulang duluan dari konser?
f|If I had stayed, I would have missed the last bus.|Kalau tetap di sana, aku ketinggalan bus terakhir.
?What did the woman do?
=She caught the last bus.
-She missed the last bus.
-She stayed until the end.
-She missed the concert.
~If I had stayed=kenyataannya tidak tinggal
!Dia pulang duluan, jadi busnya tidak ketinggalan.

f|This apartment has only one window.|Apartemen ini cuma punya satu jendela.
m|If it had two, we couldn't afford it.|Kalau dua, kita tidak sanggup bayar.
?mi
=They can pay for this apartment.
-The apartment has two windows.
-They need to buy a window.
-The apartment is too expensive.
~If it had two=kenyataannya cuma satu
!Karena jendelanya cuma satu, harganya masih terjangkau.

m|Did you talk to Alice at the reception?|Kamu sempat bicara dengan Alice di resepsi?
f|I didn't know she was there! I wish I had.|Aku tidak tahu dia ada! Andai sempat.
?wm
=She is sorry that she did not see Alice.
-She had a good talk with Alice at the party.
-She did not go to the reception.
-She wishes Alice had come.
~I wish I had=menyesal karena tidak
!Alice datang, tetapi dia tidak tahu, jadi menyesal.

f|Can we finish the poster tonight?|Posternya bisa selesai malam ini?
m|Only if everybody helps.|Hanya kalau semua membantu.
?mm
=They need everyone's help to finish.
-Everybody has finished.
-Only one person can help.
-They cannot finish tonight at all.
~Only if=hanya kalau
!"Only if" adalah syarat, jadi masih mungkin.

m|This soup would be perfect with a little less pepper.|Supnya sempurna kalau ladanya kurang sedikit.
f|I'll remember that next time.|Nanti kuingat.
?What does the man imply about the soup?
=It is a little too spicy.
-It needs more pepper.
-It is perfect as it is.
-It is not warm enough.
~would be perfect with ... less=sekarang belum sempurna
!"Would be" menunjukkan sekarang belum sempurna karena ladanya kebanyakan.

f|Unless it snows, the race starts at ten.|Kecuali kalau turun salju, lombanya mulai jam sepuluh.
m|I'll set my alarm for eight.|Kupasang alarm jam delapan.
?What does the woman say about the race?
=It will be held if there is no snow.
-It will be held even in heavy snow.
-It has been canceled.
-It starts at eight.
~Unless=kecuali kalau
!"Unless it snows" sama dengan "if it does not snow".

m|Your brother drives like a race car driver.|Adikmu menyetirnya seperti pembalap.
f|I'd feel safer if he didn't.|Aku lebih tenang kalau dia tidak begitu.
?wi
=Her brother drives too fast.
-Her brother is a safe driver.
-Her brother won a race.
-Her brother does not have a car.
~I'd feel safer if he didn't=kenyataannya dia begitu
!Kenyataannya adiknya ngebut, jadi dia tidak tenang.

f|Do you regret selling your boat?|Kamu menyesal menjual kapalmu?
m|If I still had it, I'd be out on the lake today.|Kalau masih punya, hari ini aku sudah di danau.
?mi
=He misses having a boat.
-He is going to the lake.
-He still owns the boat.
-He is glad he sold the boat.
~If I still had it=kenyataannya sudah tidak punya
!Dia membayangkan kalau masih punya, jadi dia agak menyesal.

m|Could you have done the project alone?|Kamu sanggup mengerjakan proyek itu sendirian?
f|Not without Ken's help.|Tidak, kalau tanpa bantuan Ken.
?wm
=Ken helped her with the project.
-She worked alone on the project.
-Ken did not help her.
-Ken could not finish the project.
~Not without Ken's help=berkat bantuan Ken
!"Not without" adalah dua negatif: Ken memang membantu.

f|I wonder why Paul hasn't called.|Kenapa ya Paul belum menelepon.
m|He would if there were any news.|Kalau ada kabar, dia pasti menelepon.
?mi
=There is no news yet.
-Paul has called him already.
-Paul has lost his phone.
-There is some bad news.
~if there were any news=kenyataannya belum ada kabar
!Paul belum menelepon berarti belum ada kabar.

m|I was hoping you would drive tonight.|Aku berharap malam ini kamu yang menyetir.
f|Sorry, I left my glasses at home.|Maaf, kacamataku ketinggalan di rumah.
?wi
=She cannot drive tonight.
-She will drive home for her glasses.
-She hopes the man will drive slowly.
-She has no driver's license.
~I was hoping=aku berharap (biasanya tidak terkabul)
!Tanpa kacamata dia tidak bisa menyetir.

f|You're good at this game!|Kamu jago main ini!
m|I ought to be. I've played it since I was five.|Ya harus. Aku main sejak umur lima tahun.
?mm
=It is natural that he plays well.
-He should practice more.
-He has played the game only five times.
-He is teaching her the game.
~I ought to be=wajar saja
!"Ought to" di sini berarti sudah sewajarnya.

m|What would you do with a million dollars?|Kalau punya sejuta dolar, mau kamu apakan?
f|I'd quit this job, for a start.|Yang pertama, aku berhenti dari pekerjaan ini.
?wi
=She does not enjoy her job.
-She has a million dollars.
-She is going to quit tomorrow.
-She wants to start a new job.
~I'd quit=andai punya uang, aku berhenti
!Ini pengandaian, jadi dia belum berhenti. Maknanya dia tidak suka pekerjaannya.

f|Did you get a good grade on the paper?|Nilai makalahmu bagus?
m|It would have been higher if I had checked my spelling.|Bisa lebih tinggi kalau ejaannya kuperiksa.
?mm
=He made spelling mistakes.
-He checked his spelling carefully.
-He got the highest grade.
-He did not write the paper.
~if I had checked=kenyataannya tidak diperiksa
!Kenyataannya tidak diperiksa, jadi ada salah eja.

m|Is Professor Yang's lecture canceled?|Kuliah Profesor Yang dibatalkan?
f|If it were, there would be a note on the door.|Kalau iya, pasti ada pengumuman di pintu.
?wi
=The lecture will probably be given.
-There is a note on the door.
-The lecture was canceled yesterday.
-The professor left the door open.
~If it were=kenyataannya tidak dibatalkan
!Tidak ada pengumuman, jadi kuliahnya tetap ada.

f|I feel terrible about losing your umbrella.|Aku tidak enak hati payungmu hilang.
m|If I hadn't lost yours first, I might be angry.|Kalau aku tidak lebih dulu menghilangkan payungmu, mungkin aku marah.
?mi
=He is not angry with her.
-He is quite angry with her.
-He has never lost an umbrella.
-He wants a new umbrella.
~If I hadn't lost yours first=kenyataannya dia pernah menghilangkan payungnya
!Dia pernah melakukan hal yang sama, jadi tidak marah.
`);

  model("simpul", "Siapa, di mana, sedang apa", "Simpulkan dari kata kuncinya. Hati-hati dengan kalimat pasif dan nama orang yang banyak.", `
m|I'd like to send this to Brazil by air, please.|Saya mau kirim ini ke Brasil lewat udara.
f|You'll need this form. And put it on the scale, please.|Anda perlu formulir ini. Dan tolong taruh di timbangan.
?Where does this conversation probably take place?
=At a post office
-At an airport gate
-At a doctor's office
-In a grocery store
~send this=mengirim paket
!"Send", formulir, dan timbangan menunjukkan kantor pos. "By air" hanya cara kirimnya.

f|Open wide. Does it hurt when I touch this one?|Buka lebar. Sakit tidak kalau yang ini kusentuh?
m|A little, when I drink something cold.|Sedikit, kalau minum yang dingin.
?Who is the woman?
=A dentist
-A waitress
-A teacher
-A store clerk
~Open wide=buka mulut lebar-lebar
!Buka mulut dan gigi yang sakit menunjukkan dokter gigi.

m|This book was due two weeks ago.|Buku ini mestinya kembali dua minggu lalu.
f|I know. How much is the fine?|Iya. Dendanya berapa?
?Who is the man?
=A librarian
-A police officer
-A bank teller
-A book publisher
~was due=jatuh tempo
!Buku terlambat dan denda menunjukkan petugas perpustakaan, bukan polisi.

f|Your table will be ready in ten minutes, sir.|Mejanya siap sepuluh menit lagi, Pak.
m|Thank you. We'll wait at the bar.|Makasih. Kami tunggu di bar.
?Where are the speakers?
=In a restaurant
-In a furniture store
-In a waiting room at a hospital
-In a library
~Your table will be ready=meja makannya disiapkan
!"Table" di sini meja makan yang dipesan, bukan meja yang dijual.

m|A little shorter on the sides, please.|Sampingnya lebih pendek sedikit ya.
f|All right. And do you want me to wash it?|Baik. Mau dikeramas juga?
?What is the woman's job?
=Cutting hair
-Washing cars
-Repairing clothes
-Building fences
~shorter on the sides=potongan rambut
!Sisi yang dipendekkan lalu dicuci menunjukkan rambut.

f|The brakes are fine, but you need new tires.|Remnya bagus, tapi bannya perlu diganti.
m|Go ahead and put them on.|Silakan dipasang.
?Who is the man probably talking to?
=A mechanic
-A bus driver
-A driving teacher
-A race car driver
~new tires=ban baru
!Yang memeriksa rem dan memasang ban adalah montir.

m|The winner was chosen by the students.|Pemenangnya dipilih oleh mahasiswa.
f|I thought the teachers decided.|Kukira dosennya yang memutuskan.
?What does the man say about the winner?
=The students selected the winner.
-The teachers chose the winner.
-The winner chose some students.
-The winner is a teacher.
~was chosen by=dipilih oleh (kalimat pasif)
!Kalimat pasif: yang memilih adalah kata setelah "by", yaitu mahasiswa.

f|Was Amy invited to speak at the ceremony?|Amy diundang berpidato di upacaranya?
m|Yes, by the president himself.|Ya, oleh rektornya sendiri.
?mm
=The president asked Amy to speak.
-Amy invited the president.
-The president spoke about Amy.
-Amy will speak by herself.
~by the president=yang mengundang adalah rektor
!Yang mengundang adalah rektor, dan Amy yang diundang.

m|Did your brother hit that car?|Adikmu menabrak mobil itu?
f|No, his car was hit by a truck.|Tidak, mobilnya yang ditabrak truk.
?What happened?
=A truck ran into her brother's car.
-Her brother ran into a truck.
-Her brother's truck was hit.
-Her brother hit another car.
~was hit by=ditabrak oleh
!Pasif: yang menabrak adalah truk.

f|Has the letter from Jane's landlord been answered?|Surat dari pemilik rumah Jane sudah dibalas?
m|Jane's lawyer is taking care of it.|Pengacara Jane yang mengurus.
?Who will answer the letter?
=Jane's lawyer
-Jane
-Jane's landlord
-The man
~Jane's lawyer=pengacaranya yang mengurus
!Banyak orang disebut. Yang mengurus adalah pengacaranya.

m|Did Martha's cousin meet Mr. Dean?|Sepupu Martha sudah bertemu Pak Dean?
f|No, but Martha's uncle did, at the airport.|Belum, tapi paman Martha sudah, di bandara.
?Who met Mr. Dean?
=Martha's uncle
-Martha's cousin
-Martha
-The woman
~Martha's uncle did=pamannya yang bertemu
!"No, but ..." menolak sepupu dan menunjuk paman.

f|I'll have the fish, and she'll have the salad.|Saya pesan ikan, dan dia salad.
m|Would you like anything to drink?|Minumnya apa?
?Who is the man?
=A waiter
-A fisherman
-A cook
-A customer
~I'll have the fish=memesan makanan
!Yang mencatat pesanan dan menawarkan minum adalah pelayan.

m|How long will you be staying with us?|Berapa malam Anda menginap?
f|Two nights. And I'd like a room with a view.|Dua malam. Saya mau kamar dengan pemandangan.
?Where does this conversation take place?
=At a hotel
-At an apartment office
-At the man's house
-At a theater
~staying with us=menginap di sini
!Dua malam dan kamar dengan pemandangan menunjukkan hotel.

f|I'm afraid this check hasn't been signed.|Maaf, cek ini belum ditandatangani.
m|Oh, sorry. Can I borrow your pen?|Oh, maaf. Boleh pinjam pulpennya?
?What will the man probably do?
=Sign the check
-Buy a pen
-Pay with cash
-Go to another bank
~hasn't been signed=belum ditandatangani
!Dia meminjam pulpen untuk menandatangani.

m|Which way to the elephants?|Ke gajah lewat mana?
f|Past the monkeys, on your left.|Lewati monyet, di sebelah kiri.
?Where are the speakers?
=At a zoo
-On a farm
-In Africa
-In a toy store
~elephants=gajah
!Gajah dan monyet dengan petunjuk arah menunjukkan kebun binatang.

f|My pictures came out too dark.|Fotoku hasilnya terlalu gelap.
m|Next time, use the flash.|Lain kali pakai lampu kilat.
?What are the speakers discussing?
=Taking photographs
-Painting a room
-Driving at night
-Buying a lamp
~use the flash=pakai lampu kilat kamera
!"Pictures" dan "flash" menunjukkan foto.

m|I missed the first act. What happened?|Aku ketinggalan babak pertama. Ceritanya apa?
f|The king discovered the letter. Shh, it's starting again.|Rajanya menemukan surat itu. Sst, sudah mulai lagi.
?Where are the speakers?
=At a play
-At a post office
-In a history class
-In a palace
~the first act=babak pertama
!"Act" adalah babak dalam drama.

f|You need two more science courses to graduate.|Kamu perlu dua mata kuliah sains lagi supaya bisa lulus.
m|Can I take them both this summer?|Boleh dua-duanya kuambil musim panas ini?
?Who is the man probably talking to?
=His academic advisor
-His classmate
-His lab partner
-His employer
~to graduate=syarat kelulusan
!Yang membahas syarat lulus adalah dosen wali.

m|I bought this yesterday, and it doesn't turn on.|Saya beli ini kemarin, dan tidak mau menyala.
f|Would you like another one or your money back?|Mau ditukar atau uangnya kembali?
?What is the man doing?
=Returning something
-Buying a gift
-Repairing a machine
-Asking for directions
~your money back=uang kembali
!Barangnya rusak, jadi dia mengembalikannya ke toko.

f|The third floor is all history. Fiction is downstairs.|Lantai tiga semuanya sejarah. Fiksi di bawah.
m|And do you sell magazines?|Majalah juga dijual?
?Where does this conversation take place?
=In a bookstore
-In a library
-In a museum
-In a classroom
~do you sell=dijual
!Kata "sell" menunjukkan toko buku, bukan perpustakaan.

m|Two adults and one child, for the seven o'clock show.|Dua dewasa dan satu anak, untuk yang jam tujuh.
f|That'll be twenty-two dollars.|Semuanya dua puluh dua dolar.
?What is the man doing?
=Buying tickets
-Reserving a hotel room
-Ordering dinner
-Paying for a class
~show=pertunjukan
!Jumlah orang dan jam pertunjukan menunjukkan pembelian karcis.

f|Turn it up. I want to hear the forecast.|Keraskan. Aku mau dengar ramalan cuaca.
m|They're still doing the sports news.|Masih berita olahraga.
?What are the speakers probably doing?
=Listening to the radio
-Playing a sport
-Reading a newspaper
-Watching the sky
~Turn it up=mengeraskan suara
!"Hear" dan "turn it up" menunjukkan radio atau siaran, bukan koran.

m|Did you give the keys to Ron or to Beth?|Kuncinya kamu kasih ke Ron atau Beth?
f|To Beth. Ron gave them to me.|Ke Beth. Ron yang memberikannya padaku.
?Who has the keys now?
=Beth
-Ron
-The woman
-The man
~To Beth=ke Beth
!Urutannya: Ron, lalu perempuan itu, lalu Beth.

f|The patient in room six is asking for you, Doctor.|Pasien di kamar enam mencari Dokter.
m|Tell him I'll be there after I see Mrs. Ito.|Bilang saya ke sana setelah menemui Bu Ito.
?What will the man do first?
=See Mrs. Ito
-Go to room six
-Call another doctor
-Talk to the nurse's patient
~after I see Mrs. Ito=setelah menemui Bu Ito
!"After" menunjukkan yang dilakukan lebih dulu adalah menemui Bu Ito.

m|The rent includes heat, but not electricity.|Sewanya termasuk pemanas, tapi listrik tidak.
f|And when can I move in?|Kapan saya bisa mulai menempati?
?What is the woman probably going to do?
=Rent an apartment
-Repair the heater
-Pay her electric bill
-Sell her house
~move in=mulai menempati
!Dia menanyakan sewa dan tanggal pindah, jadi mau menyewa.

f|These grapes look fresh. How much are they?|Anggurnya kelihatan segar. Berapa harganya?
m|Two dollars a pound. I picked them this morning.|Dua dolar per pon. Tadi pagi saya petik sendiri.
?Who is the man?
=A farmer
-A cook
-A truck driver
-A wine expert
~I picked them=saya petik sendiri
!Dia memetik dan menjual sendiri, jadi petani.

m|After the bell rings, please leave your papers on my desk.|Setelah bel berbunyi, tinggalkan kertas kalian di meja saya.
f|But I'm not finished with the last question!|Tapi soal terakhirnya belum selesai!
?What is the woman doing?
=Taking a test
-Cleaning a desk
-Reading a newspaper
-Teaching a class
~the last question=soal terakhir
!"Papers" di sini lembar jawaban ujian.

f|Keep your seat belt on until the sign goes off.|Sabuk pengamannya jangan dilepas sampai lampunya mati.
m|How soon will we land?|Kapan kita mendarat?
?Where are the speakers?
=On an airplane
-On a ship
-In a taxi
-At a train station
~land=mendarat
!"Land" di sini kata kerja: mendarat.

m|Jim's sister and Alan's roommate are getting married.|Adik Jim dan teman sekamar Alan mau menikah.
f|Really? Alan introduced them, didn't he?|Masa? Alan yang mengenalkan mereka kan?
?Who is going to marry Jim's sister?
=Alan's roommate
-Alan
-Jim
-The man
~Alan's roommate=teman sekamar Alan
!Alan hanya yang mengenalkan.

f|The paint should be dry before you hang the curtains.|Catnya harus kering dulu sebelum gordennya kamu pasang.
m|Then I'll carry the sofa in while we wait.|Kalau begitu sofanya kuangkat masuk sambil menunggu.
?What will the man do next?
=Move some furniture
-Hang the curtains
-Paint another wall
-Wash the curtains
~carry the sofa in=mengangkat sofa masuk
!Sofa adalah perabot ("furniture"). Gorden menunggu cat kering.
`);
})();
