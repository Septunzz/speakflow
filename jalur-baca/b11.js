BAB_BACA.add(11, {
teori: `
## Simpulan, satu langkah dari bacaan
Soal simpulan memakai kata *infer*, *imply*, *suggest*, atau *most likely*. Jawabannya tidak tertulis langsung, tetapi pasti benar kalau kalimat di bacaan benar.
> Bacaan: *Only two of the nine ships returned.* | Simpulan yang benar: tujuh kapal tidak kembali. Simpulan yang salah: tujuh kapal tenggelam karena badai. Badai tidak ada di bacaan.
Jaraknya selalu pendek, hanya satu langkah. Kalau kamu butuh dua atau tiga dugaan untuk sampai ke sebuah pilihan, pilihan itu salah.
## Empat jalan menuju simpulan
| Jalan | Kalimat di bacaan | Simpulannya |
| Membalik | Unlike other owls, this one hunts by day | Burung hantu lain berburu malam hari |
| Waktu | It was not until 1920 that women could vote | Sebelum 1920 perempuan tidak bisa memilih |
| Hitungan | The price fell from ten dollars to one | Barangnya menjadi jauh lebih murah |
| Sebab akibat | Since the soil is frozen, no trees grow | Pohon membutuhkan tanah yang tidak beku |
## Kata yang membawa simpulan
- *Unlike, whereas, while*: yang satu begini, jadi yang lain sebaliknya.
- *Not until, no longer, once, at first*: keadaannya berbeda di waktu lain.
- *Only, even, hardly*: ada batas yang tidak diucapkan.
- *Surprisingly, unexpectedly*: orang semula mengira sebaliknya.
## Langkahnya
1. Cari kalimat yang membahas topik soalnya.
2. Tanyakan: kalau kalimat ini benar, apa yang pasti ikut benar?
3. Uji tiap pilihan dengan pertanyaan: mungkinkah pilihan ini salah, padahal bacaannya benar? Kalau mungkin, coret.
4. Pilih yang paling aman. Biasanya kalimatnya hati-hati, memakai *some*, *may*, *probably*, atau *at least one*.
## Simpulan dan rincian
Di soal rincian, kamu bisa menunjuk kata yang artinya sama dengan jawabannya. Di soal simpulan, kamu menunjuk kalimat yang memaksa jawabannya benar. Dua-duanya tetap harus punya kalimat bukti. Kalau jarimu tidak bisa menunjuk kalimatnya, jangan dipilih.
Simpulan juga bisa bertumpu pada dua kalimat yang digabungkan. Baca keduanya sebelum memutuskan.
## Jebakan
- Simpulan yang masuk akal di dunia nyata, tetapi tidak didukung bacaan. Ini jebakan yang paling sering memakan korban.
- Kata mutlak seperti *all*, *never*, *only*, *the first*. Satu kata itu menuntut bukti yang sangat kuat.
- Pilihan yang hanya mengulang isi bacaan tentang hal lain. Simpulannya harus menjawab topik yang ditanyakan.
`,
contoh: `
# Sejarah | The Library That Chained Its Books
> In the library of Hereford, England, every book from before 1700 is fastened to the shelf by an iron chain.|Di perpustakaan Hereford, Inggris, setiap buku dari sebelum 1700 diikat ke rak dengan rantai besi.
+ A single volume, copied by hand on the skins of sheep, once cost as much as a small farm.|Satu jilid buku, yang disalin dengan tangan di atas kulit domba, dulu seharga sebuah lahan pertanian kecil.
+ The chains were no longer added after printed books had become common.|Rantainya tidak lagi dipasang sesudah buku cetak menjadi umum.
~ chain = rantai
~ shelf = rak
~ volume = jilid buku
? simpul | What can be inferred about printed books?
@ 2,3
= They were less valuable than handwritten ones.
- They were too heavy for a chain.
- They were read only by farmers.
- They were kept outside the library.
! Buku tulisan tangan dirantai karena seharga lahan pertanian. Rantai *were no longer added after printed books had become common*. Kalau buku cetak tidak perlu dirantai, berarti nilainya lebih rendah.
& no longer added after printed books had become common => less valuable
% UI.3 Berat buku tidak dibahas. Rantai dilepas karena harganya, tidak karena beratnya.
% WR.2 Lahan pertanian hanya ukuran harga. Petani tidak disebut membaca buku.
% UI.3 Tidak dirantai tidak berarti disimpan di luar. Tempatnya tidak disebut.
? simpul | What does the passage imply about the chains?
@ 1,2
= They were meant to prevent theft.
- They were cheaper than shelves.
- They were made by the copiers.
- They were added to every book in England.
! Kalimat 1 berkata bukunya *fastened to the shelf by an iron chain*, dan kalimat 2 berkata harganya setara lahan pertanian. Barang semahal itu diikat supaya tidak dibawa pergi orang.
& fastened to the shelf by an iron chain => prevent theft
% UI.1 Harga rantai dan harga rak tidak dibandingkan di kalimat mana pun.
% UI.2 Penyalin menulis di kulit domba. Siapa pembuat rantainya tidak disebut.
% EX.1 Yang dibicarakan satu perpustakaan di Hereford, tidak semua buku di Inggris.
`,
latih: `
# Biologi | The Cuttlefish at Night
> A cuttlefish can match the color and even the texture of the sea floor in less than a second.|Sotong bisa menyamai warna dan bahkan tekstur dasar laut dalam waktu kurang dari satu detik.
+ Surprisingly, its eyes contain only one kind of light receptor, which means that it cannot tell one color from another.|Yang mengejutkan, matanya hanya punya satu jenis penerima cahaya, yang berarti ia tidak bisa membedakan satu warna dari yang lain.
> Divers who used red lamps, which the animal does not notice, found that it also changes its pattern in complete darkness.|Penyelam yang memakai lampu merah, yang tidak disadari hewan itu, menemukan bahwa ia juga mengubah polanya dalam kegelapan total.
+ Unlike its relative the giant octopus, it usually lives for no more than two years.|Berbeda dengan kerabatnya, gurita raksasa Pasifik, ia biasanya hidup tidak lebih dari dua tahun.
~ texture = tekstur, halus kasarnya permukaan
~ receptor = penerima
~ relative = kerabat
? simpul | What did scientists probably expect about the cuttlefish?
@ 2
= That it could see colors
- That it lived on the surface
- That it changed very slowly
- That it had only one eye
! Kalimat 2 dimulai dengan *Surprisingly*, jadi kenyataannya berlawanan dengan dugaan. Kenyataannya *it cannot tell one color from another*, maka dugaan semula adalah ia bisa melihat warna.
& Surprisingly, its eyes contain only one kind of light receptor => expect
& it cannot tell one color from another => could see colors
% OPP.1 Ia meniru dasar laut, *the sea floor*, jadi tidak ada alasan menduga ia hidup di permukaan.
% UI.1 Cepatnya perubahan disebut sebagai fakta, tanpa kata yang menunjukkan kejutan.
% HT.2 Yang satu jenis penerima cahayanya, tidak matanya. Bacaannya menulis *eyes*.
? simpul | Why did the divers use red lamps?
@ 3
= So that the animal would act naturally
- So that the animal would change to red
- So that other divers could find them
- So that the lamps would last all night
! Anak kalimatnya memberi kunci: lampu merah adalah cahaya *which the animal does not notice*. Kalau hewannya tidak sadar ada cahaya, ia bertingkah seperti biasa dalam gelap.
& which the animal does not notice => act naturally
% OPP.3 Hewan itu tidak menyadari lampunya, jadi tidak mungkin menirunya.
% UI.3 Penyelam lain tidak disebut. Alasannya menyangkut hewan yang diamati.
% UI.3 Lamanya lampu menyala tidak disebut di bacaan.
? simpul | What is implied about the giant octopus?
@ 4
= It can live longer than two years.
- It cannot change its pattern at night.
- It is hunted by the cuttlefish.
- It is not related to the cuttlefish.
! *Unlike* membalik keterangannya: sotong hidup *no more than two years*, berbeda dengan gurita. Jadi gurita raksasa bisa hidup lebih lama dari itu.
& Unlike its relative the giant octopus, it usually lives for no more than two years => live longer than two years
% UI.4 Perbedaan yang disebut hanya umurnya. Pola gurita di malam hari tidak dibahas.
% UI.4 Perburuan antara keduanya tidak pernah disebut.
% OPP.4 Gurita disebut *its relative*, jadi keduanya berkerabat.
# Sejarah | The Town That Moved
> By 1919 the iron mines of Hibbing, Minnesota, had grown so close to the houses that the company offered to move the whole town three kilometers south.|Pada 1919 tambang besi di Hibbing, Minnesota, sudah begitu dekat dengan rumah-rumah sehingga perusahaannya menawarkan untuk memindahkan seluruh kota tiga kilometer ke selatan.
+ Nearly two hundred buildings, among them a hotel, were lifted onto logs and pulled by horses and tractors.|Hampir dua ratus bangunan, termasuk sebuah hotel, diangkat ke atas batang kayu dan ditarik oleh kuda dan traktor.
+ Some families are said to have cooked dinner while their kitchens rolled along the road.|Beberapa keluarga konon memasak makan malam sementara dapurnya bergulir di sepanjang jalan.
> The company also paid for a new school with crystal lamps, which still hang there today.|Perusahaannya juga membayar sekolah baru dengan lampu kristal, yang masih tergantung di sana sampai sekarang.
~ mine = tambang
~ log = batang kayu
~ crystal = kristal
? simpul | What can be inferred about the ground under the old town?
@ 1
= It contained iron.
- It was too wet to build on.
- It was sold to the hotel.
- It was covered with forest.
! Tambangnya *had grown so close to the houses*, lalu perusahaan tambang mau membayar mahal supaya kotanya pindah. Itu hanya masuk akal kalau tanah di bawah kota juga berisi besi.
& the iron mines of Hibbing, Minnesota, had grown so close to the houses => It contained iron
% UI.1 Tanah yang basah tidak disebut. Yang mendekat adalah tambangnya.
% WR.2 Hotel adalah salah satu bangunan yang ikut dipindahkan.
% UI.2 Batang kayu dipakai untuk menggulingkan rumah. Hutan di kota itu tidak disebut.
? simpul | What does the passage suggest about the move?
@ 2,3
= Some buildings were still lived in on the way.
- Many buildings fell apart before they arrived.
- The families had to build new kitchens first.
- The horses were later replaced by trains.
! Kalimat 3 berkata keluarga *cooked dinner while their kitchens rolled along the road*. Orang yang memasak di dapur yang sedang bergerak berarti masih tinggal di rumah itu selama perjalanan.
& cooked dinner while their kitchens rolled along the road => still lived in on the way
% UI.2 Rumah yang hancur tidak disebut. Bangunannya dikatakan diangkat dan ditarik.
% OPP.3 Dapur lamanya ikut bergerak, jadi tidak perlu membuat yang baru lebih dulu.
% UI.2 Kereta api tidak disebut. Penariknya kuda dan traktor.
? simpul | What can be inferred about the mining company?
@ 1,4
= It was willing to spend a large sum.
- It was forced by law to leave the town.
- It soon closed all of its mines.
- It was owned by the families of the town.
! Perusahaan itu menawarkan memindahkan seluruh kota dan *also paid for a new school with crystal lamps*. Dua pengeluaran besar ini menunjukkan ia rela membayar mahal.
& also paid for a new school with crystal lamps => willing to spend a large sum
% OPP.1 Perusahaannya *offered*, menawarkan sendiri. Paksaan hukum tidak disebut.
% OPP.1 Tambangnya justru sedang meluas, sampai mendekati rumah-rumah.
% UI.1 Pemilik perusahaan tidak disebut. Keluarga hanya penghuni rumahnya.
`,
ujian: `
# Seni | The Painter Who Lost His Colors
> An American painter, known for his brilliant use of color, was injured in a car accident at the age of sixty-five.|Seorang pelukis Amerika, yang dikenal karena pemakaian warnanya yang cemerlang, cedera dalam kecelakaan mobil pada umur enam puluh lima tahun.
+ His eyes were unharmed, yet from that day he saw the world only in shades of gray.|Matanya tidak cedera, tetapi sejak hari itu ia melihat dunia hanya dalam tingkatan abu-abu.
+ Tomatoes looked black, and he closed his eyes when he ate.|Tomat tampak hitam, dan ia memejamkan mata ketika makan.
> At first he painted nothing, but after some months he began to work in black and white, and critics praised the new pictures without knowing the reason for the change.|Awalnya ia tidak melukis apa pun, tetapi sesudah beberapa bulan ia mulai berkarya dalam hitam putih, dan para kritikus memuji gambar barunya tanpa tahu sebab perubahannya.
+ When a doctor later offered a possible treatment, he refused it.|Ketika kemudian seorang dokter menawarkan kemungkinan pengobatan, ia menolaknya.
~ injured = cedera
~ shade = tingkatan warna
~ critic = kritikus
? simpul | What can be inferred about the cause of the loss of color?
@ 2
= It lay in the brain.
- It was a disease of the eye.
- It was caused by old paint.
- It had begun in childhood.
! Kalimat 2 menyingkirkan satu kemungkinan: *His eyes were unharmed, yet* ia tidak lagi melihat warna sejak kecelakaan. Kalau matanya baik, yang cedera adalah bagian yang mengolah penglihatan, yaitu otak.
& His eyes were unharmed => It lay in the brain
% OPP.2 Bacaannya berkata matanya tidak cedera, jadi sebabnya tidak ada di mata.
% UI.1 Cat tidak disebut sebagai penyebab. Perubahannya dimulai dari kecelakaan.
% OPP.1 Sebelumnya ia dikenal karena warnanya. Hilangnya baru pada umur enam puluh lima.
? simpul | Why did the painter probably close his eyes at meals?
@ 3
= His food looked unpleasant to him.
- He was thinking about his next work.
- The light hurt him after the accident.
- He wished to forget the accident.
! Kalimat 3 menggabungkan dua hal: *Tomatoes looked black, and he closed his eyes when he ate*. Makanan berwarna hitam tidak mengundang selera, jadi ia memilih tidak melihatnya.
& Tomatoes looked black => His food looked unpleasant
% UI.3 Memikirkan lukisan tidak disebut. Yang ada di kalimatnya warna makanan.
% UI.2 Mata yang sakit karena cahaya tidak disebut, dan matanya tidak cedera.
% UI.3 Melupakan kecelakaan adalah dugaan. Kalimatnya hanya bicara tentang tomat.
? simpul | What does the refusal of the treatment suggest?
@ 4,5
= He had learned to accept his new vision.
- He did not trust the doctor at all.
- He could no longer pay for a doctor.
- He had already recovered his colors.
! Ia sudah berkarya lagi *in black and white* dan karyanya dipuji. Lalu ia menolak pengobatan. Orang yang menolak dikembalikan seperti semula berarti sudah menerima keadaannya sekarang.
& he refused it => accept his new vision
% UI.5 Rasa tidak percaya kepada dokter tidak disebut sebagai alasannya.
% UI.5 Biaya pengobatan tidak pernah disebut di bacaan.
% OPP.4 Kalau warnanya sudah kembali, dokter tidak perlu menawarkan pengobatan.
# Ilmu bumi | Water Older Than the Pyramids
> Beneath the eastern Sahara lies an enormous body of water that fell as rain more than ten thousand years ago, when the region was green.|Di bawah Sahara timur terdapat kumpulan air raksasa yang turun sebagai hujan lebih dari sepuluh ribu tahun yang lalu, ketika daerah itu hijau.
+ Libya began to pump it to the cities of the coast in the 1980s.|Libya mulai memompanya ke kota-kota di pantai pada 1980-an.
+ Since hardly any rain falls there now, every liter that is taken out is lost for good.|Karena sekarang hampir tidak ada hujan di sana, tiap liter yang diambil hilang untuk selamanya.
~ enormous = raksasa
~ pump = memompa
~ for good = untuk selamanya
? simpul | What can be inferred about the climate of the region?
@ 1,3
= It was once much wetter.
- It has never changed.
- It is colder than the coast.
- It will soon be green again.
! Dulu airnya *fell as rain* ketika daerah itu *green*, dan sekarang *hardly any rain falls there*. Dua keadaan ini dibandingkan menghasilkan satu simpulan, yaitu dulu jauh lebih basah.
& when the region was green => once much wetter
% OPP.1 Dari hijau menjadi hampir tanpa hujan jelas sebuah perubahan.
% UI.2 Suhu tidak disebut. Pantai hanya tujuan airnya dialirkan.
% UI.3 Masa depan iklimnya tidak dibahas, dan hujannya sekarang hampir tidak ada.
? simpul | What does the passage imply about the supply of water?
@ 3
= It will one day run out.
- It is not safe to drink.
- It is growing each year.
- It is shared by all of Africa.
! Kalimat 3 berkata tiap liter yang diambil *is lost for good*, karena tidak ada hujan yang menggantinya. Persediaan yang terus diambil dan tidak pernah terisi lama-lama habis.
& every liter that is taken out is lost for good => one day run out
% UI.2 Keamanan airnya tidak disebut. Airnya malah dialirkan ke kota-kota.
% OPP.3 Hujan hampir tidak ada, jadi airnya tidak bertambah.
% EX.2 Yang disebut hanya Libya dan kotanya. Seluruh Afrika terlalu jauh.
`
});
