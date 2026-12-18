import type { Program, SoundCue } from './episode';

export type Lane = 'A' | 'B';
export const lanes: Lane[] = ['A', 'B'];
type Event = { kind: 'send' } | { kind: 'read' | 'write' | 'claim' | 'answer'; lane: Lane };
type Order = { seen?: number; accepted?: boolean; answered?: boolean };
export interface Frame {
  stock: number;
  orders: Record<Lane, Order>;
  sent: boolean;
  steps: string[];
}

function advance(previous: Frame, event: Event): Frame {
  if (event.kind === 'send') return { ...previous, sent: true };
  const order = { ...previous.orders[event.lane] };
  let { stock, steps } = previous;
  switch (event.kind) {
    case 'read':
      order.seen = stock;
      if (stock === 0) order.accepted = false;
      steps = [...steps, event.lane + ' reads ' + stock];
      break;
    case 'write':
      // Deliberate bug in the first trial: both servers trust their earlier read.
      stock = order.seen! - 1;
      order.accepted = true;
      steps = [...steps, event.lane + ' writes ' + stock];
      break;
    case 'claim':
      order.accepted = stock > 0;
      if (order.accepted) stock--;
      steps = [...steps, event.lane + (order.accepted ? ' gets 1' : ' sold out')];
      break;
    case 'answer':
      order.answered = true;
      break;
  }
  return { ...previous, stock, steps, orders: { ...previous.orders, [event.lane]: order } };
}

const send: Event = { kind: 'send' };
const read = (lane: Lane): Event => ({ kind: 'read', lane });
const write = (lane: Lane): Event => ({ kind: 'write', lane });
const answer = (lane: Lane): Event => ({ kind: 'answer', lane });
const claim = (lane: Lane): Event => ({ kind: 'claim', lane });
const race = [send, read('A'), read('B'), write('A'), answer('A'), write('B'), answer('B')];
const later = [send, read('A'), write('A'), answer('A'), read('B'), answer('B')];
const safe = [send, claim('A'), answer('A'), claim('B'), answer('B')];
const swapped = [send, claim('B'), answer('B'), claim('A'), answer('A')];

const initial: Frame = { stock: 1, orders: { A: {}, B: {} }, sent: false, steps: [] };

// Slice the same sequence for manual navigation, slow motion and reverse playback.
// Times mark arrivals. Audio and the SVG share the entire list of transitions.
function shot(title: string, events: Event[], offset: number, times: number[], travel = 0.7, reverse = false) {
  const states = [initial];
  for (const event of events) states.push(advance(states[states.length - 1]!, event));
  const moves = times.map((at, i) => {
    const index = reverse ? offset - i - 1 : offset + i;
    const event = events[index]!;
    return { at, event, frame: states[reverse ? index : index + 1]! };
  });
  return { title, start: states[offset]!, moves, travel, reverse, atomic: events.some((event) => event.kind === 'claim') };
}
export type Shot = ReturnType<typeof shot>;
const fast = [3.75, 4.18, 4.61, 5.04, 5.47, 5.9, 6.33];
const shots: Record<string, Shot> = {
  '01.1': shot('The last pair', race, 0, fast, .38),
  '01.2': shot('Who gets the last pair?', race, 7, []),
  '01.3': shot('Watch the stock count', race, 7, [1, 1.55, 2.1, 2.65, 3.2, 3.75, 4.3], .5, true),
  '02.1': shot('Two orders arrive', race, 0, [2.2], 1.65),
  '02.2': shot('A reads the stock', race, 1, [2.6], 1.65),
  '02.3': shot('What will B see?', race, 2, []),
  '02.4': shot('B reads the stock', race, 2, [1.7], 1.65),
  '03.1': shot('A saves the new count', race, 3, [5, 8.2], 1.65),
  '03.2': shot('B uses the old count', race, 5, [6.6, 9.5], 1.65),
  '03.3': shot('Zero stock, two confirmations', race, 7, []),
  '03.4': shot('B checks later', later, 0, [1, 2.1, 3.5, 4.6, 6.5, 8.5]),
  '03.5': shot('Timing changes the outcome', later, 6, []),
  '04.1': shot('Change one rule', safe, 0, []),
  '04.2': shot('One database operation', safe, 0, []),
  '04.3': shot('Andi goes first. What about Alex?', safe, 0, [2.5], 1.65),
  '04.4': shot('Check and subtract in one step', safe, 1, [1.3, 3, 5.7, 7.8], 1.2),
  '04.5': shot('Who gets the shoes?', safe, 5, []),
  '04.6': shot('What if Alex goes first?', swapped, 0, [1, 2, 3.4, 5, 6.5]),
  '05.1': shot('Two confirmations', race, 0, [1.1, 2.6, 4, 6, 7, 8, 9]),
  '05.2': shot('1 pair, 1 confirmation', safe, 0, [1, 3, 4.3, 6.3, 7.6]),
  '06.1': shot('Andi wants one pair', race, 0, []),
  '06.2': shot('Episode 06 · Duplicate orders?', race, 0, []),
};
const clips: Record<string, Shot> = {
  '02.4': shot('Watch the stock count', race, 0, [1, 2.6, 6.7], .95),
  '03.2': shot('Two writes, both zero', race, 3, [1.15, 2.4, 4.2, 6.6], .9),
  '04.4': shot('1 pair, 1 confirmation', safe, 0, [0.85, 1.7, 2.7, 4.8, 6.1]),
};
export const shotFor = (id: string, short: boolean) => (short && clips[id]) || shots[id]!;
export const joinAt = 4;
export const taps = [5.5, 6.1];

function foley(data: Shot): SoundCue[] {
  const sounds: SoundCue[] = [[.1, 'typing']];
  for (const { at, event, frame } of data.moves) {
    if (data.reverse) {
      sounds.push([at - data.travel, 'packet'], [at, 'slot']);
    } else if (event.kind === 'send') {
      sounds.push([at - data.travel, 'send'], [at, 'pair']);
    } else if (event.kind === 'answer') {
      sounds.push([at - data.travel, 'reply'], [at, frame.orders[event.lane].accepted ? 'received' : 'pressure']);
    } else {
      sounds.push([at - data.travel, 'packet'], [at, event.kind === 'read' || frame.orders[event.lane].accepted === false ? 'read' : 'write']);
    }
  }
  return sounds;
}
function track(source: Record<string, Shot>) {
  return Object.fromEntries(Object.entries(source).map(([id, data]) => [id, foley(data)]));
}

// Same race as 05, compressed to fit the closing question in 04.
export const preview = shot('The last pair', race, 0, [5.46, 5.75, 6.04, 6.33, 6.62, 6.91, 7.2], .26);
export const previewEnd = shots['01.2']!;
export const previewSounds = foley(preview);

export const stock: Program = {
  full: {
    title: 'Sepasang sepatu, kok dua orang berhasil pesan?', file: '05-stok-terakhir.md', count: 22, seconds: 208,
    pauses: { '01.2': 2, '02.3': 3, '04.3': 2, '06.1': 2 },
    marks: {
      '01.1': [['Andi sama', 3.35], ['Loh,', 6.5]],
      '01.3': [['Kali ini', 2.5]],
      '02.1': [['Alex ke', 3.7], ['Dua server', 5.6]],
      '02.2': [['Masih ada', 2.6], ['Tapi A', 5]],
      '03.1': [['A nyimpen', 4.9], ['terus ngasih', 6.6]],
      '03.2': [['Hasil', 4.2], ['B nulis', 6.4], ['terus ngasih', 8.2]],
      '03.3': [['Tapi Sarah', 4.6]], '03.4': [['A udah', 3.9], ['Pas B', 6]],
      '04.1': [['Kita minta', 2.6], ['tapi cuma', 6.6]],
      '04.3': [['Kalau database', 3.8]],
      '04.4': [['Stoknya', 2.6], ['Pas giliran', 4.4], ['Di HP Alex', 7.6]],
      '04.6': [['Siapa yang', 4.3]], '05.1': [['Dua server', 2.5], ['Akhirnya', 8]],
      '05.2': [['Sekarang Sarah', 5.5]], '06.1': [['Andi mau', 3.4], ['tapi tombol', 5.4], ['Apa Andi', 7.3]],
    },
  },
  short: {
    title: 'Sepasang sepatu, dua konfirmasi?', file: '05-dua-konfirmasi.md', count: 6, seconds: 53,
    marks: {
      '01.1': [['Andi sama', 3.35], ['Kok', 6.5]], '01.2': [['Coba', 3.4]],
      '01.3': [['Sebelum', 3], ['server B', 5.9]], '01.4': [['B juga', 3], ['Akhirnya', 6.4]],
      '02.1': [['Sekarang', 2.1], ['selama', 6.4]], '02.2': [['Pas giliran', 4], ['Sekarang', 7.2]],
    },
  },
  terms: [
    { name: 'Race Condition', meaning: 'Timing affects the result', shot: '03.5', at: 4.5, wideY: 66, tallY: 109 },
    { name: 'Atomic Operation', meaning: 'All or nothing', shot: '04.2', at: 6, wideY: 66, tallY: 109 },
  ],
  sounds: {
    ...track(shots),
    '01.1': [...foley(shots['01.1']!), [.1, 'asset'], [6.5, 'pressure']],
    '04.1': [[0.1, 'typing'], [joinAt, 'meter', 1], [joinAt + 1, 'slot']],
    '06.1': [[.1, 'typing'], ...taps.map((at): SoundCue => [at, 'tap'])],
  },
  shortSounds: track(clips),
};
