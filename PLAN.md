# System Vision · The Classroom

## 1. Visi dan prioritas

**System Vision** adalah channel. **System Design — From Fundamentals to Advanced** adalah kelas pertama. [Silabus kelas](docs/kurikulum.md) menjadi acuan judul, nomor, tujuan belajar, dan urutan 17 episode (EP 00–16). Dokumen ini mengatur cara memproduksinya melalui The Classroom.

**Untuk developer pemula.** Penonton adalah mahasiswa IT dan developer pemula yang sudah pernah memakai browser dan menulis kode sederhana, tetapi belum tahu apa yang terjadi saat aplikasinya dipakai banyak orang. Tidak perlu menjelaskan apa itu browser, kode, atau database. Tetap mulai dari tindakan yang bisa dilihat, beri nama konsep setelah tugasnya terlihat, dan tampilkan langkah hitungan beserta satuannya. Mulai dari angka kecil, lalu skalakan ke beban promo, misalnya 10.000 pembeli atau 1.000 request per detik, supaya dampak keputusan terasa.

**Target kelulusan.** Penonton mampu merancang Vision Store, memperkirakan beban, menemukan bottleneck, menguji kegagalan, dan menjelaskan manfaat serta biaya setiap pilihan. Di EP 16, tunjukkan kapan tim Vision Store perlu memisahkan layanan dan kapan satu aplikasi masih cukup.

### Urutan belajar System Design

EP 00 memberi gambaran besar. Urutan berikut mengikuti daftar episode System Design Vision Store. Jumlah pengguna di tiap babak hanya ilustrasi. Gunakan istilah **payment gateway** untuk layanan pembayaran di seluruh seri.

| Babak | EP | Hasil yang bisa ditunjukkan penonton |
|---|---|---|
| 1 · Toko baru buka | 01–03 | Ikuti request dan response, cari alamat dengan DNS, lalu simpan pesanan agar tetap ada saat server di-restart. |
| 2 · Promo pertama | 04–06 | Bagi beban server, simpan data katalog di cache dan ambil foto dari CDN. |
| 3 · Pesanan mulai bermasalah | 07–09 | Lindungi stok terakhir, cegah pesanan ganda dan kirim email lewat queue dan worker. |
| 4 · Saat ada yang rusak | 10–12 | Tangani timeout, periksa keaslian webhook dan alihkan peran database utama saat gagal. |
| 5 · Menuju jutaan pengguna | 13–16 | Bagi data, batasi request, temukan penyebab toko lambat dan nilai kebutuhan microservices. |

**Penomoran.** EP di silabus menunjukkan urutan belajar dalam kelas. ID Director menunjukkan lokasi aset di aplikasi saat ini. Contohnya, System Design EP 07 membahas dua pembeli yang memesan stok terakhir. [Director ID 07](http://localhost:3000/prototype/director/07/) menyimpan pilot Live Search untuk Frontend Engineering. Lihat [pemetaan materi lama](#pemetaan-materi-lama) sebelum menggunakan ulang aset.

### Tujuan channel

**Channel YouTube adalah portofolio.** Saat melamar kerja, cantumkan tautan ke episode atau playlist yang relevan. Tunjukkan cara memahami masalah, membuat prediksi, membandingkan solusi dan menjelaskan batas keputusan. Angka simulasi selalu diberi konteks.

**Personal branding.** Pengajar tampil sebagai engineer yang membangun Vision Store. Setiap episode menampilkan bukti di alat sungguhan seperti DevTools, terminal, atau kode, lalu ditutup dengan kartu keputusan. Judul video tetap memakai nama topik, misalnya *What is System Design?* atau *Client, Server, Request & Response*, karena itu yang dicari penonton dan dicantumkan di portofolio. Konflik episode dibawa oleh thumbnail dan 30 detik pertama.

Project ini alat produksi pribadi. Kreator belajar ulang sambil mengajar, mengendalikan visual lewat kode dan merekam panggung bersih dengan OBS. Satu materi utama bisa menghasilkan potongan mandiri untuk Shorts, Reels dan TikTok. Website publik Watch, Learn, Experiment ditunda. Materi dan rute lama tetap dipertahankan.

### 1.1 The Classroom

Pengajar memandu satu kelas kecil. Mulai dari pengalaman penonton, jelaskan apa yang akan mereka kuasai, lalu beri kesempatan memprediksi hasil. Pakai simulasi untuk membuktikan jawaban. Tatap kamera saat menjelaskan satu keputusan yang akan kamu ambil sebagai developer beserta alasannya. Gunakan pengalaman pribadi hanya kalau benar-benar terjadi.

**Cara membawakan kelas**

1. Pengajar berperan sebagai engineer yang membangun dan mengoperasikan Vision Store, bukan sebagai pembeli. Gunakan “saya” untuk demonstrasi dan keputusan engineering, “kita” saat mengerjakan contoh bersama, dan “kalian” saat memberi giliran. Andi, Alex, dan Sarah bisa muncul kalau kasus membutuhkan beberapa peran.
2. Mulai dengan satu contoh sederhana. Perlihatkan objek, jelaskan cara membacanya, lalu ubah satu hal. Pada pilot Frontend Engineering, ikuti satu request dan response sebelum menambah request kedua.
3. Tulis langkah perbandingan di papan. Lingkari nilai yang dibaca, coret aturan yang gagal, lalu munculkan perbaikannya. Saat memberi soal, tahan jawaban, judul yang membocorkan hasil, dan bunyi konfirmasi sampai kelas punya waktu berpikir.
4. Kerjakan satu contoh bersama. Berikan contoh kedua kepada kelas, lalu uji pemahaman dengan kasus baru. Tunjukkan cara pengajar menguji solusi dan alasan teknis di balik pilihannya.

**YouTube 16:9 · Hybrid.** Kamera pengajar tampil di kanan bawah selama papan dipakai. Judul, diagram, spidol dan simulasi bergantian di papan hologram layar penuh. Perubahan fokus mengajar cukup ditunjukkan dengan tatapan, suara, spidol dan sorotan objek. Beat `[Instructor]` setelah cold open, saat kartu keputusan, dan di penutup memakai kamera penuh supaya wajah pengajar menjadi fokus. Director belum mengganti scene OBS secara otomatis. Sampai fitur itu tersedia, ganti ke scene kamera penuh secara manual atau rekam beat tersebut sebagai Hybrid.

**Metode demonstrasi visual.** Terinspirasi cara Lydia Hallie menjelaskan proses teknis, awali dengan topik dan gambaran besar. Fokuskan satu komponen, jalankan satu aksi di Vision Store, lalu berhenti di langkah yang perlu dibedah. Contohnya, saat membuka katalog, hentikan paket di jalur client ke server. Buka isi HTTP request dan jelaskan GET. Lanjutkan perjalanan ke server, ikuti response sampai tampilan berubah, lalu ajak penonton memprediksi hasil jika satu kondisi diganti. Akhiri dengan merangkum mekanisme dan alasan desainnya. Gunakan bahasa Indonesia percakapan dengan istilah teknis yang umum.

#### Susunan pilot Frontend Engineering · Live Search

| Waktu | Fokus pengajaran | Tujuan |
|---|---|---|
| 00:00–00:20 | Tatap kamera | Ajak kelas menentukan bagian pertama yang perlu diperiksa saat muncul sepatu futsal. |
| 00:20–00:35 | Papan | Baca arah request dan response bersama, lalu tanyakan kapan hasilnya boleh tampil. |
| 00:35–01:15 | Simulasi | Ikuti dua request live search dari satu kolom pencarian. |
| 01:15–02:10 | Simulasi | Prediksi waktu tiba. Tunjukkan kedua server menjawab dengan tepat dan frontend menimpa hasil terbaru. |
| 02:10–02:25 | Papan | Tanyakan apakah satu server cukup untuk mencegah masalah. Coret aturan lama di papan. |
| 02:25–03:30 | Simulasi | Nomori request di HP. Simpan nomor terbaru saat mengirim dan cocokkan ketika menerima jawaban. |
| 03:30–04:20 | Simulasi | Balik urutan balasan. Tunjukkan kenapa jawaban lama perlu diabaikan meski layar masih menunggu. |
| 04:20–04:35 | Papan | Bedakan mengurangi jumlah request dengan memilih balasan yang boleh ditampilkan. |
| 04:35–04:50 | Papan | Kosongkan kolom pencarian. Minta kelas memutuskan apa yang terjadi saat balasan lama tiba. |
| 04:50–05:00 | Tatap kamera | Ajak penonton memikirkan harga lama yang bertahan setelah refresh. |

**Kriteria keberhasilan pilot Frontend.** Penonton bisa menjelaskan apa yang harus terjadi kalau pencarian kedua sudah dikirim, tetapi balasan pertama tiba lebih dulu. Pengajar bisa memakai spidol di seluruh papan.

**Cerita Vision Store**

- Sarah mengelola toko sepatu Vision Store. Andi dan Alex adalah pembeli.
- Produk utama adalah sneakers Vision One di kategori Sneakers (#17). Harga normal $100 dan harga flash sale $50.
- Hitung stok dalam pasang per ukuran. Saat stok terakhir diperebutkan, Andi dan Alex sama-sama memilih ukuran EU 42.
- Gunakan aset hologram `Sneaker` yang sama di katalog dan keranjang. Pertahankan logo tas belanja, nama Vision Store, dan garis pemisah di bagian atas layar HP.

**System Vision · Satu visual untuk dua bahasa**

- Rekam satu kali per format di OBS. Semua teks untuk penonton memakai bahasa Inggris, termasuk layar HP, judul scene, status, panah, chart, bubble, definisi, recap dan teaser. Gunakan label pendek seperti `View Catalog`, `Add to Cart`, `Place Order`, `Success`, `Sold Out` dan `Refresh`.
- Pakai USD dan format angka Inggris di layar. Contohnya `$100`, `$50`, `1,000,000 requests`, `100 ms`, `0.5 s`, `1 pair`, `2 pairs` dan `EU 42`. Dalam narasi Indonesia, ucapkan “seratus dolar” dan “lima puluh dolar”.
- Terapkan standar ini untuk versi lengkap dan singkat di seluruh seri, termasuk Backend, Frontend, Database, Kubernetes, AI dan Agent Orchestration. Kontrol Director, arahan produksi, dan naskah saat ini tetap dalam bahasa Indonesia.

**Tahap berikutnya · Dubbing ID dan EN (ditunda)**

- Siapkan naskah Inggris yang natural dan enak dibacakan. Pasangkan dengan naskah Indonesia berdasarkan episode, versi dan ID beat. Tambahkan pilihan `ID | EN` hanya di sidebar Director untuk mengganti naskah dan penanda baca.
- Pertahankan durasi beat, jeda prediksi, waktu animasi, kemunculan istilah, efek suara dan output OBS yang sama. Sesuaikan diksi dan penanda frasa tiap bahasa agar apa yang diucapkan bertepatan dengan aksi di layar.
- Rekam dua trek narasi terpisah untuk visual yang sama. Periksa keselarasan saat istilah muncul, angka berubah dan hasil percobaan terungkap sebelum menerbitkan kedua versi.

### 1.2 Posisi sekarang

| Tahap | Status | Hasil |
|---|---|---|
| P0 · Eksplorasi visual | Selesai | [Prototipe aset](http://localhost:3000/prototype/) dan interaksi kapasitas. |
| P1 · Director Mode | Selesai untuk pilot | Panel narasi, waktu bersama OBS, kendali manual dan otomatis, efek suara. |
| P2 · Director ID 01 | Versi awal disetujui kreator | [Lengkap 06:10](http://localhost:3000/prototype/director/) dan [versi 00:41](http://localhost:3000/prototype/director/?cut=short). |
| P3 · Arsitektur produksi | Implementasi awal | Katalog dan pemutar bersama. Tampilan khusus per episode. |
| P4 · Kurikulum | Disepakati | [System Design untuk developer pemula, 5 babak, 17 episode](docs/kurikulum.md). Sembilan kelas lainnya memiliki jalur terpisah. |
| P5 · Aset sebelumnya | Dipertahankan | Director ID 00–06 menjadi bahan adaptasi sesuai topik. Nomor lama tetap dipakai di aplikasi. |
| P6 · Pilot The Classroom | Frontend Engineering | [Live Search lengkap](http://localhost:3000/prototype/director/07/) dan [singkat](http://localhost:3000/prototype/director/07/?cut=short) menjadi contoh format mengajar. |
| P7 · Kelas System Design | EP 00 · 12 scene · 26 beat | Director ID `sd-00` · [Lengkap 06:30](http://localhost:3000/prototype/director/sd-00/) dan [singkat 00:57](http://localhost:3000/prototype/director/sd-00/?cut=short). ID `00` tetap memutar trailer lama. |
| P8 · Pilot System Design EP 01 | Siap untuk uji baca | Director ID `sd-01` · [Lengkap 06:52](http://localhost:3000/prototype/director/sd-01/) dan [singkat 00:42](http://localhost:3000/prototype/director/sd-01/?cut=short). ID `01` tetap memutar versi awal. |
| P9 · System Design EP 02 | Siap untuk uji baca | Director ID `sd-02` · [Lengkap 07:45](http://localhost:3000/prototype/director/sd-02/) dan [singkat 00:44](http://localhost:3000/prototype/director/sd-02/?cut=short). ID `02` tetap memutar materi kapasitas. |

## 2. Standar visual yang sudah disepakati

### 2.1 Holographic Blueprint

Pertahankan karakter tema `holo` saat ini. Aset memberi kesan hologram tiga dimensi melalui proyeksi
isometrik 2.5D di SVG. Bentuknya menyerupai gambar teknik yang bisa dibongkar dan diperiksa.
Ketika detail bertambah, utamakan informasi yang membantu penonton menjawab pertanyaan adegan.

| Unsur | Keputusan produksi |
|---|---|
| Alas hologram | **Pertahankan alas yang sudah ada di project**, termasuk bentuk, proporsi relatif, warna, dan efek saat fokus. Gunakan tampilan aplikasi sebelum perubahan sebagai acuan. Jangan menggantinya dengan alas mockup, cincin mekanis bertumpuk, atau sorot cahaya tinggi. |
| Laptop dan server | Ikuti konsep sederhana yang disetujui pada adegan Laptop → Server → Database. Garis cyan tegas, bidang transparan, detail seperlunya. |
| Database | Ikuti studi tiga kondisi terakhir. Silinder transparan, skala kecil di sisi kanan, permukaan isi elips, persentase besar di depan dan warna sesuai kapasitas. Keputusan ini mengungguli warna 75% pada contoh adegan pertama. |
| Latar | Gelap mendekati hitam, grid perspektif redup. Uji garis halus dan scanline setelah kompresi. Kurangi jika mengganggu keterbacaan. |
| Teks | Label pendek, mendatar menghadap penonton. Pertahankan karakter monospace untuk nilai, protokol, dan anotasi teknis. Angka penting tetap terang di atas bidang berwarna. |
| Cahaya | Glow tipis pada fokus atau aktivitas. Bidang depan lebih terang, tepi belakang redup. Hindari partikel permanen, flare dan dekorasi HUD yang bersaing dengan data. |
| Komposisi | Satu pusat perhatian per beat. Pertahankan konteks sekitar dalam keadaan redup. Sisakan ruang untuk subtitle dan antarmuka platform. |

Mockup adalah acuan bentuk. Bangun setiap bagian yang bergerak sebagai elemen SVG yang dapat dikontrol.
Jangan menempelkan gambar raster satu scene sebagai pengganti aset. Pertahankan tema terang dan gelap
website serta API lesson lama saat memperbarui tema hologram.

### 2.2 Perilaku aset

| Aset | Bentuk sederhana | Respons terhadap simulasi |
|---|---|---|
| Laptop | Layar berbingkai ganda, jendela browser, beberapa garis keyboard dan trackpad | Klik, menunggu, konten tampil, pesan gagal. Sesuaikan isi layar dengan langkah cerita. |
| HP | Layar tegak dengan header Vision Store dan garis pemisah di bawahnya | Gunakan `PhoneFrame` untuk semua layar aplikasi dan website Vision Store. Pertahankan header saat katalog, keranjang, status pesanan atau hasil pencarian berubah. Letakkan konten mulai y = −125 di dalam frame. |
| Server | Tiga bilah rak isometrik, sela tipis, dua LED dan ventilasi per bilah | LED mengikuti aktivitas. CPU atau antrean tampil saat relevan. Saat mati, lampu padam dan label status muncul. Satu tumpukan mewakili satu server. |
| Database | Silinder hologram yang mudah dikenali tanpa membaca label | Pertahankan silinder saat menampilkan isi data. Tampilkan catatan di dalam silinder lewat efek X-Ray. Sorot silinder saat baca atau tulis. Bedakan data tersimpan dari hasil yang tampil di layar HP. Tampilkan level kapasitas hanya saat nilainya diketahui. Bedakan ruang penuh, proses lambat, dan mesin mati. |
| Cache | Deret slot ringkas | Sorot slot saat hit, tandai slot kosong saat miss, hilangkan entri saat kedaluwarsa. |
| Load balancer | Satu titik masuk dan cabang keluar | Sorot satu rute terpilih. Tampilkan pengecekan kesehatan dan kapan server berhenti menerima trafik. |
| Queue dan worker | Slot antrean, kotak pesan, pekerja berstatus | Tampilkan pesan masuk, diambil, diproses, dan selesai. Pertahankan urutan sesuai model yang diajarkan. |
| CDN, layanan, kelompok pengguna | Bentuk konsisten dengan keluarga aset utama | Sorot lokasi, peran, atau jumlah yang relevan. Ringkas kerumunan dengan angka dan ikon. |

### 2.3 Kapasitas database

Sumber nilai adalah `Entity.fill` dari 0 sampai 1. Pakai nilai yang sama untuk tinggi isi, warna,
persentase, label, dan metrik. Bila kapasitas tidak diketahui atau tidak relevan, sembunyikan indikator.
Nilai kosong yang diketahui tetap tampil sebagai 0%. Persentase menunjukkan **ruang terpakai**.

Ambang awal mengikuti [paintFill](src/engine/shapes.ts) agar lesson lama tetap konsisten.
Contoh 25%, 75%, dan 100% adalah acuan desain. Ambang ini merupakan konvensi simulasi Scale Lab.

| Terpakai | Tampilan | Makna |
|---|---|---|
| 0% hingga di bawah 60% | Cyan atau teal, misalnya 25% | Normal |
| 60% hingga di bawah 85% | Kuning amber, misalnya 75% | Waspada |
| 85% hingga di bawah 95% | Merah koral | Kritis |
| 95% hingga di bawah 100% | Merah dengan penekanan halus | Hampir penuh |
| 100% | Merah hingga permukaan atas dan label “Penuh” | Ruang dalam model sudah habis |

- Pertahankan garis luar cyan. Isi naik dari bawah dan bergerak halus. Teks persentase tetap diam,
  kontras, dan menghadap kamera. Saat fokus, tampilkan status singkat di bawah objek.
- Kelas internal `is-full` saat ini aktif mulai 95%. Gunakan nilai aktual untuk memutuskan kapan
  menulis “Penuh”. Jangan membulatkan 99,9% menjadi 100% atau menyamarkan batas warna.
- Ketika ruang tersisa kurang dari ukuran data baru, model boleh menolak penulisan sebelum 100%.
  Perlihatkan alasan dan pertahankan level sebelumnya. Jangan otomatis menghentikan semua pembacaan.
- Uji 0%, 25%, kedua sisi setiap ambang, 75%, 99,9%, 100%, nilai yang turun, dan keadaan tanpa `fill`.

### 2.4 Jalur, paket, dan kamera

Jalur aktif berupa garis tipis dengan kepala panah yang jelas. Jalur sebelumnya meredup. Pakai garis
putus-putus disertai label untuk jalur yang belum tersedia bila diperlukan. Letakkan kata kerja dekat
aksi, misalnya “Save”, “Find Product”, atau “Send Results”. Pastikan arah tetap dipahami saat video dijeda.

- Gunakan kubus kecil berjejak pendek untuk paket yang diikuti. Cyan untuk permintaan, mint untuk
  balasan, ungu untuk tulis, merah dan tanda silang untuk kegagalan. Aksen emas dapat menandai
  satu paket pilihan. Pertahankan makna jenis paket lewat arah, simbol atau label.
- Gunakan satu denyut saat paket tiba. Pemindaian menunjukkan pencarian. Redupkan objek lain saat inspeksi.
  Tidak perlu menggerakkan semua objek ketika idle.
- **Overview** menampilkan siluet dan alur utama. **Standard** menambahkan detail aset dan indikator.
  **Inspection** memperbesar satu komponen, membuka lapisan internal atau menampilkan isi paket.
- X-Ray menghubungkan tombol di aplikasi dengan sistem di belakangnya. Gunakan pemisahan lapisan
  untuk menjelaskan komponen internal. Kembalikan objek ke posisi semula setelah investigasi.
- Kamera diam selama penonton membaca angka. Gunakan pan, zoom, mengikuti paket, berhenti, mengulang,
  atau perbandingan berdampingan ketika membantu menjelaskan perubahan.

## 3. Standar produksi

### 3.1 Naskah dan bahasa

#### Hubungkan setiap episode dengan rancangan sistem

1. **Buka dengan konflik, lalu konteks.** Dalam 30 detik pertama, perlihatkan kejadian yang membuat penonton bertanya “kok bisa?”, lalu janjikan jawabannya. Konflik yang dekat dengan pengalaman pembeli sudah termasuk konteks. Setelah itu, kenalkan Vision Store dan peran tokohnya dalam satu atau dua kalimat. Jangan membuka dengan rekap episode sebelumnya karena setiap episode harus bisa dipahami tanpa menonton episode lain. EP 00 adalah pengantar. Buka dengan tujuan kelas dan peta Vision Store, lalu susun ulang diagram dari satu client dan satu server.
2. **Nyatakan keputusan yang akan dipelajari.** Contoh untuk EP 04, “Promo besok diperkirakan seribu request per detik. Kita perlu satu server yang lebih kuat atau beberapa server?”
3. **Uji satu perubahan.** Pakai beban dan satuan yang sama. Minta kelas memprediksi hasil. Perlihatkan perubahan pada waktu tunggu, data, biaya, atau dampak kegagalan.
4. **Pertahankan pilihan.** Tanyakan kapan solusi layak dipakai dan kapan sistem yang lebih sederhana sudah cukup. Tambahkan komponen ke peta hanya setelah kebutuhan dan akibatnya terlihat.
5. **Rangkum hasilnya.** Tampilkan peta hasil percobaan. Minta penonton menjelaskan keputusan itu dengan kata-kata sendiri, lalu ajukan kasus episode selanjutnya dalam kelas yang sama.

#### Susunan episode YouTube

Satu episode memuat satu konflik utama. Cerita lain yang muncul di tengah jalan disimpan untuk episode yang membahasnya. [EP 01](docs/episodes/system-design/01-client-server-request-response.md) adalah pilot susunan ini.

| Bagian | Perkiraan waktu | Isi |
|---|---|---|
| Cold open | 0:00–0:30 | Tampilkan keadaan akhir yang janggal, misalnya dua HP dengan harga berbeda. Pengajar memperkenalkan diri sebagai engineer Vision Store dan menjanjikan jawabannya. |
| Konteks | ±15 detik | Toko, tokoh, dan perannya dalam satu atau dua kalimat. Putar balik ke awal kejadian. |
| Bedah mekanisme | 3–4 menit | Ikuti satu request. Kenalkan paling banyak empat atau lima istilah baru. |
| Jawaban | ±1 menit | Kembali ke keadaan cold open dan jelaskan penyebabnya dengan bukti di papan. |
| Di dunia nyata | ±1 menit | Buktikan mekanisme yang sama di DevTools, terminal, atau kode. Rekam sebagai tangkapan layar terpisah. |
| Kartu keputusan | ±30 detik | Tatap kamera. Sebutkan keputusan, alasan, dan harga yang dibayar. Hitung dampaknya pada beban promo. |
| Penutup | ±30 detik | Satu pertanyaan terbuka untuk komentar, lalu konflik episode berikutnya. |

- **Tebakan besar dua atau tiga per episode.** Masing-masing diberi jeda tiga detik. Pertanyaan lain menjadi transisi tanpa jeda.
- **Kartu keputusan** ditampilkan dalam bahasa Inggris dengan empat baris: `Decision`, `Why`, `Cost`, dan bila perlu `Guard`.
- **Thumbnail** mengambil gambar konflik dari papan, misalnya dua HP dengan $100 dan $50. Judul tetap nama topik.

#### Penutup setiap sesi belajar

Setelah satu percobaan selesai, tatap kamera dan hubungkan hasil yang baru terlihat dengan konsep yang dipelajari. Tunjukkan keputusan desainnya, alasan memilihnya, serta dampaknya bagi pengguna. Gunakan bahasa percakapan dan bukti dari layar. Variasikan pertanyaan dan cara menyimpulkan. Simpan rangkuman akhir untuk menghubungkan semua keputusan dalam episode.

Contoh di [EP 00](docs/episodes/system-design/00-what-is-system-design.md), beat 06.3 memperlihatkan stok di primary sudah nol sementara read replica masih menunjukkan satu pasang. Saat checkout, cek dan kurangi stok dalam satu langkah di primary. Di beat 07.2, bandingkan harga lama di cache dengan harga baru di database.

#### Pedoman narasi

- Hubungkan angka dan hasil dengan objek yang sedang dibahas. Arahkan perhatian ke layar, ingatkan pilihan sebelumnya, lalu jelaskan arti perubahan yang terlihat. Misalnya, “Lihat ukuran yang Andi pilih tadi. Untuk ukuran empat puluh dua, ternyata stoknya tinggal satu pasang.” Beri waktu untuk melihat angkanya sebelum pindah ke langkah berikutnya. Variasikan cara menunjuk agar narasi terdengar alami.

- Pisahkan definisi umum dari contoh di narasi dan papan. Gunakan “pengguna” saat membahas kebutuhan secara umum. Setelah menyebut Vision Store, perjelas perannya dengan “Andi sebagai pembeli” atau “Sarah sebagai pengelola toko”. Tandai keputusan khusus dengan “di Vision Store” dan angka ilustrasi dengan “di simulasi ini”.
- Buka dengan masalah yang terasa dekat. Peragakan sendiri di satu objek utama. Minta penonton menebak sebelum memperlihatkan hasil.
- Pakai kalimat yang nyaman diucapkan, seperti “Coba perhatiin harga di HP Andi.” Gunakan “udah”, “ngirim” atau “nurunin” saat wajar. Pertahankan istilah umum seperti server, request, response dan database.
- Jelaskan tindakan lebih dulu. Saat istilah dikenalkan, munculkan bubble beserta arti pendek dan ikon, tahan sekitar dua detik lalu pindahkan ke koleksi. Pakai denting koin sekali saat muncul.
- Gunakan istilah teknis Inggris yang lazim di bubble dan rangkuman, misalnya **Capacity** dan **Queue**. Jelaskan artinya dalam bahasa Indonesia sehari-hari.
- Munculkan elemen baru satu per satu saat narator membahasnya. Pertahankan objek yang masih relevan. Animasikan batang dan indikator dari nilai awal ke nilai akhir pada skala yang konsisten. Tampilkan kesimpulan setelah perbandingannya terlihat.
- Sebelum bertanya, tunjukkan dulu apa yang membuat pilihan itu penting. Di EP 09, perlihatkan nomor pesanan yang sudah tersedia sementara pengiriman email masih butuh beberapa detik. Baru ajak penonton memilih kapan nomor pesanan ditampilkan di HP.
- Beri jeda dua sampai tiga detik saat meminta penonton menebak, tetapi batasi tebakan besar menjadi dua atau tiga per episode. Pakai bagian akhir demonstrasi dan rangkuman untuk menjawab kasus pembuka.
- Hindari kata pengisi yang berulang di awal beat, seperti “Nah” atau “Coba perhatiin”. Gunakan sesekali saja agar tetap terdengar alami.
- Tutup dengan kasus konkret yang dibahas berikutnya. Sebutkan bahwa pertanyaan itu akan dibahas di episode berikutnya. Sesuaikan kalimat dengan cara bicara pengajar.
- Potongan singkat punya pembuka dan jawaban sendiri. Hindari istilah yang belum dijelaskan di potongan tersebut.

#### Diksi, tempo, dan animasi khas

Terapkan ketiga keputusan ini pada naskah lengkap dan singkat setiap episode baru. Pertahankan tokoh dan penanda objeknya sampai akhir percobaan. Tunjukkan satu temuan yang mengubah dugaan awal penonton. Di contoh State (Director ID 04, contoh tambahan untuk EP 04), keranjang Andi tetap ada di A saat B menjawab kosong.

1. **Diksi yang langsung dipahami.** Bayangkan penonton hanya mendengar kalimatnya sekali. Sebutkan siapa yang melakukan apa dan apa akibatnya. Ganti kata seperti “itu” atau “yang satu lagi” kalau rujukannya bisa tertukar. Pakai bahasa obrolan yang enak dibaca keras. Pertahankan istilah teknis Inggris yang lazim, lalu hubungkan dengan tindakan yang baru terlihat. Contohnya, “Nomor satu masih nunggu di A. Nomor dua udah beres di B. Coba tebak, nomor tiga ke mana?”
2. **Durasi mengikuti ucapan.** Mulai dari sekitar dua kata per detik sebagai perkiraan. Hitung angka sesuai cara membacanya. Sediakan ruang untuk menyebut istilah baru, mengambil napas, dan melihat hasil animasi. Contoh kalimat Andi dan Alex dari trailer lama di bawah cocok dibaca dalam 8–9 detik. Sesuaikan tiap beat dengan panjang dan intonasi kalimatnya. Kalau ada prediksi, tambahkan jeda hening 2–3 detik ke durasi beat dan catat di `pauses`. Tandai kata pemicu di `marks` dan waktu penyebutan pertama di `terms`. Jika terasa buru-buru, pendekkan kalimat atau tambah waktunya lalu geser timestamp berikutnya, efek dan durasi total.
3. **Satu animasi khas per episode.** Pilih gerakan yang menjawab pertanyaan utama. Catat di bagian produksi naskah apa yang berubah, apa yang tetap, dan hasil yang perlu dilihat. Bedakan dari episode sebelumnya. Pertahankan alas hologram, ikon, palet, bubble dan efek suara bersama. Susun ulang animasi untuk 16:9 dan 9:16. Potongan singkat boleh mengulang animasi yang sama dengan tempo sendiri.

> Loh, kok pesanan Andi sama Alex dua-duanya berhasil? Padahal sepatunya tinggal sepasang. Kok bisa?

#### Kontinuitas visual dan slow motion

Terapkan kedua prinsip ini di versi lengkap dan singkat setiap episode berikutnya.

- **Kontinuitas visual antar-episode dan antar-scene.** Gunakan [peta Vision Store bersama](app/prototype/director/VisionStoreMap.tsx) sebagai acuan posisi saat komponen diperkenalkan. Sembunyikan komponen yang belum dibahas, kecuali saat memberi gambaran tujuan kelas. Pertahankan posisi, bentuk dan identitas aset saat berganti episode, memutar ulang, dan membandingkan solusi. Saat satu beat melanjutkan kejadian sebelumnya, mulai dari keadaan terakhir yang dilihat penonton. Tunjukkan kapan percobaan dimulai lagi.
- **Slow motion.** Saat beberapa kejadian berlangsung hampir bersamaan, perlihatkan dulu hasilnya pada tempo normal. Bekukan bagian yang menimbulkan pertanyaan, putar balik, lalu perlambat langkah penentu. Beri penanda putar balik, gerak lambat atau jeda sesuai fase. Gunakan urutan kejadian dan data yang sama untuk gerak, angka, hasil dan suara. Bedakan waktu ilustrasi dari waktu nyata. Kembalikan tempo setelah penyebabnya terlihat.

Pada contoh stok terakhir (Director ID 05, target EP 07), posisi Andi dan Alex tetap sama meskipun giliran mereka dibalik. Saat diperlambat, penonton bisa membandingkan hasil baca yang diingat tiap server dengan stok terkini di database. Riwayat mencatat kedua penulisan nol meskipun angka stok hanya berubah sekali.

#### Tata letak tetap untuk serial Vision Store

| Komponen | YouTube 16:9, dari kiri ke kanan | Video vertikal 9:16, dari atas ke bawah |
|---|---|---|
| HP | Kiri. Andi di atas, Alex di bawah. | Atas. Andi di kiri, Alex di kanan. |
| Load Balancer | Tengah kiri, satu titik masuk | Di bawah HP, sebelum percabangan server |
| Server | Tengah kanan. A di atas, B di bawah. | Di bawah Load Balancer. A di kiri, B di kanan. |
| Database | Kanan, satu silinder bersama | Bawah, satu silinder bersama |

- Saat hanya Andi yang muncul, pusatkan HP di area client. Komponen lain tetap di tempatnya. Saat menambah komponen baru, pertahankan urutan dan bentuk komponen yang sudah dikenal.
- Tampilkan komponen yang sudah dipelajari. Redupkan bagian yang tidak terlibat. Misalnya, saat keranjang masih di memori server, database tetap terlihat redup tanpa aliran data keranjang ke sana.
- Animasikan request dari HP lewat Load Balancer ke server yang dipilih. Kembalikan response lewat jalur yang sama. Server mengakses database secara langsung. Posisi HP dan server tidak menentukan tujuan request.
- Gunakan zoom atau X-Ray untuk mengulas detail, lalu kembali ke peta yang sama. Saat menyebut objek di narasi, pakai namanya agar arahan berlaku di kedua rasio. Pertahankan posisi objek yang sama pada penutup satu episode dan pembuka episode berikutnya.

#### Contoh animasi khas dari aset yang tersedia

| ID Director | Animasi khas | Yang perlu terbaca saat gambar dijeda |
|---|---|---|
| sd-01 · Dua harga | [Garis waktu](app/prototype/director/PriceTimeline.tsx) menempatkan harga dari kedua HP pada waktu masing-masing response. | Andi menerima $100 pukul 09.00, promo mulai pukul 12.00, Alex menerima $50 pukul 12.05. Harga Andi baru berubah setelah refresh. |
| sd-02 · Pindah server | [Garis waktu TTL](app/prototype/director/MigrationLab.tsx) membedakan waktu penyimpanan, pergantian alamat dan kedaluwarsa. Saat alamat tujuan diganti, jawaban yang tersimpan di resolver Andi masih sama. | Dari 10.20 sampai 11.00, resolver Andi masih bisa mengembalikan alamat lama selama 40 menit. Resolver Alex meminta alamat baru. |
| 02 · Kapasitas | Enam pesanan keluar dari antrean satu per satu, lalu berpasangan. | Waktu tunggu Andi dan waktu prosesnya. |
| 03 · Load Balancer | Enam nomor bercabang ke A atau B. Nomor yang sudah dapat katalog mendapat centang. Putar ulang dengan aturan berbeda. | Saat nomor enam selesai, siapa yang masih nunggu di setiap percobaan? |
| 04 · State | Buka isi memori A dan B berdampingan, lalu pindahkan keranjang yang sama ke penyimpanan bersama. | Di mana keranjang Andi disimpan dan server mana yang bisa membacanya? |
| 05 · Stok terakhir | Bekukan dua konfirmasi, putar balik lalu perlambat pembacaan stok. Satukan cek dan kurangi dalam satu operasi. | Kapan kedua server membaca satu? Kenapa setelah perbaikan hanya satu pesanan yang berhasil? |
| 06 · Pesanan dobel | Ikuti tiket K7 saat konfirmasi hilang. Cap tiket kedua dengan nomor pesanan yang sudah tersimpan. Ulangi dengan K8 untuk pesanan baru. | Berapa ketukan, berapa request, dan berapa pesanan yang benar-benar tercatat? |
| 07 · Frontend | Tulis dua nomor di papan. Beri giliran kelas membandingkannya sebelum tanda sama atau beda muncul. Bandingkan dua HP saat menerima balasan lama. | Kenapa dua jawaban yang benar bisa menghasilkan tampilan yang salah? Siapa yang memutuskan isi layar? |

### 3.2 Rekaman

**YouTube 16:9.** Pilih scene **System Vision · Hybrid** di OBS. Pakai sumber mikrofon, Browser Source layar penuh, lalu kamera di lapisan paling atas. Untuk beat kamera penuh, siapkan scene kedua **System Vision · Camera** dengan mikrofon yang sama. Periksa posisi di pratinjau OBS sebelum merekam. Director menyediakan seluruh kanvas untuk visual dan spidol. Browser Source mengirim hologram, spidol, dan efek suara. OBS menambahkan gambar kamera.

| Kanvas | Ukuran kamera | Posisi kiri atas (X, Y) | Jarak kanan dan bawah |
|---|---|---|---|
| 1920 × 1080 | 384 × 216 | 1512, 840 | 24 px |
| 1280 × 720 | 256 × 144 | 1008, 560 | 16 px |

Pertahankan lebar kamera 20% dari kanvas dan rasio 16:9. Pusatkan diagram dan caption terhadap kanvas penuh. Kamera OBS boleh menutupi sebagian visual atau label di kanan bawah. Narasi menjelaskan informasi yang mungkin tertutup.

**Teleprompter.** Buka Director di layar yang ada kameranya. Maksimalkan jendela, lalu tekan `T` atau klik **Teleprompter**. Seluruh narasi beat aktif tampil di tengah atas, tepat di bawah lensa, sama seperti di sidebar. Hanya sorotan frasa yang mengikuti tempo. Teks tetap di tempat sampai beat berganti. Gunakan **A−** dan **A+** untuk mengatur ukuran. Klik frasa untuk mengulang dari sana. Saat latihan, pindah beat lewat panah atau timeline dan ulangi beat dengan R. Setiap pilihan manual menunggu di 00:00 sampai kamu klik **Mulai** atau tekan **Spasi**. Tekan `T` lagi atau Esc untuk menutup. Teleprompter hanya tampil di Director. Rekam lewat Browser Source atau layar OBS terpisah agar teks tetap di luar rekaman.

**Video vertikal 9:16.** Shorts, Reels dan TikTok masih memakai komposisi vertikal sebelumnya. Siapkan scene vertikal terpisah di OBS. Ikuti label di Director untuk memilih kamera penuh, kamera di bawah papan, atau simulasi penuh.

#### Recording Mode

Narasi lengkap tetap terlihat di bawah lensa. Kuning mengingatkan pengajar untuk menatap kamera, biru mengarahkan perhatian ke papan, dan oranye menandai waktu berpikir penonton. Tulis arahan singkat di `Program.directions` berdasarkan ID visual. Versi singkat memakai arahan visual yang sama. Durasi jeda penonton mengikuti `Cut.pauses` pada masing-masing versi. Semua arahan hanya tampil di Director.

1. Siapkan Browser Source atau popup sesuai petunjuk di bawah. Pilih episode, versi, tempo, rasio dan beat awal sebelum masuk **Recording Mode**. Teleprompter menunggu di detik nol pada beat terpilih.
2. Di OBS aktifkan **Tools → WebSocket Server Settings → Enable WebSocket server** dengan autentikasi. Di **Settings → Output → Advanced → Recording**, pilih encoder rekaman tersendiri agar OBS bisa menjeda rekaman. Di Mac dengan Apple VT H264 Hardware Encoder dan profil Advanced Standard, `npm run obs:setup` bisa melakukan pengaturan ini sekali saat OBS tertutup. File asli dicadangkan di sebelahnya dengan akhiran `.before-director`.
3. Buka **Show Connect Info**. Isi port (biasanya 4455) dan password di Director, lalu klik **Hubungkan OBS**. Koneksi kendali langsung menuju 127.0.0.1. Password tidak disimpan di aplikasi atau dikirim ke relay visual port 3217.
4. Baca naskah dan arahkan fokus ke Director. Tekan **Spasi** untuk mulai. Tunggu indikator merah **OBS merekam** sebelum bicara. Animasi berhenti di akhir beat dan mikrofon tetap direkam. Biarkan jeda oranye ikut terekam.
5. Satu blok narasi adalah satu **beat**. Satu take hanya merekam satu beat. Setelah bicara, tekan **Spasi** lagi atau **Stop Recording** untuk menyimpan file. Director tetap di beat itu agar hasilnya bisa ditinjau.
6. Gunakan **Preview** untuk meninjau take. **Retake Beat** atau **R** menyimpan take yang sedang berjalan dan kembali ke detik nol pada beat yang sama. Tekan Spasi untuk merekam ulang. Klik **Setujui & Lanjut** untuk memilih take dan menyiapkan beat berikutnya dalam keadaan jeda. Mengulang `01.3` mempertahankan rekaman `01.1` dan `01.2`. Take lama tetap tersimpan sampai kamu memilih penggantinya untuk ekspor, dan file aslinya tetap ada setelah itu.
7. **Export Sementara** membuat MP4 untuk review dari awal naskah sampai beat terakhir yang direkam berurutan. Untuk tiap beat, Director memilih take yang sudah disetujui atau take terbaru jika belum disetujui. File review, persetujuan dan ekspor final disimpan terpisah. Klik **Preview sementara** untuk menontonnya. Setelah membuka kembali episode, versi dan rasio yang sama, pilih **Lanjut dari** untuk menyiapkan beat pertama yang belum direkam. Contohnya, setelah menyimpan `03.1` di EP 00, lanjutkan dari `04.1` dengan menekan Spasi saat siap.
8. **Export Episode** aktif setelah semua beat disetujui. FFmpeg menggabungkan satu take terpilih per beat sesuai urutan naskah tanpa mengodekan ulang. Gunakan pengaturan H.264, AAC, resolusi, frame rate dan susunan track audio yang sama sepanjang episode. Matikan pemisahan file otomatis OBS. Periksa hasil lewat **Preview episode**.
9. Layanan lokal di port 3218 berjalan bersama `npm run dev` atau `npm run obs`. OBS menyimpan file asli di `~/Movies`. Untuk folder lain, jalankan `OBS_RECORD_DIR="/path/ke/folder" npm run dev` sesuai Recording Path OBS. Director menyimpan salinan MP4, daftar take dan hasil ekspor di `recordings/<episode>-<full|short>-<wide|tall>-beats/`. Rekaman per scene dari versi sebelumnya tetap di folder tanpa akhiran `-beats` dan tidak ikut ekspor. Jika penyimpanan gagal, periksa folder dan izin akses lalu pilih **Coba simpan lagi**.
10. Koneksi OBS tetap aktif saat keluar dan masuk Recording Mode di halaman yang sama. **Disconnect OBS** memutus kontrol rekaman, sedangkan **Putus layar** menghentikan pengiriman visual. Muat ulang halaman, pindah episode, atau putusnya koneksi mengharuskan pengajar menghubungkan ulang dengan password. Periksa status langsung di OBS jika koneksi terputus karena rekaman bisa tetap berjalan.

**Spidol di Director.** Di semua beat 16:9, klik pratinjau untuk memberi titik, tarik lurus untuk garis, atau tarik diagonal untuk melingkari. Tanda masuk ke layar OBS setelah dilepas. Delapan tanda terakhir terlihat selama beat aktif. Pakai **Hapus tanda** untuk membersihkan coretan manual. Jeda mempertahankan tanda. Pindah beat, ulangi beat, mengubah rasio atau memilih frasa membersihkannya. Anotasi bawaan mengikuti waktu narasi secara terpisah.

Untuk rekaman satu monitor, gunakan **Browser Source** agar OBS merender animasi sendiri saat Director menutupi jendela lain.

1. Jalankan `npm run dev`. Perintah ini juga menyalakan relay gambar di 127.0.0.1 port 3217. Untuk pratinjau hasil ekspor statis, jalankan `npm run obs` di terminal kedua.
2. Di Director klik **Salin URL OBS**. **Menunggu Browser Source** berarti relay siap dan belum ada pembaca untuk URL ini. **Layar terhubung** berarti ada pembaca, termasuk jika URL dibuka di browser biasa. Periksa hasilnya di pratinjau OBS.
3. Di OBS Studio buat sumber **Browser**, matikan **Local file**, tempel URL tadi dan pilih 1920 × 1080 atau 1080 × 1920 sesuai rasio. Biarkan sumber aktif di scene rekaman. Tidak perlu membuka popup atau merekam Window Capture sekaligus.
4. Centang **Control audio via OBS** di Properties sumber Browser. Pastikan kanal Browser di Audio Mixer aktif dan masuk ke track rekaman. Mikrofon tetap kanal terpisah. Jika audio diblokir, buka **Interact** dan klik sekali di panggung.
5. Setelah **Salin URL OBS**, **Suara OBS** (S) mengatur efek di Browser Source. **Suara lokal** (L) mengatur monitor Director secara terpisah dan awalnya mati. Saat monitor lokal aktif, gunakan headphone dan jangan rekam audio desktop yang sama. Setelah **Putus**, S kembali mengatur suara lokal.
6. URL mengikuti episode dalam tab presenter yang sama. Jika pindah ke tab presenter baru, salin ulang URL. Setelah relay dimulai ulang, Browser Source mencoba tersambung kembali dan Director mengirim ulang posisi terakhir, termasuk saat dijeda. Setelah selesai, klik **Putus layar**. Ctrl+C menghentikan server dev dan relay yang dijalankannya.

Alternatif dua monitor memakai **Buka layar OBS** dan Window Capture. Jaga popup tetap terlihat karena browser bisa menghentikan penggambaran jendela yang tertutup. Ganti episode akan menutup popup lama. Ambil audio dari presenter sekali agar suara tidak rangkap. Musik latar ditunda.

Gunakan 16:9 untuk YouTube dan susun ulang objek untuk 9:16. Bedakan pilihan rasio dari pilihan naskah singkat. Hindari menaruh kesimpulan di tepi kanan atau bawah yang tertutup kontrol platform.

Sorotan narasi mengikuti waktu naskah. Sesuaikan tempo, klik frasa untuk mengulang, atau gunakan mode manual. Perpindahan beat memakai transisi pendek. Deteksi mikrofon tidak digunakan. Kreator mengevaluasi hasil rekaman sendiri. Jangan membuat video uji otomatis.

### 3.3 Efek suara digital

Gunakan suara untuk mengarahkan perhatian ke perubahan di layar. Jaga volume di bawah narasi. Saat penonton diberi waktu menebak, sisakan jeda tanpa efek tambahan.

| Momen di layar | Efek dan waktu pemutaran |
|---|---|
| Teks, angka, atau rumus baru muncul | `typing` untuk satu rentetan ketikan digital per kelompok teks. Hindari pengulangan saat teks tetap terlihat. |
| Aset hologram muncul | `asset` saat aset mulai terbentuk. Gunakan `slot` untuk kartu kecil yang muncul berurutan. |
| Pesan bergerak | `send` untuk request, `reply` untuk response, atau `packet` untuk lintasan pendek. |
| Paket tiba di server | `hit` saat satu paket tiba. Gunakan `pair` sekali saat dua paket tiba bersamaan. |
| Database memproses data | `read` saat membaca dan `write` saat penyimpanan berhasil. |
| Bar atau indikator memanjang | `meter` mulai bersamaan dengan bar. Samakan durasi keduanya agar ketukan melambat dan berhenti tepat saat bar penuh. |
| Istilah baru muncul | `coin` saat bubble muncul dan `tap` saat masuk koleksi. Keduanya otomatis dari `terms`, jadi tidak perlu dijadwalkan lagi. |
| Hasil atau peringatan | `received` untuk konfirmasi akhir, `pressure` saat beban mulai mengkhawatirkan. |

Atur efek per shot di `Program.sounds`. Waktu dihitung dalam detik sejak awal shot. Ambil waktu dari parameter animasi yang sama. Contoh `[2.6, 'meter', 2.1]` berarti bar mulai tumbuh pada detik 2,6 selama 2,1 detik. Jika versi singkat punya tempo adegan berbeda, isi `shortSounds` dengan seluruh efek pengganti untuk shot tersebut.

Gunakan [Director ID 02](app/prototype/director/capacity.ts) sebagai acuan untuk paket tunggal (03.2), paket berpasangan (04.3), perbandingan bar (04.4), dan grafik bertahap (05.1). [digital.ts](app/prototype/director/digital.ts) membentuk karakter bunyi dan [soundtrack.ts](app/prototype/director/soundtrack.ts) menyinkronkannya dengan pemutaran.

## 4. Produksi episode baru

Kode utama ada di [app/prototype/director](app/prototype/director/). Pisahkan simulasi, naskah dan penggambaran objek supaya materi algoritma atau AI tidak perlu memakai diagram server.

1. Ambil episode berikutnya dari [silabus kelas](docs/kurikulum.md). Catat nama kelas, babak, nomor EP, dan ID aset yang ingin dipakai ulang. Tentukan apa yang bisa dijelaskan penonton setelah menonton. Pilih animasi khas dan tambahkan ke tabel [contoh animasi](#contoh-animasi-khas-dari-aset-yang-tersedia).
2. Tulis Markdown di [docs/episodes](docs/episodes). Ikuti format [naskah pilot Frontend Engineering](docs/episodes/07-hasil-pencarian.md) dan [versi singkat](docs/episodes/07-sepatu-futsal.md). Satu beat berisi ID, waktu mulai, durasi, fokus pengajaran, arahan operator dan satu kutipan yang dibaca. Cantumkan `[Instructor]`, `[Hybrid]` atau `[Visual]` setelah durasi. Di versi singkat, tulis referensi shot dulu, misalnya `[03.1] [Visual]`. Label ini memilih judul dan tatapan, papan, atau simulasi. Pada 16:9, kamera kecil tampil di ketiganya. `[Instructor]` setelah cold open, saat kartu keputusan, dan di penutup boleh memakai scene kamera penuh. Naskah lama tanpa label memakai simulasi. ID scene dua digit, nomor beat berurutan.
3. Buat konfigurasi bertipe `Program` seperti [capacity.ts](app/prototype/director/capacity.ts). Daftarkan durasi dan jumlah beat, waktu kata kunci, jeda, istilah serta suara. Setiap episode wajib punya versi lengkap dan singkat. Versi singkat merujuk shot naskah utama. Header selalu menampilkan durasi total versi aktif dan kedua pilihan beserta durasinya.
4. Buat komponen visual jika kasus memerlukan tampilan baru. Gunakan aset bersama, koleksi istilah dan jam SVG. Turunkan angka dari parameter yang sama dengan animasi. Jadwalkan bunyi sesuai [standar efek suara](#33-efek-suara-digital). Jangan mengubah perilaku lesson lama.
5. Saat implementasi, pastikan ID belum dipakai materi lain. Daftarkan ID di `catalog.ts` dan komponen di `stages.ts`. Pertahankan akses ke materi lama di `/prototype/director/ID/` dan alias `/prototype/director/` untuk Director ID 01.
6. Baca ulang angka, arah panah, istilah dan pengucapan. Periksa keterbacaan di HP saat kreator merekam. Setelah tayang, simpan tautan video, ringkasan kompetensi, dan catatan yang perlu diperbaiki.

`episode.ts` mengurai naskah dan menghitung waktu. `load.tsx` membaca naskah di server saat build. `Director.tsx` menangani presenter dan sinkronisasi OBS. `Film.tsx` mengatur jam SVG dan transisi. `narration.ts`, `soundtrack.ts` dan `Takeaways.tsx` menangani sorotan, suara dan bubble bersama.

## 5. Urutan produksi terdekat

1. **System Design EP 00 · What is System Design?** [Naskah lengkap](docs/episodes/system-design/00-what-is-system-design.md) mengikuti perjalanan Vision Store dari satu server hingga jutaan pengguna. Tampilkan peta lengkap sebentar, bangun ulang satu per satu, lalu telusuri jalur yang sama saat penutup. [Versi singkat](docs/episodes/system-design/00-peta-kelas.md) memperlihatkan pembagian beban saat promo. Simpan [eksperimen email](docs/episodes/system-design/arsip/00-orientasi-email.md) dan [visualnya](app/prototype/director/EmailOrientationStage.tsx) untuk EP 09.
2. **EP 01–03 · Toko baru buka.** Tinjau [EP 01](docs/episodes/system-design/01-client-server-request-response.md) dengan fokus pada request dan response saat membuka katalog. Di [EP 02](docs/episodes/system-design/02-how-the-internet-works.md), utamakan DNS. Sebelum rekaman, sesuaikan beat 07.2 dan catatan produksi EP 02 yang masih mengarah ke API. EP 03 membahas pesanan yang hilang setelah server di-restart. Simpan [materi API](docs/episodes/system-design/03-api-communication.md) sebagai referensi terpisah.
3. **EP 04–16 · Babak 2 sampai 5.** Ikuti satu kejadian per episode di [silabus](docs/kurikulum.md). Simpan peta arsitektur di akhir tiap babak untuk menjaga kontinuitas. [Silabus lama](docs/kurikulum-51-episode.md) tetap tersedia sebagai bahan tambahan.

### Pemetaan materi lama

Ini rencana pemakaian ulang. Aplikasi, nama berkas naskah, dan URL OBS masih mengikuti ID Director lama. Perbarui pembuka, rujukan episode, dan teaser saat mengadaptasi setiap naskah. Sebelum publikasi Frontend, sesuaikan pula penutup pilot yang masih mengarah ke kasus harga lama.

| Sumber di Director | Tujuan kurikulum | Bagian yang dipakai ulang |
|---|---|---|
| [00 · Trailer](docs/episodes/00-kenapa-system-design.md) | System Design EP 00 dan 07 | EP 00 memperlihatkan stok yang terlambat diperbarui di replica. Gunakan konflik stok terakhir di EP 07. |
| [01 · Satu klik](docs/episodes/01-kamu-klik-website.md) | System Design EP 01 | Perjalanan satu request dan response. Simpan contoh harga untuk perbandingan di EP 05. |
| [02 · Kapasitas](docs/episodes/02-satu-server.md) | System Design EP 04 | Ukur antrean dan waktu proses, perkirakan kapasitas, lalu uji scaling. |
| [03 · Load Balancer](docs/episodes/03-load-balancer.md) | System Design EP 04 | Pembagian beban dan health check. |
| [04 · State](docs/episodes/04-state.md) | Tambahan EP 04 | Keranjang di memori lokal dan penyimpanan bersama. |
| [05 · Stok](docs/episodes/05-stok-terakhir.md) | System Design EP 07 | Dua pembeli bersamaan dan pengurangan stok secara atomik. |
| [06 · Pesanan dobel](docs/episodes/06-pesanan-dobel.md) | System Design EP 08 dan 10 | Gunakan idempotency di EP 08 serta timeout dan retry di EP 10. |
| [07 · Live Search](docs/episodes/07-hasil-pencarian.md) | **Frontend Engineering** | Pilot pengajaran interaktif. Nomor dalam kelas Frontend belum ditentukan. |
| Ide lama tentang cache, tanpa ID Director | System Design EP 05 | Pisahkan manfaat salinan data dari cara memperbaruinya saat promo. |

### Inventaris simulasi dan naskah berdasarkan ID Director

- **sd-00 · Orientasi System Design.** Buka [Director](http://localhost:3000/prototype/director/sd-00/). Saat pembuka 01.1, wajah penuh bisa dipilih manual di OBS. Kembali ke Hybrid untuk 01.2. [Peta](app/prototype/director/StoreMap.tsx) berkembang dari HP dan server di 02.1 hingga pembayaran di 10.1. [Simulasi khusus](app/prototype/director/StoreDetails.tsx) memperbesar selisih stok, harga cache, timeout, verifikasi webhook dan empat konsep pertumbuhan. Telusuri peta di 12.1, tampilkan lima babak di 12.2 dan buka katalog untuk EP 01 di 12.3. [Panggung](app/prototype/director/OrientationStage.tsx) memakai [waktu narasi dan efek](app/prototype/director/orientation.ts) bersama untuk 16:9 dan 9:16. Kumpulan istilah di pojok layar dimulai ulang setiap scene.

- **sd-01 · Client, Server, Request & Response.** [Director](http://localhost:3000/prototype/director/sd-01/) mengikuti [naskah](docs/episodes/system-design/01-client-server-request-response.md) dan [waktu animasi](app/prototype/director/products.ts). Jeda tiga detik ada di 03.3, 05.3 dan 07.2. Gunakan 05.4 untuk membandingkan waktu response dan 07.4 untuk memperlihatkan kartu keputusan. Rekam terminal dan DevTools secara terpisah sesuai panduan 06.1–06.3, lalu kembali ke pengajar di 06.4. Perpindahan kamera di OBS tetap manual. [Shorts](docs/episodes/system-design/01-dua-harga.md) memakai 01.1, 05.3, 05.4 dan 05.5 dengan tempo sendiri.

- **sd-02 · How the Internet Works.** [Director](http://localhost:3000/prototype/director/sd-02/) mengikuti [naskah](docs/episodes/system-design/02-how-the-internet-works.md) dan [waktu animasi](app/prototype/director/internet.ts). Ikuti DNS, TCP, TLS dan HTTP di scene 02–03. Bandingkan dua resolver di scene 04. Beri jeda tiga detik di 03.5, 04.3 dan 06.1. Rekam terminal dan DevTools terpisah di 05.1–05.4. Tunjukkan batas waktu menurunkan TTL di 06.2 dan kartu keputusan di 06.3. [Shorts](docs/episodes/system-design/02-ttl.md) memakai 01.1, 04.3, 04.4 dan 04.7.

- **00 · Trailer channel.** [Lengkap 02:00](http://localhost:3000/prototype/director/00/) dan [singkat 00:45](http://localhost:3000/prototype/director/00/?cut=short). Buka dengan konflik stok terakhir, ajak penonton menyusun peta Vision Store, lalu tunjukkan hasil perubahan aturan stok. Tutup dengan tombol View Catalog. Lihat [naskah](docs/episodes/00-kenapa-system-design.md).
- **Progres serial.** Gunakan [Architecture](app/prototype/director/Architecture.tsx) sebagai peta bersama. Level 0 menampilkan satu jalur pesanan. Level 1–5 memperkenalkan penambahan server, load balancer, cache, antrean notifikasi, dan pengalihan saat server gagal. Gunakan mode overview untuk menunjukkan komponen yang sudah dipelajari. Level menunjukkan urutan konsep di trailer, terpisah dari nomor episode.

- **01 · Satu klik.** Gunakan naskah lengkap sebagai bahan adaptasi. Pilih bagian yang paling jelas memperlihatkan dua harga untuk potongan vertikal.
- **02 · Satu server cukup nggak?** Tinjau tempo dan contoh enam pesanan di [Director](http://localhost:3000/prototype/director/02/). Periksa apakah penonton bisa membedakan waktu tunggu dan proses. Simulasi memakai satu slot per server dan mengabaikan batas database.
- **03 · Udah punya dua server, kok masih lemot?** [Lengkap 03:46](http://localhost:3000/prototype/director/03/) dan [singkat 00:48](http://localhost:3000/prototype/director/03/?cut=short). Bandingkan Round Robin dan Least Connections saat A butuh 6 detik dan B butuh 0,5 detik. Pada detik 5,5 ada tiga orang yang masih menunggu di percobaan pertama dan satu di percobaan kedua. Ini hasil simulasi satu koneksi per orang. Perlihatkan Health Check saat A berhenti menjawab. Lihat [simulasi](app/prototype/director/balancer.ts) dan [animasi](app/prototype/director/BalancerStage.tsx).
- **04 · Kok keranjang Andi hilang pas refresh?** [Lengkap 03:22](http://localhost:3000/prototype/director/04/) dan [singkat 00:51](http://localhost:3000/prototype/director/04/?cut=short). X-Ray memperlihatkan Local State dan Shared State pada keranjang nomor 7. Rute A → B → A tetap sama. Bedakan keranjang kosong dan data yang gagal dimuat. Lihat [naskah](docs/episodes/04-state.md) dan [potongan vertikal](docs/episodes/04-keranjang.md).
- **05 · Sepasang sepatu, kok dua orang berhasil pesan?** [Lengkap 03:28](http://localhost:3000/prototype/director/05/) dan [singkat 00:53](http://localhost:3000/prototype/director/05/?cut=short). Ulangi konflik Andi dan Alex dari trailer. Tunjukkan Race Condition, lalu gunakan Atomic Operation untuk mengurangi stok hanya jika tersedia. Lihat [naskah](docs/episodes/05-stok-terakhir.md), [versi singkat](docs/episodes/05-dua-konfirmasi.md), [simulasi](app/prototype/director/stock.ts) dan [visual](app/prototype/director/StockStage.tsx).
- **06 · Tombolnya kepencet dua kali, pesanannya dobel?** [Lengkap 03:38](http://localhost:3000/prototype/director/06/) dan [singkat 00:52](http://localhost:3000/prototype/director/06/?cut=short). Bedakan ketukan, pengiriman ulang dan pesanan yang tercatat. Bahas Retry, Idempotency Key dan Idempotency. A dan B membaca hasil dari database yang sama. Lihat [naskah](docs/episodes/06-pesanan-dobel.md), [versi singkat](docs/episodes/06-satu-ketukan.md), [simulasi](app/prototype/director/retry.ts) dan [visual](app/prototype/director/RetryStage.tsx).
- **07 · Cari sepatu lari, kok muncul sepatu futsal?** [Lengkap 05:00](http://localhost:3000/prototype/director/07/) dan [singkat 01:00](http://localhost:3000/prototype/director/07/?cut=short). Fokus pada Race Condition di frontend saat live search. Kedua server menjawab dengan benar. Pada contoh stok di Director ID 05 dua server mengubah stok yang sama. Di sini dua balasan mengubah satu layar. Tunjukkan Request ID sebagai salah satu solusi. Simpan nomor di aplikasi HP dan perlihatkan proses memilih hasil di sana. Balik urutan balasan dan bandingkan dua HP. Bahas batas debounce lalu ajak penonton memutuskan apakah hasil lama boleh muncul setelah kolom dikosongkan. Lihat [naskah](docs/episodes/07-hasil-pencarian.md), [versi singkat](docs/episodes/07-sepatu-futsal.md), [simulasi](app/prototype/director/search.ts) dan [visual](app/prototype/director/SearchStage.tsx).
- **Ide untuk EP 05 · Harga lama setelah refresh.** Lanjutkan dari HP Andi yang masih menampilkan $100 meski Sarah sudah memasang harga $50. Bandingkan salinan lama di layar pada System Design EP 01 dengan salinan di cache server. Ulangi setelah entri cache lama dihapus.
- **Setelah publikasi.** Lihat retensi awal dan bagian yang sering diulang. Gunakan pertanyaan pemula sebagai masukan untuk materi berikutnya. Pilih tautan terbaik sesuai posisi pekerjaan yang dituju.
