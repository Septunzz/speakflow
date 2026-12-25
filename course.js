/* Materi peta Belajar: 12 unit, masing-masing 4 pelajaran.
   Cara menulis isi pelajaran:
     # judul
     w kata=arti=gambar; kata=arti          kosakata
     s English.=Indonesia.=English lain.    kalimat (bagian ketiga: jawaban lain yang juga benar)
     g Kalimat ___.|benar|salah|salah|alasan */
const COURSE = (() => {
  "use strict";
  const units = [];

  function parse(text, uid) {
    const lessons = [];
    text.trim().split("\n").map((l) => l.trim()).filter(Boolean).forEach((line) => {
      const kind = line[0];
      const body = line.slice(2).trim();
      if (kind === "#") { lessons.push({ id: `${uid}-${lessons.length + 1}`, unit: uid, title: body, words: [], sents: [], gaps: [] }); return; }
      const now = lessons[lessons.length - 1];
      if (kind === "w") body.split(";").forEach((p) => { const [en, id, pic = ""] = p.split("=").map((x) => x.trim()); now.words.push({ en, id, pic }); });
      if (kind === "s") { const [en, id, ...alt] = body.split("=").map((x) => x.trim()); now.sents.push({ en, id, alt }); }
      if (kind === "g") { const [q, right, a, b, why] = body.split("|").map((x) => x.trim()); now.gaps.push({ q, right, wrong: [a, b], why }); }
    });
    return lessons;
  }

  function unit(id, place, title, color, goal, guide, text) {
    units.push({ id, place, title, color, goal, guide, lessons: parse(text, id) });
  }

  unit("u1", "Gapura kampung", "Salam dan kenalan", "sawah", "Menyapa, memperkenalkan diri, dan minta orang mengulang.", [
    ["am, is, are", "Bahasa Inggris butuh kata penghubung yang tidak ada di bahasa Indonesia. I memakai am. He, she, it memakai is. You, we, they memakai are.", "I am happy. She is tired. We are ready."],
    ["Penyelamat obrolan", "Kalau tidak menangkap ucapan orang, jangan diam. Minta dia mengulang pelan-pelan.", "Can you speak slowly?"]
  ], `
# Salam pertama
w hello=halo=👋; good morning=selamat pagi=🌅; good night=selamat tidur=🌙; thank you=terima kasih=🙏; friend=teman=🧑‍🤝‍🧑; happy=senang=😊
s Good morning, my friend.=Selamat pagi, temanku.
s Hello, I am {name}.=Halo, saya {name}.
s Thank you, Alex.=Terima kasih, Alex.
s I am happy today.=Saya senang hari ini.
s Good night, see you tomorrow.=Selamat tidur, sampai jumpa besok.
g I ___ happy today.|am|is|are|I selalu berpasangan dengan am.
g We ___ happy today.|are|am|is|We berpasangan dengan are.
# Perkenalan
w name=nama; from=dari; live=tinggal; city=kota=🏙️; student=mahasiswa=🎓; meet=bertemu
s My name is {name}.=Nama saya {name}.
s I am from Indonesia.=Saya berasal dari Indonesia.
s I live in a small city.=Saya tinggal di kota kecil.
s Nice to meet you.=Senang bertemu denganmu.
s Are you a student?=Apakah kamu mahasiswa?
g You ___ my friend.|are|am|is|You selalu berpasangan dengan are.
g She ___ from Surabaya.|is|am|are|He, she, dan it berpasangan dengan is.
# Apa kabar
w fine=baik-baik saja=👌; tired=lelah=😴; hungry=lapar=🍽️; busy=sibuk; sick=sakit=🤒; ready=siap
s How are you today?=Apa kabarmu hari ini?
s I am fine, thank you.=Saya baik-baik saja, terima kasih.
s I am a little tired.=Saya sedikit lelah.
s He is busy today.=Dia (laki-laki) sibuk hari ini.
s We are ready.=Kami siap.
g He ___ sick today.|is|am|are|He berpasangan dengan is.
g They ___ not hungry.|are|is|am|They berpasangan dengan are. Kata not diletakkan sesudahnya.
# Tolong ulangi
w speak=berbicara=🗣️; slowly=pelan-pelan=🐢; again=lagi=🔁; understand=mengerti; word=kata; sorry=maaf
s Can you speak slowly?=Bisakah kamu berbicara pelan-pelan?
s Sorry, I don't understand.=Maaf, saya tidak mengerti.
s Please say it again.=Tolong ucapkan lagi.=Say it again, please.
s What does this word mean?=Apa arti kata ini?
s I speak a little English.=Saya berbicara sedikit bahasa Inggris.
g I ___ understand.|don't|am not|doesn't|Untuk kata kerja, I memakai don't, bukan am not.
g What ___ this word mean?|does|do|is|This word itu satu benda, jadi memakai does.
`);

  unit("u2", "Kos baru", "Keluarga dan orang", "langit", "Menceritakan keluarga, orang, pekerjaan, dan barang milik siapa.", [
    ["have dan has", "Untuk bilang punya: I, you, we, they memakai have. He, she, it memakai has.", "I have two brothers. She has a big family."],
    ["my, your, his, her", "Kata pemilik diletakkan sebelum bendanya, terbalik dari bahasa Indonesia. Tas dia (perempuan) menjadi her bag.", "This is her bag."]
  ], `
# Keluarga
w mother=ibu=👩; father=ayah=👨; brother=saudara laki-laki=👦; sister=saudara perempuan=👧; family=keluarga=👨‍👩‍👧; child=anak=👶
s I have two brothers.=Saya punya dua saudara laki-laki.
s My mother is a teacher.=Ibu saya seorang guru.
s She has a big family.=Dia (perempuan) punya keluarga besar.
s My father works every day.=Ayah saya bekerja setiap hari.
s Do you have a sister?=Apakah kamu punya saudara perempuan?
g She ___ two children.|has|have|is|He, she, dan it memakai has.
g My parents ___ a small house.|have|has|are|Parents itu lebih dari satu orang, jadi memakai have.
# Orangnya seperti apa
w tall=tinggi=🦒; short=pendek; young=muda; kind=baik hati=💛; funny=lucu=😄; smart=pintar=🧠
s My brother is tall and funny.=Saudara laki-laki saya tinggi dan lucu.
s Your sister is very kind.=Saudara perempuanmu sangat baik hati.
s They are young and smart.=Mereka muda dan pintar.
s He is not short.=Dia (laki-laki) tidak pendek.
s Is your teacher kind?=Apakah gurumu baik hati?
g ___ sister is very kind.|Your|You|Yours|Sebelum benda, pakai your.
g He is ___ doctor.|a|an|some|Doctor diawali bunyi mati, jadi memakai a.
# Pekerjaan
w teacher=guru=👩‍🏫; doctor=dokter=🩺; engineer=insinyur=👷; farmer=petani=🧑‍🌾; work=bekerja=💼; office=kantor=🏢
s My father is a farmer.=Ayah saya seorang petani.
s She works in an office.=Dia (perempuan) bekerja di kantor.
s I want to be an engineer.=Saya ingin menjadi insinyur.
s What do you do?=Apa pekerjaanmu?
s The doctor works at night.=Dokter itu bekerja pada malam hari.
g She is ___ engineer.|an|a|some|Engineer diawali bunyi vokal, jadi memakai an.
g My uncle ___ in a hospital.|works|work|working|He, she, it: kata kerjanya ditambah s.
# Punya siapa
w house=rumah=🏠; room=kamar=🚪; key=kunci=🔑; phone=ponsel=📱; bag=tas=🎒; bicycle=sepeda=🚲
s This is my room.=Ini kamar saya.
s That is her bicycle.=Itu sepeda dia (perempuan).
s Where is your phone?=Di mana ponselmu?
s His house is near the school.=Rumah dia (laki-laki) dekat sekolah.
s These are our keys.=Ini kunci-kunci kami.
g This is Sari. ___ bag is new.|Her|She|His|Sari perempuan, dan sebelum benda dipakai her.
g ___ are my keys.|These|This|That|Keys lebih dari satu, jadi memakai these.
`);

  unit("u3", "Warung pojok", "Makan dan minum", "genteng", "Memesan makanan, menyebut rasa, dan membayar.", [
    ["I would like", "Saat memesan, I would like jauh lebih sopan daripada I want.", "I would like a coffee, please."],
    ["Tambahan s", "Untuk he, she, it, kata kerja ditambah s. Ini kesalahan paling sering.", "She drinks tea. He eats rice."]
  ], `
# Pesan makanan
w coffee=kopi=☕; tea=teh=🍵; water=air=💧; rice=nasi=🍚; chicken=ayam=🍗; egg=telur=🥚
s I would like a coffee, please.=Saya mau satu kopi, tolong.
s Can I have some water?=Boleh saya minta air?
s I eat rice every day.=Saya makan nasi setiap hari.
s She drinks tea in the morning.=Dia (perempuan) minum teh di pagi hari.
s We want two fried eggs.=Kami mau dua telur goreng.
g I ___ like a coffee, please.|would|will|am|Would like adalah cara sopan untuk meminta.
g She ___ tea in the morning.|drinks|drink|drinking|She: kata kerjanya ditambah s.
# Rasanya
w spicy=pedas=🌶️; sweet=manis=🍬; salty=asin=🧂; delicious=lezat=😋; hot=panas=🔥; cold=dingin=🧊
s This soup is too salty.=Sup ini terlalu asin.
s The fried rice is delicious.=Nasi gorengnya lezat.
s I don't like spicy food.=Saya tidak suka makanan pedas.
s My tea is cold.=Teh saya dingin.
s Is it sweet?=Apakah itu manis?
g I ___ like spicy food.|don't|doesn't|am not|I dengan kata kerja memakai don't.
g This tea is ___ hot. I can't drink it.|too|enough|much|Too berarti terlalu, sampai jadi masalah.
# Menu dan bayar
w bill=tagihan=🧾; table=meja; order=memesan; pay=membayar=💳; cheap=murah; expensive=mahal=💎
s Can I see the menu, please?=Boleh saya lihat menunya?
s We want to order now.=Kami mau memesan sekarang.
s How much is this?=Berapa harga ini?
s Can we have the bill, please?=Boleh kami minta tagihannya?
s This place is cheap but good.=Tempat ini murah tetapi bagus.
g How ___ is the coffee?|much|many|old|Untuk harga selalu how much.
g Can I ___ the menu, please?|see|seeing|saw|Setelah can, kata kerja dipakai dalam bentuk dasar.
# Kesukaanku
w breakfast=sarapan=🍳; lunch=makan siang=🍱; dinner=makan malam=🍲; favorite=kesukaan=⭐; fruit=buah=🍎; vegetable=sayur=🥦
s My favorite food is fried rice.=Makanan kesukaan saya nasi goreng.
s I always have breakfast at home.=Saya selalu sarapan di rumah.
s What do you want for dinner?=Kamu mau makan malam apa?
s She never eats vegetables.=Dia (perempuan) tidak pernah makan sayur.
s We have lunch together.=Kami makan siang bersama.
g She never ___ vegetables.|eats|eat|eating|She: kata kerjanya tetap ditambah s walau ada never.
g There isn't ___ fruit on the table.|any|some|a|Di kalimat negatif, some berubah menjadi any.
`);

  unit("u4", "Pagi di Pare", "Rutinitas dan jam", "kunyit", "Menceritakan kegiatan harian dan menyebut waktu.", [
    ["at, on, in", "Jam memakai at. Hari memakai on. Pagi, siang, bulan, dan tahun memakai in. Untuk malam: at night.", "at seven, on Monday, in the morning"],
    ["Seberapa sering", "Always, usually, often, sometimes, never diletakkan sebelum kata kerja.", "I usually study at night."]
  ], `
# Pagi hari
w wake up=bangun=⏰; take a shower=mandi=🚿; leave=berangkat; early=lebih awal; late=terlambat=🏃; class=kelas=🏫
s I wake up at five o'clock.=Saya bangun jam lima.
s He takes a shower before breakfast.=Dia (laki-laki) mandi sebelum sarapan.
s I leave home at seven.=Saya berangkat dari rumah jam tujuh.
s She is never late.=Dia (perempuan) tidak pernah terlambat.
s Do you wake up early?=Apakah kamu bangun lebih awal?
g She ___ up at six.|wakes|wake|waking|She: kata kerjanya ditambah s.
g I leave home ___ seven.|at|in|on|Jam memakai at.
# Jam berapa
w time=waktu=🕒; hour=jam (60 menit); minute=menit=⏱️; half=setengah; start=mulai; study=belajar=📖
s What time is it?=Jam berapa sekarang?
s It is half past six.=Sekarang jam setengah tujuh.
s The class starts at eight thirty.=Kelasnya mulai jam delapan tiga puluh.
s I study for two hours.=Saya belajar selama dua jam.
s Please wait five minutes.=Tolong tunggu lima menit.=Wait five minutes, please.
g The class starts ___ Monday.|on|at|in|Hari memakai on.
g I study ___ two hours every night.|for|since|at|Lamanya waktu memakai for.
# Seberapa sering
w always=selalu; usually=biasanya; sometimes=kadang-kadang; never=tidak pernah=🚫; often=sering; week=minggu=🗓️
s I usually study at night.=Saya biasanya belajar di malam hari.=Usually I study at night.
s Sometimes I cook my own food.=Kadang-kadang saya memasak makanan sendiri.=I sometimes cook my own food.
s He often plays football.=Dia (laki-laki) sering bermain sepak bola.
s We never watch television.=Kami tidak pernah menonton televisi.
s How often do you exercise?=Seberapa sering kamu berolahraga?
g He ___ football every week.|plays|play|playing|He: kata kerjanya ditambah s.
g ___ she often cook?|Does|Do|Is|Pertanyaan untuk she memakai does.
# Malam hari
w evening=petang=🌆; homework=pekerjaan rumah=📚; read=membaca=📕; sleep=tidur=🛌; clean=membersihkan=🧹; before=sebelum
s I do my homework in the evening.=Saya mengerjakan pekerjaan rumah di petang hari.
s She reads a book before bed.=Dia (perempuan) membaca buku sebelum tidur.
s I clean my room every Sunday.=Saya membersihkan kamar setiap hari Minggu.
s They go to bed at ten.=Mereka pergi tidur jam sepuluh.
s I don't sleep enough.=Saya kurang tidur.
g I do my homework ___ the evening.|in|on|at|Bagian hari memakai in the.
g They ___ to bed at ten.|go|goes|going|They memakai bentuk dasar, tanpa s.
`);

  unit("u5", "Kamar kos", "Benda dan tempat", "manggis", "Menyebut letak benda dan apa yang sedang dilakukan.", [
    ["there is, there are", "Ada satu: there is. Ada lebih dari satu: there are. Bukan have.", "There is a lamp. There are two chairs."],
    ["Sedang berlangsung", "Am, is, atau are, lalu kata kerja ditambah ing.", "She is cooking right now."]
  ], `
# Isi kamar
w bed=tempat tidur=🛏️; chair=kursi=🪑; window=jendela=🪟; door=pintu=🚪; lamp=lampu=💡; desk=meja belajar
s There is a lamp on the desk.=Ada lampu di atas meja belajar.
s There are two chairs in my room.=Ada dua kursi di kamar saya.
s The window is open.=Jendelanya terbuka.
s Please close the door.=Tolong tutup pintunya.=Close the door, please.
s Is there a bed in the room?=Apakah ada tempat tidur di kamar itu?
g There ___ two chairs in my room.|are|is|have|Two chairs lebih dari satu, jadi there are.
g There ___ a lamp on the desk.|is|are|has|Satu lampu, jadi there is.
# Letaknya
w under=di bawah=⬇️; behind=di belakang; next to=di sebelah; between=di antara; in front of=di depan; box=kotak=📦
s The cat is under the chair.=Kucingnya di bawah kursi.
s The shop is next to the bank.=Tokonya di sebelah bank.
s My shoes are behind the door.=Sepatu saya di belakang pintu.
s He is standing in front of the class.=Dia (laki-laki) sedang berdiri di depan kelas.
s The box is between the bed and the desk.=Kotaknya di antara tempat tidur dan meja belajar.
g The bank is ___ the shop and the school.|between|next|under|Di antara dua benda memakai between.
g My house is ___ to the mosque.|next|near|between|Yang memakai to hanya next to. Near tidak memakai to.
# Mencari barang
w find=menemukan=🔍; lose=kehilangan; wallet=dompet=👛; glasses=kacamata=👓; look for=mencari; here=di sini=📍
s I can't find my wallet.=Saya tidak bisa menemukan dompet saya.
s Are you looking for your glasses?=Apakah kamu sedang mencari kacamatamu?
s I always lose my keys.=Saya selalu kehilangan kunci.
s Your phone is here.=Ponselmu di sini.
s It is not in my bag.=Itu tidak ada di tas saya.
g I ___ find my keys.|can't|am not|doesn't|Tidak bisa adalah can't.
g I am looking ___ my wallet.|for|at|to|Look for artinya mencari. Look at artinya melihat ke arah.
# Sedang apa
w right now=sekarang ini; cook=memasak=🍳; wash=mencuci=🧼; sit=duduk; wait=menunggu=⏳; listen=mendengarkan=🎧
s I am washing my clothes.=Saya sedang mencuci baju saya.
s She is cooking in the kitchen.=Dia (perempuan) sedang memasak di dapur.
s They are waiting outside.=Mereka sedang menunggu di luar.
s What are you doing right now?=Kamu sedang apa sekarang ini?
s He is listening to music.=Dia (laki-laki) sedang mendengarkan musik.
g She is ___ in the kitchen.|cooking|cook|cooks|Setelah is, kata kerjanya ditambah ing.
g He is listening ___ music.|to|for|at|Listen selalu diikuti to.
`);

  unit("u6", "Jalan raya", "Arah dan kendaraan", "teh", "Bertanya arah, naik kendaraan, dan menyebut lama perjalanan.", [
    ["Memberi arah", "Langsung pakai kata kerja dasar, tanpa you.", "Go straight. Turn left at the bank."],
    ["by train, on foot", "Naik kendaraan memakai by. Jalan kaki memakai walk atau on foot.", "She goes to work by train."]
  ], `
# Tanya arah
w street=jalan=🛣️; turn left=belok kiri=⬅️; turn right=belok kanan=➡️; go straight=lurus terus=⬆️; corner=pojok; far=jauh
s Excuse me, where is the station?=Permisi, di mana stasiunnya?
s Go straight and turn left.=Lurus terus lalu belok kiri.
s It is on the corner.=Itu ada di pojok.
s Is it far from here?=Apakah itu jauh dari sini?
s Turn right at the bank.=Belok kanan di bank.
g Is it far ___ here?|from|to|at|Jauh dari memakai far from.
g ___ left at the bank.|Turn|Turning|Turns|Kalimat perintah memakai bentuk dasar.
# Naik apa
w motorcycle=sepeda motor=🏍️; train=kereta=🚆; car=mobil=🚗; walk=berjalan kaki=🚶; drive=menyetir; ride=naik (sepeda)=🚴
s I ride my bicycle to class.=Saya naik sepeda ke kelas.
s She goes to work by train.=Dia (perempuan) pergi bekerja naik kereta.
s We can walk to the market.=Kita bisa berjalan kaki ke pasar.
s Can you drive a car?=Bisakah kamu menyetir mobil?
s How do you get to campus?=Bagaimana caramu ke kampus?
g She goes to work ___ train.|by|with|on|Naik kendaraan memakai by.
g He can ___ a car.|drive|drives|driving|Setelah can selalu bentuk dasar, tanpa s.
# Berapa lama
w fast=cepat=⚡; slow=lambat=🐌; near=dekat; traffic=lalu lintas=🚦; arrive=tiba=🏁; bus stop=halte=🚏
s It takes ten minutes by motorcycle.=Butuh sepuluh menit naik sepeda motor.
s The traffic is bad today.=Lalu lintasnya buruk hari ini.
s What time does the train arrive?=Jam berapa keretanya tiba?
s The bus is slow but cheap.=Busnya lambat tetapi murah.
s The bus stop is near my house.=Haltenya dekat rumah saya.
g It ___ ten minutes to get there.|takes|take|taking|It: kata kerjanya ditambah s.
g What time ___ the train arrive?|does|do|is|The train itu satu benda, jadi memakai does.
# Tersesat
w lost=tersesat=😵; map=peta=🗺️; help=membantu=🤝; show=menunjukkan=👉; bridge=jembatan=🌉; cross=menyeberang
s I think I am lost.=Saya rasa saya tersesat.
s Can you show me on the map?=Bisakah kamu tunjukkan di peta?
s Cross the bridge and go straight.=Seberangi jembatan lalu lurus terus.
s Could you help me, please?=Bisakah Anda membantu saya?
s Thank you for your help.=Terima kasih atas bantuanmu.
g Could you ___ me, please?|help|helping|helps|Setelah could, pakai bentuk dasar.
g Can you show ___ the way?|me|I|my|Setelah kata kerja, I berubah menjadi me.
`);

  unit("u7", "Pasar", "Belanja dan harga", "genteng", "Menanyakan harga, menawar, dan membandingkan barang.", [
    ["much dan many", "How many untuk yang bisa dihitung. How much untuk harga dan yang tidak dihitung satuan.", "How many shirts? How much is it?"],
    ["Lebih dan paling", "Kata pendek ditambah er atau est. Kata panjang memakai more atau most.", "cheap, cheaper, cheapest"]
  ], `
# Berapa harganya
w price=harga=🏷️; buy=membeli=🛒; sell=menjual; money=uang=💵; shirt=kemeja=👕; shoes=sepatu=👟
s How much is this shirt?=Berapa harga kemeja ini?
s How much are these shoes?=Berapa harga sepatu ini?
s I want to buy a new bag.=Saya mau membeli tas baru.
s I don't have enough money.=Saya tidak punya cukup uang.
s They sell fresh fruit here.=Mereka menjual buah segar di sini.
g How much ___ these shoes?|are|is|do|These shoes lebih dari satu, jadi are.
g How ___ shirts do you want?|many|much|any|Shirts bisa dihitung, jadi how many.
# Menawar
w discount=potongan harga=✂️; cash=uang tunai=💴; change=uang kembalian=🪙; deal=kesepakatan=🤝; give=memberi=🎁; card=kartu=💳
s Can you give me a discount?=Bisakah kamu memberi saya potongan harga?
s It is too expensive for me.=Itu terlalu mahal untuk saya.
s Can I pay by card?=Boleh saya membayar dengan kartu?
s Here is your change.=Ini uang kembalianmu.
s I only have cash.=Saya hanya punya uang tunai.
g Can you give ___ a discount?|me|I|my|Setelah kata kerja, I berubah menjadi me.
g It is ___ expensive for me.|too|to|two|Too berarti terlalu. To dan two bunyinya sama, artinya lain.
# Ukuran dan warna
w size=ukuran=📏; bigger=lebih besar; smaller=lebih kecil; color=warna=🎨; try on=mencoba (pakaian); blue=biru=🔵
s Do you have a bigger size?=Apakah kamu punya ukuran yang lebih besar?
s Can I try it on?=Boleh saya mencobanya?
s This shirt is too small.=Kemeja ini terlalu kecil.
s I like the blue one.=Saya suka yang biru.
s What color do you want?=Kamu mau warna apa?
g Do you have a ___ size?|bigger|more big|biggest|Big itu kata pendek, jadi bigger, bukan more big.
g This shirt is cheaper ___ that one.|than|then|from|Lebih dari memakai than, bukan then.
# Membandingkan
w better=lebih baik=👍; cheaper=lebih murah; quality=mutu; choose=memilih; both=keduanya; best=terbaik=🏆
s This one is better and cheaper.=Yang ini lebih baik dan lebih murah.
s The quality is very good.=Mutunya sangat bagus.
s Which one do you like?=Kamu suka yang mana?
s I will take both.=Saya ambil keduanya.
s This is the best shop in town.=Ini toko terbaik di kota.
g This is the ___ shop in town.|best|better|good|Paling di antara semua memakai the best.
g The red one is ___ than the blue one.|cheaper|cheapest|cheap|Ada than, jadi pakai bentuk lebih: cheaper.
`);

  unit("u8", "Alun-alun", "Hobi dan perasaan", "mawar", "Bicara tentang hobi, perasaan, alasan, dan mengajak teman.", [
    ["like dan kata kerja ing", "Setelah like, love, enjoy, dan good at, kata kerja memakai ing.", "I like playing the guitar."],
    ["bored atau boring", "Bored untuk perasaan orang. Boring untuk hal yang membosankan.", "I am bored. The movie is boring."]
  ], `
# Hobi
w play=bermain=🎮; sing=bernyanyi=🎤; draw=menggambar=✏️; swim=berenang=🏊; movie=film=🎬; guitar=gitar=🎸
s I like playing the guitar.=Saya suka bermain gitar.
s She loves watching movies.=Dia (perempuan) sangat suka menonton film.
s We swim every Saturday.=Kami berenang setiap hari Sabtu.
s Do you like singing?=Apakah kamu suka bernyanyi?
s He is good at drawing.=Dia (laki-laki) pandai menggambar.
g She loves ___ movies.|watching|watch|watches|Setelah love, kata kerja memakai ing.
g He is good ___ drawing.|at|in|for|Pandai dalam sesuatu memakai good at.
# Perasaan
w sad=sedih=😢; angry=marah=😠; scared=takut=😨; bored=bosan=🥱; excited=bersemangat=🤩; nervous=gugup=😬
s I am nervous before the test.=Saya gugup sebelum ujian.
s Why are you so sad?=Kenapa kamu sedih sekali?
s He is bored at home.=Dia (laki-laki) bosan di rumah.
s I am excited about the trip.=Saya bersemangat tentang perjalanan itu.
s Please don't be angry.=Tolong jangan marah.=Don't be angry, please.
g I am ___ because the movie is too long.|bored|boring|bore|Perasaan orang memakai bored.
g She is excited ___ the trip.|about|at|to|Bersemangat tentang sesuatu memakai excited about.
# Alasan
w because=karena; so=jadi; but=tetapi; if=kalau; weather=cuaca=🌤️; rain=hujan=🌧️
s I stay home because it is raining.=Saya di rumah saja karena sedang hujan.
s I am tired, so I want to rest.=Saya lelah, jadi saya ingin istirahat.
s I like it, but it is expensive.=Saya suka, tetapi itu mahal.
s If it rains, we will stay home.=Kalau hujan, kami akan di rumah saja.=We will stay home if it rains.
s The weather is nice today.=Cuacanya bagus hari ini.
g I am hungry, ___ I want to eat.|so|because|but|Akibat memakai so. Because untuk sebab.
g If it rains, we ___ stay home.|will|are|do|Pola: If ditambah kejadian sekarang, lalu will.
# Mengajak
w join=bergabung; free=luang; weekend=akhir pekan=🏕️; idea=ide=💡; maybe=mungkin; park=taman=🌳
s Let's go to the park.=Ayo pergi ke taman.
s Do you want to join us?=Apakah kamu mau bergabung dengan kami?
s Are you free this weekend?=Apakah kamu luang akhir pekan ini?
s That is a good idea.=Itu ide yang bagus.
s Maybe we can go together.=Mungkin kita bisa pergi bersama.
g Let's ___ to the park.|go|going|to go|Setelah let's, pakai bentuk dasar.
g Do you want ___ us?|to join|join|joining|Setelah want, pakai to lalu kata kerja dasar.
`);

  unit("u9", "Stasiun", "Cerita kemarin", "langit", "Menceritakan kejadian yang sudah lewat.", [
    ["Bentuk lampau", "Bahasa Indonesia memakai kata kemarin. Bahasa Inggris mengubah kata kerjanya juga.", "go, went. eat, ate. see, saw. buy, bought."],
    ["did dan didn't", "Kalau sudah ada did, kata kerjanya kembali ke bentuk dasar.", "Did you go? I didn't go."]
  ], `
# Kemarin
w yesterday=kemarin=⏪; went=pergi (lampau); ate=makan (lampau); saw=melihat (lampau); bought=membeli (lampau); last night=tadi malam=🌃
s Yesterday I went to the market.=Kemarin saya pergi ke pasar.
s We ate fried noodles last night.=Kami makan mi goreng tadi malam.
s I saw my old friend.=Saya melihat teman lama saya.
s She bought a new phone.=Dia (perempuan) membeli ponsel baru.
s It was very fun.=Itu sangat seru.
g Yesterday I ___ to the market.|went|go|gone|Ada yesterday, jadi go berubah menjadi went.
g She ___ a new phone last week.|bought|buys|buy|Ada last week, jadi buy berubah menjadi bought.
# Bertanya masa lalu
w happen=terjadi=❗; ago=yang lalu; stay=menginap=🏨; visit=mengunjungi; trip=perjalanan=🧳; beach=pantai=🏖️
s Where did you go last week?=Kamu pergi ke mana minggu lalu?
s I visited my family two days ago.=Saya mengunjungi keluarga saya dua hari yang lalu.
s What happened to you?=Apa yang terjadi padamu?
s We stayed near the beach.=Kami menginap di dekat pantai.
s How was your trip?=Bagaimana perjalananmu?
g Where ___ you go last week?|did|do|were|Pertanyaan masa lalu memakai did.
g Did you ___ the movie?|watch|watched|watching|Sudah ada did, jadi kata kerjanya bentuk dasar.
# Hari yang sial
w forgot=lupa (lampau)=🤦; missed=ketinggalan (lampau); took=mengambil (lampau); left=meninggalkan (lampau); ticket=tiket=🎫; wrong=salah=❌
s I forgot my ticket.=Saya lupa tiket saya.
s He missed the train.=Dia (laki-laki) ketinggalan kereta.
s I didn't sleep last night.=Saya tidak tidur tadi malam.
s We took the wrong bus.=Kami naik bus yang salah.
s She left her bag on the train.=Dia (perempuan) meninggalkan tasnya di kereta.
g I didn't ___ last night.|sleep|slept|sleeping|Sudah ada didn't, jadi kembali ke bentuk dasar.
g We ___ very tired last night.|were|was|are|Bentuk lampau dari are adalah were.
# Urutan cerita
w first=pertama-tama=1️⃣; then=lalu; after that=setelah itu; finally=akhirnya=🎉; suddenly=tiba-tiba=😲; story=cerita=📖
s First, we bought the tickets.=Pertama-tama, kami membeli tiketnya.
s Then we got on the train.=Lalu kami naik kereta.
s After that, we found a hotel.=Setelah itu, kami menemukan hotel.
s Suddenly, it started to rain.=Tiba-tiba mulai hujan.
s Finally, we got home.=Akhirnya kami sampai di rumah.
g Suddenly, it ___ to rain.|started|start|starting|Cerita masa lalu, jadi start menjadi started.
g First, we ___ the tickets.|bought|buy|buyed|Buy tidak ditambah ed. Bentuk lampaunya bought.
`);

  unit("u10", "Pinggir sawah", "Rencana dan mimpi", "sawah", "Menyebut rencana, janji, dan cita-cita.", [
    ["going to dan will", "Going to untuk rencana yang sudah dipikirkan. Will untuk keputusan saat itu juga dan janji.", "I am going to travel. I will call you."],
    ["If dan will", "Bagian if memakai bentuk sekarang. Will ada di bagian satunya.", "If I study, I will pass."]
  ], `
# Rencana
w plan=rencana=📝; tomorrow=besok=⏩; next month=bulan depan; travel=bepergian=✈️; save=menabung=🐷; parents=orang tua=👨‍👩‍👦
s I am going to visit my parents.=Saya akan mengunjungi orang tua saya.
s We are going to travel next month.=Kami akan bepergian bulan depan.
s What are you going to do tomorrow?=Apa yang akan kamu lakukan besok?
s I need to save money.=Saya perlu menabung uang.
s She is not going to come.=Dia (perempuan) tidak akan datang.
g She is going ___ travel next month.|to|for|will|Polanya selalu going to.
g They ___ going to come.|are|is|do|They berpasangan dengan are.
# Janji kecil
w promise=berjanji=🤞; call=menelepon=📞; later=nanti; bring=membawa; send=mengirim=📤; worry=khawatir=😟
s I will call you later.=Saya akan meneleponmu nanti.
s Don't worry, I will help you.=Jangan khawatir, saya akan membantumu.
s I will send the file tonight.=Saya akan mengirim berkasnya malam ini.
s He won't be late.=Dia (laki-laki) tidak akan terlambat.
s Will you bring the book?=Apakah kamu akan membawa bukunya?
g I will ___ you later.|call|calling|called|Setelah will selalu bentuk dasar.
g He ___ be late. I promise.|won't|don't|isn't|Tidak akan adalah will not, disingkat won't.
# Membuat janji temu
w meeting=rapat=👥; cancel=membatalkan=🚫; available=ada waktu; after=sesudah; date=tanggal=📅; Friday=Jumat
s Can we meet on Friday?=Bisakah kita bertemu hari Jumat?
s I am available after lunch.=Saya ada waktu sesudah makan siang.
s Sorry, I have to cancel.=Maaf, saya harus membatalkan.
s What time is the meeting?=Jam berapa rapatnya?
s See you at three o'clock.=Sampai jumpa jam tiga.
g Can we meet ___ Friday?|on|at|in|Hari memakai on.
g I have ___ cancel the meeting.|to|for|must|Harus adalah have to.
# Cita-cita
w dream=impian=💭; hope=berharap=🌠; become=menjadi; abroad=di luar negeri=🌏; job=pekerjaan=💼; future=masa depan=🔮
s I hope I can study abroad.=Saya berharap bisa belajar di luar negeri.
s My dream is to become an engineer.=Impian saya menjadi insinyur.
s I want to find a good job.=Saya ingin menemukan pekerjaan yang bagus.
s What is your plan for the future?=Apa rencanamu untuk masa depan?
s If I work hard, I will succeed.=Kalau saya bekerja keras, saya akan berhasil.=I will succeed if I work hard.
g If I work hard, I ___ succeed.|will|did|am|Pola: If ditambah bentuk sekarang, lalu will.
g My dream is to ___ an engineer.|become|becoming|became|Setelah to, pakai bentuk dasar.
`);

  unit("u11", "Kampus", "Tugas dan pendapat", "manggis", "Membahas tugas, memberi pendapat dan saran, serta menyebut yang sudah selesai.", [
    ["have to dan should", "Have to berarti harus. Should berarti sebaiknya. Setelah keduanya, pakai bentuk dasar.", "I have to finish it. You should rest."],
    ["Sudah melakukan", "Have atau has, lalu bentuk ketiga. Dipakai untuk hal yang sudah terjadi tanpa menyebut kapan.", "I have finished my report."]
  ], `
# Tugas kuliah
w assignment=tugas kuliah=📄; deadline=tenggat=⏳; finish=menyelesaikan=✅; difficult=sulit=🧗; easy=mudah; report=laporan=📑
s I have to finish my assignment tonight.=Saya harus menyelesaikan tugas kuliah saya malam ini.
s The deadline is on Monday.=Tenggatnya hari Senin.
s This question is too difficult.=Pertanyaan ini terlalu sulit.
s Do we have to write a report?=Apakah kita harus menulis laporan?
s She doesn't have to come.=Dia (perempuan) tidak harus datang.
g She ___ to finish it today.|has|have|must|She memakai has to. Must tidak memakai to.
g He ___ have to come.|doesn't|don't|isn't|He memakai doesn't.
# Pendapat
w opinion=pendapat=💬; agree=setuju=👍; disagree=tidak setuju=👎; important=penting=❗; reason=alasan; example=contoh
s I think this idea is good.=Menurut saya ide ini bagus.
s In my opinion, practice is important.=Menurut pendapat saya, latihan itu penting.
s I agree with you.=Saya setuju denganmu.
s Can you give me an example?=Bisakah kamu memberi saya contoh?
s What is the reason?=Apa alasannya?
g I ___ with you.|agree|am agree|agreeing|Agree sudah kata kerja, jadi tidak memakai am.
g What ___ you think?|do|are|is|Think itu kata kerja, jadi pertanyaannya memakai do.
# Memberi saran
w should=sebaiknya; try=mencoba; rest=istirahat=🛋️; practice=berlatih=🏋️; mistake=kesalahan=🙈; improve=meningkatkan=📈
s You should get some rest.=Kamu sebaiknya beristirahat.
s Don't be afraid of mistakes.=Jangan takut dengan kesalahan.
s I want to improve my English.=Saya ingin meningkatkan bahasa Inggris saya.
s Try to speak every day.=Cobalah berbicara setiap hari.
s We learn from our mistakes.=Kita belajar dari kesalahan kita.
g You should ___ more water.|drink|to drink|drinking|Setelah should, langsung bentuk dasar tanpa to.
g You ___ worry too much.|shouldn't|aren't|not should|Sebaiknya jangan adalah shouldn't.
# Sudah dan belum
w already=sudah=☑️; yet=belum (di akhir kalimat); since=sejak; just=baru saja; ever=pernah; year=tahun=📆
s I have finished my report.=Saya sudah menyelesaikan laporan saya.
s She hasn't eaten yet.=Dia (perempuan) belum makan.
s Have you ever been to Bali?=Apakah kamu pernah ke Bali?
s I have lived here for two years.=Saya sudah tinggal di sini selama dua tahun.
s I have just sent the email.=Saya baru saja mengirim emailnya.
g I have ___ my report.|finished|finish|finishing|Setelah have, pakai bentuk ketiga: finished.
g I have lived here ___ January.|since|for|from|Titik mulai memakai since. Lamanya waktu memakai for.
`);

  unit("u12", "Ruang sidang", "Presentasi tugas akhir", "kunyit", "Membuka presentasi, menjelaskan alat dan hasil uji, serta menjawab penguji.", [
    ["Kalimat pasif", "Di laporan teknik, yang penting alatnya, bukan orangnya. Pakai is atau was, lalu bentuk ketiga.", "The voltage is measured. The system was tested."],
    ["Membaca grafik", "Tunjukkan dulu gambarnya, baru sebutkan perubahannya.", "This graph shows that the voltage increases."]
  ], `
# Membuka presentasi
w present=mempresentasikan=📽️; purpose=tujuan=🎯; project=proyek=🛠️; background=latar belakang; begin=memulai=▶️; explain=menjelaskan
s Good morning, everyone.=Selamat pagi, semuanya.
s Today I would like to present my final project.=Hari ini saya ingin mempresentasikan tugas akhir saya.
s The purpose of this project is to save energy.=Tujuan proyek ini adalah menghemat energi.
s Let me begin with the background.=Izinkan saya memulai dari latar belakang.
s I will explain it step by step.=Saya akan menjelaskannya langkah demi langkah.
g I would like ___ present my project.|to|for|will|Polanya would like to.
g Let me ___ with the background.|begin|to begin|beginning|Setelah let me, pakai bentuk dasar tanpa to.
# Menjelaskan alat
w voltage=tegangan=⚡; current=arus; power=daya=🔌; battery=baterai=🔋; circuit=rangkaian; measure=mengukur=📐
s The converter changes the voltage.=Konverter itu mengubah tegangan.
s The battery is charged by the system.=Baterainya diisi oleh sistem.
s The current is too high.=Arusnya terlalu tinggi.
s This circuit has two switches.=Rangkaian ini punya dua sakelar.
s The power is measured every second.=Dayanya diukur setiap detik.
g The battery is ___ by the system.|charged|charge|charging|Pasif: is ditambah bentuk ketiga.
g The voltage ___ measured every second.|is|does|has|Pasif masa sekarang memakai is.
# Menunjukkan hasil
w result=hasil=📊; graph=grafik=📈; increase=meningkat=🔺; decrease=menurun=🔻; test=pengujian=🧪; efficiency=efisiensi
s As you can see, the voltage increases.=Seperti yang Anda lihat, tegangannya meningkat.
s This graph shows the test results.=Grafik ini menunjukkan hasil pengujian.
s The efficiency is about ninety percent.=Efisiensinya sekitar sembilan puluh persen.
s The temperature decreased after ten minutes.=Suhunya menurun setelah sepuluh menit.
s The results are better than before.=Hasilnya lebih baik daripada sebelumnya.
g This graph ___ the test results.|shows|show|showing|This graph itu satu benda, jadi shows.
g The converter ___ tested last week.|was|is|has|Pasif masa lalu memakai was.
# Menjawab penguji
w question=pertanyaan=❓; answer=menjawab; problem=masalah=⚠️; solve=memecahkan=🧩; main=utama; conclusion=kesimpulan=🏁
s Thank you for your question.=Terima kasih atas pertanyaan Anda.
s Could you repeat the question, please?=Bisakah Anda mengulangi pertanyaannya?
s The main problem was the heat.=Masalah utamanya adalah panas.
s We solved it with a bigger fan.=Kami memecahkannya dengan kipas yang lebih besar.
s In conclusion, the system works well.=Kesimpulannya, sistem ini bekerja dengan baik.
g We ___ the problem last month.|solved|solve|have solved|Ada last month, jadi memakai bentuk lampau solved.
g Thank you for ___ to me.|listening|listen|to listen|Setelah for, kata kerja memakai ing.
`);

  return units;
})();

if (typeof module !== "undefined") module.exports = COURSE;
