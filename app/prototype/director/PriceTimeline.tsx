import { amber, cyan, mint, white } from './Objects';
import { Reveal } from './Motion';
import { mapLayout, type Point } from './VisionStoreMap';
import { Server } from './OrientationMap';
import { pricing, priceClock } from './products';
import { Banner, Flight, Heading, Ink, Price, ProductPhone, RecordStore, Until, edge, panel, type Shot } from './ProductArt';

const { before, promo, andi, alex, sale } = pricing;
const later = '$' + promo;
const earlier = '$' + before;

function Pair({ id, portrait, short }: Shot) {
  const cold = id === '01.1' || id === '01.2';
  const intro = id === '01.2';
  const guess = id === '05.3';
  const t = priceClock(short);
  const cx = portrait ? 360 : 640;
  const cy = portrait ? (guess ? 477 : 567) : cold ? 398 : 315;
  const dx = portrait ? 183 : cold ? 309 : 373;
  const stampX = portrait ? dx : 226;
  const scale = portrait ? (guess ? .87 : 1.02) : cold ? 1.14 : .75;
  const lineY = portrait ? 889 : 514;
  return <>
    <Heading portrait={portrait} label={cold ? 'VISION STORE   /   '+alex : 'VISION STORE   /   PROMO'}
      title={cold ? 'Same product. Two prices.' : guess ? 'Did Andi’s price change?' : 'When did each response arrive?'} />
    {cold && !portrait && <g transform="translate(640 372)">
      <path d="M-136 0H136" stroke={edge} strokeWidth="2" strokeDasharray="5 8" />
      <circle r="56" stroke={cyan} strokeWidth="2" fill={panel} />
      <text y="17" fontSize="52" fill={cyan}>≠</text>
    </g>}
    {['Andi','Alex'].map((name,i) => {
      const x = cx + (i ? dx : -dx);
      const price = i ? promo : before;
      const color = i ? mint : amber;
      const reveal = i ? t.alex : t.andi;
      return <g key={name}>
        <g transform={`translate(${x} ${cy}) scale(${scale})`}>
          <ProductPhone name={name}>
            {cold ? <Price amount={price} ring={intro ? 0 : i ? t.second : t.first} /> :
              <>
                <Until at={guess ? undefined : reveal}>
                  <text y="129" fontSize="54" fill={cyan}>?</text>
                </Until>
                {!guess && <Reveal at={reveal}><Price amount={price} /></Reveal>}
              </>}
          </ProductPhone>
        </g>
        {!cold && !guess && <g transform={`translate(${x} ${cy + scale*110})`}>
          <Reveal at={reveal} rise={0}>
            <g>
              <animateTransform attributeName="transform" type="translate" from="0 0"
                to={`${(i ? 1 : -1)*(stampX-dx)} ${lineY + 50 - cy - scale*110}`} begin={reveal+'s'} dur="1s" fill="freeze"
                calcMode="spline" keyTimes="0;1" keySplines=".35 0 .18 1" />
              <rect x="-124" y="-30" width="248" height="60" rx="12" fill={panel} stroke={color} strokeWidth="2" />
              <text y="10" fontSize="29" fontWeight="700" fill={color}>{i ? alex : andi} · ${price}</text>
            </g>
          </Reveal>
        </g>}
      </g>;
    })}
    {cold ? <g transform={portrait ? 'translate(360 998) scale(.85)' : 'translate(640 663) scale(.8)'}>
      {intro && <>
        <Until at={9}><Banner at={3.8} color={cyan}>Vision Store · Engineer</Banner></Until>
        <Banner at={9}>Client, Server, Request &amp; Response</Banner>
      </>}
      {portrait && !intro && <Banner color={cyan}>{'Vision One · '+alex}</Banner>}
    </g> : guess ? <g transform={portrait ? 'translate(360 765) scale(.78)' : 'translate(640 597)'}>
      <Banner at={short ? 2.5 : 0} color={amber}>{sale+' · Promo price '+later}</Banner>
      {short && <Reveal at={5}><text y="88" fill={white} fontSize="28">Alex opens the catalog after the sale starts</text></Reveal>}
    </g> : <g transform={`translate(${cx} ${lineY})`}>
      <path d={`M${-dx-100} 0H${dx+100}l-13 -9m13 9l-13 9`} fill="none" stroke={cyan}
        pathLength="1" strokeDasharray="1 1" strokeDashoffset="1" strokeWidth="3">
        <animate attributeName="stroke-dashoffset" from="1" to="0" begin={t.lift+'s'} dur="1s" fill="freeze" />
      </path>
      <Reveal at={t.lift}>
        <path d="M0 -36V12" stroke={amber} strokeWidth="4" />
        <text y="-49" fontSize="24" fill={amber}>Promo · {sale}</text>
      </Reveal>
      {[-stampX,stampX].map(x => <circle key={x} cx={x} r="7" fill={cyan} />)}
      <g transform={portrait ? 'translate(0 184) scale(.66)' : 'translate(0 144)'}>
        <Banner at={t.explain}>Same GET /products · Different times</Banner>
      </g>
    </g>}
  </>;
}

function Promo({ id, portrait }: Shot) {
  const edit = id === '05.1';
  const refresh = id === '05.6';
  const cx = portrait ? 360 : 640;
  // Same two client lanes as the shared store map, before load balancing is introduced.
  const map = mapLayout(portrait, 2);
  const server: Point = portrait ? [0, 668] : [0, 342];
  const db: Point = portrait ? [0, 953] : [410, 342];
  const clientPort = (lane: 'A' | 'B'): Point => {
    const [x, y] = map.route(lane).phonePort;
    return portrait ? [x, y+56] : [x, y+(lane === 'A' ? 50 : 93)];
  };
  const path = (from: Point, to: Point) => 'M'+from.join(' ')+'L'+to.join(' ');
  const left: Point = portrait ? [0, 589] : [-96, 342];
  const right: Point = portrait ? [0, 743] : [96, 342];
  const data: Point = portrait ? [0, 833] : [260, 342];
  const andiPath = path(clientPort('A'), left);
  const otherPath = path(clientPort('B'), left);
  const dbPath = path(right, data);
  return <>
    <Heading portrait={portrait} label={'VISION STORE   /   '+(edit ? sale : alex)}
      title={edit ? 'Sarah starts the sale' : refresh ? 'Andi taps Refresh' : 'Alex opens the catalog'} />
    <g transform={`translate(${cx} 0)`}>
      <g stroke={edge} strokeWidth="4" strokeDasharray="9 9" fill="none">
        <path d={andiPath} />
        <path d={otherPath} />
        <path d={dbPath} />
      </g>
      <g transform={`translate(0 ${portrait ? 56 : 50}) ${map.route('A').phone}`}>
        <ProductPhone name="Andi">
          {refresh ? <>
            <Until at={9.5}><Price amount={before} /></Until>
            <Reveal at={9.5}><Price amount={promo} /></Reveal>
            <Until at={2}>
              <rect x="-105" y="-47" width="210" height="65" rx="15" fill="#092936" stroke={cyan} />
              <text y="-4" fontSize="30" fill={cyan}>Refresh</text>
              <Ink at={1} d="M-76 8H77" />
            </Until>
          </> : <Price amount={before} ring={edit ? 10.5 : undefined} />}
        </ProductPhone>
      </g>
      <g transform={`translate(0 ${portrait ? 56 : 93}) ${map.route('B').phone}`}>
        <Reveal at={refresh ? 0 : 1.8} rise={0}>
          <ProductPhone name={edit ? 'Sarah' : 'Alex'} admin={edit}>
            {edit ? <>
              <Until at={5}><Price amount={before} /></Until>
              <Reveal at={5}><Price amount={promo}/></Reveal>
            </> : refresh ? <Price amount={promo} /> : <text y="120" fontSize="26" fill={cyan}>Loading…</text>}
          </ProductPhone>
        </Reveal>
      </g>
      <g transform={`translate(${server.join(' ')})`}>
        <g transform="scale(1.45)"><Server /></g>
        <text x={portrait ? 182 : 0} y={portrait ? 10 : 143} fontSize="27" fill={cyan}>Server</text>
      </g>
      <g transform={`translate(${db.join(' ')}) scale(1.12)`}>
        <text y="129" fontSize="24" fill={cyan}>Database</text>
        <RecordStore>
          {edit && <Until at={8.3}><text y="10" fontSize="37" fill={amber}>{earlier}</text></Until>}
          <Reveal at={edit ? 8.3 : 0} rise={0}><text y="10" fontSize="37" fill={mint}>{later}</text></Reveal>
        </RecordStore>
      </g>
      {edit ? <>
        <Flight at={6.5} path={otherPath} duration={.9} />
        <Flight at={7.4} path={dbPath} duration={.9} />
      </> : refresh ? <>
        <Flight at={2} path={andiPath} duration={1.5} />
        <Flight at={4} path={dbPath} duration={1.3} />
        <Flight at={6.3} path={path(data,right)} duration={1.2} reply />
        <Flight at={8} path={path(left,clientPort('A'))} duration={1.5} reply />
      </> : <>
        <Flight at={3.5} path={otherPath} duration={2} />
        <Flight at={5.5} path={dbPath} duration={1.4} />
        <Flight at={7.1} path={path(data,right)} duration={1.4} reply />
      </>}
    </g>
    <g transform={portrait ? 'translate(360 1166) scale(.76)' : 'translate(640 602)'}>
      {edit ? <Banner at={8.3}>{'Price saved · '+later}</Banner> : refresh ? <>
        <Until at={10}><Banner at={2} color={cyan}>GET /products</Banner></Until>
        <Banner at={10}>{'Andi '+later+' · Alex '+later}</Banner>
      </> : <Banner at={7.1} color={cyan}>GET /products</Banner>}
    </g>
  </>;
}

function Snapshot({ portrait, short }: Shot) {
  const t = priceClock(short);
  return <>
    <Heading portrait={portrait} label="REPLAY   /   VISION STORE" title="Response = snapshot in time" />
    <g transform={portrait ? 'translate(360 485) scale(.73)' : 'translate(640 365)'}>
      <g transform="translate(-235 0) scale(.94)">
        <ProductPhone name="Andi"><Price amount={before}/></ProductPhone>
      </g>
      <g transform="translate(242 0) scale(1.25)">
        <RecordStore>
          <Until at={t.change}><text y="10" fontSize="37" fill={amber}>{earlier}</text></Until>
          <Reveal at={t.change}><text y="10" fontSize="37" fill={mint}>{later}</text></Reveal>
        </RecordStore>
        <text y="-139" fontSize="24">Database</text>
      </g>
      <Reveal at={t.snapshot}>
        <path d="M-65 -148V140" stroke={edge} strokeDasharray="8 9" strokeWidth="3" />
        <Reveal at={t.change}><text x="242" y="170" fill={cyan} fontSize="27">Promo · {sale}</text></Reveal>
      </Reveal>
    </g>
    <g transform={portrait ? 'translate(360 773) scale(.72)' : 'translate(640 642)'}>
      <Banner at={t.snapshot} color={amber}>{'Response at '+andi+' · '+earlier}</Banner>
    </g>
  </>;
}

export function PriceTimeline(shot: Shot) {
  if (shot.id === '05.5') return <Snapshot {...shot} />;
  if (shot.id === '05.1' || shot.id === '05.2' || shot.id === '05.6') return <Promo {...shot} />;
  return <Pair {...shot} />;
}
