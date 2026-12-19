# Episode 07 · Cari sepatu lari, kok muncul sepatu futsal?

The Classroom · 05:00 · Instructor 00:30 · Hybrid 01:00 · Visual 03:30

Target belajar — Penonton bisa memutuskan apakah sebuah balasan boleh mengubah layar, bahkan kalau hasil pencarian terbaru belum ada. Angka waktu di simulasi dihitung sejak request pertama dikirim.

## 01 · Dua jawaban benar, satu layar salah · 00:00–00:20

**01.1 · 00:00 · 10 detik** [Instructor] — Kamera penuh. Ajak kelas membayangkan mereka yang membangun fitur ini.

> Hari ini kita bakal belajar cara kerja fitur pencarian. Saya pakai Vision Store, toko sepatu yang kita bangun bareng.

**01.2 · 00:10 · 10 detik** [Instructor] — Tatap lensa dan beri waktu kelas berpikir. Siapkan Hybrid.

> Saya cari sepatu lari, kok muncul sepatu futsal? Kalau kalian yang bikin fiturnya, mau cek apa dulu?

## 02 · Baca diagram dari HP · 00:20–00:35

**02.1 · 00:20 · 7 detik** [Hybrid] — Tunjuk baris pertama di papan. Kamera di kanan untuk 16:9, di bawah untuk 9:16.

> Kita mulai dari sini. Saya ketik “shoes”. Aplikasi minta daftar sepatu ke server. Ini request.

**02.2 · 00:27 · 8 detik** [Hybrid] — Ikuti panah balik. Buka Visual setelah mengucapkan “kapan”.

> Server ngirim balik daftarnya. Ini response. Pertanyaan kita hari ini, kapan aplikasi boleh nampilin daftar itu?

## 03 · Satu kolom, dua request · 00:35–01:15

**03.1 · 00:35 · 10 detik** [Visual] — Demokan pencarian seperti sedang memegang HP. Biarkan penonton membaca kata yang dilingkari.

> Saya ketik “shoes”, lalu “for running”. Nah, sepatu lari. Saya udah berhenti ngetik, lho. Kok daftarnya masih berubah?

**03.2 · 00:45 · 10 detik** [Visual] — Ulangi dari awal. Tunjuk A, lalu alihkan perhatian ke HP.

> Kita pelanin. Request pertama ke A. Nah, bagian yang ngatur tampilan di HP namanya frontend.

**03.3 · 00:55 · 10 detik** [Visual] — Ikuti paket hijau. Tekankan bahwa A belum menjawab.

> Sebelum A jawab, saya tambahin “for running”. Aplikasi langsung ngirim request kedua. Di contoh kita, request ini masuk ke server B.

**03.4 · 01:05 · 10 detik** [Visual] — Baca dua garis di bawah diagram. Beri dua detik untuk mencari baris yang cocok.

> Ini namanya live search. Sambil saya ngetik, aplikasi nyari. Baris mana yang cocok sama pencarian saya?

## 04 · Hitung bareng di papan · 01:15–02:10

**04.1 · 01:15 · 11 detik** [Visual] — Tunjuk 0 dan 100 sebagai waktu mulai. Diam dua detik untuk berhitung.

> Betul, B. Sekarang coba hitung. B mulai di milidetik ke seratus. Butuh dua ratus milidetik. Kapan jawabannya sampai?

**04.2 · 01:26 · 11 detik** [Visual] — Ikuti perhitungan. Tunjuk hasil B, lalu ingatkan kelas bahwa A masih berjalan.

> Kita tambahin waktu mulainya. Seratus tambah dua ratus, tiga ratus. Balasan B sampai duluan. Sepatu lari udah muncul. A masih jalan.

**04.3 · 01:37 · 11 detik** [Visual] — Biarkan paket A tiba. Diam dua detik setelah pertanyaan.

> A butuh delapan ratus milidetik. Nah, sekarang daftar sepatunya berubah. Menurut kalian, server A salah jawab nggak?

**04.4 · 01:48 · 11 detik** [Visual] — Pasangkan setiap pertanyaan dengan jawabannya. Biarkan kelas mengoreksi dugaan awal.

> Coba baca lagi. Ke A, saya minta semua sepatu. Ke B, cuma sepatu lari. Dua-duanya benar. Yang salah di mana?

**04.5 · 01:59 · 11 detik** [Visual] — Bandingkan kata yang dicari dengan hasil yang ditandai. Beri nama masalahnya.

> Aplikasi langsung nampilin tiap balasan. Hasilnya tergantung urutan balasan yang masuk. Ini contoh race condition di frontend.

## 05 · Aturan mana yang perlu kita ubah? · 02:10–02:25

**05.1 · 02:10 · 7 detik** [Hybrid] — Coret aturan lama di papan. Ajak kelas mempertimbangkan satu server.

> Kalau dua request tadi masuk ke server yang sama, masalahnya hilang nggak?

**05.2 · 02:17 · 8 detik** [Hybrid] — Tunjuk aturan pengganti. Tekankan apa yang harus diperiksa oleh aplikasi.

> Belum tentu. Balasannya masih bisa kebalik. Saya mau aplikasi ngecek dulu, ini jawaban buat pencarian yang sekarang, nggak?

## 06 · Beri nomor setiap pencarian · 02:25–03:30

**06.1 · 02:25 · 10 detik** [Visual] — Ulangi percobaan tanpa mengubah server. Tunjuk nomor di HP ketika request dikirim.

> Kita coba satu cara. Saya kasih nomor urut tiap kali aplikasi ngirim pencarian. Untuk kata “shoes”, kita mulai dari nomor satu.

**06.2 · 02:35 · 11 detik** [Visual] — Ikuti angka terbaru di HP saat pencarian kedua dikirim.

> Saya tambahin “for running”. Sekarang nomornya dua. Penanda tiap request ini kita sebut request ID.

**06.3 · 02:46 · 10 detik** [Visual] — Buka catatan di HP. Hubungkan nomor di tiap baris dengan pencariannya.

> Aplikasi di HP nyatet nomor tiap request waktu ngirim. Jadi, server nggak perlu ngirim balik nomornya.

**06.4 · 02:56 · 11 detik** [Visual] — Kerjakan contoh pertama bersama kelas. Cocokkan kedua angka sebelum hasilnya muncul.

> Kita cek bareng. B jawab pencarian nomor dua. Di catatan kita, nomor terbaru berapa? Dua juga. Cocok. Sekarang boleh kita tampilkan.

**06.5 · 03:07 · 11 detik** [Visual] — Beri kesempatan kelas menjawab. Tunjuk nomor satu dan label LATEST di baris kedua.

> Sekarang giliran kalian. A jawab nomor satu. Nomor terbaru masih dua. Sama nggak? Beda, ya. Jadi, daftar di HP kita biarin.

**06.6 · 03:18 · 12 detik** [Visual] — Ulangi tanpa mengubah urutan. Tekankan beda waktu mengirim dan menerima.

> Coba lihat lagi kapan angka dua jadi nomor terbaru. Pas request dikirim, ya. Nanti, waktu jawabannya sampai, baru kita bandingin kedua nomor tadi.

## 07 · Uji aturan kalian · 03:30–04:20

**07.1 · 03:30 · 10 detik** [Visual] — Balik urutan balasan. Tahan dua detik. Saat latihan manual, tunggu jawaban sebelum Lanjut.

> Sekarang saya balik urutannya. A jawab duluan. Kalian pilih mana, tampilin semua sepatu atau tetap nunggu B?

**07.2 · 03:40 · 10 detik** [Visual] — Tunjuk nomor terbaru dan tulisan Searching yang tetap terlihat.

> Kalau kalian pilih nunggu, betul. Waktu A jawab, saya udah nyari sepatu lari. Nampilin semua sepatu, meski sebentar, tetap bikin bingung.

**07.3 · 03:50 · 10 detik** [Visual] — Tunjuk hasil setelah B tiba.

> Ini jawaban nomor dua. Cocok sama nomor terakhir yang kita kirim. Sekarang baru kita ganti tulisan “Searching” dengan hasilnya.

**07.4 · 04:00 · 10 detik** [Visual] — Bandingkan kedua HP saat balasan lama tiba.

> Saya putar berdampingan. Sebelum kita cek, daftar lama nimpa hasil pencarian. Sesudah kita cek, sepatu larinya tetap di layar.

**07.5 · 04:10 · 10 detik** [Visual] — Baca hasil kedua percobaan. Kaitkan dengan cara menguji fitur.

> Kalau saya ngetes fitur ini, dua urutan ini saya coba. Mau B duluan atau A duluan, hasil akhirnya harus sama.

## 08 · Apa cukup pakai debounce? · 04:20–04:35

**08.1 · 04:20 · 7 detik** [Hybrid] — Kembali ke kamera. Bahas satu keputusan saat membangun fitur.

> Kenapa nggak tunggu saya berhenti ngetik sebentar sebelum ngirim request? Cara ini namanya debounce.

**08.2 · 04:27 · 8 detik** [Hybrid] — Tarik garis di bawah fungsi masing-masing. Bedakan jumlah request dan urutan balasan.

> Debounce bisa ngurangin jumlah request. Tapi kalau dua request udah jalan, saya tetap perlu ngecek balasannya.

## 09 · Latihan terakhir · 04:35–04:50

**09.1 · 04:35 · 7 detik** [Hybrid] — Ajukan variasi yang belum dicontohkan. Diam dua detik sebelum pindah beat.

> Terakhir, saya kosongin kolom pencarian. Balasan lama datang. Boleh muncul?

**09.2 · 04:42 · 8 detik** [Hybrid] — Tunjuk nomor baru untuk kolom kosong. Hubungkan dengan aturan tadi.

> Nggak. Saya naikin nomornya jadi tiga, meski nggak ngirim request baru. Nomor dua udah nggak cocok.

## 10 · Satu pertanyaan lagi · 04:50–05:00

**10.1 · 04:50 · 10 detik** [Instructor] — Kamera penuh. Beri jeda sebelum mengajak kelas kembali.

> Jadi, ikuti pencarian terakhir. Nah, kalau harga lama masih muncul setelah kita refresh, kenapa? Kita bahas di kelas berikutnya.
