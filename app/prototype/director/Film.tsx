import { memo, useState, useLayoutEffect, useRef, type ComponentType } from 'react';
import { DrawingDefs } from '../Art';
import { white } from './Objects';
import { elapsedAt, type Beat, type Timeline, type Term } from './episode';
import { bindBubble } from './Takeaways';

export const Film = memo(function Film({
  Stage, terms,
  beat,
  short,
  portrait,
  timeline,
  offset,
  running,
}: {
  Stage: ComponentType<{ beat: Beat; portrait: boolean; short: boolean }>;
  terms: readonly Term[];
  beat: Beat;
  short: boolean;
  portrait: boolean;
  timeline: Timeline;
  offset: number;
  running: boolean;
}) {
  // Retain the outgoing SVG at its last paused frame, even on a manual cut.
  const [layers, setLayers] = useState({ current: beat, previous: null as Beat | null, short, portrait });
  if (layers.current !== beat || layers.short !== short || layers.portrait !== portrait) {
    const blend = running && layers.short === short && layers.portrait === portrait && layers.current !== beat;
    setLayers({ current: beat, previous: blend ? layers.current : null, short, portrait });
  }
  const previous = layers.previous;
  const ref = useRef<SVGSVGElement>(null);
  useLayoutEffect(() => {
    const svg = ref.current!;
    svg.pauseAnimations();
    const drawBubble = bindBubble(svg, beat.id, portrait, terms);

    let frame: number;
    let clock: Window = window;
    function render() {
      const t = elapsedAt(timeline, Date.now()) - offset;
      const seconds = Math.min(beat.seconds, Math.max(0, t));
      svg.setCurrentTime(seconds);
      drawBubble?.(seconds);
      const duration = previous?.scene === beat.scene ? 0.24 : 0.44;
      const blend = previous ? Math.min(1, seconds / duration) : 1;
      svg.style.opacity = String(blend * blend * (3 - 2 * blend));
      if (previous && blend === 1) setLayers((state) => ({ ...state, previous: null }));
      if (timeline.since !== null && t < beat.seconds) {
        // A covered popup can lose its own animation frames. Use the visible
        // presenter as its clock, falling back to local frames when restored.
        clock = window;
        if (document.hidden && location.hash.startsWith('#obs=')) {
          try {
            const presenter = window.opener as Window | null;
            if (presenter && !presenter.closed && !presenter.document.hidden) clock = presenter;
          } catch {
            // The opener may have navigated away.
          }
        }
        frame = clock.requestAnimationFrame(render);
      }
    }
    function refresh() {
      clock.cancelAnimationFrame(frame);
      render();
    }
    render();
    document.addEventListener('visibilitychange', refresh);
    return () => {
      document.removeEventListener('visibilitychange', refresh);
      clock.cancelAnimationFrame(frame);
    };
  }, [timeline, beat, portrait, offset, previous, terms]);

  function layer(item: Beat, outgoing: boolean) {
    return (
      <svg
        key={item.id}
        ref={outgoing ? null : ref}
        className={`dr-film ${outgoing ? 'dr-outgoing' : ''} ${running ? '' : 'is-paused'} ${portrait ? 'tall' : 'wide'}`}
        viewBox={portrait ? '0 0 720 1280' : '0 0 1280 720'}
        fill={white}
        textAnchor="middle"
        aria-hidden={outgoing}
        aria-label="Vision Store simulation"
      >
        {!outgoing && <DrawingDefs />}
        <rect width="100%" height="100%" fill="url(#blueprint-grid)" />
        <rect width="100%" height="100%" fill="url(#fade)" />
        <Stage beat={item} portrait={portrait} short={short} />
      </svg>
    );
  }
  return (
    <>
      {previous && layer(previous, true)}
      {layer(beat, false)}
    </>
  );
});
