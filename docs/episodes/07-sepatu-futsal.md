# Episode 07 · Cari sepatu lari, kok muncul sepatu futsal? · Singkat

## 01 · Dari mana sepatu futsalnya? · 00:00–00:35

**01.1 · 00:00 · 9 detik** [01.1] — Ikuti ketikan sampai hasilnya berubah.

> Andi nyari sepatu lari. Nah, udah ketemu. Loh, kok tiba-tiba sepatu futsal ikut muncul?

**01.2 · 00:09 · 9 detik** [02.2] — Ulangi ketikan. Ikuti permintaan untuk semua sepatu lalu sepatu lari.

> Tadi Andi ngetik “shoes”. Aplikasi langsung nyari semua sepatu. Andi lanjut ngetik “for running”. Aplikasi nyari lagi.

**01.3 · 00:18 · 9 detik** [02.5] — Biarkan balasan B tiba lebih dulu. Sorot daftar yang ditimpa saat jawaban A masuk.

> Hasil sepatu lari sampai duluan. Eh, daftar semua sepatu datang belakangan. Aplikasi langsung ganti hasil di layar.

**01.4 · 00:27 · 8 detik** [02.6] — Pasangkan setiap kata kunci dengan jawabannya.

> Kedua server udah jawab dengan benar. Masalahnya di frontend, bagian aplikasi yang ngatur tampilan di HP.

## 02 · Apa yang Andi cari sekarang? · 00:35–00:58

**02.1 · 00:35 · 8 detik** [03.2] — Beri nomor saat masing-masing pencarian dikirim. Tahan nomor terbaru di HP.

> Salah satu solusinya, frontend nyatet nomor di HP. Semua sepatu, nomor satu. Sepatu lari, nomor dua.

**02.2 · 00:43 · 8 detik** [05.2] — Ikuti dua balasan. Tahan satu hasil yang sesuai dengan kata kunci.

> Frontend cek nomornya dulu. Yang masih cocok cuma hasil sepatu lari. Daftar semua sepatu tadi diabaikan.

**02.3 · 00:51 · 7 detik** [05.3] — Sejajarkan kedua layar. Pertahankan kata kunci yang sama.

> Dulu, layar ngikutin balasan terakhir. Sekarang, layar ngikutin pencarian terakhir Andi. Sepatu lari.

## Catatan produksi

- Dua jalur menunjukkan urutan kirim dan terima. Setengah jalur berarti request sudah sampai di server, jalur penuh berarti balasan sudah sampai di HP. Durasi diperlambat untuk ilustrasi. Warna kuning menandai “shoes”, hijau menandai “shoes for running”. Server A dan B bisa melayani kedua pencarian. Di sini A sengaja dibuat lebih lambat pada percobaan pertama. Database diredupkan karena yang diamati adalah respons di HP.

- Aplikasi mengingat nomor terbaru untuk satu kolom pencarian dan memasangkan tiap balasan dengan nomor yang disimpan saat mengirim request. Server tidak perlu membuat atau mengembalikan nomor itu. Nomor baru berlaku sejak pencarian dikirim, termasuk saat hasilnya masih ditunggu. Simulasi hanya mengirim dua pencarian dan menganggap keduanya berhasil.

- Mengabaikan hasil lama hanya mencegah perubahan layar. Request lama tetap bisa diproses. Di aplikasi nyata, saat kolom dikosongkan atau pencarian dibatalkan, batalkan juga hak hasil sebelumnya untuk mengubah layar.
