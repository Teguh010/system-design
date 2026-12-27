import { amber, cyan, mint, white } from './Objects';
import { Bar, Reveal } from './Motion';
import { Flight, Heading, Ink, edge, red, type Shot } from './ProductArt';
import { Arrow, Board, BrowserPhone, Caption, Card, Host, ResolverIcon } from './NetworkArt';
import { domain, handshake, migration as m, oldIP } from './internet';

export function Lookup({ id, portrait }: Shot) {
  const type = id === '02.2';
  const query = id === '02.3';
  const ttl = id === '02.4';
  const recap = id === '02.5';
  return <>
    <Heading portrait={portrait} label={'VISION STORE   /   '+m.saved}
      title={type ? 'From name to address' : query ? 'Who finds the address?' : 'How long can we reuse it?'} />
    <Board portrait={portrait}>
      <g transform="translate(-454 0) scale(.78)">
        <BrowserPhone name="Andi">
          {type ? <Reveal at={4.8}><text y="48" fontSize="35" fill={cyan}>Enter ↵</text></Reveal>
            : <Reveal at={query ? 18.5 : 0} rise={0}><text y="48" fontSize="32" fill={mint}>{oldIP}</text></Reveal>}
        </BrowserPhone>
      </g>
      {type ? <>
        <g transform="translate(80 -75)">
          <Card w={650} h={114} stroke={cyan}/>
          <text y="14" fontSize="43">{[...domain].map((letter, i) =>
            <tspan key={i} opacity="0">{letter}<set attributeName="opacity" to="1" begin={1.2+i*.12+'s'} fill="freeze"/></tspan>)}</text>
          <Reveal at={6}><text y="-80" fontSize="26" fill={cyan}>Domain name</text></Reveal>
        </g>
        <g transform="translate(80 132)">
          <Reveal at={11.8}>
            <Card w={650} h={114} stroke={mint}/>
            <text y="-78" fontSize="26" fill={mint}>IP address</text>
          </Reveal>
          <text y="15" fontSize="47" fontWeight="700">{oldIP.split('.').map((part, i) =>
            <tspan key={i} opacity="0">{i ? '.' : ''}{part}<set attributeName="opacity" to="1" begin={14.2+i*1.1+'s'} fill="freeze"/></tspan>)}</text>
        </g>
      </> : <>
        <path d="M-334 0H-108M119 0H281" stroke={edge} strokeDasharray="10 8" strokeWidth="4"/>
        <Reveal at={query ? 3.2 : 0} rise={0}>
          <ResolverIcon />
          <text y="-135" fontSize="27" fill={cyan}>{query ? 'Resolver' : 'DNS resolver'}</text>
        </Reveal>
        <g transform="translate(425 0)">
          <Reveal at={query ? 13.4 : 0} rise={0}>
            <Card w={284} h={148}/>
            <text y="-18" fontSize="25" fill={cyan}>DNS record</text>
            <text y="35" fontSize="32" fill={mint}>{oldIP}</text>
          </Reveal>
        </g>
        {query ? <>
          <Flight path="M-334 0H-108" at={3.2} duration={2.2}/>
          <Reveal at={11}><text y="156" fontSize="25" fill={cyan}>ISP · Google DNS · Cloudflare</text></Reveal>
          <Flight path="M119 0H281" at={13.4} duration={1.6}/>
          <Flight path="M281 0H119" at={15} duration={1.5} reply/>
          <Flight path="M-108 0H-334" at={16.5} duration={2} reply/>
        </> : <g transform="translate(0 141)">
          <Reveal at={ttl ? 9.2 : 0} rise={0}>
            <Card w={467} h={89} stroke={amber}/>
            <text y="9" fontSize="32" fill={white}>{oldIP}<tspan fill={amber}> · TTL {m.ttl}</tspan></text>
            <Ink at={ttl ? 10.5 : .2} d="M68 21H207"/>
          </Reveal>
        </g>}
      </>}
    </Board>
    {ttl && <g transform={portrait ? 'translate(122 925)' : 'translate(404 548)'}>
      <Reveal at={14}><text x="236" y="3" fontSize="25" fill={amber}>Reusable answer · 1 hour</text></Reveal>
      <Bar at={14} width={472} fill={amber} duration={2} />
    </g>}
    {recap && <Caption portrait={portrait} at={2.6} color={amber}>Remember this hour</Caption>}
  </>;
}

function Routers() {
  return <>
    <path d="M-313 0H313" stroke={edge} strokeWidth="4" strokeDasharray="10 8"/>
    {[-146,146].map((x,i) => <g key={x} transform={`translate(${x} 0)`}>
      <Reveal at={3+i*.4}>
        <path d="M-70 -20V20A70 29 0 0 0 70 20V-20Z" fill="#0b3340" stroke={cyan} strokeWidth="3"/>
        <ellipse cy="-20" rx="70" ry="28" fill="#125268" stroke={cyan} strokeWidth="3"/>
        <path d="M-37 -33L35 -7l-16 2M37 -33L-35 -7l16 2" stroke={white} strokeWidth="4" fill="none"/>
        <text y="100" fill={cyan} fontSize="26">Router {i+1}</text>
      </Reveal>
    </g>)}
    {[0, .45, .9].map(delay => <g key={delay}>
      <Flight at={3+delay} path={`M-345 0L-303 ${(delay-.45)*137}L-303 0`} duration={3.1} />
      <Flight at={6.1+delay} path="M-303 0H316" duration={4.9} />
    </g>)}
  </>;
}

function Certificate() {
  return <Reveal at={4.7}>
    <Card w={615} h={244} stroke={cyan}/>
    <text y="-69" fontSize="26" fill={cyan}>Server certificate</text>
    <Reveal at={8}><text y="-2" fontSize="36">{domain}</text>
      <Ink at={9} d="M-214 16H214" color={mint}/>
    </Reveal>
    <Reveal at={10}><text y="78" fontSize="27" fill={mint}>✓ Valid for this domain</text></Reveal>
  </Reveal>;
}

const topics: Record<string, string> = {
  '03.1': 'Across the network', '03.2': 'Opening a connection', '03.3': 'Securing the connection',
  '03.4': 'Loading the homepage', '03.5': 'Did the request arrive?', '03.6': 'What shows up in the log?',
};

export function Connection({ id, portrait }: Shot) {
  const quiz = id === '03.5';
  const answer = id === '03.6';
  return <>
    <Heading portrait={portrait} label={'HTTPS   /   '+domain} title={topics[id]!}/>
    <Board portrait={portrait}>
      <g transform="translate(-457 0) scale(.76)">
        <BrowserPhone name="Andi" ready={id === '03.4' ? 10.3 : undefined} failed={answer ? 5.4 : undefined}>
          <text y="41" fontSize="32" fill={mint}>{oldIP}</text>
        </BrowserPhone>
      </g>
      <g transform="translate(457 0)"><Host ip={oldIP}/></g>
      {id === '03.1' && <Routers />}
      {id === '03.2' && handshake.map(({ at, reply, label, meaning }, i) =>
        <Arrow key={label} at={at} reply={reply} label={label+' · '+meaning} y={-88+i*103}/>)}
      {id === '03.3' && <>
        <Certificate/>
        <g transform="translate(0 -171)">
          <Reveal at={11.5}>
            <rect x="-24" y="-5" width="48" height="38" rx="6" fill={mint}/>
            <path d="M-15 -5V-15a15 15 0 0 1 30 0V-5" stroke={mint} fill="none" strokeWidth="6"/>
            <path d="M0 7V21" stroke="#06131b" strokeWidth="6"/>
          </Reveal>
        </g>
      </>}
      {id === '03.4' && <>
        <Arrow at={3} label="GET /" y={-45} duration={2}/>
        <Arrow at={8} label="HTML" y={92} duration={2.3} reply/>
      </>}
      {(quiz || answer) && <>
        {['TCP', 'TLS', 'GET /'].map((label,i) => <g key={label} transform={`translate(${(i-1)*204} 0)`}>
          <Card w={166} h={99} stroke={i === 0 ? cyan : edge}/>
          <text fontSize="34" y="11">{label}</text>
          {i < 2 && <text x="102" y="10" fill={cyan} fontSize="25">→</text>}
        </g>)}
        <Ink at={quiz ? 3 : .1} color={red} d="M-284 -53L-124 55M-282 53L-124 -55"/>
        {quiz ? <Reveal at={4.5}><text x="204" y="126" fontSize="53" fill={amber}>?</text></Reveal> :
          <Reveal at={1.1}><text y="123" fontSize="30" fill={red}>GET / was never sent</text></Reveal>}
      </>}
    </Board>
    {id === '03.2' && <Caption portrait={portrait} at={11}>TCP handshake · Connected</Caption>}
    {id === '03.3' && <Caption portrait={portrait} at={11.5}>TLS · Encrypted connection</Caption>}
    {id === '03.4' && <Caption portrait={portrait}>HTTPS · Encrypted connection</Caption>}
    {answer && <Caption portrait={portrait} color={amber} at={7.5}>HTTP access log · No request from Andi</Caption>}
  </>;
}
