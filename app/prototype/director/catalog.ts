import { internet } from './internet';
import { products } from './products';
import { orientation } from './orientation';
import { search } from './search';
import { retry } from './retry';
import { stock } from './stock';
import { cart } from './cart';
import { intro } from './intro';
import { click } from './click';
import { capacity } from './capacity';
import { balancer } from './balancer';
import type { Program } from './episode';

export const catalog = { 'sd-00': orientation, 'sd-01': products, 'sd-02': internet, '00': intro, '01': click, '02': capacity, '03': balancer, '04': cart, '05': stock, '06': retry, '07': search } satisfies Record<string, Program>;
export type EpisodeId = keyof typeof catalog;
export const episodeName = (id: EpisodeId) =>
  id.startsWith('sd-') ? 'System Design · ' + id.slice(3) : id === '00' ? 'Trailer · 00' : 'Episode ' + id;
export const episodeIds = Object.keys(catalog) as EpisodeId[];
export const episodeURL = (id: EpisodeId) => `/prototype/director/${id}/`;
