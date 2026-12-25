import type { OBSWebSocket } from 'obs-websocket-js/json';
import type { Timeline } from './episode';

export type RecordingCommand = 'prepare' | 'play' | 'advance' | 'hold' | { beat: number };

export function recordingTimeline<T extends Timeline>(current: T, command: RecordingCommand, now: number): T {
  return {
    ...current,
    auto: false,
    index: typeof command === 'object' ? command.beat : current.index + (command === 'advance' ? 1 : 0),
    elapsed: command === 'hold' ? current.elapsed : 0,
    since: command === 'play' ? now : null,
  };
}

export type Recording = 'idle' | 'live' | 'paused';
export type RecordingAction = 'toggle' | 'stop' | 'new';
type Client = Pick<OBSWebSocket, 'call'>;

export async function recordStatus(obs: Client): Promise<Recording> {
  const { outputActive, outputPaused } = await obs.call('GetRecordStatus');
  return !outputActive ? 'idle' : outputPaused ? 'paused' : 'live';
}

// A stale UI must never turn a pause into a resume or start a second file.
export async function stepRecording(obs: Client, expected: Recording, action: RecordingAction = 'toggle') {
  const before = await recordStatus(obs);
  if (before !== expected) return { status: before, changed: false };
  const ending = action !== 'toggle';
  if (ending && before === 'idle') return { status: before, changed: action === 'new' };

  const toggle = { idle: 'StartRecord', paused: 'ResumeRecord', live: 'PauseRecord' } as const;
  const result = await obs.call(ending ? 'StopRecord' : toggle[before]);
  const target = ending ? 'idle' : before === 'live' ? 'paused' : 'live';
  // OBS can acknowledge a command before the encoder starts or stops.
  for (let i = 0; i < (ending ? 60 : 20); i++) {
    const status = await recordStatus(obs);
    if (status === target) {
      if (result?.outputPath) return { status, changed: true, file: result.outputPath.split(/[\\/]/).pop() };
      return { status, changed: true };
    }
    if (!ending && status !== before) return { status, changed: false };
    await new Promise(resolve => setTimeout(resolve, 75));
  }
  throw new Error('OBS belum mengonfirmasi perubahan');
}
