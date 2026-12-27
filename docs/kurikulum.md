# Kurikulum System Vision

**System Vision** adalah channel edukasi teknologi. Kelas pertamanya, **System Design — From Fundamentals to Advanced**, terdiri dari **7 chapter dan 51 episode (00–50)**. Vision Store, toko sepatu online, menjadi studi kasus utama. [Kelas lain](#kelas-lain-di-system-vision) punya silabus dan nomor episode sendiri.

## Untuk siapa kelas ini

**Prasyarat.** Kelas ini untuk mahasiswa IT dan developer pemula. Kamu sudah pernah memakai browser dan menulis kode sederhana, tetapi belum tahu apa yang terjadi saat aplikasimu dipakai ribuan orang. Pengalaman menyiapkan server atau mengelola database tidak diperlukan.

**Apa itu System Design?** System Design adalah proses merancang cara kerja sebuah sistem. Kita mulai dengan memahami kebutuhan pengguna, lalu menentukan komponen yang diperlukan dan cara komponen tersebut berkomunikasi. Kita juga menguji apa yang terjadi saat beban meningkat atau salah satu komponen gagal.

**Contoh di Vision Store.** Pembeli ingin melihat harga terbaru saat membuka katalog. Menyimpan salinan harga bisa mempercepat tampilan katalog. Saat promo mulai, bagaimana kita memastikan pembeli melihat harga baru?

**Setelah kelas ini, penonton bisa**

- Mengubah kebutuhan pengguna menjadi fungsi dan target yang bisa diuji.
- Menggambar perjalanan satu pesanan serta menjelaskan siapa yang menyimpan dan mengubah data.
- Memperkirakan beban, menemukan bagian yang membatasi kinerja (*bottleneck*), dan menguji perubahan.
- Menelusuri kegagalan, menjaga kebenaran pesanan, dan menjelaskan cara memulihkan layanan.
- Membandingkan dua rancangan dan menjelaskan kapan layak membayar biaya tambahan untuk kecepatan, keandalan, atau konsistensi.

## Peta perjalanan kelas

| Chapter | Episode | Pertanyaan utama |
|---|---|---|
| [1 · System Design Fundamentals](#chapter-1--system-design-fundamentals) | 00–07 | Apa yang bekerja di balik satu klik? |
| [2 · Scalability](#chapter-2--scalability) | 08–14 | Bagaimana toko melayani lebih banyak pembeli? |
| [3 · Data Architecture](#chapter-3--data-architecture) | 15–22 | Bagaimana menjaga data tetap benar saat jumlahnya bertambah? |
| [4 · Asynchronous Architecture](#chapter-4--asynchronous-architecture) | 23–29 | Pekerjaan mana yang bisa menunggu? |
| [5 · Reliability & Fault Tolerance](#chapter-5--reliability--fault-tolerance) | 30–36 | Bagaimana toko tetap melayani pembeli saat ada gangguan? |
| [6 · Distributed Systems](#chapter-6--distributed-systems) | 37–44 | Bagaimana banyak layanan mengambil keputusan bersama? |
| [7 · Real-World System Design](#chapter-7--real-world-system-design) | 45–50 | Bisakah kita merancang sistem baru dan mempertahankan pilihan kita? |

Nomor di bawah adalah urutan belajar. Untuk memakai ulang naskah atau membuka simulasi, lihat [pemetaan ID Director di PLAN.md](../PLAN.md#pemetaan-materi-lama).

## Chapter 1 · System Design Fundamentals

Di EP 00, kenalkan Vision Store sebagai toko sepatu online yang jadi studi kasus sepanjang kelas. Tunjukkan dulu cara pembeli memilih dan membeli sepatu di HP. Setelah itu, perlihatkan gambaran sistem, bahas arti System Design, dan hubungkan contoh tadi dengan tujuh chapter. Sederhanakan diagram sampai tersisa satu HP dan satu server. Mulai EP 01, ikuti satu klik dan susun peta **Client → Server → Database** sedikit demi sedikit. Kenalkan tiap istilah setelah penonton melihat tugasnya. Hitung dari angka kecil dan bacakan satuannya, lalu skalakan ke beban promo. Setiap episode dibuka dengan konfliknya sendiri, membuktikan mekanismenya di DevTools, terminal, atau kode, dan ditutup dengan kartu keputusan.

| EP | Materi | Demonstrasi dan tujuan belajar |
|---|---|---|
| 00 | [What is System Design?](episodes/system-design/00-what-is-system-design.md) · [Singkat](episodes/system-design/00-peta-kelas.md) · [Director](http://localhost:3000/prototype/director/sd-00/) | Ikuti satu pesanan di peta Vision Store. Buka HTTP request, lalu tunjukkan asal nomor pesanan. Bandingkan waktu tunggu pembeli saat server menunggu email dan saat tugas email masuk queue. Jeda worker, amati dampaknya, lalu hubungkan dengan tujuh chapter. Uji apakah membatasi satu ketukan di tiap HP cukup untuk mencegah stok terakhir terjual dua kali. Simpan mekanisme teknisnya untuk EP 20. |
| 01 | [Client, Server, Request & Response](episodes/system-design/01-client-server-request-response.md) · [Singkat](episodes/system-design/01-dua-harga.md) · [Director](http://localhost:3000/prototype/director/sd-01/) | Buka dengan dua HP yang menampilkan harga berbeda untuk sepatu yang sama. Bedah `GET /products` dan response `200 OK` berisi JSON, buktikan di DevTools dan terminal, lalu hitung biaya polling saat 10.000 pembeli membuka katalog. |
| 02 | [How the Internet Works](episodes/system-design/02-how-the-internet-works.md) · [Singkat](episodes/system-design/02-ttl.md) · [Director](http://localhost:3000/prototype/director/sd-02/) | Buka dengan kasus pindah server: Alex berhasil membuka toko, Andi gagal. Ikuti DNS resolver, TTL, TCP dan TLS sampai halaman muncul, buktikan dengan `dig` dan `curl -v`, lalu putuskan cara pindah server tanpa membuat pembeli gagal. |
| 03 | [API & Communication](episodes/system-design/03-api-communication.md) · [Shorts](episodes/system-design/03-halaman-kosong.md) | Buka dengan link promo lama yang menampilkan halaman kosong. Baca `GET /categories/17/products`, bedakan kategori kosong (`200` dengan daftar kosong) dari kategori yang sudah dihapus (`404`), buktikan di DummyJSON, lalu tulis kesepakatannya sebagai kontrak API. |
| 04 | Database Fundamentals | Simpan satu pesanan lalu buka lagi setelah server dinyalakan ulang. Tunjukkan hubungan antara pembeli, produk, dan pesanan. |
| 05 | Functional & Non-Functional Requirements | Bedakan “pembeli bisa membuka katalog” dengan “katalog terbuka dalam waktu yang disepakati”. Tentukan cara menguji keduanya. |
| 06 | Latency, Throughput & Availability | Ukur waktu tunggu satu pembeli, jumlah permintaan yang selesai per detik, dan proporsi permintaan yang berhasil dilayani. |
| 07 | Capacity Estimation | Dalam simulasi, 60 orang masing-masing membuka 2 produk dalam 10 detik. Hitung rata-rata 12 permintaan produk per detik. Bandingkan dengan lonjakan jika semua klik terjadi bersamaan. |

**Latihan akhir chapter** — Gambar perjalanan satu klik tanpa melihat contoh. Tentukan target waktu tunggu dan perkiraan beban promo. Apa yang terjadi kalau satu server tak sanggup mengikutinya?

## Chapter 2 · Scalability

Gunakan beban dari EP 07. Bandingkan beberapa cara menambah kapasitas. Ikuti jalur **Client → Load Balancer → Server**. Pada contoh pembacaan katalog, server mengecek cache dan mengambil data dari database jika salinannya belum ada.

| EP | Materi | Demonstrasi dan tujuan belajar |
|---|---|---|
| 08 | Vertical vs Horizontal Scaling | Ulangi promo dengan satu server lebih kuat lalu dua server. Bandingkan waktu tunggu, biaya, dan batas masing-masing pilihan. |
| 09 | Load Balancer | Bagi permintaan ke A dan B. Perlambat A, lalu matikan. Amati efek aturan pembagian dan pemeriksaan kesehatan server. |
| 10 | Stateful vs Stateless | Tambah sepatu lewat A, buka keranjang lewat B. Pindahkan isi keranjang dari memori satu server ke penyimpanan bersama dan ukur tambahan aksesnya. |
| 11 | Caching | Buka produk populer berulang kali. Hitung berapa kali server perlu membaca database sebelum dan sesudah menyimpan salinan. |
| 12 | Cache Invalidation | Turunkan harga dari $100 ke $50. Bandingkan menunggu salinan kedaluwarsa dengan menghapusnya saat harga berubah. |
| 13 | CDN | Ambil foto sepatu dari dua kota. Ikuti perjalanan ke server asal dan ke salinan terdekat. Bedakan foto dari data stok yang cepat berubah. |
| 14 | Rate Limiting | Satu klien membanjiri katalog. Tetapkan batas permintaan per waktu dan lihat dampaknya pada pembeli lain. |

**Latihan akhir chapter** — Pilih perubahan paling sederhana untuk memenuhi target promo. Jelaskan mengapa penambahan server bisa memindahkan antrean ke database.

## Chapter 3 · Data Architecture

Pisahkan kebutuhan katalog, keranjang, stok, dan pesanan. Tentukan data mana yang boleh sedikit tertinggal dan operasi mana yang harus menjaga satu aturan bersama.

| EP | Materi | Demonstrasi dan tujuan belajar |
|---|---|---|
| 15 | SQL vs NoSQL | Susun produk dan varian ukuran sebagai tabel lalu dokumen. Bandingkan cara membaca katalog dan memperbarui stok. |
| 16 | Database Indexing | Cari riwayat pesanan satu pembeli. Bandingkan jumlah baris yang diperiksa dengan biaya ruang dan penulisan indeks. |
| 17 | Database Replication | Ubah harga di sumber utama, lalu baca dari replika yang belum menerima perubahan. Tentukan pembacaan mana yang boleh terlambat. |
| 18 | Partitioning & Sharding | Bagi riwayat pesanan dengan dua pilihan kunci. Amati pembagian beban, bagian yang terlalu sibuk, dan pencarian lintas bagian. |
| 19 | Transactions & ACID | Hentikan proses di antara pencatatan pesanan dan pengurangan stok. Tunjukkan arti empat sifat transaksi pada data yang tersisa. |
| 20 | Race Condition & Concurrency Control | Jawab kasus EP 00. Perlambat dua pembelian ukuran EU 42, lalu bandingkan cek dan tulis terpisah dengan pengurangan stok bersyarat yang atomik. |
| 21 | Strong vs Eventual Consistency | Baca data yang baru diubah dari dua lokasi. Bandingkan kebutuhan daftar rekomendasi dengan keputusan menjual stok terakhir. |
| 22 | CAP Theorem | Putuskan komunikasi antarlokasi. Untuk stok yang sama, bandingkan menolak sementara permintaan dengan tetap menjawab dari data lokal yang mungkin berbeda. |

**Latihan akhir chapter** — Tentukan tempat yang berwenang mengonfirmasi stok. Jelaskan kapan katalog boleh menampilkan salinan lama dan mengapa checkout tetap harus memeriksa stok.

## Chapter 4 · Asynchronous Architecture

Pisahkan konfirmasi pesanan dari pekerjaan susulan. Gambarkan jalur **Order Service → Queue → Worker** di samping jalur jawaban ke pembeli. Ikuti satu nomor pesanan di kedua jalur.

| EP | Materi | Demonstrasi dan tujuan belajar |
|---|---|---|
| 23 | Synchronous vs Asynchronous | Perlambat pengiriman email. Tentukan kapan pembeli bisa mendapat konfirmasi pesanan dan pekerjaan apa yang masih berjalan sesudahnya. |
| 24 | Message Queue | Masukkan pekerjaan lebih cepat daripada kemampuan memprosesnya. Hitung jumlah yang menunggu dan berapa lama antrean pulih. |
| 25 | Background Workers | Tambah pekerja pengirim email. Hentikan satu pekerja di tengah tugas dan periksa apa yang terjadi saat tugas dikirim lagi. |
| 26 | Publish & Subscribe | Terbitkan satu peristiwa pesanan. Ikuti notifikasi dan analitik yang menerima kabar yang sama secara terpisah. |
| 27 | Event-Driven Architecture | Telusuri perubahan status pesanan sampai pengiriman. Tentukan layanan pemilik setiap perubahan dan dampak peristiwa yang terlambat. |
| 28 | Backpressure | Perlambat pemrosesan di ujung jalur. Batasi pekerjaan yang masuk dan bandingkan panjang antrean serta waktu tunggu. |
| 29 | Dead Letter Queue | Pisahkan pesan yang terus gagal setelah batas percobaan. Perbaiki penyebabnya dan tentukan cara memproses ulang dengan aman. |

**Latihan akhir chapter** — Rancang pengiriman konfirmasi tanpa membuat pembeli menunggu email. Tunjukkan bagaimana operator menemukan pekerjaan yang gagal.

## Chapter 5 · Reliability & Fault Tolerance

Matikan satu komponen setiap percobaan. Catat apa yang dilihat pembeli, data yang sudah tersimpan, cara mendeteksi gangguan, dan langkah pemulihan.

| EP | Materi | Demonstrasi dan tujuan belajar |
|---|---|---|
| 30 | Single Point of Failure | Hentikan satu komponen pada peta Vision Store. Tandai fungsi yang ikut berhenti meski komponen lain masih hidup. |
| 31 | Redundancy & Failover | Tambahkan cadangan, matikan komponen utama, dan ukur waktu sampai permintaan kembali terlayani. |
| 32 | Timeout & Retry | Hilangkan balasan setelah pesanan tersimpan. Bedakan kegagalan yang pasti dengan hasil yang belum diketahui. Batasi dan beri jeda pada percobaan ulang. |
| 33 | Idempotency | Kirim ulang pesanan dengan kunci yang sama, lalu buat pesanan baru dengan kunci berbeda. Bandingkan jumlah request dan jumlah pesanan tercatat. |
| 34 | Circuit Breaker | Buat layanan rekomendasi terus gagal. Hentikan panggilan sementara, tampilkan katalog, lalu uji pemulihannya. |
| 35 | Observability | Cari penyebab checkout lambat dengan grafik metrik, catatan kejadian, dan jejak satu permintaan lintas layanan. |
| 36 | Disaster Recovery | Pulihkan toko dari cadangan setelah data rusak. Tentukan berapa lama layanan boleh berhenti dan seberapa banyak data yang dapat dipulihkan. |

**Latihan akhir chapter** — Simulasikan satu transaksi yang kehilangan balasan. Buktikan jumlah pesanan sesudah pemulihan dan jelaskan bukti yang bisa diperiksa tim.

## Chapter 6 · Distributed Systems

Mulai dari aplikasi tunggal. Pertimbangkan pemisahan layanan jika ada kebutuhan yang jelas, lalu hitung biaya koordinasi ketika data dan keputusan tersebar.

| EP | Materi | Demonstrasi dan tujuan belajar |
|---|---|---|
| 37 | Monolith vs Microservices | Bandingkan rilis katalog dan checkout dalam satu aplikasi dengan rilis terpisah. Pertimbangkan kebutuhan tim, skala, dan tambahan komunikasi. |
| 38 | API Gateway | Ikuti satu permintaan masuk menuju layanan yang sesuai. Tentukan tanggung jawab bersama di pintu masuk serta risiko jika pintu itu gagal. |
| 39 | Service Discovery | Ganti lokasi satu replika katalog. Tunjukkan bagaimana layanan lain menemukan tujuan yang masih aktif. |
| 40 | Distributed Transactions | Simpan stok dan pembayaran di layanan berbeda. Putuskan koneksi di tengah checkout lalu telusuri keadaan masing-masing layanan. |
| 41 | Saga Pattern | Saat pembayaran gagal setelah reservasi stok, jalankan tindakan kompensasi dan tunjukkan status yang terlihat selama pemulihan. |
| 42 | Distributed Locking | Dua pekerja mencoba menjalankan tugas yang sama. Uji apa yang terjadi ketika izin pekerja pertama kedaluwarsa saat tugasnya belum selesai. |
| 43 | Leader Election & Consensus | Matikan pemimpin di kelompok tiga replika. Bedakan memilih pemimpin baru dengan menyepakati perubahan yang boleh dianggap tersimpan. |
| 44 | Multi-Region Architecture | Layani pembeli dari dua wilayah dan putuskan hubungan antarkeduanya. Tentukan lokasi baca, lokasi tulis, serta cara pulih saat satu wilayah gagal. |

**Latihan akhir chapter** — Pilih bagian Vision Store yang layak dipisah dan bagian yang tetap bersama. Jelaskan bagaimana menjaga pesanan ketika dua layanan tidak dapat berkomunikasi.

## Chapter 7 · Real-World System Design

Mulai setiap studi kasus dari kebutuhan pengguna dan perkiraan beban. Minta kelas membuat rancangan sederhana, menguji titik lemah, lalu membela satu keputusan dengan bukti.

| EP | Materi | Tantangan rancangan |
|---|---|---|
| 45 | Design a URL Shortener | Buat tautan pendek untuk promo. Cegah benturan kode dan ukur beban saat satu tautan viral. |
| 46 | Design a Notification System | Kirim pembaruan pesanan ke beberapa kanal. Hormati pilihan penerima dan tangani pengiriman ulang. |
| 47 | Design a Chat Application | Kirim pesan antara pembeli dan penjual. Pertahankan urutan percakapan ketika salah satu perangkat sempat offline. |
| 48 | Design a Video Streaming Platform | Ikuti video ulasan dari unggahan hingga pemutaran. Rancang pemrosesan dan distribusi saat kualitas koneksi berubah. |
| 49 | Design a Payment System | Telusuri satu pembayaran dengan konfirmasi terlambat. Hindari pencatatan ganda dan cocokkan kembali catatan antarsistem. |
| 50 | Design Vision Store at Scale | Kembali ke promo EP 00. Rancang alur katalog hingga checkout, simulasikan lonjakan dan satu kegagalan, lalu pertahankan pilihan arsitektur. |

**Proyek akhir** — Bandingkan peta awal dan peta akhir Vision Store. Penonton menunjukkan kebutuhan, asumsi beban, alur baca dan tulis, titik kegagalan, serta satu alternatif yang ditinggalkan beserta alasannya. Periksa kembali bahwa sepasang sepatu terakhir hanya menghasilkan satu konfirmasi pembelian yang sah.

## Kelas lain di System Vision

Sembilan kelas berikut berdiri sendiri. Urutan di dalam setiap kelas masih berupa rancangan. Penonton bisa langsung memulai kelas System Design.

| Kelas | Urutan materi | Contoh latihan |
|---|---|---|
| Programming Fundamentals | Variabel → kondisi → perulangan → fungsi → struktur data | Hitung ongkir gratis dari isi keranjang, termasuk nilai tepat $50. |
| Data Structures & Algorithms | Pencarian linear → pengurutan → binary search → hash map → kompleksitas | Cari kategori nomor 17 dan hitung perbandingan pada daftar acak dan terurut. |
| Networking & Web | IP → DNS → paket → TCP → TLS → HTTP | Pisahkan waktu mencari alamat, membuka koneksi, dan menerima data pada contoh HTTPS melalui TCP. |
| Frontend Engineering | DOM → event loop → render → state → aksesibilitas → performa | [Pilot Live Search](#frontend-engineering--live-search) membahas balasan yang tiba di luar urutan. |
| Backend Engineering | API → validasi → autentikasi → otorisasi → retry → worker | Periksa siapa yang boleh melihat pesanan Andi. |
| Database | Relasi → indeks → query plan → transaksi → isolasi → replikasi | Telusuri biaya pembacaan dan penulisan riwayat pesanan. |
| DevOps & Kubernetes | Image → container → Pod → Deployment → Service → readiness → autoscaling | Matikan satu replika dan bedakan penggantian Pod dari pengalihan trafik. |
| Artificial Intelligence | Token → konteks → embedding → retrieval → RAG → evaluasi | Telusuri sumber katalog yang dipakai asisten saat menyebut harga. |
| Agent Orchestration | Tool calling → alur kerja → routing → state → persetujuan → evaluasi biaya dan hasil | Pisahkan usulan pesanan dari aksi yang perlu persetujuan pembeli. |

### Frontend Engineering · Live Search

**Cari sepatu lari, kok muncul sepatu futsal?** Pilot The Classroom ini masuk kelas **Frontend Engineering**. Nomor urutnya di kelas tersebut belum ditetapkan. Materi tersedia di [Director ID 07](http://localhost:3000/prototype/director/07/), dengan [naskah lengkap](episodes/07-hasil-pencarian.md) dan [versi singkat](episodes/07-sepatu-futsal.md).

Kelas menentukan balasan mana yang boleh mengubah layar. Cocokkan Request ID lokal, balik urutan balasan, lalu kosongkan kolom pencarian. Bandingkan peran debounce dan pemeriksaan ID. Di kelas System Design, **EP 07 membahas Capacity Estimation** dan **EP 20 membahas Race Condition pada stok bersama**.

## Cara belajar sambil mengajar

1. Tulis jawaban awal dari ingatan. Tandai bagian yang belum bisa dijelaskan tanpa jargon.
2. Periksa mekanisme lewat dokumentasi primer atau percobaan kecil. Simpan sumber dan asumsi di catatan produksi.
3. Buat satu prediksi yang bisa keliru. Tunjukkan bukti sebelum menyebut istilahnya.
4. Setelah rekaman, jelaskan kembali tanpa naskah. Catat satu kondisi yang membuat kesimpulan berubah.
5. Setelah tayang, pakai pertanyaan dan retensi penonton untuk memilih pengulangan atau topik berikutnya.

Lihat [panduan produksi The Classroom](../PLAN.md#11-the-classroom) untuk narasi, papan hologram, komposisi kamera, suara, dan OBS.
