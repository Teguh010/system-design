import { type RefObject, useLayoutEffect, useRef } from 'react';
import { Device, DrawingDefs, Ground, Rack, Tank } from './Art';
import { legMs, orderAt } from './order';

type Props = {
  clock: RefObject<number>;
  initial: number;
  time: number;
  portrait: boolean;
  phone: boolean;
  playing: boolean;
  onPlay: () => void;
  onCapacity: () => void;
};

type Segment = [number, number, number, number];
interface Layout {
  size: string;
  nodes: [number, number][];
  edges: Segment[];
}
const horizontal: Layout = {
  size: '0 0 1280 720',
  nodes: [
    [203, 414],
    [640, 414],
    [1060, 414],
  ],
  edges: [
    [338, 350, 504, 350],
    [776, 350, 948, 350],
  ],
};
const vertical: Layout = {
  size: '0 0 720 1280',
  nodes: [
    [206, 311],
    [475, 620],
    [206, 944],
  ],
  edges: [
    [347, 245, 475, 410],
    [345, 620, 210, 690],
  ],
};
function pathFor(layout: Layout, phone: boolean, i: number): Segment {
  const [x, y, u, v] = layout.edges[i]!;
  return [i === 0 && phone ? x - 60 : x, y, u, v];
}

function Wire({
  data,
  active,
  reverse,
  label,
  color,
}: {
  data: Segment;
  active: boolean;
  reverse: boolean;
  label: string;
  color: string;
}) {
  const [x, y, u, v] = data;
  const angle = (Math.atan2(v - y, u - x) * 180) / Math.PI;
  return (
    <g style={{ color: active ? color : '#35616a' }}>
      <path d={'M' + x + ' ' + y + 'L' + u + ' ' + v} stroke="currentColor" strokeWidth={active ? 3 : 2} />
      {active && (
        <>
          <path
            transform={`translate(${reverse ? x : u} ${reverse ? y : v}) rotate(${angle + (reverse ? 180 : 0)})`}
            d="M0 0 -16 -8 -12 0 -16 8Z"
            fill="currentColor"
          />
          <text
            x={v === y ? (x + u) / 2 : u > x ? 525 : 206}
            y={v === y ? y - 36 : u > x ? 305 : 569}
            fill="#edfcff"
            className="bp-value"
            fontSize="24"
          >
            {label}
          </text>
        </>
      )}
    </g>
  );
}

// Leave geometry mounted during travel. Only the packet transform changes per frame.
export function Scene({ initial, time, portrait, phone, playing, onPlay, onCapacity, clock }: Props) {
  const step = Math.floor(time / legMs);
  const packet = useRef<SVGGElement>(null);
  const layout = portrait ? vertical : horizontal;
  const { used, status, rejected, finished, committed, leg } = orderAt(initial, step * legMs);
  const focus = finished ? 0 : [0, 1, 2, 1][leg];
  const color = committed ? (rejected ? 'var(--bad)' : 'var(--good)') : 'var(--info)';
  const label = ['Pesan', 'Simpan', rejected ? 'Ditolak' : 'Berhasil', 'Balasan'][leg]!;
  useLayoutEffect(() => {
    if (finished) return;
    const [x, y, u, v] = pathFor(layout, phone, committed ? 3 - step : step);
    let id: number;
    function draw() {
      const fraction = Math.min(1, Math.max(0, clock.current / legMs - step));
      const t = committed ? 0.95 - 0.76 * fraction : 0.05 + 0.76 * fraction;
      packet.current?.setAttribute('transform', `translate(${x + (u - x) * t} ${y + (v - y) * t})`);
      if (playing) id = requestAnimationFrame(draw);
    }
    draw();
    return () => cancelAnimationFrame(id);
  }, [clock, time, step, committed, layout, phone, playing, finished]);
  return (
    <svg className="bp-scene" viewBox={layout.size} textAnchor="middle" aria-label="Simulasi penyimpanan pesanan">
      <g className={playing ? '' : 'is-paused'}>
        <DrawingDefs />
        <rect width="100%" height="100%" fill="url(#blueprint-grid)" />
        <rect width="100%" height="100%" fill="url(#fade)" />
        {layout.edges.map((_, i) => (
          <Wire
            key={i}
            data={pathFor(layout, phone, i)}
            reverse={committed}
            active={!finished && (committed ? 3 - leg : leg) === i}
            label={label}
            color={color}
          />
        ))}
        {layout.nodes.map(([x, y], i) => (
          <g
            key={i}
            transform={`translate(${x} ${y})`}
            onClick={i === 2 ? onCapacity : onPlay}
            className="bp-asset"
          >
            <Ground radius={i === 0 ? (phone ? 48 : 116) : i === 1 ? 112 : 81} active={focus === i} />
            {i === 0 ? (
              <Device phone={phone} result={finished ? (rejected ? 'error' : 'ok') : null} />
            ) : i === 1 ? (
              <Rack busy={playing && focus === 1} />
            ) : (
              <Tank used={used} status={status} />
            )}
            <text y={i === 0 && phone && portrait ? 65 : 111} fontSize="30" fill="#d6f7ff" fontWeight="600">
              {[phone ? 'HP' : 'Laptop', 'Server', 'Database'][i]}
            </text>
          </g>
        ))}
        {finished && (
          <text x="50%" y={portrait ? 1120 : 620} fontSize="30" fill={color}>
            {rejected ? '× Pesanan gagal disimpan' : '✓ Pesanan tersimpan'}
          </text>
        )}
      </g>
      {!finished && (
        <g
          ref={packet}
          stroke={step < 2 ? '#ffc55f' : initial === 100 ? 'var(--bad)' : 'var(--good)'}
          strokeWidth="2.6"
          strokeLinejoin="round"
          fill="#07141a"
          pointerEvents="none"
        >
          <path d="M0 -16 15 -8V8L0 16 -15 8V-8Z" />
          <path d="M-15 -8 0 0 15 -8M0 0V16" fill="none" />
        </g>
      )}
    </svg>
  );
}
