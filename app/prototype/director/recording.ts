import type { OBSWebSocket } from 'obs-websocket-js/json';
import type { Timeline } from './episode';

export type RecordingCommand = 'play' | 'resume' | 'hold' | { beat: number };

export function recordingTimeline<T extends Timeline>(current: T, command: RecordingCommand, now: number): T {
  return {
    ...current,
    auto: false,
    index: typeof command === 'object' ? command.beat : current.index,
    elapsed: command === 'hold' || command === 'resume' ? current.elapsed : 0,
    since: command === 'play' || command === 'resume' ? now : null,
  };
}

export type Recording = 'idle' | 'live' | 'paused';
type Client = Pick<OBSWebSocket, 'call'>;

export async function recordStatus(obs: Client): Promise<Recording> {
  const { outputActive, outputPaused } = await obs.call('GetRecordStatus');
  return !outputActive ? 'idle' : outputPaused ? 'paused' : 'live';
}

// A stale UI must never turn a pause into a resume or start a second file.
export async function stepRecording(obs: Client, expected: Recording, action: 'press' | 'stop' = 'press') {
  const before = await recordStatus(obs);
  if (before !== expected) return { status: before, changed: false };
  // End this beat's file before preparing any other beat.
  const ending = action === 'stop' || before === 'live';
  if (ending && before === 'idle') return { status: before, changed: false };

  const result = ending ? await obs.call('StopRecord')
    : await obs.call(before === 'paused' ? 'ResumeRecord' : 'StartRecord');
  const target = ending ? 'idle' : 'live';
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
