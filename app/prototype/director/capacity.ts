import type { Program } from './episode';

export const serviceTime = 0.5;
export const orders = 6;
export const burst = 1_000_000;
export const target = 5;
export const arrivalRate = 6;
export const finish = (position: number, servers: number) => Math.ceil(position / servers) * serviceTime;

// Slow both runs equally. The counter always reports simulated time.
export const playback = 2;
export const launch = 1;
export const cues = {
  tickets: 3, budi: 7, extraServer: 5, wait: 2.6, process: 5.6, second: 4,
  incoming: 1.2, handled: 3.6, backlog: 6.6, database: 6, result: 6,
};
export const capacity: Program = {
  full: {
    title: 'Satu server cukup nggak?', file: '02-satu-server.md', count: 19, seconds: 190,
    pauses: { '03.1': 3, '04.2': 3, '07.1': 2 },
    marks: {
      '01.1': [['Satu juta', 2], ['Kalau servernya', 5]],
      '01.2': [['Biar gampang', cues.tickets], ['Anggap Budi', cues.budi]],
      '02.1': [['Anggap server', 6]],
      '03.3': [['Budi nunggu', cues.wait], ['Proses', cues.process]],
      '04.4': [['Pakai dua', cues.second], ['Waktu prosesnya', 7.5]],
      '05.1': [['enam pesanan', cues.incoming], ['Dua server', cues.handled], ['Tiap detik', cues.backlog]],
      '05.3': [['satu server', 3.5], ['Tapi angka', 6]],
      '06.1': [['Kalau yang masuk', 5]],
      '06.2': [['database', cues.database]],
      '03.2': [['Satu detik', 3], ['Dua detik', 5], ['Pas tiga', 7]],
      '04.1': [['Kali ini', cues.extraServer]],
      '04.3': [['Tiga', 2], ['Lima', 3], ['Satu setengah', 4]],
      '05.2': [['Kalau satu', 3], ['pesanan terakhir', cues.result]],
    },
  },
  short: {
    title: 'Kenapa Budi harus nunggu tiga detik?', file: '02-waktu-tunggu.md', count: 5, seconds: 41,
    marks: {
      '01.1': [['Enam pesanan', cues.tickets], ['Budi', cues.budi]],
      '01.2': [['Tiga detik', 7]],
      '02.1': [['Kita tambah', cues.extraServer]],
      '02.2': [['Satu setengah', 4]],
      '02.3': [['Pakai dua', cues.second], ['Waktu prosesnya', 7.5]],
    },
  },
  terms: [
    { name: 'Capacity', meaning: 'Batas pesanan per detik', shot: '02.2', at: 5, wideY: 166, tallY: 476 },
    { name: 'Queue', meaning: 'Antrean pesanan', shot: '02.3', at: 5, wideY: 166, tallY: 476 },
  ],
  sounds: {
    '01.1': [[2, 'pressure']], '01.2': [[cues.budi, 'tap']],
    '03.2': [[launch, 'send'], [launch + finish(orders, 1) * playback, 'received']],
    '04.1': [[cues.extraServer, 'server']],
    '04.3': [[launch, 'send'], [launch + finish(orders, 2) * playback, 'received']],
    '05.2': [[cues.result, 'pressure']], '06.1': [[0.2, 'pop']], '07.1': [[1, 'send']],
  },
};
