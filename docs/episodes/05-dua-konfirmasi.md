# Episode 05 · Sepasang sepatu, kok dua orang berhasil pesan? · Singkat

## 01 · Sepasang sepatu, dua pembeli · 00:00–00:34

**01.1 · 00:00 · 9 detik** [01.1] — Bekukan dua konfirmasi.

> Vision One ukuran 42 tinggal sepasang. Andi sama Alex pencet pesan barengan. Kok dua-duanya berhasil?

**01.2 · 00:09 · 7 detik** [01.3] — Putar balik dan arahkan perhatian ke stok.

> Kita putar balik. Coba perhatiin angka stok di database.

**01.3 · 00:16 · 9 detik** [02.4] — Perlambat kedua pembacaan.

> Server A lihat sepasang sepatu. Sebelum A sempat ngurangin stok, server B juga lihat sepasang sepatu yang sama.

**01.4 · 00:25 · 9 detik** [03.2] — Ikuti dua penulisan nol.

> A nulis nol. B juga nulis nol karena tadi B baca satu. Akhirnya dua-duanya ngasih konfirmasi.

## 02 · Satu langkah · 00:34–00:53

**02.1 · 00:34 · 9 detik** [04.1] — Gabungkan kedua langkah.

> Kita ubah aturannya. Sekarang database ngecek dan langsung ngurangin stok dalam satu langkah, selama stoknya masih ada.

**02.2 · 00:43 · 10 detik** [04.4] — Ulangi dengan Andi mendapat giliran pertama.

> Andi dapat stok terakhir. Stok langsung jadi nol. Pas giliran Alex, stoknya udah habis. Sekarang cuma satu pesanan yang berhasil.

## Catatan produksi

- Pertahankan dua HP, dua server dan satu database di posisi yang sama. Bekukan hasil, putar balik urutan aslinya, lalu perlambat bagian saat kedua server membaca stok. Waktu layar hanya untuk ilustrasi.

- Model awal membaca stok tanpa mengunci, menghitung di server, lalu menulis nilai absolut tanpa memeriksa ulang. Kedua server menganggap penulisan tanpa error sebagai keberhasilan, termasuk saat menulis nol ke nol.

- Perbaikan memakai satu pengurangan bersyarat pada baris stok yang sama. Hanya transaksi yang berhasil mengurangi stok dan sudah commit yang boleh dikonfirmasi. Asumsikan tidak ada kegagalan lain. Urutan eksekusi di database menentukan siapa yang mendapat sepatu. Pembayaran dan pengiriman ulang request di luar contoh ini.
