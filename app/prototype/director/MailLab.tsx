import { Reveal } from './Motion';
import { PhoneFrame, amber, cyan, mint, white } from './Objects';
import { checkout, queueTimes, savedAt, sentAt } from './emailOrientation';
import { Server } from './OrientationMap';

const red = '#ff948a';
const unit = 126;

type Shot = { id: string; portrait: boolean; short: boolean };

function Mail({ ink = mint }: { ink?: string }) {
  return <path d="M-38 -26H38V25H-38ZM-38 -26L0 2L38 -26M-38 25L-10 -5M38 25L10 -5"
    stroke={ink} strokeWidth="3" fill="#0b2d35" strokeLinejoin="round" />;
}

function Receipt({ at }: { at?: number | undefined }) {
  return <PhoneFrame focus>
    <text y="-75" fontSize="27">Checkout</text>
    <path d="M-103 -51H103" stroke={cyan} strokeOpacity=".45" />
    <g>
      {at !== undefined && <set attributeName="visibility" to="hidden" begin={at+'s'} fill="freeze" />}
      <text y="38" fontSize="30" fill={amber}>Waiting…</text>
    </g>
    {at !== undefined && <Reveal at={at} rise={0}>
      <circle r="30" fill="#0c423d" stroke={mint} strokeWidth="3" />
      <path d="M-14 0l10 10 19-22" stroke={mint} strokeWidth="5" fill="none" />
      <text y="92" fontWeight="700" fontSize="37" fill={mint}>#101</text>
    </Reveal>}
  </PhoneFrame>;
}

// Equal distances represent equal elapsed time. Keep every progress animation linear.
function Segment({ x, y, start, seconds, color, label, complete }: {
  x: number; y: number; start: number; seconds: number; color: string; label: string; complete: boolean;
}) {
  const width = unit * seconds;
  return <g transform={`translate(${x} ${y})`}>
    <rect y="-29" width={width} height="58" rx="10" fill="#0b2130" stroke={color} strokeOpacity=".48" />
    <rect y="-29" width={complete ? width : 0} height="58" rx="10" fill={color} fillOpacity=".36">
      {!complete && <animate attributeName="width" from="0" to={width} begin={start+'s'} dur={seconds+'s'} fill="freeze" />}
    </rect>
    <text x={width/2} y="9" fontSize="25" fill={white}>{label}</text>
  </g>;
}

function Scale() {
  return <>{[0,1,2,3,4,5].map(n => <g key={n} transform={`translate(${n*unit} 0)`}>
    <path d="M0 -11V258" stroke="#396479" strokeDasharray="5 7" />
    <text y="-31" fill={cyan} fontSize="24">{n} s</text>
  </g>)}</>;
}

function Timeline({ id, portrait, short }: Shot) {
  const intro = id === '03.1';
  const predict = id === '03.2';
  const explain = id === '03.4';
  const fast = id === '03.7';
  const compare = id === '03.8';
  const run = fast || id === '03.3';
  const at = run ? fast ? savedAt : sentAt : explain ? 0 : undefined;
  const title = intro ? 'Two jobs' : predict ? 'When will #101 appear?' : compare ? 'Time to confirmation'
    : fast ? 'B · Reply before email' : 'A · Wait for email';
  return <>
    <text x={portrait ? 345 : 640} y={portrait ? 148 : 109} fontWeight="700" fontSize={portrait ? 35 : 43}>{title}</text>
    <g transform={portrait ? 'translate(345 369) scale(.82)' : 'translate(203 349) scale(.92)'}>
      {compare ? <>
        <Mail />
        <text y="85" fontSize="30" fill={mint}>Email · 4 s</text>
      </> : <Receipt at={at} />}
    </g>
    <g transform={portrait ? 'translate(175 686) scale(.77)' : 'translate(554 255)'}>
      <Scale />
      {compare ? <>
        <text x="-24" y="51" fontSize="28" textAnchor="end">A · Wait</text>
        <text x="-24" y="174" fontSize="28" textAnchor="end">B · Queue</text>
        <Segment x={0} y={42} start={.1} seconds={5} label="5 s" color={amber} complete />
        <Segment x={0} y={165} start={.1} seconds={1} label="≈1 s" color={mint} complete={false} />
        <Reveal at={4.1}>
          <path d={`M${unit} 208v12h${unit*4}v-12`} fill="none" stroke={mint} strokeWidth="3" />
          <text x={unit*3} y="256" fill={mint} fontSize="26">4 s less waiting</text>
        </Reveal>
      </> : <>
        <Reveal at={intro ? short ? .6 : 4 : 0} rise={0}>
          <text x="-24" y="51" fontSize="26" textAnchor="end">Save order</text>
          <Segment x={0} y={42} start={checkout.start} seconds={checkout.save} label="1 s" color={cyan} complete={!run} />
        </Reveal>
        <Reveal at={intro ? short ? 3.5 : 7 : predict ? 3 : 0} rise={0}>
          <text x="-24" y="150" fontSize="26" textAnchor="end">Email</text>
          <Segment x={unit} y={141} start={savedAt} seconds={checkout.email} label="4 s" color={amber} complete={!run} />
        </Reveal>
        {run && <g opacity="0">
          <set attributeName="opacity" to="1" begin={checkout.start+'s'} fill="freeze" />
          <animateTransform attributeName="transform" type="translate" from="0 0" to={unit*5+' 0'}
            begin={checkout.start+'s'} dur="5s" fill="freeze" />
          <path d="M0 -10V180" stroke={white} strokeWidth="3" />
          <circle cy="-10" r="6" fill={white} />
        </g>}
        {at !== undefined && <Reveal at={at}>
          <g transform={`translate(${fast ? unit : unit*5} 0)`}>
            <path d="M0 182v28" stroke={mint} strokeWidth="3" />
            <circle cy="210" r="7" fill={mint} />
            <text x={fast ? 0 : -6} y="251" textAnchor={fast ? 'middle' : 'end'} fill={mint} fontSize="27">#101 on screen</text>
          </g>
        </Reveal>}
        {explain && <Reveal at={1.4}><path d="M126 -8V218" stroke={cyan} strokeWidth="3" />
          <text x={unit} y="251" fontSize="24" fill={cyan}>Saved</text>
        </Reveal>}
      </>}
    </g>
    <g transform={portrait ? 'translate(345 1060) scale(.75)' : 'translate(640 632)'}>
      {intro || predict ? <text fontSize="28" fill={cyan}>{intro ? 'Example timings · same order' : 'Save → email → reply'}</text> :
        compare ? <Reveal at={10.5}><text fontSize="24" fill={cyan}>Simplified · network and enqueue time omitted</text></Reveal> :
        explain ? <Reveal at={7.3}><text fontSize="32" fill={amber}>What can we do in parallel?</text></Reveal> :
        <>
          <Reveal at={savedAt} rise={0}><text x="-163" fontSize="27" fill={mint}>Order saved</text></Reveal>
          <Reveal at={savedAt} rise={0}>
            <g><set attributeName="visibility" to="hidden" begin={sentAt+'s'} fill="freeze" />
              <text x="150" fontSize="27" fill={amber}>Sending email…</text>
            </g>
            <Reveal at={sentAt} rise={0}><text x="150" fontSize="27" fill={mint}>Email sent</text></Reveal>
          </Reveal>
        </>}
    </g>
  </>;
}

function Job({ x, to, at }: { x: number; to: number; at: number }) {
  return <g opacity="0">
    <set attributeName="opacity" to="1" begin={at+'s'} dur=".9s" />
    <animateTransform attributeName="transform" type="translate" from={x+' 0'} to={to+' 0'} begin={at+'s'} dur=".9s" />
    <g transform="scale(.58)"><Mail ink={amber} /></g>
  </g>;
}

function QueueDemo({ id, portrait, short }: Shot) {
  const intro = id === '03.5';
  const split = id === '03.6';
  const quiz = id === '03.9';
  const resume = id === '03.10';
  const monitor = id === '03.11';
  const time = queueTimes(short);
  const take = resume ? time.resume : split ? 6.2 : time.take;
  const sent = take + .9 + checkout.email;
  const arrives = intro ? time.add + .9 : resume ? 1.6 : 0;
  const off = resume ? 0 : quiz ? short ? .8 : 3 : short ? 2.2 : 4.5;
  const title = quiz ? 'What if the worker stops?' : resume ? 'Order #101' : monitor ? 'What should we monitor?'
    : split ? 'One order · two paths' : 'B · Hand off the email';
  return <>
    <text x={portrait ? 345 : 640} y={portrait ? 141 : 114} fontWeight="700" fontSize={portrait ? 35 : 42}>{title}</text>
    <g transform={portrait ? 'translate(345 520) scale(.59)' : 'translate(640 359)'}>
      <path d="M-350 0H-152M152 0H350" fill="none" stroke={cyan} strokeWidth="3" strokeDasharray="8 7" />
      <g transform="translate(-425 0)">
        <g transform="scale(1.24)"><Server /></g>
        <text y="135" fontSize="31">Orders</text>
      </g>
      <g>
        <rect x="-151" y="-55" width="302" height="110" rx="18" stroke={amber} strokeWidth="2" fill="#102527" />
        {[-1,0,1].map(i => <rect key={i} x={i*92-39} y="-40" width="78" height="80" rx="11"
          stroke="#39606b" fill="#081c26" strokeDasharray="6 5" />)}
        {!quiz && <g><Reveal at={arrives} rise={0}>
          {!monitor && <set attributeName="visibility" to="hidden" begin={take+'s'} fill="freeze" />}
          <g transform="translate(92 0) scale(.8)"><Mail ink={amber} /></g>
        </Reveal></g>}
        {monitor && [0,-1].map(i => <g key={i} transform={`translate(${i*92} 0) scale(.8)`}>
          <Reveal at={off - i*.6}><Mail ink={amber} /></Reveal>
        </g>)}
        <Reveal at={intro ? short ? 2.6 : 8 : 0} rise={0}><text y="135" fontSize="31">Queue</text></Reveal>
      </g>
      <g transform="translate(425 0)">
        <g>
          {(quiz || resume || monitor) && <set attributeName="opacity" to=".23" begin={off+'s'} dur={resume ? take+'s' : 'indefinite'} />}
          <Server />
        </g>
        {(quiz || resume || monitor) && <g opacity="0">
          <set attributeName="opacity" to="1" begin={off+'s'} dur={resume ? take+'s' : 'indefinite'} />
          <circle r="40" stroke={red} strokeWidth="3" fill="#281923" />
          <path d="M-10 -17v34M10 -17v34" stroke={red} strokeWidth="8" />
        </g>}
        <text y="135" fontSize="31">Email worker</text>
        {resume && <Reveal at={sent}><g transform="translate(0 -110)"><Mail /></g></Reveal>}
      </g>
      {intro && <Job x={-350} to={92} at={time.add} />}
      {resume && <Job x={-350} to={92} at={.7} />}
      {!quiz && !monitor && <Job x={92} to={378} at={take} />}
    </g>
    <g transform={portrait ? `translate(345 ${quiz || monitor ? 760 : 886}) scale(.86)` : 'translate(640 621)'}>
      {quiz ? <Reveal at={off}><text y="9" fontSize="31" fill={amber}>Phone?   ·   Email?</text></Reveal>
        : intro ? <Reveal at={time.add}><text y="9" fontSize="28" fill={cyan}>Job · send receipt for #101</text></Reveal>
        : monitor ? <>
          <text y="-31" fontSize="23" fill={cyan}>Oldest waiting job</text>
          <rect x="-310" y="-6" width="620" height="20" rx="10" fill="#1a3440" />
          <rect x="-310" y="-6" width="0" height="20" rx="10" fill={amber}>
            <animate attributeName="width" from="0" to="620" begin={off+'s'} dur={short ? '4s' : '8s'} fill="freeze" />
          </rect>
          <Reveal at={short ? 4 : 7}><text y="55" fill={amber} fontSize="25">Wait time increasing</text></Reveal>
        </> : <>
          <Reveal at={resume ? arrives : 3}>
            <g transform="translate(-288 0) scale(.34)"><Receipt at={0} /></g>
            <text x="-135" y="9" fill={mint} fontSize="27">Order #101</text>
          </Reveal>
          <Reveal at={arrives} rise={0}>
            <g><set attributeName="visibility" to="hidden" begin={take+'s'} fill="freeze" />
              <text x="168" y="9" fontSize="27" fill={amber}>Email queued</text>
            </g>
          </Reveal>
          <Reveal at={take} rise={0}>
            <text x="168" y="9" fontSize="27" fill={cyan}>
              <set attributeName="visibility" to="hidden" begin={sent+'s'} fill="freeze" />Sending email…
            </text>
          </Reveal>
          <Reveal at={sent} rise={0}><text x="168" y="9" fontSize="27" fill={mint}>Email sent</text></Reveal>
        </>}
    </g>
  </>;
}

export function MailLab(shot: Shot) {
  return ['03.1','03.2','03.3','03.4','03.7','03.8'].includes(shot.id)
    ? <Timeline {...shot} /> : <QueueDemo {...shot} />;
}
