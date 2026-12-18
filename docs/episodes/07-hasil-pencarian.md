# Episode 07 · Cari sepatu lari, kok muncul sepatu futsal?

## 01 · Kok hasilnya berubah sendiri? · 00:00–00:26

**01.1 · 00:00 · 10 detik** — Ikuti ketikan di HP Andi. Biarkan satu hasil muncul dulu, baru dua hasil tambahan.

> Andi lagi cari sepatu lari. Nah, ketemu. Eh, kok tiba-tiba muncul sepatu futsal sama sepatu basket juga?

**01.2 · 00:10 · 8 detik** — Bekukan layar dan sorot kata kuncinya. Sisakan dua detik untuk menebak.

> Tulisannya masih “shoes for running”. Kira-kira, dari mana datangnya sepatu futsal tadi?

**01.3 · 00:18 · 8 detik** — Kenalkan frontend di HP Andi. Putar balik setelah istilah muncul.

> Bagian aplikasi yang ngatur tampilan di HP ini namanya frontend. Yuk, kita putar balik.

## 02 · Sepatu futsal itu jawaban buat pencarian yang mana? · 00:26–01:49

**02.1 · 00:26 · 10 detik** — Tampilkan “shoes”. Ikuti request kuning lewat Load Balancer ke A.

> Andi ngetik “shoes”, artinya sepatu. Aplikasinya langsung minta daftar semua sepatu ke server A. Padahal Andi belum selesai ngetik.

**02.2 · 00:36 · 11 detik** — Tambahkan “for running”. Ikuti request hijau ke B. Tahan kedua kata kunci.

> Terus Andi nambahin “for running”. Sekarang yang dia cari lebih spesifik, sepatu lari. Aplikasi ngirim request lagi, kali ini ke server B.

**02.3 · 00:47 · 9 detik** — Perlambat balasan B. Tahan satu hasil di HP.

> Server B selesai duluan. Yang diminta tadi sepatu lari. Nah, yang muncul di HP juga sepatu lari. Pas, kan?

**02.4 · 00:56 · 9 detik** — Tahan hasil yang benar. Arahkan perhatian ke kata “shoes” di jalur kuning. Sisakan dua detik.

> Sekarang lihat jalur kuning. Tadi server A diminta nyari semua sepatu atau cuma sepatu lari?

**02.5 · 01:05 · 10 detik** — Ikuti A. Sorot baris tambahan yang muncul sementara kata kunci di HP tetap sama.

> Semua sepatu. Begitu balasan A sampai, aplikasi langsung ganti daftar di layar. Nah, dari sinilah sepatu futsal tadi muncul.

**02.6 · 01:15 · 10 detik** — Pasangkan setiap kata kunci dengan jawabannya. Tampilkan satu pasangan dulu, baru pasangan kedua.

> Sepatu futsal termasuk sepatu, kan? Jadi jawaban A benar. B juga benar, karena yang diminta cuma sepatu lari.

**02.7 · 01:25 · 11 detik** — Kembali ke HP Andi. Sorot kata kunci terbaru dan hasil lama. Munculkan istilah Race Condition.

> Nah, masalahnya di frontend. Tiap ada balasan, langsung aja ditampilin. Akhirnya, isi layar tergantung urutan balasan. Ini contoh race condition.

**02.8 · 01:36 · 13 detik** — Hubungkan rebutan stok di Episode 05 dengan dua balasan yang mengubah satu layar di Episode 07.

> Ingat Andi sama Alex rebutan sepatu di episode lima? Dua server ngubah stok yang sama di database. Kali ini, race condition-nya di frontend. Dua balasan berebut ngubah layar Andi.

## 03 · Gimana frontend milih hasil yang sesuai? · 01:49–02:39

**03.1 · 01:49 · 10 detik** — Mulai ulang. Beri nomor pada pencarian pertama di HP ketika “shoes” dikirim.

> Ada beberapa cara buat ngatasinnya. Salah satunya, frontend ngasih nomor ke tiap request. Misalnya, pencarian “shoes” dapat nomor satu.

**03.2 · 01:59 · 11 detik** — Ganti nomor di HP saat pencarian berikutnya dikirim. Munculkan istilah Request ID.

> Pas Andi nambahin “for running”, pencarian sepatu lari dapat nomor dua. Nomor penanda ini namanya request ID.

**03.3 · 02:10 · 9 detik** — Perbesar HP. Buka catatan di frontend dan sorot pencarian terbaru.

> Di sini, nomornya cukup disimpan di HP. Frontend ingat pencarian pertama buat semua sepatu, yang kedua buat sepatu lari.

**03.4 · 02:19 · 10 detik** — Tunjukkan balasan B beserta kata kuncinya. Cocokkan dengan pencarian terakhir.

> Balasan B sampai duluan. Frontend ngecek, ini jawaban buat request nomor dua. Cocok sama pencarian terakhir Andi. Hasilnya ditampilin.

**03.5 · 02:29 · 10 detik** — Tampilkan kata kunci dari A. Pertahankan hasil sepatu lari di HP.

> Sekarang giliran A. Ini jawaban buat nomor satu, semua sepatu. Andi udah nyari sepatu lari, jadi frontend nggak nampilin daftar lama ini.

## 04 · Kalau daftar semua sepatu sampai duluan? · 02:39–03:08

**04.1 · 02:39 · 10 detik** — Ulangi dua pencarian. Jeda dua detik setelah pertanyaan, sebelum jawaban A sampai.

> Kita coba lagi. Andi udah selesai ngetik “shoes for running”. Kalau daftar semua sepatu sampai duluan, perlu ditampilin nggak?

**04.2 · 02:49 · 10 detik** — Terima balasan A. Tunjukkan HP tetap menunggu pencarian terbaru.

> Nggak perlu. Coba bayangin kalau ditampilin. Andi bakal lihat sepatu futsal sebentar, terus hilang lagi. Mending tunggu hasil sepatu larinya.

**04.3 · 02:59 · 9 detik** — Terima balasan B. Tahan hasil yang cocok di HP.

> Nah, sepatu larinya udah muncul. Sekarang, siapa pun yang jawab duluan, hasilnya tetap sesuai sama yang Andi cari.

## 05 · Apa yang kita pelajari? · 03:08–03:37

**05.1 · 03:08 · 9 detik** — Kumpulkan istilah. Pasangkan kedua jawaban yang benar dengan pencarian masing-masing.

> Kedua server udah jawab dengan benar. Sepatu futsal muncul karena frontend nampilin jawaban buat pencarian yang lama.

**05.2 · 03:17 · 10 detik** — Perlihatkan aplikasi memberi tanda saat mengirim. Ikuti balasan yang cocok dan abaikan balasan lama.

> Tadi kita pakai request ID di frontend. Pas balasannya masuk, aplikasi bisa ngecek, “Ini masih yang Andi cari, nggak?”

**05.3 · 03:27 · 10 detik** — Sejajarkan dua HP dengan ketikan yang sama. Putar balasan lama bersamaan, lalu tahan perbandingannya.

> Lihat bedanya. Dulu, isi layar ngikutin balasan yang datang terakhir. Sekarang, isi layar ngikutin apa yang terakhir Andi cari. Sepatu lari.

## 06 · Harga lama muncul lagi · 03:37–03:54

**06.1 · 03:37 · 12 detik** — Tampilkan promo Vision One di panel Sarah. Refresh HP Andi. Tahan dua harga berbeda dan beri jeda dua detik.

> Sarah udah nurunin harga Vision One jadi lima puluh dolar. Andi juga udah refresh. Kok yang muncul masih seratus dolar?

**06.2 · 03:49 · 5 detik** — Tahan perbedaan harga dan judul Episode 08.

> Nah, itu yang akan kita bahas di episode berikutnya.

## Catatan produksi

- Dua jalur menunjukkan urutan kirim dan terima. Setengah jalur berarti request sudah sampai di server, jalur penuh berarti balasan sudah sampai di HP. Durasi diperlambat untuk ilustrasi. Warna kuning menandai “shoes”, hijau menandai “shoes for running”. Server A dan B bisa melayani kedua pencarian. Di sini A sengaja dibuat lebih lambat pada percobaan pertama. Database diredupkan karena yang diamati adalah respons di HP.

- Aplikasi mengingat nomor terbaru untuk satu kolom pencarian dan memasangkan tiap balasan dengan nomor yang disimpan saat mengirim request. Server tidak perlu membuat atau mengembalikan nomor itu. Nomor baru berlaku sejak pencarian dikirim, termasuk saat hasilnya masih ditunggu. Simulasi hanya mengirim dua pencarian dan menganggap keduanya berhasil.

- Mengabaikan hasil lama hanya mencegah perubahan layar. Request lama tetap bisa diproses. Di aplikasi nyata, saat kolom dikosongkan atau pencarian dibatalkan, batalkan juga hak hasil sebelumnya untuk mengubah layar.
