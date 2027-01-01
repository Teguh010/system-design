# System Design · EP 01 · Client, Server, Request & Response

**Naskah referensi untuk review.** Belum dibagi menjadi beat. Bacakan hanya paragraf kutipan. Teks miring berisi arahan untuk pengajar.

**Tujuan episode.** Penonton bisa membaca satu pertukaran HTTP, melacak asal harga di layar, dan menjelaskan biaya menjaga harga tetap baru.

## 01 · Dari mana harga di layar berasal?

*Tampilkan Vision One di HP Andi. Lingkari $100.*

> Ini Vision Store, toko sepatu online yang kita pakai sepanjang kelas ini. Di episode sebelumnya kita lihat kenapa stok di HP bisa ketinggalan. Kalau harga, gimana?

> Di HP Andi, sepatu ini harganya seratus dolar. Kalau saya turunin harganya sekarang, kapan Andi bisa lihat harga baru?

> Kita ikuti satu klik buat lihat gimana client dan server berkomunikasi.

## 02 · Siapa client, siapa server?

*Putar balik ke pukul 09.00. Klik View Catalog. Sorot browser dan server sesuai arah panah. Hentikan pesan sebelum sampai.*

> Begitu saya klik View Catalog, browser Andi minta daftar produk. Yang minta layanan kita sebut client. Program Vision Store yang melayani permintaan itu kita sebut server.

> Nanti perhatiin program yang di tengah ini, ya. Sebentar lagi dia juga bakal jadi client.

## 03 · Cara membaca HTTP request

*Buka pesan. Tampilkan HTTP · Hypertext Transfer Protocol, lalu GET /products.*

> Gimana browser bilang ke server, “Tolong kirimin daftar sepatu”? Keduanya pakai HTTP, yaitu aturan buat menyusun dan membaca pesan. Aturan kayak gini kita sebut protokol.

> HTTP request itu pesan dari client yang ngasih tahu server apa yang diminta. Kita baca contoh di layar.

*Lingkari GET dan garis bawahi /products. Tampilkan GET /products/1 di bawahnya.*

> Coba baca dua request ini. Method-nya sama, GET. Artinya kita mau ngambil data. Yang beda bagian setelahnya, namanya path.

> Di Vision Store, slash products buat ngambil daftar produk. Tambahin slash satu, sekarang yang diminta cuma produk dengan ID satu.

*Sisakan GET /products. Buka header Accept: application/json.*

> Request juga bisa bawa informasi tambahan lewat header. Misalnya, lewat Accept ini browser bilang, “Saya bisa terima datanya dalam format JSON.”

> Nah, di request katalog tadi, ada angka seratus dolar nggak?

*Tebakan 1. Jeda tiga detik.*

> Nggak ada. Browser cukup minta daftar produk. Harganya baru kita dapat dari balasan server.

## 04 · Cara membaca HTTP response

*Lanjutkan request. Sorot panah dari server ke database, lalu baris Vision One.*

> Sekarang program Vision Store minta data ke database. Ingat tadi saya bilang dia bakal jadi client? Ini momennya. Programnya sama, perannya berubah tergantung siapa yang diajak berkomunikasi.

> Di database, harga Vision One seratus dolar. Sarah, pengelola toko, udah masukin harga ini tadi pagi.

*Buka balasan bertahap. Tampilkan 200 OK, Content-Type: application/json, lalu satu produk dari daftar.*

> Balasan server untuk request tadi disebut HTTP response. Ada tiga bagian yang saya lihat.

> Pertama, status code. Dua ratus berarti request kita berhasil.

> Kedua, header Content-Type. Tadi lewat Accept, browser bilang format apa yang bisa dia terima. Sekarang lewat Content-Type, server ngasih tahu format yang benar-benar dia kirim.

> Ketiga, body. Di sinilah daftar produknya. JSON itu format teks untuk menyusun data. Kita baca satu pasangan key dan value di sini. Key-nya price, artinya harga. Value-nya seratus.

*Pindahkan nilai 100 ke kartu produk. Baru munculkan tanda dolar.*

> Tanda dolarnya dari mana? Kode halaman kita yang nambahin. Server ngirim angka, aplikasi yang ngatur cara menampilkannya.

## 05 · Kenapa dua HP bisa menampilkan harga berbeda?

*Biarkan katalog Andi terbuka. Pukul 12.00, klik Save di halaman admin Sarah. Ikuti perubahan hingga database. Tutup harga di HP Andi.*

> Jam dua belas, Sarah mulai promo. Harga di database udah turun jadi lima puluh dolar.

*Pukul 12.05, Alex membuka katalog. Ikuti GET /products sampai muncul $50.*

> Lima menit kemudian, Alex buka katalog dan dapat harga promo. Kalau kita balik ke HP Andi, berapa harganya sekarang?

*Tebakan 2. Jeda tiga detik. Buka $100. Tarik kedua harga ke waktu masing-masing response.*

> Masih seratus. Lihat, Andi dapat harga jam sembilan pagi. Alex dapat harga setelah promo mulai.

*Putar ulang hanya langkah Save. Ikuti panah balik sampai ke halaman admin Sarah.*

> Waktu Sarah klik Save, siapa yang dapat balasan? Sarah. Ada pesan baru yang sampai ke HP Andi? Nggak ada.

> Itu sebabnya dua HP ini bisa beda. Response Andi berisi harga waktu server menjawab tadi pagi. Isinya nggak ikut berubah saat Sarah mengubah database.

*Klik Refresh di dalam katalog. Tunjukkan GET /products, balasan baru, lalu $50.*

> Begitu Andi minta katalog lagi, barulah browser dapat harga baru dan memperbarui layar.

## 06 · Apa yang bisa kita buktikan di DevTools?

*Rekam layar terpisah. Buka halaman demo dan DevTools → Network → Fetch/XHR. Bersihkan daftar. Klik Send request again. Pilih /products/1.*

> Kita coba di API latihan bernama DummyJSON. Satu baris di Network ini mewakili satu request. Di Headers kita bisa lihat method, alamat tujuan, dan status balasannya.

*Buka Response. Cocokkan price dengan harga di layar. Lalu jalankan dua perintah terminal di catatan produksi.*

> Di tab Response ada body-nya. Ketemu price? Sekarang saya minta produk yang sama pakai curl lewat terminal. Tanpa buka halaman tokonya pun kita bisa dapat harga yang sama.

*Kembali ke Vision Store. Tahan $100 di layar. Bandingkan dua response untuk produk yang sama setelah promo. Keduanya berstatus 200.*

> Kalau Andi lapor harganya salah, saya cek response yang dipakai halaman ini. Kalau isinya masih seratus, saya cek kapan browser minta data dan harga berapa yang dibaca server.

> Kalau isinya udah lima puluh tapi layar masih seratus, saya cek kode yang memperbarui kartu produk.

> Dua-duanya bisa dapat status dua ratus. Request berhasil, tapi kita masih perlu ngecek apakah harga yang tampil udah benar.

## 07 · Berapa biaya mengecek harga otomatis?

*Mulai percobaan baru. Tunjukkan pengecekan pukul 11.59.59, promo pukul 12.00.00, lalu pengecekan pukul 12.00.09.*

> Sarah pengin pembeli lihat promo tanpa refresh. Kita coba polling. Artinya, browser otomatis ngirim request berulang kali dengan selang waktu tertentu. Di sini tiap sepuluh detik.

> Lihat jamnya. Promo mulai satu detik setelah browser ngecek harga. Andi masih harus nunggu sembilan detik sampai pengecekan berikutnya.

*Tampilkan 10,000 phones dan 1 request / 10 s per phone.*

> Kalau sepuluh ribu HP ngecek tiap sepuluh detik, rata-rata berapa request per detik yang masuk ke server?

*Tebakan 3. Jeda tiga detik. Bagi rata 10.000 request ke sepuluh kolom detik, lalu kumpulkan semuanya di detik pertama.*

> Sepuluh ribu dibagi sepuluh, seribu request per detik. Tapi kalau semua HP ngecek barengan, sepuluh ribu request bisa masuk dalam satu detik. Rata-ratanya sama, lonjakannya beda.

*Tatap kamera. Tampilkan kartu keputusan. Bandingkan $100 di katalog dengan $50 saat checkout.*

> Makanya saya tanya Sarah dulu, “Kapan pembeli wajib lihat harga terbaru?” Kalau cukup sebelum setuju bayar, saya pilih nggak pakai polling di katalog. Harga jarang berubah, jadi kita bisa hemat banyak request.

> Risikonya, Andi lihat seratus dolar, ngerasa kemahalan, terus pergi. Padahal lagi diskon. Kalau dia lanjut ke checkout, server cek ulang harga di database dan kita tunjukin harga lima puluh dolar sebelum Andi bayar.

## 08 · Penutup

*Tunjuk jalur request dan response, lalu kembali ke jam polling.*

> Jadi, request ngasih tahu server apa yang diminta. Response membawa hasilnya. Seberapa sering aplikasi perlu minta data baru? Itu keputusan System Design yang kita ambil berdasarkan kebutuhan pembeli dan beban server.

> Kalau promonya cuma satu menit, kalian masih pilih nunggu sampai checkout? Tulis alasannya di komentar.

*Sisakan visionstore.example di layar. Munculkan server lama dan server baru.*

> Satu hal yang tadi kita lewatin. Andi cuma ngetik nama website. Gimana browser tahu harus menghubungi server yang mana?

> Di episode berikutnya, saya pindahin Vision Store ke server baru. Alex bisa buka tokonya, Andi malah gagal. Kita bahas kenapa di episode How the Internet Works.

---

### Catatan produksi

- **Kontinuitas.** Pukul 09.00 adalah contoh waktu Andi membuka katalog. Saat Sarah menyimpan harga, bedakan jalur balasan ke halaman admin dari jalur katalog. Baru perbarui kartu Andi saat browser memproses balasan baru.
- **HTTP.** Tampilkan ringkasan pesan, dengan `GET /products` dan `Accept: application/json` di sisi request. Di sisi response, tampilkan `200 OK`, `Content-Type: application/json` dan satu cuplikan objek produk `{"name":"Vision One","price":100}`. Bedakan status dari body. Saat memakai DevTools, ikuti tampilan protokol yang benar-benar muncul.
- **Batas simulasi.** Tiap permintaan katalog membaca database. Belum ada cache, pembaruan otomatis atau koneksi untuk mengirim perubahan ke pembeli. Cache dibahas di EP 11–12. Contoh jam polling merupakan percobaan tersendiri, terpisah dari riwayat request pukul 09.00 dan 12.05.
- **Demo.** Gunakan [halaman demo lokal](http://localhost:3000/prototype/product-demo.html). DummyJSON mengembalikan satu produk dengan `title` dan `price`. Cocokkan nilai yang tampil saat merekam. Dua kasus harga $100 dan $50 setelah demo memakai simulasi Vision Store.
- **Tebakan.** Hanya bagian 03, 05, dan 07 mendapat jeda tiga detik. Tahan jawaban dan bunyi konfirmasi selama jeda.
- **Kartu keputusan.** Tampilkan `Decision · No catalog polling`, `Why · Prices rarely change`, `Cost · Shoppers may miss a sale`, dan `Guard · Recheck and show the price before confirmation`.

Perintah terminal untuk bagian 06, dijalankan terpisah.

```bash
curl -si https://dummyjson.com/products/1 | head -1
curl -s https://dummyjson.com/products/1 | jq '{title, price}'
```
