# System Design · EP 01 · Client, Server, Request & Response

**Pilot format baru** · The Classroom · 06:52 perkiraan · 8 scene · 31 beat · YouTube 16:9 Hybrid

[Episode 00](00-what-is-system-design.md) · [Kurikulum](../../kurikulum.md) · [Susunan episode](../../../PLAN.md#susunan-episode-youtube)

Bacakan hanya paragraf kutipan. Durasi sudah mencakup tiga detik untuk setiap tebakan. Director membaca naskah ini langsung.

[Director 06:52](http://localhost:3000/prototype/director/sd-01/) · [Naskah Shorts](01-dua-harga.md) · [Director Shorts 00:42](http://localhost:3000/prototype/director/sd-01/?cut=short)

**Tujuan kelas.** Penonton bisa membaca isi HTTP request dan response, menjelaskan kenapa dua HP bisa menampilkan harga berbeda, membuktikannya di DevTools atau terminal, dan menghitung biaya polling saat promo.

**Penonton.** Developer pemula yang sudah pernah memakai browser dan menulis kode sederhana. Istilah baru di episode ini: client, server, HTTP request, HTTP response, dan polling.

## 01 · Satu toko, dua harga · 00:00–00:33

**01.1 · 00:00 · 14 detik** [Visual] — Tampilkan dua HP berdampingan pada produk yang sama. Lingkari $100 di HP Andi, lalu $50 di HP Alex.

> Dua HP ini buka toko yang sama, sepatu yang sama, di menit yang sama. Di HP Andi harganya seratus dolar. Di HP Alex lima puluh dolar.

**01.2 · 00:14 · 19 detik** [Instructor] — Tatap kamera. Perkenalkan diri sebagai engineer toko ini, lalu janjikan jawabannya.

> Saya engineer yang bikin toko ini, dan ini bukan bug. Begini memang cara client dan server bekerja. Di akhir video, kalian bisa jelasin kenapa harganya beda, dan keputusan apa yang harus saya ambil gara-gara ini.

## 02 · Siapa client, siapa server? · 00:33–01:17

**02.1 · 00:33 · 13 detik** [Hybrid] — Sorot tiga tokoh satu per satu. Cukup satu kalimat konteks.

> Tokonya namanya Vision Store, toko sepatu online yang saya pakai sebagai studi kasus. Andi dan Alex pembeli. Sarah pengelola toko yang ngatur harga.

**02.2 · 00:46 · 14 detik** [Visual] — Putar balik ke pagi hari. Buka katalog di HP Andi dan lepaskan satu paket ke server.

> Kita mundur ke tadi pagi, sebelum ada promo. Andi buka halaman katalog. Begitu halamannya kebuka, kode di browser Andi minta daftar produk ke server Vision Store.

**02.3 · 01:00 · 17 detik** [Visual] — Beri label Client pada browser Andi dan Server pada Vision Store. Tunjukkan server meminta data ke database.

> Yang minta data kita sebut client, di sini browser Andi. Yang melayani kita sebut server. Ini soal peran, bukan jenis perangkat. Server saya juga jadi client waktu dia minta data ke database.

## 03 · Isi HTTP request · 01:17–02:00

**03.1 · 01:17 · 9 detik** [Visual] — Bekukan paket di tengah jalur. Buka isinya dan tulis GET /products di papan.

> Kita hentikan pesannya di tengah jalan dan buka isinya. Ini HTTP request. Baris pertamanya GET /products.

**03.2 · 01:26 · 16 detik** [Visual] — Lingkari GET, lalu /products. Tampilkan POST /orders sebagai pembanding di samping.

> GET itu method. Artinya saya cuma mau ngambil data, nggak ngubah apa-apa. /products itu path, alamat data yang diminta. Untuk bikin pesanan, Vision Store pakai method lain, POST ke /orders.

**03.3 · 01:42 · 9 detik** [Hybrid] — Tebakan 1. Tahan isi request di layar. Beri tiga detik tanpa efek.

> Coba tebak. Di request ini, ada angka seratus dolar nggak?

**03.4 · 01:51 · 9 detik** [Visual] — Coret tanda tanya di request. Ikuti panah ke server dan database.

> Nggak ada. Request cuma bilang data apa yang dibutuhkan. Harganya disimpan di server, tepatnya di database.

## 04 · Jawaban dari server · 02:00–03:01

**04.1 · 02:00 · 11 detik** [Visual] — Server membaca database. Sorot baris Vision One dengan harga $100.

> Server nerima request, lalu baca daftar produk dari database. Vision One tercatat seratus dolar, harga yang dimasukin Sarah tadi pagi.

**04.2 · 02:11 · 14 detik** [Visual] — Lepaskan paket balasan. Buka isinya dan lingkari 200 OK.

> Server membalas dengan HTTP response. Baris pertamanya 200 OK. Angka dua ratus itu status code, artinya permintaan berhasil. Kalau path-nya nggak ada, biasanya kalian dapat 404.

**04.3 · 02:25 · 9 detik** [Visual] — Tampilkan body JSON. Sorot name lalu price.

> Di bawahnya ada body, isinya data dalam format JSON. Ada name Vision One dan price seratus.

**04.4 · 02:34 · 11 detik** [Visual] — Ikuti paket sampai HP Andi. Ubah data JSON menjadi kartu produk.

> Browser nerima data ini, lalu kode halaman menyusunnya jadi kartu produk. Dari sinilah seratus dolar di HP Andi berasal.

**04.5 · 02:45 · 16 detik** [Instructor] — Tatap kamera. Sebutkan pembagian tugas sebagai keputusan desain.

> Perhatiin pembagian tugasnya. Server menyiapkan data, browser ngatur tampilan. Kalau desain kartunya berubah, saya cukup ubah kode halaman. Response-nya tetap sama, dan aplikasi mobile pun bisa pakai data yang sama.

## 05 · Harga berubah, layar tidak · 03:01–04:18

**05.1 · 03:01 · 15 detik** [Visual] — Tampilkan jam 12.00. Sarah mengubah harga dan database menulis $50. HP Andi tetap terbuka.

> Jam dua belas siang, Sarah mulai promo. Harga Vision One diturunin jadi lima puluh dolar dan udah tersimpan di database. HP Andi masih membuka katalog yang sama.

**05.2 · 03:16 · 9 detik** [Visual] — Munculkan HP Alex. Kirim request yang identik dengan milik Andi.

> Lima menit kemudian, Alex buka katalog. Browser Alex ngirim request yang persis sama, GET /products.

**05.3 · 03:25 · 10 detik** [Hybrid] — Tebakan 2. Tampilkan kedua HP. Beri tiga detik tanpa efek.

> Sekarang tebak. Harga di HP Andi ikut berubah jadi lima puluh nggak?

**05.4 · 03:35 · 15 detik** [Visual] — Bandingkan waktu kedua response di garis waktu: Andi sebelum jam 12, Alex sesudahnya.

> Nggak. Alex dapat lima puluh karena server baca database setelah promo. Andi masih seratus karena response-nya diterima sebelum promo, dan sejak itu browser Andi belum minta lagi.

**05.5 · 03:50 · 15 detik** [Hybrid] — Tulis di papan: response = potret data saat request dijawab.

> Ini inti episode ini. Server cuma menjawab kalau ada request. Response itu potret data saat request dijawab. Begitu sampai di HP, isinya nggak ikut berubah waktu database berubah.

**05.6 · 04:05 · 13 detik** [Visual] — Andi menekan Refresh. Ikuti request dan response baru sampai kedua HP menampilkan $50.

> Andi tekan Refresh. Browser ngirim GET /products lagi, server baca database, dan response barunya membawa harga lima puluh dolar. Sekarang dua HP sama.

## 06 · Di dunia nyata · 04:18–05:08

**06.1 · 04:18 · 11 detik** [Visual] — Ganti ke tangkapan layar terminal. Jalankan perintah pertama di catatan produksi.

> Ini bukan cuma animasi. Saya buka terminal dan kirim GET ke API toko contoh yang terbuka untuk umum, namanya DummyJSON.

**06.2 · 04:29 · 10 detik** [Visual] — Lingkari HTTP/2 200, lalu title dan price di hasil perintah kedua.

> Baris pertamanya HTTP/2 200. Di body ada title dan price. Strukturnya sama dengan response Vision Store tadi.

**06.3 · 04:39 · 15 detik** [Visual] — Buka DevTools di browser. Tab Network, filter Fetch/XHR, refresh, lalu klik satu request.

> Di browser juga bisa. Buka DevTools, pilih tab Network, filter Fetch/XHR, lalu refresh halamannya. Klik satu request. Di Headers ada method dan status code, di Response ada body-nya.

**06.4 · 04:54 · 14 detik** [Instructor] — Tatap kamera. Ceritakan langkah debugging sebagai kebiasaan engineer.

> Kalau ada laporan harga salah di toko saya, ini yang pertama saya cek, response terakhir yang diterima browser. Kalau isinya masih seratus, masalahnya bukan di tampilan.

## 07 · Perlu update otomatis? · 05:08–06:21

**07.1 · 05:08 · 11 detik** [Hybrid] — Tampilkan pesan Sarah. Munculkan bubble Polling saat istilahnya disebut.

> Sarah pasti nanya, bisa nggak harganya berubah sendiri tanpa refresh? Bisa. Misalnya browser ngecek harga tiap sepuluh detik. Istilahnya polling.

**07.2 · 05:19 · 19 detik** [Visual] — Tebakan 3. Perbanyak HP sampai 10,000. Tulis 1 request / 10 s per HP. Beri tiga detik tanpa efek.

> Waktu promo, ada sepuluh ribu orang buka katalog. Kalau tiap HP ngirim satu request tiap sepuluh detik, berapa request per detik yang harus dilayani server cuma buat ngecek harga?

**07.3 · 05:38 · 10 detik** [Visual] — Tulis 10,000 ÷ 10 s = 1,000 requests/s. Tandai sebagian besar response sebagai harga yang sama.

> Sepuluh ribu dibagi sepuluh detik, seribu request per detik. Padahal hampir semua jawabannya sama, karena harganya nggak berubah.

**07.4 · 05:48 · 22 detik** [Instructor] — Tatap kamera. Tampilkan kartu keputusan: Decision, Why, Cost.

> Jadi keputusan saya, katalog nggak update otomatis. Alasannya, seribu request per detik itu mahal buat data yang jarang berubah. Harga yang saya bayar, pembeli bisa lihat harga lama sampai dia refresh. Makanya waktu checkout, server selalu ngecek ulang harga di database.

**07.5 · 06:10 · 11 detik** [Instructor] — Tatap kamera. Tunjukkan bahwa keputusan bergantung pada kebutuhan.

> Keputusan ini bisa beda kalau kebutuhannya beda. Di aplikasi saham, harga yang telat beberapa detik aja udah jadi masalah.

## 08 · Giliran kalian · 06:21–06:52

**08.1 · 06:21 · 13 detik** [Instructor] — Tatap kamera. Ajak penonton menjawab di komentar.

> Sekarang giliran kalian. Selain harga, data apa lagi di toko online yang menurut kalian nggak boleh telat sama sekali? Tulis jawabannya di komentar.

**08.2 · 06:34 · 18 detik** [Instructor] — Tatap kamera. Tutup dengan konflik episode berikutnya.

> Di episode berikutnya, saya pindahin Vision Store ke server baru. Alamat yang diketik pembeli sama persis, tapi sebagian malah gagal buka toko. Kenapa bisa begitu? Kita bahas di episode How the Internet Works.

---

### Catatan produksi

- **Susunan.** Scene 01 adalah cold open dari keadaan akhir percobaan. Scene 02 memutar balik ke pagi hari. Tebakan besar hanya ada di 03.3, 05.3 dan 07.2. Pertanyaan untuk komentar ada di 08.1.
- **Kamera.** Beat `[Instructor]` di 01.2, 04.5, 06.4, 07.4, 07.5 dan scene 08 memakai kamera penuh jika scene OBS kedua sudah siap. Sebelum itu, rekam sebagai Hybrid.
- **Animasi khas.** Garis waktu dua response: response Andi tercetak sebelum jam 12.00, response Alex sesudahnya. Saat 05.4, kedua kartu harga ditarik ke garis waktu supaya terlihat bahwa yang berbeda adalah waktu request, bukan isi request.
- **Scene 06 · Di dunia nyata.** Rekam terpisah sebagai tangkapan layar terminal dan browser, lalu sisipkan di antara 05.6 dan 07.1. Perintah yang dipakai sudah diuji dan membalas `HTTP/2 200` dengan field `title` dan `price`. Isi produknya bisa berubah, jadi narasi tidak menyebut nama atau harga produknya.

  ```bash
  curl -si https://dummyjson.com/products/1 | head -1
  curl -s https://dummyjson.com/products/1 | jq '{title, price}'
  ```

- **Panduan di Director.** Beat 06.1–06.3 menampilkan panduan untuk latihan. Saat produksi, rekam terminal dan [halaman demo](http://localhost:3000/prototype/product-demo.html) dengan koneksi internet. Perintah kedua membutuhkan `jq`. Di halaman demo, buka Network, pilih Fetch/XHR dan muat ulang untuk menangkap GET ke DummyJSON. Kembali ke papan atau kamera di 06.4.
- **Kartu keputusan 07.4.** Tulis di layar dalam bahasa Inggris: `Decision · No auto-refresh in catalog`, `Why · 1,000 requests/s for rarely changing data`, `Cost · Stale price until refresh`, `Guard · Checkout re-reads price on the server`.
- **Angka.** 10.000 pembeli × 1 request per 10 detik = 1.000 request per detik. Angka ini simulasi beban promo untuk membandingkan pilihan, bukan hasil pengukuran.
- **Batas materi.** Pada setiap request, server membaca database. Cache dibahas di EP 11–12. Rincian checkout dan harga yang berlaku saat pembayaran tidak dibahas di sini.
- **Potongan Shorts 9:16.** Gunakan 01.1, 05.3, 05.4 dan 05.5 dengan tempo sendiri. Buka dengan dua HP dan dua harga di detik pertama.
