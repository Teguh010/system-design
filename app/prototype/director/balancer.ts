import type { Program, SoundCue } from './episode';

export type Server = 'A' | 'B';
export const servers: Server[] = ['A', 'B'];
export const response = { A: 6, B: 0.5 };
export const people = 6;

interface Request {
  number: number;
  server: Server;
  start: number;
  end: number;
}

function active(requests: Request[], server: Server, time: number) {
  return requests.filter((r) => r.server === server && r.start <= time && r.end > time).length;
}

// One connection per person. Both runs start empty and use exactly the same arrival times.
function simulate(rule: 'direct' | 'round' | 'least') {
  const requests: Request[] = [];
  for (let start = 0; start < people; start++) {
    const toB = rule === 'round' ? start % 2 === 1 :
      rule === 'least' && active(requests, 'B', start) < active(requests, 'A', start);
    const server = toB ? 'B' : 'A';
    requests.push({ number: start + 1, server, start, end: start + response[server] });
  }
  return requests;
}

const direct = simulate('direct');
const round = simulate('round');
const least = simulate('least');
export const snapshot = round[people - 1]!.end;
export const comparison = [round, least].map((requests) => ({
  waiting: requests.filter((request) => request.end > snapshot).length,
  route: requests.map((request) => request.server),
}));

export const travel = 0.55;
export const times = {
  gate: 1.6, select: 8, speedA: 3, speedB: 7.4, close: 8.3, prediction: 4.7,
  checks: [1.1, 3.5, 7.4], redirect: 5.8, katalog: 7.1, cartA: 3, cartB: 6.6,
  bars: [2.6, 5.7] as const, growth: 0.85,
};

// A negative shot time denotes a request already visible at the cut. Freeze both
// trials at the same instant, even when the presenter stays on the beat.
function playback(requests: Request[], launch: number, step: number, first = 1, last = people, showWork = true) {
  return requests.slice(0, last).map((request) => {
    const start = launch + (request.number - first) * step;
    const hit = start + travel;
    const done = showWork && request.end <= snapshot ? hit + (request.end - request.start) * step : undefined;
    return { number: request.number, server: request.server, arrival: request.start, end: request.end, start, hit, done };
  });
}

export type Packet = ReturnType<typeof playback>[number];
const runs = {
  '01.1': playback(direct, 0.75, 0.87, 1, people, false),
  '01.2': playback(direct, -10, 1, 1, people, false),
  '02.2': playback(round, 1.7, 1.35, 1, people, false),
  '02.3': playback(round, -10, 1, 1, people, false),
  '03.3': playback(round, 0.4, 1.35),
  '03.4': playback(round, -10, 1),
  '04.2': playback(round, -10, 1),
  '04.3': playback(least, 0.25, 2, 1, 2),
  '04.4': playback(least, 0.2, 2, 3),
};
const shortReplay = playback(least, 3.9, 1.2);

export function packetsFor(id: string, short: boolean) {
  const shots: Record<string, Packet[]> = runs;
  return short && id === '04.4' ? shortReplay : shots[id];
}

function packetSounds(packets: Packet[]): SoundCue[] {
  const cues: SoundCue[] = [[0.1, 'typing']];
  for (const { start, hit, done } of packets) {
    if (start < 0) continue;
    cues.push([start, 'packet'], [hit, 'hit']);
    if (done !== undefined) cues.push([done, 'tap']);
  }
  return cues;
}

const t = times;
const speedSounds = (a: number, b: number): SoundCue[] => [
  [0.1, 'asset'], [a, 'meter', t.growth], [b, 'meter', t.growth],
];

export const balancer: Program = {
  full: {
    title: 'Udah punya dua server, kok masih lemot?', file: '03-load-balancer.md', count: 22, seconds: 226,
    pauses: { '01.2': 2, '03.2': 3, '04.3': 2, '05.1': 2, '07.1': 2 },
    marks: {
      '01.1': [['Tapi Budi', 2.8], ['kok lama', 5.7]],
      '01.2': [['Server B', 3.4], ['Gimana', 5.1]],
      '02.1': [['Begitu Budi', 6.2]],
      '02.2': [['Yang pertama', 1.7], ['yang kedua', 3.05], ['yang ketiga', 4.4], ['Begitu terus', 7]],
      '03.1': [['Lewat A', t.speedA], ['Lewat B', t.speedB]],
      '03.2': [['Kalau kita', 3.3]],
      '03.3': [['Katalognya', 2.8], ['Nah,', 5.8]],
      '03.4': [['Di A,', 2.7], ['Padahal', 6.4]],
      '04.1': [['Selama', 6.5], ['Begitu', t.close]],
      '04.2': [['Kalau jumlahnya', 8.6]],
      '04.3': [['Nomor dua', 2.6], ['Coba tebak', t.prediction]],
      '04.4': [['Pas orang', 1.8], ['Makanya', 5]],
      '04.5': [['tadi masih', t.bars[0]], ['Sekarang', t.bars[1]]],
      '04.6': [['bisa juga', 3.4], ['Jadi,', 6.1]],
      '05.1': [['Koneksi', 1.9], ['Masa', 5.7]],
      '05.2': [['Di sini', 7.8]],
      '05.3': [['Jadi pas', 4.1], ['request Budi', t.redirect]],
      '06.1': [['Load Balancer', 3.5], ['Lewat Health', 5.2]],
      '06.2': [['Least Connections', 2.8], ['Tadi pas', 7.3]],
      '07.1': [['Budi masukin', 2.6], ['Pas dia', 6.3], ['Loh,', 8.4]],
    },
  },
  short: {
    title: 'Tiga orang nunggu, kok bisa tinggal satu?', file: '03-bagi-tugas.md', count: 5, seconds: 48,
    marks: {
      '01.1': [['Lewat server', 2], ['Lewat B', 5]],
      '01.2': [['Kita bagi', 3.8], ['Eh,', 7.2]],
      '01.3': [['Gimana', 4.5]],
      '02.1': [['Nomor satu', 4.5], ['B selalu', 6.3]],
      '02.2': [['tadinya', t.bars[0]], ['Sekarang', t.bars[1]], ['Kita cuma', 7.3]],
    },
  },
  terms: [
    { name: 'Load Balancer', meaning: 'Yang milih server', shot: '02.1', at: 4.4, wideY: 157, tallY: 216 },
    { name: 'Round Robin', meaning: 'Bagi request bergiliran', shot: '02.3', at: 6.4, wideY: 157, tallY: 216 },
    { name: 'Least Connections', meaning: 'Koneksi aktif paling sedikit', shot: '04.2', at: 5.6, wideY: 157, tallY: 216 },
    { name: 'Health Check', meaning: 'Cek kondisi server', shot: '05.2', at: 5.4, wideY: 157, tallY: 216 },
  ],
  sounds: {
    '01.1': [...packetSounds(runs['01.1']), [5.7, 'pressure']],
    '01.2': [[0.1, 'typing'], [3.4, 'tap'], [5.1, 'typing']],
    '02.1': [[0.1, 'asset'], [t.gate, 'asset'], [6.2, 'send'], [t.select, 'packet'], [t.select + travel, 'hit']],
    '02.2': packetSounds(runs['02.2']),
    '02.3': [[0.1, 'typing']],
    '03.1': speedSounds(t.speedA, t.speedB),
    '03.2': [[0.1, 'typing'], ...Array.from({ length: people }, (_, i): SoundCue => [0.4 + i * 0.43, 'slot']), [3.3, 'typing']],
    '03.3': packetSounds(runs['03.3']),
    '03.4': [[0.1, 'typing'], [2.7, 'pressure'], [6.4, 'typing']],
    '04.1': [[0.1, 'asset'], [2.4, 'send'], [3.4, 'hit'], [6.5, 'typing'], [t.close - 1, 'reply'], [t.close, 'received']],
    '04.2': [[0.1, 'typing'], [2.1, 'tap'], [8.6, 'typing']],
    '04.3': [...packetSounds(runs['04.3']), [t.prediction, 'slot']],
    '04.4': packetSounds(runs['04.4']),
    '04.5': [[0.1, 'typing'], ...t.bars.map((at): SoundCue => [at, 'meter', t.growth]), [6.7, 'received']],
    '04.6': [[0.1, 'asset'], [3.4, 'asset'], [6.1, 'typing']],
    '05.1': [[0.2, 'pressure'], [1.9, 'typing'], [5.7, 'typing']],
    '05.2': t.checks.flatMap((at): SoundCue[] => [[at, 'packet'], [at + travel, 'pressure']]),
    '05.3': [[0.1, 'typing'], [t.redirect, 'packet'], [t.redirect + travel, 'hit'], [t.katalog, 'received']],
    '06.1': [[0.1, 'asset'], [3.5, 'typing'], [5.2, 'typing']],
    '06.2': [[0.1, 'typing'], [2.8, 'typing'], [7.3, 'received']],
    '07.1': [[0.1, 'asset'], [t.cartA, 'packet'], [t.cartA + travel, 'write'], [t.cartB, 'packet'], [t.cartB + travel, 'hit'], [8.4, 'pop']],
    '07.2': [[0.15, 'typing']],
  },
  shortSounds: {
    '03.1': speedSounds(2, 5),
    '03.4': [[0.1, 'pressure'], [4.5, 'typing']],
    '04.4': packetSounds(shortReplay),
  },
};
