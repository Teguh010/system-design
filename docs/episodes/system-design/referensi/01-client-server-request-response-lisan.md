# System Design · EP 01 · Client, Server, Request & Response

[Versi praktik](01-client-server-request-response-praktik.md) · [Versi awal](01-client-server-request-response.md)

**Tujuan episode.** Penonton bisa mengikuti satu klik dari browser ke server dan kembali lagi, lalu membaca sendiri pasangan HTTP request dan response di DevTools.

*Bacakan kutipannya. Saat tangan lagi menunjuk atau mengetik, beri penonton waktu melihat apa yang kamu lakukan.*

## 01 · Bagi tugas

*Buka desain katalog Vision Store. Tunjuk satu kartu sepatu.*

> Anggap aja kita satu tim, ya. Kalian yang ngerjain backend Vision Store. Saya kebagian bikin halaman katalog ini.
>
> Terus kalian bilang, “Katalog udah bisa dipakai, nih.”
>
> Oke. Boleh saya minta contoh response-nya?

*Buka contoh JSON di sebelah desain. Biarkan keduanya terlihat sebentar.*

> Saya mau cocokin isinya sama desain yang saya pegang.
>
> Nama sepatu ada. Harga juga ada. Oh, buat fotonya kalian kasih alamat gambar. Oke, ini udah cukup.

*Geser contoh JSON ke samping. Buka halaman toko di HP Andi.*

> Tadi saya langsung minta lihat balasannya. Sekarang kita ikuti dari awal, waktu Andi buka katalog di HP-nya.

## 02 · Satu klik di HP Andi

*Klik View Catalog. Ikuti pesan yang keluar dari browser, lalu tahan.*

> Begitu saya klik di sini, browser Andi minta daftar sepatu ke program yang kalian bikin tadi.
>
> Browser yang minta data kita sebut client. Program kalian yang melayani permintaan itu kita sebut server.

*Buka pesan. Tulis GET /products.*

> Kalau saya bilang ke kalian, “Tolong kirimin daftar sepatu,” kurang lebih begini cara browser ngomongnya. GET slash products.
>
> Browser sama server kita pakai HTTP. Ini protokol, atau aturan yang mereka pakai buat menyusun dan membaca pesan.
>
> Pesan dari client yang ngasih tahu server apa yang diminta, itu yang kita sebut HTTP request.

*Lingkari GET. Garis bawahi /products.*

> GET ini method-nya. Kita mau ngambil data. Bagian setelah GET namanya path.
>
> Di toko kita, slash products buat daftar produk. Kalau saya cuma perlu detail Vision One, saya tambahin slash satu. Satu ini ID sepatunya.

*Tulis Vision Lite · ID 2. Beri ruang di bawah dua contoh tadi.*

> Kalau yang saya buka Vision Lite, ID-nya dua, coba kalian lanjutin baris yang ini.

*Jeda tiga detik. Tulis GET /products/2.*

> GET-nya tetap. Yang kita ganti cuma angka paling belakang.

*Kembali ke GET /products milik Andi. Tampilkan Accept: application/json di bawahnya.*

> Selain method dan path, kita juga bisa kirim informasi tambahan lewat header. Contohnya Accept. Di sini browser ngasih tahu server kalau dia bisa nerima data dalam format JSON.

## 03 · Dari HTTP response ke kartu sepatu

*Lanjutkan request Andi sampai ke server.*

*Gambar panah dari server ke database. Tunjuk program Vision Store di tengah.*

> Buat ngisi daftar tadi, program kalian perlu minta data ke database.
>
> Di pangkal panah yang ini saya tulis client juga.

*Pertahankan label Server di sisi yang menghadap browser. Tambahkan Client di sisi yang menghadap database.*

> Programnya cuma satu, ya. Dia melayani browser Andi, sambil jadi client waktu dia minta data ke database.

*Ikuti balasan ke browser. Sejajarkan request dan response.*

> Tadi browser ngirim HTTP request. Sekarang server ngirim balasan ke browser. Ini yang kita sebut HTTP response.
>
> Dua ratus. Itu status code-nya. Permintaan tadi berhasil.
>
> Di request saya bilang, “Saya bisa terima JSON.” Di balasannya, lewat header Content-Type, kalian kasih tahu, “Oke, ini saya kirim JSON.”

*Buka body. Hubungkan setiap objek dengan satu kartu.*

> Daftar sepatunya ada di body. JSON itu format teks buat nyusun data. Kurung siku ini nandain daftar. Di dalamnya ada dua objek. Satu sepatu, satu objek.
>
> Di objek pertama ada tulisan price, di sebelahnya angka seratus. Price itu key, seratus itu value-nya.

*Isi dua kartu. Pindahkan harga ke atas foto. Pertahankan JSON.*

> Saya ambil angka seratus tadi, tambahin tanda dolar, lalu saya taruh di bawah foto. Kalau besok harganya mau dipindah ke atas foto, saya bisa pakai data yang sama. Browser nggak perlu minta daftar produk lagi.

## 04 · Membaca satu request di DevTools

*Buka demo lokal. Di DevTools → Network, pilih Fetch/XHR dan bersihkan daftar. Klik Send request again. Pilih baris yang baru muncul.*

> Kita coba langsung di browser. Halaman ini pakai DummyJSON, API publik buat latihan. Saya klik sekali. Di tab Network muncul satu baris baru.
>
> Kita buka Headers. Di Request URL, lihat ujung alamatnya, slash products slash satu. Request Method-nya GET. Jadi yang diminta cuma produk dengan ID satu.

*Di baris yang sama, sorot Status Code dan Response Headers → Content-Type. Buka tab Response.*

> Balasannya bisa kita lihat di baris yang sama. Statusnya dua ratus, formatnya JSON. Buat baca isi body-nya, kita buka tab Response.

*Sejajarkan name milik Vision Store dan title milik DummyJSON.*

> Ini alasan saya minta contoh response di awal. Buat nama sepatu kita pakai name. Di sini mereka pakai title. Kalau kode saya masih baca name, judul di kartu bisa kosong walaupun request-nya berhasil.

*Salin Request URL. Di terminal, ketik curl, beri spasi, lalu tempel alamat tadi. Jalankan perintahnya dan sorot title serta price.*

> Sekarang saya pakai curl, alat buat ngirim request lewat terminal. Saya tempel alamat tadi, lalu tekan Enter.
>
> Ada title sama price yang tadi, kan? Servernya sama, produk yang kita minta juga sama. Kali ini yang jadi client adalah curl.

*Di terminal, ganti /products/1 menjadi /products/2. Jalankan lagi dan sorot id serta title.*

> Sekalian kita coba latihan yang tadi. Saya ganti angka satu jadi dua. Lihat ID dan judulnya sekarang. Kita baru aja minta produk lain tanpa perlu buka halaman produknya.

## 05 · Request yang sama, balasan yang berbeda

*Kembali ke GET /products milik Andi pukul 09.00. Biarkan katalog terbuka. Tampilkan 09:00 · Andi · GET /products · 200 OK · $100.*

> Kita balik ke katalog Andi. Jam sembilan pagi, server ngirim harga Vision One seratus dolar. Di versi ini, server cuma ngirim harga yang berlaku saat itu.
>
> Sarah, pengelola toko, udah menjadwalkan promo dari jam dua belas sampai jam satu siang. Selama satu jam itu harganya lima puluh dolar.

*Pukul 12.05, Alex membuka katalog. Tambahkan baris Alex. Pertahankan kedua harga di layar.*

> Alex baru buka katalog jam dua belas lewat lima. Bandingin dua baris ini. Method dan path-nya sama. Dua-duanya juga dapat status dua ratus. Coba tunjuk bagian response yang bikin angka di dua HP ini beda.

*Jeda tiga detik. Buka kedua body dan sejajarkan nilai price untuk produk yang sama.*

> Di body, nilai price yang diterima Alex udah lima puluh. Di HP Andi masih seratus. Sejak pagi, browser Andi belum minta katalog lagi.

*Klik Refresh di katalog Andi. Tahan response baru sebelum mencapai HP, lalu lanjutkan sampai harga berganti.*

> Saya klik Refresh. Keluar satu request lagi dari HP Andi. Begitu browser nerima response yang baru, kode halaman kita pakai nilai price yang baru juga. Sekarang dua-duanya lima puluh.

## 06 · Keputusan desain untuk katalog

*Putar ulang pukul 09.00. Pertahankan GET /products. Sorot salePrice, startsAt, dan endsAt yang ditambahkan ke body response. Majukan jam ke 12.00.*

> Buat promo ini, Sarah udah memastikan jadwalnya tetap dan harga diskonnya boleh diumumin dari pagi. Jadi saya pilih Scheduled Pricing. Saya minta kalian sekalian kirim harga promo, jam mulai, sama jam selesainya di response katalog tadi.
>
> Jam dua belas, browser bisa nampilin lima puluh dolar tanpa request tambahan. Risikonya, kalau jadwal berubah, HP Andi masih pegang jadwal lama. Makanya saat checkout, server tetap ngecek harga yang berlaku.

*Tatap kamera. Tampilkan kartu keputusan sebentar, lalu kembalikan diagram awal.*

## 07 · Kembali ke satu klik

*Tampilkan HP Andi dan server. Redupkan database. Ikuti kedua panah bergantian, lalu tunjuk kartu Vision One dari pembuka.*

> Kita balik ke pembagian tugas di awal. Saya yang bikin tampilan, kalian yang bikin backend. Dua hal yang perlu kita sepakati, request apa yang harus saya kirim dan data apa yang kalian balikin.
>
> Waktu Andi klik View Catalog, browsernya jadi client. Dia ngirim HTTP request, GET slash products. Server baca daftar produk dari database, lalu ngirim HTTP response. Dari isi response itulah saya bisa bikin dua kartu sepatu yang kalian lihat di sini.

*Tampilkan kolom pencarian video. Pertahankan posisi browser, server, dan dua panah tadi.*

> Waktu kalian cari video di YouTube, pola yang sama juga kepakai. Browser ngirim kata pencarian ke server. Dari data di response, halaman YouTube bisa nampilin judul dan gambar video yang cocok.

*Kembali ke alamat katalog Vision Store. Sorot /products, lalu geser spidol ke visionstore.example.*

> Di episode berikutnya kita geser ke kiri sedikit, dari slash products ke nama websitenya. Kita lihat gimana browser nemuin alamat IP server Vision Store.

---

### Catatan pengajar

- Pembagian peran di awal merupakan latihan bersama penonton. Pertahankan “saya” untuk frontend dan “kalian” untuk backend selama menyusun katalog.
- Contoh body Vision Store dan aset mengikuti [versi praktik](01-client-server-request-response-praktik.md). Bedakan data toko dari data asli [demo DummyJSON](http://localhost:3000/prototype/product-demo.html).
- Untuk demo terminal, jalankan `curl https://dummyjson.com/products/1`, lalu `curl https://dummyjson.com/products/2`. Sorot `id`, `title`, dan `price` di hasil asli. Produk DummyJSON berbeda dari contoh sepatu di Vision Store.
- **Fokus.** Alokasikan sekitar 70% untuk mengikuti request dan response, 20% untuk DevTools dan curl, serta 10% untuk keputusan desain. Di bagian 05, bandingkan nilai price dari dua response. Di bagian 06, tunjukkan bahwa mengubah isi response mengubah apa yang bisa dilakukan client. Jangan ulangi pembahasan promo di penutup.
- **Batas demo.** Satu aksi bisa memicu beberapa request. Fokus pada data katalog atau hasil pencarian. Permintaan terpisah untuk gambar dan file halaman tidak ditampilkan.
- **Contoh response versi kedua.** Tampilkan satu produk dari daftar. Gunakan zona waktu yang sama. Promo berlaku mulai 12.00 WIB dan berakhir tepat 13.00 WIB.

```json
{
  "id": 1,
  "name": "Vision One",
  "image": "/images/one.webp",
  "price": 100,
  "salePrice": 50,
  "startsAt": "2027-01-15T12:00:00+07:00",
  "endsAt": "2027-01-15T13:00:00+07:00"
}
```

- **Batas rancangan.** Harga berlaku sama bagi semua pembeli tanpa kuota khusus. Untuk simulasi, jam HP dan server selaras. Saat tab aktif kembali, hitung ulang periode promo dan segarkan data bila perlu. Jika harga masih rahasia, kirim hanya jadwal lalu minta harga saat promo mulai. Perhitungkan lonjakan request pada batas waktu. Server menentukan harga transaksi dan menampilkan harga akhir sebelum pembeli setuju membayar.
- **Jika ada pertanyaan tentang alternatif.** Polling berarti browser meminta data secara berkala. Pada 10.000 HP aktif dengan satu request tiap sepuluh detik, rata-ratanya 1.000 request per detik. Untuk perubahan mendadak, [Server-Sent Events (SSE)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events) memungkinkan server mengirim pembaruan lewat koneksi yang dibuka browser. Simpan perbandingan teknis untuk materi lanjutan.
- **Kartu keputusan.** Tampilkan `Decision · Scheduled Pricing`, `Why · Price and timing are public and fixed`, `Cost · Schedule changes can leave old data on screen`, dan `Guard · Verify the price using server time at checkout`.

### Referensi untuk pengajar

*Bagian ini tidak dibacakan. Rancangan browser Vision Store adalah contoh untuk kelas. Sumber berikut mendokumentasikan bagian sistem yang berbeda dan tidak menetapkan protokol pengiriman harga ke halaman pembeli yang sudah terbuka.*

- [TikTok Shop LIVE](https://seller-us.tiktok.com/university/essay?knowledge_id=6441265748903735&lang=en) mendukung promo yang dijadwalkan dan promo yang dimulai manual saat siaran.
- [Shopee Indonesia](https://cdngarenanow-a.akamaihd.net/shopee/seller/seller_cms/1444c0dc27fb75863323ee83cf9cb658/Fitur%20Flash%20Sale%20Toko%20Saya.pdf) menjelaskan pemilihan sesi dan harga diskon.
- [Panduan Tokopedia](https://ecs7.tokopedia.net/edukasi/Reserved-stock-campaign-tokopedia.pdf) menjelaskan alokasi stok sebelum promo dan pengembalian sisa alokasi setelah periode promo berakhir.
- [Alibaba Cloud tentang Tmall Double 11 tahun 2020](https://www.alibabacloud.com/blog/frontend-technology-behind-tmalls-record-breaking-us%2474-1-billion-gmv_596937) membahas pengujian tampilan harga, pemeriksaan diskon, dan pencocokan data dengan server.
- [Shopify Plus Launchpad](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/launchpad/considerations) menjelaskan perubahan harga koleksi saat acara dimulai dan berakhir. [Google Merchant Center](https://support.google.com/merchants/answer/6324460?hl=en) memberi contoh data harga promo dengan periode berlaku.
