import { digitalClip, type Digital } from './digital';
import { useCallback, useEffect, useRef, useState } from 'react';
import { elapsedAt, bubbleDuration, type Program, type Sound, type Term, type Timeline } from './episode';

type Tone = [delay: number, fromHz: number, toHz: number, duration: number, peak: number, wave?: OscillatorType];

// Short envelopes leave room for narration. Opposite sweeps mark travel direction.
const tap: Tone[] = [[0, 1250, 420, 0.055, 0.05, 'triangle']];
const send: Tone[] = [[0, 294, 740, 0.24, 0.037], [0.045, 440, 1100, 0.21, 0.012]];
const server: Tone[] = [[0, 340, 147, 0.15, 0.07, 'triangle'], [0, 880, 440, 0.04, 0.022]];
const read: Tone[] = [[0, 392, 392, 0.09, 0.043, 'triangle'], [0.105, 587, 587, 0.12, 0.038, 'triangle']];
const reply: Tone[] = [[0, 880, 392, 0.25, 0.034], [0.04, 1320, 587, 0.2, 0.011]];
const received: Tone[] = [[0, 587, 587, 0.26, 0.037], [0.09, 880, 880, 0.39, 0.027]];
const pop: Tone[] = [[0, 320, 960, 0.12, 0.052], [0.055, 740, 1175, 0.16, 0.019]];
// One metallic strike. Closely spaced partials shimmer as the higher ones fade.
const coin: Tone[] = [
  // "ck" - klik metalik pendek di awal
  [0,  2400, 1800, 0.012, 0.015, 'triangle'],

  // "cring" - nada pertama (B5 ≈ 988 Hz), pendek
  [0,  988,  988,  0.09,  0.12, 'square'],
  [0,  1976, 1976, 0.09,  0.03, 'sine'],  // oktaf atas (kilau)

  // "nggg" - nada kedua (E6 ≈ 1319 Hz), lebih panjang & meluruh
  [0.085, 1319, 1319, 0.55,  0.12, 'square'],
  [0.085, 2638, 2638, 0.45,  0.04, 'sine'],  // oktaf atas
  [0.085, 3951, 3951, 0.25,  0.015, 'sine'],  // harmonik shimmer
];
const pressure: Tone[] = [[0, 294, 147, 0.34, 0.046, 'triangle'], [0.4, 220, 110, 0.45, 0.04, 'triangle']];

// Seconds on the SVG shot clock, shared by both cuts.
const effects = { tap, send, server, read, reply, received, pop, pressure };

function play(ctx: AudioContext, output: GainNode, tones: Tone[], at: number) {
  return tones.map(([delay, from, to, duration, peak, wave]) => {
    const source = ctx.createOscillator();
    const amp = ctx.createGain();
    const start = at + delay;
    source.type = wave ?? 'sine';
    source.frequency.setValueAtTime(from, start);
    source.frequency.exponentialRampToValueAtTime(to, start + duration);
    amp.gain.setValueAtTime(0, start);
    amp.gain.linearRampToValueAtTime(peak, start + (tones === coin ? 0.002 : duration * 0.12));
    amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    source.connect(amp).connect(output);
    source.start(start);
    source.stop(start + duration);
    return source;
  });
}

export function useSoundtrack(
  program: Program, terms: readonly Term[], shot: string, timeline: Timeline,
  offset: number, running: boolean, short: boolean, enabled: boolean, volume: number,
) {
  const audio = useRef<AudioContext | null>(null);
  const master = useRef<GainNode | null>(null);
  const [ready, setReady] = useState(false);

  const prepareSound = useCallback(() => {
    try {
      const ctx = (audio.current ??= new AudioContext());
      if (!master.current) {
        master.current = ctx.createGain();
        master.current.connect(ctx.destination);
      }
      const sync = () => {
        if (audio.current === ctx) setReady(ctx.state === 'running');
      };
      ctx.onstatechange = sync;
      sync();
      if (ctx.state !== 'running') void ctx.resume().then(sync, sync);
      return ctx;
    } catch {
      setReady(false);
      return null;
    }
  }, []);

  // OBS can start Web Audio without a presenter click. If the embedded browser
  // suspends it, a click via Interact unlocks it and reschedules from the clock.
  useEffect(() => {
    if (!enabled) return;
    const unlock = () => { prepareSound(); };
    if (location.hash.startsWith('#source=')) unlock();
    window.addEventListener('pointerdown', unlock);
    return () => {
      window.removeEventListener('pointerdown', unlock);
      const ctx = audio.current;
      audio.current = null;
      master.current = null;
      if (ctx) {
        ctx.onstatechange = null;
        void ctx.close();
      }
      setReady(false);
    };
  }, [enabled, prepareSound]);

  // Change gain without restarting scheduled sounds.
  useEffect(() => {
    const ctx = audio.current;
    if (ctx && master.current && ready) {
      master.current.gain.setTargetAtTime(volume / 100, ctx.currentTime, 0.012);
    }
  }, [volume, ready]);

  useEffect(() => {
    const ctx = audio.current;
    const output = master.current;
    if (!enabled || !ready || !running || !ctx || !output || timeline.since === null) return;
    // Schedule once per shot, independent of the presenter's UI refresh rate.
    const elapsed = elapsedAt(timeline, Date.now()) - offset;
    const now = ctx.currentTime;
    const cues = (short && program.shortSounds?.[shot]) || program.sounds[shot] || [];
    const events: [number, Sound | 'coin', number?][] = [...cues];
    for (const term of terms) events.push([term.at, 'coin'], [term.at + bubbleDuration, 'tap']);
    const sources: AudioScheduledSourceNode[] = [];
    for (const [at, sound, duration] of events) {
      const late = elapsed - at;
      const start = now + Math.max(0, -late) / timeline.rate;
      if (sound === 'coin' || sound in effects) {
        if (late <= 0.1) sources.push(...play(ctx, output, sound === 'coin' ? coin : effects[sound as keyof typeof effects], start));
        continue;
      }
      // Resume the moving part of an effect on seek, without replaying past hits.
      if (late >= (duration ?? 0.1)) continue;
      const source = ctx.createBufferSource();
      const variant = Math.round(at * 17 + Number(shot.split('.')[1])) % 4;
      source.buffer = digitalClip(ctx, sound as Digital, variant);
      source.connect(output);
      if (duration) source.playbackRate.value = timeline.rate / duration;
      source.start(start, duration ? Math.max(0, late) / duration : 0);
      sources.push(source);
    }
    return () => {
      if (ctx.state !== 'closed') sources.forEach((source) => source.stop());
    };
  }, [program, terms, shot, timeline, offset, running, enabled, ready, short]);

  return prepareSound;
}
