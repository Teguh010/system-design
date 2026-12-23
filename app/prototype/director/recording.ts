import type { OBSWebSocket } from 'obs-websocket-js/json';
import type { Timeline } from './episode';

export type RecordingCommand = 'prepare' | 'play' | 'advance' | 'hold';

export function recordingTimeline<T extends Timeline>(current: T, command: RecordingCommand, now: number): T {
  return {
    ...current,
    auto: false,
    index: current.index + (command === 'advance' ? 1 : 0),
    elapsed: command === 'hold' ? current.elapsed : 0,
    since: command === 'play' ? now : null,
  };
}

export type Recording = 'idle' | 'live' | 'paused';
type Client = Pick<OBSWebSocket, 'call'>;

export async function recordStatus(obs: Client): Promise<Recording> {
  const { outputActive, outputPaused } = await obs.call('GetRecordStatus');
  return !outputActive ? 'idle' : outputPaused ? 'paused' : 'live';
}

// A stale UI must never turn a pause into a resume or start a second file.
export async function stepRecording(obs: Client, expected: Recording) {
  const before = await recordStatus(obs);
  if (before !== expected) return { status: before, changed: false };
  const command = { idle: 'StartRecord', paused: 'ResumeRecord', live: 'PauseRecord' } as const;
  await obs.call(command[before]);
  const target = before === 'live' ? 'paused' : 'live';
  // OBS can acknowledge StartRecord before the encoder is ready.
  for (let i = 0; i < 20; i++) {
    const status = await recordStatus(obs);
    if (status === target) return { status, changed: true };
    if (status !== before) return { status, changed: false };
    await new Promise(resolve => setTimeout(resolve, 75));
  }
  throw new Error('OBS belum mengonfirmasi perubahan');
}
