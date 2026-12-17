export interface Beat {
  id: string;
  shot: string;
  scene: string;
  title: string;
  start: number;
  seconds: number;
  cue: string;
  speech: string;
}

// First mention on the shot clock, shared by the pop animation and its sound.
export const bubbleDuration = 3.4;
export const terms = [
  { name: 'Browser', meaning: 'Aplikasi untuk membuka web', shot: '04.1', at: 3 },
  { name: 'Client', meaning: 'Pihak yang meminta', shot: '04.3', at: 5 },
  { name: 'Server', meaning: 'Yang melayani permintaan', shot: '05.1', at: 6 },
  { name: 'Request', meaning: 'Pesan permintaan', shot: '06.3', at: 3 },
  { name: 'Database', meaning: 'Tempat menyimpan data', shot: '07.1', at: 6 },
  { name: 'Response', meaning: 'Pesan balasan', shot: '08.3', at: 3 },
] as const;

// Parse the shooting script at build time so the presenter always reads the reviewed draft.
export function parseEpisode(script: string, pilot?: Beat[]) {
  const beats: Beat[] = [];
  let start = 0;
  for (const section of script.split(/^## /m)) {
    const heading = section.match(/^(\d+) · (.+?) · /);
    if (!heading) continue;
    const [, scene, title] = heading;
    let n = 0;
    for (const match of section.matchAll(
      /^\*\*(\d+\.\d+) · (\d+):(\d+) · (\d+) detik\*\*(?: \[(\d+\.\d+)\])? — (.+)\r?\n\r?\n> (.+)$/gm,
    )) {
      const [, id, mm, ss, seconds, shot, cue, speech] = match;
      if (id !== scene + '.' + ++n || Number(mm) * 60 + Number(ss) !== start || !Number(seconds))
        throw new Error('Periksa urutan dan waktu beat ' + id);
      if (pilot ? !pilot.some((b) => b.id === shot) : shot) throw new Error('Periksa referensi visual beat ' + id);
      beats.push({
        id,
        shot: shot ?? id,
        scene: scene!,
        title: title!,
        start,
        seconds: Number(seconds),
        cue: cue!,
        speech: speech!,
      });
      start += Number(seconds);
    }
    if (!n) throw new Error('Scene kosong ' + scene);
  }
  if (pilot ? beats.length !== 6 || start !== 41 : beats.length !== 37 || start !== 370)
    throw new Error('Periksa storyboard Episode 01 dan naskah sumber.');
  return beats;
}

export interface Timeline {
  index: number;
  elapsed: number;
  since: number | null;
  auto: boolean;
  rate: number;
  // Keep the entry timing stable if auto mode changes mid-shot.
  instantShot: string | null;
  portrait: boolean;
}
export const initial: Timeline = { index: 0, elapsed: 0, since: null, auto: false, rate: 1, instantShot: null, portrait: false };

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
