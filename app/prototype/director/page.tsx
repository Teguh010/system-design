import { loadEpisode } from './load';

export const metadata = { icons: { icon: '/favicon.svg' }, title: 'Director · Episode 01 · Scale Lab' };

export default function EpisodePage() {
  return loadEpisode('01');
}
