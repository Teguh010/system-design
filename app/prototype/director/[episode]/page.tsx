import { episodeIds, episodeName, type EpisodeId } from '../catalog';
import { loadEpisode } from '../load';

type Props = { params: Promise<{ episode: EpisodeId }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return episodeIds.map((episode) => ({ episode }));
}

export async function generateMetadata({ params }: Props) {
  return { title: 'Director · ' + episodeName((await params).episode) + ' · Scale Lab' };
}

export default async function EpisodePage({ params }: Props) {
  return loadEpisode((await params).episode);
}
