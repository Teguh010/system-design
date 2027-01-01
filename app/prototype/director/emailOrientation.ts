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
  '01.3': [[10, 'Design goal · Millions of users']],
  '01.8': [
    [1, 'One order', 'entry'], [3, 'Orders', 'buy'], [5, 'Check stock', 'reserve'],
    [7, 'Order recorded', 'reserve', 'back'], [8.1, '', 'buy', 'back'], [9, 'Order #101', 'entry', 'back'],
  ],
  '03.12': [[2, 'Order #101', 'enqueue'], [5, 'Email job', 'notify'], [7, 'Orders → Queue → Email']],
  '04.1': [
    [5.5, 'View Catalog', 'entry'], [6.5, '', 'read'], [8, 'Read the price', 'lookup'],
    [9.5, 'Vision One   ·   $100', 'lookup', 'back'], [10.5, '', 'read', 'back'], [11.5, '', 'entry', 'back'],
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

// Both runs use the same clock and work. Only the point at which we reply changes.
export const checkout = { start: .6, save: 1, email: 4 };
export const savedAt = checkout.start + checkout.save;
export const sentAt = savedAt + checkout.email;
export const queueTimes = (short: boolean) => short
  ? { add: 2.1, take: 4.4, resume: 2.8 }
  : { add: 5.5, take: 10, resume: 7.5 };
export const catalogPreview = { focus: 11, button: 1.7, request: 11.5, response: 14 };
export const clicks = { andi: 3, flight: 1.1 };
export const tour = { catalog: 7.5, size: 9, cart: 10.5, payment: 13.5 };
export const mapAt = (i: number) => i === 0 ? .25 : i === 1 ? 2.4 : 3.8 + i * .77;

function mailSounds(short: boolean): Record<string, SoundCue[]> {
  const { add, take, resume } = queueTimes(short);
  const run: SoundCue[] = [[checkout.start, 'tap'], [savedAt, 'write'], [savedAt, 'meter', checkout.email], [sentAt, 'received']];
  return {
    '03.1': [[.1, 'asset'], [short ? .6 : 4, 'typing'], [short ? 3.5 : 7, 'typing']],
    '03.3': run, '03.7': [...run, [savedAt, 'received']],
    '03.5': [[.1, 'asset'], [add, 'send'], [add + .9, 'slot'], [take, 'packet'], [take + .9, 'hit']],
    '03.9': [[.1, 'asset'], [short ? .8 : 3, 'pressure']],
    '03.10': [[.7, 'send'], [1.6, 'slot'], [1.6, 'received'], [resume, 'packet'], [resume + .9, 'hit'], [resume + .9 + checkout.email, 'received']],
    '03.11': [[.1, 'typing'], [short ? 2.2 : 4.5, 'slot'], [short ? 4 : 7, 'pressure']],
  };
}

// Each row appears on the spoken phrase. The last row names the design decision.
type Point = [phrase: string, at: number, label: string, detail: string];
export const conclusions: Record<string, { question: string; rows: Point[] }> = {
  '02.12': {
    question: 'Who checks the stock?',
    rows: [
      ['Client', 9.5, 'Client', 'Request one pair'],
      ['Server', 13.5, 'Server', 'Check and reserve stock'],
      ['Di sini', 21, 'System Design', 'Assign responsibilities'],
    ],
  },
  '03.13': {
    question: 'What does Andi wait for?',
    rows: [
      ['Ternyata', 2.5, 'Order saved', 'Confirm before email'],
      ['Dari lima', 7, 'Time to confirm', '5 s → about 1 s'],
      ['Memilih', 11.5, 'System Design', 'Decide what can wait'],
    ],
  },
  '04.8': {
    question: 'What does the store need?',
    rows: [
      ['Saat promo', 2.4, 'Flash sale', 'Handle more traffic'],
      ['Saat koneksi', 6, 'Retry', 'Avoid duplicate orders'],
      ['Di System Design', 10, 'System Design', 'Start with the need'],
    ],
  },
  '05.7': {
    question: 'What can one button prevent?',
    rows: [
      ['tombol di HP', 1, 'One phone', 'Prevent a second tap'],
      ['Tapi tombol', 5.7, 'Two phones', 'Two requests can arrive'],
      ['Di System Design', 10, 'System Design', 'Enforce the stock limit'],
    ],
  },
};

const closingBeats = Object.entries(conclusions);

export const orientation: Program = {
  full: {
    file: 'system-design/arsip/00-orientasi-email.md', title: 'What is System Design?', count: 54, seconds: 775,
    pauses: { '01.4': 1, '01.7': 2, '03.2': 3, '03.9': 3, '05.3': 3, '06.1': 2 },
    marks: {
      ...Object.fromEntries(closingBeats.map(([id, { rows }]) =>
        [id, rows.map(([phrase, at]): [string, number] => [phrase, at])])),
      '01.1': [['Nah,', 5], ['satu studi kasus', 10]],
      '01.2': [['Vision Store', 5], ['lihat katalog', tour.catalog], ['pilih ukuran', tour.size], ['masukin', tour.cart], ['sampai', tour.payment]],
      '01.3': [['Kita mulai', 6.5], ['supaya', 10]],
      '01.4': [['sebenarnya', 4.3]],
      '01.5': [['Kita mulai', 4.3], ['kemudian', 7.7], ['dan bagaimana', 11]],
      '01.6': [['Biar Andi', 4.5], ['kita tampilin', 7.5], ['Kita juga', 10.7]],
      '01.7': [['nomor pesanan', 1], ['tapi ngirim', 3.6], ['Kalau kalian', 7], ['kapan kalian', 9.5], ['Langsung', 13]],
      '01.8': [['Di System Design', 6], ['Tapi sebelumnya', 11]],
      '02.1': [['client', 5], ['Coba lihat', 8], ['Vision One', 11], ['ukuran', 12]],
      '02.2': [['Di server', 3], ['ngecek', 11]],
      '02.3': [['database', 9], ['Nah, kalau', 10.2], ['yaitu ukuran', 15], ['ternyata', 17.6]],
      '02.4': [['Place Order', 1.5], ['ngirim', 4], ['Kita berhenti', 7.5]],
      '02.5': [['POST', 3.7], ['/orders', 4.5], ['Lihat di bawahnya', 9.5], ['kode sepatu', 11], ['ukurannya', 12.5], ['jumlah', 13.5]],
      '02.6': [['angka satu di bagian', 1], ['Ini artinya', 3.5], ['Sekarang lihat', 7], ['Nah, yang ini', 10], ['Kenapa angka', 14]],
      '02.7': [['di HP-nya', 3], ['Alex', 10], ['Coba bandingin', 13]],
      '02.8': [['Tapi di HP', 2.6], ['Kalau server', 6], ['dua orang', 9.5], ['Makanya', 13], ['Kalau habis', 16.5]],
      '02.9': [['Begitu pesanan', 5], ['database', 8.8], ['Masih ada', 9.5], ['stoknya jadi nol', 13], ['Di bawahnya', 15], ['nomor seratus', 16.5]],
      '02.10': [['ngirim', 3], ['response', 7.1], ['Nah,', 8.3]],
      '02.11': [['dengan yang', 3], ['Sama, kan?', 5.3], ['Kalau', 6.3]],
      '03.1': [['nyimpen', 4], ['ngirim', 7], ['Ini angka', 11]],
      '03.2': [['setelah email', 3], ['Jadi,', 5]],
      '03.3': [['Pesanannya', savedAt], ['tapi emailnya', 3.6], ['Nah,', sentAt]],
      '03.4': [['Di detik', 1.4], ['Kenapa', 7.3]],
      '03.5': [['Begitu', 2.5], ['tugas kirim', 5.5], ['Di sebelah kanan', 9.1], ['worker', 14.5]],
      '03.6': [['server bisa', 3], ['Sementara', 6.2]],
      '03.7': [['Nah,', savedAt], ['Lihat', 3.4], ['Baru sekarang', sentAt]],
      '03.8': [['Dari lima', 2.2], ['Emailnya sendiri', 7], ['Di simulasi', 10.5]],
      '03.9': [['saya matiin', 3], ['apa yang', 5.3]],
      '03.10': [['Nomornya', 1.6], ['Kalau kita', 3], ['saya nyalain', 7.5], ['emailnya dikirim', 12]],
      '03.11': [['Coba perhatiin', 4.5], ['Makin lama', 7]],
      '03.12': [['Ikuti jalur', 3], ['antrean', 5], ['Jalur ini', 7]],
      '04.1': [['Di bab', 4.2], ['Waktu saya', 7.6]],
      '04.2': [['Gimana sistem', 2.4], ['server yang', 6.3], ['atau lebih', 9.1]],
      '04.3': [['Misalnya', 5.4]], '04.4': [['pekerjaan', 4.5], ['kalau pengirimannya', 10]],
      '04.5': [['koneksinya', 4], ['Kita akan', 7]],
      '04.6': [['pembayarannya gagal', 5.5], ['ngabarin', 8.7]],
      '04.7': [['aplikasi chat', 2.8], ['layanan video', 4.5], ['sistem pembayaran', 6.1], ['Buat proyek', 8.4]],
      '05.1': [['Lihat di tengah', 4], ['stoknya', 7.5], ['Andi dan Alex', 10]], '05.2': [['pencet', 3], ['Sekarang', 7]],
      '05.3': [['HP Alex', 3.4], ['berapa request', 5.7]],
      '05.4': [['Satu dari Andi', .8], ['satu dari Alex', 2.5], ['Coba perhatiin', 4.5]],
      '05.5': [['Di server', 5], ['stoknya', 10.8]], '05.6': [['Waktu giliran Alex', 3.6], ['Di HP Alex', 6]],
      '06.2': [['Sekarang kita', 3.5]], '06.3': [['Ingat waktu', 3], ['tapi', 7.5]], '06.4': [['Saya pilih', 3.8], ['Konsekuensinya', 8]],
      '07.1': [['Kita udah', 3.8], ['Tapi sebelum', 8], ['Andi buka katalog', catalogPreview.focus]],
      '07.2': [['View Catalog', catalogPreview.button], ['Begitu Andi', 3.3], ['Di episode', 8.5],
        ['request', catalogPreview.request], ['response', catalogPreview.response]],
    },
  },
  short: {
    file: 'system-design/arsip/00-peta-kelas-email.md', title: 'Haruskah pembeli menunggu email?', count: 8, seconds: 60,
    pauses: { '03.1': 2 },
    marks: {
      '01.2': [['Ngirim emailnya', 3.5]], '01.3': [['Pesanannya', savedAt], ['lima detik', sentAt]],
      '02.1': [['ke antrean', 2.6], ['Program lain', 4]], '02.2': [['Nah,', savedAt], ['Emailnya', 4.5]],
      '03.2': [['Tugasnya', 1.6], ['programnya', 4]], '03.3': [['Konfirmasi', 2.2], ['Antreannya', 4]],
    },
  },
  directions: {
    '02.12': 'Tatap kamera. Tunjuk tugas client, lalu tugas server.',
    '03.13': 'Tunjuk selisih waktu. Tatap kamera saat menyimpulkan.',
    '04.8': 'Tunjuk dua kebutuhan toko. Tatap kamera saat menyimpulkan.',
    '05.7': 'Bandingkan satu HP dan dua HP. Tatap kamera saat menjelaskan aturan stok.',
    '01.2': 'Tunjuk HP. Ikuti katalog, ukuran, keranjang, lalu pembayaran.',
    '01.3': 'Ikuti diagram dari HP ke bagian lain saat peta terbentuk.',
    '01.7': 'Tunjuk waktu kirim email. Tatap kamera saat memberi pilihan.',
    '02.4': 'Tunjuk Place Order, lalu ikuti paket sampai berhenti.',
    '02.5': 'Tunjuk POST dan /orders, lalu baca tiap data yang muncul.',
    '02.8': 'Bandingkan stok di database dan HP. Tunjuk dua kemungkinan hasil.',
    '02.9': 'Kembali ke pesanan awal. Ikuti request, lalu tunjuk stok di database.',
    '03.9': 'Tunjuk worker yang berhenti. Beri waktu untuk menebak.',
    '05.2': 'Tunjuk tombol Andi setelah satu ketukan.',
    '05.4': 'Hitung request dari Andi dan Alex satu per satu.',
    '06.1': 'Tatap kamera. Tunggu jawaban sebelum lanjut.',
  },
  terms: [
    { shot: '01.1', name: 'System Design', meaning: 'Merancang cara kerja sistem', at: 3.6, wideY: 314, tallY: 480 },
    { shot: '03.5', name: 'Queue', meaning: 'Antrean tugas', at: 8, wideY: 208, tallY: 287 },
  ],
  sounds: {
    ...Object.fromEntries(closingBeats.map(([id, { rows }]) =>
      [id, [[.1, 'typing'], ...rows.map(([, at], i): SoundCue => [at, i === 2 ? 'received' : 'slot'])]])),
    ...Object.fromEntries(Object.entries(lessons).map(([id, steps]) => [id, mapSounds(steps)])),
    ...mailSounds(false),
    '01.1': [[.1, 'typing'], [10, 'asset']],
    '01.2': [[.2, 'asset'], [5, 'typing'], [tour.catalog, 'slot'], [tour.size, 'tap'], [tour.cart, 'slot'], [tour.payment, 'tap']],
    '01.3': [...mapSounds(lessons['01.3']!), ...nodes.map((_, i): SoundCue => [mapAt(i), 'asset'])],
    '01.4': [[4.3, 'typing']],
    '01.5': [[.1, 'typing'], [4.3, 'asset'], [7.7, 'slot'], [11, 'slot']],
    '01.6': [[4.5, 'typing'], [7.5, 'asset'], [10.7, 'asset']],
    '01.7': [[1, 'slot'], [3.6, 'slot'], [9.5, 'typing']],
    '02.1': [[.2, 'asset'], [5, 'typing'], [11, 'typing'], [12, 'slot']], '02.2': [[.5, 'asset'], [3, 'server']],
    '02.3': [[.4, 'asset'], [9, 'typing'], [15, 'slot'], [17.6, 'read']],
    '02.4': [[1.5, 'tap'], [4, 'send'], [7.5, 'slot']],
    '02.5': [[.1, 'asset'], [3.7, 'typing'], [4.5, 'typing'], [11, 'slot'], [12.5, 'slot'], [13.5, 'slot']],
    '02.6': [[1, 'slot'], [7, 'read'], [14, 'typing']],
    '02.7': [[.2, 'asset'], [3, 'slot'], [10, 'send'], [11, 'write'], [13, 'slot']],
    '02.8': [[.1, 'read'], [2.6, 'slot'], [6, 'typing'], [9.5, 'pressure'], [13, 'send'], [14, 'read'], [15.5, 'reply'], [16.5, 'received']],
    '02.9': [[.1, 'asset'], [5, 'send'], [6, 'server'], [7.7, 'send'], [8.8, 'read'], [13, 'write'], [16.5, 'write']],
    '02.10': [[.1, 'reply'], [1.2, 'hit'], [3, 'reply'], [7.1, 'typing'], [8.3, 'received']],
    '02.11': [[.3, 'slot'], [3, 'slot'], [6.3, 'tap']],
    '03.2': [[.2, 'asset'], [3, 'slot']], '03.4': [[1.4, 'slot'], [7.3, 'typing']],
    '03.6': [[.2, 'asset'], [3, 'reply'], [6.2, 'send'], [7.1, 'hit'], [7.1 + checkout.email, 'received']],
    '03.8': [[.1, 'meter', 1], [4.1, 'slot'], [10.5, 'typing']],
    '05.1': [[.2, 'asset'], [7.5, 'typing'], [10, 'pair']],
    '05.2': [[clicks.andi, 'tap'], [clicks.andi + .25, 'slot']],
    '05.3': [[.2, 'slot'], [3.4, 'typing']],
    '05.4': [[.8, 'send'], [1.9, 'hit'], [2.5, 'send'], [3.6, 'hit']],
    '05.5': [[.2, 'asset'], [5, 'pair'], [6.1, 'read'], [10.8, 'slot']],
    '05.6': [[1, 'write'], [2, 'received'], [3.6, 'read'], [6, 'pressure']],
    '06.1': [[.1, 'asset']], '06.2': [[.1, 'typing'], [3.5, 'asset']],
    '06.3': [[.1, 'typing'], [3, 'meter', 1.3], [7.5, 'slot']], '06.4': [[.1, 'typing'], [3.8, 'asset'], [8, 'slot']],
    '07.1': [[.1, 'asset'], [catalogPreview.focus, 'slot']],
    '07.2': [[.2, 'meter', 1.8], [1, 'asset'], [catalogPreview.button, 'typing'],
      [catalogPreview.request, 'send'], [catalogPreview.response, 'reply']],
  },
  shortSounds: { ...mailSounds(true), '01.1': [[.1, 'typing'], [1, 'asset'], [2.1, 'asset']] },
};
