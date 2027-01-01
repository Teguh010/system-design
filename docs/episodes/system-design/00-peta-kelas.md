# System Design · EP 00 · Saat satu server kewalahan

**The Classroom · Versi singkat** · 00:57 · 1 scene · 5 beat

[Director](http://localhost:3000/prototype/director/sd-00/?cut=short) · [Naskah lengkap](00-what-is-system-design.md)

## 01 · Saat satu server kewalahan · 00:00–00:57

**01.1 · 00:00 · 12 detik** [02.1] [Visual] — Tunjuk HP, lalu ikuti request dan response.

> Di Vision Store, aplikasi di HP minta daftar sepatu. Server mengirim datanya balik. Waktu toko baru buka, satu server cukup.

**01.2 · 00:12 · 14 detik** [05.1] [Visual] — Tunjuk request yang menumpuk dan dua server tambahan.

> Begitu ada promo, pengunjungnya membeludak. Satu server mulai kewalahan. Kita jalankan beberapa salinan program toko yang sama. Tiap salinan ini disebut replica.

**01.3 · 00:26 · 11 detik** [05.2] [Visual] — Ikuti tiga request lewat load balancer.

> Yang membagi request ke tiga server ini namanya load balancer. Mirip petugas antrean yang mengarahkan pembeli ke kasir yang tersedia.

**01.4 · 00:37 · 9 detik** [05.3] [Visual] — Sorot server yang mati dan jalur penggantinya.

> Begitu load balancer mendeteksi salah satu server mati, request baru diarahkan ke server yang masih hidup.

**01.5 · 00:46 · 11 detik** [12.1] [Hybrid] — Tunjuk pembagian beban ke tiga server.

> Jadi, kita bisa nambah server untuk berbagi beban. Load balancer yang mengarahkan tiap request ke server yang siap melayani.
