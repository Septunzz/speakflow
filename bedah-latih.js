/* Bedah kalimat dan soal kembar. Setiap pasangan berisi dua soal dan dua
   contoh tambahan tempat pengecohnya benar. Kode sebelum titik dua adalah
   fungsi potongan, tanda * menandai satu rumpang di setiap kalimat. */
const BedahLatih = (() => {
  "use strict";
  const roles = {
    s: ["Subjek utama", "Cari siapa atau apa yang dibicarakan oleh klausa utama. Cocokkan inti frasa ini dengan predikatnya."],
    v: ["Predikat utama", "Bagian ini menyatakan tindakan atau keadaan subjek utama. Jika ada beberapa kata kerja, kata bantu pertama membawa penanda waktu atau modal."],
    o: ["Objek langsung", "Tanyakan apa atau siapa yang dikenai tindakan kata kerja di depannya. Frasa ini melengkapi tindakan tersebut."],
    x: ["Penjelas benda", "Bagian ini membatasi benda yang dimaksud. Baca lagi tanpa penjelas ini untuk menemukan inti subjek dan predikat."],
    by: ["Pelaku dalam bentuk pasif", "Kata by mengenalkan pelaku. Subjek dalam bentuk pasif menerima tindakan pelaku ini."],
    t: ["Keterangan waktu", "Bagian ini menjawab kapan atau berapa lama peristiwa berlangsung."],
    l: ["Keterangan tempat", "Bagian ini menunjukkan lokasi peristiwa atau keadaan dalam kalimat."],
    m: ["Keterangan cara", "Bagian ini menjelaskan bagaimana tindakan dilakukan."],
    a: ["Keterangan frekuensi", "Bagian ini menunjukkan seberapa sering peristiwa terjadi."],
    adv: ["Pengantar keterangan", "Bagian ini memperkenalkan sumber atau sudut pandang bagi pernyataan berikutnya."],
    p: ["Preposisi", "Kata depan ini diikuti frasa benda atau bentuk yang berfungsi sebagai benda. Cari inti frasa sesudahnya."],
    c: ["Penghubung anak kalimat", "Kata penghubung ini memperkenalkan klausa yang bergantung pada klausa utama. Temukan subjek dan predikat masing-masing."],
    ca: ["Penghubung setara", "Dua bagian yang setara dihubungkan di sini. Cocokkan bentuk dan fungsi keduanya."],
    n: ["Frasa benda setelah preposisi", "Frasa ini melengkapi kata depan. Seluruh kelompok bersama kata depan berfungsi sebagai keterangan."],
    sub: ["Subjek anak kalimat", "Cari predikat yang menerangkan subjek ini di dalam klausa tambahan, lalu bedakan dari subjek utama."],
    sv: ["Predikat anak kalimat", "Bentuk ini membawa waktu atau modal untuk subjek di dalam anak kalimat. Cari juga predikat klausa utamanya."],
    po: ["V3 penjelas pasif", "Past participle ini menjelaskan benda yang menerima tindakan. Coba perluas dengan that atau which diikuti bentuk be dan V3."],
    ing: ["V-ing penjelas aktif", "Present participle ini menerangkan benda yang melakukan tindakan. Coba perluas dengan kata relatif dan predikat aktif."],
    ger: ["Gerund", "Bentuk -ing ini menamai kegiatan dan mengisi posisi yang dapat ditempati unsur kata benda."],
    inf: ["Infinitif dengan to", "To mengantar kata kerja dasar. Kelompok ini tidak membawa waktu sendiri."],
    infv: ["Kata kerja dasar setelah to", "To di depannya merupakan bagian dari infinitif. Bentuk dasarnya tidak mengikuti jumlah subjek."],
    adj: ["Kata sifat", "Bagian ini menyatakan sifat. Cari benda atau subjek yang diterangkan."],
    deg: ["Penanda derajat", "Kata ini menguatkan sifat atau keseluruhan frasa benda dan mengantar hasil yang dinyatakan dengan that."],
    np: ["Pelengkap berupa frasa benda", "Frasa ini menerangkan identitas atau jenis subjek sesudah kata penghubung seperti be."],
    result: ["Klausa akibat", "Klausa yang diawali that menyatakan hasil dari tingkat atau sifat yang dijelaskan sebelumnya."],
    rel: ["Subjek relatif", "Kata relatif ini merujuk pada orang sebelumnya dan sekaligus menjadi subjek di dalam klausa penjelas."],
    poss: ["Penanda kepemilikan relatif", "Kata ini menghubungkan orang yang disebut sebelumnya dengan benda miliknya di klausa penjelas."],
    qty: ["Penanda jumlah", "Cek apakah benda sesudahnya dapat dihitung satu per satu dalam konteks ini."],
    ob: ["Inti objek", "Bagian ini menunjukkan hal yang terkena tindakan. Penanda jumlah sebelumnya ikut membentuk frasa objek."],
    first: ["Unsur pertama pasangan", "Bagian ini memperkenalkan pasangan kata sambung dan unsur pertama yang dikoordinasikan."],
    base: ["Kata kerja dasar sejajar", "Kata kerja dasar ini berbagi modal dengan kata kerja sebelumnya dalam daftar yang sama."],
    ask: ["Kata tanya", "Kata ini menggantikan informasi yang ditanyakan. Letak kata bantu bergantung pada pertanyaan langsung atau tidak langsung."],
    inv: ["Kata bantu + subjek + verb", "Kata bantu mendahului subjek saat terjadi inversi. Kata kerja sesudah subjek memakai bentuk dasar jika ada do atau does."],
    norm: ["Subjek + predikat", "Bagian ini mempertahankan urutan biasa. Subjek muncul dahulu, kemudian predikat yang menerangkannya."],
    why: ["Klausa alasan", "Klausa ini menyatakan alasan dan berisi subjek beserta predikatnya sendiri."],
    goal: ["Penanda tujuan", "Penanda ini mengantar kata kerja dasar yang menunjukkan maksud tindakan utama."],
    qual: ["Pelengkap sifat", "Bagian ini menyatakan keadaan subjek sesudah kata kerja penghubung."],
    item: ["Benda yang diterangkan", "Kata benda ini menjadi inti frasa. Kata sifat sebelumnya membatasi atau menjelaskan maknanya."],
    aux: ["Kata bantu", "Kata ini menandai waktu atau modal. Perhatikan bentuk kata kerja sesudahnya."],
    verb: ["Kata kerja setelah modal", "Modal di depannya digabung dengan kata kerja ini untuk membentuk predikat utama."],
    beinv: ["Bentuk be + subjek", "Pertanyaan langsung tentang lokasi menggunakan be sebelum subjek. Bedakan bentuk ini dari klausa tidak langsung."],
    infmark: ["Penanda infinitif", "To di sini mengantar bentuk dasar kata kerja. Keduanya membentuk infinitif."],
    detail: ["Pelengkap kata sifat", "Frasa ini menjelaskan sasaran atau pihak yang berkaitan dengan sifat di depannya. Perhatikan juga preposisinya."],
    pass: ["Bagian pasif setelah have", "Been dan V3 setelah have atau has menunjukkan bahwa subjek menerima tindakan dalam bentuk present perfect."],
    too: ["Penguat jumlah", "Too menandai jumlah yang berlebihan. Pilih much atau many sesuai jenis benda yang diterangkan."],
    article: ["Kata sandang", "Kata ini mengenalkan satu benda. Periksa bunyi awal kata yang langsung mengikutinya."]
  };
  const pairs = [];
  function pair(id, title, cue, a, b, c, d) {
    const tasks = [a,b].map(([marked, why]) => {
      const parts = marked.split("|").map(part => {
        const [tag, text] = part.split(":");
        return { role:tag.replace("*",""), text, gap:tag.startsWith("*") };
      });
      const stem = parts.map(p => p.gap ? "___" + (p.text.match(/[,.?]$/)?.[0] || "") : p.text).join(" ");
      const word = parts.find(p => p.gap).text.replace(/[,.?]$/, "");
      return {word, stem, parts, why};
    });
    const options = [...tasks, ...[c,d].map(([word, stem, why]) => ({word, stem, why}))];
    pairs.push({id,title,cue,tasks,options});
  }

  pair("report", "V3 penjelas atau predikat pasif?",
    "Cari predikat yang sudah membawa waktu. Jika ada revealed, published hanya menerangkan report. Jika predikatnya belum ada, was diperlukan untuk membentuk pasif lampau.",
    ["s:The report|*po:published|by:by the research team|t:last month|v:revealed|o:several unexpected findings.",
      "Intinya The report revealed several unexpected findings. Bentuk published memendekkan that was published. Tim peneliti menerbitkan laporan tersebut."],
    ["s:The report|*v:was published|by:by the research team|t:last month.",
      "Tidak ada revealed di sini. Was membawa bentuk lampau dan cocok dengan report yang tunggal. Published melengkapi predikat pasif."],
    ["publishing","The editor is ___ a collection of essays this week.","Publishing menyatakan tindakan aktif yang sedang berlangsung setelah is. Dalam dua soal tadi, laporan menerima tindakan."],
    ["has published","The university press ___ three collections since June.","Has published membentuk present perfect aktif. Pelaku menjadi subjek dan hasil terbitan menjadi objek. Last month pada kedua soal juga menunjukkan waktu lampau yang sudah selesai."]);

  pair("rain", "Pertentangan dengan frasa atau klausa",
    "Despite dan although sama-sama menandai pertentangan. Perbedaannya terletak pada struktur setelah penghubung. Periksa apakah ada subjek dan predikat lengkap.",
    ["*p:Despite|n:the heavy rain,|s:the final match|v:continued|l:on the outdoor court.",
      "The heavy rain adalah frasa benda dengan inti rain. Heavy hanya memberi sifat. Preposisi despite langsung menerima frasa ini."],
    ["*c:Although|sub:it|sv:rained|m:heavily,|s:the final match|v:continued|l:on the outdoor court.",
      "It menjadi subjek dan rained menjadi predikat lampau. Although memperkenalkan klausa lengkap itu. Continued tetap predikat utama."],
    ["However","The court was wet. ___, the players agreed to continue.","However sebagai penghubung antarkalimat dapat diikuti koma pada awal pernyataan baru. Pada kedua soal tidak ada koma di posisi itu."],
    ["Instead","The players did not go home. ___, they waited in the clubhouse.","Instead menunjukkan tindakan pengganti dan diikuti koma di contoh ini. Kedua soal memerlukan pengantar pertentangan sebelum frasa atau klausa."]);

  pair("measure", "Gerund atau infinitif setelah kata kerja",
    "Kata kerja pertama menentukan bentuk pelengkapnya. Hafalkan pasangan avoid doing dan agree to do bersama satu contoh bermakna.",
    ["s:The research assistants|v:avoided|*ger:measuring|o:the temperature of the samples|t:during the power outage.",
      "Avoided sudah menjadi predikat lampau. Tindakan yang dihindari dinyatakan dengan gerund measuring. Bentuk ini tetap dapat menerima objek the temperature."],
    ["s:The research assistants|v:agreed|*inf:to measure|o:the temperature of the samples|t:every morning.",
      "Agreed menyatakan persetujuan untuk melakukan tindakan berikutnya. Gunakan to ditambah measure. Penanda waktu lampau berada pada agreed."],
    ["measure","The research assistants must ___ the temperature twice.","Measure dalam bentuk dasar cocok setelah modal must. Avoided dan agreed tidak berfungsi sebagai modal."],
    ["measured","Yesterday the research assistants ___ the temperature twice.","Measured dapat berfungsi sebagai predikat lampau mandiri. Dua soal tadi sudah memiliki predikat dan masih memerlukan pelengkap tindakan."]);

  pair("birds", "V-ing penjelas dan present continuous",
    "Bedakan burung yang sedang bersarang dari pernyataan bahwa burung itu sedang bersarang. Cari bentuk be yang membawa waktu dalam klausa utama.",
    ["s:The birds|*ing:nesting|l:near the northern edge of the lake|v:feed|o:their young|t:at dawn.",
      "Predikat utamanya feed. Burung melakukan kegiatan bersarang sehingga nesting menerangkan birds secara aktif. Bentuk lengkapnya that are nesting."],
    ["t:At present,|s:the birds|*v:are nesting|l:near the northern edge of the lake.",
      "At present menunjukkan kegiatan yang berlangsung sekarang. Birds jamak memerlukan are. Bentuk nesting saja tidak membuat predikat lengkap di sini."],
    ["is nesting","A single bird ___ near the northern edge of the lake.","Is nesting menuntut subjek tunggal. The birds pada dua soal tadi jamak."],
    ["nests","Each bird ___ at the same site every spring.","Nests menyatakan kebiasaan dengan subjek tunggal orang ketiga. Pada soal pertama predikatnya sudah ada, sedangkan subjek kedua jamak."]);

  pair("lists", "Menemukan inti subjek",
    "Lewati frasa dengan of ketika mencari inti subjek. Kata benda yang paling dekat dengan rumpang belum tentu menentukan bentuk verb.",
    ["s:The list|x:of required laboratory supplies|*v:contains|o:several items|x:that are difficult to obtain.",
      "List menjadi inti subjek tunggal. Supplies ada di dalam frasa penjelas. Dalam simple present, bentuk orang ketiga tunggal adalah contains."],
    ["s:The lists|x:of required laboratory supplies|*v:contain|o:several items|x:that are difficult to obtain.",
      "Lists sekarang jamak sehingga dipakai contain. Klausa that are difficult to obtain hanya menerangkan items dan tidak menyediakan predikat utama."],
    ["containing","The list ___ several imported goods was updated yesterday.","Containing menjelaskan list, sedangkan was updated menjadi predikat utama. Dua soal tadi belum memiliki predikat utama."],
    ["to contain","Each list is expected ___ at least ten items.","To contain melengkapi is expected. Tanpa predikat seperti is expected, infinitif saja tidak dapat menerangkan kapan sesuatu terjadi."]);

  pair("dig", "Keterangan waktu sebelum frasa atau klausa",
    "Dua pembuka waktu ini berbeda pasangannya. During menerima frasa benda. While dapat mengantar klausa lengkap yang berlangsung pada saat bersamaan.",
    ["*p:During|n:the excavation of the site,|s:the field team|v:found|o:a large collection of pottery.",
      "Excavation adalah kata benda yang diterangkan oleh of the site. Tidak ada predikat sampai found. Gunakan during untuk menjadikan frasa itu keterangan waktu."],
    ["*c:While|sub:the team|sv:was excavating|o:the site,|s:the researchers|v:found|o:a large collection of pottery.",
      "The team was excavating the site sudah memuat subjek dan predikat. While menghubungkan kegiatan yang sedang berlangsung dengan peristiwa penemuan."],
    ["Meanwhile","Some workers recorded the dates. ___, others cleaned the fragments.","Meanwhile menghubungkan pernyataan terpisah. Perhatikan koma persis setelah meanwhile pada contoh ini."],
    ["By the end","___ of the excavation, the team had filled six notebooks.","By the end memerlukan of untuk mengenalkan kegiatan yang dimaksud. Tidak ada of langsung sesudah rumpang di kedua soal tadi."]);

  pair("sensor", "Kesejajaran dalam deret tindakan",
    "Cari unsur yang mengatur seluruh daftar. Modal can menaungi kata kerja dasar, sedangkan preposisi of menaungi gerund.",
    ["s:The instruments|v:can detect, record,|ca:and|*base:transmit|o:signals from underwater sensors|t:every few seconds.",
      "Can berlaku juga untuk record dan transmit. Semua kata kerja dalam deret berbagi modal yang sama dan tidak memerlukan akhiran tambahan."],
    ["s:The instruments|v:are capable|p:of|ger:detecting, recording,|ca:and|*ger:transmitting|o:signals from underwater sensors.",
      "Sesudah of, ketiga kegiatan berfungsi sebagai gerund. Transmitting mengikuti bentuk detecting dan recording. Huruf t terakhir pada transmit digandakan."],
    ["transmits","A single instrument ___ data to a remote station every minute.","Transmits adalah bentuk tunggal simple present. Bentuk ini tidak mengikuti can atau preposisi of."],
    ["transmitted","The data were ___ to a remote station before sunrise.","Transmitted melengkapi bentuk pasif were transmitted. Di kedua soal, alat justru melakukan tindakan dalam daftar aktif."]);

  pair("rarely", "Inversi sesudah keterangan negatif",
    "Saat rarely mengawali klausa, letakkan kata bantu sebelum subjek. Keterangan tentang sumber informasi tidak menuntut pembalikan ini.",
    ["a:Rarely|*inv:do the students consult|o:the printed dictionary|t:during independent study.",
      "Rarely di depan memicu inversi. Untuk simple present dengan students yang jamak, gunakan do, diikuti subjek dan bentuk dasar consult."],
    ["adv:According to their teacher,|*norm:the students consult|o:the printed dictionary|t:during independent study.",
      "According to their teacher hanya menunjukkan sumber informasi. Gunakan urutan pernyataan biasa. Students jamak cocok dengan consult."],
    ["the students to consult","Their teacher asked ___ the printed dictionary.","To consult cocok sesudah pola asked someone to do something. Infinitif ini tidak menyediakan predikat untuk kalimat yang berdiri sendiri."],
    ["the students consulting","The librarian noticed ___ the printed dictionary.","Noticed dapat diikuti objek the students serta kegiatan consulting. Kedua soal memerlukan predikat yang sudah membawa waktu."]);


  pair("salt", "So dan such sebelum klausa akibat",
    "Tentukan apa yang dikuatkan. So mendahului kata sifat dalam pola ini. Such mendahului frasa benda yang memuat kata sifat dan inti benda.",
    ["s:The vibration|v:was|*deg:so|adj:intense|result:that several glass panels cracked.",
      "Intense langsung diikuti that. Karena intense hanya kata sifat, gunakan so intense that untuk menyatakan besarnya getaran dan akibatnya."],
    ["s:It|v:was|*deg:such|np:an intense vibration|result:that several glass panels cracked.",
      "Setelah rumpang terdapat frasa benda an intense vibration. Gunakan such di depan artikel an. That membuka klausa akibat."],
    ["enough","The team had ___ time to examine the damage.","Enough sebelum time menyatakan jumlah yang cukup. Jika menerangkan kata sifat, letaknya sesudah sifat itu, misalnya intense enough."],
    ["many","The team replaced ___ damaged panels.","Many memerlukan benda jamak yang dapat dihitung. Tidak ada benda jamak yang langsung diterangkan oleh pilihan ini pada kedua soal."]);

  pair("painter", "Subjek relatif atau kepemilikan",
    "Periksa unsur pertama sesudah rumpang. Kata kerja yang belum memiliki subjek membutuhkan who. Kepemilikan benda di dalam klausa relatif memerlukan whose.",
    ["s:The painter|*rel:who|sv:designed|o:the central mural|v:received|o:a national award|t:last year.",
      "Designed belum mempunyai subjek dalam klausa relatif. Who merujuk pada the painter dan berperan sebagai pelaku designed. Predikat utamanya received."],
    ["s:The painter|*poss:whose|sub:work|sv:inspired|o:the central mural|v:received|o:a national award|t:last year.",
      "Work adalah kata benda yang menjadi subjek inspired. Whose menghubungkan karya itu dengan pemiliknya. Maknanya setara dengan the painter’s work."],
    ["whom","The artist ___ the committee selected accepted the award.","Whom berperan sebagai objek selected. Pada dua soal tadi, designed dan inspired sudah memiliki objek the central mural."],
    ["where","The studio ___ the painter worked has closed.","Where menghubungkan keterangan tempat dengan studio. Kedua soal tadi menerangkan orang yang melakukan atau memiliki sesuatu."]);

  pair("traffic", "Jumlah yang dapat dan tidak dapat dihitung",
    "Periksa inti objek setelah too. Vehicles menunjuk kendaraan satu per satu. Traffic menyatakan arus lalu lintas sebagai keseluruhan.",
    ["s:The narrow bridge|v:carries|too:too|*qty:many|ob:vehicles|t:during the morning rush hour.",
      "Vehicles menyatakan kendaraan yang bisa dihitung satu per satu. Many setelah too melengkapi frasa too many vehicles dan menunjukkan jumlah berlebihan."],
    ["s:The narrow bridge|v:carries|too:too|*qty:much|ob:traffic|t:during the morning rush hour.",
      "Traffic di sini dipakai sebagai kata benda yang tidak dihitung per unit. Too much traffic menyatakan jumlah lalu lintas yang berlebihan."],
    ["every","The inspector checked ___ vehicle before the crossing.","Every diikuti kata benda tunggal yang bisa dihitung. Every vehicle tepat, sedangkan every vehicles tidak tepat."],
    ["several","The inspector checked ___ vehicles before the crossing.","Several berarti beberapa dan langsung menerangkan kata benda jamak. Bentuk too several tidak menyatakan jumlah berlebihan."]);

  pair("both", "Konjungsi berpasangan",
    "Kenali hubungan makna sebelum memilih pasangan. Both mencakup keduanya. Either membuka alternatif. Unsur yang dikoordinasikan harus setara.",
    ["s:The new detector|v:can measure|first:both temperature|*ca:and|o:humidity|l:inside the chamber.",
      "Both temperature and humidity mencakup dua besaran sekaligus. Kedua kata benda itu berbagi predikat can measure."],
    ["s:The new detector|v:can measure|first:either temperature|*ca:or|o:humidity|l:inside the chamber.",
      "Either menandai pilihan antara dua besaran. Or menghubungkan humidity dengan temperature sehingga keduanya menjadi alternatif yang sejajar."],
    ["nor","The faulty detector measures neither temperature ___ humidity.","Nor melengkapi neither untuk menyangkal kedua alternatif. Both dan either tidak membuka pasangan ini."],
    ["but","The old detector measures not temperature ___ humidity.","Not X but Y menyangkal X lalu menegaskan Y. Awal pasangan pada dua soal adalah both dan either."]);

  pair("forward", "Dua fungsi to",
    "Uji to dengan mengganti kegiatan sesudahnya menjadi benda. Look forward to the trip tetap masuk akal. Dalam plan to do, to justru mengantar kata kerja dasar.",
    ["s:The students|v:look forward|p:to|*ger:collecting|o:samples of volcanic rock|t:next spring.",
      "To adalah preposisi dalam look forward to. Kegiatan setelahnya berbentuk gerund collecting. Collecting tetap dapat menerima objek samples."],
    ["s:The students|v:plan|infmark:to|*infv:collect|o:samples of volcanic rock|t:next spring.",
      "Plan diikuti infinitif to collect. Bentuk dasar collect tidak membawa waktu atau akhiran jumlah karena plan sudah menjadi predikat utama."],
    ["collects","Every student ___ one sample during the field trip.","Collects cocok sebagai predikat tunggal untuk every student. Setelah dua jenis to tadi tidak ada penanda orang ketiga tunggal."],
    ["collected","The samples were ___ before the eruption.","Collected dapat melengkapi were dalam pasif. To pada kedua soal tidak diikuti bentuk V3 ini secara langsung."]);

  pair("accurate", "Kata sifat atau adverb",
    "Tentukan kata yang perlu diterangkan. Sifat suatu hasil diterangkan oleh adjective, sedangkan cara suatu tindakan berlangsung diterangkan oleh adverb.",
    ["s:The device|v:produced|article:an|*adj:accurate|item:estimate of the distance|t:within a few seconds.",
      "Estimate adalah kata benda tunggal sesudah an. Accurate menerangkan mutu perkiraan itu dan muncul tepat sebelum estimate."],
    ["s:The device|*m:accurately|v:estimated|o:the distance between the two stations|t:within a few seconds.",
      "Estimated di sini adalah predikat lampau. Accurately menjelaskan seberapa tepat alat itu melakukan perkiraan."],
    ["accuracy","The ___ of the estimate surprised the researchers.","Accuracy adalah kata benda yang dapat menjadi inti subjek. Pada soal pertama inti bendanya sudah ada dan pada soal kedua kata yang dicari menerangkan tindakan."],
    ["inaccuracy","The researchers traced the ___ of the reading to a loose wire.","Inaccuracy juga kata benda dan menyatakan ketidaktepatan. Kedua posisi yang diuji memerlukan penerang benda atau tindakan."]);

  pair("where", "Pertanyaan langsung dan tidak langsung",
    "Perhatikan bentuk keseluruhan. Pertanyaan langsung dengan be dapat mendahulukan is. Di dalam pertanyaan tak langsung, subjek mendahului is.",
    ["ask:Where|*beinv:is the nearest weather station|l:on this map?",
      "Where menanyakan lokasi secara langsung. Bentuk is berada sebelum the nearest weather station. Is di sini adalah kata kerja utama sehingga tidak memakai do."],
    ["s:The guide|v:explained|ask:where|*norm:the nearest weather station is|l:on this map.",
      "Inti pernyataannya The guide explained. Pertanyaan tentang lokasi menjadi pelengkap explained. Sesudah where gunakan urutan the nearest weather station is."],
    ["the nearest weather station","Please locate ___ on this map.","Frasa ini cukup sebagai objek locate. Kedua pertanyaan lokasi memerlukan kata kerja yang menunjukkan hubungan dengan tempat."],
    ["at the nearest weather station","They left the equipment ___ before dawn.","At memperkenalkan lokasi sesudah kata kerja left. Frasa ini tidak menyediakan predikat untuk pertanyaan langsung atau tidak langsung."]);

  pair("each", "Each dan all dalam present perfect",
    "Kenali inti subjek sebelum of. Each memandang anggota satu per satu. All dengan benda jamak merujuk pada kelompoknya.",
    ["s:Each|x:of the proposed designs|*aux:has|pass:been tested|l:under laboratory conditions|t:since April.",
      "Each menjadi inti tunggal. Gunakan has been tested untuk pasif present perfect. Designs hanya merupakan bagian dari of the proposed designs."],
    ["s:All|x:of the proposed designs|*aux:have|pass:been tested|l:under laboratory conditions|t:since April.",
      "All mengacu pada beberapa designs. Bentuk untuk subjek jamak adalah have been tested. Been dan tested tetap sama."],
    ["is","Each design ___ tested before production.","Is tested menyatakan pasif simple present. Is tidak langsung diikuti been seperti yang tercetak sesudah kedua rumpang."],
    ["are","All designs ___ tested before production.","Are cocok dengan subjek jamak dalam pasif simple present. Are been tested bukan rangkaian kata bantu baku."]);

  pair("interest", "Yang merasakan dan yang menarik perhatian",
    "Periksa kata benda yang diterangkan langsung oleh bentuk yang dicari. Orang bisa merasa tertarik pada sesuatu. Benda atau gagasan dapat membuat orang tertarik.",
    ["s:The new volunteers|v:were|*qual:interested|detail:in the history of the ancient settlement.",
      "Relawan merasakan ketertarikan. Interested membentuk pasangan interested in untuk menyebut hal yang menarik minat mereka."],
    ["s:The history of the ancient settlement|v:was|*qual:interesting|detail:to the new volunteers.",
      "Riwayat permukiman itu memicu ketertarikan. Interesting menggambarkan hal yang menyenangkan untuk dipelajari, lalu to menunjukkan siapa yang mengalaminya."],
    ["interest","The discovery renewed public ___ in the settlement.","Interest adalah kata benda yang menjelaskan minat. Pada dua soal ini setelah be dibutuhkan sifat yang menggambarkan subjek."],
    ["interests","The museum serves people with many different ___.","Interests sebagai benda jamak menyatakan beragam minat. Bentuk ini tidak berfungsi sebagai sifat sesudah were atau was."]);

  pair("river", "Rise dan raise",
    "Keduanya bisa berkaitan dengan kenaikan. Rise menunjukkan subjek yang naik sendiri. Raise memerlukan objek yang dibuat naik.",
    ["s:The water level|*v:rises|m:gradually|t:after several days of heavy rain.",
      "Water level adalah hal yang naik. Gradually menerangkan cara dan tidak menjadi objek. Untuk level yang tunggal, gunakan rises."],
    ["s:A sudden inflow of water|*v:raises|o:the pressure on the floodgates|t:within minutes.",
      "A sudden inflow menyebabkan kenaikan pada objek the pressure. Bentuk simple present ketiga tunggalnya adalah raises."],
    ["rise","Water levels ___ rapidly after a storm.","Rise dapat menjadi predikat untuk subjek jamak water levels. Kedua subjek pada soal utama tunggal."],
    ["raise","Workers ___ the floodgates every morning.","Raise membutuhkan objek dan cocok dengan workers yang jamak. Kedua soal memakai subjek tunggal tanpa modal."]);

  pair("storage", "Aktif dan pasif setelah modal",
    "Tentukan siapa yang menyimpan dan apa yang disimpan. Modal can diikuti bentuk dasar. Dalam pasif, bentuk dasar itu adalah be dan diikuti V3.",
    ["s:The local laboratory|aux:can|*verb:store|o:several thousand tissue samples|l:in a single freezer.",
      "Laboratorium berperan sebagai tempat yang melakukan penyimpanan. Store menerima objek several thousand tissue samples. Sesudah can gunakan bentuk dasar."],
    ["s:Several thousand tissue samples|aux:can|*verb:be stored|l:in a single freezer|l:at the local laboratory.",
      "Sampel menjadi benda yang disimpan. Be menandai pasif setelah modal can, dan stored merupakan V3 dari store."],
    ["stores","The laboratory ___ samples from many hospitals.","Stores tepat dalam simple present untuk subjek tunggal. Setelah modal, bentuk dasar tidak memakai akhiran -s."],
    ["stored","The laboratory ___ all the samples yesterday.","Stored dapat menjadi bentuk lampau tanpa modal. Sesudah can perlu bentuk dasar aktif atau be diikuti V3 untuk pasif."]);

  pair("purpose", "Dua pola menyatakan tujuan",
    "Sesudah in order to langsung gunakan kata kerja dasar. Sesudah so that, sebutkan siapa yang dituju dan apa yang dapat dilakukan.",
    ["s:The museum|v:extended|o:its opening hours|*goal:in order to|infv:accommodate|o:visitors from nearby towns.",
      "Pelaku extend dan accommodate sama, yaitu museum. In order to mengantar bentuk dasar accommodate untuk menjelaskan tujuan."],
    ["s:The museum|v:extended|o:its opening hours|*c:so that|sub:more visitors|sv:could attend|o:the evening lectures.",
      "More visitors merupakan subjek baru dengan predikat could attend. So that menghubungkan seluruh klausa tujuan itu ke tindakan utama."],
    ["in order for","The doors opened early ___ visitors to enter safely.","In order for diikuti pelaku lalu to dan kata kerja dasar. Tidak ada susunan itu setelah rumpang pada soal."],
    ["because of","The museum closed early ___ a power failure.","Because of mengantar frasa benda penyebab. Soal pertama diikuti kata kerja dasar, sedangkan yang kedua diikuti klausa lengkap."]);


  // Saat pilihan yang cocok untuk kalimat pasangan dipakai di sini,
  // jelaskan kesalahan pada kalimat yang sedang dijawab.
  const crossed = {
    report: [
      "Was published dan revealed sama-sama membentuk predikat yang membawa waktu. Tidak ada penghubung atau kata relatif untuk menampung keduanya.",
      "Published saja dapat terbaca sebagai penjelas pasif, tetapi setelah last month tidak ada lagi predikat utama. Laporan juga tidak menerbitkan dirinya sendiri."],
    rain: [
      "Although masih memerlukan klausa dalam pola ini. Heavy rain hanya menyebut hujan lebat dan belum menyatakan apa yang terjadi.",
      "Despite tidak langsung mengantar klausa it rained heavily. Untuk mempertahankan despite kamu bisa memakai despite the fact that it rained heavily."],
    measure: [
      "Avoided tidak menerima infinitif to measure sebagai objek kegiatan yang dihindari. Coba ganti kegiatan itu dengan satu benda, misalnya avoided the task.",
      "Agreed measuring tidak menyatakan persetujuan untuk melakukan sesuatu. Pola dengan gerund memerlukan penghubung tambahan, misalnya agreed on measuring."],
    birds: [
      "Are nesting sudah menjadi predikat lengkap untuk birds. Akibatnya feed tidak memiliki penghubung ke predikat pertama.",
      "Nesting tidak menunjukkan kapan tindakan berlangsung dengan sendirinya. Tidak ada kata kerja lain setelah bagian tempat."],
    lists: [
      "Contain mengikuti supplies yang dekat dengan rumpang, padahal yang memiliki isi adalah satu daftar, the list.",
      "Contains memerlukan subjek orang ketiga tunggal. Lists adalah inti subjek jamak walaupun frasa penjelasnya panjang."],
    dig: [
      "While the excavation of the site belum menyatakan tindakan. Excavation di sini adalah kegiatan yang dinamai dengan kata benda.",
      "During tidak dapat mengantar the team was excavating secara langsung. Seluruh bagian itu sudah berupa klausa."],
    sensor: [
      "Transmitting memutus urutan tiga kata kerja dasar yang berbagi can. Bandingkan can detect dengan can transmitting yang tidak lengkap.",
      "Transmit tidak dapat langsung mengikuti preposisi of. Kembalikan of sebelum setiap kegiatan untuk menguji bentuknya."],
    rarely: [
      "The students consult adalah urutan biasa. Rarely di awal pernyataan ini sudah memindahkan unsur negatif ke depan sehingga kata bantu juga perlu maju.",
      "Do the students consult akan mengubah pernyataan menjadi pertanyaan. According to their teacher hanya memberi sumber informasi."],
    salt: [
      "Such intense memerlukan inti kata benda sesudah intense dalam pola ini. Di sini kata berikutnya langsung that.",
      "So an intense vibration menempatkan artikel sebelum sifat. Jika memakai so, susunannya perlu diubah menjadi so intense a vibration."],
    painter: [
      "Whose menandai kepemilikan dan memerlukan benda yang dimiliki. Di sini designed adalah tindakan pelukis.",
      "Who work tidak cocok dengan the painter yang tunggal. Work di sini merupakan benda yang menjadi subjek inspired dan perlu dihubungkan ke pemiliknya."],
    traffic: [
      "Much menganggap kendaraan sebagai jumlah yang tidak dihitung satu per satu. Vehicles sudah menunjukkan unit jamak.",
      "Many harus diikuti unit yang bisa dihitung. Traffic menyebut arus kendaraan secara keseluruhan."],
    both: [
      "Or memberi alternatif, sedangkan both sudah menegaskan bahwa dua besaran itu sama-sama termasuk.",
      "And menggabungkan dua besaran sekaligus. Either meminta alternatif kedua sehingga penghubungnya perlu menyatakan pilihan."],
    forward: [
      "Collect memperlakukan to sebagai penanda infinitif. Padahal to merupakan bagian pola look forward to yang menerima kegiatan sebagai gerund.",
      "Collecting memperlakukan to sesudah plan sebagai preposisi. Padahal plan sedang memperkenalkan tindakan yang akan dilakukan melalui infinitif."],
    accurate: [
      "Accurately menerangkan tindakan, tetapi posisi sesudah an dan sebelum estimate memerlukan sifat dari benda yang disebut.",
      "Accurate menerangkan benda. Yang ingin dijelaskan di posisi ini adalah cara alat melakukan tindakan estimated."],
    where: [
      "The nearest weather station is mempertahankan urutan pernyataan padahal where langsung membuka pertanyaan mandiri.",
      "Is the nearest weather station memakai inversi pertanyaan langsung. Di sini where mengawali klausa di dalam pernyataan The guide explained."],
    each: [
      "Have akan mengikuti designs yang jamak di dalam frasa of. Pada klausa utama, each menyoroti satu rancangan pada satu waktu.",
      "Has memerlukan subjek tunggal. All of the proposed designs mencakup seluruh rancangan yang berjumlah lebih dari satu."],
    interest: [
      "Interesting menjadikan relawan pihak yang menarik perhatian. Pasangan in the history menunjukkan bidang yang diminati relawan.",
      "Interested menjadikan sejarah pihak yang memiliki minat. Frasa to the new volunteers justru menyebut orang yang tertarik pada sejarah itu."],
    river: [
      "Raises membutuhkan benda yang dinaikkan. Gradually menerangkan cara air naik dan tidak bisa mengisi objek itu.",
      "Rises tidak menerima objek langsung. The pressure justru adalah besaran yang dinaikkan oleh aliran air."],
    storage: [
      "Be stored menjadikan laboratorium benda yang disimpan dan menyisakan sampel tanpa fungsi objek yang tepat.",
      "Store memberi makna sampel melakukan penyimpanan. Yang dimaksud justru sampel tersebut dapat disimpan."],
    purpose: [
      "So that perlu diikuti klausa tujuan. Accommodate langsung muncul tanpa subjek sendiri.",
      "In order to perlu diikuti kata kerja dasar. More visitors adalah subjek baru dan sudah memiliki predikat could attend."]
  };
  const valid = x => Number.isInteger(x) && x >= 0 && x < 4;
  function get(l,p) {
    const r = l.bedahLatih?.[p.id];
    if (!r || !Array.isArray(r.picks) || !r.picks.every(valid) || r.picks.length > 2 ||
        !Array.isArray(r.parts) || r.parts.length !== 2 ||
        !r.parts.every((a,i) => Array.isArray(a) && a.length <= p.tasks[i].parts.length &&
          a.every(k => k === null || Object.hasOwn(roles,k))) ||
        !Array.isArray(r.fixes) || !r.fixes.every(valid) || !Number.isInteger(r.step) ||
        r.step < 0 || r.step > 6 || r.picks.length < Math.min(2,r.step)) return null;
    return r;
  }
  function status(l) {
    const records = pairs.map(p=>get(l,p)).filter(Boolean);
    return {done:records.filter(r=>r.done || r.prior).length, total:pairs.length, active:records.some(r=>!r.done)};
  }
  function next(l) {
    const active=pairs.filter(p=>get(l,p) && !get(l,p).done).sort((a,b)=>get(l,b).at-get(l,a).at);
    return active[0] || pairs.find(p=>!get(l,p)) || null;
  }
  function repairList(r) {
    const bad = [...new Set(r.picks.filter((choice,i)=>choice!==i))];
    return bad.length ? bad : [2 + ((r.seed || 0) % 2)];
  }
  // Urutan tetap dalam satu percobaan, termasuk setelah memuat ulang.
  function order(list,seed) {
    const out = [...list];
    let state=seed>>>0;
    for (let i=out.length-1;i>0;i--) {
      state=(Math.imul(state,1664525)+1013904223)>>>0;
      const j=Math.floor(state/4294967296*(i+1));
      [out[i],out[j]]=[out[j],out[i]];
    }
    return out;
  }
  const full = x => x.stem.replace("___",x.word);
  const tally = (p,r) => ({
    picked:r.picks.filter((v,i)=>v===i).length,
    fixed:repairList(r).filter((v,i)=>r.fixes[i]===v).length,
    labeled:p.tasks.reduce((s,q,t)=>s+q.parts.filter((part,i)=>part.role===r.parts[t][i]).length,0)
  });

  function open({kit,learn,save}) {
    const {el,esc}=kit;
    const l=learn();
    if (!l.bedahLatih || typeof l.bedahLatih!=="object" || Array.isArray(l.bedahLatih)) l.bedahLatih={};
    const session=kit.begin({mode:"toefl",free:true,total:6});
    let p,r;
    function persist() {
      if (!kit.is(session)) return;
      r.at=Math.max(Date.now(),(Number.isSafeInteger(r.at)?r.at:0)+1);
      learn().bedahLatih[p.id]=r;
      save();
    }
    function start(task,replay=false) {
      if (!task) return archive();
      p=task;
      r=get(learn(),p);
      if (!r || replay) {
        const prior=r?.prior || (r?.done?tally(p,r):null);
        r={at:0,seed:Math.floor(Math.random()*0x7fffffff),step:0,picks:[],fixes:[],parts:[[],[]],done:false,prior};
        persist();
      }
      render();
    }
    const en=t=>'<span lang="en">'+esc(t)+'</span>';
    const letter=i=>"ABCD"[i];
    const choiceOrder = i => order([0,1,2,3],r.seed+17137*i);
    const heading=(title,hint)=>{
      const page=el("section","bl");
      const caption=(r.prior?"Latihan ulang":"Pasangan "+(pairs.indexOf(p)+1)+" dari "+pairs.length);
      page.append(el("p","bl-kicker",caption+" · "+(r.step<2?"Soal kembar":esc(p.title))),el("h2","pl-title",esc(title)));
      if (hint) page.append(el("p","pl-note",esc(hint)));
      page.addEventListener("keydown",e=>{
        if(e.key==="Enter" && e.target.closest("button")) {
          e.stopPropagation();
          if(e.repeat) e.preventDefault();
        }
      });
      return page;
    };
    function show(page,buttons,options) {
      kit.stage(page);
      kit.progress(r.step,6,"Tahap "+Math.min(6,r.step+1)+" dari 6");
      kit.state(buttons?"ask":"done",buttons?{letters:true,key:n=>buttons[n]?.click()}:null);
      kit.foot(options);
    }
    function advance() {
      r.step++;
      if (r.step===6) r.done=true;
      persist();
      render();
    }
    function buttons(values,run,english=true) {
      const group=el("div","pl-opts bl-choices");
      const list=values.map((value,i)=>{
        const b=el("button","pl-opt",'<kbd>'+letter(i)+'</kbd>'+(english?en(value):esc(value)));
        b.type="button";
        b.addEventListener("click",()=>run(i));
        group.append(b);
        return b;
      });
      return {group,list};
    }
    function ask(i) {
      const page=heading("Lengkapi kalimat "+(i+1),"Kedua jawaban baru dibahas setelah soal kedua. Pilih dengan klik atau tombol A sampai D.");
      const q=p.tasks[i], seq=choiceOrder(i);
      const stem=el("p","bl-sentence",esc(q.stem).replace("___",'<span class="pl-gap" aria-label="bagian kosong"></span>'));
      stem.lang="en";
      function mark() {
        list.forEach((b,j)=>{
          const chosen=seq[j]===r.picks[i];
          b.classList.toggle("on",chosen);
          b.setAttribute("aria-pressed",String(chosen));
        });
        kit.ready(valid(r.picks[i]));
      }
      const {group,list}=buttons(seq.map(k=>p.options[k].word),j=>{
        r.picks[i]=seq[j];
        mark(); persist();
      });
      page.append(stem,group);
      show(page,list,{msg:"Jawaban tersimpan otomatis.",label:i?"Bandingkan":"Kunci dan lanjut",act:advance});
      mark();
    }
    const filled=x=>en(x.stem).replace("___","<b>"+esc(x.word)+"</b>");
    function compare() {
      const ok=tally(p,r).picked;
      const page=heading("Apa yang berubah?",p.cue);
      p.tasks.forEach((q,i)=>{
        const a=r.picks[i], good=a===i, shown=choiceOrder(i);
        const name=k=>letter(shown.indexOf(k))+". "+en(p.options[k].word);
        const box=el("div","bl-answer");
        box.append(el("p",good?"bl-yes":"bl-no","<b>Soal "+(i+1)+" · "+(good?"Benar":"Belum tepat")+"</b> &nbsp; "+name(a)));
        if(!good) {
          const why = a < 2 ? crossed[p.id][i] : p.options[a].why;
          box.append(el("p","",esc(why)),el("p","bl-yes","<b>Kunci</b> &nbsp; "+name(i)));
        }
        box.append(el("p","bl-example",filled(q)),el("p","",esc(q.why)));
        page.append(box);
      });
      const more=el("details","bl-more","<summary>Contoh untuk dua pengecoh lain</summary>");
      p.options.slice(2).forEach(x=>more.append(el("p","bl-example",filled(x)),el("p","",esc(x.why))));
      page.append(more);
      show(page,null,{msg:ok+" dari 2 jawaban tepat.",label:ok===2?"Coba variasi":"Perbaiki pilihan",act:advance});
    }
    function repair(index) {
      const queue=repairList(r);
      const n=index ?? Math.min(r.fixes.length,queue.length-1), need=queue[n];
      const target=p.options[need];
      const frames=order(need<2?[0,1]:[0,1,need],r.seed+701*n);
      const checked=valid(r.fixes[n]);
      const page=heading("Kapan pilihan ini benar?",r.picks.includes(need)?
        "Gunakan pilihanmu di kalimat yang sesuai. Pertahankan bentuk katanya.":
        "Kedua jawabanmu tepat. Sekarang gunakan salah satu pengecoh di kalimat yang sesuai.");
      page.append(el("p","bl-word",en(target.word)));
      const {group,list}=buttons(frames.map(k=>p.options[k].stem),j=>{
        if(checked) return;
        r.fixes[n]=frames[j];
        persist();
        repair(n);
      });
      page.append(group);
      if(!checked) return show(page,list,{enabled:false,label:"Pilih kalimat",msg:"Latihan "+(n+1)+" dari "+queue.length,act:()=>{}});
      const good=r.fixes[n]===need;
      list.forEach((b,j)=>{
        b.disabled=true;
        b.classList.toggle("right",frames[j]===need);
        b.classList.toggle("bad",!good&&frames[j]===r.fixes[n]);
      });
      page.append(el("p","bl-example",filled(target)),el("p","",esc(target.why)));
      if(!good) page.append(el("p","pl-note","Kalimat yang kamu pilih memerlukan "+en(p.options[r.fixes[n]].word)+"."));
      const last=n+1===queue.length;
      show(page,null,{tone:good?"ok":"no",msg:good?"Tepat.":"Perhatikan bentuk sesudah rumpang.",label:last?"Bedah kalimat":"Perbaiki pilihan kedua",act:last?advance:()=>repair(n+1)});
    }


    function label(t,position) {
      const q=p.tasks[t], picks=r.parts[t];
      const unanswered=()=>q.parts.findIndex((_,i)=>!picks[i]);
      const pending=unanswered();
      const i=position ?? (pending<0 ? q.parts.length-1 : pending);
      const part=q.parts[i], selected=picks[i];
      const page=heading("Bedah kalimat "+(t+1),"Tentukan fungsi potongan yang disorot. Pilih potongan lain untuk meninjau atau mengerjakannya lebih dulu.");
      const parts=el("div","bl-parts");
      q.parts.forEach((piece,j)=>{
        const chosen=picks[j], right=chosen===piece.role;
        const node=el("button","bl-piece"+(chosen?(right?" bl-correct":" bl-corrected"):""),
          en(piece.text)+'<small>'+(chosen?(right?"Tepat · ":"Koreksi · ")+esc(roles[piece.role][0]):"Belum dijawab")+'</small>');
        node.type="button";
        node.setAttribute("aria-pressed",String(j===i));
        node.addEventListener("click",()=>label(t,j));
        parts.append(node);
      });
      page.append(parts);
      const msg=picks.filter(Boolean).length+" dari "+q.parts.length+" potongan";
      if (!selected) {
        const keys=t*97+i*2311+r.seed;
        const rolesHere=[...new Set(q.parts.map(x=>x.role))];
        const alternatives=[...order(rolesHere,keys),...order(Object.keys(roles).filter(k=>!rolesHere.includes(k)),keys)].filter(k=>k!==part.role);
        const seq=order([part.role,...alternatives.slice(0,3)],keys+5111);
        page.append(el("p","bl-label","Fungsi "+en(part.text)+" dalam kalimat ini"));
        const {group,list}=buttons(seq.map(k=>roles[k][0]),j=>{
          picks[i]=seq[j];persist();label(t,i);
        },false);
        group.classList.add("bl-grid");
        page.append(group);
        return show(page,list,{enabled:false,label:"Pilih fungsi",msg,act:()=>{}});
      }
      const good=selected===part.role;
      if(!good) page.append(el("p","bl-no","Pilihanmu adalah "+esc(roles[selected][0].toLowerCase())+"."));
      page.append(el("p","bl-label",en(part.text)+" · "+esc(roles[part.role][0])),
        el("p","",esc(roles[part.role][1])),el("p","pl-note",esc(q.why)));
      show(page,null,{tone:good?"ok":"no",msg:(good?"Tepat. ":"Sudah dikoreksi. ")+msg,
        label:pending>=0?"Potongan berikutnya":t?"Lihat hasil":"Bedah kalimat 2",
        act:pending>=0?()=>label(t,pending):advance});
    }
    function summary() {
      const result=tally(p,r);
      const page=heading("Satu pasangan selesai",p.cue);
      const rows=[
        ["Soal kembar",result.picked,2],
        ["Latihan perbaikan",result.fixed,repairList(r).length],
        ["Fungsi potongan",result.labeled,p.tasks.reduce((n,q)=>n+q.parts.length,0)]];
      const out=el("table","tb","<tbody>"+rows.map(([label,n,total])=>"<tr><td>"+label+"</td><td><b>"+n+"</b> dari "+total+" tepat</td></tr>").join("")+"</tbody>");
      page.append(out);
      p.tasks.forEach(q=>page.append(el("p","bl-example",filled(q)),el("p","",esc(q.why))));
      const done=status(learn()).done;
      show(page,null,{msg:done+" dari "+pairs.length+" pasangan selesai.",side:{label:"Tutup",act:kit.close},
        label:done===pairs.length?"Daftar pasangan":"Pasangan berikutnya",act:()=>start(next(learn()))});
    }
    function archive() {
      const page=heading("Latihan ulang","Semua pasangan sudah kamu kerjakan. Pilih topik yang ingin diulang. Hasil percobaan pertama tetap disimpan.");
      pairs.forEach(task=>{
        const old=get(learn(),task);
        const first=old.prior || tally(task,old);
        const button=el("button","pl-card",esc(task.title)+"<small>Soal kembar pertama · "+Number(first.picked)+" dari 2 tepat</small>");
        button.type="button";
        button.addEventListener("click",()=>start(task,true));
        page.append(button);
      });
      kit.stage(page);kit.state("end");kit.progress(1,1,"Latihan ulang");kit.foot({label:"Tutup",act:kit.close});
    }
    function render() {
      switch(r.step) {
        case 0: case 1: return ask(r.step);
        case 2: return compare();
        case 3: return repair();
        case 4: case 5: return label(r.step-4);
        case 6: return summary();
      }
    }
    start(next(l));
  }
  return {open,status,pairs,roles,next,tally,repairList,crossed};
})();
if (typeof module !== "undefined") module.exports=BedahLatih;
