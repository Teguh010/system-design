import { readFileSync } from 'node:fs';
import { catalog, type EpisodeId } from './catalog';
import { parseEpisode, bubbleDuration, type Program } from './episode';
import { Director } from './Director';
import './director.css';

export function loadEpisode(id: EpisodeId) {
  const program: Program = catalog[id];
  const read = (file: string) => readFileSync('docs/episodes/' + file, 'utf8');
  const full = parseEpisode(read(program.full.file), undefined, program.full);
  const short = program.short ? parseEpisode(read(program.short.file), full, program.short) : [];
  for (const term of program.terms) {
    const beat = full.find((item) => item.id === term.shot);
    if (!beat || term.at < 0 || term.at + bubbleDuration > beat.seconds)
      throw new Error('Periksa waktu bubble ' + term.name + ' di episode ' + id);
  }
  return <Director id={id} full={full} short={short} />;
}
