import { Ground, Rack } from '../Art';
import { Splitter } from './Architecture';
import { amber, cyan, Database, mint, Phone, PhoneFrame, Sneaker, white } from './Objects';
import { Reveal } from './Motion';
import { catalogPreview, chapters, lessons, links, mapAt, nodes, trip, type Part, type Link } from './emailOrientation';

type Point = [number, number];
type Layout = Record<Part, Point>;
const red = '#ff8e82';
const wide: Layout = {
  phone: [126, 349], hub: [345, 349], catalog: [590, 218], orders: [590, 457],
  stock: [864, 218], payments: [864, 457], queue: [1132, 457], email: [1132, 218],
};
const tall: Layout = {
  phone: [345, 243], hub: [345, 459], catalog: [170, 650], orders: [510, 650],
  stock: [170, 848], payments: [510, 848], queue: [510, 1046], email: [170, 1046],
};
const names: Record<Part, string> = {
  phone: 'Andi', hub: 'Load Balancer', catalog: 'Catalog', orders: 'Orders',
  stock: 'Inventory DB', payments: 'Payments', queue: 'Queue', email: 'Email',
};
const edges = Object.keys(links) as Link[];

export function CatalogPhone() {
  return <Phone display="button" price="" owner={false} focus numbered={false} highlight={false} />;
}

export function Server() {
  return <g transform="translate(0 31) scale(.54)"><Ground radius={114} active /><Rack busy /></g>;
}

function Shopper({ id }: { id: string }) {
  if (!['01.8','04.1','04.4','04.5'].includes(id)) return <CatalogPhone />;
  const lost = id === '04.5';
  const price = id === '04.1';
  const arrival = lessons[id]!.find(step => step[2] === 'entry' && step[3])![0] + trip;
  return (
    <PhoneFrame focus>
      <g transform="translate(0 -40)"><Sneaker /></g>
      <g>
        <set attributeName="visibility" to="hidden" begin={arrival+'s'} fill="freeze" />
        <text y="84" fontSize="32" fill={cyan}>{price ? 'View Catalog' : 'Ordering…'}</text>
      </g>
      <Reveal at={arrival} rise={0}>
        <rect x="-116" width="232" y="25" height="97" fill={lost ? red : mint} rx="14" />
        <text y="86" fill="#052331" fontSize={price ? 54 : 35} fontWeight="700">
          {price ? '$100' : lost ? 'Retry' : '#101'}
        </text>
        {lost && <circle cy="76" r="8" stroke={amber} strokeWidth="9" fill="none" opacity="0">
          <animate attributeName="r" from="7" to="110" begin="7s" dur=".7s" />
          <animate attributeName="opacity" values="0;1;0" begin="7s" dur=".7s" />
        </circle>}
      </Reveal>
    </PhoneFrame>
  );
}

function MapAsset({ part, id }: { part: Part; id: string }) {
  if (part === 'phone') return <g transform="scale(.41)"><Shopper id={id} /></g>;
  if (part === 'catalog' && id === '04.2') return (
    <>
      <g>
        <animateTransform attributeName="transform" type="scale" from="1" to="1.28" begin="6.3s" dur=".6s" fill="freeze" />
        <set attributeName="visibility" to="hidden" begin="9.1s" fill="freeze" />
        <Server />
      </g>
      <Reveal at={9.1}>
        {[-1,1].map(side => <g key={side} transform={`translate(${side*57} 0) scale(.81)`}><Server /></g>)}
      </Reveal>
    </>
  );
  if (part === 'catalog' || part === 'orders') return <Server />;
  if (part === 'hub') return <Splitter />;
  if (part === 'stock') return <g transform="translate(0 25) scale(.55)">
    <Ground radius={115} active /><Database open={false} price="" />
  </g>;
  return (
    <g>
      <g transform="translate(0 30)"><Ground radius={57} active /></g>
      <g stroke={part === 'payments' ? amber : mint} strokeWidth="3" strokeLinejoin="round" fill="#062c38">
        {part === 'queue' ? [-1, 0, 1].map(i =>
          <path key={i} transform={`translate(${i * 38} 0)`} d="M-14 -21L0 -29L14 -21V17L0 25L-14 17ZM-14 -21L0 -13L14 -21M0 -13V25" />
        ) : part === 'email' ? (
          <path d="M-46 -32H46V29H-46ZM-46 -32L0 4L46 -32M-46 29L-14 -7M46 29L14 -7" />
        ) : (
          <>
            <rect x="-49" y="-34" width="98" height="65" rx="9" />
            <path d="M-49 -16H49M-36 12H-10M17 12H34" strokeWidth="6" />
          </>
        )}
      </g>
    </g>
  );
}

function pathFor(key: Link, portrait: boolean, reverse = false) {
  const layout = portrait ? tall : wide;
  const [source, target] = links[key];
  const points: Point[] = [layout[source], layout[target]];
  // Route notification work around Payments rather than through it.
  if (key === 'enqueue') {
    if (portrait) points.splice(1, 0, [640, 650], [640, 1046]);
    else points.splice(1, 0, [675, 586], [1047, 586]);
  }
  if (reverse) points.reverse();
  return 'M' + points.map(p => p.join(' ')).join('L');
}

function Header({ chapter, id, x, portrait }: { chapter: number; id: string; x: number; portrait: boolean }) {
  const showSteps = chapter > 0;
  const title = chapters[chapter - 1] ?? (id === '03.12' ? 'Order confirmation' : 'Vision Store');
  return (
    <g transform={`translate(${x} 0)`}>
      <text visibility={portrait ? 'hidden' : 'visible'} y="39" fontSize="18" fill={cyan} letterSpacing="3">
        {chapter ? `CHAPTER   0${chapter}   /   07` : 'SYSTEM OVERVIEW'}
      </text>
      <text y={portrait ? 112 : 86} fontWeight="700" fontSize={portrait ? 32 : 39}>{title}</text>
      {showSteps && Array.from({ length: 7 }, (_, i) => (
        <g key={i} transform={`translate(${(i - 3) * 47} ${portrait ? 134 : 110})`}>
          <Reveal at={chapter === 1 ? .25 + .17 * i : 0} rise={chapter === 1 ? 4 : 0}>
            <rect x="-18" y="-3" width="36" height="6" rx="3"
              fill={chapter === i + 1 ? amber : i < chapter ? cyan : '#244654'} />
          </Reveal>
        </g>
      ))}
    </g>
  );
}

function Status({ label, at, ink = amber }: { label: string; at: number; ink?: string }) {
  const w = label.length * 13 + 27;
  return <g transform="translate(0 -65)">
    <Reveal at={at} rise={5}>
      <rect x={-w / 2} y="-19" width={w} height="34" rx="10" fill="#061722" stroke={ink} />
      <text y="5" fontSize="20" fill={ink}>{label}</text>
    </Reveal>
  </g>;
}

function ChapterDetail({ chapter, part }: { chapter: number; part: Part }) {
  if (chapter === 1 && part === 'stock') return <Status at={8 + trip} label="$100" ink={mint} />;
  if (chapter === 2 && part === 'hub') return (
    <g transform="translate(0 -74)">
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i} transform={`translate(${(i - 5.5) * 13} 0)`}>
          <Reveal at={1.5 + i * .22} rise={5}><circle r="5" fill={i < 5 ? cyan : amber} /></Reveal>
        </g>
      ))}
    </g>
  );
  if (chapter === 3 && part === 'stock') return <Status at={3.8} label="EU 42 · 1 left" />;
  if (chapter === 4 && part === 'queue') return <g>
    <set attributeName="visibility" to="hidden" begin="9.4s" fill="freeze" />
    <Status at={5.3} label="Waiting" />
  </g>;
  if (chapter === 4 && part === 'email') return <Status at={9.4 + trip} label="Sent" ink={mint} />;
  if (chapter === 5 && part === 'orders') return <Status at={1.7} label="1 saved" ink={mint} />;
  if (chapter === 6 && part === 'payments') return <Status at={5.5} label="Failed" ink={red} />;
  if (chapter === 6 && part === 'stock') return <>
    <g><set attributeName="visibility" to="hidden" begin="9.5s" fill="freeze" /><Status at={1.8} label="Held" /></g>
    <Status at={9.5} label="Available" ink={mint} />
  </>;
  return null;
}

function ChapterIcon({ chapter }: { chapter: number }) {
  const shapes = [
    'M-18 0H18M8 -10L18 0L8 10M-17 -9V9',
    'M-16 13V2H-10V13ZM-3 13V-5H3V13ZM10 13V-14H16V13Z',
    'M-15 -10C-15 -19 15 -19 15 -10V10C15 19 -15 19 -15 10ZM-15 -10C-15 0 15 0 15 -10M-15 0C-15 9 15 9 15 0',
    'M-13 -15H13L-13 15H13ZM-13 -15V-10M13 15V10',
    'M0 -18L15 -12V-2Q15 10 0 18Q-15 10 -15 -2V-12ZM-7 -1L-1 5L8 -6',
    'M-6 -16H6V-6H-6ZM0 -6V2H-12V8M0 2H12V8M-17 8H-7V17H-17ZM7 8H17V17H7Z',
    'M-19 -5L0 -16L19 -5L0 6ZM-19 5L0 16L19 5',
  ];
  return <path d={shapes[chapter - 1]} fill="none" stroke={cyan} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />;
}

function Projects({ portrait }: { portrait: boolean }) {
  const symbols = [
    'M-37 -31H37V18H2L-20 37V18H-37ZM-22 -13H23M-22 1H8',
    'M-41 -31H41V28H-41ZM-8 -17L16 -1L-8 15ZM-20 41H20',
    'M-42 -28H42V29H-42ZM-42 -9H42M-27 13H-5M17 13H29',
  ];
  return (
    <g opacity="0">
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.06;.9;1" begin="2.5s" dur="5.9s" />
      <rect y="126" width="100%" height={portrait ? 1015 : 480} fill="#030c15" opacity=".92" />
      {symbols.map((d, i) => {
        const [at, label] = lessons['04.7']![i]!;
        return <g key={label} transform={portrait ? `translate(345 ${308+i*300})` : `translate(${260+i*380} 351)`}>
          <Reveal at={at}>
            <circle r="85" fill="#082934" stroke={cyan} strokeWidth="2" />
            <path d={d} stroke={mint} strokeWidth="4" fill="none" strokeLinejoin="round" strokeLinecap="round" />
            <text y="135" fontSize="29">{label}</text>
          </Reveal>
        </g>;
      })}
    </g>
  );
}

function Caption({ id, chapter, portrait }: { id: string; chapter: number; portrait: boolean }) {
  const steps = (lessons[id] ?? []).filter(step => step[1] && (chapter !== 7 || step[0] >= 8.4));
  return <g transform={portrait ? 'translate(345 1180)' : 'translate(640 659)'}>
    {steps.map(([at, caption, , direction], i) => {
      const next = steps[i + 1];
      const color = direction === 'failed' || caption === 'Payment failed' ? red : mint;
      const size = Math.min(portrait ? 26 : 30, (portrait ? 860 : 1550) / caption.length);
      return (
        <g key={at}>
          {next && <set attributeName="visibility" to="hidden" begin={next[0] + 's'} fill="freeze" />}
          <Reveal at={at} rise={6}>
            <rect x={portrait ? -305 : -545} y="-36" width={portrait ? 610 : 1090} height="72" rx="20" fill="#061d29" stroke={color} strokeOpacity=".55" />
            {chapter > 0 && <g transform={`translate(${portrait ? -267 : -487} 0)`}><ChapterIcon chapter={chapter} /></g>}
            <text x={chapter ? 20 : 0} y={size * .34} fontSize={size} fill={color}>{caption}</text>
          </Reveal>
        </g>
      );
    })}
  </g>;
}

export function OrientationMap({ id, portrait }: { id: string; portrait: boolean }) {
  const layout = portrait ? tall : wide;
  const chapter = id.startsWith('04.') ? Number(id.slice(3)) : 0;
  const steps = lessons[id] ?? [];
  const open = id === '01.3';
  const focus = id === '07.1' || id === '07.2';
  const active = new Set<Part>();
  for (const [, , edge] of steps) if (edge) links[edge].forEach(part => active.add(part));
  const failed = chapter === 5;
  return (
    <>
      <Header chapter={chapter} id={id} x={portrait ? 345 : 640} portrait={portrait} />
      {edges.map(key => {
        const lit = steps.some(step => step[2] === key);
        return (
          <g key={key} opacity={open ? 0 : lit ? .72 : steps.length && chapter !== 7 ? .13 : .52}>
            {open && <animate attributeName="opacity" from="0" to=".52" begin={mapAt(nodes.indexOf(links[key][1]))+'s'} dur=".7s" fill="freeze" />}
            {focus && <animate attributeName="opacity" from=".52" to={key === 'entry' || key === 'read' ? '.9' : '.09'}
              begin={id === '07.1' ? catalogPreview.focus + 's' : '0s'} dur={id === '07.1' ? '1.1s' : '.01s'} fill="freeze" />}
            <path d={pathFor(key, portrait)} stroke={lit ? cyan : '#54b5c5'} strokeWidth={lit ? 3 : 2} strokeDasharray="7 7" fill="none" />
          </g>
        );
      })}
      {steps.map(([at, , edge, direction]) => {
        if (!edge) return null;
        const path = pathFor(edge, portrait, !!direction);
        const color = direction === 'failed' ? red : direction ? mint : cyan;
        return <g key={at} opacity="0">
          <set attributeName="opacity" to="1" begin={at+'s'} dur={trip+'s'} />
          <animateMotion path={path} begin={at+'s'} dur={trip+'s'} rotate="auto"
            keyPoints={direction === 'failed' ? '0;.5' : '0;1'} keyTimes="0;1" calcMode="linear" />
          <circle r="21" fill={color} opacity=".15" />
          <path d="M-31 0H-9" stroke={color} strokeWidth="4" />
          <path d="M-9 -10L12 0L-9 10Z" fill={color} stroke={white} strokeWidth="2" />
        </g>;
      })}
      {nodes.map((part, i) => {
        const main = part === 'phone' || part === 'hub' || part === 'catalog';
        const dim = active.size && !active.has(part);
        const scale = portrait && part === 'phone' ? .87 : 1;
        return (
          <g key={part} transform={`translate(${layout[part].join(' ')}) scale(${scale})`} opacity={dim ? .24 : 1}>
            {focus && !main && <animate attributeName="opacity" from="1" to=".16"
              begin={id === '07.1' ? catalogPreview.focus + 's' : '0s'} dur={id === '07.1' ? '1s' : '.01s'} fill="freeze" />}
            <Reveal at={open ? mapAt(i) : 0} rise={open ? 20 : 0}>
              {steps.map(([at, , edge, direction]) => {
                if (!edge || direction === 'failed' || links[edge][direction ? 0 : 1] !== part) return null;
                return <circle key={at} r="55" stroke={direction ? mint : cyan} fill="none" strokeWidth="4" opacity="0">
                  <animate attributeName="r" from="55" to="92" begin={at+trip+'s'} dur=".55s" />
                  <animate attributeName="opacity" values="0;1;0" begin={at+trip+'s'} dur=".55s" />
                </circle>;
              })}
              <MapAsset part={part} id={id} />
              <text y={part === 'phone' ? 115 : 87} fontSize={portrait ? 22 : 23} fontWeight="600"
                stroke="#03131b" strokeWidth="8" paintOrder="stroke">
                {chapter === 1 && part === 'phone' ? 'Client' : chapter === 1 && part === 'catalog' ? 'Server' : names[part]}
              </text>
              <ChapterDetail chapter={chapter} part={part} />
            </Reveal>
          </g>
        );
      })}
      {failed && <g transform={portrait ? 'translate(345 365)' : 'translate(235 349)'}>
        <Reveal at={4 + trip} rise={0}><path d="M-12 -12L12 12M-12 12L12 -12" stroke={red} strokeWidth="6">
          <set attributeName="visibility" to="hidden" begin="7s" fill="freeze" />
        </path></Reveal>
      </g>}
      {chapter === 7 && <Projects portrait={portrait} />}
      <Caption id={id} portrait={portrait} chapter={chapter} />
    </>
  );
}
