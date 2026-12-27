import type { Digital } from './digital';

export interface Beat {
  id: string;
  shot: string;
  scene: string;
  title: string;
  start: number;
  seconds: number;
  presentation: 'Instructor' | 'Hybrid' | 'Visual';
  cue: string;
  speech: string;
}

// First mention on the shot clock, shared by the pop animation and its sound.
export const bubbleDuration = 3.4;
export interface Term {
  name: string;
  meaning: string;
  shot: string;
  at: number;
  wideY?: number;
  tallY?: number;
}

export type Sound = Digital | 'tap' | 'send' | 'server' | 'read' | 'reply' | 'received' | 'pop' | 'pressure';
export type SoundCue = [at: number, sound: Sound, duration?: number];
export interface Cut {
  title: string;
  file: string;
  count: number;
  seconds: number;
  marks?: Record<string, [string, number][]>;
  pauses?: Record<string, number>;
}
export interface Program {
  full: Cut;
  short: Cut;
  // Short and full cuts share the same stage directions by shot.
  directions?: Record<string, string>;
  // Optional manual OBS cues. Never switch scenes from the playback clock.
  cameraCuts?: boolean;
  inserts?: Record<string, { source: string; command?: string; demo?: string }>;
  terms: readonly Term[];
  sounds: Record<string, SoundCue[]>;
  shortSounds?: Record<string, SoundCue[]>;
}

// Parse the shooting script at build time so the presenter always reads the reviewed draft.
export function parseEpisode(script: string, pilot?: Beat[], cut?: Cut) {
  const beats: Beat[] = [];
  let start = 0;
  for (const section of script.split(/^## /m)) {
    const heading = section.match(/^(\d+) · (.+?) · /);
    if (!heading) continue;
    const [, scene, title] = heading;
    let n = 0;
    for (const match of section.matchAll(
      /^\*\*(\d+\.\d+) · (\d+):(\d+) · (\d+) detik\*\*(?: \[(\d+\.\d+)\])?(?: \[(Instructor|Hybrid|Visual)\])? — (.+)\r?\n\r?\n> (.+)$/gm,
    )) {
      const [, id, mm, ss, seconds, shot, presentation, cue, speech] = match;
      if (id !== scene + '.' + ++n || Number(mm) * 60 + Number(ss) !== start || !Number(seconds))
        throw new Error('Periksa urutan dan waktu beat ' + id);
      const source = pilot?.find((b) => b.id === shot);
      if (pilot ? !source : shot) throw new Error('Periksa referensi visual beat ' + id);
      if (source && presentation && presentation !== source.presentation)
        throw new Error('Mode OBS berbeda dari visual asal di beat ' + id);
      beats.push({
        id,
        shot: shot ?? id,
        scene: scene!,
        title: title!,
        start,
        seconds: Number(seconds),
        presentation: source?.presentation ?? (presentation === 'Instructor' || presentation === 'Hybrid' ? presentation : 'Visual'),
        cue: cue!,
        speech: speech!,
      });
      start += Number(seconds);
    }
    if (!n) throw new Error('Scene kosong ' + scene);
  }
  if (!beats.length || beats.length !== script.match(/^\*\*\d+\.\d+ · /gm)?.length ||
      (cut && (beats.length !== cut.count || start !== cut.seconds)))
    throw new Error('Periksa jumlah beat dan durasi ' + (cut?.file ?? 'naskah'));
  return beats;
}

export interface Timeline {
  index: number;
  elapsed: number;
  since: number | null;
  auto: boolean;
  rate: number;
  portrait: boolean;
}
export const initial: Timeline = { index: 0, elapsed: 0, since: null, auto: false, rate: 1, portrait: false };

export function elapsedAt(timeline: Timeline, now: number) {
  const { since, elapsed, rate } = timeline;
  return since === null ? elapsed : elapsed + Math.max(0, now - since) * rate / 1000;
}

// Both windows use the same wall clock. A late frame or a background tab won't slow the recording.
export function position(beats: Beat[], timeline: Timeline, now: number) {
  const { since, auto } = timeline;
  let { index } = timeline;
  let elapsed = elapsedAt(timeline, now);
  while (auto && index < beats.length - 1 && elapsed >= beats[index]!.seconds) {
    elapsed -= beats[index]!.seconds;
    index++;
  }
  const beat = beats[index]!;
  const ended = elapsed >= beat.seconds;
  return { index, beat, elapsed: Math.min(beat.seconds, elapsed), ended, running: since !== null && !ended };
}
