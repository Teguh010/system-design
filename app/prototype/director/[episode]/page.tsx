import { episodeIds, type EpisodeId } from '../catalog';
import { loadEpisode } from '../load';

type Props = { params: Promise<{ episode: EpisodeId }> };

export function generateStaticParams() {
  return episodeIds.filter((id) => id !== '01').map((episode) => ({ episode }));
}

export async function generateMetadata({ params }: Props) {
  return { title: 'Director · Episode ' + (await params).episode + ' · Scale Lab' };
}

export default async function EpisodePage({ params }: Props) {
  return loadEpisode((await params).episode);
}
