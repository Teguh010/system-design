import { LoadBalancer, mapLayout, MapDatabase, MapServer, Travel, type Point } from './VisionStoreMap';
import { amber, cyan, mint, PhoneFrame, Sneaker, white } from './Objects';
import { Reveal } from './Motion';
import { Takeaways } from './Takeaways';
import { bubbleDuration, type Beat } from './episode';
import { retry, sceneFor, type Scene, type Snapshot } from './retry';

type Layout = ReturnType<typeof mapLayout>;
const red = '#ff9486';
const lanes = ['A', 'B'] as const;

function Message({ from, to, via, at, duration, label, color, cut = false }: {
  from: Point; to: Point; via?: Point; at: number; duration: number; label: string; color: string; cut?: boolean;
}) {
  return (
    <g opacity="0">
      <set attributeName="opacity" to="1" begin={at + 's'} dur={duration * (cut ? .75 : 1) + 's'} />
      <Travel from={from} to={to} via={via} start={at} duration={duration} />
      <rect x="-28" y="-18" width="56" height="36" rx="9" stroke={white} strokeWidth="2" fill={color} />
      <text y="7" fontWeight="700" fontSize="21" fill="#041820">{label}</text>
    </g>
  );
}

function Journey({ scene, map }: { scene: Scene; map: Layout }) {
  const { hop, reverse } = scene;
  return (
    <>
      {scene.changes.map(({ at, action, attempt }, i) => {
        const { phonePort, via, rackPort, innerPort, dbPort } = map.route(action.lane);
        const label = attempt.key ?? '+1';
        if (action.kind === 'send') return (
          <g key={i}>
            <Message from={reverse ? rackPort : phonePort} via={via} to={reverse ? phonePort : rackPort}
              at={reverse ? at - hop : at} duration={hop} label={label} color={cyan} />
            {attempt.tap && !reverse && <g transform={map.route('A').phone}>
              <circle cy="119" r="12" fill="none" stroke={amber} strokeWidth="6" opacity="0">
                <animate attributeName="r" from="10" to="69" begin={at + 's'} dur=".48s" />
                <animate attributeName="opacity" from="1" to="0" begin={at + 's'} dur=".48s" />
              </circle>
            </g>}
          </g>
        );
        if (action.kind === 'save') return (
          <g key={i}>
            <Message from={reverse ? dbPort : innerPort} to={reverse ? innerPort : dbPort}
              at={reverse ? at : at - hop} duration={hop} label={label} color={attempt.reused ? mint : amber} />
            <g transform={map.database} opacity="0">
              <rect x="-85" y="34" width="170" height="103" stroke={attempt.reused ? mint : amber} strokeWidth="4" fill="none" rx="11" />
              <animate attributeName="opacity" values="0;1;1;0" begin={at + 's'} dur=".8s" />
            </g>
          </g>
        );
        const lost = action.kind === 'lost';
        const start = reverse ? at : at - (lost ? 1.75 : 2) * hop;
        const result = '#' + attempt.result;
        return (
          <g key={i}>
            <Message from={reverse ? innerPort : dbPort} to={reverse ? dbPort : innerPort} at={reverse ? start + hop : start}
              duration={hop} label={result} color={mint} />
            <Message from={reverse ? phonePort : rackPort} via={via} to={reverse ? rackPort : phonePort}
              at={reverse ? start : start + hop} duration={hop} label={result} color={mint} cut={lost} />
            {lost && <g transform={`translate(${(via[0] + phonePort[0]) / 2} ${(via[1] + phonePort[1]) / 2})`} opacity="0">
              <set attributeName="opacity" to="1" begin={at + 's'} dur="1.6s" />
              <circle r="24" fill="#38151b" stroke={red} strokeWidth="2" />
              <path d="M-11 -11L11 11M-11 11L11 -11" stroke={red} strokeWidth="6" />
            </g>}
          </g>
        );
      })}
    </>
  );
}

function Ticket({ x, text, color }: { x: number; text: string; color: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M-139 -37H139V-10a10 10 0 0 0 0 20V37H-139V10a10 10 0 0 0 0 -20Z"
        fill="#092431" stroke={color} strokeWidth="2" />
      <text y="9" fontWeight="650" fontSize={Math.min(24, 410 / text.length)} fill={color}>{text}</text>
    </g>
  );
}

function Receipts({ frame, tall, id }: { frame: Snapshot; tall: boolean; id: string }) {
  const preview = id === '03.2';
  const gap = tall ? 152 : 179;
  return (
    <g transform={`translate(0 ${tall ? 1136 : 657})`}>
      {preview ? [0, 1].map((i) => (
        <Reveal key={i} at={i ? 3.4 : .2}>
          <Ticket x={i ? gap : -gap} text={i ? 'Retry · K7' : 'First try · K7'} color={amber} />
        </Reveal>
      )) : frame.attempts.slice(-2).map((item, i) => (
        <Ticket key={i} x={i ? gap : -gap} color={item.reused ? mint : item.key ? amber : cyan}
          text={item.lane + ' · ' + (item.key ?? 'No key') + (item.result ? ' → #' + item.result : '')} />
      ))}
    </g>
  );
}

function Status({ frame, map, id, short }: { frame: Snapshot; map: Layout; id: string; short: boolean }) {
  const term = short ? undefined : retry.terms.find((item) => item.shot === id);
  const current = frame.attempts.at(-1);
  const showKey = id === '03.1' || id === '03.2' || id === '03.3';
  const key = current?.key ?? (showKey || id === '04.1' ? 'K7' : undefined);
  const match = current?.reused;
  const pause = id === '01.2' || id === '03.4';
  const slow = id === '02.1' || id === '02.2' || id === '04.1' || id === '04.2';
  const waiting = frame.phone === 'Waiting…';
  return (
    <>
      <g transform={map.route('A').phone}>
        <text y="-99" fontSize="30" fill={white}>Andi’s phone</text>
        <g transform="translate(0 -58) scale(.64)"><Sneaker /></g>
        <text y="0" fontSize="27">1 pair</text>
        {key && <Reveal at={id === '03.1' ? 8 : 0} rise={0}>
          <rect x="-56" y="14" width="112" height="52" rx="9" fill="#312b1a" stroke={amber} strokeWidth="2" />
          <text y="52" fontSize="34" fill={amber} fontWeight="700">{key}</text>
        </Reveal>}
        <rect x="-117" y="84" width="234" height="66" rx="14" fill="#082632" stroke={waiting ? amber : cyan} />
        <text y="129" fontSize={frame.phone === 'Place Order' ? 29 : 35} fill={waiting ? amber : frame.phone === 'Place Order' ? white : mint}>{frame.phone}</text>
      </g>
      <g transform={map.database}>
        <rect x="-85" y="34" width="170" height="103" rx="11" fill="#041820" stroke={cyan} />
        <text fontSize="19" y="58" fill={cyan}>Orders</text>
        {!frame.orders.length && <text y="103" fill={amber} fontSize="21">None yet</text>}
        {frame.orders.map(({ key: code, number }, i) => (
          <text key={number} y={89 + i * 34} fontSize="23" fontWeight="650" fill={mint}>
            {code ? code + ' → ' : ''}#{number}
          </text>
        ))}
      </g>
      {lanes.map((lane) => {
        const item = frame.attempts.slice().reverse().find((a) => a.lane === lane);
        if (!item) return null;
        return (
          <g key={lane} transform={map.route(lane).rack}>
            <text y="101" fontSize="24" fill={item.reused ? mint : amber}>
              {item.reused ? 'Reuse #' + item.result : item.result ? 'New #' + item.result : item.key ?? 'Request'}
            </text>
          </g>
        );
      })}
      <Receipts frame={frame} tall={map.tall} id={id} />
      {id === '03.3' && (
        <g transform={`translate(0 ${map.tall ? 173 : 133})`} fontSize="24" fontWeight="650">
          <text x="-20" textAnchor="end" fill={amber}>App → {key}</text>
          {current?.result != null && (
            <text x="20" textAnchor="start" fill={mint}>Server {current.lane} → #{current.result}</text>
          )}
        </g>
      )}
      {id === '02.3' ? (
        <text y={map.tall ? 173 : 133} fontSize="24" fill={amber}>Ⅱ  Timeout</text>
      ) : !id.startsWith('05.') && !showKey && frame.taps > 0 && (
        <text y={map.tall ? 173 : 133} fontSize={map.tall ? 21 : 24} fill={match ? mint : cyan}>
          {term && <set attributeName="opacity" to="0" begin={term.at + 's'} dur={bubbleDuration + 's'} />}
          {pause ? 'Ⅱ  ' : slow ? '▷ Slow motion · ' : ''}{frame.taps} {frame.taps === 1 ? 'tap' : 'taps'} · {frame.attempts.length} {frame.attempts.length === 1 ? 'request' : 'requests'} · {frame.orders.length} {frame.orders.length === 1 ? 'order' : 'orders'}
        </text>
      )}
      {id === '01.1' && frame.orders.length === 2 && (
        <g transform={map.database}>
          <Reveal at={6.5} rise={0}><rect x="-89" y="30" width="178" height="111" rx="13" fill="none" stroke={amber} strokeWidth="4" /></Reveal>
        </g>
      )}
      {id === '03.1' && !short && <Reveal at={8}><text y={map.tall ? 1134 : 655} fontSize="28" fill={amber}>K7 · Key from Andi’s phone</text></Reveal>}
    </>
  );
}

function Search({ end, tall }: { end: boolean; tall: boolean }) {
  return (
    <g transform={`translate(${tall ? 340 : 640} ${tall ? 572 : 363})`}>
      <text y={tall ? -370 : -279} fontSize="32" fill={cyan}>{end ? 'Episode 07 · Search' : 'Andi wants running shoes'}</text>
      <g transform={`scale(${tall ? 1.7 : 1.23})`}>
        <PhoneFrame focus>
          <rect x="-116" y="-112" width="232" height="49" rx="9" stroke={cyan} fill="#0b2c39" />
          <Reveal at={end ? 0 : 3} rise={0}>
            <text y="-80" fontSize="20">shoes</text>
            <Reveal at={end ? 0 : 5} rise={0}>
              <rect x="-110" y="-108" width="220" height="40" fill="#0b2c39" />
              <text y="-80" fontSize="20">shoes for running</text>
            </Reveal>
          </Reveal>
          <Reveal at={end ? 0 : 6.3}><text y="-5" fill={mint} fontSize="25">Running shoes</text></Reveal>
          <Reveal at={end ? 0 : 7.4}>
            <text y="52" fontSize="25" fill={amber}>Futsal shoes</text>
            <text y="109" fontSize="22" fill={amber}>Basketball shoes</text>
          </Reveal>
        </PhoneFrame>
      </g>
      <Reveal at={end ? 0 : 7.4}><text y={tall ? 500 : 310} fontSize="30" fill={amber}>Why are futsal shoes here?</text></Reveal>
    </g>
  );
}

// Stamp the second ticket when the database returns the original order number.
function Match({ scene, tall }: { scene: Scene; tall: boolean }) {
  return (
    <>
      {scene.changes.map(({ action, attempt, at }) => {
        if (action.kind !== 'save' || !attempt.reused) return null;
        return (
          <g key={at} transform={`translate(${tall ? 152 : 179} ${tall ? 1136 : 657})`}>
            <g opacity="0">
              <animate attributeName="opacity" values="0;1;1;0" begin={at + 's'} dur="1.65s" />
              <animateTransform attributeName="transform" type="scale" values="1.28;.92;1;1"
                keyTimes="0;.12;.24;1" begin={at + 's'} dur="1.65s" />
              <g transform="rotate(-5)">
                <rect x="-126" y="-29" width="252" height="58" rx="8" stroke={mint} strokeWidth="4" fill="#06362b" />
                <text y="9" fontWeight="700" fontSize="24" fill={mint}>SAME · #{attempt.result}</text>
              </g>
            </g>
          </g>
        );
      })}
    </>
  );
}

export function RetryStage({ beat, portrait: tall, short }: { beat: Beat; portrait: boolean; short: boolean }) {
  const id = beat.shot;
  if (id.startsWith('06.')) return <Search tall={tall} end={id === '06.2'} />;
  const scene = sceneFor(id, short);
  const map = mapLayout(tall, 1);
  const recap = id.startsWith('05.');
  const x = tall ? 340 : 640;
  const term = short ? undefined : retry.terms.find((item) => item.shot === id);
  const targets: Record<string, Point> = {
    Retry: [x - 220, 94], 'Idempotency Key': [x, 94], Idempotency: [x + 220, 94],
  };
  return (
    <>
      <g transform={`translate(${x} 0)`}>
        <LoadBalancer map={map} />
        {lanes.map((lane) => {
          const route = map.route(lane);
          return (
            <g key={lane}>
              <path d={`M${route.innerPort.join(' ')}L${route.dbPort.join(' ')}`} stroke={cyan}
                strokeDasharray="8 7" strokeWidth="3" opacity=".46" />
              <g transform={route.rack}><MapServer lane={lane} /></g>
            </g>
          );
        })}
        <g transform={map.database}><MapDatabase /></g>
        <g transform={map.route('A').phone}><PhoneFrame focus /></g>
        {!recap && <g>
          {term && <set attributeName="opacity" to="0" begin={term.at + 's'} dur={bubbleDuration + 's'} />}
          <Reveal at={0}><text y={tall ? 115 : 87} fontWeight="700" fontSize={tall ? 31 : 37}>
            {scene.reverse ? '◀◀ ' : ''}{scene.title}
          </text></Reveal>
        </g>}
        {[scene.start, ...scene.changes.map((change) => change.frame)].map((frame, i) => {
          const prev = scene.changes[i - 1];
          const next = scene.changes[i];
          return (
            <g key={i} opacity={prev ? 0 : 1}>
              {prev && <set attributeName="opacity" to="1" begin={prev.at + 's'} fill="freeze" />}
              {next && <set attributeName="opacity" to="0" begin={next.at + 's'} fill="freeze" />}
              <Status frame={frame} id={id} map={map} short={short} />
            </g>
          );
        })}
        <Journey scene={scene} map={map} />
        <Match scene={scene} tall={tall} />
      </g>
      {!short && <Takeaways id={id} portrait={tall} terms={retry.terms} targets={recap ? targets : undefined} />}
    </>
  );
}
