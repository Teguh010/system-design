import type { Program, SoundCue, Term } from './episode';

export const parts = {
  phone: 'Client', dns: 'DNS', cdn: 'CDN', lb: 'Load Balancer',
  a: 'Server A', b: 'Server B', c: 'Server C', cache: 'Cache',
  db: 'Primary', copy: 'Read Replica', queue: 'Queue', worker: 'Worker', pay: 'Payment Gateway',
};
export type Part = keyof typeof parts;

// The same path and clock drive the travelling packet, arrival and sound.
type Trip = [at: number, from: Part, to: Part, reply?: boolean];
export const travel = 0.95;
export const trips: Record<string, Trip[]> = {
  '01.2': [[14,'phone','lb'],[15,'lb','a'],[16,'a','pay']],
  '02.1': [[5,'phone','a'],[10,'a','phone',true]],
  '03.1': [[7,'phone','dns'],[10,'dns','phone',true],[15,'phone','a']],
  '04.1': [[.7,'a','db'],[10,'a','db'],[13,'db','a',true]],
  '05.1': Array.from({length: 9}, (_,i) => [1 + i * .45,'phone','a']),
  '05.2': [[.8,'phone','lb'],[1.8,'lb','b'],[4,'phone','lb'],[5,'lb','a'],[7.5,'phone','lb'],[8.5,'lb','c']],
  '05.3': [[.3,'phone','lb'],[1.3,'lb','b'],[4.6,'phone','lb'],[5.6,'lb','a'],[6.6,'phone','lb'],[7.6,'lb','c']],
  '06.1': [[.4,'a','db'],[1,'b','db'],[1.6,'c','db'],[2.2,'a','db'],[2.8,'b','db'],[3.4,'c','db']],
  '06.2': [[3,'a','db'],[5.5,'db','copy',true],[8.8,'c','copy'],[10.4,'copy','c',true]],
  '07.1': [[1,'phone','lb'],[2,'lb','a'],[3,'a','db'],[5,'db','a',true],[7,'a','cache',true],
    [10.3,'a','cache'],[11.7,'cache','a',true]],
  '08.1': [[6,'phone','cdn'],[10.2,'cdn','phone',true]],
  '09.1': [[1,'a','lb',true],[2,'lb','phone',true],[7.5,'a','queue'],[12,'queue','worker',true]],
  '10.1': [[1,'a','pay'],[10,'a','copy']],
  '12.1': [[.3,'phone','dns'],[1.3,'dns','phone',true],[1.4,'phone','cdn'],[2.4,'cdn','phone',true],[3.5,'phone','lb'],
    [4.5,'lb','a'],[4.8,'lb','b'],[5.1,'lb','c'],[6.2,'a','cache'],[7.3,'a','db'],[8.3,'db','copy',true],
    [9.4,'a','queue'],[10.4,'queue','worker',true],[11.6,'a','pay'],[12.7,'pay','a',true]],
  '12.3': [[5,'phone','a'],[9,'a','phone',true]],
};
export const shortTrips: Record<string, Trip[]> = {
  '02.1': [[3,'phone','a'],[5.5,'a','phone',true]],
  '12.1': [[1,'phone','lb'],[2,'lb','a'],[4,'phone','lb'],[5,'lb','b'],[7,'phone','lb'],[8,'lb','c']],
};

const titles: Record<string, string> = {
  '01.1':'What is System Design?', '01.2':'Behind the storefront', '01.3':'One store, many parts',
  '02.1':'One client, one server', '03.1':'Finding the server', '04.1':'Where orders live',
  '05.1':'Flash sale', '05.2':'Sharing the load', '05.3':'Routing around a failure',
  '06.1':'One busy database', '06.2':'Sharing the reads', '06.3':'Replication lag',
  '07.1':'A faster second read', '07.2':'A price can go stale', '08.1':'A closer copy of the photo',
  '09.1':'Send the email later', '10.1':'Replacing the primary', '10.2':'Waiting for payment',
  '10.3':'Verifying a payment', '11.1':'Splitting the data', '11.2':'Limiting incoming traffic',
  '11.3':'Spotting a slowdown', '11.4':'Splitting the application',
  '12.1':'Vision Store', '12.2':'Five stages of growth', '12.3':'Opening the catalog',
};
export function boardTitle(id: string) { return titles[id]!; }

function term(shot: string, at: number, name: string, meaning: string): Term {
  return { shot, at, name, meaning, wideY: 603, tallY: 1100 };
}
const terms = [
  term('01.1',3,'System Design','How the parts work together'),
  term('02.1',7.5,'Client','Sends a request'), term('02.1',12.4,'Server','Handles the request'),
  term('03.1',7,'DNS','Domain name → IP address'), term('04.1',8,'Database','Persistent data'),
  term('05.1',10.4,'Replica','A copy of the same service'), term('05.2',3.7,'Load Balancer','Routes incoming requests'),
  term('07.1',9.9,'Cache','A temporary copy'), term('08.1',7.7,'CDN','Content Delivery Network'),
  term('09.1',8.7,'Queue','Jobs waiting to run'), term('09.1',13,'Worker','Processes queued jobs'),
  term('10.1',11.3,'Failover','Switch to a standby'),
  term('10.2',11,'Timeout','A limit on waiting'), term('10.3',6.6,'Webhook','Automatic event notification'),
  term('11.1',11.2,'Sharding','Split data across databases'),
  term('11.2',8,'Rate Limiting','Requests per time window'),
  term('11.3',8,'Monitoring','Track system health'),
  term('11.4',9,'Microservices','Independent services'),
];

const cues: Record<string, SoundCue[]> = {
  '01.1': [[.3,'asset'],[8,'typing'],[10,'slot'],[12,'slot']],
  '01.2': [[4.8,'tap'],[7,'received'],[11,'asset']],
  '01.3': [[1,'typing'],[5,'pair'],[10,'pair']],
  '02.1': [[.4,'asset'],[4.8,'tap'],[9,'asset']],
  '03.1': [[1,'typing'],[6,'asset'],[11,'typing']],
  '04.1': [[.3,'asset'],[1.7,'write'],[2.3,'pressure'],[5,'asset'],[11,'read']],
  '05.1': [[3,'meter',2],[6.5,'asset'],[8,'asset']],
  '05.2': [[.3,'asset']], '05.3': [[2.8,'pressure'],[4,'slot']],
  '06.1': [[1,'meter',3.6],[5,'pressure']], '06.2': [[1.6,'asset'],[4,'write'],[6.5,'write']],
  '06.3': [[2,'write'],[5,'pressure'],[8,'pair'],[9,'write'],[13,'slot'],[16,'write']],
  '07.1': [[6.6,'asset'],[8,'write']], '07.2': [[.5,'read'],[5.3,'write'],[8,'pressure']],
  '08.1': [[.4,'asset'],[4.6,'asset'],[11.2,'received']],
  '09.1': [[3,'received'],[6.4,'asset'],[8.5,'write'],[11.4,'asset'],[14,'send'],[15.5,'received']],
  '10.1': [[.4,'asset'],[5,'pressure'],[8.4,'asset']],
  '10.2': [[1,'send'],[2.3,'hit'],[5,'meter',5],[10,'pressure'],[14.6,'send'],[16,'hit'],[17.5,'reply'],[18.9,'received']],
  '10.3': [[1,'send'],[2.4,'hit'],[8,'send'],[9.4,'pressure'],[12,'typing'],[14.4,'received']],
  '11.1': [[.5,'meter',2],[6.8,'asset'],[7.6,'asset'],[8.4,'asset'],[10,'write']],
  '11.2': [[.4,'meter',3],[3.9,'hit'],[4.7,'hit'],[5.5,'hit'],[6.5,'pressure']],
  '11.3': [[.6,'meter',5],[5.6,'pressure'],[7,'typing']],
  '11.4': [[.6,'asset'],[5,'asset'],[6,'asset'],[7,'asset'],[12.5,'typing']],
  '12.1': [[.1,'asset']], '12.2': [[7.6,'asset'],[9.6,'asset'],[11.4,'asset'],[13.5,'asset'],[15.8,'asset']],
  '12.3': [[4.7,'tap'],[10,'received']],
};
function soundtrack(id: string, events: SoundCue[], paths = trips[id] ?? []): SoundCue[] {
  const sounds = [...events];
  for (const [at,,,reply] of paths) {
    sounds.push([at,reply ? 'reply' : 'packet'],[at + travel,'hit']);
  }
  return sounds.sort((a,b) => a[0] - b[0]);
}
export const orientation: Program = {
  cameraCuts: true,
  full: {
    file: 'system-design/00-what-is-system-design.md', title: 'What is System Design?', count: 26, seconds: 390,
    marks: {
      '01.2': [['Kita buka',4.8],['Tapi di',10.8]], '01.3': [['Merancang',5]],
      '02.1': [['Aplikasi',3],['Program',8.5],['Di awal',13.5]],
      '03.1': [['Untuk',3.5],['Mirip',11.5]], '04.1': [['Jadi',6.5]],
      '05.1': [['Satu server',3],['Kita jalankan',6.3]], '05.3': [['request baru',4.5]],
      '06.2': [['Kita tulis',2.8],['lalu salin',5.5],['Sebagian',8.3]],
      '06.3': [['Di database',1.8],['Proses',6],['Jadi waktu',9.5],['kita cek',13]],
      '07.1': [['Supaya',3.4],['kita simpan',6.6]], '07.2': [['Misalnya',4.8]],
      '08.1': [['Supaya',2.6],['Ini jaringan',10.2]], '09.1': [['Pembeli',3],['Server',6.4],['Program',11.4]],
      '10.1': [['Kalau database',4.8],['salah satu',7]], '10.2': [['Kalau responsnya',5],['Habis itu',14.6]],
      '10.3': [['Orang iseng',8],['jadi server',11.6]], '11.1': [['Satu database',4.6],['jadi datanya',7]],
      '11.2': [['jumlah request',4]], '11.3': [['supaya tim',4]], '11.4': [['aplikasinya',5],['Ini pilihan',11.8]],
      '12.2': [['Kita mulai',7.6],['lalu promo',9.6],['pesanan mulai',11.4],['saat ada',13.5],['dan akhirnya',15.8]],
      '12.3': [['Waktu katalog',3.7],['request',5],['response',9]],
    },
  },
  short: {
    file: 'system-design/00-peta-kelas.md', title: 'Saat satu server kewalahan', count: 5, seconds: 57,
    marks: {'01.1': [['Server',5.5]], '01.2': [['Kita jalankan',6.3]], '01.4': [['request baru',4.5]]},
  },
  terms,
  sounds: Object.fromEntries(Object.entries(cues).map(([id, events]) => [id, soundtrack(id, events)])),
  shortSounds: {
    '02.1': soundtrack('02.1', [[.4,'asset'],[2.8,'tap']], shortTrips['02.1']),
    '05.1': soundtrack('05.1', cues['05.1']!), '05.2': soundtrack('05.2', cues['05.2']!),
    '05.3': soundtrack('05.3', cues['05.3']!), '12.1': soundtrack('12.1', [], shortTrips['12.1']),
  },
};
