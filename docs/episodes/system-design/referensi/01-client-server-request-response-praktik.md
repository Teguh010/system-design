# System Design · EP 01 · Client, Server, Request & Response

**Versi alternatif · Praktik di papan** · [Versi sebelumnya](01-client-server-request-response.md)

Bacakan paragraf kutipan. Teks miring berisi arahan untuk pengajar. Naskah ini belum dibagi menjadi beat.

## 01 · Menyusun katalog Vision Store

*Tatap kamera. Buka Vision Store di HP Andi. Tampilkan dua kartu sepatu dengan gambar, nama, dan harga. Buka ruang di samping HP untuk menggambar.*

> Oke, hari ini kita belajar cara client dan server berkomunikasi. Kita akan bikin satu halaman sederhana, yaitu katalog sepatu Vision Store.

> Saya biasanya mulai dari satu kartu dulu. Di sini saya tandain bagian yang perlu kita ambil dari server.

*Lingkari gambar, nama Vision One, dan $100. Salin ketiganya ke papan. Sisakan bingkai kartu di HP.*

> Ada gambar, nama sepatu, dan harga. Urusan warna tulisan dan posisi gambar bisa kita atur sendiri di halaman.

## 02 · Menggambar jalur data

*Pukul 09.00. Klik View Catalog. Gambar panah dari browser ke server. Tambahkan label setelah perannya dijelaskan.*

> Saya klik View Catalog di HP Andi. Browser Andi minta daftar produk. Yang minta layanan kita sebut client. Program Vision Store yang melayani permintaan itu kita sebut server.

*Tambahkan database dan panah kedua. Geser sorotan dari panah pertama ke panah kedua.*

> Sekarang program Vision Store minta data ke database. Di jalur yang ini, program yang sama berperan sebagai client.

> Jadi kalau kalian lagi gambar sistem, baca satu panah dulu. Siapa yang minta, siapa yang melayani.

## 03 · Menulis HTTP request

*Perbesar panah browser ke server. Tulis HTTP · Hypertext Transfer Protocol. Susun GET dan /products satu per satu.*

> Untuk komunikasi antara browser dan server, kita pakai HTTP. HTTP itu protokol, yaitu aturan yang dipakai kedua pihak buat menyusun dan membaca pesan.

> Pesan permintaan dari client namanya HTTP request. Buat katalog kita, saya tulis GET, lalu slash products.

> GET itu method. Kita pakai GET buat ngambil data. Slash products itu path. Di Vision Store, path ini mengarah ke daftar produk.

*Tulis GET /products/1 di bawah GET /products. Lingkari angka 1.*

> Untuk halaman detail, kita cukup ambil satu produk. Misalnya Vision One, ID-nya satu. Method-nya tetap GET, path-nya jadi slash products slash satu.

*Latihan singkat. Tampilkan Vision Lite dengan ID 2. Sisakan tempat kosong di baris ketiga.*

> Sekarang giliran kalian. Coba tulis method dan path buat ambil detail Vision Lite. ID produknya dua.

*Jeda tiga detik, lalu tulis GET /products/2.*

> GET slash products slash dua. Polanya sama, tinggal ganti ID produknya.

## 04 · Memakai HTTP response untuk mengisi kartu

*Kembali ke GET /products. Tampilkan header Accept: application/json. Ikuti request sampai server membaca database. Buka balasan di sebelah request.*

> Kita balik ke request katalog. Saya tambahin satu header, namanya Accept. Lewat header ini browser ngasih tahu server kalau dia bisa menerima data dalam format JSON.

> Server baca daftar produk dari database, lalu kirim balasan. Balasan ini namanya HTTP response.

*Sorot 200 OK, lalu pasangkan Accept di request dengan Content-Type di response.*

> Dua ratus ini status code. Artinya permintaan kita berhasil. Header Content-Type memberi tahu kita format data yang dikirim server. Di sini formatnya JSON.

*Buka body. Tampilkan daftar dua produk. Hubungkan satu objek ke satu kartu, lalu perbesar objek Vision One.*

> Kita buka body, bagian yang berisi datanya. JSON itu format teks buat menyusun data. Kurung siku ini membungkus satu daftar. Di dalamnya ada dua objek, masing-masing mewakili satu sepatu.

> Kita ambil objek pertama. Name buat nama sepatu, image buat alamat gambarnya, price buat harga. Price ini kita sebut key. Angka seratus di sebelahnya kita sebut value.

*Isi kedua kartu di HP. Ganti tampilan dari dua kolom ke satu kolom. Pertahankan body di samping HP.*

> Katalognya udah jadi. Saya ubah jadi satu kolom supaya gambarnya lebih besar. Kita masih bisa pakai data tadi, jadi browser nggak perlu minta daftar produk lagi.

## 05 · Membaca request di browser dan terminal

*Rekam layar terpisah. Buka halaman demo lokal dan DevTools → Network → Fetch/XHR. Bersihkan daftar, klik Send request again, lalu pilih request ke /products/1.*

> Kita latihan baca HTTP langsung di browser. Saya pakai DummyJSON, API publik buat latihan. Saya buka tab Network dan klik tombol ini sekali.

> Klik baris yang baru muncul. Di Headers ada alamat lengkap, method, dan status balasannya. Di tab Response ada isi body-nya.

*Sorot title dan price. Cocokkan dengan tampilan halaman. Jalankan perintah terminal di catatan produksi.*

> Di Vision Store tadi kita pakai name. Di sini namanya title. Makanya, sebelum bikin kartu produk, saya cek dulu nama yang dipakai API-nya.

> Saya juga bisa minta produk yang sama dari terminal. Kali ini curl yang jadi client. Saya ambil title dan price buat kita bandingin sama yang di browser.

## 06 · Memperbarui harga di katalog

*Kembali ke dua kartu yang sudah terisi. Biarkan katalog Andi tetap terbuka. Tampilkan harga di HP dan database sepanjang percobaan.*

> Katalog Andi masih pakai data yang diambil jam sembilan pagi. Selama halaman ini nggak menerima data baru, harganya akan tetap seratus dolar.

*Pukul 12.00. Di halaman admin, Sarah mengubah harga Vision One menjadi $50. Ikuti panah Save dan balasannya.*

> Jam dua belas, Sarah, pengelola toko, mulai promo. Dia turunin harga Vision One jadi lima puluh dolar.

> Ikuti panah baliknya. Setelah menyimpan harga baru, server ngirim konfirmasi ke halaman admin Sarah. Selama langkah ini, browser Andi nggak menerima pesan apa pun.

*Pukul 12.05. Alex membuka katalog. Sejajarkan dua baris GET /products beserta waktu, status, dan price. Klik Refresh di katalog Andi untuk menambah baris ketiga.*

> Lima menit kemudian, Alex buka katalog dan dapat harga lima puluh dolar. Saya klik Refresh di HP Andi. Sekarang Andi juga dapat lima puluh.

> Ketiga request ini sama-sama dapat status dua ratus. Artinya berhasil. Untuk tahu harga yang diterima tiap HP, saya perlu lihat waktu request dan nilai price di masing-masing response.

## 07 · Menentukan kapan harga perlu diperbarui

*Tatap kamera. Di papan, tulis dua kebutuhan secara bergantian. Mulai dengan “Show the current price before payment”.*

> Sekarang kita tentuin kapan katalog perlu diperbarui. Kita mulai dari kebutuhan sederhana. Sebelum pembeli setuju bayar, dia harus lihat harga yang berlaku.

> Untuk itu, server baca ulang harga waktu checkout. Di katalog, harga diperbarui waktu pembeli buka atau refresh halaman.

> Ada risikonya. Andi lihat seratus dolar, ngerasa kemahalan, terus tutup halaman. Padahal sepatunya lagi diskon.

*Ganti kebutuhan menjadi “Update open catalogs automatically”. Tampilkan satu HP mengirim GET /products berulang kali.*

> Kalau Sarah pengin harga promo ikut muncul di katalog yang udah terbuka, kita bisa pakai polling. Browser otomatis ngirim request secara berkala, misalnya tiap sepuluh detik.

*Peragakan satu pengecekan pukul 11.59.59, promo pukul 12.00.00, lalu pengecekan berikutnya pukul 12.00.09.*

> Di sini promo mulai satu detik setelah browser ngecek harga. Andi masih nunggu sembilan detik sampai pengecekan berikutnya.

*Latihan hitung. Tulis 10,000 phones × 1 request / 10 s.*

> Coba hitung bebannya. Sepuluh ribu HP, masing-masing ngirim satu request tiap sepuluh detik. Rata-rata berapa request per detik?

*Jeda tiga detik. Bagi rata request ke sepuluh kolom detik, lalu kumpulkan semuanya di kolom pertama.*

> Seribu request per detik. Kalau semua HP mulai barengan, sepuluh ribu request bisa masuk dalam satu detik. Rata-ratanya sama, tapi beban puncaknya beda.

*Tatap kamera. Kembali ke kebutuhan pertama dan tampilkan kartu keputusan.*

> Untuk kebutuhan awal tadi, saya pilih cek ulang saat checkout. Kita bisa hemat rata-rata seribu request per detik di simulasi ini. Konsekuensinya, sebagian pembeli bisa kelewatan promo.

## 08 · Penutup

*Kembali ke kartu produk yang digambar di awal. Tunjuk GET /products, price, lalu $50 di HP.*

> Dari satu kartu sepatu, kita belajar menyusun request, memakai data dari response, lalu menentukan kapan data perlu diambil lagi. Di langkah terakhir itu kita udah mulai latihan System Design.

> Untuk latihan, saya ubah satu syarat. Harga promo harus kelihatan dalam lima detik. Kalau pakai polling, kalian akan ngecek harga berapa detik sekali? Tulis di komentar. Sisakan waktu buat nunggu balasannya juga, ya.

*Sorot nama domain visionstore.example pada alamat lengkap katalog.*

> Hari ini kita pakai bagian slash products. Di episode berikutnya kita geser sedikit ke kiri, ke nama websitenya. Kita pelajari cara browser menemukan alamat IP server, lalu kita coba pindahin Vision Store ke server baru.

---

### Catatan produksi

- **Cakupan.** Versi ini memakai dua latihan terbimbing. Tampilkan jawaban setelah jeda. Biarkan harga di kedua HP terbaca selama percobaan promo.
- **Data di papan.** Gunakan contoh di bawah sebagai body katalog. Satu objek menjadi satu kartu. Pakai aset sepatu yang sudah ada. Permintaan file gambar dan cache dibahas terpisah.
- **Demo.** Buka [halaman demo](http://localhost:3000/prototype/product-demo.html). Gunakan nilai asli dari DummyJSON. ID 1 di layanan tersebut mengikuti katalog DummyJSON sendiri.
- **Waktu.** Untuk bagian 07, ulangi percobaan dari sebelum promo. Bedakan selang pengecekan dengan waktu sampai harga tampil. Latihan penutup perlu menyisakan waktu untuk perjalanan request, pemrosesan server, dan pembaruan layar.
- **Kartu keputusan.** Tampilkan `Decision · No catalog polling`, `Why · Current price required at checkout`, `Cost · Shoppers may miss a sale`, dan `Guard · Recheck and show the price before payment`.

```json
[
  {"id": 1, "name": "Vision One", "image": "/images/one.webp", "price": 100},
  {"id": 2, "name": "Vision Lite", "image": "/images/lite.webp", "price": 80}
]
```

Perintah untuk demonstrasi terminal di bagian 05.

```bash
curl -s https://dummyjson.com/products/1 | jq '{title, price}'
```
