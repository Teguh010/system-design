import { Ground, Rack } from '../Art';
import { cart, actionFor, common, local, hop, scan, type Action } from './cart';
import { amber, cyan, Database, mint, PhoneFrame, Rice, white } from './Objects';
import { Reveal } from './Motion';
import { Takeaways } from './Takeaways';
import { bubbleDuration, type Beat } from './episode';

const red = '#ff9183';
type Point = [number, number];
type Shot = { id: string; tall: boolean; short: boolean };

function Packet({ from, to, at, reply = false, failed = false }: {
  from: Point; to: Point; at: number; reply?: boolean; failed?: boolean;
}) {
  return (
    <g opacity="0">
      <set attributeName="opacity" to="1" begin={at + 's'} dur={hop + 's'} />
      <animateTransform attributeName="transform" type="translate" from={from.join(' ')} to={to.join(' ')}
        begin={at + 's'} dur={hop + 's'} />
      <circle r="24" stroke={white} strokeWidth="2" fill={failed ? red : reply ? mint : cyan} />
      <text y="10" fontWeight="700" fontSize="28" fill="#051721">{failed ? '!' : '7'}</text>
    </g>
  );
}

function Traffic({ action, phone, server, port, db }: { action: Action; phone: Point; server: Point; port: Point; db: Point }) {
  const { start, hit, reply, shared, op } = action;
  const failed = op === 'fail';
  return (
    <>
      {start >= 0 && <Packet from={phone} to={server} at={start} />}
      {op !== 'wait' && <>
        {shared && <>
          <Packet from={port} to={db} at={hit} />
          <Packet from={db} to={port} at={reply} reply failed={failed} />
        </>}
        <Packet from={server} to={phone} at={reply + (shared ? hop : 0)} reply failed={failed} />
      </>}
    </>
  );
}

function Panel({ label, value, ink = cyan }: { label: string; value: string; ink?: string }) {
  return (
    <g>
      <rect x="-143" y="-57" width="286" height="114" rx="17" stroke={ink} strokeWidth="2" fill="#061c26" />
      <text y="-17" fontSize="22" fill={ink}>{label}</text>
      {value === '1 porsi' && <g transform="translate(-83 21) scale(.55)"><Rice /></g>}
      <text x={value === '1 porsi' ? 39 : 0} y="34" fontSize={value.length > 12 ? 23 : 30} fontWeight="650">{value}</text>
    </g>
  );
}

function CartScreen({ value }: { value: string }) {
  const full = value === '1 porsi';
  const ink = full ? mint : value === 'Gagal memuat' ? red : amber;
  return (
    <g>
      <rect x="-125" y="-65" width="250" height="161" fill="#06131b" />
      {full ? <g transform="translate(0 -20) scale(.85)"><Rice /></g> : (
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
      <text y="-140" fontSize="27" fill={cyan}>HP Budi</text>
      <text y="-90" fontSize="29">Keranjang</text>
      {!intro && <Reveal at={id === '02.1' ? 4.5 : 0} rise={0}>
        <rect x="-123" y="-125" width="246" height="49" fill="#06131b" />
        <text y="-90" fontSize="28">Keranjang #7</text>
      </Reveal>}
      <CartScreen value={empty ? 'Kosong' : '1 porsi'} />
      {intro && <Reveal at={add ? 4 : id === '01.2' ? 2 : 2.6} rise={0}>
        <CartScreen value={id === '01.2' ? 'Kosong' : '1 porsi'} />
      </Reveal>}
      {action && <>
        <Reveal at={Math.max(0, action.start)} rise={0}>
          <CartScreen value={action.op === 'wait' ? 'Apa isinya?' : 'Menunggu…'} />
        </Reveal>
        {action.op !== 'wait' && <Reveal at={action.finish} rise={0}>
          <CartScreen value={action.op === 'fail' ? 'Gagal memuat' : action.found ? '1 porsi' : 'Kosong'} />
        </Reveal>}
      </>}
      <rect x="-113" y="104" width="226" height="49" rx="12" fill="#123642">
        {(intro || action) && <set attributeName="fill" to="#167467"
          begin={(action ? Math.max(0, action.start) : add ? 3.5 : 0.3) + 's'} dur=".45s" />}
      </rect>
      <text y="137" fontSize={add ? 19 : 25}>{add ? '+ Tambah nasi goreng' : '↻ Refresh'}</text>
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
        <Panel label={label} value="1 porsi" ink={mint} />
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
      <g transform="scale(.9) translate(0 124)">
        <Ground radius={118} active={!failed} />
        <Database open={false} price="" />
      </g>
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
          <text y="60" fontSize="22">Nasi goreng</text>
          <text y="88" fontSize="24" fill={mint} fontWeight="650">1 porsi</text>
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
      <text y="207" fontSize="27" fill={cyan} fontWeight="650">Database</text>
    </g>
  );
}

function XRay({ id, tall, short }: Shot) {
  const action = actionFor(id, short);
  const opening = id === '02.1' || (short && id === '02.2');
  const move = id === '03.1';
  const shared = id >= '03.1';
  const term = cart.terms.find((item) => item.shot === id);
  const phone: Point = tall ? [0, 413] : [-441, 383];
  const db: Point = tall ? [0, 871] : [389, 302];
  const racks: Record<'A' | 'B', Point> = tall ? { A: [-158, 713], B: [158, 713] }
    : { A: [-61, 336], B: [-61, 576] };
  const memory = ([x, y]: Point): Point => tall ? [x, y + 165] : [367, y - 49];
  const link = (name: 'A' | 'B') => {
    const [x, y] = racks[name];
    const side = name === 'A' ? -1 : 1;
    const source: Point = tall ? [side * 61, 539] : [-294, phone[1] + side * 53];
    const server: Point = tall ? [x, y - 119] : [x - 80, y - 49];
    const port: Point = tall ? [x - side * 67, y - 49] : [x + 80, y - 49];
    return { phone: source, server, port, db };
  };
  const write = action?.op === 'add' ? action.lookup : 0;
  const title = id === '02.1' ? 'Intip memori server' : move ? 'Satu tempat buat berdua' :
    id === '04.1' ? 'Kalau database lambat?' : id === '04.2' ? 'Database nggak bisa diakses' :
    action?.op === 'add' ? 'Budi tambah nasi goreng' : action ? 'Budi refresh' : shared ? 'Satu catatan bersama' : 'Cuma A yang nyatet';
  return (
    <>
      <g>
        {term && !short && <set attributeName="opacity" to="0" begin={term.at + 's'} dur={bubbleDuration + 's'} />}
        <Reveal at={0}><text y={tall ? 174 : 121} fontSize={tall ? 32 : 39} fontWeight="650">{title}</text></Reveal>
      </g>
      {(['A', 'B'] as const).map((name) => {
        const [x, base] = racks[name];
        const route = link(name);
        const chosen = action?.server === name;
        return (
          <g key={name}>
            <path d={`M${route.phone.join(' ')}L${route.server.join(' ')}`} stroke={cyan} strokeWidth="3" strokeDasharray="9 8" opacity={chosen ? .85 : .19} />
            {shared && <Reveal at={move ? 3.5 : 0} rise={0}>
              <path d={`M${route.port.join(' ')}L${db.join(' ')}`} stroke={action?.op === 'fail' && chosen ? red : mint}
                strokeWidth="3" strokeDasharray="9 8" opacity={chosen ? .94 : .48}>
                {id === '03.2' && <animate attributeName="opacity" values=".48;1;1;.48"
                  begin={name === 'A' ? '1.8s' : '3s'} dur="2s" />}
              </path>
            </Reveal>}
            <g transform={`translate(${x} ${base})`}>
              <g transform="scale(.75)">
                <Ground radius={117} active={chosen || !action} />
                <Rack busy={chosen} />
              </g>
              <text y="86" fontSize="28" fill={chosen ? mint : white} stroke="#04131b" strokeWidth="7" paintOrder="stroke">Server {name}</text>
              {opening && <g opacity="0">
                <set attributeName="opacity" to="1" begin={scan + 's'} dur="1.6s" />
                <animateTransform attributeName="transform" type="translate" from="0 -138" to="0 48" begin={scan + 's'} dur="1.6s" />
                <rect x="-110" y="-11" width="220" height="22" fill={cyan} opacity=".25" />
                <path d="M-110 0H110" stroke={mint} strokeWidth="4" />
              </g>}
            </g>
            {(!shared || move) && <g transform={`translate(${memory(racks[name]).join(' ')})`}>
              {!tall && <path d="M-340 0H-145" stroke={cyan} opacity=".45" strokeDasharray="7 6" strokeWidth="2" />}
              {move && <set attributeName="opacity" to="0" begin="3.5s" fill="freeze" />}
              <Reveal at={opening ? scan + 1.2 : 0} rise={opening ? -96 : 0}>
                <Memory label={`Memori ${name} · #7`} entry={name === 'A' && id !== '02.1' ? write : undefined} />
              </Reveal>
            </g>}
          </g>
        );
      })}
      {shared && <g transform={`translate(${db.join(' ')}) scale(${tall ? 1.07 : 1.45})`}>
        <Reveal at={move ? 3.5 : 0} rise={0}>
          <CartDatabase action={action} entry={move ? 5 : write} />
        </Reveal>
      </g>}
      {move && <g opacity="0">
        <set attributeName="opacity" to="1" begin="3.5s" dur="1.5s" />
        <animateTransform attributeName="transform" type="translate" from={memory(racks.A).join(' ')} to={`${db[0]} ${db[1] + (tall ? 92 : 124)}`} begin="3.5s" dur="1.5s" />
        <g>
          <animateTransform attributeName="transform" type="scale" from="1" to=".18" begin="3.5s" dur="1.5s" />
          <Panel label="Keranjang 7" value="1 porsi" ink={mint} />
        </g>
      </g>}
      <g transform={`translate(${phone.join(' ')}) scale(${tall ? .68 : 1.05})`}>
        <CartPhone id={id} action={action} />
      </g>
      {action && <Traffic action={action} {...link(action.server)} />}
      {id === '02.5' && <Reveal at={5}>
        <rect transform={`translate(${memory(racks.A).join(' ')})`} x="-150" y="-64" width="300" height="128"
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
                  <text y="9" fontSize="27" fill={found ? mint : amber}>{server} → {found ? '1 porsi' : 'Kosong'}</text>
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

function LastPortion({ id, tall }: Shot) {
  const end = id === '06.2';
  const y = tall ? 459 : 302;
  return (
    <>
      <Reveal at={0.1}>
        <text y={tall ? 211 : 135} fontSize="35" fontWeight="650">{end ? 'Episode 05 · Porsi terakhir' : 'Sisa 1 porsi'}</text>
      </Reveal>
      <g transform={`translate(0 ${y}) scale(1.8)`}><Rice /></g>
      {['Budi', 'Andi'].map((name, i) => (
        <g key={name} transform={`translate(${(i ? 1 : -1) * (tall ? 158 : 241)} ${tall ? 805 : 540})`}>
          {!end && <>
            <Panel label={name} value="Pesan" />
            <Reveal at={5.2}><Panel label={name} value="Memesan…" ink={amber} /></Reveal>
          </>}
          <Reveal at={end ? 0 : 7.2} rise={end ? 0 : 10}><Panel label={name} value="Berhasil" ink={mint} /></Reveal>
        </g>
      ))}
      <Reveal at={end ? 0 : 7.2}><text y={tall ? 1015 : 668} fontSize="32" fill={amber}>Kok dua-duanya berhasil?</text></Reveal>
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
          id.startsWith('06.') ? <LastPortion {...shot} /> : <XRay {...shot} />}
      </g>
      {!short && id < '05.1' && <Takeaways id={id} portrait={portrait} terms={cart.terms} />}
    </>
  );
}
