import { Ground, Rack } from '../Art';
import { Splitter } from './Architecture';
import { cyan, Database, mint } from './Objects';

export type Point = [number, number];
type Server = 'A' | 'B';

// All positions are relative to the film's horizontal centre. Each route
// starts at a phone, passes through the splitter and ends at the chosen rack.
export function mapLayout(tall: boolean, clients: 1 | 2) {
  const hub: Point = tall ? [0, 522] : [-235, 339];
  const db: Point = tall ? [0, 852] : [400, 250];
  const dbScale = tall ? .98 : 1.32;
  const phoneScale = tall ? (clients === 1 ? .62 : .56) : (clients === 1 ? .87 : .55);

  function route(server: Server) {
    const side = server === 'A' ? -1 : 1;
    const row = clients === 1 ? 0 : side;
    const phone: Point = tall ? [row * 158, 332] : [-490, 339 + row * 124];
    const rack: Point = tall ? [side * 158, 699] : [52, 375 + side * 111];
    const phonePort: Point = tall ? [phone[0], phone[1] + 195 * phoneScale]
      : [phone[0] + 140 * phoneScale, phone[1]];
    const rackPort: Point = tall ? [rack[0], rack[1] - 97] : [rack[0] - 62, rack[1] - 32];
    const innerPort: Point = tall ? [rack[0] - side * 61, rack[1] - 29] : [rack[0] + 62, rack[1] - 32];
    const dbPort: Point = tall ? [side * 35, db[1]] : [db[0] - 94 * dbScale, db[1] + 49 + side * 45];
    // Separate simultaneous packets slightly while crossing the same hub.
    const via: Point = tall ? [row * 14, hub[1]] : [hub[0], hub[1] + row * 14];
    return {
      phone: `translate(${phone.join(' ')}) scale(${phoneScale})`,
      rack: `translate(${rack.join(' ')})`,
      memory: [rack[0], rack[1] + 62] as Point,
      phonePort, via, rackPort, innerPort, dbPort,
    };
  }
  return {
    hub, clients, tall, route,
    database: `translate(${db.join(' ')}) scale(${dbScale})`,
    record: [db[0], db[1] + dbScale * 85] as Point,
  };
}

type Layout = ReturnType<typeof mapLayout>;

export function LoadBalancer({ map, selected, quiet = false }: {
  map: Layout; selected?: Server | undefined; quiet?: boolean;
}) {
  const { tall, hub } = map;
  return (
    <g>
      {(['A', 'B'] as const).map((lane) => {
        const p = map.route(lane);
        const active = selected ? selected === lane : !quiet || lane === 'A';
        return (
          <g key={lane} stroke={cyan} fill="none" strokeWidth="3" strokeDasharray="8 7">
            {(map.clients === 2 || lane === 'A') && (
              <path d={`M${p.phonePort.join(' ')}L${p.via.join(' ')}`}
                opacity={map.clients === 1 || active ? .56 : .16} />
            )}
            <path d={`M${p.via.join(' ')}L${p.rackPort.join(' ')}`} opacity={active ? .62 : .16} />
          </g>
        );
      })}
      <g transform={`translate(${hub.join(' ')})`} opacity={quiet ? .58 : .87}>
        <g transform={tall ? 'rotate(90) scale(.8)' : undefined}><Splitter /></g>
        <text x={tall ? 171 : 0} y={tall ? 7 : 84} fontSize={tall ? 23 : 25} fill={mint}>Load Balancer</text>
      </g>
    </g>
  );
}

export function MapServer({ lane, active = true, busy = false, label = true }: {
  lane: Server; active?: boolean; busy?: boolean; label?: boolean;
}) {
  return (
    <>
      <g transform="scale(.55)">
        <Ground radius={115} active={active} />
        <Rack busy={busy} />
      </g>
      {label && <text y="67" fontSize="25" fill={busy ? mint : cyan}>Server {lane}</text>}
    </>
  );
}

export function MapDatabase({ active = true }: { active?: boolean }) {
  return (
    <>
      <g transform="scale(.9) translate(0 124)">
        <Ground radius={118} active={active} />
        <Database open={false} price="" />
      </g>
      <text y="207" fontSize="27" fill={cyan} fontWeight="650">Database</text>
    </>
  );
}

// Three control points preserve the Load Balancer hop in either direction.
// Both films seek these SVG animations using the same Director / OBS clock.
export function Travel({ from, via, to, start, duration }: {
  from: Point; via?: Point | undefined; to: Point; start: number; duration: number;
}) {
  const points = via ? [from, via, to] : [from, to];
  return <animateTransform attributeName="transform" type="translate"
    values={points.map((point) => point.join(' ')).join(';')} begin={start + 's'} dur={duration + 's'} />;
}
