// All frames derive from the original snapshot, including after a backwards seek.
export const legMs = 1800;
export const duration = 4 * legMs;

export function orderAt(initial: number, time: number) {
  const rejected = initial + 1 > 100;
  const committed = time >= 2 * legMs;
  const finished = time >= duration;
  const leg = Math.min(3, Math.floor(time / legMs));
  const used = committed && !rejected ? initial + 1 : initial;
  const status =
    used >= 100
      ? 'Penuh'
      : used >= 95
        ? 'Hampir penuh'
        : used >= 85
          ? 'Kritis'
          : used >= 60
            ? 'Waspada'
            : 'Normal';
  const messages = [
    'Budi mengirim pesanan',
    'Server meminta database menyimpan pesanan',
    rejected ? 'Ruang tidak cukup. Database menolak pesanan.' : 'Pesanan tersimpan. Satu blok terpakai.',
    'Server mengirim hasil ke perangkat Budi',
    rejected ? 'Pesanan gagal disimpan' : 'Pesanan berhasil disimpan',
  ];
  return { leg, used, status, finished, rejected, committed, message: messages[finished ? 4 : leg]! };
}
