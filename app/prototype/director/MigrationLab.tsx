import { Reveal } from './Motion';
import { amber, cyan, mint } from './Objects';
import { Flight, Heading, Ink, Until, edge, red, type Shot } from './ProductArt';
import { Board, BrowserPhone, Caption, Card, Host } from './NetworkArt';
import { domain, migration as m, migrationTiming, newIP, oldIP } from './internet';

function Span({ from, to, at, color, duration }: {
  from: number; to: number; at: number; color: string; duration: number;
}) {
  return <path d={`M${from} 0H${to}`} pathLength="1" strokeDasharray="1 1"
    strokeDashoffset="1" stroke={color} strokeWidth="16" strokeLinecap="round">
    <animate attributeName="stroke-dashoffset" from="1" to="0" begin={at+'s'} dur={duration+'s'} fill="freeze" />
  </path>;
}

// The DNS record and the entry saved by a resolver have independent lifetimes.
function Clock({ id, portrait, short }: Shot) {
  const save = id === '04.1';
  const move = id === '04.2';
  const quiz = id === '04.3';
  const result = id === '04.4';
  const t = migrationTiming(short);
  const r = portrait ? 254 : 456;
  const x = -r + 2*r*m.elapsedFraction;
  const change = move ? 3 : short && quiz ? 6 : 0;
  const off = move ? 9.4 : change;
  const width = portrait ? 298 : 438;
  const space = portrait ? 159 : 263;
  return <>
    <Heading portrait={portrait} label="VISION STORE   /   DNS"
      title={save ? 'An answer saved at 10:00' : move ? 'Moving to the new server' :
        quiz ? 'When does the answer expire?' : 'The remaining time'}/>
    <g transform={portrait ? 'translate(360 415)' : 'translate(640 243)'}>
      <path d={`M${-r} 0H${r}`} stroke={edge} strokeWidth="16" strokeLinecap="round"/>
      {save ? <Span from={-r} to={r} at={9} duration={1.3} color={amber}/> : <>
        <Span from={-r} to={x} at={move ? .1 : change} duration={move ? 2 : .5} color={cyan}/>
        {result && <Span from={x} to={r} at={t.left} duration={1.6} color={amber}/>}
      </>}
      <g transform={`translate(${-r} 0)`}>
        <Reveal at={save ? 2.7 : 0} rise={0}>
          <circle r="13" fill={cyan}/>
          <text y="-43" fontWeight="700" fontSize="32">{m.saved}</text>
          <text y="60" fontSize="23" fill={cyan}>Saved</text>
        </Reveal>
      </g>
      {!save && <g transform={`translate(${x} 0)`}>
        <Reveal at={move ? 1.9 : change} rise={0}>
          <path d="M0 -24V24" stroke={red} strokeWidth="6"/>
          <text y="-43" fontWeight="700" fontSize="32">{m.switchAt}</text>
          <text y="60" fontSize="23" fill={red}>Switch</text>
        </Reveal>
      </g>}
      {(quiz || result) && <g transform={`translate(${r} 0)`}>
        <Reveal at={result ? .3 : short ? 9.5 : 5.5}>
          <circle r="12" fill={amber}/>
          <text y="-43" fontWeight="750" fontSize="36" fill={amber}>{quiz ? '?' : m.expiry}</text>
          <text y="60" fontSize="23" fill={amber}>Expires</text>
        </Reveal>
      </g>}
      {result && <Reveal at={t.left}>
        <text x={(r+x)/2} y={portrait ? -104 : -55} fontSize="30" fontWeight="700" fill={amber}>{m.remaining} min</text>
      </Reveal>}
    </g>
    <g transform={portrait ? 'translate(360 681)' : 'translate(640 439)'}>
      <g transform={`translate(${-space} 0)`}>
        <Card w={width} h={195} stroke={amber}/>
        <text y="-49" fontSize="26" fill={amber}>Andi’s resolver</text>
        <Reveal at={save ? 6 : 0} rise={0}>
          <text y="9" fontSize={portrait ? 32 : 38} fontWeight="700">{oldIP}</text>
        </Reveal>
        <Reveal at={save ? 9 : short && quiz ? 4.3 : 0} rise={0}>
          <text y="64" fontSize="27" fill={amber}>TTL {m.ttl}</text>
        </Reveal>
        {quiz && <Ink at={short ? 4.3 : 3.8} d="M-69 75H69"/>}
        {result && <Ink at={t.oldAnswer} d="M-121 25h242"/>}
      </g>
      <g transform={`translate(${space} 0)`}>
        <Card w={width} h={195} stroke={cyan}/>
        <text y="-49" fontSize="26" fill={cyan}>DNS record</text>
        {(save || change > 0) && <Until at={save ? undefined : change}>
          <text y="9" fontSize={portrait ? 32 : 38}>{oldIP}</text>
          <text y="64" fontSize="25" fill={mint}>Old server on</text>
        </Until>}
        {!save && <Reveal at={change} rise={0}>
          <text y="9" fontSize={portrait ? 32 : 38} fill={mint} fontWeight="700">{newIP}</text>
          {move && <Ink at={6.5} d="M64 22h53" color={mint}/>}
          <Reveal at={off} rise={0}><text y="64" fontSize="25" fill={red}>Old server off</text></Reveal>
        </Reveal>}
      </g>
    </g>
    {result && <Caption portrait={portrait} color={amber} at={t.left}>{m.expiry+' − '+m.switchAt+' = '+m.remaining+' min'}</Caption>}
    {quiz && <Caption portrait={portrait} color={amber} at={short ? 9.5 : 5.5}>{m.saved+' + '+m.ttl+' = ?'}</Caption>}
    {move && <Caption portrait={portrait} at={3} color={cyan}>{domain+' → '+newIP}</Caption>}
  </>;
}

function Routes({ id, portrait, short }: Shot) {
  const compare = id === '04.5';
  const fail = id === '04.6';
  const recap = id === '04.7';
  const t = migrationTiming(short);
  if (recap && portrait) return <>
    <Heading portrait label={domain} title="One name, two destinations"/>
    {['Andi', 'Alex'].map((name, i) => {
      const at = i ? t.alex : t.andi;
      const color = i ? mint : amber;
      return <g key={name} transform={`translate(351 ${393+i*321})`}>
        <Card w={586} h={264} stroke={color}/>
        <text y="-77" fontSize="31" fill={color}>{name}’s resolver</text>
        <text y="-22" fontSize="28">{i ? 'Fresh lookup' : 'Saved at '+m.saved}</text>
        <Reveal at={at}>
          <text y="37" fontSize="44" fontWeight="700">{i ? newIP : oldIP}</text>
          <text y="99" fontSize="28" fill={i ? mint : red}>{i ? 'New server · Online' : 'Old server · Offline'}</text>
        </Reveal>
      </g>;
    })}
    <Caption portrait at={t.until} color={amber}>{'Andi’s TTL expires at '+m.expiry}</Caption>
  </>;
  return <>
    <Heading portrait={portrait} label={domain+'   /   '+m.switchAt}
      title={compare ? 'Alex asks a different resolver' : fail ? 'Where did Andi connect?' : 'One name, two destinations'}/>
    <g transform={portrait ? 'translate(360 571)' : 'translate(640 350)'}>
      {[true,false].map(andi => {
        const name = andi ? 'Andi' : 'Alex';
        const color = andi ? amber : mint;
        const ip = andi ? oldIP : newIP;
        const at = andi ? (fail ? 6 : 0) : compare ? 10 : 0;
        const y = (andi ? -1 : 1)*(portrait ? 165 : 112);
        const scale = portrait ? .57 : .9;
        return <g key={name} transform={`translate(0 ${y}) scale(${scale})`}>
          <g transform="translate(-493 0) scale(.46)">
            <BrowserPhone name={name} ready={andi ? undefined : at}
              failed={andi && !compare ? at : undefined} />
          </g>
          <g transform="translate(482 -2) scale(.7)">
            <Host name={andi ? 'Old · OFF' : 'New · ON'} ip={ip} offline={andi} />
          </g>
          <path d="M-411 58H398" stroke={edge} strokeWidth="4" strokeDasharray="8 9"/>
          <g transform="translate(0 -48)">
            <Card w={665} h={111} stroke={color}/>
            <text x="-295" textAnchor="start" y="-10" fill={color} fontSize="25">{name}’s resolver</text>
            <text x="-295" textAnchor="start" y="30" fontSize="24">{andi ? 'Saved at '+m.saved : 'Fresh lookup'}</text>
            {compare && !andi && <Until at={6.5}>
              <Reveal at={2.1}><text x="158" y="12" fontSize="28">No entry</text></Reveal>
              <Ink at={4.8} d="M68 25H237" color={cyan}/>
            </Until>}
            <Reveal at={compare && !andi ? 6.5 : 0} rise={0}>
              <text x="158" y="10" fill={color} fontWeight="700" fontSize="34">{ip}</text>
            </Reveal>
            {recap && <Ink at={andi ? t.andi : t.alex} d="M40 25H276" color={color}/>}
          </g>
          {compare && !andi && <>
            <Flight at={4.8} path="M-416 -45H-342" duration={1.7}/>
            <Flight at={6.5} path="M-342 -45H-416" duration={1.9} reply/>
            <Flight at={8.4} path="M-411 58H398" duration={1.6}/>
          </>}
          {fail && andi && <Flight at={3.2} path="M-411 58H371" duration={2.8}/>}
          {(!andi || !compare) && <Reveal at={at} rise={0}>
            <path d={andi ? 'M352 36L396 80M352 80L396 36' : 'M366 42L393 58L366 74'}
              stroke={andi ? red : mint} strokeWidth="7" fill="none"/>
            <rect x="-133" y="30" width="266" height="55" rx="15" fill="#06131b" />
            <text y="68" fill={andi ? red : mint} fontSize="29">{andi ? 'TCP failed' : 'GET / · 200'}</text>
          </Reveal>}
        </g>;
      })}
    </g>
    {fail && <>
      <Until at={11}><Caption portrait={portrait} at={7.7} color={red}>Andi · GET / never sent</Caption></Until>
      <Caption portrait={portrait} at={11} color={cyan}>New server log · Alex only</Caption>
    </>}
    {recap && <Caption portrait={portrait} at={t.until} color={amber}>{'Andi’s TTL expires at '+m.expiry}</Caption>}
  </>;
}

function LowerTTL({ portrait, id }: Shot) {
  const quiz = id === '06.1';
  return <>
    <Heading portrait={portrait} label="MIGRATION PLAN" title={quiz ? 'When should we lower the TTL?' : 'Allow one full old TTL'}/>
    <Board portrait={portrait}>
      {[-349,349].map((x,i) => <g key={x} transform={`translate(${x} -95)`}>
        <Card w={405} h={165} stroke={i ? mint : amber}/>
        <text y="-23" fontSize="26" fill={i ? mint : amber}>{i ? 'Server switch' : 'Lower TTL by'}</text>
        <Reveal at={i ? 0 : quiz ? 9.2 : .7} rise={0}>
          <text y="44" fontWeight="700" fontSize="47">{i ? m.switchAt : quiz ? '?' : m.lowerBy}</text>
        </Reveal>
      </g>)}
      <path d="M-125 -95H125L109 -105M125 -95L109 -85" stroke={cyan} strokeWidth="4" fill="none"/>
      <g transform="translate(0 104)">
        {quiz ? <>
          <Reveal at={3.7}><text x="156" fontSize="40" fill={mint}>TTL {m.reduced}</text></Reveal>
          <Reveal at={7.7}><text x="-151" fontSize="40" fill={amber}>TTL {m.ttl}</text>
            <text fontSize="38">→</text></Reveal>
        </> : <>
          <text y="-40" fontSize="28" fill={amber}>Previously saved answer · up to {m.ttl}</text>
          <path d="M-349 0H349" stroke={edge} strokeWidth="16" strokeLinecap="round"/>
          <Span at={3.5} from={-349} to={349} color={amber} duration={4.5}/>
          <Reveal at={8}><text y="69" fontSize="27">Old TTL expires</text></Reveal>
        </>}
      </g>
    </Board>
    {!quiz && <>
      <Until at={14}><Caption portrait={portrait} at={11} color={cyan}>Resolver asks again</Caption></Until>
      <Caption portrait={portrait} at={14}>{'Next lookup · TTL '+m.reduced}</Caption>
    </>}
  </>;
}

export function MigrationLab(shot: Shot) {
  if (shot.id.startsWith('06.')) return <LowerTTL {...shot}/>;
  if (['04.5','04.6','04.7'].includes(shot.id)) return <Routes {...shot}/>;
  return <Clock {...shot}/>;
}
