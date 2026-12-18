import type { Program } from './episode';

export const intro: Program = {
  full: {
    title: 'Kenapa kita perlu belajar System Design?',
    file: '00-kenapa-system-design.md', count: 15, seconds: 120,
    pauses: { '01.2': 1, '06.2': 2 },
    marks: {
      '01.1': [['Budi', 3], ['barengan', 6.5]],
      '02.1': [['Kita kasih', 3], ['Awalnya', 5], ['Naik jadi', 8]],
      '02.2': [['satu juta', 1.4], ['Di contoh', 4], ['Budi', 7]],
      '03.2': [['server', 2], ['database', 3.5], ['Kita rancang', 5]],
      '04.1': [['Kalau satu', 3.2], ['tambah', 5]],
      '04.2': [['load balancer', 3]],
      '04.3': [['cache', 4]],
      '04.4': [['message queue', 5]],
      '04.5': [['mati', 1.5], ['Kita bakal', 5]],
      '05.1': [['Sistem ngecek', 2], ['lalu buat', 4], ['Dua-duanya', 5.5]],
      '05.2': [['Sekarang', 3.5], ['Yang lain', 5.5]],
      '06.1': [['Kita mulai', 5]],
    },
  },
  short: {
    title: 'Sepasang sepatu, kok dua-duanya berhasil?',
    file: '00-stok-terakhir.md', count: 6, seconds: 45,
    pauses: { '01.2': 1, '03.2': 2 },
    marks: {
      '01.1': [['Budi', 3], ['barengan', 6.5]],
      '02.1': [['Pesanan Andi', 4]],
      '02.2': [['Cuma Budi', 3.5], ['Andi', 5]],
      '03.1': [['Mulai dari', 5]],
    },
  },
  terms: [
    { name: 'System Design', meaning: 'Merancang kerja antarkomponen', shot: '03.1', at: 5, wideY: 168, tallY: 218 },
  ],
  sounds: {
    '01.1': [[0.1, 'typing'], [2.8, 'asset'], [3.3, 'asset'], [6.5, 'pair']],
    '01.2': [[0.3, 'received'], [2.5, 'pressure']],
    '02.1': [[0.2, 'asset'], [3, 'typing'], [5, 'slot'], [8, 'slot']],
    '02.2': [[1.4, 'typing'], [2, 'meter', 2], [4, 'pressure'], [5, 'read'], [7, 'typing']],
    '03.1': [[0.1, 'tap'], [8.5, 'packet']],
    '03.2': [[0.1, 'asset'], [2, 'asset'], [3.5, 'asset'], [5, 'send'], [5.9, 'hit'], [6.8, 'write']],
    '04.1': [[0.15, 'typing'], [5, 'asset']],
    '04.2': [[0.2, 'typing'], [3, 'asset'], [4, 'packet'], [4.9, 'hit'], [5.4, 'packet'], [6.3, 'hit']],
    '04.3': [[0.2, 'typing'], [4, 'asset'], [4.8, 'packet'], [5.7, 'read']],
    '04.4': [[0.2, 'typing'], [5, 'asset'], [5.4, 'packet'], [6.3, 'slot']],
    '04.5': [[0.1, 'typing'], [1.5, 'pressure'], [3.2, 'send'], [4.1, 'hit'], [5, 'received']],
    '05.1': [[0.1, 'typing'], [2, 'read'], [4, 'read'], [5.5, 'pressure']],
    '05.2': [[0.1, 'typing'], [3.5, 'write'], [5.5, 'tap']],
    '06.1': [[0.1, 'asset'], [2, 'typing'], [5, 'packet'], [6, 'asset']],
    '06.2': [[1.2, 'tap'], [3, 'typing']],
  },
};
