# Episode 04 · Kok keranjang Budi hilang pas refresh?

## 01 · Kok kosong? · 00:00–00:24

**01.1 · 00:00 · 8 detik** — Ikuti tombol tambah sampai jumlahnya berubah.

> Budi baru aja masukin satu nasi goreng ke keranjang. Tuh, udah masuk, kan?

**01.2 · 00:08 · 8 detik** — Refresh dan tahan hasilnya dua detik.

> Sekali Budi refresh, loh, kok kosong? Siapa yang ngapus nasi gorengnya?

**01.3 · 00:16 · 8 detik** — Refresh lagi tanpa menekan tambah.

> Budi coba refresh lagi. Eh, nasi gorengnya muncul lagi! Padahal Budi nggak nambahin apa-apa.

## 02 · Intip memori server · 00:24–01:23

**02.1 · 00:24 · 10 detik** — Buka kedua server dengan pemindai. Tunjukkan nomor keranjang yang sama.

> Yuk, kita intip isi dua server JajanYuk. Biar gampang diikutin, kita kasih nomor tujuh buat keranjang Budi.

**02.2 · 00:34 · 10 detik** — Ulangi dari keranjang kosong. Ikuti tanda tambah ke A.

> Pas Budi pencet tambah, request-nya masuk ke server A. A nyatet satu nasi goreng di memorinya sendiri.

**02.3 · 00:44 · 10 detik** — Sorot catatan di A, lalu kenalkan istilahnya.

> Isi keranjang Budi sekarang, itu yang kita sebut state. Karena cuma A yang nyimpen, namanya local state.

**02.4 · 00:54 · 10 detik** — Ikuti nomor tujuh ke B. Tahan dua detik untuk menebak.

> Budi refresh. Kali ini Load Balancer milih server B. Kalau B cuma ngecek memorinya sendiri, apa yang bakal muncul?

**02.5 · 01:04 · 10 detik** — Tampilkan jawaban B sambil mempertahankan isi A.

> Kosong! B nggak nemu catatan buat keranjang nomor tujuh. Tapi coba lihat A. Nasi goreng Budi masih ada di sana.

**02.6 · 01:14 · 9 detik** — Balik ke A. Sorot angka satu di HP.

> Pas Budi refresh lagi, A yang jawab. Pantesan muncul lagi. Keranjangnya masih ada. Cuma server yang jawab aja yang beda.

## 03 · Satu catatan buat berdua · 01:23–02:18

**03.1 · 01:23 · 10 detik** — Pindahkan tempat mencatat ke tengah. Kedua jalur bertemu di sana.

> Gimana biar B juga bisa lihat isinya? Kita taruh catatan keranjang di satu tempat yang bisa dibaca dua server.

**03.2 · 01:33 · 10 detik** — Sorot kedua jalur dan kenalkan istilahnya.

> Sekarang A sama B baca catatan yang sama. Ini namanya shared state. Di JajanYuk, kita pakai database buat nyimpen catatannya.

**03.3 · 01:43 · 9 detik** — Mulai percobaan baru. Tulis lewat A ke database.

> Kita ulang dari awal. Budi tambah satu nasi goreng lewat A. Kali ini A nyatetnya di database.

**03.4 · 01:52 · 9 detik** — Berhenti sebelum B menjawab. Sisakan dua detik.

> Budi refresh, terus B yang kebagian request. Kali ini, kira-kira apa yang bakal B temuin di database?

**03.5 · 02:01 · 9 detik** — B membaca nomor tujuh. Tunggu jawaban sampai ke HP.

> B cari keranjang nomor tujuh di database. Ketemu! Di HP Budi tetap muncul satu porsi nasi goreng.

**03.6 · 02:10 · 8 detik** — Baca ulang lewat A. Pertahankan nomor yang sama.

> Budi refresh sekali lagi. Sekarang A yang jawab. Isinya tetap sama, satu nasi goreng.

## 04 · Ada konsekuensinya · 02:18–02:39

**04.1 · 02:18 · 10 detik** — Telusuri langkah tambahan antara server dan database.

> Tapi sekarang setiap kali Budi buka keranjang, server harus nanya dulu ke database. Kalau database lambat, Budi juga ikut nunggu.

**04.2 · 02:28 · 11 detik** — Putuskan jalur baca dan pertahankan isi database.

> Kalau database nggak bisa dihubungi, apa keranjangnya kosong? Belum tentu. Makanya di sini kita kasih tahu Budi kalau keranjangnya belum bisa dibuka.

## 05 · Apa yang berubah? · 02:39–03:00

**05.1 · 02:39 · 10 detik** — Kumpulkan dua istilah di atas percobaan pertama.

> Tadi, waktu pakai local state, cuma A yang punya catatan keranjang Budi. Begitu B yang jawab, keranjangnya kelihatan kosong.

**05.2 · 02:49 · 11 detik** — Perlihatkan hasil percobaan kedua dengan urutan yang sama.

> Begitu pakai shared state, A sama B bisa baca catatan yang sama. Servernya tetap dua. Yang kita ubah cuma tempat nyimpen isi keranjangnya.

## 06 · Porsi terakhir · 03:00–03:17

**06.1 · 03:00 · 12 detik** — Munculkan Budi dan Andi lalu sisakan dua detik.

> Sekarang Budi sama Andi sama-sama lihat nasi gorengnya tinggal satu porsi. Mereka pencet pesan barengan. Kok dua-duanya bisa dapat konfirmasi?

**06.2 · 03:12 · 5 detik** — Tahan gambar dua konfirmasi.

> Nah, itu yang akan kita bahas di episode berikutnya.

## Catatan produksi

Animasi khas · X-Ray memperlihatkan isi memori dua server. Budi tetap memakai keranjang nomor 7. Bandingkan lokasi penyimpanan dengan rute A → B → A yang sama. Versi singkat fokus pada jawaban B.

Contoh ini memakai ID keranjang yang sama di setiap request. Aplikasi contoh menampilkan keranjang kosong jika catatannya tidak ditemukan. Kegagalan membaca database ditampilkan sebagai kesalahan. Asumsikan pembacaan langsung melihat penulisan yang sudah berhasil. Menambah ke keranjang belum memesan stok.
