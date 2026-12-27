# System Design · EP 02 · How the Internet Works

**Draf untuk uji baca** · The Classroom · 12:56 perkiraan · 7 scene · 52 beat

[Episode 01](01-client-server-request-response.md) · [Kurikulum](../../kurikulum.md)

Bacakan hanya paragraf kutipan. Durasi sudah mencakup jeda untuk menjawab. Naskah ini berdiri sendiri dan belum dipakai Director.

**Tujuan kelas.** Penonton bisa menjelaskan bagaimana browser menemukan server dan membuka halaman utama Vision Store. Di akhir kelas, mereka bisa menjelaskan kenapa mematikan server lama terlalu cepat bisa membuat sebagian pembeli gagal membuka toko.

## 01 · Sebelum tombol View Catalog muncul · 00:00–00:53

**01.1 · 00:00 · 12 detik** — Tatap kamera. Beri jeda sebentar setelah menyebut tombolnya.

> Masih ingat tombol View Catalog di website Vision Store? Di episode sebelumnya, kita klik tombol ini buat ngambil daftar sepatu dan harganya.

**01.2 · 00:12 · 12 detik** — Ajak kelas mundur ke saat Andi baru membuka browser.

> Kali ini, kita mundur sedikit. Andi baru buka browser di HP-nya. Halaman tokonya belum ada. Tombol View Catalog tadi juga belum ada.

**01.3 · 00:24 · 14 detik** — Baca visionstore.example sebagai “vision store titik example”.

> Sekarang Andi ketik visionstore.example, lalu tekan Enter. Di sini Andi cuma ngasih tahu nama websitenya. Dari nama itu, gimana browser tahu harus menghubungi server yang mana?

**01.4 · 00:38 · 15 detik** — Tatap kamera. Tetapkan tujuan kelas.

> Hari ini kita akan ikuti perjalanan satu halaman website sampai muncul di HP Andi. Setelah itu, kita coba pindahin Vision Store ke server lain. Kita lihat apa pengaruhnya buat pembeli.

## 02 · Dari nama website ke alamat IP · 00:53–02:40

**02.1 · 00:53 · 14 detik** — Sebutkan konteks kunjungan pertama.

> HP Andi udah terhubung ke internet lewat Wi-Fi di rumahnya. Kita anggap ini pertama kalinya Andi buka Vision Store dan belum ada koneksi ke server toko.

**02.2 · 01:07 · 17 detik** — Bedakan nama yang diketik Andi dengan alamat tujuan di jaringan.

> Nama visionstore.example yang Andi ketik tadi kita sebut nama domain. Untuk mengirim data ke server Vision Store, HP Andi perlu tahu alamat tujuan di jaringan. Nah, alamat ini yang kita sebut alamat IP.

**02.3 · 01:24 · 17 detik** — Baca 192.0.2.10 per kelompok angka. Berhenti sebentar sesudahnya.

> Di contoh ini, alamat IP server Vision Store adalah 192.0.2.10. Angka ini nggak perlu kalian hafalin, ya. Yang perlu kita pahami, gimana HP Andi bisa dapat alamat tadi?

**02.4 · 01:41 · 13 detik** — Kenalkan DNS lewat kebutuhan pengguna.

> Ada sistem yang bisa membantu kita mencari alamat IP berdasarkan nama domain. Namanya Domain Name System, atau DNS. Kita coba pakai nama toko tadi, ya.

**02.5 · 01:54 · 16 detik** — Kenalkan resolver melalui tugasnya.

> HP Andi mengirim pertanyaan ke layanan yang namanya DNS resolver. Kira-kira bunyinya begini, “Alamat IP untuk visionstore.example berapa, ya?” Resolver ini yang mencarikan jawabannya, lalu mengirimkannya ke HP Andi.

**02.6 · 02:10 · 14 detik** — Beri waktu untuk membedakan dua tujuan. Jeda 3 detik.

> Sekarang HP Andi udah punya alamat IP-nya. Untuk minta halaman utama, siapa yang perlu dihubungi berikutnya? DNS resolver atau server Vision Store?

**02.7 · 02:24 · 16 detik** — Jawab dulu, lalu hubungkan dengan rencana pindah server.

> Server Vision Store. Perhatiin pembagian tugasnya. Resolver membantu kita menemukan alamat. Server di alamat itu yang melayani permintaan halaman. Nanti kita lihat kenapa pemisahan ini berguna waktu tokonya pindah server.

## 03 · Bagaimana data sampai ke server? · 02:40–04:12

**03.1 · 02:40 · 17 detik** — Kembali ke sambungan HP Andi. Mulai dari jaringan yang dekat dengan penonton.

> Nah, HP Andi terhubung ke Wi-Fi di rumah, sementara server Vision Store ada di jaringan lain. Internet menghubungkan jaringan-jaringan ini. Sekarang kita lihat gimana data bisa berpindah dari satu jaringan ke jaringan berikutnya.

**03.2 · 02:57 · 15 detik** — Kenalkan istilah setelah menjelaskan apa yang dikirim.

> Data yang kita kirim lewat internet dibagi jadi bagian-bagian kecil. Kita ambil satu bagian yang siap dikirim lewat jaringan. Ini yang kita sebut paket IP. Coba lihat alamat tujuannya.

**03.3 · 03:12 · 17 detik** — Ikuti satu paket. Gunakan alamat yang sudah dikenal.

> Pertanyaan ke resolver tadi juga dikirim lewat jaringan. Kali ini kita ikuti paket yang tujuannya server Vision Store, yang IP-nya berakhiran sepuluh. Dari HP Andi, paket ini sampai dulu ke router Wi-Fi di rumahnya.

**03.4 · 03:29 · 15 detik** — Tekankan keputusan yang dibuat satu router.

> Router itu ngapain? Dia baca alamat tujuan paket, lalu menentukan ke mana paket ini diteruskan. Dalam contoh kita, langkah berikutnya adalah masuk ke jaringan penyedia internet Andi.

**03.5 · 03:44 · 12 detik** — Lanjutkan perjalanan tanpa menambah istilah baru.

> Dari sana, paketnya bisa melewati beberapa router lagi. Masing-masing menentukan langkah berikutnya sampai paket tiba di jaringan tempat server Vision Store berada.

**03.6 · 03:56 · 16 detik** — Tatap kamera. Bedakan tugas DNS dan router.

> Jadi, ada dua pertanyaan yang berbeda. “Alamat IP Vision Store berapa?” Kita pakai DNS untuk menjawabnya. “Supaya sampai ke alamat itu, paket ini saya teruskan ke mana?” Itu tugas router.

## 04 · Apa yang disiapkan sebelum meminta halaman? · 04:12–06:33

**04.1 · 04:12 · 13 detik** — Hubungkan kembali dengan request di Episode 01.

> Kita udah tahu gimana caranya paket bisa sampai ke server. Sekarang kita lihat isi percakapan antara HP Andi dan server Vision Store. Kapan browser mulai minta halaman utamanya?

**04.2 · 04:25 · 17 detik** — Tegaskan bahwa ini satu contoh koneksi baru.

> Kalau kalian perhatiin alamat lengkap Vision Store, di depannya ada tulisan HTTPS. Di contoh ini, browser akan membuka koneksi baru menggunakan TCP, lalu mengamankannya dengan TLS. Kita bahas satu per satu, ya.

**04.3 · 04:42 · 16 detik** — Beri jeda pendek setiap kali berganti pembicara. Ini perumpamaan.

> Kalau kita terjemahkan, kira-kira HP Andi bilang, “Saya mau buka koneksi.” Server membalas, “Oke, saya siap. Balasan saya sampai, nggak?” HP Andi mengonfirmasi, “Iya, balasannya sampai.”

**04.4 · 04:58 · 14 detik** — Sebut istilahnya setelah ketiga langkah selesai.

> Tiga langkah untuk membuka koneksi ini namanya TCP three-way handshake. Pesan-pesan tadi juga dibawa oleh paket yang melewati router, seperti yang baru kita bahas.

**04.5 · 05:12 · 17 detik** — Berikan contoh konkret fungsi TCP saat ada data yang hilang.

> Kenapa kita pakai TCP? Misalnya ada bagian halaman yang hilang di perjalanan. Dengan TCP, bagian yang hilang bisa dikirim ulang. Data yang sampai juga disusun sesuai urutannya sebelum diserahkan ke aplikasi.

**04.6 · 05:29 · 18 detik** — Kenalkan fungsi TLS dari sudut pandang browser.

> Koneksi TCP-nya udah terbuka. Sekarang giliran TLS. Coba ingat lagi nama yang diketik Andi tadi. Salah satu tugas browser di tahap ini adalah memeriksa apakah sertifikat yang diberikan server sah untuk nama visionstore.example.

**04.7 · 05:47 · 15 detik** — Jelaskan enkripsi tanpa membahas cara kerjanya.

> Browser dan server juga menyiapkan enkripsi. Artinya, isi pesan yang dikirim di antara keduanya disandikan. Router tetap bisa membaca alamat tujuan untuk meneruskan paket, sementara isi pesannya terlindungi.

**04.8 · 06:02 · 17 detik** — Tatap kamera. Jeda 3 detik setelah pertanyaan.

> Kalau saya lagi ngecek kenapa halaman nggak bisa dibuka, urutan ini penting. Misalnya koneksi TCP tadi gagal terbentuk. Kira-kira, server Vision Store udah menerima permintaan halamannya belum?

**04.9 · 06:19 · 14 detik** — Jelaskan apa yang bisa diperiksa seorang developer.

> Belum. Jadi, bisa aja Andi udah menekan Enter, tapi di catatan request aplikasi kita belum ada apa-apa. Dalam kasus tadi, saya akan periksa koneksinya dulu.

## 05 · Dari request pertama sampai tombol muncul · 06:33–08:23

**05.1 · 06:33 · 14 detik** — Baca GET / sebagai “get slash”.

> Kita kembali ke Andi. Kali ini koneksinya berhasil dibuka dan diamankan. Sekarang browser bisa mengirim HTTP request untuk halaman utama. Coba baca permintaannya, GET /.

**05.2 · 06:47 · 13 detik** — Jelaskan makna / untuk website contoh.

> Perhatiin garis miring setelah GET. Di Vision Store, alamat ini dipakai untuk meminta halaman utama. Di halaman itulah nanti Andi bisa menemukan tombol View Catalog.

**05.3 · 07:00 · 16 detik** — Hubungkan isi response dengan satu elemen yang dikenal.

> Server kemudian mengirim HTTP response. Di bagian body ada HTML, yaitu teks yang menjelaskan susunan halaman. Di contoh kita, salah satu bagiannya menjelaskan bahwa ada tombol bertuliskan View Catalog.

**05.4 · 07:16 · 14 detik** — Ikuti perjalanan kembali ke HP Andi.

> Data halaman ini dikirim lewat koneksi tadi. Paket-paketnya kembali melewati jaringan sampai ke HP Andi. Browser membaca HTML yang diterima dan mulai menyusun halaman.

**05.5 · 07:30 · 13 detik** — Berhenti sejenak saat menyebut tombol. Jeda 2 detik setelah pertanyaan.

> Nah, ini dia tombol View Catalog yang kita klik kemarin. Sampai di sini, browser udah minta daftar harga sepatu belum?

**05.6 · 07:43 · 13 detik** — Baca GET /products sebagai “get slash products”.

> Belum. GET / tadi buat minta halaman utama. Baru setelah Andi klik View Catalog, browser mengirim GET /products untuk mengambil daftar sepatu dan harganya.

**05.7 · 07:56 · 14 detik** — Tatap kamera. Kaitkan dengan keputusan kapan data diminta.

> Ini salah satu keputusan System Design kita. Kita bisa langsung menyertakan katalog di halaman utama, atau menunggu sampai pengunjung klik tombolnya. Di Vision Store, kita pilih cara kedua.

**05.8 · 08:10 · 13 detik** — Jelaskan pengaruh pilihan tadi ke pengunjung.

> Apa pengaruhnya? Orang yang cuma mampir nggak perlu mengunduh katalog. Tapi setelah Andi klik tombol itu, dia perlu menunggu satu response lagi sampai daftar sepatunya muncul.

## 06 · Kalau Vision Store pindah server · 08:23–11:45

**06.1 · 08:23 · 15 detik** — Mulai percobaan terpisah. Kenalkan alasan dan tujuan pindah server.

> Sekarang kita coba pindahin Vision Store. Misalnya, server lama mau kita matikan untuk perawatan. Kita udah menyiapkan server pengganti yang bisa melayani website yang sama.

**06.2 · 08:38 · 16 detik** — Baca alamat baru sekali. Selanjutnya gunakan “server lama” dan “server baru”.

> Server lama pakai alamat IP yang ujungnya sepuluh. Alamat server baru 192.0.2.20. Kalau servernya pindah, apa kita juga harus minta Andi mengetik alamat website yang berbeda?

**06.3 · 08:54 · 14 detik** — Tunjuk hal yang berubah dan hal yang tetap.

> Andi tetap bisa mengetik visionstore.example. Kita yang mengatur alamat IP mana yang dicantumkan di catatan DNS untuk nama itu. Nah, di sinilah manfaatnya punya nama domain.

**06.4 · 09:08 · 13 detik** — Tahan dulu keputusan mematikan server lama.

> Sekarang saya mau ganti alamat IP di catatan DNS tadi. Begitu selesai, apa server lama bisa langsung saya matikan? Kita coba dulu, ya.

**06.5 · 09:21 · 16 detik** — Kenalkan penyimpanan sementara melalui fungsinya.

> Ada satu hal yang perlu kita perhatiin. DNS resolver bisa menyimpan jawaban untuk sementara. Jadi, kalau ada orang lain yang tanya alamat website yang sama, resolver bisa langsung pakai jawaban tadi.

**06.6 · 09:37 · 14 detik** — Kenalkan batas waktu sebelum mulai menghitung.

> Berapa lama jawaban itu boleh dipakai? Ada batas waktunya, namanya Time to Live atau TTL. Kita ambil contoh enam puluh detik, berarti satu menit.

**06.7 · 09:51 · 14 detik** — Mulai hitungan saat resolver menerima jawaban.

> Misalnya, jam sepuluh pas, ada orang yang buka Vision Store. Kebetulan dia pakai resolver yang sama dengan Andi. Resolver ini lalu menyimpan alamat server lama selama satu menit.

**06.8 · 10:05 · 16 detik** — Bedakan catatan yang diubah pengelola dan jawaban yang sudah disimpan resolver.

> Dua puluh detik kemudian, saya ubah catatan DNS supaya mengarah ke server baru. Tapi coba hitung sisa waktu di resolver tadi. Enam puluh detik dikurangi dua puluh, masih ada empat puluh detik.

**06.9 · 10:21 · 19 detik** — Jeda 3 detik. Beri kelas waktu mengingat kondisi setiap resolver.

> Sebelum waktunya habis, Andi dan Alex sama-sama buka Vision Store. HP mereka minta alamat IP. Alex pakai resolver lain yang belum menyimpan jawabannya. Kira-kira, mereka bakal dapat alamat yang sama?

**06.10 · 10:40 · 17 detik** — Jelaskan alasan masing-masing hasil.

> Kita lihat Andi dulu. Resolver-nya masih punya jawaban yang boleh dipakai, jadi Andi dapat alamat lama. Resolver Alex mencari jawaban terbaru. Alex dapat alamat server baru. Padahal, nama yang mereka ketik sama persis.

**06.11 · 10:57 · 17 detik** — Kembali ke pertanyaan tentang waktu mematikan server.

> Sekarang bayangin kalau tadi saya langsung matikan server lama. Alex bisa buka toko seperti biasa. Tapi HP Andi mencoba menghubungi server yang udah mati. Akibatnya, halaman toko di HP Andi bisa gagal terbuka.

**06.12 · 11:14 · 16 detik** — Tatap kamera. Tekankan keputusan dan konsekuensinya.

> Kalau saya yang mengatur perpindahan ini, saya biarkan kedua server tetap melayani pengunjung selama masa peralihan. Saya juga cek apakah masih ada request yang datang ke server lama sebelum mematikannya.

**06.13 · 11:30 · 15 detik** — Simpulkan kaitannya dengan System Design.

> Nah, ini salah satu keputusan dalam System Design. Kita sengaja menjalankan dua server untuk sementara. Memang ada biaya tambahan, tapi pengunjung yang masih memakai alamat lama tetap bisa membuka toko.

## 07 · Coba jelaskan perjalanan satu halaman · 11:45–12:56

**07.1 · 11:45 · 14 detik** — Tatap kamera. Jeda 3 detik setelah pertanyaan.

> Sekarang coba jelasin pakai bahasa kalian sendiri. Dari Andi menekan Enter sampai tombol View Catalog muncul, apa aja yang harus terjadi di contoh kita tadi?

**07.2 · 11:59 · 15 detik** — Rangkum berdasarkan fungsi masing-masing.

> Pertama, HP Andi pakai DNS untuk mencari alamat IP server. Router memakai alamat itu untuk meneruskan paket. Lalu kita ikuti bagaimana TCP dan TLS menyiapkan koneksi yang aman.

**07.3 · 12:14 · 13 detik** — Tutup perjalanan di titik awal Episode 01.

> Setelah itu browser minta halaman utama. Server mengirim HTML, lalu browser menampilkan halaman yang berisi tombol View Catalog. Dari sinilah perjalanan kita di episode sebelumnya dimulai.

**07.4 · 12:27 · 14 detik** — Kembalikan perhatian ke kebutuhan Andi.

> Sekarang Andi mau lihat kategori Sneakers aja. Di Vision Store, kategori ini punya nomor tujuh belas. Gimana browser menyampaikan pilihan Andi supaya server tahu produk mana yang harus dikirim?

**07.5 · 12:41 · 15 detik** — Tatap kamera. Tutup dengan tujuan Episode 03.

> Di episode berikutnya kita akan bahas API. Kita lihat apa yang perlu disepakati browser dan server, termasuk jawaban apa yang diterima Andi kalau kategori yang diminta ternyata nggak ada.

---

### Catatan untuk peninjauan naskah

- Nama `visionstore.example` dan IP `192.0.2.10` serta `192.0.2.20` dipakai sebagai contoh. Sebut alamat lengkap sekali, lalu pakai “server lama” dan “server baru”.
- Untuk perjalanan pertama, ikuti satu koneksi HTTPS baru lewat TCP dan TLS. Percakapan tiga langkah hanya perumpamaan. Di dunia nyata browser juga bisa memakai koneksi yang sudah ada atau memakai HTTP/3 lewat QUIC.
- Halaman utama pada contoh ini berisi tombol **View Catalog**. Kita fokus pada satu permintaan HTML. Permintaan lain untuk gambar, gaya halaman, dan kode aplikasi tidak dibahas. `GET /products` mengikuti klik di Episode 01.
- Percobaan pindah server dimulai terpisah dari kunjungan pertama. Kedua server sudah siap melayani domain yang sama. Andi dan Alex membuka koneksi baru tanpa alamat tersimpan di perangkat masing-masing. Hanya resolver Andi yang masih menyimpan jawaban lama.
- Dalam simulasi, resolver Andi memakai jawaban yang disimpan pukul 10.00.00 selama 60 detik. Pengelola mengganti alamat pada 10.00.20. Kedua HP bertanya sebelum 10.01.00. Resolver Alex sudah bisa membaca alamat baru. Empat puluh detik adalah sisa masa berlaku jawaban pada satu resolver saat alamat diganti. Lama masa peralihan sebenarnya bergantung pada kondisi layanan.
- Episode 03 melanjutkan pilihan kategori Sneakers nomor 17 dan membahas kesepakatan antara client dan server.
