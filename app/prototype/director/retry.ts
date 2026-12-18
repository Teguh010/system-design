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
const empty: Snapshot = { attempts: [], phone: 'Place Order', orders: [], taps: 0 };

// One customer, checkout and payload. A save models the database's atomic
// unique-key decision and commit, never a separate client-side read then write.
function step(before: Snapshot, action: Action): Snapshot {
  const { lane, kind } = action;
  if (kind === 'send') {
    const attempt = { lane, key: action.key, tap: !action.retry, result: null, reused: false };
    return { ...before, phone: 'Waiting…', taps: before.taps + Number(attempt.tap), attempts: [...before.attempts, attempt] };
  }
  const attempt = before.attempts.slice().reverse().find((item) => item.lane === lane)!;
  if (kind !== 'save') return { ...before, phone: kind === 'lost' ? 'Waiting…' : '#' + attempt.result };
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
  '01.1': scene('Just one pair', double, 0, [3, 3.55, 4.4, 4.95, 5.9, 6.45], .67),
  '01.2': scene('Two orders for Andi?', double, 6, []),
  '01.3': scene('Rewind', double, 6, [1.1, 1.65, 2.35, 2.9, 3.5, 4.05], .5, true),
  '02.1': scene('Try one tap', lost, 0, [2.2, 6.2], 2),
  '02.2': scene('Confirmation lost', lost, 2, [3.6], 1.6),
  '02.3': scene('Try again?', lost, 3, []),
  '02.4': scene('Second request', lost, 3, [.3, 4.3, 6.4], 1),
  '02.5': scene('One tap, two orders', lost, 6, []),
  '03.1': scene('The app creates a key', protectedRetry, 0, []),
  '03.2': scene('One checkout, one key', protectedRetry, 0, []),
  '03.3': scene('Key vs. order number', protectedRetry, 0, [1.4, 5.4], 2),
  '03.4': scene('Same key or new key?', protectedRetry, 2, [2.5], 1.2),
  '03.5': scene('Look up the key', protectedRetry, 3, [1, 5.6], 2),
  '03.6': scene('Return the original result', protectedRetry, 5, [3.5], 1.7),
  '04.1': scene('Two taps, one key', protectedDouble, 0, [1.8, 2.55], 1.5),
  '04.2': scene('K7 can only be saved once', protectedDouble, 2, [5.8, 8.1, 9.9, 11], 1.3),
  '04.3': scene('Two responses, one order', protectedDouble, 6, []),
  '04.4': scene('New checkout, new key', protectedDouble, 6, [5.4, 7.3, 9.2]),
  '05.1': scene('First response lost', protectedRetry, 0, [.7, 2.4, 4.1, 7, 9.2]),
  '05.2': scene('Still just one order', protectedRetry, 5, [3.5], 1.6),
};
const clips: Record<string, Scene> = {
  '02.1': scene('One tap, two orders?', lost, 0, [1.4, 6.5], 1.9),
  '03.3': scene('One checkout, one key', protectedRetry, 0, [3.9, 7.1], 1.5),
  '03.5': scene('K7 already exists', protectedRetry, 2, [1.7, 3.1, 6.3], .95),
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
      '03.1': [['aplikasi di HP', 3], ['Biar gampang', 6], ['K tujuh', 8]],
      '03.2': [['Kalau aplikasinya', 2], ['kodenya tetap', 3.4]],
      '03.3': [['Server A', 3.4], ['empat puluh', 5.4], ['Keduanya', 7.4]],
      '03.4': [['Aplikasi', 2.7], ['Coba tebak', 4.5]],
      '03.5': [['B ngecek', 4.3], ['Ternyata', 6.2]],
      '03.6': [['Sekarang Andi', 3.5], ['Coba hitung', 5.8]],
      '04.1': [['Aplikasi', 2.4], ['Dua request', 5], ['Kalau sampainya', 8]],
      '04.2': [['A duluan', 5.8], ['B nunggu', 7.6]],
      '04.4': [['Dia mulai', 4], ['Aplikasinya', 5.4], ['Muncul deh', 7.7]],
      '05.1': [['Aplikasi bisa', 6]], '05.2': [['Server pakai', 5.2]],
      '06.1': [['Dia ketik', 3], ['Kok', 7.4]],
    },
  },
  short: {
    title: 'Pesan sekali, kok dobel?', file: '06-satu-ketukan.md', count: 6, seconds: 52,
    marks: {
      '01.1': [['Kok', 2.8], ['Coba lihat', 6]], '01.2': [['koneksinya', 3.4]],
      '01.3': [['Server B', 2.4], ['Jadinya', 5.9]], '02.1': [['K tujuh', 3.9], ['Server A', 5.4]],
      '02.2': [['Aplikasi', 2.4], ['Server B', 5.8]], '02.3': [['Jadi,', 3.8]],
    },
  },
  terms: [
    { name: 'Retry', meaning: 'Send the request again', shot: '02.4', at: 7.5, wideY: 66, tallY: 107 },
    { name: 'Idempotency Key', meaning: 'Identifies one operation', shot: '03.2', at: 6.6, wideY: 66, tallY: 107 },
    { name: 'Idempotency', meaning: 'Same effect on repeat', shot: '04.3', at: 5.8, wideY: 66, tallY: 107 },
  ],
  sounds: {
    ...tracks(scenes),
    '03.1': [[.1, 'typing'], [8, 'slot']], '03.2': [[.2, 'slot'], [3.4, 'slot']],
    '06.1': [[.2, 'asset'], [3, 'typing'], [5, 'typing'], [6.3, 'received'], [7.4, 'pressure']],
    '06.2': [[.1, 'typing']],
  },
  shortSounds: tracks(clips),
};
