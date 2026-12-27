import type { ReactNode } from 'react';
import { Ground, Rack } from '../Art';
import { PhoneFrame, Sneaker, amber, cyan, mint, white } from './Objects';
import { Reveal } from './Motion';
import { Banner, Flight, Until, edge, panel, red } from './ProductArt';
import { domain } from './internet';

export function Board({ portrait, children }: { portrait: boolean; children: ReactNode }) {
  return <g transform={portrait ? 'translate(360 586) scale(.59)' : 'translate(640 348)'}>{children}</g>;
}

export function Caption({ portrait, at = 0, children, color = mint }: {
  portrait: boolean; at?: number; children: string; color?: string;
}) {
  const scale = Math.min(1, (portrait ? 620 : 860) / (children.length * 19 + 82));
  return <g transform={`translate(${portrait ? '360 993' : '640 610'}) scale(${scale})`}>
    <Banner at={at} color={color}>{children}</Banner>
  </g>;
}

export function Card({ w, h, stroke = edge }: { w: number; h: number; stroke?: string }) {
  return <rect x={-w/2} y={-h/2} width={w} height={h} rx="18" fill={panel} stroke={stroke} strokeWidth="2" />;
}

export function BrowserPhone({ name, ready, failed, children }: {
  name: string; ready?: number | undefined; failed?: number | undefined; children?: ReactNode;
}) {
  const at = ready ?? failed;
  return <g>
    <text y="-218" fontSize="38" fontWeight="700">{name}</text>
    <PhoneFrame focus>
      <rect x="-123" y="-119" width="246" height="44" rx="11" fill="#0c3040"/>
      <text y="-90" fontSize="20" fill={cyan}>{domain}</text>
      <Until at={at}>{children ?? <text y="53" fontSize="26" fill={cyan}>Connecting…</text>}</Until>
      {ready !== undefined && <Reveal at={ready} rise={0}>
        <g transform="translate(0 8) scale(1.08)"><Sneaker /></g>
        <text y="95" fontSize="28">Vision One</text>
        <text y="143" fontSize="27" fill={mint}>Page loaded</text>
      </Reveal>}
      {failed !== undefined && <Reveal at={failed} rise={0}>
        <circle cy="18" r="50" fill="#381f29" stroke={red} strokeWidth="3"/>
        <path d="M-18 0L18 36M18 0L-18 36" stroke={red} strokeWidth="8" strokeLinecap="round"/>
        <text y="110" fontSize="31" fill={red}>Connection</text>
        <text y="144" fontSize="31" fill={red}>failed</text>
      </Reveal>}
    </PhoneFrame>
  </g>;
}

export function Host({ ip, offline = false, name = 'Vision Store' }: { ip: string; offline?: boolean; name?: string }) {
  return <g>
    <g transform="translate(0 47) scale(.84)" opacity={offline ? .33 : 1}>
      <Ground radius={120} active={!offline} /><Rack busy={!offline} />
    </g>
    {offline && <path d="M-62 -78L62 54M62 -78L-62 54" stroke={red} strokeWidth="7" strokeLinecap="round" />}
    <text y="-132" fontSize="27" fill={offline ? red : white}>{name}</text>
    <text y="147" fontSize="30" fontWeight="700" fill={offline ? red : mint}>{ip}</text>
  </g>;
}

export function Arrow({ at, y, label, reply = false, duration = 1.4 }: {
  at: number; y: number; label: string; reply?: boolean; duration?: number;
}) {
  const color = reply ? mint : cyan;
  return <g transform={`translate(0 ${y})`}>
    <Reveal at={at}>
      <text y="-18" fontSize="28" fill={color}>{label}</text>
      <path transform={reply ? 'scale(-1 1)' : undefined} d="M-299 0H299M281 -11L299 0L281 11" stroke={color} strokeWidth="3" fill="none" />
    </Reveal>
    <Flight at={at} path={reply ? 'M299 0H-299' : 'M-299 0H299'} duration={duration} reply={reply} />
  </g>;
}

export function ResolverIcon() {
  return <g transform="translate(0 -12)">
    <g transform="translate(0 58)"><Ground radius={86} active /></g>
    <g stroke={cyan} strokeWidth="3" fill="none">
      <circle r="67" fill="#072c3c" />
      <ellipse rx="31" ry="67" />
      <path d="M-67 0H67M-57 -34H57M-57 34H57" />
    </g>
    <circle cx="42" cy="23" r="37" fill={panel} stroke={amber} strokeWidth="6" />
    <path d="M70 50L101 81" stroke={amber} strokeWidth="10" strokeLinecap="round" />
  </g>;
}
