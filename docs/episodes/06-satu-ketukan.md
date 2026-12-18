# Episode 06 · Pesan sekali, kok dobel? · Singkat

## 01 · Pesan sekali, kok dobel? · 00:00–00:25

**01.1 · 00:00 · 9 detik** [02.1] — Ikuti satu ketukan sampai muncul nomor 41.

> Budi cuma pencet pesan sekali. Kok Bu Siti bisa dapat dua pesanan? Coba lihat, pesanan pertama udah masuk.

**01.2 · 00:09 · 7 detik** [02.2] — Hilangkan konfirmasi sebelum sampai ke HP.

> Pas konfirmasi dikirim, koneksinya putus. HP Budi masih nunggu jawaban.

**01.3 · 00:16 · 9 detik** [02.4] — Ikuti request kedua sampai pesanan baru muncul.

> Aplikasinya nyoba lagi. Server B ngira ini pesanan baru. Jadinya, satu ketukan malah bikin dua pesanan.

## 02 · Satu kode untuk satu pesanan · 00:25–00:52

**02.1 · 00:25 · 10 detik** [03.3] — Putar ulang dengan tanda K7 dan nomor 41.

> Sekarang kita kasih kode K tujuh buat pesanan Budi. Server A nyimpen kode itu bareng nomor pesanan di database.

**02.2 · 00:35 · 9 detik** [03.5] — Putuskan balasan dan kirim ulang dengan kode yang sama.

> Koneksi putus lagi. Aplikasi ngirim ulang pakai K tujuh juga. Server B nemuin kode itu di database.

**02.3 · 00:44 · 8 detik** [03.6] — Kembalikan hasil lama dan tahan satu catatan.

> B tinggal ngirim nomor pesanan yang tadi. Dua request, tapi Bu Siti cuma perlu bikin satu nasi goreng.

## Catatan produksi

- Animasi khas berupa dua tiket request yang dicap dengan kode sama. K7 menandai satu niat pesan. #41 adalah nomor yang diberikan server sesudah pesanan dibuat. Angka pendek hanya untuk ilustrasi.

- Bandingkan satu ketukan dengan balasan hilang, sebelum dan sesudah memakai kode. Di percobaan dua ketukan, aplikasi mempertahankan kode yang sama untuk checkout yang masih berlangsung. Pesanan baru mendapat kode baru meskipun menunya sama.

- Simulasi memakai satu database bersama, batas unik per akun, aksi dan kunci, serta transaksi yang menyimpan pesanan dan hasil secara atomik. Pesaing menunggu commit lalu membaca hasil. Asumsikan isi request sama dan kunci masih berlaku. Pemakaian ulang kunci dengan isi berbeda harus ditolak. Efek eksternal seperti pembayaran di luar contoh.
