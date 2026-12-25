import { useEffect, useRef, useState } from 'react';
import type { OBSWebSocket } from 'obs-websocket-js/json';
import { recordStatus, stepRecording, type Recording, type RecordingAction, type RecordingCommand } from './recording';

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

export function useRecorder(control: (command: RecordingCommand) => void, last: boolean) {
  const [enabled, setEnabled] = useState(false);
  const [status, setStatus] = useState<Recording>();
  const [busy, setBusy] = useState(false);
  const [finished, setFinished] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const client = useRef<OBSWebSocket | null>(null);
  const locked = useRef(false);
  const playingBeat = useRef(false);
  const live = status === 'live';
  // The socket outlives Recording Mode. External events must not pause rehearsals.
  const activeControl = useRef<typeof control | null>(null);
  useEffect(() => {
    activeControl.current = enabled ? control : null;
  }, [control, enabled]);

  function lock(value: boolean) {
    locked.current = value;
    setBusy(value);
  }

  function disconnect(message = '') {
    const obs = client.current;
    client.current = null;
    playingBeat.current = false;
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
    if (locked.current || (enabled && live)) return;
    if (!enabled) control('prepare');
    setEnabled(!enabled);
    setFinished(false);
    setNotice('');
  }

  function navigate(beat: number) {
    if (!enabled || locked.current || live) return;
    playingBeat.current = false;
    setFinished(false);
    setNotice('');
    control({ beat });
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
      const lost = () => {
        if (client.current !== obs) return;
        activeControl.current?.('hold');
        disconnect('Koneksi terputus. Cek rekaman di OBS sebelum lanjut.');
      };
      obs.on('ConnectionClosed', lost);
      // Also reflect changes made with OBS hotkeys, without skipping any beats.
      obs.on('RecordStateChanged', ({ outputState }) => {
        if (client.current !== obs || locked.current) return;
        if (outputState === 'OBS_WEBSOCKET_OUTPUT_STOPPED') {
          playingBeat.current = false;
          activeControl.current?.('hold');
          setStatus('idle');
          setFinished(false);
        } else if (outputState === 'OBS_WEBSOCKET_OUTPUT_PAUSED') {
          playingBeat.current = false;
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

  async function perform(action: RecordingAction) {
    const obs = client.current;
    if (!enabled || !obs || !status || locked.current || (finished && action === 'toggle')) return;
    lock(true);
    setError('');
    setNotice('');
    try {
      const result = await withTimeout(stepRecording(obs, status, action));
      if (obs !== client.current) return;
      setStatus(result.status);
      if (!result.changed) {
        playingBeat.current = false;
        control('hold');
        setFinished(false);
        setError('Status berubah di OBS. Cek indikator sebelum melanjutkan.');
      } else if (action !== 'toggle') {
        playingBeat.current = false;
        setFinished(false);
        control(action === 'new' ? { beat: 0 } : 'hold');
        const saved = result.file ? 'Tersimpan · ' + result.file : status === 'idle' ? '' : 'Rekaman berhenti.';
        setNotice(action === 'new' ? saved + ' Take baru siap · Spasi untuk mulai.' : saved);
      } else if (result.status === 'live') {
        playingBeat.current = true;
        control('play');
      } else {
        // Attaching to an existing OBS recording must not skip the first beat.
        control(playingBeat.current && !last ? 'advance' : 'hold');
        setFinished(playingBeat.current && last);
        playingBeat.current = false;
      }
    } catch {
      if (obs !== client.current) return;
      try {
        const current = await withTimeout(recordStatus(obs));
        if (obs !== client.current) return;
        setStatus(current);
        if (current !== 'live') {
          playingBeat.current = false;
          control('hold');
        }
        if (current !== 'paused') setFinished(false);
        setError(action !== 'toggle'
          ? 'OBS belum mengonfirmasi penyimpanan. Cek rekaman di OBS. Beat belum berganti.'
          : current === 'live'
          ? 'OBS masih merekam. Cek tombol Pause dan encoder rekaman di OBS.'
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

  const label = busy ? 'Menunggu OBS…' : !status ? 'Hubungkan OBS' : live ? 'Jeda rekaman'
    : finished ? 'Beat terakhir selesai' : status === 'idle' ? 'Mulai rekaman' : 'Lanjut rekaman';
  return {
    enabled, status, live, busy, finished, error, notice, label, toggle, connect, navigate,
    disconnect: () => { if (!locked.current && !live) disconnect(); },
    press: () => perform('toggle'), stop: () => perform('stop'), newTake: () => perform('new'),
  };
}
