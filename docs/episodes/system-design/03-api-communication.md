# System Design · EP 03 · API & Communication

**Draf · susunan episode baru** · The Classroom · 07:16 perkiraan · 7 scene · 29 beat · YouTube 16:9 Hybrid

[Episode 02](02-how-the-internet-works.md) · [Kurikulum](../../kurikulum.md) · [Susunan episode](../../../PLAN.md#susunan-episode-youtube) · [Naskah Shorts](03-halaman-kosong.md)

Bacakan hanya paragraf kutipan. Durasi sudah mencakup tiga detik untuk setiap tebakan dan waktu tambahan untuk membaca endpoint. Naskah ini belum dipakai Director.

**Tujuan kelas.** Penonton bisa membaca endpoint dan path parameter, membedakan daftar kosong dari data yang tidak ditemukan, mengujinya di API sungguhan, dan menjelaskan kenapa jawaban API perlu ditulis sebagai kontrak.

**Penonton.** Developer pemula yang sudah pernah memanggil API atau melihat JSON. Istilah baru di episode ini: API, endpoint, path parameter, status code 404, dan kontrak API.

## 01 · Halaman kosong · 00:00–00:38

**01.1 · 00:00 · 17 detik** [Visual] — Tunjuk link di email, lalu halaman kosong.

> Kemarin, Vision Store ngirim email promo Summer Sale ke semua pembeli. Hari ini, Andi klik link di email itu. Yang muncul cuma halaman kosong. Nggak ada produk, nggak ada pesan apa pun.

**01.2 · 00:17 · 21 detik** [Instructor] — Tatap kamera. Perkenalkan diri, lalu janjikan jawabannya.

> Saya engineer yang bikin toko ini. Server nggak error. Browser juga nggak error. Dua-duanya jalan persis sesuai kode. Yang salah justru kesepakatan di antara keduanya. Di akhir video, kalian bisa jelasin kesepakatan apa yang kurang, dan gimana saya memperbaikinya.

## 02 · Satu kategori, satu kesepakatan · 00:38–01:52

**02.1 · 00:38 · 17 detik** [Hybrid] — Satu kalimat konteks, lalu putar balik.

> Vision Store itu toko sepatu online yang saya pakai sebagai studi kasus. Andi pembeli. Sarah pengelola toko yang ngatur kategori dan promo. Kita mundur sedikit, ke saat Andi buka kategori Sneakers.

**02.2 · 00:55 · 13 detik** [Visual] — Sebut nomor kategori dengan jelas.

> Di Vision Store, kategori Sneakers punya nomor tujuh belas. Begitu Andi pilih Sneakers, browser harus ngasih tahu server kategori mana yang dia mau.

**02.3 · 01:08 · 13 detik** [Visual] — Kenalkan istilah API setelah fungsinya disebut.

> Caranya udah saya sepakati bareng tim yang bikin aplikasi. Daftar permintaan yang boleh dikirim client, beserta jawaban yang dijanjikan server, itu namanya API.

**02.4 · 01:21 · 17 detik** [Visual] — Baca GET /categories/17/products sebagai “get slash categories slash tujuh belas slash products”.

> Untuk daftar produk per kategori, kesepakatannya begini. GET /categories/17/products. Alamat ini kita sebut endpoint. Angka tujuh belas di tengahnya namanya path parameter, nomor kategori yang diminta.

**02.5 · 01:38 · 14 detik** [Visual] — Baca 200 OK sebagai “dua ratus, oke”.

> Server baca database, nemu kategori tujuh belas, lalu balas 200 OK. Body-nya berisi daftar produk dalam format JSON, termasuk Vision One. Browser menyusunnya jadi katalog Sneakers.

## 03 · Kosong atau nggak ada? · 01:52–03:38

**03.1 · 01:52 · 11 detik** [Visual] — Sebut nomor kategori dengan jelas.

> Sekarang Andi buka kategori Sandals, nomor dua puluh satu. Kategori ini ada, tapi Sarah belum masukin produk apa pun.

**03.2 · 02:03 · 9 detik** [Hybrid] — Tebakan 1. Jeda tiga detik.

> Coba tebak. Server bakal balas apa? Error, atau berhasil?

**03.3 · 02:12 · 14 detik** [Visual] — Jawab dulu, lalu jelaskan tampilan saat ini.

> Berhasil. 200 OK, dengan daftar produk yang kosong. Kategorinya ada, cuma isinya belum ada. Di versi Vision Store sekarang, daftar kosong ditampilkan sebagai halaman kosong.

**03.4 · 02:26 · 11 detik** [Visual] — Kembali ke link promo dari cold open.

> Sekarang link promo tadi. Summer Sale itu kategori nomor tiga puluh. Begitu promonya selesai kemarin, Sarah menghapus kategori itu.

**03.5 · 02:37 · 18 detik** [Visual] — Baca /categories/30/products sebagai “slash categories slash tiga puluh slash products”.

> Browser Andi ngirim GET /categories/30/products. Kode server saya cuma mencari produk dengan kategori tiga puluh. Nggak ketemu satu pun, jadi server balas 200 OK dengan daftar kosong.

**03.6 · 02:55 · 16 detik** [Hybrid] — Tebakan 2. Jeda tiga detik.

> Bandingin dua response ini, kategori dua puluh satu dan tiga puluh. Bisa nggak browser tahu mana yang kosong, dan mana yang udah nggak ada?

**03.7 · 03:11 · 13 detik** [Visual] — Jawab dengan menunjuk kedua response.

> Nggak bisa. Dua-duanya 200 OK dengan daftar kosong, persis sama. Browser cuma bisa nampilin halaman kosong, dan Andi nggak tahu kalau promonya udah selesai.

**03.8 · 03:24 · 14 detik** [Hybrid] — Tatap kamera. Ini inti episode.

> Ini inti episode ini. Kode server dan browser sama-sama benar menurut kesepakatannya. Yang kurang justru kesepakatannya. API kita belum punya jawaban untuk kategori yang nggak ada.

## 04 · Memperbaiki kesepakatan · 03:38–04:36

**04.1 · 03:38 · 15 detik** [Visual] — Baca 404 sebagai “empat nol empat”.

> Saya ubah kesepakatannya. Server cek dulu apakah kategorinya ada. Kalau nggak ada, server balas 404 Not Found. Angka itu status code, artinya yang diminta nggak ditemukan.

**04.2 · 03:53 · 12 detik** [Visual] — Baca category_not_found sebagai “category not found”.

> Body-nya juga saya isi pesan yang jelas. Ada kode error category_not_found, dan pesan bahwa kategori tiga puluh udah nggak ada.

**04.3 · 04:05 · 16 detik** [Visual] — Sebut dua aturan browser dengan jeda di antaranya.

> Di sisi browser, aturannya ikut ditambah. Kalau 200 dengan daftar kosong, tampilkan belum ada produk di kategori ini. Kalau 404, tampilkan promo ini udah berakhir, plus tombol ke katalog Sneakers.

**04.4 · 04:21 · 15 detik** [Visual] — Kenalkan istilah kontrak API, lalu sebut OpenAPI.

> Kesepakatan ini saya tulis jadi dokumen untuk kedua tim, isinya endpoint, parameter, dan setiap jawaban yang mungkin. Dokumen ini disebut kontrak API. Format yang banyak dipakai namanya OpenAPI.

## 05 · Di dunia nyata · 04:36–05:30

**05.1 · 04:36 · 14 detik** [Visual] — Ganti ke tangkapan layar terminal. Jalankan perintah pertama.

> Masalah ini juga ada di API sungguhan. Saya buka terminal dan minta kategori yang ada ke API toko contoh, DummyJSON. Hasilnya 200, lengkap dengan daftar produknya.

**05.2 · 04:50 · 12 detik** [Visual] — Jalankan perintah untuk kategori summer-sale. Tunjuk 200 dan daftar kosong.

> Sekarang saya minta kategori yang nggak ada, summer sale. Hasilnya tetap 200, dengan daftar kosong. Persis kayak Vision Store versi lama.

**05.3 · 05:02 · 12 detik** [Visual] — Jalankan perintah untuk produk 99999. Tunjuk 404 dan pesannya.

> Tapi kalau saya minta nomor produk yang nggak ada, jawabannya 404, lengkap dengan pesan produk nggak ditemukan. Satu API, dua kebiasaan berbeda.

**05.4 · 05:14 · 16 detik** [Instructor] — Tatap kamera. Ceritakan kebiasaan sebelum memakai API.

> Makanya, sebelum pakai API orang lain, saya selalu coba kasus yang nggak ada, bukan cuma kasus yang berhasil. Dari situ saya tahu jawaban apa aja yang harus ditangani aplikasi saya.

## 06 · Kenapa harus 404? · 05:30–06:47

**06.1 · 05:30 · 18 detik** [Hybrid] — Tebakan 3. Jeda tiga detik.

> Hari ini ada dua ribu orang yang masih klik link promo lama. Dengan API versi lama, semua request-nya 200 OK. Dari dashboard, toko kita kelihatan sehat atau bermasalah?

**06.2 · 05:48 · 16 detik** [Visual] — Jawab, lalu bandingkan dengan log setelah perbaikan.

> Kelihatan sehat. Semuanya berhasil, padahal dua ribu orang ketemu halaman kosong. Dengan 404, saya bisa lihat lonjakannya di log, dan Sarah bisa ngarahin link lama ke promo yang baru.

**06.3 · 06:04 · 29 detik** [Instructor] — Tatap kamera. Kartu keputusan.

> Jadi keputusan saya, kategori yang nggak ada dibalas 404 dengan pesan error, sedangkan kategori kosong tetap 200 dengan daftar kosong. Alasannya, browser bisa nampilin pesan yang tepat, dan masalahnya kelihatan di log. Harga yang saya bayar, server harus cek kategorinya dulu, dan browser harus menangani dua jawaban. Pengamannya, kontrak API ditulis dan kedua kasus dites.

**06.4 · 06:33 · 14 detik** [Instructor] — Tatap kamera. Tunjukkan bahwa keputusan bergantung pada kebutuhan.

> Keputusan ini bisa beda di fitur lain. Untuk pencarian, hasil kosong itu wajar, jadi 200 dengan daftar kosong udah tepat. Yang penting, kesepakatannya jelas dan ditulis.

## 07 · Giliran kalian · 06:47–07:16

**07.1 · 06:47 · 12 detik** [Instructor] — Tatap kamera. Ajak penonton menjawab di komentar.

> Sekarang giliran kalian. Kalau sepatu di keranjang Andi udah dihapus Sarah, waktu Andi checkout, API-nya sebaiknya balas apa? Tulis jawabannya di komentar.

**07.2 · 06:59 · 17 detik** [Instructor] — Tatap kamera. Tutup dengan konflik episode berikutnya.

> Di episode berikutnya, Andi pesan sepatu dan dapat nomor pesanan. Malamnya, server Vision Store restart. Paginya, pesanan Andi hilang. Di mana seharusnya pesanan itu disimpan? Kita bahas di episode Database Fundamentals.

---

### Catatan produksi

- **Susunan.** Scene 01 adalah cold open dari keadaan akhir percobaan. Scene 02 memutar balik ke saat Andi membuka Sneakers. Tebakan besar hanya ada di 03.2, 03.6 dan 06.1. Pertanyaan untuk komentar ada di 07.1.
- **Kamera.** Beat `[Instructor]` di 01.2, 05.4, 06.3, 06.4, 07.1 dan 07.2 memakai kamera penuh jika scene OBS kedua sudah siap. Sebelum itu, rekam sebagai Hybrid.
- **Yang harus terbaca di layar.** Rincian visual diserahkan ke agent visual. Informasi berikut perlu terbaca saat beat terkait berjalan:
  - 01.1: email `Summer Sale`, lalu halaman kosong di HP Andi tanpa pesan.
  - 02.4–02.5: `GET /categories/17/products`, angka `17` sebagai path parameter, `200 OK`, dan body JSON berisi `Vision One`.
  - 03.1–03.3: kategori `Sandals · #21`, `200 OK` dengan `"products": []`.
  - 03.4–03.7: kategori `Summer Sale · #30` dicoret sebagai dihapus, `GET /categories/30/products`, lalu dua response `200 OK · []` yang sama persis berdampingan.
  - 04.1–04.3: `404 Not Found` dengan body `{"error": "category_not_found", "message": "Category 30 no longer exists"}`. Di HP: `No products yet` untuk #21 dan `This promo has ended` beserta tombol `View Sneakers` untuk #30.
  - 04.4: kontrak API berisi endpoint, parameter, `200` dan `404`.
  - 06.1–06.2: dashboard `2,000 requests · 100% 200 OK` dibandingkan dengan log `2,000 × 404 /categories/30/products`.
- **Kartu keputusan 06.3.** Tulis dalam bahasa Inggris: `Decision · Missing category → 404 + error body, empty category → 200 + []`, `Why · Right message for buyers, problems visible in logs`, `Cost · One extra category lookup, two cases in the app`, `Guard · Written API contract, both cases tested`.
- **Scene 05 · Di dunia nyata.** Rekam terpisah sebagai tangkapan layar terminal, lalu sisipkan di antara 04.4 dan 06.1. Perintah di bawah sudah diuji. Kategori `smartphones` membalas `200` dengan daftar produk. Kategori `summer-sale` membalas `200` dengan `"products": []` dan `"total": 0`. Produk `99999` membalas `404` dengan pesan `Product with id '99999' not found`. Jumlah produk bisa berubah, jadi narasi tidak menyebut angkanya. Periksa ulang ketiga hasil sebelum merekam karena perilaku API pihak ketiga bisa berubah.

  ```bash
  curl -si https://dummyjson.com/products/category/smartphones | head -1
  curl -si https://dummyjson.com/products/category/summer-sale | head -1
  curl -s https://dummyjson.com/products/category/summer-sale | jq -c '{total, products}'
  curl -si https://dummyjson.com/products/99999 | head -1
  curl -s https://dummyjson.com/products/99999 | jq -c .
  ```

- **Asumsi simulasi.** Kategori Sandals #21 dan Summer Sale #30 adalah data contoh. Pada versi lama, server Vision Store hanya mencari produk berdasarkan nomor kategori tanpa memeriksa kategorinya, dan browser menampilkan daftar kosong sebagai halaman kosong. Dua ribu klik adalah angka simulasi untuk menunjukkan dampak pada monitoring.
- **Batas materi.** Status code di luar 200 dan 404, autentikasi, pagination, versioning, serta perbandingan REST dan GraphQL tidak dibahas. Kasus produk yang dihapus dari keranjang menjadi pertanyaan komentar, bukan materi episode ini.
- **Potongan Shorts 9:16.** Lihat [naskah Shorts](03-halaman-kosong.md). Buka dengan halaman kosong di detik pertama.
