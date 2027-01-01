# Kurikulum System Vision

**System Vision** adalah channel edukasi teknologi. Kelas pertamanya, **System Design — From Fundamentals to Advanced**, terdiri dari **17 episode (00–16)** yang mencakup satu pengantar dan lima babak. Vision Store, toko sepatu online, menjadi studi kasus utama. [Kelas lain](#kelas-lain-di-system-vision) punya silabus dan nomor episode sendiri.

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

**EP 00 · Pengantar** · [What is System Design?](episodes/system-design/00-what-is-system-design.md) · [Singkat](episodes/system-design/00-peta-kelas.md) · [Director](http://localhost:3000/prototype/director/sd-00/)

Perlihatkan peta lengkap Vision Store, lalu bangun ulang dari satu HP dan satu server. Setelah pengantar, tiap episode mengikuti satu kejadian di toko. Angka pengguna menggambarkan pertumbuhan toko dalam cerita. Kebutuhan teknis tiap sistem bergantung pada beban yang sebenarnya.

### Babak 1 · Toko baru buka · Ratusan pengguna

| EP | Kejadian di Vision Store | Yang dipelajari |
|---|---|---|
| 01 | Pembeli membuka katalog | Request dan response |
| 02 | Pembeli mengetik nama toko | DNS |
| 03 | Server di-restart, pesanan hilang | Database |

### Babak 2 · Promo pertama · Ribuan pengguna

| EP | Kejadian di Vision Store | Yang dipelajari |
|---|---|---|
| 04 | Satu server kewalahan | Replica server dan load balancer |
| 05 | Katalog yang sama dibaca terus | Cache |
| 06 | Foto sepatu lambat muncul | CDN |

### Babak 3 · Pesanan mulai bermasalah · Puluhan ribu pengguna

| EP | Kejadian di Vision Store | Yang dipelajari |
|---|---|---|
| 07 | Dua orang membeli sepasang sepatu terakhir | Transaction dan race condition |
| 08 | Request pembayaran yang sama terkirim dua kali | Idempotency agar pesanan tidak dobel |
| 09 | Pembeli menunggu email terkirim | Queue dan worker |

### Babak 4 · Saat ada yang rusak · Ratusan ribu pengguna

| EP | Kejadian di Vision Store | Yang dipelajari |
|---|---|---|
| 10 | Payment gateway lama merespons | Timeout dan retry |
| 11 | Ada yang mengirim notifikasi pembayaran palsu | Verifikasi webhook |
| 12 | Database utama mati | Replica database dan failover |

### Babak 5 · Menuju jutaan pengguna

| EP | Kejadian di Vision Store | Yang dipelajari |
|---|---|---|
| 13 | Satu database utama tidak lagi cukup untuk menyimpan data dan menangani penulisan | Sharding |
| 14 | Bot membanjiri toko dengan request | Rate limiting |
| 15 | Toko lambat, tim belum tahu bagian mana yang bermasalah | Monitoring dan observability |
| 16 | Banyak tim kesulitan mengubah satu aplikasi yang sama | Monolith vs microservices |

### Bahan produksi

- EP 01 · [Client, Server, Request & Response](episodes/system-design/01-client-server-request-response.md) · [Singkat](episodes/system-design/01-dua-harga.md) · [Director](http://localhost:3000/prototype/director/sd-01/)
- EP 02 · [How the Internet Works](episodes/system-design/02-how-the-internet-works.md) · [Singkat](episodes/system-design/02-ttl.md) · [Director](http://localhost:3000/prototype/director/sd-02/)
- EP 03 · Siapkan contoh pesanan yang hilang saat server di-restart. Sesuaikan pengantar EP 03 di penutup EP 02 sebelum rekaman. [Naskah API](episodes/system-design/03-api-communication.md) dan [versi singkatnya](episodes/system-design/03-halaman-kosong.md) masih memakai penomoran lama.
- EP 09 · Gunakan kembali [eksperimen email](episodes/system-design/arsip/00-orientasi-email.md) untuk membandingkan checkout dengan dan tanpa antrean.

Lihat [pemetaan ID Director](../PLAN.md#pemetaan-materi-lama) untuk menggunakan kembali simulasi dan [arsip silabus 51 episode](kurikulum-51-episode.md) untuk materi tambahan.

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

Kelas menentukan balasan mana yang boleh mengubah layar. Cocokkan Request ID lokal, balik urutan balasan, lalu kosongkan kolom pencarian. Bandingkan peran debounce dan pemeriksaan ID. Di kelas System Design, **EP 07 membahas race condition pada stok bersama**.

## Cara belajar sambil mengajar

1. Tulis jawaban awal dari ingatan. Tandai bagian yang belum bisa dijelaskan tanpa jargon.
2. Periksa mekanisme lewat dokumentasi primer atau percobaan kecil. Simpan sumber dan asumsi di catatan produksi.
3. Buat satu prediksi yang bisa keliru. Tunjukkan bukti sebelum menyebut istilahnya.
4. Setelah rekaman, jelaskan kembali tanpa naskah. Catat satu kondisi yang membuat kesimpulan berubah.
5. Setelah tayang, pakai pertanyaan dan retensi penonton untuk memilih pengulangan atau topik berikutnya.

Lihat [panduan produksi The Classroom](../PLAN.md#11-the-classroom) untuk narasi, papan hologram, komposisi kamera, suara, dan OBS.
