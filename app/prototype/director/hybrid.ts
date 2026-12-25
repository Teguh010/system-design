import type { Beat } from './episode';

// Stage units. At 1920 × 1080 the OBS camera is 384 × 216 at (1512, 840).
export const camera = { x: 1008, y: 560, width: 256, height: 144 } as const;

// The script tag still selects the teaching content (title, board or simulation).
// Only vertical compositions use it to switch the OBS layout.
export function presentationFor(beat: Beat, portrait: boolean) {
  return portrait ? beat.presentation : 'Hybrid';
}
