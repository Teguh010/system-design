# System Design · EP 00 · What is System Design?

**The Classroom · System Design Fundamentals** · 12:55 · 7 scene · 54 beat · YouTube 16:9 Hybrid

[Director](http://localhost:3000/prototype/director/sd-00/) · [Silabus](../../kurikulum.md) · [Panduan produksi](../../../PLAN.md) · [Versi singkat](00-peta-kelas.md)

Baca hanya kutipan. Jalankan dua simulasi untuk pesanan yang sama. Waktu simpan satu detik dan waktu kirim empat detik adalah ilustrasi. Waktu jaringan dan pencatatan tugas diabaikan. Nomor pesanan mengonfirmasi pencatatan pesanan, bukan keberhasilan pembayaran.

**Tujuan kelas.** Penonton bisa membaca peta Vision Store, menjelaskan alasan memisahkan pekerjaan, dan menguji apakah aturan di satu HP cukup untuk melindungi stok bersama. Pembahasan teknis pemesanan serentak dilanjutkan di EP 20.

## 01 · Kenalan dengan Vision Store · 00:00–01:52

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

**01.8 · 01:36 · 16 detik** [Visual] — Ikuti jalur yang menyala dari HP sampai nomor pesanan muncul.

> Nah, dari satu kebutuhan Andi tadi, kita udah punya dua pilihan rancangan. Di System Design, kita bisa bandingin dampaknya ke pengguna. Tapi sebelumnya, kita lihat dulu dari mana nomor pesanan itu muncul.

## 02 · Dari tombol ke nomor pesanan · 01:52–05:11

**02.1 · 01:52 · 16 detik** [Visual] — Tunjuk aplikasi di HP, lalu nama sepatu dan ukurannya.

> Kita mulai dari aplikasi di HP Andi. Aplikasi ini disebut client karena dia minta layanan ke server. Coba lihat di layar HP-nya. Andi pilih Vision One ukuran empat puluh dua, satu pasang.

**02.2 · 02:08 · 13 detik** [Visual] — Tunjuk server Orders yang muncul di tengah.

> Sekarang kita geser ke kanan. Di server ini ada program yang memproses permintaan dari client. Misalnya, saat Andi pesan sepatu, program ini yang ngecek stoknya.

**02.3 · 02:21 · 21 detik** [Visual] — Tunjuk database, lalu ukuran 42. Tunggu angka stok muncul.

> Nah, dari mana server tahu berapa pasang sepatu yang masih tersedia? Di Vision Store, kita menyimpan informasi stok sepatu di database. Nah, kalau kita lihat di sini, untuk sepatu yang dipilih Andi tadi, yaitu ukuran empat puluh dua, ternyata stoknya tinggal satu pasang.

**02.4 · 02:42 · 11 detik** [Visual] — Ikuti paket biru sampai berhenti di tengah jalur.

> Saya klik Place Order. Sekarang aplikasi Andi ngirim permintaan ke server lewat HTTP. Kita berhenti sebentar. Ini yang kita sebut HTTP request.

**02.5 · 02:53 · 16 detik** [Visual] — Tunjuk POST, /orders, lalu tiga nilai di bawahnya.

> Kita buka dulu request tadi. Di bagian atas ada POST ke /orders. Di Vision Store, ini cara kita bikin pesanan baru. Lihat di bawahnya. Ada kode sepatu, ukurannya, dan jumlah yang Andi pesan.

**02.6 · 03:09 · 19 detik** [Visual] — Tunjuk angka satu di quantity, lalu angka satu di database.

> Coba perhatiin angka satu di bagian quantity. Ini artinya Andi mau beli satu pasang sepatu. Sekarang lihat angka satu di database. Nah, yang ini artinya stok di toko tinggal satu pasang. Kenapa angka stok ini nggak ikut dikirim di request tadi?

**02.7 · 03:28 · 16 detik** [Visual] — Tunjuk stok di HP Andi. Ikuti perubahan stok di database saat Alex membeli sepatu terakhir.

> Bayangin, waktu Andi buka halaman produk, di HP-nya tertulis stok tinggal satu pasang. Selama Andi masih mikir mau beli atau nggak, Alex lebih dulu beli sepatu itu. Coba bandingin kedua angka ini.

**02.8 · 03:44 · 19 detik** [Visual] — Bandingkan stok di database dan HP. Tunjuk akibatnya jika server memakai angka lama, lalu tunjuk jawaban yang benar.

> Di database, stoknya udah nol. Tapi di HP Andi masih tertulis satu. Kalau server percaya angka di HP, bisa-bisa dua orang dapat konfirmasi untuk satu pasang sepatu. Makanya, server cek stok di database dulu. Kalau habis, Andi dikasih tahu.

**02.9 · 04:03 · 19 detik** [Visual] — Kembali ke pesanan awal. Ikuti request ke server, lalu tunjuk stok yang berkurang dan nomor pesanan.

> Sekarang kita balik ke contoh awal, waktu belum ada yang beli. Begitu pesanan Andi masuk, server ngecek stok di database. Masih ada satu pasang. Begitu disisihkan buat Andi, stoknya jadi nol. Di bawahnya muncul pesanan nomor seratus satu.

**02.10 · 04:22 · 11 detik** [Visual] — Ikuti paket hijau sampai nomor 101 muncul di HP.

> Setelah pesanan tersimpan, server ngirim jawaban ke aplikasi Andi. Jawaban dari server ini disebut response. Nah, sekarang nomor pesanannya muncul.

**02.11 · 04:33 · 13 detik** [Hybrid] — Bandingkan nomor di HP dengan catatan di database.

> Coba cocokkan nomor di HP Andi dengan yang ada di database. Sama, kan? Kalau Andi nutup aplikasinya, pesanan nomor seratus satu tetap tersimpan di database.

**02.12 · 04:46 · 25 detik** [Hybrid] — Tatap kamera. Tunjuk tugas client dan server, lalu simpulkan pembagian tanggung jawab.

> Nah, sampai di sini kita udah bikin satu keputusan dalam System Design. Siapa yang bertanggung jawab memastikan stoknya masih ada? Client ngasih tahu berapa pasang yang Andi pesan. Server yang ngecek dan nyisihin stoknya, karena stok di toko bisa berubah tanpa kelihatan di HP. Di sini kita belajar membagi tanggung jawab.

## 03 · Haruskah pembeli menunggu email? · 05:11–08:13

**03.1 · 05:11 · 13 detik** [Visual] — Tunjuk dua pekerjaan di penggaris waktu. Jelaskan bahwa ini angka simulasi.

> Sekarang kita tambahin email. Di baris pertama, anggap nyimpen pesanan butuh satu detik. Di baris kedua, ngirim email butuh empat detik. Ini angka simulasi, ya.

**03.2 · 05:24 · 11 detik** [Visual] — Ikuti urutan A dari kiri ke kanan. Tahan jawaban selama tiga detik.

> Di rancangan pertama, server baru balas setelah email terkirim. Jadi, berapa detik Andi harus nunggu sampai nomor pesanannya muncul?

**03.3 · 05:35 · 13 detik** [Visual] — Tunjuk HP yang masih menunggu. Ikuti garis sampai detik kelima.

> Perhatiin HP Andi. Pesanannya udah tersimpan, tapi emailnya masih dikirim. Nah, baru sekarang nomornya muncul. Kalau kita lihat garis waktunya, Andi nunggu lima detik.

**03.4 · 05:48 · 12 detik** [Hybrid] — Tunjuk selisih waktu dari pesanan tersimpan sampai nomor tampil.

> Coba perhatiin. Di detik pertama, pesanan udah tersimpan dan server udah punya nomor yang Andi butuhin. Kenapa kita masih minta Andi nunggu empat detik lagi?

**03.5 · 06:00 · 16 detik** [Visual] — Tunjuk kartu tugas yang masuk Queue. Ikuti sampai diambil worker.

> Kita coba cara lain. Begitu pesanan tersimpan, server masukin tugas kirim email ke antrean ini. Istilahnya queue. Di sebelah kanan ada program yang ngambil dan ngerjain tugas tadi. Namanya worker.

**03.6 · 06:16 · 12 detik** [Visual] — Tunjuk nomor di HP, lalu ikuti tugas menuju worker.

> Setelah tugasnya masuk antrean, server bisa langsung balas ke HP Andi. Sementara itu, worker yang ngurus pengiriman emailnya. Kita coba lagi, ya.

**03.7 · 06:28 · 13 detik** [Visual] — Tunjuk nomor di detik pertama. Tetap ikuti baris email sampai selesai.

> Perhatiin HP-nya lagi. Nah, nomornya udah muncul. Lihat baris emailnya. Baru sekarang emailnya terkirim. Jadi, selama empat detik tadi, Andi udah bisa lihat nomor pesanannya.

**03.8 · 06:41 · 18 detik** [Hybrid] — Bandingkan panjang baris A dan B. Tunjuk durasi email.

> Bandingin kedua baris ini. Dari lima detik, sekarang Andi cuma nunggu sekitar satu detik. Emailnya sendiri tetap butuh empat detik. Di simulasi ini, kita abaikan dulu waktu kirim data dan waktu masukin tugas ke antrean.

**03.9 · 06:59 · 12 detik** [Hybrid] — Tunjuk worker yang dijeda. Beri tiga detik sebelum menampilkan hasil di beat berikutnya.

> Sekarang giliran kalian. Kalau worker-nya saya matiin sebelum dia ngambil tugas, apa yang muncul di HP Andi? Terus, emailnya gimana?

**03.10 · 07:11 · 15 detik** [Visual] — Tunjuk nomor 101 dan satu tugas yang masih menunggu. Nyalakan kembali worker.

> Lihat HP Andi. Nomornya tetap muncul. Kalau kita lihat antreannya, tugas kirim email tadi masih di situ. Begitu saya nyalain lagi worker-nya, tugas itu diambil dan emailnya dikirim.

**03.11 · 07:26 · 14 detik** [Hybrid] — Tunjuk waktu tunggu tugas paling depan.

> Nah, kalau saya cuma lihat waktu checkout, semuanya kelihatan lancar. Coba perhatiin antreannya. Makin lama tugas paling depan nunggu, makin telat juga email yang diterima pembeli.

**03.12 · 07:40 · 12 detik** [Visual] — Kembali ke peta lengkap. Ikuti jalur Orders ke Queue dan Email.

> Sekarang kita kembali ke peta awal. Ikuti jalur dari Orders ke antrean, lalu ke Email. Jalur ini yang memungkinkan Andi dapat konfirmasi duluan.

**03.13 · 07:52 · 21 detik** [Hybrid] — Tunjuk selisih waktu tunggu. Tatap kamera saat membahas pekerjaan yang bisa menyusul.

> Ingat pertanyaan kita di awal? Ternyata Andi bisa dapat nomor pesanan tanpa nunggu email. Dari lima detik, waktu tunggunya jadi sekitar satu detik. Memilih pekerjaan mana yang harus ditunggu pengguna dan mana yang bisa nyusul, itu juga bagian dari System Design.

## 04 · Tujuh bab dalam kelas ini · 08:13–09:59

**04.1 · 08:13 · 14 detik** [Visual] — Tunjuk HP dan ikuti jalur katalog sampai harga kembali.

> Kita akan pakai peta ini sepanjang tujuh bab. Di bab pertama, kita mulai dari dasar. Waktu saya buka katalog, gimana caranya harga sepatu bisa muncul di HP saya?

**04.2 · 08:27 · 13 detik** [Visual] — Bandingkan satu server besar dengan dua server yang berbagi beban.

> Bab kedua, scalability. Gimana sistem kita menangani lonjakan pengunjung saat promo? Kita perlu server yang lebih kuat, atau lebih baik kita bagi bebannya ke beberapa server?

**04.3 · 08:40 · 13 detik** [Visual] — Tunjuk satu catatan stok yang diakses dua pembeli.

> Di bab ketiga kita belajar cara menyimpan dan memperbarui data. Misalnya, kalau Andi dan Alex pesan ukuran yang sama, gimana kita pastiin stok terakhir cuma terjual sekali?

**04.4 · 08:53 · 12 detik** [Visual] — Ikuti balasan ke HP, lalu tugas yang masuk antrean.

> Bab keempat, kita dalami contoh email tadi. Kita akan bahas pekerjaan apa aja yang bisa nyusul dan apa yang harus kita lakukan kalau pengirimannya gagal.

**04.5 · 09:05 · 13 detik** [Visual] — Tunjuk pesanan tersimpan dan tanda silang pada jalur pulang.

> Di bab kelima, pesanan Andi udah tercatat, tapi koneksinya putus sebelum jawaban sampai. Kita akan bahas caranya supaya Andi bisa coba lagi tanpa bikin pesanan kedua.

**04.6 · 09:18 · 13 detik** [Visual] — Ikuti status stok, pembayaran gagal, lalu stok tersedia lagi.

> Bab keenam, distributed systems. Beberapa komputer kerja bareng lewat jaringan. Misalnya, kalau pembayarannya gagal, gimana layanan pembayaran ngabarin layanan stok supaya sepatunya bisa dijual lagi?

**04.7 · 09:31 · 13 detik** [Visual] — Tunjuk tiga contoh, lalu kembali ke Vision Store.

> Di bab terakhir, kita latihan merancang aplikasi chat, layanan video, dan sistem pembayaran. Buat proyek akhirnya, kalian akan merancang Vision Store sendiri untuk menghadapi promo besar.

**04.8 · 09:44 · 15 detik** [Hybrid] — Tunjuk dua kebutuhan toko. Tatap kamera saat menghubungkannya dengan pilihan rancangan.

> Coba lihat dua contoh tadi. Saat promo, kita perlu melayani lebih banyak pembeli. Saat koneksi putus, kita perlu mencegah pesanan dobel. Di System Design, kita mulai dari kebutuhan itu dulu sebelum memilih solusinya.

## 05 · Latihan kelas · satu stok, dua HP · 09:59–11:39

**05.1 · 09:59 · 14 detik** [Visual] — Tunjuk stok satu pasang di tengah, lalu kedua HP.

> Kita balik ke sepatu yang Andi pilih tadi. Lihat di tengah. Untuk ukuran empat puluh dua, stoknya tinggal sepasang. Kali ini, Andi dan Alex sama-sama mau beli.

**05.2 · 10:13 · 11 detik** [Visual] — Klik sekali di HP Andi, lalu tunjuk tombol yang nonaktif.

> Saya punya usul. Begitu Andi pencet tombol pesan, langsung saya matiin tombolnya. Sekarang Andi nggak bisa pencet dua kali.

**05.3 · 10:24 · 11 detik** [Visual] — Tunjuk HP Alex. Sisakan tiga detik untuk jawaban.

> Aturan yang sama juga berlaku di HP Alex. Kalau masing-masing klik sekali, berapa request yang sampai ke server?

**05.4 · 10:35 · 13 detik** [Visual] — Hitung satu paket dari Andi, lalu satu dari Alex.

> Dua. Satu dari Andi, satu dari Alex. Coba perhatiin tombol di kedua HP. Dua-duanya udah nonaktif, tapi dua request tadi tetap sampai ke server.

**05.5 · 10:48 · 13 detik** [Visual] — Ikuti dua jalur ke server, lalu tunjuk stok terakhir di database.

> Tombol tadi cuma membatasi klik di masing-masing HP. Di server, kita perlu pastiin dua pesanan ini nggak sama-sama berhasil kalau stoknya tinggal sepasang.

**05.6 · 11:01 · 17 detik** [Visual] — Tunjuk hasil jika Andi berhasil lebih dulu. Bedakan target desain dari cara menerapkannya.

> Misalnya, pesanan Andi masuk duluan. Lihat stoknya sekarang. Waktu giliran Alex, stoknya udah nol. Di HP Alex muncul tulisan Sold out. Ini hasil yang kita mau. Cara menjaminnya saat dua request datang barengan kita bahas di bab ketiga.

**05.7 · 11:18 · 21 detik** [Hybrid] — Bandingkan satu HP dengan seluruh pembeli. Tatap kamera saat menjelaskan aturan stok.

> Jadi, mematikan tombol di HP Andi memang mencegah Andi klik dua kali. Tapi tombol itu nggak bisa mengatur pesanan Alex. Di System Design, kita perlu menentukan di mana aturan ini dijalankan. Karena stoknya dipakai bersama, server harus memastikan sepasang sepatu itu cuma terjual sekali.

## 06 · Cara menilai sebuah rancangan · 11:39–12:25

**06.1 · 11:39 · 10 detik** [Hybrid] — Tatap kamera. Beri kelas waktu untuk membayangkan sedang memesan tiket.

> Sekarang bayangin kalian pesan tiket kereta. Begitu klik pesan, apa yang pertama kali pengin kalian pastiin?

**06.2 · 11:49 · 12 detik** [Hybrid] — Tunjuk kebutuhan pengguna, lalu ikuti alur sampai nomor pesanan tampil.

> Pesanannya udah masuk atau belum, kan? Sekarang kita telusuri alurnya. Sama kayak di Vision Store, server bisa nyimpen pesanan lalu ngirim nomor pesanan ke HP.

**06.3 · 12:01 · 11 detik** [Hybrid] — Tunjuk worker yang berhenti dan tugas yang masih menunggu.

> Berikutnya, kita uji saat ada gangguan. Ingat waktu saya matiin worker tadi? Andi tetap dapat nomor pesanan, tapi emailnya harus nunggu.

**06.4 · 12:12 · 13 detik** [Hybrid] — Bandingkan waktu tunggu dengan tambahan tugas operasional.

> Terakhir, jelasin alasan di balik keputusan kita. Saya pilih antrean supaya Andi lebih cepat dapat konfirmasi. Konsekuensinya, saya perlu mantau antrean dan worker.

## 07 · Mulai dari satu klik · 12:25–12:55

**07.1 · 12:25 · 14 detik** [Visual] — Tunjuk jalur dari HP ke katalog saat menyebut langkah pertama Andi.

> Nah, itu tadi gambaran besar System Design. Kita udah lihat gimana Vision Store memproses pesanan Andi. Tapi sebelum bisa milih sepatu, Andi buka katalog dulu, kan?

**07.2 · 12:39 · 16 detik** [Visual] — Tunjuk tombol View Catalog. Ikuti panah ke server, lalu kembali ke HP.

> Coba lihat tombol View Catalog ini. Begitu Andi klik, dari mana browser dapat daftar sepatu dan harganya? Di episode berikutnya, kita akan bedah request yang dikirim browser dan response dari server.
