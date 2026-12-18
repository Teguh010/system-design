# Episode 03 · Udah punya dua server, kok masih lemot?

**Vision Store · 7 scene · 22 beat · 03:46**

## 01 · Dua server, kok masih lemot? · 00:00–00:18

**01.1 · 00:00 · 8 detik** — Ikuti enam request ke A. Andi dapat nomor enam.

> Vision Store udah punya dua server. Tapi Andi cuma mau lihat katalog aja, kok lama banget?

**01.2 · 00:08 · 10 detik** — Tahan hasil pembagian. Sisakan dua detik buat menebak.

> Lihat deh, enam request masuk ke server A. Server B malah nganggur. Gimana caranya biar B ikut kebagian?

## 02 · Siapa yang bagi tugas? · 00:18–00:50

**02.1 · 00:18 · 12 detik** — Pasang pembagi di depan kedua server. Ikuti satu request dari HP Andi.

> Kita pasang satu pintu masuk buat semua request. Namanya Load Balancer. Begitu Andi buka katalog, alat ini yang milih server buat ngelayanin Andi.

**02.2 · 00:30 · 10 detik** — Ikuti nomor request satu per satu, lalu tahan hasil tiga lawan tiga.

> Coba kita bagi gantian. Yang pertama ke A, yang kedua ke B, yang ketiga balik ke A. Begitu terus sampai enam.

**02.3 · 00:40 · 10 detik** — Beri nama aturan setelah pola bergiliran kelihatan.

> Sekarang masing-masing server kebagian tiga request. Cara bagi tugas bergiliran kayak gini namanya Round Robin.

## 03 · Sama banyak, sama sibuk? · 00:50–01:31

**03.1 · 00:50 · 11 detik** — Tunjukkan waktu sampai katalog muncul. Tandai angka sebagai contoh.

> Sekarang, anggap server A lagi lemot. Lewat A, katalog baru muncul setelah enam detik. Lewat B, cuma setengah detik.

**03.2 · 01:01 · 11 detik** — Tampilkan enam nomor tanpa membocorkan hasil. Jeda tiga detik.

> Tiap detik, satu orang buka katalog. Kalau kita bagi gantian, siapa yang masih nunggu pas nomor enam selesai?

**03.3 · 01:12 · 10 detik** — Ulangi pembagian. Simbol centang muncul begitu katalog orang itu tampil.

> Perhatiin nomor dua. Katalognya udah muncul, padahal nomor satu masih nunggu. Nah, nomor empat sama enam juga udah dapat katalog.

**03.4 · 01:22 · 9 detik** — Bekukan kedua jalur saat nomor enam selesai. Sorot nomor yang belum selesai.

> Di server B, semuanya udah beres. Di A, nomor satu, tiga, sama lima masih nunggu. Padahal tadi bagiannya sama banyak.

## 04 · Siapa yang masih nunggu? · 01:31–02:35

**04.1 · 01:31 · 11 detik** — Perbesar satu koneksi. Putuskan garis begitu katalog muncul.

> Bayangin koneksi itu kayak jalur ke server. Di sini, satu orang pakai satu jalur. Selama nunggu, koneksinya aktif. Begitu katalog muncul, koneksinya ditutup.

**04.2 · 01:42 · 12 detik** — Sorot jumlah koneksi aktif, lalu kenalkan nama aturannya.

> Sekarang kita pilih server yang koneksi aktifnya lebih sedikit. Aturan ini namanya Least Connections. Kalau jumlahnya sama, kita pilih A dulu.

**04.3 · 01:54 · 10 detik** — Perlihatkan dua request pertama. Tahan nomor tiga selama jeda.

> Nomor satu masih nunggu di A. Nomor dua udah beres di B. Coba tebak, nomor tiga ke mana?

**04.4 · 02:04 · 11 detik** — Lanjutkan dari nomor tiga. Biarkan penonton melihat B selesai sebelum orang berikutnya datang.

> Ke B! Pas orang keempat datang, B udah kosong lagi. Makanya nomor empat, lima, sama enam juga masuk ke B.

**04.5 · 02:15 · 10 detik** — Sejajarkan dua percobaan di waktu yang sama. Tumbuhkan batang dari nol.

> Pas orang keenam dapat katalog, tadi masih ada tiga orang yang nunggu. Sekarang tinggal satu, orang pertama yang masuk ke A.

**04.6 · 02:25 · 10 detik** — Bandingkan dua koneksi dengan pekerjaan berbeda. Hilangkan grafik sebelumnya.

> Satu koneksi bisa buat lihat katalog, bisa juga buat upload video. Jadi, jumlah koneksi aja belum cukup buat ngukur beban server.

## 05 · Kalau A nggak jawab? · 02:35–03:05

**05.1 · 02:35 · 10 detik** — Kosongkan koneksi lama. Sisakan dua detik untuk menebak.

> Sekarang server A mati. Koneksi aktifnya nol. Kelihatannya sepi, kan? Masa kita mau ngirim request ke server yang mati?

**05.2 · 02:45 · 11 detik** — Kirim tiga pemeriksaan ke A. Tunjukkan batas gagal pada percobaan ketiga.

> Makanya Load Balancer rutin ngecek apakah server masih bisa jawab. Pengecekan ini namanya Health Check. Di sini, A udah tiga kali nggak jawab.

**05.3 · 02:56 · 9 detik** — Tutup jalur A. Tunjukkan satu request baru ke B, lalu katalog tampil.

> Load Balancer berhenti ngirim request baru ke A dulu. Jadi pas Andi buka katalog, request Andi langsung masuk ke B.

## 06 · Apa yang kita pelajari? · 03:05–03:29

**06.1 · 03:05 · 12 detik** — Kumpulkan istilah di diagram. Sorot pembagi dan pemeriksaan dulu.

> Jadi, siapa yang milih server buat Andi? Load Balancer. Lewat Health Check, dia bisa tahu server mana yang masih bisa nerima request.

**06.2 · 03:17 · 12 detik** — Bandingkan kedua aturan. Akhiri dengan hasil kasus enam orang.

> Round Robin bagi request gantian. Least Connections milih server yang koneksi aktifnya lebih sedikit. Tadi pas A lemot, yang nunggu berkurang dari tiga orang jadi satu.

## 07 · Keranjang Andi ke mana? · 03:29–03:46

**07.1 · 03:29 · 12 detik** — Kedua server sudah aktif lagi. Beri jeda dua detik setelah keranjang kosong.

> Sekarang A udah nyala lagi. Andi masukin Vision One ke keranjang lewat A. Pas dia refresh, B yang jawab. Loh, kok keranjangnya kosong?

**07.2 · 03:41 · 5 detik** — Pertahankan kedua isi keranjang. Tampilkan judul Episode 04.

> Nah, itu yang akan kita bahas di episode berikutnya.

## Catatan produksi

- Pembuka menggambarkan enam request yang diarahkan ke A. Fokus pada pilihan tujuan. Angka waktu baru masuk di scene 03.
- Di kedua percobaan, orang pertama datang saat t = 0, lalu satu orang per detik sampai t = 5. A dan B bisa melayani beberapa koneksi sekaligus. Waktu respons tetap 6 dan 0,5 detik. Bekukan saat t = 5,5 di kedua percobaan. Gerak paket diperlambat untuk dibaca, tanpa tambahan waktu jaringan dalam hitungan.
- Satu request per koneksi ke server, tanpa penggunaan ulang atau multiplexing. Saat seri, pilih A. Least Connections memakai jumlah koneksi aktif sebagai petunjuk beban. Hasil tiga orang menjadi satu hanya berlaku pada contoh ini.
- Scene 05 adalah kejadian terpisah. Setelah tiga pemeriksaan berturut-turut gagal, A dikeluarkan dari pilihan untuk request baru. Ambang ini contoh konfigurasi. Tidak ada pengiriman ulang pesanan.
- Animasi khas berupa percabangan jalur bernomor. Nomor yang belum selesai tetap menyala. Ulangi dengan kedatangan dan kecepatan yang sama, lalu bandingkan jumlah orang yang masih menunggu.
