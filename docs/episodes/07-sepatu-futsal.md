# Episode 07 · Cari sepatu lari, kok muncul sepatu futsal? · Singkat

## 01 · Hasilnya berubah sendiri · 00:00–00:27

**01.1 · 00:00 · 9 detik** [01.1] — Ikuti ketikan sampai hasilnya berubah.

> Andi nyari sepatu lari. Nah, udah ketemu. Loh, kok tiba-tiba sepatu futsal ikut muncul?

**01.2 · 00:09 · 9 detik** [02.2] — Ulangi kedua pencarian. Ikuti jalur kuning dan hijau.

> Tadi Andi ngetik “shoes”. Aplikasi langsung nyari semua sepatu. Andi lanjut ngetik “for running”. Aplikasi nyari lagi.

**01.3 · 00:18 · 9 detik** [02.5] — Biarkan balasan kedua tiba dulu, lalu timpa dengan balasan pertama.

> Hasil sepatu lari sampai duluan. Eh, hasil buat semua sepatu baru datang belakangan. Hasil yang tadi jadi ketimpa.

## 02 · Cocokkan nomornya · 00:27–00:52

**02.1 · 00:27 · 9 detik** [03.2] — Beri dua nomor di HP. Tahan nomor terbaru.

> Sekarang aplikasi di HP Andi ngasih nomor. Semua sepatu, nomor satu. Sepatu lari, nomor dua. Yang terbaru nomor dua.

**02.2 · 00:36 · 8 detik** [03.4] — Terima balasan kedua dan cocokkan nomornya.

> Hasil nomor dua masuk duluan. Cocok sama nomor terbaru, jadi aplikasi nampilin sepatu lari.

**02.3 · 00:44 · 8 detik** [03.5] — Abaikan balasan pertama. Tahan satu hasil di HP.

> Nomor satu baru sampai sekarang. Karena itu hasil pencarian lama, aplikasinya lewatin aja. Sepatu larinya tetap di layar.

## Catatan produksi

- Dua jalur menunjukkan waktu tunggu sejak masing-masing pencarian dikirim. Durasi diperlambat untuk ilustrasi. Warna kuning menandai “shoes”, hijau menandai “shoes for running”. Server A dan B bisa melayani kedua pencarian. Di sini A sengaja dibuat lebih lambat pada percobaan pertama. Database diredupkan karena yang diamati adalah respons di HP.

- Aplikasi mengingat nomor terbaru untuk satu kolom pencarian dan memasangkan tiap balasan dengan nomor yang disimpan saat mengirim request. Server tidak perlu membuat atau mengembalikan nomor itu. Nomor baru berlaku sejak pencarian dikirim, termasuk saat hasilnya masih ditunggu. Simulasi hanya mengirim dua pencarian dan menganggap keduanya berhasil.

- Mengabaikan hasil lama hanya mencegah perubahan layar. Request lama tetap bisa diproses. Di aplikasi nyata, saat kolom dikosongkan atau pencarian dibatalkan, batalkan juga hak hasil sebelumnya untuk mengubah layar.
