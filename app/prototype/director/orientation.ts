import type { Program, SoundCue } from './episode';

export const chapters = [
  'System Design Fundamentals', 'Scalability', 'Data Architecture',
  'Asynchronous Architecture', 'Reliability & Fault Tolerance',
  'Distributed Systems', 'Real-World System Design',
];

export const nodes = ['phone', 'hub', 'catalog', 'orders', 'stock', 'payments', 'queue', 'email'] as const;
export type Part = typeof nodes[number];
export const links = {
  entry: ['phone', 'hub'], read: ['hub', 'catalog'], buy: ['hub', 'orders'],
  lookup: ['catalog', 'stock'], reserve: ['orders', 'stock'], pay: ['orders', 'payments'],
  enqueue: ['orders', 'queue'], notify: ['queue', 'email'],
} as const;
export type Link = keyof typeof links;
type Step = [at: number, caption: string, link?: Link, direction?: 'back' | 'failed'];
export const trip = .82;

// A step controls the annotation, packet, destination pulse and audio on one clock.
export const lessons: Record<string, Step[]> = {
  '03.2': [
    [1.8, 'Follow one order', 'entry'], [3.3, 'Who receives it?', 'buy'],
    [5.6, 'Who checks stock?', 'reserve'], [7, '', 'buy', 'back'], [8, 'Who confirms it?', 'entry', 'back'],
  ],
  '04.1': [
    [1, 'View Catalog', 'entry'], [2, '', 'read'], [4.2, 'Where is the price stored?', 'lookup'],
    [6.7, 'Vision One   ·   $100', 'lookup', 'back'], [7.7, '', 'read', 'back'], [8.7, '', 'entry', 'back'],
  ],
  '04.2': [
    [1.5, 'Flash sale   ·   Traffic surge', 'entry'], [3, '', 'read'],
    [4, '', 'entry'], [4.5, '', 'entry'], [5, '', 'entry'],
    [6.3, 'One bigger server?'], [9.1, 'Or share the load?', 'read'],
  ],
  '04.3': [
    [1, 'Two buyers   ·   One size', 'buy'], [3.2, 'Andi   →   EU 42', 'reserve'],
    [5.4, 'Alex   →   EU 42', 'reserve'], [8, '1 pair   ·   Who gets it?'],
  ],
  '04.4': [
    [.6, 'Order saved', 'buy', 'back'], [2, 'Confirmed', 'entry', 'back'],
    [4.5, 'Send email later', 'enqueue'], [9.4, 'Email sent', 'notify'],
  ],
  '04.5': [
    [.8, 'Place Order', 'buy'], [2.7, 'Order saved', 'buy', 'back'],
    [4, 'Connection lost', 'entry', 'failed'], [7, 'Retry   ·   Same order?', 'entry'], [8.3, '', 'buy'],
  ],
  '04.6': [
    [1, 'Reserve one pair', 'reserve'], [3.4, 'Stock on hold', 'pay'],
    [5.5, 'Payment failed', 'pay', 'back'], [8.7, 'Release the hold', 'reserve'],
  ],
  '04.7': [[2.8, 'Chat'], [4.5, 'Video Streaming'], [6.1, 'Payments'], [8.4, 'Final project   ·   Vision Store at Scale']],
};

export const exercise = (short: boolean) => ({
  buyers: short ? 2 : 3.4, tap: short ? 4.9 : 6.4, disable: short ? 2.6 : 4.4,
  alex: short ? 3.1 : 4.9, shared: short ? 2.1 : 4.6, goal: short ? 4.4 : 8.1,
});

function exerciseSounds(short: boolean): Record<string, SoundCue[]> {
  const t = exercise(short);
  return {
    '02.1': [[.1, 'asset'], [t.buyers, 'asset'], [t.buyers + .55, 'asset'], [t.tap, 'pair']],
    '02.2': [[.35, 'received'], [1.1, 'received'], [2.6, 'pressure']],
    '05.1': [[.1, 'asset'], [t.disable, 'tap'], [t.disable + .25, 'slot']],
    '05.2': [[.2, 'slot'], [t.alex, 'tap'], [t.alex + .25, 'slot']],
    '05.3': [[.1, 'typing'], [t.shared, 'pair'], [t.shared + .9, 'hit'], [t.goal, 'typing']],
  };
}
function mapSounds(steps: Step[]): SoundCue[] {
  const cues: SoundCue[] = [[.1, 'typing']];
  for (const [at, , path, direction] of steps) {
    if (!path) cues.push([at, 'slot']);
    else {
      cues.push([at, direction ? 'reply' : 'send']);
      cues.push([at + trip, direction === 'failed' ? 'pressure' : direction ? 'received' : 'hit']);
    }
  }
  return cues;
}

export const orientation: Program = {
  directions: {
    '01.1': 'Tatap kamera · tunggu sebentar setelah “pesan”',
    '01.2': 'Tunjuk tempat papan akan muncul',
    '02.1': 'Tunjuk sepatunya, lalu kedua HP',
    '02.2': 'Lingkari dua konfirmasi dan satu pasang sepatu',
    '03.1': 'Tunjuk peta Vision Store',
    '03.2': 'Ikuti pesanan Andi dengan spidol',
    '03.3': 'Tunjuk tujuh bab di peta',
    '04.1': 'Tunjuk “View Catalog”, lalu ikuti jalur harga',
    '04.2': 'Tunjuk antrean yang makin panjang',
    '04.3': 'Lingkari stok terakhir untuk ukuran 42',
    '04.4': 'Ikuti jalur email setelah pesanan dikonfirmasi',
    '04.5': 'Tunjuk balasan yang terputus',
    '04.6': 'Ikuti perubahan stok saat pembayaran gagal',
    '04.7': 'Tekankan proyek akhir Vision Store',
    '05.1': 'Tunjuk tombol Andi setelah diketuk',
    '05.2': 'Tunjuk tombol di HP Alex',
    '05.3': 'Tarik garis dari kedua HP ke stok yang sama',
    '06.1': 'Tunjuk satu pasang sepatu dengan spidol',
    '06.2': 'Ikuti jalur kedua HP ke stok',
    '06.3': 'Tandai antrean dan jalur yang putus',
    '06.4': 'Garisbawahi perbedaan kedua pilihan',
    '07.1': 'Ikuti jalur utama di peta',
    '07.2': 'Tunjuk server dengan spidol, lalu “View Catalog”',
    '07.3': 'Tatap kamera · beri jeda setelah pertanyaan',
  },
  full: {
    file: 'system-design/00-what-is-system-design.md', title: 'What is System Design?', count: 24, seconds: 240,
    pauses: { '02.2': 2, '05.2': 2, '06.1': 2 },
    marks: {
      '02.1': [['Andi', 3.4], ['barengan', 6.4]],
      '03.1': [['Sekarang', 1.6]],
      '03.2': [['Coba', 1.8], ['Siapa yang nerima', 3.3], ['Siapa yang ngecek', 5.6], ['Siapa yang ngabarin', 8]],
      '03.3': [['tujuh bab', 4.2]],
      '04.1': [['dari mana', 4.2]],
      '04.2': [['Kalau ribuan', 1.5], ['Pakai', 6.3], ['atau beberapa', 9.1]],
      '04.3': [['Ingat', 5.4]],
      '04.4': [['tapi email', 4.5]],
      '04.5': [['koneksinya', 4], ['Kalau kalian', 7]],
      '04.6': [['tapi pembayaran', 5.5]],
      '04.7': [['aplikasi chat', 2.8], ['layanan video', 4.5], ['sampai sistem', 6.1], ['Proyek akhirnya', 8.4]],
      '05.1': [['saya matiin', 4.4]],
      '05.2': [['Sekarang', 2], ['Dia juga', 4.9]],
      '05.3': [['Padahal', 4.6], ['Toko harus', 8.1]],
      '06.2': [['Dari situ', 3]],
      '06.3': [['nyari penyebab', 3], ['dan nguji', 5]],
      '06.4': [['Misalnya', 3]],
      '07.1': [['Sekarang', 3]],
      '07.2': [['satu server', 2]],
    },
  },
  short: {
    file: 'system-design/00-peta-kelas.md', title: 'Satu tombol, dua pembeli', count: 9, seconds: 60,
    pauses: { '03.2': 2 },
    marks: {
      '02.1': [['Andi', 2]], '03.1': [['Andi', 2.6]], '03.2': [['Tombolnya', 3.1]],
      '03.3': [['Toko', 2.1]], '04.3': [['Dari mana', 3]],
    },
  },
  terms: [],
  sounds: {
    ...exerciseSounds(false),
    ...Object.fromEntries(Object.entries(lessons).map(([id, steps]) => [id, mapSounds(steps)])),
    '03.1': [[1.6, 'asset'], [2.6, 'slot'], [3.3, 'slot'], [4.2, 'asset']],
    '03.3': [[.15, 'asset'], [3.1, 'meter', 1.3], [4.4, 'slot']],
    '06.1': [[.1, 'asset']], '06.2': [[.1, 'typing'], [3, 'asset']],
    '06.3': [[.1, 'typing'], [3, 'meter', 1.3], [5, 'slot']], '06.4': [[.1, 'typing'], [3, 'asset']],
    '07.1': [[.1, 'asset'], [3, 'slot']], '07.2': [[.2, 'meter', 1.8], [2, 'asset'], [4, 'typing']],
  },
  shortSounds: exerciseSounds(true),
};
