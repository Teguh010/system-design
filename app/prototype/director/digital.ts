// Short, deterministic foley. Reuse a mono clip for repeated cues instead of
// creating a filter and an oscillator per keystroke or display tick.
export type Digital = 'typing' | 'asset' | 'meter' | 'packet' | 'hit' | 'pair' | 'write' | 'slot';
const lengths: Record<Digital, number> = {
  typing: 0.36, asset: 0.55, meter: 1, packet: 0.17, hit: 0.22, pair: 0.26, write: 0.32, slot: 0.09,
};
const clips = new WeakMap<AudioContext, Map<string, AudioBuffer>>();

export function digitalClip(ctx: AudioContext, sound: Digital, variant: number) {
  const cache = clips.get(ctx) ?? new Map<string, AudioBuffer>();
  clips.set(ctx, cache);
  const key = sound + variant;
  const existing = cache.get(key);
  if (existing) return existing;

  const rate = ctx.sampleRate;
  const clip = ctx.createBuffer(1, Math.ceil(rate * lengths[sound]), rate);
  const samples = clip.getChannelData(0);
  let seed = 193 + variant * 29;
  function random() {
    seed = Math.imul(seed, 1664525) + 1013904223;
    return (seed >>> 0) / 2147483648 - 1;
  }

  function layer(at: number, length: number, from: number, to: number, level: number,
    texture: 'ping' | 'air' | 'swell' = 'ping') {
    const first = Math.round(at * rate);
    const count = Math.min(Math.round(length * rate), samples.length - first);
    let phase = 0, low = 0, band = 0;
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const hz = from + (to - from) * t * (2 - t);
      const attack = Math.min(1, i / (rate * 0.0015));
      const envelope = texture === 'ping' ? attack * (1 - t) ** 5 : Math.sin(Math.PI * t);
      phase += 2 * Math.PI * hz / rate;
      let value = Math.sin(phase);
      if (texture === 'air') {
        // A moving band of noise gives the mechanical clicks and scans a softer edge.
        const f = Math.min(0.82, 2 * Math.sin(Math.PI * hz / rate));
        low += f * band;
        band += f * (random() - low - 0.85 * band);
        value = band;
      }
      samples[first + i] = samples[first + i]! + value * level * envelope;
    }
  }

  function strike(at: number, pitch: number, gain: number) {
    layer(at, 0.19, pitch * 2, pitch, 0.055 * gain);
    layer(at, 0.074, pitch * 4.7, pitch * 3, 0.024 * gain);
    layer(at, 0.028, 2100, 670, 0.028 * gain, 'air');
  }

  switch (sound) {
    case 'typing':
      for (const time of [0, 0.055, 0.1, 0.19, 0.252]) {
        const at = time + 0.009 * random();
        const pitch = 1050 + 280 * random();
        layer(Math.max(0, at), 0.021, 3100, 1400, 0.025, 'air');
        layer(Math.max(0, at), 0.052, pitch, pitch * 0.63, 0.023);
      }
      break;
    case 'asset':
      layer(0, 0.38, 360, 2800, 0.018, 'air');
      layer(0.02, 0.29, 180, 480, 0.014, 'swell');
      layer(0.23, 0.25, 740, 740, 0.021);
      layer(0.27, 0.24, 1110, 1110, 0.012);
      break;
    case 'meter':
      layer(0, 0.98, 430, 2050, 0.012, 'air');
      layer(0, 0.95, 245, 550 + variant * 65, 0.009, 'swell');
      for (let i = 0; i < 10; i++) {
        // Tick spacing widens as the animated bar eases to a stop.
        const u = i / 10;
        layer(0.02 + u * (0.4 + 0.6 * u), 0.046, 530 + 78 * i, 510 + 78 * i, 0.02);
      }
      layer(0.92, 0.08, 1320, 1300, 0.018);
      break;
    case 'packet':
      layer(0, 0.16, 430, 1500, 0.018, 'air');
      layer(0, 0.13, 440, 890, 0.017, 'swell');
      break;
    case 'hit':
      strike(0, 145 + variant * 9, 1);
      break;
    case 'pair':
      strike(0, 145, 0.8);
      strike(0.042, 199, 0.75);
      break;
    case 'write':
      strike(0, 185, 0.65);
      for (const [i, pitch] of [523, 784, 1046].entries()) layer(0.04 + i * 0.057, 0.16, pitch, pitch, 0.028);
      break;
    case 'slot':
      layer(0, 0.08, 620 + variant * 120, 350, 0.032);
      layer(0, 0.024, 1900, 730, 0.016, 'air');
  }
  cache.set(key, clip);
  return clip;
}
