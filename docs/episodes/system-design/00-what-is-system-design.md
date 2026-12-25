# System Design · EP 00 · What is System Design?

**The Classroom · System Design Fundamentals** · 09:33 · 7 scene · 47 beat · YouTube 16:9 Hybrid

[Director](http://localhost:3000/prototype/director/sd-00/) · [Silabus](../../kurikulum.md) · [Panduan produksi](../../../PLAN.md) · [Versi singkat](00-peta-kelas.md)

Baca hanya kutipan. Jalankan dua simulasi untuk pesanan yang sama. Waktu simpan satu detik dan waktu kirim empat detik adalah ilustrasi. Waktu jaringan dan pencatatan tugas diabaikan. Nomor pesanan mengonfirmasi pencatatan pesanan, bukan keberhasilan pembayaran.

**Tujuan kelas.** Penonton bisa membaca peta Vision Store, menjelaskan alasan memisahkan pekerjaan, dan menguji apakah aturan di satu HP cukup untuk melindungi stok bersama. Pembahasan teknis pemesanan serentak dilanjutkan di EP 20.

## 01 · Kenalan dengan Vision Store · 00:00–01:27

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

**01.6 · 01:04 · 13 detik** [Hybrid] — Tunjuk nomor pesanan di HP, lalu salinannya di email. Berhenti sebentar sebelum bertanya.

> Di Vision Store, misalnya, Andi mau beli sepatu. Setelah pesan, dia mau lihat nomor pesanannya di HP dan dapat salinannya lewat email. Apa Andi perlu nunggu emailnya dulu?

**01.7 · 01:17 · 10 detik** [Visual] — Ikuti jalur yang menyala. Biarkan cabang lain meredup.

> Kita akan coba dua rancangan buat menjawab pertanyaan tadi. Tapi sebelumnya, kita ikuti dulu satu pesanan dari HP Andi.

## 02 · Dari tombol ke nomor pesanan · 01:27–03:14

**02.1 · 01:27 · 11 detik** [Visual] — Tunjuk ukuran 42 dan tombol Place Order.

> Aplikasi di HP Andi ini kita sebut client karena dia minta layanan ke server. Andi pilih Vision One ukuran empat puluh dua, satu pasang.

**02.2 · 01:38 · 12 detik** [Visual] — Tunjuk server Orders yang muncul di tengah.

> Nah, di sebelah sini ada server. Di server ini ada program yang memproses permintaan dari client. Salah satu tugasnya ngecek stok sepatu.

**02.3 · 01:50 · 12 detik** [Visual] — Tunjuk database dan angka satu di catatan stok.

> Nah, dari mana server tahu berapa pasang sepatu yang masih tersedia? Di Vision Store, kita simpan data stok di database. Ukuran empat puluh dua tinggal sepasang.

**02.4 · 02:02 · 11 detik** [Visual] — Ikuti paket biru sampai berhenti di tengah jalur.

> Saya klik Place Order. Sekarang aplikasi Andi ngirim permintaan ke server lewat HTTP. Kita berhenti sebentar. Ini yang kita sebut HTTP request.

**02.5 · 02:13 · 14 detik** [Visual] — Tunjuk POST, /orders, lalu tiga nilai di bawahnya.

> Coba kita buka request tadi. Di Vision Store, POST ke /orders dipakai buat bikin pesanan baru. Aplikasi Andi ngirim kode sepatu, ukurannya, dan jumlah yang dipesan.

**02.6 · 02:27 · 12 detik** [Visual] — Tunjuk ketiga data di request, lalu sorot stok di database.

> Coba perhatiin, aplikasi Andi nggak ngirim sisa stok. Kalau di HP masih tertulis satu pasang, bisa aja barusan ada orang lain yang beli.

**02.7 · 02:39 · 13 detik** [Visual] — Ikuti request sampai ke Orders. Tunjuk stok yang berkurang dan baris pesanan yang muncul.

> Makanya, server ngecek stok di database. Masih ada satu pasang. Server nyisihin sepasang buat Andi, lalu nyatet pesanannya dengan nomor seratus satu.

**02.8 · 02:52 · 11 detik** [Visual] — Ikuti paket hijau sampai nomor 101 muncul di HP.

> Setelah pesanan tersimpan, server ngirim jawaban ke aplikasi Andi. Jawaban dari server ini disebut response. Nah, sekarang nomor pesanannya muncul.

**02.9 · 03:03 · 11 detik** [Hybrid] — Bandingkan nomor di HP dengan catatan di database.

> Nomor seratus satu di HP Andi asalnya dari pesanan yang tercatat di database. Kalau Andi nutup aplikasinya, catatan pesanannya tetap ada.

## 03 · Haruskah pembeli menunggu email? · 03:14–05:43

**03.1 · 03:14 · 12 detik** [Visual] — Tunjuk dua pekerjaan di penggaris waktu. Jelaskan bahwa ini angka simulasi.

> Sekarang kita tambahin email. Biar gampang dibandingin, anggap nyimpen pesanan butuh satu detik, dan ngirim email butuh empat detik. Ini angka simulasi, ya.

**03.2 · 03:26 · 11 detik** [Visual] — Ikuti urutan A dari kiri ke kanan. Tahan jawaban selama tiga detik.

> Di rancangan pertama, server baru balas setelah email terkirim. Jadi, berapa detik Andi harus nunggu sampai nomor pesanannya muncul?

**03.3 · 03:37 · 12 detik** [Visual] — Tunjuk HP yang masih menunggu. Ikuti garis sampai detik kelima.

> Kita jalankan. Satu detik, pesanan udah tercatat. Emailnya masih diproses. Nah, di detik kelima, baru nomor pesanannya muncul di HP Andi.

**03.4 · 03:49 · 12 detik** [Hybrid] — Tunjuk selisih waktu dari pesanan tersimpan sampai nomor tampil.

> Coba perhatiin. Di detik pertama, pesanan udah tersimpan dan server udah punya nomor yang Andi butuhin. Kenapa kita masih minta Andi nunggu empat detik lagi?

**03.5 · 04:01 · 14 detik** [Visual] — Tunjuk kartu tugas yang masuk Queue. Ikuti sampai diambil worker.

> Kita ubah urutannya. Begitu pesanan tersimpan, server masukin tugas kirim email ke antrean. Istilahnya queue. Program yang ngambil dan ngerjain tugasnya disebut worker.

**03.6 · 04:15 · 12 detik** [Visual] — Tunjuk nomor di HP, lalu ikuti tugas menuju worker.

> Setelah tugasnya masuk antrean, server bisa langsung balas ke HP Andi. Sementara itu, worker yang ngurus pengiriman emailnya. Kita coba lagi, ya.

**03.7 · 04:27 · 12 detik** [Visual] — Tunjuk nomor di detik pertama. Tetap ikuti baris email sampai selesai.

> Kita mulai. Nah, nomornya udah muncul. Lihat baris emailnya. Baru sekarang emailnya terkirim. Selama empat detik tadi, Andi udah bisa lihat nomor pesanannya.

**03.8 · 04:39 · 14 detik** [Hybrid] — Bandingkan panjang baris A dan B. Tunjuk durasi email.

> Andi sekarang cuma nunggu sekitar satu detik. Emailnya sendiri tetap butuh empat detik. Di simulasi ini, waktu kirim data dan waktu masukin tugas ke antrean kita abaikan dulu.

**03.9 · 04:53 · 12 detik** [Hybrid] — Tunjuk worker yang dijeda. Beri tiga detik sebelum menampilkan hasil di beat berikutnya.

> Sekarang giliran kalian. Kalau worker-nya saya matiin sebelum dia ngambil tugas, apa yang muncul di HP Andi? Terus, emailnya gimana?

**03.10 · 05:05 · 13 detik** [Visual] — Tunjuk nomor 101 dan satu tugas yang masih menunggu. Nyalakan kembali worker.

> Nomor pesanannya tetap muncul. Tugas kirim emailnya masih ada di antrean. Begitu worker-nya saya nyalain lagi, baru tugas itu diambil dan emailnya dikirim.

**03.11 · 05:18 · 14 detik** [Hybrid] — Tunjuk waktu tunggu tugas paling depan.

> Kalau pakai antrean, ada satu hal yang perlu saya pantau. Berapa lama tugas paling depan udah nunggu? Bisa aja checkout lancar, tapi email pembeli telat semua.

**03.12 · 05:32 · 11 detik** [Visual] — Kembali ke peta lengkap. Ikuti jalur Orders ke Queue dan Email.

> Coba lihat lagi peta kita. Sekarang kita bisa lihat fungsi antrean ini. Andi bisa dapat nomor pesanan tanpa nunggu email terkirim.

## 04 · Tujuh bab dalam kelas ini · 05:43–07:14

**04.1 · 05:43 · 14 detik** [Visual] — Tunjuk HP dan ikuti jalur katalog sampai harga kembali.

> Kita akan pakai peta ini sepanjang tujuh bab. Di bab pertama, kita mulai dari dasar. Waktu saya buka katalog, gimana caranya harga sepatu bisa muncul di HP saya?

**04.2 · 05:57 · 13 detik** [Visual] — Bandingkan satu server besar dengan dua server yang berbagi beban.

> Bab kedua, scalability. Gimana sistem kita menangani lonjakan pengunjung saat promo? Kita perlu server yang lebih kuat, atau lebih baik kita bagi bebannya ke beberapa server?

**04.3 · 06:10 · 13 detik** [Visual] — Tunjuk satu catatan stok yang diakses dua pembeli.

> Di bab ketiga kita belajar cara menyimpan dan memperbarui data. Misalnya, kalau Andi dan Alex pesan ukuran yang sama, gimana kita pastiin stok terakhir cuma terjual sekali?

**04.4 · 06:23 · 12 detik** [Visual] — Ikuti balasan ke HP, lalu tugas yang masuk antrean.

> Bab keempat, kita dalami contoh email tadi. Kita akan bahas pekerjaan apa aja yang bisa nyusul dan apa yang harus kita lakukan kalau pengirimannya gagal.

**04.5 · 06:35 · 13 detik** [Visual] — Tunjuk pesanan tersimpan dan tanda silang pada jalur pulang.

> Di bab kelima, pesanan Andi udah tercatat, tapi koneksinya putus sebelum jawaban sampai. Kita akan bahas caranya supaya Andi bisa coba lagi tanpa bikin pesanan kedua.

**04.6 · 06:48 · 13 detik** [Visual] — Ikuti status stok, pembayaran gagal, lalu stok tersedia lagi.

> Bab keenam, distributed systems. Beberapa komputer kerja bareng lewat jaringan. Misalnya, kalau pembayarannya gagal, gimana layanan pembayaran ngabarin layanan stok supaya sepatunya bisa dijual lagi?

**04.7 · 07:01 · 13 detik** [Visual] — Tunjuk tiga contoh, lalu kembali ke Vision Store.

> Di bab terakhir, kita latihan merancang aplikasi chat, layanan video, dan sistem pembayaran. Buat proyek akhirnya, kalian akan merancang Vision Store sendiri untuk menghadapi promo besar.

## 05 · Latihan kelas · satu stok, dua HP · 07:14–08:25

**05.1 · 07:14 · 11 detik** [Visual] — Tunjuk stok satu pasang di tengah, lalu kedua HP.

> Sekarang kita latihan. Saya balikin dulu stoknya kayak di awal. Sepatu ukuran empat puluh dua tinggal sepasang. Kali ini, Andi dan Alex sama-sama mau beli.

**05.2 · 07:25 · 11 detik** [Visual] — Klik sekali di HP Andi, lalu tunjuk tombol yang nonaktif.

> Saya punya usul. Begitu Andi pencet tombol pesan, langsung saya matiin tombolnya. Sekarang Andi nggak bisa pencet dua kali.

**05.3 · 07:36 · 11 detik** [Visual] — Tunjuk HP Alex. Sisakan tiga detik untuk jawaban.

> Aturan yang sama juga berlaku di HP Alex. Kalau masing-masing klik sekali, berapa request yang sampai ke server?

**05.4 · 07:47 · 12 detik** [Visual] — Hitung satu paket dari Andi, lalu satu dari Alex.

> Dua. Satu dari Andi, satu dari Alex. Coba perhatiin, kedua tombolnya berfungsi persis seperti yang kita mau. Masing-masing cuma bisa dipencet sekali.

**05.5 · 07:59 · 13 detik** [Visual] — Ikuti dua jalur ke server, lalu tunjuk stok terakhir di database.

> Tombol tadi cuma membatasi klik di masing-masing HP. Di server, kita perlu pastiin dua pesanan ini nggak sama-sama berhasil kalau stoknya tinggal sepasang.

**05.6 · 08:12 · 13 detik** [Visual] — Tunjuk hasil jika Andi berhasil lebih dulu. Bedakan target desain dari cara menerapkannya.

> Misalnya, Andi dapat sepatu terakhir. Waktu giliran Alex, stoknya udah nol. Alex harus dikasih tahu kalau sepatunya habis. Gimana kalau request-nya barengan? Kita bahas di bab ketiga.

## 06 · Cara menilai sebuah rancangan · 08:25–09:10

**06.1 · 08:25 · 10 detik** [Hybrid] — Tatap kamera. Beri kelas waktu untuk mengingat latihan stok.

> Kita rangkum, ya. Mulai dari kebutuhan pengguna. Di latihan stok tadi, apa yang perlu kita pastikan?

**06.2 · 08:35 · 11 detik** [Hybrid] — Tunjuk satu pasang dan satu pembeli. Ikuti dua HP ke catatan yang sama.

> Sepasang sepatu cuma boleh terjual sekali. Baru kita telusuri alurnya. Dua HP bisa ngirim dua request ke server untuk stok yang sama.

**06.3 · 08:46 · 11 detik** [Hybrid] — Tunjuk worker yang berhenti dan tugas yang masih menunggu.

> Lalu, kita uji saat ada gangguan. Tadi saya matiin worker. Andi tetap dapat nomor pesanan, tapi emailnya harus nunggu.

**06.4 · 08:57 · 13 detik** [Hybrid] — Bandingkan waktu tunggu dengan tambahan tugas operasional.

> Terakhir, jelasin alasan kita milih rancangan itu. Saya pilih antrean supaya Andi lebih cepat dapat konfirmasi. Konsekuensinya, saya perlu mantau antrean dan worker.

## 07 · Mulai dari satu klik · 09:10–09:33

**07.1 · 09:10 · 11 detik** [Visual] — Sorot jalur dari HP ke katalog. Biarkan bagian lain meredup.

> Jadi, kita mulai dari kebutuhan pengguna, lalu kita rancang dan uji cara kerja sistemnya. Untuk sekarang, perhatiin jalur dari HP Andi ke katalog.

**07.2 · 09:21 · 12 detik** [Visual] — Tunjuk tombol View Catalog dan server.

> Di episode berikutnya saya akan klik View Catalog. Kita akan lihat apa yang sebenarnya dikirim browser ke server dan gimana jawabannya bisa muncul jadi daftar sepatu.
