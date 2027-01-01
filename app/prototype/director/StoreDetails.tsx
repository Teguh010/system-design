import { Reveal } from './Motion';
import { amber, cyan, mint, white } from './Objects';
import { Flight, Until, panel, red } from './ProductArt';
import { Device, Fault, Place, SwitchAt, Tag } from './StoreArt';

// Local close-ups share a 1080-unit work area. The surrounding title and captions
// stay at reading size in both aspect ratios.
export function DataCopies({ price }: { price: boolean }) {
  return <>
    <path d="M-216 -18H216" stroke={cyan} strokeDasharray="8 8" strokeWidth="3"/>
    {!price && <Flight at={8} path="M-270 -18H270" duration={1} reply/>}
    {[-348,348].map(x => {
      const left = x < 0;
      const expired = price && left;
      const name = price ? (left ? 'Cache' : 'Database') : (left ? 'Primary' : 'Read Replica');
      const old = <Tag label={price ? '$100' : 'Stock  1'} size={39} color={amber}/>;
      return <Place key={x} x={x} y={-20}>
        <text y="-143" fontSize="33" fontWeight="700">{name}</text>
        <g transform="scale(2)"><Device part={expired ? 'cache' : left ? 'db' : 'copy'}/></g>
        <Place x={0} y={155}>
          {expired ? old : <SwitchAt at={price ? 5.3 : left ? 2 : 9} before={old}>
            <Tag label={price ? '$50' : 'Stock  0'} size={39} color={mint}/>
          </SwitchAt>}
        </Place>
      </Place>;
    })}
    {price ? <Reveal at={5.3}><Place x={0} y={-18}><Tag label="Stale copy" color={red}/></Place></Reveal>
      : <>
        <Until at={9}><Reveal at={2}><Place x={0} y={-90}><Tag label="Copying…" color={amber}/></Place></Reveal></Until>
        <Reveal at={9}><Tag label="Synced" color={mint}/></Reveal>
        <Reveal at={13}>
          <Place x={0} y={117}><SwitchAt at={16} before={<Tag label="Buy 1" />}>
            <Tag label="Sold out" color={red}/>
          </SwitchAt></Place>
        </Reveal>
      </>}
  </>;
}

export function Payment({ callback }: { callback: boolean }) {
  const back = 'M305 -20H-305', out = 'M-305 -20H305';
  return <>
    <path d={out} stroke={cyan} strokeWidth="3" strokeDasharray="8 8"/>
    <Place x={-414} y={-20} scale={1.8}><Device part="a"/></Place>
    <text x="-414" y="117" fontSize="32">Server</text>
    <Place x={414} y={-20} scale={1.6}><Device part="pay"/></Place>
    {callback ? <>
      <Flight path={back} at={1} duration={1.4} reply/>
      <Place x={0} y={-110}>
        <SwitchAt at={8} before={<Tag label="Payment event" />}>
          <SwitchAt at={11.6} before={<Tag label="Fake event" color={red}/>}>
            <Tag label="Verify signature" color={mint}/>
          </SwitchAt>
        </SwitchAt>
      </Place>
      <Until at={11.6}><Reveal at={8}>
        <path d="M165 135L-240 -20" stroke={red} strokeWidth="3" strokeDasharray="5 7"/>
        <Place x={235} y={164}><Tag label="Unknown sender" color={red}/></Place>
        <g><animateMotion path="M165 135L-240 -20" begin="8s" dur="1.4s" fill="freeze"/>
          <circle r="17" fill={red}/></g>
        <Reveal at={9.4}><Place x={-240} y={-20}><Fault/></Place></Reveal>
      </Reveal></Until>
      <Place x={0} y={77}>
        <Reveal at={2.4}><SwitchAt at={11.6} before={<Tag label="Unverified" color={amber}/>}>
          <SwitchAt at={14.4} before={<Tag label="Checking…" color={amber}/>}>
            <Tag label="Verified · Paid" color={mint} size={34}/>
          </SwitchAt>
        </SwitchAt></Reveal>
      </Place>
      <Reveal at={12}><Place x={0} y={165}><Tag label="Invalid signature → Reject" color={red}/></Place></Reveal>
    </> : <>
      <Flight path={out} at={1} duration={1.3}/>
      <Place x={0} y={-115}>
        <SwitchAt at={10} before={<Tag label="Payment request"/>}>
          <SwitchAt at={14.6} before={<Tag label="No reply" color={red}/>}>
            <Tag label="Check status" color={cyan}/>
          </SwitchAt>
        </SwitchAt>
      </Place>
      <Until at={14.6}>
        <Reveal at={5}>
          <rect x="-200" y="54" width="400" height="30" rx="5" fill={panel} stroke={amber} strokeWidth="2"/>
          <rect x="-200" y="54" width="0" height="30" rx="5" fill={amber}>
            <animate attributeName="width" from="0" to="400" begin="5s" dur="5s" fill="freeze"/>
          </rect>
        </Reveal>
        <Reveal at={10}><Place x={0} y={-20}><Fault/></Place></Reveal>
      </Until>
      <Flight path={out} at={14.6} duration={1.4}/>
      <Flight path={back} at={17.5} duration={1.4} reply/>
      <Place x={0} y={159}><Reveal at={10}>
        <SwitchAt at={18.9} before={<Tag label="Payment status unknown" color={amber}/>}>
          <Tag label="Paid · No retry" color={mint} size={34}/>
        </SwitchAt>
      </Reveal></Place>
    </>}
  </>;
}

function Shards() {
  return <>
    {Array.from({length: 24},(_,i) => <Place key={i} x={(i%12-5.5)*62} y={-174+Math.floor(i/12)*55}>
      <Reveal at={.5+i*.09}><g fill={i%3 === 1 ? mint : cyan}>
        <circle cy="-9" r="9"/><path d="M-16 13Q-16 -2 0 -2T16 13Z"/>
      </g></Reveal>
    </Place>)}
    <Until at={6.8}>
      <Place x={0} y={61} scale={1.7}><Device part="db"/></Place>
      <text y="195" fontSize="30">All users</text>
    </Until>
    {['Users A–H','Users I–P','Users Q–Z'].map((label,i) => {
      const x = (i-1)*347;
      return <Reveal key={label} at={6.8+i*.8}>
        <path d={'M0 -90L'+x+' 25'} stroke={mint} strokeWidth="3" strokeDasharray="7 7"/>
        <Flight at={8.8+i*.25} duration={1} path={'M0 -90L'+x+' 25'} reply/>
        <Place x={x} y={61} scale={1.55}><Device part="db"/></Place>
        <Place x={x} y={188}><Tag label={label} size={29}/></Place>
      </Reveal>;
    })}
  </>;
}

function RateLimit() {
  return <>
    <Place x={-429} y={0} scale={1.44}><Device part="phone"/></Place>
    <Place x={419} y={0} scale={1.8}><Device part="a"/></Place>
    <text x="-429" y="192" fontSize="30">One source</text><text x="419" y="192" fontSize="30">Server</text>
    <path d="M-336 0H309" stroke={cyan} strokeWidth="3" strokeDasharray="7 7"/>
    <Place x={0} y={-157}><Tag label="Limit · 3 requests / sec" color={amber} size={30}/></Place>
    {Array.from({length:6},(_,i) => {
      const accepted = i<3;
      return <g key={i}>
        <Place x={-215+i*86} y={-83}><Reveal at={.4+i*.45}>
          <rect x="-30" y="-23" width="60" height="46" rx="10" fill={panel} stroke={cyan} strokeWidth="2"/>
          <text y="9" fontSize="25" fill={cyan}>{i+1}</text>
        </Reveal></Place>
        <Flight at={2.6+i*.8} duration={accepted ? 1.3 : .65} path={accepted ? 'M-328 0H309' : 'M-328 0H0'}/>
        <Place x={-215+i*86} y={101}><Reveal at={2.6+i*.8+(accepted ? 1.3 : .65)}>
          <text fontSize="33" fill={accepted ? mint : red}>{accepted ? '✓' : '×'}</text>
        </Reveal></Place>
      </g>;
    })}
    <Reveal at={5.65}><Fault/></Reveal>
    <Place x={0} y={184}><Reveal at={6.5}><Tag label="3 allowed · 3 blocked" color={red}/></Reveal></Place>
  </>;
}

function Monitor() {
  return <>
    <rect x="-490" y="-198" width="980" height="382" rx="27" fill={panel} stroke={cyan} strokeOpacity=".48" strokeWidth="2"/>
    <text x="-430" y="-137" textAnchor="start" fontSize="31" fill={white}>Catalog · Response time</text>
    {[0,250,500].map((ms,i) => <Place key={ms} x={-303} y={119-i*102}>
      <text x="-26" y="10" textAnchor="end" fill={cyan} fontSize="26">{ms} ms</text>
      <path d="M0 0H718" stroke={cyan} opacity=".25" strokeWidth="2"/>
    </Place>)}
    <path d="M-303 90L-222 83L-169 93L-128 74L-87 98L-23 80L31 85L78 64L130 68L192 44L272 41L350 -80L416 -85"
      fill="none" stroke={mint} strokeWidth="6" strokeLinejoin="round" pathLength="1" strokeDasharray="1 1" strokeDashoffset="1">
      <animate attributeName="stroke-dashoffset" from="1" to="0" begin=".6s" dur="5s" fill="freeze"/>
    </path>
    <Reveal at={5.6}><circle cx="416" cy="-85" r="11" fill={red}/>
      <Place x={297} y={-149}><Tag label="Slow · 500 ms" color={red} size={26}/></Place>
    </Reveal>
    <Reveal at={7}><text x="305" y="159" fontSize="24" fill={cyan}>Time →</text></Reveal>
  </>;
}

function Services() {
  return <>
    <Until at={5}><Place x={0} y={-29} scale={2.3}><Device part="a"/></Place>
      <Place x={0} y={150}><Tag label="Vision Store" size={34}/></Place>
    </Until>
    {['Catalog','Orders','Payments'].map((name,i) => <Reveal key={name} at={5+i}>
      <Place x={(i-1)*340} y={-25}>
        <rect x="-143" y="-142" width="286" height="292" rx="24" fill={panel} stroke={cyan} strokeWidth="2" strokeDasharray="9 7"/>
        <Place x={0} y={-28} scale={1.55}><Device part="a"/></Place>
        <text y="112" fontSize="32" fill={mint}>{name}</text>
      </Place>
    </Reveal>)}
    <Reveal at={12.5}><text y="197" fill={amber} fontSize="29">Optional architecture</text></Reveal>
  </>;
}

export function Growth({ id }: { id: string }) {
  if (id === '11.1') return <Shards/>;
  if (id === '11.2') return <RateLimit/>;
  if (id === '11.3') return <Monitor/>;
  return <Services/>;
}
