# Scale Lab — Rencana produk, materi, dan produksi video

**Keputusan desain per 17 Desember 2026 · Branch acuan `main`**

Scale Lab adalah alat produksi tutorial system design berbasis kode sekaligus website belajar interaktif.
Kreator menjelaskan sambil mengendalikan simulasi. OBS merekam **hanya area visual**.
Penonton dapat membuka kembali kasus yang sama di website, mengulang kejadian, dan menguji keputusan mereka.

**Status prototipe di `version-2`** · [Simpan satu pesanan](http://localhost:3000/prototype/) menguji
aset dan kapasitas. [Director Mode](http://localhost:3000/prototype/director/) memutar
[Episode 01](docs/episodes/01-kamu-klik-website.md) dengan 12 scene, 37 beat dan durasi otomatis 06:10.
Naskah pilot ini menggantikan estimasi awal di bagian 5.2. Sinkronisasi dua jendela sudah diuji di Chrome.
Untuk latihan, buka [versi singkat](http://localhost:3000/prototype/director/?cut=short) dengan
[naskah 41 detik](docs/episodes/01-harga-promo.md). Enam beat memakai ulang visual episode lengkap.
Langkah berikutnya adalah uji baca dengan rekaman OBS dan evaluasi hasil di HP sebelum menerapkan desain
ke seluruh katalog. Lihat [urutan kerja dan kriteria penerimaan](#7-urutan-kerja).

Dokumen ini membedakan keputusan desain yang sudah disepakati, kemampuan yang tersedia di repositori,
dan pekerjaan yang masih perlu dibangun. Perbarui status setelah hasilnya diperiksa.

## 1. Arah produk

### 1.1 The Detective + The Builder

**The Detective** mengajak penonton menyelidiki gejala yang mereka kenal.
**The Builder** memperlihatkan cara mengubah sistem, mengulang kejadian, dan menilai konsekuensinya.

Contoh pembuka untuk kasus keranjang belanja:

> Tadi Budi memasukkan satu nasi goreng. Sekarang keranjangnya kosong.
> Begitu halaman dimuat ulang, nasi gorengnya muncul lagi. Siapa yang mengembalikannya?

Ikuti satu keranjang dengan ID yang sama. Saat Budi menambahkan barang, server A menyimpannya di
memori lokal. Saat membuka keranjang, server B menjawab “kosong”. A masih menyimpan barang tadi.
Kedua server berhasil menjawab. Minta penonton menebak hasil jika permintaan berikutnya kembali ke A.
Pindahkan keranjang ke penyimpanan bersama, lalu ulangi urutan A → B → A. Bahas konsekuensi jika
penyimpanan bersama sulit diakses.

Kalimat penghubung yang bisa dipakai lintas episode:

> Sekarang kita ulangi. Tapi kali ini, kita ubah satu hal saja.

### 1.2 Tiga cara menikmati satu kasus

| Pengalaman | Hasil yang ingin dicapai |
|---|---|
| Watch | Penonton memahami satu sebab dan akibat dari video, tanpa sidebar, tooltip, atau materi prasyarat tersembunyi. |
| Learn | Pembaca membuka lesson EN/ID, menjelajahi step, glosarium, rumus, dan alternatif desain. |
| Experiment | Pembaca mengubah satu parameter atau mematikan komponen, lalu membandingkan hasil dengan prediksinya. |

Portofolio untuk recruiter dan calon klien harus mudah dicoba. Untuk kasus unggulan, hubungkan video,
tautan langsung ke step, eksperimen yang dapat diulang, dan catatan engineering singkat. Tampilkan
asumsi, alternatif yang dipertimbangkan, alasan keputusan, tes, keterbatasan, dan hasil pengukuran nyata
jika tersedia. Bedakan simulasi dari benchmark produksi.

### 1.3 Dunia cerita

Gunakan **JajanYuk** sebagai nama kerja aplikasi pemesanan makanan. Budi pelanggan, Siti pemilik
restoran, Andi pengantar. Kreator menjadi engineer yang mengajak penonton menyelidiki sistem.
Gunakan ikon sederhana dan benda yang mudah dilacak, seperti satu kartu pesanan atau satu porsi terakhir.

Pertumbuhan dari warung kecil hingga layanan lintas wilayah menghubungkan episode. Tentukan kebutuhan
arsitektur dari pola baca/tulis, permintaan per detik, ukuran data, kapasitas, dan target layanan.
Jumlah akun saja tidak menentukan kapan harus menambah server. Gunakan kasus tambahan seperti tiket,
artikel, atau chat jika mekanismenya lebih jelas. Lesson lama boleh mempertahankan kasus aslinya.

Seluruh naskah, model, aset, dan skenario dibuat sendiri. Referensi visual membantu menentukan arah seni.
Jangan menyalin materi Designed to Scale atau antarmuka film.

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
| HP | Layar tegak dan satu elemen aplikasi yang jelas | Ketuk tombol, perubahan jumlah barang, status pesanan, loading, konfirmasi. |
| Server | Tiga bilah rak isometrik, sela tipis, dua LED dan ventilasi per bilah | LED mengikuti aktivitas. CPU atau antrean tampil saat relevan. Saat mati, lampu padam dan label status muncul. Satu tumpukan mewakili satu server. |
| Database | Silinder dengan level kapasitas | Baca menyorot data. Penulisan yang menambah pemakaian menaikkan level. Bedakan ruang penuh, proses lambat, dan mesin mati. |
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
aksi, misalnya “Simpan”, “Cari artikel”, atau “Kirim hasil”. Pastikan arah tetap dipahami saat video dijeda.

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

## 3. Produksi episode dan rekaman

### 3.1 Satu kasus, beberapa bentuk penyajian

| Bagian | Tanggung jawab |
|---|---|
| Simulasi | Menentukan keadaan, peristiwa, hasil dan metrik yang dapat diuji. |
| Lesson | Menjelaskan konsep lewat step interaktif, teks, glosarium, dan lab EN/ID. |
| Episode | Memilih bagian simulasi, menyusun narasi, urutan scene, tempo, kamera dan penekanan. |
| Layout | Menentukan posisi, skala, jalur dan letak anotasi sesuai rasio layar. |

Satu lesson bisa menghasilkan beberapa episode. Gunakan ulang model dan aset. Setiap versi pendek
boleh memilih rangkaian beat tersendiri agar pertanyaan dan jawabannya lengkap.

### 3.2 Pola cerita dan diksi

1. **Insiden.** Tampilkan gejala yang dijanjikan judul dalam beberapa detik pertama.
2. **Pertanyaan.** Rumuskan satu hal yang perlu dijelaskan. Biarkan penonton mengamati buktinya.
3. **Investigasi.** Ikuti satu permintaan atau benda. Perkenalkan komponen saat dibutuhkan.
4. **Prediksi.** Ajukan pilihan yang masuk akal dan sisakan jeda sebelum mengungkap jawaban.
5. **Eksperimen.** Jalankan kasus awal, ubah satu variabel, ulangi dengan masukan yang sama.
6. **Perbaikan.** Perlihatkan hasil sebelum dan sesudah dalam satuan yang sama.
7. **Konsekuensi.** Jelaskan biaya, risiko, atau ketergantungan baru.
8. **Penutup.** Jawab pertanyaan awal, rangkum alurnya, lalu ajukan kasus berikutnya.

Saat narator pertama kali menyebut istilah kunci, munculkan gelembung hologram dengan bunyi pendek
dan arti sederhana. Tahan dua detik, lalu kecilkan ke pojok kanan atas. Saat merangkum, tarik istilah
yang sudah terkumpul ke diagram kasus yang sama. Akhiri dengan pertanyaan konkret untuk episode
berikutnya, beri jeda dua detik, lalu ucapkan “Nah, itu yang akan kita bahas di episode berikutnya.”
Versi singkat hanya memakai istilah yang diperkenalkan dalam potongan tersebut.

Narasi utama berbahasa Indonesia dengan sapaan “kamu” dan “kita”. Mulai dari tindakan, kemudian
perkenalkan istilah teknis Inggris. Contoh: “HP kamu meminta daftar menu. Permintaan ini disebut
request.” Gunakan kalimat pendek yang enak diucapkan. Hindari instruksi seperti “lihat sidebar”.
Pisahkan catatan operator, naskah yang dibaca, dan teks pembaca website.

Target awal episode reguler 5–8 menit, fleksibel sesuai materi. Uji tempo dengan pembacaan nyata.
Sebagai titik awal, gunakan 5–12 detik untuk pembuka, 3–6 detik untuk mengenalkan objek,
10–25 detik per mekanisme, 1–3 detik untuk memperlihatkan perjalanan paket, 3–5 detik untuk
prediksi, dan 20–30 detik untuk rangkuman. Bedakan waktu animasi dengan waktu sistem dalam milidetik.

Setiap storyboard mencatat ID scene dan beat, rentang waktu, kalimat narasi, kondisi awal,
pemicu operator, perubahan visual, metrik akhir, serta penyesuaian vertikal. Sinkronkan perubahan
dengan kata yang diucapkan. Beri waktu untuk membaca hasil sebelum berpindah.

### 3.3 OBS dan dua rasio layar

| Keluaran | Target awal | Penataan |
|---|---|---|
| YouTube | 16:9 · 1920 × 1080 | Alur kiri ke kanan, perbandingan berdampingan bila muat. |
| Shorts, Reels, TikTok | 9:16 · 1080 × 1920 | Susun ulang dari atas ke bawah atau zigzag. Pecah diagram kompleks menjadi beberapa fokus. |

Kedua layout memakai ID objek, urutan peristiwa, arah paket, dan hasil yang sama. Hitung ulang
jalur dan label. Jangan memotong bagian tengah rekaman horizontal. Pratinjau video vertikal dengan
overlay platform, terutama sisi kanan dan bawah. Uji subtitle dan label pada layar HP sesungguhnya.

**Frame akhir OBS hanya memuat panggung hologram.** Hilangkan header, sidebar, footer, navigasi,
judul halaman, timeline, kontrol, hint, tooltip, kursor, dan indikator developer. Metrik, legenda,
dan kartu penjelasan boleh masuk ke panggung saat dibutuhkan untuk memahami narasi. Tampilkan
bertahap agar penonton tidak melihat sederet istilah baru sebelum dijelaskan.

**Yang tersedia sekarang** di [ScaleLab.tsx](components/ScaleLab.tsx) dan [style.css](src/style.css):

- Mode lebar menyederhanakan UI. `?record=1` menyembunyikan lebih banyak elemen tetapi masih
  mempertahankan judul lesson dan area metrik. Periksa batas tangkapan OBS.
- ← / → berpindah step, ↓ / titik dan ↑ / koma berpindah beat, Space menjeda trafik,
  R mengulang step dari beat pertama, F menyesuaikan kamera. Beat dimajukan manual.
- Mode lebar menonaktifkan interaksi lab dan chaos tertentu. Mode rekam menyembunyikan kartu kontrol.
  Jangan mengandalkan klik pada panel yang hilang selama rekaman.

**Target Director Mode** adalah satu jendela panggung bersih dan tampilan presenter terpisah
berisi naskah, timer, pratinjau beat berikutnya, kontrol ulang, dan pemicu eksperimen.
Pertahankan kontrol manual untuk rekaman suara langsung. Tambahkan pemutaran otomatis dan
sinkronisasi voice-over setelah alur manual stabil. OBS tetap bisa digunakan dengan satu monitor.

Untuk setiap pengambilan, reset ke kondisi awal, pilih rasio, cek tema dan framing, uji audio,
lalu rekam. Simpan ID scene dan waktu pengambilan agar bagian yang perlu diulang mudah ditemukan.
Kejadian penting harus konsisten pada replay, termasuk urutan respons, kegagalan, dan metrik.

## 4. Panduan engineering dan penulisan lesson

### 4.1 Fondasi yang dipertahankan

- Next.js App Router, React, TypeScript strict dengan `exactOptionalPropertyTypes` dan `next-intl`.
  Baca [AGENTS.md](AGENTS.md) dan panduan relevan di `node_modules/next/dist/docs/` sebelum menulis kode.
- Static export ke `out/`. Rute `/en/lessons/<id>/<step>/` dan `/id/lessons/<id>/<step>/` harus
  tetap dapat dibuka langsung. Pertahankan pintu masuk lama di `app/(entry)/` dan halaman locale di
  `app/[lang]/`. Progres dan preferensi di [store.ts](src/ui/store.ts) terikat origin, termasuk port.
- React mengelola UI. [Stage](src/engine/stage.ts) mengelola SVG, waktu, kamera, transisi, dan
  paket secara imperatif. Buat dan bersihkan Stage dalam siklus hidup komponen. Hindari render
  React per frame. Pertahankan SVG selama prototipe dan ukur performa sebelum mengganti teknologi.
- [iso.ts](src/engine/iso.ts) menangani proyeksi dan batas bentuk. [shapes.ts](src/engine/shapes.ts)
  menggambar aset. Pertahankan `ent-shadow` dan perilaku `focus-glow` pada Stage saat mengubah aset.
  Sesuaikan hull, titik ujung link, area klik dan batas teks jika ukuran berubah.
- [types.ts](src/types.ts) mendefinisikan kontrak data. Lesson yang melewati batas server/client
  harus bisa diserialisasi. Taruh kalkulasi interaktif di modul tersendiri.

### 4.2 Konvensi lesson website

1. Daftarkan lesson di [course.ts](src/course.ts). Gunakan `ready` untuk materi lengkap dan `soon`
   untuk topik rencana. Pertahankan ID lama agar tautan dan progres tetap berlaku.
2. Gunakan 8–12 step sebagai pola awal, judul timeline 1–2 kata, lima tujuan dengan nomor step
   berbasis 1 dan 3–5 metrik relevan. Estimasi waktu baca web terpisah dari durasi video.
3. Buka dengan `setup` atau `problem`, lalu satu konsep per step. Gunakan `technique`, `solution`,
   `tradeoff`, dan `insight` sesuai kebutuhan. Akhiri dengan `recap` berisi perbandingan,
   pertanyaan uji pemahaman dan tautan materi lanjutan yang relevan.
4. Tulis 2–3 paragraf pendek per step, maksimal satu `callout`. Berikan 1–3 catatan `changes`
   setelah step pertama dengan awalan `+ `, `~ `, atau `- `. Nilai metrik yang tidak berubah
   diteruskan dari step sebelumnya. Reset eksplisit saat skenario berubah.
5. Bangun konteks bertahap. Komponen yang belum diperkenalkan bisa ditunda atau digambar sebagai
   `ghost`. Gunakan `client` untuk laptop, `users` untuk kelompok. Pertahankan aktor penting antarscene.

### 4.3 Scene, flow, dan beat

- Gunakan [helpers.ts](src/lessons/helpers.ts), `at(u, v)` dengan arah kanan dan bawah,
  serta builder yang memakai ulang ID. Titik awal jarak kolom 10–14 unit, 18–20 bila link berlabel.
  Untuk server bertumpuk gunakan jarak vertikal sekitar 17 unit dengan badge dan 15 tanpa badge.
  Periksa kembali setelah mengubah bentuk dan untuk kedua bahasa.
- Hindari garis menembus objek atau tulisan. `route` berisi ID link, `~` membalik lintasan,
  `bounce` mengirim balasan dan `once` membatasi jumlah pengiriman. Sesuaikan `arrow` dengan
  arah kejadian. `spread` membagi trafik. Legenda hanya memuat jenis paket yang muncul.
- Mulai dengan 2–5 paket terlihat per detik per scene. Nyatakan skala jika satu simbol mewakili
  banyak request. Gunakan kejadian terjadwal saat merekam. `fail` probabilistik cocok untuk
  eksperimen acak, tetapi pengambilan ulang memerlukan urutan yang dapat direproduksi.
- [resolveBeat](src/lessons/beats.ts) menumpuk perubahan entitas, link dan metrik. Flow berasal
  dari beat aktif atau scene dasar. Gunakan `flows: []` untuk saat hening. Durasi beat belum
  mengaktifkan perpindahan otomatis. Uji maju, mundur, replay, dan reset saat pindah step.
- Jika proses internal penting, tampilkan kartu `trace` singkat dengan satu baris aktif.
  Awalan `> ` menyorot proses, `✓ ` menandai selesai, `! ` masalah dan `# ` konteks redup.
  Pakai indikator di aset jika satu nilai sudah cukup. Jangan mengulang angka yang sama di tiga tempat.

### 4.4 Bahasa dan glosarium

- Setiap lesson tersedia dalam EN dan ID. Pola umum memakai sumber EN di `src/lessons/<id>.ts`
  dan `LessonOverlay` di `src/lessons/i18n/id/<id>.ts`. `request-lifecycle` memakai sumber ID
  dan overlay EN. Periksa dan daftarkan loader di [localize.ts](src/lessons/localize.ts).
- Samakan urutan dan jumlah paragraf, step, tujuan, callout, label metrik dan `changes`.
  Petakan teks diagram menggunakan kunci sumber persis di `labels`, termasuk label beat, badge,
  meter, legenda, link, dan baris kartu tanpa prefiks penanda. Pastikan alignment monospace.
- Gunakan format lokal seperti 1.500 dan 0,5 ms. Pisahkan string UI di [en.ts](src/i18n/en.ts)
  dan [id.ts](src/i18n/id.ts). Pertahankan satuan dan ketepatan angka di kedua bahasa.
- Gunakan [kamus pusat](src/glossary/entries.ts) untuk definisi singkat dan rujukan step.
  Uji hover, keyboard, dan sentuhan. Pastikan [enrich.ts](src/glossary/enrich.ts) tidak merusak
  kode atau tabel. Video harus tetap jelas tanpa akses glosarium.

### 4.5 Kapan memakai prediksi, chaos, dan lab

| Teknik | Kapan dipakai | Cara memeriksa |
|---|---|---|
| Prediksi | Sebelum keputusan atau hasil mengejutkan | Sisakan jeda dalam narasi, lalu beri bukti. Belum ada field `predict` pada `Step`. |
| `chaos` | Untuk menunjukkan akibat jika komponen tidak tersedia | Gunakan ID entitas yang sama pada data dan terjemahan. Cek paket, metrik, penjelasan dampak, pemulihan dan reset. |
| Lab | Untuk menguji faktor kontinu seperti waktu bolak-balik, kapasitas, atau laju kedatangan | Daftarkan di [registry lab](src/lessons/labs/index.ts). `compute` mengembalikan scene, metrik, dan catatan dari parameter yang sama. Bandingkan hasil dengan step statis. |

Gunakan [lab waktu muat](src/lessons/labs/request-lifecycle.ts) sebagai contoh. Uji bahwa perubahan
slider benar-benar memengaruhi diagram dan metrik pada step yang juga memiliki beat.
Sediakan pemicu terpisah bila eksperimen perlu masuk rekaman.

### 4.6 Audit akurasi sebelum rekaman

- Cantumkan asumsi, satuan, pembulatan, periode pengukuran dan batas model. Bedakan jumlah pengguna,
  request per detik, pekerjaan serentak dan jumlah simbol di layar. Hindari menjumlahkan proses paralel
  seolah semuanya berurutan.
- [ ] Selaraskan kartu, narasi, dan metrik [request-lifecycle](src/lessons/request-lifecycle.ts)
  step 9. Dalam model pembaca jauh, DNS 100 ms + koneksi 600 ms = 700 ms persiapan.
  Tambahkan 325 ms permintaan termasuk kerja server, lalu 1.000 ms unduhan. Total 2.025 ms ≈ 2,0 detik.
  Periksa juga penjumlahan skenario dekat dan N+1. Pisahkan arahan perekaman dari recap pembaca.
- [ ] Ubah contoh [stateless](src/lessons/stateless.ts) untuk rekaman. Server B yang tidak
  mempunyai keranjang mengirim balasan kosong yang valid. Jangan menggambarkannya dengan paket
  gagal acak. Uji bahwa barang masih ada di A sebelum perbaikan.
- [ ] Gunakan rumus atau sumber kejadian yang sama untuk nilai di aset, metrik, kartu, dan lab.
  Uji kasus normal, batas, gagal, dan pemulihan. Nyatakan jika angka merupakan ilustrasi.

## 5. Peta serial video

### 5.1 Episode 0 — Apa yang terjadi jika 1 juta orang membuka website bersamaan?

Pembuka serial dan demo portofolio, target sekitar empat menit. Sebelum merekam, tetapkan jendela
kedatangan, jumlah request per kunjungan, kapasitas tiap layanan, dan porsi pembacaan berulang.
Jelaskan bahwa angka merupakan simulasi. Perlihatkan penyebab perubahan lewat antrean dan hasil.

| Waktu uji | Adegan dan arah narasi |
|---|---|
| 00:00–00:30 | Satu pelanggan membuka menu. Naikkan kedatangan bertahap hingga skenario viral. “Menurut kamu, bagian mana yang menyerah duluan?” |
| 00:30–01:00 | Antrean bertambah, waktu tunggu naik, sebagian permintaan melewati batas waktu. |
| 01:00–01:50 | Tambah server dan pembagi trafik. Ulangi beban yang sama. Tunjukkan perubahan antrean. |
| 01:50–02:40 | Pembacaan menu membebani database. Simpan salinan menu populer di cache dan ukur berkurangnya pembacaan. |
| 02:40–03:30 | Matikan satu server. Perlihatkan deteksi, pengalihan, dan kapasitas tersisa. Tunjukkan degradasi jika kapasitas kurang. |
| 03:30–04:00 | Zoom out untuk memperlihatkan keputusan yang terkumpul. Kembali ke satu pelanggan dan pertanyaan episode 1. |

### 5.2 Episode 1 — Kamu klik website, lalu apa yang terjadi? (kerangka awal)

Setelah menonton, pemula dapat menceritakan kembali perjalanan meminta daftar menu dan menerima
balasan. Kenalkan client, server, request, dan response. Simpan rincian DNS, TCP, TLS, dan N+1 untuk
episode terpisah. Target pembacaan pertama sekitar 5 menit 15 detik.

| Waktu uji | Fokus visual dan narasi |
|---|---|
| 00:00–00:40 | HP, ketukan, daftar menu. “Dari mana HP kamu tahu harga nasi goreng hari ini?” |
| 00:40–01:25 | X-Ray dari browser ke server. Perkenalkan peran perangkat yang meminta dan yang melayani. |
| 01:25–02:10 | Paket menuju server. “Tolong kirim daftar menu.” Setelah maknanya jelas, munculkan istilah request. |
| 02:10–02:55 | Balasan kembali. Sorot data menu dan kenalkan response. |
| 02:55–03:50 | Browser menyusun data menjadi gambar, nama, dan harga. |
| 03:50–04:45 | Ulangi satu klik. Jeda sebelum balasan dan minta penonton menebak arah paket berikutnya. |
| 04:45–05:15 | Ringkas perjalanan. “Tapi bagaimana kalau satu juta orang memesan makanan secara bersamaan? Apakah satu server cukup?” |

### 5.3 Urutan belajar berikutnya

| Season | Perjalanan penonton |
|---|---|
| 1 · Di balik sebuah klik | 01 perjalanan klik, 02 server, 03 alamat IP, 04 DNS, 05 paket dan routing, 06 TCP, 07 HTTPS dan TLS, 08 browser menampilkan halaman. |
| 2 · Membangun JajanYuk | 09 frontend dan backend, 10 API menu, 11 penyimpanan pesanan, 12 identitas dan sesi, 13 checkout, 14 perebutan porsi terakhir, 15 pencarian pesanan dan indeks. |
| 3 · Aplikasi viral | Waktu tunggu dan kapasitas, estimasi kebutuhan, scaling, pembagian trafik, keranjang hilang, cache, CDN. |
| 4 · Menghadapi kegagalan | Server dan database mati, keterlambatan replika, timeout, retry, pesanan ganda, idempotensi, antrean, circuit breaker, observability. |
| 5 · Menuju jutaan pengguna | Sharding, consistent hashing, konsensus, transaksi terdistribusi, event, microservices, banyak wilayah. |
| 6 · Merancang sistem utuh | Tautan pendek, chat, streaming, marketplace, transportasi, tiket, feed sosial. |

Setiap episode harus dapat diikuti penonton baru. Sediakan konteks singkat, lalu tautkan pendalaman.
Contoh video vertikal mandiri: tampilkan keranjang 1 → 0 → 1, buka jalur A → B → A, lalu ulangi dengan
penyimpanan bersama. Tutup dengan hasil dan satu konsekuensi desain.

## 6. Inventaris website pada branch main

[Daftar course](src/course.ts) adalah acuan ketersediaan. **14 dari 40 lesson tersedia dalam 9 modul.**
Status siap di website tidak otomatis berarti siap direkam.

| Modul | Tersedia | Belum tersedia |
|---|---|---|
| Foundations | `request-lifecycle`, `latency-throughput`, `napkin-math` | — |
| Scaling | `vertical-horizontal`, `load-balancing`, `stateless`, `caching`, `cdn` | — |
| Data & Storage | `sql-nosql`, `indexes`, `storage-engines`, `replication`, `sharding` | `consistent-hashing`, `unique-ids`, `cap`, `consensus`, `transactions`, `files` |
| Communication | — | `apis`, `queues`, `pubsub`, `realtime` |
| Reliability | — | `redundancy`, `rate-limiting`, `timeouts-retries`, `observability` |
| Architecture | — | `microservices`, `service-discovery`, `sagas`, `batch-stream` |
| Security | — | `authn`, `authz`, `encryption` |
| Shipping | — | `testing`, `deploys` |
| Whole Systems | `url-shortener` | `hld-lld`, `news-feed`, `chat` |

Acuan teknis untuk pengembangan berikutnya:

- [x] Engine isometrik, animasi paket, transisi, fokus, kamera, tema hologram dan indikator kapasitas dasar.
- [x] UI Next.js, progres lokal, glosarium, static export EN/ID, pemeriksaan terjemahan dan tes model.
- [x] `request-lifecycle` sebagai contoh beat, trace, dan lab. `replication` sebagai contoh chaos.
- [x] Mode lebar, mode rekam dasar, kontrol keyboard, serta efek suara opsional.
- [ ] Tinjau kepadatan label, tempo, akurasi, dan kemampuan replay setiap lesson sebelum dipakai untuk video.

## 7. Urutan kerja

### P0 · Prototipe visual “Simpan satu pesanan”

Gunakan scene uji terisolasi dengan engine yang ada. Prototipe ini menguji aset dan alur produksi
sebelum episode pembuka. Pertahankan ID, rute, isi dan progres lesson yang sudah ada.

| Beat | Narasi uji | Bukti visual |
|---|---|---|
| 1 | “Budi menekan tombol pesan.” | Laptop atau HP mengirim satu permintaan ke server. |
| 2 | “Server mencoba menyimpan pesanan.” | LED aktif. Kubus “Simpan” menuju database. Perlihatkan 75% dalam warna amber. |
| 3 | “Sekarang kita ulangi saat ruangnya penuh.” | Reset kasus, ubah hanya kapasitas terpakai menjadi 100%. Label “Penuh” tampil. |
| 4 | “Kali ini pesanan baru belum tersimpan.” | Simulasikan penolakan tulis, tunjukkan balasan gagal ke perangkat. Level tetap 100%. |
| 5 | “Bagaimana kalau kita sediakan ruang lagi?” | Pulihkan ruang, ulangi aksi, tunjukkan bukti tersimpan dan konfirmasi di perangkat. |

Gunakan data uji dengan satuan eksplisit. Misalnya kapasitas 100 blok, satu pesanan baru memerlukan
satu blok. Pada percobaan pertama tampilkan 75 → 76 setelah tulis berhasil. Setiap percobaan mulai
dari snapshot terpisah agar replay tidak menggandakan pesanan.

- [ ] Simpan tangkapan acuan alas hologram saat diam dan fokus. Bandingkan sesudah perubahan aset.
- [ ] Gambar laptop, HP, server, database, panah dan paket sebagai bagian SVG yang bisa dikendalikan.
- [ ] Hubungkan keadaan aset dengan peristiwa simulasi. Uji batas kapasitas, klik, jeda, mundur dan replay.
- [ ] Buat layout 16:9 dan 9:16 untuk kasus yang sama, dengan hasil yang sama.
- [ ] Rekam OBS singkat di kedua rasio. Periksa kontras, teks, suara, kelancaran dan frame yang terlewat.
- [ ] Tonton di HP tanpa suara. Pastikan arah paket, database penuh, dan hasil penyimpanan dapat dikenali.
- [ ] Tonton dengan narasi. Minta penonton pemula menjelaskan penyebab kegagalan dengan kata sendiri.
- [ ] Evaluasi prototipe sebelum menyebarkan desain ke semua lesson.

### P1 · Produksi awal

- [ ] Terapkan hasil uji pada panggung rekam bersih. Pisahkan kontrol presenter, sediakan reset dan replay konsisten.
- [ ] Lengkapi aset untuk episode 0, termasuk pengguna, antrean, load balancer dan cache. Validasi model beban.
- [ ] Buat storyboard, naskah, dan rekaman percobaan episode 0 dan 1. Catat bagian yang perlu diulang.
- [ ] Siapkan satu potongan vertikal mandiri dan satu eksperimen web yang terkait langsung dengan episode.
- [ ] Setelah tayang, cocokkan timestamp dengan retensi 30 detik pertama, bagian yang dilewati, dan bagian yang diputar ulang.
  Periksa komentar dan pemahaman sebelum menyimpulkan penyebabnya.

### P2 · Pengembangan bertahap

- [ ] Tambahkan teleprompter tersinkron, timeline otomatis, X-Ray, inspeksi dan kontrol kamera sesuai kebutuhan episode.
- [ ] Kembangkan lab antrean, pembagian trafik, cache dan CDN. Lengkapi materi berdasarkan kebutuhan serial.
- [ ] Susun halaman portofolio Watch, Learn, Experiment dan dokumentasi engineering kasus unggulan.
- [ ] Evaluasi ekspor video otomatis, pencarian, dan otomasi pemeriksaan layout setelah produksi rutin berjalan.

## 8. Pemeriksaan sebelum menandai pekerjaan selesai

Gunakan Node.js 22.18 atau lebih baru. Pilih pemeriksaan yang relevan dengan perubahan.

| Pemeriksaan | Cara dan hasil yang diharapkan |
|---|---|
| Tipe, kontrak, dan model | `npm run typecheck`, `npm run test`, `npm run check:i18n`. Tambahkan tes untuk model atau perilaku baru. |
| Preview lokal | `npm run dev`. Telusuri semua step yang berubah di EN dan ID. Cek konsol dan transisi ketika maju, mundur, atau membuka tautan langsung. |
| Layout | Jalankan [pemeriksa layout](scripts/check-layout.browser.js) dari console di `/en/` dan `/id/` pada origin uji. Script mengunjungi step dan sementara mengubah progres. Periksa manual scene padat, tema terang, gelap, hologram, dan kedua rasio video. |
| Build | `npm run build` lalu `npm run check:export`. Gunakan `npm run preview` untuk memeriksa hasil statis. |
| Produksi | Putar ulang kejadian penting setidaknya dua kali. Cek hasil, arah, timing, audio, area rekam dan keterbacaan di HP. Catat perangkat serta hasil pengukuran sebelum menyatakan target performa tercapai. |

Ketika memperbarui rencana, tandai pekerjaan yang benar-benar sudah diuji, catat batas yang tersisa,
dan jaga pemisahan antara kesiapan website, kesiapan rekaman, serta status publikasi.
