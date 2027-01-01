import { Rack } from '../Art';
import { amber, cyan, Database, mint, white } from './Objects';
import { bubbleDuration, type Term as Entry } from './episode';

type Point = [number, number];

function slot(i: number, portrait: boolean): Point {
  return [(portrait ? 214 : 869) + (i % 3) * 156, (portrait ? 46 : 33) + Math.floor(i / 3) * 44];
}

const clamp = (n: number) => Math.max(0, Math.min(1, n));

// Drive the whole bubble from the film clock, including seeks in the OBS window.
export function bindBubble(svg: SVGSVGElement, id: string, portrait: boolean, terms: readonly Entry[]) {
  const draw = Array.from(svg.querySelectorAll<SVGGElement>('[data-bubble]')).flatMap(bubble => {
    const i = terms.findIndex(term => term.shot === id && term.name === bubble.dataset.bubble);
    return i < 0 ? [] : [bindTerm(bubble, terms[i]!, Number(bubble.dataset.slot ?? i), portrait)];
  });
  return (seconds: number) => draw.forEach(render => render(seconds));
}

function bindTerm(bubble: SVGGElement, term: Entry, i: number, portrait: boolean) {
  const burst = bubble.querySelector<SVGGElement>('[data-burst]')!;
  const meaning = bubble.querySelector<SVGGElement>('[data-meaning]')!;
  const [endX, endY] = slot(i, portrait);
  const x = portrait ? 338 : 640;
  const y = portrait ? (term.tallY ?? 573) : (term.wideY ?? 222);

  return (seconds: number) => {
    const t = seconds - term.at;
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

function TermIcon({ name }: { name: string }) {
  if (name === 'DNS' || name === 'DNS resolver') return <>
    <circle cx="-4" cy="-4" r="11"/><ellipse cx="-4" cy="-4" rx="5" ry="11"/>
    <path d="M-15 -4H7M4 4L15 15"/>
  </>;
  if (name === 'TTL' || name === 'Timeout') return <path d="M-12 -15H12M-12 15H12M-9 -15V-9L9 9V15M9 -15V-9L-9 9V15M-5 -9H5"/>;
  if (name === 'Replica') return <path d="M-8 -7H14V14H-8ZM-14 7V-14H7"/>;
  if (name === 'Cache') return <path d="M4 -16L-13 3H-2L-5 16L13 -4H2Z"/>;
  if (name === 'CDN') return <path d="M0 -12L14 10H-14ZM0 -12V2L14 10M0 2L-14 10M-4 -16H4V-8H-4Z"/>;
  if (name === 'Worker') return <path d="M-14 -10H14V10H-14ZM-14 -10L0 1L14 -10"/>;
  if (name === 'Failover') return <path d="M-14 -8H14L8 -14M14 8H-14L-8 14"/>;
  if (name === 'Webhook') return <path d="M-15 -12H3V3H-15ZM-15 -12L-6 -4L3 -12M-5 8H15L9 2M15 8L9 14"/>;
  if (name === 'Sharding') return <path d="M-15 -10H-8V10H-15ZM-3 -10H3V10H-3ZM8 -10H15V10H8Z"/>;
  if (name === 'Microservices') return <path d="M-5 -15H5V-5H-5ZM-15 4H-5V14H-15ZM5 4H15V14H5Z"/>;
  if (name === 'TCP') return <path d="M-15 -10H15L10 -15M15 0H-15L-10 -5M-15 10H15L10 5"/>;
  if (name === 'TLS') return <path d="M-12 -3H12V14H-12ZM-8 -3V-8A8 8 0 0 1 8 -8V-3M0 3V8"/>;
  if (name === 'Polling') return <path d="M-13 -6A14 14 0 0 1 13 -6M12 -14L14 -4L4 -5M13 6A14 14 0 0 1 -13 6M-12 14L-14 4L-4 5M0 -7V0L6 3" />;
  if (name === 'Frontend') return <path d="M-15 -12H15V12H-15ZM-15 -4H15M-5 -4V12M0 2H10M0 7H6" />;
  if (name === 'Request ID') return <path d="M-5 -14L-10 14M10 -14L5 14M-13 -6H14M-14 6H13" />;
  if (name === 'Retry') return <path d="M-13 -4A14 14 0 1 1 -11 8M-14 -13v10h10" />;
  if (name === 'Idempotency Key') return <path d="M-3 2a9 9 0 1 1 5 -5L16 11l-5 5 -4 -4 2 -2 -4 -4 -2 2Z" />;
  if (name === 'Idempotency') return <path d="M-16 -10h6l9 10h16M-16 10h6l9 -10M9 -6l6 6 -6 6" />;
  if (name === 'Race Condition') return <path d="M-16 -10H-9L8 10H16M10 4l6 6 -6 6M-16 10H-9L-4 4M4 -4L9 -10H16M10 -16l6 6 -6 6" />;
  if (name === 'Atomic Operation') return <path d="M-12 -3H12V15H-12ZM-7 -3V-8a7 7 0 0 1 14 0V-3M0 4V9" />;
  if (name === 'Local State') return <path d="M-11 -11H11V11H-11ZM-5 -5H5V5H-5ZM-5 -15v4M5 -15v4M-5 11v4M5 11v4M-15 -5h4M-15 5h4M11 -5h4M11 5h4" />;
  if (name === 'Shared State') return <path d="M-15 -14h10v9h-10ZM5 -14h10v9H5ZM-10 -5V1H10V-5M0 1V6M-8 6H8V15H-8Z" />;
  if (name === 'Load Balancer') return <path d="M-16 0H-5L6 -11H16M10 -16l6 5 -6 5M-5 0L6 11H16M10 6l6 5 -6 5" />;
  if (name === 'Round Robin') return <path d="M-13 -4A14 14 0 0 1 13 -4M13 -12v8H5M13 4A14 14 0 0 1 -13 4M-13 12V4H-5" />;
  if (name === 'Least Connections') return <path d="M-15 -10H14M-15 0H4M-15 10H-6M7 7l4 4 6 -8" />;
  if (name === 'Monitoring' || name === 'Health Check') return <path d="M-16 0h7l5 -13 7 26 5 -13h8" />;
  if (name === 'System Design') return <path d="M-6 -15H6V-6H-6ZM0 -6V1H-11V6M0 1H11V6M-16 6H-6V15H-16ZM6 6H16V15H6Z" />;
  if (name === 'Queue') return <path d="M-15 -5h7V5h-7ZM-4 -5h7V5h-7ZM7 -5h7V5H7Z" />;
  if (name === 'Rate Limiting' || name === 'Capacity') return <path d="M-15 8a15 15 0 0 1 30 0M0 8l8 -13" />;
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
    <g transform={name === 'Response' || name === 'HTTP response' ? 'scale(-1 1)' : undefined}>
      <path d="M-16 -6l8 -4 8 4V5l-8 4 -8 -4ZM-16 -6l8 4 8 -4M-8 -2V9M3 0H16M10 -6l6 6 -6 6" />
    </g>
  );
}

export function Takeaways({ id, portrait, terms, targets, stagger = 0.12 }: {
  stagger?: number;
  id: string; portrait: boolean; terms: readonly Entry[]; targets?: Record<string, Point> | undefined;
}) {
  const recap = Boolean(targets);
  return (
    <g>
      {terms.map(({ name, meaning, shot }, i) => {
        if (id.localeCompare(shot, 'en', { numeric: true }) < 0) return null;
        const pop = id === shot;
        const gather = recap && id.endsWith('.1');
        const dock = slot(i, portrait);
        const target = targets?.[name] ?? dock;
        const origin = gather ? dock : target;
        const ink = name === 'Response' || name === 'HTTP response' ? mint : name === 'Database' ? amber : cyan;
        const move = stagger * i;
        return (
          <g key={name} data-bubble={pop ? name : undefined} data-slot={pop ? i : undefined} transform={`translate(${origin.join(' ')})`} opacity={pop ? 0 : 1}>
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
              {name.length > 13 && name.includes(' ') ? (
                <text x="17" y="-3" fontWeight="650" fontSize="20" fill={ink}>{name.slice(0, name.indexOf(' '))}<tspan x="17" dy="21">{name.slice(name.indexOf(' ') + 1)}</tspan></text>
              ) : (
                <text x="17" y="9" fontWeight="650" fontSize={Math.min(28, 222 / name.length)} fill={ink}>{name}</text>
              )}
            </g>
          </g>
        );
      })}
    </g>
  );
}

