# EP 00 · Apa Itu System Design?

Naskah video YouTube · System Design dengan studi kasus Vision Store

*Teks biasa dibacakan. Teks miring adalah arahan layar.*

## 01 · Pembuka

*Wajah penuh, lalu tampilkan diagram lengkap selama beberapa detik.*

Halo, di seri ini kita akan bahas **System Design**, yaitu cara merancang sistem di balik sebuah aplikasi. Video pertama ini isinya gambaran besarnya dulu, supaya kita tahu bagian apa saja yang akan dibahas.

Biar gampang kebayang, kita mulai dari sesuatu yang mungkin sering kita lakukan.

Kita buka toko online, lihat barang, bayar. Kelihatannya simpel. Tapi di belakangnya bisa ada banyak bagian yang bekerja sama, seperti di gambar ini.

Nggak usah dihafal. Kita bangun gambarnya satu-satu, dari yang paling kecil. Merancang bagian-bagian ini, tugasnya, dan cara mereka berkomunikasi supaya kebutuhan pengguna terpenuhi, itu yang disebut **System Design**.

## 02 · Mulai dari satu server

*Tambahkan satu server di kanan HP. Buka katalog, lalu tunjukkan permintaan dan balasannya.*

Toko sepatu kita namanya Vision Store. Aplikasi di HP yang minta daftar sepatu kita sebut **client**. Program toko yang menjawab permintaan tadi disebut **server**.

Di awal, satu server cukup buat melayani pembeli kita.

## 03 · DNS

*Tambahkan DNS di atas HP. Kirim visionstore.example ke DNS. Kembalikan 192.0.2.10 ke HP, lalu sorot jalur dari HP ke server.*

Di browser, kita cukup ngetik nama website. Untuk menghubungi server, browser perlu alamat IP.

**DNS** membantu mencarikan alamat IP dari nama tadi. Mirip daftar kontak di HP. Kita pilih nama teman, HP yang mencarikan nomornya.

## 04 · Database

*Tambahkan Database di kanan server. Simpan stok dan pesanan. Restart server sebentar, lalu tampilkan kembali data yang sama.*

Kalau server kita restart, stok dan pesanan yang udah masuk harus tetap ada. Jadi kita simpan di **database**, tempat kita menyimpan dan mengatur data supaya gampang dicari dan diperbarui.

## 05 · Replica server dan load balancer

*Mulai promo. Perlihatkan request menumpuk, lalu gandakan server jadi tiga.*

Begitu ada promo, pengunjungnya membeludak. Satu server mulai kewalahan. Kita jalankan beberapa salinan program toko yang sama. Tiap salinan ini disebut **replica**.

*Letakkan Load Balancer di depan ketiga server. Ikuti tiga request ke server yang berbeda. Matikan satu server, lalu kirim request berikutnya.*

Yang membagi request ke tiga server ini namanya **load balancer**. Mirip petugas antrean yang mengarahkan pembeli ke kasir yang tersedia.

Begitu load balancer mendeteksi salah satu server mati, request baru diarahkan ke server yang masih hidup.

## 06 · Replica database

*Tambahkan satu salinan database. Beri label Primary dan Read Replica. Tunjukkan stok di Primary berubah dari 1 ke 0, lalu perubahan yang sama menyusul di replica.*

Ketiga server tadi masih baca data dari satu database. Sekarang giliran databasenya yang sibuk.

Database juga bisa punya **replica**. Kita tulis perubahan ke database utama, lalu salin ke replica. Sebagian permintaan baca bisa kita arahkan ke sana.

Lihat angka stoknya. Di database utama udah nol, di replica masih satu. Proses menyalin data butuh waktu. Jadi waktu ada yang mau beli sepatu terakhir, kita cek dan kurangi stoknya di database utama dalam satu langkah.

## 07 · Cache

*Tambahkan Cache di antara server dan database. Pembeli pertama membuka Vision One. Simpan salinan data produk di cache. Layani pembeli berikutnya dari cache.*

Ribuan orang buka halaman sepatu yang sama. Supaya server nggak perlu baca database setiap kali, kita simpan sementara data produknya di **cache**.

Data di cache cepat dibaca, tapi bisa ketinggalan. Misalnya, harga di database udah turun, di cache masih harga lama.

## 08 · CDN

*Tambahkan CDN di dekat HP. Sorot foto Vision One. Perlihatkan foto diambil dari lokasi CDN yang dekat dengan pembeli.*

Foto sepatu itu file besar. Supaya pembeli bisa ambil fotonya dari lokasi yang dekat, kita pakai **CDN**, atau **Content Delivery Network**. Ini jaringan server yang menyimpan salinan file di berbagai lokasi.

## 09 · Queue

*Tambahkan Queue dan Worker di samping server.*

Setelah bayar, toko mengirim email konfirmasi. Pembeli nggak perlu menunggu emailnya terkirim. Server menaruh tugas itu di **queue**, yaitu antrean pekerjaan. Program lain yang disebut **worker** mengerjakannya menyusul.

## 10 · Saat ada yang rusak

*Tambahkan kotak Payment Gateway yang tersambung ke Server. Lalu beri tanda silang merah di Database utama dan di panah ke Payment Gateway.*

Sistem juga harus siap waktu ada yang nggak beres.

Kalau database utama mati, salah satu replica bisa diangkat menggantikannya. Perpindahan ke cadangan ini disebut **failover**.

Untuk memproses pembayaran, server toko menghubungi layanan yang disebut **payment gateway**. Kalau responsnya lama, server toko nggak bisa nunggu selamanya. Kita pasang **timeout**, yaitu batas waktu menunggu. Habis itu, cek dulu status pembayarannya sebelum mencoba lagi, supaya pembeli nggak ditagih dua kali.

Setelah pembayaran, payment gateway mengirim pemberitahuan ke server toko. Pemberitahuan otomatis seperti ini disebut **webhook**. Orang iseng bisa saja mengirim yang palsu, jadi server harus memeriksa keasliannya sebelum menganggap pesanan lunas.

## 11 · Menuju jutaan pengguna

*Perbanyak ikon pengguna, lalu belah Database jadi beberapa bagian.*

Kalau pengguna dan datanya terus bertambah, muncul masalah baru.

Satu database utama bisa jadi nggak cukup, jadi datanya dibagi ke beberapa database. Ini disebut **sharding**.

Kalau ada yang membanjiri toko dengan request, jumlah request dari satu sumber kita batasi. Namanya **rate limiting**.

Bagiannya sudah banyak, jadi sistem harus dipantau supaya tim tahu mana yang lambat atau rusak. Ini **monitoring**.

Dan kalau satu aplikasi makin sulit diubah oleh banyak tim, aplikasinya bisa dipecah jadi layanan-layanan kecil yang disebut **microservices**. Ini pilihan, bukan kewajiban.

## 12 · Penutup

*Tampilkan diagram lengkap. Sorot jalur HP → DNS untuk cari alamat, HP → CDN untuk foto, lalu HP → Load Balancer → replica Server. Dari server, tunjukkan jalur ke Cache, Database utama dan replica, lalu Server → Queue → Worker dan Server ↔ Payment Gateway.*

Sekarang kita sudah bisa baca gambar di awal tadi. Tiap bagian muncul karena ada masalah, dan tiap bagian membawa biaya serta kerumitan baru. Toko kecil nggak butuh semuanya.

*Tampilkan peta lima babak.*

Di seri ini kita ikuti perjalanan Vision Store dalam lima babak, dari ratusan sampai jutaan pengguna. Kita mulai dari toko baru buka, lalu promo pertama, pesanan mulai bermasalah, saat ada yang rusak, dan akhirnya menuju jutaan pengguna.

Di episode berikutnya kita mulai dari dasarnya. Waktu katalog dibuka, **request** apa yang dikirim HP dan **response** apa yang dikirim balik oleh server?
