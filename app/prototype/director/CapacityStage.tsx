import { Ground, Rack } from '../Art';
import { amber, cyan, mint, white, Database } from './Objects';
import { Takeaways } from './Takeaways';
import { arrivalRate, burst, capacity, finish, launch, orders, playback, serviceTime, target } from './capacity';
import { bubbleDuration, type Beat } from './episode';

const number = (n: number) => n.toLocaleString('id-ID', { maximumFractionDigits: 2 });
const warning = '#ff897b';
const last = finish(burst, 1);

function Machine({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <Ground radius={115} active />
      <Rack busy />
    </g>
  );
}

function Run({ id, tall }: { id: string; tall: boolean }) {
  const servers = id.startsWith('04.') ? 2 : 1;
  const run = id === '03.2' || id === '04.3';
  const adding = id === '04.1';
  const asking = id === '03.1' || id === '04.2';
  const step = serviceTime * playback;
  const spread = tall ? 138 : 194;
  const row = tall ? 389 : 253;
  const base = tall ? 831 : 530;
  const results = tall ? 1005 : 635;
  const dx = tall ? 94 : 128;
  const count = Math.ceil(orders / servers);
  return (
    <>
      <g>
        {id === '02.3' && !tall && <set attributeName="opacity" to="0" begin="5s" dur={bubbleDuration + 's'} />}
      <text y={tall ? 192 : 152} fontSize={tall ? 32 : 38} fontWeight="650">
        {id === '01.2' ? 'Budi dapat nomor 6' : asking ? 'Kapan pesanan Budi selesai?' :
          id === '02.3' ? '1 diproses, 5 menunggu' : adding ? 'Coba tambah satu server' : `${servers} server · 6 pesanan`}
      </text>
      </g>
      {Array.from({ length: servers }, (_, i) => {
        const x = servers === 1 ? 0 : i ? spread : -spread;
        return (
          <g key={i} opacity={adding && i ? 0 : 1}>
            {adding && i === 1 && <animate attributeName="opacity" begin="5s" from="0" to="1" dur=".6s" fill="freeze" />}
            <path d={`M0 ${row + 51}L${x} ${base - 174}`} stroke={cyan} strokeOpacity=".45" strokeDasharray="6 6" strokeWidth="3" />
            <Machine x={x} y={base} scale={0.9} />
          </g>
        );
      })}
      {Array.from({ length: orders }, (_, i) => {
        const x = (i - 2.5) * dx;
        const dest = servers === 1 ? 0 : i % 2 ? spread : -spread;
        const end = launch + finish(i + 1, servers) * playback;
        const ink = i === orders - 1 ? amber : cyan;
        return (
          <g key={i}>
            <g transform={`translate(${x} ${row})`} color={ink}>
              <rect x="-38" y="-36" width="76" height="72" rx="15" stroke="currentColor" strokeWidth="2" fill="#082633" />
              <text y="11" fontSize="34" fill="currentColor">{i + 1}</text>
              {i === orders - 1 && <text y="-50" fontSize="24" fill={amber}>Budi</text>}
              {id === '02.3' && !i && <set attributeName="color" to={mint} begin="0s" fill="freeze" />}
              {run && <g opacity="0">
                <set attributeName="opacity" to="1" begin={end + 's'} fill="freeze" />
                <rect x="-38" y="-36" width="76" height="72" rx="15" stroke={mint} strokeWidth="2" fill="#09372e" />
                <path d="M-15 0l10 10 20 -21" stroke={mint} strokeWidth="5" fill="none" />
              </g>}
            </g>
            {run && <g opacity="0">
              <set attributeName="opacity" to="1" begin={end - step + 's'} dur={step + 's'} />
              <animateTransform attributeName="transform" type="translate" from={x + ' ' + (row + 44)} to={dest + ' ' + (base - 132)} begin={end - step + 's'} dur={step + 's'} />
              <path d="M0 -14 14 0 0 14 -14 0Z" fill={ink} stroke={white} strokeWidth="2" />
            </g>}
          </g>
        );
      })}
      {run ? Array.from({ length: count + 1 }, (_, i) => (
        <text key={i} y={results} fontSize={tall ? 26 : 32} fill={i === count ? mint : cyan} opacity={i ? 0 : 1}>
          {i > 0 && <set attributeName="opacity" to="1" begin={launch + i * step + 's'} fill="freeze" />}
          {i < count && <set attributeName="opacity" to="0" begin={launch + (i + 1) * step + 's'} fill="freeze" />}
          {number(i * serviceTime)} detik · {Math.min(orders, i * servers)} dari {orders} selesai
        </text>
      )) : (
        <text y={results} fontSize={tall ? 25 : 30} fill={amber}>
          {asking ? 'Tebak dulu…' : id === '01.2' ? '6 pesanan masuk bersamaan' : '0,5 detik per pesanan per server'}
        </text>
      )}
      {run && <text y={results + 40} fontSize="20" fill={cyan}>Waktu simulasi · gerak diperlambat 2×</text>}
    </>
  );
}

function Comparison({ tall, both }: { tall: boolean; both: boolean }) {
  const unit = tall ? 174 : 260;
  return (
    <g transform={`translate(0 ${tall ? 290 : 166})`}>
      <text fontSize={tall ? 32 : 40}>Pesanan Budi · nomor 6</text>
      {[1, 2].slice(0, both ? 2 : 1).map((n, i) => {
        const total = finish(orders, n);
        const wait = total - serviceTime;
        const length = wait * unit;
        return (
          <g key={n} transform={`translate(${-1.5 * unit} ${(tall ? 149 : 103) + i * (tall ? 272 : 163)})`} textAnchor="start">
            <text fontSize="28">{n} server</text>
            <text x={3 * unit} textAnchor="end" fontSize="28" fill={mint}>{number(total)} detik</text>
            <rect y="22" width={3 * unit} height="30" fill="#11333d" rx="6" />
            <rect y="22" width={length} height="30" fill={amber} rx="5" />
            <rect x={length} y="22" width={unit * serviceTime} height="30" fill={mint} rx="5" />
            <text y="91" fontSize="24" fill={amber}>Nunggu {number(wait)} dtk</text>
            <text y="91" x={3 * unit} textAnchor="end" fontSize="24" fill={mint}>Proses 0,5 dtk</text>
          </g>
        );
      })}
      <text y={tall ? 741 : 431} fill={cyan} fontSize={tall ? 24 : 30}>
        {both ? 'Waktu prosesnya tetap sama' : 'Paling lama nunggu giliran'}
      </text>
    </g>
  );
}

const cards: Record<string, [string, string, string]> = {
  '01.1': ['Promo jam 12.00', '1.000.000 orang', 'Satu server cukup nggak?'],
  '02.1': ['Satu slot kerja', '0,5 detik', 'untuk mencatat satu pesanan'],
  '02.2': ['Dalam satu detik', '0,5 + 0,5', '2 pesanan selesai'],
  '05.1': ['Setiap detik', `${arrivalRate} masuk · ${2 / serviceTime} selesai`, `Antrean bertambah ${arrivalRate - 2 / serviceTime} per detik`],
  '05.2': ['1.000.000 pesanan sekaligus', '1.000.000 ÷ 2', number(last) + ' detik ≈ ' + number(last / 86400) + ' hari'],
  '05.3': ['Target selesai dalam ' + target + ' detik', number(target / serviceTime) + ' dari 1.000.000', 'Satu server belum cukup'],
  '06.2': ['Dua server menulis ke', 'Satu database', 'Asumsi · database masih sanggup'],
  '07.1': ['Satu pesanan masuk', 'Ke server mana?', 'Siapa yang membagi tugas?'],
  '07.2': ['Episode berikutnya', 'Load balancer', 'Cara membagi permintaan'],
};

export function CapacityStage({ beat, portrait: tall }: { beat: Beat; portrait: boolean; short: boolean }) {
  const id = beat.shot;
  const card = cards[id];
  const x = tall ? 340 : 640;
  const two = id === '05.1' || id === '06.2' || id.startsWith('07.');
  const recap = id === '06.1';
  const y = tall ? 684 : id === '06.2' ? 436 : 389;
  return (
    <>
      <g transform={`translate(${x} 0)`}>
        {recap ? (
          <>
            <text y={tall ? 198 : 158} fontSize="36">Yang bikin lama</text>
            <text y={tall ? 430 : 342} fontSize="28" fill={cyan}>Berapa yang bisa diproses?</text>
            <text y={tall ? 850 : 567} fontSize="28" fill={amber}>Di mana pesanan menunggu?</text>
          </>
        ) : id === '03.3' || id === '04.4' ? <Comparison tall={tall} both={id === '04.4'} /> :
          card ? (
            <>
              <g>
                {id === '02.2' && !tall && <set attributeName="opacity" to="0" begin="5s" dur={bubbleDuration + 's'} />}
              <text y={tall ? 231 : 141} fontSize={tall ? 29 : 34}>{card[0]}</text>
              <text y={tall ? 347 : 220} fontWeight="700" fontSize={tall ? 43 : 51} fill={amber}>{card[1]}</text>
              </g>
              {id === '06.2' && (
                <g transform={`translate(0 ${y - 112}) scale(.54)`}>
                  <Database open={false} price="" />
                </g>
              )}
              {two && <path d={`M-150 ${y - 119}L0 ${y - (id === '06.2' ? 88 : 142)}L150 ${y - 119}`} stroke={cyan} strokeWidth="3" fill="none" strokeDasharray="8 6" />}
              {id === '07.1' && (
                <g transform={`translate(0 ${y - 142})`}>
                  <path d="M0 -17 16 -8V8L0 17 -16 8V-8ZM-16 -8 0 0 16 -8M0 0V17" stroke={amber} strokeWidth="3" fill="#302315">
                    <animate attributeName="opacity" values=".45;1;.45" dur="2s" repeatCount="4" />
                  </path>
                </g>
              )}
              <Machine x={two ? -150 : 0} y={y + 72} />
              {two && <Machine x={150} y={y + 72} />}
              <text y={tall ? 979 : 612} opacity="0" fontSize={tall ? 27 : 34} fill={id.startsWith('05.') ? warning : mint}>
                <animate attributeName="opacity" from="0" to="1" begin={id === '05.2' ? '6s' : '1s'} dur=".6s" fill="freeze" />
                {card[2]}
              </text>
              {id.startsWith('05.') && <text y={tall ? 1040 : 660} fontSize="20" fill={cyan}>Simulasi · 2 pesanan/detik/server</text>}
            </>
          ) : <Run id={id} tall={tall} />}
      </g>
      <Takeaways id={id} portrait={tall} terms={capacity.terms}
        targets={recap ? { Kapasitas: [x, tall ? 343 : 268], Queue: [x, tall ? 761 : 493] } : undefined} />
    </>
  );
}
