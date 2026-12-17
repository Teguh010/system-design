import { timing } from './narration';
import { useCallback, useEffect, useRef, useState } from 'react';
import { elapsedAt, bubbleDuration, terms, type Timeline } from './episode';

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
const cues: Record<string, [number, Tone[]][]> = {
  '01.1': [[1.2, tap]],
  '01.2': [[1.2, tap]],
  '02.2': [[timing.menuTap, tap], [timing.menuOpen, received]],
  '04.2': [[1, tap]],
  '05.1': [[1.5, server]],
  '06.1': [[timing.send, send]],
  '06.3': [[2, server]],
  '07.2': [[timing.lookup, send], [timing.lookup + 2, read]],
  '07.3': [[timing.result, reply], [timing.result + 2, server]],
  '08.2': [[0, reply]],
  '08.3': [[2, received]],
  '09.2': [[timing.price, received]],
  '10.2': [[0, send], [3, server], [6, read], [6.22, reply], [9, server], [9.1, reply], [11.5, received]],
  '11.1': [[0.2, pop], [5, send], [8, server], [11.5, read]],
  '11.2': [[0, reply], [3, reply], [6, received]],
  '12.1': [[3, send], [timing.pause, pressure]],
};


function play(ctx: AudioContext, tones: Tone[], at: number) {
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
    source.connect(amp).connect(ctx.destination);
    source.start(start);
    source.stop(start + duration);
    return source;
  });
}

export function useSoundtrack(shot: string, timeline: Timeline, offset: number, running: boolean, short: boolean) {
  const audio = useRef<AudioContext | null>(null);
  const [soundOn, setSoundOn] = useState(true);

  // Only the presenter receives the user gesture. Keep the OBS mirror silent.
  const prepareSound = useCallback(() => {
    try {
      const ctx = (audio.current ??= new AudioContext());
      if (ctx.state !== 'running') {
        void ctx.resume().catch(() => {
          if (audio.current === ctx) setSoundOn(false);
        });
      }
      return ctx;
    } catch {
      setSoundOn(false);
      return null;
    }
  }, []);

  const toggleSound = useCallback(() => {
    if (soundOn) {
      void audio.current?.close();
      audio.current = null;
      setSoundOn(false);
    } else {
      const ctx = prepareSound();
      if (!ctx) return;
      play(ctx, tap, ctx.currentTime);
      setSoundOn(true);
    }
  }, [soundOn, prepareSound]);

  useEffect(() => () => { void audio.current?.close(); }, []);
  useEffect(() => {
    const ctx = audio.current;
    if (!soundOn || !running || !ctx || timeline.since === null) return;
    // Schedule once per shot, independent of the presenter's UI refresh rate.
    const elapsed = elapsedAt(timeline, Date.now()) - offset;
    const now = ctx.currentTime;
    const events = [...(cues[shot] ?? [])];
    if (shot === '10.1') events.push([short ? timing.reloadShort : timing.reload, tap]);
    const term = terms.find((item) => item.shot === shot);
    if (term) {
      const at = term.at;
      events.push([at, coin], [at + bubbleDuration, tap]);
    }
    const sources = events.flatMap(([at, tones]) =>
      at < elapsed - 0.1 ? [] : play(ctx, tones, now + Math.max(0, at - elapsed) / timeline.rate),
    );
    return () => {
      if (ctx.state !== 'closed') sources.forEach((source) => source.stop());
    };
  }, [shot, timeline, offset, running, soundOn, short]);

  return { soundOn, toggleSound, prepareSound };
}
