import { useRef, useState } from 'react';
import type { Beat } from './episode';
import type { useRecorder } from './useRecorder';

type Recorder = ReturnType<typeof useRecorder>;

export function BeatTakes({ recorder, beats, index }: { recorder: Recorder; beats: Beat[]; index: number }) {
  const { takes, navigate, active, busy, owned } = recorder;
  const { library, selection, pending } = takes;
  // Use the script beat ID even when a short cut reuses a different full-length shot.
  const beat = beats[index]!;
  const ids = beats.map(b => b.id);
  const count = ids.filter(id => library.approved[id]).length;
  // A review must not jump over a missing narration block. Retakes can arrive out of order.
  const recorded = new Set(library.takes.map(t => t.beat));
  const resumeAt = ids.findIndex(id => !recorded.has(id));
  const reviewIds = resumeAt === -1 ? ids : ids.slice(0, resumeAt);
  const through = reviewIds.at(-1);
  const review = library.review;
  const current = library.takes.filter(t => t.beat === beat.id);
  const approved = library.approved[beat.id];
  const selected = current.find(t => t.id === (selection[beat.id] ?? approved)) ?? current.at(-1);
  const next = beats[index + 1];
  const dialog = useRef<HTMLDialogElement>(null);
  const [preview, setPreview] = useState('');
  const disabled = busy || active;

  function show(file: string) {
    setPreview(file);
    dialog.current?.showModal();
  }

  async function approve() {
    if (!selected || disabled) return;
    const saved = await takes.approve(beat.id, selected.id);
    if (saved && next) navigate(index + 1);
  }

  return <section className="dr-takes" aria-label="Rekaman per beat">
    <div className="dr-take-row">
      <strong>Rekaman per beat</strong>
      <span>{ids.filter(id => recorded.has(id)).length}/{beats.length} direkam</span>
      <span>{count}/{beats.length} disetujui</span>
      <div className="dr-take-beats">
        {beats.map((b, i) => {
          const ok = !!library.approved[b.id];
          const hasTake = recorded.has(b.id);
          const state = ok ? 'disetujui' : hasTake ? 'perlu ditinjau' : 'belum direkam';
          return <button key={b.id} disabled={disabled} title={b.title + ' · ' + b.speech.slice(0, 76) + '…'}
            aria-label={'Rekaman beat ' + b.id + ' · ' + state} aria-current={beat.id === b.id}
            data-state={ok ? 'approved' : hasTake ? 'review' : 'empty'}
            onClick={() => navigate(i)}>{ok ? '✓ ' : hasTake ? '● ' : ''}{b.id}</button>;
        })}
      </div>
      {resumeAt >= 0 && recorded.size > 0 && <button disabled={disabled || !!pending}
        title="Siapkan beat pertama yang belum direkam tanpa memulai OBS"
        onClick={() => navigate(resumeAt)}>Lanjut dari {ids[resumeAt]} →</button>}
      <button disabled={disabled || !through || !!pending}
        title={through ? 'Gunakan take yang disetujui atau take terbaru jika belum disetujui.'
          : 'Rekam beat pertama untuk membuat video review.'}
        onClick={() => void takes.exportReview(reviewIds)}>
        {takes.working === 'review' ? 'Menyiapkan review…' : 'Export Sementara' + (through ? ' · sampai ' + through : '')}
      </button>
      <button className="dr-primary" disabled={disabled || count !== ids.length || !!pending}
        title="Gabungkan satu take yang disetujui untuk setiap beat sesuai urutan naskah"
        onClick={() => void takes.exportEpisode(ids)}>
        {takes.working === 'export' ? 'Menggabungkan…' : 'Export Episode'}
      </button>
    </div>
    {through && <div className="dr-review-note">
      Review {ids[0]}–{through} memakai take yang disetujui. Untuk beat yang belum disetujui, dipakai take terbaru.
      {resumeAt >= 0 && ids.slice(resumeAt + 1).some(id => recorded.has(id)) &&
        ' Rekam ' + ids[resumeAt] + ' dulu agar beat setelahnya ikut dalam review.'}
    </div>}
    <div className="dr-take-row">
      <strong>Beat {beat.id} · {beat.title}</strong>
      {selected ? <>
        <select aria-label="Pilih take" value={selected.id} disabled={disabled}
          onChange={e => { takes.select(beat.id, e.target.value); e.target.blur(); }}>
          {current.map(t => <option key={t.id} value={t.id}>
            Take {t.number}{t.id === approved ? ' · Disetujui' : ''}
          </option>)}
        </select>
        <button disabled={disabled} onClick={() => show(selected.file)}>▶ Preview</button>
      </> : <span>{active && owned ? 'Take pertama' : 'Belum ada take'}</span>}
      <button disabled={busy || (active && !owned) || !!pending || (!selected && !active)}
        onClick={recorder.retake} title={'Kembali ke ' + beat.id + ' dan tunggu Spasi. Take sebelumnya tetap tersimpan.'}>
        ↻ Retake Beat {beat.id} (R)
      </button>
      <button disabled={disabled || !selected || !!pending} onClick={() => void approve()}>
        {next ? 'Setujui & Lanjut ke ' + next.id + ' →' : 'Setujui Beat'}
      </button>
      <span>{active && !owned ? 'Selesaikan rekaman eksternal di OBS dulu.'
        : active ? 'Spasi menyimpan satu blok narasi ini.'
        : selected && approved && approved !== selected.id ? 'Ekspor tetap memakai take yang disetujui sebelumnya.'
        : selected && !approved ? 'Tinjau take ini sebelum melanjutkan.' : 'Satu file per beat. Semua take tetap tersimpan.'}</span>
    </div>
    {(takes.error || (pending && !busy)) && <div role="alert" className="dr-take-row dr-rec-error">
      {takes.error || 'Ada take yang belum selesai disimpan.'}
      {pending ? <>
        <span>Beat {pending.beat} · {pending.file}</span>
        <button disabled={disabled} onClick={() => void takes.save(pending)}>Coba simpan lagi</button>
        <button disabled={disabled} onClick={takes.skipPending}>Lewati · file asli tetap di OBS</button>
      </> : <button disabled={disabled} onClick={() => void takes.reload()}>Muat ulang</button>}
    </div>}
    {review && <div className="dr-take-row dr-rec-notice">
      <button disabled={disabled} onClick={() => show(review.file)}>▶ Preview sementara · sampai {review.through}</button>
      <span>Disimpan di <code>recordings/{takes.project}/{review.file}</code></span>
    </div>}
    {library.exported && <div className="dr-take-row dr-rec-notice">
      <button disabled={disabled} onClick={() => show(library.exported!)}>▶ Preview episode</button>
      <span>Disimpan di <code>recordings/{takes.project}/{library.exported}</code></span>
    </div>}
    <dialog ref={dialog} onClose={() => setPreview('')} aria-label="Preview rekaman">
      <div className="dr-take-row">
        <strong>{preview === library.exported ? 'Hasil ekspor' : preview === review?.file
          ? 'Review sampai ' + review.through : 'Beat ' + beat.id + ' · Take ' + selected?.number}</strong>
        <button onClick={() => dialog.current?.close()}>Tutup ✕</button>
      </div>
      {preview && <video key={preview} crossOrigin="anonymous" controls autoPlay playsInline src={takes.url + '/' + preview}/>}
    </dialog>
  </section>;
}
