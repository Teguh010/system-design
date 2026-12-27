# System Design · EP 01 · Client, Server, Request & Response

**Draf untuk uji baca** · The Classroom · 10:17 perkiraan · 7 scene · 45 beat

[Episode 00](00-what-is-system-design.md) · [Kurikulum](../../kurikulum.md)

Bacakan hanya paragraf kutipan. Durasi sudah mencakup jeda untuk menjawab. Naskah ini berdiri sendiri dan belum dipakai Director.

**Tujuan kelas.** Penonton bisa menjelaskan dari mana harga di HP Andi berasal, kenapa Alex bisa melihat harga berbeda, dan apa konsekuensinya jika browser lebih sering meminta harga baru.

## 01 · Dari mana harga sepatu muncul? · 00:00–00:52

**01.1 · 00:00 · 15 detik** — Tatap kamera.

> Oke, kita lanjut dari tombol View Catalog di episode sebelumnya. Di sini Andi udah buka website Vision Store, toko sepatu yang kita pakai sebagai studi kasus. Saya klik tombolnya, ya.

**01.2 · 00:15 · 11 detik** — Beri waktu untuk membaca harga.

> Nah, di HP Andi sekarang udah muncul daftar sepatu. Kita ambil satu aja. Yang ini namanya Vision One, harganya seratus dolar.

**01.3 · 00:26 · 12 detik** — Tekankan kata “seratus”.

> Coba perhatiin angka seratus ini. Tadi Andi cuma klik tombol buat lihat katalog. Terus, dari mana browser tahu kalau harga sepatu ini seratus dolar?

**01.4 · 00:38 · 14 detik** — Tatap kamera. Kenalkan tujuan kelas.

> Hari ini kita akan belajar gimana client dan server berkomunikasi. Kita akan bedah isi request dan response untuk mencari tahu dari mana angka seratus tadi berasal.

## 02 · Siapa yang minta katalog? · 00:52–01:57

**02.1 · 00:52 · 15 detik** — Ajak kelas mengulang klik yang sama.

> Kita ulang klik yang sama, tapi kali ini pelan-pelan. Andi buka Vision Store lewat browser di HP-nya. Kalau kalian biasa buka website pakai Chrome atau Safari, nah, itu contoh browser.

**02.2 · 01:07 · 12 detik** — Berhenti setelah menyebut permintaan.

> Waktu Andi klik View Catalog, browser menjalankan kode yang kita tulis untuk tombol ini. Di Vision Store, salah satu tugasnya adalah minta daftar produk.

**02.3 · 01:19 · 11 detik** — Bedakan perangkat dengan program yang dijalankan.

> Dalam percakapan ini, pihak yang minta data kita sebut client. Di contoh kita, yang berperan sebagai client adalah browser di HP Andi.

**02.4 · 01:30 · 10 detik** — Sebutkan siapa yang menerima permintaan tadi.

> Di sisi satunya, ada program yang nerima permintaan tadi, menyiapkan daftar produk, lalu mengirimkan jawabannya. Program ini berperan sebagai server.

**02.5 · 01:40 · 17 detik** — Tatap kamera. Jeda sebentar sebelum menjawab.

> Misalnya, Andi pindah ke laptop. Siapa yang jadi client sekarang? Browser di laptop Andi, kan? Nah, waktu merancang sistem, kita bedakan perannya. Siapa yang minta data dan siapa yang melayani permintaannya.

## 03 · Apa yang dikirim browser? · 01:57–03:16

**03.1 · 01:57 · 13 detik** — Baca ulang permintaan dalam bahasa sehari-hari.

> Kita ikuti pesannya sampai di sini dulu. Kalau diterjemahkan ke bahasa sehari-hari, kira-kira browser Andi bilang, “Tolong kirimin daftar produk yang ada di Vision Store.”

**03.2 · 02:10 · 13 detik** — Kenalkan istilah setelah menjelaskan fungsinya.

> Pesan permintaan tadi namanya request. Supaya browser dan server saling ngerti, keduanya perlu pakai aturan yang sama untuk bertukar pesan. Di sini kita pakai HTTP.

**03.3 · 02:23 · 14 detik** — Ucapkan GET seperti kata “get” dalam bahasa Inggris.

> Sekarang coba perhatiin dua bagian dari HTTP request ini. Di sebelah kiri ada GET. GET itu salah satu HTTP method, dan kita pakai untuk mengambil data.

**03.4 · 02:37 · 13 detik** — Baca /products sebagai “slash products”.

> Terus, data apa yang mau kita ambil? Di sebelah GET ada tulisan /products. Di Vision Store, kita pakai alamat ini buat minta daftar produk.

**03.5 · 02:50 · 14 detik** — Baca /orders sebagai “slash orders”.

> Di episode sebelumnya, kita pakai POST ke /orders buat bikin pesanan baru. Sekarang Andi cuma mau lihat katalog. Makanya kita pakai GET ke /products.

**03.6 · 03:04 · 12 detik** — Tatap kamera. Jeda 3 detik setelah pertanyaan.

> Nah, coba ingat lagi isi request tadi. Ada nggak angka seratus dolar yang kita lihat di HP Andi?

## 04 · Dari database sampai ke layar Andi · 03:16–05:18

**04.1 · 03:16 · 9 detik** — Jawab pertanyaan tadi sebelum melanjutkan.

> Belum ada, ya. Browser baru menyampaikan data apa yang dia butuhkan. Sekarang giliran server mencari datanya.

**04.2 · 03:25 · 12 detik** — Kenalkan Sarah sebelum membahas harga.

> Kenalan dulu sama Sarah. Dia yang mengelola Vision Store. Pagi tadi, lewat halaman pengelola, Sarah udah masukin harga Vision One sebesar seratus dolar.

**04.3 · 03:37 · 11 detik** — Hubungkan harga yang dimasukkan Sarah dengan tempat penyimpanannya.

> Waktu Sarah klik Save, server menyimpan harga tadi di database. Di sinilah Vision Store menyimpan data produk, termasuk nama sepatu dan harganya.

**04.4 · 03:48 · 14 detik** — Ikuti satu produk dari daftar.

> Nah, begitu request dari Andi sampai, server membaca daftar produk dari database. Coba cari Vision One. Di sebelah namanya ada harga yang tadi dimasukin Sarah, seratus dolar.

**04.5 · 04:02 · 11 detik** — Jelaskan dulu apa yang dibawa jawaban.

> Server mengambil data yang dibutuhkan untuk katalog, lalu mengirimkan jawabannya ke browser Andi. Jawaban dari server inilah yang kita sebut HTTP response.

**04.6 · 04:13 · 14 detik** — Baca 200 OK sebagai “dua ratus, oke”.

> Coba kita buka response-nya. Di sini ada 200 OK. Angka dua ratus ini kode status. Artinya, permintaan katalog tadi berhasil diproses. Terus, harga sepatunya ada di mana?

**04.7 · 04:27 · 16 detik** — Beri jeda antara nama produk dan harga.

> Coba lihat isi pesannya, atau yang biasa kita sebut body. Di sini ada daftar produk. Kita cari Vision One di bagian name. Nah, angka seratus di bagian price ini harga sepatunya dalam dolar.

**04.8 · 04:43 · 17 detik** — Kembali ke angka di HP Andi.

> Sekarang kita lanjutkan perjalanan response-nya ke HP Andi. Begitu datanya sampai, kode halaman Vision Store menyusun nama dan harga tadi jadi kartu produk. Nah, ini dia angka seratus dolar yang kita lihat di awal.

**04.9 · 05:00 · 18 detik** — Tatap kamera. Simpulkan pembagian tugas.

> Di sini kita udah bikin satu keputusan desain. Server menyiapkan data produk, browser mengatur tampilannya. Kalau saya mau mindahin harga ke sebelah nama sepatu, saya cukup ubah tampilan halamannya. Isi response tadi tetap bisa saya pakai.

## 05 · Satu katalog, dua harga · 05:18–07:21

**05.1 · 05:18 · 9 detik** — Tegaskan bahwa Andi masih di halaman yang sama.

> Sekarang kita coba ubah harganya. Katalog di HP Andi kita biarin terbuka, ya. Andi nggak klik apa-apa dulu.

**05.2 · 05:27 · 11 detik** — Sebutkan harga awal dan harga promo.

> Siang ini Sarah mulai promo. Dari halaman pengelola, dia pilih Vision One, lalu nurunin harganya dari seratus dolar jadi lima puluh dolar.

**05.3 · 05:38 · 12 detik** — Pastikan kelas tahu perubahan sudah tersimpan.

> Sarah udah klik Save dan server udah menyimpan harga barunya. Jadi kalau sekarang kita baca harga Vision One di database, nilainya lima puluh dolar.

**05.4 · 05:50 · 17 detik** — Kenalkan pembeli kedua. Jeda 3 detik.

> Baru setelah itu, pembeli lain yang namanya Alex buka katalog yang sama. Menurut kalian, harga yang muncul di HP Alex dan di HP Andi bakal sama, nggak?

**05.5 · 06:07 · 13 detik** — Bacakan hasil satu per satu.

> Di HP Alex, harganya lima puluh dolar. Di HP Andi, masih seratus dolar. Padahal kedua browser tadi sama-sama ngirim GET ke /products. Terus, apa yang beda?

**05.6 · 06:20 · 17 detik** — Bandingkan kapan server membaca harga untuk masing-masing pembeli.

> Coba perhatiin urutannya. Server baca harga buat Andi dulu, waktu harganya masih seratus dolar. Setelah itu, Sarah ganti harganya. Baru kemudian server baca harga buat Alex. Jadi Alex dapat harga promo, lima puluh dolar.

**05.7 · 06:37 · 17 detik** — Beri jeda sesudah pertanyaan.

> Tapi kenapa harga di HP Andi nggak ikut berubah? Di versi Vision Store ini, browser nggak minta katalog lagi secara otomatis. Server juga nggak langsung ngirim perubahan harga ke halaman yang udah terbuka.

**05.8 · 06:54 · 15 detik** — Beri kelas waktu mengingat harga di balasan pertama. Jeda 2 detik.

> Kalau saya diminta ngecek kenapa harga di HP Andi masih seratus dolar, saya akan lihat dulu response terakhir yang diterima browser Andi. Masih ingat angkanya berapa?

**05.9 · 07:09 · 12 detik** — Tunjuk kembali harga di response pertama.

> Seratus dolar. Jadi, harga di HP Andi masih sesuai dengan response yang dia terima, tapi udah ketinggalan dari harga di toko. Gimana caranya supaya Andi dapat harga terbaru?

## 06 · Kapan harga Andi berubah? · 07:21–09:04

**06.1 · 07:21 · 16 detik** — Jelaskan fungsi tombol sebelum meminta prediksi. Jeda 2 detik.

> Di katalog ini, tombol Refresh kita buat untuk meminta ulang daftar produk. Kalau sekarang Andi klik Refresh, kira-kira angka berapa yang akan kita temukan di response yang baru?

**06.2 · 07:37 · 13 detik** — Baca kembali request yang sama.

> Kita coba, ya. Browser Andi ngirim GET ke /products lagi. Server membaca harga Vision One di database. Kali ini, harga yang dia temukan udah lima puluh dolar.

**06.3 · 07:50 · 13 detik** — Ikuti angka dari response sampai ke halaman.

> Coba lihat bagian price di response yang baru. Nilainya lima puluh. Begitu halaman katalog diperbarui pakai data ini, barulah Andi lihat harga promo yang sama dengan Alex.

**06.4 · 08:03 · 15 detik** — Ajak kelas mempertimbangkan apa yang dialami Andi.

> Kalau saya yang ngelola Vision Store, saya nggak mau Andi kelewatan promo cuma karena dia nggak tahu harus klik Refresh. Gimana kalau kita bikin katalognya memperbarui harga secara otomatis?

**06.5 · 08:18 · 16 detik** — Beri contoh hitungan sederhana.

> Misalnya, selama katalog terbuka, browser ngecek harga tiap sepuluh detik. Satu menit itu enam puluh detik. Jadi dalam semenit, satu HP bisa ngirim enam request tambahan, walaupun harganya nggak berubah.

**06.6 · 08:34 · 15 detik** — Simpulkan manfaat dan konsekuensinya.

> Nah, ini contoh keputusan dalam System Design. Kalau browser lebih sering ngecek harga, Andi bisa lebih cepat tahu ada promo. Konsekuensinya, server juga harus melayani lebih banyak request.

**06.7 · 08:49 · 15 detik** — Tatap kamera. Tanyakan kebutuhan toko dari sudut pandang developer.

> Makanya, sebelum nentuin seberapa sering browser perlu ngecek harga, saya akan tanya Sarah dulu. “Kalau promo mulai sekarang, berapa lama pembeli boleh lihat harga lama?”

## 07 · Coba jelaskan kembali · 09:04–10:17

**07.1 · 09:04 · 14 detik** — Tatap kamera. Jeda 3 detik.

> Sekarang coba kalian jelasin pakai bahasa sendiri. Kenapa waktu Alex udah lihat harga lima puluh dolar, Andi masih lihat seratus dolar?

**07.2 · 09:18 · 15 detik** — Bedakan dua waktu permintaan.

> Browser Andi jadi client yang mengirim request sebelum promo. Server baca harga di database, lalu ngirim response berisi harga seratus dolar. Waktu Alex minta katalog, harga promonya udah berlaku.

**07.3 · 09:33 · 15 detik** — Tarik kesimpulan dari percobaan.

> Harga di HP Andi baru ikut berubah setelah browser minta katalog lagi dan menerima harga baru. Jadi, waktu merancang sistem, kita juga perlu menentukan kapan data di layar pengguna perlu diperbarui.

**07.4 · 09:48 · 14 detik** — Hubungkan langkah sebelum klik dengan topik internet.

> Tadi kita mulai saat Vision Store udah terbuka di HP Andi. Sekarang kita mundur satu langkah. Sebelum halaman itu muncul, Andi ngetik alamat website Vision Store dulu, kan?

**07.5 · 10:02 · 15 detik** — Tatap kamera. Kenalkan Episode 02.

> Nah, dari alamat itu, gimana browser tahu harus menghubungi server yang mana? Di episode berikutnya, kita akan bahas cara kerja internet, mulai dari mencari alamat server sampai membuka koneksi.

---

### Catatan untuk peninjauan naskah

- Pembukaan dan pengulangan di scene 02 membahas klik Andi yang sama. Ikuti satu request data katalog setelah halaman utama terbuka. Di antara kedua permintaan Andi, Alex membuka katalog setelah Sarah selesai menyimpan harga promo.
- Contoh ini memakai `GET /products` untuk daftar produk. Pada setiap permintaan, server membaca database. Kita belum membahas cache, kategori, atau harga yang berlaku saat checkout. Tombol Refresh di sini milik aplikasi Vision Store.
- Pembaruan tiap sepuluh detik adalah alternatif desain untuk didiskusikan. Pada percobaan utama, harga di HP Andi berubah sesudah ia menekan Refresh.
- Episode 02 mengikuti pencarian alamat server dan pembukaan koneksi. Rincian pertukaran data untuk kategori Sneakers dibahas di Episode 03.
