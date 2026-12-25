/* Bank kosakata harian: 30 tema, masing-masing 20 kata.
   Satu baris: kata|arti|contoh kalimat|arti contoh. Kata harus muncul persis di contohnya, karena dipakai untuk soal isian. */
const VOCAB = (() => {
  "use strict";
  const packs = [];
  const pack = (title, pic, text) => packs.push({
    title, pic, words: text.trim().split("\n").map((l) => { const [en, id, ex, exId] = l.split("|").map((x) => x.trim()); return { en, id, ex, exId, pic: "" }; })
  });

  pack("Tubuh", "🧍", `
head|kepala|My head hurts.|Kepala saya sakit.
hair|rambut|She has long hair.|Rambutnya panjang.
face|wajah|Wash your face.|Cuci wajahmu.
eye|mata|Close one eye.|Tutup satu mata.
ear|telinga|My left ear hurts.|Telinga kiri saya sakit.
nose|hidung|His nose is red.|Hidungnya merah.
mouth|mulut|Open your mouth.|Buka mulutmu.
tooth|gigi|I lost a tooth.|Gigi saya copot satu.
neck|leher|My neck is stiff.|Leher saya kaku.
shoulder|bahu|He touched my shoulder.|Dia menyentuh bahu saya.
arm|lengan|She broke her arm.|Lengannya patah.
hand|tangan|Raise your hand.|Angkat tanganmu.
finger|jari|I cut my finger.|Jari saya teriris.
chest|dada|I feel pain in my chest.|Dada saya terasa sakit.
back|punggung|My back is sore.|Punggung saya pegal.
stomach|perut|My stomach is full.|Perut saya kenyang.
leg|kaki (tungkai)|He hurt his leg.|Kakinya cedera.
knee|lutut|I fell on my knee.|Saya jatuh kena lutut.
foot|telapak kaki|My foot is too big for this shoe.|Kaki saya terlalu besar untuk sepatu ini.
skin|kulit|The sun burned my skin.|Matahari membakar kulit saya.`);

  pack("Baju dan barang pribadi", "🧥", `
clothes|pakaian|I need new clothes.|Saya butuh pakaian baru.
pants|celana|These pants are too long.|Celana ini terlalu panjang.
jacket|jaket|Take your jacket with you.|Bawa jaketmu.
hat|topi|He wears a black hat.|Dia memakai topi hitam.
sock|kaus kaki|I lost one sock.|Kaus kaki saya hilang satu.
dress|gaun|She bought a red dress.|Dia membeli gaun merah.
skirt|rok|This skirt is too short.|Rok ini terlalu pendek.
belt|ikat pinggang|My belt is broken.|Ikat pinggang saya rusak.
watch|jam tangan|My watch is slow.|Jam tangan saya terlambat.
ring|cincin|He gave her a ring.|Dia memberinya cincin.
umbrella|payung|Don't forget your umbrella.|Jangan lupa payungmu.
towel|handuk|Where is my towel?|Di mana handuk saya?
pillow|bantal|This pillow is very soft.|Bantal ini sangat empuk.
blanket|selimut|I need a warm blanket.|Saya butuh selimut hangat.
mirror|cermin|Look in the mirror.|Lihat ke cermin.
soap|sabun|Wash your hands with soap.|Cuci tanganmu dengan sabun.
toothbrush|sikat gigi|I bought a new toothbrush.|Saya membeli sikat gigi baru.
comb|sisir|Can I borrow your comb?|Boleh pinjam sisirmu?
laundry|cucian|I do my laundry on Sunday.|Saya mencuci baju hari Minggu.
pocket|saku|The keys are in my pocket.|Kuncinya ada di saku saya.`);

  pack("Dapur dan bahan makanan", "🍳", `
kitchen|dapur|Mom is in the kitchen.|Ibu ada di dapur.
spoon|sendok|I need a clean spoon.|Saya butuh sendok bersih.
fork|garpu|She eats noodles with a fork.|Dia makan mi dengan garpu.
knife|pisau|Be careful with that knife.|Hati-hati dengan pisau itu.
plate|piring|Put the rice on a plate.|Taruh nasinya di piring.
bowl|mangkuk|I ate a bowl of soup.|Saya makan semangkuk sup.
bottle|botol|Bring a bottle of water.|Bawa sebotol air.
stove|kompor|Turn off the stove.|Matikan kompornya.
salt|garam|Add a little salt.|Tambahkan sedikit garam.
sugar|gula|No sugar, please.|Tolong tanpa gula.
oil|minyak|Heat the oil first.|Panaskan minyaknya dulu.
garlic|bawang putih|I love the smell of garlic.|Saya suka aroma bawang putih.
onion|bawang merah|Cutting an onion makes me cry.|Memotong bawang merah membuat saya menangis.
meat|daging|She doesn't eat meat.|Dia tidak makan daging.
beef|daging sapi|This beef is very soft.|Daging sapi ini sangat empuk.
fish|ikan|We had fish for lunch.|Kami makan siang dengan ikan.
shrimp|udang|I am allergic to shrimp.|Saya alergi udang.
noodles|mi|I cook noodles at midnight.|Saya memasak mi tengah malam.
bread|roti|I buy bread every morning.|Saya membeli roti setiap pagi.
flour|tepung|We need two cups of flour.|Kita butuh dua cangkir tepung.`);

  pack("Memasak dan rasa", "🥣", `
boil|merebus|Boil the eggs for ten minutes.|Rebus telurnya sepuluh menit.
fry|menggoreng|Fry the chicken until brown.|Goreng ayamnya sampai cokelat.
cut|memotong|Cut the cake, please.|Tolong potong kuenya.
mix|mencampur|Mix the sugar and the eggs.|Campur gula dan telurnya.
taste|mencicipi|Taste this soup.|Cicipi sup ini.
smell|mencium bau|I can smell coffee.|Saya mencium bau kopi.
sour|asam|This orange is sour.|Jeruk ini asam.
bitter|pahit|Black coffee is bitter.|Kopi hitam itu pahit.
fresh|segar|I like fresh fruit.|Saya suka buah segar.
raw|mentah|Don't eat raw chicken.|Jangan makan ayam mentah.
ripe|matang (buah)|The mango is ripe.|Mangganya sudah matang.
full|kenyang|No more, I am full.|Sudah cukup, saya kenyang.
thirsty|haus|I am very thirsty.|Saya haus sekali.
snack|camilan|I want a small snack.|Saya mau camilan kecil.
juice|jus|She ordered orange juice.|Dia memesan jus jeruk.
milk|susu|The baby drinks milk.|Bayi itu minum susu.
ice|es|I want tea without ice.|Saya mau teh tanpa es.
honey|madu|Honey is good for a cough.|Madu bagus untuk batuk.
peanut|kacang tanah|This sauce has peanut in it.|Saus ini mengandung kacang tanah.
corn|jagung|We grilled corn last night.|Kami membakar jagung tadi malam.`);

  pack("Alam", "⛰️", `
sky|langit|The sky is blue.|Langitnya biru.
sun|matahari|The sun rises in the east.|Matahari terbit di timur.
moon|bulan (di langit)|Look at the moon tonight.|Lihat bulan malam ini.
star|bintang|I can see one star.|Saya bisa melihat satu bintang.
cloud|awan|A dark cloud is coming.|Awan gelap sedang datang.
wind|angin|The wind is strong today.|Anginnya kencang hari ini.
sea|laut|We swam in the sea.|Kami berenang di laut.
river|sungai|The river is very deep.|Sungainya sangat dalam.
mountain|gunung|They climbed the mountain.|Mereka mendaki gunung itu.
forest|hutan|Many animals live in the forest.|Banyak hewan hidup di hutan.
tree|pohon|The bird is in the tree.|Burungnya ada di pohon.
leaf|daun|A yellow leaf fell down.|Sehelai daun kuning jatuh.
flower|bunga|This flower smells nice.|Bunga ini harum.
grass|rumput|The goat eats grass.|Kambing itu makan rumput.
stone|batu|He threw a stone into the water.|Dia melempar batu ke air.
sand|pasir|There is sand in my shoes.|Ada pasir di sepatu saya.
island|pulau|Java is a big island.|Jawa adalah pulau besar.
rice field|sawah|My uncle works in the rice field.|Paman saya bekerja di sawah.
fire|api|The fire is very hot.|Apinya panas sekali.
earth|bumi|The earth goes around the sun.|Bumi mengelilingi matahari.`);

  pack("Hewan", "🐘", `
dog|anjing|The dog is sleeping.|Anjingnya sedang tidur.
cat|kucing|My cat is white.|Kucing saya putih.
bird|burung|A bird is singing.|Seekor burung sedang berkicau.
cow|sapi|The cow gives milk.|Sapi itu menghasilkan susu.
goat|kambing|He has one goat.|Dia punya satu kambing.
horse|kuda|Can you ride a horse?|Bisakah kamu naik kuda?
duck|bebek|The duck can swim.|Bebek itu bisa berenang.
rabbit|kelinci|The rabbit has long ears.|Kelinci itu bertelinga panjang.
mouse|tikus|I saw a mouse in the kitchen.|Saya melihat tikus di dapur.
snake|ular|He is scared of the snake.|Dia takut ular itu.
monkey|monyet|The monkey took my food.|Monyet itu mengambil makanan saya.
elephant|gajah|An elephant never forgets.|Gajah tidak pernah lupa.
tiger|harimau|The tiger is dangerous.|Harimau itu berbahaya.
ant|semut|An ant is very strong.|Semut itu sangat kuat.
mosquito|nyamuk|A mosquito bit me.|Seekor nyamuk menggigit saya.
butterfly|kupu-kupu|The butterfly is beautiful.|Kupu-kupu itu indah.
bee|lebah|A bee makes honey.|Lebah membuat madu.
frog|katak|The frog jumped into the water.|Katak itu melompat ke air.
wild|liar|That is a wild animal.|Itu hewan liar.
feed|memberi makan|I feed my cat twice a day.|Saya memberi makan kucing dua kali sehari.`);

  pack("Rumah dan isinya", "🏡", `
wall|dinding|The wall is white.|Dindingnya putih.
roof|atap|The roof is leaking.|Atapnya bocor.
floor|lantai|The floor is wet.|Lantainya basah.
stairs|tangga|Be careful on the stairs.|Hati-hati di tangga.
garden|kebun|She has a small garden.|Dia punya kebun kecil.
bathroom|kamar mandi|Where is the bathroom?|Di mana kamar mandinya?
living room|ruang tamu|We watch TV in the living room.|Kami menonton TV di ruang tamu.
bedroom|kamar tidur|My bedroom is upstairs.|Kamar tidur saya di lantai atas.
fence|pagar|The fence is broken.|Pagarnya rusak.
shelf|rak|Put the book on the shelf.|Taruh bukunya di rak.
drawer|laci|The scissors are in the drawer.|Guntingnya di laci.
curtain|gorden|Please open the curtain.|Tolong buka gordennya.
carpet|karpet|The cat sleeps on the carpet.|Kucingnya tidur di karpet.
fan|kipas|Turn on the fan, please.|Tolong nyalakan kipasnya.
broom|sapu|I need a broom.|Saya butuh sapu.
trash|sampah|Take out the trash.|Buang sampahnya.
bucket|ember|Fill the bucket with water.|Isi embernya dengan air.
candle|lilin|She lit a candle.|Dia menyalakan lilin.
neighbor|tetangga|My neighbor is friendly.|Tetangga saya ramah.
rent|sewa|The rent is cheap here.|Sewanya murah di sini.`);

  pack("Tempat di kota", "🏙️", `
village|desa|I grew up in a village.|Saya besar di desa.
building|gedung|That building is very tall.|Gedung itu sangat tinggi.
library|perpustakaan|I study in the library.|Saya belajar di perpustakaan.
hospital|rumah sakit|He is in the hospital.|Dia ada di rumah sakit.
pharmacy|apotek|The pharmacy is open.|Apoteknya buka.
post office|kantor pos|The post office closes at four.|Kantor posnya tutup jam empat.
police station|kantor polisi|Go to the police station.|Pergilah ke kantor polisi.
airport|bandara|I will pick you up at the airport.|Saya akan menjemputmu di bandara.
mosque|masjid|The mosque is near the market.|Masjidnya dekat pasar.
church|gereja|They go to church on Sunday.|Mereka ke gereja hari Minggu.
town|kota kecil|This town is quiet at night.|Kota kecil ini sepi di malam hari.
crowded|ramai sesak|The market is crowded.|Pasarnya ramai sesak.
quiet|tenang (tempat)|I need a quiet place.|Saya butuh tempat yang tenang.
noisy|berisik|My street is noisy.|Jalan saya berisik.
sidewalk|trotoar|Walk on the sidewalk.|Berjalanlah di trotoar.
gas station|pom bensin|Stop at the gas station.|Berhenti di pom bensin.
entrance|pintu masuk|Meet me at the entrance.|Temui saya di pintu masuk.
exit|pintu keluar|Where is the exit?|Di mana pintu keluarnya?
parking lot|tempat parkir|The parking lot is full.|Tempat parkirnya penuh.
public|umum|This is a public place.|Ini tempat umum.`);

  pack("Cuaca", "⛈️", `
sunny|cerah|It is sunny today.|Hari ini cerah.
cloudy|berawan|It is cloudy this morning.|Pagi ini berawan.
windy|berangin|It is windy near the sea.|Di dekat laut berangin.
storm|badai|The storm is coming.|Badainya datang.
flood|banjir|The flood closed the road.|Banjir menutup jalan itu.
thunder|guntur|The thunder was very loud.|Gunturnya sangat keras.
lightning|petir|Lightning hit the tree.|Petir menyambar pohon itu.
dry season|musim kemarau|The dry season starts in May.|Musim kemarau mulai bulan Mei.
rainy season|musim hujan|The rainy season is long.|Musim hujannya panjang.
temperature|suhu|The temperature is thirty degrees.|Suhunya tiga puluh derajat.
warm|hangat|The water is warm.|Airnya hangat.
cool|sejuk|The evening is cool.|Petangnya sejuk.
humid|lembap|Surabaya is hot and humid.|Surabaya panas dan lembap.
wet|basah|My shoes are wet.|Sepatu saya basah.
dry|kering|My clothes are dry now.|Baju saya sudah kering.
fog|kabut|I can't see in this fog.|Saya tidak bisa melihat di kabut ini.
shade|tempat teduh|Let's sit in the shade.|Ayo duduk di tempat teduh.
sweat|berkeringat|I sweat a lot in class.|Saya banyak berkeringat di kelas.
forecast|prakiraan|Check the weather forecast.|Cek prakiraan cuaca.
freezing|sangat dingin|This room is freezing.|Ruangan ini sangat dingin.`);

  pack("Waktu", "🕰️", `
month|bulan (waktu)|I stayed there for a month.|Saya tinggal di sana sebulan.
afternoon|sore|See you this afternoon.|Sampai jumpa sore ini.
midnight|tengah malam|He came home at midnight.|Dia pulang tengah malam.
weekday|hari kerja|I wake up early on a weekday.|Saya bangun pagi di hari kerja.
holiday|hari libur|Tomorrow is a holiday.|Besok hari libur.
century|abad|This temple is a century old.|Candi ini berumur satu abad.
moment|sebentar|Wait a moment, please.|Tolong tunggu sebentar.
past|masa lalu|Forget about the past.|Lupakan masa lalu.
once|satu kali|I met him once.|Saya bertemu dia satu kali.
twice|dua kali|I called you twice.|Saya meneleponmu dua kali.
recently|baru-baru ini|I moved here recently.|Saya pindah ke sini baru-baru ini.
eventually|pada akhirnya|You will understand eventually.|Pada akhirnya kamu akan mengerti.
still|masih|I am still hungry.|Saya masih lapar.
until|sampai|Wait here until five.|Tunggu di sini sampai jam lima.
during|selama|Don't talk during the test.|Jangan bicara selama ujian.
while|sambil|I listen to music while I cook.|Saya mendengarkan musik sambil memasak.
immediately|segera|Call me immediately.|Telepon saya segera.
rarely|jarang|I rarely drink soda.|Saya jarang minum soda.
daily|harian|Reading is my daily habit.|Membaca adalah kebiasaan harian saya.
ancient|kuno|We visited an ancient temple.|Kami mengunjungi candi kuno.`);

  pack("Gerakan", "🤸", `
open|membuka|Open the window.|Buka jendelanya.
close|menutup|Close the book.|Tutup bukunya.
push|mendorong|Push the door.|Dorong pintunya.
pull|menarik|Pull the rope.|Tarik talinya.
carry|membawa (mengangkat)|Can you carry this box?|Bisa bawakan kotak ini?
throw|melempar|Throw the ball to me.|Lempar bolanya ke saya.
catch|menangkap|Catch the ball!|Tangkap bolanya!
jump|melompat|How high can you jump?|Seberapa tinggi kamu bisa melompat?
climb|memanjat|He can climb that tree.|Dia bisa memanjat pohon itu.
fall|jatuh|Be careful, don't fall.|Hati-hati, jangan jatuh.
pick up|mengambil (dari bawah)|Please pick up your bag.|Tolong ambil tasmu.
put|menaruh|Put your phone here.|Taruh ponselmu di sini.
hold|memegang|Hold my hand.|Pegang tangan saya.
drop|menjatuhkan|Don't drop the plate.|Jangan jatuhkan piringnya.
touch|menyentuh|Don't touch the wire.|Jangan sentuh kabelnya.
hide|bersembunyi|The cat likes to hide.|Kucing itu suka bersembunyi.
follow|mengikuti|Follow that car.|Ikuti mobil itu.
enter|masuk|Knock before you enter.|Ketuk sebelum masuk.
stand|berdiri|Please stand in line.|Tolong berdiri dalam antrean.
lie down|berbaring|I want to lie down.|Saya ingin berbaring.`);

  pack("Berkomunikasi", "💬", `
ask|bertanya|Can I ask something?|Boleh saya bertanya sesuatu?
tell|memberi tahu|Tell me your name.|Beri tahu saya namamu.
talk|mengobrol|We talk every night.|Kami mengobrol setiap malam.
shout|berteriak|Don't shout at me.|Jangan berteriak kepada saya.
whisper|berbisik|They whisper in class.|Mereka berbisik di kelas.
laugh|tertawa|You make me laugh.|Kamu membuat saya tertawa.
smile|tersenyum|Smile for the camera.|Tersenyumlah ke kamera.
cry|menangis|Please don't cry.|Tolong jangan menangis.
hug|memeluk|I want to hug my mom.|Saya ingin memeluk ibu saya.
invite|mengundang|Let's invite our friends.|Ayo undang teman-teman kita.
apologize|meminta maaf|You should apologize to her.|Kamu sebaiknya meminta maaf kepadanya.
argue|berdebat|They always argue about money.|Mereka selalu berdebat soal uang.
forgive|memaafkan|Please forgive me.|Tolong maafkan saya.
believe|percaya|I believe you.|Saya percaya kamu.
trust|memercayai|You can trust me.|Kamu bisa memercayai saya.
joke|lelucon|That joke is not funny.|Lelucon itu tidak lucu.
complain|mengeluh|He likes to complain.|Dia suka mengeluh.
greet|menyapa|I greet my neighbor every day.|Saya menyapa tetangga setiap hari.
introduce|memperkenalkan|Let me introduce myself.|Izinkan saya memperkenalkan diri.
reply|membalas|Please reply to my message.|Tolong balas pesan saya.`);

  pack("Sifat orang", "🙂", `
friendly|ramah|The people here are friendly.|Orang-orang di sini ramah.
shy|pemalu|My sister is shy.|Saudara perempuan saya pemalu.
lazy|malas|Don't be lazy.|Jangan malas.
hardworking|pekerja keras|Her father is hardworking.|Ayahnya pekerja keras.
honest|jujur|Please be honest with me.|Tolong jujur kepada saya.
brave|berani|The little boy is brave.|Anak kecil itu berani.
polite|sopan|He is polite to everyone.|Dia sopan kepada semua orang.
rude|kasar (tidak sopan)|That question is rude.|Pertanyaan itu tidak sopan.
patient|sabar|My teacher is very patient.|Guru saya sangat sabar.
selfish|egois|Don't be so selfish.|Jangan terlalu egois.
generous|dermawan|My grandmother is generous.|Nenek saya dermawan.
clever|cerdik|That is a clever idea.|Itu ide yang cerdik.
stubborn|keras kepala|You are as stubborn as a goat.|Kamu keras kepala seperti kambing.
calm|tenang|Stay calm, please.|Tolong tetap tenang.
cheerful|periang|She is always cheerful.|Dia selalu periang.
serious|serius|Are you serious?|Kamu serius?
careful|hati-hati|Be careful on the road.|Hati-hati di jalan.
careless|ceroboh|He made a careless mistake.|Dia membuat kesalahan ceroboh.
humble|rendah hati|She is smart but humble.|Dia pintar tetapi rendah hati.
confident|percaya diri|I feel confident today.|Saya merasa percaya diri hari ini.`);

  pack("Isi hati", "💗", `
afraid|merasa takut|I am afraid of the dark.|Saya takut gelap.
surprised|terkejut|I was surprised by the news.|Saya terkejut oleh berita itu.
proud|bangga|Your parents are proud of you.|Orang tuamu bangga padamu.
lonely|kesepian|I feel lonely at night.|Saya merasa kesepian di malam hari.
jealous|cemburu|Are you jealous of him?|Kamu cemburu padanya?
disappointed|kecewa|I am disappointed with the result.|Saya kecewa dengan hasilnya.
confused|bingung|I am confused by this map.|Saya bingung dengan peta ini.
worried|cemas|My mother is worried about me.|Ibu saya cemas tentang saya.
embarrassed|malu|I was so embarrassed.|Saya malu sekali.
relaxed|santai|I feel relaxed at the beach.|Saya merasa santai di pantai.
grateful|bersyukur|I am grateful for my friends.|Saya bersyukur atas teman-teman saya.
hopeful|penuh harapan|We are hopeful about the future.|Kami penuh harapan tentang masa depan.
upset|kesal|Why are you upset?|Kenapa kamu kesal?
annoyed|jengkel|I am annoyed by the noise.|Saya jengkel dengan kebisingan itu.
curious|penasaran|I am curious about your story.|Saya penasaran dengan ceritamu.
interested|tertarik|I am interested in history.|Saya tertarik pada sejarah.
satisfied|puas|The customer is satisfied.|Pelanggannya puas.
guilty|merasa bersalah|I feel guilty about it.|Saya merasa bersalah soal itu.
homesick|rindu rumah|She is homesick.|Dia rindu rumah.
miss|merindukan|I miss my family.|Saya merindukan keluarga saya.`);

  pack("Menggambarkan benda", "📦", `
big|besar|They live in a big house.|Mereka tinggal di rumah besar.
small|kecil|My room is small.|Kamar saya kecil.
long|panjang|It was a long day.|Itu hari yang panjang.
heavy|berat|This bag is heavy.|Tas ini berat.
light|ringan|My laptop is light.|Laptop saya ringan.
wide|lebar|The river is wide.|Sungainya lebar.
narrow|sempit|This road is narrow.|Jalan ini sempit.
deep|dalam|The pool is deep.|Kolamnya dalam.
thick|tebal|That is a thick book.|Itu buku yang tebal.
thin|tipis|The paper is thin.|Kertasnya tipis.
strong|kuat|I like strong coffee.|Saya suka kopi yang kuat.
weak|lemah|The signal is weak here.|Sinyalnya lemah di sini.
new|baru|I have a new job.|Saya punya pekerjaan baru.
old|tua|This is an old building.|Ini gedung tua.
empty|kosong|My wallet is empty.|Dompet saya kosong.
soft|lembut|The bread is soft.|Rotinya lembut.
hard|keras|This chair is hard.|Kursi ini keras.
sharp|tajam|The knife is sharp.|Pisaunya tajam.
round|bulat|We sat at a round table.|Kami duduk di meja bulat.
broken|rusak|My phone is broken.|Ponsel saya rusak.`);

  pack("Kesehatan", "🩹", `
health|kesehatan|Sleep is good for your health.|Tidur baik untuk kesehatanmu.
medicine|obat|Take your medicine after lunch.|Minum obatmu setelah makan siang.
fever|demam|I have a fever.|Saya demam.
cough|batuk|I have a bad cough.|Batuk saya parah.
headache|sakit kepala|I have a headache.|Saya sakit kepala.
stomachache|sakit perut|She has a stomachache.|Dia sakit perut.
sore throat|sakit tenggorokan|I have a sore throat.|Saya sakit tenggorokan.
injury|cedera|His injury is not serious.|Cederanya tidak serius.
blood|darah|There is blood on your shirt.|Ada darah di bajumu.
bandage|perban|Put a bandage on it.|Pasang perban di situ.
nurse|perawat|The nurse helped me.|Perawat itu membantu saya.
allergy|alergi|I have a food allergy.|Saya punya alergi makanan.
pain|rasa sakit|The pain is gone.|Rasa sakitnya sudah hilang.
recover|sembuh|You will recover soon.|Kamu akan segera sembuh.
sneeze|bersin|Dust makes me sneeze.|Debu membuat saya bersin.
dizzy|pusing|I feel dizzy.|Saya merasa pusing.
healthy|sehat|Eat healthy food.|Makanlah makanan sehat.
exercise|berolahraga|I exercise three times a week.|Saya berolahraga tiga kali seminggu.
breathe|bernapas|Breathe slowly.|Bernapaslah pelan-pelan.
weight|berat badan|I want to lose weight.|Saya ingin menurunkan berat badan.`);

  pack("Uang", "💰", `
customer|pelanggan|The customer is waiting.|Pelanggannya sedang menunggu.
receipt|struk|Can I have the receipt?|Boleh saya minta struknya?
coin|koin|I found a coin on the street.|Saya menemukan koin di jalan.
borrow|meminjam|Can I borrow your pen?|Boleh saya meminjam pulpenmu?
lend|meminjamkan|Can you lend me some money?|Bisa kamu meminjamkan saya uang?
owe|berutang|I owe you one hundred thousand.|Saya berutang seratus ribu padamu.
spend|menghabiskan (uang)|I spend too much money on food.|Saya menghabiskan terlalu banyak uang untuk makanan.
earn|mendapat penghasilan|How much do you earn?|Berapa penghasilanmu?
salary|gaji|My salary comes on the first.|Gaji saya masuk tanggal satu.
debt|utang|He paid his debt.|Dia membayar utangnya.
bargain|menawar|You can bargain at the market.|Kamu bisa menawar di pasar.
sale|obral|These shoes are on sale.|Sepatu ini sedang obral.
refund|pengembalian uang|I want a refund.|Saya mau uang saya dikembalikan.
brand|merek|What brand is your phone?|Ponselmu merek apa?
cashier|kasir|Pay at the cashier.|Bayar di kasir.
account|rekening|I opened a bank account.|Saya membuka rekening bank.
tax|pajak|The price includes tax.|Harganya termasuk pajak.
rich|kaya|He wants to be rich.|Dia ingin kaya.
poor|miskin|They were poor but happy.|Mereka miskin tetapi bahagia.
worth|sepadan|It is worth the price.|Itu sepadan dengan harganya.`);

  pack("Sekolah", "✏️", `
pencil|pensil|I need a sharp pencil.|Saya butuh pensil tajam.
eraser|penghapus|Can I use your eraser?|Boleh saya pakai penghapusmu?
ruler|penggaris|Draw a line with a ruler.|Gambar garis dengan penggaris.
notebook|buku tulis|Write it in your notebook.|Tulis di buku tulismu.
paper|kertas|Give me a piece of paper.|Beri saya selembar kertas.
page|halaman|Open page twenty.|Buka halaman dua puluh.
lesson|pelajaran|Today's lesson is easy.|Pelajaran hari ini mudah.
subject|mata pelajaran|Math is my favorite subject.|Matematika mata pelajaran kesukaan saya.
grade|nilai|She got a good grade.|Dia mendapat nilai bagus.
exam|ujian|The exam is next week.|Ujiannya minggu depan.
classmate|teman sekelas|He is my classmate.|Dia teman sekelas saya.
lecture|kuliah|The lecture was two hours long.|Kuliahnya dua jam.
scholarship|beasiswa|I got a scholarship.|Saya mendapat beasiswa.
degree|gelar|She has a degree in physics.|Dia punya gelar fisika.
graduate|lulus|I will graduate this year.|Saya akan lulus tahun ini.
knowledge|pengetahuan|Knowledge is power.|Pengetahuan adalah kekuatan.
memorize|menghafal|I memorize twenty words a day.|Saya menghafal dua puluh kata sehari.
spell|mengeja|How do you spell your name?|Bagaimana ejaan namamu?
pronounce|melafalkan|How do you pronounce this word?|Bagaimana cara melafalkan kata ini?
translate|menerjemahkan|Please translate this sentence.|Tolong terjemahkan kalimat ini.`);

  pack("Dunia kerja", "🧑‍💼", `
boss|atasan|My boss is on vacation.|Atasan saya sedang berlibur.
employee|karyawan|She is a new employee.|Dia karyawan baru.
colleague|rekan kerja|I had lunch with a colleague.|Saya makan siang dengan rekan kerja.
company|perusahaan|He works for a big company.|Dia bekerja di perusahaan besar.
factory|pabrik|The factory makes shoes.|Pabrik itu membuat sepatu.
interview|wawancara|I have a job interview tomorrow.|Saya ada wawancara kerja besok.
hire|merekrut|They want to hire an engineer.|Mereka ingin merekrut insinyur.
quit|berhenti (dari pekerjaan)|Don't quit your job yet.|Jangan berhenti kerja dulu.
experience|pengalaman|I have two years of experience.|Saya punya pengalaman dua tahun.
skill|keterampilan|Speaking is an important skill.|Berbicara adalah keterampilan penting.
schedule|jadwal|My schedule is full.|Jadwal saya penuh.
task|tugas|This task is easy.|Tugas ini mudah.
team|tim|Our team is small.|Tim kami kecil.
leader|pemimpin|She is a good leader.|Dia pemimpin yang baik.
career|karier|I want a career in energy.|Saya ingin karier di bidang energi.
apply|melamar|I will apply for that job.|Saya akan melamar pekerjaan itu.
overtime|lembur|He works overtime every week.|Dia lembur setiap minggu.
retire|pensiun|My father will retire next year.|Ayah saya akan pensiun tahun depan.
goal|target|Set a clear goal.|Tetapkan target yang jelas.
success|kesuksesan|Hard work brings success.|Kerja keras membawa kesuksesan.`);

  pack("Teknologi", "💻", `
screen|layar|My screen is cracked.|Layar saya retak.
keyboard|papan ketik|This keyboard is noisy.|Papan ketik ini berisik.
charger|pengisi daya|I left my charger at home.|Pengisi daya saya tertinggal di rumah.
password|kata sandi|Never share your password.|Jangan pernah bagikan kata sandimu.
download|mengunduh|Download the file first.|Unduh berkasnya dulu.
upload|mengunggah|I will upload the video.|Saya akan mengunggah videonya.
device|perangkat|This device is new.|Perangkat ini baru.
search|mencari (informasi)|Search for it online.|Cari itu di internet.
click|mengeklik|Click the blue button.|Klik tombol biru.
delete|menghapus|Don't delete that file.|Jangan hapus berkas itu.
message|pesan|I got your message.|Saya menerima pesanmu.
headphones|headphone|Use headphones, please.|Tolong pakai headphone.
signal|sinyal|There is no signal here.|Tidak ada sinyal di sini.
connect|menghubungkan|Connect your phone to the speaker.|Hubungkan ponselmu ke pengeras suara.
turn on|menyalakan|Please turn on the light.|Tolong nyalakan lampunya.
turn off|mematikan|Turn off your phone.|Matikan ponselmu.
print|mencetak|I need to print my report.|Saya perlu mencetak laporan saya.
copy|menyalin|Copy the text here.|Salin teksnya di sini.
link|tautan|Send me the link.|Kirimi saya tautannya.
type|mengetik|I type very fast.|Saya mengetik sangat cepat.`);

  pack("Bepergian", "🧳", `
passport|paspor|Show me your passport.|Tunjukkan paspormu.
luggage|bagasi|My luggage is missing.|Bagasi saya hilang.
suitcase|koper|This suitcase is heavy.|Koper ini berat.
flight|penerbangan|My flight is at nine.|Penerbangan saya jam sembilan.
seat|kursi (di kendaraan)|Is this seat free?|Apakah kursi ini kosong?
passenger|penumpang|The bus has one passenger.|Bus itu punya satu penumpang.
delay|penundaan|There is a two-hour delay.|Ada penundaan dua jam.
reservation|pemesanan tempat|I have a reservation for two.|Saya punya pemesanan untuk dua orang.
check in|lapor masuk (hotel)|We can check in at two.|Kita bisa masuk hotel jam dua.
check out|keluar (hotel)|We check out tomorrow.|Kami keluar hotel besok.
tourist|turis|He looks like a tourist.|Dia terlihat seperti turis.
guide|pemandu|Our guide speaks Japanese.|Pemandu kami berbahasa Jepang.
souvenir|oleh-oleh|I bought a souvenir for you.|Saya membeli oleh-oleh untukmu.
view|pemandangan|The view is amazing.|Pemandangannya luar biasa.
destination|tempat tujuan|Bali is a popular destination.|Bali tempat tujuan yang populer.
local|setempat|Try the local food.|Cobalah makanan setempat.
explore|menjelajahi|Let's explore the old town.|Ayo jelajahi kota tua.
pack|mengemas|I need to pack my bag.|Saya perlu mengemas tas saya.
depart|berangkat (jadwal)|The trains depart every hour.|Keretanya berangkat setiap jam.
return|kembali|I will return on Monday.|Saya akan kembali hari Senin.`);

  pack("Acara dan masyarakat", "🎊", `
wedding|pernikahan|We went to a wedding.|Kami pergi ke pernikahan.
birthday|ulang tahun|Today is my birthday.|Hari ini ulang tahun saya.
party|pesta|The party starts at seven.|Pestanya mulai jam tujuh.
gift|hadiah|This gift is for you.|Hadiah ini untukmu.
celebrate|merayakan|We celebrate it every year.|Kami merayakannya setiap tahun.
culture|budaya|I love Javanese culture.|Saya suka budaya Jawa.
tradition|tradisi|It is a family tradition.|Itu tradisi keluarga.
religion|agama|We respect every religion.|Kami menghormati setiap agama.
pray|berdoa|I pray for my parents.|Saya berdoa untuk orang tua saya.
community|masyarakat|Our community is strong.|Masyarakat kami kuat.
volunteer|relawan|She is a volunteer.|Dia relawan.
law|hukum|Everyone must follow the law.|Semua orang harus menaati hukum.
government|pemerintah|The government built this road.|Pemerintah membangun jalan ini.
citizen|warga negara|I am an Indonesian citizen.|Saya warga negara Indonesia.
crime|kejahatan|Crime is low in this town.|Kejahatan rendah di kota ini.
thief|pencuri|The thief ran away.|Pencurinya kabur.
protect|melindungi|Protect your family.|Lindungi keluargamu.
peace|perdamaian|We all want peace.|Kita semua ingin perdamaian.
freedom|kebebasan|Freedom is important.|Kebebasan itu penting.
vote|memberikan suara|I will vote this year.|Saya akan memberikan suara tahun ini.`);

  pack("Berpikir", "🤔", `
think|berpikir|Let me think for a moment.|Biar saya berpikir sebentar.
know|tahu|I know the answer.|Saya tahu jawabannya.
remember|mengingat|I remember your face.|Saya mengingat wajahmu.
forget|melupakan|Don't forget me.|Jangan lupakan saya.
decide|memutuskan|You have to decide now.|Kamu harus memutuskan sekarang.
guess|menebak|Guess how old I am.|Tebak berapa umur saya.
imagine|membayangkan|Imagine a quiet beach.|Bayangkan pantai yang sepi.
realize|menyadari|Did you realize your mistake?|Apakah kamu menyadari kesalahanmu?
wonder|bertanya-tanya|I wonder where he is.|Saya bertanya-tanya dia di mana.
consider|mempertimbangkan|Please consider my idea.|Tolong pertimbangkan ide saya.
compare|membandingkan|Compare the two graphs.|Bandingkan kedua grafik itu.
prefer|lebih suka|I prefer tea to coffee.|Saya lebih suka teh daripada kopi.
doubt|meragukan|I doubt it.|Saya meragukannya.
expect|mengharapkan|I expect good news.|Saya mengharapkan kabar baik.
suggest|menyarankan|Can you suggest a good book?|Bisa kamu menyarankan buku bagus?
recommend|merekomendasikan|I recommend this place.|Saya merekomendasikan tempat ini.
notice|memperhatikan|Did you notice her new hair?|Apakah kamu memperhatikan rambut barunya?
recognize|mengenali|I didn't recognize you.|Saya tidak mengenalimu.
convince|meyakinkan|You can't convince me.|Kamu tidak bisa meyakinkan saya.
focus|fokus|Focus on one thing.|Fokus pada satu hal.`);

  pack("Kata penghubung", "🔗", `
although|walaupun|Although it was late, we kept working.|Walaupun sudah larut, kami terus bekerja.
however|akan tetapi|It is cheap. However, it is not good.|Itu murah. Akan tetapi, tidak bagus.
therefore|oleh karena itu|It was hot. Therefore, we added a fan.|Suhunya panas. Oleh karena itu, kami menambah kipas.
besides|selain itu|It is far. Besides, I am tired.|Itu jauh. Selain itu, saya lelah.
instead|sebagai gantinya|There was no tea, so I had water instead.|Tidak ada teh, jadi sebagai gantinya saya minum air.
unless|kecuali kalau|I won't go unless you come.|Saya tidak akan pergi kecuali kalau kamu ikut.
otherwise|kalau tidak|Hurry, otherwise we will be late.|Cepat, kalau tidak kita terlambat.
according to|menurut|According to the news, it will rain.|Menurut berita, akan turun hujan.
in addition|sebagai tambahan|In addition, we need more time.|Sebagai tambahan, kita butuh lebih banyak waktu.
meanwhile|sementara itu|Meanwhile, I cooked dinner.|Sementara itu, saya memasak makan malam.
as soon as|begitu|Call me as soon as you arrive.|Telepon saya begitu kamu tiba.
whether|apakah (ya atau tidak)|I don't know whether he is home.|Saya tidak tahu apakah dia di rumah.
as well|juga|I want some rice as well.|Saya mau nasi juga.
except|kecuali|Everyone came except Budi.|Semua orang datang kecuali Budi.
without|tanpa|I can't live without music.|Saya tidak bisa hidup tanpa musik.
through|melalui|We walked through the forest.|Kami berjalan melalui hutan.
against|melawan|Our team played against yours.|Tim kami bermain melawan timmu.
toward|ke arah|She walked toward the door.|Dia berjalan ke arah pintu.
among|di tengah-tengah|He was happy among his friends.|Dia senang di tengah-tengah temannya.
such as|seperti|I like fruit such as mangoes.|Saya suka buah seperti mangga.`);

  pack("Kata kerja gabungan", "🧩", `
get up|bangkit dari tempat tidur|I get up at five.|Saya bangkit dari tempat tidur jam lima.
give up|menyerah|Never give up.|Jangan pernah menyerah.
find out|mencari tahu|I want to find out the truth.|Saya ingin mencari tahu kebenarannya.
look after|merawat|She has to look after her brother.|Dia harus merawat adiknya.
run out of|kehabisan|We will run out of rice soon.|Kita akan segera kehabisan beras.
come back|pulang kembali|Please come back soon.|Tolong segera kembali.
go out|pergi keluar|Let's go out tonight.|Ayo keluar malam ini.
grow up|tumbuh besar|Children grow up fast.|Anak-anak tumbuh besar dengan cepat.
hang out|nongkrong|We hang out every weekend.|Kami nongkrong setiap akhir pekan.
put off|menunda|Don't put off your homework.|Jangan tunda pekerjaan rumahmu.
take off|melepas|Take off your shoes, please.|Tolong lepas sepatumu.
throw away|membuang|Don't throw away the box.|Jangan buang kotaknya.
work out|latihan fisik|I work out at the gym.|Saya latihan fisik di gym.
calm down|menenangkan diri|Calm down and breathe.|Tenangkan dirimu dan bernapaslah.
carry on|melanjutkan|Carry on, you are doing well.|Lanjutkan, kamu sudah bagus.
show up|muncul|He didn't show up yesterday.|Dia tidak muncul kemarin.
slow down|memperlambat|Slow down, please.|Tolong pelan sedikit.
speak up|bicara lebih keras|Speak up, I can't hear you.|Bicara lebih keras, saya tidak dengar.
figure out|memahami (setelah dicari)|I can't figure out this problem.|Saya tidak bisa memahami masalah ini.
get along|akur|I get along with my roommate.|Saya akur dengan teman sekamar saya.`);

  pack("Lingkungan dan energi", "♻️", `
environment|lingkungan|We must protect the environment.|Kita harus melindungi lingkungan.
pollution|polusi|Air pollution is a big problem.|Polusi udara adalah masalah besar.
waste|limbah|The factory waste is dangerous.|Limbah pabrik itu berbahaya.
recycle|mendaur ulang|We recycle paper at school.|Kami mendaur ulang kertas di sekolah.
energy|energi|This lamp saves energy.|Lampu ini menghemat energi.
solar panel|panel surya|We put a solar panel on the roof.|Kami memasang panel surya di atap.
electricity|listrik|The electricity went out.|Listriknya padam.
fuel|bahan bakar|The car needs fuel.|Mobilnya butuh bahan bakar.
reduce|mengurangi|We need to reduce the cost.|Kita perlu mengurangi biayanya.
reuse|memakai ulang|You can reuse this bag.|Kamu bisa memakai ulang tas ini.
climate|iklim|The climate is changing.|Iklimnya sedang berubah.
damage|kerusakan|The damage is not serious.|Kerusakannya tidak serius.
destroy|menghancurkan|The fire can destroy the house.|Api itu bisa menghancurkan rumahnya.
soil|tanah|The soil here is good.|Tanah di sini bagus.
harvest|panen|The rice harvest was good.|Panen padinya bagus.
plant|tanaman|Water the plant every day.|Siram tanamannya setiap hari.
nature|alam|I love being in nature.|Saya suka berada di alam.
smoke|asap|I can see smoke over there.|Saya melihat asap di sana.
renewable|terbarukan|Wind is a renewable energy source.|Angin adalah sumber energi terbarukan.
source|sumber|The sun is a source of energy.|Matahari adalah sumber energi.`);

  pack("Keluarga besar", "👪", `
husband|suami|Her husband is a pilot.|Suaminya seorang pilot.
wife|istri|His wife is from Solo.|Istrinya dari Solo.
son|anak laki-laki|Their son is five years old.|Anak laki-laki mereka berumur lima tahun.
daughter|anak perempuan|My daughter loves cats.|Anak perempuan saya suka kucing.
uncle|paman|My uncle lives in Malang.|Paman saya tinggal di Malang.
aunt|bibi|My aunt is a good cook.|Bibi saya pandai memasak.
cousin|sepupu|I have a cousin in Jakarta.|Saya punya sepupu di Jakarta.
nephew|keponakan laki-laki|My nephew likes robots.|Keponakan laki-laki saya suka robot.
grandparents|kakek dan nenek|I visit my grandparents often.|Saya sering mengunjungi kakek dan nenek.
adult|orang dewasa|You are an adult now.|Kamu sudah dewasa sekarang.
teenager|remaja|Every teenager needs a friend.|Setiap remaja butuh teman.
relationship|hubungan|They have a good relationship.|Hubungan mereka baik.
marriage|perkawinan|Marriage is a big decision.|Perkawinan adalah keputusan besar.
birth|kelahiran|We celebrated the birth of the baby.|Kami merayakan kelahiran bayinya.
childhood|masa kecil|I had a happy childhood.|Masa kecil saya bahagia.
respect|menghormati|Respect your parents.|Hormati orang tuamu.
support|mendukung|My friends always support me.|Teman-teman saya selalu mendukung saya.
depend on|bergantung pada|I depend on my brother.|Saya bergantung pada saudara laki-laki saya.
share|berbagi|Let's share this pizza.|Ayo berbagi pizza ini.
single|lajang|He is still single.|Dia masih lajang.`);

  pack("Bengkel dan elektronika", "🔧", `
wire|kabel|The red wire is broken.|Kabel merahnya putus.
fuse|sekring|Change the fuse first.|Ganti sekringnya dulu.
tool|perkakas|I need a better tool.|Saya butuh perkakas yang lebih bagus.
screwdriver|obeng|Pass me the screwdriver.|Tolong ambilkan obengnya.
solder|menyolder|Can you solder this wire?|Bisa kamu menyolder kabel ini?
heat sink|pendingin (logam)|The heat sink is too small.|Pendinginnya terlalu kecil.
load|beban|We tested it with a full load.|Kami mengujinya dengan beban penuh.
power supply|catu daya|The power supply is off.|Catu dayanya mati.
short circuit|korsleting|A short circuit burned the board.|Korsleting membakar papannya.
ground|pentanahan|Connect this pin to ground.|Hubungkan pin ini ke ground.
frequency|frekuensi|The switching frequency is high.|Frekuensi pensakelarannya tinggi.
switch|sakelar|Press the switch slowly.|Tekan sakelarnya pelan-pelan.
safety|keselamatan|Safety comes first.|Keselamatan yang utama.
melt|meleleh|The plastic will melt.|Plastiknya akan meleleh.
overheat|kepanasan (mesin)|The motor can overheat.|Motornya bisa kepanasan.
spark|percikan api|I saw a spark near the battery.|Saya melihat percikan api dekat baterai.
plug|steker|Pull out the plug.|Cabut stekernya.
socket|stopkontak|The socket is behind the desk.|Stopkontaknya di belakang meja.
resistance|hambatan|Measure the resistance again.|Ukur lagi hambatannya.
repair|memperbaiki|Can you repair my laptop?|Bisa kamu memperbaiki laptop saya?`);

  pack("Bahasa kampus", "🎓", `
research|penelitian|My research is about batteries.|Penelitian saya tentang baterai.
method|metode|We used a simple method.|Kami memakai metode sederhana.
analyze|menganalisis|We need to analyze the data.|Kita perlu menganalisis datanya.
evidence|bukti|There is no evidence for that.|Tidak ada bukti untuk itu.
theory|teori|The result fits the theory.|Hasilnya cocok dengan teori.
reference|rujukan|Add one more reference.|Tambahkan satu rujukan lagi.
summary|ringkasan|Write a short summary.|Tulis ringkasan pendek.
chapter|bab|I finished chapter three.|Saya menyelesaikan bab tiga.
discuss|membahas|Let's discuss the results.|Ayo bahas hasilnya.
define|mendefinisikan|Define the problem first.|Definisikan masalahnya dulu.
design|merancang|We design the circuit ourselves.|Kami merancang rangkaiannya sendiri.
develop|mengembangkan|They develop new software.|Mereka mengembangkan perangkat lunak baru.
achieve|mencapai|We want to achieve our target.|Kami ingin mencapai target kami.
accurate|akurat|The sensor is accurate.|Sensornya akurat.
average|rata-rata|The average is twenty-four.|Rata-ratanya dua puluh empat.
error|galat|The error is below two percent.|Galatnya di bawah dua persen.
prove|membuktikan|Can you prove it?|Bisa kamu membuktikannya?
assume|mengasumsikan|We assume the load is constant.|Kami mengasumsikan bebannya tetap.
reliable|andal|The system is reliable.|Sistemnya andal.
improvement|perbaikan|This is a big improvement.|Ini perbaikan besar.`);

  pack("Bumbu obrolan", "✨", `
actually|sebenarnya|Actually, I don't like it.|Sebenarnya, saya tidak suka itu.
probably|kemungkinan besar|He is probably at home.|Kemungkinan besar dia di rumah.
definitely|pasti|I will definitely come.|Saya pasti datang.
especially|terutama|I love fruit, especially mangoes.|Saya suka buah, terutama mangga.
exactly|tepat sekali|That is exactly what I mean.|Itu tepat sekali maksud saya.
completely|sepenuhnya|I completely agree.|Saya sepenuhnya setuju.
almost|hampir|I almost fell.|Saya hampir jatuh.
quite|cukup|The test was quite easy.|Ujiannya cukup mudah.
hardly|nyaris tidak|I can hardly hear you.|Saya nyaris tidak bisa mendengarmu.
certainly|tentu saja|Certainly, I can help.|Tentu saja, saya bisa membantu.
obviously|jelas sekali|He is obviously tired.|Jelas sekali dia lelah.
honestly|sejujurnya|Honestly, I forgot.|Sejujurnya, saya lupa.
luckily|untungnya|Luckily, nobody was hurt.|Untungnya, tidak ada yang terluka.
unfortunately|sayangnya|Unfortunately, the shop is closed.|Sayangnya, tokonya tutup.
apparently|rupanya|Apparently, the class was canceled.|Rupanya, kelasnya dibatalkan.
basically|pada dasarnya|It is basically the same.|Pada dasarnya itu sama.
gradually|berangsur-angsur|My English is gradually improving.|Bahasa Inggris saya berangsur-angsur membaik.
seriously|dengan serius|I take my study seriously.|Saya menjalani kuliah dengan serius.
personally|secara pribadi|Personally, I prefer the blue one.|Secara pribadi, saya lebih suka yang biru.
anyway|omong-omong|Anyway, how are you?|Omong-omong, apa kabarmu?`);

  return packs;
})();

if (typeof module !== "undefined") module.exports = VOCAB;
