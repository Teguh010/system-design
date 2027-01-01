import { amber, cyan, Database, mint, PhoneFrame, Sneaker, white } from './Objects';
import { Reveal } from './Motion';
import { CatalogPhone, OrientationMap, Server } from './OrientationMap';
import { catalogPreview, clicks, conclusions, orientation, tour } from './emailOrientation';
import { Takeaways } from './Takeaways';
import { OrderLab } from './OrderLab';
import { MailLab } from './MailLab';
import type { Beat } from './episode';

type Shot = { id: string; portrait: boolean; short: boolean };
const red = '#ff9285';

function Stroke({ at, d, color = amber }: { at: number; d: string; color?: string }) {
  return <path d={d} stroke={color} strokeWidth="4" fill="none" strokeLinecap="round"
    pathLength="1" strokeDasharray="1 1" strokeDashoffset="1">
    <animate attributeName="stroke-dashoffset" from="1" to="0" begin={at+'s'} dur=".65s" fill="freeze" />
  </path>;
}

function StartHere({ portrait }: Shot) {
  const x = portrait ? 345 : 640;
  return <>
    <g>
      <animate attributeName="opacity" from="1" to="0" dur="1.7s" fill="freeze" />
      <animateTransform attributeName="transform" type="translate" from="0 0" to={portrait ? '0 -75' : '-110 0'} dur="1.7s" fill="freeze" />
      <OrientationMap id="07.2" portrait={portrait} />
    </g>
    <g transform={`translate(${x} ${portrait ? 580 : 364})`}>
      <Reveal at={1} rise={15}>
        <path d={portrait ? 'M0 -24V168' : 'M-145 0H152'} stroke={cyan} strokeWidth="3" strokeDasharray="8 8" />
        <Stroke at={catalogPreview.request} color={cyan}
          d={portrait ? 'M-24 18V106M-38 92L-24 106L-10 92' : 'M-90 -24H93M79 -38L93 -24L79 -10'} />
        <Stroke at={catalogPreview.response} color={mint}
          d={portrait ? 'M24 106V18M10 32L24 18L38 32' : 'M93 24H-90M-76 10L-90 24L-76 38'} />
        <g transform={portrait ? 'translate(0 -250) scale(1.07)' : 'translate(-320 0) scale(1.28)'}>
          <CatalogPhone />
          <Stroke at={catalogPreview.button} d="M-115 160Q-24 168 115 160" />
        </g>
        <g transform={portrait ? 'translate(0 300) scale(2.2)' : 'translate(324 0) scale(2.3)'}><Server /></g>
        <text x={portrait ? 0 : 324} y={portrait ? 520 : 218} fontSize="31">Server</text>
      </Reveal>
      <Reveal at={catalogPreview.button}><text y={portrait ? -516 : -296} fontSize="34" fill={mint}>Start here</text></Reveal>
    </g>
  </>;
}

function Opening({ id, portrait, short }: Shot) {
  if (!short) {
    const question = id === '01.4';
    return <g transform={portrait ? 'translate(345 520) scale(.78)' : 'translate(640 343)'}>
      <text y="-187" fontSize="24" fill={cyan} letterSpacing="5">SYSTEM VISION   /   00</text>
      <text y="-92" fontSize="63" fontWeight="700">{question ? 'Vision Store' : 'System Design'}</text>
      {question && <Sneaker />}
      <Reveal at={question ? 4.3 : 10}>
        <text y="113" fontSize="39" fill={mint}>{question ? 'What is System Design?' : 'One case study'}</text>
        <Stroke at={question ? 4.6 : 10.3} d="M-155 139Q-62 126 155 139" />
      </Reveal>
    </g>;
  }
  return <g transform={portrait ? 'translate(345 510)' : 'translate(640 318)'}>
    <text y="-216" fontSize="22" fill={cyan} letterSpacing="5">SYSTEM VISION   /   00</text>
    <text y="-130" fontSize={portrait ? 37 : 55} fontWeight="700">
      Wait for the email?
    </text>
    <Reveal at={1}>
      <text y="10" fontSize="33" fill={mint}>Order #101</text>
    </Reveal>
    <g transform={`translate(0 ${portrait ? 252 : 169}) scale(${portrait ? .93 : 1})`}>
      <g transform="translate(-238 0) scale(.5)"><CatalogPhone /></g>
      <Reveal at={1}><Sneaker /></Reveal>
      <g transform="translate(238 0) scale(1.32)"><Reveal at={2.1}><Server /></Reveal></g>
      <Stroke at={1} d="M-151 0H-114L-125 -10M-114 0L-125 10" />
      <Stroke at={2.1} color={mint} d="M115 0H142L131 -10M142 0L131 10" />
    </g>
  </g>;
}

function StoreTour({ portrait }: { portrait: boolean }) {
  const steps = [
    [tour.catalog, 'Catalog', 'Vision One · $100'],
    [tour.size, 'Select size', 'EU 42'],
    [tour.cart, 'Cart', '1 pair · $100'],
    [tour.payment, 'Payment', 'Pay $100'],
  ] as const;
  return <>
    <g transform={portrait ? 'translate(345 408) scale(1.3)' : 'translate(332 346) scale(1.24)'}>
      <Reveal at={.2}>
        <PhoneFrame focus>
          <text y="-88" fontSize="25">Vision One</text>
          <g transform="translate(0 -20)"><Sneaker /></g>
          <text y="66" fill={mint} fontSize="28">$100</text>
          <rect x="-115" y="90" width="230" height="59" rx="12" fill="#0b3545" stroke={cyan} />
          {['View Catalog', 'Select size', 'EU 42', 'Cart · 1 pair', 'Pay $100'].map((label, i) =>
            <g key={label}>
              {steps[i] && <set attributeName="visibility" to="hidden" begin={steps[i][0]+'s'} fill="freeze" />}
              <Reveal at={steps[i-1]?.[0] ?? 0} rise={0}>
                <text y="128" fontSize="25" fill={i ? mint : cyan}>{label}</text>
              </Reveal>
            </g>
          )}
        </PhoneFrame>
      </Reveal>
    </g>
    <g transform={portrait ? 'translate(345 783) scale(.91)' : 'translate(861 185)'}>
      <Reveal at={5}><text fontSize="46" fontWeight="700">Vision Store</text></Reveal>
      {steps.map(([at, label, detail], i) => <g key={label} transform={`translate(0 ${88 + i*82})`}>
        <Reveal at={at}>
          <rect x="-309" y="-33" width="618" height="66" rx="14" fill="#072432" stroke="#28627a" strokeWidth="2" />
          <text x="-278" y="9" fontSize="25" fill={cyan} textAnchor="start">{label}</text>
          <text x="278" y="9" fontSize="25" fill={mint} textAnchor="end">{detail}</text>
        </Reveal>
      </g>)}
    </g>
  </>;
}

function Goal({ id, portrait }: Shot) {
  const closing = conclusions[id];
  const title = closing?.question ?? (id === '01.5' ? 'System Design' : 'Vision Store · Andi’s order');
  const items: [number, string, string][] = closing
    ? closing.rows.map(([, at, key, label]) => [at, key, label])
    : id === '01.7' ? [
    [1, 'Order', 'Number ready'], [3.6, 'Email', 'Takes a few seconds'], [9.5, 'Phone', 'Now or after email?'],
  ] : id === '01.6' ? [
    [4.5, 'Goal', 'Confirm the order'], [7.5, 'Phone', 'Show order number'], [10.7, 'Email', 'Send a copy'],
  ] : [
    [4.3, 'Users', 'What do users need?'],
    [7.7, 'Components', 'Which parts do we need?'],
    [11, 'Flow', 'How do they communicate?'],
  ];
  return <g transform={portrait ? 'translate(345 422) scale(.75)' : 'translate(640 326) scale(1.12)'}>
    <text y="-189" fontSize="42" fontWeight="700">{title}</text>
    {items.map(([at,key,label],i) => <g key={key} transform={`translate(0 ${i*129-81})`}>
      <Reveal at={at}>
        <rect x="-396" y="-48" width="792" height="96" rx="17" fill="#072432" stroke="#28627a" strokeWidth="2" />
        <text x="-355" y="10" fill={cyan} textAnchor="start" fontSize="26">{closing ? key : `0${i+1} · ${key}`}</text>
        <text x="354" y="10" textAnchor="end" fontSize="28" fill={i === 2 ? amber : white}>{label}</text>
        {closing && i === 2 && <Stroke at={at + .3} d="M-354 27q108 -8 205 0" />}
      </Reveal>
    </g>)}
  </g>;
}

function Buyers({ id, portrait }: Shot) {
  const step = Number(id.split('.')[1]);
  const db = step >= 5;
  const result = step === 6;
  const dx = portrait ? 163 : 385;
  const y = portrait ? db ? 819 : 690 : 350;
  const center = portrait ? 345 : 640;
  const stockY = portrait ? 295 - y : db ? 120 : 0;
  const serverY = portrait ? 503 - y : -106;
  return <g transform={`translate(${center} ${y})`}>
    <text y={portrait ? 135 - y : -245} fontSize={portrait ? 32 : 40} fontWeight="700">
      {['One pair · two shoppers', 'Disable after one tap', 'How many requests?', 'One tap per phone', 'One stock record', 'If Andi gets the last pair'][step-1]}
    </text>
    {step >= 4 && [-1,1].map((side,i) => {
      const d = portrait
        ? `M${dx*side} -245L${side*78} ${db ? serverY : stockY+103}`
        : `M${side*(dx-138)} 0L${side*90} ${db ? serverY : 0}`;
      const at = step === 4 ? i ? 2.5 : .8 : step === 5 ? 5 : i ? 3.6 : .1;
      return <g key={side}>
        <Stroke at={at} d={d} color={cyan} />
        <circle r="9" fill={white} opacity="0">
          <set attributeName="opacity" to="1" begin={at+'s'} dur={clicks.flight+'s'} />
          <animateMotion path={d} begin={at+'s'} dur={clicks.flight+'s'} />
        </circle>
      </g>;
    })}
    {db && <g transform={`translate(0 ${serverY})`}>
      <Server />
      <Stroke at={result ? .2 : 5.3} d={portrait ? 'M0 -62V-104M-9 -93L0 -104L9 -93' : 'M0 47V90M-9 79L0 90L9 79'} color={mint} />
    </g>}
    <g transform={`translate(0 ${stockY})`}>
      {step === 4 ? <>
        <g transform="scale(1.45)"><Server /></g>
        <text y="111" fontSize="27" fill={cyan}>Orders · Server</text>
      </> : !db ? <>
        <text y="-102" fontSize="24" fill={cyan}>Vision One · 42</text>
        <g transform="translate(13 -19) scale(.93)" opacity=".6"><Sneaker /></g>
        <g transform="translate(-13 8)"><Sneaker /></g>
        <Reveal at={step === 1 ? 7.5 : 0} rise={0}><text y="93" fontSize="29" fill={amber}>1 pair left</text></Reveal>
      </> : <>
        <g transform="translate(0 32)"><Database open={false} price="" /></g>
        <rect x="-117" y="-65" width="234" height="112" rx="15" fill="#061c27" stroke={cyan} strokeWidth="2" />
        <text y="-23" fontSize="25" fill={cyan}>V1 · EU 42</text>
        <text y="21" fontSize="30" fill={amber}>
          {result && <set attributeName="visibility" to="hidden" begin="1.2s" fill="freeze" />}Stock · 1
        </text>
        {result ? <Reveal at={1.2}><text y="21" fontSize="30">Stock · 0</text></Reveal>
          : <Stroke at={10.8} d="M-89 3C-101 61 117 61 91 0S-90 -11 -89 3" />}
      </>}
    </g>
    {['Andi','Alex'].map((name,i) => {
      const tap = step === 2 && !i ? clicks.andi : step === 4 && i ? 2.5 : 0;
      const locked = step >= 4 || (step >= 2 && !i);
      return <g key={name} transform={`translate(${(i ? 1 : -1) * dx} 0) scale(.92)`}>
        <Reveal at={step === 1 ? 9.4+i*.6 : 0} rise={step === 1 ? 12 : 0}>
          <text y="-222" fontSize="32" fill={cyan}>{name}</text>
          <PhoneFrame focus>
            <text y="-82" fontSize="26">Vision One</text>
            <Sneaker />
            <text y="78" fontSize="27" fill={amber}>EU 42</text>
            <rect x="-116" y="98" width="232" height="58" rx="11" stroke={cyan} fill="#0b3545" />
            <text y="136" fontSize="25">Place Order</text>
            {locked && <Reveal at={tap ? tap+.25 : 0} rise={0}>
              <rect x="-117" y="97" width="234" height="60" rx="11" fill="#233844" />
              <text y="136" fontSize="25" fill="#c1d6df">Sent · 1 tap</text>
            </Reveal>}
            {!!tap && <circle cy="127" r="6" opacity="0" stroke={amber} fill="none" strokeWidth="5">
              <animate attributeName="r" from="7" to="82" begin={tap+'s'} dur=".7s" />
              <animate attributeName="opacity" values="0;1;0" begin={tap+'s'} dur=".7s" />
            </circle>}
            {step === 3 && i === 1 && <Stroke at={3.4} d="M-112 164Q-24 172 112 164" />}
            {result && <Reveal at={i ? 6 : 2} rise={0}>
              <rect x="-117" y="97" width="234" height="60" rx="11" fill={i ? red : mint} />
              <text y="136" fontSize="25" fill="#031d29" fontWeight="700">{i ? 'Sold out' : 'Confirmed'}</text>
            </Reveal>}
          </PhoneFrame>
        </Reveal>
      </g>;
    })}
    {step >= 4 && <Reveal at={step === 4 ? 3.6 : step === 5 ? 6.1 : 6.3}>
      <text y={portrait ? 323 : 300} fontSize="30" fill={step === 4 ? amber : mint}>
        {step === 4 ? '2 taps → 2 requests' : result ? '2 requests → 1 order' : '2 requests → 1 shared record'}
      </text>
    </Reveal>}
  </g>;
}

const recap = [
  ['Identify user needs', 'Was my order saved?'], ['Trace the flow', 'Save → send order number'],
  ['Test a failure', 'Worker off → email waits'], ['Explain the choice', 'Less waiting · monitor queue'],
];
function Recap({ id, portrait }: Shot) {
  const count = Number(id.split('.')[1]);
  return <g transform={portrait ? 'translate(345 399) scale(.68)' : 'translate(640 355) scale(1.12)'}>
    <text y="-227" fontSize="40" fontWeight="700">How to evaluate a design</text>
    {recap.slice(0,count).map(([key,value], i) => {
      const active = i+1 === count;
      return <g key={key} transform={`translate(0 ${-113+i*114})`}>
        <Reveal at={active && i ? [0,3.5,3,3.8][i]! : 0}>
          <rect x="-452" y="-47" width="904" height="94" rx="18" fill={active ? '#0a3340' : '#061b26'} stroke={active ? cyan : '#205065'} />
          <text x="-418" y="10" fontSize="26" textAnchor="start" fill={active ? amber : cyan}>0{i+1} · {key}</text>
          {i === 0 && count === 1 ? <g transform="translate(194 0)">
            <path d="M-118 -30H118V-10a10 10 0 0 0 0 20V30H-118V10a10 10 0 0 0 0 -20Z"
              stroke={cyan} strokeWidth="2" fill="#082330" />
            <path d="M65 -30V30" stroke={cyan} strokeWidth="2" strokeDasharray="5 4" />
            <text x="-28" y="7" fontSize="20" fill={mint}>Train ticket</text>
            <text x="88" y="8" fontSize="24" fill={amber}>?</text>
          </g>
            : <text x="194" y="9" fontSize="24" fill={mint}>{value}</text>}
          {i === 2 && active && <Stroke at={7.5} d="M225 25h130" />}
          {i === 3 && <Stroke at={8} d="M206 25h194" />}
        </Reveal>
      </g>;
    })}
  </g>;
}

function Lesson(shot: Shot) {
  const { id, portrait } = shot;
  if (id === '01.1' || id === '01.4') return <Opening {...shot} />;
  if (id === '01.2') return <StoreTour portrait={portrait} />;
  if (conclusions[id] || id === '01.5' || id === '01.6' || id === '01.7') return <Goal {...shot} />;
  if (id.startsWith('02.')) return <OrderLab id={id} portrait={portrait} />;
  if (id.startsWith('03.') && id !== '03.12') return <MailLab {...shot} />;
  if (id.startsWith('05.')) return <Buyers {...shot} />;
  if (id.startsWith('06.')) return <Recap {...shot} />;
  if (id === '07.2') return <StartHere {...shot} />;
  return <OrientationMap id={id} portrait={portrait} />;
}

export function EmailOrientationStage({ beat, portrait, short }: { beat: Beat; portrait: boolean; short: boolean }) {
  return <>
    <Lesson id={beat.shot} portrait={portrait} short={short} />
    {!short && <Takeaways id={beat.id} portrait={portrait} terms={orientation.terms} />}
  </>;
}
