# Episode 04 · Kok keranjang Andi hilang pas refresh?

## 01 · Kok kosong? · 00:00–00:24

**01.1 · 00:00 · 8 detik** — Ikuti tombol tambah sampai jumlahnya berubah.

> Andi baru aja masukin sepasang sepatu ke keranjang. Tuh, udah masuk, kan?

**01.2 · 00:08 · 8 detik** — Refresh dan tahan hasilnya dua detik.

> Sekali Andi refresh, loh, kok kosong? Siapa yang ngapus sepatunya?

**01.3 · 00:16 · 8 detik** — Refresh lagi tanpa menekan tambah.

> Andi coba refresh lagi. Eh, sepatunya muncul lagi! Padahal Andi nggak nambahin apa-apa.

## 02 · Intip memori server · 00:24–01:23

**02.1 · 00:24 · 10 detik** — Buka kedua server dengan pemindai. Tunjukkan nomor keranjang yang sama.

> Yuk, kita intip isi dua server Vision Store. Biar gampang diikutin, kita kasih nomor tujuh buat keranjang Andi.

**02.2 · 00:34 · 10 detik** — Ulangi dari keranjang kosong. Ikuti tanda tambah ke A.

> Pas Andi pencet tambah, request-nya masuk ke server A. A nyatet sepasang sepatu di memorinya sendiri.

**02.3 · 00:44 · 10 detik** — Sorot catatan di A, lalu kenalkan istilahnya.

> Isi keranjang Andi sekarang, itu yang kita sebut state. Karena cuma A yang nyimpen, namanya local state.

**02.4 · 00:54 · 10 detik** — Ikuti nomor tujuh ke B. Tahan dua detik untuk menebak.

> Andi refresh. Kali ini Load Balancer milih server B. Kalau B cuma ngecek memorinya sendiri, apa yang bakal muncul?

**02.5 · 01:04 · 10 detik** — Tampilkan jawaban B sambil mempertahankan isi A.

> Kosong! B nggak nemu catatan buat keranjang nomor tujuh. Tapi coba lihat A. Sepatu Andi masih ada di sana.

**02.6 · 01:14 · 9 detik** — Balik ke A. Sorot angka satu di HP.

> Pas Andi refresh lagi, A yang jawab. Pantesan muncul lagi. Keranjangnya masih ada. Cuma server yang jawab aja yang beda.

## 03 · Satu catatan buat berdua · 01:23–02:23

**03.1 · 01:23 · 10 detik** — Ikuti catatan nomor tujuh dari memori A ke silinder database.

> Gimana biar B juga bisa lihat isinya? Sekarang, isi keranjang Andi kita simpan di database.

**03.2 · 01:33 · 15 detik** — Ikuti sorotan jalur A dan B ke catatan yang sama di dalam silinder. Beri nama shared state di akhir.

> Jadi, mau server A atau server B yang ngelayanin Andi, keduanya bisa baca data yang sama. Nah, data yang dipakai bersama ini namanya shared state.

**03.3 · 01:48 · 9 detik** — Mulai percobaan baru. Tulis lewat A ke database.

> Kita ulang dari awal. Andi tambah sepasang sepatu lewat A. Kali ini A nyatetnya di database.

**03.4 · 01:57 · 9 detik** — Berhenti sebelum B menjawab. Sisakan dua detik.

> Andi refresh, terus B yang kebagian request. Kali ini, kira-kira apa yang bakal B temuin di database?

**03.5 · 02:06 · 9 detik** — B membaca nomor tujuh. Tunggu jawaban sampai ke HP.

> B cari keranjang nomor tujuh di database. Ketemu! Di HP Andi tetap muncul sepasang Vision One.

**03.6 · 02:15 · 8 detik** — Baca ulang lewat A. Pertahankan nomor yang sama.

> Andi refresh sekali lagi. Sekarang A yang jawab. Isinya tetap sama, sepasang sepatu.

## 04 · Ada konsekuensinya · 02:23–02:44

**04.1 · 02:23 · 10 detik** — Telusuri langkah tambahan antara server dan database.

> Tapi sekarang setiap kali Andi buka keranjang, server harus nanya dulu ke database. Kalau database lambat, Andi juga ikut nunggu.

**04.2 · 02:33 · 11 detik** — Putuskan jalur baca dan pertahankan isi database.

> Kalau database nggak bisa dihubungi, apa keranjangnya kosong? Belum tentu. Makanya di sini kita kasih tahu Andi kalau keranjangnya belum bisa dibuka.

## 05 · Apa yang berubah? · 02:44–03:05

**05.1 · 02:44 · 10 detik** — Kumpulkan dua istilah di atas percobaan pertama.

> Tadi, waktu pakai local state, cuma A yang punya catatan keranjang Andi. Begitu B yang jawab, keranjangnya kelihatan kosong.

**05.2 · 02:54 · 11 detik** — Perlihatkan hasil percobaan kedua dengan urutan yang sama.

> Begitu pakai shared state, A sama B bisa baca catatan yang sama. Servernya tetap dua. Yang kita ubah cuma tempat nyimpen isi keranjangnya.

## 06 · Stok terakhir · 03:05–03:22

**06.1 · 03:05 · 12 detik** — Munculkan Andi dan Alex lalu sisakan dua detik.

> Sekarang Andi sama Alex sama-sama lihat sepatunya tinggal sepasang. Mereka pencet pesan barengan. Kok dua-duanya bisa dapat konfirmasi?

**06.2 · 03:17 · 5 detik** — Tahan gambar dua konfirmasi.

> Nah, itu yang akan kita bahas di episode berikutnya.

## Catatan produksi

Animasi khas · HP menampilkan hasil yang Andi lihat. X-Ray memperlihatkan catatan di memori server atau di dalam silinder database. Andi tetap memakai keranjang nomor 7. Bandingkan lokasi penyimpanan dengan rute A → B → A yang sama. Versi singkat fokus pada jawaban B.

Contoh ini memakai ID keranjang yang sama di setiap request. Aplikasi contoh menampilkan keranjang kosong jika catatannya tidak ditemukan. Kegagalan membaca database ditampilkan sebagai kesalahan. Asumsikan pembacaan langsung melihat penulisan yang sudah berhasil. Menambah ke keranjang belum memesan stok.
