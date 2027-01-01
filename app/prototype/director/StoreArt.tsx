import type { ReactNode } from 'react';
import { Ground } from '../Art';
import { Splitter } from './Architecture';
import { Reveal } from './Motion';
import { ResolverIcon } from './NetworkArt';
import { PhoneFrame, Sneaker, amber, cyan, mint, white } from './Objects';
import { Server } from './OrientationMap';
import { RecordStore, Until, panel, red } from './ProductArt';
import type { Part } from './orientation';

export function Place({ x, y, scale = 1, children }: {
  x: number; y: number; scale?: number; children: ReactNode;
}) {
  return <g transform={'translate('+x+' '+y+') scale('+scale+')'}>{children}</g>;
}

export function SwitchAt({ at, before, children }: { at: number; before: ReactNode; children: ReactNode }) {
  return <><Until at={at}>{before}</Until><Reveal at={at}>{children}</Reveal></>;
}

export function Tag({ label, color = cyan, size = 24 }: { label: string; color?: string; size?: number }) {
  const w = label.length * size * .61 + 40;
  return <g>
    <rect x={-w/2} y={-size} width={w} height={size*2} rx={size*.55} fill={panel} stroke={color} strokeOpacity=".7" strokeWidth="2"/>
    <text y={size*.33} fill={color} fontSize={size} fontWeight="700">{label}</text>
  </g>;
}

export function Fault() {
  return <g stroke={red} strokeWidth="8" strokeLinecap="round">
    <circle r="42" fill="#2a121b" strokeWidth="3"/>
    <path d="M-18 -18L18 18M-18 18L18 -18"/>
  </g>;
}

export function StorePhone({ id, short }: { id: string; short: boolean }) {
  const catalog = id === '02.1' || id === '12.3';
  const sale = id === '01.2', paid = id === '09.1', photo = id === '08.1';
  const button = (label: string, color = cyan) => <Place x={0} y={109}><Tag label={label} color={color} size={24}/></Place>;
  return <PhoneFrame focus>
    <text y="-84" fontSize="27">Vision One</text>
    <Reveal at={photo && !short ? 11.2 : 0} rise={0}><Place x={0} y={-9} scale={1.24}><Sneaker/></Place></Reveal>
    {catalog ? <SwitchAt at={short ? 6.45 : id === '12.3' ? 9.95 : 10.95} before={button('View Catalog')}>
      {button('$100',mint)}
    </SwitchAt> : sale || paid ? <SwitchAt at={sale ? 7 : 3} before={button('Pay $100')}>{button('Paid',mint)}</SwitchAt>
      : button('$100',mint)}
    {(catalog || sale) && <g opacity="0" fill="none" stroke={amber} strokeWidth="5">
      <set attributeName="opacity" to="1" begin={(sale ? 6.6 : short ? 2.8 : 4.75)+'s'} dur=".5s"/>
      <circle cy="110" r="32"/>
    </g>}
  </PhoneFrame>;
}

function Cache() {
  return <g>
    <Place x={0} y={32}><Ground radius={64} active/></Place>
    <g fill="#10313e" stroke={amber} strokeWidth="3" strokeLinejoin="round">
      {[18,0,-18].map(y => <path key={y} transform={'translate(0 '+y+')'} d="M-54 0L0 -25L54 0L0 25Z"/>)}
      <path d="M6 -47L-19 -14H-3L-9 10L21 -25H4Z" fill={amber} stroke="#533e15" strokeWidth="2"/>
    </g>
  </g>;
}

export function Envelope() {
  return <g stroke={mint} strokeWidth="3" fill="#0b2d35" strokeLinejoin="round">
    <path d="M-38 -26H38V25H-38ZM-38 -26L0 2L38 -26M-38 25L-10 -5M38 25L10 -5"/>
  </g>;
}

export function Device({ part, id = '', short = false }: { part: Part; id?: string; short?: boolean }) {
  switch (part) {
    case 'phone': return <g transform="scale(.44)"><StorePhone id={id} short={short}/></g>;
    case 'dns': return <g transform="scale(.57)"><ResolverIcon/></g>;
    case 'lb': return <Splitter/>;
    case 'a': case 'b': case 'c': return <Server/>;
    case 'db': case 'copy': return <g transform="scale(.5)"><RecordStore/></g>;
    case 'cache': return <Cache/>;
    case 'cdn': return <>
      <path d="M-54 23L0 -43L54 23Z" stroke={cyan} strokeDasharray="5 5" strokeWidth="3" fill="none"/>
      {[-54,0,54].map(x => <circle key={x} cx={x} cy={x ? 23 : -43} r="12" stroke={mint} strokeWidth="3" fill={panel}/>)}
      <rect x="-39" y="-23" width="78" height="56" rx="8" fill={panel} stroke={cyan} strokeWidth="2"/>
      <Place x={0} y={5} scale={.43}><Sneaker/></Place>
    </>;
    case 'pay': return <g>
      <rect x="-71" y="-42" width="142" height="84" rx="12" fill={panel} stroke={cyan} strokeWidth="3"/>
      <path d="M-70 -26H70" stroke={cyan} strokeWidth="7"/>
      <text y="1" fontSize="22" fontWeight="750" fill={white}>Payment<tspan x="0" dy="25">Gateway</tspan></text>
    </g>;
    case 'queue': return <g>
      <path d="M-60 -25H60M-60 25H60" stroke={cyan} strokeWidth="3"/>
      {[-39,0,39].map((x,i) => <Place key={x} x={x} y={0} scale={.42}>
        {id === '09.1' ? i === 2
          ? <Until at={12}><Reveal at={8.45}><Envelope/></Reveal></Until>
          : <rect x="-38" y="-26" width="76" height="51" stroke={cyan} strokeWidth="3" strokeDasharray="6 6" fill="none"/>
          : <Envelope/>}
      </Place>)}
    </g>;
    case 'worker': return <><Server/><Place x={27} y={7} scale={.8}>
      <Reveal at={id === '09.1' ? 12.95 : 0} rise={0}><Envelope/></Reveal>
    </Place></>;
  }
}
