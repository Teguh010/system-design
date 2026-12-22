# System Design · EP 00 · What is System Design?

**Arsip konsep dua aturan keranjang** · [Draf orientasi aktif](../00-what-is-system-design.md) · Chapter 1 · System Design Fundamentals · 04:00 · 10 scene · 26 beat

[Silabus](../../../kurikulum.md) · [Versi singkat](00-kapan-sepatu-jadi-milik-kita.md) · [Panduan produksi](../../../../PLAN.md)

## Konsep kelas

**Pertanyaan pembuka** — Kalau tinggal sepasang, kapan toko boleh bilang “sepatunya buat kamu”?

**Tujuan** — Penonton bisa menjelaskan System Design dengan contoh sendiri, menunjuk tugas aplikasi, server, dan database, serta menyebutkan satu konsekuensi dari aturan yang mereka pilih.

**Cara mengajar** — Ajak penonton bergantian jadi pembeli dan perancang toko. Gambar satu alur di papan, lalu uji dua aturan dengan tindakan pembeli yang sama. Kembali ke dua konfirmasi di awal dan minta kelas menilai hasilnya.

**Batas materi** — Keranjang dan konfirmasi adalah dua tahap berbeda. Pengajar memilih aturan untuk simulasi Vision Store. Kita asumsikan stok bisa dikonfirmasi saat pesanan diterima toko. Pembayaran dibahas terpisah. Peragaan dua pembeli bersamaan di akhir menunjukkan hasil yang diinginkan. Cara menjaminnya saat dua pesanan diproses bersamaan dibahas di EP 20.

Baca hanya kutipan. Teks di papan dan layar HP memakai bahasa Inggris. Arahan di bawah adalah rancangan untuk produksi setelah uji baca. Director ID 00 masih memutar trailer lama.

## 01 · Kalau kamu yang beli · 00:00–00:15

**01.1 · 00:00 · 8 detik** [Instructor] — Tatap lensa. Beri jeda kecil setelah kata “berhasil”.

> Bayangin kalian baru beli sepatu. Di HP udah tertulis “pesanan berhasil”. Besoknya, toko bilang stoknya habis.

**01.2 · 00:08 · 7 detik** [Instructor] — Ajak penonton mengambil peran. Siapkan Visual.

> Kesel, kan? Sekarang kita yang bikin tokonya. Gimana caranya supaya ini nggak kejadian?

## 02 · Satu pasang, dua konfirmasi · 00:15–00:45

**02.1 · 00:15 · 10 detik** [Visual] — Buka Vision Store. Munculkan satu Vision One, lingkari EU 42, lalu tulis “1 pair left”. Masukkan HP Andi dan Alex bergantian.

> Ini toko kita, Vision Store. Coba perhatiin ukuran empat puluh dua. Tinggal sepasang. Nah, Andi sama Alex mau beli ukuran yang sama.

**02.2 · 00:25 · 10 detik** [Visual] — Kedua tombol “Place Order” menyala. Hadirkan dua “Confirmed” satu per satu. Bekukan layar dan beri dua detik untuk menjawab.

> Mereka pencet pesan barengan. Andi berhasil. Alex juga berhasil. Kalau kalian yang bungkus, apa masalahnya?

**02.3 · 00:35 · 10 detik** [Visual] — Tarik garis dari satu kotak sepatu ke satu konfirmasi. Biarkan garis kedua berakhir di tempat kosong. Tulis “1 pair → at most 1 confirmation”.

> Kita punya dua pesanan yang harus dikirim, tapi sepatunya cuma sepasang. Jadi, paling banyak satu pembeli yang boleh kita kasih konfirmasi.

## 03 · Apa itu System Design? · 00:45–01:01

**03.1 · 00:45 · 8 detik** [Hybrid] — Kamera di kanan atau di bawah untuk vertikal. Tulis tiga pertanyaan berurutan di papan. “What do we need?”, “Who does what?”, “How do they work together?”

> Kita butuh bagian apa aja? Tugas masing-masing apa? Terus, gimana caranya biar mereka bisa kerja bareng?

**03.2 · 00:53 · 8 detik** [Hybrid] — Lingkari tiga pertanyaan sekaligus. Munculkan “System Design” saat istilah diucapkan. Sisakan ruang untuk tangan pengajar.

> Nah, waktu kita ngerancang bagian-bagian itu dan cara mereka kerja bareng, kita lagi belajar System Design.

## 04 · Gambar satu pesanan di papan · 01:01–01:51

**04.1 · 01:01 · 10 detik** [Visual] — Mulai percobaan baru dengan stok satu. Redupkan HP Alex. Perbesar HP Andi, sorot “Place Order” tanpa konfirmasi.

> Kita gambar bareng. Mulai dari HP Andi. Kira-kira, HP ini tahu nggak kalau Alex baru aja beli sepatu terakhir?

**04.2 · 01:11 · 10 detik** [Visual] — Tampilkan “1 pair left” di HP dan beri garis bawah. Tambahkan panah “Place Order” dari aplikasi ke tengah papan.

> Yang Andi lihat itu stok waktu halaman ini dibuka. Bisa aja sekarang udah berubah. Jadi, aplikasinya ngirim pesanan ke toko dulu.

**04.3 · 01:21 · 10 detik** [Visual] — Tambahkan satu server di tengah. Ujung panah berhenti di server. Munculkan bubble “Server” saat namanya disebut.

> Di sisi toko ada komputer yang nerima dan ngurus pesanan. Namanya server. Nah, server perlu ngecek stok. Catatannya ada di mana?

**04.4 · 01:31 · 10 detik** [Visual] — Tempatkan database di kanan. Buka silinder dengan X-Ray dan tunjuk “EU 42 · 1 pair” di dalamnya. Perlihatkan jalur dari server.

> Catatan stok dan pesanan kita simpan di sini. Namanya database. Lihat, ukuran empat puluh dua masih ada sepasang.

**04.5 · 01:41 · 10 detik** [Visual] — Di database, ubah stok menjadi nol dan tampilkan pesanan Andi. Baru kemudian kirim “Confirmed” dari server ke HP. Tahan hasil sejenak.

> Sepatunya masih ada. Toko nyatet pesanan Andi dan ngurangin stoknya. Setelah itu, baru server ngabarin HP Andi kalau pesanannya berhasil.

## 05 · Kapan barangnya kita tahan? · 01:51–02:07

**05.1 · 01:51 · 8 detik** [Hybrid] — Di papan, tulis “A · Hold in cart”. Peragakan satu pasang yang disisihkan. Jelaskan arti ditahan.

> Sekarang coba kalian putuskan. Begitu sepatu masuk keranjang Andi, perlu nggak kita sisihin khusus buat dia?

**05.2 · 01:59 · 8 detik** [Hybrid] — Tambah “B · Hold on order”. Tunjuk kedua pilihan. Sisakan dua detik agar kelas memilih.

> Atau kita tunggu sampai Andi benar-benar pesan? Coba pilih dulu. A atau B?

## 06 · Uji dua aturan · 02:07–02:47

**06.1 · 02:07 · 10 detik** [Visual] — Reset stok ke satu dan kosongkan pesanan. Sorot A. Andi mengetuk “Add to Cart”, lalu meninggalkan HP. Tunjukkan “Held for Andi” dan penghitung waktu.

> Kita coba A. Andi masukin sepatu ke keranjang. Saya tahan sepatunya selama sepuluh menit. Eh, Andi malah tinggalin HP-nya.

**06.2 · 02:17 · 10 detik** [Visual] — Jam maju dua menit. Alex mengetuk “Place Order”. Tunjukkan “On hold” dan bedakan “1 held” dari “0 sold”.

> Dua menit kemudian, Alex mau beli. Dia harus nunggu karena sepatunya kita tahan buat Andi. Padahal Andi belum tentu beli.

**06.3 · 02:27 · 10 detik** [Visual] — Putar ulang sampai sebelum ketukan pertama. Sorot B. Pertahankan waktu, ukuran, posisi HP, dan urutan tindakan. Stok tersedia tetap satu setelah “Add to Cart”.

> Saya ulang dari awal. Sekarang kita pakai B. Andi masukin sepatu ke keranjang, lalu pergi. Kali ini, sepatunya masih bisa dibeli.

**06.4 · 02:37 · 10 detik** [Visual] — Pada menit kedua, Alex berhasil memesan. Stok nol. Andi kembali saat masa tahan pada percobaan A seharusnya masih berlaku. Perlihatkan “Sold Out” di keranjangnya.

> Dua menit kemudian, Alex pesan dan berhasil. Pas Andi balik, sepatunya masih ada di keranjang, tapi stoknya udah habis. Nah, ini risikonya.

## 07 · Balik ke dua pembeli tadi · 02:47–03:15

**07.1 · 02:47 · 10 detik** [Visual] — Bandingkan dua hasil pada menit kedua. Di A, “Alex waits”. Di B, “Alex can buy”. Lingkari B sebagai pilihan untuk promo simulasi ini.

> Buat promo ini saya pilih B. Saya mau orang yang udah siap beli bisa langsung pesan. Konsekuensinya, isi keranjang bisa kehabisan stok.

**07.2 · 02:57 · 9 detik** [Visual] — Kembali ke contoh pembuka. Kedua HP menekan “Place Order” bersamaan. Tahan kedua status pada “Pending”. Beri kelas dua detik untuk menjawab.

> Kalau Andi sama Alex pencet pesan barengan, apa aturan B tadi udah cukup?

**07.3 · 03:06 · 9 detik** [Visual] — Beri judul “Expected result”. Tampilkan satu “Confirmed” dan satu “Sold Out” sebagai target. Jangan gambarkan mekanisme pemilihan pemenang.

> Belum. Gimana caranya supaya sepatunya nggak terjual dua kali? Itu kita bahas di episode dua puluh.

## 08 · Coba jelasin balik · 03:15–03:31

**08.1 · 03:15 · 8 detik** [Hybrid] — Kembalikan tiga gambar tanpa label. Tunjuk HP lalu server. Sisakan dua detik sebelum jawaban.

> Coba jelasin balik. Siapa yang ngurus pesanan? Stoknya dicatat di mana?

**08.2 · 03:23 · 8 detik** [Hybrid] — Lengkapi “App → Server → Database”. Kumpulkan istilah yang sudah dikenalkan. Tunjuk hubungan antarkomponen saat menjawab.

> Server ngurus pesanan. Database nyimpen catatan stok. Kalian juga udah nentuin kapan toko perlu nyisihin barang.

## 09 · Toko kita akan tumbuh · 03:31–03:51

**09.1 · 03:31 · 10 detik** [Visual] — Pertahankan peta sederhana. Tambah beberapa pembeli, lalu pertajam sorotan pada satu server. Ganti dengan skenario server tidak merespons. Tampilkan sebagai dua pertanyaan terpisah.

> Di kelas ini kita bakal besarin Vision Store pelan-pelan. Kalau pembelinya makin banyak, satu server cukup nggak? Kalau servernya mati, gimana?

**09.2 · 03:41 · 10 detik** [Visual] — Kembali ke peta awal. Sorot satu jalur lalu sisakan HP Andi dengan tombol “View Catalog”. Jangan buka katalog dulu.

> Kita gambar sistemnya, ubah satu hal, terus lihat pengaruhnya buat pembeli. Kita mulai dari satu klik di HP Andi.

## 10 · Satu klik berikutnya · 03:51–04:00

**10.1 · 03:51 · 9 detik** [Instructor] — Tatap lensa. Tahan sebentar sebelum kalimat terakhir. Pakai kata yang sama dengan tombol di layar.

> Pas Andi pencet “View Catalog”, dari mana HP-nya tahu harga sepatu? Kita telusuri di episode berikutnya.

## Catatan untuk produksi

- Durasi pada tempo 1× mencakup jeda. Instructor 24 detik, Hybrid 48 detik, Visual 168 detik. Beri dua detik hening di akhir 02.2, 05.2, 07.2, dan 08.1.
- Pertahankan HP Andi dan Alex, Vision One EU 42, serta peta sederhana pada kedua rasio. Pakai garis tangan pengajar untuk membandingkan hasil. Hindari penambahan komponen arsitektur sebelum ada masalah yang bisa diselesaikan komponen itu.
- Animasi khas adalah satu pasang sepatu yang berpindah ke area “Held” atau “Available” saat aturan diganti. Pada A, satu pasang ditahan dan belum terjual. Pada B, satu pasang masih tersedia sampai pesanan Alex berhasil. Angka sepuluh menit adalah contoh kebijakan toko.
- Saat latihan, dengarkan jawaban atas pertanyaan “Kalau sepatu masih di keranjang, apa pasti bisa dibeli?” Penonton diharapkan menyebut aturan toko dan menjelaskan dampaknya bagi kedua pembeli.
