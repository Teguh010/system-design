import type { EntityKind, PacketKind, SoundEvent } from '../types.ts';

/**
 * Small Web Audio kit: every packet event gets a distinct blip.
 * No external files — every sound is synthesised from oscillators.
 *
 * Design:
 *  - spawn: a soft, short tap (departure).
 *  - arrive: a brighter tone whose pitch depends on the entity that was hit:
 *      server = mid, database = low, cache = high, others = neutral.
 *      Slow packets land with a deeper, longer note.
 *  - return: a rising response chirp.
 *  - fail: a low, noisy buzz.
 *
 * Rate-limited per role+kind+entityKind so a multi-hop request can blip once per
 * machine (server, then DB) without the second landing being swallowed.
 */

/** Hard ceiling of sounds per rolling second, across all roles. */
const MAX_PER_SEC = 18;

/** Master gain — kept low so a voice-over stays audible on top. */
const MASTER = 0.12;

/** Minimum gap between two sounds of the same role+kind, in ms. */
const GAP: Partial<Record<string, number>> = {
  'spawn:req': 50,
  'spawn:res': 50,
  'spawn:slow': 220,
  'spawn:write': 70,
  'spawn:fail': 320,
  'spawn:poison': 420,
  'spawn:ping': 35,
  'arrive:req': 50,
  'arrive:res': 50,
  'arrive:slow': 260,
  'arrive:write': 70,
  'arrive:fail': 320,
  'arrive:poison': 420,
  'arrive:ping': 40,
  'return:req': 60,
  'return:res': 60,
  'return:slow': 300,
  'return:write': 90,
  'return:ping': 50,
  'fail:req': 280,
  'fail:res': 280,
  'fail:slow': 360,
  'fail:write': 200,
  'fail:fail': 400,
  'fail:poison': 500,
  'fail:ping': 200,
};

/** Volume of each role, relative to the master gain. */
const ROLE_VOL: Record<SoundEvent['role'], number> = {
  spawn: 0.35,
  arrive: 1,
  return: 0.9,
  fail: 1.4,
};

/** Base pitch per packet kind, in Hz. */
const KIND_HZ: Record<PacketKind, number> = {
  req: 660,
  res: 880,
  slow: 260,
  write: 420,
  fail: 220,
  poison: 180,
  ping: 1200,
};

/** Pitch multiplier per entity kind, so a DB landing reads lower than a cache hit. */
const ENTITY_PITCH: Partial<Record<EntityKind, number>> = {
  server: 1,
  service: 1.05,
  db: 0.62,
  cache: 1.5,
  lb: 1.12,
  queue: 0.8,
  worker: 0.92,
  user: 1.35,
  client: 1.35,
  cdn: 1.25,
  tree: 1,
  stack: 0.95,
  card: 1,
};

export class Sfx {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private enabled = false;
  private last = new Map<string, number>();
  private windowStart = 0;
  private count = 0;

  get isEnabled() {
    return this.enabled;
  }

  enable() {
    this.enabled = true;
    this.ensure();
  }

  disable() {
    this.enabled = false;
  }

  close() {
    this.enabled = false;
    void this.ctx?.close().catch(() => {});
    this.ctx = null;
    this.master = null;
  }

  private rateKey(event: SoundEvent) {
    const node = event.entityKind ?? event.entity ?? '·';
    return `${event.role}:${event.kind}:${node}`;
  }

  play(event: SoundEvent) {
    if (!this.enabled) return;
    const now = performance.now();
    const broad = `${event.role}:${event.kind}`;
    const key = this.rateKey(event);
    const gap = GAP[broad] ?? 80;
    if (now - (this.last.get(key) ?? 0) < gap) return;
    if (now - this.windowStart > 1000) {
      this.windowStart = now;
      this.count = 0;
    }
    if (++this.count > MAX_PER_SEC) return;
    this.last.set(key, now);
    const ctx = this.ensure();
    if (!ctx || !this.master) return;

    const roleVol = ROLE_VOL[event.role] ?? 0.6;
    const base = KIND_HZ[event.kind] ?? 660;
    const node = event.entityKind ? (ENTITY_PITCH[event.entityKind] ?? 1) : 1;

    switch (event.role) {
      case 'spawn':
        // A soft tap pitched to the machine the packet leaves from.
        this.blip(ctx, base * node * 0.8, base * node * 0.8, 0.05, 'sine', 0.28 * roleVol);
        break;
      case 'arrive': {
        const hz = base * node;
        if (event.kind === 'slow') {
          this.blip(ctx, hz, hz * 0.85, 0.28, 'triangle', 0.5 * roleVol);
        } else if (event.kind === 'fail') {
          this.noise(ctx, 0.18, 0.4 * roleVol);
        } else if (event.kind === 'ping') {
          // Control traffic: a quick double-tick, like sonar.
          this.blip(ctx, hz, hz, 0.035, 'sine', 0.3 * roleVol);
          this.blipAt(ctx, hz * 1.25, hz * 1.25, 0.035, 'sine', 0.22 * roleVol, 0.055);
        } else {
          this.blip(ctx, hz, hz * 1.02, 0.07, 'sine', 0.4 * roleVol);
        }
        break;
      }
      case 'return':
        this.blip(ctx, base * 0.9, base * 1.3, 0.09, 'sine', 0.4 * roleVol);
        break;
      case 'fail':
        this.noise(ctx, 0.35, 0.55 * roleVol);
        this.blip(ctx, 180, 80, 0.32, 'sawtooth', 0.35 * roleVol);
        break;
    }
  }

  private ensure(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      this.ctx = new Ctor();
      this.master = this.ctx.createGain();
      this.master.gain.value = MASTER;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    return this.ctx;
  }

  private blip(ctx: AudioContext, from: number, to: number, dur: number, type: OscillatorType, peak: number) {
    this.blipAt(ctx, from, to, dur, type, peak, 0);
  }

  /** Like `blip`, but starting `delay` seconds from now, so one event can play a small melody. */
  private blipAt(ctx: AudioContext, from: number, to: number, dur: number, type: OscillatorType, peak: number, delay: number) {
    if (!this.master) return;
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, t);
    if (to !== from) osc.frequency.exponentialRampToValueAtTime(Math.max(1, to), t + dur);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(peak, t + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  /** A short burst of filtered noise, used for failures and poison traffic. */
  private noise(ctx: AudioContext, dur: number, peak: number) {
    if (!this.master) return;
    const t = ctx.currentTime;
    const frames = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, frames, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < frames; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / frames);
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 900;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(peak, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    src.start(t);
    src.stop(t + dur + 0.02);
  }
}
