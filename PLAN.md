# Scale Lab — Studio produksi tutorial teknologi

## 1. Visi dan prioritas

**Channel YouTube adalah portofolio.** Saat melamar kerja, cantumkan tautan ke episode atau playlist yang relevan. Tunjukkan cara memahami masalah, membuat prediksi, membandingkan solusi dan menjelaskan batas keputusan. Angka simulasi selalu diberi konteks.

Project ini alat produksi pribadi. Kreator belajar ulang sambil mengajar, mengendalikan visual lewat kode dan merekam panggung bersih dengan OBS. Satu materi utama bisa menghasilkan potongan mandiri untuk Shorts, Reels dan TikTok. Website publik Watch, Learn, Experiment ditunda. Materi dan rute lama tetap dipertahankan.

### 1.1 The Detective + The Builder

**The Detective** mengajak penonton menyelidiki gejala yang mereka kenal.
**The Builder** memperlihatkan cara mengubah sistem, mengulang kejadian, dan menilai konsekuensinya.

Contoh pembuka untuk kasus keranjang belanja:

> Tadi Andi memasukkan sepasang sepatu. Sekarang keranjangnya kosong.
> Begitu halaman dimuat ulang, sepatunya muncul lagi. Siapa yang mengembalikannya?

Ikuti satu keranjang dengan ID yang sama. Saat Andi menambahkan barang, server A menyimpannya di
memori lokal. Saat membuka keranjang, server B menjawab “kosong”. A masih menyimpan barang tadi.
Kedua server berhasil menjawab. Minta penonton menebak hasil jika permintaan berikutnya kembali ke A.
Pindahkan keranjang ke penyimpanan bersama, lalu ulangi urutan A → B → A. Bahas konsekuensi jika
penyimpanan bersama sulit diakses.

Kalimat penghubung yang bisa dipakai lintas episode:

> Sekarang kita ulangi. Tapi kali ini, kita ubah satu hal saja.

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
| P2 · Episode 01 | Siap direkam menurut kreator | [Lengkap 06:10](http://localhost:3000/prototype/director/) dan [versi 00:41](http://localhost:3000/prototype/director/?cut=short). |
| P3 · Arsitektur produksi | Implementasi awal | Katalog dan pemutar bersama. Tampilan khusus per episode. |
| P4 · Kurikulum | Draf | [Delapan episode pembuka dan sepuluh jalur materi](docs/kurikulum.md). |
| P5 · Produksi rutin | Draf di Director | [Episode 02](http://localhost:3000/prototype/director/02/) sampai [Episode 07](http://localhost:3000/prototype/director/07/) tersedia dalam versi lengkap dan singkat. Berikutnya, harga lama di cache server. |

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
aksi, misalnya “Save”, “Cari artikel”, atau “Kirim hasil”. Pastikan arah tetap dipahami saat video dijeda.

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

- Buka dengan masalah yang terasa dekat. Ikuti satu tokoh dan satu objek. Minta penonton menebak sebelum memperlihatkan hasil.
- Pakai kalimat yang nyaman diucapkan, seperti “Coba perhatiin harga di HP Andi.” Gunakan “udah”, “ngirim” atau “nurunin” saat wajar. Pertahankan istilah umum seperti server, request, response dan database.
- Jelaskan tindakan lebih dulu. Saat istilah dikenalkan, munculkan bubble beserta arti pendek dan ikon, tahan sekitar dua detik lalu pindahkan ke koleksi. Pakai denting koin sekali saat muncul.
- Gunakan istilah teknis Inggris yang lazim di bubble dan rangkuman, misalnya **Capacity** dan **Queue**. Jelaskan artinya dalam bahasa Indonesia sehari-hari.
- Munculkan elemen baru satu per satu saat narator membahasnya. Pertahankan objek yang masih relevan. Animasikan batang dan indikator dari nilai awal ke nilai akhir pada skala yang konsisten. Tampilkan kesimpulan setelah perbandingannya terlihat.
- Beri jeda dua sampai tiga detik setelah pertanyaan. Alokasikan sekitar 20–30 detik untuk merangkai kembali istilah dan menjawab kasus pembuka.
- Tutup dengan kasus konkret yang dibahas berikutnya. Beri jeda lalu ucapkan “Nah, itu yang akan kita bahas di episode berikutnya.”
- Potongan singkat punya pembuka dan jawaban sendiri. Hindari istilah yang belum dijelaskan di potongan tersebut.

#### Acuan wajib mulai Episode 03

Terapkan ketiga keputusan ini pada naskah lengkap dan singkat setiap episode baru. Pertahankan tokoh dan penanda objeknya sampai akhir percobaan. Tunjukkan satu temuan yang mengubah dugaan awal penonton. Di Episode 04, keranjang Andi tetap ada di A saat B menjawab kosong.

1. **Diksi yang langsung dipahami.** Bayangkan penonton hanya mendengar kalimatnya sekali. Sebutkan siapa yang melakukan apa dan apa akibatnya. Ganti kata seperti “itu” atau “yang satu lagi” kalau rujukannya bisa tertukar. Pakai bahasa obrolan yang enak dibaca keras. Pertahankan istilah teknis Inggris yang lazim, lalu hubungkan dengan tindakan yang baru terlihat. Contohnya, “Nomor satu masih nunggu di A. Nomor dua udah beres di B. Coba tebak, nomor tiga ke mana?”
2. **Durasi mengikuti ucapan.** Mulai dari sekitar dua kata per detik sebagai perkiraan. Hitung angka sesuai cara membacanya. Sediakan ruang untuk menyebut istilah baru, mengambil napas, dan melihat hasil animasi. Contoh kalimat Andi dan Alex dari Episode 00 di bawah cocok dibaca dalam 8–9 detik. Sesuaikan tiap beat dengan panjang dan intonasi kalimatnya. Kalau ada prediksi, tambahkan jeda hening 2–3 detik ke durasi beat dan catat di `pauses`. Tandai kata pemicu di `marks` dan waktu penyebutan pertama di `terms`. Jika terasa buru-buru, pendekkan kalimat atau tambah waktunya lalu geser timestamp berikutnya, efek dan durasi total.
3. **Satu animasi khas per episode.** Pilih gerakan yang menjawab pertanyaan utama. Catat di bagian produksi naskah apa yang berubah, apa yang tetap, dan hasil yang perlu dilihat. Bedakan dari episode sebelumnya. Pertahankan alas hologram, ikon, palet, bubble dan efek suara bersama. Susun ulang animasi untuk 16:9 dan 9:16. Potongan singkat boleh mengulang animasi yang sama dengan tempo sendiri.

> Loh, kok pesanan Andi sama Alex dua-duanya berhasil? Padahal sepatunya tinggal sepasang. Kok bisa?

#### Acuan tambahan mulai Episode 05

Terapkan kedua prinsip ini di versi lengkap dan singkat setiap episode berikutnya.

- **Kontinuitas visual antar-episode dan antar-scene.** Gunakan [peta Vision Store bersama](app/prototype/director/VisionStoreMap.tsx) untuk diagram sistem sejak Episode 04. Pertahankan posisi, bentuk dan identitas aset saat berganti episode, memutar ulang, dan membandingkan solusi. Saat satu beat melanjutkan kejadian sebelumnya, mulai dari keadaan terakhir yang dilihat penonton. Tunjukkan kapan percobaan dimulai lagi.
- **Slow motion.** Saat beberapa kejadian berlangsung hampir bersamaan, perlihatkan dulu hasilnya pada tempo normal. Bekukan bagian yang menimbulkan pertanyaan, putar balik, lalu perlambat langkah penentu. Beri penanda putar balik, gerak lambat atau jeda sesuai fase. Gunakan urutan kejadian dan data yang sama untuk gerak, angka, hasil dan suara. Bedakan waktu ilustrasi dari waktu nyata. Kembalikan tempo setelah penyebabnya terlihat.

Di Episode 05, posisi Andi dan Alex tetap sama meskipun giliran mereka dibalik. Saat diperlambat, penonton bisa membandingkan hasil baca yang diingat tiap server dengan stok terkini di database. Riwayat mencatat kedua penulisan nol meskipun angka stok hanya berubah sekali.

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
- Gunakan zoom atau X-Ray untuk mengulas detail, lalu kembali ke peta yang sama. Saat menyebut objek di narasi, pakai namanya agar arahan berlaku di kedua rasio. Penutup Episode 04 dan pembuka Episode 05 memakai diagram yang sama.

#### Contoh animasi khas per episode

| Episode | Animasi khas | Yang perlu terbaca saat gambar dijeda |
|---|---|---|
| 02 · Kapasitas | Enam pesanan keluar dari antrean satu per satu, lalu berpasangan. | Waktu tunggu Andi dan waktu prosesnya. |
| 03 · Load Balancer | Enam nomor bercabang ke A atau B. Nomor yang sudah dapat katalog mendapat centang. Putar ulang dengan aturan berbeda. | Saat nomor enam selesai, siapa yang masih nunggu di setiap percobaan? |
| 04 · State | Buka isi memori A dan B berdampingan, lalu pindahkan keranjang yang sama ke penyimpanan bersama. | Di mana keranjang Andi disimpan dan server mana yang bisa membacanya? |
| 05 · Stok terakhir | Bekukan dua konfirmasi, putar balik lalu perlambat pembacaan stok. Satukan cek dan kurangi dalam satu operasi. | Kapan kedua server membaca satu? Kenapa setelah perbaikan hanya satu pesanan yang berhasil? |
| 06 · Pesanan dobel | Ikuti tiket K7 saat konfirmasi hilang. Cap tiket kedua dengan nomor pesanan yang sudah tersimpan. Ulangi dengan K8 untuk pesanan baru. | Berapa ketukan, berapa request, dan berapa pesanan yang benar-benar tercatat? |
| 07 · Frontend | Bandingkan stok di database (05) dengan hasil di layar (07). Buka catatan pencarian di HP lalu bandingkan dua layar yang menerima balasan lama bersamaan. | Kenapa dua jawaban yang benar bisa menghasilkan tampilan yang salah? Siapa yang memutuskan isi layar? |

### 3.2 Rekaman

Untuk rekaman satu monitor, gunakan **Browser Source** agar OBS merender animasi sendiri saat Director menutupi jendela lain.

1. Jalankan aplikasi di localhost seperti biasa. Di terminal kedua, jalankan `npm run obs` dan biarkan proses aktif. Relay lokal menggunakan 127.0.0.1 port 3217.
2. Di Director klik **Salin URL OBS**. Status **Relay siap** berarti perintah berhasil dikirim ke relay, belum memastikan OBS sudah menampilkan gambar.
3. Di OBS Studio buat sumber **Browser**, matikan **Local file**, tempel URL tadi dan pilih 1920 × 1080 atau 1080 × 1920 sesuai rasio. Biarkan sumber aktif di scene rekaman. Tidak perlu membuka popup atau merekam Window Capture sekaligus.
4. Centang **Control audio via OBS** di Properties sumber Browser. Pastikan kanal Browser di Audio Mixer aktif dan masuk ke track rekaman. Mikrofon tetap kanal terpisah. Jika audio diblokir, buka **Interact** dan klik sekali di panggung.
5. Setelah **Salin URL OBS**, **Suara OBS** (S) mengatur efek di Browser Source. **Suara lokal** (L) mengatur monitor Director secara terpisah dan awalnya mati. Saat monitor lokal aktif, gunakan headphone dan jangan rekam audio desktop yang sama. Setelah **Putus**, S kembali mengatur suara lokal.
6. URL mengikuti episode dalam tab presenter yang sama. Jika pindah ke tab presenter baru, salin ulang URL. Jika relay dimulai ulang, tekan Play atau pindah beat untuk mengirim posisi terbaru. Setelah selesai, klik **Putus** dan hentikan relay dengan Ctrl+C.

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

Gunakan [Episode 02](app/prototype/director/capacity.ts) sebagai acuan untuk paket tunggal (03.2), paket berpasangan (04.3), perbandingan bar (04.4), dan grafik bertahap (05.1). [digital.ts](app/prototype/director/digital.ts) membentuk karakter bunyi dan [soundtrack.ts](app/prototype/director/soundtrack.ts) menyinkronkannya dengan pemutaran.

## 4. Produksi episode baru

Kode utama ada di [app/prototype/director](app/prototype/director/). Pisahkan simulasi, naskah dan penggambaran objek supaya materi algoritma atau AI tidak perlu memakai diagram server.

1. Pilih satu pertanyaan dari [kurikulum](docs/kurikulum.md). Tentukan apa yang bisa dijelaskan penonton setelah menonton. Pilih animasi khas dan tambahkan ke tabel [acuan produksi](#acuan-wajib-mulai-episode-03).
2. Tulis Markdown di [docs/episodes](docs/episodes). Ikuti contoh Episode 03 [lengkap](docs/episodes/03-load-balancer.md) dan [singkat](docs/episodes/03-bagi-tugas.md). Satu beat berisi ID, waktu mulai, durasi, arahan operator dan satu kutipan yang dibaca. ID scene dua digit, nomor beat berurutan.
3. Buat konfigurasi bertipe `Program` seperti [capacity.ts](app/prototype/director/capacity.ts). Daftarkan durasi dan jumlah beat, waktu kata kunci, jeda, istilah serta suara. Setiap episode wajib punya versi lengkap dan singkat. Versi singkat merujuk shot naskah utama. Header selalu menampilkan durasi total versi aktif dan kedua pilihan beserta durasinya.
4. Buat komponen visual jika kasus memerlukan tampilan baru. Gunakan aset bersama, koleksi istilah dan jam SVG. Turunkan angka dari parameter yang sama dengan animasi. Jadwalkan bunyi sesuai [standar efek suara](#33-efek-suara-digital). Jangan mengubah perilaku lesson lama.
5. Daftarkan ID di `catalog.ts` dan komponen di `stages.ts`. Halaman statis mengikuti katalog. Setiap episode memakai /prototype/director/ID/. /prototype/director/ tetap menjadi alias Episode 01.
6. Baca ulang angka, arah panah, istilah dan pengucapan. Periksa keterbacaan di HP saat kreator merekam. Setelah tayang, simpan tautan video, ringkasan kompetensi, dan catatan yang perlu diperbaiki.

`episode.ts` mengurai naskah dan menghitung waktu. `load.tsx` membaca naskah di server saat build. `Director.tsx` menangani presenter dan sinkronisasi OBS. `Film.tsx` mengatur jam SVG dan transisi. `narration.ts`, `soundtrack.ts` dan `Takeaways.tsx` menangani sorotan, suara dan bubble bersama.

## 5. Urutan produksi terdekat

- **00 · Trailer channel.** [Lengkap 02:00](http://localhost:3000/prototype/director/00/) dan [singkat 00:45](http://localhost:3000/prototype/director/00/?cut=short). Buka dengan konflik stok terakhir, ajak penonton menyusun peta Vision Store, lalu tunjukkan hasil perubahan aturan stok. Tutup dengan tombol View Catalog. Lihat [naskah](docs/episodes/00-kenapa-system-design.md).
- **Progres serial.** Gunakan [Architecture](app/prototype/director/Architecture.tsx) sebagai peta bersama. Level 0 menampilkan satu jalur pesanan. Level 1–5 memperkenalkan penambahan server, load balancer, cache, antrean notifikasi, dan pengalihan saat server gagal. Gunakan mode overview untuk menunjukkan komponen yang sudah dipelajari. Level menunjukkan urutan konsep di trailer, terpisah dari nomor episode.

- **01 · Satu klik.** Rekam pilot memakai naskah lengkap. Pilih bagian yang paling jelas memperlihatkan dua harga untuk potongan vertikal.
- **02 · Satu server cukup nggak?** Tinjau tempo dan contoh enam pesanan di [Director](http://localhost:3000/prototype/director/02/). Periksa apakah penonton bisa membedakan waktu tunggu dan proses. Simulasi memakai satu slot per server dan mengabaikan batas database.
- **03 · Udah punya dua server, kok masih lemot?** [Lengkap 03:46](http://localhost:3000/prototype/director/03/) dan [singkat 00:48](http://localhost:3000/prototype/director/03/?cut=short). Bandingkan Round Robin dan Least Connections saat A butuh 6 detik dan B butuh 0,5 detik. Pada detik 5,5 ada tiga orang yang masih menunggu di percobaan pertama dan satu di percobaan kedua. Ini hasil simulasi satu koneksi per orang. Perlihatkan Health Check saat A berhenti menjawab. Lihat [simulasi](app/prototype/director/balancer.ts) dan [animasi](app/prototype/director/BalancerStage.tsx).
- **04 · Kok keranjang Andi hilang pas refresh?** [Lengkap 03:22](http://localhost:3000/prototype/director/04/) dan [singkat 00:51](http://localhost:3000/prototype/director/04/?cut=short). X-Ray memperlihatkan Local State dan Shared State pada keranjang nomor 7. Rute A → B → A tetap sama. Bedakan keranjang kosong dan data yang gagal dimuat. Lihat [naskah](docs/episodes/04-state.md) dan [potongan vertikal](docs/episodes/04-keranjang.md).
- **05 · Sepasang sepatu, kok dua orang berhasil pesan?** [Lengkap 03:28](http://localhost:3000/prototype/director/05/) dan [singkat 00:53](http://localhost:3000/prototype/director/05/?cut=short). Ulangi konflik Andi dan Alex dari trailer. Tunjukkan Race Condition, lalu gunakan Atomic Operation untuk mengurangi stok hanya jika tersedia. Lihat [naskah](docs/episodes/05-stok-terakhir.md), [versi singkat](docs/episodes/05-dua-konfirmasi.md), [simulasi](app/prototype/director/stock.ts) dan [visual](app/prototype/director/StockStage.tsx).
- **06 · Tombolnya kepencet dua kali, pesanannya dobel?** [Lengkap 03:38](http://localhost:3000/prototype/director/06/) dan [singkat 00:52](http://localhost:3000/prototype/director/06/?cut=short). Bedakan ketukan, pengiriman ulang dan pesanan yang tercatat. Bahas Retry, Idempotency Key dan Idempotency. A dan B membaca hasil dari database yang sama. Lihat [naskah](docs/episodes/06-pesanan-dobel.md), [versi singkat](docs/episodes/06-satu-ketukan.md), [simulasi](app/prototype/director/retry.ts) dan [visual](app/prototype/director/RetryStage.tsx).
- **07 · Cari sepatu lari, kok muncul sepatu futsal?** [Lengkap 03:54](http://localhost:3000/prototype/director/07/) dan [singkat 00:58](http://localhost:3000/prototype/director/07/?cut=short). Fokus pada Race Condition di frontend saat live search. Kedua server menjawab dengan benar. Di Episode 05 dua server mengubah stok yang sama, di sini dua balasan mengubah satu layar. Tunjukkan Request ID sebagai salah satu solusi. Simpan nomor di aplikasi HP dan perlihatkan proses memilih hasil di sana. Balik urutan balasan, lalu tutup dengan dua HP yang memperlihatkan perbedaan antara mengikuti balasan terakhir dan mengikuti pencarian terakhir. Lihat [naskah](docs/episodes/07-hasil-pencarian.md), [versi singkat](docs/episodes/07-sepatu-futsal.md), [simulasi](app/prototype/director/search.ts) dan [visual](app/prototype/director/SearchStage.tsx).
- **08 · Harga lama setelah refresh.** Lanjutkan dari HP Andi yang masih menampilkan $100 meski Sarah sudah memasang harga $50. Bandingkan salinan lama di layar pada Episode 01 dengan salinan di cache server. Ulangi setelah entri cache lama dihapus.
- **Setelah publikasi.** Lihat retensi awal dan bagian yang sering diulang. Gunakan pertanyaan pemula sebagai masukan untuk materi berikutnya. Pilih tautan terbaik sesuai posisi pekerjaan yang dituju.
