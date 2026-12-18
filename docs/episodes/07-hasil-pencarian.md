# Episode 07 · Cari sepatu lari, kok muncul sepatu futsal?

## 01 · Kok hasilnya berubah sendiri? · 00:00–00:26

**01.1 · 00:00 · 10 detik** — Buka HP seperti di akhir Episode 06. Ikuti ketikan, hasil yang tepat, lalu dua baris tambahan.

> Andi lagi cari sepatu lari. Nah, ketemu. Eh, kok tiba-tiba muncul sepatu futsal sama sepatu basket juga?

**01.2 · 00:10 · 8 detik** — Bekukan hasil. Sorot kolom pencarian. Sisakan dua detik.

> Coba lihat, tulisannya masih “shoes for running”. Menurut kamu, yang salah di mana?

**01.3 · 00:18 · 8 detik** — Putar balik sampai kolom kosong.

> Kita mundur sebentar. Coba perhatiin berapa kali aplikasi ngirim permintaan selama Andi ngetik.

## 02 · Dua pencarian, dua balasan · 00:26–01:26

**02.1 · 00:26 · 10 detik** — Ikuti kata pertama dari HP lewat Load Balancer ke A. Mulai jalur kuning.

> Andi ngetik “shoes”, artinya sepatu. Aplikasi langsung ngirim request. Di contoh ini, request tadi masuk ke server A.

**02.2 · 00:36 · 11 detik** — Tambah “for running” di HP. Ikuti request hijau ke B. Tahan dua jalur.

> Sebelum A selesai, Andi nambahin “for running”. Sekarang dia nyari sepatu lari. Aplikasi ngirim request kedua, kali ini ke server B.

**02.3 · 00:47 · 9 detik** — Perlambat balasan B. Tahan satu hasil di HP.

> Kali ini B lebih cepat. Balasannya sampai duluan. Nah, di HP Andi udah muncul sepatu lari.

**02.4 · 00:56 · 9 detik** — Tahan hasil yang benar dan tunjukkan A masih bekerja. Beri dua detik untuk menebak.

> Tapi coba lihat server A. Pencarian pertama belum selesai. Begitu balasannya sampai, kira-kira apa yang berubah?

**02.5 · 01:05 · 10 detik** — Perlambat balasan A. Sorot dua baris yang muncul tanpa ketikan baru.

> Nah, ini balasan dari A. Waktu itu Andi baru ngetik “shoes”. Makanya, sepatu futsal sama sepatu basket ikut muncul.

**02.6 · 01:15 · 11 detik** — Tahan kedua hasil. Tunjukkan balasan mana yang terakhir mengubah layar. Kumpulkan istilah pertama.

> Aplikasi langsung nampilin tiap balasan yang masuk. Jadi, balasan terakhir yang menang. Ini contoh race condition.

## 03 · Siapa yang boleh mengubah layar? · 01:26–02:16

**03.1 · 01:26 · 10 detik** — Mulai ulang. Tunjukkan nomor pertama di HP sebelum request berangkat.

> Sekarang kita ubah cara aplikasi di HP Andi milih hasil. Pas Andi ngetik “shoes”, aplikasinya ngasih nomor satu.

**03.2 · 01:36 · 11 detik** — Ganti nomor terbaru di HP saat request kedua dikirim. Kumpulkan istilah kedua.

> Pas Andi nambahin “for running”, aplikasi ngasih nomor dua. Nomor penanda tiap permintaan ini kita sebut request ID.

**03.3 · 01:47 · 9 detik** — Sorot nomor terbaru di HP. Kedua pencarian masih berjalan.

> Aplikasi ingat nomor tiap pencarian. Yang terbaru sekarang nomor dua. Padahal, dua-duanya belum dapat balasan.

**03.4 · 01:56 · 10 detik** — Ikuti B ke HP. Cocokkan nomor dua dengan nomor terbaru. Tampilkan sepatu lari.

> Balasan dari B sampai duluan. Ini jawaban buat nomor dua. Cocok sama nomor terbaru di HP, jadi hasilnya ditampilin.

**03.5 · 02:06 · 10 detik** — Ikuti A. Tunjukkan nomor satu berbeda dengan dua. Pertahankan satu hasil di HP.

> Sekarang balasan A masuk. Ini buat nomor satu, sementara yang terbaru dua. Aplikasi nggak ngubah layar. Sepatu larinya tetap ada.

## 04 · Kalau A lebih cepat? · 02:16–02:45

**04.1 · 02:16 · 10 detik** — Ulangi dua ketikan. Kedua request sudah dikirim. Jeda dua detik sebelum balasan pertama.

> Kita balik urutannya. Kali ini A lebih cepat. Kalau hasil nomor satu sampai duluan, perlu ditampilin nggak?

**04.2 · 02:26 · 10 detik** — Terima balasan pertama. Pertahankan status pencarian kedua yang masih berjalan.

> Nggak. Andi udah nyari sepatu lari. Nomor terbaru di HP udah dua. Jadi, aplikasi tetap nunggu hasil nomor dua.

**04.3 · 02:36 · 9 detik** — Terima hasil kedua. Tahan nomor dua dan satu model sepatu di HP.

> Nah, baru sekarang hasilnya muncul. Mau A atau B yang lebih cepat, Andi tetap lihat sepatu lari.

## 05 · Apa yang kita pelajari? · 02:45–03:08

**05.1 · 02:45 · 11 detik** — Kumpulkan kedua bubble. Putar ulang kejadian awal tanpa pengecekan nomor.

> Tadi Andi nggak ngubah ketikannya lagi. Hasil di layar berubah karena balasan lama datang belakangan dan nimpa hasil baru.

**05.2 · 02:56 · 12 detik** — Ulangi urutan yang sama dengan pengecekan nomor. Tahan hasil akhir.

> Sekarang aplikasi ngecek request ID dulu. Pencarian terakhir Andi nomor dua. Jadi, hasil nomor dua ditampilin. Nomor satu datang belakangan? Lewatin aja.

## 06 · Harga lama muncul lagi · 03:08–03:25

**06.1 · 03:08 · 12 detik** — Tampilkan promo Vision One di panel Sarah. Refresh HP Andi. Tahan dua harga berbeda dan beri jeda dua detik.

> Sarah udah nurunin harga Vision One jadi lima puluh dolar. Andi juga udah refresh. Kok yang muncul masih seratus dolar?

**06.2 · 03:20 · 5 detik** — Tahan perbedaan harga dan judul Episode 08.

> Nah, itu yang akan kita bahas di episode berikutnya.

## Catatan produksi

- Dua jalur menunjukkan waktu tunggu sejak masing-masing pencarian dikirim. Durasi diperlambat untuk ilustrasi. Warna kuning menandai “shoes”, hijau menandai “shoes for running”. Server A dan B bisa melayani kedua pencarian. Di sini A sengaja dibuat lebih lambat pada percobaan pertama. Database diredupkan karena yang diamati adalah respons di HP.

- Aplikasi mengingat nomor terbaru untuk satu kolom pencarian dan memasangkan tiap balasan dengan nomor yang disimpan saat mengirim request. Server tidak perlu membuat atau mengembalikan nomor itu. Nomor baru berlaku sejak pencarian dikirim, termasuk saat hasilnya masih ditunggu. Simulasi hanya mengirim dua pencarian dan menganggap keduanya berhasil.

- Mengabaikan hasil lama hanya mencegah perubahan layar. Request lama tetap bisa diproses. Di aplikasi nyata, saat kolom dikosongkan atau pencarian dibatalkan, batalkan juga hak hasil sebelumnya untuk mengubah layar.
