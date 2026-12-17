'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { duration, legMs, orderAt } from './order';
import { Scene } from './Scene';

const presets = [25, 75, 95, 100];

export default function Prototype() {
  const [initial, setInitial] = useState(75);
  const [portrait, setPortrait] = useState(false);
  const [phone, setPhone] = useState(false);
  const [clean, setClean] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const clock = useRef(0);
  const scrubber = useRef<HTMLInputElement>(null);
  const frame = orderAt(initial, time);

  const seek = useCallback((ms: number, run = false) => {
    clock.current = Math.max(0, Math.min(ms, duration));
    if (scrubber.current) scrubber.current.value = String(clock.current);
    setTime(clock.current);
    setPlaying(run && clock.current < duration);
  }, []);
  const toggle = useCallback(() => {
    if (clock.current === duration) seek(0, true);
    else seek(clock.current, !playing);
  }, [seek, playing]);
  const capacity = useCallback(
    (n: number) => {
      setInitial(n);
      seek(0);
    },
    [seek],
  );
  const cycle = useCallback(() => capacity(presets.find((p) => p > initial) ?? 25), [capacity, initial]);

  useEffect(() => {
    if (matchMedia('(max-width: 640px)').matches) {
      setPortrait(true);
      setPhone(true);
    }
  }, []);

  useEffect(() => {
    if (!playing) return;
    let prev = performance.now();
    let id: number;
    function tick(now: number) {
      const elapsed = Math.max(0, Math.min(now - prev, 80));
      prev = now;
      const previousStep = Math.floor(clock.current / legMs);
      clock.current = Math.min(duration, clock.current + elapsed);
      if (scrubber.current) scrubber.current.value = String(clock.current);
      if (Math.floor(clock.current / legMs) !== previousStep) setTime(clock.current);
      if (clock.current === duration) setPlaying(false);
      else id = requestAnimationFrame(tick);
    }
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing]);

  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (!clean && e.target instanceof HTMLInputElement && e.key.startsWith('Arrow')) return;
      if (e.key === ' ' && e.target instanceof HTMLButtonElement) return;
      const index = Math.floor(clock.current / legMs);
      switch (e.key.toLowerCase()) {
        case ' ':
          toggle();
          break;
        case 'arrowright':
          seek((index + 1) * legMs);
          break;
        case 'arrowleft':
          seek((index - 1) * legMs);
          break;
        case 'r':
          seek(0, true);
          break;
        case 'h':
          setClean((c) => !c);
          break;
        case 'escape':
          setClean(false);
          break;
        case 'c':
          cycle();
          break;
        default:
          return;
      }
      e.preventDefault();
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [clean, cycle, seek, toggle]);

  return (
    <main className={'bp' + (portrait ? ' portrait' : '') + (clean ? ' clean' : '')}>
      {!clean && (
        <header>
          <div>
            <small>SCALE LAB &nbsp; / &nbsp; PROTOTIPE 01</small>
            <h1>Simpan satu pesanan</h1>
          </div>
          <div className="bp-tools">
            <Link href="/prototype/director/">Director Mode ↗</Link>
            <div>
              {['Laptop', 'HP'].map((name, i) => (
                <button key={name} aria-pressed={phone === !!i} onClick={() => setPhone(!!i)}>
                  {name}
                </button>
              ))}
            </div>
            <div>
              {['16:9', '9:16'].map((name, i) => (
                <button key={name} aria-pressed={portrait === !!i} onClick={() => setPortrait(!!i)}>
                  {name}
                </button>
              ))}
            </div>
            <button onClick={() => setClean(true)}>⛶ Mode rekam</button>
          </div>
        </header>
      )}
      <section className="bp-work">
        <div className="bp-canvas" onDoubleClick={() => setClean(false)}>
          <Scene
            clock={clock}
            initial={initial}
            time={time}
            portrait={portrait}
            phone={phone}
            playing={playing}
            onPlay={toggle}
            onCapacity={clean ? toggle : cycle}
          />
          {clean && (
            <button className="bp-exit" aria-label="Keluar mode rekam" onClick={() => setClean(false)}>
              ×
            </button>
          )}
        </div>
        {!clean && (
          <aside>
            <div className="bp-config">
              <small>KAPASITAS AWAL</small>
              <div className="bp-count">
                <strong>{initial}%</strong> terpakai
              </div>
              <input
                aria-label="Kapasitas awal terpakai"
                type="range"
                min="0"
                max="100"
                value={initial}
                onChange={(e) => capacity(Number(e.target.value))}
              />
              <div className="bp-row">
                {presets.map((n) => (
                  <button aria-pressed={initial === n} key={n} onClick={() => capacity(n)}>
                    {n}%
                  </button>
                ))}
              </div>
              <p>1 pesanan memakai 1 dari 100 blok. Ganti kapasitas untuk memulai percobaan baru.</p>
            </div>
            <div>
              <small>{frame.finished ? 'HASIL' : 'LANGKAH 0' + (frame.leg + 1) + ' / 04'}</small>
              <h2 aria-live="polite">{frame.message}</h2>
              <input
                type="range"
                aria-label="Posisi simulasi"
                min="0"
                max={duration}
                ref={scrubber}
                defaultValue={clock.current}
                onChange={(e) => seek(Number(e.target.value))}
              />
              <div className="bp-row">
                <button aria-label="Kembali ke awal" title="Reset" onClick={() => seek(0)}>
                  ↺
                </button>
                <button
                  aria-label="Langkah sebelumnya"
                  disabled={!time && !playing}
                  onClick={() => seek((Math.floor(time / legMs) - 1) * legMs)}
                >
                  ‹
                </button>
                <button className="bp-run" onClick={toggle}>
                  {playing ? 'Ⅱ Jeda' : frame.finished ? '▶ Ulangi' : time ? '▶ Lanjut' : '▶ Pesan'}
                </button>
                <button
                  aria-label="Langkah berikutnya"
                  disabled={frame.finished}
                  onClick={() => seek((frame.leg + 1) * legMs)}
                >
                  ›
                </button>
              </div>
            </div>
          </aside>
        )}
      </section>
      {!clean && (
        <footer>
          Spasi · putar/jeda　 ← → · langkah　 R · ulangi　 C · kapasitas　 H · mode rekam　 Esc atau ketuk dua
          kali · keluar
        </footer>
      )}
    </main>
  );
}
