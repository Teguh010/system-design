import { Ground, Rack } from '../Art';
import { cyan, mint, amber, Phone, Database } from './Objects';
import { Reveal } from './Motion';

type Point = [number, number];
const parts = ['phone', 'balancer', 'a', 'b', 'cache', 'queue', 'db'] as const;
type Part = typeof parts[number];
const names: Record<Part, string> = {
  phone: 'Andi’s phone', balancer: 'Load Balancer', a: 'Server A', b: 'Server B',
  cache: 'Cache', queue: 'Message Queue', db: 'Database',
};
const wide: Record<Part, Point> = {
  phone: [113, 374], balancer: [348, 374], a: [620, 258], b: [620, 503],
  cache: [925, 200], queue: [880, 556], db: [1140, 374],
};
const tall: Record<Part, Point> = {
  phone: [340, 265], balancer: [340, 460], a: [167, 666], b: [513, 666],
  cache: [124, 922], queue: [549, 922], db: [340, 1058],
};
export const milestones = ['One order', 'Scaling', 'Load Balancer', 'Caching', 'Message Queue', 'Fault Tolerance'];
const introduced: Record<Part, number> = { phone: 0, a: 0, db: 0, b: 1, balancer: 2, cache: 3, queue: 4 };
const revealAt = [0, 5, 3, 4, 5, 1.5];

export function Splitter() {
  return (
    <g fill="#082631" stroke={mint} strokeWidth="3" strokeLinejoin="round">
      <path d="M-52 0 0 -46 52 0 0 46Z" />
      <path d="M-25 0H-7L8 -15H19M-7 0L8 15H19M13 -21l6 6 -6 6M13 9l6 6 -6 6" fill="none" />
    </g>
  );
}

function Node({ part }: { part: Part }) {
  if (part === 'phone') return <g transform="scale(.36)"><Phone display="button" price="" focus numbered={false} owner={false} highlight={false} /></g>;
  if (part === 'db') return <g transform="translate(0 24) scale(.57)"><Ground radius={115} active /><Database open={false} price="" /></g>;
  if (part === 'a' || part === 'b') return <g transform="translate(0 29) scale(.53)"><Ground radius={115} active /><Rack busy /></g>;
  if (part === 'balancer') return <Splitter />;
  return (
    <g fill="#082631" stroke={mint} strokeWidth="3" strokeLinejoin="round">
      {part === 'cache' ? (
        <>
          <rect x="-50" y="-36" width="100" height="72" rx="12" />
          <path d="M6 -26 -17 4H0L-6 26 17 -5H0Z" fill={amber} stroke={amber} />
        </>
      ) : [-1, 0, 1].map((i) => <rect key={i} x={i * 41 - 16} y="-20" width="32" height="40" rx="5" />)}
    </g>
  );
}

// The same map can show a single milestone, the complete roadmap, or a new step.
export function Architecture({ level, portrait, overview = false }: {
  level: number; portrait: boolean; overview?: boolean;
}) {
  const pos = { ...(portrait ? tall : wide) };
  if (!level) pos.a = portrait ? [340, 650] : [620, 374];
  const at = (part: Part) => {
    if (overview || introduced[part] < level) return 0;
    if (!level) return part === 'db' ? 3.5 : part === 'a' ? 2 : 0;
    return revealAt[level] ?? 0;
  };
  const failed = !overview && level === 5;
  const entry = level >= 2 ? 'balancer' : 'phone';
  const links: [from: Part, to: Part, travel?: number | undefined][] = [
    ['phone', 'balancer'], [entry, 'a', level === 0 ? 5 : level === 2 ? 4 : undefined],
    [entry, 'b', level === 2 ? 5.4 : failed ? 3.2 : undefined],
    ['a', 'db', level === 0 ? 5.9 : undefined], ['b', 'db'],
    ['a', 'cache', level === 3 ? 4.8 : undefined], ['b', 'queue', level === 4 ? 5.4 : undefined],
  ];
  return (
    <>
      {links.map(([from, to, travel]) => {
        if (Math.max(introduced[from], introduced[to]) > level) return null;
        const [x, y] = pos[from], [u, v] = pos[to];
        const broken = failed && (from === 'a' || to === 'a');
        return (
          <Reveal key={from + to} at={Math.max(at(from), at(to))} rise={0}>
            <path d={`M${x} ${y}L${u} ${v}`} stroke={cyan} strokeWidth="3" strokeDasharray="8 7" opacity=".54">
              {broken && <set attributeName="opacity" to=".09" begin="1.5s" fill="freeze" />}
            </path>
            {travel !== undefined && !overview && (
              <circle r="10" fill={mint} stroke="white" strokeWidth="2" opacity="0">
                <set attributeName="opacity" to="1" begin={travel + 's'} dur=".9s" />
                <animateTransform attributeName="transform" type="translate" from={pos[from].join(' ')}
                  to={pos[to].join(' ')} begin={travel + 's'} dur=".9s" />
              </circle>
            )}
          </Reveal>
        );
      })}
      {parts.map((part) => {
        if (introduced[part] > level) return null;
        const down = failed && part === 'a';
        return (
          <g key={part} transform={`translate(${pos[part].join(' ')})`}>
            <Reveal at={at(part)} rise={at(part) ? 16 : 0}>
              <g>
                {down && <set attributeName="opacity" to=".23" begin="1.5s" fill="freeze" />}
                <Node part={part} />
              </g>
              <text y={part === 'phone' ? 104 : 81} fontSize="23" stroke="#03131b" strokeWidth="7" paintOrder="stroke">
                {!level && part === 'a' ? 'Server' : names[part]}
              </text>
              {down && <Reveal at={1.5}><path d="M-32 -32L32 32M-32 32L32 -32" stroke="#ff766f" strokeWidth="9" /></Reveal>}
              {failed && part === 'b' && <Reveal at={5}><circle r="77" stroke={mint} fill="none" strokeWidth="3" /></Reveal>}
            </Reveal>
          </g>
        );
      })}
    </>
  );
}
