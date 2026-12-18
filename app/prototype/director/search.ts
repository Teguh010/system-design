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
  '01.2': scene('Ⅱ  Did the search change?', overwrite, 4, []),
  '01.3': scene('Inside Andi’s app', overwrite, 4, [5.3, 5.9, 6.5, 7.1], 0, true),
  '02.1': scene('One word, one request', overwrite, 0, [1.5], 3.6),
  '02.2': scene('Two searches in progress', overwrite, 1, [2.6], 3.4),
  '02.3': scene('Slow motion · B replies first', overwrite, 2, [4.5], 3.6),
  '02.4': scene('Ⅱ  What did Andi ask A for?', overwrite, 3, []),
  '02.5': scene('Slow motion · A replies last', overwrite, 3, [4], 3.5),
  '02.7': scene('Frontend · The last reply wins', overwrite, 4, []),
  '03.1': scene('One solution · Local IDs', guarded, 0, [7.3], 2),
  '03.2': scene('A new search gets a new ID', guarded, 1, [2.7], 2),
  '03.3': scene('Inside the frontend', guarded, 2, []),
  '03.4': scene('Frontend · B replies first', guarded, 2, [3.3], 3),
  '03.5': scene('Frontend · A replies last', guarded, 3, [2.7], 2.4),
  '04.1': scene('Replay · What if A replies first?', inOrder, 0, [.5, 2.1], 1.3),
  '04.2': scene('Still waiting for running shoes', inOrder, 2, [2.2], 1.9),
  '04.3': scene('Same search, same results', inOrder, 3, [2.6], 2.3),
  '05.2': scene('Does it match the latest search?', guarded, 0, [.6, 2.3, 5.4, 8.1], 1.2),
};
const clips: Record<string, SearchScene> = {
  '02.2': scene('Two searches', overwrite, 0, [1.4, 5.6], 1.5),
  '02.5': scene('The last reply wins', overwrite, 2, [2, 5.4], 1.6),
  '03.2': scene('Frontend · One ID per search', guarded, 0, [3.3, 5.6], 1.3),
  '05.2': scene('Does it match the latest search?', guarded, 2, [2.3, 5.2], 1.7),
};
export const searchScene = (shot: string, short: boolean) => (short && clips[shot]) || scenes[shot]!;
// Both phones already show the running shoes. Only the update rule differs.
export const staleResults = overwrite.frames[4]!;
const lateReply = 2.3;
export const verdictAt = { before: lateReply, after: 4.6, shortAfter: 3.2 };
export const mismatchAt = 3.8;
export const frontendAt = 8.3;
export const insideApp = (id: string) => ['03.3', '03.4', '03.5', '05.2'].includes(id);
export const comparison = [overwrite, guarded].map((run) => scene(run.checkID ? 'AFTER' : 'BEFORE', run, 3, [lateReply], .9));
export const answerAt = { first: .3, second: 4, both: 6.2 };
export const refreshAt = 5.4;
export const priceAt = 7.3;

function cues(data: SearchScene, id: string): SoundCue[] {
  const zoom = id.startsWith('01.') || insideApp(id);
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
  Object.entries(source).map(([id, data]) => [id, cues(data, id)]),
);

const answerSounds: SoundCue[] = [[answerAt.first, 'asset'], [answerAt.second, 'asset'], [answerAt.both, 'received']];

function comparisonSounds(after: number): SoundCue[] {
  return [[.1, 'asset'], [comparison[0]!.changes[0]!.start, 'reply'], [verdictAt.before, 'slot'], [after, 'received']];
}

export const search: Program = {
  full: {
    title: 'Cari sepatu lari, kok muncul sepatu futsal?', file: '07-hasil-pencarian.md', count: 24, seconds: 234,
    pauses: { '01.2': 2, '02.4': 2, '04.1': 2, '06.1': 2 },
    marks: {
      '01.1': [['Nah,', 4], ['Eh,', 5.8]],
      '01.3': [['Yuk,', 5.3]],
      '02.1': [['Aplikasinya', 3], ['Padahal', 7.3]],
      '02.2': [['“for running”', 2.6], ['Aplikasi', 6]],
      '02.3': [['Yang diminta', 2], ['Nah,', 4.5]],
      '02.5': [['Begitu', 1.5], ['aplikasi langsung', 4], ['Nah,', 6.7]],
      '02.6': [['Jadi jawaban', 2.7], ['B juga', answerAt.second]],
      '02.7': [['langsung aja', mismatchAt]],
      '02.8': [['Dua server', 3.5], ['Kali ini', frontendAt]],
      '03.1': [['Salah satunya', 2.7], ['“shoes”', 7.3]],
      '03.3': [['Frontend ingat', 3.8]],
      '03.4': [['Frontend ngecek', 2.2], ['Cocok', 5.5]],
      '03.5': [['Ini jawaban', 1.8], ['Andi udah', 5.3]],
      '04.1': [['Andi udah', 1.8], ['Kalau daftar', 4.4]],
      '04.2': [['Andi bakal', 3.8], ['Mending', 7.2]],
      '04.3': [['Sekarang,', 3.5]],
      '05.1': [['Sepatu futsal', 3.5], ['frontend nampilin', 5.4]],
      '05.2': [['Pas balasannya', 4], ['“Ini masih', 7]],
      '05.3': [['balasan yang', lateReply], ['Sekarang,', verdictAt.after], ['Sepatu lari.', 8.8]],
      '06.1': [['Andi juga', refreshAt], ['Kok', priceAt]],
    },
  },
  short: {
    title: 'Kok muncul sepatu futsal?', file: '07-sepatu-futsal.md', count: 7, seconds: 58,
    marks: {
      '01.1': [['Nah,', 4], ['Loh,', 5.8]],
      '01.2': [['“shoes”', 1.4], ['Andi lanjut', 4.5]],
      '01.3': [['Eh,', 3.1], ['Aplikasi langsung', 5.4]],
      '01.4': [['Masalahnya', 3.6], ['bagian aplikasi', 5.4]],
      '02.1': [['Semua sepatu', 3.3], ['Sepatu lari', 5.6]],
      '02.2': [['Yang masih', 2.3], ['Daftar semua', 5.2]],
      '02.3': [['Sekarang,', verdictAt.shortAfter], ['Sepatu lari.', 5.8]],
    },
  },
  terms: [
    { name: 'Frontend', meaning: 'Controls what you see', shot: '01.3', at: 4.3, wideY: 611, tallY: 1030 },
    { name: 'Race Condition', meaning: 'Timing affects the result', shot: '02.7', at: 7.5, wideY: 72, tallY: 108 },
    { name: 'Request ID', meaning: 'Tracks a search in the app', shot: '03.2', at: 7.1, wideY: 72, tallY: 108 },
  ],
  sounds: {
    ...tracks(scenes),
    '02.6': answerSounds, '05.1': answerSounds,
    '02.7': [[.1, 'typing'], [mismatchAt, 'slot']],
    '02.8': [[.1, 'asset'], [3.5, 'typing'], [frontendAt, 'asset'], [frontendAt + 2, 'slot']],
    '03.3': [[.1, 'asset'], [1.2, 'slot'], [2.3, 'slot']],
    '05.3': comparisonSounds(verdictAt.after),
    '06.1': [[.1, 'asset'], [1.3, 'typing'], [refreshAt, 'tap'], [refreshAt + .2, 'send'], [priceAt, 'received']],
    '06.2': [[.1, 'typing']],
  },
  shortSounds: { ...tracks(clips), '05.3': comparisonSounds(verdictAt.shortAfter) },
};
