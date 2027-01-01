import { useCallback, useEffect, useState } from 'react';

type Take = { id: string; number: number; beat: string; file: string; original: string };
type Library = {
  takes: Take[];
  approved: Record<string, string>;
  exported: string | null;
  review?: { file: string; through: string };
  session?: { ticket: string; beat: string };
};
type Pending = { ticket: string; beat: string; file: string };
type Request = { action: 'list' } | { action: 'arm'; beat: string } | ({ action: 'save' } & Pending)
  | { action: 'approve'; beat: string; id: string } | { action: 'export' | 'review'; beats: string[] };
const empty: Library = { takes: [], approved: {}, exported: null };
const offline = 'Relay rekaman belum siap. Jalankan ulang npm run dev atau npm run obs.';

export function useTakes(project: string, enabled: boolean) {
  const url = 'http://127.0.0.1:3218/takes/' + project;
  const key = 'director-pending-' + project;
  const [library, setLibrary] = useState<Library>(empty);
  const [pending, setPending] = useState<Pending>();
  const [error, setError] = useState('');
  const [working, setWorking] = useState('');
  const [selection, setSelection] = useState<Record<string, string>>({});

  const request = useCallback(async (body: Request, signal?: AbortSignal) => {
    setError('');
    setWorking(body.action);
    try {
      const response = await fetch(url, { method: 'POST', body: JSON.stringify(body),
        signal: signal ?? AbortSignal.timeout(body.action === 'arm' ? 5000 : 120000) });
      const data = await response.json() as Library & { error?: string };
      if (signal?.aborted) return;
      if (!response.ok || !Array.isArray(data.takes)) {
        setError(data.error || offline);
        return;
      }
      setLibrary(data);
      return data;
    } catch {
      if (!signal?.aborted) setError(offline);
    } finally {
      if (!signal?.aborted) setWorking('');
    }
  }, [url]);

  useEffect(() => {
    setLibrary(empty);
    setSelection({});
    setWorking('');
    setError('');
    setPending(undefined);
    if (!enabled) return;
    const controller = new AbortController();
    try {
      const saved = localStorage.getItem(key);
      if (saved) setPending(JSON.parse(saved));
    } catch { /* A blocked storage policy still allows recording in this tab. */ }
    void request({ action: 'list' }, controller.signal);
    return () => controller.abort();
  }, [key, enabled, request]);

  const save = useCallback(async (take: Pending) => {
    // Retrying the same ticket after an interrupted response is idempotent.
    setPending(take);
    try { localStorage.setItem(key, JSON.stringify(take)); } catch { /* session only */ }
    const data = await request({ action: 'save', ...take });
    if (!data) return false;
    setPending(undefined);
    try { localStorage.removeItem(key); } catch { /* session only */ }
    setSelection(previous => ({ ...previous, [take.beat]: take.ticket }));
    return true;
  }, [key, request]);

  function select(beat: string, id: string) {
    setSelection(previous => ({ ...previous, [beat]: id }));
  }

  return {
    project, url, library, pending, working, error, selection, select, save,
    reload: () => request({ action: 'list' }),
    arm: async (beat: string) => (await request({ action: 'arm', beat }))?.session?.ticket,
    approve: (beat: string, id: string) => request({ action: 'approve', beat, id }),
    exportReview: (beats: string[]) => request({ action: 'review', beats }),
    exportEpisode: (beats: string[]) => request({ action: 'export', beats }),
    skipPending: () => {
      try { localStorage.removeItem(key); } catch { /* session only */ }
      setPending(undefined);
      setError('');
    },
  };
}
