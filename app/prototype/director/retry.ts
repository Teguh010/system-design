import type { Program, SoundCue } from './episode';

export type Key = 'K7' | 'K8';
export type Lane = 'A' | 'B';
type Attempt = { lane: Lane; key: Key | undefined; tap: boolean; result: number | null; reused: boolean };
type Action = { kind: 'send'; lane: Lane; key?: Key; retry?: boolean } |
  { kind: 'save' | 'lost' | 'reply'; lane: Lane };
export interface Snapshot {
  attempts: Attempt[];
  phone: string;
  orders: { key: Key | undefined; number: number }[];
  taps: number;
}
const empty: Snapshot = { attempts: [], phone: 'Pesan', orders: [], taps: 0 };

// One customer, checkout and payload. A save models the database's atomic
// unique-key decision and commit, never a separate client-side read then write.
function step(before: Snapshot, action: Action): Snapshot {
  const { lane, kind } = action;
  if (kind === 'send') {
    const attempt = { lane, key: action.key, tap: !action.retry, result: null, reused: false };
    return { ...before, phone: 'Tunggu…', taps: before.taps + Number(attempt.tap), attempts: [...before.attempts, attempt] };
  }
  const attempt = before.attempts.slice().reverse().find((item) => item.lane === lane)!;
  if (kind !== 'save') return { ...before, phone: kind === 'lost' ? 'Tunggu…' : '#' + attempt.result };
  const key = attempt.key;
  const saved = key && before.orders.find((item) => item.key === key);
  const order = saved ?? { key, number: 41 + before.orders.length };
  return {
    ...before, orders: saved ? before.orders : [...before.orders, order],
    attempts: before.attempts.map((item) => item === attempt ? { ...item, result: order.number, reused: !!saved } : item),
  };
}

function trial(keyed: boolean, retry: boolean) {
  const key = keyed ? { key: 'K7' as const } : {};
  const first: Action = { kind: 'send', lane: 'A', ...key };
  const second: Action = { kind: 'send', lane: 'B', retry, ...key };
  const saveA: Action = { kind: 'save', lane: 'A' };
  const saveB: Action = { kind: 'save', lane: 'B' };
  const replyA: Action = { kind: 'reply', lane: 'A' };
  const replyB: Action = { kind: 'reply', lane: 'B' };
  const actions: Action[] = retry
    ? [first, saveA, { kind: 'lost', lane: 'A' }, second, saveB, replyB]
    : [first, second, saveA, saveB, replyA, replyB];
  if (keyed && !retry) actions.push({ kind: 'send', lane: 'A', key: 'K8' }, saveA, replyA);
  const frames = [empty];
  for (const action of actions) frames.push(step(frames[frames.length - 1]!, action));
  return { actions, frames };
}

const double = trial(false, false);
const lost = trial(false, true);
const protectedRetry = trial(true, true);
const protectedDouble = trial(true, false);

// Each time is the visible change: dispatch, commit, dropped response or arrival.
function scene(title: string, run: ReturnType<typeof trial>, offset: number, times: number[], hop = .85, reverse = false) {
  const changes = times.map((at, i) => {
    const n = reverse ? offset - i - 1 : offset + i;
    const action = run.actions[n]!;
    const frame = run.frames[reverse ? n : n + 1]!;
    const attempt = run.frames[n + 1]!.attempts.slice().reverse().find((item) => item.lane === action.lane)!;
    return { at, action, frame, attempt };
  });
  return { title, start: run.frames[offset]!, changes, hop, reverse };
}

export type Scene = ReturnType<typeof scene>;
const scenes: Record<string, Scene> = {
  '01.1': scene('Cuma mau sepasang sepatu', double, 0, [3, 3.55, 4.4, 4.95, 5.9, 6.45], .67),
  '01.2': scene('Dua pesanan buat Budi?', double, 6, []),
  '01.3': scene('Putar balik', double, 6, [1.1, 1.65, 2.35, 2.9, 3.5, 4.05], .5, true),
  '02.1': scene('Coba sekali pencet', lost, 0, [2.2, 6.2], 2),
  '02.2': scene('Konfirmasi nggak sampai', lost, 2, [3.6], 1.6),
  '02.3': scene('Kirim ulang?', lost, 3, []),
  '02.4': scene('Request kedua', lost, 3, [.3, 4.3, 6.4], 1),
  '02.5': scene('Sekali pencet, dua pesanan', lost, 6, []),
  '03.1': scene('Tandai pesanan Budi', protectedRetry, 0, []),
  '03.2': scene('Satu pesanan, satu kode', protectedRetry, 0, []),
  '03.3': scene('Coba lagi dengan kode', protectedRetry, 0, [1.4, 5.4], 2),
  '03.4': scene('Kode lama atau baru?', protectedRetry, 2, [2.5], 1.2),
  '03.5': scene('Cari kode yang sama', protectedRetry, 3, [1, 5.6], 2),
  '03.6': scene('Kirim hasil sebelumnya', protectedRetry, 5, [3.5], 1.7),
  '04.1': scene('Dua ketukan, satu kode', protectedDouble, 0, [1.8, 2.55], 1.5),
  '04.2': scene('K7 cuma boleh tercatat sekali', protectedDouble, 2, [5.8, 8.1, 9.9, 11], 1.3),
  '04.3': scene('Dua jawaban, satu pesanan', protectedDouble, 6, []),
  '04.4': scene('Pesan lagi buat teman', protectedDouble, 6, [5.4, 7.3, 9.2]),
  '05.1': scene('Balasan pertama hilang', protectedRetry, 0, [.7, 2.4, 4.1, 7, 9.2]),
  '05.2': scene('Hasilnya tetap satu', protectedRetry, 5, [3.5], 1.6),
};
const clips: Record<string, Scene> = {
  '02.1': scene('Sekali pencet, kok dobel?', lost, 0, [1.4, 6.5], 1.9),
  '03.3': scene('Tandai dengan K7', protectedRetry, 0, [3.9, 7.1], 1.5),
  '03.5': scene('K7 sudah tercatat', protectedRetry, 2, [1.7, 3.1, 6.3], .95),
};
export function sceneFor(id: string, short: boolean) {
  return (short && clips[id]) || scenes[id]!;
}

function cues({ changes, hop, reverse }: Scene): SoundCue[] {
  const list: SoundCue[] = [[.1, 'typing']];
  for (const { at, action, attempt } of changes) {
    if (reverse) list.push([at, 'slot']);
    else if (action.kind === 'send') {
      if (attempt.tap) list.push([at, 'tap']);
      list.push([at, 'send'], [at + hop, 'hit']);
    } else if (action.kind === 'save') {
      list.push([at - hop, 'packet'], [at, attempt.reused ? 'read' : 'write'], [at + .2, 'slot']);
    } else {
      list.push([at - (action.kind === 'lost' ? 1.75 : 2) * hop, 'reply'],
        [at, action.kind === 'lost' ? 'pressure' : 'received']);
    }
  }
  return list;
}
const tracks = (list: Record<string, Scene>) => Object.fromEntries(Object.entries(list).map(([id, data]) => [id, cues(data)]));
export const retry: Program = {
  full: {
    title: 'Tombolnya kepencet dua kali, pesanannya dobel?', file: '06-pesanan-dobel.md', count: 22, seconds: 218,
    pauses: { '01.2': 2, '02.3': 2, '03.4': 2, '06.1': 2 },
    marks: {
      '01.1': [['Tapi tombol', 2.8], ['Loh,', 6.5]],
      '02.1': [['Load Balancer', 2.5], ['A nyimpen', 5.8]],
      '02.2': [['koneksinya', 3.4], ['Di HP', 4.6]],
      '03.1': [['Sebelum', 4], ['Misalnya', 8]],
      '03.3': [['lalu bikin', 3.9], ['A juga', 7]],
      '03.4': [['Aplikasi', 2.7], ['Coba tebak', 4.5]],
      '03.5': [['B ngecek', 4.3], ['Ternyata', 6.2]],
      '03.6': [['Sekarang Budi', 3.5], ['Coba hitung', 5.8]],
      '04.1': [['Dua request', 2.8], ['Kalau A', 5]],
      '04.2': [['A duluan', 5.8], ['B nunggu', 7.6]],
      '04.4': [['Nah,', 4.5], ['Baru deh', 7.7]],
      '05.1': [['Aplikasi bisa', 6]], '05.2': [['Karena', 5.2]],
      '06.1': [['Dia ketik', 3], ['Kok', 7.4]],
    },
  },
  short: {
    title: 'Pesan sekali, kok dobel?', file: '06-satu-ketukan.md', count: 6, seconds: 52,
    marks: {
      '01.1': [['Kok', 2.8], ['Coba lihat', 6]], '01.2': [['koneksinya', 3.4]],
      '01.3': [['Server B', 2.4], ['Jadinya', 5.9]], '02.1': [['Server A', 5]],
      '02.2': [['Aplikasi', 2.4], ['Server B', 5.8]], '02.3': [['Dua request', 3.8]],
    },
  },
  terms: [
    { name: 'Retry', meaning: 'Kirim ulang request', shot: '02.4', at: 7.5, wideY: 66, tallY: 107 },
    { name: 'Idempotency Key', meaning: 'Penanda satu operasi', shot: '03.2', at: 6.6, wideY: 66, tallY: 107 },
    { name: 'Idempotency', meaning: 'Efeknya tetap sama', shot: '04.3', at: 5.8, wideY: 66, tallY: 107 },
  ],
  sounds: {
    ...tracks(scenes),
    '03.1': [[.1, 'typing'], [8, 'slot']], '03.2': [[.2, 'slot'], [3.4, 'slot']],
    '06.1': [[.2, 'asset'], [3, 'typing'], [5, 'typing'], [6.3, 'received'], [7.4, 'pressure']],
    '06.2': [[.1, 'typing']],
  },
  shortSounds: tracks(clips),
};
