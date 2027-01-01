import { Reveal } from './Motion';
import { amber, cyan, mint, Sneaker, white } from './Objects';
import { Flight, Until, red } from './ProductArt';
import { Device, Envelope, Fault, Place, SwitchAt, Tag } from './StoreArt';
import { parts, trips, travel, shortTrips, type Part } from './orientation';

type Point = [number, number];
type Layout = Record<Part, Point>;
const wide: Layout = {
  phone:[128,343], dns:[329,182], cdn:[329,490], lb:[329,343],
  a:[563,343], b:[563,190], c:[563,495], cache:[807,312],
  db:[1120,201], copy:[1120,405], queue:[763,490], worker:[957,490], pay:[825,157],
};
const tall: Layout = {
  phone:[360,334], dns:[105,333], cdn:[615,333], lb:[360,526],
  a:[360,680], b:[112,680], c:[608,680], cache:[360,822],
  db:[595,829], copy:[595,987], queue:[295,982], worker:[97,982], pay:[113,828],
};
const entry: Record<Part,[string,number]> = {
  phone:['02.1',0], a:['02.1',.4], dns:['03.1',6], db:['04.1',.3],
  b:['05.1',6.5], c:['05.1',8], lb:['05.2',.3], copy:['06.2',1.6],
  cache:['07.1',6.6], cdn:['08.1',4.6], queue:['09.1',6.4], worker:['09.1',11.4], pay:['10.1',.4],
};
const servers: Part[] = ['a','b','c'];
const links: [Part,Part][] = [
  ['phone','dns'],['phone','cdn'],['phone','lb'],['lb','a'],['lb','b'],['lb','c'],
  ['a','db'],['b','db'],['c','db'],['db','copy'],['c','copy'],['a','cache'],
  ['a','pay'],['a','queue'],['queue','worker'],
];

// A common trunk keeps all three servers connected without running lines through the cache.
function route(layout: Layout, from: Part, to: Part) {
  const [x,y] = layout[from], [u,v] = layout[to];
  const vertical = layout === tall;
  let via = '';
  if (to === 'db' && servers.includes(from)) {
    via = vertical ? 'L'+x+' 766H548' : 'L666 '+y+'V238H1005';
  } else if ((from === 'c' && to === 'copy') || (from === 'copy' && to === 'c')) {
    via = vertical ? 'L695 761V954' : 'L683 405';
    if (vertical && from === 'copy') via = 'L695 954V761';
  } else if (vertical && to === 'copy' && from === 'a') via = 'L487 763V962';
  else if (vertical && to === 'queue') via = 'L228 769V924';
  else if (!vertical && to === 'queue') via = 'L694 454';
  else if (vertical && to === 'pay') via = 'L225 746';
  return 'M'+x+' '+y+via+'L'+u+' '+v;
}

const focus: Record<string, Part[]> = {
  '03.1':['phone','dns','a'], '04.1':['phone','a','db'],
  '05.1':['phone',...servers], '05.2':['phone','lb',...servers], '05.3':['phone','lb',...servers],
  '06.1':[...servers,'db'], '06.2':[...servers,'db','copy'],
  '07.1':['phone','lb','a','cache','db'], '08.1':['phone','cdn'],
  '09.1':['phone','lb','a','queue','worker'], '10.1':['a','pay','db','copy'],
};

function Load({ at, duration }: { at: number; duration: number }) {
  return <Reveal at={at}>
    <rect x="-65" y="-12" width="130" height="24" rx="6" fill="#0c2834" stroke={red}/>
    <rect x="-60" y="-7" height="14" rx="3" fill={red} width="0">
      <animate attributeName="width" from="0" to="120" begin={at+'s'} dur={duration+'s'} fill="freeze"/>
    </rect>
  </Reveal>;
}

function Marker({ part, id, short, scale }: { part: Part; id: string; short: boolean; scale: number }) {
  const fail = id === '05.3' && part === 'b' ? 2.8 : id === '10.1' && part === 'db' ? 5 : undefined;
  const restart = id === '04.1' && part === 'a';
  const promote = id === '10.1' && part === 'copy';
  const name = part === 'a' && ((id >= '02.1' && id < '05.1') || id === '12.3') ? 'Server'
    : part === 'db' && id >= '04.1' && id < '06.2' ? 'Database' : parts[part];
  const offset = part === 'phone' ? 115 : part === 'queue' ? 44 : 63;
  const label = (value: string, color = white) => <text y="8" fontSize="21" fontWeight="700" fill={color}
    stroke="#04111c" strokeWidth="6" paintOrder="stroke">{value}</text>;
  return <>
    <g>
      {fail && <set attributeName="opacity" to=".2" begin={fail+'s'} fill="freeze"/>}
      {restart && <set attributeName="opacity" to=".15" begin="2.3s" dur="2.7s"/>}
      <g transform={'scale('+scale+')'}><Device part={part} id={id} short={short}/></g>
    </g>
    {fail && <Reveal at={fail}><Fault/></Reveal>}
    {restart && <Until at={5}><Reveal at={2.3}><Tag label="Restarting" color={amber}/></Reveal></Until>}
    {part !== 'pay' && <Place x={0} y={offset*scale}>
      {promote ? <SwitchAt at={8.4} before={label(name)}>{label('New Primary',mint)}</SwitchAt> : label(name)}
    </Place>}
    {id === '04.1' && part === 'db' && <Place x={0} y={147}><Reveal at={1.65}><Tag label="Stock · Orders" size={21} color={mint}/></Reveal></Place>}
    {id === '05.1' && part === 'a' && <Until at={6.5}><Place x={0} y={-76}><Load at={3} duration={2}/></Place></Until>}
    {id === '06.1' && part === 'db' && <Load at={1} duration={3.6}/>}
    {id === '09.1' && part === 'worker' && <Reveal at={15.5}><Tag label="Sent" color={mint}/></Reveal>}
    {id === '10.1' && part === 'copy' && <Reveal at={8.4}><Tag label="Write" color={mint} size={20}/></Reveal>}
  </>;
}

export function StoreMap({ id, portrait, short }: { id: string; portrait: boolean; short: boolean }) {
  const overview = id.startsWith('01.') || id === '12.1';
  const simple = id === '02.1' || id === '12.3';
  const stage = overview ? '12.1' : simple ? '02.1' : id;
  const base = portrait ? tall : wide;
  const layout: Layout = simple ? {
    ...base, phone:portrait ? [360,437] : [295,340], a:portrait ? [360,857] : [952,338],
  } : base;
  const nodes = (Object.keys(parts) as Part[]).filter(part =>
    entry[part][0] <= stage && (!short || ['phone','lb',...servers].includes(part)));
  const at = (part: Part) => entry[part][0] === id ? entry[part][1] : 0;
  const active = (part: Part) => !focus[id] || focus[id].includes(part);
  const paths = (short && shortTrips[id]) || trips[id] || [];
  const edges = links.filter(([from,to]) => nodes.includes(from) && nodes.includes(to));
  if (!nodes.includes('lb')) edges.push(['phone','a']);
  return <>
    {edges.map(([from,to]) => <Reveal at={Math.max(at(from),at(to))} key={from+to} rise={0}>
      <path d={route(layout,from,to)} fill="none" stroke={cyan} strokeWidth="2.6" strokeDasharray="7 7"
        opacity={active(from) && active(to) ? .48 : .12}/>
    </Reveal>)}
    {paths.map(([start,from,to,reply],i) => {
      const path = route(layout,from,to);
      const [x,y] = layout[to];
      return <g key={i}>
        <path d={path} opacity="0" stroke={reply ? mint : cyan} strokeWidth="4" fill="none">
          <set attributeName="opacity" to=".85" begin={start+'s'} dur={travel+'s'}/>
        </path>
        {from === 'cdn' || to === 'queue' || from === 'queue' ? <g opacity="0">
          <set attributeName="opacity" to="1" begin={start+'s'} dur={travel+'s'}/>
          <animateMotion path={path} begin={start+'s'} dur={travel+'s'}/>
          {from === 'cdn' ? <g transform="scale(.56)"><Sneaker/></g> : <Envelope/>}
        </g> : <Flight path={path} at={start} duration={travel} reply={reply ?? false}/>}
        <circle cx={x} cy={y} opacity="0" fill="none" stroke={reply ? mint : cyan} strokeWidth="3">
          <animate attributeName="r" from="34" to="88" begin={start+travel+'s'} dur=".6s"/>
          <animate attributeName="opacity" from=".9" to="0" begin={start+travel+'s'} dur=".6s"/>
        </circle>
      </g>;
    })}
    {nodes.map(part => {
      const [x,y] = layout[part];
      const scale = simple ? (part === 'phone' ? 1.85 : 2.18) : !portrait && stage < '05.1' ? 1.24 : 1;
      return <g key={part} opacity={active(part) ? 1 : .32}>
        <Place x={x} y={y}>
          <Reveal at={at(part)} rise={at(part) ? 16 : 0}><Marker part={part} id={id} short={short} scale={scale}/></Reveal>
        </Place>
      </g>;
    })}
    {simple && <Place x={portrait ? 360 : 640} y={portrait ? 695 : 252}>
      <Reveal at={short ? 3 : 5}>
        <SwitchAt at={short ? 5.5 : id === '12.3' ? 9 : 10} before={<Tag label={portrait ? 'Request ↓' : 'Request →'} />}>
          <Tag label={portrait ? 'Response ↑' : '← Response'} color={mint}/>
        </SwitchAt>
      </Reveal>
    </Place>}
  </>;
}
