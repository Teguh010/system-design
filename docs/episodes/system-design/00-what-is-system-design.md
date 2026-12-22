# System Design · EP 00 · What is System Design?

**Orientasi · Prototipe visual** · Chapter 1 · System Design Fundamentals · 04:00 · 7 scene · 24 beat

[Silabus 00–50](../../kurikulum.md) · [Versi singkat](00-peta-kelas.md) · [Panduan produksi](../../../PLAN.md)

## Konsep kelas

**Pertanyaan utama** — Di layar kita cuma pencet satu tombol. Apa saja yang perlu kita rancang supaya toko bisa menepati janji ke pembeli?

**Tujuan** — Penonton bisa menjelaskan System Design dengan bahasa sendiri, mengenali masalah yang dipelajari di tujuh chapter, dan memahami kenapa kelas dimulai dari satu klik.

**Cara mengajar** — Mulai dari pengalaman belanja, buka peta lengkap Vision Store, lalu telusuri peta itu lewat tujuh pertanyaan. Ajak kelas menguji satu ide sederhana untuk pesanan ganda. Di akhir, sederhanakan peta sampai tinggal satu HP dan satu server.

Baca hanya kutipan. Judul chapter dan contoh istilah di papan memakai bahasa Inggris. Perkenalkan setiap chapter lewat masalahnya. Penonton belum perlu menghafal nama komponen. Buka [Director · System Design 00](http://localhost:3000/prototype/director/sd-00/) untuk uji baca. ID 00 tanpa awalan tetap memutar trailer lama.

## 01 · Apa itu System Design? · 00:00–00:15

**01.1 · 00:00 · 8 detik** [Instructor] — Tatap lensa. Beri jeda setelah “pesan” seperti sedang menunggu jawaban kelas.

> Buat beli sepatu, kalian tinggal pencet “pesan”. Kalau kita yang bikin aplikasinya, apa aja yang perlu disiapkan?

**01.2 · 00:08 · 7 detik** [Instructor] — Tunjuk ruang tempat papan akan muncul. Beri tekanan pada “kerja bareng”.

> Menentukan bagian apa aja yang kita butuhin dan gimana semuanya kerja bareng, itulah System Design.

## 02 · Kenapa perlu dirancang? · 00:15–00:31

**02.1 · 00:15 · 8 detik** [Hybrid] — Tulis “System Design” di papan. Perlihatkan satu pasang Vision One ukuran EU 42. Dua HP masuk bergantian. Sisakan ruang untuk kamera.

> Misalnya, sepatu ukuran empat puluh dua tinggal sepasang. Andi sama Alex pencet tombol pesan barengan.

**02.2 · 00:23 · 8 detik** [Hybrid] — Kedua HP menampilkan “Confirmed”. Lingkari dua konfirmasi dan satu kotak sepatu. Sisakan dua detik agar kelas menjawab.

> Dua-duanya dapat konfirmasi. Kalau kalian yang bungkus pesanannya, sepatunya kurang berapa pasang?

## 03 · Lihat dulu gambaran besarnya · 00:31–01:01

**03.1 · 00:31 · 10 detik** [Visual] — Kamera menjauh dari dua HP. Buka peta “Vision Store · System overview”. Perlihatkan jalur masuk, layanan katalog dan pesanan, penyimpanan, pembayaran, serta pengiriman kabar. Gunakan siluet redup di luar fokus.

> Kurang sepasang, ya. Sekarang coba perhatiin diagram ini. Ini salah satu rancangan toko sepatu yang akan kita bangun bareng, Vision Store.

**03.2 · 00:41 · 10 detik** [Visual] — Redupkan cabang lain. Tunjuk HP Andi, ikuti satu pesanan ke “Orders”, lalu sorot “Inventory” dan “Confirmation” sesuai urutan ucapan.

> Kelihatan rumit, ya? Coba ikuti satu pesanan aja. Siapa yang nerima pesanan Andi? Siapa yang ngecek stok? Siapa yang ngabarin Andi?

**03.3 · 00:51 · 10 detik** [Visual] — Kembalikan peta lengkap. Tampilkan “7 chapters” dan tujuh penanda kecil. Terangkan bagian pertama tanpa memindahkan aset.

> Kita akan pelajari bagian-bagiannya satu per satu dalam tujuh bab. Di akhir kelas, kalian bisa merancang sistem seperti ini sendiri.

## 04 · Tujuh bab yang akan kita pelajari · 01:01–02:25

**04.1 · 01:01 · 12 detik** [Visual] — “01 · System Design Fundamentals”. Tunjuk HP dan tombol “View Catalog”. Ikuti jalur permintaan sampai harga kembali. Label “Client”, “Server”, lalu “Database” menyala satu per satu.

> Di bab pertama, kita ikuti perjalanan satu klik. Pas saya buka katalog, dari mana HP saya tahu harga sepatu? Kita telusuri sampai ketemu sumbernya.

**04.2 · 01:13 · 12 detik** [Visual] — “02 · Scalability”. Gandakan pembeli. Antrean memanjang. Bandingkan satu server yang lebih kuat dengan dua server yang berbagi pekerjaan. Sorot “Load Balancer” saat jalur bercabang.

> Lalu kita bahas scalability. Kalau ribuan orang buka katalog barengan, gimana biar tokonya tetap lancar? Pakai satu server yang lebih kuat atau beberapa server?

**04.3 · 01:25 · 12 detik** [Visual] — “03 · Data Architecture”. Buka X-Ray database. Tunjuk dua catatan pesanan dan satu catatan stok yang sama. Tahan pertanyaan “Who gets the last pair?” tanpa memperlihatkan solusi.

> Di bab ketiga, kita belajar gimana nyimpen dan memperbarui data. Ingat sepatu terakhir tadi? Di sinilah kita bahas caranya supaya sepasang sepatu nggak terjual dua kali.

**04.4 · 01:37 · 12 detik** [Visual] — “04 · Asynchronous Architecture”. Mulai dari pesanan yang sudah tercatat. Pisahkan jalur “Confirmed” ke HP dan “Send email” ke antrean. Perlihatkan “Queue” saat tugas menunggu.

> Bab keempat, kita pilih pekerjaan yang bisa nyusul. Kalau pesanan udah tercatat, tapi email konfirmasinya telat semenit, apa kalian harus nunggu di depan layar?

**04.5 · 01:49 · 12 detik** [Visual] — “05 · Reliability & Fault Tolerance”. Tunjukkan pesanan tersimpan, lalu putuskan jalur balasan. HP masih menunggu. Tampilkan ketukan kedua tanpa menambah pesanan.

> Di bab kelima, kita uji apa yang terjadi kalau koneksinya putus. Pesanan udah masuk. Kalau kalian pencet lagi, gimana caranya supaya pesanan nggak dobel?

**04.6 · 02:01 · 12 detik** [Visual] — “06 · Distributed Systems”. Sorot “Orders”, “Inventory”, dan “Payments” sebagai tiga layanan terpisah. Tahan stok, lalu tampilkan “Payment failed”. Ikuti garis kembali ke stok.

> Di bab keenam, beberapa layanan harus kerja bareng. Bagian stok udah nyisihin sepatu, tapi pembayaran gagal. Gimana bagian stok tahu sepatunya boleh dijual lagi?

**04.7 · 02:13 · 12 detik** [Visual] — “07 · Real-World System Design”. Tampilkan contoh “Chat”, “Video Streaming”, dan “Payments” bergantian. Kembali ke peta “Vision Store at Scale” dan tandai “Final project”.

> Di bab terakhir, giliran kalian yang merancang. Kita latihan bikin rancangan aplikasi chat, layanan video, sampai sistem pembayaran. Proyek akhirnya? Vision Store saat promo besar.

## 05 · Giliran kalian merancang Vision Store · 02:25–02:59

**05.1 · 02:25 · 10 detik** [Visual] — Kembali ke posisi dua HP di awal. Sorot “1 pair left”. Perbesar tombol “Place Order” di HP Andi, lalu ubah tombol menjadi nonaktif setelah satu ketukan.

> Kita coba satu ide sekarang. Gimana kalau setelah Andi pencet pesan, saya matiin tombolnya supaya nggak bisa dipencet dua kali?

**05.2 · 02:35 · 12 detik** [Visual] — Pertahankan tombol Andi dalam keadaan nonaktif. Nyalakan satu tombol di HP Alex. Tunjukkan masing-masing HP mengirim tepat satu pesanan. Tahan dua detik untuk jawaban.

> Andi pencet sekali. Sekarang lihat HP Alex. Dia juga bisa pencet sekali, kan? Apa cara tadi cukup buat mencegah dua konfirmasi?

**05.3 · 02:47 · 12 detik** [Visual] — Tulis “One tap per phone” di dekat kedua HP. Tarik dua garis ke catatan stok yang sama. Lingkari “One pair left”. Tandai “At most one confirmed order” sebagai target.

> Belum. Tombol tadi cuma ngatur satu HP. Padahal Andi sama Alex berebut sepatu yang sama. Toko harus mastiin sepatunya cuma terjual sekali.

## 06 · Setelah kelas ini, kalian bisa apa? · 02:59–03:31

**06.1 · 02:59 · 8 detik** [Hybrid] — Kembali ke papan. Tulis “1 · Define the goal”. Tunjuk satu pasang sepatu. Sisakan dua detik untuk kelas menjawab.

> Coba jelasin balik. Aturan apa yang harus dijaga toko kita?

**06.2 · 03:07 · 8 detik** [Hybrid] — Tulis “1 pair → 1 buyer”. Tambahkan “2 · Draw the flow”. Tunjuk jalur dua HP ke satu catatan stok.

> Sepasang sepatu cuma boleh terjual sekali. Dari situ, kalian bisa gambar bagian mana yang perlu kerja bareng.

**06.3 · 03:15 · 8 detik** [Hybrid] — Tambahkan “3 · Test the design”. Bubuhi satu tanda pada antrean dan satu pada jalur yang terputus.

> Kalian bisa ngitung berapa pembeli yang bisa dilayani, nyari penyebab antrean, dan nguji sistem saat ada gangguan.

**06.4 · 03:23 · 8 detik** [Hybrid] — Tulis “4 · Explain your choice”. Perlihatkan satu dan dua server berdampingan. Garisbawahi biaya dan waktu tunggu secara bergantian.

> Kalian juga bisa jelasin pilihan kalian. Misalnya, apa waktu tunggu yang lebih singkat sepadan sama biaya tambahan?

## 07 · Mulai dari satu klik · 03:31–04:00

**07.1 · 03:31 · 10 detik** [Visual] — Tampilkan kembali peta lengkap dengan posisi persis seperti 03.1. Sorot jalur HP Andi ke satu server. Redupkan cabang lain secara bertahap.

> Nah, ini diagram yang tadi kita lihat. Sekarang coba tunjuk, kalau kita cuma mau lihat harga satu sepatu, mulai bacanya dari mana?

**07.2 · 03:41 · 10 detik** [Visual] — Lipat cabang yang redup hingga hanya tersisa HP Andi, satu server, dan garis penghubung. Sorot tombol “View Catalog”. Label “Start here” menandai bagian yang dipelajari dahulu.

> Kita mulai dari HP Andi dan satu server. Tiap kali kita ubah rancangannya, kita lihat apa pengaruhnya buat pembeli.

**07.3 · 03:51 · 9 detik** [Instructor] — Tatap lensa. Beri jeda pendek sesudah pertanyaan. Ulangi istilah di tombol saat membuka EP 01.

> Pas Andi pencet “View Catalog”, dari mana HP-nya tahu harga sepatu? Kita ikuti satu klik itu di episode berikutnya.

## Catatan untuk produksi

- Durasi pada tempo 1× mencakup jeda. Instructor 24 detik, Hybrid 48 detik, Visual 168 detik. Sisakan dua detik hening pada akhir 02.2, 05.2, dan 06.1.
- Animasi utama memakai satu peta yang sama. Pada 03.1 buka seluruh rancangan contoh, di 04 sorot satu masalah per chapter, di 07 sisakan satu jalur. Dua bagian terakhir menunjukkan fokus pelajaran berikutnya. Komponen lain tetap ada dalam sistem lengkap.
- Tampilkan satu judul chapter aktif beserta nomor dan ikon. Nama bab tetap di layar selama demonstrasi. Gunakan tujuh titik progres pada 9:16 agar judul tidak menutupi diagram. Simpan bubble istilah teknis untuk episode yang benar-benar mengajarkannya.
- Bedakan dua masalah. Dua pembeli berbeda berebut stok terakhir dibahas di EP 20. Satu pembeli mengulang permintaan saat balasan hilang dibahas di EP 32–33. Menonaktifkan tombol hanya membantu mengurangi ketukan berulang pada perangkat itu.
- Saat uji baca, minta pendengar memilih satu masalah pada peta, menunjukkan bagian yang terkait, dan menjelaskan kenapa memperbaiki satu tombol saja belum cukup.
