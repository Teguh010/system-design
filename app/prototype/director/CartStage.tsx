import { Ground, Rack } from '../Art';
import { cart, actionFor, common, local, hop, scan, type Action } from './cart';
import { amber, cyan, mint, Rice, white } from './Objects';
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

function Traffic({ action, phone, server, db }: { action: Action; phone: Point; server: Point; db: Point }) {
  const { start, hit, reply, shared, op } = action;
  const failed = op === 'fail';
  return (
    <>
      {start >= 0 && <Packet from={phone} to={server} at={start} />}
      {op !== 'wait' && <>
        {shared && <>
          <Packet from={server} to={db} at={hit} />
          <Packet from={db} to={server} at={reply} reply failed={failed} />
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

function Opening({ id, tall }: Shot) {
  const add = id === '01.1';
  const missing = id === '01.2';
  const at = add ? 4 : missing ? 2 : 2.6;
  return (
    <g transform={`translate(0 ${tall ? 595 : 360}) scale(${tall ? 1.6 : 1.8})`}>
      <rect x="-168" y="-150" width="336" height="300" rx="28" stroke={cyan} fill="#04131b" />
      <text y="-104" fontSize="25" fill={cyan}>JajanYuk</text>
      <Panel label="Keranjang Budi" value={missing ? '1 porsi' : 'Kosong'} />
      <Reveal at={at} rise={0}>
        <Panel label="Keranjang Budi" value={missing ? 'Kosong' : '1 porsi'} ink={missing ? amber : mint} />
      </Reveal>
      <g transform="translate(0 102)">
        <rect x="-143" y="-23" width="286" height="46" rx="12" fill="#123642">
          <set attributeName="fill" to="#167467" begin={add ? '3.5s' : '.3s'} dur=".45s" />
        </rect>
        <text y="7" fontSize="19">{add ? '+ Tambah nasi goreng' : '↻ Refresh'}</text>
      </g>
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

function XRay({ id, tall, short }: Shot) {
  const action = actionFor(id, short);
  const opening = id === '02.1' || (short && id === '02.2');
  const move = id === '03.1';
  const shared = id >= '03.1';
  const term = cart.terms.find((item) => item.shot === id);
  const spread = tall ? 158 : 369;
  const base = tall ? 661 : 407;
  const top = tall ? 373 : 293;
  const storeY = tall ? 982 : 568;
  const phone: Point = [0, top];
  const db: Point = [0, storeY];
  const write = action?.op === 'add' ? action.lookup : 0;
  const label = opening && !short ? 'Keranjang Budi' : 'Budi · Keranjang 7';
  const before = id === '02.1' || id === '02.6' ? 'Kosong' : action?.op === 'add' ? 'Tambah' : '1 porsi';
  const title = id === '02.1' ? 'Intip memori server' : move ? 'Satu tempat buat berdua' :
    id === '04.1' ? 'Kalau database lambat?' : id === '04.2' ? 'Database nggak bisa diakses' :
    action?.op === 'add' ? 'Budi tambah nasi goreng' : action ? 'Budi refresh' : shared ? 'Satu catatan bersama' : 'Cuma A yang nyatet';
  return (
    <>
      <g>
        {term && !short && <set attributeName="opacity" to="0" begin={term.at + 's'} dur={bubbleDuration + 's'} />}
        <Reveal at={0}><text y={tall ? 190 : 144} fontSize={tall ? 32 : 39} fontWeight="650">{title}</text></Reveal>
      </g>
      {(['A', 'B'] as const).map((name) => {
        const x = name === 'A' ? -spread : spread;
        const chosen = action?.server === name;
        return (
          <g key={name}>
            <path d={`M0 ${top}L${x} ${base - 49}`} stroke={cyan} strokeWidth="3" strokeDasharray="9 8" opacity={chosen ? .85 : .19} />
            {shared && <Reveal at={move ? 3.5 : 0} rise={0}>
              <path d={`M${x} ${base}L0 ${storeY}`} stroke={action?.op === 'fail' && chosen ? red : mint}
                strokeWidth="3" strokeDasharray="9 8" opacity={chosen ? .94 : .48} />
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
              {(!shared || move) && <g transform="translate(0 165)">
                {move && <set attributeName="opacity" to="0" begin="3.5s" fill="freeze" />}
                <Reveal at={opening ? scan + 1.2 : 0} rise={opening ? -96 : 0}>
                  <Memory label={`Memori ${name} · #7`} entry={name === 'A' && id !== '02.1' ? write : undefined} />
                </Reveal>
              </g>}
            </g>
          </g>
        );
      })}
      {move && <g opacity="0">
        <set attributeName="opacity" to="1" begin="3.5s" dur="1.5s" />
        <animateTransform attributeName="transform" type="translate" from={`${-spread} ${base + 165}`} to={db.join(' ')} begin="3.5s" dur="1.5s" />
        <Panel label="Keranjang 7" value="1 porsi" ink={mint} />
      </g>}
      {shared && <g transform={`translate(0 ${storeY})`}>
        <Reveal at={move ? 5 : 0} rise={0}>
          <Memory label={short || move ? 'Catatan bersama' : 'Database · #7'} entry={write} />
        </Reveal>
      </g>}
      <g transform={`translate(0 ${top})`}>
        <Panel label={label} value={before} />
        {id === '02.1' && <Reveal at={4.5}><Panel label="Budi · Keranjang 7" value="Kosong" /></Reveal>}
        {action && <>
          <Reveal at={Math.max(0, action.start)} rise={0}><Panel label={label} value={action.op === 'wait' ? 'Apa isinya?' : 'Menunggu…'} /></Reveal>
          {action.op !== 'wait' && <Reveal at={action.finish} rise={0}>
            <Panel label={label} value={action.op === 'fail' ? 'Gagal memuat' : action.found ? '1 porsi' : 'Kosong'}
              ink={action.op === 'fail' ? red : action.found ? mint : amber} />
          </Reveal>}
        </>}
      </g>
      {action && <Traffic action={action} phone={phone} server={[action.server === 'A' ? -spread : spread, base - 49]} db={db} />}
      {id === '02.5' && <Reveal at={5}>
        <rect x={-spread - 150} y={base + 101} width="300" height="128" rx="22" fill="none" stroke={mint} strokeWidth="4" />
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
