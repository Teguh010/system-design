# Episode 05 · Sepasang sepatu, kok dua orang berhasil pesan?

## 01 · Dua HP, sepasang sepatu · 00:00–00:24

**01.1 · 00:00 · 9 detik** — Perlihatkan stok satu. Jalankan kedua pesanan lalu bekukan saat dua HP menyala.

> Vision One ukuran 42 tinggal sepasang. Budi sama Andi pencet pesan barengan. Loh, kok dua-duanya berhasil?

**01.2 · 00:09 · 8 detik** — Tahan kedua konfirmasi. Sisakan dua detik buat menebak.

> Kalau kamu jadi Bu Siti, sepasang sepatu ini mau dikasih ke siapa?

**01.3 · 00:17 · 7 detik** — Putar balik sampai stok kembali satu dan kedua HP siap memesan.

> Coba kita putar balik. Kali ini, perhatiin angka stok di dalam database.

## 02 · Siapa yang baca duluan? · 00:24–01:01

**02.1 · 00:24 · 10 detik** — Perlambat dua request. Ikuti kedua request lewat Load Balancer. Tujuan A dan B ini contoh pembagian untuk percobaan ini.

> Load Balancer ngarahin pesanan Budi ke server A, Andi ke server B. Dua server ini ngecek stok di database yang sama.

**02.2 · 00:34 · 9 detik** — Ikuti pembacaan pertama. Angka di A adalah hasil baca, stok belum berubah.

> A ngecek duluan. Masih ada sepasang sepatu. Tapi A baru baca angkanya, belum ngurangin stok.

**02.3 · 00:43 · 9 detik** — Berhenti sebelum B membaca. Beri waktu tiga detik buat menebak.

> Nah, kalau B ngecek sekarang, kira-kira B bakal lihat angka nol atau satu?

**02.4 · 00:52 · 9 detik** — Perlihatkan hasil baca B. Bekukan kedua angka satu.

> Satu juga! A dan B sama-sama baca angka satu. Dua angka ini nunjuk ke sepasang sepatu yang sama.

## 03 · Kok bisa dua konfirmasi? · 01:01–01:52

**03.1 · 01:01 · 10 detik** — Ikuti A menulis nol lalu kirim konfirmasi ke Budi.

> A tadi baca satu. Dikurangin satu, sisanya nol. A nyimpen angka nol ke database, terus ngasih tahu Budi kalau pesanannya berhasil.

**03.2 · 01:11 · 11 detik** — Sorot catatan B. B menimpa nol dengan nol, lalu mengonfirmasi pesanan Andi.

> B masih pakai angka satu yang tadi dia baca. Hasil hitungannya juga nol. B nulis nol lagi, terus ngasih konfirmasi ke Andi.

**03.3 · 01:22 · 9 detik** — Tahan stok nol dan dua konfirmasi berdampingan.

> Coba lihat. Stoknya nol, kelihatannya wajar, kan? Tapi ada dua pesanan yang berhasil, padahal sepatunya cuma sepasang.

**03.4 · 01:31 · 11 detik** — Ulangi dengan A selesai sebelum B mengecek. Tunjukkan hasil B yang berbeda.

> Gimana kalau B ngeceknya sedikit lebih lambat? A udah nyimpen nol. Pas B ngecek, stoknya udah habis. Andi pun kehabisan.

**03.5 · 01:42 · 10 detik** — Beri nama masalah setelah perubahan urutan terlihat.

> Cuma beda urutan, hasilnya bisa beda. Masalah kayak gini namanya race condition. Di sini, celahnya ada di antara baca dan ubah stok.

## 04 · Amankan stok terakhir · 01:52–02:50

**04.1 · 01:52 · 10 detik** — Kembalikan stok ke satu. Satukan langkah cek dan kurangi di database.

> Sekarang kita ubah satu aturan. Kita minta database langsung ngurangin stok sepasang sepatu, tapi cuma kalau stoknya masih ada.

**04.2 · 02:02 · 10 detik** — Sorot batas satu operasi. Kenalkan istilah setelah kedua langkah menyatu.

> Cek dan kurangi stok jadi satu langkah yang nggak bisa disela. Ini namanya atomic operation.

**04.3 · 02:12 · 9 detik** — Kirim dua request lagi. Berhenti sebelum database memprosesnya. Sisakan dua detik.

> Budi sama Andi pencet pesan barengan lagi. Kalau database ngelayanin Budi dulu, apa yang bakal Andi lihat?

**04.4 · 02:21 · 10 detik** — Proses A lalu B. Perlihatkan hasil di masing-masing HP.

> Budi dapat stok terakhir. Stoknya langsung jadi nol. Pas giliran Andi, stoknya udah habis. Di HP Andi muncul tulisan “Habis”.

**04.5 · 02:31 · 10 detik** — Sorot hasil operasi. Hanya pengurangan yang berhasil boleh memicu konfirmasi.

> Kok Budi bisa dapat konfirmasi? Karena stoknya berhasil dikurangin buat Budi. Server B nggak berhasil ngurangin stok buat Andi.

**04.6 · 02:41 · 9 detik** — Ulangi dari sepasang sepatu dan dahulukan B. Pertahankan posisi kedua HP.

> Kalau Andi duluan, ya Andi yang dapat. Siapa yang dapat bisa beda, tapi sepasang sepatu tetap cuma buat satu orang.

## 05 · Apa yang kita pelajari? · 02:50–03:11

**05.1 · 02:50 · 10 detik** — Kumpulkan istilah. Putar ulang kesalahan dan tahan kedua hasil baca.

> Tadi kita lihat race condition. Dua server sempat baca stok yang sama sebelum salah satunya ngurangin stok. Akhirnya dua pesanan lolos.

**05.2 · 03:00 · 11 detik** — Ulangi solusi dari kondisi awal yang sama. Tahan satu konfirmasi.

> Dengan atomic operation, database ngecek dan ngurangin stok sekaligus. Sekarang Bu Siti cuma perlu nyiapin sepasang sepatu, sesuai stoknya.

## 06 · Kalau tombolnya kepencet dua kali? · 03:11–03:28

**06.1 · 03:11 · 12 detik** — Fokus ke Budi. Perlihatkan dua ketukan tanpa membocorkan hasil. Jeda dua detik.

> Sekarang Bu Siti punya banyak stok. Budi mau pesan satu, tapi tombol pesannya kepencet dua kali. Apa Budi bakal dapat dua pasang sepatu?

**06.2 · 03:23 · 5 detik** — Tahan pertanyaan dan tampilkan judul episode berikutnya.

> Nah, itu yang akan kita bahas di episode berikutnya.

## Catatan produksi

- Pertahankan dua HP, dua server dan satu database di posisi yang sama. Bekukan hasil, putar balik urutan aslinya, lalu perlambat bagian saat kedua server membaca stok. Waktu layar hanya untuk ilustrasi.

- Model awal membaca stok tanpa mengunci, menghitung di server, lalu menulis nilai absolut tanpa memeriksa ulang. Kedua server menganggap penulisan tanpa error sebagai keberhasilan, termasuk saat menulis nol ke nol.

- Perbaikan memakai satu pengurangan bersyarat pada baris stok yang sama. Hanya transaksi yang berhasil mengurangi stok dan sudah commit yang boleh dikonfirmasi. Asumsikan tidak ada kegagalan lain. Urutan eksekusi di database menentukan siapa yang mendapat sepatu. Pembayaran dan pengiriman ulang request di luar contoh ini.
