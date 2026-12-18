# Kurikulum channel Scale Lab

Buka dengan trailer Vision Store, lalu ikuti perjalanan satu klik. Setelah empat episode pertama, pilih cabang sesuai pertanyaan penonton. Setiap playlist punya titik masuk sendiri. Nomor setelah 07 masih usulan produksi. Ikuti [acuan diksi, tempo narasi dan animasi khas](../PLAN.md#acuan-wajib-mulai-episode-03) serta [kontinuitas visual dan slow motion](../PLAN.md#acuan-tambahan-mulai-episode-05).

## Musim pembuka · Di balik pesanan Andi

| Episode | Pertanyaan penonton | Demonstrasi dan target pemahaman |
|---|---|---|
| [00 · Trailer](episodes/00-kenapa-system-design.md) | Sepasang sepatu, kok dua pembeli dapat konfirmasi? | Perlihatkan masalah stok, peta sistem yang bertumbuh, lalu perbaiki cara memesan stok terakhir. |
| [01 · Satu klik](episodes/01-kamu-klik-website.md) | Kok harga di dua HP beda? | Ikuti satu request dan response. Penonton bisa menjelaskan kenapa layar yang sudah terbuka masih menampilkan harga lama. |
| [02 · Kapasitas](episodes/02-satu-server.md) | Satu server cukup nggak? | Ulangi enam pesanan dengan satu dan dua server. Bedakan waktu menunggu dan waktu memproses. |
| [03 · Load Balancer](episodes/03-load-balancer.md) | Udah punya dua server, kok masih lemot? | Ikuti enam orang yang buka katalog saat A lambat. Bandingkan siapa yang masih menunggu dengan Round Robin dan Least Connections. Tunjukkan fungsi Health Check saat A mati. [Versi singkat](episodes/03-bagi-tugas.md). |
| [04 · State](episodes/04-state.md) | Kok isi keranjang Andi hilang pas refresh? | Tulis di memori A, baca dari B, lalu ulangi dengan penyimpanan bersama. Jelaskan biaya akses tambahan. [Versi singkat](episodes/04-keranjang.md). |
| [05 · Database](episodes/05-stok-terakhir.md) | Sepasang sepatu, kok dua orang berhasil pesan? | Putar balik dua konfirmasi. Perlambat dua pembacaan stok dan dua penulisan nol. Ulangi dengan pengurangan bersyarat yang atomik. [Versi singkat](episodes/05-dua-konfirmasi.md). |
| [06 · Backend](episodes/06-pesanan-dobel.md) | Tombolnya kepencet dua kali, pesanannya dobel? | Hilangkan balasan pertama. Ulangi dengan kunci yang sama, lalu gunakan kunci baru untuk pesanan berikutnya. [Versi singkat](episodes/06-satu-ketukan.md). |
| [07 · Frontend](episodes/07-hasil-pencarian.md) | Cari sepatu lari, kok muncul sepatu futsal? | Kenali Race Condition di frontend saat live search. Bandingkan dengan masalah stok di Episode 05. Gunakan Request ID lokal agar hanya hasil pencarian terbaru yang mengubah layar. [Versi singkat](episodes/07-sepatu-futsal.md). |
| 08 · Cache | Harga lama masih muncul setelah refresh? | Bandingkan salinan layar di 01 dengan cache di server. Simpan promo, lalu hapus entri lama dan ulangi request. |

## Jalur lanjutan

| Playlist | Urutan materi | Kasus pembuka dan bukti di layar |
|---|---|---|
| Dasar programming | Variabel → kondisi → perulangan → fungsi → struktur data | Hitung ongkir gratis dari isi keranjang. Tunjukkan nilai setiap langkah, termasuk batas tepat $50. |
| Algoritma | Pencarian linear → pengurutan → binary search → hash map → kompleksitas | Cari kategori nomor 17. Hitung perbandingan pada daftar acak dan terurut, termasuk syarat pengurutan. |
| Jaringan dan web | IP → DNS → paket → TCP → TLS → HTTP | Ketik alamat Vision Store. Pisahkan waktu mencari alamat, membuka koneksi, dan menerima data pada contoh HTTPS melalui TCP. |
| Frontend | DOM → event loop → render → state → aksesibilitas → performa | Tombol tambah terasa macet. Lihat tugas panjang menahan pembaruan layar, lalu pecah pekerjaannya. |
| Backend | API → validasi → autentikasi → otorisasi → retry → worker | Andi bisa lihat pesanan siapa? Perlihatkan beda pemeriksaan identitas dan izin akses. |
| Database | Relasi → indeks → query plan → transaksi → isolasi → replikasi | Temukan riwayat Andi. Bandingkan baris yang dibaca sebelum dan sesudah indeks serta biaya saat menulis. |
| System design | Estimasi beban → cache → antrean → backpressure → konsistensi → sharding | Promo viral. Ubah satu batas layanan tiap putaran dan tunjukkan ke mana antrean berpindah. |
| DevOps dan Kubernetes | Image → container → Pod → Deployment → Service → readiness → autoscaling | Matikan satu replika saat flash sale. Bedakan penggantian Pod dari pengalihan trafik. |
| AI | Token → konteks → embedding → retrieval → RAG → evaluasi | Asisten salah menyebut harga. Tampilkan sumber katalog yang diambil dan ukur jawaban dengan kumpulan pertanyaan yang sama. |
| Agent orchestration | Tool calling → alur kerja → routing → state → persetujuan → evaluasi biaya dan hasil | Asisten menyusun pesanan. Bandingkan satu alur sederhana dengan beberapa agen. Pisahkan usulan dari aksi yang perlu persetujuan. |

## Cara belajar sambil mengajar

1. Tulis jawaban awal dari ingatan. Tandai bagian yang belum bisa dijelaskan tanpa jargon.
2. Periksa mekanisme lewat dokumentasi primer atau percobaan kecil. Simpan sumber dan asumsi di catatan produksi.
3. Buat satu prediksi yang bisa keliru. Tunjukkan bukti sebelum menyebut istilahnya.
4. Setelah rekaman, jelaskan kembali tanpa naskah. Catat satu kondisi yang membuat kesimpulan berubah.
5. Setelah tayang, pakai pertanyaan dan retensi penonton untuk memilih pengulangan atau topik berikutnya.
