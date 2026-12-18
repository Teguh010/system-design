import { search } from './search';
import { retry } from './retry';
import { stock } from './stock';
import { cart } from './cart';
import { intro } from './intro';
import { click } from './click';
import { capacity } from './capacity';
import { balancer } from './balancer';
import type { Program } from './episode';

export const catalog = { '00': intro, '01': click, '02': capacity, '03': balancer, '04': cart, '05': stock, '06': retry, '07': search } satisfies Record<string, Program>;
export type EpisodeId = keyof typeof catalog;
export const episodeIds = Object.keys(catalog) as EpisodeId[];
export const episodeURL = (id: EpisodeId) => `/prototype/director/${id}/`;
