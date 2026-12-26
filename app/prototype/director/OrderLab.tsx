import { Ground } from '../Art';
import { Database, PhoneFrame, Sneaker, amber, cyan, mint, white } from './Objects';
import { Server } from './OrientationMap';
import { Reveal } from './Motion';

const headings = [
  'Vision One', 'Orders', 'Where is stock stored?', 'Place Order', 'Inside the request',
  'Order quantity vs. stock', 'What if Alex buys first?', 'Can we trust the phone?',
  'Back to Andi’s order', 'Return the order number', 'One order · two views',
];

function Packet({ from, to, at, duration, hold = false }: {
  from: number; to: number; at: number; duration: number; hold?: boolean;
}) {
  const color = to > from ? cyan : mint;
  return <g opacity="0">
    <set attributeName="opacity" to="1" begin={at+'s'} dur={hold ? 'indefinite' : duration+'s'} />
    <animateTransform attributeName="transform" type="translate" from={from+' 0'} to={to+' 0'}
      begin={at+'s'} dur={duration+'s'} fill="freeze" />
    <circle r="33" opacity=".13" fill={color} />
    <path d="M-20 -11L0 -22L20 -11V11L0 22L-20 11ZM-20 -11L0 0L20 -11M0 0V22"
      fill="#083141" stroke={color} strokeWidth="3" />
  </g>;
}

function Request({ step }: { step: number }) {
  const open = step >= 5;
  const before = step === 5;
  const at = (time: number) => before ? time : 0;
  return <g>
    {step === 4 && <g>
      <set attributeName="visibility" to="hidden" begin="7.5s" fill="freeze" />
      <text y="10" fontSize="32" fill={cyan}>Place Order → Server</text>
    </g>}
    {step === 4 && <Reveal at={7.5}>
      <text y="10" fontSize="34" fill={cyan}>HTTP request · paused</text>
    </Reveal>}
    {open && <>
      <text x="-398" y="-52" textAnchor="start" fontSize="23" fill={cyan}>HTTP request</text>
      <Reveal at={at(3.7)}>
        <rect x="-151" y="-82" width="100" height="43" rx="9" fill="#124658" />
        <text x="-101" y="-51" fontSize="28" fontWeight="700" fill={cyan}>POST</text>
      </Reveal>
      <Reveal at={at(4.5)}><text x="-27" y="-51" textAnchor="start" fontSize="31">/orders</text></Reveal>
      {['product', 'size', 'quantity'].map((key,i) => <g key={key} transform={`translate(${(i-1)*269} 17)`}>
        <Reveal at={at([11,12.5,13.5][i]!)}>
          <rect x="-124" y="-42" width="248" height="87" rx="11" fill="#0a2a38" stroke="#295360" />
          {step === 6 && key === 'quantity' && <Reveal at={1} rise={0}>
            <rect x="-124" y="-42" width="248" height="87" rx="11" fill="none" stroke={cyan} strokeWidth="4" />
          </Reveal>}
          <text y="-10" fontSize="22" fill={cyan}>{key}</text>
          <text y="27" fontSize="29" fontWeight="700">{['V1','42','1'][i]}</text>
        </Reveal>
      </g>)}
      {step === 6 && <Reveal at={14}>
        <text y="93" fontSize="22" fill={amber}>Why leave stock out of the request?</text>
      </Reveal>}
    </>}
  </g>;
}

function StockRecord({ step }: { step: number }) {
  const writing = step === 9;
  const soldAt = step === 7 ? 11 : writing ? 13 : 0;
  return <g>
    <Ground radius={128} active />
    <Database open={false} price="" />
    <Reveal at={step === 3 ? 15 : 0} rise={0}>
      <rect x="-135" y="-118" width="270" height="139" rx="13" fill="#061c27" stroke={cyan} strokeWidth="2" />
      <text y="-82" fontSize="24" fill={cyan}>V1 · EU 42</text>
      {(step <= 7 || writing) && <Reveal at={step === 3 ? 17.6 : 0} rise={0}><text y="-38" fill={amber} fontSize="31">
        {soldAt > 0 && <set attributeName="visibility" to="hidden" begin={soldAt+'s'} fill="freeze" />}
        Stock · 1
      </text></Reveal>}
      {step >= 7 && <Reveal at={soldAt} rise={0}>
        <text y="-38" fontSize="31" fill={step < 9 ? red : white}>Stock · 0</text>
        {step < 9 ? <text y="1" fontSize="24" fill={mint}>Sold to Alex</text> :
          <Reveal at={writing ? 16.5 : 0} rise={0}><text y="1" fontSize="25" fill={mint}>Order #101</text></Reveal>}
      </Reveal>}
      {step === 6 && <Reveal at={7} rise={0}>
        <rect x="-140" y="-123" width="280" height="149" rx="16" fill="none" stroke={amber} strokeWidth="5" />
        <text y="1" fontSize="23" fill={amber}>1 pair available</text>
      </Reveal>}
    </Reveal>
  </g>;
}

const red = '#ff948a';

function StockExample({ compare }: { compare: boolean }) {
  if (!compare) return <>
    <text y="-53" fontSize="24" fill={cyan}>Andi opens the product page</text>
    <Reveal at={3}><text x="-205" y="13" fontSize="30" fill={amber}>Phone · 1 left</text></Reveal>
    <g>
      <set attributeName="visibility" to="hidden" begin="11s" fill="freeze" />
      <text x="205" y="13" fontSize="30">Database · 1</text>
    </g>
    <Reveal at={11}><text x="205" y="13" fontSize="30" fill={red}>Database · 0</text></Reveal>
    <Reveal at={13}><text y="77" fontSize="25" fill={amber}>Andi’s screen still shows the old stock</text></Reveal>
  </>;
  return <>
    <Reveal at={.1}><text x="205" y="-48" fontSize="27" fill={red}>Database · 0</text></Reveal>
    <Reveal at={2.6}><text x="-205" y="-48" fontSize="27" fill={amber}>Phone · 1 left</text></Reveal>
    <Reveal at={6}><text x="-395" y="12" textAnchor="start" fontSize="24">Trust old stock</text></Reveal>
    <Reveal at={9.5}><text x="395" y="12" textAnchor="end" fontSize="24" fill={red}>2 orders for 1 pair</text></Reveal>
    <Reveal at={13}><text x="-395" y="73" textAnchor="start" fontSize="24">Check current stock</text></Reveal>
    <Reveal at={16.5}><text x="395" y="73" textAnchor="end" fontSize="24" fill={mint}>Andi sees “Sold out”</text></Reveal>
  </>;
}

export function OrderLab({ id, portrait }: { id: string; portrait: boolean }) {
  const step = Number(id.split('.')[1]);
  const example = step === 7 || step === 8;
  const pending = step >= 4 && !example && step < 11;
  const returning = step === 10;
  const note: [number, string][] = [
    [11, 'Vision One · V1'], [3, 'Receives and processes requests'], [9, 'Inventory · stock by size'],
    [0,''], [0,''], [0,''], [0,''], [0,''], [16.5, '1 pair reserved · order #101'], [7.1, 'HTTP response · order #101'], [3, 'Order #101 · saved in the database'],
  ];
  const [at,label] = note[step-1]!;
  const section: Record<number, string> = { 2: 'SERVER', 3: 'DATA', 10: 'RESPONSE', 11: 'ORDER #101' };
  return <>
    <g transform={portrait ? 'translate(345 146)' : 'translate(640 97)'}>
      <text y="-32" fontSize="18" letterSpacing="4" fill={cyan}>{example ? 'VISION STORE  /  WHAT IF' : 'VISION STORE  /  CHECKOUT'}</text>
      <text y="17" fontSize={portrait ? 33 : 40} fontWeight="700">{headings[step-1]}</text>
    </g>
    <g transform={portrait ? 'translate(345 423) scale(.55)' : 'translate(640 285)'}>
      {step >= 2 && <Reveal at={step === 2 ? .5 : 0} rise={0}>
        <path d="M-360 0H-112" stroke={cyan} strokeWidth="3" strokeDasharray="8 7" opacity=".54" />
        <g transform="scale(1.46)"><Server /></g>
        <text y="151" fontSize="28">Orders · Server</text>
      </Reveal>}
      {step >= 3 && <Reveal at={step === 3 ? .4 : 0} rise={0}>
        <path d="M110 0H293" stroke={cyan} strokeWidth="3" strokeDasharray="8 7" opacity=".54" />
        <g transform="translate(445 31)"><StockRecord step={step} /></g>
        <Reveal at={step === 3 ? 9 : 0} rise={0}><text x="445" y="151" fontSize="28">Database</text></Reveal>
      </Reveal>}
      <g transform="translate(-468 9) scale(.75)">
        {step === 11 && <animate attributeName="opacity" from="1" to=".18" begin="6.3s" dur=".65s" fill="freeze" />}
        <PhoneFrame focus>
          <text y="-86" fontSize="26">Vision One</text>
          <g transform="translate(0 -18)"><Sneaker /></g>
          {example ? <g>
            {step === 8 && <set attributeName="visibility" to="hidden" begin="16.5s" fill="freeze" />}
            <Reveal at={step === 7 ? 3 : 0} rise={0}>
              <text y="68" fontSize="24" fill={amber}>EU 42 · 1 left</text>
            </Reveal>
          </g> : <text y="68" fontSize="26" fill={amber}>EU 42 · Qty 1</text>}
          <rect x="-117" y="92" width="234" height="63" rx="12" fill="#0b3545" stroke={cyan} />
          {(step < 5 || example) && <text y="132" fontSize="26" fill={cyan}>
            {(step === 4 || step === 8) && <set attributeName="visibility" to="hidden" begin={step === 4 ? '1.5s' : '16.5s'} fill="freeze" />}Place Order
          </text>}
          {pending && <g><Reveal at={step === 4 ? 1.5 : 0} rise={0}>
            {returning && <set attributeName="visibility" to="hidden" begin="8.3s" fill="freeze" />}
            <text y="132" fontSize="25" fill={amber}>Sending…</text>
          </Reveal></g>}
          {step === 8 && <Reveal at={16.5} rise={0}><text y="132" fontSize="28" fill={red}>Sold out</text></Reveal>}
          {step >= 10 && <Reveal at={returning ? 8.3 : 0} rise={0}>
            <text y="132" fontSize="30" fontWeight="700" fill={mint}>Order #101</text>
          </Reveal>}
        </PhoneFrame>
      </g>
      {step >= 4 && step <= 6 && <Packet from={step === 4 ? -350 : -230} to={-230} at={step === 4 ? 4 : 0} duration={step === 4 ? 1.35 : .01} hold />}
      {step === 7 && <Packet from={86} to={298} at={10} duration={1} />}
      {step === 8 && <>
        <Packet from={86} to={298} at={13} duration={1} />
        <Packet from={296} to={87} at={14} duration={1} />
        <Packet from={-92} to={-358} at={15.5} duration={1} />
      </>}
      {step === 9 && <>
        <g>
          <set attributeName="visibility" to="hidden" begin="5s" fill="freeze" />
          <Packet from={-230} to={-230} at={0} duration={.01} hold />
        </g>
        <Packet from={-230} to={-85} at={5} duration={1} />
        <Packet from={86} to={298} at={7.7} duration={1.1} />
      </>}
      {returning && <>
        <Packet from={296} to={87} at={.1} duration={1.1} />
        <Packet from={-92} to={-358} at={3} duration={5.3} />
      </>}
    </g>
    <g transform={portrait ? 'translate(345 822) scale(.74)' : 'translate(640 589)'}>
      <rect x={portrait ? -445 : -545} y="-100" width={portrait ? 890 : 1090} height="208" rx="23" fill="#061821" stroke="#235464" strokeWidth="2" />
      {example ? <StockExample compare={step === 8} /> :
        step >= 4 && step <= 6 ? <Request step={step} /> :
        step === 1 ? <>
          <Reveal at={5}><text y="-58" fontSize="24" letterSpacing="3" fill={cyan}>CLIENT</text></Reveal>
          <Reveal at={at}><text y="-16" fontSize="34" fill={cyan}>{label}</text></Reveal>
          <Reveal at={12}><text y="40" fontSize="30">Size 42 · Quantity 1</text></Reveal>
        </> : step === 9 ? <>
          <text y="-20" fontSize="28" fill={cyan}>Check stock → reserve → record</text>
          <Reveal at={at}><text y="42" fontSize="31" fill={mint}>{label}</text></Reveal>
        </> : <>
          <text y="-27" fontSize="23" letterSpacing="3" fill={cyan}>{section[step]}</text>
          <Reveal at={at}><text y="34" fontSize="32" fill={step >= 8 ? mint : white}>{label}</text></Reveal>
        </>}
    </g>
  </>;
}
