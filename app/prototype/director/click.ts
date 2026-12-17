import type { Program } from './episode';

export const terms = [
  { name: 'Browser', meaning: 'Aplikasi untuk membuka web', shot: '04.1', at: 3 },
  { name: 'Client', meaning: 'Pihak yang meminta', shot: '04.3', at: 5 },
  { name: 'Server', meaning: 'Yang melayani permintaan', shot: '05.1', at: 6 },
  { name: 'Request', meaning: 'Pesan permintaan', shot: '06.3', at: 3 },
  { name: 'Database', meaning: 'Tempat menyimpan data', shot: '07.1', at: 6, tallY: 485, wideY: 162 },
  { name: 'Response', meaning: 'Pesan balasan', shot: '08.3', at: 3 },
] as const;

// Seconds from the start of each beat. The film, sound cues and presenter share these marks.
export const timing = {
  menuTap: 2.5, menuOpen: 4, send: 2.5, lookup: 6, result: 7,
  price: 5, reload: 5, reloadShort: 1.2, question: 5, pause: 8,
};
const marks: Record<string, [string, number][]> = {
  '01.1': [['Di HP Budi', 3]],
  '02.2': [['ketuk', timing.menuTap], ['Langsung', timing.menuOpen]],
  '03.3': [['Kita lihat', 5]],
  '06.1': [['browser ngirim', timing.send], ['Biar', 5]],
  '07.2': [['Tiap warung', 3], ['Server', timing.lookup]],
  '07.3': [['Harga nasi', 3], ['Daftar menu', timing.result]],
  '09.1': [['Nama makanannya', 4], ['harganya', 7], ['Terus', 9]],
  '09.2': [['Dia nurunin', timing.price]],
  '10.1': [['ketuk', timing.reload], ['kira-kira', 7]],
  '10.2': [['Server ambil', 3], ['terus ngirim', 8], ['Coba lihat', 10]],
  '11.1': [['Browser', 1.5], ['browser ngirim', 5], ['Terus', 8.5]],
  '11.2': [['Server ngirim', 3], ['Begitu', 6]],
  '12.1': [['Kira-kira', timing.question]],
};

const cues: Program['sounds'] = {
  '01.1': [[1.2, 'tap']],
  '01.2': [[1.2, 'tap']],
  '02.2': [[timing.menuTap, 'tap'], [timing.menuOpen, 'received']],
  '04.2': [[1, 'tap']],
  '05.1': [[1.5, 'server']],
  '06.1': [[timing.send, 'send']],
  '06.3': [[2, 'server']],
  '07.2': [[timing.lookup, 'send'], [timing.lookup + 2, 'read']],
  '07.3': [[timing.result, 'reply'], [timing.result + 2, 'server']],
  '08.2': [[0, 'reply']],
  '08.3': [[2, 'received']],
  '09.2': [[timing.price, 'received']],
  '10.1': [[timing.reload, 'tap']],
  '10.2': [[0, 'send'], [3, 'server'], [6, 'read'], [6.22, 'reply'], [9, 'server'], [9.1, 'reply'], [11.5, 'received']],
  '11.1': [[0.2, 'pop'], [5, 'send'], [8, 'server'], [11.5, 'read']],
  '11.2': [[0, 'reply'], [3, 'reply'], [6, 'received']],
  '12.1': [[3, 'send'], [timing.pause, 'pressure']],
};


export const click: Program = {
  full: {
    title: 'Kamu klik website, lalu apa yang terjadi?', file: '01-kamu-klik-website.md',
    count: 37, seconds: 370, marks, pauses: { '10.1': 3, '12.1': 2 },
  },
  short: {
    title: 'Kok harga promonya belum muncul?', file: '01-harga-promo.md', count: 6, seconds: 41,
    marks: { '02.2': [['ketuk', timing.reloadShort]], '03.1': [['Server nyari', 3], ['Di sana', 6], ['Server ngirim', 9]] },
    pauses: { '02.2': 2 },
  },
  terms, sounds: cues, shortSounds: { '10.1': [[timing.reloadShort, 'tap']] },
};
