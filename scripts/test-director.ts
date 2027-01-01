import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { initial, parseEpisode, position } from '../app/prototype/director/episode.ts';
import { camera, presentationFor } from '../app/prototype/director/hybrid.ts';
import { recordingTimeline, stepRecording } from '../app/prototype/director/recording.ts';
import { internet, migration } from '../app/prototype/director/internet.ts';
import { products } from '../app/prototype/director/products.ts';
import { boardTitle, orientation } from '../app/prototype/director/orientation.ts';
import { phrasesFor } from '../app/prototype/director/narration.ts';
import { approvedFiles, reviewFiles } from './beat-takes.mjs';

const script = readFileSync(new URL('../docs/episodes/01-kamu-klik-website.md', import.meta.url), 'utf8');
const beats = parseEpisode(script);
test('all teaching cues use one camera layout in landscape and retain their portrait layouts', () => {
  const lesson = readFileSync(new URL('../docs/episodes/system-design/00-what-is-system-design.md', import.meta.url), 'utf8');
  const shots = parseEpisode(lesson);
  assert.deepEqual(new Set(shots.map(beat => presentationFor(beat, true))), new Set(['Instructor', 'Hybrid', 'Visual']));
  assert.ok([...shots, ...beats].every(beat => presentationFor(beat, false) === 'Hybrid'));
  assert.equal(camera.width / 1280, 0.2);
  assert.equal(camera.width / camera.height, 16 / 9);
  assert.equal(1280 - camera.x - camera.width, 720 - camera.y - camera.height);
});
for (const [id, program] of Object.entries({ 'EP 00': orientation, 'EP 01': products, 'EP 02': internet })) {
  test(id + ' narration, pauses and sound cues fit both cuts', () => {
    const read = (file: string) => readFileSync(new URL('../docs/episodes/' + file, import.meta.url), 'utf8');
    const full = parseEpisode(read(program.full.file), undefined, program.full);
    const short = parseEpisode(read(program.short.file), full, program.short);
    if (program === orientation) {
      assert.equal(new Set(full.map(b => b.scene)).size, 12);
      assert.equal(full.at(-1)?.id, '12.3');
      assert.ok(full.every(b => boardTitle(b.shot) && !b.speech.includes('**')));
      assert.deepEqual(short.map(b => b.shot), ['02.1', '05.1', '05.2', '05.3', '12.1']);
    }
    if (program === internet) {
      assert.deepEqual(short.map(b => b.shot), ['01.1', '04.3', '04.4', '04.7']);
      assert.deepEqual(program.full.pauses, { '03.5': 3, '04.3': 3, '06.1': 3 });
      assert.deepEqual([migration.expiry, migration.remaining, migration.lowerBy], ['11:00', 40, '09:20']);
    }
    if (program === products) {
      assert.deepEqual(short.map(b => b.shot), ['01.1', '05.3', '05.4', '05.5']);
      assert.deepEqual(program.full.pauses, { '03.3': 3, '05.3': 3, '07.2': 3 });
      assert.deepEqual(program.terms.filter(t => t.shot === '02.3').map(t => t.name), ['Client', 'Server']);
    }
    for (const shots of [full, short]) {
      const cut = shots === full ? program.full : program.short;
      for (const beat of shots) {
        const terms = shots === full ? program.terms.filter(t => t.shot === beat.shot) : [];
        const phrases = phrasesFor(beat, cut, terms);
        const end = beat.seconds - (cut.pauses?.[beat.id] ?? 0);
        for (const term of terms) {
          assert.ok(phrases.some(p => p.start === term.at && p.words.toLowerCase().startsWith(term.name.toLowerCase())), term.name);
        }
        assert.equal(phrases.map(p => p.words).join(''), beat.speech);
        for (const [word, at] of cut.marks?.[beat.id] ?? []) {
          assert.ok(phrases.some(p => p.words.startsWith(word) && p.start === at), beat.id + ' ' + word);
        }
        assert.ok(phrases.every((p, i) => p.start < end && (!i || p.start > phrases[i - 1]!.start)), beat.id);
        const sounds = shots === full ? program.sounds : program.shortSounds!;
        for (const [at, sound, duration = 0] of sounds[beat.shot]!) {
          assert.ok(at + duration <= end, beat.id + ' ' + sound);
        }
      }
    }
  });
}
test('the pilot contains only timed narration and separate operator cues', () => {
  assert.equal(new Set(beats.map((b) => b.scene)).size, 12);
  assert.equal(beats.length, 37);
  assert.equal(beats.at(-1)?.id, '12.2');
  assert.ok(beats.every((b) => b.speech && b.cue && !b.speech.includes('**')));
  assert.throws(() => parseEpisode(script.replace('00:07', '00:08')));
});
test('manual playback holds at the end of the current beat', () => {
  const frame = position(beats, { ...initial, since: 1000 }, 42000);
  assert.equal(frame.beat.id, '01.1');
  assert.equal(frame.elapsed, 7);
  assert.equal(frame.running, false);
});
test('late output windows seek from the same clock, including after pause and replay', () => {
  const timeline = { ...initial, index: 15, since: 1000, auto: true };
  const frame = position(beats, timeline, 21500);
  assert.equal(frame.beat.id, '06.3');
  assert.equal(frame.elapsed, 0.5);
  const paused = { ...timeline, index: frame.index, elapsed: frame.elapsed, since: null };
  assert.deepEqual(position(beats, paused, 30000), position(beats, paused, 60000));
  assert.equal(position(beats, { ...paused, elapsed: 0, since: 50000 }, 50000).elapsed, 0);
});
test('automatic mode advances on exact boundaries and stops at 06:10', () => {
  const timeline = { ...initial, since: 1000, auto: true };
  for (const b of beats) assert.equal(position(beats, timeline, 1000 + b.start * 1000).beat.id, b.id);
  const end = position(beats, timeline, 371000);
  assert.equal(end.beat.id, '12.2');
  assert.equal(end.ended, true);
});

const shortScript = readFileSync(new URL('../docs/episodes/01-harga-promo.md', import.meta.url), 'utf8');
test('the short uses the pilot visuals in its own sequence with time for the response', () => {
  const short = parseEpisode(shortScript, beats);
  assert.deepEqual(
    short.map((b) => b.shot),
    ['01.1', '01.2', '02.3', '10.1', '10.2', '10.3'],
  );
  const timeline = { ...initial, since: 0, auto: true };
  assert.equal(position(short, timeline, 23000).beat.shot, '10.2');
  assert.equal(position(short, timeline, 34999).beat.shot, '10.2');
  assert.equal(position(short, timeline, 35000).beat.shot, '10.3');
  assert.equal(position(short, timeline, 41000).ended, true);
  assert.throws(() => parseEpisode(shortScript.replace('[10.2]', '[15.7]'), beats));
});

test('Recording Mode waits for Space even after the animation ends, then holds the next beat at zero', () => {
  const ready = recordingTimeline({ ...initial, auto: true, since: 123, elapsed: 3 }, { beat: 0 }, 400);
  assert.deepEqual(ready, initial);
  const live = recordingTimeline(ready, 'play', 1000);
  const end = position(beats, live, 60000);
  assert.equal(end.index, 0);
  assert.equal(end.ended, true);
  const next = recordingTimeline(live, { beat: 1 }, 61000);
  assert.deepEqual(next, { ...initial, index: 1 });
  assert.equal(position(beats, next, 180000).elapsed, 0);
  assert.equal(position(beats, recordingTimeline(next, 'play', 180000), 181000).elapsed, 1);
});

test('Recording Mode confirms OBS state, never toggles blindly or opens a second file', async () => {
  const commands: string[] = [];
  let active = false;
  let paused = false;
  const obs = {
    async call(command: string) {
      if (command === 'GetRecordStatus') return { outputActive: active, outputPaused: paused };
      commands.push(command);
      if (command === 'StartRecord') active = true;
      if (command === 'StopRecord') active = false;
      paused = false;
    },
  } as Parameters<typeof stepRecording>[0];
  assert.deepEqual(await stepRecording(obs, 'idle'), { status: 'live', changed: true });
  assert.deepEqual(await stepRecording(obs, 'live'), { status: 'idle', changed: true });
  assert.deepEqual(await stepRecording(obs, 'idle'), { status: 'live', changed: true });
  paused = true; // An external OBS hotkey may still pause the current take.
  assert.deepEqual(await stepRecording(obs, 'paused'), { status: 'live', changed: true });
  active = false;
  assert.deepEqual(await stepRecording(obs, 'live'), { status: 'idle', changed: false });
  assert.deepEqual(commands, ['StartRecord', 'StopRecord', 'StartRecord', 'ResumeRecord']);
});

test('jump from scene 06 to 01 and replay without starting playback', () => {
  const sceneSix = beats.findIndex(beat => beat.id === '06.1');
  assert.ok(sceneSix > 0);
  const current = { ...initial, index: sceneSix, elapsed: 5, portrait: true, rate: 0.85 };
  const replay = recordingTimeline(current, { beat: sceneSix }, 1000);
  assert.deepEqual(replay, { ...current, elapsed: 0 });
  const first = recordingTimeline(replay, { beat: 0 }, 2000);
  assert.deepEqual(first, { ...current, index: 0, elapsed: 0 });
  assert.equal(position(beats, first, 90000).beat.id, '01.1');
});

test('a retake of 01.3 stays paused on that beat until Space', () => {
  const script = readFileSync(new URL('../docs/episodes/' + orientation.full.file, import.meta.url), 'utf8');
  const full = parseEpisode(script, undefined, orientation.full);
  const index = full.findIndex(b => b.id === '01.3');
  const ready = recordingTimeline({ ...initial, index, elapsed: 9, since: 123 }, { beat: index }, 500);
  assert.equal(position(full, ready, 50000).beat.id, '01.3');
  assert.equal(position(full, ready, 50000).elapsed, 0);
  assert.equal(position(full, ready, 50000).running, false);
  assert.equal(position(full, recordingTimeline(ready, 'play', 50000), 51000).elapsed, 1);
});

test('export changes only the approved beat and follows script order across scenes', () => {
  const takes = [
    { beat: '01.3', id: 'c', file: 'third' },
    { beat: '01.2', id: 'b', file: 'second' },
    { beat: '01.1', id: 'a', file: 'first' },
    { beat: '01.3', id: 'd', file: 'retake' },
    { beat: '02.1', id: 'e', file: 'fourth' },
  ];
  const approved = { '01.1': 'a', '01.2': 'b', '01.3': 'c', '02.1': 'e' };
  const ids = ['01.1', '01.2', '01.3', '02.1'];
  const library = { takes, approved };
  assert.deepEqual(approvedFiles(library, ids), ['first', 'second', 'third', 'fourth']);
  approved['01.3'] = 'd';
  assert.deepEqual(approvedFiles(library, ids), ['first', 'second', 'retake', 'fourth']);
  assert.throws(() => approvedFiles(library, ['01.1', '01.3', '01.2']));
  assert.throws(() => approvedFiles(library, ['01']));
  assert.throws(() => approvedFiles(library, [...ids, '02.2']), /Beat 02.2/);
  approved['01.3'] = 'a';
  assert.throws(() => approvedFiles(library, ids), /Beat 01.3/);
});

test('temporary review uses approved or latest takes through 03.1 without approving them', () => {
  const ids = ['01.1', '01.2', '01.3', '02.1', '03.1'];
  const library = {
    takes: [
      ...ids.map(beat => ({ beat, id: beat, file: beat + '.mp4' })),
      { beat: '01.2', id: 'new', file: 'latest.mp4' },
      { beat: '01.3', id: 'other', file: 'unused.mp4' },
    ],
    approved: { '01.3': '01.3', '02.1': '02.1' },
    exported: 'prior-final.mp4',
  };
  const original = structuredClone(library);
  assert.deepEqual(reviewFiles(library, ids), ['01.1.mp4', 'latest.mp4', '01.3.mp4', '02.1.mp4', '03.1.mp4']);
  assert.deepEqual(library, original);
  assert.throws(() => approvedFiles(library, ids), /01.1/);
  assert.throws(() => reviewFiles(library, [...ids, '04.1']), /04.1/);
  assert.throws(() => reviewFiles(library, []));
  assert.throws(() => reviewFiles(library, ['01.1', '01.3']));
});

test('Retake saves a live or paused take. Only the next Space starts a new file', async () => {
  for (const initialStatus of ['live', 'paused'] as const) {
    const commands: string[] = [];
    let active = true;
    let paused = initialStatus === 'paused';
    const obs = {
      async call(command: string) {
        if (command === 'GetRecordStatus') return { outputActive: active, outputPaused: paused };
        commands.push(command);
        active = command === 'StartRecord';
        paused = false;
        if (command === 'StopRecord') return { outputPath: '/movies/take-01.mov' };
      },
    } as Parameters<typeof stepRecording>[0];
    const saved = { status: 'idle', changed: true, file: 'take-01.mov' };
    assert.deepEqual(await stepRecording(obs, initialStatus, 'stop'), saved);
    assert.deepEqual(await stepRecording(obs, 'idle', 'stop'), { status: 'idle', changed: false });
    assert.deepEqual(commands, ['StopRecord']);
    await stepRecording(obs, 'idle');
    assert.deepEqual(await stepRecording(obs, 'live', 'stop'), saved);
    assert.deepEqual(commands, ['StopRecord', 'StartRecord', 'StopRecord']);
  }
});

test('a stale or rejected Retake never starts another recording', async () => {
  const obs = {
    async call(command: string) {
      if (command === 'GetRecordStatus') return { outputActive: true, outputPaused: false };
      assert.equal(command, 'StopRecord');
      throw new Error('stop failed');
    },
  } as Parameters<typeof stepRecording>[0];
  assert.deepEqual(await stepRecording(obs, 'paused', 'stop'), { status: 'live', changed: false });
  await assert.rejects(stepRecording(obs, 'live', 'stop'), /stop failed/);
});
