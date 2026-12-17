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
export const capacity: Program = {
  full: {
    title: 'Satu server cukup nggak?', file: '02-satu-server.md', count: 19, seconds: 190,
    pauses: { '03.1': 3, '04.2': 3, '07.1': 2 },
    marks: {
      '03.2': [['Satu detik', 3], ['Dua detik', 5], ['Pas tiga', 7]],
      '04.1': [['Kali ini', 5]],
      '04.3': [['Tiga', 2], ['Lima', 3], ['Satu setengah', 4]],
      '05.2': [['pesanan terakhir', 6]],
    },
  },
  terms: [
    { name: 'Kapasitas', meaning: 'Batas kerja tiap detik', shot: '02.2', at: 5, wideY: 166, tallY: 476 },
    { name: 'Queue', meaning: 'Antrean pesanan', shot: '02.3', at: 5, wideY: 166, tallY: 476 },
  ],
  sounds: {
    '01.1': [[2, 'pressure']], '01.2': [[1, 'tap']],
    '03.2': [[launch, 'send'], [launch + finish(orders, 1) * playback, 'received']],
    '04.1': [[5, 'server']],
    '04.3': [[launch, 'send'], [launch + finish(orders, 2) * playback, 'received']],
    '05.2': [[6, 'pressure']], '06.1': [[0.2, 'pop']], '07.1': [[1, 'send']],
  },
};
