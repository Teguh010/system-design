# System Design · EP 00 · Apa Itu System Design?

**The Classroom · System Design Fundamentals** · 06:30 · 12 scene · 26 beat

[Director](http://localhost:3000/prototype/director/sd-00/) · [Silabus](../../kurikulum.md) · [Panduan produksi](../../../PLAN.md) · [Versi singkat](00-peta-kelas.md)

Baca hanya kutipan. Diagram di awal dan akhir sama. Di tengah, tambahkan komponen sesuai kebutuhan Vision Store. Angka stok, harga, dan batas request hanya ilustrasi.

## 01 · Pembuka · 00:00–00:51

**01.1 · 00:00 · 17 detik** [Instructor] — Tatap kamera. Kenalkan tujuan seri.

> Halo, di seri ini kita akan bahas System Design, yaitu cara merancang sistem di balik sebuah aplikasi. Video pertama ini isinya gambaran besarnya dulu, supaya kita tahu bagian apa saja yang akan dibahas.

**01.2 · 00:17 · 18 detik** [Visual] — Ikuti pembeli dari katalog ke pembayaran, lalu buka peta.

> Biar gampang kebayang, kita mulai dari sesuatu yang mungkin sering kita lakukan. Kita buka toko online, lihat barang, bayar. Kelihatannya simpel. Tapi di belakangnya bisa ada banyak bagian yang bekerja sama, seperti di gambar ini.

**01.3 · 00:35 · 16 detik** [Hybrid] — Tunjuk komponen yang terhubung di peta Vision Store.

> Nggak usah dihafal. Kita bangun gambarnya satu-satu, dari yang paling kecil. Merancang bagian-bagian ini, tugasnya, dan cara mereka berkomunikasi supaya kebutuhan pengguna terpenuhi, itu yang disebut System Design.

## 02 · Mulai dari satu server · 00:51–01:09

**02.1 · 00:51 · 18 detik** [Visual] — Tunjuk HP, lalu ikuti request dan response.

> Toko sepatu kita namanya Vision Store. Aplikasi di HP yang minta daftar sepatu kita sebut client. Program toko yang menjawab permintaan tadi disebut server. Di awal, satu server cukup buat melayani pembeli kita.

## 03 · DNS · 01:09–01:28

**03.1 · 01:09 · 19 detik** [Visual] — Ikuti nama domain ke DNS dan alamat IP kembali ke HP.

> Di browser, kita cukup ngetik nama website. Untuk menghubungi server, browser perlu alamat IP. DNS membantu mencarikan alamat IP dari nama tadi. Mirip daftar kontak di HP. Kita pilih nama teman, HP yang mencarikan nomornya.

## 04 · Database · 01:28–01:44

**04.1 · 01:28 · 16 detik** [Visual] — Sorot stok dan pesanan saat server restart.

> Kalau server kita restart, stok dan pesanan yang udah masuk harus tetap ada. Jadi kita simpan di database, tempat kita menyimpan dan mengatur data supaya gampang dicari dan diperbarui.

## 05 · Replica server dan load balancer · 01:44–02:18

**05.1 · 01:44 · 14 detik** [Visual] — Tunjuk request yang menumpuk dan dua server tambahan.

> Begitu ada promo, pengunjungnya membeludak. Satu server mulai kewalahan. Kita jalankan beberapa salinan program toko yang sama. Tiap salinan ini disebut replica.

**05.2 · 01:58 · 11 detik** [Visual] — Ikuti tiga request lewat load balancer.

> Yang membagi request ke tiga server ini namanya load balancer. Mirip petugas antrean yang mengarahkan pembeli ke kasir yang tersedia.

**05.3 · 02:09 · 9 detik** [Visual] — Sorot server yang mati dan jalur penggantinya.

> Begitu load balancer mendeteksi salah satu server mati, request baru diarahkan ke server yang masih hidup.

## 06 · Replica database · 02:18–02:58

**06.1 · 02:18 · 8 detik** [Visual] — Ikuti tiga jalur menuju satu database.

> Ketiga server tadi masih baca data dari satu database. Sekarang giliran databasenya yang sibuk.

**06.2 · 02:26 · 13 detik** [Visual] — Tunjuk jalur tulis ke primary dan baca ke replica.

> Database juga bisa punya replica. Kita tulis perubahan ke database utama, lalu salin ke replica. Sebagian permintaan baca bisa kita arahkan ke sana.

**06.3 · 02:39 · 19 detik** [Hybrid] — Bandingkan angka stok sebelum dan sesudah replikasi.

> Lihat angka stoknya. Di database utama udah nol, di replica masih satu. Proses menyalin data butuh waktu. Jadi waktu ada yang mau beli sepatu terakhir, kita cek dan kurangi stoknya di database utama dalam satu langkah.

## 07 · Cache · 02:58–03:23

**07.1 · 02:58 · 14 detik** [Visual] — Ikuti pembacaan pertama, lalu pembacaan dari cache.

> Ribuan orang buka halaman sepatu yang sama. Supaya server nggak perlu baca database setiap kali, kita simpan sementara data produknya di cache.

**07.2 · 03:12 · 11 detik** [Visual] — Bandingkan harga di cache dan database.

> Data di cache cepat dibaca, tapi bisa ketinggalan. Misalnya, harga di database udah turun, di cache masih harga lama.

## 08 · CDN · 03:23–03:39

**08.1 · 03:23 · 16 detik** [Visual] — Ikuti foto dari lokasi CDN terdekat ke HP.

> Foto sepatu itu file besar. Supaya pembeli bisa ambil fotonya dari lokasi yang dekat, kita pakai CDN, atau Content Delivery Network. Ini jaringan server yang menyimpan salinan file di berbagai lokasi.

## 09 · Queue · 03:39–03:56

**09.1 · 03:39 · 17 detik** [Visual] — Ikuti tugas email dari server ke queue dan worker.

> Setelah bayar, toko mengirim email konfirmasi. Pembeli nggak perlu menunggu emailnya terkirim. Server menaruh tugas itu di queue, yaitu antrean pekerjaan. Program lain yang disebut worker mengerjakannya menyusul.

## 10 · Saat ada yang rusak · 03:56–04:50

**10.1 · 03:56 · 15 detik** [Visual] — Sorot replica yang menggantikan primary.

> Sistem juga harus siap waktu ada yang nggak beres. Kalau database utama mati, salah satu replica bisa diangkat menggantikannya. Perpindahan ke cadangan ini disebut failover.

**10.2 · 04:11 · 22 detik** [Visual] — Tunjuk batas waktu, lalu cek status pembayaran.

> Untuk memproses pembayaran, server toko menghubungi layanan yang disebut payment gateway. Kalau responsnya lama, server toko nggak bisa nunggu selamanya. Kita pasang timeout, yaitu batas waktu menunggu. Habis itu, cek dulu status pembayarannya sebelum mencoba lagi, supaya pembeli nggak ditagih dua kali.

**10.3 · 04:33 · 17 detik** [Visual] — Ikuti webhook dan periksa keasliannya sebelum menandai lunas.

> Setelah pembayaran, payment gateway mengirim pemberitahuan ke server toko. Pemberitahuan otomatis seperti ini disebut webhook. Orang iseng bisa saja mengirim yang palsu, jadi server harus memeriksa keasliannya sebelum menganggap pesanan lunas.

## 11 · Menuju jutaan pengguna · 04:50–05:43

**11.1 · 04:50 · 15 detik** [Visual] — Sorot pembagian data pengguna ke tiga shard.

> Kalau pengguna dan datanya terus bertambah, muncul masalah baru. Satu database utama bisa jadi nggak cukup, jadi datanya dibagi ke beberapa database. Ini disebut sharding.

**11.2 · 05:05 · 12 detik** [Visual] — Ikuti request dari satu sumber hingga batasnya tercapai.

> Kalau ada yang membanjiri toko dengan request, jumlah request dari satu sumber kita batasi. Namanya rate limiting.

**11.3 · 05:17 · 12 detik** [Visual] — Tunjuk lonjakan waktu respons.

> Bagiannya sudah banyak, jadi sistem harus dipantau supaya tim tahu mana yang lambat atau rusak. Ini monitoring.

**11.4 · 05:29 · 14 detik** [Hybrid] — Tunjuk tiga layanan yang bisa dipisah sesuai kebutuhan.

> Dan kalau satu aplikasi makin sulit diubah oleh banyak tim, aplikasinya bisa dipecah jadi layanan-layanan kecil yang disebut microservices. Ini pilihan, bukan kewajiban.

## 12 · Penutup · 05:43–06:30

**12.1 · 05:43 · 15 detik** [Hybrid] — Ikuti jalur di peta yang muncul saat pembuka.

> Sekarang kita sudah bisa baca gambar di awal tadi. Tiap bagian muncul karena ada masalah, dan tiap bagian membawa biaya serta kerumitan baru. Toko kecil nggak butuh semuanya.

**12.2 · 05:58 · 19 detik** [Visual] — Tunjuk lima babak perjalanan Vision Store.

> Di seri ini kita ikuti perjalanan Vision Store dalam lima babak, dari ratusan sampai jutaan pengguna. Kita mulai dari toko baru buka, lalu promo pertama, pesanan mulai bermasalah, saat ada yang rusak, dan akhirnya menuju jutaan pengguna.

**12.3 · 06:17 · 13 detik** [Visual] — Ikuti satu klik katalog sebagai pengantar EP 01.

> Di episode berikutnya kita mulai dari dasarnya. Waktu katalog dibuka, request apa yang dikirim HP dan response apa yang dikirim balik oleh server?
