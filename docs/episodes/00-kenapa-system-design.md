# Episode 00 — Kenapa kita perlu belajar System Design?

**Trailer serial Vision Store · 6 scene · 15 beat · 02:00**

## 01 · Sepasang sepatu, dua pembeli · 00:00–00:15

**01.1 · 00:00 · 8 detik** — Buka dengan stok terakhir. Ucapkan “barengan” saat kedua tombol menyala.

> Vision One ukuran 42 tinggal sepasang. Andi sama Alex pencet tombol pesan barengan.

**01.2 · 00:08 · 7 detik** — Biarkan dua konfirmasi terlihat. Tahan satu detik setelah pertanyaan.

> Loh, kok pesanan Andi sama Alex dua-duanya berhasil? Padahal sepatunya tinggal sepasang. Kok bisa?

## 02 · Flash sale · 00:15–00:35

**02.1 · 00:15 · 10 detik** — Kamera menjauh. Tambah jumlah pelanggan secara bertahap.

> Bayangin kamu yang bikin toko sepatu online ini. Kita kasih nama Vision Store. Awalnya baru sepuluh orang yang pakai. Naik jadi seratus, masih lancar.

**02.2 · 00:25 · 10 detik** — Tunjukkan lonjakan, lalu antrean di server dan database.

> Begitu ada promo, satu juta orang buka aplikasinya barengan. Di contoh kita, pesanan mulai numpuk. Andi udah pencet pesan, tapi layarnya masih muter.

## 03 · Di balik layar · 00:35–00:55

**03.1 · 00:35 · 10 detik** — Bekukan antrean. Ucapkan “System Design” pada detik kelima.

> Kalau kamu yang bikin Vision Store, gimana cara ngatasinnya? Nah, di sinilah kita perlu System Design. Coba kita bongkar dulu isi aplikasinya.

**03.2 · 00:45 · 10 detik** — Susun komponen dan telusuri jalur satu pesanan.

> Ada HP yang ngirim pesanan, server yang ngurusin, sama database yang nyimpen datanya. Kita rancang cara mereka kerja bareng supaya pesanan cepat sampai dan tercatat dengan benar.

## 04 · Kita bangun Vision Store · 00:55–01:30

**04.1 · 00:55 · 7 detik** — Tambah server B. Tunjukkan bahwa kapasitas kerja bisa bertambah.

> Di seri ini, kita bakal bangun Vision Store bareng. Kalau satu server kewalahan, kita coba tambah satu lagi.

**04.2 · 01:02 · 7 detik** — Arahkan dua permintaan ke server yang berbeda.

> Terus, siapa yang bagi tugas? Kita pakai load balancer buat ngarahin permintaan ke masing-masing server.

**04.3 · 01:09 · 7 detik** — Tunjukkan salinan katalog di cache. Sorot jalur baca yang pendek.

> Kalau banyak orang buka katalog yang sama, kita simpan salinannya di cache, biar lebih cepat dibuka.

**04.4 · 01:16 · 7 detik** — Masukkan tugas notifikasi ke antrean. Pisahkan dari jalur pemesanan.

> Pesanan udah tercatat. Notifikasinya bisa nyusul. Kita titip dulu tugas kirim notifikasi ke message queue.

**04.5 · 01:23 · 7 detik** — Matikan server A dan arahkan permintaan baru ke B.

> Kalau satu server mati, gimana caranya biar Andi tetap bisa pesan? Kita bakal coba langsung.

## 05 · Cari penyebabnya, coba perbaikannya · 01:30–01:45

**05.1 · 01:30 · 8 detik** — Kembali ke stok. Perlihatkan dua pembacaan sebelum ada pengurangan.

> Balik ke Vision One tadi. Sistem ngecek stok buat Andi, lalu buat Alex. Dua-duanya kebaca satu karena stoknya belum dikurangin.

**05.2 · 01:38 · 7 detik** — Ulangi dengan pengecekan dan pengurangan stok dalam satu operasi.

> Kita gabung cek dan kurangi stok jadi satu langkah. Sekarang cuma satu yang dapat konfirmasi. Yang lain? Kehabisan.

## 06 · Mulai dari satu klik · 01:45–02:00

**06.1 · 01:45 · 8 detik** — Tunjukkan peta lengkap, lalu sisakan HP Andi.

> Di tiap episode, kita cari penyebabnya, coba satu perubahan, terus lihat hasilnya. Kita mulai dari satu orang dulu.

**06.2 · 01:53 · 7 detik** — Sorot tombol View Catalog. Tahan pertanyaan dua detik sebelum masuk Episode 01.

> Pas Andi ngeklik “View Catalog”, dari mana HP-nya tahu harga Vision One?

## Catatan produksi

Satu juta pengguna merupakan ilustrasi lonjakan, bukan hasil pengukuran kapasitas. Dua konfirmasi muncul pada contoh yang keliru karena keputusan memakai stok lama. Pada perbaikan, pengurangan stok bersyarat dilakukan secara atomik dan hanya operasi yang berhasil boleh mengonfirmasi. Andi menang pada ilustrasi ini saja. Peta menampilkan jalur utama dan beberapa cabang. Worker pengirim notifikasi, deteksi kesehatan dan batas kapasitas dibahas terpisah.
