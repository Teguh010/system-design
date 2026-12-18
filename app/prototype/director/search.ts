import type { Program, SoundCue } from './episode';

export const queries = { 1: 'shoes', 2: 'shoes for running' } as const;
export type Query = keyof typeof queries;
type Event = { kind: 'send' | 'receive'; id: Query };
export interface SearchFrame {
  latest: Query | null;
  displayed: Query | null;
  arrivals: Query[];
}

function trial(checkID: boolean, first: Query) {
  const events: Event[] = [
    { kind: 'send', id: 1 }, { kind: 'send', id: 2 },
    { kind: 'receive', id: first }, { kind: 'receive', id: first === 1 ? 2 : 1 },
  ];
  const frames: SearchFrame[] = [{ latest: null, displayed: null, arrivals: [] }];
  for (const { kind, id } of events) {
    const previous = frames[frames.length - 1]!;
    // The app captures the ID when dispatching each request. The server
    // doesn't need to know the current input or echo the ID back.
    if (kind === 'send') frames.push({ ...previous, latest: id, displayed: null });
    else frames.push({
      latest: previous.latest,
      displayed: !checkID || id === previous.latest ? id : previous.displayed,
      arrivals: [...previous.arrivals, id],
    });
  }
  return { checkID, events, frames };
}

const overwrite = trial(false, 2);
const guarded = trial(true, 2);
const inOrder = trial(true, 1);

// A send is timed at departure, a reply at arrival. Slow motion stretches
// both the packet journey and its matching segment on the two search lanes.
function scene(title: string, run: ReturnType<typeof trial>, offset: number, times: number[], hop = 2, rewind = false) {
  const changes = times.map((at, i) => {
    const index = rewind ? offset - i - 1 : offset + i;
    const event = run.events[index]!;
    const frame = run.frames[rewind ? index : index + 1]!;
    const start = event.kind === 'send' ? at : at - hop;
    return { ...event, at, start, frame };
  });
  return { title, checkID: run.checkID, initial: run.frames[offset]!, changes, hop, rewind };
}
export type SearchScene = ReturnType<typeof scene>;

const scenes: Record<string, SearchScene> = {
  '01.1': scene('Andi wants running shoes', overwrite, 0, [1, 2.7, 4, 5.8]),
  '01.2': scene('Ⅱ  Same search, different results', overwrite, 4, []),
  '01.3': scene('◀◀  Rewind', overwrite, 4, [1.1, 2.1, 3.6, 5.2], 0, true),
  '02.1': scene('One word, one request', overwrite, 0, [1.5], 3.6),
  '02.2': scene('Two searches in progress', overwrite, 1, [2.6], 3.4),
  '02.3': scene('Slow motion · B replies first', overwrite, 2, [4.5], 3.6),
  '02.4': scene('Ⅱ  What happens when A replies?', overwrite, 3, []),
  '02.5': scene('Slow motion · A replies last', overwrite, 3, [4], 3.5),
  '02.6': scene('The last reply wins', overwrite, 4, []),
  '03.1': scene('Replay · Number each search', guarded, 0, [5.8], 2),
  '03.2': scene('A new search gets a new ID', guarded, 1, [2.7], 2),
  '03.3': scene('Latest search · #2', guarded, 2, []),
  '03.4': scene('Slow motion · Check the ID', guarded, 2, [3.3], 3),
  '03.5': scene('Keep the latest results', guarded, 3, [2.7], 2.4),
  '04.1': scene('Replay · What if A replies first?', inOrder, 0, [.5, 2.1], 1.3),
  '04.2': scene('Still waiting for #2', inOrder, 2, [2.2], 1.9),
  '04.3': scene('Same search, same results', inOrder, 3, [2.6], 2.3),
  '05.1': scene('Before · Show every reply', overwrite, 0, [1, 2.5, 5.4, 8.1], 1.2),
  '05.2': scene('After · Check the ID', guarded, 0, [.8, 2.3, 5.4, 8.1], 1.2),
};
const clips: Record<string, SearchScene> = {
  '02.2': scene('Two searches', overwrite, 0, [1.4, 5.6], 1.5),
  '02.5': scene('The last reply wins', overwrite, 2, [2, 5.4], 1.6),
  '03.2': scene('One ID per search', guarded, 0, [2.8, 5], 1.3),
};
export const searchScene = (shot: string, short: boolean) => (short && clips[shot]) || scenes[shot]!;
export const refreshAt = 5.4;
export const priceAt = 7.3;

function cues(data: SearchScene, zoom: boolean): SoundCue[] {
  const list: SoundCue[] = [[.1, 'typing']];
  for (const { kind, id, at, start, frame } of data.changes) {
    if (!zoom) list.push([start, 'meter', data.hop]);
    if (data.rewind) list.push([at, 'slot']);
    else if (kind === 'send') {
      list.push([at, 'typing']);
      if (!zoom) list.push([start, 'send'], [start + data.hop, 'hit']);
    } else {
      if (!zoom) list.push([start, 'reply']);
      const overwritten = !data.checkID && id !== frame.latest;
      list.push([at, overwritten ? 'pressure' : frame.displayed === id ? 'received' : 'slot']);
    }
  }
  return list;
}

const tracks = (source: Record<string, SearchScene>) => Object.fromEntries(
  Object.entries(source).map(([id, data]) => [id, cues(data, id.startsWith('01.'))]),
);

export const search: Program = {
  full: {
    title: 'Cari sepatu lari, kok muncul sepatu futsal?', file: '07-hasil-pencarian.md', count: 21, seconds: 205,
    pauses: { '01.2': 2, '02.4': 2, '04.1': 2, '06.1': 2 },
    marks: {
      '01.1': [['Nah,', 4], ['Eh,', 5.8]],
      '02.1': [['Aplikasi', 3], ['Di contoh', 5.2]],
      '02.2': [['“for running”', 2.6], ['Aplikasi', 6]],
      '02.3': [['Balasannya', 2.3], ['Nah,', 4.5]],
      '02.5': [['Waktu itu', 2.4], ['Makanya', 5]],
      '03.1': [['Pas Andi', 4.5], ['aplikasinya', 6.4]],
      '03.3': [['Padahal,', 5]],
      '03.4': [['Ini jawaban', 3.3], ['Cocok', 5.7]],
      '03.5': [['Ini buat', 2.7], ['Aplikasi', 5.5]],
      '04.1': [['Kali ini', 2.1], ['Kalau hasil', 4]],
      '04.2': [['Nomor terbaru', 3.6], ['Jadi,', 6.5]],
      '04.3': [['Mau A', 3.5]],
      '05.1': [['Hasil di layar', 4], ['dan nimpa', 8.1]],
      '05.2': [['Pencarian terakhir', 3.4], ['Jadi,', 5.4], ['Nomor satu', 8.1]],
      '06.1': [['Andi juga', refreshAt], ['Kok', priceAt]],
    },
  },
  short: {
    title: 'Kok muncul sepatu futsal?', file: '07-sepatu-futsal.md', count: 6, seconds: 52,
    marks: {
      '01.1': [['Nah,', 4], ['Loh,', 5.8]],
      '01.2': [['“shoes”', 1.4], ['Andi lanjut', 4.5]],
      '01.3': [['Eh,', 3.1], ['Hasil yang', 6.7]],
      '02.1': [['Semua sepatu', 2.8], ['Sepatu lari', 5], ['Yang terbaru', 7]],
      '02.2': [['Cocok', 3.3]],
      '02.3': [['Karena', 2.7], ['Sepatu larinya', 6]],
    },
  },
  terms: [
    { name: 'Race Condition', meaning: 'Timing affects the result', shot: '02.6', at: 7.1, wideY: 72, tallY: 108 },
    { name: 'Request ID', meaning: 'Identifies one request', shot: '03.2', at: 7.1, wideY: 72, tallY: 108 },
  ],
  sounds: {
    ...tracks(scenes),
    '06.1': [[.1, 'asset'], [1.3, 'typing'], [refreshAt, 'tap'], [refreshAt + .2, 'send'], [priceAt, 'received']],
    '06.2': [[.1, 'typing']],
  },
  shortSounds: tracks(clips),
};
