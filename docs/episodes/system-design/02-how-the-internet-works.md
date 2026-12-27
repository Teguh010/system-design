# System Design · EP 02 · How the Internet Works

**Episode 02** · The Classroom · 07:45 perkiraan · 7 scene · 31 beat · YouTube 16:9 Hybrid

[Episode 01](01-client-server-request-response.md) · [Kurikulum](../../kurikulum.md) · [Susunan episode](../../../PLAN.md#susunan-episode-youtube)

Bacakan hanya paragraf kutipan. Durasi sudah mencakup tiga detik untuk setiap tebakan dan waktu tambahan untuk membaca alamat IP. Director membaca naskah ini langsung.

[Director 07:45](http://localhost:3000/prototype/director/sd-02/) · [Naskah Shorts](02-ttl.md) · [Director Shorts 00:44](http://localhost:3000/prototype/director/sd-02/?cut=short)

**Tujuan kelas.** Penonton bisa menjelaskan langkah dari mengetik nama website sampai halaman muncul, menunjukkan langkah itu di terminal dan DevTools, dan menjelaskan kenapa mematikan server lama terlalu cepat membuat sebagian pembeli gagal membuka toko.

**Penonton.** Developer pemula yang sudah pernah membuka website dan tahu bahwa server punya alamat IP. Istilah baru di episode ini: DNS resolver, TTL, TCP, dan TLS.

## 01 · Pindah server, sebagian gagal · 00:00–00:38

**01.1 · 00:00 · 14 detik** [Visual] — Tunjuk HP Alex, lalu HP Andi.

> Jam sepuluh lewat dua puluh, saya pindahin Vision Store ke server baru, lalu server lamanya saya matiin. Alex buka toko, lancar. Andi buka toko, gagal.

**01.2 · 00:14 · 24 detik** [Instructor] — Tatap kamera. Perkenalkan diri, lalu janjikan jawabannya.

> Saya engineer yang ngurus toko ini. Alamat yang mereka ketik sama persis. Server barunya nyala dan sehat. Tapi di log server baru, nggak ada satu pun request dari Andi. Di akhir video, kalian bisa jelasin kenapa, dan gimana caranya pindah server tanpa bikin pembeli gagal.

## 02 · Dari nama ke alamat IP · 00:38–01:55

**02.1 · 00:38 · 14 detik** [Hybrid] — Satu kalimat konteks, lalu putar balik ke jam 10.00.

> Vision Store itu toko sepatu online yang saya pakai sebagai studi kasus. Andi dan Alex pembeli. Kita mundur ke jam sepuluh pagi, sebelum servernya pindah.

**02.2 · 00:52 · 19 detik** [Visual] — Baca visionstore.example sebagai “vision store titik example”. Baca alamat IP per kelompok angka.

> Andi ngetik visionstore.example, lalu tekan Enter. Itu nama domain. Tapi untuk ngirim data lewat internet, HP Andi butuh alamat IP server, di contoh ini 192.0.2.10.

**02.3 · 01:11 · 19 detik** [Visual] — Sebut DNS resolver dengan jelas.

> Untuk nerjemahin nama jadi alamat IP, HP Andi nanya ke DNS resolver. Biasanya resolver ini disediakan penyedia internet, atau layanan publik seperti Google DNS dan Cloudflare. Resolver yang mencarikan jawabannya, lalu ngirim balik ke HP Andi.

**02.4 · 01:30 · 18 detik** [Visual] — Tekankan “satu jam”.

> Jawabannya datang bareng satu angka tambahan, namanya TTL atau Time to Live. Di Vision Store, saya set satu jam. Artinya resolver boleh nyimpen jawaban ini dan memakainya lagi selama satu jam tanpa nanya ulang.

**02.5 · 01:48 · 7 detik** [Hybrid] — Tatap kamera sebentar.

> Ingat angka satu jam ini. Nanti angka inilah yang bikin Andi gagal.

## 03 · Membuka koneksi · 01:55–03:14

**03.1 · 01:55 · 12 detik** [Visual] — Tidak ada istilah baru di beat ini.

> Sekarang HP Andi tahu tujuannya. Datanya dipecah jadi paket-paket kecil, lalu router demi router meneruskannya sampai ke jaringan server Vision Store.

**03.2 · 02:07 · 14 detik** [Visual] — Beri jeda pendek di setiap langkah handshake.

> Sebelum minta halaman, browser buka koneksi dulu pakai TCP. HP Andi bilang mau terhubung, server jawab siap, HP Andi mengonfirmasi. Tiga langkah ini namanya TCP handshake.

**03.3 · 02:21 · 14 detik** [Visual] — Sebut nama domain sekali lagi saat membahas sertifikat.

> Karena alamatnya pakai HTTPS, koneksinya diamankan dengan TLS. Browser memeriksa apakah sertifikat server sah untuk nama visionstore.example, lalu isi pesannya dienkripsi.

**03.4 · 02:35 · 14 detik** [Visual] — Baca GET / sebagai “get slash”.

> Baru setelah itu browser ngirim request GET / untuk halaman utama. Server membalas dengan HTML, dan halaman Vision Store muncul di HP Andi.

**03.5 · 02:49 · 11 detik** [Hybrid] — Tebakan 1. Jeda tiga detik.

> Coba tebak. Kalau koneksi TCP-nya gagal, request GET tadi sempat sampai ke server nggak?

**03.6 · 03:00 · 14 detik** [Visual] — Jawab dulu, lalu hubungkan dengan log kosong di cold open.

> Nggak. Request HTTP baru dikirim setelah koneksinya terbuka. Jadi kalau TCP gagal, log server kita kosong. Ingat ini, karena itu persis yang terjadi pada Andi.

## 04 · Kenapa Andi gagal? · 03:14–04:44

**04.1 · 03:14 · 11 detik** [Visual] — Sebut jam dengan jelas.

> Kita kembali ke hari pindahan. Jam sepuluh pas, resolver Andi menyimpan alamat server lama, yang ujungnya sepuluh, untuk satu jam.

**04.2 · 03:25 · 12 detik** [Visual] — Sebut alamat baru sebagai “yang ujungnya dua puluh”.

> Jam sepuluh lewat dua puluh, saya ganti catatan DNS ke server baru, yang ujungnya dua puluh. Lalu server lama saya matiin.

**04.3 · 03:37 · 14 detik** [Hybrid] — Tebakan 2. Jeda tiga detik.

> Resolver Andi menyimpan jawaban jam sepuluh pas, TTL-nya satu jam. Sampai jam berapa Andi masih bisa dapat alamat lama?

**04.4 · 03:51 · 12 detik** [Visual] — Jawab dengan hitungan.

> Sampai jam sebelas. Selama empat puluh menit itu, resolver Andi tetap ngasih alamat server lama, walaupun catatan DNS-nya udah saya ganti.

**04.5 · 04:03 · 11 detik** [Visual] — Bandingkan dengan resolver Alex.

> Alex pakai resolver lain yang belum nyimpen jawaban. Resolver Alex nanya ulang, dapat alamat baru, dan Alex berhasil buka toko.

**04.6 · 04:14 · 17 detik** [Hybrid] — Hubungkan kembali dengan jawaban tebakan 1.

> Sedangkan HP Andi mencoba buka koneksi TCP ke server lama yang udah mati. Koneksinya gagal, jadi request GET nggak pernah terkirim. Makanya di log server baru, nggak ada jejak Andi sama sekali.

**04.7 · 04:31 · 13 detik** [Hybrid] — Tatap kamera. Ini inti episode.

> Ini inti episode ini. Mengganti catatan DNS nggak langsung mengubah jawaban di semua resolver. Setiap resolver bisa tetap memakai jawaban lama sampai TTL-nya habis.

## 05 · Di dunia nyata · 04:44–05:56

**05.1 · 04:44 · 13 detik** [Visual] — Ganti ke tangkapan layar terminal. Jalankan perintah dig pertama.

> Ini bisa kalian cek sendiri. Saya buka terminal dan tanya alamat github.com pakai perintah dig. Di sebelah alamat IP-nya ada angka TTL dalam detik.

**05.2 · 04:57 · 13 detik** [Visual] — Jalankan dig kedua beberapa detik kemudian. Tunjuk angka TTL yang berkurang.

> Beberapa detik kemudian saya tanya lagi. Alamatnya sama, tapi TTL-nya berkurang. Artinya resolver saya nggak nanya ulang. Dia pakai jawaban yang dia simpan.

**05.3 · 05:10 · 17 detik** [Visual] — Jalankan curl -v. Tunjuk baris Connected, SSL, GET, lalu 200.

> Sekarang curl dengan opsi v. Urutannya kelihatan jelas. Terhubung ke alamat IP di port 443, lalu TLS dengan sertifikat untuk github.com, baru GET / dan balasan 200.

**05.4 · 05:27 · 15 detik** [Visual] — Ganti ke DevTools di jendela incognito baru.

> Di browser juga bisa. Buka DevTools, tab Network, klik request halaman utama, lalu tab Timing. Di situ ada DNS Lookup, Initial connection, dan SSL, lengkap dengan waktunya.

**05.5 · 05:42 · 14 detik** [Instructor] — Tatap kamera. Ceritakan urutan debugging.

> Kalau ada laporan website nggak bisa dibuka, saya cek urutannya dari depan. Alamat IP-nya benar? Koneksinya kebuka? Baru setelah itu saya cari di log server.

## 06 · Pindah server tanpa korban · 05:56–07:13

**06.1 · 05:56 · 15 detik** [Hybrid] — Tebakan 3. Jeda tiga detik.

> Saat pindahan, saya mau TTL-nya pendek, misalnya enam puluh detik. Kalau TTL sekarang satu jam, paling lambat kapan saya harus menurunkannya?

**06.2 · 06:11 · 16 detik** [Visual] — Jawab dengan hitungan.

> Minimal satu jam sebelum pindah. Resolver yang terlanjur menyimpan jawaban dengan TTL satu jam baru nanya ulang setelah jawabannya habis. Setelah itu, jawaban baru cuma boleh disimpan enam puluh detik.

**06.3 · 06:27 · 28 detik** [Instructor] — Tatap kamera. Kartu keputusan.

> Jadi keputusan saya, turunkan TTL sehari sebelumnya, lalu jalankan server lama dan baru barengan. Alasannya, resolver bisa tetap memakai alamat lama sampai TTL habis. Harga yang saya bayar, dua server selama masa peralihan, dan resolver jadi lebih sering nanya. Pengamannya, server lama baru saya matiin setelah nggak ada lagi request yang masuk ke sana.

**06.4 · 06:55 · 18 detik** [Instructor] — Tatap kamera. Bandingkan dua biaya.

> Bayangin pindahan ini terjadi pas promo, dengan sepuluh ribu pembeli. Toko yang nggak bisa dibuka selama empat puluh menit buat sebagian dari mereka jauh lebih mahal daripada sewa satu server tambahan selama sehari.

## 07 · Giliran kalian · 07:13–07:45

**07.1 · 07:13 · 12 detik** [Instructor] — Tatap kamera. Ajak penonton menjawab di komentar.

> Sekarang giliran kalian. Kalau kalian yang pindahin server, satu hal apa yang bakal kalian cek sebelum matiin server lama? Tulis di komentar.

**07.2 · 07:25 · 20 detik** [Instructor] — Tatap kamera. Tutup dengan konflik episode berikutnya.

> Di episode berikutnya, Andi buka kategori Sneakers, lalu klik link promo lama. Promonya udah dihapus, tapi yang muncul cuma halaman kosong tanpa pesan apa pun. Siapa yang salah, browser atau server? Kita bahas di episode API and Communication.

---

### Catatan produksi

- **Susunan.** Scene 01 adalah cold open dari keadaan akhir percobaan. Scene 02 memutar balik ke jam 10.00. Tebakan besar hanya ada di 03.5, 04.3 dan 06.1. Pertanyaan untuk komentar ada di 07.1.
- **Kamera.** Beat `[Instructor]` di 01.2, 05.5, 06.3, 06.4, 07.1 dan 07.2 memakai kamera penuh jika scene OBS kedua sudah siap. Sebelum itu, rekam sebagai Hybrid.
- **Yang harus terbaca di layar.** Rincian visual diserahkan ke agent visual. Informasi berikut perlu terbaca saat beat terkait berjalan:
  - 01.1–01.2: HP Alex berhasil, HP Andi gagal, dan log server baru tanpa request dari Andi.
  - 02.2–02.4: `visionstore.example`, alamat `192.0.2.10`, resolver, dan `TTL 1 h`.
  - 03.2–03.4: tiga langkah TCP handshake, pemeriksaan sertifikat untuk `visionstore.example`, lalu `GET /` dan HTML.
  - 04.1–04.6: jam `10:00`, `10:20` dan `11:00`, server lama `…2.10` dan server baru `…2.20`, resolver Andi yang masih menyimpan alamat lama, serta resolver Alex yang bertanya ulang.
  - 06.1–06.2: TTL `1 h` diturunkan menjadi `60 s` paling lambat satu jam sebelum pindah.
- **Kartu keputusan 06.3.** Tulis dalam bahasa Inggris: `Decision · Lower TTL a day before, run old + new servers together`, `Why · Resolvers keep the old IP until TTL expires`, `Cost · Two servers during the switch, more DNS lookups`, `Guard · Shut down the old server only when its traffic reaches zero`.
- **Scene 05 · Di dunia nyata.** Rekam terpisah sebagai tangkapan layar terminal dan browser, lalu sisipkan di antara 04.7 dan 06.1. Perintah di bawah sudah diuji. Pada `dig` kedua yang dijalankan enam detik kemudian, TTL berkurang enam detik, misalnya dari 19 menjadi 13. Kalau TTL di `dig` pertama kurang dari 10, tunggu sampai habis lalu mulai lagi, supaya angkanya tidak kembali ke 60 di tengah demo. `curl -v` menampilkan `Connected to github.com`, `SSL connection using TLSv1.3`, `subject: CN=github.com`, `GET / HTTP/2`, lalu `HTTP/2 200`. Angka TTL dan alamat IP bisa berbeda saat direkam, jadi narasi tidak menyebut angkanya.

  ```bash
  dig +noall +answer github.com
  dig +noall +answer github.com
  curl -v https://github.com -o /dev/null
  ```

- **Panduan Director.** Papan 05.1–05.4 menampilkan langkah latihan. Salin perintah dari bagian Arahan Visual dan rekam hasil asli di terminal serta DevTools. Kembali ke kamera atau papan di 05.5.
- **DevTools Timing.** DNS Lookup, Initial connection dan SSL hanya terisi pada koneksi baru. Rekam di jendela incognito yang baru dibuka supaya ketiganya tidak bernilai nol.
- **Asumsi simulasi.** Nama `visionstore.example` dan IP `192.0.2.10` serta `192.0.2.20` adalah alamat contoh. Andi dan Alex belum punya alamat tersimpan di perangkat. Hanya resolver Andi yang menyimpan jawaban lama. Empat puluh menit adalah sisa TTL resolver Andi saat server lama dimatikan (11.00 − 10.20). Di dunia nyata, browser dan sistem operasi juga punya cache sendiri, jadi masa peralihan sebaiknya lebih panjang dari TTL.
- **Batas materi.** Satu koneksi HTTPS baru lewat TCP dan TLS. Handshake diceritakan sebagai percakapan tiga langkah. HTTP/3 lewat QUIC, penggunaan ulang koneksi, dan permintaan gambar atau kode halaman tidak dibahas. Status code dan kesepakatan API dibahas di EP 03.
- **Potongan Shorts 9:16.** Gunakan 01.1, 04.3, 04.4 dan 04.7 dengan tempo sendiri. Buka dengan HP Alex berhasil dan HP Andi gagal di detik pertama.
