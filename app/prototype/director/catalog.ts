import { intro } from './intro';
import { click } from './click';
import { capacity } from './capacity';
import type { Program } from './episode';

export const catalog = { '00': intro, '01': click, '02': capacity } satisfies Record<string, Program>;
export type EpisodeId = keyof typeof catalog;
export const episodeIds = Object.keys(catalog) as EpisodeId[];
export const episodeURL = (id: EpisodeId) => `/prototype/director/${id}/`;
