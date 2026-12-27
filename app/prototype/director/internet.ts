import type { Program, SoundCue } from './episode';

export const domain = 'visionstore.example';
export const oldIP = '192.0.2.10';
export const newIP = '192.0.2.20';
const saved = 10 * 60;
const switchAt = saved + 20;
const lifetime = 60;
const clock = (minutes: number) =>
  String(Math.floor(minutes / 60)).padStart(2, '0') + ':' + String(minutes % 60).padStart(2, '0');
export const migration = {
  saved: clock(saved), switchAt: clock(switchAt), expiry: clock(saved + lifetime),
  lowerBy: clock(switchAt - lifetime), remaining: saved + lifetime - switchAt,
  elapsedFraction: (switchAt - saved) / lifetime, ttl: lifetime / 60 + ' h', reduced: '60 s',
};

export const handshake = [
  { at: 5, reply: false, label: 'SYN', meaning: 'Connect' },
  { at: 7, reply: true, label: 'SYN + ACK', meaning: 'Ready' },
  { at: 9, reply: false, label: 'ACK', meaning: 'Confirmed' },
];
export const decision: [number, string, string][] = [
  [1.8, 'Decision', 'Lower TTL a day before, run old + new servers together'],
  [8, 'Why', 'Resolvers keep the old IP until TTL expires'],
  [13, 'Cost', 'Two servers during the switch, more DNS lookups'],
  [21, 'Guard', 'Shut down the old server only when its traffic reaches zero'],
];
const dig = 'dig +noall +answer github.com';
export const captures = {
  '05.1': { source: 'Terminal', command: dig },
  '05.2': { source: 'Terminal', command: dig },
  '05.3': { source: 'Terminal', command: 'curl -v https://github.com -o /dev/null' },
  '05.4': { source: 'DevTools', command: 'https://github.com/' },
};

export const migrationTiming = (short: boolean) => short
  ? { left: 2, oldAnswer: 5.3, alex: 1.3, andi: 5.5, until: 8.2 }
  : { left: 2.6, oldAnswer: 6, alex: 3.6, andi: 6.8, until: 10.4 };

function timelineSounds(short: boolean): Record<string, SoundCue[]> {
  const t = migrationTiming(short);
  return {
    '01.1': short ? [[.1, 'pair'], [3, 'slot'], [4.8, 'pressure']]
      : [[.1, 'asset'], [3, 'slot'], [6.8, 'pressure'], [9, 'received'], [11.6, 'pressure']],
    '04.3': short ? [[.1, 'asset'], [4.3, 'slot'], [6, 'pressure'], [9.5, 'typing']] : [[3.8, 'slot'], [5.5, 'typing']],
    '04.4': [[.3, 'slot'], [t.left, 'meter', 1.6], [t.oldAnswer, 'pressure']],
    '04.7': [[t.alex, 'received'], [t.andi, 'slot'], [t.until, 'typing']],
  };
}

export const internet: Program = {
  cameraCuts: true,
  inserts: captures,
  full: {
    file: 'system-design/02-how-the-internet-works.md',
    title: 'How the Internet Works', count: 31, seconds: 465,
    pauses: { '03.5': 3, '04.3': 3, '06.1': 3 },
    marks: {
      '01.1': [['saya pindahin', 3], ['lalu server', 6.8], ['Alex buka', 9], ['Andi buka', 11.6]],
      '01.2': [['Alamat', 3.1], ['Server barunya', 6.4], ['Tapi di log', 9.6], ['Di akhir', 15.5]],
      '02.1': [['Andi dan Alex', 6.4], ['Kita mundur', 8.7], ['sebelum', 12]],
      '02.2': [['visionstore.example', 1.2], ['lalu tekan', 4.8], ['Itu nama', 6], ['alamat IP', 11.8], ['192.0.2.10', 14.2]],
      '02.3': [['HP Andi', 3.2], ['Biasanya', 6.8], ['Google DNS', 11], ['Resolver yang', 13.4], ['lalu ngirim', 16.5]],
      '02.4': [['Time to Live', 6], ['satu jam', 9.2], ['Artinya', 10.5], ['memakainya', 14]],
      '02.5': [['Nanti', 2.6]],
      '03.1': [['Datanya', 3], ['router demi', 6.1], ['sampai', 9.4]],
      '03.2': [['HP Andi bilang', 5], ['server jawab', 7], ['HP Andi mengonfirmasi', 9], ['Tiga langkah', 11]],
      '03.3': [['Browser', 4.7], ['visionstore.example', 8], ['lalu isi', 11.5]],
      '03.4': [['GET /', 3], ['Server membalas', 6], ['HTML', 8], ['dan halaman', 10.3]],
      '03.5': [['TCP-nya gagal', 3], ['request GET', 4.5]],
      '03.6': [['Request HTTP', 1.1], ['Jadi kalau', 5.4], ['log server', 7.5], ['Ingat ini', 9.4]],
      '04.1': [['Jam sepuluh', 2.7], ['alamat server', 6], ['untuk satu jam', 9]],
      '04.2': [['saya ganti', 3], ['ujungnya dua puluh', 6.5], ['Lalu server', 9.4]],
      '04.3': [['TTL-nya', 3.8], ['Sampai jam', 5.5]],
      '04.4': [['empat puluh', 2.6], ['alamat server', 6], ['walaupun', 8.7]],
      '04.5': [['belum nyimpen', 2.1], ['nanya ulang', 4.8], ['dapat alamat', 6.5], ['dan Alex', 8.4]],
      '04.6': [['TCP', 3.2], ['Koneksinya', 6], ['request GET', 7.7], ['Makanya', 11]],
      '04.7': [['nggak langsung', 3.6], ['Setiap resolver', 6.8], ['sampai TTL', 10.4]],
      '05.1': [['terminal', 3], ['dig', 7.5], ['angka TTL', 11]],
      '05.2': [['Alamatnya', 3.7], ['TTL-nya', 5], ['Artinya', 6.4]],
      '05.3': [['Terhubung', 4.5], ['TLS', 8], ['GET /', 12.4], ['balasan', 14.6]],
      '05.4': [['DevTools', 2.3], ['Network', 3.5], ['Timing', 7], ['DNS Lookup', 9.2], ['Initial connection', 10.6], ['SSL', 12]],
      '05.5': [['Alamat IP', 6.3], ['Koneksinya', 8.5], ['Baru setelah', 10.5]],
      '06.1': [['enam puluh', 3.7], ['satu jam', 7.7], ['paling lambat', 9.2]],
      '06.2': [['satu jam sebelum', .7], ['Resolver yang', 3.5], ['baru nanya', 8], ['Setelah itu', 11], ['enam puluh', 14]],
      '06.3': [['turunkan TTL', 1.8], ['Alasannya', 8], ['Harga yang', 13], ['Pengamannya', 21]],
      '06.4': [['sepuluh ribu', 3.6], ['empat puluh', 8], ['sewa satu', 14]],
      '07.1': [['Kalau kalian', 2], ['Tulis', 9.8]],
      '07.2': [['Sneakers', 3], ['udah dihapus', 6], ['halaman kosong', 9], ['Siapa', 12.4], ['API and', 17]],
    },
  },
  short: {
    title: 'Satu alamat, dua tujuan', file: 'system-design/02-ttl.md', count: 4, seconds: 44,
    pauses: { '01.2': 3 },
    marks: {
      '01.1': [['Alex', 3], ['Andi', 4.8]],
      '01.2': [['selama satu jam', 4.3], ['Jam sepuluh lewat', 6], ['Sampai jam', 9.5]],
      '01.3': [['empat puluh', 2], ['masih bisa', 5.3]],
      '01.4': [['baru nyari', 1.3], ['Resolver Andi', 5.5], ['sampai', 8.2]],
    },
  },
  terms: [
    { shot: '02.3', name: 'DNS resolver', meaning: 'Finds the IP for a domain', at: 5.4, wideY: 563, tallY: 978 },
    { shot: '02.4', name: 'TTL', meaning: 'Time to Live', at: 4.9, wideY: 563, tallY: 978 },
    { shot: '03.2', name: 'TCP', meaning: 'Reliable connection', at: 4, wideY: 565, tallY: 948 },
    { shot: '03.3', name: 'TLS', meaning: 'Secures the connection', at: 3.5, wideY: 565, tallY: 948 },
  ],
  directions: {
    '01.1': 'Tunjuk HP Alex dulu, baru HP Andi.',
    '02.2': 'Baca “vision store titik example”, lalu IP per kelompok angka.',
    '02.4': 'Tekankan satu jam. Tunjuk jawaban yang disimpan resolver.',
    '03.2': 'Beri jeda di setiap langkah TCP.',
    '03.4': 'Baca GET / sebagai “get slash”.',
    '03.5': 'Tahan jawaban. Tunjuk langkah TCP.',
    '04.3': 'Tunjuk jam simpan. Beri waktu untuk menghitung.',
    '04.4': 'Ikuti sisa waktu dari 10.20 sampai 11.00.',
    '04.7': 'Tatap kamera, lalu tunjuk dua jawaban resolver.',
    '05.1': 'Rekam terminal terpisah. Jika TTL di bawah 10, tunggu habis lalu ulangi.',
    '05.2': 'Ulangi dig setelah beberapa detik. Bandingkan IP dan TTL.',
    '05.3': 'Tunjuk Connected, sertifikat, GET, lalu 200.',
    '05.4': 'Gunakan jendela Incognito baru. Network → dokumen utama → Timing.',
    '06.1': 'Beri waktu untuk menghitung kapan TTL harus diturunkan.',
    '06.3': 'Tatap kamera. Tunjuk keempat baris keputusan.',
  },
  sounds: {
    ...timelineSounds(false),
    '01.2': [[3.1, 'typing'], [6.4, 'slot'], [9.6, 'asset'], [12, 'typing']],
    '02.1': [[.1, 'asset'], [6.4, 'pair'], [8.7, 'meter', 2], [12, 'slot']],
    '02.2': [[1.2, 'typing'], [4.8, 'tap'], [6, 'slot'], [11.8, 'asset'], [14.2, 'typing']],
    '02.3': [[3.2, 'send'], [5.4, 'hit'], [11, 'slot'], [13.4, 'send'], [15, 'reply'], [16.5, 'reply'], [18.5, 'received']],
    '02.4': [[9.2, 'slot'], [10.5, 'write'], [14, 'meter', 2]],
    '02.5': [[.2, 'slot'], [2.6, 'typing']],
    '03.1': [[3, 'asset'], [6.1, 'packet'], [7.5, 'packet'], [9.4, 'packet'], [11, 'hit']],
    '03.2': [...handshake.flatMap(({at,reply}): SoundCue[] => [[at, reply ? 'reply' : 'send'],[at+1.4, 'hit']]), [11, 'received']],
    '03.3': [[4.7, 'asset'], [8, 'slot'], [11.5, 'received']],
    '03.4': [[3, 'send'], [5, 'hit'], [8, 'reply'], [10.3, 'received']],
    '03.5': [[3, 'pressure'], [4.5, 'typing']],
    '03.6': [[.1, 'pressure'], [1.1, 'slot'], [5.4, 'pressure'], [7.5, 'typing']],
    '04.1': [[2.7, 'slot'], [6, 'write'], [9, 'meter', 1.3]],
    '04.2': [[.1, 'meter', 2], [3, 'write'], [6.5, 'slot'], [9.4, 'pressure']],
    '04.5': [[.1, 'asset'], [2.1, 'slot'], [4.8, 'send'], [6.5, 'reply'], [8.4, 'send'], [10, 'received']],
    '04.6': [[3.2, 'send'], [6, 'pressure'], [7.7, 'slot'], [11, 'typing']],
    '05.1': [], '05.2': [], '05.3': [], '05.4': [],
    '05.5': [[6.3, 'slot'], [8.5, 'slot'], [10.5, 'typing']],
    '06.1': [[3.7, 'typing'], [7.7, 'slot'], [9.2, 'typing']],
    '06.2': [[.7, 'slot'], [3.5, 'meter', 4.5], [8, 'slot'], [11, 'reply'], [14, 'typing']],
    '06.3': decision.map(([at]) => [at, 'slot']),
    '06.4': [[3.6, 'asset'], [8, 'pressure'], [14, 'slot']],
    '07.1': [[2, 'typing'], [9.8, 'slot']],
    '07.2': [[3, 'slot'], [6, 'pressure'], [9, 'asset'], [12.4, 'typing'], [17, 'slot']],
  },
  shortSounds: timelineSounds(true),
};
