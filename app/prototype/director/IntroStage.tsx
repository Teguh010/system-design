import { Ground, Rack } from '../Art';
import { amber, cyan, mint, white, Phone, Database, Sneaker } from './Objects';
import { Bar, Reveal } from './Motion';
import { Architecture, milestones } from './Architecture';
import { Takeaways } from './Takeaways';
import { intro } from './intro';
import type { Beat } from './episode';

const red = '#ff827e';
const buyers = ['Andi', 'Alex'];
function LastPair({ tall, result }: { tall: boolean; result: boolean }) {
  return (
    <>
      <text y={tall ? 178 : 92} fontSize="28" fill={cyan}>VISION ONE · EU 42</text>
      <g transform={tall ? 'translate(0 323) scale(1.55)' : 'translate(0 302) scale(1.85)'}><Sneaker /></g>
      <text y={tall ? 460 : 454} fontSize="40" fill={amber} fontWeight="700">Only 1 pair left</text>
      {buyers.map((buyer, i) => (
        <g key={buyer} transform={`translate(${(i ? 1 : -1) * (tall ? 159 : 408)} ${tall ? 782 : 363}) scale(${tall ? 0.94 : 1.06})`}>
          <Reveal at={result ? 0 : 2.8 + i * 0.5} rise={result ? 0 : 28}>
            <text y="-221" fontSize="30">{buyer}</text>
            <Phone display="katalog" price="$100" owner={false} focus numbered={false} highlight={false} />
            <rect x="-114" y="104" width="228" height="48" rx="11" fill="#073344" stroke={cyan} strokeWidth="2" />
            <text y="137" fontSize="26" fill={cyan}>Place Order</text>
            {result ? (
              <Reveal at={0.3} rise={0}>
                <rect x="-114" y="104" width="228" height="48" rx="11" fill={mint} />
                <text y="137" fontSize="24" fill="#052c24" fontWeight="700">✓ Success</text>
              </Reveal>
            ) : (
              <circle cy="128" r="5" fill="none" stroke={amber} strokeWidth="4" opacity="0">
                <animate attributeName="r" from="6" to="73" begin="6.5s" dur=".7s" />
                <animate attributeName="opacity" values="0;1;0" begin="6.5s" dur=".7s" />
              </circle>
            )}
          </Reveal>
        </g>
      ))}
      {result && <Reveal at={2.5}><text y={tall ? 1110 : 627} fill={red} fontSize="34">Both orders confirmed?</text></Reveal>}
    </>
  );
}

function Traffic({ tall, phase }: { tall: boolean; phase: number }) {
  const frozen = phase === 2;
  const y = tall ? 750 : 430;
  const spread = tall ? 154 : 304;
  const surge = frozen ? 0 : 1.4;
  const counts: readonly (readonly [number, string])[] = phase === 0 ? [[5, '10 shoppers'], [8, '100 shoppers']] as const
    : [[surge, '1,000,000 shoppers']] as const;
  return (
    <>
      {!frozen && <Reveal at={phase ? 0 : 3}><text y={tall ? 133 : 80} fontSize="30" fill={cyan}>Vision Store</text></Reveal>}
      {counts.map(([at, label], i) => (
        <g key={label} opacity="0">
          <set attributeName="opacity" to="1" begin={at + 's'} dur={counts[i + 1] ? '3s' : '10s'} />
          {frozen && <set attributeName="visibility" to="hidden" begin="4.95s" fill="freeze" />}
          <text y={tall ? 228 : 149} fill={amber} fontSize={tall ? 41 : 49}>{label}</text>
        </g>
      ))}
      <g>
        {!phase && <animateTransform attributeName="transform" type="translate" from={spread + ' 0'} to="0 0" dur="2s" fill="freeze" />}
        <g transform={`translate(${-spread} ${y})`}>
          {!phase && <animateTransform attributeName="transform" type="scale" additive="sum" from="1.6" to="1" dur="2s" fill="freeze" />}
          <Ground radius={115} active />
          <g className={phase ? 'dr-surge' : ''} color={cyan}>
            {phase > 0 && <set attributeName="color" to={red} begin={frozen ? '0s' : '4s'} fill="freeze" />}
            <Rack busy={!frozen} />
          </g>
          <text y="109" fontSize="26">Server</text>
        </g>
        <Reveal at={phase ? 0 : 1.6} rise={0}>
          <path d={`M${114 - spread} ${y - 47}H${spread - 109}`} stroke={cyan} strokeWidth="3" strokeDasharray="7 6" />
          <g transform={`translate(${spread} ${y})`}>
            <Ground radius={110} active={phase > 0} />
            <Database open={false} price="" />
            <text y="109" fontSize="26">Database</text>
          </g>
        </Reveal>
      </g>
      <g transform={`translate(0 ${tall ? 352 : 211})`}>
        {frozen && !tall && <set attributeName="visibility" to="hidden" begin="4.95s" fill="freeze" />}
        {Array.from({ length: phase ? 60 : 20 }, (_, i) => (
          <g key={i} transform={`translate(${(i % 20 - 9.5) * 28} ${Math.floor(i / 20) * 26})`}>
            <Reveal at={frozen ? 0 : phase ? surge + i * 0.025 : i < 10 ? 5 + i * 0.05 : 8 + (i - 10) * 0.05} rise={0}>
              <circle r="5" fill={i < 20 ? cyan : amber} />
              <path d="M-9 15a9 7 0 0 1 18 0Z" fill={i < 20 ? cyan : amber} />
            </Reveal>
          </g>
        ))}
      </g>
      {phase > 0 && (
        <g transform={`translate(-215 ${tall ? 955 : 558})`}>
          <text x="215" y="5" fontSize="23" fill={cyan}>Queue · simulation</text>
          <rect y="22" width="430" height="30" fill={frozen ? red : '#112e39'} rx="6" />
          {!frozen && <Bar at={2} duration={2} width={430} fill={red} />}
          <Reveal at={frozen ? 0 : 7}>
            <text x="215" y="100" fontSize="27" fill={amber}>{frozen ? 'What went wrong?' : 'Andi is still waiting…'}</text>
          </Reveal>
        </g>
      )}
    </>
  );
}

function Stock({ tall, fixed }: { tall: boolean; fixed: boolean }) {
  return (
    <>
      <text y={tall ? 205 : 130} fontSize={tall ? 34 : 43}>{fixed ? 'Check and subtract in one step' : 'Both servers read the stock'}</text>
      <g transform={`translate(0 ${tall ? 412 : 307}) scale(.8)`}><Database open={false} price="" /></g>
      <text y={tall ? 527 : 409} fontSize="34" fill={amber}>
        {fixed && <set attributeName="visibility" to="hidden" begin="3.5s" fill="freeze" />}
        Stock left · 1
      </text>
      {fixed && <text y={tall ? 527 : 409} fontSize="34" opacity="0" fill={mint}>
        <set attributeName="opacity" to="1" begin="3.5s" fill="freeze" />Stock left · 0
      </text>}
      {buyers.map((name, i) => {
        const at = fixed ? (i ? 5.5 : 3.5) : (i ? 4 : 2);
        const ink = !fixed ? amber : i ? red : mint;
        const x = (i ? 1 : -1) * (tall ? 155 : 360);
        const y = tall ? 740 : 354;
        return (
          <g key={name}>
            <path d={`M0 ${tall ? 560 : 282}L${x} ${y - 55}`} fill="none" stroke={cyan} strokeDasharray="6 6" strokeWidth="2" />
            <g transform={`translate(${x} ${y})`}>
              <rect x="-135" y="-58" width="270" height="127" rx="16" fill="#062632" stroke={cyan} />
              <text y="-9" fontSize="29">{name}</text>
              <Reveal at={at}><text y="41" fontSize="28" fill={ink}>{fixed ? (i ? 'Sold Out' : '✓ Success') : 'Stock · 1'}</text></Reveal>
            </g>
          </g>
        );
      })}
      <Reveal at={fixed ? 6 : 5.5}><text y={tall ? 976 : 593} fontSize="33" fill={fixed ? mint : red}>
        {fixed ? '1 pair · 1 confirmation' : '1 pair · 2 confirmations'}
      </text></Reveal>
    </>
  );
}

export function IntroStage({ beat, portrait, short }: { beat: Beat; portrait: boolean; short: boolean }) {
  const id = beat.shot;
  const x = portrait ? 340 : 640;
  const level = id === '03.2' ? 0 : Number(id.split('.')[1]);
  const closing = id === '06.2';
  const map = id === '03.2' || beat.shot.startsWith('04.');
  return (
    <>
      <g transform={`translate(${x} 0)`}>
        {id.startsWith('01.') && <LastPair tall={portrait} result={id === '01.2'} />}
        {(id.startsWith('02.') || id === '03.1') && <Traffic tall={portrait} phase={id === '03.1' ? 2 : level - 1} />}
        {id.startsWith('05.') && <Stock tall={portrait} fixed={id === '05.2'} />}
      </g>
      {(map || id === '06.1') && (
        <g>
          {!map && <animate attributeName="opacity" from="1" to="0" begin="5s" dur="1s" fill="freeze" />}
          <text x={x} y={portrait ? 125 : 99} fill={cyan} fontSize={portrait ? 31 : 38}>
            {map ? milestones[level] : 'Vision Store · System Design'}
          </text>
          <Architecture level={map ? level : 5} portrait={portrait} overview={!map} />
          {!map && <Reveal at={2}><text x={x} y={portrait ? 1188 : 680} fontSize={portrait ? 25 : 30} fill={mint}>Investigate → Fix → Retry</text></Reveal>}
        </g>
      )}
      {id.startsWith('06.') && (
        <Reveal at={closing ? 0 : 5.6} rise={closing ? 0 : 24}>
          <g transform={`translate(${x} ${portrait ? 580 : 333}) scale(${portrait ? 1.65 : 1.08})`}>
            <Phone display="button" price="" numbered={false} highlight={false} focus owner={false} />
            {closing && <rect x="-120" y="98" width="240" height="60" rx="14" fill="none" stroke={amber} strokeWidth="4" opacity="0">
              <animate attributeName="opacity" values="0;1;1;0" begin="1.2s" dur="2s" />
            </rect>}
          </g>
          {closing && <Reveal at={3}>
            <text x={x} y={portrait ? 1050 : 646} fontSize={portrait ? 27 : 36} fill={white}>EP. 01 · What happens after a click?</text>
          </Reveal>}
        </Reveal>
      )}
      {!short && <Takeaways id={id} portrait={portrait} terms={intro.terms} />}
    </>
  );
}
