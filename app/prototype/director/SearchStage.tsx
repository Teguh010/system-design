import { Phone, PhoneFrame, amber, cyan, mint, white } from './Objects';
import { Reveal } from './Motion';
import { Takeaways } from './Takeaways';
import { LoadBalancer, MapDatabase, MapServer, Travel, mapLayout, type Point } from './VisionStoreMap';
import { bubbleDuration, type Beat } from './episode';
import {
  answerAt, comparison, frontendAt, insideApp, mismatchAt, priceAt, queries, refreshAt, search, searchScene, staleResults, verdictAt,
  type Query, type SearchFrame, type SearchScene,
} from './search';

type Layout = ReturnType<typeof mapLayout>;
const ids = [1, 2] as const;
const color = (id: Query) => id === 1 ? amber : mint;
const lane = (id: Query) => id === 1 ? 'A' : 'B';
const red = '#ff9187';

function ShoeList({ query }: { query: Query }) {
  return (
    <>
      <text y="-5" fontSize="25" fill={mint}>Running shoes</text>
      {query === 1 && (
        <g fill={amber}>
          <text y="52" fontSize="25">Futsal shoes</text>
          <text y="109" fontSize="22">Basketball shoes</text>
        </g>
      )}
    </>
  );
}

function Results({ frame, checkID }: { frame: SearchFrame; checkID: boolean }) {
  const { latest, displayed } = frame;
  return (
    <>
      <rect x="-116" y="-112" width="232" height="49" rx="9" stroke={cyan} fill="#0b2c39" />
      <text y="-80" fontSize="20" fill={latest ? white : cyan}>{latest ? queries[latest] : 'Search'}</text>
      {latest && !displayed && <text y="29" fontSize="23" fill={cyan}>Searching…</text>}
      {displayed && <ShoeList query={displayed} />}
      {checkID && latest && (
        <g transform="translate(0 144)">
          <rect x="-107" y="-22" width="214" height="40" rx="12" stroke={color(latest)} fill="#072832" />
          <text y="6" fontSize="24" fill={color(latest)}>Latest · #{latest}</text>
        </g>
      )}
    </>
  );
}

// Render from the shot clock, including when the presenter jumps straight to a beat.
function Screen({ data, showID = data.checkID }: { data: SearchScene; showID?: boolean }) {
  return (
    <PhoneFrame focus>
      {[data.initial, ...data.changes.map(({ frame }) => frame)].map((frame, i) => {
        const previous = data.changes[i - 1];
        const next = data.changes[i];
        return (
          <g key={i} opacity={previous ? 0 : 1}>
            {previous && <set attributeName="opacity" to="1" begin={previous.at + 's'} fill="freeze" />}
            {next && <set attributeName="opacity" to="0" begin={next.at + 's'} fill="freeze" />}
            <Results frame={frame} checkID={showID} />
            {previous && !data.rewind && (
              <rect x="-117" y={previous.kind === 'send' ? -112 : -42} width="234"
                height={previous.kind === 'send' ? 49 : 168} rx="11" strokeWidth="3"
                stroke={previous.kind === 'receive' && previous.id !== frame.latest ? (data.checkID ? mint : amber) : cyan}
                fill="none" opacity="0">
                <animate attributeName="opacity" values="1;1;0" begin={previous.at + 's'} dur=".75s" />
              </rect>
            )}
          </g>
        );
      })}
    </PhoneFrame>
  );
}

function CloseUp({ data, tall }: { data: SearchScene; tall: boolean }) {
  const paused = !data.changes.length;
  return (
    <g transform={`translate(0 ${tall ? 572 : 363})`}>
      <text y={tall ? -370 : -279} fontSize={tall ? 27 : 32} fill={cyan}>{data.title}</text>
      <g transform={`scale(${tall ? 1.7 : 1.23})`}>
        <Screen data={data} />
        {paused && <rect x="-116" y="-112" width="232" height="49" rx="9" fill="none" stroke={amber} strokeWidth="3">
          <animate attributeName="opacity" values=".2;1;.2;1" dur="2.3s" fill="freeze" />
        </rect>}
      </g>
      {data.rewind && <Reveal at={data.changes[0]!.at}>
        <text y={tall ? -419 : -317} fontSize="22" fill={amber}>◀◀ Rewind</text>
      </Reveal>}
      {!data.rewind && <Reveal at={paused ? 0 : 5.8}>
        <text y={tall ? 500 : 310} fontSize="30" fill={amber}>Why are futsal shoes here?</text>
      </Reveal>}
    </g>
  );
}

// Each lane has two legs: request to the server and response back to the phone.
// A completed leg stays visible across cuts. It does not measure wall-clock time.
function LaneStatus({ id, data }: { id: Query; data: SearchScene }) {
  const frames = [data.initial, ...data.changes.map((event) => event.frame)];
  return frames.map((frame, index) => {
    const start = data.changes[index - 1]?.at;
    const end = data.changes[index]?.at;
    const arrived = frame.arrivals.includes(id);
    const visible = frame.displayed === id;
    const status = !arrived ? 'Waiting' : visible ? 'On screen' : data.checkID ? 'Ignored' : 'Replaced';
    return (
      <text key={index} opacity={start === undefined ? 1 : 0}
        fill={!arrived ? cyan : visible ? color(id) : data.checkID ? amber : red}>
        {start !== undefined && <set attributeName="opacity" to="1" begin={start + 's'} fill="freeze" />}
        {end !== undefined && <set attributeName="opacity" to="0" begin={end + 's'} fill="freeze" />}
        {status}
      </text>
    );
  });
}

function Lane({ data, id, tall }: { data: SearchScene; id: Query; tall: boolean }) {
  const sent = data.changes.find((e) => e.kind === 'send' && e.id === id);
  const reply = data.changes.find((e) => e.kind === 'receive' && e.id === id);
  if (!sent && (data.initial.latest ?? 0) < id) return null;
  const ink = color(id);
  const w = tall ? 313 : 514;
  const left = tall ? -51 : -164;
  const right = tall ? 120 : 244;
  const half = (right - left) / 2;
  const y = (tall ? 1110 : 605) + (id - 1) * (tall ? 75 : 67);
  const arrived = data.initial.arrivals.includes(id);
  return (
    <g transform={`translate(0 ${y})`}>
      <Reveal at={sent?.at ?? 0} rise={sent ? 8 : 0}>
        <rect x={-w} y="-27" width={2 * w} height="54" rx="14" fill="#061d29" stroke={ink} strokeOpacity=".55" />
        <text x={-w + 14} y="7" textAnchor="start" fontSize={tall ? 18 : 23} fill={ink}>
          {lane(id)} · {queries[id]}
        </text>
        <path d={`M${left} 0H${right}`} stroke="#1f4452" strokeWidth="7" strokeLinecap="round" />
        {[sent, reply].map((move, i) => (
          <g key={i} transform={`translate(${left + half * i} 0)`}>
            <rect y="-4" height="8" rx="4" width={!move && (i === 0 || arrived) ? half : 0} fill={ink}>
              {move && <animate attributeName="width" from="0" to={half} begin={move.start + 's'} dur={data.hop + 's'} fill="freeze" />}
            </rect>
            {move && <circle r="7" fill={white} opacity="0">
              <set attributeName="opacity" to="1" begin={move.start + 's'} dur={data.hop + 's'} />
              <animate attributeName="cx" from="0" to={half} begin={move.start + 's'} dur={data.hop + 's'} />
            </circle>}
          </g>
        ))}
        <circle cx={left + half} r="6" fill="#041920" stroke={ink} strokeWidth="2" />
        <g transform={`translate(${(right + w) / 2} 7)`} fontSize={tall ? 20 : 24}>
          <LaneStatus data={data} id={id} />
        </g>
      </Reveal>
    </g>
  );
}

function Network({ data, map }: { data: SearchScene; map: Layout }) {
  return (
    <>
      <g opacity={data.checkID ? .55 : 1}><LoadBalancer map={map} /></g>
      <g transform={map.database} opacity=".32"><MapDatabase active={false} /></g>
      {ids.map((id) => {
        const route = map.route(lane(id));
        const send = data.changes.find((e) => e.kind === 'send' && e.id === id);
        const active = (data.initial.latest ?? 0) >= id;
        return (
          <g key={id}>
            <path d={`M${route.innerPort.join(' ')}L${route.dbPort.join(' ')}`} stroke={cyan}
              strokeDasharray="8 7" opacity=".19" strokeWidth="3" />
            <g transform={route.rack} opacity={active ? 1 : .38}>
              {send && <set attributeName="opacity" to="1" begin={send.start + data.hop + 's'} fill="freeze" />}
              <MapServer lane={lane(id)} />
              {send && <circle cy="-33" r="38" stroke={color(id)} strokeWidth="4" fill="none" opacity="0">
                <animate attributeName="opacity" values="0;1;0" dur=".6s" begin={send.start + data.hop + 's'} />
                <animate attributeName="r" from="38" to="80" dur=".6s" begin={send.start + data.hop + 's'} />
              </circle>}
            </g>
            <Lane id={id} data={data} tall={map.tall} />
          </g>
        );
      })}
      <g transform={map.route('A').phone}>
        <text x={map.tall ? -282 : 0} y={map.tall ? 0 : -225} fill={cyan} fontSize={map.tall ? 35 : 27}>Frontend</text>
        <Screen data={data} />
      </g>
      {data.changes.map(({ kind, id, start }) => {
        const { phonePort, via, rackPort } = map.route(lane(id));
        const back = kind === 'receive';
        return (
          <g key={kind + id} opacity="0">
            <set attributeName="opacity" to="1" begin={start + 's'} dur={data.hop + 's'} />
            <Travel from={back ? rackPort : phonePort} via={via} to={back ? phonePort : rackPort}
              start={start} duration={data.hop} />
            <rect x="-29" y="-19" width="58" height="38" rx={back ? 18 : 8} stroke={white} strokeWidth="2" fill={color(id)} />
            <text y="8" fill="#041820" fontSize="23" fontWeight="750">{lane(id)}</text>
          </g>
        );
      })}
    </>
  );
}

// The IDs live in the app. Only the server letters travel over the network.
function AppMemory({ data, tall, inspect }: { data: SearchScene; tall: boolean; inspect: boolean }) {
  return (
    <>
      <g transform={`translate(${tall ? 0 : -338} 397) scale(${tall ? 1 : 1.06})`}>
        <Screen data={data} showID={false} />
      </g>
      <g transform={`translate(${tall ? 0 : 164} ${tall ? 887 : 397})`}>
        <path d={tall ? 'M0 -237V-186' : 'M-348 0H-282'} stroke={cyan} strokeDasharray="6 5" strokeWidth="3" />
        <rect x="-282" y="-186" width="564" height="372" rx="24" fill="#061d29" stroke={cyan} strokeWidth="2" />
        <text y="-136" fontSize="29" fill={cyan}>Frontend · App memory</text>
        {ids.map((id) => {
          const sent = data.changes.find((e) => e.kind === 'send' && e.id === id);
          const reply = data.changes.find((e) => e.kind === 'receive' && e.id === id);
          const next = data.changes.find((e) => e.kind === 'send' && e.id > id);
          const latest = data.initial.latest === id || !!sent;
          const visible = reply ? reply.frame.displayed === id : data.initial.displayed === id;
          const arrived = data.initial.arrivals.includes(id);
          const ink = color(id);
          return (
            <g key={id} transform={`translate(0 ${id === 1 ? -52 : 86})`}>
              <Reveal at={inspect ? (id === 1 ? 1.2 : 2.3) : sent?.at ?? 0} rise={inspect || sent ? 8 : 0}>
                <rect x="-260" y="-57" width="520" height="115" rx="13" fill="#072734" stroke={ink} />
                <text x="-238" y="-13" textAnchor="start" fontSize="27" fill={ink}>#{id} · {queries[id]}</text>
                {latest && <text x="230" y="-13" textAnchor="end" fontSize="20" fill={ink}>
                  {next && <set attributeName="opacity" to="0" begin={next.at + 's'} fill="freeze" />}
                  LATEST
                </text>}
                {!arrived && <text y="31" fontSize="23" fill={cyan}>
                  {reply && <set attributeName="opacity" to="0" begin={reply.at + 's'} fill="freeze" />}
                  Waiting for {lane(id)}
                </text>}
                {(reply || arrived) && <Reveal at={reply?.at ?? 0} rise={0}>
                  <text y="31" fontSize="24" fill={visible ? mint : amber}>
                    Reply from {lane(id)} → {visible ? 'Show results' : 'Ignore old results'}
                  </text>
                </Reveal>}
              </Reveal>
            </g>
          );
        })}
      </g>
    </>
  );
}

function RaceFlashback({ tall }: { tall: boolean }) {
  return (
    <>
      <text y={tall ? 142 : 99} fontSize="36" fill={cyan}>Race Condition</text>
      <g transform={`translate(${tall ? 0 : -286} ${tall ? 381 : 374})`}>
        <Reveal at={.1}>
          <text y="-163" fontSize="31">Episode 05</text>
          <g transform="translate(0 -94) scale(1.03)"><MapDatabase /></g>
        </Reveal>
        <Reveal at={3.5}><text y="173" fontSize="27" fill={amber}>Two servers · One stock count</text></Reveal>
      </g>
      <g transform={`translate(${tall ? 0 : 286} ${tall ? 870 : 374})`}>
        <Reveal at={frontendAt}>
          <text y="-163" fontSize="31">Episode 07</text>
          <g transform="translate(0 -20) scale(.62)">
            <PhoneFrame focus><Results frame={staleResults} checkID={false} /></PhoneFrame>
          </g>
          <text y="147" fontSize="28" fill={cyan}>Frontend</text>
        </Reveal>
        <Reveal at={frontendAt + 2}><text y="200" fontSize="27" fill={mint}>Two replies · One screen</text></Reveal>
      </g>
    </>
  );
}

// Show what each server was asked before judging the answer on Andi’s phone.
function Answers({ tall }: { tall: boolean }) {
  return (
    <>
      {ids.map((id) => {
        const ink = color(id);
        const x = tall ? 0 : id === 1 ? -277 : 277;
        const y = tall ? (id === 1 ? 369 : 803) : 359;
        return (
          <g key={id} transform={`translate(${x} ${y})`}>
            <Reveal at={id === 1 ? answerAt.first : answerAt.second}>
              <rect x="-233" y="-177" width="466" height="360" rx="24" fill="#061b23" stroke={ink} strokeWidth="2" />
              <text y="-134" fontSize="23" fill={ink}>Server {lane(id)}</text>
              <rect x="-208" y="-111" width="416" height="60" rx="12" fill="#0b3441" />
              <text y="-71" fontSize="30">{queries[id]}</text>
              <path d="M0 -42v23m-9 -8 9 9 9 -9" stroke={ink} strokeWidth="3" fill="none" />
              <g transform="translate(0 28) scale(1.17)"><ShoeList query={id} /></g>
            </Reveal>
          </g>
        );
      })}
      <Reveal at={answerAt.both}>
        <text y={tall ? 1085 : 627} fontSize={tall ? 30 : 39} fontWeight="650" fill={mint}>Both servers answered correctly</text>
      </Reveal>
    </>
  );
}

function BeforeAfter({ tall, short }: { tall: boolean; short: boolean }) {
  return (
    <>
      {comparison.map((data) => {
        const after = data.checkID;
        const reply = data.changes[0]!;
        const ink = after ? mint : red;
        const verdict = after ? (short ? verdictAt.shortAfter : verdictAt.after) : verdictAt.before;
        const x = tall ? 0 : after ? 280 : -280;
        const y = tall ? (after ? 963 : 439) : 419;
        return (
          <g key={data.title} transform={`translate(${x} ${y})`}>
            <text y="-251" fontSize="24" letterSpacing="3" fill={cyan}>{data.title}</text>
            <Reveal at={verdict}>
              <text y="-213" fontSize="30" fontWeight="700" fill={ink}>
                {after ? 'Latest search wins' : 'Last reply wins'}
              </text>
            </Reveal>
            <Screen data={data} showID={false} />
            <g opacity="0">
              <set attributeName="opacity" to="1" begin={reply.start + 's'} dur={data.hop + 's'} />
              <animateTransform attributeName="transform" type="translate" from="0 210" to="0 148"
                begin={reply.start + 's'} dur={data.hop + 's'} />
              <rect x="-113" y="-19" width="226" height="38" rx="9" fill="#372709" stroke={amber} />
              <text y="7" fontSize="21" fill={amber}>Reply · {queries[reply.id]}</text>
            </g>
            <Reveal at={verdict + .2}>
              <text y="154" fontSize="22" fill={ink}>{after ? '✓ Still matches' : '× Old results'}</text>
            </Reveal>
          </g>
        );
      })}
    </>
  );
}

function PriceTeaser({ tall, end }: { tall: boolean; end: boolean }) {
  return (
    <>
      <text y={tall ? 130 : 96} fontSize={tall ? 29 : 37} fill={cyan}>{end ? 'Episode 08 · Cache' : 'Still the old price?'}</text>
      {[false, true].map((owner) => (
        <g key={String(owner)} transform={`translate(${tall ? 0 : owner ? 277 : -277} ${tall ? owner ? 928 : 413 : 385}) scale(${tall ? .99 : 1.09})`}>
          <text y="-219" fontSize="27">{owner ? 'Sarah' : 'Andi'}</text>
          <Phone display={owner || end ? 'katalog' : 'reload'} owner={owner} focus price={owner ? '$50' : '$100'} numbered={false} highlight={false} />
          {!owner && !end && <>
            <rect x="-114" y="104" width="228" height="48" rx="11" fill="none" stroke={amber} strokeWidth="4" opacity="0">
              <set attributeName="opacity" to="1" begin={refreshAt + 's'} dur=".5s" />
            </rect>
            <g opacity="0">
              <set attributeName="opacity" to="1" begin={refreshAt + .2 + 's'} dur={priceAt - refreshAt - .2 + 's'} />
              <Phone display="waiting" owner={false} focus price="" numbered={false} highlight={false} />
            </g>
            <rect x="-90" y="44" width="180" height="51" rx="10" stroke={amber} strokeWidth="3" fill="none" opacity="0">
              <set attributeName="opacity" to="1" begin={priceAt + 's'} fill="freeze" />
            </rect>
          </>}
        </g>
      ))}
      <Reveal at={end ? 0 : priceAt}><text y={tall ? 681 : 397} fontSize="48" fill={amber}>≠</text></Reveal>
    </>
  );
}

export function SearchStage({ beat, portrait, short }: { beat: Beat; portrait: boolean; short: boolean }) {
  const id = beat.shot;
  const x = portrait ? 340 : 640;
  const recap = !short && id.startsWith('05.');
  const term = short ? undefined : search.terms.find((t) => t.shot === id);
  const targets: Record<string, Point> = { Frontend: [x - 216, 99], 'Race Condition': [x, 99], 'Request ID': [x + 216, 99] };
  const special = id === '02.6' || id === '05.1' ? <Answers tall={portrait} />
    : id === '02.8' ? <RaceFlashback tall={portrait} />
    : id === '05.3' ? <BeforeAfter tall={portrait} short={short} />
    : id.startsWith('06.') ? <PriceTeaser tall={portrait} end={id === '06.2'} /> : null;
  if (special) return (
    <>
      <g transform={`translate(${x} 0)`}>{special}</g>
      {!short && <Takeaways id={id} portrait={portrait} terms={search.terms} targets={recap ? targets : undefined} />}
    </>
  );

  const data = searchScene(id, short);
  const map = mapLayout(portrait, 1);
  if (id.startsWith('01.')) return (
    <>
      <g transform={`translate(${x} 0)`}><CloseUp data={data} tall={portrait} /></g>
      {!short && <Takeaways id={id} portrait={portrait} terms={search.terms} />}
    </>
  );
  return (
    <>
      <g transform={`translate(${x} 0)`}>
        <g>
          {term && <set attributeName="opacity" to="0" begin={term.at + 's'} dur={bubbleDuration + 's'} />}
          <text y={recap ? 147 : portrait ? 120 : 89} fontWeight="650" fontSize={recap ? 24 : portrait ? 28 : 35}>
            {data.title}
          </text>
        </g>
        {insideApp(id) ? <AppMemory data={data} tall={portrait} inspect={id === '03.3'} /> : <Network data={data} map={map} />}
        {id === '02.7' && (
          <g transform={map.route('A').phone} fill="none" strokeWidth="3">
            <rect x="-116" y="-112" width="232" height="49" rx="9" stroke={mint} />
            <Reveal at={mismatchAt} rise={0}>
              <rect x="-116" y="22" width="232" height="100" rx="10" stroke={red} />
            </Reveal>
          </g>
        )}
        {data.checkID && !insideApp(id) && data.changes.map(({ kind, id: query, at, frame }) => {
          if (kind !== 'receive') return null;
          const accepted = query === frame.latest;
          return (
            <Reveal key={query} at={at}>
              <text y={portrait ? 174 : 136} fontSize="25" fill={accepted ? mint : amber}>
                #{query} · {queries[query]} · {accepted ? 'Match' : 'Old search'}
              </text>
            </Reveal>
          );
        })}
      </g>
      {!short && <Takeaways id={id} portrait={portrait} terms={search.terms} targets={recap ? targets : undefined} />}
    </>
  );
}
