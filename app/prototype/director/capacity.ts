import type { Program, SoundCue } from './episode';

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
  tickets: 3, andi: 7, extraServer: 5, wait: 2.6, process: 5.6, second: 4,
  incoming: 1.2, handled: 3.6, backlog: 6.6, database: 6, result: 6,
};
export const ticketAt = (i: number) => cues.tickets + i * 0.28;
export const queueAt = (i: number) => i ? 1.7 + i * 0.19 : 0;
export const rateBar = { delay: 0.25, duration: 1.2 };
export const dbArrival = cues.database + 1.1;

export function comparisonTiming(both: boolean, i: number) {
  const start = i ? cues.second : 0.4;
  const waiting = both ? start + 0.5 : cues.wait;
  const processing = both ? waiting + 1.5 : cues.process;
  return { start, waiting, processing, waitDuration: both ? 1.4 : 2.1, processDuration: 0.7 };
}

function comparisonSounds(both: boolean): SoundCue[] {
  const sounds: SoundCue[] = [[0.12, 'typing']];
  for (let i = 0; i < (both ? 2 : 1); i++) {
    const t = comparisonTiming(both, i);
    sounds.push([t.start, 'slot'], [t.waiting, 'meter', t.waitDuration],
      [t.processing, 'meter', t.processDuration], [t.processing + t.processDuration, 'tap']);
  }
  return [...sounds, [7.5, 'typing']];
}

function runSounds(servers: number): SoundCue[] {
  const sounds: SoundCue[] = [[0.1, 'typing']];
  for (let i = 1; i <= orders; i += servers) {
    const end = launch + finish(i, servers) * playback;
    sounds.push([end - serviceTime * playback, 'packet'], [end, servers === 1 ? 'hit' : 'pair']);
  }
  sounds.push([launch + finish(orders, servers) * playback + 0.1, 'received']);
  return sounds;
}

function rateSounds(at: number): SoundCue[] {
  return [[at, 'typing'], [at + rateBar.delay, 'meter', rateBar.duration]];
}

export const capacity: Program = {
  full: {
    title: 'Satu server cukup nggak?', file: '02-satu-server.md', count: 19, seconds: 190,
    pauses: { '03.1': 3, '04.2': 3, '07.1': 2 },
    marks: {
      '01.1': [['Satu juta', 2], ['Kalau servernya', 5]],
      '01.2': [['Biar gampang', cues.tickets], ['Anggap Andi', cues.andi]],
      '02.1': [['Anggap server', 6]],
      '03.3': [['Andi nunggu', cues.wait], ['Proses', cues.process]],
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
    title: 'Kenapa Andi harus nunggu tiga detik?', file: '02-waktu-tunggu.md', count: 5, seconds: 41,
    marks: {
      '01.1': [['Enam pesanan', cues.tickets], ['Andi', cues.andi]],
      '01.2': [['Tiga detik', 7]],
      '02.1': [['Kita tambah', cues.extraServer]],
      '02.2': [['Satu setengah', 4]],
      '02.3': [['Pakai dua', cues.second], ['Waktu prosesnya', 7.5]],
    },
  },
  terms: [
    { name: 'Capacity', meaning: 'Max orders per second', shot: '02.2', at: 5, wideY: 166, tallY: 476 },
    { name: 'Queue', meaning: 'Orders waiting for service', shot: '02.3', at: 5, wideY: 166, tallY: 476 },
  ],
  sounds: {
    '01.1': [[0.1, 'typing'], [2, 'pressure'], [4.6, 'asset'], [6, 'typing']],
    '01.2': [[0.1, 'asset'], ...Array.from({ length: orders }, (_, i): SoundCue => [ticketAt(i), 'slot']), [cues.andi, 'typing']],
    '02.1': [[0.1, 'typing'], [0.6, 'asset'], [7, 'typing'], [7.8, 'tap']],
    '02.2': [[0.2, 'asset'], [0.6, 'slot'], [1.6, 'slot'], [2.8, 'typing']],
    '02.3': [[0.1, 'hit'], [0.6, 'typing'], ...Array.from({ length: orders - 1 }, (_, i): SoundCue => [queueAt(i + 1), 'slot'])],
    '03.1': [[0.1, 'asset'], [3.5, 'typing'], [7, 'tap']],
    '03.2': runSounds(1),
    '03.3': comparisonSounds(false),
    '04.1': [[0.12, 'typing'], [cues.extraServer - 0.6, 'packet'], [cues.extraServer, 'asset'], [6, 'typing']],
    '04.2': [[3.5, 'typing'], [7, 'tap']],
    '04.3': runSounds(2),
    '04.4': comparisonSounds(true),
    '05.1': [[0.1, 'typing'], ...rateSounds(cues.incoming), ...rateSounds(cues.handled), ...rateSounds(cues.backlog), [8.1, 'typing']],
    '05.2': [[0.1, 'typing'], [2.5, 'asset'], [3, 'typing'], [cues.result, 'pressure']],
    '05.3': [[0.1, 'typing'], [1, 'asset'], [3, 'typing'], [4.5, 'pressure']],
    '06.1': [[0.2, 'pop'], [1, 'typing'], [5, 'pop'], [5.8, 'typing']],
    '06.2': [[0.4, 'asset'], [1, 'asset'], [5.5, 'packet'], [cues.database, 'asset'], [dbArrival, 'write'], [7.5, 'typing']],
    '07.1': [[0.1, 'typing'], [1, 'send'], [1.8, 'asset'], [2.4, 'asset'], [4, 'typing'], [6, 'typing']],
    '07.2': [[0.1, 'typing'], [0.7, 'asset'], [1.3, 'asset'], [6, 'typing'], [7.6, 'received']],
  },
};
