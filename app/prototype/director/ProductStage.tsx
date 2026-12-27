import { Reveal } from './Motion';
import { amber, cyan, mint, white, PhoneFrame, Sneaker } from './Objects';
import { Server } from './OrientationMap';
import { Takeaways } from './Takeaways';
import { ProductFlow } from './ProductFlow';
import { PriceTimeline } from './PriceTimeline';
import { Banner, Flight, Heading, Ink, ProductPhone, Price, Until, edge, panel, red, type Shot } from './ProductArt';
import { fmt, interval, pricing, products, requests, viewers } from './products';
import type { Beat } from './episode';

function People({ portrait }: Shot) {
  return <>
    <Heading label="VISION STORE" title="Who uses the store?" portrait={portrait} />
    <g transform={portrait ? 'translate(360 510) scale(.62)' : 'translate(640 372)'}>
      {['Andi', 'Alex', 'Sarah'].map((name,i) => <g key={name} transform={`translate(${(i-1)*385} 0) scale(.88)`}>
        <Reveal at={[7.5, 8.3, 10][i]!}>
          <ProductPhone name={name} admin={i === 2}>
            <text y="113" fontSize="28" fill={i === 2 ? amber : cyan}>{i === 2 ? 'Manager' : 'Shopper'}</text>
          </ProductPhone>
        </Reveal>
      </g>)}
      <Until at={7.5}>
        <g transform="scale(2.65)"><Sneaker /></g>
        <text y="196" fontSize="34" fill={mint}>Vision One</text>
      </Until>
    </g>
  </>;
}

function DataAndView({ portrait, id }: Shot) {
  const debug = id === '06.4';
  return <>
    <Heading portrait={portrait} label={debug ? 'DEBUGGING' : 'SYSTEM DESIGN'} title={debug ? 'Check the last response' : 'Same data, different layouts'} />
    <g transform={portrait ? 'translate(360 564) scale(.59)' : 'translate(640 368)'}>
      <g transform="translate(-292 0)">
        <Reveal at={debug ? .1 : 2}>
          <rect x="-242" y="-121" width="484" height="242" rx="20" fill={panel} stroke={cyan} strokeWidth="2"/>
          <text y="-63" fontSize="26" fill={cyan}>HTTP response</text>
          <path d="M-197 -35H197" stroke={edge} strokeWidth="2"/>
          <text y="12" fontSize="28">"name": "Vision One"</text>
          <Reveal at={debug ? 5 : 2}><text y="72" fontSize="31" fill={amber}>"price": {pricing.before}</text></Reveal>
        </Reveal>
      </g>
      <path d="M-25 0H100l-15 -10m15 10l-15 10" fill="none" stroke={mint} strokeWidth="4"/>
      <g transform="translate(323 0) scale(.88)">
        <Reveal at={debug ? 0 : 4} rise={0}>
          <ProductPhone name={debug ? 'Andi' : 'Browser'}>
            <Price amount={pricing.before} ring={debug ? 8.5 : undefined}/>
          </ProductPhone>
        </Reveal>
        {!debug && <Reveal at={6}>
          <rect x="-127" y="-131" width="254" height="303" fill="#06131b" />
          <text y="-85" fontSize="26">Vision One</text>
          <text y="-22" fontSize="45" fill={amber}>${pricing.before}</text>
          <g transform="translate(0 77) scale(1.18)"><Sneaker /></g>
        </Reveal>}
      </g>
      <g transform="translate(0 264)">
        {debug ? <Banner at={8.5}>Displayed price matches the response</Banner>
          : <Banner at={13}>Web and mobile can use the same data</Banner>}
      </g>
    </g>
  </>;
}

// Rehearsal cards for the separate live screen capture. Never substitute made-up API values.
function ToolInsert({ id, portrait }: Shot) {
  const insert = products.inserts![id]!;
  const terminal = insert.source === 'Terminal';
  const status = id === '06.1';
  return <>
    <Heading portrait={portrait} label="SCREEN CAPTURE   /   DUMMYJSON" title={terminal ? 'Terminal' : 'DevTools · Network'} />
    <g transform={portrait ? 'translate(360 556) scale(.62)' : 'translate(640 370)'}>
      <rect x="-545" y="-177" width="1090" height="354" rx="19" fill="#03121c" stroke={edge} strokeWidth="2" />
      <text x="-488" y="-114" textAnchor="start" fontSize="23" fill={cyan}>{terminal ? 'GET   /products/1' : 'Network  →  Fetch/XHR'}</text>
      <path d="M-488 -80H488" stroke={edge} />
      {terminal ? <>
        <Reveal at={status ? 3 : 3.2}><text fontSize="25" fill={white}>{insert.command}</text></Reveal>
        <Reveal at={status ? 9 : 0} rise={0}>
          <text y="99" fontSize="30" fill={mint}>Look for · HTTP/2 200</text>
          {!status && <Ink at={.3} d="M84 62C-67 49 -72 122 84 118S229 53 72 62" />}
        </Reveal>
        {!status && <>
          <Ink at={4.4} d="M255 12h75" color={cyan}/>
          <Ink at={5.4} d="M360 12h75"/>
        </>}
      </> : <>
        <Reveal at={5.5}><text y="-17" fontSize="30">Reload the page · Select /products/1</text></Reveal>
        <Reveal at={10}><text y="56" fontSize="30" fill={mint}>Headers → Method &amp; status</text></Reveal>
        <Reveal at={13}><text y="120" fontSize="30" fill={cyan}>Response → JSON body</text></Reveal>
      </>}
    </g>
  </>;
}

function Choice({ portrait, id }: Shot) {
  const decision = id === '07.4';
  const rows: [number,string,string][] = [
    [1.8, 'Decision', 'No auto-refresh in catalog'],
    [4.7, 'Why', fmt(requests)+' requests/s for rarely changing data'],
    [10, 'Cost', 'Stale price until refresh'],
    [16, 'Guard', 'Checkout re-reads price on the server'],
  ];
  return <>
    <Heading portrait={portrait} label="SYSTEM DESIGN" title={decision ? 'Vision Store · Catalog pricing' : 'How fresh should the data be?'} />
    {decision ? <g transform={portrait ? 'translate(360 620) scale(.61)' : 'translate(563 364) scale(.91)'}>
      {rows.map(([at,key,value],i) => <g transform={`translate(0 ${i*123-185})`} key={key}>
        <Reveal at={at}>
          <rect x="-558" y="-50" width="1116" height="100" rx="16" fill={panel} stroke={edge} strokeWidth="2"/>
          <path d="M-341 -28V28" stroke={edge} strokeWidth="2" />
          <text x="-448" y="10" fontWeight="700" fontSize="30" fill={i === 2 ? amber : i === 3 ? mint : cyan}>{key}</text>
          <text x="-306" textAnchor="start" y="10" fontSize={i === 1 ? 29 : 32}>{value}</text>
        </Reveal>
      </g>)}
    </g> : <g transform={portrait ? 'translate(360 571) scale(.62)' : 'translate(640 377)'}>
      <g transform="translate(-280 0)">
        <text y="-139" fontSize="32">Shoe catalog</text>
        <Sneaker />
        <text y="142" fontSize="29" fill={cyan}>Occasional changes</text>
      </g>
      <g transform="translate(277 0)">
        <Reveal at={5}>
          <text y="-139" fontSize="32">Stock market</text>
          <path d="M-185 67H182M-185 -77V68" stroke={edge} fill="none" strokeWidth="3"/>
          <path d="M-175 55L-127 29L-90 50L-73 -15L-16 9L42 -49L79 0L109 -20L126 9L178 -77"
            fill="none" stroke={mint} strokeWidth="6" pathLength="1" strokeDasharray="1 1" strokeDashoffset="1">
            <animate attributeName="stroke-dashoffset" from="1" to="0" begin="5s" dur="3s" fill="freeze" />
          </path>
          <text y="142" fontSize="29" fill={mint}>Seconds matter</text>
        </Reveal>
      </g>
    </g>}
  </>;
}

function Polling({ id, portrait }: Shot) {
  const intro = id === '07.1';
  const quiz = id === '07.2';
  return <>
    <Heading portrait={portrait} label="SIMULATION   /   FLASH SALE"
      title={intro ? 'A question from Sarah' : quiz ? 'How many requests per second?' : 'The cost of polling'} />
    {intro ? <g transform={portrait ? 'translate(360 401) scale(.63)' : 'translate(640 286)'}>
      <rect x="-475" y="-97" width="950" height="88" rx="40" fill={panel} stroke={cyan} strokeWidth="2" />
      <text y="-41" fontSize="31">Can prices update without a refresh?</text>
      <Reveal at={4.8}>
        <g transform="translate(-343 82) scale(.34)">
          <PhoneFrame focus><Sneaker /><Price amount={pricing.promo}/></PhoneFrame>
        </g>
        <g transform="translate(334 91)"><Server /></g>
        <path d="M-279 83H263" stroke={edge} strokeWidth="3" strokeDasharray="9 8"/>
        <Reveal at={6.1}><text y="50" fontSize="27" fill={mint}>Every {interval} seconds</text></Reveal>
        {[6.1,7.8,9.5].map((at, i) => <g key={at}>
          <Flight path="M-279 83H263" duration={1.2} at={at}/>
          <Reveal at={at}><text x={(i-1)*136} y="150" fontSize="23" fill={cyan}>+{(i+1)*interval}s</text></Reveal>
        </g>)}
      </Reveal>
    </g> : <g transform={portrait ? 'translate(360 580) scale(.63)' : 'translate(640 361)'}>
      <g transform="translate(-333 -22)">
        {Array.from({ length: 100 }, (_, i) => <g key={i} transform={`translate(${(i%10)*34-153} ${Math.floor(i/10)*39-175})`}>
          <Reveal at={quiz ? 1.6+i*.018 : 0} rise={quiz ? 8 : 0}>
            <rect x="-10" y="-15" width="20" height="30" rx="4" fill="#0b3545" stroke={cyan} strokeWidth="2" />
            <path d="M-4 11H4" stroke={cyan} strokeWidth="2" />
          </Reveal>
        </g>)}
        <Reveal at={quiz ? 1.6 : 0}><text y="245" fontSize="24" fill={cyan}>Each icon = {fmt(viewers/100)} phones</text></Reveal>
      </g>
      <g transform="translate(213 0)">
        <Reveal at={quiz ? 1.6 : 0}><text y="-153" fontSize="41" fontWeight="700">{fmt(viewers)} phones</text></Reveal>
        <Reveal at={quiz ? 6.8 : 1.3}>
          <text y="-70" fontSize="32" fill={cyan}>{quiz ? '1 request / '+interval+' s per phone' : fmt(viewers)+' ÷ '+interval+' s'}</text>
          <path d="M-286 -34H286" stroke={edge} strokeWidth="3"/>
        </Reveal>
        <Reveal at={quiz ? 10.3 : 3}>
          <text y="47" fill={amber} fontWeight="750" fontSize="44">{quiz ? '?' : fmt(requests)} requests/s</text>
          <text y="92" fill={amber} fontSize="23">Average</text>
        </Reveal>
        {!quiz && <g transform="translate(0 150)">
          {Array.from({ length: 5 }, (_, i) => <g key={i} transform={`translate(${(i-2)*98} 0)`}>
            <Reveal at={5.4+i*.4}>
              <rect x="-43" y="-25" width="86" height="50" rx="10" fill={panel} stroke={mint} />
              <text y="9" fontSize="25" fill={mint}>${pricing.promo}</text>
            </Reveal>
          </g>)}
          <Reveal at={5.4}><text y="69" fontSize="25" fill={mint}>Most replies · Same price</text></Reveal>
        </g>}
      </g>
    </g>}
  </>;
}

function Closing({ id, portrait }: Shot) {
  const next = id === '08.2';
  return <>
    <Heading portrait={portrait} label={next ? 'UP NEXT   /   SYSTEM DESIGN 02' : 'YOUR TURN'}
      title={next ? 'Moving Vision Store' : 'Beyond prices'} />
    <g transform={portrait ? 'translate(360 587) scale(.61)' : 'translate(640 372)'}>
      {next ? <>
        <g transform="translate(-352 0) scale(1.7)"><Server /></g>
        <text x="-352" y="162" fontSize="27">Old server</text>
        <g transform="translate(352 0)">
          <Reveal at={4}>
            <g transform="scale(1.7)"><Server /></g>
            <text y="162" fontSize="27">New server</text>
          </Reveal>
        </g>
        <Reveal at={6}>
          <text y="-169" fill={cyan} fontSize="34">visionstore.example</text>
          <path d="M0 -139L-277 -35M0 -139L277 -35" stroke={edge} strokeWidth="3" strokeDasharray="9 6"/>
        </Reveal>
        <Reveal at={9}>
          <text y="36" fontSize="28" fill={red}>Connection failed</text>
          <Ink at={9} d="M-186 -101l39 39m0 -39l-39 39" color={red} />
        </Reveal>
        <g transform="translate(0 257)"><Banner at={15.5}>How the Internet Works</Banner></g>
      </> : <>
        <g transform="scale(1.5) translate(0 -76)"><Sneaker /></g>
        <Reveal at={2}><text y="65" fontWeight="700" fontSize="42">Which data must stay up to date?</text></Reveal>
        <g transform="translate(0 204)"><Banner at={9} color={cyan}>Share your answer in the comments</Banner></g>
      </>}
    </g>
  </>;
}

function Lesson(shot: Shot) {
  const { id } = shot;
  if (id.startsWith('01.') || id.startsWith('05.')) return <PriceTimeline {...shot} />;
  if (id === '02.1') return <People {...shot} />;
  if (id === '04.5' || id === '06.4') return <DataAndView {...shot} />;
  if (id.startsWith('06.')) return <ToolInsert {...shot} />;
  if (id === '07.4' || id === '07.5') return <Choice {...shot} />;
  if (id.startsWith('07.')) return <Polling {...shot} />;
  if (id.startsWith('08.')) return <Closing {...shot} />;
  return <ProductFlow {...shot} />;
}

export function ProductStage({ beat, portrait, short }: { beat: Beat; portrait: boolean; short: boolean }) {
  return <>
    <Lesson id={beat.shot} portrait={portrait} short={short}/>
    {!short && <Takeaways id={beat.id} portrait={portrait} terms={products.terms} />}
  </>;
}
