# System Design · EP 00 · Haruskah pembeli menunggu email?

**The Classroom · Versi singkat** · 01:00 · 3 scene · 8 beat · YouTube 16:9 Hybrid

[Director](http://localhost:3000/prototype/director/sd-00/?cut=short) · [Silabus](../../kurikulum.md) · [Panduan produksi](../../../PLAN.md) · [Naskah lengkap](00-what-is-system-design.md)

Baca hanya kutipan. Jalankan dua simulasi untuk pesanan yang sama. Waktu simpan satu detik dan waktu kirim empat detik adalah ilustrasi. Waktu jaringan dan pencatatan tugas diabaikan. Nomor pesanan mengonfirmasi pencatatan pesanan, bukan keberhasilan pembayaran.

## 01 · Dua rancangan checkout · 00:00–00:22

**01.1 · 00:00 · 7 detik** [01.1] [Instructor] — Tatap kamera. Tunjuk nomor pesanan dan email.

> Saya pesan sepatu di Vision Store. Apa saya harus nunggu email dulu buat lihat nomor pesanan?

**01.2 · 00:07 · 7 detik** [03.1] [Visual] — Tunjuk satu detik dan empat detik.

> Anggap nyimpen pesanan butuh satu detik. Ngirim emailnya butuh empat detik.

**01.3 · 00:14 · 8 detik** [03.3] [Visual] — Ikuti dua baris sampai detik kelima.

> Mulai. Pesanannya udah masuk, tapi kita tunggu emailnya dulu. Total, lima detik sampai nomor pesanan muncul.

## 02 · Ubah urutannya · 00:22–00:38

**02.1 · 00:22 · 8 detik** [03.5] [Visual] — Tunjuk kartu tugas saat masuk Queue.

> Sekarang server masukin tugas kirim email ke antrean. Program lain yang ngambil tugas itu dan ngirim emailnya.

**02.2 · 00:30 · 8 detik** [03.7] [Visual] — Tunjuk nomor di HP sebelum email selesai.

> Mulai. Nah, baru satu detik, nomor pesanan udah muncul. Emailnya tetap selesai di detik kelima.

## 03 · Giliran kalian · 00:38–01:00

**03.1 · 00:38 · 7 detik** [03.9] [Hybrid] — Beri dua detik untuk menebak.

> Kalau program pengirim emailnya berhenti, apa pembeli masih dapat nomor pesanan?

**03.2 · 00:45 · 8 detik** [03.10] [Visual] — Tunjuk nomor di HP dan antrean.

> Iya. Tugasnya nunggu di antrean. Begitu programnya jalan lagi, baru emailnya dikirim.

**03.3 · 00:53 · 7 detik** [03.11] [Hybrid] — Bandingkan waktu tunggu dan tanggung jawab baru.

> Di contoh ini, pembeli lebih cepat dapat konfirmasi. Sekarang kita perlu mantau waktu tunggu di antrean.
