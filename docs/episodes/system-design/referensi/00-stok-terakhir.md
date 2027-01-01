# System Design · EP 00 · What is System Design?

**Naskah referensi untuk review.** Belum memakai waktu dan beat. Bacakan hanya paragraf kutipan. Baris miring adalah catatan untuk pengajar.

**Tujuan episode.** Penonton mengenal Vision Store, memahami arti System Design lewat satu kebutuhan nyata, dan bisa menjelaskan kenapa aturan untuk stok yang dipakai bersama harus dijalankan di server.

**Istilah yang dikenalkan.** System Design, client, server, database.

## 01 · Kenalan dengan Vision Store

> Oke, di kelas ini kita akan belajar tentang System Design. Nah, supaya lebih gampang dipahami, sepanjang kelas ini kita akan pakai satu studi kasus yang sama.

> Di sini saya punya sebuah aplikasi toko sepatu online yang namanya Vision Store. Di aplikasi ini, kita bisa lihat katalog sepatu, pilih ukuran, masukin sepatu ke keranjang, sampai melakukan pembayaran.

> Di kelas ini, kita akan belajar gimana cara ngerancang sistem di balik aplikasi ini. Kita mulai dari rancangan sederhana, lalu kita kembangkan supaya bisa melayani jutaan pengguna.

> Tapi sebelum kita masuk lebih jauh, kita perlu pahami dulu, sebenarnya apa sih System Design itu?

> System Design itu proses merancang bagaimana sebuah sistem bekerja. Kita mulai dari memahami kebutuhan pengguna, kemudian menentukan komponen apa saja yang kita butuhkan dan bagaimana komponen-komponen tersebut saling berkomunikasi.

> Definisi ini lebih gampang dipahami kalau kita lihat langsung contohnya. Jadi hari ini kita ambil satu kebutuhan sederhana di Vision Store, lalu kita rancang bareng.

## 02 · Peta sederhana Vision Store

> Kita mulai dari gambaran paling sederhana. Di sebelah kiri ada aplikasi di HP pembeli. Kita sebut client, karena dia yang minta layanan.

> Di tengah ada server. Di sinilah program Vision Store berjalan, menerima permintaan dari client, lalu memprosesnya.

> Di sebelah kanan ada database, tempat Vision Store menyimpan data, misalnya daftar sepatu, stok tiap ukuran, dan pesanan.

> Tiga komponen ini udah cukup buat kasus kita hari ini. Cara mereka berkomunikasi secara rinci kita bedah di episode berikutnya.

## 03 · Satu kebutuhan: stok terakhir

> Sekarang kebutuhannya. Di Vision Store ada sepatu Vision One ukuran empat puluh dua yang stoknya tinggal satu pasang.

> Ada dua pembeli, Andi dan Alex. Dua-duanya mau beli ukuran yang sama.

> Kebutuhan tokonya jelas. Satu pasang sepatu cuma boleh menghasilkan satu konfirmasi pembelian. Kalimat ini yang akan kita pegang sampai akhir episode.

> Waktu pertama kali bikin Vision Store, saya pakai rancangan paling sederhana. Aplikasi di HP ngecek stok yang tampil di layar. Kalau masih ada, aplikasi ngirim pesanan, dan server langsung mencatatnya.

> Kita coba. Andi dan Alex sama-sama buka halaman Vision One. Di dua HP tertulis stok satu pasang. Mereka klik Place Order hampir bersamaan.

> Hasilnya, Andi dapat konfirmasi. Alex juga dapat konfirmasi. Padahal sepatunya cuma satu pasang. Salah satu dari mereka nanti harus dikabarin kalau pesanannya batal.

> Kodenya nggak ada yang error. Setiap bagian jalan sesuai perintah. Yang bermasalah adalah rancangannya, dan di situlah System Design berperan.

## 04 · Perbaikan pertama: matikan tombol

> Saya punya usul pertama. Begitu tombol Place Order dipencet, langsung kita matikan. Jadi nggak ada yang bisa klik dua kali.

> Coba tebak. Kalau aturan ini dipasang di HP Andi dan HP Alex, masalahnya selesai nggak?

*Tebakan 1. Beri jeda untuk menebak.*

> Ternyata belum. Tombol di HP Andi cuma mencegah Andi klik dua kali. Tombol di HP Alex cuma mencegah Alex klik dua kali. Tapi Andi dan Alex masing-masing klik sekali, jadi tetap ada dua pesanan yang sampai ke server.

> Tombol itu tetap berguna buat mencegah pesanan dobel dari satu orang. Tapi aturan stok nggak bisa dijaga dari satu HP, karena stoknya dipakai bersama oleh semua pembeli.

## 05 · Perbaikan kedua: siapa yang tahu stok?

> Masalah kedua ada di angka stok yang dilihat HP. Bayangin, waktu Andi buka halaman produk, stoknya masih satu. Selama Andi masih mikir, Alex lebih dulu beli sepatu itu.

> Di database, stoknya udah nol. Tapi di HP Andi masih tertulis satu, karena halaman itu dibuka sebelum Alex beli.

> Coba tebak. Waktu pesanan Andi masuk, server sebaiknya percaya angka di HP Andi, atau angka di database?

*Tebakan 2. Beri jeda untuk menebak.*

> Database. Angka di HP itu cuma salinan dari waktu halamannya dibuka. Angka di database yang paling baru, dan dipakai bersama semua pembeli.

> Jadi rancangannya saya ubah. HP cukup ngirim apa yang mau dibeli. Sepatu Vision One, ukuran empat puluh dua, satu pasang. Server yang ngecek stok di database. Kalau masih ada, server menyisihkan stoknya, lalu ngirim konfirmasi. Kalau udah habis, pembeli dikasih tahu sepatunya sold out.

> Kita coba lagi. Pesanan Andi sampai duluan. Server cek database, stoknya satu, disisihkan buat Andi, stoknya jadi nol. Waktu giliran Alex, server cek lagi. Stoknya nol, jadi Alex dapat tulisan sold out. Satu pasang, satu konfirmasi.

> Ada satu catatan. Kalau dua pesanan datang di waktu yang benar-benar bersamaan, cara server ngecek dan mengurangi stok juga harus tepat. Kalau nggak, masalah tadi bisa muncul lagi. Cara menjaminnya kita bahas khusus di episode dua puluh, tentang race condition.

## 06 · Jadi, apa itu System Design?

> Sekarang kita kembali ke definisi tadi, dan kita cocokkan dengan yang baru aja kita kerjakan.

> Kita mulai dari kebutuhan pengguna, satu pasang sepatu, satu konfirmasi. Lalu kita tentukan komponennya, yaitu HP, server, dan database. Terus kita atur cara mereka berkomunikasi. HP ngirim pesanan, server yang ngecek ke database.

> Ada satu hal lagi yang belum kelihatan di definisi. Setiap pilihan punya harga. Waktu aturan stok dipindah ke server, setiap pesanan harus nunggu server ngecek database dulu. Sedikit lebih lambat, tapi stoknya terjaga.

> Menimbang manfaat dan harga dari setiap pilihan, itu yang akan kita latih terus di kelas ini.

## 07 · Di dunia nyata

> Yang kita lihat tadi bukan cuma animasi. Di laptop ini, saya jalankan server kecil Vision Store versi pertama, yang langsung mencatat setiap pesanan yang masuk.

> Di aplikasinya, tombol pesan udah saya matikan setelah diklik. Tapi lewat terminal, saya bisa kirim pesanan langsung ke server pakai curl, tanpa lewat tombol sama sekali.

> Saya kirim dua pesanan, seolah-olah dari Andi dan Alex. Dua-duanya dapat konfirmasi. Tombol di aplikasi nggak berpengaruh apa-apa, karena request-nya memang nggak lewat tombol itu.

> Sekarang saya jalankan versi kedua, yang ngecek stok di server. Saya kirim dua pesanan yang sama. Yang pertama dapat konfirmasi, yang kedua dapat sold out.

> Ini alasan aturan penting harus dijalankan di server. Apa pun yang ada di aplikasi, termasuk tombol, bisa dilewati.

## 08 · Keputusan desain

*Kartu keputusan. Tatap kamera.*

> Jadi keputusan saya di Vision Store, aturan stok dijalankan di server, berdasarkan data di database. Alasannya, stok dipakai bersama semua pembeli, sementara angka di HP bisa ketinggalan dan tombolnya bisa dilewati. Harga yang saya bayar, setiap pesanan harus dicek ke database dulu. Tombol tetap saya matikan setelah diklik, tapi fungsinya untuk kenyamanan pembeli, bukan untuk menjaga stok.

## 09 · Tujuh chapter dalam kelas ini

> Kasus stok tadi baru satu contoh. Sepanjang kelas ini, kita akan bahas tujuh chapter, dan semuanya pakai Vision Store.

> Chapter pertama, dasar-dasarnya. Gimana satu klik di HP sampai ke server dan kembali lagi.

> Chapter kedua, scalability. Gimana toko tetap lancar waktu pengunjungnya melonjak saat promo.

> Chapter ketiga, data. Gimana menyimpan dan memperbarui data supaya tetap benar, termasuk menjawab tuntas kasus stok terakhir tadi.

> Chapter keempat, pekerjaan yang bisa menyusul. Misalnya email konfirmasi yang dikirim tanpa bikin pembeli nunggu.

> Chapter kelima, keandalan. Apa yang terjadi kalau koneksi putus, atau salah satu komponen mati.

> Chapter keenam, distributed systems. Gimana beberapa layanan mengambil keputusan bersama lewat jaringan.

> Dan di chapter terakhir, kita latihan merancang sistem lain, lalu kembali ke Vision Store untuk merancangnya menghadapi promo besar, termasuk memastikan sepasang sepatu terakhir cuma terjual sekali.

## 10 · Penutup

> Sebelum lanjut, sekarang giliran kalian. Selain stok, aturan apa lagi di aplikasi yang kalian pakai sehari-hari yang menurut kalian harus dicek di server, bukan cuma di tombol? Tulis jawabannya di komentar.

> Di episode berikutnya, kita mulai dari bagian paling dasar. Waktu Andi buka katalog Vision Store, dari mana harga sepatu di HP-nya berasal? Kita bedah request yang dikirim browser dan response yang dikirim server.

---

### Catatan untuk tindak lanjut

- **Pembuka.** Bagian 01 mempertahankan lima kalimat pembuka dari naskah aktif apa adanya. Kalimat tentang Andi dan email dihapus karena kasus email tidak dipakai di episode ini.
- **Yang dipindah.** Eksperimen email dan queue dipindah ke EP 23 (Synchronous vs Asynchronous). Bedah POST /orders dan response sudah dibahas di EP 01. Contoh tiket kereta diganti bagian 06.
- **Bahan lama yang dipakai ulang.** Stok di HP yang tertinggal dari database (beat 02.7–02.8 naskah aktif) dan latihan dua HP dengan tombol nonaktif (scene 05 naskah aktif).
- **Bagian 07.** Butuh server demo lokal dengan dua versi: versi pertama mencatat semua pesanan tanpa cek stok, versi kedua mengecek dan mengurangi stok di server. Pesanan dikirim berurutan dengan `curl`, bukan bersamaan, supaya tidak masuk ke materi race condition.
- **Tebakan besar.** Hanya dua, di bagian 04 dan 05.
