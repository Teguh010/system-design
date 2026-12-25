import { LoadBalancer, mapLayout, MapDatabase, MapServer, Travel, type Point } from './VisionStoreMap';
import { amber, cyan, mint, PhoneFrame, Sneaker, white } from './Objects';
import { Reveal } from './Motion';
import { Takeaways } from './Takeaways';
import { bubbleDuration, type Beat } from './episode';
import { joinAt, lanes, shotFor, stock, taps, type Frame, type Lane, type Shot } from './stock';

const coral = '#ff9281';
const layout = (tall: boolean, lane: Lane) => mapLayout(tall, 2).route(lane);

function Hardware({ lane, tall }: { lane: Lane; tall: boolean }) {
  const pos = layout(tall, lane);
  return (
    <>
      <path d={`M${pos.innerPort.join(' ')}L${pos.dbPort.join(' ')}`}
        fill="none" stroke={cyan} strokeDasharray="7 6" strokeWidth="3" opacity=".5" />
      <g transform={pos.phone}>
        <PhoneFrame focus>
          <text y="-91" fontWeight="700" fontSize="36">{lane === 'A' ? 'Andi' : 'Alex'}</text>
          <g transform="translate(0 -24) scale(.89)"><Sneaker /></g>
          <text y="54" fontSize="30">1 pair</text>
        </PhoneFrame>
      </g>
      <g transform={pos.rack}>
        <MapServer lane={lane} />
      </g>
    </>
  );
}

function StockDisplay({ tall, frame, teaser }: { tall: boolean; frame: Frame; teaser: boolean }) {
  return (
    <g transform={mapLayout(tall, 2).database}>
      <rect x="-83" y="34" width="166" height="102" rx="12" fill="#05181f" fillOpacity=".94" stroke={cyan} />
      <text y="65" fontSize="19" fill={cyan}>Stock · EU 42</text>
      <text y="119" fontSize={teaser ? 34 : 55} fontWeight="700" fill={teaser || frame.stock ? mint : amber}>
        {teaser ? 'In stock' : frame.stock}
      </text>
    </g>
  );
}

function Result({ frame, lane, tall, teaser }: { frame: Frame; lane: Lane; tall: boolean; teaser: boolean }) {
  const pos = layout(tall, lane);
  const order = frame.orders[lane];
  const color = order.answered ? (order.accepted ? mint : coral) : frame.sent ? amber : cyan;
  const label = order.answered ? (order.accepted ? 'Success' : 'Sold Out') : frame.sent ? 'Waiting…' : 'Place Order';
  const note = order.seen !== undefined ? 'Read ' + order.seen :
    order.accepted !== undefined ? (order.accepted ? 'Got 1' : 'Sold Out') : '';
  return (
    <>
      <g transform={pos.phone}>
        <rect x="-116" y="78" width="232" height="70" rx="16" fill="#0b2832" stroke={color} strokeWidth="3" />
        <text y="125" fontSize={label === 'Place Order' ? 29 : 37} fontWeight="700" fill={color}>{label}</text>
      </g>
      {!teaser && note && (
        <g transform={pos.rack}>
          <text y="102" fontSize="26" fill={amber} fontWeight="650">{note}</text>
        </g>
      )}
    </>
  );
}

function Flight({ from, via, to, at, duration, ink, reverse }: {
  from: Point; via?: Point; to: Point; at: number; duration: number; ink: string; reverse: boolean;
}) {
  const source = reverse ? to : from;
  const dest = reverse ? from : to;
  const begin = at - duration + 's';
  return (
    <g>
      <g opacity="0">
        <set attributeName="opacity" to="1" begin={begin} dur={duration + 's'} />
        <Travel from={source} via={via} to={dest} start={at - duration} duration={duration} />
        <circle r="24" fill={ink} opacity=".18" />
        <path d="M0 -15 14 -8V8L0 15 -14 8V-8Z" fill={ink} stroke={white} strokeWidth="2" />
        <path d="M-14 -8L0 0 14 -8M0 0V15" stroke="#174555" strokeWidth="2" fill="none" />
      </g>
      <circle cx={dest[0]} cy={dest[1]} r="14" fill="none" stroke={ink} strokeWidth="3" opacity="0">
        <animate attributeName="r" from="14" to="36" begin={at + 's'} dur=".37s" />
        <animate attributeName="opacity" from="1" to="0" begin={at + 's'} dur=".37s" />
      </circle>
    </g>
  );
}

function Flights({ shot, tall }: { shot: Shot; tall: boolean }) {
  return (
    <>
      {shot.moves.map(({ event, at, frame }) => {
        const timing = { at, duration: shot.travel, reverse: shot.reverse };
        if (event.kind === 'send') return lanes.map((lane) => {
          const p = layout(tall, lane);
          return <Flight key={lane} {...timing} from={p.phonePort} via={p.via} to={p.rackPort} ink={cyan} />;
        });
        const p = layout(tall, event.lane);
        if (event.kind === 'answer') {
          const ink = frame.orders[event.lane].accepted ? mint : coral;
          return <Flight key={at} {...timing} from={p.rackPort} via={p.via} to={p.phonePort} ink={ink} />;
        }
        const reading = event.kind === 'read';
        return <Flight key={at} {...timing} from={reading ? p.dbPort : p.innerPort}
          to={reading ? p.innerPort : p.dbPort} ink={reading ? amber : '#bfacff'} />;
      })}
    </>
  );
}

// The strip holds only the database actions already seen. A step disappears
// at its original boundary on rewind, including the second write of zero.
function History({ frame, tall, atomic }: { frame: Frame; tall: boolean; atomic: boolean }) {
  const slots = atomic ? 2 : 4;
  const dx = (tall ? 608 : 944) / slots;
  return (
    <g transform={`translate(${tall ? 0 : -130} ${tall ? 1135 : 664})`}>
      <path d={`M${-dx * slots / 2} -47h${dx * slots}`} stroke="#1d4653" strokeWidth="4" />
      {Array.from({ length: slots }, (_, i) => {
        const step = frame.steps[i];
        const current = i === frame.steps.length - 1;
        const ink = current ? mint : step ? cyan : '#27505b';
        return (
          <g key={i} transform={`translate(${(i - (slots - 1) / 2) * dx} 0)`}>
            <circle cy="-47" r={current ? 9 : 6} fill={ink} />
            <rect x={-dx / 2 + 6} y="-26" width={dx - 12} height="55" rx="12" fill={current ? '#0c332e' : '#061c24'} stroke={ink} strokeWidth="2" />
            <text y="10" fill={step ? ink : '#63909b'} fontSize={tall && !atomic ? 22 : 28}>{step ?? '·'}</text>
          </g>
        );
      })}
    </g>
  );
}

function Merge({ tall, merged }: { tall: boolean; merged: boolean }) {
  const gap = tall ? 149 : 229;
  return (
    <g transform={`translate(0 ${tall ? 1125 : 661})`}>
      {!merged && <g>
        <set attributeName="opacity" to="0" begin={joinAt + 1 + 's'} fill="freeze" />
        {['Check stock', 'Subtract 1'].map((label, i) => {
          const x = i ? gap : -gap;
          return (
            <g key={label} transform={`translate(${x} 0)`}>
              <animateTransform attributeName="transform" type="translate" from={x + ' 0'} to={(i ? 103 : -103) + ' 0'}
                begin={joinAt + 's'} dur="1s" fill="freeze" />
              <rect x="-100" y="-36" width="200" height="72" rx="15" fill="#0b2935" stroke={cyan} strokeWidth="2" />
              <text y="9" fontSize="26">{label}</text>
            </g>
          );
        })}
      </g>}
      <Reveal at={merged ? 0 : joinAt + 1} rise={0}>
        <rect x="-272" y="-41" width="544" height="82" rx="18" stroke={mint} strokeWidth="3" fill="#09312e" />
        <path d="M-245 -6h30v24h-30ZM-240 -6v-7a10 10 0 0 1 20 0v7" stroke={mint} strokeWidth="3" fill="none" />
        <text x="26" y="10" fontSize="27" fill={mint}>If in stock, subtract 1</text>
      </Reveal>
    </g>
  );
}

function DoubleTap({ tall, end }: { tall: boolean; end: boolean }) {
  return (
    <>
      <g transform={layout(tall, 'A').phone}>
        {!end && taps.map((at) => (
          <g key={at} transform="translate(0 113)" opacity="0">
            <animate attributeName="opacity" values="1;1;0" begin={at + 's'} dur=".55s" />
            <circle r="16" fill={amber} />
            <circle r="16" fill="none" stroke={amber} strokeWidth="4">
              <animate attributeName="r" from="16" to="70" begin={at + 's'} dur=".55s" />
            </circle>
          </g>
        ))}
      </g>
      <g transform={`translate(0 ${tall ? 1123 : 661})`}>
        {taps.map((at, i) => (
          <g key={at} transform={`translate(${i ? 141 : -141} 0)`}>
            <Reveal at={end ? 0 : at} rise={end ? 0 : 9}>
              <rect x="-119" y="-35" width="238" height="70" rx="16" stroke={amber} fill="#30271c" />
              <text y="10" fontSize="29" fill={amber}>Taps {i + 1}</text>
            </Reveal>
          </g>
        ))}
      </g>
    </>
  );
}

function Heading({ shot, id, tall, recap }: { shot: Shot; id: string; tall: boolean; recap: boolean }) {
  const term = stock.terms.find((item) => item.shot === id);
  const freeze = id === '01.1';
  const slow = id.startsWith('02.') || id === '03.1' || id === '03.2';
  const rerun = id === '03.4' || id === '04.6';
  const marker = shot.reverse ? '◀◀  REWIND' : id === '01.2' || id === '02.3' || id === '03.3' ? 'Ⅱ  PAUSED' :
    slow ? '▷  SLOW MOTION' : rerun ? '↻  RESET TO 1 PAIR' : '';
  const y = tall ? 121 : 86;
  return (
    <g>
      {term && <set attributeName="opacity" to="0" begin={term.at + 's'} dur={bubbleDuration + 's'} />}
      {!recap && <Reveal at={0}>
        <text y={y} fontWeight="700" fontSize={tall ? 32 : 39}>{shot.title}</text>
      </Reveal>}
      {marker && <text y={y + 43} fontSize="24" letterSpacing="2" fill={amber}>
        {shot.reverse && <set attributeName="opacity" to="0" begin="4.4s" fill="freeze" />}
        {rerun && <set attributeName="opacity" to="0" begin="2s" fill="freeze" />}
        {marker}
      </text>}
      {shot.reverse && <Reveal at={4.4}><text y={y + 43} fill={mint} fontSize="24">Initial stock · 1 pair</text></Reveal>}
      {id === '04.3' && <Reveal at={3.8}>
        <text y={y + 43} fontSize="24" fill={amber}>Ⅱ  PAUSED</text>
      </Reveal>}
      {freeze && <g opacity="0">
        <set attributeName="opacity" to="1" begin="6.5s" fill="freeze" />
        <text y={y + 43} fontSize="26" fill={amber}>Ⅱ  Two confirmations?</text>
        {lanes.map((lane) => (
          <g key={lane} transform={layout(tall, lane).phone}>
            <path d="M-119 50h-34v36M119 50h34v36M-119 167h-34v-36M119 167h34v-36"
              fill="none" stroke={amber} strokeWidth="5" />
          </g>
        ))}
      </g>}
      {recap && <text y={tall ? 173 : 126} fontSize="31" fill={id === '05.1' ? amber : mint}>{shot.title}</text>}
    </g>
  );
}

// Episode 04 ends on the same map and order state as the opening case in 05.
export function StockDiagram({ shot, tall, teaser = false, history = false }: {
  shot: Shot; tall: boolean; teaser?: boolean; history?: boolean;
}) {
  const map = mapLayout(tall, 2);
  return (
    <>
      <LoadBalancer map={map} quiet={teaser} />
      {lanes.map((lane) => (
        <g key={lane} opacity={teaser && lane === 'B' ? .18 : 1}>
          <Hardware lane={lane} tall={tall} />
        </g>
      ))}
      <g transform={map.database}><MapDatabase /></g>
      {[shot.start, ...shot.moves.map((move) => move.frame)].map((frame, i) => {
        const previous = shot.moves[i - 1];
        const next = shot.moves[i];
        return (
          <g key={i} opacity={previous ? 0 : 1}>
            {previous && <set attributeName="opacity" to="1" begin={previous.at + 's'} fill="freeze" />}
            {next && <set attributeName="opacity" to="0" begin={next.at + 's'} fill="freeze" />}
            <StockDisplay tall={tall} frame={frame} teaser={teaser} />
            {lanes.map((lane) => (
              <g key={lane} opacity={teaser && lane === 'B' ? .18 : 1}>
                <Result frame={frame} lane={lane} tall={tall} teaser={teaser} />
              </g>
            ))}
            {history && <History frame={frame} tall={tall} atomic={shot.atomic} />}
          </g>
        );
      })}
      <Flights shot={shot} tall={tall} />
    </>
  );
}

export function StockStage({ beat, portrait: tall, short }: { beat: Beat; portrait: boolean; short: boolean }) {
  const id = beat.shot;
  const shot = shotFor(id, short);
  const intro = id.startsWith('01.');
  const merge = id === '04.1' || id === '04.2';
  const recap = id.startsWith('05.');
  const teaser = id.startsWith('06.');
  const x = tall ? 340 : 640;
  const targets: Record<string, Point> = {
    'Race Condition': [x - 147, tall ? 96 : 63], 'Atomic Operation': [x + 147, tall ? 96 : 63],
  };
  return (
    <>
      <g transform={`translate(${x} 0)`}>
        <StockDiagram shot={shot} tall={tall} teaser={teaser} history={!teaser && !merge && !intro} />
        <Heading shot={shot} id={id} tall={tall} recap={recap} />
        {intro && <g transform={`translate(0 ${tall ? 1113 : 657})`}>
          <rect x="-266" y="-4" width="532" height="8" rx="4" fill="#163742" />
          <g transform={`translate(${shot.reverse || id === '01.2' ? 266 : -266} 0)`}>
            {shot.moves.length > 0 && <animateTransform attributeName="transform" type="translate"
              from={shot.reverse ? '266 0' : '-266 0'} to={shot.reverse ? '-266 0' : '266 0'}
              begin={shot.moves[0]!.at - shot.travel + 's'}
              dur={shot.moves.at(-1)!.at - shot.moves[0]!.at + shot.travel + 's'} fill="freeze" />}
            <circle r="13" fill={amber} stroke={white} strokeWidth="2" />
          </g>
        </g>}
        {merge && <Merge tall={tall} merged={id === '04.2'} />}
        {teaser && <DoubleTap tall={tall} end={id === '06.2'} />}
      </g>
      {!short && !teaser && <Takeaways id={id} portrait={tall} terms={stock.terms} targets={recap ? targets : undefined} />}
    </>
  );
}
