import { bubbleDuration, type Beat } from './episode';
import { Reveal } from './Motion';
import { amber, cyan, mint, Sneaker, white } from './Objects';
import { Heading, Until, panel, red } from './ProductArt';
import { Place, StorePhone, SwitchAt, Tag } from './StoreArt';
import { DataCopies, Growth, Payment } from './StoreDetails';
import { StoreMap } from './StoreMap';
import { Takeaways } from './Takeaways';
import { boardTitle, orientation } from './orientation';

type Caption = [at: number, label: string, color?: string];
const captions: Record<string,Caption[]> = {
  '01.1': [[7.5,'Vision Store · Course overview']],
  '01.2': [[4.8,'Browse'],[7,'Payment confirmed',mint],[11,'Inside Vision Store']],
  '01.3': [[.2,'What does the user need?'],[5,'Components → Responsibilities'],[10,'How do they communicate?',mint]],
  '02.1': [[.4,'Vision Store · View Catalog'],[5,'Request · Product list'],[10,'Response · Product data',mint]],
  '03.1': [[1,'visionstore.example'],[4,'IP address?',amber],[10,'192.0.2.10',mint],[15,'Connect to 192.0.2.10']],
  '04.1': [[.7,'Save stock and orders'],[2.3,'Server restarting…',amber],[5,'Orders are still there',mint],[11,'Read saved data'],[13,'Data survives a restart',mint]],
  '05.1': [[1,'Incoming requests'],[4,'One server overloaded',red],[6.5,'Same program · More servers',mint]],
  '05.2': [[1.8,'Request 1 → B'],[5,'Request 2 → A'],[8.5,'Request 3 → C']],
  '05.3': [[2.8,'B offline',red],[4,'B removed from rotation',amber],[5.6,'Next request → A',mint],[7.6,'Next request → C',mint]],
  '06.1': [[.4,'Three servers · One database'],[5,'High database load',red]],
  '06.2': [[3,'Write → Primary'],[5.5,'Copy changes → Replica',mint],[8.8,'Read → Replica']],
  '06.3': [[2,'Replica still shows 1',amber],[9,'The update arrives',mint],[13,'Primary · Check and subtract together']],
  '07.1': [[1,'Vision One · First visit'],[3,'Read from database'],[7,'Save a copy',mint],[10.3,'Next visit → Cache']],
  '07.2': [[.5,'Vision One · Same product'],[5.3,'The price has changed',amber],[8,'The cached price is out of date',red]],
  '08.1': [[.5,'Vision One · Photo'],[4.6,'Nearby location'],[11.2,'Image delivered',mint]],
  '09.1': [[.4,'Payment confirmed',mint],[3,'The buyer can leave',mint],[7.5,'Queue the email job'],[14,'Sending confirmation…'],[15.5,'Email delivered',mint]],
  '10.1': [[.4,'Vision Store · Payment Gateway'],[5,'Primary offline',red],[8.4,'Replica promoted',mint]],
  '10.2': [[1,'One payment'],[5,'Waiting for a reply…',amber],[14.6,'Check before retrying']],
  '10.3': [[1,'Payment Gateway → Vision Store'],[8,'A forged notification',red],[12,'Verify before marking paid']],
  '11.1': [[1,'More users · More data'],[7,'Each shard holds a different subset']],
  '11.2': [[.4,'One second · Slow motion'],[6.5,'Too many requests',red]],
  '11.3': [[.4,'Catalog performance'],[5.6,'Response time increased',amber]],
  '11.4': [[.6,'One application'],[5,'Separate services']],
  '12.1': [[.3,'Find the address'],[2.4,'Load a photo'],[3.5,'Distribute requests'],[6.2,'Read and store data'],[9.4,'Send an email'],[11.6,'Process a payment']],
  '12.3': [[.5,'Next · Client and server'],[5,'What does the client send?'],[9,'What comes back?',mint]],
};

function Opening({ portrait }: { portrait: boolean }) {
  return <Place x={portrait ? 360 : 640} y={portrait ? 620 : 350} scale={portrait ? .72 : 1}>
    <Place x={0} y={-10} scale={portrait ? 1.35 : .9}><StorePhone id="intro" short={false}/></Place>
    {['Browse','Order','Pay'].map((name,i) => <Reveal key={name} at={8+i*2}>
      <Place x={i === 1 ? 357 : -357} y={i === 0 ? -118 : i === 1 ? -39 : 40}>
        <path d={i === 1 ? 'M-82 0H-'+(portrait ? 158 : 226) : 'M82 0H'+(portrait ? 158 : 226)} stroke={cyan} strokeWidth="3" strokeDasharray="6 6"/>
        <Tag label={name} size={31} color={i === 2 ? mint : cyan}/>
      </Place>
    </Reveal>)}
  </Place>;
}

const acts = ['Opening day','First sale event','Order issues','Failures','Millions of users'];
function Roadmap({ portrait }: { portrait: boolean }) {
  const starts = [7.6,9.6,11.4,13.5,15.8];
  return <Place x={portrait ? 360 : 640} y={portrait ? 355 : 213}>
    <Place x={portrait ? 0 : -328} y={portrait ? 0 : 120}>
      <Place x={0} y={-38} scale={1.7}><Sneaker/></Place>
      <text y="96" fontSize="34" fontWeight="700" fill={mint}>Vision Store</text>
      <Reveal at={4.1}><text y="143" fontSize="24" fill={white}>100s → 1,000,000+ users</text></Reveal>
    </Place>
    <Place x={portrait ? -248 : -56} y={portrait ? 267 : -22}>
      {acts.map((name,i) => <Place key={name} x={0} y={i*(portrait ? 125 : 88)}>
        {i > 0 && <path d={'M0 -'+(portrait ? 125 : 88)+'V0'} stroke={cyan} strokeWidth="3" opacity=".4"/>}
        <circle r="26" stroke={cyan} strokeWidth="2" fill={panel}/>
        <text y="9" fontSize="26" fill={cyan}>{i+1}</text>
        <Reveal at={starts[i]!}>
          <circle r="26" fill={mint}/><text y="9" fontSize="26" fontWeight="700" fill={panel}>{i+1}</text>
          <text x="56" y="11" textAnchor="start" fontSize="34" fontWeight="700">{name}</text>
        </Reveal>
      </Place>)}
    </Place>
  </Place>;
}

function Board({ id, portrait, short }: { id: string; portrait: boolean; short: boolean }) {
  if (id === '01.1') return <Opening portrait={portrait}/>;
  if (id === '12.2') return <Roadmap portrait={portrait}/>;
  if (id === '01.2') return <SwitchAt at={11} before={
    <Place x={portrait ? 360 : 640} y={portrait ? 636 : 335} scale={portrait ? 1.38 : .88}>
      <StorePhone id={id} short={short}/>
    </Place>
  }><StoreMap id={id} portrait={portrait} short={short}/></SwitchAt>;
  if (id === '06.3' || id === '07.2' || id === '10.2' || id === '10.3' || id.startsWith('11.')) {
    return <Place x={portrait ? 360 : 640} y={portrait ? 635 : 347} scale={portrait ? .65 : 1}>
      {id.startsWith('11.') ? <Growth id={id}/> : id.startsWith('10.') ? <Payment callback={id === '10.3'}/>
        : <DataCopies price={id === '07.2'}/>}
    </Place>;
  }
  return <StoreMap id={id} portrait={portrait} short={short}/>;
}

export function OrientationStage({ beat, portrait, short }: { beat: Beat; portrait: boolean; short: boolean }) {
  const id = beat.shot;
  const sceneTerms = short ? [] : orientation.terms.filter(t => t.shot.startsWith(beat.scene+'.'));
  const labels: Caption[] = short && id === '12.1' ? [[.4,'Three servers · One entry point',mint]]
    : short && id === '02.1' ? [[3,'Request'],[5.5,'Response',mint]] : captions[id] ?? [];
  return <>
    <Heading portrait={portrait} label={short ? 'VISION STORE   /   FLASH SALE' : 'SYSTEM DESIGN   /   '+beat.scene+'  OF  12'}
      title={boardTitle(id)}/>
    <Board id={id} portrait={portrait} short={short}/>
    <Place x={portrait ? 360 : 640} y={portrait ? 1158 : 634}>
      {sceneTerms.filter(t => t.shot === id).map(t =>
        <set key={t.name} attributeName="visibility" to="hidden" begin={t.at+'s'} dur={bubbleDuration+'s'}/>)}
      {labels.map(([at,label,color],i) => <Until key={label} at={labels[i+1]?.[0]}>
        <Reveal at={at}><Tag label={label} size={Math.min(28,(portrait ? 1000 : 1090)/label.length)} color={color ?? cyan}/></Reveal>
      </Until>)}
    </Place>
    <Takeaways id={id} portrait={portrait} terms={sceneTerms}/>
  </>;
}
