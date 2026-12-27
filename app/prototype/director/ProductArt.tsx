import type { ReactNode } from 'react';
import { PhoneFrame, Sneaker, Database, amber, cyan, mint, white } from './Objects';
import { Ground } from '../Art';
import { Reveal } from './Motion';
import { pricing } from './products';

export type Shot = { id: string; portrait: boolean; short: boolean };
export const red = '#ff948a';
export const panel = '#061c27';
export const edge = '#316071';

export function Heading({ portrait, label, title }: { portrait: boolean; label: string; title: string }) {
  return <g transform={portrait ? 'translate(360 155)' : 'translate(54 54)'} textAnchor={portrait ? 'middle' : 'start'}>
    <text fontSize="20" fill={cyan} letterSpacing="3">{label}</text>
    <text y="54" fontSize={Math.min(portrait ? 39 : 44, (portrait ? 1060 : 1170) / title.length)} fontWeight="750">{title}</text>
  </g>;
}

export function Until({ at, children }: { at: number | undefined; children: ReactNode }) {
  if (at === undefined) return <>{children}</>;
  return <g>
    <set attributeName="visibility" to="hidden" begin={at+'s'} fill="freeze" />
    {children}
  </g>;
}

export function Ink({ at, d, color = amber }: { at: number; d: string; color?: string }) {
  return <path d={d} fill="none" stroke={color} strokeWidth="4.5" strokeLinecap="round"
    pathLength="1" strokeDasharray="1 1" strokeDashoffset="1">
    <animate attributeName="stroke-dashoffset" from="1" to="0" begin={at+'s'} dur=".6s" fill="freeze" />
  </path>;
}

export function Flight({ at, path, duration, reply = false, hold = false }: {
  at: number; path: string; duration: number; reply?: boolean; hold?: boolean;
}) {
  return <g opacity="0">
    <set attributeName="opacity" begin={at+'s'} dur={hold ? 'indefinite' : duration+'s'} to="1" />
    <animateMotion path={path} begin={at+'s'} dur={duration+'s'} fill="freeze" />
    <Packet reply={reply} />
  </g>;
}

export function Packet({ reply = false }: { reply?: boolean }) {
  const color = reply ? mint : cyan;
  return <g>
    <circle r="36" fill={color} opacity=".13" />
    <path d="M0 -23L21 -11V11L0 23L-21 11V-11ZM-21 -11L0 0L21 -11M0 0V23"
      stroke={color} strokeWidth="3" fill="#092d3a" strokeLinejoin="round" />
  </g>;
}

export function RecordStore({ children }: { children?: ReactNode }) {
  return <g>
    <g transform="translate(0 45)"><Ground radius={117} active /><Database open={false} price="" /></g>
    {children && <>
      <rect x="-128" y="-71" width="256" height="110" rx="11" fill="#071d29" stroke={cyan} strokeWidth="2" />
      <text y="-38" fontSize="23" fill={cyan}>Vision One</text>
      {children}
    </>}
  </g>;
}

export function Price({ amount, ring }: { amount: number; ring?: number | undefined }) {
  const color = amount === pricing.before ? amber : mint;
  return <g transform="translate(0 110)">
    <rect x="-113" y="-39" width="226" height="78" rx="14" fill={color} fillOpacity=".09" />
    <text y="19" fontSize="56" fill={color} fontWeight="800">${amount}</text>
    {ring !== undefined && <Ink at={ring} color={color}
      d="M51 -38C-2 -62 -116 -36 -102 9S62 58 98 12S24 -55 -15 -44" />}
  </g>;
}

export function ProductPhone({ name, children, admin = false }: {
  name: string; children: ReactNode; admin?: boolean;
}) {
  return <>
    <text y="-222" fontWeight="700" fontSize="35" fill={admin ? amber : white}>{name}</text>
    <PhoneFrame focus>
      <text y="-91" fontSize="26" fill={admin ? amber : white}>{admin ? 'Edit price' : 'Vision One'}</text>
      <g transform="translate(0 -16) scale(1.14)"><Sneaker /></g>
      {children}
    </PhoneFrame>
  </>;
}

export function Banner({ children, at = 0, color = mint }: {
  children: string; at?: number; color?: string;
}) {
  const w = Math.min(1070, Math.max(285, children.length * 19 + 82));
  return <Reveal at={at} rise={at ? 10 : 0}>
    <rect x={-w/2} y="-37" width={w} height="74" rx="16" fill={panel} stroke={color} strokeWidth="2" />
    <text y="10" fontSize="29" fill={color} fontWeight="650">{children}</text>
  </Reveal>;
}
