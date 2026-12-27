import type { Program, SoundCue } from './episode';

export const pricing = { before: 100, promo: 50, andi: '09:00', sale: '12:00', alex: '12:05' };
export const viewers = 10_000;
export const interval = 10;
export const requests = viewers / interval;
export const fmt = (n: number) => n.toLocaleString('en-US');
export const endpoint = 'https://dummyjson.com/products/1';
export const statusCommand = 'curl -si ' + endpoint + ' | head -1';
export const bodyCommand = 'curl -s ' + endpoint + " | jq '{title, price}'";

// The two cuts share the same product and events, with different narration timing.
export const priceClock = (short: boolean) => short
  ? { first: .45, second: 3.6, lift: .3, alex: 1.5, andi: 5.2, explain: 9, snapshot: 2.6, change: 6 }
  : { first: 7.6, second: 11, lift: .4, alex: 1.7, andi: 6.5, explain: 11, snapshot: 5.2, change: 10 };
function priceSounds(short: boolean): Record<string, SoundCue[]> {
  const t = priceClock(short);
  return {
    '01.1': [[.05, 'asset'], [t.first, 'slot'], [t.second, 'slot']],
    '05.3': short ? [[.1, 'asset'], [2.5, 'write'], [5, 'send']] : [[.1, 'slot']],
    '05.4': [[t.lift, 'meter', 1], [t.alex, 'received'], [t.andi, 'slot'], [t.explain, 'typing']],
    '05.5': [[.1, 'asset'], [t.snapshot, 'typing'], [t.change, 'write']],
  };
}

export const products: Program = {
  cameraCuts: true,
  full: {
    file: 'system-design/01-client-server-request-response.md',
    title: 'Client, Server, Request & Response', count: 31, seconds: 412,
    pauses: { '03.3': 3, '05.3': 3, '07.2': 3 },
    marks: {
      '01.1': [['Di HP Andi', 7.6], ['Di HP Alex', 11]],
      '01.2': [['dan ini', 3.8], ['Di akhir video', 9]],
      '02.1': [['Andi dan Alex', 7.5], ['Sarah', 10]],
      '02.2': [['Andi buka', 4], ['minta daftar', 10]],
      '02.3': [['di sini', 3], ['Ini soal', 8], ['Server saya', 11.5], ['database', 15.6]],
      '03.1': [['dan buka', 3], ['Baris pertamanya', 6.4]],
      '03.2': [['method', 1], ['/products', 6.3], ['Untuk bikin', 10.5], ['POST', 14]],
      '03.3': [['ada angka', 3]], '03.4': [['Request cuma', 1.5], ['Harganya', 5]],
      '04.1': [['lalu baca', 2.2], ['Vision One', 5.2], ['seratus dolar', 6.5]],
      '04.2': [['Baris pertamanya', 4.6], ['status code', 7.5], ['Kalau path', 10.5]],
      '04.3': [['JSON', 4], ['name', 5.4], ['price', 7.2]],
      '04.4': [['lalu kode', 3], ['kartu produk', 5.4], ['Dari sinilah', 7]],
      '04.5': [['Server menyiapkan', 2], ['browser ngatur', 4], ['Kalau desain', 6], ['aplikasi mobile', 13]],
      '05.1': [['Sarah', 1.8], ['lima puluh', 5], ['tersimpan', 8.3], ['HP Andi', 10.5]],
      '05.2': [['Alex buka', 1.8], ['Browser Alex', 3.5], ['GET', 7.1]],
      '05.3': [['Harga di HP', 1.5]],
      '05.4': [['lima puluh', 1.7], ['Andi masih', 6.5], ['dan sejak', 11]],
      '05.5': [['Server cuma', 2], ['Response itu', 5.2], ['isinya', 10]],
      '05.6': [['Refresh', 1], ['GET', 2], ['server baca', 4], ['response barunya', 6.3], ['Sekarang', 10]],
      '06.1': [['terminal', 3], ['DummyJSON', 9]],
      '06.2': [['Di body', 3.2], ['title', 4.4], ['price', 5.4]],
      '06.3': [['DevTools', 2.4], ['Network', 4.1], ['Fetch/XHR', 5.5], ['refresh', 6.6], ['Klik satu', 8], ['Headers', 10], ['Response', 13]],
      '06.4': [['response terakhir', 5], ['Kalau isinya', 8.5]],
      '07.1': [['Bisa.', 4.8], ['tiap sepuluh', 6.1]],
      '07.2': [['sepuluh ribu', 1.6], ['satu request', 6.8], ['berapa request', 10.3]],
      '07.3': [['dibagi', 1.3], ['seribu request', 3], ['Padahal', 5.4]],
      '07.4': [['katalog', 1.8], ['Alasannya', 4.7], ['Harga yang', 10], ['Makanya', 16]],
      '07.5': [['Di aplikasi saham', 5]],
      '08.1': [['Selain harga', 2], ['Tulis', 9]],
      '08.2': [['server baru', 4], ['Alamat', 6], ['tapi sebagian', 9], ['Kenapa', 12], ['How the Internet', 15.5]],
    },
  },
  short: {
    file: 'system-design/01-dua-harga.md', title: 'Kenapa harga di dua HP beda?', count: 4, seconds: 42,
    pauses: { '01.2': 3 },
    marks: {
      '01.1': [['Di HP Andi', 1.3], ['Di HP Alex', 3.6]],
      '01.2': [['Jam dua belas', 2.5], ['Alex', 5], ['Harga di', 6.5]],
      '01.3': [['lima puluh', 1.5], ['Andi masih', 5.2], ['Sejak itu', 9]],
      '01.4': [['response', 2.6], ['Di toko ini', 5.4]],
    },
  },
  terms: [
    { shot: '02.3', name: 'Client', meaning: 'Requests data', at: 2.2, wideY: 545, tallY: 824 },
    { shot: '02.3', name: 'Server', meaning: 'Handles requests', at: 6.6, wideY: 545, tallY: 824 },
    { shot: '03.1', name: 'HTTP request', meaning: 'Client → Server', at: 4.6, wideY: 391, tallY: 627 },
    { shot: '04.2', name: 'HTTP response', meaning: 'Server → Client', at: 1.5, wideY: 391, tallY: 627 },
    { shot: '07.1', name: 'Polling', meaning: 'Check at fixed intervals', at: 7.5, wideY: 538, tallY: 725 },
  ],
  inserts: {
    '06.1': { source: 'Terminal', command: statusCommand },
    '06.2': { source: 'Terminal', command: bodyCommand },
    '06.3': { source: 'DevTools', demo: '/prototype/product-demo.html' },
  },
  directions: {
    '01.1': 'Lingkari harga Andi, lalu harga Alex.',
    '02.3': 'Tunjuk browser, server, lalu hubungan ke database.',
    '03.1': 'Tahan paket, lalu buka GET /products.',
    '03.3': 'Biarkan kelas menebak. Tahan request di layar.',
    '05.3': 'Tahan jawaban. Bandingkan dua HP.',
    '05.4': 'Ikuti waktu balasan Alex, lalu Andi.',
    '06.1': 'Rekam terminal terpisah. Jalankan curl untuk melihat status.',
    '06.2': 'Jalankan perintah kedua. Sorot title dan price.',
    '06.3': 'Rekam DevTools terpisah. Network → Fetch/XHR → refresh.',
    '07.2': 'Beri waktu menghitung. Jangan sebut hasilnya dulu.',
    '07.4': 'Tatap kamera. Perlihatkan keempat baris kartu keputusan.',
  },
  sounds: {
    ...priceSounds(false),
    '01.2': [[.1, 'asset'], [3.8, 'typing'], [9, 'slot']],
    '02.1': [[.1, 'asset'], [7.5, 'asset'], [8.3, 'asset'], [10, 'slot']],
    '02.2': [[.1, 'meter', 1], [4, 'asset'], [10, 'send']],
    '02.3': [[11.5, 'slot'], [13.4, 'send'], [15.6, 'hit']],
    '03.1': [[.2, 'slot'], [3, 'asset'], [6.4, 'typing']],
    '03.2': [[1, 'slot'], [6.3, 'slot'], [10.5, 'asset'], [14, 'typing']],
    '03.3': [[3, 'typing']], '03.4': [[.2, 'pressure'], [1.5, 'send'], [3, 'hit'], [5, 'send'], [6.6, 'hit']],
    '04.1': [[2.2, 'read'], [5.2, 'slot'], [6.5, 'typing'], [8.5, 'reply'], [10, 'hit']],
    '04.2': [[.1, 'reply'], [4.6, 'typing'], [7.5, 'slot'], [10.5, 'typing']],
    '04.3': [[.1, 'typing'], [4, 'slot'], [5.4, 'typing'], [7.2, 'slot']],
    '04.4': [[.1, 'reply'], [2.5, 'received'], [3, 'asset'], [5.4, 'slot'], [7, 'typing']],
    '04.5': [[2, 'slot'], [4, 'slot'], [6, 'asset'], [13, 'received']],
    '05.1': [[.1, 'asset'], [1.8, 'asset'], [5, 'tap'], [6.5, 'send'], [7.4, 'hit'], [8.3, 'write'], [10.5, 'slot']],
    '05.2': [[1.8, 'asset'], [3.5, 'send'], [5.5, 'hit'], [6.9, 'read'], [7.1, 'typing'], [8.5, 'hit']],
    '05.6': [[1, 'tap'], [2, 'send'], [3.5, 'hit'], [4, 'send'], [5.3, 'read'], [6.3, 'reply'], [7.5, 'hit'], [8, 'reply'], [9.5, 'received'], [10, 'slot']],
    '06.1': [], '06.2': [], '06.3': [],
    '06.4': [[.1, 'asset'], [5, 'read'], [8.5, 'slot']],
    '07.1': [[.1, 'asset'], [4.8, 'slot'], [6.1, 'packet'], [7.8, 'packet'], [9.5, 'packet']],
    '07.2': [[.1, 'asset'], [1.6, 'meter', 2], [6.8, 'typing'], [10.3, 'slot']],
    '07.3': [[.1, 'typing'], [1.3, 'slot'], [3, 'received'], [5.4, 'meter', 2]],
    '07.4': [[1.8, 'slot'], [4.7, 'slot'], [10, 'slot'], [16, 'received']],
    '07.5': [[.1, 'asset'], [5, 'meter', 3]],
    '08.1': [[2, 'typing'], [9, 'slot']], '08.2': [[.2, 'asset'], [4, 'asset'], [6, 'typing'], [9, 'pressure'], [15.5, 'slot']],
  },
  shortSounds: priceSounds(true),
};
