import { PhoneFrame, amber, cyan, mint, white } from './Objects';
import { Reveal } from './Motion';
import { Takeaways } from './Takeaways';
import { LoadBalancer, MapDatabase, MapServer, Travel, mapLayout } from './VisionStoreMap';
import { bubbleDuration, type Beat } from './episode';
import {
  answerAt, comparison, insideApp, mismatchAt, outcomes, queries, requests, search, searchScene, verdictAt,
  type Query, type SearchFrame, type SearchScene,
} from './search';

type Layout = ReturnType<typeof mapLayout>;
const ids = [1, 2] as const;
const color = (id: Query) => id === 1 ? amber : mint;
const lane = (id: Query) => id === 1 ? 'A' : 'B';
const red = '#ff9187';

// Draw a small chalk mark on the SVG clock so replay and manual seeking
// reveal the same part of the stroke in the presenter and in OBS.
function Chalk({ d, at, ink = amber }: { d: string; at: number; ink?: string }) {
  return (
    <path d={d} fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" pathLength="1"
      strokeDasharray="1 1" strokeDashoffset="1">
      <animate attributeName="stroke-dashoffset" from="1" to="0" begin={at + 's'} dur=".58s" fill="freeze" />
    </path>
  );
}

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
            {previous && (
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
  return (
    <g transform={`translate(0 ${tall ? 572 : 363})`}>
      <text y={tall ? -370 : -279} fontSize={tall ? 27 : 32} fill={cyan}>{data.title}</text>
      <g transform={`scale(${tall ? 1.7 : 1.23})`}>
        <Screen data={data} />
        <Chalk at={5.9} ink={mint} d="M-105 -68 Q-8 -63 106 -69" />
        <Chalk at={6.9} d="M76 22 C-125 1 -133 66 -4 65 S122 15 60 20" />
      </g>
      <Reveal at={5.8}>
        <text y={tall ? 500 : 310} fontSize="30" fill={amber}>Why are futsal shoes here?</text>
      </Reveal>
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

function Lane({ data, id, tall, highlight }: { data: SearchScene; id: Query; tall: boolean; highlight: boolean }) {
  const sent = data.changes.find((e) => e.kind === 'send' && e.id === id);
  const reply = data.changes.find((e) => e.kind === 'receive' && e.id === id);
  if (!sent && (data.initial.latest ?? 0) < id) return null;
  const ink = color(id);
  const w = tall ? 313 : 470;
  const left = tall ? -51 : -144;
  const right = tall ? 120 : 224;
  const half = (right - left) / 2;
  const y = (tall ? 1110 : 605) + (id - 1) * (tall ? 75 : 67);
  const arrived = data.initial.arrivals.includes(id);
  return (
    <g transform={`translate(${tall ? 0 : -130} ${y})`}>
      <Reveal at={sent?.at ?? 0} rise={sent ? 8 : 0}>
        <rect x={-w} y="-27" width={2 * w} height="54" rx="14" fill="#061d29" stroke={ink} strokeOpacity=".55" />
        <text x={-w + 14} y="7" textAnchor="start" fontSize={tall ? 18 : 23} fill={ink}>
          {lane(id)} · {queries[id]}
        </text>
        {highlight && <Chalk at={id === 1 ? .5 : 2.1} ink={ink}
          d={`M${-w + 15} 16 q40 4 ${tall ? 42 : 56} -1`} />}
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

function Network({ data, map, highlight }: { data: SearchScene; map: Layout; highlight: boolean }) {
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
            <Lane id={id} data={data} tall={map.tall} highlight={highlight} />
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

// Compare the two numbers first. The simulation commits the decision only
// when the presenter finishes working through the example.
function CheckID({ data, tall }: { data: SearchScene; tall: boolean }) {
  const reply = data.changes[0]!;
  const latest = data.initial.latest!;
  const match = reply.id === latest;
  const ink = match ? mint : amber;
  return (
    <g transform={`translate(0 ${tall ? 126 : 109}) scale(${tall ? .83 : 1})`}>
      <g>
        <set attributeName="opacity" to="0" begin="2s" fill="freeze" />
        <text fontSize="33">{data.title}</text>
      </g>
      <Reveal at={2}>
        <text x="-198" y="-19" fontSize="22" fill={cyan}>Reply from {lane(reply.id)}</text>
        <text x="-198" y="32" fontSize="43" fill={color(reply.id)}>#{reply.id}</text>
      </Reveal>
      <Reveal at={match ? 4 : 3.8}>
        <text x="198" y="-19" fontSize="22" fill={cyan}>Latest search</text>
        <text x="198" y="32" fontSize="43" fill={mint}>#{latest}</text>
        <text y="24" fontSize="40" fill={white}>
          <set attributeName="opacity" to="0" begin={reply.at + 's'} fill="freeze" />?
        </text>
      </Reveal>
      <Reveal at={reply.at}>
        <text y="24" fontSize="52" fill={ink}>{match ? '=' : '≠'}</text>
        <Chalk at={reply.at + .1} ink={ink} d="M-232 45 Q-83 52 232 44" />
      </Reveal>
    </g>
  );
}

// The IDs live in the app. Only the server letters travel over the network.
function AppMemory({ data, tall, inspect, checking }: { data: SearchScene; tall: boolean; inspect: boolean; checking: boolean }) {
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
                {inspect && id === 2 && <Chalk at={3.6} ink={mint} d="M132 -43 C97 -19 153 5 223 -1 S255 -53 141 -43" />}
                {!arrived && <text y="31" fontSize="23" fill={cyan}>
                  {reply && <set attributeName="opacity" to="0" begin={reply.at + 's'} fill="freeze" />}
                  {checking && reply ? 'Checking reply from ' : 'Waiting for '}{lane(id)}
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

// Show what each server was asked before judging the answer on the phone.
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
        <text y={tall ? 1085 : 627} fontSize={tall ? 30 : 35} fontWeight="650" fill={mint}>Both servers answered correctly</text>
      </Reveal>
    </>
  );
}

function BeforeAfter({ tall }: { tall: boolean }) {
  return (
    <>
      {comparison.map((data) => {
        const after = data.checkID;
        const reply = data.changes[0]!;
        const ink = after ? mint : red;
        const verdict = after ? verdictAt.after : verdictAt.before;
        const x = tall ? 0 : after ? 225 : -225;
        const y = tall ? (after ? 963 : 439) : 389;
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

// Each board builds over two beats, with the camera below it in portrait.
type Board = { title: string; rows: [[string, string], [string, string]] };
const boards: Record<string, Board> = {
  '02': {
    title: 'How search works',
    rows: [['REQUEST    ·    PHONE → SERVER', 'Find “shoes”'], ['RESPONSE   ·    SERVER → PHONE', 'Running, futsal, basketball']],
  },
  '05': {
    title: 'Who can update the list?',
    rows: [['CURRENT RULE', 'Show every reply'], ['NEW RULE', 'Only show the latest search']],
  },
  '08': {
    title: 'Two different jobs',
    rows: [['DEBOUNCE', 'Send fewer requests'], ['CHECK THE REQUEST ID', 'Ignore outdated replies']],
  },
  '09': {
    title: 'What if I clear the search?',
    rows: [['REPLY #2   ·   INPUT CLEARED', 'Show running shoes?'], ['CURRENT #3   ·   EMPTY INPUT', 'Ignore reply #2']],
  },
};

function LessonBoard({ id, tall }: { id: string; tall: boolean }) {
  const board = boards[id.slice(0, 2)]!;
  const second = id.endsWith('.2');
  return (
    <g transform={`translate(${tall ? 340 : 563} ${tall ? 432 : 392}) scale(${tall ? .86 : 1})`} textAnchor="start">
      <text x="-336" y="-192" fontSize="22" fill={cyan} letterSpacing="3">SYSTEM VISION   /   07</text>
      <text x="-336" y="-126" fontSize="38" fontWeight="700">{board.title}</text>
      {board.rows.map(([label, line], i) => {
        if (i === 1 && !second) return null;
        const ink = i ? mint : amber;
        return (
          <g key={label} transform={`translate(-336 ${-78 + i * 156})`}>
            <Reveal at={id === '05.2' && i ? 2.2 : 0} rise={i || !second ? 8 : 0}>
              <rect width="672" height="132" rx="18" fill="#061d29" stroke={ink} strokeOpacity=".68" />
              <rect x="16" y="22" width="5" height="88" rx="2" fill={ink} />
              <text x="42" y="45" fontSize="21" letterSpacing="2" fill={ink}>{label}</text>
              <text x="42" y="98" fontSize="31" fontWeight="600">{line}</text>
              {id === '05.2' && !i && <Chalk at={.3} ink={red} d="M34 94 Q188 82 359 80" />}
              {id === '05.2' && i === 1 && <Chalk at={5} ink={mint} d="M336 111 Q445 115 548 109" />}
              {id === '08.2' && <Chalk at={i ? 4 : .8} ink={ink} d={i ? 'M165 111 Q245 115 342 109' : 'M136 111 Q190 115 228 109'} />}
              {id === '09.2' && i === 1 && <Chalk at={2} ink={mint} d="M121 18 C215 4 220 67 144 58 Q99 48 121 18" />}
            </Reveal>
          </g>
        );
      })}
    </g>
  );
}

function Trials({ tall, timing }: { tall: boolean; timing: boolean }) {
  return (
    <g transform={`translate(0 ${tall ? 600 : 326}) scale(${tall ? .72 : 1})`}>
      <text y="-207" fontSize="24" fill={cyan} letterSpacing="3">VISION STORE   /   SIMULATION</text>
      <text y="-131" fontSize="43" fontWeight="650">{timing ? 'When does B arrive?' : 'Same search, different timing'}</text>
      <text x="-212" y="-46" fontSize="26" fill={cyan}>{timing ? 'Sent at' : 'Reply order'}</text>
      <text x="160" y="-46" fontSize="26" fill={cyan}>{timing ? 'Round trip' : 'Final result'}</text>
      {ids.map((id) => {
        const ink = color(id);
        const outcome = outcomes[id - 1]!;
        const result = outcome.displayed === 2 ? 'Running shoes' : 'All shoes';
        return (
          <g key={id} transform={`translate(0 ${id === 1 ? 32 : 149})`}>
            <Reveal at={id === 1 ? 0 : timing ? 3.2 : 3}>
              <rect x="-420" y="-49" width="840" height="98" rx="16" fill="#061d29" stroke={timing ? ink : mint} />
              {timing && <text x="-365" y="12" fontSize="38" fill={ink}>{lane(id)}</text>}
              <text x="-212" y="12" fontSize="36">{timing ? requests[id].sent + ' ms' : outcome.arrivals.map(lane).join(' → ')}</text>
              <text x="160" y="12" fontSize="36" fill={timing ? ink : mint}>
                {timing ? requests[id].duration + ' ms' : result}
              </text>
            </Reveal>
          </g>
        );
      })}
    </g>
  );
}

export function SearchStage({ beat, portrait, short }: { beat: Beat; portrait: boolean; short: boolean }) {
  const id = beat.shot;
  const x = portrait ? 340 : 640;
  if (beat.presentation === 'Instructor') return (
    <g transform={`translate(${x} ${portrait ? 600 : 360})`}>
      <text y="-44" fontSize="24" fill={cyan} letterSpacing="4">SYSTEM VISION   /   07</text>
      <text y="32" fontSize={portrait ? 38 : 55} fontWeight="650">
        {id === '10.1' ? 'Up next · The old price' : 'Live search in Vision Store'}
      </text>
    </g>
  );
  if (beat.presentation === 'Hybrid') {
    const center = portrait ? 340 : 563;
    return (
      <>
        <LessonBoard id={id} tall={portrait} />
        {!short && id.startsWith('09.') && <Takeaways id={id} portrait={portrait} terms={search.terms}
          targets={{ Frontend: [center - 216, 99], 'Race Condition': [center, 99], 'Request ID': [center + 216, 99] }} />}
      </>
    );
  }
  const term = short ? undefined : search.terms.find((t) => t.shot === id);
  const special = id === '04.4' ? <Answers tall={portrait} />
    : id === '07.4' ? <BeforeAfter tall={portrait} />
    : id === '04.1' || id === '07.5' ? <Trials tall={portrait} timing={id === '04.1'} />
    : id === '03.1' ? <CloseUp data={searchScene(id, short)} tall={portrait} /> : null;
  if (special) return (
    <>
      <g transform={`translate(${!portrait && id === '07.4' ? 530 : x} 0)`}>{special}</g>
      {!short && <Takeaways id={id} portrait={portrait} terms={search.terms} />}
    </>
  );

  const data = searchScene(id, short);
  const map = mapLayout(portrait, 1);
  const checking = id === '06.4' || id === '06.5';
  return (
    <>
      <g transform={`translate(${x} 0)`}>
        {checking ? <CheckID data={data} tall={portrait} /> : <g>
          {term && <set attributeName="opacity" to="0" begin={term.at + 's'} dur={bubbleDuration + 's'} />}
          <text y={portrait ? 120 : 89} fontWeight="650" fontSize={portrait ? 28 : 35}>
            {data.title}
          </text>
        </g>}
        {insideApp(id)
          ? <g transform={portrait ? undefined : 'translate(0 -40)'}>
              <AppMemory data={data} tall={portrait} inspect={id === '06.3'} checking={checking} />
            </g>
          : <Network data={data} map={map} highlight={id === '03.4'} />}
        {id === '04.5' && (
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
      {!short && <Takeaways id={id} portrait={portrait} terms={search.terms} />}
    </>
  );
}
