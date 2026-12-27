import { Server } from './OrientationMap';
import { Reveal } from './Motion';
import { PhoneFrame, Sneaker, amber, cyan, mint, white } from './Objects';
import { Flight, Heading, Ink, Packet, Price, RecordStore, Until, edge, panel, red, type Shot } from './ProductArt';
import { pricing } from './products';

const titles: Record<string, string> = {
  '02.2': 'Andi opens the catalog', '02.3': 'Who requests the data?',
  '03.1': 'Inside the message', '03.2': 'Method and path', '03.3': 'Is the price in the request?',
  '03.4': 'Where is the price?', '04.1': 'Read the product list', '04.2': 'The server replies',
  '04.3': 'Inside the response', '04.4': 'From JSON to a product card',
};

function Request({ id }: { id: string }) {
  const compare = id === '03.2';
  const quiz = id === '03.3' || id === '03.4';
  return <g>
    {id === '03.1' && <Until at={6.4}>
      <Reveal at={3}>
        <path d="M-218 -31H-246V44H-218M218 -31H246V44H218" fill="none" stroke={cyan} strokeWidth="3" />
      </Reveal>
    </Until>}
    <Reveal at={id === '03.1' ? 6.4 : 0} rise={0}>
      <g transform={compare ? 'translate(-251 0)' : undefined}>
        <rect x="-235" y="-69" width="470" height="138" rx="22" fill={panel} stroke={cyan} strokeWidth="2" />
        <text x="-126" y="13" fontSize="41" fontWeight="800" fill={cyan}>GET</text>
        <text x="60" y="13" fontSize="36">/products</text>
        {compare && <>
          <Ink at={1} d="M-113 -39C-214 -51 -211 50 -125 41S-46 -42 -135 -39" />
          <Ink at={6.3} d="M52 -38C-116 -34 -78 52 66 43S239 -39 41 -37" />
          <Reveal at={1}><text x="-126" y="106" fill={amber} fontSize="25">Method</text></Reveal>
          <Reveal at={6.3}><text x="60" y="106" fill={amber} fontSize="25">Path</text></Reveal>
        </>}
      </g>
    </Reveal>
    {compare && <g transform="translate(251 0)">
      <Reveal at={10.5}>
        <rect x="-235" y="-69" width="470" height="138" rx="22" fill={panel} stroke={edge} strokeWidth="2" />
        <text y="106" fill={amber} fontSize="25">Create an order</text>
        <Reveal at={14}><text y="13" fontSize="36"><tspan fill={amber} fontWeight="750">POST</tspan> /orders</text></Reveal>
      </Reveal>
    </g>}
    {quiz && <g transform="translate(370 0)">
      <Reveal at={id === '03.3' ? 3 : 0} rise={0}>
        <text y="14" fontSize="42" fill={amber}>${pricing.before} ?</text>
        {id === '03.4' && <Ink at={.2} color={red} d="M41 -26L87 27M86 -25L39 26" />}
      </Reveal>
    </g>}
  </g>;
}

function Response({ id, portrait }: Pick<Shot,'id'|'portrait'>) {
  if (id === '04.2') return <Reveal at={4.6}>
    <rect x="-452" y="-81" width="904" height="162" rx="21" fill={panel} stroke={mint} strokeWidth="2" />
    <text x="-211" y="11" fontSize="47" fontWeight="750" fill={mint}>200 OK</text>
    <Ink at={5.6} color={mint} d="M-215 -54C-375 -51 -358 50 -212 48S-48 -55 -234 -54" />
    <Reveal at={7.5}><text x="158" y="-17" fontSize="28">Status · Success</text></Reveal>
    <Reveal at={10.5}><text x="158" y="39" fontSize="25" fill={amber}>Unknown path? 404</text></Reveal>
  </Reveal>;
  const unpack = id === '04.4';
  // Both fields travel from the JSON to the phone in the same SVG coordinates.
  const destX = portrait ? -403 : -450;
  const destY = portrait ? -539 : -304;
  return <>
    <g>
      {unpack && <animate attributeName="opacity" from="1" to=".24" begin="3s" dur="2s" fill="freeze" />}
      <rect x="-475" y="-99" width="950" height="198" rx="18" fill={panel} stroke={mint} strokeWidth="2" />
      <text x="-432" y="-39" textAnchor="start" fontSize="28" fill={mint}>200 OK</text>
      <text x="432" y="-39" textAnchor="end" fontSize="24" fill={cyan}>BODY</text>
      <Reveal at={unpack ? 0 : 4} rise={0}>
        <text x="352" y="-39" textAnchor="end" fontSize="24" fill={cyan}>JSON ·</text>
      </Reveal>
      <path d="M-432 -12H432" stroke={edge} strokeWidth="2" />
      <Reveal at={unpack ? 0 : .1} rise={0}>
        <text y="46" fontSize="30">{'[{ "name": "Vision One", "price": '+pricing.before+' }]'}</text>
      </Reveal>
      <Ink at={unpack ? 0 : 5.4} color={cyan} d="M-309 60h342" />
      <Ink at={unpack ? 0 : 7.2} color={amber} d="M85 60h224" />
    </g>
    {unpack && ['Vision One', '$'+pricing.before].map((text,i) => <g key={text} opacity="0">
      <set attributeName="opacity" to="1" begin="3s" dur="2.4s" />
      <animateTransform attributeName="transform" type="translate" from={i ? '226 40' : '-112 40'}
        to={destX+' '+(destY+(i ? 83 : -57))} begin="3s" dur="2.4s" calcMode="spline" keyTimes="0;1" keySplines=".35 0 .2 1" />
      <rect x="-106" y="-27" width="212" height="54" rx="12" stroke={i ? amber : cyan} fill={panel} />
      <text y="10" fontSize="29" fill={i ? amber : cyan}>{text}</text>
    </g>)}
  </>;
}

export function ProductFlow({ id, portrait }: Shot) {
  const start = id === '02.2';
  const roles = id === '02.3';
  const answer = id === '04.4';
  const req = id.startsWith('03.');
  const table = id === '04.1';
  const outgoing = id === '04.2';
  const label = start ? 'REWIND   /   '+pricing.andi : 'VISION STORE   /   CATALOG';
  return <>
    <Heading portrait={portrait} label={label} title={titles[id]!} />
    <g transform={portrait ? 'translate(360 450) scale(.57)' : 'translate(640 283)'}>
      <path d="M-335 0H-91M91 0H320" stroke={edge} strokeDasharray="8 8" strokeWidth="3" fill="none" />
      <g transform="translate(-450 3) scale(.72)">
        <PhoneFrame focus>
          <Until at={answer ? 5.4 : undefined}>
            <text y="-88" fontSize="24" fill={cyan}>Catalog</text>
            {[-38,24,86].map(y => <rect key={y} x="-112" y={y} rx="9" width="224" height="46" fill="#103343" />)}
            {start && <Reveal at={4}><text y="53" fontSize="23">Loading…</text></Reveal>}
          </Until>
          {answer && <Reveal at={5.4}>
            <rect x="-120" y="-78" width="240" height="248" fill="#06131b" />
            <text y="-72" fontSize="24">Vision One</text>
            <g transform="translate(0 -6)"><Sneaker /></g>
            <Price amount={pricing.before} ring={7} />
          </Reveal>}
        </PhoneFrame>
      </g>
      <g transform="scale(1.53)"><Server /></g>
      <g transform="translate(450 0) scale(.98)" opacity={start ? .22 : 1}>
        <RecordStore>
          {table && <Reveal at={6.5}><text y="10" fontSize="38" fill={amber}>${pricing.before}</text></Reveal>}
        </RecordStore>
      </g>
      <g fontSize="28">
        {start ? <text x="-450" y="192">Andi</text> : <>
          {roles && <Until at={2.2}><text x="-450" y="192">Andi</text></Until>}
          <Reveal at={roles ? 2.2 : 0} rise={0}>
            <text x="-450" y="192">Andi · <tspan fill={cyan}>Client</tspan></text>
          </Reveal>
        </>}
        <text y="146">Vision Store</text>
        <text x="450" y="146">Database</text>
      </g>
      {!start && <>
        <Reveal at={roles ? 6.6 : 0} rise={0}><text y="-128" fontSize="30" fill={cyan}>Server</text></Reveal>
      </>}
      {start && <Flight path="M-335 0H-209" at={10} duration={2.2} hold />}
      {(roles || req || id === '04.3') && <g transform="translate(-209 0)">
        <Until at={roles ? 11.5 : id === '03.4' ? 1.5 : undefined}>
          <Packet reply={id === '04.3'} />
        </Until>
      </g>}
      {roles && <>
        <Reveal at={11.5}>
          <path d="M55 -110H368l-14 -10m14 10l-14 10" stroke={mint} strokeWidth="3" fill="none" />
          <text x="216" y="-133" fontSize="24" fill={mint}>acts as client</text>
        </Reveal>
        <Flight path="M90 0H320" at={13.4} duration={2.2}/>
      </>}
      {id === '03.4' && <>
        <Flight path="M-209 0H-92" at={1.5} duration={1.5}/>
        <Flight path="M90 0H320" at={5} duration={1.6}/>
      </>}
      {table && <Flight path="M320 0H90" at={8.5} duration={1.5} reply />}
      {outgoing && <Flight path="M-92 0H-209" reply at={.1} duration={1.3} hold />}
      {answer && <Flight path="M-209 0H-335" at={.1} duration={2.4} reply />}
    </g>
    <g transform={portrait ? 'translate(360 797) scale(.64)' : 'translate(640 552)'}>
      {start && <>
        <text fontSize="43" fill={cyan}>« Before the sale</text>
        <path d="M265 36H-265" pathLength="1" strokeDasharray="1 1" strokeDashoffset="1" stroke={amber} strokeWidth="5">
          <animate attributeName="stroke-dashoffset" from="1" to="0" begin=".1s" dur="1s" fill="freeze" />
        </path>
      </>}
      {roles && <Reveal at={11.5}><text fontSize="34" fill={mint}>Same machine · different roles</text></Reveal>}
      {req && <Request id={id}/>}
      {table && <Reveal at={2.2}>
        {['Vision Lite     $80','Vision One','Vision Pro     $150'].map((row,i) => <g key={row} transform={`translate(0 ${(i-1)*62})`}>
          <rect x="-330" y="-26" width="660" height="52" rx="8" fill={panel} stroke={edge} />
          {i === 1 ? <Reveal at={5.2}>
            <rect x="-330" y="-26" width="660" height="52" rx="8" stroke={amber} fill="#37291d" />
            <text x="-171" textAnchor="start" y="10" fontSize="30">{row}</text>
            <Reveal at={6.5}><text x="171" textAnchor="end" y="10" fontSize="30" fill={amber}>${pricing.before}</text></Reveal>
          </Reveal> : <text fontSize="28" fill={white} y="10" xmlSpace="preserve">{row}</text>}
        </g>)}
      </Reveal>}
      {id.startsWith('04.') && !table && <g transform={portrait ? undefined : 'translate(0 38)'}>
        <Response id={id} portrait={portrait} />
      </g>}
    </g>
  </>;
}
