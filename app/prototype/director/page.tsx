import { readFileSync } from 'node:fs';
import { parseEpisode } from './episode';
import { Director } from './Director';
import './director.css';

export const metadata = { icons: { icon: '/favicon.svg' }, title: 'Director · Episode 01 · Scale Lab' };

export default function EpisodePage() {
  const script = readFileSync('docs/episodes/01-kamu-klik-website.md', 'utf8');
  const full = parseEpisode(script);
  const short = parseEpisode(readFileSync('docs/episodes/01-harga-promo.md', 'utf8'), full);
  return <Director full={full} short={short} />;
}
