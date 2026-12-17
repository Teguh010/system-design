import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { initial, parseEpisode, position } from '../app/prototype/director/episode.ts';

const script = readFileSync(new URL('../docs/episodes/01-kamu-klik-website.md', import.meta.url), 'utf8');
const beats = parseEpisode(script);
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
