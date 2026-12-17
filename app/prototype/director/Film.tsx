import { timing } from './narration';
import { createContext, useContext, memo, useState, useLayoutEffect, useRef } from 'react';
import { DrawingDefs, Ground, Rack } from '../Art';
import { amber, cyan, mint, white, Database, Phone } from './Objects';
import { elapsedAt, bubbleDuration, terms, type Beat, type Timeline } from './episode';
import { bindBubble, NextEpisode, Recap, Takeaways } from './Takeaways';

type Point = [number, number];
const place = ([x, y]: Point, scale = 1) => `translate(${x} ${y}) scale(${scale})`;
function Highlight({
  y = 0,
  start = 0,
  width = 222,
  height = 48,
}: {
  y?: number;
  start?: number;
  width?: number;
  height?: number;
}) {
  return (
    <rect
      x={-width / 2}
      y={y - height / 2}
      width={width}
      height={height}
      fill="none"
      stroke={amber}
      strokeWidth="3"
      rx="12"
      opacity="0"
    >
      <animate attributeName="opacity" values="0;1;1;0" dur="2.5s" begin={start + 's'} />
    </rect>
  );
}

const price = 'Rp25.000',
  promo = 'Rp20.000';

const InstantBubble = createContext(false);

// Let the bubble introduce a term before leaving a label on the object.
function RevealLabel({ id }: { id: string }) {
  const instant = useContext(InstantBubble);
  const term = terms.find((item) => item.shot === id);
  return term && <set attributeName="opacity" to="0" begin="0s" dur={(instant ? 0 : term.at) + bubbleDuration + 's'} />;
}

function Route({
  a,
  b,
  vertical,
  caption = '',
  back = false,
  begin = 0,
  seconds = 2,
  part = 'all',
  introduce,
}: {
  a: Point;
  b: Point;
  vertical: boolean;
  caption?: string;
  back?: boolean;
  begin?: number;
  seconds?: number;
  part?: 'all' | 'start' | 'end' | 'hold';
  introduce?: string;
}) {
  const [x, y] = a;
  const length = vertical ? b[1] - y : b[0] - x;
  const ink = back ? mint : cyan;
  const from = part === 'end' || part === 'hold' ? length / 2 : 9;
  const to = part === 'start' || part === 'hold' ? length / 2 : length - 9;
  const flip = back ? 180 : 0;
  return (
    <g>
      <path d={`M${x} ${y}L${b.join(' ')}`} stroke="#2a5966" strokeWidth="2" />
      {caption && (
        <g opacity={begin ? 0 : 1}>
          {begin > 0 && <set attributeName="opacity" to="1" begin={begin + 's'} fill="freeze" />}
          <text
            x={vertical ? x + 30 : x + length / 2}
            y={vertical ? y + length / 2 + 7 : y - 34}
            textAnchor={vertical ? 'start' : 'middle'}
            fontSize={vertical ? 23 : 25}
            fill={ink}
          >
            {introduce && <RevealLabel id={introduce} />}
            {caption}
          </text>
          <g transform={`translate(${x} ${y}) rotate(${vertical ? 90 : 0})`}>
            <g transform={back ? `translate(${length} 0) rotate(180)` : undefined}>
              <path d={`M0 0H${length}m-17 -8 16 8 -16 8`} stroke={ink} strokeWidth="3" fill="none" />
              <g transform={`translate(${from} 0)`}>
                {part !== 'hold' && (
                  <animateTransform
                    attributeName="transform"
                    type="translate"
                    from={from + ' 0'}
                    to={to + ' 0'}
                    begin={begin + 's'}
                    dur={seconds + 's'}
                    fill="freeze"
                  />
                )}
                {(part === 'all' || part === 'end') && (
                  <set attributeName="opacity" to="0" begin={begin + seconds + 's'} fill="freeze" />
                )}
                {part !== 'hold' && (
                  <path d="M-19 -5h-24M-19 5h-14" stroke={ink} strokeWidth="3" strokeLinecap="round" opacity="0">
                    <animate
                      attributeName="opacity"
                      values="0;0.7;0.7;0"
                      keyTimes="0;0.12;0.88;1"
                      begin={begin + 's'}
                      dur={seconds + 's'}
                    />
                  </path>
                )}
                <g
                  transform={`rotate(${-flip - (vertical ? 90 : 0)})`}
                  stroke={back ? mint : amber}
                  strokeWidth="2.5"
                  fill="#102431"
                >
                  <path d="M0 -17 16 -8V8L0 17 -16 8V-8Z" />
                  <path d="M-16 -8 0 0 16 -8M0 0V17" fill="none" />
                </g>
              </g>
            </g>
          </g>
        </g>
      )}
    </g>
  );
}

const ShortCut = createContext(false);

function Comparison({ id, portrait }: { id: string; portrait: boolean }) {
  const short = useContext(ShortCut);
  const same = id === '10.3',
    early = id === '03.1',
    changing = id === '09.2';
  const scale = portrait ? 1.02 : 1.17;
  return (
    <>
      {[false, true].map((owner) => {
        const focus = same || owner === (id === '01.2' || early || changing);
        const center: Point = portrait ? [349, owner ? 850 : 300] : [owner ? 947 : 333, 339];
        const amount = early ? price : owner || same ? promo : price;
        return (
          <g key={String(owner)} transform={place(center, scale)}>
            <text y="-224" fontSize="26" fill={focus ? white : cyan}>
              {owner ? 'Bu Siti' : 'HP Budi'}
            </text>
            <Phone
              display={id === '10.1' && !owner ? 'reload' : 'menu'}
              owner={owner}
              focus={focus}
              price={amount}
              numbered={false}
              highlight={false}
            />
            {focus && <Highlight y={id === '10.1' ? 128 : 69} start={changing ? timing.price : id === '10.1' && !short ? timing.reload : 1.2} />}
            {changing && owner && (
              <g>
                <set attributeName="visibility" to="hidden" begin={timing.price + 's'} fill="freeze" />
                <rect x="-116" y="46" width="232" height="110" fill="#06131b" />
                <text y="83" fontSize="39" fill={amber} fontWeight="700">
                  {price}
                </text>
                <text y="136" fontSize="21">
                  Edit harga
                </text>
              </g>
            )}
          </g>
        );
      })}
      {!portrait && (
        <text x="640" y="354" fontSize="64" fill={same || early ? mint : amber}>
          {same || early ? '=' : changing ? '→' : '≠'}
        </text>
      )}
    </>
  );
}

function Shot({ id, portrait: v }: { id: string; portrait: boolean }) {
  const mid: Point = v ? [340, 575] : [640, 350];
  const [cx, cy] = mid;
  if (['01.1', '01.2', '03.1', '09.2', '09.3', '10.1', '10.3'].includes(id))
    return <Comparison id={id} portrait={v} />;
  if (id < '03.3' || id === '08.4' || id === '09.1' || id === '05.2' || id === '05.3') {
    const view =
      id === '02.2'
        ? 'list'
        : id === '05.2'
          ? 'pick'
          : id === '08.4'
            ? 'raw'
            : id === '03.2' || id === '02.1' || id === '05.3'
              ? 'button'
              : 'menu';
    return (
      <g transform={place(mid, v ? 1.7 : 1.31)}>
        <Phone display={view} price={price} owner={false} numbered={id === '05.3'} highlight={false} focus />
        {view === 'button' && <Highlight y={128} start={2} />}
        {id === '09.1' && <Highlight y={27} height={48} start={4} />}
        {id === '09.1' && <Highlight y={69} start={7} />}
        {id === '02.3' && <ellipse cy="69" rx="115" ry="28" stroke={amber} strokeWidth="2" fill="none" />}
        {id === '02.2' && (
          <g>
            <set attributeName="visibility" to="hidden" begin={timing.menuOpen + 's'} fill="freeze" />
            <Phone display="button" price={price} owner={false} focus={false} numbered={false} highlight={false} />
            <Highlight y={128} start={timing.menuTap - 0.8} />
          </g>
        )}
      </g>
    );
  }
  const repeat = id === '10.2';
  const lookup = id.startsWith('07.');
  const target = id < '05.1';
  const requesting = id.startsWith('06.');
  const returning = id.startsWith('08.');
  const three = repeat || lookup;
  const device: Point = v ? [cx, three ? 217 : 293] : [three ? 192 : 246, cy];
  const server: Point = v ? [cx, three ? 617 : 886] : [three ? 640 : 1034, cy + 54];
  const database: Point = v ? [cx, 983] : [1089, cy + 40];
  const path1 = {
    vertical: v,
    a: (v ? [cx, three ? 388 : 571] : [device[0] + 165, cy]) as Point,
    b: (v ? [cx, server[1] - (three ? 132 : 209)] : [server[0] - 134, cy]) as Point,
  };
  const path2 = {
    vertical: v,
    a: (v ? [cx, server[1] + 96] : [server[0] + 134, cy]) as Point,
    b: (v ? [cx, 816] : [database[0] - 156, cy]) as Point,
  };
  const focusClient = id < '05.1' || id === '08.3' || id === '06.1';
  const phoneScale = three ? (v ? 0.62 : 0.73) : 1;
  const clientLabel = id >= '04.3' ? 'Client' : id >= '04.1' ? 'Browser' : 'HP Budi';
  const latest = repeat ? promo : price;
  const response = id === '08.2' || id === '08.3';
  return (
    <>
      <g transform={place(device, phoneScale)}>
        {id === '03.3' && (
          <animateTransform
            attributeName="transform"
            type="translate"
            from={mid.join(' ')}
            to={device.join(' ')}
            calcMode="spline"
            keyTimes="0;1"
            keySplines=".25 0 .2 1"
            dur="1.3s"
            fill="freeze"
          />
        )}
        <Phone
          display={repeat ? 'menu' : id >= '06.1' ? 'waiting' : 'button'}
          price={price}
          owner={false}
          numbered={id >= '05.3'}
          highlight={id === '04.1'}
          focus={focusClient}
        />
        <text y="249" fontSize={three ? 34 : 29} fill={cyan}>
          {(id === '04.1' || id === '04.3') && <RevealLabel id={id} />}
          {clientLabel}
        </text>
        {id === '04.2' && <Highlight y={128} start={1} />}
        {id === '04.3' && <Highlight y={240} width={146} start={7.6} />}
        {id === '06.4' && <Highlight y={48} start={3} />}
        {repeat && (
          <g opacity="0">
            <set attributeName="opacity" to="1" begin="11.5s" fill="freeze" />
            <rect x="-116" y="48" width="232" height="48" fill="#06131b" />
            <text y="83" fill={mint} fontSize="39" fontWeight="700">{promo}</text>
          </g>
        )}
        {id === '08.3' && (
          <g opacity="0">
            <set attributeName="opacity" to="1" begin="2s" fill="freeze" />
            <Phone display="raw" price={price} owner={false} numbered={false} highlight={false} focus={false} />
          </g>
        )}
      </g>
      <g transform={place(server, three ? (v ? 0.69 : 0.86) : 1.1)}>
        {id === '05.1' && <animate attributeName="opacity" values=".1;1" dur="1.5s" fill="freeze" />}
        {id === '06.3' && <Highlight y={-60} width={250} height={255} start={2} />}
        <Ground radius={112} active={!focusClient && !target && !lookup} />
        {target ? (
          <g>
            <circle cy="-62" r="86" fill="#05202a" stroke="#3c8192" strokeWidth="2" strokeDasharray="8 10" />
            <text fontSize="74" y="-37" fill={cyan}>
              ?
            </text>
          </g>
        ) : (
          <>
            <Rack busy={requesting || returning || three} />
            <text y="111" fontSize={v && three ? 37 : 29}>
              {id === '05.1' && <RevealLabel id={id} />}
              Server
            </text>
          </>
        )}
      </g>
      {three && (
        <g transform={place(database)}>
          {id === '07.1' && <animate attributeName="opacity" from=".05" to="1" dur="1.8s" fill="freeze" />}
          <Ground radius={104} active={lookup} />
          <Database open={id !== '07.1'} price={latest} />
          {id === '07.2' && <Highlight y={-75} width={260} start={timing.lookup + 1.3} />}
          {id === '07.3' && <Highlight y={-15} height={75} start={0.2} />}
          <text fontSize="28" y="127">
            {id === '07.1' && <RevealLabel id={id} />}
            Database
          </text>
        </g>
      )}
      {id === '04.2' && <circle cx={path1.a[0]} cy={path1.a[1]} r="8" fill={cyan} />}
      {id === '05.4' || id === '06.4' || lookup || id === '08.1' ? <Route {...path1} /> : null}
      {requesting && id !== '06.4' && (
        <Route
          {...path1}
          begin={id === '06.1' ? timing.send : 0}
          part={id === '06.1' ? 'start' : id === '06.2' ? 'hold' : 'end'}
          introduce={id}
          caption={id === '06.3' ? 'Request' : id === '06.2' ? 'Minta menu · 17' : 'Pesan'}
        />
      )}
      {lookup && (
        <Route
          {...path2}
          caption={id === '07.2' ? 'Cari 17' : id === '07.3' ? 'Menu 17' : ''}
          back={id === '07.3'}
          begin={id === '07.3' ? timing.result : id === '07.2' ? timing.lookup : 0}
        />
      )}
      {response && (
        <Route
          {...path1}
          back
          part={id === '08.2' ? 'start' : 'end'}
          introduce={id}
          caption={id === '08.2' ? 'Rp25.000' : 'Response'}
        />
      )}
      {(id === '07.4' || id === '08.1' || id === '08.2') && (
        <text
          x={v ? cx : server[0]}
          y={v ? server[1] + 164 : server[1] - 235}
          fill={mint}
          stroke="#04131a"
          strokeWidth="5"
          paintOrder="stroke"
          fontSize="24"
        >
          Nasi goreng · {price}
        </text>
      )}
      {repeat && (
        <>
          <g>
            <set attributeName="visibility" to="hidden" begin="3s" fill="freeze" />
            <Route {...path1} caption="Menu 17" seconds={3} />
          </g>
          <g>
            <set attributeName="visibility" to="hidden" begin="6s" fill="freeze" />
            <Route {...path2} caption="Cari 17" begin={3} seconds={3} />
          </g>
          <g>
            <set attributeName="visibility" to="hidden" begin="9s" fill="freeze" />
            <Route {...path2} back caption="Rp20.000" begin={6} seconds={3} />
          </g>
          <Route {...path1} back caption={promo} begin={9} seconds={2.5} />
        </>
      )}
    </>
  );
}

function Scene({ beat, portrait }: { beat: Beat; portrait: boolean }) {
  if (beat.scene === '11') return <Recap portrait={portrait} returning={beat.id === '11.2'} />;
  if (beat.scene === '12') return <NextEpisode portrait={portrait} closing={beat.id === '12.2'} />;
  // A short can reuse a later shot without inheriting the full episode's vocabulary.
  if (beat.id < terms[0].shot) return <Shot id={beat.shot} portrait={portrait} />;
  const shift = portrait ? 'translate(34 116) scale(.9)' : beat.scene === '09' || beat.scene === '10' ? 'translate(0 48)' : undefined;
  return (
    <>
      <g transform={shift}>
        <Shot id={beat.shot} portrait={portrait} />
      </g>
      <Takeaways id={beat.id} portrait={portrait} />
    </>
  );
}

export const Film = memo(function Film({
  beat,
  short,
  portrait,
  timeline,
  offset,
  running,
}: {
  beat: Beat;
  short: boolean;
  portrait: boolean;
  timeline: Timeline;
  offset: number;
  running: boolean;
}) {
  // Retain the outgoing SVG at its last paused frame, even on a manual cut.
  const [layers, setLayers] = useState({ current: beat, previous: null as Beat | null, short, portrait });
  if (layers.current !== beat || layers.short !== short || layers.portrait !== portrait) {
    const blend = running && layers.short === short && layers.portrait === portrait && layers.current !== beat;
    setLayers({ current: beat, previous: blend ? layers.current : null, short, portrait });
  }
  const previous = layers.previous;
  const ref = useRef<SVGSVGElement>(null);
  useLayoutEffect(() => {
    const svg = ref.current!;
    svg.pauseAnimations();
    const drawBubble = bindBubble(svg, beat.id, portrait, timeline.instantShot === beat.shot);

    let frame: number;
    function render() {
      const t = elapsedAt(timeline, Date.now()) - offset;
      const seconds = Math.min(beat.seconds, Math.max(0, t));
      svg.setCurrentTime(seconds);
      drawBubble?.(seconds);
      const duration = previous?.scene === beat.scene ? 0.24 : 0.44;
      const blend = previous ? Math.min(1, seconds / duration) : 1;
      svg.style.opacity = String(blend * blend * (3 - 2 * blend));
      if (previous && blend === 1) setLayers((state) => ({ ...state, previous: null }));
      if (timeline.since !== null && t < beat.seconds) frame = requestAnimationFrame(render);
    }
    render();
    return () => cancelAnimationFrame(frame);
  }, [timeline, beat, portrait, offset, previous]);

  function layer(item: Beat, outgoing: boolean) {
    return (
      <svg
        key={item.id}
        ref={outgoing ? null : ref}
        className={`dr-film ${outgoing ? 'dr-outgoing' : ''} ${running ? '' : 'is-paused'} ${portrait ? 'tall' : 'wide'}`}
        viewBox={portrait ? '0 0 720 1280' : '0 0 1280 720'}
        fill={white}
        textAnchor="middle"
        aria-hidden={outgoing}
        aria-label="Simulasi JajanYuk"
      >
        {!outgoing && <DrawingDefs />}
        <rect width="100%" height="100%" fill="url(#blueprint-grid)" />
        <rect width="100%" height="100%" fill="url(#fade)" />
        <ShortCut.Provider value={short}>
          <InstantBubble.Provider value={timeline.instantShot === item.shot}>
            <Scene beat={item} portrait={portrait} />
          </InstantBubble.Provider>
        </ShortCut.Provider>
      </svg>
    );
  }
  return (
    <>
      {previous && layer(previous, true)}
      {layer(beat, false)}
    </>
  );
});
