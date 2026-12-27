import type { Beat, Cut, Program, Term } from './episode';

export function directionFor(beat: Beat, program: Program) {
  const direction = program.directions?.[beat.shot];
  if (direction) return direction;
  if (beat.presentation === 'Instructor') return 'Tatap kamera';
  const instruction = beat.cue.split(/(?<=[.!?])\s+/).find(line =>
    /^(Tunjuk |Lingkari |Ikuti |Bandingkan |Coret |Tarik garis |Sorot )/.test(line) && line.length <= 68);
  return instruction ?? (beat.presentation === 'Hybrid' ? 'Arahkan perhatian ke papan' : 'Ikuti animasi di layar');
}

export function phrasesFor(beat: Beat, cut: Cut, terms: readonly Term[]) {
  const text = beat.speech;
  const anchors = cut.marks?.[beat.id] ?? [];
  const cuts = [{ index: 0, at: 0 }];
  const end = beat.seconds - (cut.pauses?.[beat.id] ?? 0);
  for (const [word, at] of anchors) {
    const index = text.indexOf(word);
    if (index > cuts.at(-1)!.index) cuts.push({ index, at });
  }
  for (const term of terms) {
    const index = text.toLowerCase().indexOf(term.name.toLowerCase());
    if (index > 0 && !cuts.some(cut => cut.index === index)) {
      cuts.push({ index, at: term.at });
      cuts.sort((a, b) => a.index - b.index);
    }
  }
  cuts.push({ index: text.length, at: end });
  // Distribute the rest of the spoken sentences between the fixed visual cues.
  return cuts.slice(0, -1).flatMap(({ index, at }, i) => {
    const next = cuts[i + 1]!;
    const part = text.slice(index, next.index);
    let offset = 0;
    return part.split(/(?<=[.!?] )/).map((words) => {
      const start = at + (next.at - at) * offset / part.length;
      offset += words.length;
      return { words, start };
    });
  });
}
