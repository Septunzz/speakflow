/* Soal reading bergaya TOEFL. Bacaan dan soalnya ditulis sendiri untuk SpeakFlow, bukan soal resmi ETS.
   Susunannya mengikuti dokumen ETS: iBT 2026 (50 soal: lengkapi kata, bacaan sehari-hari, bacaan akademik)
   dan ITP Level 1 (50 soal, 55 menit, skor 31-67). Tiap bagian punya 30 set: satu set per hari selama 30 hari.
   Format:  # Bidang | Judul                          awal satu bacaan (lengkapi kata: judul saja)
            > Kalimat.|Artinya.                       paragraf atau baris baru
            + Kalimat.|Artinya.                       kalimat lanjutan di paragraf yang sama
            ~ kata = arti                             kata penting, bisa ditekan di bacaan
            ? jenis | Pertanyaan                      lalu "@ nomor kalimat bukti", "= benar", tiga "- pengecoh", "! pembahasan"
            * kata: penjelasan                        khusus lengkapi kata, urut sesuai kata yang hurufnya hilang */
const READING = (() => {
  "use strict";
  const parts = [];
  const tests = [];
  const HOLES = 5, HOLES_TEST = 10; // iBT memakai sepuluh kata per paragraf, latihan harian lima

  /** Menghilangkan paruh kedua setiap kata kedua, mulai dari kalimat kedua. Nama, angka, dan kata satu huruf dilewati. */
  function cut(lines, max) {
    let seen = 0, want = 1, n = 0;
    return lines.map((l, i) => {
      if (!i) return [l.en];
      const out = [];
      l.en.split(/(\s+)/).forEach((t) => {
        const m = /^\s+$/.test(t) ? null : t.match(/^([^A-Za-z]*)([A-Za-z]+)(.*)$/);
        if (!/^\s+$/.test(t)) seen += 1;
        if (m && seen > want && n < max && /^[a-z]{2,}$/.test(m[2]) && !/^['-]/.test(m[3])) {
          want = seen + 1;
          const keep = Math.floor(m[2].length / 2);
          out.push(m[1], { n: n++, word: m[2], show: m[2].slice(0, keep), rest: m[2].slice(keep) }, m[3]);
        } else out.push(t);
      });
      return out.reduce((a, x) => { if (typeof x === "string" && typeof a[a.length - 1] === "string") a[a.length - 1] += x; else a.push(x); return a; }, []);
    });
  }

  function parse(id, kind, text, max) {
    const groups = [];
    let g = null, q = null;
    text.trim().split("\n").map((l) => l.trim()).filter(Boolean).forEach((l) => {
      const c = l[0], rest = l.slice(1).trim();
      if (c === "#") {
        const [a, b] = rest.split(" | ");
        g = { id: `${id}.${groups.length}`, kind, field: b ? a : "", title: b || a, lines: [], words: [], qs: [] };
        q = null; groups.push(g); return;
      }
      if (c === ">" || c === "+") { const [en, idn] = rest.split("|"); g.lines.push({ en, id: idn, start: c === ">" }); return; }
      if (c === "~") { const [en, idn] = rest.split(" = "); g.words.push({ en, id: idn }); return; }
      if (c === "*") { const at = rest.indexOf(": "); g.qs.push({ id: `${g.id}.${g.qs.length}`, type: "kata", right: rest.slice(0, at), why: rest.slice(at + 2) }); return; }
      if (c === "?") { const at = rest.indexOf(" | "); q = { id: `${g.id}.${g.qs.length}`, type: rest.slice(0, at), q: rest.slice(at + 3), at: [], right: "", wrong: [], why: "" }; g.qs.push(q); return; }
      if (c === "@") q.at = rest.split(",").map((x) => +x - 1);
      else if (c === "=") q.right = rest; else if (c === "-") q.wrong.push(rest); else if (c === "!") q.why = rest;
    });
    if (kind === "kata") groups.forEach((x) => { x.pieces = cut(x.lines, max); });
    return groups;
  }
  const part = (id, title, about) => parts.push({ id, title, about, sets: [] });
  const set = (text) => { const p = parts[parts.length - 1]; const id = `${p.id}${p.sets.length + 1}`; p.sets.push({ id, groups: parse(id, p.id, text, HOLES) }); };
  const test = (id, title, about, minutes, pieces) => tests.push({ id, title, about, minutes, groups: pieces.flatMap(([kind, text], i) => parse(`${id}${"abcdefgh"[i]}`, kind, text, HOLES_TEST)) });

  // ======================= LENGKAPI KATA (iBT 2026: Complete the Words) =======================
  part("kata", "Lengkapi kata", "Satu paragraf pendek dengan lima kata yang hurufnya hilang separuh. Ini soal pertama di TOEFL iBT 2026.");
  set(`
# Morning Walks
> Many people walk in the morning.|Banyak orang berjalan kaki di pagi hari.
+ They like the fresh air, and they feel good after a short walk.|Mereka suka udara segar, dan merasa enak setelah jalan singkat.
+ Some of them walk with a friend.|Sebagian berjalan bersama teman.
* like: suka. Sesudah "they" dipakai bentuk dasar.
* fresh: segar, menerangkan "air".
* and: dan, menyambung dua kalimat.
* feel: merasa.
* after: sesudah.
`);
  set(`
# Water
> Every living thing needs water.|Setiap makhluk hidup butuh air.
+ People use clean water for drinking, for cooking food, and for washing clothes.|Orang memakai air bersih untuk minum, memasak makanan, dan mencuci pakaian.
+ Without it, life is not possible.|Tanpa air, kehidupan tidak mungkin ada.
* use: memakai. Sesudah "people" dipakai bentuk dasar.
* water: air. Itu topik teks ini.
* drinking: minum. Sesudah "for" dipakai bentuk -ing.
* cooking: memasak, sejajar dengan "drinking" dan "washing".
* and: dan, sebelum benda terakhir dalam deretan.
`);
  set(`
# The Library
> The library is a quiet place to study.|Perpustakaan adalah tempat yang tenang untuk belajar.
+ Students can borrow books there, and they can use the computers for free.|Mahasiswa bisa meminjam buku di sana, dan bisa memakai komputernya gratis.
+ It closes at nine in the evening.|Perpustakaan tutup jam sembilan malam.
* can: bisa.
* books: buku, lebih dari satu.
* and: dan.
* can: bisa, sama dengan sebelumnya.
* the: kata sandang untuk komputer di perpustakaan itu.
`);
  set(`
# Rice
> Rice is an important food in Asia.|Nasi adalah makanan penting di Asia.
+ Farmers grow it in wet fields, and most families eat it every day.|Petani menanam padi di sawah yang basah, dan kebanyakan keluarga memakannya setiap hari.
+ It is cheap and easy to cook.|Harganya murah dan mudah dimasak.
* grow: menanam.
* in: di dalam. "In wet fields" berarti di sawah.
* fields: ladang atau sawah.
* most: sebagian besar.
* eat: makan. "Families" jamak, jadi tanpa -s.
`);
  set(`
# Birds
> Birds build their nests in many places.|Burung membuat sarang di banyak tempat.
+ Some birds use small sticks and grass, but others make holes in old trees.|Sebagian burung memakai ranting kecil dan rumput, tetapi yang lain membuat lubang di pohon tua.
+ A good nest keeps the eggs warm.|Sarang yang baik menjaga telurnya tetap hangat.
* birds: burung, jamak karena "some".
* small: kecil, menerangkan "sticks".
* and: dan.
* but: tetapi. "Some ... but others ..." menandai perbedaan.
* make: membuat.
`);
  set(`
# A New Language
> Learning a new language takes time.|Belajar bahasa baru butuh waktu.
+ You should practice every day, even when you have only a few minutes.|Kamu sebaiknya berlatih setiap hari, bahkan saat hanya punya beberapa menit.
+ Small steps lead to big results.|Langkah kecil membawa hasil besar.
* should: sebaiknya.
* every: setiap.
* even: bahkan.
* you: kamu.
* only: hanya.
`);
  set(`
# Rain Forests
> Rain forests are full of life.|Hutan hujan penuh dengan kehidupan.
+ More than half of all plants and animals live in these warm, wet places.|Lebih dari separuh tumbuhan dan hewan hidup di tempat yang hangat dan basah ini.
+ Many of them have no name yet.|Banyak yang belum punya nama.
* than: daripada. Pasangannya "more".
* of: dari. "Half of" berarti separuh dari.
* plants: tumbuhan, jamak karena "all".
* animals: hewan.
* in: di dalam.
`);
  set(`
# Bridges
> A bridge connects two places.|Jembatan menghubungkan dua tempat.
+ Long ago, people built simple bridges from wood, but today most of them are steel.|Dahulu orang membuat jembatan sederhana dari kayu, tetapi sekarang kebanyakan dari baja.
+ Steel is strong and lasts for many years.|Baja itu kuat dan tahan bertahun-tahun.
* ago: yang lalu. "Long ago" berarti dahulu kala.
* built: membangun, bentuk lampau dari "build".
* bridges: jembatan. Itu topiknya.
* wood: kayu, bahan jembatan lama.
* today: sekarang, lawan dari "long ago".
`);
  set(`
# Healthy Teeth
> Healthy teeth are important at every age.|Gigi sehat penting di segala umur.
+ Dentists say that people should brush their teeth twice a day and eat less sugar.|Dokter gigi berkata orang sebaiknya menyikat gigi dua kali sehari dan mengurangi gula.
+ They should also visit a dentist every year.|Mereka juga sebaiknya ke dokter gigi setiap tahun.
* say: berkata. "Dentists" jamak, jadi tanpa -s.
* people: orang.
* brush: menyikat. Sesudah "should" dipakai bentuk dasar.
* teeth: gigi, bentuk jamak dari "tooth".
* day: hari. "Twice a day" berarti dua kali sehari.
`);
  set(`
# The Sun
> The Sun is a star at the center of our solar system.|Matahari adalah bintang di pusat tata surya kita.
+ It gives us light and heat, and without its energy nothing could grow here.|Matahari memberi kita cahaya dan panas, dan tanpa energinya tidak ada yang bisa tumbuh di sini.
+ It is much larger than the Earth.|Ukurannya jauh lebih besar daripada Bumi.
* gives: memberi. "It" tunggal, jadi ada -s.
* light: cahaya.
* heat: panas.
* without: tanpa.
* energy: energi.
`);
  set(`
# Volcanoes
> A volcano is an opening in the surface of the Earth.|Gunung berapi adalah lubang di permukaan Bumi.
+ When pressure grows deep below the ground, hot rock and gas come out quickly.|Saat tekanan meningkat jauh di bawah tanah, batuan panas dan gas keluar dengan cepat.
+ The soil around volcanoes is often rich.|Tanah di sekitar gunung berapi sering subur.
* pressure: tekanan.
* deep: dalam.
* the: kata sandang untuk "ground".
* hot: panas, menerangkan "rock".
* and: dan.
`);
  set(`
# City Parks
> Parks make cities better places to live.|Taman membuat kota lebih enak ditinggali.
+ Trees clean the air, give cool shade, and offer children a safe place to play.|Pohon membersihkan udara, memberi keteduhan, dan menawarkan tempat bermain yang aman bagi anak-anak.
+ Visitors often feel calmer after a short visit.|Pengunjung sering merasa lebih tenang setelah kunjungan singkat.
* clean: membersihkan. "Trees" jamak, jadi tanpa -s.
* air: udara.
* cool: sejuk.
* and: dan, sebelum hal terakhir dalam deretan.
* children: anak-anak, bentuk jamak dari "child".
`);
  set(`
# Ants
> Ants live together in large groups called colonies.|Semut hidup bersama dalam kelompok besar yang disebut koloni.
+ Each ant has a job, such as finding food or protecting the young ones.|Setiap semut punya tugas, misalnya mencari makanan atau melindungi yang muda.
+ They talk to each other with chemicals.|Mereka berkomunikasi dengan zat kimia.
* ant: semut. Itu topiknya.
* job: tugas.
* as: seperti. "Such as" berarti misalnya.
* food: makanan.
* protecting: melindungi, sejajar dengan "finding".
`);
  set(`
# Early Maps
> The first maps were drawn on clay or skin.|Peta pertama digambar di tanah liat atau kulit.
+ They showed only small areas, because people did not know what the world looked like.|Peta itu hanya menampilkan daerah kecil, karena orang belum tahu seperti apa dunia ini.
+ Travelers slowly added new information.|Para pelancong perlahan menambahkan informasi baru.
* showed: menampilkan, bentuk lampau.
* small: kecil.
* because: karena.
* did: penanda lampau. "Did not" berarti tidak.
* know: tahu. Sesudah "did not" dipakai bentuk dasar.
`);
  set(`
# Glass
> Glass is made from very hot sand.|Kaca dibuat dari pasir yang sangat panas.
+ When the sand melts, workers can shape it into bottles, windows, and many other useful objects.|Saat pasirnya meleleh, pekerja bisa membentuknya menjadi botol, jendela, dan banyak benda berguna lain.
+ Old glass can be used again.|Kaca lama bisa dipakai lagi.
* the: kata sandang untuk "sand" yang sudah disebut.
* melts: meleleh. "Sand" tunggal, jadi ada -s.
* can: bisa.
* it: -nya, menunjuk "sand".
* bottles: botol.
`);
  set(`
# Memory
> Memory does not work like a camera.|Ingatan tidak bekerja seperti kamera.
+ Each time we remember an event, the brain builds the story again and may change some details.|Setiap kali kita mengingat suatu kejadian, otak menyusun ceritanya lagi dan mungkin mengubah beberapa rincian.
+ Two people can therefore remember the same day differently.|Karena itu dua orang bisa mengingat hari yang sama secara berbeda.
* time: kali. "Each time" berarti setiap kali.
* remember: mengingat.
* event: kejadian.
* brain: otak.
* the: kata sandang untuk "story".
`);
  set(`
# Wind Power
> People have used the wind for thousands of years.|Orang telah memanfaatkan angin selama ribuan tahun.
+ In the past it moved ships and machines, while today it produces electricity for many homes.|Dulu angin menggerakkan kapal dan mesin, sedangkan sekarang menghasilkan listrik untuk banyak rumah.
+ The best places are open and flat.|Tempat terbaiknya terbuka dan datar.
* the: kata sandang. "In the past" berarti dahulu.
* it: menunjuk "wind".
* ships: kapal.
* machines: mesin.
* today: sekarang, lawan dari "in the past".
`);
  set(`
# Whales
> Whales live in the ocean, but they are not fish.|Paus hidup di laut, tetapi bukan ikan.
+ They breathe air through a hole on top of the head, and mothers feed their young with milk.|Paus bernapas melalui lubang di atas kepala, dan induknya menyusui anaknya.
+ Some species can live for more than eighty years.|Beberapa spesies bisa hidup lebih dari delapan puluh tahun.
* breathe: bernapas.
* through: melalui.
* hole: lubang.
* top: bagian atas. "On top of" berarti di atas.
* the: kata sandang untuk "head".
`);
  set(`
# The First Schools
> In the past, most children did not go to school.|Dahulu sebagian besar anak tidak bersekolah.
+ They worked with their parents and learned useful skills at home or in the fields.|Mereka bekerja bersama orang tua dan belajar keterampilan berguna di rumah atau di ladang.
+ Only rich families could pay a teacher.|Hanya keluarga kaya yang mampu membayar guru.
* worked: bekerja, bentuk lampau.
* their: mereka punya.
* and: dan.
* useful: berguna.
* at: di. "At home" berarti di rumah.
`);
  set(`
# Honey
> Honey is one of the oldest foods in the world.|Madu adalah salah satu makanan tertua di dunia.
+ Because it contains very little water, honey can stay good for hundreds of years.|Karena mengandung sangat sedikit air, madu bisa tetap baik selama ratusan tahun.
+ Bees must visit millions of flowers to make one jar.|Lebah harus mendatangi jutaan bunga untuk membuat satu stoples.
* it: menunjuk "honey".
* very: sangat.
* water: air.
* can: bisa.
* good: baik. "Stay good" berarti tidak basi.
`);
  set(`
# Earthquakes
> Most earthquakes are too weak for people to feel.|Sebagian besar gempa terlalu lemah untuk dirasakan orang.
+ Strong ones occur when large pieces of the Earth's surface suddenly move against each other.|Gempa kuat terjadi saat bagian besar permukaan Bumi tiba-tiba bergerak saling menekan.
+ Good buildings can save many lives.|Bangunan yang baik bisa menyelamatkan banyak nyawa.
* ones: menggantikan "earthquakes" supaya tidak berulang.
* when: ketika.
* pieces: potongan, bagian.
* the: kata sandang untuk "Earth".
* surface: permukaan.
`);
  set(`
# Color and Mood
> Colors can influence the way we feel.|Warna bisa memengaruhi perasaan kita.
+ Many hospitals paint their walls light green or blue, because these colors seem to make patients calm.|Banyak rumah sakit mengecat dindingnya hijau muda atau biru, karena warna ini tampaknya membuat pasien tenang.
+ The effect is not the same in every culture.|Pengaruhnya tidak sama di setiap budaya.
* hospitals: rumah sakit, jamak karena "many".
* their: mereka punya.
* light: muda. "Light green" berarti hijau muda.
* or: atau.
* because: karena.
`);
  set(`
# The Compass
> The compass was one of the most useful inventions in history.|Kompas adalah salah satu penemuan paling berguna dalam sejarah.
+ With it, sailors could find the right direction even when clouds covered the stars at night.|Dengan kompas, pelaut bisa menemukan arah yang benar bahkan saat awan menutupi bintang di malam hari.
+ It made long trips much safer.|Kompas membuat perjalanan jauh lebih aman.
* it: menunjuk "compass".
* could: bisa, bentuk lampau dari "can".
* the: kata sandang. "The right direction" berarti arah yang benar.
* direction: arah.
* when: ketika. "Even when" berarti bahkan ketika.
`);
  set(`
# Fermented Food
> Tempeh comes from the island of Java.|Tempe berasal dari Pulau Jawa.
+ It is made by adding a special fungus to cooked soybeans, which then become a firm cake.|Tempe dibuat dengan menambahkan jamur khusus ke kedelai matang, yang kemudian menjadi padat.
+ It is rich in protein and easy to digest.|Tempe kaya protein dan mudah dicerna.
* is: adalah. "It is made" berarti dibuat.
* by: dengan. Sesudahnya bentuk -ing.
* special: khusus.
* to: ke. "Add A to B" berarti menambahkan A ke B.
* soybeans: kedelai.
`);
  set(`
# Coffee
> According to an old story, a goat herder in Ethiopia discovered coffee.|Menurut cerita lama, seorang penggembala kambing di Etiopia menemukan kopi.
+ He noticed that his goats became very active after they had eaten some small red fruit.|Dia memperhatikan kambingnya menjadi sangat lincah setelah memakan buah merah kecil.
+ Whether the story is true, nobody knows.|Tidak ada yang tahu apakah cerita itu benar.
* noticed: memperhatikan, bentuk lampau.
* his: miliknya.
* became: menjadi, bentuk lampau dari "become".
* active: lincah.
* they: mereka, menunjuk "goats".
`);
  set(`
# Migration
> Many animals travel long distances every year.|Banyak hewan menempuh jarak jauh setiap tahun.
+ They usually move in order to find food, avoid cold weather, or give birth to their young.|Mereka biasanya berpindah untuk mencari makanan, menghindari cuaca dingin, atau melahirkan anaknya.
+ Some of them always use the same route.|Sebagian selalu memakai rute yang sama.
* usually: biasanya.
* in: bagian dari "in order to", yang berarti supaya.
* to: sesudah "in order".
* food: makanan.
* cold: dingin, menerangkan "weather".
`);
  set(`
# Glaciers
> A glacier is a river of ice that moves very slowly.|Gletser adalah sungai es yang bergerak sangat lambat.
+ As it travels down a mountain, it carries heavy rocks and gradually cuts a deep valley.|Saat bergerak menuruni gunung, gletser membawa batu berat dan perlahan membentuk lembah yang dalam.
+ Many glaciers are now becoming smaller.|Banyak gletser kini mengecil.
* it: menunjuk "glacier".
* down: turun.
* mountain: gunung.
* carries: membawa. "It" tunggal, jadi "carry" menjadi "carries".
* rocks: batu.
`);
  set(`
# The Novel
> The novel is a fairly recent form of literature.|Novel adalah bentuk sastra yang cukup baru.
+ For centuries, most stories were spoken or written as poems, since these were easier to remember.|Selama berabad-abad, kebanyakan cerita diucapkan atau ditulis sebagai puisi, karena lebih mudah diingat.
+ Cheap printing later brought long stories to many readers.|Percetakan murah kelak membawa cerita panjang kepada banyak pembaca.
* centuries: berabad-abad, jamak dari "century".
* stories: cerita, jamak dari "story".
* spoken: diucapkan, bentuk ketiga dari "speak".
* written: ditulis, bentuk ketiga dari "write".
* poems: puisi.
`);
  set(`
# Recycling Metal
> Aluminum can be recycled again and again.|Aluminium bisa didaur ulang berkali-kali.
+ Making new cans from old ones requires only a small part of the energy that is needed to produce fresh metal.|Membuat kaleng baru dari yang lama hanya butuh sebagian kecil energi yang diperlukan untuk menghasilkan logam baru.
+ For this reason, old cans are valuable.|Karena itu, kaleng bekas berharga.
* new: baru, lawan dari "old".
* from: dari.
* ones: menggantikan "cans".
* only: hanya.
* small: kecil. "A small part" berarti sebagian kecil.
`);
  set(`
# Echoes
> An echo is a sound that returns to the listener.|Gema adalah bunyi yang kembali kepada pendengarnya.
+ It happens when sound waves hit a hard surface, such as a wall or a cliff, and travel back.|Gema terjadi saat gelombang bunyi mengenai permukaan keras, seperti dinding atau tebing, lalu kembali.
+ Bats use echoes to find their way in the dark.|Kelelawar memakai gema untuk mencari jalan dalam gelap.
* happens: terjadi. "It" tunggal, jadi ada -s.
* sound: bunyi.
* hit: mengenai.
* hard: keras.
* such: "Such as" berarti seperti.
`);

  // ======================= BACAAN SEHARI-HARI (iBT 2026: Read in Daily Life) =======================
  part("harian", "Bacaan sehari-hari", "Pengumuman, email, menu, jadwal, dan pesan singkat. Dua bacaan, lima soal.");
  set(`
# Pengumuman | Library Hours
> LIBRARY NOTICE|PENGUMUMAN PERPUSTAKAAN
> During exam week, the library will stay open until midnight.|Selama minggu ujian, perpustakaan buka sampai tengah malam.
+ Please bring your student card after 8 p.m.|Bawalah kartu mahasiswamu setelah pukul 20.00.
+ Food is not allowed, but water in a closed bottle is fine.|Makanan tidak boleh dibawa, tetapi air dalam botol tertutup boleh.
~ midnight = tengah malam
~ allowed = diperbolehkan
? tujuan | What is the purpose of the notice?
@ 2
= To announce longer opening hours
- To invite students to a party
- To say that the library is closed
- To sell bottles of water
! Isi utamanya: selama minggu ujian perpustakaan buka lebih lama.
? rinci | What do students need after 8 p.m.?
@ 3
= Their student card
- A closed bottle
- An exam paper
- A new library book
! "Please bring your student card after 8 p.m." Setelah pukul 20.00 mahasiswa harus membawa kartunya.
# Email | A Change of Plan
> From: Rina Sari|Dari: Rina Sari
> To: Tom Baker|Kepada: Tom Baker
> Hi Tom,|Hai Tom,
> I'm sorry, but I can't meet you at the cafe on Tuesday.|Maaf, aku tidak bisa menemuimu di kafe hari Selasa.
+ My dentist moved my appointment to that afternoon.|Dokter gigiku memindahkan janjiku ke sore itu.
+ Can we meet on Wednesday at the same time?|Bisakah kita bertemu hari Rabu di jam yang sama?
+ I'll bring the photos from our trip.|Aku akan membawa foto-foto perjalanan kita.
> Rina|Rina
~ appointment = janji temu
~ move = memindahkan
? tujuan | Why did Rina write to Tom?
@ 4,6
= To change the day of a meeting
- To ask for the name of a dentist
- To thank him for some photos
- To invite him on a trip
! Dia tidak bisa hari Selasa dan mengusulkan Rabu. Itu mengubah hari pertemuan.
? hubung | Why can't Rina come on Tuesday?
@ 5
= She has to see her dentist.
- She will be on a trip.
- The cafe is closed that day.
- She forgot to bring the photos.
! "My dentist moved my appointment to that afternoon." Jadwal dokter giginya pindah ke sore itu, jadi Rina tidak bisa datang.
? rinci | What will Rina bring?
@ 7
= Pictures from a trip
- Coffee for both of them
- A letter from her dentist
- A gift for Tom's family
! "The photos from our trip." "Photos" sama dengan "pictures".
`);
  set(`
# Menu | Green Bowl Cafe
> GREEN BOWL CAFE|GREEN BOWL CAFE
> Chicken rice bowl: $8|Semangkuk nasi ayam: $8
> Vegetable noodles: $7|Mi sayur: $7
> Soup of the day: $5|Sup hari ini: $5
> Add an egg to any dish for $1.|Tambah telur ke menu apa pun: $1.
> Students get a free drink with every main dish before 2 p.m.|Mahasiswa mendapat minuman gratis untuk setiap menu utama sebelum pukul 14.00.
~ dish = hidangan
~ main dish = menu utama
? rinci | How much do vegetable noodles with an egg cost?
@ 3,5
= $8
- $7
- $6
- $9
! Mi sayur $7 ditambah telur $1 menjadi $8. Soal menu sering minta menggabungkan dua baris.
? rinci | Who can get a free drink?
@ 6
= Students who eat before 2 p.m.
- Anyone who orders soup
- Customers who come after 2 p.m.
- People who add an egg to their dish
! "Students get a free drink with every main dish before 2 p.m." Syaratnya dua: mahasiswa, dan membeli makanan utama sebelum pukul 14.00.
# Pesan | Lost Keys
> Dave: Are you still in the classroom?|Dave: Kamu masih di kelas?
> Mia: Yes, for ten more minutes. Why?|Mia: Ya, sepuluh menit lagi. Kenapa?
> Dave: I think I left my keys on the desk near the window.|Dave: Sepertinya kunciku tertinggal di meja dekat jendela.
> Mia: I see them. They were under your notebook, so I have both.|Mia: Ada. Kuncinya di bawah buku catatanmu, jadi dua-duanya ada padaku.
> Dave: You're a lifesaver! I'm on the bus now. Can you leave them at the front office?|Dave: Kamu penyelamatku! Aku sudah di bus. Bisa titipkan di kantor depan?
> Mia: Sure. It closes at five, though.|Mia: Bisa. Tapi kantornya tutup jam lima.
~ lifesaver = penyelamat
~ front office = kantor depan
? rinci | What did Dave leave in the classroom?
@ 3,4
= His keys and his notebook
- Only his keys
- His bus ticket
- His phone
! Dave hanya menyebut kunci, tetapi Mia menemukan kuncinya di bawah buku catatan Dave: "I have both".
? kata | Why does Dave call Mia a "lifesaver"?
@ 5
= She is helping him a lot.
- She works at a hospital.
- She saved his life last year.
- She can swim very well.
! Ungkapan santai untuk orang yang sangat membantu, bukan arti harfiah.
? simpul | What will Dave probably do next?
@ 5,6
= Go to the front office before five
- Wait for Mia at the bus stop
- Buy a new notebook
- Return to the classroom tomorrow morning
! Barangnya dititipkan di kantor depan yang tutup jam lima, jadi dia harus mengambilnya sebelum itu.
`);
  set(`
# Tanda | Swimming Pool Rules
> SWIMMING POOL RULES|ATURAN KOLAM RENANG
> Shower before you enter the water.|Mandi bilas sebelum masuk kolam.
> Children under 10 must be with an adult.|Anak di bawah 10 tahun harus bersama orang dewasa.
> No running and no glass bottles.|Dilarang berlari dan membawa botol kaca.
> The deep end closes 30 minutes before the pool does.|Bagian dalam ditutup 30 menit sebelum kolamnya tutup.
~ adult = orang dewasa
~ deep end = bagian kolam yang dalam
? rinci | What must people do before swimming?
@ 2
= Take a shower
- Buy a bottle of water
- Show a ticket to an adult
- Run around the pool
! "Shower before you enter the water." "Shower before" artinya mandi bilas dulu sebelum masuk air.
? simpul | The pool closes at 9:00. When does the deep end close?
@ 5
= At 8:30
- At 9:00
- At 9:30
- At 8:00
! Bagian dalam tutup 30 menit lebih awal, jadi pukul 8.30.
# Iklan | Room for Rent
> ROOM FOR RENT|KAMAR DISEWAKAN
> Bright room in a quiet house, ten minutes by bike from campus.|Kamar terang di rumah yang tenang, sepuluh menit bersepeda dari kampus.
+ The kitchen and bathroom are shared with two other students.|Dapur dan kamar mandinya dipakai bersama dua mahasiswa lain.
> Rent: $300 a month, including water and internet. Electricity is separate.|Sewa: $300 per bulan, sudah termasuk air dan internet. Listrik dibayar terpisah.
> Free from September 1. No smoking, but small pets are welcome.|Kosong mulai 1 September. Dilarang merokok, tetapi hewan peliharaan kecil boleh.
> Call Anna in the evening: 555-0148.|Telepon Anna pada malam hari: 555-0148.
~ rent = sewa
~ shared = dipakai bersama
~ including = termasuk
? rinci | What must the renter pay for in addition to the rent?
@ 4
= Electricity
- Water
- Internet
- The bicycle
! "Electricity is separate" berarti listrik tidak termasuk. Air dan internet sudah termasuk.
? kecuali | What is NOT true about the room?
@ 3
= It has its own kitchen.
- It is near the campus.
- It is in a quiet house.
- It is available in September.
! Dapurnya "shared", dipakai bersama, jadi bukan milik sendiri.
? simpul | Who would probably like this room?
@ 5
= A student with a small cat
- A person who smokes
- A family with three children
- A student who needs a room in July
! Hewan kecil boleh, sedangkan merokok tidak. Kamarnya baru kosong bulan September.
`);
  set(`
# Jadwal | Campus Bus
> CAMPUS BUS, MONDAY TO FRIDAY|BUS KAMPUS, SENIN SAMPAI JUMAT
> Main Gate: 7:00, 7:30, 8:00, then every hour until 6:00 p.m.|Gerbang Utama: 7.00, 7.30, 8.00, lalu setiap jam sampai pukul 18.00.
> Science Building: 10 minutes after the Main Gate|Gedung Sains: 10 menit setelah Gerbang Utama
> Sports Center: 20 minutes after the Main Gate|Pusat Olahraga: 20 menit setelah Gerbang Utama
> There is no bus on weekends or holidays.|Tidak ada bus pada akhir pekan atau hari libur.
~ gate = gerbang
~ weekend = akhir pekan
? simpul | A student takes the 7:30 bus from the Main Gate. When does it reach the Sports Center?
@ 2,4
= At 7:50
- At 7:40
- At 8:00
- At 7:30
! Pusat Olahraga 20 menit setelah Gerbang Utama: 7.30 + 20 menit = 7.50.
? rinci | Which bus time does NOT exist at the Main Gate?
@ 2
= 8:30 a.m.
- 7:30 a.m.
- 9:00 a.m.
- 6:00 p.m.
! Setelah pukul 8.00 busnya setiap jam: 9.00, 10.00, dan seterusnya. Jadi 8.30 tidak ada.
# Email | Job Interview
> Subject: Your application|Perihal: Lamaranmu
> Dear Mr. Lee,|Yth. Tuan Lee,
> Thank you for applying for the position of shop assistant.|Terima kasih telah melamar sebagai pramuniaga.
+ We would like to invite you to an interview on Thursday, May 6, at 10 a.m. at our Park Street store.|Kami ingin mengundang Anda wawancara pada Kamis, 6 Mei, pukul 10.00 di toko kami di Park Street.
> Please bring a copy of your passport and arrive ten minutes early.|Mohon bawa salinan paspor dan datang sepuluh menit lebih awal.
+ If this time does not suit you, reply to this email by Tuesday.|Kalau waktunya tidak cocok, balas email ini paling lambat Selasa.
> Kind regards,|Hormat kami,
> Clara Moss, Store Manager|Clara Moss, Manajer Toko
~ apply for = melamar
~ position = jabatan
~ suit = cocok bagi
? tujuan | Why is Clara Moss writing?
@ 4
= To ask Mr. Lee to come to an interview
- To tell Mr. Lee that he got the job
- To buy something from Mr. Lee
- To say sorry for being late
! "We would like to invite you to an interview." Belum diterima, baru diundang.
? rinci | What time should Mr. Lee arrive?
@ 4,5
= 9:50 a.m.
- 10:00 a.m.
- 10:10 a.m.
- 9:00 a.m.
! Wawancaranya pukul 10.00 dan diminta datang sepuluh menit lebih awal.
? hubung | What should Mr. Lee do if he is busy on Thursday?
@ 6
= Answer the email by Tuesday
- Call the store on Friday
- Send a copy of his passport
- Go to a different store
! "If this time does not suit you, reply to this email by Tuesday." Kalau waktunya tidak cocok, dia diminta membalas email paling lambat Selasa.
`);
  set(`
# Label | Cough Syrup
> COUGH SYRUP|SIRUP OBAT BATUK
> Adults: two spoons, three times a day, after meals.|Dewasa: dua sendok, tiga kali sehari, sesudah makan.
> Children 6 to 12: one spoon, twice a day.|Anak 6 sampai 12 tahun: satu sendok, dua kali sehari.
> Do not give to children under 6.|Jangan diberikan kepada anak di bawah 6 tahun.
> May cause sleepiness. Do not drive after taking this medicine.|Bisa menyebabkan kantuk. Jangan mengemudi setelah minum obat ini.
~ cough = batuk
~ meal = waktu makan
~ sleepiness = kantuk
? rinci | How many spoons can a 10-year-old child take in one day?
@ 3
= Two
- One
- Three
- Six
! Satu sendok, dua kali sehari, jadi dua sendok sehari.
? hubung | Why should people not drive after taking it?
@ 5
= They may feel tired.
- They may start to cough.
- They must eat a meal first.
- They must take it three times.
! "May cause sleepiness." Mengantuk sama dengan "feel tired".
# Postingan | A Weekend Trip
> Nadia Putri, 2 hours ago|Nadia Putri, 2 jam lalu
> We finally did it! We left at 2 a.m., climbed in the dark, and reached the top just before sunrise.|Akhirnya berhasil! Kami berangkat jam 2 pagi, mendaki dalam gelap, dan sampai di puncak tepat sebelum matahari terbit.
+ It was freezing up there, and I was glad I had borrowed my brother's jacket.|Di atas dingin sekali, dan untung aku meminjam jaket kakakku.
> A tip: start slowly.|Satu saran: mulailah pelan-pelan.
+ Two people in our group went too fast and had to stop halfway.|Dua orang di rombongan kami terlalu cepat dan terpaksa berhenti di tengah jalan.
~ climb = mendaki
~ sunrise = matahari terbit
~ freezing = dingin sekali
~ halfway = di tengah jalan
? ide | What is Nadia writing about?
@ 2
= Climbing a mountain
- Buying warm clothes
- Watching a film about nature
- Visiting her brother
! "Climbed in the dark, and reached the top" menunjukkan pendakian. Gunungnya tidak disebut, harus disimpulkan.
? kata | The word "freezing" in the post is closest in meaning to
@ 3
= very cold
- very quiet
- very high
- very beautiful
! Dia senang membawa jaket, jadi "freezing" berarti dingin sekali.
? simpul | What does Nadia think caused two people to stop?
@ 4,5
= They did not save their energy.
- They were afraid of the dark.
- They had no warm jackets.
- They started later than the others.
! Mereka "went too fast". Dari sarannya "start slowly", terlihat mereka kehabisan tenaga.
`);
  set(`
# Tiket | Train Ticket
> TRAIN TICKET, ONE WAY|TIKET KERETA, SEKALI JALAN
> Passenger: Budi Santoso|Penumpang: Budi Santoso
> From: North Station To: Harbor City|Dari: North Station Ke: Harbor City
> Departs: 14:20 Arrives: 17:05|Berangkat: 14.20 Tiba: 17.05
> Car 4, Seat 12A (window)|Gerbong 4, Kursi 12A (dekat jendela)
> Changes are free until one hour before departure. No refunds.|Perubahan gratis sampai satu jam sebelum berangkat. Uang tidak bisa kembali.
~ depart = berangkat
~ refund = pengembalian uang
? rinci | Until what time can the passenger change the ticket for free?
@ 4,6
= 13:20
- 14:20
- 15:20
- 17:05
! Berangkat 14.20, dan perubahan gratis sampai satu jam sebelumnya, yaitu 13.20.
? rinci | What does the ticket say about money?
@ 6
= The passenger cannot get it back.
- The passenger must pay for a window seat.
- The passenger can pay on the train.
- The passenger paid for a return trip.
! "No refunds" berarti uang tidak bisa kembali. Tiketnya "one way", bukan pulang pergi.
# Surat | To All Residents
> To all residents of Maple Apartments:|Kepada semua penghuni Maple Apartments:
> The elevator will be repaired from Monday to Wednesday next week.|Lift akan diperbaiki dari Senin sampai Rabu minggu depan.
+ Workers will begin at 8 a.m. and finish by 5 p.m., so please use the stairs during those hours.|Pekerja mulai pukul 08.00 dan selesai pukul 17.00, jadi mohon gunakan tangga pada jam itu.
+ The elevator will work normally at night.|Lift akan berfungsi normal pada malam hari.
> If you have difficulty with stairs, call the office, and someone will help you carry your things.|Kalau Anda kesulitan naik tangga, telepon kantor, dan seseorang akan membantu membawakan barang Anda.
~ resident = penghuni
~ elevator = lift
~ stairs = tangga
? ide | What is the letter mainly about?
@ 2
= Repair work in a building
- New rules for using the stairs
- A meeting with the office staff
- Higher rent for some apartments
! Topiknya perbaikan lift. Tangga hanya akibatnya.
? rinci | When can residents use the elevator next Tuesday?
@ 3,4
= At 9 p.m.
- At 9 a.m.
- At noon
- At 4 p.m.
! Pekerjaannya pukul 08.00 sampai 17.00, dan malam hari liftnya normal.
? hubung | Why might a resident call the office?
@ 5
= To get help with heavy bags
- To repair the elevator faster
- To complain about noise at night
- To ask for a different apartment
! "Someone will help you carry your things." Kantor menyediakan orang untuk membantu mengangkat barang.
`);
  set(`
# Resep | Banana Pancakes
> EASY BANANA PANCAKES|PANCAKE PISANG MUDAH
> You need two bananas, two eggs, and a little oil.|Kamu butuh dua pisang, dua telur, dan sedikit minyak.
> 1. Mash the bananas with a fork until they are smooth.|1. Lumatkan pisang dengan garpu sampai halus.
> 2. Add the eggs and mix well.|2. Tambahkan telur dan aduk rata.
> 3. Cook small spoonfuls in a hot pan for one minute on each side.|3. Masak sesendok demi sesendok di wajan panas, satu menit tiap sisi.
> Large pancakes break easily, so keep them small.|Pancake besar mudah hancur, jadi buat yang kecil saja.
~ mash = melumatkan
~ smooth = halus
~ pan = wajan
? kata | The word "Mash" in the recipe is closest in meaning to
@ 3
= press until soft
- cut into circles
- wash with water
- cook in oil
! Dilakukan dengan garpu "until they are smooth", jadi artinya melumatkan.
? hubung | Why should the pancakes be small?
@ 6
= Big ones do not hold together.
- Small ones need less oil.
- The pan is not hot enough.
- Children like small ones better.
! "Large pancakes break easily, so keep them small." Pancake yang besar mudah patah. "Break easily" sama dengan "do not hold together".
# Email | Late Homework
> Dear Professor Hill,|Yth. Profesor Hill,
> I am writing about the essay that is due tomorrow.|Saya menulis soal esai yang harus dikumpulkan besok.
+ I have been in bed with a fever since Sunday, and I have finished only half of it.|Saya terbaring demam sejak Minggu, dan baru selesai separuhnya.
> Would it be possible to hand it in on Friday instead?|Apakah mungkin saya mengumpulkannya hari Jumat?
+ I can send you a letter from my doctor and the part that I have already written.|Saya bisa mengirim surat dokter dan bagian yang sudah saya tulis.
> Thank you for your understanding.|Terima kasih atas pengertiannya.
> Yusuf Karim|Yusuf Karim
~ due = harus dikumpulkan
~ fever = demam
~ hand it in = mengumpulkannya
? tujuan | What does Yusuf want?
@ 4
= More time to finish his essay
- A letter from his professor
- Advice about his health
- A new topic for his essay
! Dia minta mengumpulkan hari Jumat, artinya minta tambahan waktu.
? kata | The phrase "hand it in" in the email is closest in meaning to
@ 4
= give it to the teacher
- write it by hand
- throw it away
- read it again
! "Hand in" berarti menyerahkan atau mengumpulkan tugas.
? hubung | Why does Yusuf offer to send a doctor's letter?
@ 3,5
= To prove that he was sick
- To get medicine for his fever
- To show that his essay is about health
- To explain why he missed an exam on Sunday
! Surat dokter menjadi bukti bahwa dia memang sakit.
`);
  set(`
# Pengumuman | Museum Day
> FREE MUSEUM DAY, Sunday, March 14|HARI MUSEUM GRATIS, Minggu, 14 Maret
> Entrance to the City Museum is free for everyone from 10 a.m. to 4 p.m.|Masuk Museum Kota gratis untuk semua orang pukul 10.00 sampai 16.00.
+ The special exhibition on dinosaurs still costs $4.|Pameran khusus dinosaurus tetap $4.
> Guided tours start every hour in the main hall. Groups of more than ten should book by phone.|Tur berpemandu mulai setiap jam di aula utama. Rombongan lebih dari sepuluh orang harus memesan lewat telepon.
~ entrance = masuk
~ exhibition = pameran
~ book = memesan
? rinci | What do visitors have to pay for on March 14?
@ 3
= The dinosaur exhibition
- Entrance to the museum
- The guided tour
- A phone call to the museum
! "The special exhibition on dinosaurs still costs $4." Kata "still" berarti tetap bayar walau museumnya gratis.
? kata | The word "book" in the notice is closest in meaning to
@ 4
= make a reservation
- read about it
- write a story
- pay a fine
! Sebagai kata kerja, "book" berarti memesan tempat.
# Ulasan | A Restaurant Review
> Three stars out of five|Tiga bintang dari lima
> The food at Marco's was excellent, especially the fish, and the prices were fair.|Makanan di Marco's luar biasa, terutama ikannya, dan harganya wajar.
+ Unfortunately, we waited almost an hour for our order, although the restaurant was half empty.|Sayangnya, kami menunggu pesanan hampir satu jam, padahal restorannya separuh kosong.
+ When we asked about it, the waiter apologized and gave us free coffee.|Saat kami tanya, pelayannya minta maaf dan memberi kami kopi gratis.
> I would go back, but not when I'm in a hurry.|Saya mau kembali ke sana, tetapi tidak saat sedang terburu-buru.
~ fair = wajar
~ order = pesanan
~ apologize = meminta maaf
~ in a hurry = terburu-buru
? ide | What was the writer's main problem with the restaurant?
@ 3
= The service was slow.
- The food was bad.
- The prices were too high.
- There were no free tables.
! Menunggu hampir satu jam. Makanan dan harganya justru dipuji.
? simpul | Why does the writer mention that the restaurant was half empty?
@ 3
= To show there was no good reason for the wait
- To suggest that the food is not popular
- To explain why the prices were fair
- To say that it was easy to find a table
! Kata "although" menandai keheranan: tidak ramai, tetapi tetap lama.
? rinci | What did the waiter do?
@ 4
= He said sorry and offered a drink.
- He brought the wrong order.
- He gave them their money back.
- He asked them to come another day.
! "Apologized and gave us free coffee." "Apologized" artinya meminta maaf, dan kopi gratis termasuk minuman.
`);
  set(`
# Formulir | Gym Membership
> CITY GYM MEMBERSHIP|KEANGGOTAAN CITY GYM
> Monthly plan: $25. You can stop at any time.|Paket bulanan: $25. Bisa berhenti kapan saja.
> Yearly plan: $240. Includes two lessons with a trainer.|Paket tahunan: $240. Termasuk dua kali latihan dengan pelatih.
> All new members get a free health check.|Semua anggota baru mendapat pemeriksaan kesehatan gratis.
> Bring a photo and this form to the front desk.|Bawa foto dan formulir ini ke meja depan.
~ membership = keanggotaan
~ trainer = pelatih
~ front desk = meja depan
? rinci | What is an advantage of the monthly plan?
@ 2
= Members can leave whenever they want.
- Members get lessons with a trainer.
- It is cheaper for a full year.
- It includes a free photo.
! "You can stop at any time." Latihan dengan pelatih hanya ada di paket tahunan.
? simpul | How much does a person save by choosing the yearly plan for twelve months?
@ 2,3
= $60
- $25
- $40
- $240
! Bulanan: 12 x $25 = $300. Tahunan $240. Selisihnya $60.
# Pesan | Dinner Plans
> Sam: The movie starts at 7:15. Want to eat first?|Sam: Filmnya mulai 7.15. Mau makan dulu?
> Lia: Yes! How about the noodle place next to the theater?|Lia: Mau! Gimana kalau tempat mi di sebelah bioskop?
> Sam: It's always packed on Fridays. We could end up missing the beginning.|Sam: Selalu penuh sesak kalau Jumat. Bisa-bisa kita ketinggalan awal filmnya.
> Lia: Good point. Let's just grab sandwiches and eat them in the park.|Lia: Benar juga. Beli roti lapis saja, lalu makan di taman.
> Sam: Perfect. Six o'clock at the park gate?|Sam: Cocok. Jam enam di gerbang taman?
> Lia: See you there.|Lia: Sampai ketemu di sana.
~ packed = penuh sesak
~ end up = akhirnya malah
~ grab = membeli cepat, mengambil
? hubung | Why don't they choose the noodle place?
@ 3
= It will probably be too crowded.
- It is too far from the theater.
- Lia doesn't like noodles.
- It is closed on Fridays.
! "It's always packed on Fridays." "Packed" berarti penuh sesak, sama dengan "crowded".
? rinci | Where will they eat?
@ 4
= In the park
- At the theater
- At Sam's house
- In the noodle restaurant
! "Grab sandwiches and eat them in the park." Mereka membeli roti lapis lalu memakannya di taman.
? simpul | What day is it most likely to be?
@ 3
= Friday
- Saturday
- Sunday
- Thursday
! Sam khawatir karena tempat itu penuh "on Fridays", jadi rencana mereka jatuh di hari Jumat.
`);
  set(`
# Tanda | Parking
> CUSTOMER PARKING ONLY|PARKIR KHUSUS PELANGGAN
> Two hours free with a receipt from any store in this center.|Gratis dua jam dengan struk dari toko mana pun di pusat belanja ini.
> After that: $3 per hour|Setelah itu: $3 per jam
> Cars without a ticket in the window may be removed.|Mobil tanpa tiket di kacanya bisa diderek.
~ receipt = struk, bukti pembayaran
~ remove = memindahkan
? rinci | A shopper with a receipt parks for four hours. How much does the shopper pay?
@ 2,3
= $6
- $3
- $12
- Nothing
! Dua jam pertama gratis, sisanya dua jam x $3 = $6.
? hubung | What may happen to a car with no ticket in the window?
@ 4
= It may be taken away.
- It may be parked for free.
- It may be sold to a customer.
- It may stay for only two hours.
! "May be removed" berarti bisa dipindahkan atau diderek.
# Email | Order Problem
> Subject: Order 5521|Perihal: Pesanan 5521
> Hello,|Halo,
> Last week I ordered a blue lamp from your website.|Minggu lalu saya memesan lampu biru dari situs Anda.
+ The package arrived today, but the lamp inside is green, and its glass is broken.|Paketnya tiba hari ini, tetapi lampu di dalamnya hijau dan kacanya pecah.
> I have attached two photos.|Saya melampirkan dua foto.
+ Please send me the correct lamp, or return my money if the blue one is no longer available.|Mohon kirim lampu yang benar, atau kembalikan uang saya kalau yang biru sudah tidak ada.
+ I would also like to know how to send the green one back without paying for it.|Saya juga ingin tahu cara mengirim balik yang hijau tanpa membayar.
> Maria Lopez|Maria Lopez
~ package = paket
~ attach = melampirkan
~ available = tersedia
? ide | What is the main purpose of the email?
@ 4,6
= To complain about an order
- To ask for the price of a lamp
- To order two more lamps
- To thank the company for a fast delivery
! Barangnya salah warna dan pecah, lalu dia minta penyelesaian. Itu keluhan.
? kecuali | Which problem is NOT mentioned?
@ 4
= The package came late.
- The color is wrong.
- The glass is broken.
- The lamp is not the one she ordered.
! Paketnya tiba hari ini, tetapi dia tidak mengeluh soal terlambat.
? hubung | When does Maria want her money back?
@ 6
= If the company has no more blue lamps
- If the green lamp cannot be repaired
- If the photos are not clear enough
- If the package does not arrive today
! "Return my money if the blue one is no longer available." Uangnya diminta kembali hanya kalau lampu birunya sudah habis.
`);
  set(`
# Cuaca | Weekend Weather
> WEEKEND WEATHER|CUACA AKHIR PEKAN
> Saturday: Sunny in the morning, with strong winds from the west after lunch. High of 24 degrees.|Sabtu: Cerah di pagi hari, angin kencang dari barat setelah makan siang. Suhu tertinggi 24 derajat.
> Sunday: Heavy rain all day. High of 17 degrees. Roads near the river may flood.|Minggu: Hujan lebat sepanjang hari. Suhu tertinggi 17 derajat. Jalan dekat sungai bisa banjir.
~ strong wind = angin kencang
~ flood = banjir
? simpul | When is the best time for a picnic?
@ 2
= Saturday morning
- Saturday afternoon
- Sunday morning
- Sunday afternoon
! Sabtu pagi cerah. Siangnya angin kencang, dan Minggu hujan seharian.
? rinci | What warning is given for Sunday?
@ 3
= Some roads may be under water.
- Strong winds may break trees.
- The river may freeze.
- It may be too hot to drive.
! "Roads near the river may flood" berarti jalannya bisa tergenang.
# Pengumuman | Volunteers Needed
> VOLUNTEERS NEEDED FOR BEACH CLEANUP|DICARI RELAWAN UNTUK BERSIH PANTAI
> Join us on Saturday, June 5, at Coral Beach. We meet at 7 a.m. to avoid the midday heat and finish by 10.|Bergabunglah Sabtu, 5 Juni, di Coral Beach. Kita berkumpul pukul 07.00 untuk menghindari panas siang hari dan selesai pukul 10.00.
+ Gloves and bags are provided. Please bring a hat and your own water bottle, as we want to use less plastic.|Sarung tangan dan kantong disediakan. Bawalah topi dan botol minum sendiri, karena kami ingin mengurangi plastik.
> Last year, 60 people collected more than half a ton of trash.|Tahun lalu, 60 orang mengumpulkan lebih dari setengah ton sampah.
+ This year, we hope to double that number.|Tahun ini kami berharap jumlahnya dua kali lipat.
> Sign up at the student center by June 1.|Daftar di pusat kemahasiswaan paling lambat 1 Juni.
~ volunteer = relawan
~ provided = disediakan
~ trash = sampah
~ double = melipatgandakan
? hubung | Why does the event start early?
@ 2
= The weather is cooler then.
- The beach closes at 10 a.m.
- Fewer tourists are there.
- The volunteers have to go to class.
! "To avoid the midday heat." Acaranya dimulai pagi untuk menghindari panas tengah hari.
? rinci | What should volunteers bring?
@ 3
= A hat and a bottle
- Gloves and a hat
- Bags and gloves
- A bottle and plastic bags
! Sarung tangan dan kantong "are provided". Yang dibawa sendiri topi dan botol.
? kata | The phrase "Sign up" in the notice is closest in meaning to
@ 6
= Register
- Clean up
- Pay
- Look above
! "Sign up" berarti mendaftar.
`);
  set(`
# Catatan | Note on the Fridge
> Mark,|Mark,
> I'm working late tonight.|Aku lembur malam ini.
+ There's soup in the fridge; just heat it for five minutes.|Ada sup di kulkas; panaskan saja lima menit.
+ Don't forget to feed the cat, and please don't believe her if she asks twice!|Jangan lupa memberi makan kucing, dan jangan percaya kalau dia minta dua kali!
> Mom|Ibu
~ fridge = kulkas
~ heat = memanaskan
~ feed = memberi makan
? rinci | What should Mark do with the soup?
@ 3
= Make it hot
- Put it in the fridge
- Give it to the cat
- Cook it for Mom
! Supnya sudah jadi dan ada di kulkas, tinggal dipanaskan.
? simpul | What does Mom mean about the cat?
@ 4
= The cat will act hungry even after eating.
- The cat is sick and should not eat.
- The cat eats only two kinds of food.
- The cat must be fed twice tonight.
! Bercanda: kalau kucingnya "minta lagi", jangan percaya, karena sudah diberi makan.
# Artikel kampus | New Bike Path
> A NEW PATH FOR BIKES|JALUR BARU UNTUK SEPEDA
> After two years of planning, the university opened a bike path between the dormitories and the Science Building on Monday.|Setelah dua tahun perencanaan, universitas membuka jalur sepeda antara asrama dan Gedung Sains pada hari Senin.
> "Students used to ride on the main road, and we had nine accidents last year," said Carol Reyes, who led the project.|"Dulu mahasiswa bersepeda di jalan utama, dan tahun lalu ada sembilan kecelakaan," kata Carol Reyes, pemimpin proyek itu.
+ The path is separated from cars by a row of trees.|Jalur itu dipisahkan dari mobil oleh sederet pohon.
> Some students still want more. "It's great, but there are only twenty places to park a bike," said Ben Ito, a biology student.|Sebagian mahasiswa masih ingin lebih. "Bagus, tetapi hanya ada dua puluh tempat parkir sepeda," kata Ben Ito, mahasiswa biologi.
~ path = jalur
~ dormitory = asrama
~ accident = kecelakaan
~ separate = memisahkan
? hubung | Why was the path built?
@ 3
= To make riding safer
- To save money on roads
- To plant more trees on campus
- To make the main road wider
! Carol menyebut sembilan kecelakaan di jalan utama. Itu alasannya.
? rinci | What does Ben Ito think is a problem?
@ 5
= There are not enough bike parking places.
- The path is too far from his dormitory.
- The trees make the path too dark.
- The project took too many years to finish.
! "There are only twenty places to park a bike." "Only twenty" menunjukkan tempat parkir sepedanya kurang.
? simpul | What is probably true about the main road?
@ 3,4
= It is used by cars.
- It is closed on Mondays.
- It has a row of trees in the middle.
- It is longer than the new path.
! Jalur baru "separated from cars", sedangkan dulu mahasiswa bersepeda di jalan utama bersama mobil.
`);
  set(`
# Instruksi | Printer Instructions
> HOW TO PRINT IN ROOM 12|CARA MENCETAK DI RUANG 12
> 1. Log in with your student number.|1. Masuk dengan nomor mahasiswamu.
> 2. Choose "Black" or "Color." Color pages cost three times as much.|2. Pilih "Black" atau "Color". Halaman berwarna harganya tiga kali lipat.
> 3. Press PRINT and take your pages from tray B.|3. Tekan PRINT dan ambil kertasmu dari baki B.
> If the red light is on, the paper is stuck. Do not open the machine. Call 104.|Kalau lampu merah menyala, kertasnya tersangkut. Jangan buka mesinnya. Telepon 104.
~ log in = masuk
~ tray = baki
~ stuck = tersangkut
? hubung | What should a student do when the red light is on?
@ 5
= Phone for help
- Open the machine
- Press PRINT again
- Take the paper out of tray B
! "Do not open the machine. Call 104." Jangan membuka mesinnya sendiri. Telepon 104 untuk meminta bantuan.
? simpul | A black page costs 5 cents. How much does a color page cost?
@ 3
= 15 cents
- 5 cents
- 8 cents
- 50 cents
! "Three times as much" berarti tiga kali lipat: 3 x 5 = 15 sen.
# Email | Study Abroad Meeting
> Subject: Study abroad information meeting|Perihal: Pertemuan informasi belajar di luar negeri
> Dear students,|Para mahasiswa yang terhormat,
> If you are thinking about spending a semester in another country, come to our meeting on October 12 at 4 p.m. in Hall C.|Kalau kamu berpikir untuk menghabiskan satu semester di negara lain, datanglah ke pertemuan kami pada 12 Oktober pukul 16.00 di Aula C.
+ Three students who returned last month will talk about costs, housing, and homesickness.|Tiga mahasiswa yang pulang bulan lalu akan bercerita tentang biaya, tempat tinggal, dan rasa rindu rumah.
> You don't need to register, but seats are limited.|Tidak perlu mendaftar, tetapi kursinya terbatas.
+ Please note that the application deadline has been moved from December 1 to November 15.|Harap perhatikan bahwa batas pendaftaran dimajukan dari 1 Desember menjadi 15 November.
> The International Office|Kantor Internasional
~ abroad = di luar negeri
~ homesickness = rasa rindu rumah
~ limited = terbatas
~ deadline = batas waktu
? rinci | Who will speak at the meeting?
@ 4
= Students who studied in other countries
- Professors from three universities
- Students who will leave next month
- Workers from a housing company
! "Three students who returned last month", artinya mereka baru pulang dari luar negeri.
? simpul | What does the email suggest about the meeting?
@ 5
= It is a good idea to arrive early.
- Only registered students can enter.
- It will be repeated in November.
- Students have to pay for a seat.
! Tidak perlu daftar, tetapi "seats are limited", jadi sebaiknya datang lebih awal.
? rinci | What has changed?
@ 6
= Students now have less time to apply.
- The meeting has moved to Hall C.
- The semester abroad is now shorter.
- The office is now closed in December.
! Batasnya maju dari 1 Desember ke 15 November, jadi waktunya berkurang.
`);
  set(`
# Brosur | City Walking Tour
> OLD TOWN WALKING TOUR|TUR JALAN KAKI KOTA TUA
> See the harbor, the fish market, and the oldest church in the city with a local guide.|Lihat pelabuhan, pasar ikan, dan gereja tertua di kota bersama pemandu lokal.
> Daily at 9 a.m. and 3 p.m. The tour lasts two hours.|Setiap hari pukul 09.00 dan 15.00. Turnya dua jam.
> Adults $15, children under 12 free. The tour goes ahead in light rain; umbrellas are available.|Dewasa $15, anak di bawah 12 tahun gratis. Tur tetap berjalan saat gerimis; payung tersedia.
~ harbor = pelabuhan
~ last = berlangsung
~ goes ahead = tetap berjalan
? kata | The word "lasts" in the brochure is closest in meaning to
@ 3
= continues for
- ends before
- waits until
- costs
! Sebagai kata kerja, "last" berarti berlangsung selama.
? rinci | How much do two adults and a 9-year-old child pay?
@ 4
= $30
- $15
- $45
- $40
! Dua dewasa 2 x $15 = $30, dan anak di bawah 12 tahun gratis.
# Forum | Question from a Student
> Question: I read slowly in English and never finish in time. What should I do?|Pertanyaan: Saya lambat membaca bahasa Inggris dan tidak pernah selesai tepat waktu. Harus bagaimana?
> Reply from TeacherJo: You're not alone! Most slow readers stop at every new word.|Balasan dari TeacherJo: Bukan cuma kamu! Kebanyakan pembaca lambat berhenti di setiap kata baru.
+ Try to guess the meaning from the sentence and keep going.|Coba tebak artinya dari kalimatnya dan terus membaca.
+ Read something easy for ten minutes every day, and time yourself once a week.|Baca sesuatu yang mudah sepuluh menit setiap hari, dan ukur waktumu seminggu sekali.
+ Don't worry about your score for the first month.|Jangan pikirkan skormu selama bulan pertama.
> Reply from Dimas: This worked for me, but only after I stopped translating in my head.|Balasan dari Dimas: Ini berhasil buat saya, tetapi baru setelah saya berhenti menerjemahkan di kepala.
~ guess = menebak
~ keep going = terus
~ time yourself = mengukur waktumu
~ translate = menerjemahkan
? rinci | According to TeacherJo, why do many people read slowly?
@ 2
= They stop when they see a new word.
- They choose texts that are too easy.
- They read for only ten minutes.
- They think about their score.
! "Most slow readers stop at every new word." Pembaca yang lambat berhenti setiap kali bertemu kata baru.
? kecuali | Which advice does TeacherJo NOT give?
@ 3,4
= Look up every new word.
- Guess meanings from the sentence.
- Read easy texts every day.
- Measure your reading time each week.
! Dia justru menyarankan menebak arti dan terus membaca, bukan mencari setiap kata.
? simpul | What does Dimas's reply suggest?
@ 6
= He used to translate while reading.
- He disagrees with TeacherJo.
- He is still a very slow reader.
- He teaches English to beginners.
! "After I stopped translating in my head" berarti dulu dia melakukannya.
`);
  set(`
# Tanda | Laboratory Safety
> LABORATORY 3|LABORATORIUM 3
> Wear safety glasses at all times. Tie back long hair.|Pakai kacamata pelindung setiap saat. Ikat rambut panjang.
> Never work alone. If your partner is absent, tell your instructor before you begin.|Jangan pernah bekerja sendirian. Kalau pasanganmu tidak hadir, beri tahu instruktur sebelum mulai.
> Report every accident, even a small one.|Laporkan setiap kecelakaan, sekecil apa pun.
~ absent = tidak hadir
~ instructor = instruktur, pengajar
~ report = melaporkan
? rinci | What should a student do if the lab partner does not come?
@ 3
= Speak to the instructor first
- Begin the work alone
- Report it as an accident
- Go home and return the next day
! "If your partner is absent, tell your instructor before you begin." Kalau temannya tidak datang, beri tahu instruktur sebelum mulai.
? kata | The word "absent" in the sign is closest in meaning to
@ 3
= not there
- not careful
- late
- tired
! "Absent" berarti tidak hadir.
# Email | Group Project
> Hi everyone,|Hai semuanya,
> Our presentation is in nine days, and we still have three things to finish.|Presentasi kita sembilan hari lagi, dan masih ada tiga hal yang harus diselesaikan.
+ Aisha, could you check the numbers in the second table? They don't match the report.|Aisha, bisa periksa angka di tabel kedua? Angkanya tidak cocok dengan laporan.
+ Kenji, the slides look wonderful, but there are too many words on them.|Kenji, salindianya bagus sekali, tetapi terlalu banyak tulisannya.
+ I'll write the conclusion myself.|Kesimpulannya aku yang tulis.
> Let's practice together on Friday. I've reserved Room 204 from 2 to 4.|Ayo latihan bersama hari Jumat. Aku sudah memesan Ruang 204 dari jam 2 sampai 4.
+ If you can't make it, let me know by tomorrow so that I can find another time.|Kalau tidak bisa datang, kabari aku paling lambat besok supaya aku bisa mencari waktu lain.
> Elena|Elena
~ match = cocok
~ slide = salindia
~ reserve = memesan
~ make it = bisa datang
? tujuan | What is the main purpose of the email?
@ 2
= To organize the remaining work
- To complain about the teacher
- To announce that the presentation is canceled
- To thank Kenji for writing the report
! Elena membagi tiga tugas yang tersisa dan mengatur latihan.
? simpul | What does Elena want Kenji to do?
@ 4
= Use less text
- Add more slides
- Check the numbers
- Write a longer conclusion
! "Too many words on them" adalah cara halus meminta tulisannya dikurangi.
? kata | The phrase "make it" in the email is closest in meaning to
@ 7
= attend
- build
- finish
- agree
! "If you can't make it" berarti kalau tidak bisa hadir.
`);
  set(`
# Pengumuman | Water Supply
> NOTICE FROM THE CITY WATER OFFICE|PENGUMUMAN DARI KANTOR AIR KOTA
> Water will be turned off on Elm Street and Oak Street on Thursday, from 9 a.m. until about 3 p.m., while old pipes are replaced.|Air akan dimatikan di Elm Street dan Oak Street pada hari Kamis, pukul 09.00 sampai sekitar 15.00, selama pipa lama diganti.
> Fill some bottles the evening before. When the water returns, it may look brown for a few minutes. This is not harmful, but let it run until it is clear.|Isilah beberapa botol malam sebelumnya. Saat air kembali, warnanya mungkin cokelat beberapa menit. Ini tidak berbahaya, tetapi biarkan mengalir sampai jernih.
~ turn off = mematikan
~ pipe = pipa
~ harmful = berbahaya
? hubung | Why will the water be turned off?
@ 2
= To put in new pipes
- To clean the streets
- To save water in summer
- To test the color of the water
! "While old pipes are replaced": pipa lama diganti yang baru.
? rinci | What should people do if the water looks brown?
@ 3
= Let it flow for a short time
- Call the city water office
- Boil it before drinking
- Fill their bottles quickly
! "Let it run until it is clear." "Let it run" artinya biarkan airnya mengalir, sampai jernih.
# Ulasan | A Pair of Headphones
> Good sound, weak battery|Suaranya bagus, baterainya lemah
> I bought these headphones for my daily train ride, and they do a great job of blocking the noise around me.|Saya membeli headphone ini untuk naik kereta setiap hari, dan headphone ini sangat baik meredam bising di sekitar.
+ Voices in podcasts are clear, and the headphones are light enough to wear for hours.|Suara di siniar jernih, dan headphone-nya cukup ringan untuk dipakai berjam-jam.
> The company promises thirty hours of battery life.|Perusahaannya menjanjikan baterai tahan tiga puluh jam.
+ In my experience, it is closer to twelve.|Menurut pengalaman saya, lebih mendekati dua belas jam.
+ That is enough for me because I charge them every night, but I would not take them on a long flight.|Itu cukup buat saya karena saya mengisi dayanya setiap malam, tetapi saya tidak akan membawanya untuk penerbangan jauh.
~ block = menghalangi, meredam
~ battery life = daya tahan baterai
~ charge = mengisi daya
~ flight = penerbangan
? ide | What is the writer's opinion of the headphones?
@ 1,2,5
= They are good, but the battery is disappointing.
- They are too heavy to wear on a train.
- They are the best headphones for long trips.
- They have a strong battery, but the sound is disappointing.
! Judulnya sudah merangkum: "Good sound, weak battery".
? rinci | How long does the battery really last for the writer?
@ 5
= About twelve hours
- Thirty hours
- One whole week
- About two hours
! Tiga puluh jam adalah janji perusahaan. Kenyataannya "closer to twelve".
? simpul | Who would probably be least satisfied with these headphones?
@ 6
= Someone who takes long flights
- Someone who listens to podcasts
- Someone who travels to work by train
- Someone who charges devices every night
! Penulis berkata tidak akan membawanya untuk penerbangan jauh karena baterainya.
`);
  set(`
# Jadwal | Conference Day
> STUDENT RESEARCH DAY|HARI PENELITIAN MAHASISWA
> 9:00 Welcome, Main Hall|9.00 Sambutan, Aula Utama
> 9:30 Talk: "Plastic in Our Rivers," Main Hall|9.30 Ceramah: "Plastik di Sungai Kita", Aula Utama
> 11:00 Poster session, Lobby (coffee served)|11.00 Sesi poster, Lobi (disediakan kopi)
> 13:00 Workshops A and B, Rooms 5 and 6. Choose one.|13.00 Lokakarya A dan B, Ruang 5 dan 6. Pilih salah satu.
> 15:00 Prizes, Main Hall|15.00 Pembagian hadiah, Aula Utama
~ session = sesi
~ workshop = lokakarya
~ prize = hadiah
? rinci | Where can visitors get coffee?
@ 4
= In the lobby
- In the Main Hall
- In Room 5
- In Room 6
! "Poster session, Lobby (coffee served)." Tulisan "coffee served" ada di acara yang tempatnya di lobi.
? simpul | What can be inferred about the workshops?
@ 5
= They take place at the same time.
- They are longer than the talk.
- They are about plastic in rivers.
- They are only for prize winners.
! Dua lokakarya sama-sama pukul 13.00 dan peserta harus memilih satu.
# Surat | Letter from a Landlord
> Dear Ms. Tan,|Yth. Nona Tan,
> Thank you for being a careful tenant for the past two years.|Terima kasih telah menjadi penyewa yang apik selama dua tahun terakhir.
> Your contract ends on July 31. If you wish to stay, I am happy to offer you another year.|Kontrak Anda berakhir 31 Juli. Kalau ingin tetap tinggal, dengan senang hati saya menawarkan satu tahun lagi.
+ However, because the cost of repairs has gone up, the monthly rent will increase by $20.|Namun, karena biaya perbaikan naik, sewa bulanannya akan bertambah $20.
> Please tell me your decision by the end of May.|Mohon beri tahu keputusan Anda paling lambat akhir Mei.
+ If you decide to leave, new tenants may want to see the apartment in June. I will always call you before a visit.|Kalau Anda memutuskan pergi, calon penyewa baru mungkin ingin melihat apartemennya di bulan Juni. Saya akan selalu menelepon sebelum berkunjung.
> George Miller|George Miller
~ tenant = penyewa
~ contract = kontrak
~ increase = bertambah
~ decision = keputusan
? tujuan | Why did Mr. Miller write the letter?
@ 3,5
= To ask whether Ms. Tan will stay
- To tell Ms. Tan that she must leave
- To complain about damage to the apartment
- To invite Ms. Tan to see a new building
! Dia menawarkan perpanjangan dan meminta keputusan. Ms. Tan justru dipuji sebagai penyewa yang apik.
? hubung | Why will the rent go up?
@ 4
= Repairs are more expensive now.
- The apartment will become larger.
- More people want to live there.
- Ms. Tan paid too little last year.
! "Because the cost of repairs has gone up." Biaya perbaikan naik, jadi sewanya ikut naik.
? kata | The word "tenant" in the letter is closest in meaning to
@ 2
= a person who rents a home
- a person who repairs houses
- a person who sells apartments
- a person who writes contracts
! Mr. Miller pemiliknya, Ms. Tan penyewanya.
`);
  set(`
# Pesan | Airport Pickup
> Leo: Just landed! Where are you?|Leo: Baru mendarat! Kamu di mana?
> Hana: Stuck in traffic near the bridge. Twenty minutes, maybe more.|Hana: Kena macet dekat jembatan. Dua puluh menit, mungkin lebih.
> Leo: No rush. I still have to pick up my suitcase anyway.|Leo: Santai saja. Lagi pula aku masih harus mengambil koper.
> Hana: Great. Meet me outside Door 6, not Door 2. They're doing construction there.|Hana: Sip. Tunggu aku di luar Pintu 6, bukan Pintu 2. Di sana sedang ada pembangunan.
~ land = mendarat
~ stuck in traffic = terjebak macet
~ construction = pembangunan
? kata | What does Leo mean when he says "No rush"?
@ 3
= Hana does not need to hurry.
- The traffic is not very bad.
- The airport is not crowded.
- He does not want to wait.
! "No rush" berarti tidak usah buru-buru.
? hubung | Why should Leo avoid Door 2?
@ 4
= Construction work is going on there.
- It is too far from the bridge.
- His suitcase will not arrive there.
- Hana is waiting there with a friend.
! "They're doing construction there." Kata "there" menunjuk Pintu 2.
# Artikel | Lunch from the School Garden
> At Hillside School, the salad at lunch has not traveled far.|Di Hillside School, salad makan siangnya tidak datang dari jauh.
+ It comes from a garden behind the gym, where students grow lettuce, tomatoes, and beans.|Asalnya dari kebun di belakang gedung olahraga, tempat siswa menanam selada, tomat, dan buncis.
> The garden began four years ago as a science project for one class.|Kebun itu bermula empat tahun lalu sebagai proyek sains satu kelas.
+ Now all six grades take part.|Sekarang keenam tingkat ikut serta.
+ Older students plan what to plant, while the youngest are in charge of watering.|Siswa yang lebih tua merencanakan yang akan ditanam, sedangkan yang termuda bertugas menyiram.
> "They eat vegetables that they used to leave on the plate," says the school cook, Omar Haddad.|"Mereka memakan sayur yang dulu mereka sisakan di piring," kata juru masak sekolah, Omar Haddad.
+ "When you grow something yourself, you want to taste it."|"Kalau kamu menanam sesuatu sendiri, kamu ingin mencicipinya."
~ lettuce = selada
~ grade = tingkat kelas
~ in charge of = bertugas mengurus
~ taste = mencicipi
? ide | What is the article mainly about?
@ 2
= A garden that provides food for a school
- A cook who teaches science
- A new gym at Hillside School
- How to grow tomatoes at home without much water
! Dua kalimat pertama memperkenalkan kebun yang memasok salad makan siang.
? rinci | What do the youngest students do?
@ 5
= They water the plants.
- They cook the vegetables.
- They choose the plants.
- They sell beans to parents.
! "The youngest are in charge of watering." Yang merencanakan adalah siswa yang lebih tua.
? simpul | What effect has the garden had, according to the cook?
@ 6,7
= Students eat more vegetables.
- Students waste more food than before.
- Students want to become farmers.
- Students no longer eat meat at school.
! Dulu sayurnya disisakan di piring, sekarang dimakan.
`);
  set(`
# Garansi | Warranty Card
> TWO-YEAR WARRANTY|GARANSI DUA TAHUN
> We will repair or replace this kettle for free if a part stops working.|Kami akan memperbaiki atau mengganti ketel ini gratis kalau ada bagian yang rusak.
> This warranty does not cover damage caused by dropping the kettle or by using it without water.|Garansi ini tidak menanggung kerusakan karena ketel terjatuh atau dipakai tanpa air.
> Keep your receipt. You will need it to show the date of purchase.|Simpan struknya. Anda memerlukannya untuk menunjukkan tanggal pembelian.
~ warranty = garansi
~ cover = menanggung
~ purchase = pembelian
? simpul | In which case will the company repair the kettle for free?
@ 2,3
= The switch breaks after one year of normal use.
- The kettle falls off a table.
- The owner heats it with no water inside.
- A part stops working after three years.
! Jatuh dan dipakai tanpa air tidak ditanggung. Tiga tahun sudah lewat masa garansi dua tahun.
? hubung | Why should the owner keep the receipt?
@ 4
= It shows when the kettle was bought.
- It explains how to use the kettle.
- It gives a lower price for the next kettle.
- It has the address of a repair shop.
! "To show the date of purchase." Struk itu menunjukkan tanggal pembeliannya.
# Email | Book Club
> Subject: Next book!|Perihal: Buku berikutnya!
> Hello readers,|Halo para pembaca,
> Eleven of you voted, and the winner is The Old Man and the Sea.|Sebelas orang memberikan suara, dan pemenangnya The Old Man and the Sea.
+ It's short, only about a hundred pages, so nobody has an excuse this time!|Bukunya pendek, hanya sekitar seratus halaman, jadi kali ini tidak ada alasan!
> We'll meet on the last Sunday of the month at Joan's house, not at the cafe, since the cafe has become so noisy.|Kita bertemu Minggu terakhir bulan ini di rumah Joan, bukan di kafe, karena kafenya jadi begitu bising.
+ She has a dog, so tell me if you're allergic, and we'll look for another place.|Dia punya anjing, jadi kabari aku kalau kamu alergi, nanti kita cari tempat lain.
> The library has four copies. The rest of you can find cheap ones online.|Perpustakaan punya empat eksemplar. Yang lain bisa mencari yang murah di internet.
> Pete|Pete
~ vote = memberikan suara
~ excuse = alasan, dalih
~ allergic = alergi
~ copy = eksemplar
? hubung | Why won't the club meet at the cafe?
@ 5
= It is too loud.
- It is too expensive.
- It is closed on Sundays.
- Dogs are not allowed there.
! "Since the cafe has become so noisy." Kata "since" berarti karena.
? simpul | What does Pete suggest about earlier meetings?
@ 4
= Some members had not finished the book.
- The books were too easy.
- Nobody came to the meetings.
- The meetings were at Joan's house.
! "Nobody has an excuse this time" menyiratkan sebelumnya ada yang tidak selesai dan beralasan.
? rinci | What should members with allergies do?
@ 6
= Contact Pete
- Call the library
- Stay at home
- Bring medicine for the dog
! "Tell me if you're allergic", dan yang menulis adalah Pete.
`);
  set(`
# Iklan | Used Laptop
> FOR SALE: LAPTOP, 3 YEARS OLD|DIJUAL: LAPTOP, UMUR 3 TAHUN
> Works perfectly. New battery last month. One small scratch on the lid.|Berfungsi sempurna. Baterai baru bulan lalu. Ada satu goresan kecil di tutupnya.
> $220, or $250 with the bag and mouse. Price is firm.|$220, atau $250 dengan tas dan tetikus. Harga pas.
> Reason for selling: I got a new one as a graduation gift.|Alasan dijual: saya mendapat yang baru sebagai hadiah wisuda.
~ scratch = goresan
~ lid = tutup
~ graduation = wisuda
? kata | What does "Price is firm" mean?
@ 3
= The seller will not accept less.
- The price will soon go up.
- The price includes a free gift.
- The seller is not sure about the price.
! "Firm" berarti tetap, tidak bisa ditawar.
? hubung | Why is the laptop being sold?
@ 4
= The owner has a newer one.
- The battery is old.
- The screen is scratched.
- The owner needs money for school.
! Pemiliknya mendapat laptop baru sebagai hadiah wisuda. Baterainya justru baru.
# Pengumuman | Changes to the Cafeteria
> CHANGES AT THE NORTH CAFETERIA|PERUBAHAN DI KANTIN UTARA
> Starting next Monday, the cafeteria will no longer use paper cups.|Mulai Senin depan, kantin tidak akan memakai gelas kertas lagi.
+ You may bring your own cup and receive a 10 percent discount on hot drinks, or borrow one of ours for a $2 deposit.|Kamu boleh membawa gelas sendiri dan mendapat diskon 10 persen untuk minuman panas, atau meminjam gelas kami dengan uang jaminan $2.
+ The deposit is returned when you bring the cup back.|Uang jaminannya dikembalikan saat gelasnya kamu kembalikan.
> Every week, we throw away around 4,000 cups.|Setiap minggu kami membuang sekitar 4.000 gelas.
+ We hope this small step will cut that waste by at least half before the end of the year.|Kami berharap langkah kecil ini mengurangi sampah itu setidaknya separuh sebelum akhir tahun.
~ discount = potongan harga
~ deposit = uang jaminan
~ waste = sampah
~ cut = mengurangi
? hubung | What is the reason for the change?
@ 5,6
= To produce less waste
- To make drinks cheaper to prepare
- To serve customers more quickly
- To earn money from selling cups
! Kantin membuang 4.000 gelas seminggu dan ingin menguranginya.
? rinci | What happens to the $2?
@ 4
= Students get it back when they return the cup.
- Students pay it each time they buy a hot drink at the cafeteria.
- It pays for the 10 percent discount.
- It is given to an environmental group.
! "The deposit is returned when you bring the cup back." Uang jaminannya kembali saat gelasnya dikembalikan.
? kata | The word "cut" in the notice is closest in meaning to
@ 6
= reduce
- divide
- collect
- measure
! "Cut that waste by at least half" berarti mengurangi sampahnya.
`);
  set(`
# Label | Food Storage
> FRESH TOMATO SAUCE|SAUS TOMAT SEGAR
> Best before: see lid|Baik digunakan sebelum: lihat tutupnya
> Once opened, keep in the refrigerator and use within five days.|Setelah dibuka, simpan di kulkas dan habiskan dalam lima hari.
> Contains milk. Made in a kitchen that also handles nuts.|Mengandung susu. Dibuat di dapur yang juga mengolah kacang.
~ contain = mengandung
~ within = dalam waktu
~ nut = kacang
? rinci | A person opens the sauce on Monday. What is the last day to use it?
@ 3
= Saturday
- Monday
- Wednesday
- The following Tuesday
! Lima hari sejak Senin: Selasa, Rabu, Kamis, Jumat, Sabtu.
? simpul | Who should be careful about this product?
@ 4
= People who cannot eat nuts
- People who cannot eat meat
- People who do not own a stove
- People who dislike spicy food
! "A kitchen that also handles nuts" adalah peringatan bagi yang alergi kacang.
# Email | Scholarship News
> Dear Ms. Wijaya,|Yth. Nona Wijaya,
> Congratulations! The committee has chosen you to receive the Greenfield Scholarship for the coming academic year.|Selamat! Panitia telah memilih Anda sebagai penerima Beasiswa Greenfield untuk tahun akademik mendatang.
+ It covers your full tuition and provides $500 per semester for books.|Beasiswa ini menanggung seluruh uang kuliah dan memberi $500 per semester untuk buku.
> To keep the scholarship, you must maintain an average grade of B or higher.|Untuk mempertahankan beasiswa, Anda harus menjaga nilai rata-rata B atau lebih.
+ You are also expected to spend two hours a week helping in our tutoring center.|Anda juga diharapkan membantu di pusat bimbingan belajar kami dua jam seminggu.
> Kindly sign the attached form and return it within ten days.|Mohon tanda tangani formulir terlampir dan kembalikan dalam sepuluh hari.
+ If we do not hear from you, the award will go to the next candidate.|Kalau kami tidak menerima kabar, beasiswanya akan diberikan kepada calon berikutnya.
> Dr. Helen Ford|Dr. Helen Ford
~ scholarship = beasiswa
~ tuition = uang kuliah
~ maintain = mempertahankan
~ candidate = calon
? tujuan | What is the purpose of the email?
@ 2
= To give good news and explain the conditions
- To ask Ms. Wijaya to apply for a scholarship
- To remind Ms. Wijaya to pay her tuition
- To offer Ms. Wijaya a full-time teaching job
! Paragraf 1 kabar baiknya, paragraf 2 dan 3 syarat-syaratnya.
? kecuali | Which of the following is NOT required?
@ 4,5,6
= Buying books worth $500
- Keeping good grades
- Helping at the tutoring center
- Returning a signed form
! $500 itu pemberian untuk buku, bukan kewajiban.
? hubung | What will happen if Ms. Wijaya does not reply?
@ 7
= Another student will get the scholarship.
- She will receive a second email.
- She will have to pay a fine.
- The money will be sent the following semester.
! "The award will go to the next candidate." Beasiswanya akan diberikan kepada calon berikutnya.
`);
  set(`
# Tanda | Hiking Trail
> BLUE LAKE TRAIL|JALUR DANAU BIRU
> Distance: 6 km (return). Time: about 2.5 hours|Jarak: 6 km (pulang pergi). Waktu: sekitar 2,5 jam
> The trail is steep after the second bridge.|Jalurnya terjal setelah jembatan kedua.
> There is no drinking water along the way. Turn back if you hear thunder.|Tidak ada air minum di sepanjang jalan. Berbaliklah kalau mendengar guntur.
~ trail = jalur pendakian
~ steep = terjal
~ thunder = guntur
? simpul | How far is the lake from the start of the trail?
@ 2
= 3 km
- 6 km
- 12 km
- 2.5 km
! 6 km adalah jarak pulang pergi, jadi sekali jalan 3 km.
? rinci | What should hikers do if a storm seems near?
@ 4
= Go back
- Wait under the bridge
- Walk faster to the lake
- Drink water from the lake
! "Turn back if you hear thunder." Guntur adalah tanda badai.
# Blog | My First Month Abroad
> People warned me about the food and the weather, but nobody warned me about the silence.|Orang memperingatkanku soal makanan dan cuaca, tetapi tidak ada yang memperingatkan soal kesunyian.
+ In my hometown, there is always a motorbike passing or a neighbor singing.|Di kampung halamanku, selalu ada sepeda motor lewat atau tetangga bernyanyi.
+ Here, my street is so quiet at night that I can hear the clock.|Di sini, jalanku begitu sepi di malam hari sampai aku bisa mendengar jam.
> During the first week, I called my mother every day.|Selama minggu pertama, aku menelepon ibuku setiap hari.
+ Then a classmate invited me to play badminton on Tuesdays.|Lalu seorang teman kelas mengajakku main bulu tangkis setiap Selasa.
+ I'm terrible at it, but that doesn't matter.|Aku payah sekali, tetapi itu bukan masalah.
+ Now I have people to sit with at lunch, and I call home on Sundays instead.|Sekarang aku punya teman duduk saat makan siang, dan aku menelepon rumah setiap Minggu saja.
~ warn = memperingatkan
~ silence = kesunyian
~ terrible = payah
~ matter = penting, jadi masalah
? ide | What is the main idea of the blog post?
@ 5,7
= The writer slowly became comfortable in a new place.
- The writer wants to return home as soon as possible.
- The writer has become a very good badminton player.
- The writer moved because the neighbors were noisy.
! Dari menelepon ibu setiap hari menjadi punya teman dan menelepon seminggu sekali.
? rujuk | The word "that" in "that doesn't matter" refers to
@ 6
= being bad at badminton
- calling home every day
- meeting new people
- living on a quiet street
! Kalimat yang sama menyebut "I'm terrible at it". Itulah yang tidak jadi masalah.
? simpul | Why does the writer mention calling home on Sundays?
@ 4,7
= To show that the homesickness has become weaker
- To show that international phone calls are very expensive
- To explain why Tuesday is a busy day
- To say that the family is angry
! Dulu setiap hari, sekarang seminggu sekali. Itu tanda sudah betah.
`);
  set(`
# Menu | Hotel Breakfast
> BREAKFAST ORDER|PESANAN SARAPAN
> Hang this card on your door before 2 a.m.|Gantungkan kartu ini di pintu sebelum pukul 02.00.
> Choose a time: 6:30 / 7:00 / 7:30 / 8:00|Pilih jam: 6.30 / 7.00 / 7.30 / 8.00
> Choose one main dish and up to two drinks.|Pilih satu menu utama dan paling banyak dua minuman.
> Room delivery is $3. Breakfast in the dining room is included in your stay.|Antar ke kamar $3. Sarapan di ruang makan sudah termasuk biaya menginap.
~ hang = menggantungkan
~ up to = paling banyak
~ delivery = pengantaran
? rinci | How can guests avoid paying extra?
@ 5
= By eating in the dining room
- By choosing only one drink
- By ordering before 2 a.m.
- By eating before 6:30
! Yang dikenai biaya adalah pengantaran ke kamar. Di ruang makan sudah termasuk.
? rinci | What is the largest number of drinks a guest can choose on the card?
@ 4
= Two
- One
- Three
- As many as the guest wants
! "Up to two drinks" berarti paling banyak dua.
# Surat pembaca | Letter to the Editor
> To the Editor:|Kepada Redaksi:
> Your article last week said that the old cinema on King Street should be torn down to build a parking garage.|Artikel Anda minggu lalu menyatakan bahwa bioskop tua di King Street sebaiknya dirobohkan untuk membangun gedung parkir.
+ I strongly disagree.|Saya sangat tidak setuju.
> The building is almost a hundred years old, and its ceiling was painted by a local artist.|Bangunan itu berumur hampir seratus tahun, dan langit-langitnya dilukis oleh seniman setempat.
+ Other towns have turned such places into theaters or markets that bring visitors all year.|Kota lain telah mengubah tempat seperti itu menjadi teater atau pasar yang mendatangkan pengunjung sepanjang tahun.
+ Nobody will ever travel here to see a parking garage.|Tidak akan ada orang yang datang ke sini untuk melihat gedung parkir.
> Before we destroy something that we cannot replace, let us at least ask the residents.|Sebelum menghancurkan sesuatu yang tidak bisa kita ganti, mari setidaknya bertanya kepada warga.
> Ruth Bell|Ruth Bell
~ torn down = dirobohkan
~ ceiling = langit-langit
~ turned = mengubah (turn ... into ...)
~ resident = warga
? tujuan | Why did Ruth Bell write this letter?
@ 2,3
= To argue that an old building should be saved
- To advertise a new theater in her town
- To thank the newspaper for an article
- To ask the city for more parking places on King Street
! "I strongly disagree" dengan rencana merobohkan bioskop tua.
? kata | The phrase "torn down" in the letter is closest in meaning to
@ 2
= destroyed
- repaired
- painted
- rented
! "Tear down" berarti merobohkan. Paragraf terakhir memakai kata "destroy".
? simpul | What does the sentence about traveling to see a parking garage suggest?
@ 6
= A garage would not attract tourists.
- The town has too many visitors.
- Visitors have nowhere to park.
- The garage would be too expensive for visitors.
! Sindiran: bangunan tua bisa menarik pengunjung, gedung parkir tidak.
`);
  set(`
# Pengumuman | Lost Dog
> LOST DOG|ANJING HILANG
> Small, brown, white left ear. Answers to "Coco." Last seen near the post office on Monday evening.|Kecil, cokelat, telinga kiri putih. Menyahut kalau dipanggil "Coco". Terakhir terlihat dekat kantor pos Senin malam.
> She is friendly but afraid of loud noises, so please do not chase her.|Dia ramah tetapi takut suara keras, jadi tolong jangan dikejar.
> Call Ivan at 555-0110. A reward is offered.|Telepon Ivan di 555-0110. Ada imbalan.
~ chase = mengejar
~ reward = imbalan
~ answer to = menyahut bila dipanggil
? hubung | Why does Ivan ask people not to chase the dog?
@ 3
= She gets frightened easily.
- She is too old to run.
- She may bite children.
- She is already on her way home.
! "Afraid of loud noises." Dia ramah, jadi bukan karena menggigit.
? rinci | What will a person who finds the dog receive?
@ 4
= Something in return for the help
- A new puppy
- A letter from the post office
- The right to keep the dog
! "A reward is offered" berarti ada imbalan.
# Berita kampus | Free Tutoring
> The Writing Center has always been popular in the last week of the semester.|Pusat Menulis selalu ramai pada minggu terakhir semester.
+ This year, director Paul Okoye wants students to come sooner.|Tahun ini, direkturnya, Paul Okoye, ingin mahasiswa datang lebih awal.
> "When a paper is due in three hours, all we can do is fix commas," he says.|"Kalau makalahnya harus dikumpulkan tiga jam lagi, yang bisa kami lakukan cuma membetulkan koma," katanya.
+ "If you come two weeks earlier, we can talk about your ideas."|"Kalau kamu datang dua minggu lebih awal, kita bisa membahas gagasanmu."
> To encourage this, the center now gives early visitors a longer meeting: 50 minutes instead of 30.|Untuk mendorongnya, pusat ini kini memberi pengunjung awal pertemuan yang lebih lama: 50 menit, bukan 30.
+ Students can book a meeting online, and tutors are also available by video.|Mahasiswa bisa memesan pertemuan secara daring, dan tutornya juga bisa ditemui lewat video.
~ due = harus dikumpulkan
~ encourage = mendorong
~ instead of = bukan, sebagai ganti
~ available = tersedia
? ide | What does the center want students to do?
@ 2
= Ask for help earlier
- Write shorter papers
- Use fewer commas in their papers
- Visit the center only by video
! "Wants students to come sooner." "Sooner" sama dengan "earlier".
? simpul | What does Paul Okoye suggest about late visits?
@ 3
= They allow only small corrections.
- They are longer than early visits.
- They are the best time to discuss ideas.
- They are no longer permitted.
! "All we can do is fix commas" berarti hanya perbaikan kecil.
? rinci | What do students who come early receive?
@ 5
= Twenty more minutes with a tutor
- A better grade
- A free online course
- A meeting with the director
! 50 menit, bukan 30, jadi lebih lama 20 menit.
`);
  set(`
# Tiket | Concert Ticket
> SPRING CONCERT, City Hall, Saturday, April 17|KONSER MUSIM SEMI, Balai Kota, Sabtu, 17 April
> Doors open 6:30 p.m. Music begins 7:30 p.m.|Pintu dibuka pukul 18.30. Musik mulai pukul 19.30.
> Late guests must wait for the break to be seated.|Tamu yang terlambat harus menunggu jeda untuk bisa duduk.
> No photos during the performance. This ticket admits two.|Dilarang memotret selama pertunjukan. Tiket ini berlaku untuk dua orang.
~ break = jeda
~ seated = didudukkan
~ admit = mengizinkan masuk
? hubung | What happens to a guest who arrives at 8:00 p.m.?
@ 2,3
= The guest must wait before sitting down.
- The guest cannot enter at all.
- The guest has to buy another ticket.
- The guest may sit in any empty seat.
! Musik mulai 19.30, jadi pukul 20.00 terlambat dan harus menunggu jeda.
? kata | What does "This ticket admits two" mean?
@ 4
= Two people can enter with it.
- It can be used on two days.
- It costs twice as much.
- It has two parts.
! "Admit" berarti mengizinkan masuk.
# Email | Volunteer Teacher
> Hi Sofia,|Hai Sofia,
> Thanks for asking about teaching at the community center.|Terima kasih sudah bertanya soal mengajar di pusat komunitas.
+ I've done it for a year, and honestly, it's the best part of my week.|Aku sudah melakukannya setahun, dan sejujurnya itu bagian terbaik dalam mingguku.
> Most of our learners are adults who work during the day, so they arrive tired.|Kebanyakan murid kami orang dewasa yang bekerja di siang hari, jadi mereka datang dalam keadaan lelah.
+ Grammar exercises put them to sleep!|Latihan tata bahasa bikin mereka mengantuk!
+ What works is something they can use tomorrow: how to call a doctor, or how to read a bill.|Yang berhasil adalah sesuatu yang bisa mereka pakai besok: cara menelepon dokter, atau cara membaca tagihan.
> You don't need a certificate, just patience.|Kamu tidak perlu sertifikat, cukup kesabaran.
+ Why don't you watch my class next Wednesday and decide afterward?|Bagaimana kalau kamu melihat kelasku Rabu depan, lalu memutuskan sesudahnya?
> Best,|Salam,
> Daniel|Daniel
~ community = komunitas
~ honestly = sejujurnya
~ bill = tagihan
~ patience = kesabaran
? simpul | What can be inferred about Sofia?
@ 2
= She is thinking about becoming a volunteer teacher.
- She has taught adults for a year.
- She is a student in Daniel's class.
- She has just received a teaching certificate.
! Dia bertanya soal mengajar, dan Daniel menyarankan melihat kelasnya dulu baru memutuskan.
? rinci | What kind of lesson does Daniel recommend?
@ 6
= Lessons about everyday situations
- Long grammar exercises
- Lessons about famous doctors and nurses
- Reading stories before sleep
! "Something they can use tomorrow", misalnya menelepon dokter atau membaca tagihan.
? tujuan | Why does Daniel mention Wednesday?
@ 8
= To invite Sofia to see his class
- To tell Sofia when she must begin
- To explain when the learners are tired
- To ask Sofia to teach in his place
! "Why don't you ..." adalah cara santai untuk mengajak.
`);
  set(`
# Pengumuman | Fire Drill
> FIRE DRILL TODAY AT 11:15|LATIHAN KEBAKARAN HARI INI PUKUL 11.15
> When the bell rings, leave the building by the nearest exit. Do not use the elevators, and leave your bags behind.|Saat bel berbunyi, keluarlah lewat pintu terdekat. Jangan gunakan lift, dan tinggalkan tas kalian.
> Stand on the grass across the street until a guide says it is safe to return.|Berdirilah di rumput seberang jalan sampai pemandu berkata aman untuk kembali.
~ drill = latihan
~ exit = pintu keluar
~ leave your bags behind = tinggalkan tas kalian
? kecuali | What should people NOT do when the bell rings?
@ 2
= Take their bags with them
- Use the nearest exit
- Walk down the stairs
- Go across the street
! "Leave your bags behind." Karena lift dilarang, orang turun lewat tangga.
? simpul | What is true about this event?
@ 1
= It is only for practice.
- There is a real fire.
- It happens every day at 11:15.
- It lasts until the next morning.
! "Drill" berarti latihan, bukan kebakaran sungguhan.
# Artikel | The Repair Cafe
> Once a month, a room in the Westside library fills with broken lamps, silent radios, and people who know how to fix them.|Sebulan sekali, sebuah ruangan di perpustakaan Westside dipenuhi lampu rusak, radio bisu, dan orang-orang yang tahu cara memperbaikinya.
+ Visitors pay nothing, but they are asked to stay and watch.|Pengunjung tidak membayar, tetapi diminta tinggal dan melihat.
> "We are not a free repair shop," explains Mila Novak, who started the event.|"Kami bukan bengkel gratis," jelas Mila Novak, penggagas acara itu.
+ "We want people to learn, so that next time they can do it at home."|"Kami ingin orang belajar, supaya lain kali mereka bisa melakukannya di rumah."
> About two out of three items leave the room working again.|Sekitar dua dari tiga barang keluar dari ruangan itu dalam keadaan berfungsi lagi.
+ The rest are often too old for spare parts.|Sisanya sering sudah terlalu tua untuk dicarikan suku cadang.
+ Even then, says Novak, visitors go home with something useful: they know why it broke.|Itu pun, kata Novak, pengunjung pulang dengan sesuatu yang berguna: mereka tahu mengapa barangnya rusak.
~ fix = memperbaiki
~ item = barang
~ spare part = suku cadang
~ broken = rusak
? ide | What is the main goal of the event?
@ 4
= To teach people to repair things
- To sell old lamps and radios
- To collect money for the library
- To find jobs for repair workers
! "We want people to learn, so that next time they can do it at home." Tujuannya supaya orang belajar memperbaiki barang sendiri di rumah.
? rinci | What do visitors have to do?
@ 2
= Stay while the item is being repaired
- Pay for the spare parts that are used
- Become members of the library
- Bring at least two broken items
! "They are asked to stay and watch." Tidak ada biaya.
? hubung | Why can't some items be repaired?
@ 6
= Parts for them are hard to find.
- Their owners do not want to wait.
- The room is too small for them.
- They are too expensive to touch.
! "Too old for spare parts" berarti suku cadangnya sudah sulit dicari.
`);
  set(`
# Pesan | A Favor
> Priya: Hey, are you still going to the pharmacy?|Priya: Hei, kamu jadi ke apotek?
> Jack: In about half an hour. Need anything?|Jack: Sekitar setengah jam lagi. Butuh sesuatu?
> Priya: Something for a sore throat, please. I can hardly talk.|Priya: Obat sakit tenggorokan, tolong. Aku hampir tidak bisa bicara.
> Jack: You sound terrible even in text! Should I tell Professor Dean you'll miss class?|Jack: Lewat pesan saja kedengarannya parah! Perlu kubilang ke Profesor Dean kamu tidak masuk?
> Priya: Already emailed her. But could you take notes for me?|Priya: Sudah kukirimi email. Tapi bisa catatkan untukku?
~ pharmacy = apotek
~ sore throat = sakit tenggorokan
~ hardly = hampir tidak
? kata | The phrase "I can hardly talk" means that Priya
@ 3
= finds it difficult to speak.
- does not want to talk to Jack.
- talks too loudly.
- has no time to talk.
! "Hardly" berarti hampir tidak, bukan "dengan keras".
? rinci | What does Priya want Jack to do?
@ 3,5
= Buy medicine and write notes in class
- Email the professor and buy food
- Call the pharmacy and take her to class
- Take her to a doctor in half an hour
! Dua permintaannya: obat tenggorokan dan catatan kuliah. Email ke profesor sudah dia kirim sendiri.
# Pengumuman | Photo Contest
> CITY LIFE PHOTO CONTEST|LOMBA FOTO KEHIDUPAN KOTA
> Show us your city! Send up to three photos that you have taken in the last twelve months.|Tunjukkan kotamu! Kirim paling banyak tiga foto yang kamu ambil dalam dua belas bulan terakhir.
+ Phones and cameras are equally welcome, but pictures made or changed by AI will not be accepted.|Ponsel dan kamera sama-sama boleh, tetapi gambar yang dibuat atau diubah AI tidak diterima.
> If people can be recognized in your photo, you need their written permission.|Kalau orang di fotomu bisa dikenali, kamu perlu izin tertulis dari mereka.
> The ten best photos will hang in the central station for a month, and the winner will receive $300.|Sepuluh foto terbaik akan dipajang di stasiun pusat selama sebulan, dan pemenangnya mendapat $300.
> Deadline: September 30. Open to anyone aged 16 or older, except professional photographers.|Batas waktu: 30 September. Terbuka untuk siapa pun berusia 16 tahun ke atas, kecuali fotografer profesional.
~ contest = lomba
~ recognize = mengenali
~ permission = izin
~ deadline = batas waktu
? simpul | Which photo could be entered in the contest?
@ 2,3,4
= A phone picture of a market, taken in May
- A picture of a street that was made by AI
- A photo of a bridge taken three years ago
- A clear photo of a stranger's face without permission
! Foto ponsel boleh. Tiga lainnya melanggar aturan: AI, lebih dari dua belas bulan, dan tanpa izin.
? rinci | What will happen to the ten best photos?
@ 5
= They will be shown in a public place.
- They will each win $300.
- They will be printed in a newspaper.
- They will be sold to professional photographers.
! Dipajang di stasiun pusat. Uang $300 hanya untuk satu pemenang.
? kecuali | Who may NOT take part?
@ 6
= A person who works as a photographer
- A 17-year-old student
- A person who uses only a phone
- A retired teacher
! "Except professional photographers." Kata "except" menandai pengecualian.
`);
  set(`
# Email | Hotel Booking
> Your booking is confirmed|Pesanan Anda dikonfirmasi
> Seaview Hotel, 2 nights, May 14 to 16. One double room, breakfast included.|Seaview Hotel, 2 malam, 14 sampai 16 Mei. Satu kamar untuk dua orang, termasuk sarapan.
> Check in after 3 p.m. If you arrive after 10 p.m., please call us so that someone can open the door.|Lapor masuk setelah pukul 15.00. Kalau tiba setelah pukul 22.00, telepon kami supaya ada yang membukakan pintu.
> Free cancellation until May 12.|Pembatalan gratis sampai 12 Mei.
~ confirm = mengonfirmasi
~ cancellation = pembatalan
~ check in = lapor masuk
? hubung | When should guests call the hotel?
@ 3
= When they will arrive late at night
- When they want breakfast
- When they arrive before 3 p.m.
- When they leave on May 16
! "If you arrive after 10 p.m., please call us." Tamu yang datang lewat pukul 22.00 diminta menelepon dulu.
? simpul | What will probably happen if guests cancel on May 13?
@ 4
= They will have to pay something.
- They will get all their money back.
- They will receive a free breakfast.
- They will be able to stay in June.
! Pembatalan gratis hanya sampai 12 Mei, jadi sesudahnya kemungkinan kena biaya.
# Esai pribadi | Why I Stopped Hurrying
> For years I was proud of being busy.|Selama bertahun-tahun aku bangga karena sibuk.
+ I ate lunch at my desk, answered messages while walking, and slept with my phone beside me.|Aku makan siang di meja kerja, membalas pesan sambil berjalan, dan tidur dengan ponsel di sampingku.
> Then one evening my daughter asked me a question, and I said, "One minute." An hour later I found her asleep on the sofa, still holding the drawing she had wanted to show me.|Lalu suatu malam putriku bertanya sesuatu, dan kujawab, "Sebentar." Satu jam kemudian kutemukan dia tertidur di sofa, masih memegang gambar yang ingin dia tunjukkan.
> Nothing dramatic happened after that.|Tidak ada yang dramatis setelah itu.
+ I didn't quit my job or move to the countryside.|Aku tidak berhenti kerja atau pindah ke desa.
+ I simply began to leave my phone in a drawer after seven o'clock.|Aku hanya mulai menaruh ponsel di laci setelah jam tujuh.
+ The world, it turned out, could wait.|Ternyata dunia bisa menunggu.
~ proud = bangga
~ drawer = laci
~ quit = berhenti dari
~ turn out = ternyata
? ide | What is the main point of the text?
@ 6,7
= A small change helped the writer pay attention to family.
- Phones should not be sold to parents.
- Moving to the countryside makes busy people happier in the end.
- Children draw better pictures in the evening.
! Perubahannya kecil: ponsel di laci setelah jam tujuh, supaya ada waktu untuk keluarga.
? simpul | How did the writer probably feel when she found her daughter asleep?
@ 3
= Sorry
- Proud
- Angry
- Bored
! Anaknya menunggu sampai tertidur sambil memegang gambar. Setelah itu penulis berubah, jadi dia menyesal.
? kata | What does the writer mean by "The world, it turned out, could wait"?
@ 7
= Messages did not need an answer at once.
- Travel plans should be made slowly.
- Her daughter learned to be patient.
- News from other countries is not important to anyone.
! "The world" mewakili pekerjaan dan pesan. Ternyata tidak apa-apa kalau dibalas nanti.
`);
  set(`
# Aturan | Shared Kitchen
> SHARED KITCHEN, FLOOR 2|DAPUR BERSAMA, LANTAI 2
> Wash your dishes right after you eat. Do not leave them in the sink overnight.|Cuci piringmu segera setelah makan. Jangan tinggalkan di bak cuci semalaman.
> Write your name and the date on food in the fridge. Food without a name is thrown away every Sunday.|Tulis nama dan tanggal pada makanan di kulkas. Makanan tanpa nama dibuang setiap Minggu.
> The oven light does not work, but the oven does.|Lampu ovennya mati, tetapi ovennya berfungsi.
~ sink = bak cuci
~ overnight = semalaman
~ throw away = membuang
? hubung | Why should people write their names on food?
@ 3
= Otherwise it will be thrown out.
- Otherwise it will become cold.
- So that others can share it.
- So that it can be cooked on Sunday.
! "Food without a name is thrown away every Sunday." "Thrown away" sama dengan "thrown out", yaitu dibuang. Itu nasib makanan tanpa nama.
? rinci | What is true about the oven?
@ 4
= It can still be used.
- It is completely broken.
- It must be cleaned overnight.
- It has a new light.
! "The oven light does not work, but the oven does": hanya lampunya yang mati.
# Berita | A Bridge for Animals
> Drivers on Highway 9 may notice something unusual next month: a bridge with grass and trees but no road.|Pengemudi di Jalan Raya 9 mungkin melihat sesuatu yang tidak biasa bulan depan: jembatan dengan rumput dan pohon, tetapi tanpa jalan.
+ It was built for deer, foxes, and other animals.|Jembatan itu dibangun untuk rusa, rubah, dan hewan lain.
> About eighty animals are hit by cars on this part of the highway each year.|Sekitar delapan puluh hewan tertabrak mobil di bagian jalan ini setiap tahun.
+ Fences alone did not solve the problem, because the animals need to reach the lake on the other side.|Pagar saja tidak menyelesaikan masalah, karena hewan-hewan itu perlu mencapai danau di seberang.
> Similar bridges in Canada have reduced accidents by more than 80 percent.|Jembatan serupa di Kanada telah mengurangi kecelakaan lebih dari 80 persen.
+ Still, animals need time to trust a new path, so officials do not expect quick results.|Meski begitu, hewan butuh waktu untuk memercayai jalur baru, jadi petugas tidak mengharapkan hasil yang cepat.
~ highway = jalan raya
~ deer = rusa
~ fence = pagar
~ reduce = mengurangi
? ide | What is the news article mainly about?
@ 1,2
= A new way to protect animals from traffic
- A new road that connects two different countries
- A lake that is open to visitors
- A plan to close a dangerous highway
! Jembatan tanpa jalan, khusus untuk hewan, supaya tidak tertabrak.
? hubung | Why were fences not enough?
@ 4
= The animals still had to get to water.
- The fences were too expensive to build everywhere.
- The deer were able to jump over them.
- Drivers often damaged the fences.
! "The animals need to reach the lake on the other side." Pagar saja tidak cukup, karena hewannya tetap perlu menyeberang ke danau.
? simpul | What do officials expect in the first few months?
@ 6
= Only a few animals may use the bridge.
- Accidents will stop completely.
- The bridge will need to be repaired.
- More drivers will use the highway.
! "Animals need time to trust a new path", jadi awalnya mungkin baru sedikit yang lewat.
`);
  set(`
# Tanda | Museum Audio Guide
> AUDIO GUIDE|PANDUAN SUARA
> Press the number next to a painting to hear about it. Press 0 to stop.|Tekan nomor di sebelah lukisan untuk mendengar penjelasannya. Tekan 0 untuk berhenti.
> Paintings with a star have a longer version for adults and a short one for children.|Lukisan bertanda bintang punya versi panjang untuk dewasa dan versi pendek untuk anak-anak.
> Please return the guide to the desk where you got it.|Kembalikan alat ini ke meja tempat Anda mengambilnya.
~ painting = lukisan
~ version = versi
? rinci | What does a star next to a painting mean?
@ 3
= There are two recordings about it.
- It is the most famous painting.
- Children are not allowed to see it.
- It cannot be photographed.
! Ada versi panjang untuk dewasa dan versi pendek untuk anak-anak, jadi dua rekaman.
? rinci | Where should visitors leave the guide?
@ 4
= At the desk that gave it to them
- Next to a painting with a star
- At the museum exit
- In the children's room
! "To the desk where you got it." Panduannya dikembalikan ke meja tempat mengambilnya.
# Email | A Reference Letter
> Dear Professor Aldana,|Yth. Profesor Aldana,
> I was a student in your statistics course last spring, and I sat in the front row, asking too many questions.|Saya mahasiswa di mata kuliah statistika Anda musim semi lalu, yang duduk di baris depan dan terlalu banyak bertanya.
> I am applying for a summer program in public health, and I need one letter from a teacher who knows my work.|Saya sedang mendaftar program musim panas bidang kesehatan masyarakat, dan memerlukan satu surat dari pengajar yang mengenal pekerjaan saya.
+ Would you be willing to write it?|Apakah Anda bersedia menuliskannya?
+ The deadline is February 20, so there are still five weeks.|Batas waktunya 20 Februari, jadi masih ada lima minggu.
> I have attached my final project, for which you gave me an A, and a page about the program.|Saya melampirkan proyek akhir saya, yang Anda beri nilai A, dan satu halaman tentang programnya.
+ If you are too busy, I will of course understand.|Kalau Anda terlalu sibuk, tentu saya mengerti.
> Respectfully,|Hormat saya,
> Farah Nasser|Farah Nasser
~ apply for = mendaftar, melamar
~ public health = kesehatan masyarakat
~ willing = bersedia
~ attach = melampirkan
? tujuan | What is Farah asking the professor to do?
@ 3,4
= Support her application with a letter
- Change the grade of her final project
- Teach a summer program in public health
- Answer more questions about statistics
! Dia memerlukan surat dari pengajar dan bertanya "Would you be willing to write it?"
? tujuan | Why does Farah mention sitting in the front row?
@ 2
= To help the professor remember her
- To complain about the classroom
- To show that the course was too difficult
- To apologize for coming late to class
! Profesor punya banyak mahasiswa. Rincian itu membantu mengingat siapa Farah.
? simpul | Why did Farah probably attach her final project?
@ 6
= It is an example of her good work.
- It still needs to be corrected.
- It is about the summer program.
- It was not finished in the spring.
! Nilainya A, jadi proyek itu menjadi bukti yang bisa dipakai profesor saat menulis surat.
`);

  // ======================= BACAAN AKADEMIK (iBT 2026: Read an Academic Passage, ITP: Reading Comprehension) =======================
  part("akademik", "Bacaan akademik", "Satu bacaan pendek tentang sains, sejarah, atau seni dengan lima soal. Jenis ini muncul di iBT dan ITP.");
  set(`
# Biologi | Camels in the Desert
> Camels live in some of the driest places on Earth.|Unta hidup di beberapa tempat paling kering di Bumi.
+ Many people believe that a camel stores water in its hump, but this is not true.|Banyak orang percaya unta menyimpan air di punuknya, tetapi itu tidak benar.
+ The hump is made of fat.|Punuk itu terbuat dari lemak.
+ When food is hard to find, the camel uses this fat for energy, and the hump becomes smaller.|Saat makanan sulit ditemukan, unta memakai lemak ini sebagai energi, dan punuknya mengecil.
> Camels save water in other ways.|Unta menghemat air dengan cara lain.
+ They sweat very little, even when the weather is extremely hot.|Mereka sangat sedikit berkeringat, bahkan saat cuaca sangat panas.
+ They can also lose a lot of water without becoming sick.|Mereka juga bisa kehilangan banyak air tanpa jatuh sakit.
+ When they finally find water, they may drink more than 100 liters in about fifteen minutes.|Saat akhirnya menemukan air, mereka bisa minum lebih dari 100 liter dalam sekitar lima belas menit.
~ hump = punuk
~ store = menyimpan
~ fat = lemak
~ sweat = berkeringat
? ide | What is the passage mainly about?
@ 1,5
= How camels survive in dry places.
- Why people keep camels as farm animals.
- The kinds of food that camels like to eat.
- How to find water in the desert.
! Paragraf 1 membahas punuk, paragraf 2 membahas cara menghemat air. Keduanya tentang cara unta bertahan hidup. Pilihan lain tidak dibahas.
? rinci | What is inside a camel's hump?
@ 3
= Fat
- Water
- Blood
- Milk
! "The hump is made of fat." Jebakannya "water": itu justru anggapan yang disebut tidak benar.
? kata | The word "extremely" in the passage is closest in meaning to
@ 6
= very
- rarely
- quickly
- usually
! "Extremely hot" berarti sangat panas, jadi sama dengan "very".
? rujuk | The word "they" in the last sentence refers to
@ 8
= camels
- liters
- people
- minutes
! Yang menemukan air dan minum adalah unta. Kata ganti "they" menunjuk benda jamak yang sedang dibicarakan sebelumnya.
? simpul | What can be inferred about a camel with a small hump?
@ 4
= It has not eaten enough for some time.
- It has just drunk a large amount of water.
- It is still very young.
- It lives in a cold place.
! Lemak dipakai saat makanan sulit, lalu punuknya mengecil. Jadi punuk kecil menandakan unta itu kurang makan. Ini tidak ditulis langsung, harus disimpulkan.
`);
  set(`
# Ilmu bumi | Why the Sea Is Salty
> Rivers carry fresh water to the sea, so why is the sea salty?|Sungai membawa air tawar ke laut, jadi mengapa laut asin?
+ The answer begins with rain.|Jawabannya bermula dari hujan.
+ Rain is slightly acidic, and it slowly breaks down rocks on land.|Air hujan sedikit asam, dan perlahan mengikis batuan di darat.
+ Tiny amounts of salt from these rocks enter the rivers and travel to the sea.|Sedikit garam dari batuan ini masuk ke sungai dan terbawa ke laut.
> River water does not taste salty because the amount of salt is very small.|Air sungai tidak terasa asin karena jumlah garamnya sangat sedikit.
+ In the sea, however, the salt stays.|Namun di laut, garamnya tetap tinggal.
+ The sun heats the water, and some of it rises into the air, but the salt is left behind.|Matahari memanaskan air, dan sebagian naik ke udara, tetapi garamnya tertinggal.
+ This process has continued for millions of years, so the sea has become much saltier than any river.|Proses ini telah berlangsung jutaan tahun, sehingga laut menjadi jauh lebih asin daripada sungai mana pun.
~ fresh water = air tawar
~ break down = mengikis, mengurai
~ tiny = sangat kecil
~ left behind = tertinggal
? ide | What question does the passage answer?
@ 1
= Where the salt in the sea comes from.
- How people take salt from the sea.
- Why sea water is dangerous to drink.
- Where the longest rivers begin.
! Pertanyaannya ada di kalimat pertama: mengapa laut asin. Sisa bacaan menjelaskan asal garamnya.
? rinci | According to the passage, what does rain do to rocks?
@ 3
= It slowly breaks them down.
- It makes them harder.
- It covers them with salt from the sea.
- It moves them all the way to the sea.
! "It slowly breaks down rocks on land." Yang terbawa ke laut adalah garamnya, bukan batunya.
? kata | The word "tiny" in the passage is closest in meaning to
@ 4
= very small
- very old
- dangerous
- different
! "Tiny amounts" berarti jumlah yang sangat kecil. Paragraf 2 mengulanginya: "the amount of salt is very small".
? rujuk | The word "it" in "some of it rises into the air" refers to
@ 7
= the water
- the sun
- the salt
- the river
! Yang dipanaskan lalu naik ke udara adalah air. Garamnya justru tertinggal.
? hubung | Why does river water not taste salty?
@ 5
= It contains too little salt.
- It is colder than sea water.
- It moves too fast to break down any rocks.
- It comes from deep under the ground.
! Kata "because" menandai alasannya: "the amount of salt is very small".
`);
  set(`
# Sejarah | The Invention of Paper
> Before paper, people wrote on many different materials.|Sebelum ada kertas, orang menulis di banyak bahan yang berbeda.
+ The Egyptians used a plant called papyrus, and the Chinese wrote on bamboo and silk.|Orang Mesir memakai tanaman bernama papirus, dan orang Tiongkok menulis di bambu dan sutra.
+ Bamboo was heavy, and silk was expensive.|Bambu berat, dan sutra mahal.
> Around the year 105, a Chinese official named Cai Lun presented a better way to make paper.|Sekitar tahun 105, pejabat Tiongkok bernama Cai Lun memperkenalkan cara yang lebih baik untuk membuat kertas.
+ He used cheap materials such as tree bark, old cloth, and fishing nets.|Dia memakai bahan murah seperti kulit kayu, kain bekas, dan jaring ikan.
+ Workers mixed them with water, spread the mixture on a screen, and let it dry.|Para pekerja mencampurnya dengan air, meratakan campuran itu di atas saringan, lalu membiarkannya kering.
+ The new paper was light and easy to carry.|Kertas baru itu ringan dan mudah dibawa.
+ It took more than a thousand years for this skill to reach most of Europe.|Butuh lebih dari seribu tahun sampai keterampilan ini mencapai sebagian besar Eropa.
~ silk = sutra
~ official = pejabat
~ bark = kulit kayu
~ screen = saringan
? ide | What is the main topic of the passage?
@ 4
= How a better writing material was developed.
- The life of a famous Chinese writer.
- Why the Egyptians stopped using papyrus.
- How silk was made in ancient China.
! Seluruh bacaan bergerak dari bahan tulis lama ke kertas yang lebih baik. Cai Lun hanya tokohnya, dan dia pejabat, bukan penulis.
? rinci | What problem did silk have as a writing material?
@ 3
= It cost a lot.
- It was too heavy to carry.
- It was difficult to find in China.
- It broke when it became wet.
! "Silk was expensive." Yang berat adalah bambu. Soal seperti ini sering menukar dua benda yang disebut berdekatan.
? kecuali | All of the following were used in the new paper EXCEPT
@ 5
= bamboo
- old cloth
- tree bark
- fishing nets
! Soal EXCEPT mencari yang TIDAK disebut. Bambu adalah bahan tulis lama, bukan bahan kertas baru di bacaan ini.
? rujuk | The word "them" in the passage refers to
@ 5,6
= the cheap materials
- the workers
- the fishermen
- the screens
! Yang dicampur dengan air adalah bahan-bahan murah di kalimat sebelumnya.
? simpul | What does the passage suggest about Europe?
@ 8
= It learned to make this paper long after China did.
- It invented paper at the same time as China.
- It used only bamboo for writing.
- It sold cheap paper to China for a thousand years.
! "More than a thousand years ... to reach most of Europe" berarti Eropa jauh terlambat dibanding Tiongkok.
`);
  set(`
# Biologi | The Clever Octopus
> The octopus is one of the most unusual animals in the sea.|Gurita adalah salah satu hewan paling tidak biasa di laut.
+ It has three hearts, blue blood, and eight arms.|Gurita punya tiga jantung, darah biru, dan delapan lengan.
+ It has no bones, so even a large octopus can move through a very small hole.|Gurita tidak bertulang, jadi gurita besar pun bisa melewati lubang yang sangat kecil.
> Scientists are especially interested in how octopuses think.|Para ilmuwan terutama tertarik pada cara gurita berpikir.
+ In laboratories, they have learned to open jars to get food.|Di laboratorium, mereka belajar membuka stoples untuk mendapat makanan.
+ Some have even escaped from their tanks at night.|Sebagian bahkan pernah kabur dari akuariumnya pada malam hari.
+ Most of an octopus's nerve cells are not in its head but in its arms.|Sebagian besar sel saraf gurita tidak berada di kepala, melainkan di lengannya.
+ As a result, each arm can taste, touch, and even react without waiting for the brain.|Akibatnya, setiap lengan bisa mengecap, meraba, bahkan bereaksi tanpa menunggu otak.
~ jar = stoples
~ escape = kabur
~ nerve cell = sel saraf
~ react = bereaksi
? ide | What would be the best title for the passage?
@ 1,4
= The Unusual Body and Mind of the Octopus
- How to Take Care of an Octopus
- Dangerous Animals That Live in the Deep Sea
- Why Octopuses Have Blue Blood
! Paragraf 1 tentang tubuhnya, paragraf 2 tentang cara berpikirnya. Judul yang baik mencakup keduanya. Darah biru hanya satu rincian.
? hubung | Why can a large octopus go through a small hole?
@ 3
= It has no bones.
- It has eight long arms.
- It has three hearts.
- It can make the hole larger with its arms.
! "It has no bones, so ..." Kata "so" menghubungkan sebab dan akibat.
? rinci | What have octopuses learned to do in laboratories?
@ 5
= Open containers
- Use tools to build homes
- Recognize human voices
- Count small objects
! "Open jars" sama dengan "open containers". Jawaban TOEFL sering memakai kata lain dengan arti yang sama.
? kata | The word "react" in the passage is closest in meaning to
@ 8
= respond
- grow
- rest
- hide
! "React" berarti bereaksi atau menanggapi, sama dengan "respond".
? simpul | What can be inferred about an octopus's arms?
@ 7,8
= They can act partly on their own.
- They are stronger than human arms.
- They stop working when it is dark.
- They need the brain for every small movement.
! Lengan bisa bereaksi "without waiting for the brain", jadi lengannya sebagian bekerja sendiri. Pilihan terakhir justru kebalikannya.
`);
  set(`
# Astronomi | One Side of the Moon
> If you look at the Moon every night, you always see the same side.|Kalau kamu melihat Bulan setiap malam, kamu selalu melihat sisi yang sama.
+ This happens because the Moon turns once in the same time that it travels once around the Earth.|Itu terjadi karena Bulan berputar satu kali dalam waktu yang sama dengan sekali mengelilingi Bumi.
+ Both take about twenty-seven days.|Keduanya memakan waktu sekitar dua puluh tujuh hari.
> For most of history, nobody knew what the other side looked like.|Sepanjang sebagian besar sejarah, tidak ada yang tahu seperti apa sisi lainnya.
+ In 1959, a Soviet spacecraft took the first photographs of it.|Tahun 1959, pesawat antariksa Soviet mengambil foto pertamanya.
+ The pictures were a surprise.|Gambarnya mengejutkan.
+ The side we see has large dark areas, but the far side has very few of them and many more craters.|Sisi yang kita lihat punya daerah gelap yang luas, tetapi sisi jauhnya hanya punya sedikit dan kawahnya jauh lebih banyak.
+ Some people call it the "dark side," but this name is wrong, because it receives as much sunlight as the near side.|Sebagian orang menyebutnya "sisi gelap", tetapi nama itu salah, karena sisi itu menerima sinar matahari sama banyaknya dengan sisi dekat.
~ spacecraft = pesawat antariksa
~ crater = kawah
~ far side = sisi jauh
~ receive = menerima
? rinci | How long does the Moon take to go around the Earth?
@ 2,3
= About twenty-seven days
- About one night
- About one year
- About fifty-nine days
! "Both take about twenty-seven days." Kata "both" menunjuk dua hal: berputar dan mengelilingi Bumi.
? hubung | Why do we always see the same side of the Moon?
@ 2
= Its turning and its trip around the Earth take equal time.
- It does not turn at all.
- Its other side is always dark.
- The Earth moves faster than the Moon does every night.
! "Turns once in the same time that it travels once around the Earth." Jebakannya "does not turn": Bulan tetap berputar.
? rujuk | The word "it" in "the first photographs of it" refers to
@ 4,5
= the other side of the Moon
- the Soviet spacecraft
- the Earth
- history
! Yang difoto adalah hal yang belum diketahui di kalimat sebelumnya: sisi lain Bulan.
? kecuali | Which of the following is NOT true about the far side?
@ 7,8
= It never gets sunlight.
- It has many craters.
- It has few dark areas.
- It was first photographed in 1959.
! Kalimat terakhir berkata sisi itu menerima sinar matahari sama banyaknya. Untuk soal NOT, tiga pilihan lain benar menurut bacaan.
? kata | The word "receives" in the passage is closest in meaning to
@ 8
= gets
- sends
- needs
- loses
! "Receive sunlight" berarti mendapat sinar matahari.
`);
  set(`
# Sejarah | How Tea Traveled
> Tea is the most popular drink in the world after water.|Teh adalah minuman paling populer di dunia setelah air.
+ It was first grown in China, where people used it as a medicine.|Teh pertama kali ditanam di Tiongkok, dan orang memakainya sebagai obat.
+ Later, they began to drink it simply because they enjoyed it.|Kemudian mereka mulai meminumnya hanya karena suka.
> Dutch traders brought tea to Europe in the early 1600s.|Pedagang Belanda membawa teh ke Eropa pada awal 1600-an.
+ At first, only rich families could afford it.|Awalnya hanya keluarga kaya yang mampu membelinya.
+ Some of them kept their tea in a locked box so that servants could not take it.|Sebagian menyimpan tehnya di kotak terkunci supaya pelayan tidak bisa mengambilnya.
+ As trade grew, the price fell, and by the 1800s ordinary workers in Britain drank tea every day.|Saat perdagangan berkembang, harganya turun, dan pada 1800-an pekerja biasa di Inggris minum teh setiap hari.
+ Today, India and China grow more tea than any other countries.|Sekarang India dan Tiongkok menanam teh lebih banyak daripada negara mana pun.
~ trader = pedagang
~ afford = mampu membeli
~ servant = pelayan
~ ordinary = biasa
? ide | What does the passage mainly discuss?
@ 1,4
= The history of tea as a drink
- The best way to prepare tea
- The health problems that tea can cause
- The life of rich families in Europe
! Bacaan mengikuti teh dari obat di Tiongkok sampai minuman sehari-hari. Itu sejarahnya.
? rinci | How did people in China first use tea?
@ 2
= To treat illness
- To pay for goods
- To color their clothes
- To welcome Dutch visitors
! "Used it as a medicine" sama dengan "to treat illness".
? simpul | Why did some families lock their tea in a box?
@ 5,6
= Because it was valuable
- Because it had a strong smell
- Because it was not legal to drink
- Because it became bad in sunlight
! Hanya orang kaya yang mampu membeli, dan pelayan mungkin mengambilnya. Artinya teh saat itu berharga.
? kata | The word "ordinary" in the passage is closest in meaning to
@ 7
= common
- hungry
- young
- skilled
! "Ordinary workers" berarti pekerja biasa, lawan dari "rich families".
? hubung | What caused the price of tea to fall?
@ 7
= More trade
- Better boxes
- Fewer tea drinkers
- A new kind of tea from India
! "As trade grew, the price fell." Kata "as" di sini berarti seiring.
`);
  set(`
# Arsitektur | Borobudur
> Borobudur, in Central Java, is the largest Buddhist temple in the world.|Borobudur, di Jawa Tengah, adalah candi Buddha terbesar di dunia.
+ It was built around the ninth century from about two million blocks of stone.|Candi ini dibangun sekitar abad kesembilan dari kira-kira dua juta balok batu.
+ The builders did not use cement; the blocks fit together like pieces of a puzzle.|Para pembangunnya tidak memakai semen; balok-baloknya saling mengunci seperti kepingan puzzle.
> Visitors walk around the temple level by level until they reach the top.|Pengunjung berjalan mengelilingi candi tingkat demi tingkat sampai mencapai puncak.
+ On the way, they pass thousands of pictures cut into the stone, which tell stories from Buddhist teaching and show daily life in ancient Java.|Di perjalanan, mereka melewati ribuan gambar yang dipahat di batu, yang mengisahkan ajaran Buddha dan menampilkan kehidupan sehari-hari di Jawa kuno.
> For centuries the temple was hidden under trees and volcanic ash.|Selama berabad-abad candi ini tersembunyi di bawah pepohonan dan abu vulkanik.
+ Rain later damaged the stone, so between 1975 and 1982 workers took apart many of the lower levels, cleaned the blocks, and added pipes to carry water away.|Hujan kemudian merusak batunya, jadi antara 1975 dan 1982 para pekerja membongkar banyak bagian tingkat bawah, membersihkan baloknya, dan menambahkan pipa untuk mengalirkan air.
~ temple = candi, kuil
~ block = balok
~ volcanic ash = abu vulkanik
~ took apart = membongkar
? rinci | How do the blocks of the temple stay together?
@ 3
= Their shapes fit one another.
- They are joined with cement.
- They are tied with metal pipes.
- They are held by the roots of large trees.
! "Fit together like pieces of a puzzle", dan disebut jelas tidak memakai semen.
? rinci | What can visitors learn from the pictures in the stone?
@ 5
= How people lived in ancient Java
- How the stones were carried to the site
- How volcanoes are formed
- How the temple was discovered
! Gambarnya "show daily life in ancient Java". Pilihan lain tidak disebut.
? kata | The phrase "took apart" in the passage is closest in meaning to
@ 7
= separated into pieces
- painted again
- covered with trees
- looked at closely
! "Take apart" berarti membongkar menjadi bagian-bagian.
? tujuan | Why were pipes added to the temple?
@ 7
= To protect the stone from rain water
- To bring drinking water to visitors
- To make the lower levels taller and stronger
- To clean the ash from the pictures every day
! Masalahnya "rain later damaged the stone", dan solusinya pipa "to carry water away".
? simpul | What can be inferred about the temple before modern times?
@ 6
= Few people saw it for a long time.
- It was used as a school.
- It was destroyed and built again.
- It had no pictures on its walls.
! "Hidden under trees and volcanic ash" selama berabad-abad, jadi jarang ada yang melihatnya.
`);
  set(`
# Psikologi | Sleep and Memory
> Many students stay awake all night before an exam.|Banyak mahasiswa begadang semalaman sebelum ujian.
+ Research suggests that this is a poor plan.|Penelitian menunjukkan bahwa ini rencana yang buruk.
+ While we sleep, the brain does not simply rest.|Saat kita tidur, otak tidak sekadar beristirahat.
+ It goes over the events of the day and makes important memories stronger.|Otak mengulang kejadian hari itu dan memperkuat ingatan yang penting.
> In one type of experiment, two groups learn the same list of words.|Dalam satu jenis percobaan, dua kelompok mempelajari daftar kata yang sama.
+ One group then sleeps, and the other stays awake for the same number of hours.|Satu kelompok lalu tidur, dan yang lain tetap terjaga selama jumlah jam yang sama.
+ When both groups are tested, the people who slept usually remember more.|Saat kedua kelompok diuji, orang yang tidur biasanya mengingat lebih banyak.
+ Sleep also prepares the brain for new information, so a tired student learns less the next day.|Tidur juga menyiapkan otak untuk informasi baru, jadi mahasiswa yang lelah belajar lebih sedikit keesokan harinya.
~ stay awake = tetap terjaga
~ suggest = menunjukkan, mengisyaratkan
~ experiment = percobaan
~ remember = mengingat
? ide | What is the main idea of the passage?
@ 2,4
= Sleep helps people remember and learn.
- Exams should be given in the afternoon.
- Students need more time to study words.
- The brain stops working when we are asleep at night.
! Kedua paragraf mendukung satu gagasan: tidur membantu ingatan dan belajar. Pilihan terakhir bertentangan dengan "does not simply rest".
? kata | The word "poor" in the passage is closest in meaning to
@ 2
= bad
- cheap
- simple
- sad
! "Poor" bisa berarti miskin, tetapi "a poor plan" berarti rencana yang buruk. Selalu lihat kalimatnya.
? rinci | How are the two groups in the experiment different?
@ 6
= Only one group sleeps after learning.
- Only one group takes the test.
- They learn different words.
- They study for a different number of hours before the test.
! Daftar katanya sama dan jumlah jamnya sama. Bedanya hanya tidur atau tidak.
? tujuan | Why does the author describe an experiment?
@ 5,7
= To support the claim that sleep improves memory
- To explain how to write a good list of words
- To show that tests are often unfair
- To suggest that students should sleep during class
! Percobaannya adalah bukti untuk pernyataan di paragraf 1. Soal "why does the author" menanyakan fungsi, bukan isi.
? simpul | What would the author probably tell a student before an exam?
@ 1,2,8
= Study earlier and get a good night's sleep.
- Study until morning and sleep after the exam.
- Learn only short lists of words.
- Ask to take the exam in a group.
! Begadang disebut "a poor plan", jadi sarannya belajar lebih awal lalu tidur cukup.
`);
  set(`
# Ekonomi | Before Money
> Long ago, people did not use money.|Dahulu kala orang tidak memakai uang.
+ They traded one thing for another, for example, rice for salt.|Mereka menukar satu barang dengan barang lain, misalnya beras dengan garam.
+ This system, called barter, had a serious weakness.|Sistem ini, yang disebut barter, punya kelemahan serius.
+ If you had rice and wanted salt, you had to find a person who had salt and wanted rice at the same moment.|Kalau kamu punya beras dan ingin garam, kamu harus menemukan orang yang punya garam dan ingin beras pada saat yang sama.
> To solve this problem, people started to use objects that everyone accepted.|Untuk mengatasi masalah ini, orang mulai memakai benda yang diterima semua orang.
+ In parts of Africa and Asia, small shells called cowries were used for hundreds of years.|Di sebagian Afrika dan Asia, kerang kecil bernama kauri dipakai selama ratusan tahun.
+ They were light, strong, and difficult to copy.|Kerang itu ringan, kuat, dan sulit ditiru.
+ Metal coins appeared later, and paper money was first used in China about a thousand years ago.|Koin logam muncul kemudian, dan uang kertas pertama kali dipakai di Tiongkok sekitar seribu tahun lalu.
~ trade = menukar, berdagang
~ weakness = kelemahan
~ accept = menerima
~ shell = kerang
? rinci | What is barter?
@ 2,3
= Exchanging goods without money
- Selling goods at a low price
- Collecting shells from the sea
- Borrowing food from a neighbor and returning it later
! "They traded one thing for another ... This system, called barter." Definisi sering ada tepat sebelum atau sesudah kata "called".
? rinci | What was the main problem with barter?
@ 4
= Both people had to want what the other had.
- Rice and salt were too heavy to carry.
- Goods became old before people could trade them.
- People did not know the names of the goods.
! Kamu harus menemukan orang yang punya barangmu dan sekaligus ingin barangmu.
? rujuk | The word "They" in "They were light, strong" refers to
@ 6,7
= cowries
- coins
- people
- parts of Africa
! Kalimat sebelumnya membahas kerang kauri. Koin baru disebut sesudahnya.
? kata | The word "serious" in the passage is closest in meaning to
@ 3
= important
- quiet
- funny
- secret
! "A serious weakness" berarti kelemahan yang besar atau penting, bukan soal raut wajah.
? hubung | In what order did these forms of money appear in the passage?
@ 6,8
= Shells, metal coins, paper money
- Metal coins, shells, paper money
- Paper money, shells, metal coins
- Shells, paper money, metal coins
! Kerang dibahas dulu, lalu "metal coins appeared later", kemudian uang kertas. Kata waktu seperti "later" membantu mengurutkan.
`);
  set(`
# Geografi | Cold Deserts
> When people hear the word "desert," they usually imagine hot sand and a bright sun.|Saat mendengar kata "gurun", orang biasanya membayangkan pasir panas dan matahari terik.
+ In fact, a desert is any place that gets very little rain or snow.|Sebenarnya, gurun adalah tempat mana pun yang mendapat sangat sedikit hujan atau salju.
+ Temperature does not matter.|Suhu tidak menentukan.
> The largest desert on Earth is Antarctica.|Gurun terbesar di Bumi adalah Antarktika.
+ Most of it is covered with ice, but new snow is rare in the center of the continent.|Sebagian besar tertutup es, tetapi salju baru jarang turun di tengah benua itu.
+ The Gobi Desert in Asia is another example.|Gurun Gobi di Asia adalah contoh lain.
+ In winter, the temperature there can fall to forty degrees below zero.|Pada musim dingin, suhu di sana bisa turun sampai empat puluh derajat di bawah nol.
> Life in cold deserts is difficult, but not impossible.|Hidup di gurun dingin itu sulit, tetapi bukan mustahil.
+ Some plants grow close to the ground, where the wind is weaker, and many animals have thick fur.|Sebagian tumbuhan tumbuh dekat tanah, tempat angin lebih lemah, dan banyak hewan berbulu tebal.
~ imagine = membayangkan
~ matter = berpengaruh, penting
~ rare = jarang
~ fur = bulu hewan
? ide | What is the author's main point?
@ 2,3
= A desert is defined by dryness, not by heat.
- Antarctica is colder than the Gobi Desert.
- Deserts are becoming larger every year.
- Animals cannot live in very dry places.
! "Any place that gets very little rain or snow. Temperature does not matter." Contoh-contoh sesudahnya mendukung gagasan ini.
? rinci | Why is Antarctica called a desert?
@ 2,5
= It gets very little new snow.
- It has a lot of sand under the ice.
- It is the coldest continent on Earth.
- It has no plants or animals at all.
! Gurun ditentukan oleh sedikitnya hujan atau salju. Dinginnya bukan alasannya.
? kata | The word "rare" in the passage is closest in meaning to
@ 5
= not common
- not clean
- very deep
- very soft
! "Rare" berarti jarang, sama dengan "not common".
? hubung | Why do some plants in cold deserts grow close to the ground?
@ 9
= The wind is not as strong there.
- The ground is covered with fur.
- Animals cannot see them there.
- They need to be near the ice to find water.
! "Close to the ground, where the wind is weaker." Anak kalimat "where ..." memberi alasannya.
? tujuan | Why does the author mention the Gobi Desert?
@ 6,7
= To give another example of a cold desert
- To show that all deserts are in Asia
- To compare two very hot places
- To explain where Antarctica's snow comes from
! "Another example" langsung memberi tahu fungsinya.
`);
  set(`
# Biologi | Why Leaves Fall
> In many parts of the world, trees lose their leaves every autumn.|Di banyak bagian dunia, pohon kehilangan daunnya setiap musim gugur.
+ This may look like a sign of illness, but it is actually a way to survive the winter.|Ini mungkin tampak seperti tanda penyakit, padahal sebenarnya cara untuk bertahan melewati musim dingin.
> Leaves use sunlight to make food for the tree, but they also lose water through tiny openings.|Daun memakai sinar matahari untuk membuat makanan bagi pohon, tetapi juga kehilangan air lewat lubang-lubang kecil.
+ In winter, the ground is often frozen, so the roots cannot replace that water.|Pada musim dingin tanah sering membeku, jadi akar tidak bisa mengganti air itu.
+ A tree with thousands of leaves would dry out and die.|Pohon dengan ribuan daun akan mengering dan mati.
> Before the leaves fall, the tree takes back useful materials from them.|Sebelum daunnya gugur, pohon mengambil kembali zat-zat yang berguna dari daun itu.
+ The green color disappears first, and yellow colors that were hidden all summer can finally be seen.|Warna hijau hilang lebih dulu, dan warna kuning yang tersembunyi sepanjang musim panas akhirnya terlihat.
+ A thin layer then forms at the bottom of each leaf, and the wind does the rest.|Lapisan tipis lalu terbentuk di pangkal setiap daun, dan angin menyelesaikan sisanya.
~ survive = bertahan hidup
~ frozen = beku
~ replace = mengganti
~ layer = lapisan
? ide | What does the passage mainly explain?
@ 2
= Why losing leaves helps trees live through winter
- How trees produce new leaves in spring
- Why some trees become sick in autumn
- How sunlight changes the color of a tree's roots
! Kalimat kedua menyebut intinya: "a way to survive the winter". Dugaan "sakit" justru dibantah.
? hubung | According to the passage, why can't trees replace lost water in winter?
@ 4
= The ground is frozen.
- The leaves have fallen.
- There is less sunlight during the day.
- The wind dries the roots.
! "The ground is often frozen, so the roots cannot replace that water." Tanahnya beku, jadi akar tidak bisa mengambil air pengganti.
? rinci | What happens to the yellow colors in the leaves?
@ 7
= They become visible when the green is gone.
- They are made by the cold autumn wind.
- They move back into the roots of the tree.
- They turn green in the summer.
! Warna kuningnya sudah ada, hanya "hidden all summer". Setelah hijaunya hilang, barulah terlihat.
? kata | The word "replace" in the passage is closest in meaning to
@ 4
= put back
- throw away
- slow down
- clean up
! Akar tidak bisa mengganti air yang hilang, yaitu mengembalikannya seperti semula.
? simpul | What does the phrase "the wind does the rest" suggest?
@ 8
= The leaves are now easy to blow off.
- The tree can finally stop working.
- The layer protects the leaf from the wind.
- The wind carries water to the leaves.
! Setelah lapisan tipis terbentuk di pangkal, daun tinggal ditiup angin lalu lepas.
`);
  set(`
# Sejarah | The Printing Press
> Before the fifteenth century, most books in Europe were copied by hand.|Sebelum abad kelima belas, sebagian besar buku di Eropa disalin dengan tangan.
+ A single Bible could take more than a year to finish, so books were extremely rare and belonged mainly to churches and the rich.|Satu Alkitab bisa memakan waktu lebih dari setahun, jadi buku sangat langka dan terutama dimiliki gereja serta orang kaya.
> Around 1450, Johannes Gutenberg, a German metalworker, combined several existing ideas into one efficient system.|Sekitar 1450, Johannes Gutenberg, pengrajin logam Jerman, menggabungkan beberapa gagasan yang sudah ada menjadi satu sistem yang efisien.
+ He made small metal letters that could be arranged, covered with ink, pressed onto paper, and then used again for a different page.|Dia membuat huruf-huruf logam kecil yang bisa disusun, diolesi tinta, ditekan ke kertas, lalu dipakai lagi untuk halaman lain.
> The effect was enormous.|Dampaknya luar biasa besar.
+ Within fifty years, printers had produced millions of books.|Dalam lima puluh tahun, para pencetak telah menghasilkan jutaan buku.
+ Prices fell, more people learned to read, and scientists in different countries could study exactly the same text.|Harganya turun, lebih banyak orang belajar membaca, dan ilmuwan di berbagai negara bisa mempelajari teks yang persis sama.
~ copy = menyalin
~ combine = menggabungkan
~ arrange = menyusun
~ enormous = sangat besar
? ide | What is the passage mainly about?
@ 3,5
= A technology that changed how books were made
- The religious beliefs of Johannes Gutenberg
- How metal was produced in Germany
- Why churches in Europe collected so many rare books
! Paragraf 1 keadaan sebelumnya, paragraf 2 penemuannya, paragraf 3 dampaknya. Intinya teknologi cetak.
? hubung | Why were books rare before 1450?
@ 1,2
= Copying them took a very long time.
- Few people knew how to make paper.
- Churches did not allow them to be sold.
- There was not enough ink in Europe.
! Disalin dengan tangan dan bisa lebih dari setahun, "so books were extremely rare".
? rinci | What was special about Gutenberg's metal letters?
@ 4
= They could be used many times.
- They were cheaper than wooden ones.
- They did not need any ink.
- They were made from old church bells.
! "Then used again for a different page." Harga hurufnya tidak dibahas.
? kata | The word "enormous" in the passage is closest in meaning to
@ 5
= very large
- very sudden
- unexpected
- dangerous
! Kalimat berikutnya menyebut jutaan buku, jadi dampaknya sangat besar.
? kecuali | Which of the following is NOT mentioned as a result of printing?
@ 6,7
= Books became smaller.
- Books became cheaper.
- More people could read.
- Scientists could share the same text.
! Harga turun, pembaca bertambah, teks ilmuwan sama. Ukuran buku tidak pernah disebut.
`);
  set(`
# Teknik | The Strength of an Arch
> For thousands of years, builders faced a simple problem: how to cross an open space with stone.|Selama ribuan tahun, para pembangun menghadapi masalah sederhana: bagaimana menyeberangi ruang terbuka dengan batu.
+ A long flat piece of stone breaks easily in the middle, because stone is strong when it is pressed but weak when it is pulled.|Batu datar yang panjang mudah patah di tengah, karena batu kuat saat ditekan tetapi lemah saat ditarik.
> The arch solves this problem.|Lengkungan mengatasi masalah ini.
+ In an arch, the stones push against each other, and the weight above travels along the curve down to the ground.|Pada lengkungan, batu-batunya saling menekan, dan beban di atasnya mengalir mengikuti lengkungan sampai ke tanah.
+ Every stone is pressed, and none is pulled.|Setiap batu ditekan, dan tidak ada yang ditarik.
> The Romans did not invent the arch, but they used it more widely than anyone before them.|Orang Romawi tidak menemukan lengkungan, tetapi memakainya lebih luas daripada siapa pun sebelumnya.
+ They built bridges, sports arenas, and long channels that carried water into cities.|Mereka membangun jembatan, arena olahraga, dan saluran panjang yang membawa air ke kota.
+ Several of their bridges still carry people today, about two thousand years after they were completed.|Beberapa jembatan mereka masih dilewati orang sampai sekarang, sekitar dua ribu tahun setelah selesai dibangun.
~ press = menekan
~ pull = menarik
~ curve = lengkungan
~ channel = saluran
? hubung | Why does a long flat stone break in the middle?
@ 2
= It is weak when it is pulled.
- It is too heavy to be lifted.
- It becomes soft in the rain.
- It is pressed equally from both of its sides.
! Batu "strong when it is pressed but weak when it is pulled". Bagian bawah batu datar tertarik, lalu patah.
? rinci | What happens to the weight above an arch?
@ 4
= It moves down through the curve to the ground.
- It stays in the center of the arch.
- It pulls the stones apart from each other.
- It is carried only by the highest stone.
! "The weight above travels along the curve down to the ground." Beban di atas mengalir mengikuti lengkungan sampai ke tanah.
? rinci | According to the passage, what is true about the Romans?
@ 6
= They used the arch in many kinds of buildings.
- They were the first people to build an arch.
- They preferred flat stones for their bridges.
- They learned to pull stones up with animals.
! "The Romans did not invent the arch." Jadi pilihan "the first people" salah. Yang benar: memakainya secara luas.
? kata | The word "completed" in the passage is closest in meaning to
@ 8
= finished
- damaged
- discovered
- planned
! "Completed" berarti selesai dibangun.
? tujuan | Why does the author mention bridges that still carry people today?
@ 8
= To show how strong arches are
- To explain why the Romans left the cities
- To suggest that modern bridges are too expensive
- To describe how people traveled in Roman times
! Jembatan yang bertahan dua ribu tahun adalah bukti kekuatan lengkungan, dan itu topik bacaannya.
`);
  set(`
# Ekologi | Mangrove Forests
> Along many tropical coasts, forests grow directly in salt water.|Di sepanjang banyak pantai tropis, hutan tumbuh langsung di air asin.
+ These trees, called mangroves, stand on tall roots that look like legs.|Pohon-pohon ini, yang disebut bakau, berdiri di atas akar tinggi yang tampak seperti kaki.
+ Indonesia has more mangrove forest than any other country.|Indonesia memiliki hutan bakau lebih luas daripada negara mana pun.
> Mangroves are valuable for several reasons.|Bakau berharga karena beberapa alasan.
+ First, their roots slow down waves, which protects villages during storms.|Pertama, akarnya memperlambat ombak, sehingga melindungi desa saat badai.
+ Second, young fish hide among the roots, where larger fish cannot easily follow.|Kedua, ikan muda bersembunyi di antara akarnya, tempat yang sulit dimasuki ikan besar.
+ Third, the mud under the trees stores large amounts of carbon that would otherwise warm the planet.|Ketiga, lumpur di bawah pohonnya menyimpan banyak karbon yang jika tidak akan menghangatkan planet.
> Despite these benefits, many mangrove forests have been cut down to make space for shrimp farms.|Meskipun manfaatnya demikian, banyak hutan bakau ditebang untuk dijadikan tambak udang.
+ In some places, local people are now planting the trees again.|Di beberapa tempat, warga setempat kini menanam kembali pohonnya.
~ coast = pantai
~ wave = ombak
~ mud = lumpur
~ benefit = manfaat
? ide | What is the main purpose of the passage?
@ 4
= To explain why mangroves are important
- To teach readers how to plant a mangrove
- To compare Indonesia with other countries
- To describe the daily work of shrimp farmers
! Kalimat "valuable for several reasons" adalah gagasan utamanya, lalu disusul tiga alasan.
? hubung | How do mangroves protect villages?
@ 5
= Their roots make waves slower.
- Their leaves stop heavy rain.
- Their mud keeps the houses warm.
- Their roots keep large fish away from the houses.
! "Their roots slow down waves, which protects villages during storms." Akarnya memperlambat ombak, sehingga desa terlindung saat badai.
? rinci | Why do young fish stay among the roots?
@ 6
= Bigger fish cannot reach them easily.
- The water there is less salty.
- Shrimp farmers feed them there.
- The mud there is rich in carbon.
! "Where larger fish cannot easily follow." Sisanya mencampur rincian dari kalimat lain.
? kata | The word "Despite" in the passage is closest in meaning to
@ 8
= In spite of
- Because of
- Instead of
- As well as
! "Despite" berarti meskipun. Manfaatnya banyak, tetapi hutannya tetap ditebang.
? simpul | What can be inferred about cutting down mangroves?
@ 5,7,8
= It may leave villages in more danger from storms.
- It increases the number of young fish.
- It is no longer done in any country.
- It helps the mud store more carbon than before.
! Akar bakau meredam ombak. Kalau ditebang, pelindung desanya hilang.
`);
  set(`
# Seni | Paint in a Tube
> Until the 1840s, painters had to mix their own colors.|Sampai 1840-an, pelukis harus mencampur warnanya sendiri.
+ They ground dry powder with oil and kept the paint in small bags made from animal skin.|Mereka menggiling bubuk kering dengan minyak dan menyimpan catnya di kantong kecil dari kulit hewan.
+ The bags often broke, and the paint dried quickly, so most artists worked indoors.|Kantongnya sering pecah dan catnya cepat kering, jadi sebagian besar seniman bekerja di dalam ruangan.
> In 1841, an American painter named John Rand invented a metal tube with a cap that could be closed again.|Tahun 1841, pelukis Amerika bernama John Rand menciptakan tabung logam bertutup yang bisa ditutup kembali.
+ Paint now stayed fresh for a long time and could be carried anywhere.|Cat kini tetap segar untuk waktu lama dan bisa dibawa ke mana saja.
> This small invention helped to change the history of art.|Penemuan kecil ini ikut mengubah sejarah seni.
+ Young painters in France, later known as the Impressionists, took their tubes to rivers, fields, and train stations.|Para pelukis muda di Prancis, yang kelak dikenal sebagai kaum Impresionis, membawa tabung catnya ke sungai, ladang, dan stasiun kereta.
+ There they could paint the changing light as they saw it.|Di sana mereka bisa melukis cahaya yang berubah-ubah sebagaimana mereka melihatnya.
~ powder = bubuk
~ indoors = di dalam ruangan
~ cap = tutup
~ field = ladang
? ide | What is the passage mainly about?
@ 6
= How a simple object influenced painting
- The childhood of John Rand
- Why oil paint is better than other paint
- The most famous rivers painted in France
! "This small invention helped to change the history of art" adalah intinya.
? hubung | Why did most artists work indoors before 1841?
@ 3
= Their paint was hard to carry and keep.
- The light outside changed too fast.
- They were not allowed to paint in public.
- Animal skin became too hot in the sun.
! Kantongnya pecah dan catnya cepat kering, "so most artists worked indoors".
? rinci | What was important about the design of the tube?
@ 4,5
= It could be closed after use.
- It was made from animal skin.
- It mixed the colors by itself.
- It was large enough for several painters to share.
! "With a cap that could be closed again", sehingga catnya tetap segar.
? kata | The word "fresh" in the passage is closest in meaning to
@ 5
= not dry
- brightly colored
- newly invented
- pleasant to smell
! Lawannya ada di kalimat 3: "the paint dried quickly". Jadi "fresh" di sini berarti belum kering.
? rujuk | The word "There" in the last sentence refers to
@ 7,8
= rivers, fields, and train stations
- museums in the United States
- the artists' rooms at home
- small bags and metal tubes
! "There" menunjuk tempat yang baru disebut di kalimat sebelumnya.
`);
  set(`
# Astronomi | What Happened to Pluto?
> For seventy-six years, schoolchildren learned that the solar system had nine planets.|Selama tujuh puluh enam tahun, anak sekolah belajar bahwa tata surya punya sembilan planet.
+ In 2006, the number changed to eight.|Tahun 2006, jumlahnya berubah menjadi delapan.
+ Pluto had not disappeared; astronomers had simply agreed on a clearer definition of the word "planet."|Pluto tidak menghilang; para astronom hanya menyepakati definisi yang lebih jelas untuk kata "planet".
> According to the new definition, a planet must travel around the Sun, be round, and be large enough to clear other objects from its path.|Menurut definisi baru, planet harus mengelilingi Matahari, berbentuk bulat, dan cukup besar untuk membersihkan benda lain dari lintasannya.
+ Pluto passes the first two tests but fails the third, because it shares its region with many other icy bodies.|Pluto lolos dua syarat pertama tetapi gagal di syarat ketiga, karena berbagi wilayah dengan banyak benda es lain.
+ It is now called a dwarf planet.|Sekarang Pluto disebut planet kerdil.
> The decision was not popular with everyone.|Keputusan itu tidak disukai semua orang.
+ Still, many scientists believe it was necessary, since telescopes were finding more and more objects similar to Pluto.|Meski begitu, banyak ilmuwan yakin keputusan itu perlu, karena teleskop terus menemukan benda-benda yang mirip Pluto.
~ solar system = tata surya
~ definition = definisi, batasan arti
~ path = lintasan
~ dwarf = kerdil
? rinci | What changed in 2006?
@ 3
= The meaning of the word "planet"
- The size of Pluto
- The path of Pluto around the Sun
- The number of telescopes in the world
! Pluto-nya tetap sama. Yang berubah definisinya: "a clearer definition of the word 'planet'".
? rinci | Why is Pluto not called a planet today?
@ 4,5
= There are many other objects in its area.
- It does not travel around the Sun.
- It is not round like the other planets.
- It is too far away to be seen with a telescope.
! Pluto lolos dua syarat pertama (mengelilingi Matahari dan bulat), jadi dua pilihan itu salah. Yang gagal syarat ketiga.
? kata | The word "region" in the passage is closest in meaning to
@ 5
= area
- light
- name
- weight
! "Shares its region" berarti berbagi wilayah.
? hubung | Why did many scientists think the decision was necessary?
@ 8
= More objects like Pluto were being found.
- Schools wanted a shorter list of planets.
- Pluto was becoming smaller every year.
- The old telescopes were no longer working.
! Kata "since" di sini berarti karena: teleskop terus menemukan benda serupa. Tanpa definisi baru, daftar planet akan terus bertambah.
? simpul | What can be inferred about people's reaction to the decision?
@ 7
= Some people were unhappy with it.
- Nobody outside science heard about it.
- Most children agreed with it at once.
- Astronomers changed it back a year later.
! "Not popular with everyone" adalah cara halus mengatakan sebagian orang tidak suka.
`);
  set(`
# Kesehatan | The Doctor Who Washed His Hands
> In the 1840s, a young doctor named Ignaz Semmelweis worked in a hospital in Vienna.|Pada 1840-an, dokter muda bernama Ignaz Semmelweis bekerja di sebuah rumah sakit di Wina.
+ He was troubled by a mystery.|Dia terganggu oleh sebuah misteri.
+ In one part of the hospital, doctors helped mothers give birth, and many of the women died of fever.|Di satu bagian rumah sakit, dokter membantu ibu melahirkan, dan banyak ibu meninggal karena demam.
+ In another part, where midwives worked, far fewer women died.|Di bagian lain, tempat para bidan bekerja, jauh lebih sedikit ibu yang meninggal.
> Semmelweis noticed that the doctors often came directly from examining dead bodies.|Semmelweis memperhatikan bahwa para dokter sering datang langsung setelah memeriksa mayat.
+ He suspected that they carried something harmful on their hands, so he ordered them to wash with a chlorine solution.|Dia curiga mereka membawa sesuatu yang berbahaya di tangan, jadi dia memerintahkan mereka mencuci tangan dengan larutan klorin.
+ The number of deaths dropped sharply.|Jumlah kematian turun tajam.
> Sadly, most doctors at the time rejected his idea.|Sayangnya, sebagian besar dokter saat itu menolak gagasannya.
+ Germs had not yet been discovered as a cause of disease, and he could not explain why washing worked.|Kuman belum dikenal sebagai penyebab penyakit, dan dia tidak bisa menjelaskan mengapa mencuci tangan berhasil.
~ midwives = bidan
~ suspect = mencurigai, menduga
~ harmful = berbahaya
~ germ = kuman
? rinci | What mystery troubled Semmelweis?
@ 3,4
= Death rates were different in two parts of the hospital.
- Midwives refused to work with doctors.
- Some mothers had fever before they came to Vienna.
- Doctors did not know how to examine patients.
! Bagian dokter banyak kematian, bagian bidan jauh lebih sedikit. Perbedaan itulah misterinya.
? hubung | What did Semmelweis believe caused the deaths?
@ 6
= Something on the doctors' hands
- A chlorine solution
- The cold weather in Vienna
- Poor food in one part of the hospital
! "He suspected that they carried something harmful on their hands." Klorin adalah solusinya, bukan penyebabnya.
? kata | The word "sharply" in the passage is closest in meaning to
@ 7
= quickly and by a large amount
- slowly and with difficulty
- painfully
- in secret
! "Dropped sharply" berarti turun tajam: cepat dan banyak.
? hubung | Why did other doctors reject the idea?
@ 8,9
= He could not give a reason for its success.
- Washing took too much of their time.
- It did not reduce the number of deaths.
- He was not a real doctor.
! "He could not explain why washing worked." Penurunan kematiannya nyata, jadi pilihan ketiga salah.
? simpul | What can be inferred about the midwives?
@ 4,5
= They did not usually examine dead bodies.
- They had better medicine than the doctors.
- They already used a chlorine solution.
- They had more patients than the doctors.
! Dokter membawa penyakit dari mayat, sedangkan di bagian bidan kematian sedikit. Kesimpulannya, bidan tidak menangani mayat.
`);
  set(`
# Bahasa | How New Languages Are Born
> When groups of people who speak different languages must work together, they often create a pidgin.|Saat kelompok orang yang berbeda bahasa harus bekerja bersama, mereka sering menciptakan pijin.
+ A pidgin has a small vocabulary and simple grammar, and it is nobody's first language.|Pijin punya kosakata sedikit dan tata bahasa sederhana, dan bukan bahasa ibu siapa pun.
+ People use it for limited purposes, such as trade.|Orang memakainya untuk keperluan terbatas, misalnya berdagang.
> Something remarkable happens when children grow up hearing a pidgin every day.|Sesuatu yang luar biasa terjadi saat anak-anak tumbuh mendengar pijin setiap hari.
+ They do not simply copy it.|Mereka tidak sekadar menirunya.
+ They add new words and regular grammar until it can express anything that people want to say.|Mereka menambahkan kata baru dan tata bahasa yang teratur sampai bahasa itu bisa mengungkapkan apa saja.
+ The result is called a creole, and it is as complete as any other language.|Hasilnya disebut kreol, dan kreol sama lengkapnya dengan bahasa lain.
> Tok Pisin, which began as a pidgin, is now one of the official languages of Papua New Guinea.|Tok Pisin, yang bermula sebagai pijin, kini menjadi salah satu bahasa resmi Papua Nugini.
+ It is used in newspapers, on the radio, and in parliament.|Bahasa itu dipakai di koran, radio, dan parlemen.
~ vocabulary = kosakata
~ limited = terbatas
~ remarkable = luar biasa
~ express = mengungkapkan
? ide | What does the passage mainly discuss?
@ 1,7
= How simple languages can develop into complete ones
- Why children learn languages more slowly than adults
- The history of newspapers in Papua New Guinea
- How to become a successful international trader
! Alurnya: pijin yang sederhana, lalu anak-anak mengembangkannya menjadi kreol yang lengkap.
? rinci | Which of the following is true of a pidgin?
@ 2
= No one speaks it as a first language.
- It has more words than a creole.
- It is mainly used by children.
- It is the only language that traders can speak.
! "It is nobody's first language." Kosakatanya justru sedikit.
? kata | The word "remarkable" in the passage is closest in meaning to
@ 4
= surprising
- difficult
- common
- noisy
! "Remarkable" berarti luar biasa atau mengejutkan.
? rinci | What do children do to a pidgin?
@ 5,6
= They make it richer and more regular.
- They copy it without making any change.
- They stop using it when they start school.
- They replace it with their parents' language.
! Mereka menambah kata dan tata bahasa. Kalimat 5 membantah pilihan "copy".
? tujuan | Why does the author mention newspapers, radio, and parliament?
@ 8,9
= To show that Tok Pisin is used for serious purposes
- To explain why Tok Pisin is hard to learn
- To compare Tok Pisin with English and German
- To suggest that pidgins should be taught in school
! Bahasa yang dulu hanya untuk keperluan terbatas kini dipakai di lembaga resmi. Contoh itu membuktikan kelengkapannya.
`);
  set(`
# Geologi | The Year Without a Summer
> In April 1815, Mount Tambora, on the Indonesian island of Sumbawa, erupted.|Pada April 1815, Gunung Tambora di Pulau Sumbawa, Indonesia, meletus.
+ It was the most powerful eruption in recorded history.|Itu letusan paling dahsyat dalam sejarah yang tercatat.
+ Tens of thousands of people died, many of them from hunger after ash destroyed their crops.|Puluhan ribu orang meninggal, banyak di antaranya karena kelaparan setelah abu menghancurkan tanaman pangan mereka.
> The effects reached far beyond Indonesia.|Dampaknya menjangkau jauh melampaui Indonesia.
+ Gas from the volcano rose high into the air, spread around the world, and blocked part of the Sun's light.|Gas dari gunung itu naik tinggi ke udara, menyebar ke seluruh dunia, dan menghalangi sebagian cahaya Matahari.
+ In 1816, snow fell in June in the northeastern United States, and crops failed across much of Europe.|Tahun 1816, salju turun pada bulan Juni di timur laut Amerika Serikat, dan panen gagal di sebagian besar Eropa.
> People at the time did not know the cause.|Orang pada masa itu tidak tahu penyebabnya.
+ Only in the twentieth century did scientists connect the cold summer with a volcano on the other side of the world.|Baru pada abad kedua puluh para ilmuwan menghubungkan musim panas yang dingin itu dengan gunung berapi di belahan dunia lain.
~ erupt = meletus
~ ash = abu
~ crop = tanaman pangan, hasil panen
~ block = menghalangi
? ide | What is the main idea of the passage?
@ 4
= One eruption affected weather around the world.
- Snow is common in the United States in June.
- Volcanoes are easier to predict than before.
- Indonesia has more volcanoes than Europe.
! "The effects reached far beyond Indonesia" lalu dijelaskan dampaknya ke cuaca dunia.
? rinci | According to the passage, what caused many deaths after the eruption?
@ 3
= A lack of food
- Very cold weather
- Dirty drinking water
- Diseases brought by ships from Europe
! "From hunger after ash destroyed their crops." "Hunger" sama dengan "a lack of food".
? hubung | How did the eruption make other countries colder?
@ 5
= Gas in the air reduced sunlight.
- Ash covered the ground like snow.
- Cold wind came from the volcano.
- The sea around Sumbawa froze.
! Gasnya "blocked part of the Sun's light". Lebih sedikit cahaya berarti lebih dingin.
? kata | The word "failed" in the passage is closest in meaning to
@ 6
= did not grow well
- were sold cheaply
- were stolen
- arrived too early
! "Crops failed" berarti panennya gagal, tanamannya tidak tumbuh baik.
? simpul | What can be inferred about people in Europe in 1816?
@ 7,8
= They did not connect the cold weather with Tambora.
- They had read detailed reports about Tambora.
- They enjoyed a longer winter holiday that year.
- They moved to Indonesia to find food.
! "People at the time did not know the cause", dan hubungannya baru ditemukan pada abad ke-20.
`);
  set(`
# Pendidikan | The Power of Testing Yourself
> Ask students how they prepare for a test, and most will say that they read their notes again and again.|Tanya mahasiswa bagaimana mereka bersiap untuk ujian, dan sebagian besar akan bilang membaca catatan berulang-ulang.
+ Rereading feels effective, because the material becomes familiar.|Membaca ulang terasa manjur, karena materinya menjadi akrab.
+ Unfortunately, recognizing a sentence is not the same as remembering it.|Sayangnya, mengenali sebuah kalimat tidak sama dengan mengingatnya.
> In a well-known study from 2006, one group of students read a text four times, while another group read it once and then tried three times to write down what they remembered.|Dalam sebuah penelitian terkenal tahun 2006, satu kelompok mahasiswa membaca teks empat kali, sedangkan kelompok lain membacanya sekali lalu tiga kali mencoba menuliskan yang mereka ingat.
+ Five minutes later, the first group performed somewhat better.|Lima menit kemudian, kelompok pertama sedikit lebih baik.
+ After one week, however, the second group remembered much more.|Namun setelah seminggu, kelompok kedua mengingat jauh lebih banyak.
> The effort of pulling information out of memory seems to make that memory stronger.|Upaya menarik informasi keluar dari ingatan tampaknya membuat ingatan itu lebih kuat.
+ Therefore, a short quiz is not only a way to measure learning; it is also a way to learn.|Karena itu, kuis singkat bukan hanya cara mengukur belajar, melainkan juga cara belajar.
~ familiar = akrab, dikenal
~ recognize = mengenali
~ effort = usaha
~ measure = mengukur
? ide | What is the main point of the passage?
@ 7,8
= Trying to recall information improves learning.
- Students should read each text exactly four times.
- Tests make students too nervous to learn.
- Taking good notes is the most important skill for a student.
! Paragraf terakhir merangkumnya: mengeluarkan informasi dari ingatan membuat ingatan lebih kuat.
? hubung | Why does rereading feel effective?
@ 2
= The text becomes easy to recognize.
- The text becomes shorter each time.
- Students usually get a higher score a week later.
- Teachers tell students that it works.
! "Because the material becomes familiar." Terasa akrab, tetapi belum tentu diingat.
? rinci | What happened after one week?
@ 6
= The group that had tested itself did better.
- The group that had read four times did better.
- Both groups remembered the same amount.
- Neither group could remember anything about the text.
! Kelompok kedua membaca sekali lalu menguji diri. Awas, hasil lima menit dan seminggu berlawanan.
? kata | The word "somewhat" in the passage is closest in meaning to
@ 5
= a little
- much
- surely
- hardly ever
! "Somewhat better" berarti sedikit lebih baik.
? tujuan | Why does the author use the word "however" in the passage?
@ 5,6
= To show that the result changed over time
- To give another example of the same result
- To explain how the students were chosen
- To repeat the most important point in the text
! "However" menandai pertentangan: di awal kelompok pertama unggul, seminggu kemudian kelompok kedua.
`);
  set(`
# Biologi | The Longest Journey
> The Arctic tern weighs only about one hundred grams, yet it makes the longest migration of any animal.|Dara laut Arktik beratnya hanya sekitar seratus gram, tetapi melakukan migrasi terpanjang di antara semua hewan.
+ Each year it flies from its breeding grounds in the far north to the seas around Antarctica and back again.|Setiap tahun burung ini terbang dari tempat berkembang biaknya di utara jauh ke laut di sekitar Antarktika, lalu kembali lagi.
> For a long time, nobody could say exactly how far the birds traveled.|Lama sekali tidak ada yang bisa memastikan sejauh apa burung ini terbang.
+ That changed when researchers attached tiny devices, each lighter than a small coin, to the legs of several terns.|Itu berubah ketika para peneliti memasang alat sangat kecil, masing-masing lebih ringan dari koin kecil, di kaki beberapa burung.
+ The results showed that some individuals covered more than seventy thousand kilometers in a year.|Hasilnya menunjukkan bahwa sebagian burung menempuh lebih dari tujuh puluh ribu kilometer dalam setahun.
> Surprisingly, the terns did not take the shortest route.|Yang mengejutkan, burung ini tidak mengambil rute terpendek.
+ Instead, they followed a huge S-shaped path across the Atlantic, which allowed them to use strong winds and save energy.|Sebaliknya, mereka mengikuti jalur besar berbentuk S melintasi Atlantik, yang memungkinkan mereka memanfaatkan angin kencang dan menghemat tenaga.
+ Because the birds spend summer at both ends of the planet, they probably see more daylight than any other creature.|Karena melewati musim panas di kedua ujung planet, burung ini mungkin melihat siang lebih banyak daripada makhluk lain mana pun.
~ migration = perpindahan musiman
~ breeding ground = tempat berkembang biak
~ device = alat
~ route = rute
? ide | What does the passage mainly discuss?
@ 1,3
= The remarkable yearly trip of a small bird
- The dangers that birds face over the Atlantic
- How to attach devices to wild animals safely
- Why Antarctica is a good place for raising young birds
! Kalimat pertama memperkenalkan migrasinya, dan paragraf lain menjelaskan jarak serta rutenya.
? rinci | How did researchers learn the real distance?
@ 4,5
= By putting small devices on the birds
- By following the birds in airplanes
- By counting the birds in Antarctica
- By studying maps of winds over the Atlantic
! "Attached tiny devices ... to the legs of several terns", lalu hasilnya menunjukkan jaraknya.
? kata | The word "covered" in the passage is closest in meaning to
@ 5
= traveled
- hid
- protected
- counted
! "Cover" biasanya berarti menutupi, tetapi "cover a distance" berarti menempuh jarak.
? hubung | Why do the terns take a longer route?
@ 7
= The winds there help them use less energy.
- There is more food along the coast.
- They want to avoid the cold weather.
- They cannot find their way in a straight line.
! "Which allowed them to use strong winds and save energy." Di jalur yang lebih jauh ada angin kencang yang membantu, jadi tenaganya hemat.
? simpul | Why do terns probably see so much daylight?
@ 8
= They are always near the poles during the long summer days.
- They fly above the clouds.
- They sleep only while flying at night.
- They cross the Atlantic faster than other birds do.
! Musim panas di dekat kutub siangnya sangat panjang. Burung ini mengalaminya dua kali setahun.
`);
  set(`
# Geografi kota | Hot Cities
> On a summer evening, the center of a large city may be several degrees warmer than the villages around it.|Pada malam musim panas, pusat kota besar bisa beberapa derajat lebih hangat daripada desa di sekitarnya.
+ Scientists call this difference the urban heat island effect.|Para ilmuwan menyebut perbedaan ini efek pulau panas perkotaan.
> Several factors are responsible.|Ada beberapa faktor penyebabnya.
+ Dark materials such as asphalt absorb sunlight during the day and release it slowly as heat after sunset.|Bahan gelap seperti aspal menyerap sinar matahari di siang hari dan melepaskannya perlahan sebagai panas setelah matahari terbenam.
+ Tall buildings trap this heat and block the wind.|Gedung tinggi menjebak panas ini dan menghalangi angin.
+ In addition, cars and air conditioners produce heat of their own.|Selain itu, mobil dan pendingin ruangan menghasilkan panas sendiri.
+ Meanwhile, cities have fewer trees, which normally cool the air by releasing water from their leaves.|Sementara itu, kota punya lebih sedikit pohon, yang biasanya mendinginkan udara dengan melepaskan air dari daunnya.
> The problem is serious, since extreme heat can be deadly for elderly people.|Masalah ini serius, karena panas ekstrem bisa mematikan bagi orang lanjut usia.
+ Some solutions, however, are fairly simple.|Namun sebagian solusinya cukup sederhana.
+ Cities can plant more trees, paint roofs white so that they reflect sunlight, and leave open spaces for wind to pass through.|Kota bisa menanam lebih banyak pohon, mengecat atap putih supaya memantulkan sinar matahari, dan menyisakan ruang terbuka agar angin bisa lewat.
~ absorb = menyerap
~ release = melepaskan
~ trap = menjebak
~ reflect = memantulkan
? rinci | What is the urban heat island effect?
@ 1,2
= A temperature difference between cities and nearby areas
- A warm island near a large city
- A period of hot weather that lasts several days
- An increase in the use of air conditioners
! Definisinya ada di kalimat 1, lalu diberi nama di kalimat 2.
? kecuali | Which of the following is NOT given as a cause of heat in cities?
@ 4,5,6,7
= White roofs
- Dark materials
- Tall buildings
- Air conditioners
! Atap putih adalah solusi karena memantulkan sinar matahari, bukan penyebab.
? kata | The word "elderly" in the passage is closest in meaning to
@ 8
= old
- poor
- sick
- busy
! "Elderly people" berarti orang lanjut usia.
? hubung | How do trees normally lower the temperature?
@ 7
= They release water into the air.
- They absorb the heat of car engines.
- They reflect sunlight like a mirror.
- They stop warm wind from entering the city.
! "Which normally cool the air by releasing water from their leaves." Pohon melepaskan air dari daunnya, dan itu mendinginkan udara.
? tujuan | What is the purpose of the last paragraph?
@ 8,9,10
= To explain the importance of the problem and possible answers
- To argue that cities should stop growing
- To describe how the effect was first discovered
- To show that nothing can be done about heat in large cities
! Paragraf terakhir menyebut bahayanya (serius) lalu solusinya. Pilihan terakhir bertentangan dengan "fairly simple".
`);
  set(`
# Arkeologi | A Clock Inside Dead Things
> How do archaeologists know the age of an old bone or a piece of wood?|Bagaimana arkeolog mengetahui umur tulang tua atau sepotong kayu?
+ One method was developed in the late 1940s by the American chemist Willard Libby.|Satu metode dikembangkan pada akhir 1940-an oleh ahli kimia Amerika, Willard Libby.
> All living things take in carbon, and a tiny part of it is a radioactive form called carbon-14.|Semua makhluk hidup menyerap karbon, dan sebagian sangat kecil darinya adalah bentuk radioaktif bernama karbon-14.
+ When a plant or an animal dies, it stops taking in carbon, and the carbon-14 already inside it slowly disappears.|Saat tumbuhan atau hewan mati, ia berhenti menyerap karbon, dan karbon-14 yang sudah ada di dalamnya perlahan menghilang.
+ After about 5,700 years, only half of the original amount remains.|Setelah sekitar 5.700 tahun, hanya tersisa setengah dari jumlah semula.
+ By measuring what is left, scientists can calculate when the plant or animal died.|Dengan mengukur sisanya, ilmuwan bisa menghitung kapan tumbuhan atau hewan itu mati.
> The method has limits.|Metode ini punya batas.
+ It cannot date stone or metal, which were never alive, and it does not work well for objects older than about fifty thousand years, because almost no carbon-14 is left in them.|Metode ini tidak bisa menentukan umur batu atau logam, yang tidak pernah hidup, dan kurang berhasil untuk benda yang lebih tua dari sekitar lima puluh ribu tahun, karena hampir tidak ada karbon-14 yang tersisa.
+ Nevertheless, it transformed archaeology.|Meski begitu, metode ini mengubah arkeologi.
~ method = metode, cara
~ remain = tersisa
~ calculate = menghitung
~ limit = batas
? ide | What is the passage mainly about?
@ 1,2
= A way to find the age of ancient objects
- The life and work of Willard Libby
- Why some animals live longer than others
- How carbon is used to make modern metal tools
! Kalimat pertama berbentuk pertanyaan, dan seluruh bacaan menjawabnya.
? rinci | What happens to carbon-14 after a living thing dies?
@ 4
= Its amount gradually becomes smaller.
- It changes into stone.
- It continues to enter the body.
- It disappears completely within a few days.
! "Slowly disappears." "Gradually" berarti perlahan-lahan. Kata "completely within a few days" membuat pilihan itu salah.
? simpul | A piece of wood has half of its original carbon-14. About how old is it?
@ 5
= 5,700 years
- 2,850 years
- 11,400 years
- 50,000 years
! Setelah sekitar 5.700 tahun tersisa setengahnya. Jadi kayu yang tinggal setengah berumur sekitar 5.700 tahun.
? hubung | Why can't the method be used on metal?
@ 8
= Metal was never alive.
- Metal is too heavy to measure.
- Metal contains too much carbon-14.
- Metal is always older than fifty thousand years.
! "Stone or metal, which were never alive." Metode ini bergantung pada karbon yang diserap makhluk hidup.
? kata | The word "transformed" in the passage is closest in meaning to
@ 9
= completely changed
- carefully studied
- nearly ended
- clearly named
! "Transform" berarti mengubah secara besar.
`);
  set(`
# Ekologi | Sea Otters and the Kelp Forest
> Off the west coast of North America, forests of kelp, a giant brown seaweed, grow up from the ocean floor.|Di lepas pantai barat Amerika Utara, hutan kelp, rumput laut cokelat raksasa, tumbuh dari dasar laut.
+ They shelter hundreds of kinds of fish and other animals.|Hutan ini menaungi ratusan jenis ikan dan hewan lain.
> In the eighteenth and nineteenth centuries, hunters killed almost all of the sea otters in this region for their thick fur.|Pada abad kedelapan belas dan kesembilan belas, pemburu membunuh hampir semua berang-berang laut di wilayah ini demi bulunya yang tebal.
+ No one expected what followed.|Tidak ada yang menduga kelanjutannya.
+ Otters eat sea urchins, small round animals covered with spines, and urchins eat kelp.|Berang-berang memakan bulu babi, hewan bulat kecil berduri, dan bulu babi memakan kelp.
+ Without otters, the urchins multiplied and ate entire forests, leaving the ocean floor bare.|Tanpa berang-berang, bulu babi berkembang biak dan memakan habis seluruh hutan, menyisakan dasar laut yang gundul.
+ The fish that depended on the kelp disappeared as well.|Ikan yang bergantung pada kelp juga menghilang.
> When laws finally protected the otters and their numbers grew, the kelp returned.|Ketika hukum akhirnya melindungi berang-berang dan jumlahnya bertambah, kelp kembali tumbuh.
+ Ecologists call an animal like the otter a keystone species: one whose influence is far greater than its numbers would suggest.|Ahli ekologi menyebut hewan seperti berang-berang spesies kunci: spesies yang pengaruhnya jauh lebih besar daripada jumlahnya.
~ seaweed = rumput laut
~ shelter = menaungi, melindungi
~ multiply = berkembang biak
~ bare = gundul, kosong
? ide | What is the main idea of the passage?
@ 9
= One species can control the health of a whole ecosystem.
- Hunting sea otters was an important business.
- Kelp grows faster than any other plant in the ocean.
- Sea urchins should be removed from the ocean floor.
! Seluruh cerita berang-berang menjadi contoh untuk definisi di kalimat terakhir: spesies kunci.
? hubung | What happened as a direct result of the loss of otters?
@ 6
= The number of urchins increased.
- The kelp became taller.
- The fish began to eat urchins.
- Hunters started to collect seaweed.
! Urutannya: berang-berang hilang, bulu babi bertambah, kelp habis, ikan hilang. Yang langsung adalah bulu babi bertambah.
? kata | The word "bare" in the passage is closest in meaning to
@ 6
= empty
- deep
- dirty
- cold
! Hutannya habis dimakan, jadi dasar laut kosong tanpa tumbuhan.
? hubung | Why did the kelp return?
@ 8
= More otters ate the urchins again.
- People planted new kelp by hand.
- The fish moved to another region.
- The ocean became warmer after the hunting ended.
! Berang-berang dilindungi dan bertambah, lalu memakan bulu babi, sehingga kelp bisa tumbuh.
? simpul | According to the definition in the passage, which animal would be a keystone species?
@ 9
= A small group of animals that many others depend on
- The largest animal in an ocean
- The most common fish in a river
- An animal that is hunted for its fur or its meat
! Kuncinya: pengaruhnya jauh lebih besar daripada jumlahnya. Ukuran atau banyaknya bukan syarat.
`);
  set(`
# Sosiologi | The Bicycle and Freedom
> The bicycle that we know today, with two wheels of equal size and a chain, appeared in England in 1885.|Sepeda seperti yang kita kenal sekarang, dengan dua roda sama besar dan rantai, muncul di Inggris pada 1885.
+ Earlier models had an enormous front wheel, and falling from one could cause serious injury.|Model sebelumnya punya roda depan sangat besar, dan jatuh darinya bisa menyebabkan cedera parah.
+ The new design was therefore sold as the "safety bicycle."|Karena itu desain baru dijual dengan nama "sepeda aman".
> Its social effects went well beyond transportation.|Dampak sosialnya jauh melampaui urusan transportasi.
+ Workers could now live farther from their factories.|Pekerja kini bisa tinggal lebih jauh dari pabriknya.
+ People in villages met and married partners from more distant places.|Orang desa bertemu dan menikah dengan pasangan dari tempat yang lebih jauh.
+ For women, the change was especially significant.|Bagi perempuan, perubahannya terutama besar.
+ A woman with a bicycle could travel alone, without asking a husband or a brother to drive a carriage.|Perempuan yang punya sepeda bisa bepergian sendiri, tanpa meminta suami atau saudara laki-lakinya mengemudikan kereta kuda.
+ Because long, heavy skirts were dangerous near a turning wheel, many women also began to wear more practical clothing.|Karena rok panjang yang berat berbahaya di dekat roda yang berputar, banyak perempuan juga mulai memakai pakaian yang lebih praktis.
> In 1896, the American activist Susan B. Anthony said that the bicycle had done more to free women than anything else in the world.|Pada 1896, aktivis Amerika Susan B. Anthony berkata bahwa sepeda telah berbuat lebih banyak untuk membebaskan perempuan daripada hal lain di dunia.
~ equal = sama
~ injury = cedera
~ significant = penting, besar
~ carriage = kereta kuda
? ide | What does the passage mainly discuss?
@ 4
= How a machine changed society
- Why early bicycles were dangerous
- The life of Susan B. Anthony
- How to choose a safe bicycle for daily travel
! "Its social effects went well beyond transportation" adalah gagasan utamanya. Model lama hanya latar belakang.
? hubung | Why was the 1885 model called the "safety bicycle"?
@ 2,3
= It was less dangerous than older models.
- It was sold only to women.
- It could not go very fast.
- It was tested by the government of England.
! Model lama bisa menyebabkan cedera parah, "therefore" desain baru dijual sebagai sepeda aman.
? kata | The word "significant" in the passage is closest in meaning to
@ 7
= important
- slow
- expensive
- unfair
! "Especially significant" berarti terutama penting atau besar.
? hubung | According to the passage, why did women's clothing change?
@ 9
= Long skirts were unsafe on a bicycle.
- Heavy cloth became too expensive.
- Factories required a new uniform.
- Women wanted to look like American activists.
! "Because long, heavy skirts were dangerous near a turning wheel." Rok panjang berbahaya di dekat roda yang berputar, jadi modelnya berubah.
? tujuan | Why does the author include the words of Susan B. Anthony?
@ 10
= To support the claim that bicycles gave women freedom
- To show that some people disliked bicycles
- To explain who designed the safety bicycle
- To give an example of a woman who was hurt by a bicycle
! Kutipan tokoh dipakai sebagai penguat pernyataan sebelumnya tentang kebebasan perempuan.
`);
  set(`
# Musik | Gamelan in Paris
> In 1889, millions of people visited a world fair in Paris, for which the Eiffel Tower had been built.|Tahun 1889, jutaan orang mengunjungi pekan raya dunia di Paris, yang untuk itulah Menara Eiffel dibangun.
+ Among the attractions was a small Javanese village, where musicians played gamelan, an orchestra made up mostly of bronze gongs and metal bars.|Salah satu daya tariknya adalah kampung Jawa kecil, tempat para musisi memainkan gamelan, orkes yang sebagian besar terdiri atas gong perunggu dan bilah logam.
> One of the visitors was Claude Debussy, a French composer in his twenties.|Salah satu pengunjungnya adalah Claude Debussy, komponis Prancis berusia dua puluhan.
+ He returned again and again to listen.|Dia datang berkali-kali untuk mendengarkan.
+ European music of the time was built on chords that move toward a clear ending.|Musik Eropa saat itu dibangun di atas akor yang bergerak menuju akhir yang jelas.
+ Gamelan was different: many layers of melody moved at different speeds and seemed to float in a circle.|Gamelan berbeda: banyak lapisan melodi bergerak dengan kecepatan berlainan dan seakan melayang berputar.
> Debussy never copied gamelan directly.|Debussy tidak pernah meniru gamelan secara langsung.
+ Nevertheless, many listeners hear its influence in piano pieces such as "Pagodes," written in 1903.|Meski begitu, banyak pendengar merasakan pengaruhnya dalam karya piano seperti "Pagodes" yang ditulis tahun 1903.
+ In a letter, he once reminded a friend that Javanese music could express every shade of meaning.|Dalam sepucuk surat, dia pernah mengingatkan seorang teman bahwa musik Jawa mampu mengungkapkan setiap nuansa makna.
~ attraction = daya tarik
~ composer = komponis
~ layer = lapisan
~ influence = pengaruh
? ide | What is the passage mainly about?
@ 3,8
= How Javanese music influenced a French composer
- How the Eiffel Tower was built for a world fair
- The differences between bronze and other metals
- Why gamelan became more popular than piano music in Paris
! Menara Eiffel hanya latar. Tokoh dan pengaruh gamelan pada musiknya adalah intinya.
? rinci | According to the passage, how was gamelan different from European music?
@ 5,6
= Its melodies seemed to move in a circle.
- It was played much more loudly.
- It always moved toward a clear ending.
- It was performed by only one musician at a time.
! Musik Eropa menuju akhir yang jelas, sedangkan gamelan "seemed to float in a circle". Pilihan ketiga milik musik Eropa.
? simpul | What can be inferred from the fact that Debussy "returned again and again"?
@ 4
= He was deeply interested in the music.
- He worked at the world fair.
- He did not understand the first performance.
- He was teaching the Javanese musicians.
! Orang yang datang berkali-kali untuk mendengar berarti sangat tertarik.
? kata | The word "directly" in the passage is closest in meaning to
@ 7
= exactly as it was
- without permission
- very quickly
- in public
! "Never copied directly" berarti tidak menirunya persis, hanya terpengaruh.
? rujuk | The word "its" in "hear its influence" refers to
@ 7,8
= gamelan's
- the piano's
- the world fair's
- the friend's
! Kalimat sebelumnya membahas gamelan yang tidak ditiru langsung. Pengaruh gamelanlah yang terdengar.
`);
  set(`
# Ilmu kelautan | When Coral Turns White
> Coral reefs cover less than one percent of the ocean floor, but about a quarter of all sea species depend on them.|Terumbu karang menutupi kurang dari satu persen dasar laut, tetapi sekitar seperempat dari semua spesies laut bergantung padanya.
> A coral may look like a plant or a rock, yet it is a colony of tiny animals.|Karang mungkin tampak seperti tumbuhan atau batu, padahal merupakan koloni hewan sangat kecil.
+ Inside their bodies live even smaller algae.|Di dalam tubuhnya hidup alga yang lebih kecil lagi.
+ The algae use sunlight to produce food, and they share most of it with the coral.|Alga memakai sinar matahari untuk menghasilkan makanan, dan membagikan sebagian besarnya kepada karang.
+ They also give the coral its bright colors.|Alga juga memberi karang warna cerahnya.
> When the water becomes only one or two degrees warmer than usual for several weeks, this partnership breaks down.|Ketika air menjadi satu atau dua derajat saja lebih hangat dari biasanya selama beberapa minggu, kerja sama ini rusak.
+ The coral pushes the algae out and turns white, a process known as bleaching.|Karang mengeluarkan alganya dan memutih, proses yang dikenal sebagai pemutihan.
+ A bleached coral is not dead, but it is starving.|Karang yang memutih belum mati, tetapi sedang kelaparan.
+ If the water cools in time, the algae can return; if not, the coral dies.|Kalau airnya mendingin tepat waktu, alganya bisa kembali; kalau tidak, karangnya mati.
> Because oceans are warming, bleaching now happens far more often than it did forty years ago.|Karena lautan menghangat, pemutihan kini terjadi jauh lebih sering daripada empat puluh tahun lalu.
~ species = spesies
~ colony = koloni
~ partnership = kerja sama
~ starve = kelaparan
? rinci | According to the passage, what is a coral?
@ 2
= A group of very small animals
- A plant that needs sunlight
- A kind of colorful rock
- A home built by fish and algae together
! "It is a colony of tiny animals." Tumbuhan dan batu hanya "look like", yaitu penampilannya.
? hubung | How do the algae help the coral?
@ 4
= They supply it with food.
- They keep the water cool.
- They protect it from hungry fish.
- They clean the sand from its surface every day.
! "Produce food, and they share most of it with the coral." Alga membuat makanan dan membagikan sebagian besarnya ke karang.
? kata | The phrase "breaks down" in the passage is closest in meaning to
@ 6
= stops working
- becomes smaller
- starts again
- moves deeper
! "Break down" untuk mesin atau kerja sama berarti rusak, berhenti berjalan.
? rinci | What is true about a coral that has just turned white?
@ 8,9
= It can still recover.
- It is already dead.
- It produces its own food.
- It has too many algae inside its body.
! "Not dead, but it is starving." Kalau air mendingin, alga bisa kembali, jadi masih bisa pulih.
? simpul | Why is the loss of coral reefs likely to be a serious problem?
@ 1
= Many sea animals would lose a place they need.
- The ocean floor would become much warmer.
- Sunlight could no longer enter the ocean.
- Algae would become more expensive for people to buy.
! Seperempat spesies laut bergantung pada karang. Kalau karangnya hilang, mereka ikut terancam.
`);
  set(`
# Ekonomi | The Tulip Story
> In the 1630s, people in the Netherlands paid extraordinary prices for tulips.|Pada 1630-an, orang di Belanda membayar harga luar biasa untuk tulip.
+ The most admired flowers had petals with flames of color, and nobody knew how to produce them reliably.|Bunga yang paling dikagumi memiliki kelopak bercorak seperti lidah api, dan tidak ada yang tahu cara menghasilkannya dengan pasti.
+ We now know that a virus caused these patterns.|Kini kita tahu bahwa virus yang menyebabkan corak ini.
> Since tulips spend most of the year underground, traders bought and sold written promises to deliver bulbs later.|Karena tulip hampir sepanjang tahun berada di dalam tanah, pedagang memperjualbelikan janji tertulis untuk menyerahkan umbinya kelak.
+ Prices climbed through the winter of 1636.|Harganya naik terus sepanjang musim dingin 1636.
+ Then, in February 1637, buyers at one sale refused to pay, and within days the market had collapsed.|Lalu pada Februari 1637, para pembeli di satu penjualan menolak membayar, dan dalam hitungan hari pasarnya runtuh.
> For many years, writers claimed that the crash ruined the whole country.|Selama bertahun-tahun, para penulis menyatakan bahwa kejatuhan itu menghancurkan seluruh negeri.
+ Modern historians disagree.|Sejarawan modern tidak setuju.
+ After examining old contracts, they found that the trade involved a fairly small number of wealthy people, and that few of them lost everything.|Setelah memeriksa kontrak-kontrak lama, mereka menemukan bahwa perdagangan itu melibatkan cukup sedikit orang kaya, dan hanya sedikit yang kehilangan segalanya.
+ The story survives mainly because it is a useful warning.|Kisah itu bertahan terutama karena menjadi peringatan yang berguna.
~ extraordinary = luar biasa
~ bulb = umbi
~ collapse = runtuh
~ claim = menyatakan
? ide | What is the main purpose of the passage?
@ 7,8
= To compare a famous story with what historians found
- To explain how to grow colorful tulips
- To warn readers not to buy flowers in winter
- To describe daily life in the Netherlands today
! Bacaan menceritakan kisah populernya, lalu mengoreksinya: "Modern historians disagree."
? hubung | What caused the patterns on the most admired tulips?
@ 3
= A virus
- Cold winters
- A secret method
- A special kind of soil
! "A virus caused these patterns." Dulu tidak ada yang tahu, jadi bukan metode rahasia.
? kata | The word "collapsed" in the passage is closest in meaning to
@ 6
= suddenly failed
- slowly improved
- moved away
- opened again
! "The market had collapsed" berarti pasarnya runtuh tiba-tiba.
? rinci | What did modern historians learn from old contracts?
@ 9
= Not many people took part in the trade.
- Most Dutch families lost their homes.
- The prices of tulips never increased.
- The government had bought most of the bulbs.
! "A fairly small number of wealthy people", dan hanya sedikit yang kehilangan segalanya.
? simpul | What does the author suggest about the old version of the story?
@ 7,8,10
= It is exaggerated but still popular.
- It was written by the tulip traders.
- It is supported by new evidence.
- It has been forgotten by almost everyone.
! Sejarawan membantahnya, tetapi "the story survives". Jadi dilebih-lebihkan, namun tetap terkenal.
`);
  set(`
# Pertanian | The Seed Bank in the Ice
> On a frozen Norwegian island about 1,300 kilometers from the North Pole, a concrete door leads into a mountain.|Di sebuah pulau beku di Norwegia, sekitar 1.300 kilometer dari Kutub Utara, sebuah pintu beton menuju ke dalam gunung.
+ Behind it lies the Svalbard Global Seed Vault, which opened in 2008.|Di baliknya ada Svalbard Global Seed Vault, yang dibuka tahun 2008.
+ Its purpose is to protect the seeds of the world's food plants.|Tujuannya melindungi benih tanaman pangan dunia.
> Almost every country keeps its own collection of seeds, but such collections can be lost through war, flood, or simple lack of money.|Hampir setiap negara menyimpan koleksi benihnya sendiri, tetapi koleksi seperti itu bisa hilang karena perang, banjir, atau sekadar kekurangan dana.
+ Svalbard holds copies.|Svalbard menyimpan salinannya.
+ The location was chosen with care: the ground stays frozen all year, so the seeds would remain cold for a long time even if the electricity failed.|Lokasinya dipilih dengan cermat: tanahnya beku sepanjang tahun, jadi benih akan tetap dingin untuk waktu lama meskipun listriknya mati.
> The vault proved its value sooner than expected.|Gudang ini membuktikan nilainya lebih cepat dari perkiraan.
+ In 2015, scientists who had been forced by war to leave their center in Syria asked for some of their seeds back.|Tahun 2015, para ilmuwan yang terpaksa meninggalkan pusat penelitiannya di Suriah karena perang meminta kembali sebagian benihnya.
+ They planted them in Lebanon and Morocco, and later returned fresh copies to the ice.|Mereka menanamnya di Lebanon dan Maroko, lalu mengembalikan salinan baru ke dalam es.
~ vault = gudang penyimpanan yang kuat
~ seed = benih
~ flood = banjir
~ location = lokasi
? ide | What does the passage mainly describe?
@ 3
= A place that keeps food plants safe for the future
- A farm that grows plants near the North Pole
- A war that destroyed the food of many countries
- A new kind of seed that can grow in ice
! "Its purpose is to protect the seeds of the world's food plants." Benihnya disimpan, bukan ditanam, di sana.
? hubung | Why is the frozen ground an advantage?
@ 6
= It would keep the seeds cold without electricity.
- It makes the seeds grow faster.
- It stops people from visiting the island.
- It makes the mountain easier to dig into.
! "The seeds would remain cold for a long time even if the electricity failed." Walaupun listrik mati, benihnya tetap dingin lama karena tanahnya beku.
? kata | The phrase "with care" in the passage is closest in meaning to
@ 6
= after much thought
- in a hurry
- by accident
- with great sadness
! "Chosen with care" berarti dipilih dengan pertimbangan matang.
? tujuan | Why does the author mention Syria?
@ 7,8
= To give an example of the vault being useful
- To show where most seeds come from
- To explain why the vault was built in 2008
- To describe the best place for growing food plants
! Kalimat sebelumnya: "proved its value sooner than expected". Cerita Suriah adalah buktinya.
? rujuk | The word "them" in "They planted them" refers to
@ 8,9
= the seeds
- the scientists
- the countries
- the copies in the ice
! Yang ditanam di Lebanon dan Maroko adalah benih yang diminta kembali.
`);
  set(`
# Biologi | The Toughest Animal
> Tardigrades, sometimes called water bears, are animals with eight legs and a body usually less than one millimeter long.|Tardigrada, kadang disebut beruang air, adalah hewan berkaki delapan dengan tubuh biasanya kurang dari satu milimeter.
+ They live almost everywhere that is wet, from ocean mud to the moss on a garden wall.|Mereka hidup hampir di semua tempat basah, dari lumpur laut sampai lumut di tembok taman.
> What makes them famous is their ability to survive conditions that would kill nearly any other animal.|Yang membuatnya terkenal adalah kemampuannya bertahan dalam kondisi yang akan membunuh hampir semua hewan lain.
+ When its surroundings dry out, a tardigrade pulls in its legs, loses almost all of its water, and becomes a tiny dry ball.|Saat lingkungannya mengering, tardigrada menarik kakinya, kehilangan hampir semua airnya, dan menjadi bola kering yang sangat kecil.
+ In this state, its body activity falls to nearly zero.|Dalam keadaan ini, kegiatan tubuhnya turun hampir ke nol.
+ It can wait for years, and a single drop of water may bring it back to life within hours.|Ia bisa menunggu bertahun-tahun, dan setetes air bisa menghidupkannya kembali dalam hitungan jam.
> In 2007, European researchers sent dried tardigrades into space and exposed them to the vacuum outside the spacecraft.|Tahun 2007, peneliti Eropa mengirim tardigrada kering ke antariksa dan memaparkannya ke ruang hampa di luar pesawat.
+ Many were still alive when they returned.|Banyak yang masih hidup saat kembali.
+ Researchers hope that understanding this ability will one day allow vaccines to be stored without refrigerators.|Para peneliti berharap memahami kemampuan ini suatu hari memungkinkan vaksin disimpan tanpa lemari pendingin.
~ moss = lumut
~ survive = bertahan hidup
~ expose = memaparkan
~ vacuum = ruang hampa
? ide | What is the passage mainly about?
@ 3
= An animal that can survive extreme conditions
- The history of animals in space
- How small animals find food in ocean mud
- Why vaccines must be kept cold
! "Their ability to survive conditions that would kill nearly any other animal" adalah pokok bahasannya.
? rinci | What does a tardigrade do when its environment becomes dry?
@ 4
= It loses water and turns into a ball.
- It moves to a wetter place.
- It lays eggs under the moss.
- It drinks as much water as it can.
! "Pulls in its legs, loses almost all of its water, and becomes a tiny dry ball." Hewan ini kehilangan hampir semua airnya lalu mengerut menjadi bola kecil.
? rujuk | The phrase "this state" in the passage refers to
@ 4,5
= being a dry ball
- living in wet places
- being in space
- having eight legs
! "In this state" menunjuk keadaan yang baru dijelaskan di kalimat sebelumnya: menjadi bola kering.
? kata | The word "exposed" in the passage is closest in meaning to
@ 7
= left without protection
- carefully hidden
- quickly returned
- taught
! "Exposed them to the vacuum" berarti membiarkannya terkena ruang hampa tanpa pelindung.
? simpul | Why might tardigrades be useful for medicine?
@ 9
= They may show how to keep things safe in a dry form.
- They can be used to clean hospital equipment.
- They carry vaccines from one person to another.
- They can live inside a refrigerator for many years.
! Tardigrada bertahan dalam keadaan kering tanpa pendingin. Kalau caranya ditiru, vaksin mungkin bisa disimpan kering juga.
`);

  // ======================= SIMULASI =======================
  test("ritp1", "TOEFL ITP, reading", "50 soal dari lima bacaan, paling lama 50 menit. Bacaannya sekitar 220 kata, sedikit lebih pendek dari ujian aslinya.", 50, [["akademik", `
# Biologi | The Ancestors of Whales
> Whales spend their entire lives in the water, yet they are mammals: they breathe air, have warm blood, and feed milk to their young.|Paus menghabiskan seluruh hidupnya di air, padahal mereka mamalia: bernapas dengan udara, berdarah panas, dan menyusui anaknya.
+ This puzzled scientists for a long time.|Hal ini lama membingungkan para ilmuwan.
+ If mammals first developed on land, how did whales come to live in the ocean?|Kalau mamalia mula-mula berkembang di darat, bagaimana paus bisa hidup di laut?
> The answer began to appear in the early 1980s, when researchers in Pakistan discovered the skull of an animal that lived about fifty million years ago.|Jawabannya mulai tampak pada awal 1980-an, saat peneliti di Pakistan menemukan tengkorak hewan yang hidup sekitar lima puluh juta tahun lalu.
+ The creature, named Pakicetus, was about the size of a wolf and had four legs.|Makhluk itu, dinamai Pakicetus, kira-kira seukuran serigala dan berkaki empat.
+ Nevertheless, the bones of its inner ear had an unusual shape that is found today only in whales and their relatives.|Meski begitu, tulang telinga dalamnya punya bentuk tak biasa yang sekarang hanya ditemukan pada paus dan kerabatnya.
> Later discoveries filled in the story.|Penemuan berikutnya melengkapi ceritanya.
+ Ambulocetus, whose name means "walking whale," had large feet and could probably both walk and swim, somewhat like a modern crocodile.|Ambulocetus, yang namanya berarti "paus berjalan", punya kaki besar dan mungkin bisa berjalan sekaligus berenang, agak mirip buaya modern.
+ In still later species, the back legs became smaller and smaller, while the nostrils moved from the front of the face toward the top of the head.|Pada spesies yang lebih baru lagi, kaki belakangnya makin mengecil, sedangkan lubang hidungnya bergeser dari depan wajah ke arah atas kepala.
+ This position allowed the animals to breathe without lifting their whole head out of the water.|Posisi ini memungkinkan hewan itu bernapas tanpa mengangkat seluruh kepalanya dari air.
> Traces of this history remain.|Jejak sejarah ini masih tersisa.
+ Many modern whales still have small hip bones deep inside their bodies, although they have no back legs to support.|Banyak paus modern masih punya tulang pinggul kecil jauh di dalam tubuhnya, walaupun tidak punya kaki belakang untuk disangga.
+ Studies of DNA have added a surprising detail: the closest living relative of the whale is the hippopotamus.|Penelitian DNA menambahkan rincian mengejutkan: kerabat terdekat paus yang masih hidup adalah kuda nil.
? ide | What is the main topic of the passage?
@ 3
= How whales developed from land animals
- How whales take care of their young
- The discovery of a new animal in Pakistan
- The differences between whales and crocodiles
! Pertanyaan di akhir paragraf 1 adalah topiknya, dan paragraf berikutnya menjawabnya secara berurutan.
? kata | The word "puzzled" in the passage is closest in meaning to
@ 2
= confused
- interested
- helped
- frightened
! "Puzzle" berarti membingungkan.
? rinci | According to the passage, what made scientists connect Pakicetus with whales?
@ 6
= The shape of the bones in its ear
- The size of its body
- The number of its legs
- The place where its skull was found
! "The bones of its inner ear had an unusual shape that is found today only in whales." Bentuk tulang telinganya aneh dan sekarang hanya ada pada paus.
? rinci | What does the name Ambulocetus tell us about the animal?
@ 8
= It was able to walk.
- It was larger than a crocodile.
- It lived in Pakistan.
- It was the first whale to be discovered.
! Namanya berarti "walking whale".
? rujuk | The phrase "This position" in the passage refers to the position of
@ 9,10
= the nostrils
- the back legs
- the hip bones
- the inner ear
! Kalimat sebelumnya: lubang hidung bergeser ke atas kepala. Itu yang memudahkan bernapas.
? hubung | What advantage did the later species gain?
@ 10
= They could breathe more easily while swimming.
- They could run faster on land.
- They could hear sounds from far away.
- They could lift heavier food out of the water.
! "To breathe without lifting their whole head out of the water." Mereka bisa bernapas tanpa mengangkat seluruh kepala, jadi lebih mudah sambil berenang.
? kecuali | All of the following are mentioned as changes in later species EXCEPT
@ 9
= Their blood became warmer.
- Their back legs became smaller.
- Their nostrils moved upward.
- They needed to lift less of the head to breathe.
! Darah panas adalah ciri mamalia sejak awal, bukan perubahan pada spesies berikutnya.
? kata | The word "Traces" in the passage is closest in meaning to
@ 11
= Signs
- Stories
- Dangers
- Pictures
! "Traces of this history" berarti jejak atau tanda-tandanya.
? tujuan | Why does the author mention the hip bones of modern whales?
@ 11,12
= As evidence that their ancestors had back legs
- To explain how whales swim so quickly
- To show that whales are losing their bones
- As an example of a disease in modern whales
! Tulang pinggul tanpa kaki adalah sisa dari masa berkaki empat.
? simpul | What can be inferred about the hippopotamus?
@ 13
= It shares an ancestor with whales.
- It used to live in the ocean.
- It is the oldest living mammal.
- It has the same ear bones as Ambulocetus.
! "Closest living relative" berarti keduanya berasal dari nenek moyang yang sama.
# Sejarah Amerika | The Erie Canal
> In the early 1800s, moving goods between the Atlantic coast and the farms around the Great Lakes was slow and costly.|Pada awal 1800-an, mengangkut barang antara pantai Atlantik dan pertanian di sekitar Danau-Danau Besar itu lambat dan mahal.
+ Wagons needed weeks to cross the hills, and the price of carrying a ton of grain to New York City could be higher than the price of the grain itself.|Kereta kuda butuh berminggu-minggu melintasi perbukitan, dan ongkos membawa satu ton gandum ke New York City bisa lebih tinggi daripada harga gandumnya.
> DeWitt Clinton, a New York politician, proposed a bold solution: a canal 363 miles long, from the Hudson River to Lake Erie.|DeWitt Clinton, politikus New York, mengusulkan solusi berani: kanal sepanjang 363 mil, dari Sungai Hudson ke Danau Erie.
+ Many people laughed at the idea and called it "Clinton's Ditch."|Banyak orang menertawakan gagasan itu dan menyebutnya "Selokan Clinton".
+ There was not a single trained engineer among the men who planned it, and most of the digging had to be done by hand, with the help of horses.|Tidak ada satu pun insinyur terlatih di antara para perencananya, dan sebagian besar penggalian harus dilakukan dengan tangan, dibantu kuda.
+ Since Lake Erie lies almost 600 feet higher than the Hudson, the builders also had to construct 83 locks, which raise and lower boats like steps in a staircase.|Karena Danau Erie hampir 600 kaki lebih tinggi daripada Hudson, para pembangunnya juga harus membuat 83 pintu air, yang menaikkan dan menurunkan perahu seperti anak tangga.
> The canal opened in 1825, after eight years of work.|Kanal itu dibuka tahun 1825, setelah delapan tahun pengerjaan.
+ Its success was immediate.|Keberhasilannya langsung terasa.
+ The cost of transporting goods fell by about 90 percent, and the fees paid by boats soon covered the entire cost of construction.|Ongkos angkut barang turun sekitar 90 persen, dan biaya yang dibayar perahu segera menutup seluruh ongkos pembangunan.
+ Towns along the route, such as Rochester and Buffalo, grew rapidly, and New York City became the busiest port in the nation.|Kota-kota di sepanjang jalurnya, seperti Rochester dan Buffalo, tumbuh pesat, dan New York City menjadi pelabuhan tersibuk di negeri itu.
> Railroads eventually took over most of the canal's traffic.|Kereta api akhirnya mengambil alih sebagian besar lalu lintas kanal.
+ By then, however, it had already helped to turn the region around the Great Lakes into one of the most productive in the country.|Namun saat itu, kanal sudah ikut mengubah wilayah sekitar Danau-Danau Besar menjadi salah satu yang paling produktif di negeri itu.
? ide | What does the passage mainly discuss?
@ 3,8
= The construction and effects of a canal
- The political career of DeWitt Clinton
- The competition between two American ports
- How farmers grew grain near the Great Lakes
! Paragraf 2 pembangunannya, paragraf 3 dan 4 dampaknya.
? rinci | What problem does the passage describe in the first paragraph?
@ 1,2
= Transporting goods was too expensive.
- Farms did not produce enough grain.
- New York City had too few wagons.
- The hills were not suitable for farming.
! "Slow and costly", bahkan ongkosnya bisa melebihi harga gandumnya.
? kata | The word "bold" in the passage is closest in meaning to
@ 3
= daring
- cheap
- popular
- careful
! Banyak orang menertawakannya, jadi gagasannya berani dan tidak biasa.
? simpul | What does the name "Clinton's Ditch" suggest?
@ 4
= People did not believe the plan was serious.
- The canal was dug by Clinton himself.
- The canal was very narrow at first.
- People were proud of Clinton's work.
! Disebut "selokan" sambil ditertawakan. Itu ejekan.
? kecuali | Which of the following is NOT mentioned as a difficulty for the builders?
@ 5,6
= Winters were extremely cold.
- The planners were not trained engineers.
- Most of the digging was done by hand.
- The two ends of the canal were at different heights.
! Cuaca musim dingin tidak pernah disebut di bacaan.
? hubung | Why were locks necessary?
@ 6
= Lake Erie is much higher than the Hudson River.
- Boats had to stop to pay a fee.
- Horses could not swim across the canal.
- The canal had to be closed at night.
! Kata "since" memberi alasannya: beda tinggi hampir 600 kaki.
? kata | The word "covered" in the passage is closest in meaning to
@ 9
= paid for
- hid
- increased
- protected
! "Covered the entire cost" berarti menutup atau membayar seluruh ongkosnya.
? rinci | According to the passage, what happened to New York City after 1825?
@ 10
= It became the country's busiest port.
- It stopped buying grain from the lakes.
- It lost most of its trade to Buffalo.
- It built 83 more locks.
! "New York City became the busiest port in the nation." "In the nation" sama dengan "the country's", dan "busiest port" artinya pelabuhan tersibuk.
? rujuk | The word "it" in the last sentence refers to
@ 11,12
= the canal
- the railroad
- the region
- the country
! Kalimatnya melanjutkan pembahasan kanal: "it had already helped to turn the region ...".
? simpul | What is the author's opinion of the canal?
@ 12
= It was important even though railroads later replaced it.
- It was built too late to be useful.
- It should have been built by trained engineers.
- It cost more than it was worth.
! Kata "however" menandainya: walau digantikan kereta, kanal sudah mengubah wilayahnya.
# Ilmu bumi | The Making of Soil
> Soil is so common that most people rarely think about it, yet nearly all of our food depends on it.|Tanah begitu umum sampai kebanyakan orang jarang memikirkannya, padahal hampir semua makanan kita bergantung padanya.
+ It is not simply broken rock.|Tanah bukan sekadar batu yang hancur.
+ Healthy soil is a mixture of minerals, water, air, and the remains of plants and animals, and it is full of living things.|Tanah yang sehat adalah campuran mineral, air, udara, dan sisa tumbuhan serta hewan, dan penuh dengan makhluk hidup.
+ A single spoonful may contain more tiny organisms than there are people on Earth.|Satu sendok saja bisa berisi organisme kecil lebih banyak daripada jumlah manusia di Bumi.
> Soil begins with rock.|Tanah bermula dari batu.
+ Rain, wind, and changes in temperature slowly break the surface into smaller pieces.|Hujan, angin, dan perubahan suhu perlahan memecah permukaannya menjadi kepingan kecil.
+ Simple plants such as mosses then settle on it.|Tumbuhan sederhana seperti lumut lalu menetap di atasnya.
+ When they die, they decay and form a thin dark layer in which larger plants can take root.|Saat mati, lumut membusuk dan membentuk lapisan gelap tipis tempat tumbuhan yang lebih besar bisa berakar.
+ These in turn attract insects and worms, which mix the layers and create spaces for air and water.|Tumbuhan itu kemudian menarik serangga dan cacing, yang mencampur lapisannya dan menciptakan ruang untuk udara dan air.
> The process is extremely slow.|Prosesnya sangat lambat.
+ In many climates, it takes several hundred years to produce just one inch of good soil.|Di banyak iklim, butuh beberapa ratus tahun untuk menghasilkan satu inci saja tanah yang baik.
+ Losing it, on the other hand, can be quick.|Sebaliknya, kehilangannya bisa cepat.
+ Where forests are cleared or fields are left bare, a single heavy storm can carry away what took centuries to form.|Di tempat hutan ditebang atau ladang dibiarkan gundul, satu badai besar bisa menghanyutkan yang terbentuk selama berabad-abad.
> Farmers can limit this damage in simple ways.|Petani bisa membatasi kerusakan ini dengan cara sederhana.
+ They can plant grass between seasons, leave old stems on the field, and plow across a hill rather than up and down it, so that each row holds back the water.|Mereka bisa menanam rumput di antara musim tanam, membiarkan batang lama di ladang, dan membajak melintang di lereng, bukan naik turun, supaya setiap baris menahan air.
? ide | What is the passage mainly about?
@ 5,10
= How soil forms and why it should be protected
- How to choose the best plants for a field
- The kinds of insects that live under the ground
- The effect of storms on forests around the world
! Paragraf 2 pembentukannya, paragraf 3 dan 4 kehilangan serta perlindungannya.
? tujuan | Why does the author compare organisms in soil with the number of people on Earth?
@ 4
= To emphasize how much life soil contains
- To show that the population is growing
- To suggest that soil can be dangerous
- To explain why food is becoming expensive
! Perbandingan dengan angka besar yang dikenal membuat pembaca membayangkan betapa banyaknya.
? kata | The word "remains" in the passage is closest in meaning to
@ 3
= what is left after death
- places to live
- kinds of food
- parts that continue to grow
! Di sini "remains" kata benda: sisa tubuh tumbuhan dan hewan yang mati.
? rinci | What is the first step in the formation of soil?
@ 5,6
= Rock is broken into small pieces.
- Mosses begin to grow.
- Insects mix the layers.
- Large plants take root.
! Urutannya: batu pecah, lumut, tumbuhan besar, lalu serangga dan cacing.
? rujuk | The word "they" in "When they die" refers to
@ 7,8
= mosses
- rocks
- insects
- changes in temperature
! Kalimat sebelumnya membahas tumbuhan sederhana seperti lumut.
? kata | The word "decay" in the passage is closest in meaning to
@ 8
= rot
- spread
- dry
- harden
! Tumbuhan mati lalu membusuk. "Rot" berarti membusuk.
? rinci | What do worms do for the soil?
@ 9
= They make room for air and water.
- They break large rocks.
- They protect it from the wind.
- They carry it to other fields.
! "Mix the layers and create spaces for air and water." Cacing mencampur lapisan tanah dan membuat ruang untuk udara dan air.
? simpul | What can be inferred about soil that has been washed away?
@ 11,12,13
= It cannot be replaced within a human lifetime.
- It improves the land near rivers at once.
- It returns after the following rainy season.
- It is usually older than the rock below it.
! Satu inci butuh beberapa ratus tahun, jauh lebih lama daripada umur manusia.
? kecuali | Which method of protecting soil is NOT mentioned?
@ 15
= Building stone walls around the field
- Planting grass between seasons
- Leaving old stems on the ground
- Plowing across a hill
! Tembok batu tidak disebut. Tiga lainnya ada dalam satu kalimat.
? hubung | Why is it better to plow across a hill?
@ 15
= The rows stop water from running down.
- The work can be finished more quickly.
- The field receives more sunlight.
- The soil becomes easier to plant.
! "So that each row holds back the water." Setiap baris menahan air, jadi air tidak langsung mengalir ke bawah.
# Astronomi | The Color of Stars
> To the naked eye, most stars look white.|Dengan mata telanjang, sebagian besar bintang tampak putih.
+ A careful observer, however, will notice that some have a touch of color.|Namun pengamat yang teliti akan melihat bahwa sebagian punya sedikit warna.
+ Betelgeuse, in the constellation Orion, is reddish, while Rigel, in the same constellation, shines blue-white.|Betelgeuse, di rasi Orion, kemerahan, sedangkan Rigel, di rasi yang sama, bersinar putih kebiruan.
> These colors reveal a star's temperature.|Warna ini mengungkapkan suhu bintang.
+ The rule is the same as for a piece of iron in a fire: as it is heated, it glows red at first, then orange, then yellow, and finally almost white.|Aturannya sama dengan sepotong besi di dalam api: saat dipanaskan, mula-mula menyala merah, lalu jingga, lalu kuning, dan akhirnya hampir putih.
+ Contrary to what many people expect, then, red stars are the coolest and blue stars the hottest.|Jadi, berlawanan dengan dugaan banyak orang, bintang merah adalah yang paling dingin dan bintang biru yang paling panas.
+ The surface of Betelgeuse is about 3,300 degrees Celsius; that of Rigel is close to 12,000.|Permukaan Betelgeuse sekitar 3.300 derajat Celsius; permukaan Rigel mendekati 12.000.
+ Our Sun, at roughly 5,500 degrees, lies between them.|Matahari kita, sekitar 5.500 derajat, berada di antaranya.
> Temperature is linked to the length of a star's life.|Suhu berkaitan dengan panjang umur bintang.
+ Hot blue stars are usually very massive, and one might suppose that so much fuel would last longer.|Bintang biru yang panas biasanya sangat masif, dan orang mungkin mengira bahan bakar sebanyak itu akan bertahan lebih lama.
+ In fact, they burn it so quickly that they survive for only a few million years.|Kenyataannya, bintang itu membakarnya begitu cepat sehingga hanya bertahan beberapa juta tahun.
+ Small, cool red stars use their fuel so slowly that they can shine for hundreds of billions of years, far longer than the present age of the universe.|Bintang merah kecil yang dingin memakai bahan bakarnya begitu lambat sehingga bisa bersinar ratusan miliar tahun, jauh lebih lama daripada umur alam semesta sekarang.
+ No star of this kind has ever died of old age.|Belum pernah ada bintang jenis ini yang mati karena tua.
? ide | What is the main idea of the passage?
@ 4,9
= A star's color tells us about its heat and its life.
- Betelgeuse and Rigel belong to the same constellation.
- Most stars in the sky are actually white.
- Blue stars are more beautiful than red stars.
! Paragraf 2: warna menunjukkan suhu. Paragraf 3: suhu berkaitan dengan umur.
? kata | The word "reveal" in the passage is closest in meaning to
@ 4
= show
- change
- hide
- measure
! "Reveal" berarti mengungkapkan, lawan dari "hide".
? tujuan | Why does the author mention a piece of iron?
@ 5
= To explain the relation between color and heat
- To show that stars are made of metal
- To describe how early telescopes were built
- To prove that fire is hotter than the Sun
! Besi dipakai sebagai perumpamaan yang mudah dibayangkan: makin panas, warnanya berubah.
? rinci | According to the passage, which star is the hottest?
@ 7,8
= Rigel
- Betelgeuse
- The Sun
- The passage does not say.
! Rigel mendekati 12.000 derajat, Matahari 5.500, Betelgeuse 3.300.
? hubung | What do many people wrongly believe?
@ 6
= Red stars are hotter than blue stars.
- The Sun is cooler than Betelgeuse.
- Iron becomes blue when it is heated.
- Every star in Orion has the same color.
! "Contrary to what many people expect": orang mengira merah itu paling panas, padahal paling dingin.
? rujuk | The word "that" in "that of Rigel" refers to
@ 7
= the surface
- the color
- the constellation
- the life
! "The surface of Betelgeuse ...; that of Rigel ..." Kata "that" menggantikan "the surface" supaya tidak berulang.
? kata | The word "suppose" in the passage is closest in meaning to
@ 10
= think
- hope
- explain
- forget
! "One might suppose" berarti orang mungkin mengira.
? hubung | Why do massive blue stars have short lives?
@ 11
= They use up their fuel very fast.
- They have less fuel than red stars.
- They are pulled apart by other stars.
- They cool down before they can burn.
! Bahan bakarnya memang banyak, tetapi "they burn it so quickly".
? simpul | Why has no small red star died of old age?
@ 12,13
= The universe is not old enough yet.
- They become blue before they die.
- They are too far away to be seen.
- Their fuel is replaced by larger stars.
! Umurnya ratusan miliar tahun, lebih lama daripada umur alam semesta sekarang.
? kecuali | Which of the following is NOT stated in the passage?
@ 3,8,12
= The Sun will become a blue star.
- The Sun is hotter than Betelgeuse.
- Some red stars are small and cool.
- Rigel is a blue-white star.
! Masa depan Matahari tidak dibahas sama sekali.
# Seni | Quilts and Their Makers
> A quilt is a bed cover made of two layers of cloth with soft material between them, held together by lines of stitches.|Quilt adalah penutup tempat tidur dari dua lapis kain dengan bahan lembut di antaranya, disatukan oleh garis-garis jahitan.
+ In eighteenth- and nineteenth-century America, quilts were first of all practical.|Di Amerika abad kedelapan belas dan kesembilan belas, quilt pertama-tama bersifat praktis.
+ Houses were cold, cloth was expensive, and even small pieces of worn clothing were too valuable to throw away.|Rumah dingin, kain mahal, dan potongan kecil baju usang pun terlalu berharga untuk dibuang.
> Out of this need grew an art.|Dari kebutuhan ini tumbuh sebuah seni.
+ Women arranged the scraps in patterns with names such as Log Cabin and Flying Geese, and the best designs were passed from mother to daughter.|Para perempuan menyusun potongan kain itu dalam pola bernama seperti Log Cabin dan Flying Geese, dan desain terbaik diwariskan dari ibu ke anak perempuan.
+ The top of a quilt was often sewn by one person at home during the winter.|Bagian atas quilt sering dijahit satu orang di rumah selama musim dingin.
+ The final stitching, however, was heavy work, and neighbors gathered to finish it together.|Namun jahitan akhirnya pekerjaan berat, dan para tetangga berkumpul untuk menyelesaikannya bersama.
+ At such a meeting, called a quilting bee, women exchanged news, advice, and recipes, and in the evening the men joined them for supper and dancing.|Pada pertemuan seperti itu, yang disebut quilting bee, para perempuan bertukar kabar, nasihat, dan resep, dan malamnya para pria bergabung untuk makan malam dan menari.
> For a long time, museums ignored quilts, treating them as household objects rather than art.|Lama sekali museum mengabaikan quilt, memperlakukannya sebagai benda rumah tangga, bukan seni.
+ That attitude changed in 1971, when the Whitney Museum in New York hung a collection of them on its white walls as if they were modern paintings.|Sikap itu berubah tahun 1971, ketika Museum Whitney di New York menggantung koleksi quilt di dinding putihnya seolah-olah lukisan modern.
+ Visitors were astonished by their strong colors and simple shapes.|Pengunjung takjub dengan warna kuat dan bentuk sederhananya.
+ Most of the makers' names were unknown, but nobody could doubt that they had been artists.|Sebagian besar nama pembuatnya tidak diketahui, tetapi tak seorang pun bisa meragukan bahwa mereka seniman.
? ide | What does the passage mainly discuss?
@ 4,9
= How a useful object came to be seen as art
- How to sew a quilt during the winter
- The history of a famous museum in New York
- Why cloth was so expensive in early America
! Dari benda praktis (paragraf 1), menjadi seni (2), sampai diakui museum (3).
? kecuali | Which of the following is NOT given as a reason for making quilts?
@ 3
= People wanted to sell them.
- Houses were cold.
- Cloth cost a lot of money.
- Old clothing was too valuable to waste.
! Menjual quilt tidak pernah disebut.
? kata | The word "scraps" in the passage is closest in meaning to
@ 5
= small pieces
- names
- colors
- needles
! Kalimat sebelumnya menyebut "small pieces of worn clothing". Itulah "the scraps".
? rinci | Which part of the work was usually done by a group?
@ 7
= The final stitching
- Cutting old clothing
- Choosing a pattern
- Sewing the top
! Bagian atas dijahit satu orang di rumah. Jahitan akhir yang berat dikerjakan bersama tetangga.
? hubung | Why did neighbors work together?
@ 7
= The last step was difficult for one person.
- They did not have enough cloth at home.
- Each family owned only one pattern.
- The men needed a place to dance.
! "The final stitching, however, was heavy work." Jahitan terakhir itu pekerjaan berat, jadi sulit dikerjakan sendirian.
? simpul | What can be inferred about quilting bees?
@ 8
= They were social events as well as work.
- They were held in museums.
- Men did most of the sewing.
- They took place early in the morning.
! Ada tukar kabar, makan malam, dan menari, jadi sekaligus acara berkumpul.
? kata | The word "ignored" in the passage is closest in meaning to
@ 9
= paid no attention to
- collected
- wrote about
- sold at a low price
! "Ignore" berarti mengabaikan.
? rinci | What did the Whitney Museum do in 1971?
@ 10
= It displayed quilts like paintings.
- It taught visitors how to make quilts.
- It bought quilts to use as bed covers.
- It painted its walls in strong colors.
! "Hung a collection of them on its white walls as if they were modern paintings." Museum menggantung selimut itu di dinding putih seperti lukisan modern.
? rujuk | The word "they" in the last sentence refers to
@ 12
= the makers
- the visitors
- the names
- the museums
! Yang disebut seniman adalah para pembuat quilt.
? simpul | How does the author feel about the women who made quilts?
@ 12
= Respectful
- Doubtful
- Amused
- Disappointed
! "Nobody could doubt that they had been artists" menunjukkan rasa hormat.
`]]);
  test("ribt1", "TOEFL iBT 2026, reading", "50 soal, paling lama 27 menit. Susunan iBT terbaru: lengkapi kata, bacaan sehari-hari, dan bacaan akademik.", 27, [["kata", `
# The Story of Salt
> Today salt is so cheap that we hardly think about it.|Sekarang garam begitu murah sampai kita hampir tidak memikirkannya.
+ In the past, however, it was valuable, because it kept meat and fish from going bad.|Namun dahulu garam berharga, karena menjaga daging dan ikan agar tidak busuk.
+ Many towns grew rich by selling it, and some rulers even collected a tax on salt.|Banyak kota menjadi kaya dengan menjualnya, dan sebagian penguasa bahkan memungut pajak garam.
+ Roads were built to carry it across deserts and mountains, and several of these old routes are still used today.|Jalan dibangun untuk mengangkutnya melintasi gurun dan gunung, dan beberapa rute lama itu masih dipakai sampai sekarang.
* the: kata sandang. "In the past" berarti dahulu.
* however: namun, menandai pertentangan dengan masa sekarang.
* was: bentuk lampau dari "is".
* because: karena.
* kept: menjaga, bentuk lampau dari "keep".
* and: dan.
* from: dari. "Keep ... from" berarti mencegah.
* bad: "Go bad" berarti menjadi busuk.
* towns: kota, jamak karena "many".
* rich: kaya.
# Learning to Read
> Children do not learn to read in the same way that they learn to speak.|Anak-anak tidak belajar membaca dengan cara yang sama seperti belajar berbicara.
+ Speech develops naturally when a child hears other people talk, but reading must be taught step by step.|Kemampuan bicara berkembang alami saat anak mendengar orang lain berbicara, tetapi membaca harus diajarkan setahap demi setahap.
+ First, children discover that letters represent sounds, and then they join these sounds to make words.|Pertama, anak menemukan bahwa huruf mewakili bunyi, lalu mereka merangkai bunyi itu menjadi kata.
+ With enough practice, the process becomes automatic, and the reader can finally pay attention to the meaning of the text.|Dengan cukup latihan, prosesnya menjadi otomatis, dan pembaca akhirnya bisa memperhatikan makna teksnya.
* develops: berkembang. "Speech" tunggal, jadi ada -s.
* when: ketika.
* child: anak.
* other: lain.
* talk: berbicara.
* reading: membaca, lawan dari "speech" di sini.
* be: sesudah "must" dipakai bentuk dasar.
* step: langkah.
* step: "Step by step" berarti setahap demi setahap.
* children: anak-anak, bentuk jamak dari "child".
# Life in the Deep Sea
> The deep sea is one of the least explored places on our planet.|Laut dalam adalah salah satu tempat yang paling sedikit dijelajahi di planet kita.
+ Sunlight cannot reach the bottom, so no plants grow there, and the water is nearly freezing.|Sinar matahari tidak bisa mencapai dasarnya, jadi tidak ada tumbuhan di sana, dan airnya hampir beku.
+ Many animals survive by eating small pieces of food that slowly fall from the surface above.|Banyak hewan bertahan dengan memakan serpihan kecil makanan yang perlahan jatuh dari permukaan di atas.
+ Others make their own light, which helps them to find a partner or to confuse an enemy.|Yang lain menghasilkan cahaya sendiri, yang membantu mencari pasangan atau membingungkan musuh.
* cannot: tidak bisa.
* the: kata sandang untuk "bottom".
* so: jadi.
* plants: tumbuhan, jamak karena "no ... grow".
* there: di sana.
* the: kata sandang untuk "water".
* is: adalah. "Water" tunggal.
* freezing: beku.
* animals: hewan, jamak karena "many".
* by: dengan. Sesudahnya bentuk -ing.
`], ["harian", `
# Tanda | Recycling Center
> RECYCLING CENTER|PUSAT DAUR ULANG
> Open Tuesday to Saturday, 9 a.m. to 5 p.m.|Buka Selasa sampai Sabtu, 09.00 sampai 17.00.
> We accept paper, glass, and metal. Batteries go in the red box near the entrance.|Kami menerima kertas, kaca, dan logam. Baterai dimasukkan ke kotak merah dekat pintu masuk.
> We cannot take paint or tires.|Kami tidak bisa menerima cat atau ban.
~ accept = menerima
~ tire = ban
? simpul | Which of these can people do at the center?
@ 2,3
= Leave old newspapers on a Wednesday
- Bring empty bottles on a Monday
- Leave old tires near the entrance
- Put cans of paint in the red box
! Koran adalah kertas, dan Rabu termasuk hari buka. Senin tutup, sedangkan ban dan cat ditolak.
? rinci | Where should batteries be placed?
@ 3
= In a special container
- With the metal
- Behind the entrance desk
- In a bag for glass
! "In the red box" adalah wadah khusus, bukan digabung dengan logam.
# Email | Moving Day
> Hi Marcus,|Hai Marcus,
> Good news: the owner says we can move in on the 28th instead of the 1st!|Kabar baik: pemiliknya bilang kita bisa pindah tanggal 28, bukan tanggal 1!
+ That gives us a whole weekend to paint before classes start.|Jadi kita punya satu akhir pekan penuh untuk mengecat sebelum kuliah mulai.
> My uncle will lend us his truck, but only until noon, so we should load everything the night before.|Pamanku akan meminjamkan truknya, tetapi hanya sampai siang, jadi sebaiknya kita muat semuanya malam sebelumnya.
+ Could you ask Theo to help? He's stronger than both of us together.|Bisa minta Theo membantu? Dia lebih kuat daripada kita berdua digabung.
> One more thing. The apartment has a stove but no refrigerator.|Satu hal lagi. Apartemennya punya kompor tetapi tidak ada kulkas.
+ I've seen a few used ones online for under $100.|Aku lihat beberapa yang bekas di internet di bawah $100.
> Andre|Andre
~ move in = pindah masuk
~ lend = meminjamkan
~ load = memuat
~ stove = kompor
? hubung | Why does Andre want to load the truck the night before?
@ 4
= They can use the truck only in the morning.
- Theo will not be able to help them on the 28th.
- They have to paint in the evening.
- Classes begin early the next day.
! Truknya hanya boleh dipakai "until noon", jadi paginya harus langsung berangkat.
? rinci | What do they still need to buy?
@ 6,7
= A refrigerator
- A stove
- A truck
- Some paint
! "A stove but no refrigerator", lalu Andre mencari kulkas bekas.
? simpul | What is probably true about Andre and Marcus?
@ 2,3
= They will share an apartment.
- They work for a moving company.
- They have already painted the apartment.
- They study at different universities.
! "We can move in" dan "before classes start" menunjukkan keduanya mahasiswa yang akan tinggal bersama.
# Pengumuman | Computer System Update
> The student website will be offline from 11 p.m. on Friday until 6 a.m. on Saturday.|Situs mahasiswa akan mati dari pukul 23.00 hari Jumat sampai pukul 06.00 hari Sabtu.
+ You will not be able to register for courses or see your grades during this time.|Kamu tidak akan bisa mendaftar mata kuliah atau melihat nilai selama waktu itu.
> Email will continue to work. Assignments due on Friday at midnight will be accepted until Saturday at noon.|Email tetap berfungsi. Tugas yang batasnya Jumat tengah malam akan diterima sampai Sabtu siang.
~ offline = mati, tidak terhubung
~ assignment = tugas
? rinci | What can students do on Friday at midnight?
@ 3
= Send an email
- Check their grades
- Register for a course
- Use the student website
! "Email will continue to work." Tiga lainnya memakai situs yang sedang mati.
? hubung | Why has the time for assignments been changed?
@ 1,3
= The website will not be working at the usual time.
- Many students wrote to ask for more time to finish.
- Teachers do not work on Friday night.
- The courses will begin on Saturday.
! Batas tengah malam jatuh saat situsnya mati, jadi waktunya diperpanjang.
# Artikel | The Night Market
> When the shops on Canal Street close at six, another market opens.|Saat toko-toko di Canal Street tutup jam enam, pasar lain dibuka.
+ Within an hour, eighty small stands fill the street with light, music, and the smell of grilled corn.|Dalam satu jam, delapan puluh lapak kecil memenuhi jalan dengan cahaya, musik, dan aroma jagung bakar.
> The night market began as an experiment during a summer so hot that few people wanted to shop in the daytime.|Pasar malam ini bermula sebagai percobaan pada musim panas yang begitu terik sampai hanya sedikit orang mau berbelanja di siang hari.
+ It was supposed to last a month. That was six years ago.|Rencananya hanya sebulan. Itu enam tahun lalu.
> Not everyone was pleased at first.|Awalnya tidak semua orang senang.
+ Shop owners feared that they would lose customers, but many now stay open later themselves.|Pemilik toko khawatir kehilangan pelanggan, tetapi kini banyak yang ikut buka lebih malam.
~ stand = lapak
~ experiment = percobaan
~ was supposed to = seharusnya
~ fear = khawatir, takut
? hubung | Why was the night market started?
@ 3
= It was too hot to shop during the day.
- The shops on Canal Street had closed for good.
- Farmers had too much corn to sell.
- The city wanted more music at night.
! "A summer so hot that few people wanted to shop in the daytime." Musim panasnya terlalu panas untuk belanja siang hari, jadi pasarnya dibuka malam.
? simpul | What does the writer suggest by saying "That was six years ago"?
@ 4
= The market has been more successful than expected.
- The market closed before the shops began to stay open later.
- The writer cannot remember the exact date.
- The experiment should have ended sooner.
! Rencananya sebulan, nyatanya bertahan enam tahun. Artinya jauh lebih berhasil dari dugaan.
? rinci | How have many shop owners changed?
@ 6
= They now work longer hours.
- They have moved to another street.
- They sell food at the night market.
- They have asked the city to close the market.
! "Many now stay open later themselves" berarti jam bukanya lebih panjang.
`], ["akademik", `
# Biologi | How Seeds Travel
> A plant cannot walk, but its seeds can travel surprisingly far.|Tumbuhan tidak bisa berjalan, tetapi bijinya bisa bepergian sangat jauh.
+ This is important, because a young plant that grows directly under its parent must compete with it for light and water.|Ini penting, karena tumbuhan muda yang tumbuh tepat di bawah induknya harus bersaing dengannya untuk cahaya dan air.
> Plants have developed several solutions.|Tumbuhan mengembangkan beberapa cara.
+ The seeds of the dandelion hang from tiny white threads and float away on the lightest wind.|Biji dandelion menggantung pada benang putih halus dan melayang terbawa angin paling ringan.
+ Coconuts drop into the sea and may drift for weeks before they reach another beach.|Kelapa jatuh ke laut dan bisa hanyut berminggu-minggu sebelum mencapai pantai lain.
+ Many plants pay animals for their help: they surround their seeds with sweet fruit.|Banyak tumbuhan membayar bantuan hewan: mereka membungkus bijinya dengan buah yang manis.
+ A bird eats the fruit, flies away, and later drops the seeds somewhere else, together with a little natural fertilizer.|Burung memakan buahnya, terbang, lalu menjatuhkan bijinya di tempat lain, bersama sedikit pupuk alami.
> Humans have also become carriers, often without knowing it.|Manusia juga menjadi pembawa, sering tanpa menyadarinya.
+ Seeds stick to shoes and car tires and cross borders every day.|Biji menempel di sepatu dan ban mobil lalu melintasi perbatasan setiap hari.
~ seed = biji
~ compete = bersaing
~ drift = hanyut
~ fertilizer = pupuk
? ide | What is the passage mainly about?
@ 1,3
= The different ways in which seeds move to new places
- How birds choose the fruit that they eat
- Why some plants grow better under trees
- The dangers of carrying plants across international borders
! Angin, laut, hewan, dan manusia semuanya cara biji berpindah.
? hubung | Why is it a problem for a young plant to grow under its parent?
@ 2
= The two plants need the same light and water.
- The parent plant may fall on it.
- Animals often eat plants in that place.
- The soil there contains too much fertilizer.
! "Must compete with it for light and water." "Compete" artinya bersaing. Keduanya membutuhkan cahaya dan air yang sama.
? kata | The word "drift" in the passage is closest in meaning to
@ 5
= float
- sink
- grow
- wait
! Kelapa terbawa air selama berminggu-minggu, jadi "drift" berarti hanyut atau mengapung.
? tujuan | Why does the author say that plants "pay" animals?
@ 6,7
= To explain that animals get food in return for moving seeds
- To suggest that fruit is expensive
- To show that animals destroy most of the seeds that they carry away
- To compare birds with people who sell fruit
! Buah manis menjadi "upah" karena hewan memindahkan bijinya.
? simpul | What can be inferred about seeds on shoes and tires?
@ 8,9
= They may bring plants to countries where they did not grow before.
- They are usually too badly damaged to grow after such a long journey.
- They are carried on purpose by most travelers.
- They come mainly from coconuts and dandelions.
! Biji melintasi perbatasan setiap hari "without knowing it", jadi tumbuhannya bisa muncul di negara baru.
# Sejarah | Standard Time
> Until the nineteenth century, every town set its clocks by the sun.|Sampai abad kesembilan belas, setiap kota menyetel jamnya menurut matahari.
+ When it was noon in one place, it might be ten minutes past twelve in a city farther east.|Saat tengah hari di satu tempat, bisa jadi pukul dua belas lewat sepuluh di kota yang lebih timur.
+ As long as people traveled on foot or by horse, these small differences did not matter.|Selama orang bepergian dengan berjalan kaki atau berkuda, perbedaan kecil ini tidak jadi masalah.
> The railroad changed this.|Kereta api mengubahnya.
+ A company could hardly print a timetable when each station kept its own time, and two trains on the same track might even crash.|Perusahaan hampir tidak mungkin mencetak jadwal kalau setiap stasiun punya waktunya sendiri, dan dua kereta di rel yang sama bahkan bisa bertabrakan.
+ In 1883, railroad companies in the United States and Canada therefore divided the continent into zones and agreed to use one standard time in each of them.|Karena itu, pada 1883 perusahaan kereta di Amerika Serikat dan Kanada membagi benua menjadi zona-zona dan sepakat memakai satu waktu standar di masing-masing zona.
> Not everybody welcomed the change.|Tidak semua orang menyambut perubahan itu.
+ Some newspapers complained that the railroads were trying to replace the sun.|Sebagian koran mengeluh bahwa perusahaan kereta mencoba menggantikan matahari.
+ Nevertheless, most cities soon adjusted their clocks, although the government did not make the zones official until 1918.|Meski begitu, sebagian besar kota segera menyesuaikan jamnya, walaupun pemerintah baru meresmikan zonanya pada 1918.
~ timetable = jadwal
~ track = rel
~ zone = zona
~ adjust = menyesuaikan
? ide | What does the passage mainly explain?
@ 4,6
= Why common time zones were created
- How the first clocks were built
- Why trains often arrived late in the past
- How newspapers became popular in the United States
! Masalahnya jam tiap kota berbeda, penyebab perubahannya kereta, hasilnya zona waktu.
? hubung | Why did local time differences not matter before the railroad?
@ 3
= People traveled slowly.
- Nobody owned a clock.
- All towns used the same time.
- People never left their towns.
! "As long as people traveled on foot or by horse." Perjalanan lambat, jadi selisih menit tidak terasa.
? rinci | What danger did different local times create?
@ 5
= Trains could hit each other.
- Workers could lose their jobs.
- Clocks could stop at noon.
- Stations could become too crowded.
! "Two trains on the same track might even crash." "Crash" sama dengan "hit each other", yaitu bertabrakan.
? kata | The word "adjusted" in the passage is closest in meaning to
@ 9
= changed
- sold
- covered
- repaired
! "Adjusted their clocks" berarti mengubah setelan jamnya supaya cocok.
? simpul | What can be inferred about the time zones between 1883 and 1918?
@ 9
= People used them although no national law required it.
- They were used only by the government and not by the railroads.
- They were changed every year.
- They were rejected by most cities.
! Kebanyakan kota sudah ikut, padahal pemerintah baru meresmikannya tahun 1918.
`]]);

  return { parts, tests };
})();

if (typeof module !== "undefined") module.exports = READING;
