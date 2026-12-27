import type { Beat } from './episode';
import { Takeaways } from './Takeaways';
import { PhoneFrame, Sneaker, amber, cyan, mint, white } from './Objects';
import { Reveal } from './Motion';
import { Heading, Ink, Until, edge, red, type Shot } from './ProductArt';
import { Board, BrowserPhone, Caption, Card, Host } from './NetworkArt';
import { Connection, Lookup } from './ConnectionLab';
import { MigrationLab } from './MigrationLab';
import { captures, decision, domain, internet, migration as m, newIP, oldIP } from './internet';

function Opening({ id, portrait, short }: Shot) {
  const log = id === '01.2';
  const instant = log || short;
  const dx = portrait ? 167 : 365;
  const y = portrait ? 517 : 373;
  return <>
    <Heading portrait={portrait} label={'VISION STORE   /   '+m.switchAt}
      title={log ? 'New server · Access log' : 'Same website. Different results.'}/>
    {['Andi','Alex'].map((name,i) => <g key={name}
      transform={`translate(${(portrait ? 360 : 640)+(i ? dx : -dx)} ${y}) scale(${portrait ? .93 : .88})`}>
      <BrowserPhone name={name} failed={!i ? instant ? 0 : 11.6 : undefined} ready={i ? instant ? 0 : 9 : undefined}/>
      {!log && <Ink at={short ? i ? 3 : 4.8 : i ? 9 : 11.6} d="M-105 157H105" color={i ? mint : red}/>}
    </g>)}
    <g transform={portrait ? 'translate(360 937)' : 'translate(640 361)'}>
      {log ? <>
        <Reveal at={3.1}><text y="-140" fontSize="27" fill={cyan}>{domain}</text></Reveal>
        <Reveal at={6.4}><text y="-74" fill={mint} fontSize="28">New server · Online</text></Reveal>
        <Reveal at={9.6}>
          <g transform="translate(0 44)">
            <Card w={395} h={149} />
            <text y="-22" fontSize="26" fill={mint}>Alex   GET /   200</text>
            <path d="M-157 0H157" stroke={edge} strokeWidth="2"/>
            <Reveal at={12}><text y="47" fontSize="25" fill={red}>Andi · No entry</text></Reveal>
          </g>
        </Reveal>
      </> : <>
        <text y="-77" fontSize="54" fontWeight="700">{m.switchAt}</text>
        <Reveal at={short ? 0 : 3} rise={0}><text y="3" fontSize="30" fill={mint}>New server · ON</text></Reveal>
        <Reveal at={short ? 0 : 6.8} rise={0}><text y="69" fontSize="30" fill={red}>Old server · OFF</text></Reveal>
      </>}
    </g>
  </>;
}

function Rewind({ portrait }: Shot) {
  return <>
    <Heading portrait={portrait} label="VISION STORE" title="Before the move"/>
    <Board portrait={portrait}>
      <g transform="scale(2.15)"><Sneaker/></g>
      <Reveal at={6.4}>
        {['Andi', 'Alex'].map((name, i) => <g transform={`translate(${i ? 432 : -432} 0) scale(.74)`} key={name}>
          <BrowserPhone name={name}><text y="46" fontSize="32">Shopper</text></BrowserPhone>
        </g>)}
      </Reveal>
      <g transform="translate(0 171)">
        <Reveal at={8.7}>
          <path d="M-213 0H213" stroke={edge} strokeWidth="5" />
          <circle cx="213" r="12" fill={amber}>
            <animate attributeName="cx" from="213" to="-213" begin="8.7s" dur="2s" fill="freeze"/>
          </circle>
          <text x="213" y="-26" fontSize="29">{m.switchAt}</text>
          <Reveal at={10.7}><text x="-213" y="-26" fill={amber} fontSize="29">{m.saved}</text></Reveal>
        </Reveal>
      </g>
    </Board>
    <Caption portrait={portrait} at={12}>Old server · Online</Caption>
  </>;
}

const prompts: Record<string, [number, string][]> = {
  '05.1': [[7.5, 'Find the A record'], [11, 'Read the TTL in seconds']],
  '05.2': [[3.7, 'Compare the IP address'], [5, 'Check the remaining TTL']],
  '05.3': [[4.5, 'Connected · 443'], [8, 'TLS · Certificate'], [12.4, 'GET /'], [14.6, 'HTTP status']],
  '05.4': [[9.2, 'DNS Lookup'], [10.6, 'Initial connection'], [12, 'SSL']],
};

// Operator rehearsal only. The actual terminal/DevTools capture is recorded separately.
function Tools({ portrait, id }: Shot) {
  const capture = captures[id as keyof typeof captures];
  const browser = capture.source === 'DevTools';
  const cues = prompts[id]!;
  return <>
    <Heading portrait={portrait} label="SCREEN CAPTURE   /   GITHUB.COM"
      title={browser ? 'DevTools · New Incognito window' : id === '05.3' ? 'Inspect the connection' : id === '05.1' ? 'DNS lookup' : 'Repeat the lookup'}/>
    <Board portrait={portrait}>
      <Card w={1100} h={405}/>
      <text y="-134" fontSize="26" fill={cyan}>{browser ? 'Network · Main document' : 'Terminal'}</text>
      <path d="M-478 -99H478" stroke={edge} strokeWidth="2"/>
      {browser ? <>
        <Reveal at={3.5}><text y="-42" fontSize="31">Network → github.com</text></Reveal>
        <Reveal at={7}><text y="14" fontSize="32" fill={amber}>Timing</text></Reveal>
      </> : <Reveal at={id === '05.1' ? 3 : 0} rise={0}>
        <text y="-6" fontSize="33">{capture.command}</text>
      </Reveal>}
      {cues.map(([at, label], i) => <g key={label}
        transform={`translate(${cues.length === 4 ? (i%2-.5)*455 : (i-(cues.length-1)/2)*(cues.length === 2 ? 500 : 343)} ${cues.length === 4 ? 72+Math.floor(i/2)*63 : 111})`}>
        <Reveal at={at}><text fontSize="26" fill={mint}>{label}</text></Reveal>
      </g>)}
    </Board>
  </>;
}

function Checklist({ id, portrait }: Shot) {
  const debugging = id === '05.5';
  const rows: [number,string,string][] = debugging ? [
    [6.3, '01 · DNS', 'Is the IP correct?'],
    [8.5, '02 · TCP / TLS', 'Did the connection open?'],
    [10.5, '03 · HTTP', 'Is there a request in the access log?'],
  ] : decision;
  return <>
    <Heading portrait={portrait} label={debugging ? 'DEBUGGING' : 'SYSTEM DESIGN'} title={debugging ? 'Where did the connection fail?' : 'Plan the server switch'}/>
    <g transform={portrait ? 'translate(360 614)' : 'translate(640 349)'}>
      {rows.map(([at,label,value],i) => {
        const color = !debugging && i === 2 ? amber : i === rows.length-1 ? mint : cyan;
        const lines = value.match(/.{1,32}(?:\s|$)/g) ?? [value];
        return <g key={label} transform={`translate(0 ${(i-(rows.length-1)/2)*(portrait ? 193 : 107)})`}>
          <Reveal at={at}>
            <Card w={portrait ? 636 : 1170} h={portrait ? 168 : 93}/>
            <text x={portrait ? 0 : -545} textAnchor={portrait ? 'middle' : 'start'} y={portrait ? -36 : 10}
              fontSize={debugging ? 25 : 29} fontWeight="700" fill={color}>{label}</text>
            {portrait ? lines.map((line,n) => <text key={n} y={12+n*36} fontSize="27">{line.trim()}</text>) :
              <text x={debugging ? -292 : -350} textAnchor="start" y="9" fontSize={debugging ? 30 : 25}>{value}</text>}
          </Reveal>
        </g>;
      })}
    </g>
  </>;
}

function Ending({ id, portrait }: Shot) {
  const cost = id === '06.4';
  const question = id === '07.1';
  const next = id === '07.2';
  return <>
    <Heading portrait={portrait} label={next ? 'UP NEXT   /   SYSTEM DESIGN 03' : question ? 'YOUR TURN' : 'FLASH SALE   /   SCENARIO'}
      title={cost ? 'What does downtime cost?' : question ? 'Before shutdown' : 'An empty page'}/>
    <Board portrait={portrait}>
      {cost && <>
        <Reveal at={3.6}><text y="-146" fontSize="41" fill={cyan}>10,000 shoppers</text></Reveal>
        <g transform="translate(-273 41)">
          <Reveal at={8}><Card w={510} h={235} stroke={red}/>
            <text y="-37" fontSize="44" fill={red}>{m.remaining} min</text>
            <text y="24" fontSize="26">Some shoppers</text><text y="63" fontSize="26">cannot open the store</text>
          </Reveal>
        </g>
        <g transform="translate(273 41)">
          <Reveal at={14}><Card w={510} h={235} stroke={mint}/>
            <text y="-37" fontSize="44" fill={mint}>1 day</text>
            <text y="24" fontSize="26">One extra server</text>
            <text y="63" fontSize="26">during the switch</text>
          </Reveal>
        </g>
      </>}
      {question && <>
        <g transform="translate(-365 0)"><Host ip={oldIP} name="Old server"/></g>
        <g transform="translate(365 0)"><Host ip={newIP} name="New server"/></g>
        <Reveal at={2}><text y="-14" fontSize="35">What would</text><text y="38" fontSize="35">you check first?</text></Reveal>
      </>}
      {next && <>
        <g transform="translate(-335 0) scale(.88)">
          <PhoneFrame focus>
            <Until at={9}><Reveal at={3}>
              <text y="-64" fontSize="27">Sneakers · #17</text><Sneaker/>
            </Reveal></Until>
          </PhoneFrame>
        </g>
        <g transform="translate(175 0)">
          <Reveal at={3}><text y="-83" fontSize="34">Category #17</text></Reveal>
          <Reveal at={6}><text y="-14" fontSize="35" fill={red}>Deleted</text></Reveal>
          <Reveal at={12.4}><text y="104" fontSize="36" fill={white}>Browser or server?</text></Reveal>
        </g>
      </>}
    </Board>
    {question && <Caption portrait={portrait} at={9.8}>Share your answer in the comments</Caption>}
    {next && <Caption portrait={portrait} at={17}>API and Communication</Caption>}
  </>;
}

function Lesson(shot: Shot) {
  const { id } = shot;
  if (id.startsWith('01.')) return <Opening {...shot}/>;
  if (id === '02.1') return <Rewind {...shot}/>;
  if (id.startsWith('02.')) return <Lookup {...shot}/>;
  if (id.startsWith('03.')) return <Connection {...shot}/>;
  if (id.startsWith('04.') || id === '06.1' || id === '06.2') return <MigrationLab {...shot}/>;
  if (id === '05.5' || id === '06.3') return <Checklist {...shot}/>;
  if (id.startsWith('05.')) return <Tools {...shot}/>;
  return <Ending {...shot}/>;
}

export function InternetStage({ beat, portrait, short }: { beat: Beat; portrait: boolean; short: boolean }) {
  return <>
    <Lesson id={beat.shot} portrait={portrait} short={short}/>
    {!short && <Takeaways id={beat.id} portrait={portrait} terms={internet.terms}/>}
  </>;
}
