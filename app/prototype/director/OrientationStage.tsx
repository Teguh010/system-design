import { amber, cyan, mint, PhoneFrame, Sneaker, white } from './Objects';
import { Reveal } from './Motion';
import { CatalogPhone, OrientationMap, Server } from './OrientationMap';
import { exercise } from './orientation';
import type { Beat } from './episode';

type Shot = { id: string; portrait: boolean; short: boolean };
const red = '#ff9285';

function Stroke({ at, d, color = amber }: { at: number; d: string; color?: string }) {
  return <path d={d} stroke={color} strokeWidth="4" fill="none" strokeLinecap="round"
    pathLength="1" strokeDasharray="1 1" strokeDashoffset="1">
    <animate attributeName="stroke-dashoffset" from="1" to="0" begin={at+'s'} dur=".65s" fill="freeze" />
  </path>;
}

// A clean fallback for the full-camera scenes when rehearsing without OBS.
function Title({ id, portrait, short }: Shot) {
  const closing = id === '07.3';
  const intro = id === '01.1';
  const title = closing ? 'One click' : short ? 'One tap per phone?' : intro ? 'What is System Design?' : 'System Design';
  const subtitle = closing ? 'Where does the price come from?' : intro ? 'Vision Store' : 'How the parts work together';
  return (
    <g transform={portrait ? 'translate(345 520)' : 'translate(640 337)'}>
      <text y="-210" fontSize="23" letterSpacing="5" fill={cyan}>SYSTEM VISION</text>
      <path d="M-175 -162H175" stroke={cyan} opacity=".45" />
      <text y="-62" fontSize={portrait ? 44 : 65} fontWeight="700">{title}</text>
      <text y="5" fontSize={portrait ? 26 : 31} fill={mint}>{subtitle}</text>
      <g transform={`translate(0 ${portrait ? 265 : 187}) scale(${portrait ? .93 : 1})`}>
        <path d="M-203 0H203" stroke={cyan} strokeDasharray="6 7" strokeWidth="3" />
        <g transform="translate(-228 0) scale(.47)"><CatalogPhone /></g>
        <g transform="translate(225 0) scale(1.32)"><Server /></g>
        <g transform="scale(1.1)"><Sneaker /></g>
        <Stroke at={1} d="M-151 0H-114L-125 -10M-114 0L-125 10" />
        <Stroke at={2.1} color={mint} d="M115 0H142L131 -10M142 0L131 10" />
      </g>
    </g>
  );
}

function OrderPhone({ name, confirmed, tap, locked }: {
  name: string; confirmed: boolean; tap: number | undefined; locked: boolean;
}) {
  return (
    <>
      <text y="-221" fontSize="31" fill={cyan}>{name}</text>
      <PhoneFrame focus>
        <text y="-86" fontSize="25">Vision One</text>
        <g transform="translate(0 -12) scale(.95)"><Sneaker /></g>
        <text y="74" fontSize="26" fill={amber}>EU 42</text>
        <rect x="-116" y="100" width="232" height="54" rx="12" fill="#0e3543" stroke={cyan} />
        <text y="136" fontSize="25" fill={cyan}>Place Order</text>
        {(confirmed || locked) && <Reveal at={tap === undefined ? 0 : tap + (confirmed ? 0 : .25)} rise={0}>
          <rect x="-117" y="99" width="234" height="56" rx="12" fill={confirmed ? mint : '#233844'} />
          <text y="136" fontSize="25" fontWeight="700" fill={confirmed ? '#00261d' : '#b4ccd3'}>
            {confirmed ? 'Confirmed' : 'Sent · 1 tap'}
          </text>
        </Reveal>}
        {confirmed && <Stroke at={1.9} color={red} d="M100 96C-30 73 -140 98 -126 137S150 178 127 113Q124 99 93 96" />}
        {tap !== undefined && !confirmed && <circle cy="127" r="6" opacity="0" stroke={amber} fill="none" strokeWidth="5">
          <animate attributeName="r" from="7" to="82" begin={tap+'s'} dur=".7s" />
          <animate attributeName="opacity" values="0;1;0" begin={tap+'s'} dur=".7s" />
        </circle>}
      </PhoneFrame>
    </>
  );
}

function Buyers({ id, portrait, short }: Shot) {
  const hybrid = id.startsWith('02.');
  const t = exercise(short);
  const confirmed = id === '02.2';
  const shared = id === '05.3';
  const cx = portrait ? 345 : hybrid ? 410 : 640;
  const cy = portrait ? (hybrid ? 425 : 594) : 353;
  const scale = hybrid ? (portrait ? .97 : 1) : portrait ? 1.02 : 1.38;
  const dx = portrait ? 161 : 252;
  const py = portrait ? (hybrid ? 110 : 137) : 18;
  const sy = portrait ? (hybrid ? -183 : -210) : 0;
  const phoneSize = portrait ? .89 : .78;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <text y={portrait ? (hybrid ? -338 : -417) : -208} fontWeight="700" fontSize={portrait ? 34 : 30}>
        {hybrid ? 'System Design' : shared ? 'One tap per phone' : 'Disable the order button'}
      </text>
      {shared && [-1, 1].map(side => {
        const d = portrait ? `M${dx*side} ${py-220}L${side*72} ${sy+79}` : `M${side*137} 20L${side*99} 0`;
        return <g key={side}>
          <Stroke at={t.shared} d={d} color={cyan} />
          <circle r="7" fill={white} opacity="0">
            <set attributeName="opacity" to="1" begin={t.shared+'s'} dur=".9s" />
            <animateMotion path={d} begin={t.shared+'s'} dur=".9s" />
          </circle>
        </g>;
      })}
      <g transform={`translate(0 ${sy})`}>
        <text y="-82" fontSize="22" fill={cyan} letterSpacing="2">EU 42</text>
        <g transform="translate(15 -14) scale(.84)" opacity=".6"><Sneaker /></g>
        <g transform="translate(-12 9) scale(.9)"><Sneaker /></g>
        <text y="83" fill={amber} fontSize="26" fontWeight="700">1 pair left</text>
        {(confirmed || shared) && <Stroke at={shared ? t.shared + .9 : 2.6} d="M72 56 C-100 31 -135 93 -20 102 S133 55 62 55" />}
      </g>
      {['Andi', 'Alex'].map((name, index) => {
        const tap = confirmed ? .35 + .75 * index : hybrid ? t.tap
          : id === '05.1' && index === 0 ? t.disable : id === '05.2' && index === 1 ? t.alex : undefined;
        const arrival = id === '02.1' ? t.buyers + index * .55 : 0;
        return (
          <g key={name} transform={`translate(${(index ? 1 : -1)*dx} ${py}) scale(${phoneSize})`}>
            <Reveal at={arrival} rise={arrival ? 22 : 0}>
              <OrderPhone name={name} confirmed={confirmed} tap={tap} locked={!hybrid && (!index || id !== '05.1')} />
              {id === '05.2' && index === 1 && <Stroke at={short ? .4 : 2} d="M-119 162Q-40 168 118 162" />}
            </Reveal>
          </g>
        );
      })}
      {confirmed && <Reveal at={2.6}><text y={portrait ? 386 : 270} fontSize="28" fill={red}>2 orders · 1 pair</text></Reveal>}
      {shared && <Reveal at={t.goal}><text y={portrait ? 463 : 229} fontSize={portrait ? 29 : 27} fill={mint}>Goal · At most 1 confirmed order</text></Reveal>}
    </g>
  );
}

function OpenMap({ portrait }: { portrait: boolean }) {
  // Pull back from the two orders while the shared map comes into view.
  return <>
    <OrientationMap id="03.1" portrait={portrait} />
    <g transform={portrait ? 'translate(345 601)' : 'translate(640 386)'}>
      <g>
        <animateTransform attributeName="transform" type="scale" from="1" to=".4" begin="1.25s" dur="1s" fill="freeze" />
        <animate attributeName="opacity" from="1" to="0" begin="1.4s" dur=".7s" fill="freeze" />
        {['Andi','Alex'].map((name, i) => <g key={name} transform={`translate(${i ? 162 : -162} 0) scale(.9)`}>
          <OrderPhone name={name} confirmed locked tap={undefined} />
        </g>)}
        <text y="275" fontSize="30" fill={red}>2 orders · 1 pair</text>
      </g>
    </g>
  </>;
}

const goals = ['Define the goal', 'Draw the flow', 'Test the design', 'Explain your choice'];

function Blackboard({ id, portrait }: Shot) {
  const count = Number(id.slice(3));
  return (
    <g transform={portrait ? 'translate(345 386) scale(.9)' : 'translate(416 340)'}>
      <text y="-239" fill={cyan} letterSpacing="4" fontSize="21">SYSTEM DESIGN</text>
      <text y="-172" fontSize="39" fontWeight="700">What you’ll learn</text>
      {goals.slice(0, count).map((goal, i) => {
        const active = i === count - 1;
        return (
          <g key={goal} transform={`translate(0 ${-87 + i * 108})`}>
            <Reveal at={active && count === 2 ? 3 : 0} rise={active ? 8 : 0}>
              <rect x="-342" y="-44" width="684" height="88" rx="16" fill={active ? '#0a3340' : '#061b26'} stroke={active ? cyan : '#205065'} />
              <text x="-294" y="10" fontSize="26" fill={active ? amber : cyan}>0{i+1}</text>
              <text x="-243" y="10" textAnchor="start" fontSize="27">{goal}</text>
              <g transform="translate(221 0)">
                {i === 0 && (count === 1 ? <g transform="scale(.75)"><Sneaker /></g> :
                  <text y="7" fontSize="20" fill={mint}>1 pair → 1 buyer</text>)}
                {i === 1 && <>
                  <path d="M-87 -19H-40L5 0H50M-87 19H-40L5 0" fill="none" stroke={cyan} strokeWidth="3" />
                  {[-19,19].map(y => <rect key={y} x="-96" y={y-13} width="18" height="27" rx="4" fill="#123544" stroke={cyan} strokeWidth="2" />)}
                  <text x="62" y="7" fontSize="22" fill={mint}>1 pair</text>
                </>}
                {i === 2 && <>
                  {[0,1,2,3,4,5].map(n => <g key={n} transform={`translate(${n*17-82} 0)`}>
                    <Reveal at={active ? 3+n*.2 : 0} rise={active ? 6 : 0}>
                      <rect x="-6" y="-15" width="12" height="30" rx="4" fill={n < 3 ? mint : amber} />
                    </Reveal>
                  </g>)}
                  <Stroke at={active ? 5 : 0} color={red} d="M47 -15L77 15M77 -15L47 15" />
                </>}
                {i === 3 && <Reveal at={3}>
                  <text x="12" y="7" fontSize="21" fill={mint}>Wait vs. cost</text>
                  <Stroke at={4} d="M-70 18h52" /><Stroke at={6} d="M42 18h53" />
                </Reveal>}
              </g>
            </Reveal>
          </g>
        );
      })}
    </g>
  );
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
        <Stroke at={2} color={mint} d={portrait ? 'M0 18V106M-14 92L0 106L14 92' : 'M-90 0H93M79 -14L93 0L79 14'} />
        <g transform={portrait ? 'translate(0 -250) scale(1.07)' : 'translate(-320 0) scale(1.28)'}>
          <CatalogPhone />
          <Stroke at={4} d="M-115 160Q-24 168 115 160" />
        </g>
        <g transform={portrait ? 'translate(0 300) scale(2.2)' : 'translate(324 0) scale(2.3)'}><Server /></g>
        <text x={portrait ? 0 : 324} y={portrait ? 520 : 218} fontSize="31">Server</text>
      </Reveal>
      <Reveal at={4}><text y={portrait ? -516 : -296} fontSize="34" fill={mint}>Start here</text></Reveal>
    </g>
  </>;
}

export function OrientationStage(props: { beat: Beat; portrait: boolean; short: boolean }) {
  const shot = { id: props.beat.shot, portrait: props.portrait, short: props.short };
  switch (props.beat.shot.slice(0, 2)) {
    case '01': return <Title {...shot} />;
    case '02': case '05': return <Buyers {...shot} />;
    case '03': case '04': return shot.id === '03.1' ? <OpenMap portrait={props.portrait} />
      : <OrientationMap id={shot.id} portrait={props.portrait} />;
    case '06': return <Blackboard {...shot} />;
    case '07': return shot.id === '07.1' ? <OrientationMap id={shot.id} portrait={props.portrait} />
      : shot.id === '07.2' ? <StartHere {...shot} /> : <Title {...shot} />;
  }
}
