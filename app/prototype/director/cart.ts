import { previewSounds } from './stock';
import type { Program, SoundCue } from './episode';

type Store = 'A' | 'B' | 'shared';
type Operation = 'add' | 'read' | 'fail' | 'wait';
export const scan = 1.2;
export const hop = 0.85;

// The same cart ID and routes in both trials. Only the storage key changes.
function trial(shared: boolean) {
  const records = new Set<Store>();
  function visit(server: 'A' | 'B', add = false) {
    const key = shared ? 'shared' : server;
    if (add) records.add(key);
    return { server, shared, found: records.has(key) };
  }
  return [visit('A', true), visit('B'), visit('A')] as const;
}
export const local = trial(false);
export const common = trial(true);
const [add, miss, back] = local;
const [save, read, again] = common;
type Result = typeof local[number];
function request(result: Result, op: Operation, start: number, delay = 0) {
  const hit = start + hop;
  const lookup = hit + (result.shared ? hop : 0);
  const reply = lookup + delay + 0.55;
  const finish = reply + (result.shared ? 2 : 1) * hop;
  return { ...result, op, start, hit, lookup, reply, finish };
}
export type Action = ReturnType<typeof request>;
export const actions: Record<string, Action> = {
  '02.2': request(add, 'add', 3),
  '02.4': request(miss, 'wait', 1.5),
  '02.5': request(miss, 'read', -hop),
  '02.6': request(back, 'read', 0.7),
  '03.3': request(save, 'add', 2.8),
  '03.4': request(read, 'wait', 1.1),
  '03.5': request(read, 'read', -hop),
  '03.6': request(again, 'read', 0.7),
  '04.1': request(read, 'read', 1.5, 4),
  '04.2': request(read, 'fail', 0.5, 2),
};

// In the full cut the previous question already sent the request to B.
const replay = { '02.5': request(miss, 'read', 0.2), '03.5': request(read, 'read', 0.4) };
export function actionFor(id: string, short: boolean) {
  if (short && (id === '02.5' || id === '03.5')) return replay[id];
  return actions[id];
}

function sounds(action: Action): SoundCue[] {
  const { op, start, hit, shared, lookup, reply, finish } = action;
  const cues: SoundCue[] = start < 0 ? [] : [[start, 'send'], [hit, 'hit']];
  if (op === 'wait') return cues;
  cues.push([lookup, op === 'fail' ? 'pressure' : op === 'add' ? 'write' : 'read']);
  if (shared) cues.push([hit, 'packet']);
  return [...cues, [reply, 'reply'], [finish, op === 'fail' ? 'pressure' : 'received']];
}

export const cart: Program = {
  full: {
    title: 'Kok keranjang Budi hilang pas refresh?', file: '04-state.md', count: 21, seconds: 202,
    pauses: { '01.2': 2, '02.4': 2, '03.4': 2, '06.1': 2 },
    marks: {
      '01.1': [['Tuh,', 5]], '01.2': [['loh,', 2]], '01.3': [['Eh,', 2.6]],
      '02.1': [['Biar gampang', 4.5]], '02.2': [['request-nya', 3], ['A nyatet', 5]],
      '02.5': [['Tapi coba', 5]], '02.6': [['Pantesan', 4]],
      '03.1': [['Sekarang,', 3.5]],
      '03.3': [['Budi tambah', 2], ['Kali ini', 5.1]],
      '04.1': [['Kalau database', 6.3]], '04.2': [['Belum tentu', 4.5]],
      '05.2': [['Servernya tetap', 6]], '06.1': [['Mereka', 5.2], ['Kok', 7.2]],
    },
  },
  short: {
    title: 'Siapa yang ngapus nasi goreng Budi?', file: '04-keranjang.md', count: 6, seconds: 51,
    pauses: { '01.2': 2 },
    marks: { '01.1': [['Coba', 5]], '01.4': [['Tuh,', 5]], '02.1': [['database', 3.5], ['Sekarang A', 5]], '02.2': [['Soalnya', 5.8]] },
  },
  terms: [
    { name: 'Local State', meaning: 'Catatan di satu server', shot: '02.3', at: 6.4, wideY: 66, tallY: 109 },
    { name: 'Shared State', meaning: 'Data yang dipakai bersama', shot: '03.2', at: 11.5, wideY: 66, tallY: 109 },
  ],
  shortSounds: {
    '02.2': [[scan, 'meter', 1.6], ...sounds(actions['02.2']!)],
    '02.5': sounds(replay['02.5']), '03.5': sounds(replay['03.5']),
  },
  sounds: {
    ...Object.fromEntries(Object.entries(actions).map(([id, action]) => [id, sounds(action)])),
    '01.1': [[0.1, 'asset'], [3.5, 'tap'], [4, 'slot']],
    '01.2': [[0.3, 'tap'], [2, 'pop']], '01.3': [[0.3, 'tap'], [2.6, 'received']],
    '02.1': [[0.1, 'asset'], [scan, 'meter', 1.6], [4.5, 'typing']],
    '02.3': [[0.2, 'typing']], '03.1': [[3.5, 'asset'], [5, 'write']],
    '03.2': [[0.2, 'typing']], '05.1': [[0.1, 'asset'], [2, 'typing']],
    '05.2': [[0.2, 'typing'], [6, 'received']],
    '06.1': [[0.2, 'asset'], ...previewSounds], '06.2': [[0.1, 'typing']],
  },
};
