import { useEffect, useRef, useState } from 'react';
import type { OBSWebSocket } from 'obs-websocket-js/json';
import type { Beat } from './episode';
import { recordStatus, stepRecording, type Recording, type RecordingCommand } from './recording';
import { useTakes } from './useTakes';

async function withTimeout<T>(task: Promise<T>) {
  let timer: number | undefined;
  try {
    return await Promise.race([task, new Promise<never>((_, reject) => {
      timer = window.setTimeout(() => reject(new Error('OBS timeout')), 6000);
    })]);
  } finally {
    window.clearTimeout(timer);
  }
}

export function useRecorder(control: (command: RecordingCommand) => void, beats: Beat[], index: number, project: string) {
  const [enabled, setEnabled] = useState(false);
  const [status, setStatus] = useState<Recording>();
  const [waiting, setWaiting] = useState(false);
  const [finished, setFinished] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const client = useRef<OBSWebSocket | null>(null);
  const locked = useRef(false);
  const take = useRef<{ beat: string; index: number; ticket: string; save: typeof takes.save } | null>(null);
  const takes = useTakes(project, enabled);
  const beatId = beats[index]!.id;
  const live = status === 'live';
  const busy = waiting || !!takes.working;
  const active = live || status === 'paused';
  const owned = !!take.current;
  const canRecord = !!status && !busy && !finished && !takes.pending && (!active || owned);
  const activeControl = useRef<typeof control | null>(null);
  useEffect(() => {
    activeControl.current = enabled ? control : null;
  }, [control, enabled]);

  function lock(value: boolean) {
    locked.current = value;
    setWaiting(value);
  }

  function disconnect(message = '') {
    const obs = client.current;
    client.current = null;
    take.current = null;
    void obs?.disconnect();
    setStatus(undefined);
    setError(message);
    setFinished(false);
    setNotice('');
    lock(false);
  }

  useEffect(() => () => {
    const obs = client.current;
    client.current = null;
    void obs?.disconnect();
  }, []);

  function toggle() {
    if (busy || (enabled && active && owned)) return;
    if (!enabled) control({ beat: index });
    setEnabled(!enabled);
    setFinished(false);
    setNotice('');
  }

  function navigate(beat: number) {
    if (!enabled || locked.current || busy || active || !beats[beat]) return;
    setFinished(false);
    setNotice('');
    control({ beat });
  }

  async function saved(file: string | undefined, retake: boolean) {
    const completed = take.current;
    take.current = null;
    setStatus('idle');
    // StopRecord is asynchronous. Use the start captured when this take was armed.
    activeControl.current?.(retake && completed ? { beat: completed.index } : 'hold');
    if (!completed) return;
    setFinished(!retake);
    if (!file) {
      setError('OBS berhenti tanpa mengirim nama file. Cek folder rekaman asli.');
      return;
    }
    const ok = await completed.save({ beat: completed.beat, ticket: completed.ticket, file });
    setNotice(ok ? 'Beat ' + completed.beat + (retake ? ' · Siap rekam ulang. Tekan Spasi.' : ' tersimpan · Pilih Preview, Retake, atau Setujui.')
      : 'File asli di OBS · ' + file);
  }

  async function connect(port: number, password: string) {
    if (locked.current || client.current) return;
    lock(true);
    setError('');
    let obs: OBSWebSocket | undefined;
    try {
      const { OBSWebSocket, EventSubscription } = await import('obs-websocket-js/json');
      obs = new OBSWebSocket();
      client.current = obs;
      await withTimeout(obs.connect('ws://127.0.0.1:' + port, password, {
        eventSubscriptions: EventSubscription.Outputs,
      }));
      const state = await withTimeout(recordStatus(obs));
      if (client.current !== obs) return;
      setStatus(state);
      lock(false);
      obs.on('ConnectionClosed', () => {
        if (client.current !== obs) return;
        activeControl.current?.('hold');
        disconnect('Koneksi terputus. Cek rekaman di OBS sebelum lanjut.');
      });
      obs.on('RecordStateChanged', async ({ outputState, outputPath }) => {
        if (client.current !== obs || locked.current) return;
        if (outputState === 'OBS_WEBSOCKET_OUTPUT_STOPPED') {
          lock(true);
          try { await saved(outputPath?.split(/[\\/]/).pop(), false); }
          finally { if (obs === client.current) lock(false); }
        } else if (outputState === 'OBS_WEBSOCKET_OUTPUT_PAUSED') {
          activeControl.current?.('hold');
          setStatus('paused');
        } else if (outputState === 'OBS_WEBSOCKET_OUTPUT_STARTED' || outputState === 'OBS_WEBSOCKET_OUTPUT_RESUMED') {
          setNotice('');
          setFinished(false);
          setStatus('live');
        }
      });
    } catch (cause) {
      if (obs && client.current !== obs) return;
      disconnect((cause as { code?: number }).code === 4009
        ? 'Password WebSocket salah. Cek Show Connect Info di OBS.'
        : 'Gagal terhubung. Cek OBS, port, dan Enable WebSocket server.');
    }
  }

  async function perform(command: 'press' | 'stop' | 'retake') {
    const obs = client.current;
    if (!enabled || !obs || !status || busy || locked.current || (active && !owned)) return;
    if (command === 'press' && !canRecord) return;
    if (status === 'idle' && command !== 'press') return;
    const action = command === 'press' ? 'press' : 'stop';
    lock(true);
    setError('');
    setNotice('');
    try {
      if (status === 'idle') {
        const ticket = await takes.arm(beatId);
        if (!ticket || obs !== client.current) return;
        take.current = { beat: beatId, index, ticket, save: takes.save };
      }
      const result = await withTimeout(stepRecording(obs, status, action));
      if (obs !== client.current) return;
      setStatus(result.status);
      if (!result.changed) {
        if (status === 'idle' || result.status === 'idle') take.current = null;
        control('hold');
        setFinished(false);
        setError('Status berubah di OBS. Cek indikator sebelum melanjutkan.');
      } else if (result.status === 'idle') {
        await saved(result.file, command === 'retake');
      } else {
        control(status === 'paused' ? 'resume' : 'play');
      }
    } catch {
      if (obs !== client.current) return;
      try {
        const current = await withTimeout(recordStatus(obs));
        if (obs !== client.current) return;
        setStatus(current);
        if (current === 'idle') take.current = null;
        if (current !== 'live') control('hold');
        setError(action === 'stop' || status === 'live'
          ? 'OBS belum mengonfirmasi penyimpanan. Cek file asli di OBS.'
          : current === 'live'
          ? 'OBS masih merekam. Cek status rekaman di OBS.'
          : 'Perintah gagal. Cek OBS lalu coba lagi. Beat belum berganti.');
      } catch {
        if (obs !== client.current) return;
        control('hold');
        disconnect('OBS tidak merespons. Cek rekaman langsung di OBS.');
      }
    } finally {
      if (obs === client.current) lock(false);
    }
  }

  const label = takes.working === 'save' ? 'Menyimpan take…' : busy ? 'Memproses…' : !status ? 'Hubungkan OBS'
    : active && !owned ? 'Rekaman di luar Director' : live ? 'Simpan Beat ' + beatId
    : finished ? 'Tinjau Beat ' + beatId : status === 'paused' ? 'Lanjut rekaman' : 'Rekam Beat ' + beatId;
  return {
    enabled, status, live, active, busy, owned, canRecord, finished, error, notice, label, toggle, connect, navigate, takes,
    disconnect: () => { if (!busy && !active) disconnect(); },
    press: () => perform('press'), stop: () => perform('stop'),
    retake: () => active ? perform('retake') : navigate(index),
  };
}
