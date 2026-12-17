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
  if (pilot ? beats.length !== 6 || start !== 41 : beats.length !== 35 || start !== 350)
    throw new Error('Periksa storyboard Episode 01 dan naskah sumber.');
  return beats;
}

export interface Timeline {
  index: number;
  elapsed: number;
  since: number | null;
  auto: boolean;
  portrait: boolean;
}
export const initial: Timeline = { index: 0, elapsed: 0, since: null, auto: false, portrait: false };

// Both windows use the same wall clock. A late frame or a background tab won't slow the recording.
export function position(beats: Beat[], timeline: Timeline, now: number) {
  let { index, elapsed, since, auto } = timeline;
  if (since !== null) elapsed += Math.max(0, now - since) / 1000;
  while (auto && index < beats.length - 1 && elapsed >= beats[index]!.seconds) {
    elapsed -= beats[index]!.seconds;
    index++;
  }
  const beat = beats[index]!;
  const ended = elapsed >= beat.seconds;
  return { index, beat, elapsed: Math.min(beat.seconds, elapsed), ended, running: since !== null && !ended };
}
