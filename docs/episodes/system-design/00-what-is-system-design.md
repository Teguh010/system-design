# System Design · EP 00 · What is System Design?

**The Classroom · System Design Fundamentals** · 10:38 · 7 scene · 48 beat · YouTube 16:9 Hybrid

[Director](http://localhost:3000/prototype/director/sd-00/) · [Silabus](../../kurikulum.md) · [Panduan produksi](../../../PLAN.md) · [Versi singkat](00-peta-kelas.md)

Baca hanya kutipan. Jalankan dua simulasi untuk pesanan yang sama. Waktu simpan satu detik dan waktu kirim empat detik adalah ilustrasi. Waktu jaringan dan pencatatan tugas diabaikan. Nomor pesanan mengonfirmasi pencatatan pesanan, bukan keberhasilan pembayaran.

**Tujuan kelas.** Penonton bisa membaca peta Vision Store, menjelaskan alasan memisahkan pekerjaan, dan menguji apakah aturan di satu HP cukup untuk melindungi stok bersama. Pembahasan teknis pemesanan serentak dilanjutkan di EP 20.

## 01 · Kenalan dengan Vision Store · 00:00–01:48

**01.1 · 00:00 · 13 detik** [Instructor] — Tatap kamera. Tekankan bahwa kita akan memakai satu studi kasus sepanjang kelas.

> Oke, di kelas ini kita akan belajar tentang System Design. Nah, supaya lebih gampang dipahami, sepanjang kelas ini kita akan pakai satu studi kasus yang sama.

**01.2 · 00:13 · 16 detik** [Visual] — Tunjuk layar HP. Ikuti pilihan ukuran, keranjang, lalu pembayaran.

> Di sini saya punya sebuah aplikasi toko sepatu online yang namanya Vision Store. Di aplikasi ini, kita bisa lihat katalog sepatu, pilih ukuran, masukin sepatu ke keranjang, sampai melakukan pembayaran.

**01.3 · 00:29 · 13 detik** [Visual] — Ikuti diagram dari HP ke bagian lain saat peta terbentuk.

> Nah, di kelas ini kita akan belajar gimana cara ngerancang sistem di balik aplikasi ini. Kita mulai dari rancangan sederhana, lalu kita kembangkan supaya bisa melayani jutaan pengguna.

**01.4 · 00:42 · 8 detik** [Instructor] — Tatap kamera. Beri jeda setelah bertanya.

> Tapi sebelum kita masuk lebih jauh, kita perlu pahami dulu, sebenarnya apa sih System Design itu?

**01.5 · 00:50 · 14 detik** [Hybrid] — Tunjuk kebutuhan pengguna, komponen, lalu alur komunikasi.

> System Design itu proses merancang bagaimana sebuah sistem bekerja. Kita mulai dari memahami kebutuhan pengguna, kemudian menentukan komponen apa saja yang kita butuhkan dan bagaimana komponen-komponen tersebut saling berkomunikasi.

**01.6 · 01:04 · 14 detik** [Hybrid] — Tunjuk dua tempat Andi bisa lihat nomor pesanannya.

> Misalnya, Andi baru aja pesan sepatu di Vision Store. Biar Andi tahu pesanannya udah masuk, kita tampilin nomor pesanannya di HP. Kita juga kirim salinannya lewat email.

**01.7 · 01:18 · 18 detik** [Hybrid] — Tunjuk nomor yang sudah siap, lalu waktu kirim email. Tatap kamera saat menawarkan dua pilihan. Beri jeda dua detik.

> Nah, anggap nomor pesanan Andi udah ada, tapi ngirim emailnya masih butuh beberapa detik. Kalau kalian yang bikin aplikasinya, kapan kalian tampilin nomor itu di HP Andi? Langsung, atau setelah emailnya terkirim?

**01.8 · 01:36 · 12 detik** [Visual] — Ikuti jalur yang menyala dari HP sampai nomor pesanan muncul.

> Kita coba dua-duanya, ya. Nanti kita bandingin berapa lama Andi harus nunggu. Tapi sebelumnya, kita lihat dulu dari mana nomor pesanan itu muncul.

## 02 · Dari tombol ke nomor pesanan · 01:48–03:58

**02.1 · 01:48 · 16 detik** [Visual] — Tunjuk aplikasi di HP, lalu nama sepatu dan ukurannya.

> Kita mulai dari aplikasi di HP Andi. Aplikasi ini disebut client karena dia minta layanan ke server. Coba lihat di layar HP-nya. Andi pilih Vision One ukuran empat puluh dua, satu pasang.

**02.2 · 02:04 · 13 detik** [Visual] — Tunjuk server Orders yang muncul di tengah.

> Sekarang kita geser ke kanan. Di server ini ada program yang memproses permintaan dari client. Misalnya, saat Andi pesan sepatu, program ini yang ngecek stoknya.

**02.3 · 02:17 · 21 detik** [Visual] — Tunjuk database, lalu ukuran 42. Tunggu angka stok muncul.

> Nah, dari mana server tahu berapa pasang sepatu yang masih tersedia? Di Vision Store, kita menyimpan informasi stok sepatu di database. Nah, kalau kita lihat di sini, untuk sepatu yang dipilih Andi tadi, yaitu ukuran empat puluh dua, ternyata stoknya tinggal satu pasang.

**02.4 · 02:38 · 11 detik** [Visual] — Ikuti paket biru sampai berhenti di tengah jalur.

> Saya klik Place Order. Sekarang aplikasi Andi ngirim permintaan ke server lewat HTTP. Kita berhenti sebentar. Ini yang kita sebut HTTP request.

**02.5 · 02:49 · 16 detik** [Visual] — Tunjuk POST, /orders, lalu tiga nilai di bawahnya.

> Kita buka dulu request tadi. Di bagian atas ada POST ke /orders. Di Vision Store, ini cara kita bikin pesanan baru. Lihat di bawahnya. Ada kode sepatu, ukurannya, dan jumlah yang Andi pesan.

**02.6 · 03:05 · 13 detik** [Visual] — Tunjuk ketiga data di request, lalu sorot stok di database.

> Ada satu informasi yang nggak ikut dikirim, yaitu sisa stok. Kalau di HP masih tertulis satu pasang, bisa aja barusan ada orang lain yang beli.

**02.7 · 03:18 · 16 detik** [Visual] — Ikuti request sampai ke Orders. Tunjuk stok yang berkurang dan baris pesanan yang muncul.

> Kita lanjutkan request-nya. Server ngecek stok di database. Lihat angka satu ini. Begitu sepatunya disisihkan buat Andi, stoknya jadi nol. Di bawahnya muncul catatan pesanan baru dengan nomor seratus satu.

**02.8 · 03:34 · 11 detik** [Visual] — Ikuti paket hijau sampai nomor 101 muncul di HP.

> Setelah pesanan tersimpan, server ngirim jawaban ke aplikasi Andi. Jawaban dari server ini disebut response. Nah, sekarang nomor pesanannya muncul.

**02.9 · 03:45 · 13 detik** [Hybrid] — Bandingkan nomor di HP dengan catatan di database.

> Coba cocokkan nomor di HP Andi dengan yang ada di database. Sama, kan? Kalau Andi nutup aplikasinya, pesanan nomor seratus satu tetap tersimpan di database.

## 03 · Haruskah pembeli menunggu email? · 03:58–06:39

**03.1 · 03:58 · 13 detik** [Visual] — Tunjuk dua pekerjaan di penggaris waktu. Jelaskan bahwa ini angka simulasi.

> Sekarang kita tambahin email. Di baris pertama, anggap nyimpen pesanan butuh satu detik. Di baris kedua, ngirim email butuh empat detik. Ini angka simulasi, ya.

**03.2 · 04:11 · 11 detik** [Visual] — Ikuti urutan A dari kiri ke kanan. Tahan jawaban selama tiga detik.

> Di rancangan pertama, server baru balas setelah email terkirim. Jadi, berapa detik Andi harus nunggu sampai nomor pesanannya muncul?

**03.3 · 04:22 · 13 detik** [Visual] — Tunjuk HP yang masih menunggu. Ikuti garis sampai detik kelima.

> Perhatiin HP Andi. Pesanannya udah tersimpan, tapi emailnya masih dikirim. Nah, baru sekarang nomornya muncul. Kalau kita lihat garis waktunya, Andi nunggu lima detik.

**03.4 · 04:35 · 12 detik** [Hybrid] — Tunjuk selisih waktu dari pesanan tersimpan sampai nomor tampil.

> Coba perhatiin. Di detik pertama, pesanan udah tersimpan dan server udah punya nomor yang Andi butuhin. Kenapa kita masih minta Andi nunggu empat detik lagi?

**03.5 · 04:47 · 16 detik** [Visual] — Tunjuk kartu tugas yang masuk Queue. Ikuti sampai diambil worker.

> Kita coba cara lain. Begitu pesanan tersimpan, server masukin tugas kirim email ke antrean ini. Istilahnya queue. Di sebelah kanan ada program yang ngambil dan ngerjain tugas tadi. Namanya worker.

**03.6 · 05:03 · 12 detik** [Visual] — Tunjuk nomor di HP, lalu ikuti tugas menuju worker.

> Setelah tugasnya masuk antrean, server bisa langsung balas ke HP Andi. Sementara itu, worker yang ngurus pengiriman emailnya. Kita coba lagi, ya.

**03.7 · 05:15 · 13 detik** [Visual] — Tunjuk nomor di detik pertama. Tetap ikuti baris email sampai selesai.

> Perhatiin HP-nya lagi. Nah, nomornya udah muncul. Lihat baris emailnya. Baru sekarang emailnya terkirim. Jadi, selama empat detik tadi, Andi udah bisa lihat nomor pesanannya.

**03.8 · 05:28 · 18 detik** [Hybrid] — Bandingkan panjang baris A dan B. Tunjuk durasi email.

> Bandingin kedua baris ini. Dari lima detik, sekarang Andi cuma nunggu sekitar satu detik. Emailnya sendiri tetap butuh empat detik. Di simulasi ini, kita abaikan dulu waktu kirim data dan waktu masukin tugas ke antrean.

**03.9 · 05:46 · 12 detik** [Hybrid] — Tunjuk worker yang dijeda. Beri tiga detik sebelum menampilkan hasil di beat berikutnya.

> Sekarang giliran kalian. Kalau worker-nya saya matiin sebelum dia ngambil tugas, apa yang muncul di HP Andi? Terus, emailnya gimana?

**03.10 · 05:58 · 15 detik** [Visual] — Tunjuk nomor 101 dan satu tugas yang masih menunggu. Nyalakan kembali worker.

> Lihat HP Andi. Nomornya tetap muncul. Kalau kita lihat antreannya, tugas kirim email tadi masih di situ. Begitu saya nyalain lagi worker-nya, tugas itu diambil dan emailnya dikirim.

**03.11 · 06:13 · 14 detik** [Hybrid] — Tunjuk waktu tunggu tugas paling depan.

> Nah, kalau saya cuma lihat waktu checkout, semuanya kelihatan lancar. Coba perhatiin antreannya. Makin lama tugas paling depan nunggu, makin telat juga email yang diterima pembeli.

**03.12 · 06:27 · 12 detik** [Visual] — Kembali ke peta lengkap. Ikuti jalur Orders ke Queue dan Email.

> Sekarang kita kembali ke peta awal. Ikuti jalur dari Orders ke antrean, lalu ke Email. Jalur ini yang memungkinkan Andi dapat konfirmasi duluan.

## 04 · Tujuh bab dalam kelas ini · 06:39–08:10

**04.1 · 06:39 · 14 detik** [Visual] — Tunjuk HP dan ikuti jalur katalog sampai harga kembali.

> Kita akan pakai peta ini sepanjang tujuh bab. Di bab pertama, kita mulai dari dasar. Waktu saya buka katalog, gimana caranya harga sepatu bisa muncul di HP saya?

**04.2 · 06:53 · 13 detik** [Visual] — Bandingkan satu server besar dengan dua server yang berbagi beban.

> Bab kedua, scalability. Gimana sistem kita menangani lonjakan pengunjung saat promo? Kita perlu server yang lebih kuat, atau lebih baik kita bagi bebannya ke beberapa server?

**04.3 · 07:06 · 13 detik** [Visual] — Tunjuk satu catatan stok yang diakses dua pembeli.

> Di bab ketiga kita belajar cara menyimpan dan memperbarui data. Misalnya, kalau Andi dan Alex pesan ukuran yang sama, gimana kita pastiin stok terakhir cuma terjual sekali?

**04.4 · 07:19 · 12 detik** [Visual] — Ikuti balasan ke HP, lalu tugas yang masuk antrean.

> Bab keempat, kita dalami contoh email tadi. Kita akan bahas pekerjaan apa aja yang bisa nyusul dan apa yang harus kita lakukan kalau pengirimannya gagal.

**04.5 · 07:31 · 13 detik** [Visual] — Tunjuk pesanan tersimpan dan tanda silang pada jalur pulang.

> Di bab kelima, pesanan Andi udah tercatat, tapi koneksinya putus sebelum jawaban sampai. Kita akan bahas caranya supaya Andi bisa coba lagi tanpa bikin pesanan kedua.

**04.6 · 07:44 · 13 detik** [Visual] — Ikuti status stok, pembayaran gagal, lalu stok tersedia lagi.

> Bab keenam, distributed systems. Beberapa komputer kerja bareng lewat jaringan. Misalnya, kalau pembayarannya gagal, gimana layanan pembayaran ngabarin layanan stok supaya sepatunya bisa dijual lagi?

**04.7 · 07:57 · 13 detik** [Visual] — Tunjuk tiga contoh, lalu kembali ke Vision Store.

> Di bab terakhir, kita latihan merancang aplikasi chat, layanan video, dan sistem pembayaran. Buat proyek akhirnya, kalian akan merancang Vision Store sendiri untuk menghadapi promo besar.

## 05 · Latihan kelas · satu stok, dua HP · 08:10–09:29

**05.1 · 08:10 · 14 detik** [Visual] — Tunjuk stok satu pasang di tengah, lalu kedua HP.

> Kita balik ke sepatu yang Andi pilih tadi. Lihat di tengah. Untuk ukuran empat puluh dua, stoknya tinggal sepasang. Kali ini, Andi dan Alex sama-sama mau beli.

**05.2 · 08:24 · 11 detik** [Visual] — Klik sekali di HP Andi, lalu tunjuk tombol yang nonaktif.

> Saya punya usul. Begitu Andi pencet tombol pesan, langsung saya matiin tombolnya. Sekarang Andi nggak bisa pencet dua kali.

**05.3 · 08:35 · 11 detik** [Visual] — Tunjuk HP Alex. Sisakan tiga detik untuk jawaban.

> Aturan yang sama juga berlaku di HP Alex. Kalau masing-masing klik sekali, berapa request yang sampai ke server?

**05.4 · 08:46 · 13 detik** [Visual] — Hitung satu paket dari Andi, lalu satu dari Alex.

> Dua. Satu dari Andi, satu dari Alex. Coba perhatiin tombol di kedua HP. Dua-duanya udah nonaktif, tapi dua request tadi tetap sampai ke server.

**05.5 · 08:59 · 13 detik** [Visual] — Ikuti dua jalur ke server, lalu tunjuk stok terakhir di database.

> Tombol tadi cuma membatasi klik di masing-masing HP. Di server, kita perlu pastiin dua pesanan ini nggak sama-sama berhasil kalau stoknya tinggal sepasang.

**05.6 · 09:12 · 17 detik** [Visual] — Tunjuk hasil jika Andi berhasil lebih dulu. Bedakan target desain dari cara menerapkannya.

> Misalnya, pesanan Andi masuk duluan. Lihat stoknya sekarang. Waktu giliran Alex, stoknya udah nol. Di HP Alex muncul tulisan Sold out. Kalau dua request ini datang barengan, gimana? Itu kita bahas di bab ketiga.

## 06 · Cara menilai sebuah rancangan · 09:29–10:15

**06.1 · 09:29 · 10 detik** [Hybrid] — Tatap kamera. Beri kelas waktu untuk mengingat latihan stok.

> Kita rangkum, ya. Mulai dari kebutuhan pengguna. Di latihan stok tadi, apa yang perlu kita pastikan?

**06.2 · 09:39 · 12 detik** [Hybrid] — Tunjuk satu pasang dan satu pembeli. Ikuti dua HP ke catatan yang sama.

> Sepasang sepatu tadi cuma boleh terjual sekali. Sekarang kita telusuri alurnya. Dari dua HP yang berbeda, ada dua request untuk sepasang sepatu yang sama.

**06.3 · 09:51 · 11 detik** [Hybrid] — Tunjuk worker yang berhenti dan tugas yang masih menunggu.

> Berikutnya, kita uji saat ada gangguan. Ingat waktu saya matiin worker tadi? Andi tetap dapat nomor pesanan, tapi emailnya harus nunggu.

**06.4 · 10:02 · 13 detik** [Hybrid] — Bandingkan waktu tunggu dengan tambahan tugas operasional.

> Terakhir, jelasin alasan kita milih rancangan itu. Saya pilih antrean supaya Andi lebih cepat dapat konfirmasi. Konsekuensinya, saya perlu mantau antrean dan worker.

## 07 · Mulai dari satu klik · 10:15–10:38

**07.1 · 10:15 · 11 detik** [Visual] — Sorot jalur dari HP ke katalog. Biarkan bagian lain meredup.

> Jadi, kita mulai dari kebutuhan pengguna, lalu kita rancang dan uji cara kerja sistemnya. Untuk sekarang, perhatiin jalur dari HP Andi ke katalog.

**07.2 · 10:26 · 12 detik** [Visual] — Tunjuk tombol View Catalog dan server.

> Di episode berikutnya saya akan klik View Catalog. Kita akan lihat apa yang sebenarnya dikirim browser ke server dan gimana jawabannya bisa muncul jadi daftar sepatu.
