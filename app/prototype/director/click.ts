import type { Program } from './episode';

export const terms = [
  { name: 'Browser', meaning: 'App for browsing the web', shot: '04.1', at: 3 },
  { name: 'Client', meaning: 'Sends a request', shot: '04.3', at: 5 },
  { name: 'Server', meaning: 'Handles requests', shot: '05.1', at: 6 },
  { name: 'Request', meaning: 'Asks for data or an action', shot: '06.3', at: 3 },
  { name: 'Database', meaning: 'Stores data', shot: '07.1', at: 6, tallY: 485, wideY: 162 },
  { name: 'Response', meaning: 'Reply to a request', shot: '08.3', at: 3 },
] as const;

// Seconds from the start of each beat. The film, sound cues and presenter share these marks.
export const timing = {
  catalogTap: 2.5, catalogOpen: 4, send: 2.5, lookup: 6, result: 7,
  price: 5, reload: 5, reloadShort: 1.2, question: 5, pause: 8,
};
const marks: Record<string, [string, number][]> = {
  '01.1': [['Di HP Andi', 3]],
  '02.2': [['ketuk', timing.catalogTap], ['Langsung', timing.catalogOpen]],
  '03.3': [['Kita lihat', 5]],
  '06.1': [['browser ngirim', timing.send], ['Biar', 5]],
  '07.2': [['Tiap kategori', 3], ['Server', timing.lookup]],
  '07.3': [['Harga Vision One', 3], ['Katalog', timing.result]],
  '09.1': [['Nama sepatunya', 4], ['harganya', 7], ['Terus', 9]],
  '09.2': [['Dia nurunin', timing.price]],
  '10.1': [['ketuk', timing.reload], ['kira-kira', 7]],
  '10.2': [['Server ambil', 3], ['terus ngirim', 8], ['Coba lihat', 10]],
  '11.1': [['Browser', 1.5], ['browser ngirim', 5], ['Terus', 8.5]],
  '11.2': [['Server ngirim', 3], ['Begitu', 6]],
  '12.1': [['Kira-kira', timing.question]],
};

const cues: Program['sounds'] = {
  '01.1': [[0.12, 'asset'], [0.55, 'typing'], [1.2, 'tap']],
  '01.2': [[0.12, 'typing'], [1.2, 'tap']],
  '02.1': [[0.15, 'asset'], [0.62, 'typing'], [2, 'slot']],
  '02.2': [[timing.catalogTap, 'tap'], [timing.catalogOpen, 'received'], [timing.catalogOpen + 0.2, 'typing']],
  '02.3': [[0.15, 'typing'], [0.52, 'slot']],
  '03.1': [[0.1, 'asset'], [0.55, 'typing'], [1.2, 'tap']],
  '03.2': [[0.15, 'packet'], [2, 'slot']],
  '03.3': [[0.1, 'asset'], [1.3, 'slot']],
  '04.1': [[0.15, 'typing']],
  '04.2': [[0.15, 'slot'], [1, 'tap']],
  '04.3': [[7.9, 'typing']],
  '05.1': [[0.12, 'asset'], [1.5, 'server'], [8.9, 'typing']],
  '05.2': [[0.1, 'asset'], [0.5, 'typing']],
  '05.3': [[0.15, 'typing'], [2, 'tap']],
  '05.4': [[0.2, 'packet']],
  '06.1': [[0.1, 'typing'], [timing.send, 'send'], [timing.send + 0.16, 'typing']],
  '06.2': [[0.1, 'typing']],
  '06.3': [[0, 'packet'], [2, 'hit'], [5.9, 'typing']],
  '06.4': [[3, 'slot']],
  '07.1': [[0.12, 'asset'], [1.8, 'read'], [8.9, 'typing']],
  '07.2': [[0.16, 'typing'], [timing.lookup, 'send'], [timing.lookup + 2, 'read']],
  '07.3': [[0.2, 'typing'], [timing.result, 'reply'], [timing.result + 2, 'hit']],
  '07.4': [[0.18, 'typing']],
  '08.1': [[0.12, 'slot']],
  '08.2': [[0, 'reply'], [0.2, 'typing']],
  '08.3': [[0, 'packet'], [2, 'received'], [2.18, 'typing'], [5.9, 'typing']],
  '08.4': [[0.15, 'asset'], [0.55, 'typing']],
  '09.1': [[0.15, 'asset'], [4, 'typing'], [7, 'typing']],
  '09.2': [[0.1, 'asset'], [timing.price, 'write'], [timing.price + 0.25, 'typing']],
  '09.3': [[0.1, 'slot']],
  '10.1': [[0.16, 'typing'], [timing.reload, 'tap']],
  '10.2': [[0, 'send'], [0.2, 'typing'], [3, 'hit'], [3.12, 'packet'], [6, 'read'], [6.22, 'reply'], [9, 'hit'], [9.1, 'reply'], [11.5, 'received']],
  '10.3': [[0.14, 'typing'], [1.2, 'slot']],
  '11.1': [[0.2, 'pop'], [0.65, 'asset'], [1.3, 'typing'], [5, 'send'], [8, 'hit'], [8.5, 'packet'], [11.5, 'read']],
  '11.2': [[0, 'reply'], [3, 'hit'], [3.08, 'reply'], [6, 'received'], [6.25, 'typing']],
  '12.1': [[0.12, 'typing'], [0.6, 'asset'], [3, 'send'], [3.7, 'hit'], [timing.question, 'typing'], [timing.pause, 'pressure']],
  '12.2': [[0.1, 'typing']],
};

export const click: Program = {
  directions: { '05.1': 'Tunjuk server dengan spidol' },
  full: {
    title: 'Kamu klik website, lalu apa yang terjadi?', file: '01-kamu-klik-website.md',
    count: 37, seconds: 370, marks, pauses: { '10.1': 3, '12.1': 2 },
  },
  short: {
    title: 'Kok harga promonya belum muncul?', file: '01-harga-promo.md', count: 6, seconds: 41,
    marks: { '02.2': [['ketuk', timing.reloadShort]], '03.1': [['Server nyari', 3], ['Di sana', 6], ['Server ngirim', 9]] },
    pauses: { '02.2': 2 },
  },
  terms, sounds: cues, shortSounds: { '10.1': [[0.16, 'typing'], [timing.reloadShort, 'tap']] },
};
