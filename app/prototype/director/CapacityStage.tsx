import { Ground, Rack } from '../Art';
import { amber, cyan, mint, white, Database } from './Objects';
import { Takeaways } from './Takeaways';
import { Bar, Reveal } from './Motion';
import { comparisonTiming, ticketAt, queueAt, rateBar, dbArrival, cues, arrivalRate, burst, capacity, finish, launch, orders, playback, serviceTime, target } from './capacity';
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
  const first = id === '01.2';
  const queue = id === '02.3';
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
        {queue && !tall && <set attributeName="opacity" to="0" begin="5s" dur={bubbleDuration + 's'} />}
        <Reveal at={first ? cues.budi : queue ? 2.6 : asking ? 3.5 : adding ? cues.extraServer : 0}>
          <text y={tall ? 192 : 152} fontSize={tall ? 32 : 38} fontWeight="650">
            {first ? 'Budi dapat nomor 6' : asking ? 'Kapan pesanan Budi selesai?' :
              queue ? '1 diproses, 5 menunggu' : adding ? 'Coba tambah satu server' : `${servers} server · 6 pesanan`}
          </text>
        </Reveal>
      </g>
      {Array.from({ length: servers }, (_, i) => {
        const x = servers === 1 ? 0 : i ? spread : -spread;
        return (
          <g key={i} transform={adding && !i ? `translate(${spread} 0)` : undefined}>
            {adding && !i && <animateTransform attributeName="transform" type="translate"
              from={spread + ' 0'} to="0 0" begin={cues.extraServer - 0.6 + 's'} dur=".6s" fill="freeze" />}
            <Reveal at={adding && i ? cues.extraServer : 0} rise={adding && i ? 36 : 0}>
            <path d={`M0 ${row + 51}L${x} ${base - 174}`} stroke={cyan} strokeOpacity=".45" strokeDasharray="6 6" strokeWidth="3">
              {adding && !i && <set attributeName="opacity" to="0" begin="0s" dur={cues.extraServer + 's'} />}
              {first && <set attributeName="opacity" to="0" begin="0s" dur={cues.tickets + 's'} />}
            </path>
            <Machine x={x} y={base} scale={0.9} />
            </Reveal>
          </g>
        );
      })}
      {Array.from({ length: orders }, (_, i) => {
        const x = (i - 2.5) * dx;
        const dest = servers === 1 ? 0 : i % 2 ? spread : -spread;
        const end = launch + finish(i + 1, servers) * playback;
        const ink = i === orders - 1 && !first && !queue ? amber : cyan;
        const at = first ? ticketAt(i) : queue ? queueAt(i) : 0;
        return (
          <g key={i}>
            <Reveal at={at} rise={at ? 21 : 0}>
            <g transform={`translate(${x} ${row})`} color={ink}>
              {first && i === orders - 1 && <set attributeName="color" to={amber} begin={cues.budi + 's'} fill="freeze" />}
              <rect x="-38" y="-36" width="76" height="72" rx="15" stroke="currentColor" strokeWidth="2" fill="#082633" />
              <text y="11" fontSize="34" fill="currentColor">{i + 1}</text>
              {i === orders - 1 && !queue && (
                <Reveal at={first ? cues.budi : 0}><text y="-50" fontSize="24" fill={amber}>Budi</text></Reveal>
              )}
              {id === '02.3' && !i && <set attributeName="color" to={mint} begin="0s" fill="freeze" />}
              {run && <g opacity="0">
                <set attributeName="opacity" to="1" begin={end + 's'} fill="freeze" />
                <rect x="-38" y="-36" width="76" height="72" rx="15" stroke={mint} strokeWidth="2" fill="#09372e" />
                <path d="M-15 0l10 10 20 -21" stroke={mint} strokeWidth="5" fill="none" />
              </g>}
            </g>
            </Reveal>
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
        <Reveal at={asking ? 7 : first ? cues.tickets : adding ? 6 : 0.6}>
        <text y={results} fontSize={tall ? 25 : 30} fill={amber}>
          {asking ? 'Tebak dulu…' : id === '01.2' ? '6 pesanan masuk bersamaan' : '0,5 detik per pesanan per server'}
        </text>
        </Reveal>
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
        const { start, waiting, processing, waitDuration, processDuration } = comparisonTiming(both, i);
        return (
          <g key={n} transform={`translate(${-1.5 * unit} ${(tall ? 149 : 103) + i * (tall ? 272 : 163)})`} textAnchor="start">
            <Reveal at={start}>
              <text fontSize="28">{n} server</text>
              <rect y="22" width={3 * unit} height="30" fill="#11333d" rx="6" />
            </Reveal>
            <Bar at={waiting} width={length} fill={amber} duration={waitDuration} />
            <Reveal at={waiting + 0.5}>
              <text y="91" fontSize="24" fill={amber}>Nunggu {number(wait)} dtk</text>
            </Reveal>
            <Bar at={processing} x={length} width={unit * serviceTime} fill={mint} duration={processDuration} />
            <Reveal at={processing + 0.2}>
              <text y="91" x={3 * unit} textAnchor="end" fontSize="24" fill={mint}>Proses 0,5 dtk</text>
            </Reveal>
            <Reveal at={processing + processDuration}>
              <text x={3 * unit} textAnchor="end" fontSize="28" fill={mint}>{number(total)} detik</text>
            </Reveal>
          </g>
        );
      })}
      <Reveal at={7.5}>
      <text y={tall ? 741 : 431} fill={cyan} fontSize={tall ? 24 : 30}>
        {both ? 'Waktu prosesnya tetap sama' : 'Paling lama nunggu giliran'}
      </text>
      </Reveal>
    </g>
  );
}

function Throughput({ tall }: { tall: boolean }) {
  const width = tall ? 530 : 780;
  const handled = 2 / serviceTime;
  const rows = [
    { label: 'Pesanan masuk', value: arrivalRate, at: cues.incoming, color: cyan },
    { label: 'Selesai di dua server', value: handled, at: cues.handled, color: mint },
    { label: 'Tambahan antrean', value: arrivalRate - handled, at: cues.backlog, color: amber },
  ];
  return (
    <g transform={`translate(0 ${tall ? 225 : 158})`}>
      <text fontSize="36">Setiap detik</text>
      {rows.map(({ label, value, at, color }, i) => (
        <g key={label} transform={`translate(${-width / 2} ${(i + 1) * (tall ? 213 : 125)})`}>
          <Reveal at={at}>
            <text textAnchor="start" fontSize="26">{label}</text>
            <rect y="22" width={width} height="30" fill="#11333d" rx="6" />
          </Reveal>
          <Bar at={at + rateBar.delay} width={width * value / arrivalRate} fill={color} duration={rateBar.duration} />
          <Reveal at={at + 1}>
            <text x={width} textAnchor="end" fontSize="30" fill={color}>{value}</text>
          </Reveal>
        </g>
      ))}
      <Reveal at={8.1}>
        <text y={tall ? 825 : 478} fontSize="27" fill={amber}>{arrivalRate} − {handled} = {arrivalRate - handled} pesanan lagi</text>
      </Reveal>
    </g>
  );
}

// Reveal the evidence before the conclusion. All times are relative to the current beat.
const cards: Record<string, [string, string, string, number, number, number]> = {
  '01.1': ['Promo jam 12.00', '1.000.000 orang', 'Satu server cukup nggak?', 2, 4.6, 6],
  '02.1': ['Satu slot kerja', '0,5 detik', 'untuk mencatat satu pesanan', 7, 0.6, 7.8],
  '02.2': ['Dalam satu detik', '0,5 + 0,5', '2 pesanan selesai', 0.6, 0.2, 2.8],
  '05.2': ['1.000.000 pesanan sekaligus', '1.000.000 ÷ 2', number(last) + ' detik ≈ ' + number(last / 86400) + ' hari', 3, 2.5, cues.result],
  '05.3': ['Target selesai dalam ' + target + ' detik', number(target / serviceTime) + ' dari 1.000.000', 'Satu server belum cukup', 3, 1, 4.5],
  '06.2': ['Dua server menulis ke', 'Satu database', 'Asumsi · database masih sanggup', cues.database, 0.4, 7.4],
  '07.1': ['Satu pesanan masuk', 'Ke server mana?', 'Siapa yang membagi tugas?', 4, 1.8, 6],
  '07.2': ['Episode berikutnya', 'Load balancer', 'Cara membagi permintaan', 6, 0.7, 7.6],
};

export function CapacityStage({ beat, portrait: tall, short }: { beat: Beat; portrait: boolean; short: boolean }) {
  const id = beat.shot;
  const card = cards[id];
  const x = tall ? 340 : 640;
  const two = id === '06.2' || id.startsWith('07.');
  const recap = id === '06.1';
  const y = tall ? 684 : id === '06.2' ? 436 : 389;
  return (
    <>
      <g transform={`translate(${x} 0)`}>
        {id === '05.1' ? <Throughput tall={tall} /> : recap ? (
          <>
            <text y={tall ? 198 : 158} fontSize="36">Yang bikin lama</text>
            <Reveal at={1}><text y={tall ? 430 : 342} fontSize="28" fill={cyan}>Berapa yang bisa diproses?</text></Reveal>
            <Reveal at={5.8}><text y={tall ? 850 : 567} fontSize="28" fill={amber}>Di mana pesanan menunggu?</text></Reveal>
          </>
        ) : id === '03.3' || id === '04.4' ? <Comparison tall={tall} both={id === '04.4'} /> :
          card ? (
            <>
              <g>
                {id === '02.2' && !tall && <set attributeName="opacity" to="0" begin="5s" dur={bubbleDuration + 's'} />}
                <text y={tall ? 231 : 141} fontSize={tall ? 29 : 34}>{card[0]}</text>
                {id === '02.2' ? (
                  <g transform={`translate(0 ${tall ? 347 : 220})`} fontSize="47" fill={amber}>
                    <Reveal at={card[3]}><text x="-87">0,5</text></Reveal>
                    <Reveal at={1.6}><text>+</text><text x="87">0,5</text></Reveal>
                  </g>
                ) : (
                  <Reveal at={card[3]}>
                    <text y={tall ? 347 : 220} fontWeight="700" fontSize={tall ? 43 : 51} fill={amber}>{card[1]}</text>
                  </Reveal>
                )}
              </g>
              {id === '06.2' && (
                <Reveal at={cues.database}>
                  <g transform={`translate(0 ${y - 112}) scale(.54)`}>
                    <Database open={false} price="" />
                    <ellipse rx="130" ry="83" cy="-45" opacity="0" stroke={mint} strokeWidth="5" fill="none">
                      <animate attributeName="opacity" values="0;1;0" begin={dbArrival + 's'} dur=".45s" />
                    </ellipse>
                  </g>
                </Reveal>
              )}
              {two && (
                <Reveal at={id === '06.2' ? 5.5 : card[4] + 1}>
                  <path d={`M-150 ${y - 119}L0 ${y - (id === '06.2' ? 88 : 142)}L150 ${y - 119}`}
                    stroke={cyan} strokeWidth="3" fill="none" strokeDasharray="8 6" />
                </Reveal>
              )}
              {id === '06.2' && [-150, 150].map((x) => (
                <g key={x} opacity="0">
                  <set attributeName="opacity" to="1" begin={cues.database + 0.35 + 's'} dur=".75s" />
                  <animateTransform attributeName="transform" type="translate"
                    from={x + ' ' + (y - 119)} to={'0 ' + (y - 88)}
                    begin={cues.database + 0.35 + 's'} dur=".75s" />
                  <path d="M0 -9 9 0 0 9 -9 0Z" fill={mint} stroke={white} strokeWidth="2" />
                </g>
              ))}
              {id === '07.1' && (
                <g transform={`translate(0 ${y - 142})`}>
                  <path d="M0 -17 16 -8V8L0 17 -16 8V-8ZM-16 -8 0 0 16 -8M0 0V17" stroke={amber} strokeWidth="3" fill="#302315">
                    <animate attributeName="opacity" values=".45;1;.45" dur="2s" repeatCount="4" />
                  </path>
                </g>
              )}
              <Reveal at={card[4]}><Machine x={two ? -150 : 0} y={y + 72} /></Reveal>
              {two && <Reveal at={card[4] + 0.6}><Machine x={150} y={y + 72} /></Reveal>}
              <Reveal at={card[5]}>
                <text y={tall ? 979 : 612} fontSize={tall ? 27 : 34} fill={id.startsWith('05.') ? warning : mint}>
                  {card[2]}
                </text>
              </Reveal>
              {id.startsWith('05.') && (
                <Reveal at={card[4]}>
                  <text y={tall ? 1040 : 660} fontSize="20" fill={cyan}>Simulasi · 2 pesanan/detik/server</text>
                </Reveal>
              )}
            </>
          ) : <Run id={id} tall={tall} />}
      </g>
      {!short && <Takeaways id={id} portrait={tall} terms={capacity.terms} stagger={5}
        targets={recap ? { Capacity: [x, tall ? 343 : 268], Queue: [x, tall ? 761 : 493] } : undefined} />}
    </>
  );
}
