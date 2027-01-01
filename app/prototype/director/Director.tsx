'use client';

import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { initial, position, type Program, type Beat, type Timeline } from './episode';
import { directionFor, phrasesFor } from './narration';
import { Chalkboard, type Drawing } from './Chalkboard';
import { Film } from './Film';
import { useSoundtrack } from './soundtrack';
import { useRecorder } from './useRecorder';
import { BeatTakes } from './BeatTakes';
import { recordingTimeline, type RecordingCommand } from './recording';
import { catalog, episodeIds, episodeName, episodeURL, type EpisodeId } from './catalog';
import { stages } from './stages';
import { presentationFor } from './hybrid';

const noTerms = [] as const;
const format = (s: number) =>
  String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const duration = (beats: Beat[]) => {
  const last = beats.at(-1)!;
  return last.start + last.seconds;
};
type Mode = 'presenter' | 'output' | 'browser';
type Action = RecordingCommand | 'prev' | 'next' | 'toggle' | 'replay' | 'auto' | 'portrait' | 'reset' | 'short' | 'full' | number | { seek: number } | { rate: number };

type Playback = Timeline & { short: boolean };
const start: Playback = { ...initial, short: false };
const relayURL = (key: string) => 'http://127.0.0.1:3217/' + key;
const volumeKey = 'scale-lab-effects-volume';
const defaultVolume = 200;
function safeVolume(value: number) {
  return Number.isFinite(value) ? Math.min(350, Math.max(0, value)) : defaultVolume;
}
const relayKey = 'scale-lab-obs-source';
const prompterKey = 'scale-lab-teleprompter';

function SoundButton({ label, enabled, shortcut, toggle }: {
  label: string;
  enabled: boolean;
  shortcut: string;
  toggle: () => void;
}) {
  return (
    <button
      className="dr-sound"
      aria-label={label}
      aria-pressed={enabled}
      onClick={toggle}
      title={`${enabled ? 'Matikan' : 'Activekan'} ${label.toLowerCase()} (${shortcut})`}
    >
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9h4l5-4v14l-5-4H3Z" fill="currentColor" />
        <path d={enabled ? 'M16 9q3 3 0 6M19 5q6 7 0 14' : 'M16 9l6 6m0-6-6 6'} />
      </svg>
      {label} {enabled ? 'active' : 'mati'}
    </button>
  );
}

export function Director({ id, full, short }: { id: EpisodeId; full: Beat[]; short: Beat[] }) {
  const [mode, setMode] = useState<Mode>();
  const [clean, setClean] = useState(false);
  const [timeline, setTimeline] = useState(start);
  const [now, setNow] = useState(0);
  const [size, setSize] = useState(26);
  const [prompter, setPrompter] = useState(false);
  const [showConnection, setShowConnection] = useState(false);
  const [connected, setConnected] = useState(false);
  const [warning, setWarning] = useState('');
  const [volume, setVolume] = useState(defaultVolume);
  const [monitor, setMonitor] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [sourceKey, setSourceKey] = useState('');
  const [relayStatus, setRelayStatus] = useState('');
  const pending = useRef(Promise.resolve());
  const channel = useRef<BroadcastChannel | null>(null);
  const session = useRef('');
  const output = useRef<Window | null>(null);
  const latest = useRef(start);
  const [drawing, setDrawing] = useState<Drawing | null>(null);
  const lastDrawing = useRef<Drawing | null>(null);
  function annotate(value: Drawing | null) {
    lastDrawing.current = value;
    setDrawing(value);
    channel.current?.postMessage({ type: 'drawing', drawing: value });
  }
  const beats = timeline.short ? short : full;
  const { beat, index, elapsed, ended, running } = position(beats, timeline, now);
  const offset = beat.start - beats[timeline.index]!.start;
  const program: Program = catalog[id];
  const cut = timeline.short ? program.short : program.full;
  const terms = timeline.short ? noTerms : program.terms;
  const introductions = useMemo(() => terms.filter(item => item.shot === beat.shot), [terms, beat.shot]);
  const localAudio = mode === 'presenter' && (sourceKey ? monitor : soundOn);
  const prepareSound = useSoundtrack(
    program, introductions, beat.shot, timeline, offset, running, timeline.short,
    localAudio || (mode === 'browser' && connected && soundOn), volume,
  );
  const toggleSound = useCallback(() => {
    if (!sourceKey && !soundOn) prepareSound();
    setSoundOn(!soundOn);
  }, [sourceKey, soundOn, prepareSound]);
  const toggleMonitor = useCallback(() => {
    if (!monitor) prepareSound();
    setMonitor(!monitor);
  }, [monitor, prepareSound]);
  const next = beats[index + 1];
  const wide = !timeline.portrait;
  const presentation = presentationFor(beat, timeline.portrait);
  const classroom = wide || beats.some((item) => item.presentation !== 'Visual');
  const board = (classroom || prompter || !!drawing) && presentation !== 'Instructor';
  const marks = drawing?.beat === beat.id ? drawing.marks : [];
  const insert = program.inserts?.[beat.shot];
  const manualCamera = wide && program.cameraCuts && beat.presentation === 'Instructor';
  function sourceFor(item: Beat) {
    const capture = program.inserts?.[item.shot];
    if (capture) return capture.source + ' · terpisah';
    if (wide && program.cameraCuts && item.presentation === 'Instructor') return 'Kamera / Hybrid';
    return presentationFor(item, timeline.portrait);
  }
  const sourceCue = sourceFor(beat);
  const phrases = useMemo(() => phrasesFor(beat, cut, introductions), [beat, cut, introductions]);
  const pause = cut.pauses?.[beat.id] ?? 0;
  const speechEnd = beat.seconds - pause;
  const waiting = elapsed >= speechEnd;
  const group = beats.filter((b) => b.scene === beat.scene);

  useEffect(() => {
    const hash = new URLSearchParams(location.hash.slice(1));
    const source = hash.get('source');
    if (source) {
      setMode('browser');
      const url = relayURL(source);
      let stream: EventSource;
      let retry: number;
      function connect() {
        stream = new EventSource(url);
        stream.onerror = () => {
          setSoundOn(false);
          // Chromium can close the stream permanently if OBS starts before the relay.
          stream.close();
          retry = window.setTimeout(connect, 2000);
        };
        stream.onmessage = receive;
      }
      function receive(event: MessageEvent) {
        const data = JSON.parse(event.data) as { id: EpisodeId; timeline: Playback; soundOn?: boolean; volume?: number; drawing?: Drawing | null };
        if (!episodeIds.includes(data.id)) return;
        if (data.id !== id) {
          stream.close();
          location.replace(episodeURL(data.id) + location.hash);
          return;
        }
        const playback = data.timeline;
        if (!(playback.short ? short : full)[playback.index]) return;
        flushSync(() => {
          setNow(Date.now());
          setSoundOn(data.soundOn === true);
          setVolume(safeVolume(data.volume ?? defaultVolume));
          setDrawing(data.drawing ?? null);
          // Changing volume or drawing must not restart the current cue in OBS.
          setTimeline((prev) => JSON.stringify(prev) === JSON.stringify(playback) ? prev : playback);
          setConnected(true);
        });
      }
      connect();
      return () => {
        window.clearTimeout(retry);
        stream.close();
      };
    }
    const token = hash.get('obs');
    if (!token) {
      setSourceKey(sessionStorage.getItem(relayKey) ?? '');
      setPrompter(sessionStorage.getItem(prompterKey) === 'on');
      setVolume(safeVolume(Number(localStorage.getItem(volumeKey) ?? defaultVolume)));
    }
    session.current = token || crypto.getRandomValues(new Uint32Array(4)).join('-');
    if (!token && new URLSearchParams(location.search).get('cut') === 'short') {
      latest.current = { ...start, short: true, portrait: true };
      setTimeline(latest.current);
    }
    setMode(token ? 'output' : 'presenter');
    if (!('BroadcastChannel' in window)) {
      setWarning('Gunakan H untuk merekam di satu layar.');
      return;
    }
    const bus = new BroadcastChannel('scale-lab-' + session.current);
    channel.current = bus;
    bus.onmessage = ({ data }) => {
      if (token && data.type === 'drawing') {
        setDrawing(data.drawing);
      } else if (token && data.type === 'sync') {
        // Commit the incoming command before the output window's next paint.
        flushSync(() => {
          setNow(Date.now());
          setTimeline(data.timeline);
          setDrawing(data.drawing ?? null);
          setConnected(true);
        });
      } else if (!token && data.type === 'ready') {
        setConnected(true);
        bus.postMessage({ type: 'sync', timeline: latest.current, drawing: lastDrawing.current });
      }
    };
    if (token) {
      document.title = 'Scale Lab · OBS ' + id;
      bus.postMessage({ type: 'ready' });
    }
    const poll = setInterval(() => {
      if (output.current?.closed) setConnected(false);
    }, 600);
    return () => {
      clearInterval(poll);
      bus.close();
    };
  }, [id, full, short]);

  useEffect(() => {
    if (mode === 'presenter') sessionStorage.setItem(prompterKey, prompter ? 'on' : 'off');
  }, [mode, prompter]);

  useEffect(() => {
    if (mode !== 'presenter' || !sourceKey) return;
    // OBS animates locally. Send completed marks, never individual pointer moves.
    let active = true;
    const controller = new AbortController();
    let retry: number;
    function publish() {
      pending.current = pending.current.then(async () => {
        if (!active) return;
        try {
          const response = await fetch(relayURL(sourceKey), {
            method: 'POST', body: JSON.stringify({ id, timeline, soundOn, volume, drawing }), signal: controller.signal,
          });
          if (!response.ok) throw new Error('OBS relay');
          if (!active) return;
          const clients = response.headers.get('X-Source-Clients');
          setRelayStatus(clients === null ? 'Relay siap' : clients === '0' ? 'Menunggu Browser Source' : 'Layar terhubung');
          // Repopulate an empty relay after restart, even while preparing a beat.
          retry = window.setTimeout(publish, 5000);
        } catch {
          if (!active) return;
          setRelayStatus('Jalankan npm run obs di terminal kedua');
          retry = window.setTimeout(publish, 3000);
        }
      });
    }
    publish();
    return () => {
      active = false;
      controller.abort();
      window.clearTimeout(retry);
    };
  }, [mode, sourceKey, timeline, id, soundOn, volume, drawing]);

  function disconnectSource() {
    const current = position(beats, timeline, Date.now());
    const paused = { ...timeline, index: current.index, elapsed: current.elapsed, since: null };
    // Replace the relay's cached command too, so reconnecting cannot replay old cues.
    void fetch(relayURL(sourceKey), {
      method: 'POST', body: JSON.stringify({ id, timeline: paused, soundOn: false }), keepalive: true,
    }).catch(() => {});
    sessionStorage.removeItem(relayKey);
    setSourceKey('');
    setMonitor(false);
    setRelayStatus('');
    setWarning('');
    if (soundOn) prepareSound();
  }

  async function copySource() {
    const key = sourceKey || crypto.randomUUID();
    const url = location.origin + episodeURL(id) + '#source=' + key;
    sessionStorage.setItem(relayKey, key);
    setSourceKey(key);
    try {
      await navigator.clipboard.writeText(url);
      setWarning('URL disalin. Tempel di OBS → Browser Source.');
    } catch {
      window.prompt('Salin URL ini ke OBS → Browser Source', url);
    }
  }

  const action = useCallback(
    (command: Action) => {
      const at = Date.now();
      const previous = latest.current;
      const current = position(beats, previous, at);
      const state: Playback = {
        ...previous,
        index: current.index,
        elapsed: current.elapsed,
        since: current.running ? at : null,
      };
      if (command === 'resume' || command === 'play' || command === 'hold' ||
          (typeof command === 'object' && 'beat' in command)) {
        Object.assign(state, recordingTimeline(state, command, at));
      } else if (command === 'short' || command === 'full') {
        const isShort = command === 'short';
        Object.assign(state, start, { short: isShort, portrait: isShort, auto: previous.auto, rate: previous.rate });
        const url = new URL(location.href);
        if (isShort) url.searchParams.set('cut', 'short');
        else url.searchParams.delete('cut');
        history.replaceState(null, '', url);
      } else if (typeof command === 'object' && 'rate' in command) {
        state.rate = command.rate;
      } else if (command === 'auto') {
        state.auto = !state.auto;
        if (current.ended && state.auto && state.index < beats.length - 1) {
          state.index++;
          state.elapsed = 0;
        }
      } else if (command === 'portrait') state.portrait = !state.portrait;
      else if (command === 'toggle' && !current.ended) state.since = current.running ? null : at;
      else {
        let target = current.index;
        if (typeof command === 'number') target = command;
        if (command === 'reset') target = 0;
        if (command === 'prev') target--;
        if (command === 'next' || command === 'toggle') target++;
        if (target < 0 || target >= beats.length) return;
        state.index = target;
        // Manual navigation cues the beat. Only an explicit phrase or bubble preview plays immediately.
        const preview = typeof command === 'object' && 'seek' in command;
        state.elapsed = preview ? command.seek : 0;
        state.since = preview ? at : null;
      }
      const keepMarks = command === 'toggle' || command === 'auto' || command === 'hold' || (typeof command === 'object' && 'rate' in command);
      if (lastDrawing.current && (!keepMarks || state.index !== current.index)) {
        lastDrawing.current = null;
        setDrawing(null);
      }
      latest.current = state;
      channel.current?.postMessage({ type: 'sync', timeline: state, drawing: lastDrawing.current });
      setTimeline(state);
      setNow(at);
      if (localAudio && state.since !== null) prepareSound();
    },
    [beats, localAudio, prepareSound],
  );

  const project = id + (timeline.short ? '-short' : '-full') + (wide ? '-wide' : '-tall') + '-beats';
  const recorder = useRecorder(action, beats, index, project);
  const recordingMode = recorder.enabled;
  const recordDisabled = !recorder.canRecord;
  function toggleRecordingMode() {
    if (!recordingMode) setPrompter(true);
    setShowConnection(false);
    recorder.toggle();
  }
  const externalRecording = recorder.active && !recorder.owned;
  const stopHint = externalRecording ? 'Hentikan rekaman langsung di OBS.'
    : !recordingMode ? 'Masuk Recording Mode dan mulai rekaman dari Director.'
    : !recorder.active ? 'Mulai rekaman beat untuk mengaktifkan tombol ini.'
    : 'Hentikan rekaman dan simpan take sampai posisi sekarang.';
  const stopButton = (
    <button className="dr-stop" aria-label="Stop Recording" title={stopHint}
      disabled={!recordingMode || recorder.busy || !recorder.active || !recorder.owned}
      onClick={recorder.stop}>
      ■ Stop Recording
    </button>
  );
  const navigationLocked = recordingMode && (recorder.active || recorder.busy);
  const chooseBeat = recordingMode ? recorder.navigate : action;
  const obsLabel = recorder.live ? '● OBS merekam' : recorder.status === 'paused' ? 'Ⅱ OBS dijeda'
    : recorder.status ? 'OBS terhubung' : 'OBS belum terhubung';

  useEffect(() => {
    // Only the presenter needs periodic progress and narration updates.
    if (!running || mode !== 'presenter') return;
    const timer = setInterval(() => setNow(Date.now()), 80);
    return () => clearInterval(timer);
  }, [running, mode]);

  useEffect(() => {
    if (!running || timeline.since === null) return;
    // Both windows target the same absolute beat boundary, even after a seek.
    const deadline = timeline.since + Math.floor((offset + beat.seconds - timeline.elapsed) * 1000 / timeline.rate) + 1;
    let timer: number;
    const tick = () => {
      const remaining = deadline - Date.now();
      if (remaining > 0) {
        timer = window.setTimeout(tick, Math.ceil(remaining));
        return;
      }
      flushSync(() => setNow(Date.now()));
    };
    timer = window.setTimeout(tick, Math.max(0, Math.ceil(deadline - Date.now())));
    return () => window.clearTimeout(timer);
  }, [running, timeline, offset, beat]);
  useEffect(() => {
    if (mode !== 'presenter') return;
    const key = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || document.querySelector('.dr-takes dialog[open]')) return;
      if (e.target instanceof HTMLSelectElement || e.target instanceof HTMLInputElement) return;
      if (recordingMode && !['s', 'l'].includes(e.key.toLowerCase())) {
        const key = e.key.toLowerCase();
        if (![' ', 'arrowleft', 'arrowright', 'r'].includes(key)) return;
        e.preventDefault();
        if (e.repeat) return;
        if (key === ' ') void recorder.press();
        else if (key === 'arrowleft' && index > 0) recorder.navigate(index - 1);
        else if (key === 'arrowright' && next) recorder.navigate(index + 1);
        else if (key === 'r' && !recorder.takes.pending) void recorder.retake();
        return;
      }
      if (e.repeat) return;
      switch (e.key.toLowerCase()) {
        case 'arrowleft':
          action('prev');
          break;
        case 'arrowright':
          action('next');
          break;
        case ' ':
          action('toggle');
          break;
        case 'r':
          action('replay');
          break;
        case 's':
          toggleSound();
          break;
        case 'l':
          if (!sourceKey) return;
          toggleMonitor();
          break;
        case 'h':
          setClean((v) => !v);
          break;
        case 't':
          if (clean) return;
          setPrompter((v) => !v);
          break;
        case 'escape':
          if (clean) setClean(false);
          else setPrompter(false);
          break;
        default:
          return;
      }
      e.preventDefault();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [action, mode, toggleSound, sourceKey, toggleMonitor, clean, recordingMode, recorder.press, recorder.navigate, recorder.retake, recorder.takes.pending, index, next]);

  function openOutput() {
    if (output.current && !output.current.closed) {
      output.current.focus();
      return;
    }
    const url = new URL(location.href);
    url.hash = 'obs=' + session.current;
    output.current = window.open(
      url.href,
      '_blank',
      timeline.portrait ? 'popup,width=540,height=960' : 'popup,width=1280,height=720',
    );
    setWarning(output.current ? '' : 'Izinkan pop-up atau tekan H untuk merekam di satu layar.');
  }
  if (!mode || (mode !== 'presenter' && !connected)) return null;
  const film = (
    <>
      <Film
        Stage={stages[id]}
        terms={terms}
        beat={beat}
        short={timeline.short}
        offset={offset}
        running={running}
        portrait={timeline.portrait}
        timeline={timeline}
      />
      {board && (
        <Chalkboard
          key={beat.id + String(timeline.portrait)}
          portrait={timeline.portrait}
          editable={mode === 'presenter' && !clean}
          marks={marks}
          onChange={(items) => annotate({ beat: beat.id, marks: items })}
        />
      )}
    </>
  );
  if (clean || mode !== 'presenter')
    return (
      <div className="dr-output" onDoubleClick={() => setClean(false)}>
        {film}
      </div>
    );
  const narration = (
    <blockquote key={beat.id} style={{ fontSize: size }} inert={recordingMode}>
      {phrases.map(({ words, start }, i) => {
        const active = !waiting && !ended && elapsed >= start && elapsed < (phrases[i + 1]?.start ?? beat.seconds);
        return (
          <Fragment key={start}>
            {i > 0 && ' '}
            <span
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  event.stopPropagation();
                  action({ seek: start });
                }
              }}
              className="dr-phrase"
              aria-current={active ? 'step' : undefined}
              title={`Putar dari ${format(beat.start + start)}`}
              onClick={(event) => { event.currentTarget.blur(); action({ seek: start }); }}
            >
              {words.trim()}
            </span>
          </Fragment>
        );
      })}
    </blockquote>
  );
  return (
    <main className="dr" data-recording={recordingMode}>
      {prompter && (
        <div className="dr-prompter" role="region" aria-label="Teleprompter">
          <div className="dr-prompter-status">
            <strong>Beat {beat.id} · {index + 1}/{beats.length}</strong>
            <span>{sourceCue}</span>
            {recordingMode ? (
              <span role="status" className="dr-rec-status" data-status={recorder.status}>
                {recorder.status === 'idle' ? 'Siap · belum merekam' : obsLabel}
              </span>
            ) : <span>{ended ? (next ? 'Lanjut →' : 'Selesai') : waiting ? 'Jeda narasi' : running ? 'Berjalan' : elapsed ? 'Dijeda' : 'Siap'}</span>}
            {recordingMode && recorder.status && (
              <button className="dr-rec-action" disabled={recordDisabled} onClick={recorder.press}>
                {recorder.label}{!recordDisabled && ' · Spasi'}
              </button>
            )}
            {recordingMode && stopButton}
          </div>
          <div className="dr-script">
            <div className="dr-directions">
              <span data-camera={beat.presentation === 'Instructor'}>{directionFor(beat, program)}</span>
              {pause > 0 && <span className="dr-pause" data-active={waiting && !ended}>
                Jeda {pause} detik
              </span>}
            </div>
            {narration}
          </div>
          <div className="dr-prompter-tools">
            <button onClick={() => setSize(s => Math.max(18, s - 2))} aria-label="Perkecil teks teleprompter">A−</button>
            <button onClick={() => setSize(s => Math.min(42, s + 2))} aria-label="Perbesar teks teleprompter">A+</button>
            {!recordingMode && <button onClick={() => setPrompter(false)} aria-label="Tutup teleprompter" title="Tutup (Esc)">✕</button>}
          </div>
          {recordingMode && recorder.error && <div role="alert" className="dr-rec-error">{recorder.error}</div>}
          {recordingMode && recorder.notice && <div role="status" className="dr-rec-notice">{recorder.notice}</div>}
        </div>
      )}
      <header>
        <div className="dr-brand">
          <svg width="33" height="33" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M16 2 30 10 16 18 2 10Z M2 16 16 24 30 16 M2 22 16 30 30 22" />
          </svg>
          Scale Lab <span>Director</span>
        </div>
        <div className="dr-actions">
          <select disabled={recordingMode} aria-label="Pilih episode" value={id} onChange={(e) => {
            output.current?.close();
            window.location.assign(episodeURL(e.target.value as EpisodeId));
          }}>
            {episodeIds.map((key) => <option key={key} value={key}>{episodeName(key)}</option>)}
          </select>
          <span className="dr-duration">Durasi total · {format(duration(beats))}</span>
          <div className="dr-switch" inert={recordingMode} role="group" aria-label="Versi episode">
            <button aria-pressed={!timeline.short} onClick={() => timeline.short && action('full')}>
              Lengkap · {format(duration(full))}
            </button>
            <button aria-pressed={timeline.short} onClick={() => !timeline.short && action('short')}>
              Singkat · {format(duration(short))}
            </button>
          </div>
          <div className="dr-switch" inert={recordingMode}>
            {['16:9', '9:16'].map((v, i) => (
              <button
                key={v}
                aria-pressed={timeline.portrait === !!i}
                onClick={() => timeline.portrait !== !!i && action('portrait')}
              >
                {v}
              </button>
            ))}
          </div>
          <SoundButton label={sourceKey ? 'Suara OBS' : 'Suara lokal'} enabled={soundOn} shortcut="S" toggle={toggleSound} />
          {sourceKey && <SoundButton label="Suara lokal" enabled={monitor} shortcut="L" toggle={toggleMonitor} />}
          <label className="dr-volume" title="Volume efek lokal dan OBS. 100% = volume awal.">
            Efek
            <input type="range" min="0" max="350" step="5" value={volume}
              aria-label="Volume efek suara" aria-valuetext={volume + '%'}
              onPointerUp={(e) => e.currentTarget.blur()}
              onChange={(e) => {
                setVolume(e.currentTarget.valueAsNumber);
                localStorage.setItem(volumeKey, e.currentTarget.value);
              }} />
            <output>{volume}%</output>
          </label>
          <button disabled={recordingMode} aria-pressed={prompter} onClick={() => setPrompter(v => !v)}
            aria-keyshortcuts="T" title="Narasi di dekat kamera (T)">
            Teleprompter
          </button>
          <button disabled={recorder.busy || (recordingMode && recorder.active && recorder.owned)} aria-pressed={recordingMode}
            onClick={toggleRecordingMode}>
            {recordingMode ? 'Keluar Recording Mode' : 'Recording Mode'}
          </button>
          <button disabled={recordingMode} onClick={() => setClean(true)} title="Tampilkan panggung saja (H)">
            ⛶ Panggung
          </button>
          <button className="dr-obs" onClick={openOutput} disabled={!channel.current}>
            {connected ? '● Layar OBS aktif' : 'Buka layar OBS ↗'}
          </button>
          <button onClick={copySource} title="Tempel URL ini di Browser Source OBS">
            Salin URL OBS
          </button>
          {sourceKey && (
            <button disabled={recorder.active || recorder.busy} onClick={disconnectSource} title="Kembalikan suara ke Director dan hentikan pengiriman ke Browser Source">
              {relayStatus || 'Menghubungkan…'} · Putus layar
            </button>
          )}
          {recorder.status ? (
            <div className="dr-connection">
              <span className="dr-rec-status" data-status={recorder.status}>{obsLabel}</span>
              <button disabled={recorder.busy || recorder.active} onClick={recorder.disconnect}
                title="Putuskan kontrol WebSocket setelah rekaman selesai.">
                Disconnect OBS
              </button>
            </div>
          ) : !recordingMode && (
            <button disabled={recorder.busy} aria-expanded={showConnection} onClick={() => setShowConnection(v => !v)}>
              {showConnection ? 'Tutup pengaturan OBS' : 'Hubungkan OBS'}
            </button>
          )}
        </div>
      </header>
      {!recordingMode && recorder.error && <p role="alert" className="dr-rec-error">{recorder.error}</p>}
      {(recordingMode || showConnection) && !recorder.status && (
        <form className="dr-connect" onSubmit={event => {
          event.preventDefault();
          const form = event.currentTarget;
          const data = new FormData(form);
          void recorder.connect(Number(data.get('port')), String(data.get('password')));
          form.querySelector<HTMLInputElement>('input[type=password]')!.value = '';
          if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
        }}>
          <div>
            <strong>OBS WebSocket · 127.0.0.1</strong>
            <p>OBS → Tools → WebSocket Server Settings → Show Connect Info</p>
          </div>
          <label>Port <input name="port" type="number" min="1" max="65535" defaultValue="4455" required /></label>
          <label>Password <input name="password" type="password" autoComplete="off" /></label>
          <button className="dr-primary" disabled={recorder.busy}>{recorder.label}</button>
        </form>
      )}
      {warning && <p role="alert">{warning}</p>}
      {recordingMode && <BeatTakes beats={beats} index={index} recorder={recorder}/>}
      <div className="dr-body">
        <section>
          <div className="dr-head">
            <b>{id.startsWith('sd-') ? 'SD · ' + id.slice(3) : 'EP. ' + id}</b>
            <h1>
              {cut.title}
            </h1>
          </div>
          <div className="dr-preview">{film}</div>
          {recordingMode ? (
            <div className="dr-controls dr-record-controls">
              <button disabled={navigationLocked || !index}
                onClick={() => chooseBeat(index - 1)} aria-label="Beat sebelumnya">❮</button>
              <button className="dr-primary" disabled={recordDisabled} onClick={recorder.press}>{recorder.label}</button>
              <button disabled={navigationLocked || !next}
                onClick={() => chooseBeat(index + 1)} aria-label="Beat berikutnya">❯</button>
              {stopButton}
              <span>{recorder.finished ? 'Tinjau take di panel Rekaman per beat. Tekan R untuk mengulang beat ini.'
                : recorder.active && !recorder.owned ? 'Rekaman ini dimulai di luar Director. Hentikan di OBS untuk mulai merekam per beat.'
                : recorder.live ? 'Tekan Spasi setelah selesai bicara untuk menyimpan beat ini.'
                : recorder.status === 'paused' ? 'Tekan Spasi untuk melanjutkan file yang sama.'
                : wide && program.cameraCuts ? 'Ganti scene OBS secara manual sesuai arahan atau tetap di Hybrid.' : wide ? 'Pakai satu scene Hybrid di OBS untuk seluruh episode.' : 'Baca dulu. Pilih scene di OBS sebelum merekam.'}</span>
            </div>
          ) : <div className="dr-controls">
            <button onClick={() => action('reset')} title="Kembali ke awal" aria-label="Kembali ke awal">
              ↤
            </button>
            <button onClick={() => action('prev')} disabled={!index} aria-label="Beat sebelumnya">
              ❮
            </button>
            <button className="dr-primary" onClick={() => action(ended && !next ? 'reset' : 'toggle')}>
              {running ? 'Ⅱ Jeda' : ended ? (next ? 'Lanjut →' : 'Ke awal') : elapsed ? '▶ Lanjut' : '▶ Mulai'}
            </button>
            <button onClick={() => action('next')} aria-label="Beat berikutnya" disabled={!next}>
              ❯
            </button>
            <button onClick={() => action('replay')} title="Kembali ke awal beat dan jeda (R)" aria-label="Ulangi beat">
              ↻
            </button>
            <div className="dr-stop-guide">
              {stopButton}
              {externalRecording ? <small>Hentikan di OBS</small> :
                <button onClick={toggleRecordingMode} disabled={recorder.busy}>Masuk Recording Mode</button>}
            </div>
            <span>
              {format(beat.start + elapsed)} <i>/ {format(duration(beats))}</i>
            </span>
            <select
              aria-label="Tempo narasi dan animasi"
              title="Tempo narasi dan animasi"
              value={timeline.rate}
              onChange={(event) => {
                action({ rate: Number(event.target.value) });
                event.target.blur();
              }}
            >
              {[0.85, 1, 1.15].map((rate) => (
                <option key={rate} value={rate}>Tempo {rate}×</option>
              ))}
            </select>
            <button
              aria-pressed={timeline.auto}
              onClick={() => action('auto')}
              title="Lanjut otomatis ke beat berikutnya"
            >
              Otomatis
            </button>
          </div>}
          {board && (
            <div className="dr-board-tools">
              <span>Klik untuk menunjuk · Tarik lurus untuk garis, diagonal untuk lingkaran</span>
              <button disabled={!marks.length} onClick={() => annotate(null)}>Hapus tanda</button>
            </div>
          )}
        </section>
        <aside>
          <div className="dr-bar">
            <strong>NARASI</strong>
            {classroom && (
              <span className="dr-presentation" data-mode={presentation} title={insert ? 'Sisipkan tangkapan layar alat asli' : manualCamera ? 'Pilih Camera secara manual atau tetap di Hybrid' : wide ? 'Kamera OBS tetap di kanan bawah · 20% lebar layar' : 'Pilih scene ini secara manual di OBS'}>
                OBS · {sourceCue}
              </span>
            )}
            <button onClick={() => setSize((s) => Math.max(18, s - 2))} aria-label="Perkecil teks">
              A−
            </button>
            <button onClick={() => setSize((s) => Math.min(42, s + 2))} aria-label="Perbesar teks">
              A+
            </button>
          </div>
          <div className="dr-title">
            Scene {beat.scene} · {beat.title}
          </div>
          <div className="dr-count">
            <span>
              Beat {group.indexOf(beat) + 1} / {group.length}
            </span>
            <span>
              {ended ? 'Selesai · ' : waiting ? 'Jeda narasi · ' : ''}
              {format(elapsed)} / {format(beat.seconds)}
            </span>
          </div>
          <div className="dr-progress">
            <div style={{ width: (100 * elapsed) / beat.seconds + '%' }} />
          </div>
          {narration}
          <div className="dr-cue">
            <strong>ARAHAN VISUAL</strong>
            <p>{beat.cue}</p>
            {insert?.command && <code className="dr-command">{insert.command}</code>}
            {insert?.demo && <a href={insert.demo} target="_blank" rel="noreferrer">Buka demo untuk DevTools ↗</a>}
            {!recordingMode && introductions.map(term => <button key={term.name}
              onClick={() => action({ seek: Math.max(0, term.at - .5) })}>▶ Lihat bubble {term.name}</button>)}
          </div>
          {next && (
            <button className="dr-next" disabled={navigationLocked} onClick={() => chooseBeat(index + 1)}>
              <strong>BERIKUTNYA · {next.id} → {sourceFor(next) !== sourceCue && (
                <span className="dr-presentation" data-mode={next.presentation}>OBS · {sourceFor(next)}</span>
              )}</strong>
              <span>{next.speech}</span>
            </button>
          )}
        </aside>
      </div>
      <nav aria-label="Timeline" inert={navigationLocked}>
        <div className="dr-bar">
          <strong>
            SCENE {beat.scene} / {beats.at(-1)!.scene}
          </strong>
          <select
            value={index}
            aria-label="Pilih beat"
            onChange={(e) => {
              chooseBeat(+e.target.value);
              e.target.blur();
            }}
          >
            {beats.map((b, i) => {
              const intro = terms.filter(item => item.shot === b.shot).map(item => item.name).join(', ');
              return (
                <option key={b.id} value={i}>
                  {b.id} · {!wide && classroom && b.presentation + ' · '}{b.title}{intro ? ' · Bubble ' + intro : ''}
                </option>
              );
            })}
          </select>
        </div>
        <div className="dr-track">
          {beats.map((b, i) => (
            <button
              key={b.id}
              title={b.id + ' · ' + (!wide && classroom ? b.presentation + ' · ' : '') + b.title}
              aria-label={'Beat ' + b.id}
              onClick={() => chooseBeat(i)}
              aria-current={index === i}
              className={i < index ? 'past' : ''}
              style={{ flex: b.seconds, marginLeft: b.id.endsWith('.1') && i ? 7 : 0 }}
            >
              <span>{b.id.endsWith('.1') ? b.scene : ''}</span>
            </button>
          ))}
        </div>
      </nav>
      {recordingMode ? <footer>Spasi · rekam / simpan beat　 ← → · pilih beat　 R · ulangi beat aktif</footer> : <footer>
        {timeline.auto ? 'Otomatis · lanjut saat waktu habis' : 'Manual · menunggu di akhir beat'}
        <br />
        Klik frasa · putar dari sini　 Spasi · mulai / jeda / lanjut　 ← → · pilih beat　 R · kembali ke awal beat　 {sourceKey ? 'S · suara OBS　 L · suara lokal' : 'S · suara lokal'}　 T · teleprompter　 H · panggung　 Esc · tutup
      </footer>}
    </main>
  );
}
