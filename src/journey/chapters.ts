import type { Chapter, LabState } from './types';

export function buildChapters(lab: LabState): Chapter[] {
  const { urlProtocol, urlDomain, productId, dnsCached, cacheHit, responseCode } = lab;
  const fullUrl = `${urlProtocol}://${urlDomain}/produk/${productId}`;
  const dnsLatency = dnsCached ? 1 : 45;
  const backendLatency = cacheHit ? 4 : 38;
  const port = urlProtocol === 'https' ? '443' : '80';

  return [
    {
      id: 1,
      shortName: 'URL Parsing',
      node: 'browser',
      pipe: null,
      pipeColor: 'cyan',
      glowColor: 'cyan',
      durationMs: 2,
      protocolTag: urlProtocol.toUpperCase(),
      headline: 'Bab 1: Klik & Membedah Alamat Tujuan (URL Parsing)',
      beginner: {
        title: '1. Membaca Alamat Amplop Sebelum Mengirim',
        body: `Saat kamu mengklik tombol produk, browser langsung bertindak seperti petugas pos yang teliti. Ia memecah alamat "${fullUrl}" menjadi 3 bagian: cara pengiriman aman (${urlProtocol.toUpperCase()}), nama gedung tujuan (${urlDomain}), dan nomor ruangan yang dicari (/produk/${productId}).`,
        takeaway: 'Tanpa memecah URL, browser tidak tahu siapa yang harus dihubungi dan data apa yang harus diminta.',
        envelopeStatus: 'Menulis Alamat di Amplop',
        analogyFields: [
          { label: 'Metode Keamanan', value: `${urlProtocol.toUpperCase()} (Kurir Berlapis Baja)` },
          { label: 'Gedung Tujuan (Host)', value: urlDomain },
          { label: 'Nomor Ruangan (Path)', value: `/produk/${productId}` },
          { label: 'Jenis Permintaan', value: 'GET (Minta Tampilkan Data)' },
        ],
      },
      engineer: {
        title: '1. Lexical URL Parsing & Connection Pool Check',
        body: `Browser mem-parsing string URL sesuai standar WHATWG URL Specification menjadi scheme (${urlProtocol}), authority/host (${urlDomain}), dan path (/produk/${productId}). Browser juga memeriksa HSTS Preload List untuk memastikan koneksi wajib memakai HTTPS.`,
        takeaway: 'URL parsing memvalidasi karakter ASCII/Punycode serta menyiapkan HTTP Method dan target resource sebelum socket dibuka.',
        envelopeStatus: 'URL Parsed → Ready for DNS',
        analogyFields: [
          { label: 'Scheme / Protocol', value: `${urlProtocol}:// (Port ${port})` },
          { label: 'Authority / Host', value: urlDomain },
          { label: 'Resource Path', value: `/produk/${productId}` },
          { label: 'HSTS Enforcement', value: urlProtocol === 'https' ? 'ENABLED (Strict-Transport)' : 'DISABLED (Plaintext)' },
        ],
      },
      rawCode: `// WHATWG URL Parser Output
{
  "href": "${fullUrl}",
  "protocol": "${urlProtocol}:",
  "hostname": "${urlDomain}",
  "port": "${port}",
  "pathname": "/produk/${productId}",
  "method": "GET"
}`,
    },
    {
      id: 2,
      shortName: 'DNS Lookup',
      node: 'dns',
      pipe: ['browser', 'dns'],
      pipeColor: 'cyan',
      glowColor: 'cyan',
      durationMs: dnsLatency,
      protocolTag: 'DNS / UDP:53',
      headline: 'Bab 2: DNS Lookup (Mencari Alamat IP Server)',
      beginner: {
        title: '2. Membuka Buku Telepon Raksasa Internet (DNS)',
        body: `Komputer tidak mengerti nama "${urlDomain}", komputer hanya paham nomor koordinat angka (IP Address). Karena itu, browser menelepon DNS Resolver—seperti menanyakan nomor telepon ke pusat informasi—dan mendapat jawaban: alamat rumah "${urlDomain}" adalah 104.21.45.12!`,
        takeaway: dnsCached
          ? 'Karena alamat sudah dicatat di memori sementara (Cache), browser langsung ingat dalam 1 ms tanpa perlu bertanya jauh-jauh!'
          : 'Karena baru pertama kali dikunjungi (Uncached), DNS harus bertanya ke beberapa server pusat sehingga memakan waktu 45 ms.',
        envelopeStatus: dnsCached ? 'Alamat Ditemukan di Catatan Lokal (1 ms)' : 'Alamat Ditemukan via DNS Server (45 ms)',
        analogyFields: [
          { label: 'Pertanyaan Browser', value: `"Di mana lokasi ${urlDomain}?"` },
          { label: 'Status Ingatan (Cache)', value: dnsCached ? 'CACHE HIT (Ingat di Memori Lokal)' : 'CACHE MISS (Tanya ke Pusat DNS)' },
          { label: 'Alamat IP Ditemukan', value: '104.21.45.12' },
          { label: 'Waktu Pencarian', value: `${dnsLatency} milidetik` },
        ],
      },
      engineer: {
        title: '2. Recursive DNS Resolution & A-Record Lookup',
        body: `Browser memeriksa Browser Cache → OS Hosts/DNS Cache. ${dnsCached ? 'Record ditemukan di local cache (TTL masih aktif).' : 'Karena cache miss, query UDP port 53 dikirim ke Recursive Resolver (1.1.1.1) melalui Root → TLD (.id) → Authoritative Nameserver untuk mendapatkan IPv4 A-Record.'}`,
        takeaway: 'DNS caching secara drastis memangkas latensi awal koneksi (TTFB) dengan menghindari round-trip ke nameserver otoritatif.',
        envelopeStatus: `Resolved → 104.21.45.12 (${dnsLatency} ms)`,
        analogyFields: [
          { label: 'Query Type', value: 'A Record (IPv4) & AAAA (IPv6)' },
          { label: 'Resolution Path', value: dnsCached ? 'OS Local Stub Resolver' : 'Root → .id TLD → Auth NS' },
          { label: 'Resolved IPv4', value: '104.21.45.12 (TTL: 300s)' },
          { label: 'Lookup Latency', value: `${dnsLatency} ms` },
        ],
      },
      rawCode: `;; DNS QUERY & ANSWER SECTION
;; OPT PSEUDOSECTION: UDP Payload Size: 1232
;; QUESTION SECTION:
;${urlDomain}.                  IN      A

;; ANSWER SECTION:
${urlDomain}.           300     IN      A       104.21.45.12

;; Query time: ${dnsLatency} msec (${dnsCached ? 'LOCAL CACHE HIT' : 'RECURSIVE LOOKUP'})
;; SERVER: 1.1.1.1#53(1.1.1.1)`,
    },
    {
      id: 3,
      shortName: 'TCP & TLS Lock',
      node: 'gateway',
      pipe: ['browser', 'gateway'],
      pipeColor: 'amber',
      glowColor: 'amber',
      durationMs: 24,
      protocolTag: 'TCP + TLS 1.3',
      headline: 'Bab 3: Jabat Tangan TCP & Mengunci Terowongan TLS',
      beginner: {
        title: '3. Jabat Tangan 3 Langkah & Mengunci Brankas Rahasia',
        body: 'Sebelum surat pesanan dikirim, browser dan server memastikan keduanya siap terhubung lewat "jabat tangan" 3 langkah (Halo? → Halo, saya siap! → Oke, mulai!). Setelah tersambung, mereka memasang gembok sandi rahasia (TLS/HTTPS) agar tidak ada penyadap di jalan yang bisa mengintip isi paket.',
        takeaway: 'Ikon gembok di bilah alamat browser muncul tepat setelah proses enkripsi TLS berhasil disepakati.',
        envelopeStatus: 'Terowongan Terenkripsi Terkunci 🔒',
        analogyFields: [
          { label: 'Langkah 1 (SYN)', value: 'Browser: "Halo server, apakah jalur aman?"' },
          { label: 'Langkah 2 (SYN-ACK)', value: 'Server: "Halo, jalur aman dan siap!"' },
          { label: 'Langkah 3 (ACK)', value: 'Browser: "Oke, mari kunci jalur kita!"' },
          { label: 'Keamanan (TLS)', value: 'Gembok Hijau Aktif (Anti-Sadap)' },
        ],
      },
      engineer: {
        title: '3. TCP 3-Way Handshake & TLS 1.3 Cryptographic Handshake',
        body: 'Socket TCP membuka koneksi ke 104.21.45.12:443 melalui pertukaran paket SYN, SYN-ACK, dan ACK (1 RTT). Dilanjutkan TLS 1.3 Handshake (ECDHE key exchange + verifikasi sertifikat X.509) yang hanya membutuhkan 1 RTT tambahan untuk menghasilkan symmetric session key AES-256-GCM.',
        takeaway: 'TLS 1.3 memangkas waktu negosiasi kriptografi menjadi 1-RTT (atau 0-RTT pada sesi berulang) dibanding TLS 1.2.',
        envelopeStatus: 'TCP ESTABLISHED + TLS 1.3 VERIFIED',
        analogyFields: [
          { label: 'TCP State', value: 'SYN_SENT → ESTABLISHED (1 RTT)' },
          { label: 'TLS Version', value: 'TLSv1.3 (Cipher: TLS_AES_256_GCM_SHA384)' },
          { label: 'Key Exchange', value: 'X25519 Ephemeral Diffie-Hellman' },
          { label: 'ALPN Protocol', value: 'h2 (HTTP/2 Negotiated)' },
        ],
      },
      rawCode: `// TCP 3-Way Handshake & TLS 1.3 Trace
[00.0ms] Client -> Server : TCP [SYN] Seq=0 Win=65535
[11.2ms] Server -> Client : TCP [SYN, ACK] Seq=0 Ack=1
[11.4ms] Client -> Server : TCP [ACK] Seq=1 Ack=1
[11.5ms] Client -> Server : TLSv1.3 ClientHello (SNI: ${urlDomain}, ALPN: h2)
[23.8ms] Server -> Client : TLSv1.3 ServerHello + Certificate + Finished
[24.0ms] Secure Channel Ready (AES-256-GCM)`,
    },
    {
      id: 4,
      shortName: 'Kirim Request',
      node: 'gateway',
      pipe: ['browser', 'gateway'],
      pipeColor: 'cyan',
      glowColor: 'cyan',
      durationMs: 8,
      protocolTag: 'HTTP/2 GET',
      headline: 'Bab 4: Mengirim Surat Pesanan (HTTP Request)',
      beginner: {
        title: '4. Paket Data Meluncur Membawa Surat Permintaan',
        body: `Kini terowongan aman sudah terbuka! Browser memasukkan surat permintaan resmi (HTTP GET) ke dalam amplop digital. Di dalamnya tertulis barang apa yang diminta (/produk/${productId}), identitas sesi login (Cookie), serta format balasan yang diinginkan (JSON/HTML).`,
        takeaway: 'Setiap kali kamu membuka halaman web, browser selalu menyertakan "Headers" sebagai kartu identitas pengirim.',
        envelopeStatus: 'Paket Meluncur Menuju Server 🚀',
        analogyFields: [
          { label: 'Isi Surat Utama', value: `Tolong kirimkan data /produk/${productId}` },
          { label: 'Kartu Identitas (Header)', value: 'Browser: Chrome, Bahasa: id-ID' },
          { label: 'Stempel Login (Cookie)', value: 'session_id=usr_9981_aktif' },
          { label: 'Jalur Pengiriman', value: 'Terowongan HTTPS Terenkripsi' },
        ],
      },
      engineer: {
        title: '4. HTTP/2 Framing & Header Serialization (HPACK)',
        body: `Browser menyusun HTTP Request frame terkompresi (HPACK) berisi Request-Line (GET /produk/${productId} HTTP/2), Host header, Accept header, serta Authorization/Cookie credentials, lalu mengirimkannya melalui stream TCP terenkripsi ke edge server.`,
        takeaway: 'HTTP/2 mengirimkan data dalam bentuk binary frames pada Stream ID tertentu sehingga mendukung multiplexing tanpa head-of-line blocking di layer HTTP.',
        envelopeStatus: 'HTTP/2 HEADERS Frame Sent (Stream #1)',
        analogyFields: [
          { label: 'Request Line', value: `GET /produk/${productId} HTTP/2` },
          { label: 'Host Header', value: urlDomain },
          { label: 'Accept', value: 'application/json, text/html' },
          { label: 'Auth / Cookie', value: 'Cookie: sid=eyJhbGci... (HttpOnly; Secure)' },
        ],
      },
      rawCode: `GET /produk/${productId} HTTP/2
Host: ${urlDomain}
User-Agent: Mozilla/5.0 (InteractiveLab/2.0)
Accept: application/json
Accept-Language: id-ID,id;q=0.9,en;q=0.8
Accept-Encoding: gzip, deflate, br
Cookie: session_id=usr_9981_aktif; theme=dark`,
    },
    {
      id: 5,
      shortName: 'CDN & Satpam',
      node: 'gateway',
      pipe: ['gateway', 'backend'],
      pipeColor: 'amber',
      glowColor: 'amber',
      durationMs: 6,
      protocolTag: 'L7 PROXY / WAF',
      headline: 'Bab 5: Gerbang Masuk (CDN, Satpam WAF & Load Balancer)',
      beginner: {
        title: '5. Pemeriksaan Keamanan & Pembagian Antrean Server',
        body: 'Paket tiba di gerbang utama perusahaan! Pertama, Satpam Keamanan (WAF) memeriksa apakah amplop ini aman dan bukan kiriman spam/hacker. Setelah lolos, Resepsionis Pintar (Load Balancer) melihat ruang server mana yang paling luang, lalu mengarahkan paket ke sana agar tidak terjadi antrean macet.',
        takeaway: 'Situs besar punya banyak server kembar; Load Balancer bertugas membagi pekerjaan secara adil agar situs tidak lambat.',
        envelopeStatus: 'Lolos Pemeriksaan & Diteruskan ke Backend',
        analogyFields: [
          { label: 'Pemeriksaan Satpam (WAF)', value: 'AMAN (Bukan Serangan Bot/Spam)' },
          { label: 'Cek Kuota Antrean', value: 'Aman (Permintaan ke-3 dari 100/menit)' },
          { label: 'Keputusan Resepsionis', value: 'Arahkan ke Server Backend #02 (Luang)' },
          { label: 'Waktu Proses Gerbang', value: '6 milidetik' },
        ],
      },
      engineer: {
        title: '5. Edge WAF Inspection, TLS Termination & L7 Load Balancing',
        body: 'Reverse Proxy / Load Balancer (Nginx/Envoy) melakukan TLS termination, memvalidasi aturan OWASP WAF & rate limiting, menyuntikkan header X-Forwarded-For, lalu meneruskan request ke upstream backend pod yang sehat menggunakan algoritma Least Connections.',
        takeaway: 'Memisahkan TLS termination dan rate limiting di layer proxy membuat aplikasi backend tetap ringan dan fokus pada logika bisnis.',
        envelopeStatus: 'Routed to Upstream backend-pod-02',
        analogyFields: [
          { label: 'WAF & Rate Limit', value: 'PASSED (TokenBucket: 97/100 remaining)' },
          { label: 'Load Balancing Algo', value: 'Least Connections (Active: 14 conns)' },
          { label: 'Selected Upstream', value: '10.0.14.22:8080 (backend-pod-02)' },
          { label: 'Injected Headers', value: 'X-Request-ID: req-42a9, X-Forwarded-Proto: https' },
        ],
      },
      rawCode: `// Envoy L7 Reverse Proxy Routing Log
{
  "request_id": "req-42a9-881f",
  "waf_inspection": "CLEAN",
  "rate_limit_status": "ALLOWED (97/100)",
  "load_balancer_strategy": "LEAST_CONNECTIONS",
  "upstream_target": "backend-pod-02 (10.0.14.22:8080)",
  "proxy_latency_ms": 6
}`,
    },
    {
      id: 6,
      shortName: 'Otak & Memori',
      node: cacheHit ? 'cache' : 'db',
      pipe: cacheHit ? ['backend', 'cache'] : ['backend', 'db'],
      pipeColor: cacheHit ? 'emerald' : 'cyan',
      glowColor: cacheHit ? 'emerald' : 'cyan',
      durationMs: backendLatency,
      protocolTag: cacheHit ? 'REDIS HIT' : 'SQL QUERY',
      headline: 'Bab 6: Otak Aplikasi Memeriksa Catatan Kilat & Gudang Data',
      beginner: {
        title: cacheHit
          ? '6. Data Ditemukan di Meja Catatan Kilat (Cache Hit!)'
          : '6. Tidak Ada di Meja Kilat → Ambil dari Lemari Arsip (Cache Miss)',
        body: cacheHit
          ? `Backend Server menerima pesanan produk #${productId}. Sebelum repot berjalan ke gudang arsip yang jauh, ia melirik catatan tempel di meja kerjanya (Redis Cache). Ternyata data produk #${productId} sudah tersedia di sana! Data langsung diambil dalam 4 ms!`
          : `Backend Server mengecek catatan kilat di mejanya (Redis Cache), namun catatan produk #${productId} belum ada (Cache Miss). Server pun berjalan ke lemari arsip utama (Database PostgreSQL), mencari berkas produk #${productId}, lalu menyalinnya ke meja catatan kilat untuk pembeli berikutnya.`,
        takeaway: cacheHit
          ? 'Cache Hit membuat aplikasi terasa instan karena data diambil langsung dari memori RAM super cepat.'
          : 'Pola "Cache-Aside" memastikan database hanya bekerja saat data belum tersimpan di cache.',
        envelopeStatus: cacheHit ? 'Data Diambil dari Redis Cache (4 ms) ⚡' : 'Data Diambil dari Database Utama (38 ms) 🗄️',
        analogyFields: [
          { label: 'Pelaksana Tugas', value: 'Backend Server #02' },
          { label: 'Cek Meja Kilat (Redis)', value: cacheHit ? 'ADA! (Cache Hit — Super Cepat)' : 'KOSONG (Cache Miss)' },
          { label: 'Akses Gudang (Database)', value: cacheHit ? 'TIDAK PERLU (Dihemat!)' : `Ambil Data Produk ID #${productId}` },
          { label: 'Total Waktu Proses', value: `${backendLatency} milidetik` },
        ],
      },
      engineer: {
        title: cacheHit
          ? '6. Cache-Aside Hit: Sub-Millisecond Read from Redis RAM'
          : '6. Cache-Aside Miss → Indexed PostgreSQL Query & Cache Write',
        body: cacheHit
          ? `Order/Product Service mengeksekusi 'GET product:${productId}' pada Redis Cluster. Key ditemukan di memori (Cache Hit) dengan sisa TTL 240 detik. Query ke PostgreSQL sepenuhnya dihindari sehingga IOPS database tetap rendah.`
          : `Lookup 'GET product:${productId}' di Redis mengembalikan (nil). Service mengambil koneksi dari pgx pool, menjalankan B-Tree Primary Key lookup di PostgreSQL, lalu mengeksekusi 'SETEX product:${productId} 300' untuk menghangatkan cache.`,
        takeaway: cacheHit
          ? 'In-memory key-value store memotong latensi I/O disk hingga 10x–50x lipat.'
          : 'Selalu gunakan indeks (Primary Key / B-Tree) pada klausa WHERE agar query database berjalan dalam O(log n).',
        envelopeStatus: cacheHit ? 'REDIS HIT (4 ms) — DB BYPASSED' : 'DB INDEX SCAN + CACHE POPULATED (38 ms)',
        analogyFields: [
          { label: 'Service Handler', value: `ProductService.GetByID(ctx, "${productId}")` },
          { label: 'Redis Lookup', value: cacheHit ? `HIT: "product:${productId}" (0.6ms)` : `MISS: "product:${productId}" (nil)` },
          { label: 'PostgreSQL Query', value: cacheHit ? 'SKIPPED (0 queries)' : `SELECT * FROM products WHERE id = ${productId}; (31ms)` },
          { label: 'Cache Hydration', value: cacheHit ? 'TTL Refreshed' : `SETEX product:${productId} 300 <json>` },
        ],
      },
      rawCode: cacheHit
        ? `// Redis In-Memory Cache Hit
> GET "product:${productId}"
"{\\"id\\":${productId},\\"name\\":\\"Mechanical Keyboard Pro\\",\\"price_idr\\":1250000,\\"stock\\":18}"

// Telemetry:
// Redis RTT: 0.6ms | Serialization: 3.4ms | DB Queries: 0`
        : `-- 1. Redis Lookup -> (nil) [Cache Miss]
-- 2. Executed on PostgreSQL Primary:
SELECT id, name, price_idr, stock, updated_at
FROM products
WHERE id = ${productId};

-- Result: 1 row returned in 31.2ms
-- 3. Cache Write-Back:
SETEX "product:${productId}" 300 '{"id":${productId},"name":"Mechanical Keyboard Pro"...}'`,
    },
    {
      id: 7,
      shortName: 'Response & Layar',
      node: 'browser',
      pipe: ['backend', 'browser'],
      pipeColor: responseCode === 200 ? 'emerald' : responseCode === 404 ? 'amber' : 'rose',
      glowColor: responseCode === 200 ? 'emerald' : responseCode === 404 ? 'amber' : 'rose',
      durationMs: 12,
      protocolTag: `HTTP ${responseCode}`,
      headline: 'Bab 7: Paket Pulang Membawa Balasan & Layar Menyala!',
      beginner: {
        title:
          responseCode === 200
            ? '7. Paket Pulang dengan Status "200 OK" & Layar Menampilkan Produk!'
            : responseCode === 404
              ? '7. Paket Pulang dengan Kabar "404 Tidak Ditemukan"'
              : '7. Paket Pulang dengan Kabar "500 Server Sedang Gangguan"',
        body:
          responseCode === 200
            ? 'Backend membungkus data produk dalam format rapi (JSON), lalu mengirimkannya pulang melewati jalur terenkripsi menuju browser kamu. Browser membaca kode "200 OK" (Berhasil!), lalu merakit teks, harga, dan gambar produk ke layar dalam sekejap mata!'
            : responseCode === 404
              ? `Server memeriksa gudang, ternyata produk dengan ID #${productId} tidak terdaftar. Server mengirimkan amplop balasan berlabel "404 Not Found" agar browser menampilkan pesan ramah "Produk Tidak Ditemukan" kepada pengguna.`
              : 'Terjadi kendala tak terduga di dalam dapur server saat memproses data. Server mengirimkan kode "500 Internal Server Error" agar browser bisa menampilkan tombol "Coba Muat Ulang" dengan sopan.',
        takeaway: 'Kode status HTTP (200, 404, 500) adalah bahasa universal antara server dan browser untuk mengabarkan hasil permintaan.',
        envelopeStatus: responseCode === 200 ? 'Selesai! Halaman Dirender di Layar ✨' : `Selesai dengan Status HTTP ${responseCode}`,
        analogyFields: [
          {
            label: 'Kode Status Balasan',
            value:
              responseCode === 200
                ? '200 OK (Sukses Sempurna!)'
                : responseCode === 404
                  ? '404 Not Found (Barang Tidak Ada)'
                  : '500 Internal Error (Server Gangguan)',
          },
          { label: 'Isi Paket Balasan', value: responseCode === 200 ? `Data Produk #${productId} (JSON)` : 'Pesan Informasi Error' },
          { label: 'Tugas Akhir Browser', value: responseCode === 200 ? 'DOM Rendering & Tampilkan Gambar' : 'Tampilkan Halaman Notifikasi' },
          { label: 'Status Perjalanan', value: 'Tuntas (Round-Trip Complete)' },
        ],
      },
      engineer: {
        title: `7. HTTP/2 ${responseCode} Response Serialization & Browser DOM/CSSOM Render`,
        body:
          responseCode === 200
            ? 'Server mengompresi payload JSON dengan algoritma Brotli (Content-Encoding: br) dan mengirimkan frame HTTP/2 status 200 OK. Browser mendekode payload, memperbarui state UI/DOM, dan melakukan Composite Paint ke layar pada 60fps.'
            : responseCode === 404
              ? `Resource dengan identifier '${productId}' tidak ditemukan di datastore. Endpoint mengembalikan status 404 Not Found beserta payload error terstruktur (RFC 7807 Problem Details) tanpa membocorkan stack trace internal.`
              : 'Unhandled exception atau timeout pada upstream service memicu status 500 Internal Server Error. Client menangkap status non-2xx dan mengaktifkan mekanisme retry/fallback UI.',
        takeaway: 'Selalu kembalikan HTTP Status Code yang semantik beserta header caching dan kompresi untuk pengalaman pengguna optimal.',
        envelopeStatus: `HTTP/2 ${responseCode} Delivered`,
        analogyFields: [
          { label: 'HTTP Status', value: `${responseCode} ${responseCode === 200 ? 'OK' : responseCode === 404 ? 'Not Found' : 'Internal Server Error'}` },
          { label: 'Compression', value: 'Brotli (br) — Saved 68% bandwidth' },
          { label: 'Cache-Control', value: responseCode === 200 ? 'public, max-age=60' : 'no-store' },
          { label: 'Client Rendering', value: responseCode === 200 ? 'JSON Parse → Virtual DOM Diff → Paint' : 'Error Boundary Fallback UI' },
        ],
      },
      rawCode:
        responseCode === 200
          ? `HTTP/2 200 OK
Content-Type: application/json; charset=utf-8
Content-Encoding: br
X-Cache: ${cacheHit ? 'HIT' : 'MISS'}
Cache-Control: public, max-age=60

{
  "status": "success",
  "data": {
    "id": ${productId},
    "name": "Mechanical Keyboard Pro",
    "price_idr": 1250000,
    "in_stock": true
  }
}`
          : responseCode === 404
            ? `HTTP/2 404 Not Found
Content-Type: application/problem+json

{
  "type": "https://${urlDomain}/errors/not-found",
  "title": "Produk Tidak Ditemukan",
  "status": 404,
  "detail": "Produk dengan ID '${productId}' tidak tersedia di katalog."
}`
            : `HTTP/2 500 Internal Server Error
Content-Type: application/problem+json

{
  "type": "https://${urlDomain}/errors/internal-error",
  "title": "Gangguan Internal Server",
  "status": 500,
  "detail": "Terjadi kesalahan sementara saat memproses permintaan. Silakan coba lagi."
}`,
    },
  ];
}

export const NODE_META: Record<string, { label: string; sub: string; badge: string; row: 1 | 2 }> = {
  browser: { label: 'Browser Kamu', sub: 'toko.id/produk/42', badge: 'Pengirim', row: 1 },
  dns: { label: 'DNS Resolver', sub: '104.21.45.12', badge: 'Buku Alamat', row: 1 },
  gateway: { label: 'CDN & Load Balancer', sub: 'Satpam & Pengatur', badge: 'Gerbang', row: 1 },
  backend: { label: 'Backend Server', sub: 'Logika Aplikasi', badge: 'Otak Kerja', row: 2 },
  cache: { label: 'Redis Cache', sub: 'Memori Kilat (RAM)', badge: 'Meja Cepat', row: 2 },
  db: { label: 'Database Utama', sub: 'Lemari Arsip SQL', badge: 'Gudang Utama', row: 2 },
};
