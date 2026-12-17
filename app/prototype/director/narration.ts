import { terms, type Beat } from './episode';

// Seconds from the start of each beat. The film, sound cues and presenter share these marks.
export const timing = {
  menuTap: 2.5, menuOpen: 4, send: 2.5, lookup: 6, result: 7,
  price: 5, reload: 5, reloadShort: 1.2, question: 5, pause: 8,
};
const marks: Record<string, [string, number][]> = {
  '01.1': [['Di HP Budi', 3]],
  '02.2': [['ketuk', timing.menuTap], ['Langsung', timing.menuOpen]],
  '03.3': [['Kita lihat', 5]],
  '06.1': [['browser ngirim', timing.send], ['Biar', 5]],
  '07.2': [['Setiap warung', 3], ['Server', timing.lookup]],
  '07.3': [['Harga nasi', 3], ['Daftar menu', timing.result]],
  '09.1': [['Nama makanannya', 4], ['harganya', 7], ['Terus', 9]],
  '09.2': [['Dia nurunin', timing.price]],
  '10.1': [['ketuk', timing.reload], ['kira-kira', 7]],
  '10.2': [['Server ambil', 3], ['terus ngirim', 8], ['Coba lihat', 10]],
  '11.1': [['Browser', 1.5], ['browser ngirim', 5], ['Terus', 8.5]],
  '11.2': [['Server ngirim', 3], ['Begitu', 6]],
  '12.1': [['Kira-kira', timing.question]],
};

export function phrasesFor(beat: Beat, short: boolean) {
  const text = beat.speech;
  const term = terms.find((item) => item.shot === beat.shot);
  const anchors: [string, number][] = short
    ? beat.shot === '10.2' ? [['Server nyari', 3], ['Di sana', 6], ['Server ngirim', 9]]
      : beat.shot === '10.1' ? [['ketuk', timing.reloadShort]] : []
    : marks[beat.id] ?? [];
  const cuts = [{ index: 0, at: 0 }];
  const end = beat.shot === '12.1' ? timing.pause : beat.shot === '10.1' ? beat.seconds - 3 : beat.seconds;
  if (term) {
    const index = text.toLowerCase().indexOf(term.name.toLowerCase());
    if (index > 0) cuts.push({ index, at: term.at });
  }
  for (const [word, at] of anchors) {
    const index = text.indexOf(word);
    if (index > cuts.at(-1)!.index) cuts.push({ index, at });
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
