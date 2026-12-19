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

// Simulated milliseconds, independent of the slow-motion playback clock.
export const requests = {
  1: { sent: 0, duration: 800 },
  2: { sent: 100, duration: 200 },
};
function arrival(id: Query) {
  const { sent, duration } = requests[id];
  return `${id === 1 ? 'A' : 'B'} · ${sent} ms + ${duration} ms = ${sent + duration} ms`;
}
export const outcomes = [guarded, inOrder].map((run) => run.frames.at(-1)!);

// A send is timed at departure, a reply at arrival. Slow motion stretches
// both the packet journey and its matching segment on the two search lanes.
function scene(title: string, run: ReturnType<typeof trial>, offset: number, times: number[], hop = 2) {
  const changes = times.map((at, i) => {
    const index = offset + i;
    const event = run.events[index]!;
    const frame = run.frames[index + 1]!;
    const start = event.kind === 'send' ? at : at - hop;
    return { ...event, at, start, frame };
  });
  return { title, checkID: run.checkID, initial: run.frames[offset]!, changes, hop };
}
export type SearchScene = ReturnType<typeof scene>;

const scenes: Record<string, SearchScene> = {
  '03.1': scene('Live search · Watch the input', overwrite, 0, [1, 2.7, 4, 5.8]),
  '03.2': scene('First search · All shoes', overwrite, 0, [1.5], 3.6),
  '03.3': scene('Second search · Running shoes', overwrite, 1, [2.6], 3.4),
  '03.4': scene('Live search · Two requests in flight', overwrite, 2, []),
  '04.2': scene(arrival(2), overwrite, 2, [4.5], 3.6),
  '04.3': scene(arrival(1), overwrite, 3, [4], 3.5),
  '04.5': scene('Frontend · The last reply wins', overwrite, 4, []),
  '06.1': scene('Number each search on the phone', guarded, 0, [6], 2),
  '06.2': scene('New search · New number', guarded, 1, [2.2], 2),
  '06.3': scene('Inside the frontend', guarded, 2, []),
  '06.4': scene('Can B update the screen?', guarded, 2, [8.5], 1.6),
  '06.5': scene('Your turn · Can A update the screen?', guarded, 3, [7], 1.6),
  '06.6': scene('When does the latest ID change?', guarded, 0, [.5, 2.4, 6.3, 9.4], 1.2),
  '07.1': scene('What if A replies first?', inOrder, 0, [.4, 1.8], 1.2),
  '07.2': scene('Still waiting for running shoes', inOrder, 2, [2.2], 1.9),
  '07.3': scene('Latest search · Running shoes', inOrder, 3, [2.4], 2),
};

const clips: Record<string, SearchScene> = {
  '03.3': scene('Two searches', overwrite, 0, [1.4, 5.6], 1.5),
  '04.3': scene('The last reply wins', overwrite, 2, [2, 5.4], 1.6),
  '06.2': scene('Frontend · One ID per search', guarded, 0, [2.6, 4.7], 1.3),
  '06.6': scene('Does it match the latest search?', guarded, 2, [2.3, 5.2], 1.7),
};
export const searchScene = (shot: string, short: boolean) => (short && clips[shot]) || scenes[shot]!;
export const verdictAt = { before: 2.3, after: 4.6 };
export const mismatchAt = 3.8;
export const insideApp = (id: string) => ['06.3', '06.4', '06.5', '06.6'].includes(id);
export const comparison = [overwrite, guarded].map((run) =>
  scene(run.checkID ? 'AFTER' : 'BEFORE', run, 3, [verdictAt.before], .9));
export const answerAt = { first: .3, second: 4.8, both: 7.5 };

function cues(data: SearchScene, id: string): SoundCue[] {
  const zoom = id === '03.1' || insideApp(id);
  const list: SoundCue[] = [[.1, 'typing']];
  for (const { kind, id, at, start, frame } of data.changes) {
    if (!zoom) list.push([start, 'meter', data.hop]);
    if (kind === 'send') {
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

export const search: Program = {
  full: {
    title: 'Cari sepatu lari, kok muncul sepatu futsal?', file: '07-hasil-pencarian.md', count: 31, seconds: 300,
    pauses: { '01.2': 2, '03.4': 2, '04.1': 2, '04.3': 2, '05.1': 2, '07.1': 2, '09.1': 2 },
    marks: {
      '03.1': [['“shoes”', 1], ['“for running”', 2.7], ['Nah,', 4], ['Saya udah', 5.8]],
      '03.3': [['“for running”', 2.6]],
      '03.4': [['Baris mana', 4.4]],
      '04.1': [['B mulai', 3.2]],
      '04.2': [['Balasan B', 4.5]],
      '04.3': [['Nah,', 4], ['Menurut', 6]],
      '04.4': [['Ke B,', answerAt.second], ['Dua-duanya', answerAt.both]],
      '06.1': [['Untuk kata', 6]],
      '06.3': [['Jadi,', 5.2]],
      '06.4': [['B jawab', 2], ['Di catatan', 4], ['Dua juga', 6.5], ['Sekarang boleh', 8.5]],
      '06.5': [['A jawab', 2], ['Nomor terbaru', 3.8], ['Sama nggak', 5.5], ['Beda,', 7]],
      '06.6': [['Pas request', 4.4], ['Nanti,', 6.3]],
      '07.1': [['A jawab', 2.3]],
      '07.3': [['Cocok', 2.4]],
      '07.4': [['Sebelum', verdictAt.before], ['Sesudah', verdictAt.after]],
      '07.5': [['Mau B', 4.5]],
    },
  },
  short: {
    title: 'Kok muncul sepatu futsal?', file: '07-sepatu-futsal.md', count: 8, seconds: 60,
    pauses: { '03.1': 2 },
    marks: {
      '02.1': [['Nah,', 4], ['Lihat,', 5.8]],
      '02.2': [['Request', 1.4], ['Terus', 4.5]],
      '02.3': [['Sepatu lari', 2], ['Aplikasi', 5.4]],
      '02.4': [['Semua sepatu', 2.6], ['Sepatu lari', 4.7]],
      '02.5': [['Jawaban B', 2.3], ['A jawab', 5.2]],
    },
  },
  terms: [
    { name: 'Frontend', meaning: 'Controls what you see', shot: '03.2', at: 6.5, wideY: 72, tallY: 108 },
    { name: 'Race Condition', meaning: 'Timing affects the result', shot: '04.5', at: 6.5, wideY: 72, tallY: 108 },
    { name: 'Request ID', meaning: 'Tracks one search in the app', shot: '06.2', at: 6, wideY: 72, tallY: 108 },
  ],
  sounds: {
    ...tracks(scenes),
    '02.1': [[.1, 'asset']], '02.2': [[.1, 'typing']],
    '04.1': [[.1, 'asset'], [3.2, 'typing']],
    '04.4': [[answerAt.first, 'asset'], [answerAt.second, 'asset'], [answerAt.both, 'received']],
    '04.5': [[.1, 'typing'], [mismatchAt, 'slot']],
    '05.1': [[.1, 'asset']], '05.2': [[.3, 'slot'], [2.2, 'typing']],
    '06.3': [[.1, 'asset'], [1.2, 'slot'], [2.3, 'slot']],
    '06.4': [...cues(scenes['06.4']!, '06.4'), [2, 'slot'], [4, 'slot']],
    '06.5': [...cues(scenes['06.5']!, '06.5'), [2, 'slot'], [3.8, 'slot']],
    '07.4': [[.1, 'asset'], [comparison[0]!.changes[0]!.start, 'reply'], [verdictAt.before, 'slot'], [verdictAt.after, 'received']],
    '07.5': [[.1, 'asset'], [3, 'received']],
    '08.1': [[.1, 'asset']], '08.2': [[.1, 'typing']],
    '09.1': [[.1, 'asset']], '09.2': [[.1, 'received']],
  },
  shortSounds: tracks(clips),
};
