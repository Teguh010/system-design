import { StockDiagram } from './StockStage';
import { preview, previewEnd } from './stock';
import { LoadBalancer, mapLayout, MapDatabase, MapServer, Travel, type Point } from './TeguhStoreMap';
import { cart, actionFor, common, local, hop, scan, type Action } from './cart';
import { amber, cyan, mint, PhoneFrame, Sneaker, white } from './Objects';
import { Reveal } from './Motion';
import { Takeaways } from './Takeaways';
import { bubbleDuration, type Beat } from './episode';

const red = '#ff9183';
type Shot = { id: string; tall: boolean; short: boolean };

function Packet({ from, via, to, at, reply = false, failed = false }: {
  from: Point; via?: Point; to: Point; at: number; reply?: boolean; failed?: boolean;
}) {
  return (
    <g opacity="0">
      <set attributeName="opacity" to="1" begin={at + 's'} dur={hop + 's'} />
      <Travel from={from} via={via} to={to} start={at} duration={hop} />
      <circle r="24" stroke={white} strokeWidth="2" fill={failed ? red : reply ? mint : cyan} />
      <text y="10" fontWeight="700" fontSize="28" fill="#051721">{failed ? '!' : '7'}</text>
    </g>
  );
}

function Traffic({ action, map }: { action: Action; map: ReturnType<typeof mapLayout> }) {
  const { phonePort, via, rackPort, innerPort, dbPort } = map.route(action.server);
  const { start, hit, reply, shared, op } = action;
  const failed = op === 'fail';
  return (
    <>
      {start >= 0 && <Packet from={phonePort} via={via} to={rackPort} at={start} />}
      {op !== 'wait' && <>
        {shared && <>
          <Packet from={innerPort} to={dbPort} at={hit} />
          <Packet from={dbPort} to={innerPort} at={reply} reply failed={failed} />
        </>}
        <Packet from={rackPort} via={via} to={phonePort} at={reply + (shared ? hop : 0)} reply failed={failed} />
      </>}
    </>
  );
}

function Panel({ label, value, ink = cyan }: { label: string; value: string; ink?: string }) {
  return (
    <g>
      <rect x="-143" y="-57" width="286" height="114" rx="17" stroke={ink} strokeWidth="2" fill="#061c26" />
      <text y="-17" fontSize="22" fill={ink}>{label}</text>
      {value === '1 pasang' && <g transform="translate(-85 21) scale(.44)"><Sneaker /></g>}
      <text x={value === '1 pasang' ? 43 : 0} y="34" fontSize={value.length > 12 ? 23 : 30} fontWeight="650">{value}</text>
    </g>
  );
}

function CartScreen({ value }: { value: string }) {
  const full = value === '1 pasang';
  const ink = full ? mint : value === 'Gagal memuat' ? red : amber;
  return (
    <g>
      <rect x="-125" y="-65" width="250" height="161" fill="#06131b" />
      {full ? <g transform="translate(0 -20) scale(.85)"><Sneaker /></g> : (
        <g stroke={ink} strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M-49 -49h15l15 52h46l12 -39H-30M-12 16h1M21 16h1" />
        </g>
      )}
      <text y="70" fontSize={value.length > 9 ? 29 : 38} fontWeight="650" fill={ink}>{value}</text>
    </g>
  );
}

function CartPhone({ id, action }: { id: string; action?: Action | undefined }) {
  const intro = id.startsWith('01.');
  const add = id === '01.1' || action?.op === 'add';
  const empty = add || id === '01.3' || id === '02.1' || id === '02.6';
  return (
    <PhoneFrame focus>
      <text y="-104" fontSize="25" fill={white}>HP Budi</text>
      <text y="-73" fontSize="26">Keranjang</text>
      {!intro && <Reveal at={id === '02.1' ? 4.5 : 0} rise={0}>
        <rect x="-123" y="-96" width="246" height="31" fill="#06131b" />
        <text y="-73" fontSize="26">Keranjang #7</text>
      </Reveal>}
      <CartScreen value={empty ? 'Kosong' : '1 pasang'} />
      {intro && <Reveal at={add ? 4 : id === '01.2' ? 2 : 2.6} rise={0}>
        <CartScreen value={id === '01.2' ? 'Kosong' : '1 pasang'} />
      </Reveal>}
      {action && <>
        <Reveal at={Math.max(0, action.start)} rise={0}>
          <CartScreen value={action.op === 'wait' ? 'Apa isinya?' : 'Menunggu…'} />
        </Reveal>
        {action.op !== 'wait' && <Reveal at={action.finish} rise={0}>
          <CartScreen value={action.op === 'fail' ? 'Gagal memuat' : action.found ? '1 pasang' : 'Kosong'} />
        </Reveal>}
      </>}
      <rect x="-113" y="104" width="226" height="49" rx="12" fill="#123642">
        {(intro || action) && <set attributeName="fill" to="#167467"
          begin={(action ? Math.max(0, action.start) : add ? 3.5 : 0.3) + 's'} dur=".45s" />}
      </rect>
      <text y="137" fontSize={add ? 19 : 25}>{add ? '+ Tambah Vision One' : '↻ Refresh'}</text>
    </PhoneFrame>
  );
}

function Opening({ id, tall }: Shot) {
  return (
    <g transform={`translate(0 ${tall ? 565 : 327}) scale(${tall ? 1.88 : 1.42})`}>
      <CartPhone id={id} />
    </g>
  );
}

function Memory({ label, entry }: { label: string; entry: number | undefined }) {
  return (
    <>
      <Panel label={label} value="Belum ada data" ink={amber} />
      {entry !== undefined && <Reveal at={entry} rise={0}>
        <Panel label={label} value="1 pasang" ink={mint} />
      </Reveal>}
    </>
  );
}

// Keep the record inside the cylinder even when the phone cannot load it.
function CartDatabase({ action, entry }: { action: Action | undefined; entry: number }) {
  const failed = action?.op === 'fail';
  const ink = failed ? red : action?.op === 'add' ? amber : mint;
  return (
    <g>
      <MapDatabase active={!failed} />
      <g transform="translate(0 35)">
        <rect x="-85" width="170" height="101" rx="10" fill="#041820" fillOpacity=".91" stroke="#348297" strokeWidth="2" />
        <text y="24" fontSize="19" fill={cyan}>Keranjang #7</text>
        <path d="M-74 34H74" stroke="#348297" strokeWidth="2" />
        {entry > 0 && (
          <text y="73" fontSize="18" fill={amber}>
            <set attributeName="opacity" to="0" begin={entry + 's'} fill="freeze" />
            Belum ada data
          </text>
        )}
        <Reveal at={entry} rise={entry ? 8 : 0}>
          <text y="60" fontSize="22">Vision One</text>
          <text y="88" fontSize="24" fill={mint} fontWeight="650">1 pasang</text>
        </Reveal>
      </g>
      {action && action.op !== 'wait' && (
        <g opacity="0">
          <set attributeName="opacity" to="1" begin={action.lookup + 's'}
            dur={action.reply - action.lookup + 's'} />
          <ellipse rx="94" ry="25" fill={ink} fillOpacity=".2" stroke={ink} strokeWidth="3" />
          {failed ? <path d="M-14 -14L14 14M14 -14L-14 14" stroke={red} strokeWidth="6" /> : (
            <ellipse rx="94" ry="25" stroke={ink} strokeWidth="3" fill="none">
              <animate attributeName="cy" from={action.op === 'add' ? 0 : 124}
                to={action.op === 'add' ? 124 : 0} begin={action.lookup + 's'} dur=".55s" repeatDur={action.reply - action.lookup + 's'} />
            </ellipse>
          )}
        </g>
      )}
    </g>
  );
}

function XRay({ id, tall, short }: Shot) {
  const action = actionFor(id, short);
  const opening = id === '02.1' || (short && id === '02.2');
  const move = id === '03.1';
  const shared = id >= '03.1';
  const term = cart.terms.find((item) => item.shot === id);
  const map = mapLayout(tall, 1);
  const memory = (name: 'A' | 'B') => `translate(${map.route(name).memory.join(' ')}) scale(.8)`;
  const write = action?.op === 'add' ? action.lookup : 0;
  const title = id === '02.1' ? 'Intip memori server' : move ? 'Satu tempat buat berdua' :
    id === '04.1' ? 'Kalau database lambat?' : id === '04.2' ? 'Database nggak bisa diakses' :
    action?.op === 'add' ? 'Budi tambah Vision One' : action ? 'Budi refresh' : shared ? 'Satu catatan bersama' : 'Cuma A yang nyatet';
  return (
    <>
      <g>
        {term && !short && <set attributeName="opacity" to="0" begin={term.at + 's'} dur={bubbleDuration + 's'} />}
        <Reveal at={0}><text y={tall ? 123 : 100} fontSize={tall ? 32 : 39} fontWeight="650">{title}</text></Reveal>
      </g>
      <LoadBalancer map={map} selected={action?.server} />
      {(['A', 'B'] as const).map((name) => {
        const route = map.route(name);
        const chosen = action?.server === name;
        return (
          <g key={name}>
            {shared && <Reveal at={move ? 3.5 : 0} rise={0}>
              <path d={`M${route.innerPort.join(' ')}L${route.dbPort.join(' ')}`} stroke={action?.op === 'fail' && chosen ? red : mint}
                strokeWidth="3" strokeDasharray="9 8" opacity={chosen ? .94 : .48}>
                {id === '03.2' && <animate attributeName="opacity" values=".48;1;1;.48"
                  begin={name === 'A' ? '1.8s' : '3s'} dur="2s" />}
              </path>
            </Reveal>}
            <g transform={route.rack}>
              <MapServer lane={name} active={chosen || !action} busy={chosen} label={shared && !move} />
              {move && <Reveal at={3.5}><text y="67" fontSize="25" fill={cyan}>Server {name}</text></Reveal>}
              {opening && <g opacity="0">
                <set attributeName="opacity" to="1" begin={scan + 's'} dur="1.6s" />
                <animateTransform attributeName="transform" type="translate" from="0 -101" to="0 31" begin={scan + 's'} dur="1.6s" />
                <rect x="-83" y="-11" width="166" height="22" fill={cyan} opacity=".25" />
                <path d="M-83 0H83" stroke={mint} strokeWidth="4" />
              </g>}
            </g>
            {(!shared || move) && <g transform={memory(name)}>
              {move && <set attributeName="opacity" to="0" begin="3.5s" fill="freeze" />}
              <Reveal at={opening ? scan + 1.2 : 0} rise={opening ? -60 : 0}>
                <Memory label={`Memori ${name} · #7`} entry={name === 'A' && id !== '02.1' ? write : undefined} />
              </Reveal>
            </g>}
          </g>
        );
      })}
      <g transform={map.database}>
        {(!shared || move) && <g opacity=".29">
          {move && <set attributeName="opacity" to="0" begin="3.5s" fill="freeze" />}
          <MapDatabase active={false} />
        </g>}
        {shared && <Reveal at={move ? 3.5 : 0} rise={0}>
          <CartDatabase action={action} entry={move ? 5 : write} />
        </Reveal>}
      </g>
      {move && <g opacity="0">
        <set attributeName="opacity" to="1" begin="3.5s" dur="1.5s" />
        <Travel from={map.route('A').memory} to={map.record} start={3.5} duration={1.5} />
        <g>
          <animateTransform attributeName="transform" type="scale" from=".8" to=".18" begin="3.5s" dur="1.5s" />
          <Panel label="Keranjang 7" value="1 pasang" ink={mint} />
        </g>
      </g>}
      <g transform={map.route('A').phone}>
        <CartPhone id={id} action={action} />
      </g>
      {action && <Traffic action={action} map={map} />}
      {id === '02.5' && <Reveal at={5}>
        <rect transform={memory('A')} x="-150" y="-64" width="300" height="128"
          rx="22" fill="none" stroke={mint} strokeWidth="4" />
      </Reveal>}
    </>
  );
}

function Recap({ id, tall }: Shot) {
  const second = id === '05.2';
  const x = tall ? 340 : 640;
  const dx = tall ? 156 : 286;
  const top = tall ? 258 : 158;
  const step = tall ? 156 : 101;
  return (
    <>
      <g transform={`translate(${x} 0)`}>
        <text y={tall ? 148 : 77} fontSize="34">Keranjang Budi · #7</text>
        {[local, common].map((run, i) => (
          <g key={i} transform={`translate(${i ? dx : -dx} ${top})`}>
            {(!i || second) && run.map(({ server, found }, j) => (
              <g key={j} transform={`translate(0 ${(j + 1) * step})`}>
                <Reveal at={!i && second ? 0 : (i ? .3 : 2) + j * 1.55} rise={!i && second ? 0 : 12}>
                  <rect x="-140" y="-35" width="280" height="70" rx="14" fill="#082631" stroke={found ? mint : amber} strokeWidth="2" />
                  <text y="9" fontSize="27" fill={found ? mint : amber}>{server} → {found ? '1 pasang' : 'Kosong'}</text>
                </Reveal>
              </g>
            ))}
          </g>
        ))}
        {second && <Reveal at={6}>
          <text y={tall ? 905 : 604} fontSize="30" fill={mint}>Dua server, satu catatan</text>
        </Reveal>}
      </g>
      <Takeaways id={id} portrait={tall} terms={cart.terms}
        targets={{ 'Local State': [x - dx, top], 'Shared State': [x + dx, top] }} />
    </>
  );
}

function LastPair({ id, tall }: Shot) {
  const end = id === '06.2';
  return (
    <>
      <StockDiagram shot={end ? previewEnd : preview} tall={tall} />
      <Reveal at={0.1}>
        <text y={tall ? 129 : 94} fontSize="35" fontWeight="650">{end ? 'Episode 05 · Stok terakhir' : 'Stok terakhir'}</text>
      </Reveal>
      <Reveal at={end ? 0 : 7.2}>
        <text y={tall ? 1130 : 660} fontSize="32" fill={amber}>Kok dua-duanya berhasil?</text>
      </Reveal>
    </>
  );
}

export function CartStage({ beat, portrait, short }: { beat: Beat; portrait: boolean; short: boolean }) {
  const id = beat.shot;
  const shot = { id, tall: portrait, short };
  if (id.startsWith('05.')) return <Recap {...shot} />;
  return (
    <>
      <g transform={`translate(${portrait ? 340 : 640} 0)`}>
        {id.startsWith('01.') ? <Opening {...shot} /> :
          id.startsWith('06.') ? <LastPair {...shot} /> : <XRay {...shot} />}
      </g>
      {!short && id < '05.1' && <Takeaways id={id} portrait={portrait} terms={cart.terms} />}
    </>
  );
}
