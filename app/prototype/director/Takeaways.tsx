import { timing } from './narration';
import { Ground, Rack } from '../Art';
import { amber, cyan, Database, mint, Phone, white } from './Objects';
import { bubbleDuration, terms } from './episode';

type Term = (typeof terms)[number]['name'];
type Point = [number, number];

// Label positions in the final diagram. Browser and Client belong to the same phone.
const wide: Record<Term, Point> = {
  Browser: [179, 177], Client: [179, 545], Server: [640, 545],
  Request: [402, 258], Database: [1101, 545], Response: [402, 463],
};
const tall: Record<Term, Point> = {
  Browser: [512, 218], Client: [512, 289], Server: [512, 637],
  Request: [117, 448], Database: [512, 987], Response: [456, 448],
};

function slot(i: number, portrait: boolean): Point {
  return [(portrait ? 214 : 869) + (i % 3) * 156, (portrait ? 46 : 33) + Math.floor(i / 3) * 44];
}

const clamp = (n: number) => Math.max(0, Math.min(1, n));

// Drive the whole bubble from the film clock, including seeks in the OBS window.
export function bindBubble(svg: SVGSVGElement, id: string, portrait: boolean, instant: boolean) {
  const i = terms.findIndex((term) => term.shot === id);
  const term = terms[i];
  const bubble = svg.querySelector<SVGGElement>('[data-bubble]');
  if (!term || !bubble) return;
  const burst = bubble.querySelector<SVGGElement>('[data-burst]')!;
  const meaning = bubble.querySelector<SVGGElement>('[data-meaning]')!;
  const [endX, endY] = slot(i, portrait);
  const x = portrait ? 338 : 640;
  const y = term.name === 'Database' ? (portrait ? 485 : 162) : (portrait ? 573 : 222);

  return (seconds: number) => {
    const t = seconds - (instant ? 0 : term.at);
    bubble.setAttribute('opacity', t < 0 ? '0' : '1');
    if (t < 0) return;
    const pop = clamp(t / 0.4);
    const flight = clamp(t - (bubbleDuration - 1));
    const progress = flight * flight * (3 - 2 * flight);
    const size = 1.55 * (1 + 2.7 * (pop - 1) ** 3 + 1.7 * (pop - 1) ** 2) - 0.84 * progress;
    const px = x + (endX - x) * progress;
    const py = y + (endY - y) * progress - 55 * Math.sin(Math.PI * progress);
    bubble.setAttribute('transform', `translate(${px} ${py}) scale(${size})`);
    burst.setAttribute('transform', `scale(${0.7 + clamp(t / 0.55) * 0.85})`);
    burst.setAttribute('opacity', String(1 - clamp(t / 0.55)));
    meaning.setAttribute('opacity', String(clamp(t * 5) * (1 - clamp(flight * 5))));
  };
}

function TermIcon({ name }: { name: Term }) {
  if (name === 'Server') return <g transform="translate(0 9) scale(.15)"><Rack busy={false} /></g>;
  if (name === 'Database') return <g transform="translate(0 7) scale(.15)"><Database open={false} price="" /></g>;
  if (name === 'Browser') return (
    <>
      <rect x="-15" y="-12" width="30" height="24" rx="4" />
      <path d="M-15 -4H15M-10 -8h1m4 0h1M-8 3H8M-8 8H2" />
    </>
  );
  if (name === 'Client') return (
    <>
      <rect x="-10" y="-16" width="20" height="32" rx="4" />
      <path d="M-4 -11H4M-3 11H3M-5 -4H5V4H-5Z" />
    </>
  );
  return (
    <g transform={name === 'Response' ? 'scale(-1 1)' : undefined}>
      <path d="M-16 -6l8 -4 8 4V5l-8 4 -8 -4ZM-16 -6l8 4 8 -4M-8 -2V9M3 0H16M10 -6l6 6 -6 6" />
    </g>
  );
}

export function Takeaways({ id, portrait }: { id: string; portrait: boolean }) {
  const recap = id.startsWith('11.');
  return (
    <g>
      {terms.map(({ name, meaning, shot }, i) => {
        if (id < shot) return null;
        const pop = id === shot;
        const gather = id === '11.1';
        const dock = slot(i, portrait);
        const target = recap ? (portrait ? tall : wide)[name] : dock;
        const origin = gather ? dock : target;
        const ink = name === 'Response' ? mint : name === 'Database' ? amber : cyan;
        const move = 0.12 * i;
        return (
          <g key={name} data-bubble={pop ? name : undefined} transform={`translate(${origin.join(' ')})`} opacity={pop ? 0 : 1}>
            {gather && (
              <animateTransform
                attributeName="transform"
                type="translate"
                from={origin.join(' ')}
                to={target.join(' ')}
                begin={move + 's'}
                calcMode="spline"
                keyTimes="0;1"
                keySplines=".3 0 .2 1"
                dur=".65s"
                fill="freeze"
              />
            )}
            {pop && (
              <>
                <g data-burst="" stroke={ink} strokeWidth="2" fill="none" strokeLinecap="round">
                  <ellipse rx="115" ry="38" />
                  <path d="M-126 0h-17M126 0h17M-99 -28l-14 -10M99 -28l14 -10M-99 28l-14 10M99 28l14 10M0 -43v-12" />
                </g>
                <g data-meaning="">
                  <rect x="-151" y="30" width="302" height="30" rx="12" fill="#04131a" />
                  <text y="51" fontSize="17" fill={white}>{meaning}</text>
                </g>
              </>
            )}
            <g transform={pop || (recap && !gather) ? undefined : 'scale(.71)'}>
              {gather && <animateTransform attributeName="transform" type="scale" from=".71" to="1" begin={move + 's'} dur=".65s" fill="freeze" />}
              <rect x="-103" y="-26" width="206" height="52" rx="26" stroke={ink} strokeWidth="2" fill="#07232e" />
              <g className="dr-term-icon" transform="translate(-75 0)" stroke={ink} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none">
                <TermIcon name={name} />
              </g>
              <text x="17" y="9" fontWeight="650" fontSize="28" fill={ink}>{name}</text>
            </g>
          </g>
        );
      })}
    </g>
  );
}

// Both halves keep the same diagram. Only the active leg carries a packet.
function Arrow({ x, y, length, angle, begin, back, active }: {
  x: number;
  y: number;
  length: number;
  angle: number;
  begin: number;
  back: boolean;
  active: boolean;
}) {
  const ink = back ? mint : cyan;
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`} stroke={ink} strokeWidth="3">
      <path d={`M0 0H${length}m-14 -8 14 8 -14 8`} fill="none" opacity=".34">
        {active && <animate attributeName="opacity" values=".34;1;1;.34" begin={begin + 's'} dur="3s" />}
      </path>
      {active && (
        <g opacity="0" fill="#0b3440">
          <set attributeName="opacity" to="1" begin={begin + 's'} dur="3s" />
          <animateTransform attributeName="transform" type="translate" from="0 0" to={length + ' 0'} begin={begin + 's'} dur="3s" />
          <path d="M0 -17 16 -8V8L0 17 -16 8V-8ZM-16 -8 0 0 16 -8M0 0V17" />
        </g>
      )}
    </g>
  );
}

export function Recap({ portrait: v, returning }: { portrait: boolean; returning: boolean }) {
  const price = 'Rp20.000';
  return (
    <>
      <g opacity={returning ? 1 : 0}>
        {!returning && <animate attributeName="opacity" from="0" to="1" dur="1.3s" fill="freeze" />}
        <text x={v ? 340 : 640} y={v ? 90 : 89} fontSize={v ? 33 : 40} fontWeight="650">
          Rangkuman satu klik
        </text>
        <g transform={v ? 'translate(270 250) scale(.61)' : 'translate(179 355) scale(.68)'}>
          <Phone display="waiting" price={price} owner={false} numbered highlight={false} focus />
          {returning && (
            <g opacity="0">
              <set attributeName="opacity" to="1" begin="6s" fill="freeze" />
              <Phone display="menu" price={price} owner={false} numbered highlight={false} focus />
            </g>
          )}
        </g>
        <g transform={v ? 'translate(270 677) scale(.74)' : 'translate(640 416) scale(.94)'}>
          <Ground radius={112} active />
          <Rack busy />
        </g>
        <g transform={v ? 'translate(270 1020) scale(.83)' : 'translate(1101 396) scale(.87)'}>
          <Ground radius={104} active />
          <Database open price={price} />
        </g>
        <g fontSize="24">
          <text x={v ? 115 : 870} y={v ? 828 : 267} fill={cyan}>Cari menu</text>
          <text x={v ? 488 : 870} y={v ? 828 : 471} fill={mint}>{price}</text>
        </g>
        <Arrow x={v ? 243 : 294} y={v ? 389 : 321} length={v ? 136 : 216} angle={v ? 90 : 0} begin={5} back={false} active={!returning} />
        <Arrow x={v ? 307 : 510} y={v ? 525 : 398} length={v ? 136 : 216} angle={v ? -90 : 180} begin={3} back active={returning} />
        <Arrow x={v ? 243 : 766} y={v ? 749 : 321} length={v ? 128 : 195} angle={v ? 90 : 0} begin={8.5} back={false} active={!returning} />
        <Arrow x={v ? 307 : 961} y={v ? 877 : 398} length={v ? 128 : 195} angle={v ? -90 : 180} begin={0} back active={returning} />
      </g>
      <Takeaways id={returning ? '11.2' : '11.1'} portrait={v} />
    </>
  );
}

export function NextEpisode({ portrait: v, closing }: { portrait: boolean; closing: boolean }) {
  const x = v ? 338 : 640;
  const warning = '#ff766f';
  return (
    <>
      <text x={x} y={v ? 130 : 99} fontSize={v ? 53 : 60} fill={amber} fontWeight="700">1.000.000 orang</text>
      <text x={x} y={v ? 181 : 146} fontSize="31">memesan bersamaan</text>
      <g transform={v ? 'translate(338 355)' : 'translate(314 348)'} stroke={cyan} strokeWidth="3" fill="#0b3440">
        {Array.from({ length: 25 }, (_, i) => (
          <g key={i} transform={`translate(${(i % 5 - 2) * 58} ${(Math.floor(i / 5) - 2) * 54})`} opacity={closing ? 1 : 0}>
            {!closing && <animate attributeName="opacity" from="0" to="1" begin={i * 0.14 + 's'} dur=".35s" fill="freeze" />}
            <circle cy="-9" r="9" />
            <path d="M-17 17a17 14 0 0 1 34 0Z" />
          </g>
        ))}
      </g>
      <g transform={v ? 'translate(338 515) rotate(90) scale(.68)' : 'translate(489 348)'}>
        {[-2, -1, 0, 1, 2].map((row) => (
          <g key={row} transform={`translate(0 ${row * 35})`}>
            <path d="M0 0H295" stroke="#265260" strokeWidth="2" strokeDasharray="5 6" />
            {[0, 1, 2, 3, 4].map((i) => (
              <rect key={i} x={280 - i * 27} y="-8" width="16" height="16" rx="3" fill={amber} opacity={closing ? 1 : 0}>
                {!closing && (
                  <>
                    <set attributeName="opacity" to="1" begin={3 + i + row * 0.15 + 's'} fill="freeze" />
                    <animate attributeName="x" from="0" to={280 - i * 27} begin={3 + i + row * 0.15 + 's'} dur=".7s" fill="freeze" />
                  </>
                )}
              </rect>
            ))}
          </g>
        ))}
      </g>
      <g className="dr-surge" color={closing ? warning : cyan} transform={v ? 'translate(338 940)' : 'translate(968 418) scale(1.22)'}>
        {!closing && <animate attributeName="color" from={cyan} to={warning} begin={timing.pause + 's'} dur=".4s" fill="freeze" />}
        <Ground radius={114} active={false} />
        <ellipse cy="4" rx="142" ry="71" fill="currentColor" fillOpacity=".1" stroke="currentColor" strokeWidth="2" />
        {!closing && (
          <ellipse rx="142" ry="71" fill="none" stroke={warning} strokeWidth="3" opacity="0">
            <animateTransform attributeName="transform" type="scale" from="1" to="1.45" begin={timing.pause + 's'} dur="1s" repeatCount="2" />
            <animate attributeName="opacity" values="0;1;0" begin={timing.pause + 's'} dur="1s" repeatCount="2" />
          </ellipse>
        )}
        <Rack busy={false} />
      </g>
      {closing && (
        <text x={x} y={v ? 1080 : 582} fontSize="24" letterSpacing="4" fill={cyan}>
          <animate attributeName="opacity" from="0" to="1" dur=".7s" fill="freeze" />
          EPISODE BERIKUTNYA
        </text>
      )}
      <text x={x} y={v ? 1148 : 649} fontSize={v ? 42 : 49} fontWeight="650" opacity={closing ? 1 : 0}>
        {!closing && <animate attributeName="opacity" from="0" to="1" begin={timing.question + 's'} dur=".5s" fill="freeze" />}
        Satu server cukup?
      </text>
    </>
  );
}
