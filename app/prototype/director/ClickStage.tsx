import { terms, timing } from './click';
import { createContext, useContext } from 'react';
import { Ground, Rack } from '../Art';
import { amber, cyan, mint, white, Database, Phone } from './Objects';
import { bubbleDuration, type Beat } from './episode';
import { Takeaways } from './Takeaways';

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

const price = '$100',
  promo = '$50';

// Let the bubble introduce a term before leaving a label on the object.
function RevealLabel({ id }: { id: string }) {
  const term = terms.find((item) => item.shot === id);
  return term && <set attributeName="opacity" to="0" begin="0s" dur={term.at + bubbleDuration + 's'} />;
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
  const scale = portrait ? 1.02 : 1.05;
  return (
    <>
      {[false, true].map((owner) => {
        const focus = same || owner === (id === '01.2' || early || changing);
        const center: Point = portrait ? [349, owner ? 850 : 300] : [owner ? 833 : 255, 333];
        const amount = early ? price : owner || same ? promo : price;
        return (
          <g key={String(owner)} transform={place(center, scale)}>
            <text y="-224" fontSize="26" fill={focus ? white : cyan}>
              {owner ? 'Sarah' : 'Andi’s phone'}
            </text>
            <Phone
              display={id === '10.1' && !owner ? 'reload' : 'katalog'}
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
                <text y="83" fontSize="35" fill={amber} fontWeight="700">
                  {price}
                </text>
                <text y="136" fontSize="21">
                  Save
                </text>
              </g>
            )}
          </g>
        );
      })}
      {!portrait && (
        <text x="544" y="354" fontSize="64" fill={same || early ? mint : amber}>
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
              : 'katalog';
    return (
      <g transform={place(mid, v ? 1.7 : 1.31)}>
        <Phone display={view} price={price} owner={false} numbered={id === '05.3'} highlight={false} focus />
        {view === 'button' && <Highlight y={128} start={2} />}
        {id === '09.1' && <Highlight y={27} height={48} start={4} />}
        {id === '09.1' && <Highlight y={69} start={7} />}
        {id === '02.3' && <ellipse cy="69" rx="115" ry="28" stroke={amber} strokeWidth="2" fill="none" />}
        {id === '02.2' && (
          <g>
            <set attributeName="visibility" to="hidden" begin={timing.catalogOpen + 's'} fill="freeze" />
            <Phone display="button" price={price} owner={false} focus={false} numbered={false} highlight={false} />
            <Highlight y={128} start={timing.catalogTap - 0.8} />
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
  const clientLabel = id >= '04.3' ? 'Client' : id >= '04.1' ? 'Browser' : 'Andi’s phone';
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
          display={repeat ? 'katalog' : id >= '06.1' ? 'waiting' : 'button'}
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
          caption={id === '06.3' ? 'Request' : id === '06.2' ? 'Catalog · 17' : 'Message'}
        />
      )}
      {lookup && (
        <Route
          {...path2}
          caption={id === '07.2' ? 'Find 17' : id === '07.3' ? 'Catalog 17' : ''}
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
          caption={id === '08.2' ? '$100' : 'Response'}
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
          Vision One · {price}
        </text>
      )}
      {repeat && (
        <>
          <g>
            <set attributeName="visibility" to="hidden" begin="3s" fill="freeze" />
            <Route {...path1} caption="Catalog 17" seconds={3} />
          </g>
          <g>
            <set attributeName="visibility" to="hidden" begin="6s" fill="freeze" />
            <Route {...path2} caption="Find 17" begin={3} seconds={3} />
          </g>
          <g>
            <set attributeName="visibility" to="hidden" begin="9s" fill="freeze" />
            <Route {...path2} back caption="$50" begin={6} seconds={3} />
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
  const shift = portrait ? 'translate(34 116) scale(.9)'
    : (beat.scene === '09' || beat.scene === '10') && beat.shot !== '10.2' ? 'translate(0 48)' : undefined;
  return (
    <>
      <g transform={shift}>
        <Shot id={beat.shot} portrait={portrait} />
      </g>
      <Takeaways terms={terms} id={beat.id} portrait={portrait} />
    </>
  );
}

export function ClickStage(props: { beat: Beat; portrait: boolean; short: boolean }) {
  return <ShortCut.Provider value={props.short}><Scene {...props} /></ShortCut.Provider>;
}

// Label positions in the final diagram. Browser and Client belong to the same phone.
const wide: Record<string, Point> = {
  Browser: [179, 177], Client: [179, 545], Server: [640, 545],
  Request: [402, 258], Database: [1101, 513], Response: [402, 463],
};
const tall: Record<string, Point> = {
  Browser: [512, 218], Client: [512, 289], Server: [512, 637],
  Request: [117, 448], Database: [512, 987], Response: [456, 448],
};

// Both halves keep the same diagram. Only the active leg carries a packet.
function Arrow({ x, y, length, angle, begin, back, active }: {
  x: number;
  y: number;
  length: number;
  angle: number;
  begin: number;
  back: boolean;
  active: boolean;
}) {
  const ink = back ? mint : cyan;
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`} stroke={ink} strokeWidth="3">
      <path d={`M0 0H${length}m-14 -8 14 8 -14 8`} fill="none" opacity=".34">
        {active && <animate attributeName="opacity" values=".34;1;1;.34" begin={begin + 's'} dur="3s" />}
      </path>
      {active && (
        <g opacity="0" fill="#0b3440">
          <set attributeName="opacity" to="1" begin={begin + 's'} dur="3s" />
          <animateTransform attributeName="transform" type="translate" from="0 0" to={length + ' 0'} begin={begin + 's'} dur="3s" />
          <path d="M0 -17 16 -8V8L0 17 -16 8V-8ZM-16 -8 0 0 16 -8M0 0V17" />
        </g>
      )}
    </g>
  );
}

export function Recap({ portrait: v, returning }: { portrait: boolean; returning: boolean }) {
  const price = '$50';
  return (
    <>
      <g opacity={returning ? 1 : 0}>
        {!returning && <animate attributeName="opacity" from="0" to="1" dur="1.3s" fill="freeze" />}
        <text x={v ? 340 : 640} y={v ? 90 : 89} fontSize={v ? 33 : 40} fontWeight="650">
          Recap · One click
        </text>
        <g transform={v ? 'translate(270 250) scale(.61)' : 'translate(179 355) scale(.68)'}>
          <Phone display="waiting" price={price} owner={false} numbered highlight={false} focus />
          {returning && (
            <g opacity="0">
              <set attributeName="opacity" to="1" begin="6s" fill="freeze" />
              <Phone display="katalog" price={price} owner={false} numbered highlight={false} focus />
            </g>
          )}
        </g>
        <g transform={v ? 'translate(270 677) scale(.74)' : 'translate(640 416) scale(.94)'}>
          <Ground radius={112} active />
          <Rack busy />
        </g>
        <g transform={v ? 'translate(270 1020) scale(.83)' : 'translate(1101 396) scale(.87)'}>
          <Ground radius={104} active />
          <Database open price={price} />
        </g>
        <g fontSize="24">
          <text x={v ? 115 : 870} y={v ? 828 : 267} fill={cyan}>Find catalog</text>
          <text x={v ? 488 : 870} y={v ? 828 : 471} fill={mint}>{price}</text>
        </g>
        <Arrow x={v ? 243 : 294} y={v ? 389 : 321} length={v ? 136 : 216} angle={v ? 90 : 0} begin={5} back={false} active={!returning} />
        <Arrow x={v ? 307 : 510} y={v ? 525 : 398} length={v ? 136 : 216} angle={v ? -90 : 180} begin={3} back active={returning} />
        <Arrow x={v ? 243 : 766} y={v ? 749 : 321} length={v ? 128 : 195} angle={v ? 90 : 0} begin={8.5} back={false} active={!returning} />
        <Arrow x={v ? 307 : 961} y={v ? 877 : 398} length={v ? 128 : 195} angle={v ? -90 : 180} begin={0} back active={returning} />
      </g>
      <Takeaways terms={terms} targets={v ? tall : wide} id={returning ? '11.2' : '11.1'} portrait={v} />
    </>
  );
}

export function NextEpisode({ portrait: v, closing }: { portrait: boolean; closing: boolean }) {
  const x = v ? 338 : 640;
  const warning = '#ff766f';
  return (
    <>
      <text x={x} y={v ? 130 : 99} fontSize={v ? 53 : 60} fill={amber} fontWeight="700">1,000,000 shoppers</text>
      <text x={x} y={v ? 181 : 146} fontSize="31">ordering at once</text>
      <g transform={v ? 'translate(338 355)' : 'translate(314 348)'} stroke={cyan} strokeWidth="3" fill="#0b3440">
        {Array.from({ length: 25 }, (_, i) => (
          <g key={i} transform={`translate(${(i % 5 - 2) * 58} ${(Math.floor(i / 5) - 2) * 54})`} opacity={closing ? 1 : 0}>
            {!closing && <animate attributeName="opacity" from="0" to="1" begin={i * 0.14 + 's'} dur=".35s" fill="freeze" />}
            <circle cy="-9" r="9" />
            <path d="M-17 17a17 14 0 0 1 34 0Z" />
          </g>
        ))}
      </g>
      <g transform={v ? 'translate(338 515) rotate(90) scale(.68)' : 'translate(489 348)'}>
        {[-2, -1, 0, 1, 2].map((row) => (
          <g key={row} transform={`translate(0 ${row * 35})`}>
            <path d="M0 0H295" stroke="#265260" strokeWidth="2" strokeDasharray="5 6" />
            {[0, 1, 2, 3, 4].map((i) => (
              <rect key={i} x={280 - i * 27} y="-8" width="16" height="16" rx="3" fill={amber} opacity={closing ? 1 : 0}>
                {!closing && (
                  <>
                    <set attributeName="opacity" to="1" begin={3 + i + row * 0.15 + 's'} fill="freeze" />
                    <animate attributeName="x" from="0" to={280 - i * 27} begin={3 + i + row * 0.15 + 's'} dur=".7s" fill="freeze" />
                  </>
                )}
              </rect>
            ))}
          </g>
        ))}
      </g>
      <g className="dr-surge" color={closing ? warning : cyan} transform={v ? 'translate(338 940)' : 'translate(968 418) scale(1.22)'}>
        {!closing && <animate attributeName="color" from={cyan} to={warning} begin={timing.pause + 's'} dur=".4s" fill="freeze" />}
        <Ground radius={114} active={false} />
        <ellipse cy="4" rx="142" ry="71" fill="currentColor" fillOpacity=".1" stroke="currentColor" strokeWidth="2" />
        {!closing && (
          <ellipse rx="142" ry="71" fill="none" stroke={warning} strokeWidth="3" opacity="0">
            <animateTransform attributeName="transform" type="scale" from="1" to="1.45" begin={timing.pause + 's'} dur="1s" repeatCount="2" />
            <animate attributeName="opacity" values="0;1;0" begin={timing.pause + 's'} dur="1s" repeatCount="2" />
          </ellipse>
        )}
        <Rack busy={false} />
      </g>
      {closing && (
        <text x={x} y={v ? 1080 : 582} fontSize="24" letterSpacing="4" fill={cyan}>
          <animate attributeName="opacity" from="0" to="1" dur=".7s" fill="freeze" />
          NEXT EPISODE
        </text>
      )}
      <text x={x} y={v ? 1148 : 649} fontSize={v ? 42 : 49} fontWeight="650" opacity={closing ? 1 : 0}>
        {!closing && <animate attributeName="opacity" from="0" to="1" begin={timing.question + 's'} dur=".5s" fill="freeze" />}
        Is one server enough?
      </text>
    </>
  );
}
