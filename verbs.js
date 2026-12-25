/* Bank verb harian: 30 topik x 30 verb, bukan verb dasar.
   Satu baris: verb|arti|sinonim|contoh|arti contoh. Contoh harus memuat verb-nya dalam salah satu bentuk (V1, -s, -ing, V2, V3).
   Di tiap topik, urutannya dari yang paling berguna ke yang paling jarang. Antrean harian mengambil satu verb dari tiap topik,
   karena kata yang artinya berdekatan gampang tertukar kalau dipelajari bersamaan. */
const VERBS = (() => {
  "use strict";
  const topics = [];
  const topic = (title, text) => topics.push({
    title, words: text.trim().split("\n").map((l) => { const [en, id, syn, ex, exId] = l.split("|").map((x) => x.trim()); return { en, id, syn: (syn || "").split(",").map((x) => x.trim()).filter(Boolean), ex, exId, pic: "" }; })
  });

  topic("Naik dan turun", `
decline|menurun|decrease|Sales declined last month.|Penjualan menurun bulan lalu.
expand|meluas, memperluas|grow, enlarge|The company plans to expand into Asia.|Perusahaan itu berencana memperluas usahanya ke Asia.
diminish|berkurang|lessen|His energy diminished after lunch.|Tenaganya berkurang setelah makan siang.
accumulate|menumpuk|build up, collect|Dust accumulates quickly on the shelf.|Debu cepat menumpuk di rak.
shrink|menyusut|become smaller|My shirt shrank in the wash.|Kemeja saya menyusut saat dicuci.
exceed|melebihi|go beyond|Do not exceed the speed limit.|Jangan melebihi batas kecepatan.
double|berlipat dua|multiply by two|The price doubled in one year.|Harganya berlipat dua dalam setahun.
intensify|makin kuat|strengthen|The rain intensified at midnight.|Hujannya makin kuat saat tengah malam.
subside|mereda|calm down|Wait until the pain subsides.|Tunggu sampai rasa sakitnya mereda.
alleviate|meringankan|ease, relieve|This medicine alleviates headaches.|Obat ini meringankan sakit kepala.
soar|melonjak tinggi|rise quickly|Temperatures soared to forty degrees.|Suhu melonjak sampai empat puluh derajat.
plunge|terjun, anjlok|fall suddenly|Oil prices plunged this week.|Harga minyak anjlok minggu ini.
surge|melonjak tiba-tiba|rise suddenly|Demand surged before the holiday.|Permintaan melonjak menjelang liburan.
escalate|makin memanas|grow worse|The argument escalated into a fight.|Perdebatan itu memanas menjadi perkelahian.
deplete|menguras habis|use up, exhaust|We depleted our water supply in two days.|Kami menghabiskan persediaan air dalam dua hari.
curb|menekan, mengekang|limit, control|The new rule curbs traffic in the city.|Aturan baru itu menekan kemacetan di kota.
mitigate|memperkecil dampak|make less severe|Trees mitigate the effects of heat.|Pepohonan memperkecil dampak panas.
amplify|memperkuat (sinyal, suara)|make louder, boost|This circuit amplifies weak signals.|Rangkaian ini memperkuat sinyal yang lemah.
deteriorate|memburuk|get worse|His health deteriorated quickly.|Kesehatannya cepat memburuk.
fluctuate|naik turun|vary, go up and down|The voltage fluctuates during the day.|Tegangannya naik turun sepanjang hari.
dwindle|makin sedikit|become fewer|The number of farmers is dwindling.|Jumlah petani makin sedikit.
augment|menambah|add to, increase|He augmented his income by teaching.|Dia menambah penghasilannya dengan mengajar.
plummet|merosot tajam|drop sharply|Her grades plummeted this semester.|Nilainya merosot tajam semester ini.
proliferate|menjamur|spread rapidly|Coffee shops proliferate near campuses.|Kedai kopi menjamur di dekat kampus.
curtail|memangkas|cut back|The airline curtailed its night flights.|Maskapai itu memangkas penerbangan malamnya.
taper|mengecil perlahan|narrow gradually|The road tapers near the bridge.|Jalan itu mengecil perlahan di dekat jembatan.
swell|membengkak|become bigger|My ankle swelled after the match.|Pergelangan kaki saya membengkak setelah pertandingan.
bolster|menopang, memperkokoh|support, strengthen|The win bolstered their confidence.|Kemenangan itu memperkokoh kepercayaan diri mereka.
stagnate|mandek|stop developing|The economy stagnated for ten years.|Ekonominya mandek selama sepuluh tahun.
wane|memudar, surut|become weaker|Public interest waned after the election.|Minat masyarakat surut setelah pemilu.`);

  topic("Menyampaikan pendapat", `
emphasize|menekankan|stress|The teacher emphasized the last point.|Guru itu menekankan poin terakhir.
clarify|memperjelas|make clear|Could you clarify the second question?|Bisakah kamu memperjelas pertanyaan kedua?
claim|mengaku, menyatakan|say, state|He claims that he saw a ghost.|Dia mengaku melihat hantu.
summarize|meringkas|sum up|Please summarize the article in one page.|Tolong ringkas artikelnya dalam satu halaman.
imply|menyiratkan|suggest indirectly|Her silence implied that she disagreed.|Diamnya menyiratkan bahwa dia tidak setuju.
reveal|mengungkap|make known|The report revealed a serious mistake.|Laporan itu mengungkap kesalahan serius.
illustrate|menggambarkan, memberi contoh|show by example|This graph illustrates the problem.|Grafik ini menggambarkan masalahnya.
convey|menyampaikan (pesan, perasaan)|communicate|Music can convey deep emotions.|Musik bisa menyampaikan perasaan yang dalam.
argue|berpendapat, berdebat|reason, debate|Scientists argue that the ice will melt.|Para ilmuwan berpendapat bahwa es itu akan mencair.
elaborate|menjabarkan lebih rinci|explain in detail|Can you elaborate on your idea?|Bisakah kamu menjabarkan idemu lebih rinci?
highlight|menyoroti|draw attention to|The study highlights the need for sleep.|Penelitian itu menyoroti pentingnya tidur.
quote|mengutip ucapan|repeat the words of|She quoted a famous poet.|Dia mengutip ucapan seorang penyair terkenal.
cite|merujuk (sumber)|refer to as proof|You must cite three journals.|Kamu harus merujuk tiga jurnal.
outline|menguraikan garis besar|describe briefly|He outlined the plan for next year.|Dia menguraikan garis besar rencana tahun depan.
depict|melukiskan|portray, show|The painting depicts a busy market.|Lukisan itu melukiskan pasar yang ramai.
assert|menegaskan|state firmly|The lawyer asserted that his client was innocent.|Pengacara itu menegaskan bahwa kliennya tidak bersalah.
acknowledge|mengakui|accept as true|He acknowledged his mistake.|Dia mengakui kesalahannya.
paraphrase|mengungkapkan dengan kata lain|reword|Paraphrase the sentence in your own words.|Ungkapkan kalimat itu dengan kata-katamu sendiri.
exaggerate|melebih-lebihkan|overstate|Don't exaggerate the problem.|Jangan melebih-lebihkan masalahnya.
remark|berkomentar|comment|She remarked that the room was cold.|Dia berkomentar bahwa ruangannya dingin.
disclose|membeberkan|make public|The bank refused to disclose the names.|Bank itu menolak membeberkan nama-namanya.
contend|bersikukuh|insist, maintain|Critics contend that the law is unfair.|Para pengkritik bersikukuh bahwa undang-undang itu tidak adil.
refute|membantah (dengan bukti)|prove wrong|New data refuted the old theory.|Data baru membantah teori lama itu.
allege|menuduh tanpa bukti|claim without proof|They alleged that he stole the money.|Mereka menuduh dia mencuri uang itu.
articulate|mengutarakan dengan jelas|express clearly|He articulated his ideas well.|Dia mengutarakan gagasannya dengan jelas.
recount|menceritakan kembali|tell, narrate|Grandpa recounted his journey to Mecca.|Kakek menceritakan kembali perjalanannya ke Mekah.
reiterate|mengulangi lagi (ucapan)|say again|Let me reiterate the main rule.|Izinkan saya mengulangi lagi aturan utamanya.
underscore|menggarisbawahi|stress strongly|The accident underscored the need for helmets.|Kecelakaan itu menggarisbawahi pentingnya helm.
insinuate|menyindir halus|hint at something bad|Are you insinuating that I lied?|Apa kamu menyindir bahwa saya berbohong?
rebut|menyanggah|argue against|She rebutted every point he made.|Dia menyanggah setiap poin yang disampaikannya.`);

  topic("Berpikir dan menilai", `
assume|menganggap, berasumsi|suppose|I assumed you were at home.|Saya mengira kamu ada di rumah.
analyze|menganalisis|study closely|We analyzed the test results.|Kami menganalisis hasil pengujiannya.
evaluate|mengevaluasi|judge the value of|Teachers evaluate students every month.|Guru mengevaluasi murid setiap bulan.
estimate|memperkirakan|guess roughly|I estimate the cost at two million.|Saya memperkirakan biayanya dua juta.
anticipate|mengantisipasi|expect, foresee|We didn't anticipate so many guests.|Kami tidak mengantisipasi tamu sebanyak itu.
distinguish|membedakan|tell apart|Can you distinguish the two sounds?|Bisakah kamu membedakan dua bunyi itu?
interpret|menafsirkan|explain the meaning of|People interpret dreams in many ways.|Orang menafsirkan mimpi dengan banyak cara.
assess|menaksir, menilai|judge, measure|The nurse assessed his condition.|Perawat itu menilai kondisinya.
overlook|melewatkan (tidak sadar)|fail to notice|You overlooked one small detail.|Kamu melewatkan satu hal kecil.
perceive|memandang sebagai|see, sense|Many people perceive him as shy.|Banyak orang memandangnya pemalu.
infer|menyimpulkan dari petunjuk|conclude from clues|We can infer that she was angry.|Kita bisa menyimpulkan bahwa dia marah.
comprehend|memahami sepenuhnya|understand|I couldn't comprehend his explanation.|Saya tidak bisa memahami penjelasannya.
verify|memastikan kebenaran|check, confirm|Please verify your email address.|Tolong pastikan alamat emailmu benar.
speculate|menduga-duga|guess without facts|Reporters speculated about the cause.|Wartawan menduga-duga penyebabnya.
regard|menganggap (sebagai)|consider|She is regarded as the best engineer.|Dia dianggap insinyur terbaik.
contemplate|merenungkan|think deeply about|He is contemplating a career change.|Dia sedang merenungkan untuk ganti karier.
differentiate|memilah perbedaan|show the difference|How do you differentiate a real one from a copy?|Bagaimana kamu memilah yang asli dari tiruan?
presume|menduga kuat|suppose to be true|I presume you have met my brother.|Saya duga kamu sudah bertemu kakak saya.
envision|membayangkan (masa depan)|imagine, picture|I envision a city without cars.|Saya membayangkan kota tanpa mobil.
deduce|menarik kesimpulan logis|work out by logic|The detective deduced the truth.|Detektif itu menarik kesimpulan yang benar.
ponder|memikirkan matang-matang|think carefully|She pondered the offer for a week.|Dia memikirkan tawaran itu selama seminggu.
gauge|mengukur, menakar|measure, judge|It is hard to gauge his reaction.|Sulit menakar reaksinya.
grasp|menangkap maksud|understand fully|He grasped the idea immediately.|Dia langsung menangkap idenya.
scrutinize|memeriksa dengan sangat teliti|examine closely|The bank scrutinizes every loan request.|Bank memeriksa setiap permohonan pinjaman dengan sangat teliti.
misinterpret|salah menafsirkan|misunderstand|You misinterpreted my message.|Kamu salah menafsirkan pesan saya.
discern|melihat dengan jelas (yang samar)|recognize, make out|I could discern a boat in the fog.|Saya bisa melihat sebuah perahu di tengah kabut.
conceive|menggagas|think up|Who conceived this brilliant plan?|Siapa yang menggagas rencana cemerlang ini?
deem|menilai sebagai|judge to be|The judge deemed the evidence valid.|Hakim menilai bukti itu sah.
extrapolate|memperkirakan dari data yang ada|predict from known data|We extrapolated the trend to 2040.|Kami memperkirakan tren itu sampai tahun 2040.
surmise|mengira-ngira|guess, suspect|I surmised that he had left early.|Saya mengira-ngira dia sudah pulang duluan.`);

  topic("Riset dan data", `
investigate|menyelidiki|look into|Police are investigating the fire.|Polisi sedang menyelidiki kebakaran itu.
conduct|melaksanakan (riset, survei)|carry out|They conducted a survey of students.|Mereka melaksanakan survei terhadap mahasiswa.
examine|memeriksa|inspect|The doctor examined my throat.|Dokter memeriksa tenggorokan saya.
calculate|menghitung|work out, compute|Calculate the total resistance first.|Hitung hambatan totalnya dulu.
observe|mengamati|watch carefully|We observed the birds for an hour.|Kami mengamati burung-burung itu selama satu jam.
detect|mendeteksi|notice, discover|The sensor detects movement.|Sensor itu mendeteksi gerakan.
indicate|menunjukkan|show, point to|The red light indicates an error.|Lampu merah menunjukkan adanya kesalahan.
demonstrate|memperagakan|show how|He demonstrated how the machine works.|Dia memperagakan cara kerja mesin itu.
monitor|memantau|watch over time|The nurse monitored his heart rate.|Perawat itu memantau detak jantungnya.
gather|mengumpulkan|collect|We gathered data from ten schools.|Kami mengumpulkan data dari sepuluh sekolah.
obtain|memperoleh|get, acquire|You must obtain permission first.|Kamu harus memperoleh izin dulu.
derive|menurunkan, berasal (dari)|come from, obtain|The word derives from Latin.|Kata itu berasal dari bahasa Latin.
classify|menggolongkan|sort into groups|Biologists classify whales as mammals.|Ahli biologi menggolongkan paus sebagai mamalia.
conclude|menyimpulkan|decide after study|The study concluded that sleep is vital.|Penelitian itu menyimpulkan bahwa tidur sangat penting.
compile|menyusun (dari banyak sumber)|put together|She compiled a list of sources.|Dia menyusun daftar sumber.
validate|membuktikan sah|confirm, prove|The experiment validated our model.|Percobaan itu membuktikan model kami sah.
document|mencatat resmi|record|Document every step of the process.|Catat setiap langkah prosesnya.
simulate|menyimulasikan|imitate, model|The software simulates a power grid.|Perangkat lunak itu menyimulasikan jaringan listrik.
extract|menyarikan, mengambil|take out|They extract oil from the seeds.|Mereka mengambil minyak dari bijinya.
formulate|merumuskan|develop, put together|We formulated a new hypothesis.|Kami merumuskan hipotesis baru.
yield|menghasilkan|produce|The test yielded surprising results.|Pengujian itu menghasilkan temuan mengejutkan.
devise|merancang (cara)|invent, plan|He devised a clever solution.|Dia merancang solusi yang cerdik.
replicate|mengulang persis (percobaan)|copy, repeat|Other labs replicated the experiment.|Laboratorium lain mengulang persis percobaan itu.
quantify|mengukur dengan angka|express in numbers|It is difficult to quantify happiness.|Sulit mengukur kebahagiaan dengan angka.
correlate|berkorelasi|be connected|Stress correlates with poor sleep.|Stres berkorelasi dengan tidur yang buruk.
categorize|mengelompokkan|group, sort|Categorize the books by topic.|Kelompokkan bukunya berdasarkan topik.
synthesize|memadukan (banyak sumber)|combine into one|The essay synthesizes four articles.|Esai itu memadukan empat artikel.
ascertain|mencari kepastian|find out for sure|We need to ascertain the cause.|Kita perlu mencari kepastian penyebabnya.
hypothesize|berhipotesis|propose as a theory|She hypothesized that light affects growth.|Dia berhipotesis bahwa cahaya memengaruhi pertumbuhan.
postulate|mengajukan dalil|propose, assume|Einstein postulated that light has a fixed speed.|Einstein mengajukan dalil bahwa cahaya punya kecepatan tetap.`);

  topic("Membangun dan membuat", `
construct|membangun|build|They constructed a bridge in six months.|Mereka membangun jembatan dalam enam bulan.
establish|mendirikan|set up, found|The school was established in 1950.|Sekolah itu didirikan pada tahun 1950.
generate|membangkitkan (listrik)|produce, create|Solar panels generate electricity.|Panel surya membangkitkan listrik.
assemble|merakit|put together|I assembled the desk by myself.|Saya merakit meja itu sendiri.
combine|menggabungkan|join, mix|Combine the two ideas into one.|Gabungkan dua ide itu menjadi satu.
install|memasang|set up, fit|He installed a new router.|Dia memasang router baru.
restore|memulihkan ke kondisi semula|return to good condition|They restored the old temple.|Mereka memulihkan candi tua itu.
consist|terdiri|be made up|The team consists of five people.|Tim itu terdiri dari lima orang.
integrate|menyatukan ke sistem|bring together|We integrated the sensor into the board.|Kami menyatukan sensor itu ke papan sirkuit.
incorporate|memasukkan sebagai bagian|include, add in|The design incorporates natural light.|Rancangan itu memasukkan cahaya alami.
manufacture|memproduksi (di pabrik)|make in a factory|This factory manufactures shoes.|Pabrik ini memproduksi sepatu.
compose|mengarang (lagu, tulisan)|write, create|He composed a song for his wife.|Dia mengarang lagu untuk istrinya.
renovate|merenovasi|repair and improve|We renovated the kitchen last year.|Kami merenovasi dapur tahun lalu.
merge|melebur menjadi satu|unite, blend|The two banks merged in March.|Kedua bank itu melebur pada bulan Maret.
embed|menanamkan|fix firmly inside|A chip is embedded in the card.|Sebuah cip ditanamkan di kartu itu.
carve|mengukir|cut into shape|He carved a horse from wood.|Dia mengukir kuda dari kayu.
weave|menenun|make cloth from threads|My aunt weaves traditional cloth.|Bibi saya menenun kain tradisional.
knit|merajut|make with needles and yarn|Grandma knitted a sweater for me.|Nenek merajut sweter untuk saya.
dismantle|membongkar|take apart|They dismantled the old engine.|Mereka membongkar mesin tua itu.
demolish|merobohkan|tear down|The city demolished the empty building.|Pemerintah kota merobohkan gedung kosong itu.
fabricate|membuat (komponen), mengarang cerita|make, invent|The lab fabricates tiny circuits.|Laboratorium itu membuat sirkuit yang sangat kecil.
erect|menegakkan (tiang, bangunan)|put up|Workers erected a fence around the field.|Pekerja menegakkan pagar di sekeliling lapangan.
mold|mencetak bentuk|shape|She molded the clay into a bowl.|Dia mencetak tanah liat itu menjadi mangkuk.
fuse|menyatu karena panas|join by melting|The two metals fused in the fire.|Kedua logam itu menyatu di dalam api.
constitute|merupakan, membentuk|make up, form|Women constitute half of the staff.|Perempuan merupakan separuh dari staf.
comprise|mencakup|include, contain|The course comprises ten lessons.|Kursus itu mencakup sepuluh pelajaran.
forge|menempa|shape hot metal|The blacksmith forged a sword.|Pandai besi itu menempa sebuah pedang.
refurbish|memperbarui (ruang, barang)|make like new|The hotel refurbished all its rooms.|Hotel itu memperbarui semua kamarnya.
sculpt|memahat|carve, shape|He sculpted a statue of his mother.|Dia memahat patung ibunya.
hew|membelah, memotong (dengan kapak)|chop, cut|They hewed the logs with an axe.|Mereka membelah kayu gelondongan itu dengan kapak.`);

  topic("Rusak dan hancur", `
collapse|ambruk|fall down|The old roof collapsed in the storm.|Atap tua itu ambruk saat badai.
crush|meremukkan|press until broken|The box was crushed in the mail.|Kotaknya remuk di pengiriman.
disrupt|mengacaukan|interrupt, disturb|Heavy rain disrupted the train schedule.|Hujan deras mengacaukan jadwal kereta.
pollute|mencemari|make dirty|Factories pollute the river.|Pabrik-pabrik mencemari sungai.
burst|pecah, meletus|break open suddenly|The balloon burst in my hand.|Balonnya meletus di tangan saya.
crack|retak|break slightly|The screen cracked when it fell.|Layarnya retak waktu jatuh.
rip|merobek|tear|I ripped my jeans on a nail.|Celana jin saya robek kena paku.
ruin|merusak total|destroy, spoil|The rain ruined our picnic.|Hujan merusak acara piknik kami.
smash|menghancurkan berkeping-keping|break violently|Someone smashed the window.|Ada yang menghancurkan jendelanya.
contaminate|mengontaminasi|make impure|Chemicals contaminated the well.|Bahan kimia mengontaminasi sumur itu.
shatter|pecah berserakan|break into pieces|The glass shattered on the floor.|Gelasnya pecah berserakan di lantai.
rot|membusuk|decay, go bad|The fruit rotted in the heat.|Buahnya membusuk karena panas.
rust|berkarat|corrode|The gate rusted near the sea.|Gerbang itu berkarat di dekat laut.
impair|mengganggu fungsi|weaken, damage|Alcohol impairs your judgment.|Alkohol mengganggu daya pertimbanganmu.
corrode|mengikis (logam)|eat away|Acid corrodes most metals.|Asam mengikis hampir semua logam.
crumble|hancur menjadi remah|break into small bits|The dry cake crumbled in my fingers.|Kue kering itu hancur di jari saya.
wither|layu|dry up|The flowers withered without water.|Bunganya layu tanpa air.
devastate|memorakporandakan|destroy completely|The earthquake devastated the village.|Gempa itu memorakporandakan desa tersebut.
wreck|menghancurkan (kendaraan)|destroy badly|He wrecked his car last night.|Dia menghancurkan mobilnya tadi malam.
rupture|jebol, pecah (pipa, organ)|break open|The pipe ruptured under high pressure.|Pipa itu jebol karena tekanan tinggi.
erode|terkikis perlahan|wear away|Waves erode the coast every year.|Ombak mengikis pantai setiap tahun.
sabotage|menyabotase|damage on purpose|Someone sabotaged the machine.|Ada yang menyabotase mesin itu.
snap|patah mendadak|break suddenly|The branch snapped in the wind.|Dahan itu patah mendadak kena angin.
scorch|membuat hangus|burn the surface|The iron scorched my shirt.|Setrika itu membuat kemeja saya hangus.
vandalize|merusak fasilitas umum|damage property|Teenagers vandalized the bus stop.|Para remaja merusak halte itu.
tarnish|menodai, memudar kilaunya|lose shine, stain|The scandal tarnished his name.|Skandal itu menodai namanya.
dent|membuat penyok|make a hollow in|A stone dented my car door.|Batu membuat pintu mobil saya penyok.
fray|berjumbai, menipis|wear at the edge|The cable frayed after years of use.|Kabel itu menipis setelah bertahun-tahun dipakai.
decompose|terurai|break down, rot|Leaves decompose in the soil.|Daun-daun terurai di dalam tanah.
ravage|meluluhlantakkan|destroy widely|War ravaged the whole country.|Perang meluluhlantakkan seluruh negeri itu.`);

  topic("Gerakan tubuh", `
lean|bersandar|rest against|Don't lean on the glass door.|Jangan bersandar di pintu kaca itu.
stretch|meregangkan|extend|Stretch your legs before you run.|Regangkan kakimu sebelum berlari.
crawl|merangkak|move on hands and knees|The baby crawled to her mother.|Bayi itu merangkak ke ibunya.
wander|berkeliling tanpa tujuan|walk around|We wandered through the old town.|Kami berkeliling di kota tua.
stumble|tersandung|trip, almost fall|He stumbled on the stairs.|Dia tersandung di tangga.
kneel|berlutut|go down on the knees|She knelt to tie her shoe.|Dia berlutut untuk mengikat sepatunya.
leap|melompat jauh|jump far|The cat leapt onto the wall.|Kucing itu melompat ke atas tembok.
dash|berlari terburu-buru|run quickly|I dashed to the bus stop.|Saya berlari terburu-buru ke halte.
stroll|berjalan santai|walk slowly|They strolled along the beach.|Mereka berjalan santai di sepanjang pantai.
twist|memuntir, terkilir|turn, bend|I twisted my ankle yesterday.|Pergelangan kaki saya terkilir kemarin.
sneak|menyelinap|move secretly|He sneaked out of the house at night.|Dia menyelinap keluar rumah malam-malam.
bend|menekuk|curve, fold|Bend your knees when you lift a box.|Tekuk lututmu saat mengangkat kotak.
sway|bergoyang pelan|move from side to side|The trees swayed in the breeze.|Pepohonan bergoyang pelan tertiup angin.
march|berbaris|walk like soldiers|The soldiers marched through the city.|Para tentara berbaris melewati kota.
sprint|berlari cepat jarak pendek|run at full speed|She sprinted to the finish line.|Dia berlari cepat ke garis akhir.
limp|berjalan pincang|walk with difficulty|He limped off the field.|Dia berjalan pincang keluar lapangan.
crouch|berjongkok|bend down low|The boy crouched behind the car.|Anak itu berjongkok di belakang mobil.
creep|mengendap-endap|move slowly and quietly|A thief crept into the garden.|Seorang pencuri mengendap-endap ke kebun.
stagger|berjalan sempoyongan|walk unsteadily|The injured man staggered to the door.|Pria yang terluka itu berjalan sempoyongan ke pintu.
hop|melompat dengan satu kaki|jump on one foot|She hopped across the wet floor.|Dia melompat dengan satu kaki di lantai basah.
roam|menjelajah bebas|travel freely|Goats roam the hills all day.|Kambing-kambing menjelajah bebas di bukit sepanjang hari.
wobble|bergoyang tidak stabil|shake, be unsteady|This table wobbles too much.|Meja ini terlalu goyang.
tiptoe|berjinjit|walk on the toes|I tiptoed past the sleeping dog.|Saya berjinjit melewati anjing yang sedang tidur.
stride|melangkah lebar|walk with long steps|He strode into the meeting room.|Dia melangkah lebar masuk ruang rapat.
pounce|menerkam|jump on suddenly|The tiger pounced on the deer.|Harimau itu menerkam rusa.
trudge|berjalan berat|walk with effort|We trudged through the mud.|Kami berjalan berat menembus lumpur.
squat|jongkok (kaki rata)|sit on the heels|The farmer squatted to rest.|Petani itu jongkok untuk beristirahat.
lurch|tersentak, oleng|move suddenly|The bus lurched and I fell.|Busnya tersentak dan saya jatuh.
sprawl|terkapar, duduk selonjor|lie with limbs spread|He sprawled on the sofa after work.|Dia terkapar di sofa sepulang kerja.
saunter|berjalan berlagak santai|walk in a relaxed way|He sauntered in twenty minutes late.|Dia berjalan santai masuk, terlambat dua puluh menit.`);

  topic("Pekerjaan tangan", `
grab|menyambar, meraih|take quickly|Grab your bag and let's go.|Raih tasmu dan ayo berangkat.
squeeze|memeras, meremas|press hard|Squeeze the lemon into the tea.|Peras lemonnya ke dalam teh.
fold|melipat|bend over|Fold the paper in half.|Lipat kertasnya jadi dua.
wrap|membungkus|cover|She wrapped the gift in blue paper.|Dia membungkus kadonya dengan kertas biru.
scratch|menggaruk, menggores|rub with nails|Don't scratch the mosquito bite.|Jangan garuk gigitan nyamuk itu.
rub|menggosok|move back and forth on|He rubbed his eyes and yawned.|Dia menggosok matanya dan menguap.
drag|menyeret|pull along|I dragged the heavy box to the door.|Saya menyeret kotak berat itu ke pintu.
seize|merebut, menyita|take by force|Police seized the stolen phones.|Polisi menyita ponsel-ponsel curian itu.
tighten|mengencangkan|make tight|Tighten the screw with this tool.|Kencangkan sekrupnya dengan alat ini.
loosen|melonggarkan|make less tight|He loosened his tie after the interview.|Dia melonggarkan dasinya setelah wawancara.
toss|melempar pelan|throw lightly|Toss me the keys, please.|Tolong lempar kuncinya ke saya.
peel|mengupas|remove the skin|Peel the potatoes first.|Kupas dulu kentangnya.
pinch|mencubit|press between fingers|She pinched my cheek.|Dia mencubit pipi saya.
fasten|mengikat, memasang (sabuk)|attach, buckle|Please fasten your seat belt.|Tolong pasang sabuk pengamanmu.
grip|mencengkeram|hold tightly|Grip the handle with both hands.|Cengkeram gagangnya dengan dua tangan.
snatch|merampas|grab suddenly|A monkey snatched my glasses.|Seekor monyet merampas kacamata saya.
stroke|membelai|touch gently|He stroked the cat's back.|Dia membelai punggung kucing itu.
scrape|mengerik, tergores|rub off, graze|I scraped the paint off the wall.|Saya mengerik cat dari dinding.
fling|melemparkan sembarangan|throw carelessly|She flung her shoes into the corner.|Dia melemparkan sepatunya ke sudut.
haul|mengangkut (beban berat)|pull, carry|Trucks haul sand from the river.|Truk mengangkut pasir dari sungai.
shove|mendorong kasar|push roughly|Someone shoved me on the train.|Ada yang mendorong saya dengan kasar di kereta.
nudge|menyenggol|push gently|He nudged me when the teacher came.|Dia menyenggol saya waktu gurunya datang.
clutch|menggenggam erat|hold on to|The child clutched her mother's hand.|Anak itu menggenggam erat tangan ibunya.
hurl|melontarkan sekuat tenaga|throw with force|The crowd hurled stones at the gate.|Massa melontarkan batu ke gerbang.
poke|menusuk pelan dengan jari|push with a finger|Stop poking my arm!|Berhenti menusuk-nusuk lengan saya!
yank|menarik sentak|pull suddenly|He yanked the plug from the wall.|Dia menarik sentak steker dari dinding.
hoist|mengerek|lift with ropes|They hoisted the flag at seven.|Mereka mengerek bendera jam tujuh.
clasp|mengatupkan, menggenggam|hold firmly|She clasped her hands and prayed.|Dia mengatupkan tangannya dan berdoa.
fumble|meraba-raba canggung|handle clumsily|I fumbled for my keys in the dark.|Saya meraba-raba mencari kunci dalam gelap.
wring|memeras (kain basah)|twist and squeeze|Wring the towel before you hang it.|Peras handuknya sebelum kamu jemur.`);

  topic("Suara dan pandangan", `
stare|menatap lama|look for a long time|It is rude to stare at people.|Menatap orang lama-lama itu tidak sopan.
whisper|berbisik|speak very softly|She whispered the answer to me.|Dia membisikkan jawabannya kepada saya.
yell|berteriak|shout|Don't yell at your brother.|Jangan berteriak kepada adikmu.
sigh|menghela napas|breathe out loudly|He sighed and closed the laptop.|Dia menghela napas dan menutup laptopnya.
glance|melirik sekilas|look quickly|He glanced at his watch.|Dia melirik jam tangannya sekilas.
yawn|menguap|open the mouth when tired|I yawned all through the lecture.|Saya menguap sepanjang kuliah.
snore|mendengkur|breathe noisily in sleep|My roommate snores every night.|Teman sekamar saya mendengkur tiap malam.
scream|menjerit|cry out loudly|She screamed when she saw the snake.|Dia menjerit waktu melihat ular itu.
blink|berkedip|shut and open the eyes|Try not to blink for ten seconds.|Coba jangan berkedip selama sepuluh detik.
applaud|bertepuk tangan|clap|The audience applauded for five minutes.|Penonton bertepuk tangan selama lima menit.
mumble|bergumam tidak jelas|speak unclearly|Don't mumble. I can't hear you.|Jangan bergumam. Saya tidak bisa dengar.
peek|mengintip|look secretly|No peeking! Close your eyes.|Jangan mengintip! Tutup matamu.
gaze|memandangi|look steadily|We gazed at the stars.|Kami memandangi bintang-bintang.
groan|mengerang|make a low sound of pain|He groaned when he stood up.|Dia mengerang waktu berdiri.
chuckle|terkekeh|laugh quietly|Dad chuckled at my joke.|Ayah terkekeh mendengar lelucon saya.
gasp|tersentak napasnya|breathe in suddenly|Everyone gasped at the news.|Semua orang tersentak mendengar kabar itu.
giggle|cekikikan|laugh in a silly way|The girls giggled in the back row.|Anak-anak perempuan itu cekikikan di barisan belakang.
weep|menangis (sedih)|cry|She wept at the funeral.|Dia menangis di pemakaman.
stammer|tergagap|speak with pauses|He stammered when he was nervous.|Dia tergagap waktu gugup.
wink|mengedipkan sebelah mata|close one eye as a sign|He winked at me from across the room.|Dia mengedipkan sebelah mata kepada saya dari seberang ruangan.
hum|bersenandung|sing with closed lips|She hums while she cooks.|Dia bersenandung sambil memasak.
glare|melotot|look angrily|The guard glared at us.|Satpam itu melotot kepada kami.
sob|menangis tersedu-sedu|cry noisily|The little boy sobbed all night.|Anak kecil itu menangis tersedu-sedu semalaman.
squint|memicingkan mata|look with half-closed eyes|I squinted because of the sun.|Saya memicingkan mata karena matahari.
murmur|berbicara lirih|say softly|He murmured a short prayer.|Dia mengucapkan doa pendek dengan lirih.
mutter|menggerutu pelan|complain quietly|She muttered something and walked out.|Dia menggerutu pelan lalu keluar.
sniff|mengendus|smell, breathe in|The dog sniffed my shoes.|Anjing itu mengendus sepatu saya.
shriek|memekik|scream sharply|The children shrieked with joy.|Anak-anak memekik kegirangan.
glimpse|melihat sekejap|see for a moment|I glimpsed a deer between the trees.|Saya melihat sekejap seekor rusa di antara pepohonan.
peer|menengok dengan saksama|look closely|He peered through the dirty window.|Dia menengok dengan saksama lewat jendela kotor itu.`);

  topic("Perasaan", `
annoy|membuat kesal|bother|Loud music annoys the neighbors.|Musik keras membuat tetangga kesal.
disappoint|mengecewakan|let down|The movie disappointed me.|Film itu mengecewakan saya.
embarrass|membuat malu|make ashamed|You embarrassed me in front of my friends.|Kamu membuat saya malu di depan teman-teman.
admire|mengagumi|respect|I admire people who never give up.|Saya mengagumi orang yang tidak pernah menyerah.
frustrate|membuat frustrasi|make upset|Slow internet frustrates everyone.|Internet lambat membuat semua orang frustrasi.
overwhelm|membuat kewalahan|be too much for|The amount of homework overwhelmed him.|Banyaknya PR membuatnya kewalahan.
terrify|membuat sangat takut|frighten greatly|Spiders terrify my sister.|Laba-laba membuat adik saya sangat takut.
irritate|membuat jengkel|annoy, bother|His constant questions irritated her.|Pertanyaannya yang terus-menerus membuatnya jengkel.
fascinate|memukau|interest greatly|Space has always fascinated me.|Luar angkasa selalu memukau saya.
reassure|menenangkan (dengan kata-kata)|make less worried|The doctor reassured the parents.|Dokter itu menenangkan orang tuanya.
envy|iri|be jealous of|I envy your free time.|Saya iri dengan waktu luangmu.
astonish|membuat tercengang|surprise greatly|Her answer astonished the judges.|Jawabannya membuat para juri tercengang.
offend|menyinggung|hurt the feelings of|I'm sorry if I offended you.|Maaf kalau saya menyinggungmu.
regret|menyesali|feel sorry about|He regrets quitting school.|Dia menyesali putus sekolah.
startle|mengagetkan|surprise suddenly|The loud noise startled the horse.|Suara keras itu mengagetkan kudanya.
baffle|membingungkan|confuse, puzzle|The strange letter baffled the police.|Surat aneh itu membingungkan polisi.
comfort|menghibur (yang sedih)|make feel better|She comforted the crying child.|Dia menghibur anak yang menangis itu.
humiliate|mempermalukan|shame publicly|The boss humiliated him at the meeting.|Bos itu mempermalukannya di rapat.
delight|menyenangkan hati|please greatly|The clown delighted the children.|Badut itu menyenangkan hati anak-anak.
dread|sangat takut menghadapi|fear greatly|I dread Monday mornings.|Saya sangat takut menghadapi Senin pagi.
infuriate|membuat murka|make very angry|His lies infuriated his father.|Kebohongannya membuat ayahnya murka.
resent|sakit hati, tidak terima|feel bitter about|She resents being treated like a child.|Dia sakit hati diperlakukan seperti anak kecil.
bewilder|membuat linglung|confuse completely|The big city bewildered him at first.|Kota besar itu awalnya membuatnya linglung.
soothe|menenteramkan|calm, relieve|Warm tea soothes my throat.|Teh hangat menenteramkan tenggorokan saya.
intrigue|membuat penasaran|interest, make curious|The title of the book intrigued me.|Judul buku itu membuat saya penasaran.
captivate|memikat|charm, attract|Her voice captivated the crowd.|Suaranya memikat penonton.
grieve|berduka|feel deep sadness|The family is still grieving.|Keluarga itu masih berduka.
agitate|membuat gelisah|make nervous|The news agitated the workers.|Berita itu membuat para pekerja gelisah.
yearn|merindukan sangat|long for, want badly|He yearned for his mother's cooking.|Dia sangat merindukan masakan ibunya.
console|melipur lara|comfort after a loss|Friends consoled her after the loss.|Teman-teman melipur laranya setelah kehilangan itu.`);

  topic("Hubungan antarorang", `
cooperate|bekerja sama|work together|The two countries cooperated on the project.|Kedua negara itu bekerja sama dalam proyek tersebut.
quarrel|bertengkar mulut|fight with words|He quarreled with his neighbor about parking.|Dia bertengkar dengan tetangganya soal parkir.
negotiate|berunding|discuss terms|We negotiated a lower price.|Kami berunding untuk harga yang lebih rendah.
ignore|mengabaikan|pay no attention to|She ignored my messages for a week.|Dia mengabaikan pesan saya selama seminggu.
accompany|menemani|go with|My brother accompanied me to the clinic.|Kakak saya menemani saya ke klinik.
betray|mengkhianati|be disloyal to|He betrayed his best friend.|Dia mengkhianati sahabatnya.
tease|menggoda, meledek|make fun of|They teased him about his haircut.|Mereka meledek potongan rambutnya.
snub|mencueki|ignore on purpose|She snubbed me at the party.|Dia mencueki saya di pesta.
deceive|memperdaya|trick, mislead|The seller deceived many buyers.|Penjual itu memperdaya banyak pembeli.
insult|menghina|be rude to|He insulted the waiter.|Dia menghina pelayan itu.
abandon|menelantarkan|leave forever|Someone abandoned a kitten here.|Ada yang menelantarkan anak kucing di sini.
collaborate|berkolaborasi|work jointly|The two artists collaborated on an album.|Kedua seniman itu berkolaborasi membuat album.
neglect|melalaikan|fail to take care of|Don't neglect your health.|Jangan melalaikan kesehatanmu.
bully|merundung|hurt a weaker person|Nobody should bully others at school.|Tidak seorang pun boleh merundung orang lain di sekolah.
compromise|berkompromi|meet halfway|Both sides had to compromise.|Kedua pihak harus berkompromi.
confront|menghadapi langsung|face, challenge|She confronted him about the lie.|Dia menghadapinya langsung soal kebohongan itu.
mock|mengejek|laugh at|They mocked his accent.|Mereka mengejek logatnya.
compliment|memuji (penampilan, hasil)|praise|He complimented her cooking.|Dia memuji masakannya.
reconcile|berdamai kembali|become friends again|The brothers reconciled after ten years.|Kakak beradik itu berdamai kembali setelah sepuluh tahun.
cherish|menyayangi, menghargai|love, value|I cherish the time with my parents.|Saya sangat menghargai waktu bersama orang tua.
mislead|menyesatkan|give the wrong idea|The advertisement misled customers.|Iklan itu menyesatkan pelanggan.
despise|memandang rendah, benci|hate strongly|She despises people who cheat.|Dia benci orang yang curang.
mingle|berbaur|mix with people|He mingled with the other guests.|Dia berbaur dengan tamu lain.
mediate|menengahi|help two sides agree|A teacher mediated between the students.|Seorang guru menengahi para siswa itu.
flatter|merayu dengan pujian|praise too much|You're flattering me!|Kamu terlalu memuji saya!
harass|mengusik terus-menerus|bother repeatedly|Strangers harassed her online.|Orang asing mengusiknya terus di internet.
befriend|menjadi teman|become a friend of|An old man befriended the lonely boy.|Seorang kakek berteman dengan anak yang kesepian itu.
alienate|membuat menjauh|push people away|His pride alienated his coworkers.|Kesombongannya membuat rekan kerjanya menjauh.
loathe|sangat membenci|hate, detest|I loathe the smell of cigarettes.|Saya sangat membenci bau rokok.
forsake|meninggalkan (yang butuh)|abandon|He never forsook his family.|Dia tidak pernah meninggalkan keluarganya.`);

  topic("Membujuk dan mendorong", `
convince|meyakinkan|make someone believe|She convinced me to join the club.|Dia meyakinkan saya untuk ikut klub itu.
encourage|menyemangati|give hope to|My teacher encouraged me to write.|Guru saya menyemangati saya untuk menulis.
recommend|merekomendasikan|suggest|Can you recommend a good dentist?|Bisakah kamu merekomendasikan dokter gigi yang bagus?
persuade|membujuk|win over|He persuaded his father to buy a car.|Dia membujuk ayahnya membeli mobil.
insist|bersikeras|demand firmly|He insisted on paying the bill.|Dia bersikeras membayar tagihannya.
inspire|mengilhami|fill with ideas|The film inspired many young engineers.|Film itu mengilhami banyak insinyur muda.
urge|mendesak|strongly advise|Doctors urge people to wear masks.|Para dokter mendesak orang memakai masker.
influence|memengaruhi|affect, shape|Friends influence our choices.|Teman memengaruhi pilihan kita.
motivate|memotivasi|give a reason to act|The bonus motivated the team.|Bonus itu memotivasi tim.
beg|memohon-mohon|ask strongly|He begged her to stay.|Dia memohon-mohon agar perempuan itu tinggal.
discourage|mematahkan semangat|take away hope|Don't let one failure discourage you.|Jangan biarkan satu kegagalan mematahkan semangatmu.
tempt|menggiurkan|attract|The low price tempted me.|Harga murah itu menggiurkan saya.
advocate|memperjuangkan (gagasan)|support publicly|She advocates free education.|Dia memperjuangkan pendidikan gratis.
provoke|memancing amarah|make angry, cause|Don't provoke the dog.|Jangan memancing amarah anjing itu.
enforce|menegakkan (aturan)|make people obey|The police enforce traffic laws.|Polisi menegakkan aturan lalu lintas.
compel|memaksa secara halus|force|The storm compelled us to turn back.|Badai itu memaksa kami berbalik.
impose|memberlakukan, membebankan|force on, apply|The government imposed a new tax.|Pemerintah memberlakukan pajak baru.
prompt|mendorong untuk bertindak|cause, lead to|The complaint prompted a quick reply.|Keluhan itu mendorong balasan yang cepat.
deter|membuat jera|stop by fear|High fines deter drivers from speeding.|Denda tinggi membuat pengemudi jera mengebut.
lure|memancing, memikat|attract with a reward|Discounts lure customers into the store.|Diskon memancing pelanggan masuk ke toko.
summon|memanggil resmi|call officially|The principal summoned both students.|Kepala sekolah memanggil kedua siswa itu.
plead|memohon sungguh-sungguh|ask with emotion|She pleaded for more time.|Dia memohon sungguh-sungguh minta tambahan waktu.
coax|merayu pelan-pelan|persuade gently|I coaxed the cat out of the box.|Saya merayu kucing itu pelan-pelan supaya keluar dari kotak.
manipulate|memanipulasi|control unfairly|He manipulates people to get money.|Dia memanipulasi orang untuk mendapat uang.
induce|memicu, menyebabkan|bring about|This drug induces sleep.|Obat ini memicu kantuk.
dissuade|membujuk agar batal|persuade not to|We dissuaded him from selling the house.|Kami membujuknya agar batal menjual rumah itu.
entice|menarik dengan iming-iming|tempt, attract|The smell of bread enticed me inside.|Aroma roti menarik saya untuk masuk.
coerce|memaksa dengan ancaman|force with threats|They coerced him into signing.|Mereka memaksanya tanda tangan dengan ancaman.
implore|meminta dengan sangat|beg, plead|I implore you to listen.|Saya meminta dengan sangat agar kamu mendengarkan.
incite|menghasut|stir up|The speech incited a riot.|Pidato itu menghasut kerusuhan.`);

  topic("Aturan dan hukum", `
forbid|melarang|not allow|My parents forbid me to smoke.|Orang tua saya melarang saya merokok.
permit|mengizinkan|allow|Smoking is not permitted here.|Merokok tidak diizinkan di sini.
accuse|menuduh|blame|They accused him of cheating.|Mereka menuduhnya curang.
arrest|menangkap (oleh polisi)|take to jail|Police arrested two men.|Polisi menangkap dua pria.
punish|menghukum|make someone pay for|The school punished the cheaters.|Sekolah menghukum siswa yang curang.
obey|mematuhi|follow orders|Soldiers must obey their leader.|Tentara harus mematuhi pemimpinnya.
restrict|membatasi|limit|The library restricts phone use.|Perpustakaan membatasi pemakaian ponsel.
violate|melanggar (hukum, hak)|break a rule|The company violated the safety rules.|Perusahaan itu melanggar aturan keselamatan.
confess|mengaku bersalah|admit guilt|He confessed to the crime.|Dia mengaku melakukan kejahatan itu.
prohibit|melarang resmi|ban, forbid|The law prohibits child labor.|Undang-undang melarang pekerja anak.
regulate|mengatur (dengan aturan)|control by rules|The agency regulates food safety.|Badan itu mengatur keamanan pangan.
comply|menaati (ketentuan)|follow, obey|All products must comply with the standard.|Semua produk harus menaati standar itu.
sue|menggugat|take to court|She sued the hospital.|Dia menggugat rumah sakit itu.
authorize|memberi wewenang|give power to|The director authorized the payment.|Direktur memberi wewenang untuk pembayaran itu.
testify|bersaksi|give evidence|Three witnesses testified in court.|Tiga saksi memberi kesaksian di pengadilan.
abolish|menghapuskan (aturan)|end officially|The country abolished slavery long ago.|Negara itu menghapuskan perbudakan sejak lama.
detain|menahan sementara|keep in custody|Officers detained him at the airport.|Petugas menahannya sementara di bandara.
convict|memvonis bersalah|find guilty|The court convicted her of fraud.|Pengadilan memvonisnya bersalah atas penipuan.
amend|mengamendemen, mengubah pasal|change a law|Parliament amended the constitution.|Parlemen mengamendemen undang-undang dasar.
pardon|mengampuni|officially forgive|The president pardoned the old man.|Presiden mengampuni kakek itu.
prosecute|mengajukan tuntutan pidana|take legal action|The state prosecuted the owner.|Negara mengajukan tuntutan pidana kepada pemiliknya.
breach|menyalahi (kontrak)|break an agreement|The supplier breached the contract.|Pemasok itu menyalahi kontrak.
legalize|melegalkan|make lawful|Some states legalized gambling.|Beberapa negara bagian melegalkan judi.
adhere|berpegang teguh, melekat|stick, follow closely|We adhere to strict quality rules.|Kami berpegang teguh pada aturan mutu yang ketat.
imprison|memenjarakan|put in jail|The king imprisoned his enemies.|Raja itu memenjarakan musuh-musuhnya.
enact|mengesahkan undang-undang|make into law|Congress enacted the bill in June.|Kongres mengesahkan rancangan itu pada bulan Juni.
repeal|mencabut undang-undang|cancel a law|They repealed the unpopular law.|Mereka mencabut undang-undang yang tidak disukai itu.
infringe|melanggar hak cipta|break a right|The song infringes his copyright.|Lagu itu melanggar hak ciptanya.
acquit|membebaskan dari tuduhan|find not guilty|The jury acquitted the driver.|Juri membebaskan sopir itu dari tuduhan.
abide by|tunduk pada (aturan)|accept and follow|Players must abide by the rules.|Pemain harus tunduk pada aturan.`);

  topic("Kerja dan organisasi", `
achieve|mencapai|reach a goal|She achieved her target in May.|Dia mencapai targetnya pada bulan Mei.
assign|menugaskan|give a task to|The manager assigned me a new project.|Manajer menugaskan saya proyek baru.
outsource|mengalihdayakan|give work to outside firms|They outsourced the cleaning work.|Mereka mengalihdayakan pekerjaan kebersihan.
postpone|menunda (acara)|delay|The meeting was postponed to Friday.|Rapatnya ditunda ke hari Jumat.
resign|mengundurkan diri|leave a job|He resigned after the scandal.|Dia mengundurkan diri setelah skandal itu.
supervise|mengawasi (pekerja)|watch over work|An engineer supervised the workers.|Seorang insinyur mengawasi para pekerja.
accomplish|berhasil menyelesaikan|complete, achieve|We accomplished a lot today.|Hari ini kita berhasil menyelesaikan banyak hal.
dismiss|memecat, membubarkan|fire, send away|The company dismissed forty workers.|Perusahaan itu memecat empat puluh pekerja.
coordinate|mengoordinasikan|organize together|She coordinates all the volunteers.|Dia mengoordinasikan semua relawan.
implement|menerapkan|put into action|We implemented the new system in July.|Kami menerapkan sistem baru itu pada bulan Juli.
retire|pensiun|stop working for good|My father retired last year.|Ayah saya pensiun tahun lalu.
recruit|merekrut|find new members|The army recruits volunteers.|Tentara merekrut sukarelawan.
fulfill|memenuhi (janji, syarat)|satisfy, complete|He fulfilled his promise.|Dia memenuhi janjinya.
delegate|melimpahkan tugas|give work to others|Good leaders delegate tasks.|Pemimpin yang baik melimpahkan tugas.
prioritize|mendahulukan|treat as most important|You should prioritize your thesis.|Kamu sebaiknya mendahulukan skripsimu.
appoint|menunjuk (jabatan)|choose for a position|They appointed her as chair.|Mereka menunjuknya sebagai ketua.
resume|melanjutkan lagi|start again|Work will resume on Monday.|Pekerjaan akan dilanjutkan lagi hari Senin.
undertake|mengambil tanggung jawab|take on|He undertook a difficult task.|Dia mengambil tanggung jawab tugas yang sulit.
terminate|mengakhiri (kontrak)|end, stop|The company terminated his contract.|Perusahaan mengakhiri kontraknya.
allocate|mengalokasikan|set aside, give out|We allocated two hours for testing.|Kami mengalokasikan dua jam untuk pengujian.
facilitate|mempermudah|make easier|Good notes facilitate revision.|Catatan yang rapi mempermudah belajar ulang.
oversee|membawahi, mengawasi keseluruhan|be in charge of|She oversees three departments.|Dia membawahi tiga departemen.
execute|mengeksekusi (rencana)|carry out|The team executed the plan perfectly.|Tim itu mengeksekusi rencananya dengan sempurna.
procrastinate|menunda-nunda|put things off|I always procrastinate before exams.|Saya selalu menunda-nunda menjelang ujian.
streamline|merampingkan proses|make more efficient|The software streamlines our work.|Perangkat lunak itu merampingkan pekerjaan kami.
administer|mengelola, memberikan (obat, tes)|manage, give|The nurse administered the vaccine.|Perawat itu memberikan vaksinnya.
expedite|mempercepat (urusan)|speed up|Can you expedite my order?|Bisakah kamu mempercepat pesanan saya?
attain|meraih (tingkat)|reach, gain|He attained the rank of captain.|Dia meraih pangkat kapten.
convene|menggelar sidang, berkumpul|call a meeting|The committee convened on Tuesday.|Panitia itu berkumpul hari Selasa.
adjourn|menutup sidang sementara|pause a meeting|The judge adjourned the trial until May.|Hakim menunda sidang sampai bulan Mei.`);

  topic("Uang dan bisnis", `
purchase|membeli (formal)|buy|She purchased a second-hand laptop.|Dia membeli laptop bekas.
invest|berinvestasi|put money into|He invested his savings in gold.|Dia menginvestasikan tabungannya di emas.
owe|berutang|need to pay|I owe you fifty thousand rupiah.|Saya berutang lima puluh ribu rupiah kepadamu.
donate|menyumbang|give to charity|They donated books to the school.|Mereka menyumbang buku ke sekolah itu.
withdraw|menarik (uang, diri)|take out|I withdrew some cash this morning.|Saya menarik uang tunai tadi pagi.
afford|sanggup membeli|have enough money for|We can't afford a new car.|Kami tidak sanggup membeli mobil baru.
advertise|mengiklankan|promote publicly|They advertise on social media.|Mereka beriklan di media sosial.
distribute|membagikan, menyalurkan|give out|Volunteers distributed food packages.|Relawan membagikan paket makanan.
refund|mengembalikan uang|pay back|The store refunded my money.|Toko itu mengembalikan uang saya.
launch|meluncurkan|start, introduce|They launched a new product today.|Mereka meluncurkan produk baru hari ini.
bargain|tawar-menawar|discuss the price|Tourists love to bargain at the market.|Turis suka tawar-menawar di pasar.
inherit|mewarisi|receive from the dead|She inherited the house from her aunt.|Dia mewarisi rumah itu dari bibinya.
fund|mendanai|pay for|The government funds this research.|Pemerintah mendanai penelitian ini.
acquire|mengakuisisi, mendapatkan|get, gain|He acquired new skills abroad.|Dia mendapatkan keterampilan baru di luar negeri.
compensate|mengganti rugi|pay for a loss|The airline compensated the passengers.|Maskapai itu memberi ganti rugi kepada penumpang.
sponsor|menyponsori|support with money|A bank sponsored the event.|Sebuah bank menyponsori acara itu.
export|mengekspor|sell abroad|Indonesia exports palm oil.|Indonesia mengekspor minyak sawit.
reimburse|mengganti uang (yang terpakai)|pay back expenses|The office will reimburse your taxi fare.|Kantor akan mengganti ongkos taksimu.
economize|berhemat|spend less|We must economize this month.|Kita harus berhemat bulan ini.
audit|mengaudit|check the accounts|They audit the company every year.|Mereka mengaudit perusahaan itu setiap tahun.
invoice|menagih dengan faktur|send a bill to|We will invoice you next week.|Kami akan mengirim fakturnya minggu depan.
haggle|menawar alot|argue about a price|He haggled over a cheap shirt.|Dia menawar dengan alot untuk kemeja murah.
squander|menghamburkan|waste|He squandered his money on gambling.|Dia menghamburkan uangnya untuk judi.
subsidize|menyubsidi|support with public money|The state subsidizes electricity.|Negara menyubsidi listrik.
stabilize|menstabilkan|make steady|The bank stabilized the exchange rate.|Bank itu menstabilkan nilai tukar.
depreciate|turun nilainya|lose value|Cars depreciate very quickly.|Nilai mobil turun dengan sangat cepat.
monopolize|memonopoli|control completely|One firm monopolizes the market.|Satu perusahaan memonopoli pasar itu.
splurge|royal, belanja besar|spend a lot|I splurged on a nice dinner.|Saya belanja besar untuk makan malam enak.
procure|mengadakan (barang)|get with effort|The hospital procured ten machines.|Rumah sakit itu mengadakan sepuluh mesin.
levy|memungut (pajak)|collect a tax|The city levies a parking fee.|Pemerintah kota memungut biaya parkir.`);

  topic("Dapur dan makan", `
chew|mengunyah|bite many times|Chew your food slowly.|Kunyah makananmu pelan-pelan.
swallow|menelan|make go down the throat|I can't swallow this big pill.|Saya tidak bisa menelan pil besar ini.
chop|mencincang kasar|cut into pieces|Chop the onions, please.|Tolong cincang bawangnya.
slice|mengiris|cut thinly|He sliced the bread for breakfast.|Dia mengiris roti untuk sarapan.
stir|mengaduk|mix with a spoon|Stir the sauce for five minutes.|Aduk sausnya selama lima menit.
roast|memanggang (daging, kopi)|cook in an oven|They roast coffee beans here.|Mereka memanggang biji kopi di sini.
steam|mengukus|cook with hot vapor|Mom steamed the vegetables.|Ibu mengukus sayurannya.
grill|membakar di atas panggangan|cook over a fire|We grilled fish on the beach.|Kami membakar ikan di pantai.
sip|menyeruput|drink a little|She sipped her hot tea.|Dia menyeruput teh panasnya.
melt|meleleh|turn to liquid|The ice cream melted in the sun.|Es krimnya meleleh kena matahari.
soak|merendam|leave in water|Soak the beans overnight.|Rendam kacangnya semalaman.
rinse|membilas|wash with clean water|Rinse the rice twice.|Bilas berasnya dua kali.
sprinkle|menaburkan|scatter lightly|Sprinkle some salt on top.|Taburkan sedikit garam di atasnya.
grind|menggiling|crush into powder|He grinds pepper by hand.|Dia menggiling merica dengan tangan.
chill|mendinginkan|make cold|Chill the drinks before the party.|Dinginkan minumannya sebelum pesta.
grate|memarut|shred|Grate the coconut first.|Parut dulu kelapanya.
gulp|menenggak|drink quickly|He gulped down two glasses of water.|Dia menenggak dua gelas air.
devour|melahap|eat hungrily|The boys devoured the pizza.|Anak-anak itu melahap pizanya.
marinate|merendam dalam bumbu|soak in sauce|Marinate the chicken for an hour.|Rendam ayamnya dalam bumbu selama satu jam.
simmer|mendidih pelan|cook gently|Let the soup simmer for an hour.|Biarkan supnya mendidih pelan selama satu jam.
drain|meniriskan|remove the water|Drain the noodles and add the sauce.|Tiriskan minya lalu tambahkan saus.
knead|menguleni|press dough|Knead the dough until it is smooth.|Uleni adonannya sampai kalis.
thaw|mencairkan (yang beku)|defrost|Thaw the meat before you cook it.|Cairkan dagingnya sebelum kamu masak.
nibble|menggerogoti, makan sedikit-sedikit|eat in tiny bites|A mouse nibbled the cheese.|Seekor tikus menggerogoti kejunya.
season|membumbui|add salt and spices|Season the fish with lime and salt.|Bumbui ikannya dengan jeruk nipis dan garam.
whisk|mengocok (telur)|beat quickly|Whisk three eggs in a bowl.|Kocok tiga telur di dalam mangkuk.
ferment|memfermentasi|change by yeast|They ferment soybeans to make tempeh.|Mereka memfermentasi kedelai untuk membuat tempe.
scoop|menyendok (es krim, nasi)|take with a spoon|She scooped rice onto my plate.|Dia menyendok nasi ke piring saya.
garnish|menghias (hidangan)|decorate food|Garnish the dish with fresh basil.|Hias hidangannya dengan kemangi segar.
savor|menikmati perlahan|enjoy slowly|He savored every bite.|Dia menikmati setiap suapan.`);

  topic("Tubuh dan kesehatan", `
suffer|menderita|feel pain|She suffers from asthma.|Dia menderita asma.
recover|pulih|get better|He recovered from the flu in a week.|Dia pulih dari flu dalam seminggu.
heal|sembuh (luka)|become healthy again|The wound healed quickly.|Lukanya cepat sembuh.
hiccup|cegukan|make a sudden throat sound|He hiccupped for ten minutes.|Dia cegukan selama sepuluh menit.
bleed|berdarah|lose blood|My finger is bleeding.|Jari saya berdarah.
itch|gatal|want to scratch|My skin itches after swimming.|Kulit saya gatal setelah berenang.
faint|pingsan|lose consciousness|She fainted in the hot room.|Dia pingsan di ruangan yang panas.
choke|tersedak|be unable to breathe|He choked on a fish bone.|Dia tersedak tulang ikan.
diagnose|mendiagnosis|identify an illness|The doctor diagnosed him with typhoid.|Dokter mendiagnosisnya sakit tifus.
prescribe|meresepkan|order a medicine|She prescribed antibiotics for me.|Dia meresepkan antibiotik untuk saya.
infect|menulari|pass a disease to|One student infected the whole class.|Satu murid menulari seluruh kelas.
inhale|menghirup|breathe in|Don't inhale the smoke.|Jangan menghirup asapnya.
exhale|mengembuskan napas|breathe out|Exhale slowly through your mouth.|Embuskan napas pelan-pelan lewat mulut.
digest|mencerna|break down food|Fruit is easy to digest.|Buah mudah dicerna.
vomit|muntah|throw up|The baby vomited after eating.|Bayi itu muntah setelah makan.
inject|menyuntikkan|put in with a needle|The nurse injected the medicine.|Perawat menyuntikkan obatnya.
vaccinate|memvaksin|protect with a vaccine|They vaccinated every child in the village.|Mereka memvaksin setiap anak di desa itu.
ache|pegal, nyeri|hurt continuously|My back aches after sitting all day.|Punggung saya pegal setelah duduk seharian.
endure|menanggung, bertahan|bear, tolerate|He endured the pain without a word.|Dia menanggung sakitnya tanpa sepatah kata pun.
shiver|menggigil|shake from cold|We shivered in the mountain air.|Kami menggigil di udara pegunungan.
sweat|berkeringat|become wet from heat|I sweat a lot during futsal.|Saya banyak berkeringat waktu futsal.
nourish|memberi gizi|feed well|Breast milk nourishes the baby.|ASI memberi gizi kepada bayi.
revive|menyadarkan, menghidupkan lagi|bring back to life|The medics revived him.|Petugas medis menyadarkannya.
disinfect|mendisinfeksi|kill germs on|Disinfect the table after use.|Disinfeksi mejanya setelah dipakai.
bruise|memar|get a dark mark|I bruised my knee when I fell.|Lutut saya memar waktu jatuh.
sprain|keseleo|injure a joint|He sprained his wrist at the gym.|Pergelangan tangannya keseleo di gym.
relapse|kambuh|become ill again|The patient relapsed after a month.|Pasien itu kambuh setelah sebulan.
rehabilitate|merehabilitasi|return to normal life|The center rehabilitates injured athletes.|Pusat itu merehabilitasi atlet yang cedera.
amputate|mengamputasi|cut off a limb|Doctors had to amputate his leg.|Dokter harus mengamputasi kakinya.
perish|tewas, binasa|die|Many animals perished in the fire.|Banyak hewan binasa dalam kebakaran itu.`);

  topic("Alam dan sains", `
absorb|menyerap|soak up|Black clothes absorb heat.|Baju hitam menyerap panas.
reflect|memantulkan|throw back light|The lake reflected the mountains.|Danau itu memantulkan bayangan gunung.
evolve|berevolusi|develop slowly|Birds evolved from dinosaurs.|Burung berevolusi dari dinosaurus.
adapt|beradaptasi|adjust to|Animals adapt to cold weather.|Hewan beradaptasi dengan cuaca dingin.
dissolve|larut|mix into liquid|Sugar dissolves in hot water.|Gula larut dalam air panas.
erupt|meletus (gunung)|explode with lava|The volcano erupted at dawn.|Gunung itu meletus saat fajar.
evaporate|menguap (air)|turn into vapor|The water evaporated in the sun.|Airnya menguap kena matahari.
rotate|berputar (pada porosnya)|turn around|The Earth rotates once a day.|Bumi berputar sekali sehari.
migrate|bermigrasi|move to another place|These birds migrate every winter.|Burung-burung ini bermigrasi setiap musim dingin.
breed|berkembang biak|produce young|Mosquitoes breed in still water.|Nyamuk berkembang biak di air tenang.
collide|bertabrakan|crash together|Two ships collided in the fog.|Dua kapal bertabrakan di tengah kabut.
emit|memancarkan, mengeluarkan|send out, release|Cars emit harmful gases.|Mobil mengeluarkan gas berbahaya.
thrive|tumbuh subur|grow well|Bananas thrive in warm weather.|Pisang tumbuh subur di cuaca hangat.
hatch|menetas|come out of an egg|The eggs hatched this morning.|Telur-telurnya menetas tadi pagi.
bloom|mekar|open into flowers|The roses bloomed in April.|Mawarnya mekar pada bulan April.
orbit|mengorbit|move around in space|The Moon orbits the Earth.|Bulan mengorbit Bumi.
revolve|berputar mengelilingi|move in a circle|The planets revolve around the Sun.|Planet-planet berputar mengelilingi Matahari.
flourish|berkembang pesat|thrive, do well|Trade flourished along the river.|Perdagangan berkembang pesat di sepanjang sungai.
radiate|memancar ke segala arah|spread out|Heat radiated from the engine.|Panas memancar dari mesin itu.
reproduce|bereproduksi|have babies|Bacteria reproduce very quickly.|Bakteri bereproduksi dengan sangat cepat.
condense|mengembun|change from gas to liquid|Steam condenses on the cold window.|Uap mengembun di jendela yang dingin.
ignite|menyala, menyulut|start to burn|A spark ignited the gas.|Percikan api menyulut gas itu.
submerge|menenggelamkan ke air|put under water|The flood submerged the road.|Banjir menenggelamkan jalan itu.
hibernate|berhibernasi|sleep through winter|Bears hibernate for months.|Beruang berhibernasi selama berbulan-bulan.
graze|merumput|eat grass|Cows graze near the river.|Sapi merumput di dekat sungai.
sprout|bertunas|begin to grow|The seeds sprouted after three days.|Bijinya bertunas setelah tiga hari.
mutate|bermutasi|change genetically|The virus mutated last year.|Virus itu bermutasi tahun lalu.
germinate|berkecambah|start growing from seed|Rice germinates in wet soil.|Padi berkecambah di tanah basah.
prey on|memangsa|hunt and eat|Owls prey on mice.|Burung hantu memangsa tikus.
crystallize|mengkristal|form crystals|The salt crystallized in the pan.|Garamnya mengkristal di wajan.`);

  topic("Teknik dan teknologi", `
adjust|menyetel|change slightly|Adjust the volume before you start.|Setel volumenya sebelum mulai.
operate|mengoperasikan|run, control|Can you operate this machine?|Bisakah kamu mengoperasikan mesin ini?
convert|mengubah (bentuk)|change into|An inverter converts DC to AC.|Inverter mengubah arus DC menjadi AC.
transmit|mengirimkan (sinyal)|send, pass on|The antenna transmits radio signals.|Antena itu mengirimkan sinyal radio.
upgrade|meningkatkan versi|improve|I upgraded my computer's memory.|Saya meningkatkan memori komputer saya.
activate|mengaktifkan|turn on, start|Press this button to activate the alarm.|Tekan tombol ini untuk mengaktifkan alarm.
modify|memodifikasi|change partly|He modified the motorcycle himself.|Dia memodifikasi motornya sendiri.
charge|mengisi daya|fill with electricity|I charge my phone every night.|Saya mengisi daya ponsel setiap malam.
overheat|kepanasan (mesin)|become too hot|The transistor overheated and failed.|Transistornya kepanasan lalu rusak.
automate|mengotomatiskan|make run by itself|They automated the whole factory.|Mereka mengotomatiskan seluruh pabrik.
drill|mengebor|make a hole|Drill two holes in the wall.|Bor dua lubang di dinding.
retrieve|mengambil kembali (data)|get back|I retrieved the deleted files.|Saya mengambil kembali berkas yang terhapus.
compress|memampatkan|press into less space|The pump compresses air.|Pompa itu memampatkan udara.
optimize|mengoptimalkan|make the best of|We optimized the code for speed.|Kami mengoptimalkan kodenya agar cepat.
malfunction|tidak berfungsi normal|stop working properly|The elevator malfunctioned again.|Liftnya tidak berfungsi lagi.
configure|mengonfigurasi|set up|Configure the network before testing.|Konfigurasikan jaringannya sebelum pengujian.
align|menyejajarkan|put in a straight line|Align the two edges carefully.|Sejajarkan kedua tepinya dengan hati-hati.
weld|mengelas|join metal with heat|He welded the broken gate.|Dia mengelas gerbang yang rusak itu.
discharge|melepaskan muatan|release, let out|The battery discharged overnight.|Baterainya habis terlepas muatannya semalaman.
insulate|mengisolasi (listrik, panas)|protect from heat or current|Rubber insulates the wire.|Karet mengisolasi kabel itu.
calibrate|mengalibrasi|set for accuracy|Calibrate the sensor every month.|Kalibrasi sensornya setiap bulan.
troubleshoot|mencari sumber masalah|find and fix problems|She troubleshot the printer for an hour.|Dia mencari sumber masalah printer itu selama satu jam.
synchronize|menyelaraskan waktu|happen at the same time|Synchronize your watches now.|Selaraskan jam tangan kalian sekarang.
solder|menyolder|join with melted metal|He soldered the chip to the board.|Dia menyolder cip itu ke papan.
encrypt|mengenkripsi|put into secret code|The app encrypts your messages.|Aplikasi itu mengenkripsi pesanmu.
deactivate|menonaktifkan|turn off|I deactivated my old account.|Saya menonaktifkan akun lama saya.
rectify|menyearahkan (arus), membetulkan|correct, put right|Diodes rectify the current.|Dioda menyearahkan arus itu.
lubricate|melumasi|oil, grease|Lubricate the chain once a week.|Lumasi rantainya seminggu sekali.
oscillate|berosilasi|swing back and forth|The needle oscillated between two values.|Jarumnya berosilasi di antara dua nilai.
dissipate|membuang (panas), menghilang|scatter, spread away|The metal plate dissipates heat.|Pelat logam itu membuang panas.`);

  topic("Perubahan", `
transform|mengubah total|change completely|The internet transformed our lives.|Internet mengubah total hidup kita.
adopt|mengadopsi|take up, accept|The school adopted a new method.|Sekolah itu mengadopsi metode baru.
emerge|muncul|appear, come out|The sun emerged from the clouds.|Matahari muncul dari balik awan.
vanish|lenyap|disappear|My wallet vanished on the bus.|Dompet saya lenyap di bus.
replace|menggantikan|take the place of|Robots will replace some workers.|Robot akan menggantikan sebagian pekerja.
fade|luntur, memudar|lose color|The color faded after many washes.|Warnanya luntur setelah sering dicuci.
persist|terus berlanjut|continue, last|The cough persisted for a month.|Batuknya terus berlanjut selama sebulan.
trigger|memicu|set off, cause|Dust triggers my allergy.|Debu memicu alergi saya.
undergo|menjalani (proses)|go through|He underwent surgery last week.|Dia menjalani operasi minggu lalu.
vary|bervariasi|be different|Prices vary from shop to shop.|Harganya bervariasi di tiap toko.
alter|mengubah sebagian|change|The tailor altered my trousers.|Penjahit itu mengubah celana saya.
revise|merevisi|correct and improve|I revised my essay three times.|Saya merevisi esai saya tiga kali.
shift|bergeser|move slightly|Public opinion shifted last year.|Pendapat umum bergeser tahun lalu.
substitute|mengganti dengan (bahan lain)|use instead|You can substitute honey for sugar.|Kamu bisa mengganti gula dengan madu.
swap|bertukar|exchange|We swapped seats on the plane.|Kami bertukar tempat duduk di pesawat.
initiate|memprakarsai|begin, start|She initiated the reading program.|Dia memprakarsai program membaca itu.
reverse|membalik, memundurkan|turn around|He reversed the car into the garage.|Dia memundurkan mobilnya ke garasi.
cease|berhenti (formal)|stop, end|The rain ceased at last.|Hujannya akhirnya berhenti.
refine|menyempurnakan|improve by small changes|They refined the recipe for years.|Mereka menyempurnakan resepnya bertahun-tahun.
halt|menghentikan mendadak|stop|The strike halted production.|Pemogokan itu menghentikan produksi.
commence|memulai (formal)|begin|The ceremony will commence at nine.|Upacaranya akan dimulai jam sembilan.
diversify|menganekaragamkan|make more varied|Farmers diversified their crops.|Petani menganekaragamkan tanamannya.
reform|membenahi (sistem)|make better by change|The minister reformed the tax system.|Menteri itu membenahi sistem pajak.
linger|berlama-lama|stay longer|The smell of smoke lingered for days.|Bau asapnya tertinggal berhari-hari.
customize|menyesuaikan selera|make to order|You can customize the color.|Kamu bisa menyesuaikan warnanya.
revert|kembali ke keadaan semula|go back|He reverted to his old habits.|Dia kembali ke kebiasaan lamanya.
displace|menggusur|force out of a place|The dam displaced thousands of people.|Bendungan itu menggusur ribuan orang.
revolutionize|merevolusi|change radically|Phones revolutionized communication.|Ponsel merevolusi komunikasi.
supersede|menggantikan (yang usang)|take over from|The new law supersedes the old one.|Undang-undang baru menggantikan yang lama.
metamorphose|bermetamorfosis|change into a new form|The caterpillar metamorphosed into a butterfly.|Ulat itu bermetamorfosis menjadi kupu-kupu.`);

  topic("Sebab, akibat, dan dukungan", `
affect|berdampak pada|have an effect on|Lack of sleep affects your memory.|Kurang tidur berdampak pada ingatanmu.
maintain|merawat, mempertahankan|keep in good condition|He maintains the engines every week.|Dia merawat mesin-mesinnya setiap minggu.
contribute|berkontribusi|give, help cause|Everyone contributed to the project.|Semua orang berkontribusi pada proyek itu.
ensure|memastikan terjadi|make sure|Please ensure that the door is locked.|Tolong pastikan pintunya terkunci.
enable|memungkinkan|make possible|The bridge enables trade between the islands.|Jembatan itu memungkinkan perdagangan antarpulau.
threaten|mengancam|warn of harm|The flood threatened the village.|Banjir itu mengancam desa tersebut.
strengthen|menguatkan|make stronger|Exercise strengthens your heart.|Olahraga menguatkan jantungmu.
weaken|melemahkan|make less strong|The illness weakened him.|Penyakit itu melemahkannya.
sustain|menopang agar berlanjut|keep going|We can't sustain this speed.|Kita tidak bisa mempertahankan kecepatan ini.
attribute|mengaitkan penyebab|say that something is caused by|She attributes her success to luck.|Dia menganggap keberhasilannya berkat keberuntungan.
hinder|menghambat|slow down, make difficult|Bad weather hindered the search.|Cuaca buruk menghambat pencarian.
endanger|membahayakan|put at risk|Plastic waste endangers sea turtles.|Sampah plastik membahayakan penyu.
reinforce|memperkuat (struktur)|make stronger, support|Steel bars reinforce the concrete.|Batang baja memperkuat beton itu.
undermine|menggerogoti (wibawa)|weaken secretly|Gossip undermined her authority.|Gosip menggerogoti wibawanya.
nurture|mengasuh, memupuk|care for, develop|Parents nurture their children's talent.|Orang tua memupuk bakat anaknya.
foster|menumbuhkan (suasana, sikap)|encourage, promote|Team games foster trust.|Permainan tim menumbuhkan rasa percaya.
empower|memberdayakan|give power to|Education empowers women.|Pendidikan memberdayakan perempuan.
obstruct|menghalangi jalan|block|A fallen tree obstructed the road.|Pohon tumbang menghalangi jalan.
outweigh|lebih besar daripada|be greater than|The benefits outweigh the risks.|Manfaatnya lebih besar daripada risikonya.
worsen|bertambah parah|become worse|The traffic worsened after five.|Kemacetannya bertambah parah setelah jam lima.
complement|melengkapi|go well with|The sauce complements the fish.|Sausnya melengkapi rasa ikannya.
aggravate|memperparah|make worse|Scratching aggravates the rash.|Menggaruk memperparah ruamnya.
safeguard|mengamankan|protect|Backups safeguard your files.|Cadangan mengamankan berkas-berkasmu.
impede|merintangi|slow the progress of|Mud impeded the rescue team.|Lumpur merintangi tim penyelamat.
offset|mengimbangi|balance out|Higher sales offset the extra cost.|Penjualan yang naik mengimbangi biaya tambahannya.
neutralize|menetralkan|cancel the effect of|Baking soda neutralizes acid.|Soda kue menetralkan asam.
jeopardize|mempertaruhkan keselamatan|put in danger|One mistake jeopardized the mission.|Satu kesalahan membahayakan misi itu.
hamper|menyulitkan gerak|make difficult|Thick clothes hampered his movement.|Baju tebal menyulitkan geraknya.
counteract|menangkal|act against|This cream counteracts dryness.|Krim ini menangkal kulit kering.
exacerbate|memperburuk masalah|make much worse|The drought exacerbated the food crisis.|Kekeringan memperburuk krisis pangan.`);

  topic("Perjuangan dan konflik", `
struggle|berjuang, kesulitan|try hard|Many students struggle with math.|Banyak siswa kesulitan dengan matematika.
overcome|mengatasi|defeat, beat|She overcame her fear of speaking.|Dia mengatasi rasa takutnya berbicara.
compete|bersaing|try to win|Ten teams competed in the final.|Sepuluh tim bersaing di final.
defeat|mengalahkan|beat|Our team defeated the champion.|Tim kami mengalahkan sang juara.
rescue|menyelamatkan (dari bahaya)|save from danger|Firefighters rescued the family.|Petugas pemadam menyelamatkan keluarga itu.
survive|selamat, bertahan hidup|stay alive|Only two passengers survived.|Hanya dua penumpang yang selamat.
chase|mengejar|run after|The dog chased the motorbike.|Anjing itu mengejar motor.
resist|menahan godaan, melawan|fight against|I can't resist chocolate.|Saya tidak bisa menahan godaan cokelat.
capture|menangkap (musuh, gambar)|catch, take|The camera captured the thief's face.|Kamera itu menangkap wajah pencurinya.
surrender|menyerah|give up|The enemy surrendered at last.|Musuh akhirnya menyerah.
protest|berunjuk rasa|object publicly|Workers protested against the new law.|Para pekerja berunjuk rasa menentang aturan baru itu.
flee|melarikan diri|run away|Thousands fled from the war.|Ribuan orang melarikan diri dari perang.
strive|berusaha keras|try very hard|We strive to give good service.|Kami berusaha keras memberi layanan yang baik.
pursue|menekuni, mengejar (cita-cita)|follow, chase|She pursued a career in medicine.|Dia mengejar karier di bidang kedokteran.
dominate|mendominasi|control, lead|One team dominated the match.|Satu tim mendominasi pertandingan itu.
conquer|menaklukkan|take control of|Alexander conquered many lands.|Aleksander menaklukkan banyak negeri.
invade|menginvasi|enter by force|The army invaded the island.|Tentara itu menginvasi pulau tersebut.
evacuate|mengevakuasi|move to safety|They evacuated the building in minutes.|Mereka mengevakuasi gedung itu dalam hitungan menit.
trap|menjebak|catch in a trap|The rising water trapped the hikers.|Air yang naik menjebak para pendaki.
rebel|memberontak|fight authority|The people rebelled against the king.|Rakyat memberontak terhadap raja.
liberate|memerdekakan|set free|The soldiers liberated the prisoners.|Para tentara memerdekakan para tawanan.
withstand|tahan terhadap|resist, stand up to|The house withstood the earthquake.|Rumah itu tahan terhadap gempa.
persevere|tekun, pantang menyerah|keep trying|He persevered and passed the exam.|Dia pantang menyerah dan lulus ujian.
retreat|mundur|move back|The soldiers retreated into the forest.|Para tentara mundur ke dalam hutan.
ambush|menyergap|attack from hiding|Rebels ambushed the truck.|Pemberontak menyergap truk itu.
oppress|menindas|treat cruelly|The ruler oppressed the poor.|Penguasa itu menindas orang miskin.
endeavor|berikhtiar|try, attempt|We endeavor to answer every letter.|Kami berikhtiar menjawab setiap surat.
overthrow|menggulingkan (kekuasaan)|remove from power|The army overthrew the government.|Tentara menggulingkan pemerintah.
besiege|mengepung|surround with an army|Troops besieged the city for months.|Pasukan mengepung kota itu berbulan-bulan.
thwart|menggagalkan|stop a plan|Police thwarted the robbery.|Polisi menggagalkan perampokan itu.`);

  topic("Letak dan aliran", `
surround|mengelilingi|be all around|Mountains surround the town.|Gunung-gunung mengelilingi kota itu.
insert|memasukkan (ke celah)|put in|Insert your card here.|Masukkan kartumu di sini.
eliminate|menghilangkan|get rid of|This spray eliminates bad smells.|Semprotan ini menghilangkan bau tidak sedap.
locate|menemukan letak|find the place of|We couldn't locate the exit.|Kami tidak bisa menemukan letak pintu keluar.
sink|tenggelam|go under water|The boat sank near the harbor.|Perahu itu tenggelam di dekat pelabuhan.
float|mengapung|stay on water|Wood floats on water.|Kayu mengapung di air.
spill|menumpahkan|drop liquid|I spilled coffee on my shirt.|Saya menumpahkan kopi ke kemeja saya.
leak|bocor|let liquid out|The roof leaks when it rains.|Atapnya bocor kalau hujan.
scatter|menyebar, berserakan|throw around|Papers were scattered on the floor.|Kertas berserakan di lantai.
suspend|menggantung, menangguhkan|hang, stop for a time|The lamp is suspended from the ceiling.|Lampu itu digantung dari langit-langit.
descend|turun (formal)|go down|The plane descended slowly.|Pesawat itu turun perlahan.
ascend|naik (formal)|go up|They ascended the mountain at dawn.|Mereka naik gunung saat fajar.
overlap|tumpang tindih|cover partly|The two schedules overlap.|Kedua jadwal itu tumpang tindih.
penetrate|menembus|go through|Sunlight can't penetrate deep water.|Sinar matahari tidak bisa menembus air yang dalam.
enclose|melampirkan, memagari|put inside, surround|A high wall encloses the garden.|Tembok tinggi memagari kebun itu.
stack|menumpuk rapi|pile up|Stack the chairs in the corner.|Tumpuk kursinya di sudut.
drift|hanyut, terbawa arus|move with the wind or water|The empty boat drifted away.|Perahu kosong itu hanyut.
overflow|meluap|spill over|The river overflowed last night.|Sungainya meluap tadi malam.
tilt|memiringkan|lean to one side|Tilt your head to the left.|Miringkan kepalamu ke kiri.
disperse|membubarkan, bubar|spread out|The crowd dispersed after the show.|Kerumunan itu bubar setelah pertunjukan.
relocate|pindah tempat|move somewhere else|The office relocated to Surabaya.|Kantor itu pindah ke Surabaya.
hover|melayang di tempat|stay in the air|A drone hovered above the field.|Sebuah drone melayang di atas lapangan.
glide|meluncur mulus|move smoothly|The bird glided over the lake.|Burung itu meluncur di atas danau.
pierce|melubangi, menindik|make a hole through|A nail pierced the tire.|Paku melubangi ban itu.
dangle|menjuntai|hang loosely|Her feet dangled over the water.|Kakinya menjuntai di atas air.
topple|tumbang, roboh|fall over|The statue toppled in the wind.|Patung itu tumbang diterpa angin.
seep|merembes|leak slowly|Water seeped through the wall.|Air merembes lewat dinding.
trickle|menetes mengalir kecil|flow slowly|Sweat trickled down his face.|Keringat mengalir kecil di wajahnya.
gush|menyembur deras|flow out strongly|Water gushed from the broken pipe.|Air menyembur deras dari pipa yang pecah.
protrude|menonjol keluar|stick out|A rock protruded from the sand.|Sebuah batu menonjol keluar dari pasir.`);

  topic("Rahasia dan penemuan", `
identify|mengidentifikasi|recognize, name|Can you identify this insect?|Bisakah kamu mengidentifikasi serangga ini?
expose|menyingkap, terpapar|uncover, show|The journalist exposed the corruption.|Wartawan itu menyingkap korupsinya.
rob|merampok|steal from|Two men robbed the bank.|Dua pria merampok bank itu.
track|melacak|follow|You can track the package online.|Kamu bisa melacak paketnya secara daring.
conceal|menyembunyikan|hide|He concealed the letter in a book.|Dia menyembunyikan surat itu di dalam buku.
encounter|menjumpai (tak terduga)|meet, face|We encountered several problems.|Kami menjumpai beberapa masalah.
disguise|menyamar, menyamarkan|change the look of|She disguised herself as a nurse.|Dia menyamar sebagai perawat.
uncover|membongkar (rahasia)|find, bring to light|They uncovered a secret tunnel.|Mereka membongkar terowongan rahasia.
trace|menelusuri asal|find the origin of|Police traced the call to a hotel.|Polisi menelusuri asal telepon itu ke sebuah hotel.
smuggle|menyelundupkan|bring in illegally|They smuggled cigarettes across the border.|Mereka menyelundupkan rokok lewat perbatasan.
abduct|menculik|kidnap|Two men abducted the banker.|Dua pria menculik bankir itu.
evade|mengelak dari|escape, avoid|He evaded the question.|Dia mengelak dari pertanyaan itu.
detour|mengambil jalan memutar|go another way|We detoured around the flooded street.|Kami mengambil jalan memutar menghindari jalan yang banjir.
unveil|memperkenalkan ke publik|show for the first time|The company unveiled its electric car.|Perusahaan itu memperkenalkan mobil listriknya.
spy|memata-matai|watch secretly|He spied on his neighbors.|Dia memata-matai tetangganya.
plagiarize|menjiplak|copy without credit|Never plagiarize another student's work.|Jangan pernah menjiplak karya siswa lain.
impersonate|menyaru sebagai|pretend to be|The caller impersonated a bank officer.|Penelepon itu menyaru sebagai petugas bank.
dodge|berkelit|move quickly to avoid|He dodged the ball.|Dia berkelit dari bola itu.
eavesdrop|menguping|listen secretly|She eavesdropped on our conversation.|Dia menguping pembicaraan kami.
unearth|menggali temuan|dig up, discover|Archaeologists unearthed an old coin.|Para arkeolog menemukan koin tua dari dalam tanah.
avert|mencegah (bencana)|prevent|Quick action averted a disaster.|Tindakan cepat mencegah bencana.
counterfeit|memalsukan (uang)|make a false copy|The gang counterfeited dollar bills.|Komplotan itu memalsukan uang dolar.
lurk|mengintai bersembunyi|wait in hiding|A crocodile lurked under the surface.|Seekor buaya mengintai di bawah permukaan.
refrain|menahan diri|stop oneself|Please refrain from smoking.|Mohon menahan diri untuk tidak merokok.
swindle|menipu uang|cheat out of money|He swindled an old couple.|Dia menipu uang pasangan lansia.
abstain|berpantang|choose not to do|Muslims abstain from food during the day in Ramadan.|Umat Islam berpantang makan di siang hari saat Ramadan.
decipher|memecahkan tulisan sulit|work out the meaning of|I can't decipher his handwriting.|Saya tidak bisa membaca tulisan tangannya yang sulit.
elude|lolos dari|escape from|The thief eluded the police for years.|Pencuri itu lolos dari polisi bertahun-tahun.
shun|menjauhi|avoid on purpose|The villagers shunned the stranger.|Warga desa menjauhi orang asing itu.
delve|mendalami|search deeply|The book delves into the history of batik.|Buku itu mendalami sejarah batik.`);

  topic("Kampus dan belajar", `
attend|menghadiri|be present at|I attended a seminar on Saturday.|Saya menghadiri seminar hari Sabtu.
submit|mengumpulkan (tugas)|hand in|Submit your report before noon.|Kumpulkan laporanmu sebelum tengah hari.
concentrate|berkonsentrasi|focus|I can't concentrate in this noise.|Saya tidak bisa berkonsentrasi di keramaian ini.
enroll|mendaftar kuliah|join officially|She enrolled in an evening class.|Dia mendaftar kelas malam.
memorize|menghafal|learn by heart|He memorized thirty verbs a day.|Dia menghafal tiga puluh verb sehari.
participate|berpartisipasi|take part|All students must participate in the debate.|Semua siswa harus berpartisipasi dalam debat itu.
graduate|lulus, wisuda|finish a degree|I will graduate in August.|Saya akan wisuda bulan Agustus.
consult|berkonsultasi|ask for advice|Consult your advisor before you start.|Konsultasikan dengan pembimbingmu sebelum mulai.
major in|mengambil jurusan|study as a main subject|She majored in electrical engineering.|Dia mengambil jurusan teknik elektro.
extend|memperpanjang|make longer|The lecturer extended the deadline.|Dosen itu memperpanjang tenggatnya.
excel|berprestasi, unggul|do very well|She excels in physics.|Dia unggul di fisika.
debate|memperdebatkan|discuss formally|We debated the topic for an hour.|Kami memperdebatkan topik itu selama satu jam.
skim|membaca sekilas|read quickly|Skim the chapter before class.|Baca sekilas babnya sebelum kelas.
draft|membuat konsep tulisan|write a first version|I drafted the introduction last night.|Saya membuat konsep pendahuluannya tadi malam.
scan|memindai, mencari cepat|look through quickly|Scan the text for dates.|Cari cepat tanggal-tanggal di teksnya.
tutor|memberi les|teach privately|He tutors two children after work.|Dia memberi les dua anak sepulang kerja.
proofread|memeriksa ejaan naskah|check for errors|Could you proofread my essay?|Bisakah kamu memeriksa ejaan esai saya?
lecture|memberi kuliah|give a talk to students|Professor Hadi lectures on economics.|Profesor Hadi memberi kuliah ekonomi.
mentor|membina|guide, advise|Seniors mentor the new students.|Kakak tingkat membina mahasiswa baru.
reschedule|menjadwalkan ulang|change the time of|Can we reschedule the exam?|Bisakah kita menjadwalkan ulang ujiannya?
recite|melafalkan hafalan|say aloud from memory|The boy recited a poem.|Anak itu melafalkan puisi.
specialize|mendalami bidang khusus|focus on one area|She specializes in power electronics.|Dia mendalami bidang elektronika daya.
jot down|mencatat cepat|write quickly|I jotted down her number.|Saya mencatat cepat nomornya.
cram|belajar sistem kebut|study hard at the last minute|We crammed for the test all night.|Kami belajar kebut semalaman untuk ujian itu.
retake|mengulang ujian|take again|I retook the test in June.|Saya mengulang ujian itu pada bulan Juni.
annotate|memberi catatan pinggir|add notes to|Annotate the text as you read.|Beri catatan pinggir pada teksnya sambil membaca.
waive|membebaskan (biaya, syarat)|not require|The university waived his tuition fee.|Universitas membebaskan uang kuliahnya.
lag behind|tertinggal|fall behind|He lagged behind the other students.|Dia tertinggal dari siswa lain.
flunk|tidak lulus (santai)|fail|I flunked the first quiz.|Saya tidak lulus kuis pertama.
drop out|putus kuliah|leave before finishing|She dropped out after one year.|Dia putus kuliah setelah satu tahun.`);

  topic("Keputusan dan sikap", `
refuse|menolak|say no to|He refused to answer my question.|Dia menolak menjawab pertanyaan saya.
admit|mengakui (kesalahan), menerima masuk|confess, let in|She admitted that she was wrong.|Dia mengakui bahwa dia salah.
approve|menyetujui|agree to|The dean approved my proposal.|Dekan menyetujui proposal saya.
deny|menyangkal|say it is not true|He denied stealing the bike.|Dia menyangkal mencuri sepeda itu.
reject|menolak (lamaran, usulan)|turn away, refuse|The editor rejected my article.|Editor itu menolak artikel saya.
hesitate|ragu-ragu|pause before acting|Don't hesitate to call me.|Jangan ragu untuk menelepon saya.
intend|berniat|plan, mean|I intend to finish this today.|Saya berniat menyelesaikan ini hari ini.
commit|berkomitmen, melakukan (kejahatan)|promise, do|She committed herself to the project.|Dia berkomitmen pada proyek itu.
oppose|menentang|be against|Many residents opposed the plan.|Banyak warga menentang rencana itu.
tolerate|menoleransi|accept, allow|I can't tolerate this noise.|Saya tidak bisa menoleransi kebisingan ini.
resolve|menyelesaikan (masalah)|settle, solve|They resolved the conflict peacefully.|Mereka menyelesaikan konflik itu dengan damai.
devote|mencurahkan (waktu, hidup)|give fully|He devoted his life to teaching.|Dia mencurahkan hidupnya untuk mengajar.
swear|bersumpah|promise strongly|I swear I didn't touch it.|Saya bersumpah tidak menyentuhnya.
opt|memilih (satu pilihan)|choose|She opted for the cheaper room.|Dia memilih kamar yang lebih murah.
object|berkeberatan|disagree, protest|Nobody objected to the idea.|Tidak ada yang berkeberatan dengan ide itu.
embrace|menerima dengan terbuka, memeluk|accept gladly, hug|The town embraced the new technology.|Kota itu menerima teknologi baru dengan terbuka.
endorse|mendukung resmi|support publicly|A famous player endorsed the shoes.|Seorang pemain terkenal mendukung sepatu itu.
consent|memberi izin|agree, allow|Her parents consented to the trip.|Orang tuanya memberi izin untuk perjalanan itu.
pledge|berikrar|promise formally|The city pledged to plant more trees.|Pemerintah kota berikrar menanam lebih banyak pohon.
dispute|mempersengketakan|argue about|The two families disputed the land.|Kedua keluarga itu mempersengketakan tanah tersebut.
disregard|tidak mengindahkan|pay no attention to|He disregarded the warning.|Dia tidak mengindahkan peringatan itu.
concede|mengaku kalah|admit defeat|The candidate conceded the election.|Calon itu mengaku kalah dalam pemilu.
dedicate|mempersembahkan|give in honor of|She dedicated the book to her mother.|Dia mempersembahkan buku itu untuk ibunya.
vow|bernazar, berjanji teguh|promise seriously|He vowed never to smoke again.|Dia berjanji teguh tidak merokok lagi.
heed|mendengarkan (nasihat)|listen to, follow|Heed your doctor's advice.|Dengarkan nasihat doktermu.
detest|muak pada|hate|My sister detests loud places.|Kakak saya muak pada tempat yang berisik.
waver|goyah|be unsure|Her faith never wavered.|Keyakinannya tidak pernah goyah.
relent|melunak|become less strict|Dad finally relented and let me go.|Ayah akhirnya melunak dan membiarkan saya pergi.
condone|membiarkan (perbuatan salah)|accept bad behavior|The school does not condone cheating.|Sekolah tidak membiarkan kecurangan.
renounce|melepaskan (hak, keyakinan)|give up formally|He renounced his citizenship.|Dia melepaskan kewarganegaraannya.`);

  topic("Rumah dan kebun", `
wipe|mengelap|clean with a cloth|Wipe the table after dinner.|Lap mejanya setelah makan malam.
sweep|menyapu|clean with a broom|He sweeps the yard every morning.|Dia menyapu halaman setiap pagi.
dig|menggali|make a hole in the ground|They dug a well behind the house.|Mereka menggali sumur di belakang rumah.
hang|menjemur, menggantungkan|attach from above|Hang your jacket behind the door.|Gantungkan jaketmu di belakang pintu.
bury|mengubur|put under the ground|The dog buried a bone.|Anjing itu mengubur tulang.
polish|menggosok sampai mengilap|make shiny|He polishes his shoes on Sunday.|Dia menggosok sepatunya sampai mengilap tiap Minggu.
harvest|memanen|gather crops|Farmers harvest rice twice a year.|Petani memanen padi dua kali setahun.
recycle|mendaur ulang|use again|We recycle paper and glass.|Kami mendaur ulang kertas dan kaca.
scrub|menyikat|rub hard to clean|I scrubbed the bathroom floor.|Saya menyikat lantai kamar mandi.
mend|menambal, memperbaiki|repair, fix|She mended the hole in my sock.|Dia menambal lubang di kaus kaki saya.
discard|membuang (yang tak terpakai)|throw away|Discard any broken eggs.|Buang telur yang pecah.
mop|mengepel|clean a floor with water|Who mopped the kitchen?|Siapa yang mengepel dapur?
decorate|menghias ruangan|make beautiful|They decorated the hall with flowers.|Mereka menghias aula dengan bunga.
cultivate|membudidayakan|grow, farm|People cultivate tea in the highlands.|Orang membudidayakan teh di dataran tinggi.
tidy|merapikan|make neat|Tidy your room before you leave.|Rapikan kamarmu sebelum pergi.
sew|menjahit|join with a needle|She sewed a button on my shirt.|Dia menjahit kancing di kemeja saya.
irrigate|mengairi|bring water to land|Canals irrigate the rice fields.|Saluran air mengairi sawah.
furnish|melengkapi perabot|put furniture in|They furnished the flat cheaply.|Mereka melengkapi perabot apartemennya dengan murah.
fertilize|memupuk|make soil richer|Fertilize the soil in spring.|Pupuk tanahnya di musim semi.
dispose of|menyingkirkan (sampah)|get rid of|Dispose of old batteries safely.|Singkirkan baterai bekas dengan aman.
plow|membajak (sawah)|turn over soil|He plowed the field with a tractor.|Dia membajak sawah dengan traktor.
patch|menambal (ban, kain)|cover a hole|He patched the tire by the road.|Dia menambal ban di pinggir jalan.
prune|memangkas (tanaman)|cut branches|Prune the roses after they bloom.|Pangkas mawarnya setelah mekar.
unclog|melancarkan (saluran mampet)|clear a blocked pipe|I unclogged the sink with hot water.|Saya melancarkan wastafel yang mampet dengan air panas.
mow|memotong rumput|cut grass|My brother mows the lawn on Saturday.|Kakak saya memotong rumput hari Sabtu.
rake|menggaru|gather with a rake|She raked the dry leaves into a pile.|Dia menggaru daun kering menjadi tumpukan.
bleach|memutihkan|make white|The sun bleached the curtains.|Matahari memutihkan tirainya.
declutter|menyortir barang agar lega|remove unneeded things|We decluttered the garage last weekend.|Kami menyortir barang di garasi akhir pekan lalu.
hem|mengelim|fold and sew an edge|The tailor hemmed my trousers.|Penjahit itu mengelim celana saya.
varnish|memernis|cover with clear paint|He varnished the wooden chair.|Dia memernis kursi kayu itu.`);

  topic("Masyarakat dan negara", `
flock|berbondong-bondong datang|go in large numbers|Visitors flocked to the festival.|Pengunjung berbondong-bondong datang ke festival itu.
elect|memilih (dalam pemilu)|choose by voting|They elected a new mayor.|Mereka memilih wali kota baru.
represent|mewakili|act for|She represents our region.|Dia mewakili daerah kami.
settle|menetap|make a home|The family settled in Kalimantan.|Keluarga itu menetap di Kalimantan.
govern|memerintah|rule|The same party governed for years.|Partai yang sama memerintah bertahun-tahun.
exploit|mengeksploitasi|use unfairly|Some factories exploit their workers.|Sebagian pabrik mengeksploitasi pekerjanya.
inhabit|menghuni|live in|Few people inhabit the island.|Hanya sedikit orang yang menghuni pulau itu.
preserve|melestarikan|keep safe|We must preserve our local languages.|Kita harus melestarikan bahasa daerah kita.
vote for|memberi suara untuk|choose in an election|I voted for the youngest candidate.|Saya memberi suara untuk calon termuda.
reside|berdomisili|live (formal)|She resides in Yogyakarta.|Dia berdomisili di Yogyakarta.
immigrate|berimigrasi (masuk)|move into a country|His parents immigrated to Canada.|Orang tuanya berimigrasi ke Kanada.
deprive|merampas hak|take away from|War deprived them of school.|Perang merampas hak mereka untuk bersekolah.
discriminate|mendiskriminasi|treat unfairly|The law forbids companies to discriminate.|Undang-undang melarang perusahaan mendiskriminasi.
nominate|mencalonkan|suggest for a post|They nominated him for the prize.|Mereka mencalonkannya untuk penghargaan itu.
commemorate|memperingati|honor the memory of|The statue commemorates the heroes.|Patung itu memperingati para pahlawan.
eradicate|memberantas|destroy completely|The program eradicated malaria there.|Program itu memberantas malaria di sana.
deport|mendeportasi|send out of a country|The country deported the visitors.|Negara itu mendeportasi para pengunjung tersebut.
isolate|mengisolasi (orang, tempat)|keep apart|The snow isolated the village.|Salju mengisolasi desa itu.
colonize|menjajah|take control of a land|The Dutch colonized the islands.|Belanda menjajah kepulauan itu.
privatize|menswastakan|sell to private owners|The state privatized the airline.|Negara menswastakan maskapai itu.
populate|mendiami|fill with people|Many tribes populated the valley.|Banyak suku mendiami lembah itu.
assimilate|berasimilasi|become part of a group|The newcomers assimilated quickly.|Para pendatang itu cepat berasimilasi.
emigrate|beremigrasi (keluar)|leave a country to live elsewhere|Thousands emigrated from Ireland.|Ribuan orang beremigrasi dari Irlandia.
urbanize|menjadi perkotaan|make into a city|The coast urbanized rapidly.|Pesisir itu cepat menjadi perkotaan.
segregate|memisahkan (kelompok)|separate by group|The old system segregated students by race.|Sistem lama memisahkan siswa menurut ras.
marginalize|meminggirkan|push to the edge of society|The policy marginalized poor farmers.|Kebijakan itu meminggirkan petani miskin.
inaugurate|melantik, meresmikan|open or install formally|The president inaugurated the new airport.|Presiden meresmikan bandara baru itu.
exile|mengasingkan|send away from home|The colonial government exiled him to Bengkulu.|Pemerintah kolonial mengasingkannya ke Bengkulu.
dwell|bermukim|live in a place|Fishermen dwell along the coast.|Nelayan bermukim di sepanjang pantai.
pillage|menjarah|steal during war|Soldiers pillaged the village.|Tentara menjarah desa itu.`);

  topic("Phrasal verb kampus dan kerja", `
figure out|menemukan jawabannya|solve, understand|I can't figure out this problem.|Saya tidak bisa menemukan jawaban soal ini.
hand in|menyerahkan (tugas)|submit|He handed in his paper late.|Dia menyerahkan makalahnya terlambat.
get across|menyampaikan maksud|communicate clearly|He got across his point in two minutes.|Dia menyampaikan maksudnya dalam dua menit.
sign up|mendaftarkan diri|register|I signed up for a writing class.|Saya mendaftarkan diri di kelas menulis.
put off|menunda|postpone|Don't put off your assignment.|Jangan menunda tugasmu.
turn down|menolak (tawaran)|refuse|She turned down the job offer.|Dia menolak tawaran kerja itu.
call off|membatalkan|cancel|They called off the match.|Mereka membatalkan pertandingannya.
sort out|membereskan|fix, organize|I'll sort out the schedule tomorrow.|Saya akan membereskan jadwalnya besok.
go over|membahas ulang|review|Let's go over the notes together.|Ayo bahas ulang catatannya bersama.
drop off|mengantar, menaruh|deliver, leave|I dropped off the book at the library.|Saya menaruh bukunya di perpustakaan.
point out|menunjukkan (fakta)|mention, show|She pointed out two errors.|Dia menunjukkan dua kesalahan.
keep up with|mengimbangi laju|stay level with|I can't keep up with the reading.|Saya tidak bisa mengejar bahan bacaannya.
work on|mengerjakan|spend time on|I'm working on my final project.|Saya sedang mengerjakan tugas akhir saya.
fill out|mengisi (formulir)|complete|Fill out this form in ink.|Isi formulir ini dengan tinta.
carry out|menjalankan (tugas, uji)|do, perform|We carried out ten tests.|Kami menjalankan sepuluh pengujian.
catch up|menyusul ketinggalan|reach the same level|I need to catch up on my homework.|Saya perlu menyusul ketinggalan PR saya.
come up with|menemukan (ide)|think of|He came up with a great idea.|Dia menemukan ide bagus.
look into|menelaah (masalah)|investigate|The office will look into your complaint.|Kantor akan menelaah keluhanmu.
take over|mengambil alih|take control of|She took over the family business.|Dia mengambil alih usaha keluarga.
set up|menyiapkan, memasang|arrange, prepare|We set up the projector before class.|Kami menyiapkan proyektornya sebelum kelas.
lay off|merumahkan pekerja|end jobs|The factory laid off fifty people.|Pabrik itu merumahkan lima puluh orang.
bring up|mengangkat topik|mention|He brought up the money issue.|Dia mengangkat soal uang.
narrow down|mempersempit pilihan|reduce the choices|I narrowed down my topic.|Saya mempersempit topik saya.
back up|mencadangkan|make a copy of|Back up your files every week.|Cadangkan berkasmu setiap minggu.
rule out|menyingkirkan kemungkinan|say it is not possible|The doctor ruled out cancer.|Dokter menyingkirkan kemungkinan kanker.
fall through|gagal terwujud|not happen|Our holiday plans fell through.|Rencana liburan kami gagal terwujud.
follow up|menindaklanjuti|take further action|I'll follow up by email.|Saya akan menindaklanjuti lewat email.
wrap up|merampungkan|finish|Let's wrap up this meeting.|Ayo rampungkan rapat ini.
brush up on|mengasah lagi|improve old skills|I should brush up on my French.|Saya harus mengasah lagi bahasa Prancis saya.
phase out|menghentikan bertahap|stop gradually|They phased out plastic bags.|Mereka menghentikan kantong plastik secara bertahap.`);

  topic("Phrasal verb sehari-hari", `
back out|batal ikut|decide not to do|He backed out at the last minute.|Dia batal ikut di menit terakhir.
run out of|kehabisan|have none left|We ran out of rice.|Kami kehabisan beras.
break down|mogok|stop working|My motorcycle broke down on the highway.|Motor saya mogok di jalan raya.
tell off|mengomeli|scold|The teacher told off the noisy boys.|Guru itu mengomeli anak-anak yang berisik.
show up|datang, menampakkan diri|arrive, appear|He showed up an hour late.|Dia datang terlambat satu jam.
get along|akur|be friendly|I get along with my roommate.|Saya akur dengan teman sekamar saya.
drag on|berlarut-larut|last too long|The meeting dragged on until six.|Rapatnya berlarut-larut sampai jam enam.
use up|menghabiskan stok|finish completely|We used up all the printer paper.|Kami menghabiskan semua kertas printer.
take after|mirip (orang tua)|look like a parent|She takes after her mother.|Dia mirip ibunya.
run into|berpapasan dengan|meet by chance|I ran into my old teacher.|Saya berpapasan dengan guru lama saya.
get over|sembuh dari, melupakan|recover from|She got over her cold quickly.|Dia cepat sembuh dari pileknya.
check out|melihat-lihat, keluar dari hotel|look at, leave a hotel|Check out this new song.|Coba dengar lagu baru ini.
calm down|menenangkan diri|become quiet|Calm down and tell me everything.|Tenangkan dirimu dan ceritakan semuanya.
hang out|nongkrong|spend free time|We hang out at the coffee shop.|Kami nongkrong di kedai kopi.
turn out|ternyata|prove to be|The exam turned out easy.|Ujiannya ternyata mudah.
put up with|sabar menghadapi|tolerate|I can't put up with his jokes.|Saya tidak sabar menghadapi leluconnya.
make up|mengarang (alasan)|invent|He made up an excuse.|Dia mengarang alasan.
cut down on|mengurangi (konsumsi)|reduce|You should cut down on sugar.|Kamu sebaiknya mengurangi gula.
doze off|ketiduran|fall asleep|I dozed off during the film.|Saya ketiduran waktu menonton film.
set off|berangkat|start a trip|We set off before sunrise.|Kami berangkat sebelum matahari terbit.
let down|mengecewakan (orang)|disappoint|I won't let down my team.|Saya tidak akan mengecewakan tim saya.
come across|menemukan tak sengaja|find by chance|I came across an old photo.|Saya tak sengaja menemukan foto lama.
drop by|mampir|visit quickly|Drop by my house tonight.|Mampirlah ke rumah saya malam ini.
fall apart|berantakan, copot-copot|break into pieces|My old shoes are falling apart.|Sepatu tua saya mulai copot-copot.
look down on|meremehkan|think less of|Never look down on street sellers.|Jangan pernah meremehkan pedagang kaki lima.
stand out|tampak menonjol|be easy to notice|Her red hat stands out in a crowd.|Topi merahnya tampak menonjol di keramaian.
blow out|meniup sampai padam|put out by blowing|She blew out the candles.|Dia meniup lilinnya sampai padam.
wear off|hilang perlahan (efek)|disappear slowly|The pain wore off after an hour.|Rasa sakitnya hilang perlahan setelah satu jam.
chip in|patungan|give some money|We all chipped in for the gift.|Kami semua patungan untuk kadonya.
nod off|terkantuk-kantuk|fall asleep sitting|Grandpa nodded off in his chair.|Kakek terkantuk-kantuk di kursinya.`);

  return topics;
})();

if (typeof module !== "undefined") module.exports = VERBS;
