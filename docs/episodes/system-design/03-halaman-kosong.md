# System Design · EP 03 · Halaman kosong, siapa yang salah?

**Shorts 9:16** · 00:45 · 4 beat · [Versi lengkap](03-api-communication.md)

## 01 · Halaman kosong, siapa yang salah? · 00:00–00:45

**01.1 · 00:00 · 11 detik** [01.1] [Visual] — Tunjuk halaman kosong sejak detik pertama.

> Andi klik link promo dari email kemarin. Yang muncul cuma halaman kosong. Server nggak error, browser juga nggak error.

**01.2 · 00:11 · 16 detik** [03.6] [Hybrid] — Bandingkan dua response. Beri tiga detik untuk menebak.

> Kategori dua puluh satu ada, tapi kosong. Kategori tiga puluh udah dihapus. Server balas dua-duanya 200 OK dengan daftar kosong. Bisa nggak browser bedain?

**01.3 · 00:27 · 8 detik** [03.7] [Visual] — Tunjuk kedua response yang sama persis.

> Nggak bisa. Jawabannya persis sama, jadi Andi nggak tahu kalau promonya udah selesai.

**01.4 · 00:35 · 10 detik** [04.3] [Visual] — Tunjuk 404 dan pesan di HP Andi.

> Perbaikannya ada di kesepakatan API. Kategori yang nggak ada dibalas 404. Browser tinggal nampilin, promo ini udah berakhir.
