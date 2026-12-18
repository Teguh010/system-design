# Episode 06 · Tombolnya kepencet dua kali, pesanannya dobel?

## 01 · Satu porsi, dua pesanan · 00:00–00:26

**01.1 · 00:00 · 9 detik** — Ikuti dua ketukan dan bekukan dua nomor di database.

> Budi cuma mau satu nasi goreng. Tapi tombol pesannya kepencet dua kali. Loh, kok Bu Siti malah dapat dua pesanan?

**01.2 · 00:09 · 9 detik** — Tahan nomor 41 dan 42. Sisakan dua detik buat menebak.

> Stok Bu Siti masih banyak. Dua pesanan ini bisa diproses semua. Gimana caranya biar Budi cuma dapat satu?

**01.3 · 00:18 · 8 detik** — Putar balik dua catatan sampai keduanya hilang.

> Coba kita putar balik. Sekarang perhatiin bedanya jumlah ketukan di HP sama jumlah pesanan yang tercatat.

## 02 · Kalau Budi cuma pencet sekali? · 00:26–01:15

**02.1 · 00:26 · 10 detik** — Perlambat request pertama. Ikuti A sampai muncul nomor 41.

> Kali ini Budi pencet sekali aja. Load Balancer ngarahin request ke server A. A nyimpen pesanan nomor empat puluh satu di database.

**02.2 · 00:36 · 9 detik** — Putuskan balasan di perjalanan ke HP. Pertahankan catatan di database.

> Eh, pas server ngirim konfirmasi, koneksinya putus. Di HP Budi masih muter, padahal pesanannya udah masuk.

**02.3 · 00:45 · 10 detik** — Tunjukkan waktu tunggu habis. Jeda dua detik setelah pertanyaan.

> Aplikasi Budi udah kelamaan nunggu. Kalau aplikasinya ngirim request yang sama sekali lagi, apa yang bakal terjadi?

**02.4 · 00:55 · 11 detik** — Ikuti pengiriman ulang ke B. Perlihatkan nomor baru sebelum memberi nama tindakannya.

> B ngira ini pesanan baru. Jadilah pesanan nomor empat puluh dua. Ngirim ulang request tadi namanya retry.

**02.5 · 01:06 · 9 detik** — Bandingkan satu ketukan dengan dua catatan. Sorot tombol di HP.

> Jadi, walaupun tombolnya langsung kita matiin setelah dipencet, pesanan masih bisa dobel. Tadi Budi cuma pencet sekali, kan?

## 03 · Tandai satu pesanan · 01:15–02:16

**03.1 · 01:15 · 10 detik** — Mulai ulang dari keranjang yang sama. Bentuk tiket K7 di HP sebelum pengiriman.

> Sekarang kita kasih tanda khusus buat pesanan Budi. Sebelum ngirim request pertama, aplikasi di HP Budi bikin kode. Misalnya, K tujuh.

**03.2 · 01:25 · 11 detik** — Cap kode yang sama pada dua pengiriman untuk satu pesanan.

> Selama Budi masih nyoba ngirim pesanan yang sama, aplikasinya pakai kode yang sama. Kode ini namanya idempotency key.

**03.3 · 01:36 · 11 detik** — Kirim K7 ke A. Pasangkan kode dan nomor pesanan di dalam database.

> Yuk, kita ulang. A nerima kode K tujuh, lalu bikin pesanan nomor empat puluh satu. A juga nyimpen kode tadi bareng hasilnya di database.

**03.4 · 01:47 · 9 detik** — Hilangkan balasan pertama lagi. Berhenti sebelum pengiriman ulang. Jeda dua detik.

> Koneksinya putus lagi. Aplikasi mau nyoba lagi. Coba tebak, kodenya tetap K tujuh atau bikin kode baru?

**03.5 · 01:56 · 11 detik** — Ikuti K7 sampai B menemukan hasil lama. Perlihatkan kecocokan dua kode.

> Tetap K tujuh! Kali ini B yang nerima. B ngecek database yang sama. Ternyata, K tujuh udah punya pesanan nomor empat puluh satu.

**03.6 · 02:07 · 9 detik** — Kembalikan nomor 41 ke HP. Tahan satu baris di database.

> B tinggal ngirim hasil yang tadi. Sekarang Budi dapat konfirmasi. Coba hitung, dua request masuk, tapi cuma satu pesanan yang tercatat.

## 04 · Kalau datang barengan? · 02:16–02:58

**04.1 · 02:16 · 10 detik** — Mulai lagi. Perlambat dua ketukan untuk pesanan yang sama. Tahan dua request di server.

> Balik ke dua ketukan tadi. Dua request bawa K tujuh. Kalau A sama B sama-sama belum nemu kodenya, bisa dobel lagi, dong?

**04.2 · 02:26 · 12 detik** — Sorot batas unik di database. Satu transaksi berhasil, yang lain menunggu hasilnya.

> Makanya di database kita bikin aturan. Buat Budi, kode K tujuh cuma boleh tercatat sekali. A duluan nyimpen. B nunggu A selesai, lalu pakai hasil yang sama.

**04.3 · 02:38 · 10 detik** — Perlihatkan dua balasan dengan satu nomor. Kumpulkan istilah terakhir.

> Request yang sama dikirim berkali-kali, tapi pesanannya tetap satu. Sifat ini namanya idempotency.

**04.4 · 02:48 · 10 detik** — Kirim pesanan berbeda dengan K8. Perlihatkan dua nomor yang memang diinginkan.

> Terus kalau Budi mau pesan satu lagi buat temennya? Nah, ini pesanan baru. Aplikasinya bikin kode baru, K delapan. Baru deh muncul pesanan kedua.

## 05 · Apa yang kita pelajari? · 02:58–03:21

**05.1 · 02:58 · 11 detik** — Kumpulkan istilah dan putar ulang kasus balasan hilang.

> Tadi Budi nggak dapat konfirmasi, padahal pesanannya udah masuk. Aplikasi bisa ngirim ulang request. Itu yang tadi kita sebut retry.

**05.2 · 03:09 · 12 detik** — Sorot kode yang sama, lalu satu nomor pesanan di dua balasan.

> Idempotency key bantu server ngenalin pesanan yang sama. Karena kodenya cuma boleh tercatat sekali, dua request tadi tetap menghasilkan satu pesanan. Itulah idempotency.

## 06 · Kok hasilnya mundur? · 03:21–03:38

**06.1 · 03:21 · 12 detik** — Fokus ke kolom pencarian. Tampilkan hasil lama setelah hasil baru. Sisakan dua detik.

> Sekarang Budi mau cari nasi goreng. Dia ketik nasi, terus lanjut sampai nasi goreng. Kok hasilnya malah balik lagi ke semua menu nasi?

**06.2 · 03:33 · 5 detik** — Tahan hasil yang salah dan judul Episode 07.

> Nah, itu yang akan kita bahas di episode berikutnya.

## Catatan produksi

- Animasi khas berupa dua tiket request yang dicap dengan kode sama. K7 menandai satu niat pesan. #41 adalah nomor yang diberikan server sesudah pesanan dibuat. Angka pendek hanya untuk ilustrasi.

- Bandingkan satu ketukan dengan balasan hilang, sebelum dan sesudah memakai kode. Di percobaan dua ketukan, aplikasi mempertahankan kode yang sama untuk checkout yang masih berlangsung. Pesanan baru mendapat kode baru meskipun menunya sama.

- Simulasi memakai satu database bersama, batas unik per akun, aksi dan kunci, serta transaksi yang menyimpan pesanan dan hasil secara atomik. Pesaing menunggu commit lalu membaca hasil. Asumsikan isi request sama dan kunci masih berlaku. Pemakaian ulang kunci dengan isi berbeda harus ditolak. Efek eksternal seperti pembayaran di luar contoh.
