import { Ground, Rack } from '../Art';
import { Splitter } from './Architecture';
import {
  balancer, comparison, packetsFor, people, response, servers, snapshot,
  times as t, travel, type Packet, type Server,
} from './balancer';
import { bubbleDuration, type Beat } from './episode';
import { Bar, Reveal } from './Motion';
import { amber, cyan, mint, Phone, Sneaker, white } from './Objects';
import { Takeaways } from './Takeaways';

const red = '#ff897b';
const decimal = (n: number) => String(n).replace('.', ',');
type Shot = { id: string; tall: boolean; short: boolean };

function ServerRack({ down = false, idle = false }: { down?: boolean; idle?: boolean }) {
  return (
    <g>
      <g transform="scale(.72)" opacity={down ? 0.23 : 1}>
        <Ground radius={116} active={!down && !idle} />
        <Rack busy={!down && !idle} />
      </g>
      {down && <path d="M-28 -70L28 -14M-28 -14L28 -70" stroke={red} strokeWidth="9" strokeLinecap="round" />}
    </g>
  );
}

function Heading({ tall, title, at = 0, ink = white }: { tall: boolean; title: string; at?: number; ink?: string }) {
  return (
    <Reveal at={at}>
      <text y={tall ? 203 : 150} fontWeight="650" fontSize={tall ? Math.min(36, 990 / title.length) : 40} fill={ink}>
        {title}
      </text>
    </Reveal>
  );
}

// Numbered packets follow the selected rail. Keep the number visible after arrival
// so that the viewer can still identify the people waiting on a paused frame.
function Flight({ path, start, label, ink = cyan }: { path: string; start: number; label: string; ink?: string }) {
  return (
    <g>
      <path d={path} fill="none" stroke={ink} strokeWidth="5" opacity="0">
        <animate attributeName="opacity" values="0;.95;.5;0" begin={start + 's'} dur={travel + 0.3 + 's'} />
      </path>
      <g opacity="0">
        <set attributeName="opacity" to="1" begin={start + 's'} dur={travel + 's'} />
        <animateMotion path={path} begin={start + 's'} dur={travel + 's'} />
        <circle r="26" fill={ink} opacity=".2" />
        <path d="M0 -23 22 -11V11L0 23 -22 11V-11Z" stroke={white} strokeWidth="2" fill={ink} />
        <text y="9" fontSize="26" fill="#061820" fontWeight="750">{label}</text>
      </g>
      <circle r="20" stroke={ink} fill="none" strokeWidth="3" opacity="0">
        <animateMotion path={path} begin={start + 's'} dur={travel + 's'} fill="freeze" />
        <animate attributeName="r" from="17" to="50" begin={start + travel + 's'} dur=".42s" />
        <animate attributeName="opacity" from="1" to="0" begin={start + travel + 's'} dur=".42s" />
      </circle>
    </g>
  );
}

// Show the simulated time at each arrival and completion, even when a replay
// starts in the middle of the run or uses a different narration speed.
function SimulationClock({ packets, tall }: { packets: Packet[]; tall: boolean }) {
  const ticks = new Map<number, number>();
  for (const packet of packets) {
    ticks.set(Math.max(0, packet.hit), packet.arrival);
    if (packet.done !== undefined) ticks.set(Math.max(0, packet.done), packet.end);
  }
  const events = Array.from(ticks).sort(([a], [b]) => a - b);
  return (
    <g transform={`translate(0 ${tall ? 541 : 436})`}>
      <text y="-22" fill={cyan} fontSize="21" letterSpacing="2">SIMULASI</text>
      {events.map(([at, time], i) => (
        <text key={at} y="24" fill={time === snapshot ? mint : white} fontSize="32" opacity={at > 0 ? 0 : 1}>
          {at > 0 && <set attributeName="opacity" to="1" begin={at + 's'} fill="freeze" />}
          {i + 1 < events.length && <set attributeName="opacity" to="0" begin={events[i + 1]![0] + 's'} fill="freeze" />}
          {decimal(time)} detik
        </text>
      ))}
    </g>
  );
}

function Ledger({ packets, id, tall, server }: { packets: Packet[]; id: string; tall: boolean; server: Server }) {
  const working = id >= '03.3';
  const counting = id === '04.2' || id === '04.3';
  const spacing = tall ? 46 : 62;
  const changes = packets.flatMap(({ hit, done }) => done === undefined ? [hit] : [hit, done]);
  const steps = [0, ...changes.filter((at) => at > 0).sort((a, b) => a - b)];
  return (
    <>
      {steps.map((at, index) => {
        const total = packets.filter((p) => p.hit <= at && (p.done === undefined || p.done > at)).length;
        const ink = !working ? cyan : total ? amber : mint;
        return (
          <text key={at} y="95" fontSize={tall ? 26 : 32} fill={ink} opacity={index ? 0 : 1}>
            {index > 0 && <set attributeName="opacity" to="1" begin={at + 's'} fill="freeze" />}
            {steps[index + 1] !== undefined && <set attributeName="opacity" to="0" begin={steps[index + 1] + 's'} fill="freeze" />}
            {server} · {total} {counting ? 'aktif' : working ? 'nunggu' : 'masuk'}
          </text>
        );
      })}
      {packets.map(({ number, hit, done }, i) => {
        const x = (i - (packets.length - 1) / 2) * spacing;
        const ink = working || (number === people && id.startsWith('01.')) ? amber : cyan;
        return (
          <g key={number} transform={`translate(${x} 147)`}>
            <Reveal at={Math.max(0, hit)} rise={hit < 0 ? 0 : 9}>
              <rect x="-20" y="-21" width="40" height="42" rx="9" fill="#092630" stroke={ink} strokeWidth="2" />
              <text y="9" fontSize="26" fill={ink}>{number}</text>
              {done !== undefined && (
                <Reveal at={Math.max(0, done)} rise={0}>
                  <rect x="-21" y="-22" width="42" height="44" rx="9" fill="#09342f" stroke={mint} strokeWidth="2" />
                  <text y="7" fontSize="23" fill={mint}>{number}</text>
                  <path d="M8 -18l6 6 11 -14" stroke="#06231b" strokeWidth="9" fill="none" />
                  <path d="M8 -18l6 6 11 -14" stroke={mint} strokeWidth="4" fill="none" />
                </Reveal>
              )}
            </Reveal>
          </g>
        );
      })}
    </>
  );
}

function Caption({ id, tall, short }: Shot) {
  const term = balancer.terms.find((item) => item.shot === id);
  const titles: Record<string, string> = {
    '01.1': 'Dua server, kok masih lemot?',
    '01.2': 'Semua request masuk ke A',
    '02.1': 'Satu pintu masuk',
    '02.2': 'Bagi gantian',
    '02.3': 'Tiga request per server',
    '03.3': short ? 'Baginya gantian' : 'Round Robin',
    '03.4': 'Siapa yang masih nunggu?',
    '04.2': 'Bandingkan koneksi aktif',
    '04.3': 'Nomor 3 ke mana?',
    '04.4': short ? 'Pilih yang lebih sepi' : 'Least Connections',
    '05.1': 'Server A mati',
    '05.2': 'Masih bisa jawab?',
    '05.3': 'Pakai jalur B dulu',
    '07.1': 'Keranjang Budi',
    '07.2': 'Episode 04 · Keranjang Budi',
  };
  return (
    <g>
      {term && <set attributeName="opacity" to="0" begin={term.at + 's'} dur={bubbleDuration + 's'} />}
      <Heading tall={tall} title={titles[id]!} at={id === '04.3' ? t.prediction : 0} />
    </g>
  );
}

function ForkNote({ id, tall, short }: Shot) {
  const notes: Record<string, [number, string]> = {
    '01.1': [5.7, 'Budi · nomor 6'],
    '01.2': [5.1, 'Gimana biar B ikut kebagian?'],
    '02.1': [t.select + travel, 'Budi → server A'],
    '03.3': [0.2, '✓ Katalog udah muncul'],
    '03.4': short ? [4.5, 'Ganti aturannya?'] : [6.4, '3 request per server'],
    '04.2': [8.6, 'Kalau seri, pilih A'],
    '04.3': [t.prediction, 'A atau B?'],
    '04.4': [0.2, '✓ Katalog udah muncul'],
    '05.1': [5.7, 'Kirim ke A?'],
    '05.3': [t.katalog, 'Katalog Budi muncul'],
    '07.1': [8.4, 'Kok kosong?'],
    '07.2': [0, 'Kok kosong?'],
  };
  const note = notes[id];
  if (!note) return null;
  return (
    <Reveal at={note[0]}>
      <text y={tall ? 1032 : 666} fontSize={tall ? 31 : 29} fill={id === '01.1' ? amber : mint}>{note[1]}</text>
    </Reveal>
  );
}

function Failure({ id, server }: { id: string; server: Server }) {
  const failed = server === 'A';
  return (
    <>
      <text y="96" fontSize="28" fill={failed ? red : mint}>{failed ? 'A · Mati' : 'B · Siap'}</text>
      {id === '05.1' && <Reveal at={1.9}><text y="150" fontSize="29">0 aktif</text></Reveal>}
      {id === '05.2' && failed && t.checks.map((at, i) => (
        <g key={at} transform={`translate(${(i - 1) * 58} 145)`}>
          <Reveal at={at + travel}>
            <circle r="22" fill="#371d22" stroke={red} strokeWidth="2" />
            <path d="M-9 -9 9 9M9 -9 -9 9" stroke={red} strokeWidth="4" />
          </Reveal>
        </g>
      ))}
      {id === '05.3' && (
        <Reveal at={failed ? 0 : t.redirect + travel}>
          <text y="148" fontSize="26" fill={failed ? red : mint}>{failed ? 'Jalur ditutup' : 'Request Budi'}</text>
        </Reveal>
      )}
    </>
  );
}

function Basket({ id, server }: { id: string; server: Server }) {
  const full = server === 'A';
  return (
    <>
      <text y="95" fontSize="28" fill={cyan}>Server {server}</text>
      <Reveal at={id === '07.2' ? 0 : (full ? t.cartA : t.cartB) + travel}>
        <g transform="translate(-75 146)" fill="none" stroke={full ? mint : amber} strokeWidth="3" strokeLinejoin="round">
          <path d="M-29 -17H-21L-14 11H16L23 -9H-18M-10 19h1M13 19h1" strokeLinecap="round" />
          {full && <g transform="translate(0 -19) scale(.31)"><Sneaker /></g>}
        </g>
        <text x="40" y="156" fontSize="27" fill={full ? mint : amber}>{full ? '1 pasang' : 'Kosong'}</text>
      </Reveal>
    </>
  );
}

function Fork({ id, tall, short }: Shot) {
  const direct = id.startsWith('01.');
  const intro = id === '02.1';
  const failed = id.startsWith('05.');
  const cart = id.startsWith('07.');
  const packets = packetsFor(id, short);
  const spread = tall ? 158 : 327;
  const base = tall ? 757 : 451;
  const gate = tall ? 408 : 274;
  const originX = tall ? -221 : -500;
  const originY = tall ? 307 : 177;
  const focus = id === '01.2' ? 3.4 : id === '03.4' ? (short ? 0.1 : 2.7) : id === '04.2' ? 2.1 : undefined;

  return (
    <>
      <Caption id={id} tall={tall} short={short} />
      {intro && (
        <g>
          <g transform={`translate(${originX} ${originY}) scale(.39)`}>
            <Reveal at={0}><Phone display="button" price="" focus numbered={false} owner={false} highlight={false} /></Reveal>
          </g>
          <path d={`M${originX + 60} ${originY}L-34 ${gate - 18}`} stroke={cyan} strokeDasharray="7 6" strokeWidth="3" opacity=".38" />
          <circle r="11" fill={cyan} opacity="0">
            <set attributeName="opacity" to="1" begin="6.2s" dur="1.8s" />
            <animateTransform attributeName="transform" type="translate" from={`${originX + 60} ${originY}`} to={`0 ${gate}`} begin="6.2s" dur="1.8s" />
          </circle>
        </g>
      )}
      <g transform={`translate(0 ${gate})`}>
        {direct ? (
          <g>
            <rect x="-66" y="-31" width="132" height="62" rx="17" fill="#06242e" stroke={cyan} strokeWidth="2" />
            <text y="9" fill={cyan} fontSize="26">Katalog</text>
          </g>
        ) : (
          <Reveal at={intro ? t.gate : 0} rise={intro ? 16 : 0}>
            <Splitter />
            {id === '04.3' && <Reveal at={t.prediction}><circle r="26" fill={amber} /><text y="11" fontSize="32" fill="#051924">3</text></Reveal>}
          </Reveal>
        )}
      </g>
      {servers.map((server) => {
        const a = server === 'A';
        const side = a ? -1 : 1;
        const x = side * spread;
        const path = `M${side * (direct ? 66 : 52)} ${gate} Q${x} ${gate} ${x} ${base - 133}`;
        const lane = packets?.filter((p) => p.server === server);
        const down = failed && a;
        const blocked = id === '05.3' && a;
        const highlight = id === '03.4' ? a : !a;
        return (
          <g key={server}>
            {(!direct || a) && (
              <Reveal at={intro ? t.gate : 0} rise={0}>
                <path d={path} stroke={blocked ? red : cyan} strokeWidth="3" fill="none" opacity={blocked ? 0.18 : 0.48} strokeDasharray="9 7" />
                <path d={`M${x - 10} ${base - 141}l10 11 10 -11`} stroke={blocked ? red : cyan} strokeWidth="3" fill="none" />
              </Reveal>
            )}
            {lane?.map(({ start, number }) => start >= 0 &&
              <Flight key={number} path={path} start={start} label={String(number)} ink={direct && number === people ? amber : cyan} />)}
            {intro && a && <Flight path={path} start={t.select} label="1" />}
            {id === '05.2' && a && t.checks.map((at) => <Flight key={at} path={path} start={at} label="?" ink={amber} />)}
            {id === '05.3' && !a && <Flight path={path} start={t.redirect} label="1" />}
            {id === '07.1' && <Flight path={path} start={a ? t.cartA : t.cartB} label={a ? '+' : '?'} />}
            <g transform={`translate(${x} ${base})`}>
              <ServerRack down={down} idle={(direct || intro) && !a} />
              {focus !== undefined && highlight && (
                <Reveal at={focus} rise={0}>
                  <rect x={tall ? -144 : -207} y="55" width={tall ? 288 : 414} height={id === '03.4' ? 128 : 59}
                    rx="16" stroke={a ? amber : mint} strokeWidth="2" fill="none" />
                </Reveal>
              )}
              {lane && <Ledger packets={lane} id={id} tall={tall} server={server} />}
              {intro && <text y="95" fontSize="30" fill={cyan}>Server {server}</text>}
              {failed && <Failure id={id} server={server} />}
              {cart && <Basket id={id} server={server} />}
            </g>
          </g>
        );
      })}
      {packets && id >= '03.3' && <SimulationClock packets={packets} tall={tall} />}
      <ForkNote id={id} tall={tall} short={short} />
    </>
  );
}

function Speeds({ tall, short, id }: Shot) {
  const asking = id === '03.2';
  const width = tall ? 265 : 400;
  const spread = tall ? 158 : 292;
  return (
    <>
      <Heading tall={tall} title={asking ? '1 orang tiap detik' : 'Contoh waktu buka katalog'} />
      {servers.map((server, i) => {
        const at = asking ? 0 : short ? (i ? 5 : 2) : (i ? t.speedB : t.speedA);
        const ink = i ? mint : amber;
        return (
          <g key={server} transform={`translate(${i ? spread : -spread} ${tall ? 530 : 348})`}>
            <ServerRack />
            <text y="88" fontSize="30" fill={cyan}>Server {server}</text>
            <g transform="translate(0 96)">
              <rect x={-width / 2} y="22" width={width} height="30" rx="5" fill="#11313a" />
              <Bar x={-width / 2} width={width * response[server] / response.A} fill={ink}
                at={at} duration={asking ? 0.01 : t.growth} />
            </g>
            <Reveal at={at} rise={asking ? 0 : 12}>
              <text y="203" fontSize={tall ? 37 : 42} fill={ink}>{decimal(response[server])} detik</text>
            </Reveal>
          </g>
        );
      })}
      {asking && (
        <>
          {Array.from({ length: people }, (_, i) => (
            <g key={i} transform={`translate(${(i - (people - 1) / 2) * 74} ${tall ? 870 : 608})`}>
              <Reveal at={0.4 + i * 0.43}>
                <circle r="25" fill="#072632" stroke={i === people - 1 ? amber : cyan} strokeWidth="2" />
                <text y="10" fontSize="28">{i + 1}</text>
              </Reveal>
            </g>
          ))}
          <Reveal at={3.3}>
            <text y={tall ? 1000 : 675} fontSize="30" fill={amber}>Nomor 6 beres. Siapa yang nunggu?</text>
          </Reveal>
        </>
      )}
    </>
  );
}

function OneConnection({ tall }: { tall: boolean }) {
  const x = tall ? 208 : 386;
  const y = tall ? 599 : 405;
  const span = x - 100;
  return (
    <>
      <Heading tall={tall} title="1 orang · 1 koneksi" />
      <g transform={`translate(0 ${y})`}>
        <g transform={`translate(${-x} 0) scale(${tall ? 0.7 : 0.85})`}>
          <Phone display="waiting" price="" focus numbered={false} owner={false} highlight={false} />
          <Reveal at={t.close} rise={0}>
            <Phone display="katalog" price="Rp250.000" focus numbered={false} owner={false} highlight={false} />
          </Reveal>
        </g>
        <g transform={`translate(${x} 40)`}><ServerRack /><text y="100" fontSize="30">Server</text></g>
        <g opacity="0">
          <set attributeName="opacity" to="1" begin="2.4s" dur={t.close - 2.4 + 's'} />
          <path d={`M${-span} 0H${span}`} stroke={cyan} strokeWidth="4" strokeDasharray="10 6" />
          <circle r="12" fill={cyan} opacity="0">
            <set attributeName="opacity" to="1" begin="2.4s" dur="1s" />
            <animateTransform attributeName="transform" type="translate" from={-span + ' 0'} to={span + ' 0'} begin="2.4s" dur="1s" />
          </circle>
          <circle r="12" fill={mint} opacity="0">
            <set attributeName="opacity" to="1" begin={t.close - 1 + 's'} dur="1s" />
            <animateTransform attributeName="transform" type="translate" from={span + ' 0'} to={-span + ' 0'} begin={t.close - 1 + 's'} dur="1s" />
          </circle>
          <Reveal at={6.5}><text y="-43" fontSize="31" fill={amber}>Aktif</text></Reveal>
        </g>
        <Reveal at={t.close}>
          <text y={tall ? 319 : 245} fontSize="30" fill={mint}>Katalog muncul · koneksi ditutup</text>
        </Reveal>
      </g>
    </>
  );
}

function Comparison({ tall, short }: Shot) {
  const width = tall ? 446 : 690;
  const left = -width / 2 - 34;
  return (
    <>
      <Heading tall={tall} title="Berapa yang masih nunggu?" />
      <Reveal at={0.3}>
        <text y={tall ? 282 : 209} fontSize="27" fill={cyan}>Nomor 6 selesai · {decimal(snapshot)} detik</text>
      </Reveal>
      {comparison.map(({ waiting }, i) => {
        const at = t.bars[i]!;
        const ink = i ? mint : amber;
        const label = short ? (i ? 'Yang lebih sepi' : 'Gantian') : (i ? 'Least Connections' : 'Round Robin');
        return (
          <g key={label} transform={`translate(${left} ${tall ? 462 + i * 275 : 321 + i * 183})`}>
            <Reveal at={at} rise={0}>
              <text fontSize="33" textAnchor="start">{label}</text>
              <rect y="22" width={width} height="30" rx="5" fill="#10303a" />
              <Bar at={at} duration={t.growth} width={width * waiting / people} fill={ink} />
              <text x={width + 50} y="53" fontSize="48" fill={ink} fontWeight="700">{waiting}</text>
            </Reveal>
          </g>
        );
      })}
      <Reveal at={6.7}><text y={tall ? 969 : 651} fill={mint} fontSize="33">Tetap dua server</text></Reveal>
    </>
  );
}

function Workloads({ tall }: { tall: boolean }) {
  return (
    <>
      <Heading tall={tall} title="Sama-sama 1 koneksi" />
      {['Lihat katalog', 'Kirim video'].map((label, i) => (
        <g key={label} transform={`translate(${(i ? 1 : -1) * (tall ? 156 : 259)} ${tall ? 590 : 380})`}>
          <Reveal at={i ? 3.4 : 0}>
            <rect x="-115" y="-98" width="230" height="196" rx="28" fill="#08242d" stroke={cyan} strokeWidth="2" />
            {i ? (
              <g stroke={amber} strokeWidth="4" fill="none">
                <rect x="-70" y="-54" width="140" height="108" rx="13" />
                <path d="M-15 -24 24 0 -15 24Z" fill={amber} />
                <path d="M-57 -54V54M57 -54V54" strokeDasharray="8 7" />
              </g>
            ) : <Sneaker />}
            <text y="163" fontSize="31">{label}</text>
          </Reveal>
        </g>
      ))}
      <Reveal at={6.1}><text y={tall ? 968 : 643} fill={amber} fontSize="32">Bebannya bisa beda</text></Reveal>
    </>
  );
}

function Recap({ tall, id }: { tall: boolean; id: string }) {
  const second = id === '06.2';
  const x = tall ? 340 : 640;
  const dx = tall ? 158 : 298;
  const top = tall ? 243 : 139;
  const check = tall ? 456 : 296;
  const rules = tall ? 729 : 467;
  const targets: Record<string, [number, number]> = {
    'Load Balancer': [x, top], 'Health Check': [x, check],
    'Round Robin': [x - dx, rules], 'Least Connections': [x + dx, rules],
  };
  return (
    <>
      <g transform={`translate(${x} 0)`}>
        <Reveal at={second ? 0 : 1} rise={0}>
          <path d={`M0 ${top + 84}V${check - 33}M0 ${check + 81}V${rules - 69}H${-dx}V${rules - 33}M0 ${rules - 69}H${dx}V${rules - 33}`}
            stroke={cyan} strokeWidth="3" fill="none" opacity=".52" />
        </Reveal>
        <Reveal at={second ? 0 : 3.5} rise={second ? 0 : 9}>
          <text y={top + 68} fontSize="30">Yang milih server</text>
        </Reveal>
        <Reveal at={second ? 0 : 5.2} rise={second ? 0 : 9}>
          <text y={check + 68} fontSize="29" fill={mint}>Cek dulu siapa yang siap</text>
        </Reveal>
        {second && comparison.map(({ route }, i) => (
          <g key={i} transform={`translate(${i ? dx : -dx} ${rules})`}>
            <Reveal at={i ? 2.8 : 0}>
              <text y="67" fontSize="25">{i ? 'Pilih yang lebih sepi' : 'Gantian'}</text>
              {route.map((server, j) => (
                <g key={j} transform={`translate(${(j - 2.5) * 44} 113)`}>
                  <Reveal at={(i ? 3.1 : 0.3) + j * 0.23}>
                    <text y="9" fontSize="30" fontWeight="700" fill={server === 'A' ? amber : cyan}>{server}</text>
                  </Reveal>
                </g>
              ))}
            </Reveal>
          </g>
        ))}
        {second && (
          <Reveal at={7.3}>
            <text y={tall ? 1022 : 667} fontSize="32" fill={mint}>
              Yang nunggu · {comparison[0]!.waiting} → {comparison[1]!.waiting} orang
            </text>
          </Reveal>
        )}
      </g>
      <Takeaways id={id} terms={balancer.terms} portrait={tall} targets={targets} stagger={0.22} />
    </>
  );
}

export function BalancerStage({ beat, portrait, short }: { beat: Beat; portrait: boolean; short: boolean }) {
  const id = beat.shot;
  const shot = { id, tall: portrait, short };
  if (id.startsWith('06.')) return <Recap tall={portrait} id={id} />;
  return (
    <>
      <g transform={`translate(${portrait ? 340 : 640} 0)`}>
        {id === '03.1' || id === '03.2' ? <Speeds {...shot} /> :
          id === '04.1' ? <OneConnection tall={portrait} /> :
          id === '04.5' ? <Comparison {...shot} /> :
          id === '04.6' ? <Workloads tall={portrait} /> : <Fork {...shot} />}
      </g>
      {!short && id < '06.1' && <Takeaways id={id} portrait={portrait} terms={balancer.terms} />}
    </>
  );
}
