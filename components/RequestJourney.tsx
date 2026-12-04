'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { buildChapters, NODE_META } from '../src/journey/chapters';
import {
  AlertTriangleIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  BookOpenIcon,
  CheckCircleIcon,
  CopyIcon,
  CpuIcon,
  DatabaseIcon,
  FlaskIcon,
  LightbulbIcon,
  MonitorIcon,
  PackageSearchIcon,
  PauseIcon,
  PlayIcon,
  RefreshCwIcon,
  RotateCcwIcon,
  SearchXIcon,
  SendIcon,
  ServerIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  SparklesIcon,
  TimerIcon,
  Volume2Icon,
  VolumeXIcon,
  ZapIcon,
} from '../src/journey/icons';
import type { Chapter, GlowColor, InspectorTab, LabState, LearningMode } from '../src/journey/types';
import '../src/journey/journey.css';

const INITIAL_LAB: LabState = {
  urlProtocol: 'https',
  urlDomain: 'toko.id',
  productId: '42',
  dnsCached: false,
  handshakeDone: true,
  cacheHit: false,
  responseCode: 200,
};

const STATIC_PIPES: { id: string; from: string; to: string; curveY?: number }[] = [
  { id: 'browser-dns', from: 'browser', to: 'dns' },
  { id: 'dns-gateway', from: 'dns', to: 'gateway' },
  { id: 'gateway-backend', from: 'gateway', to: 'backend' },
  { id: 'backend-cache', from: 'backend', to: 'cache' },
  { id: 'cache-db', from: 'cache', to: 'db' },
  { id: 'browser-gateway', from: 'browser', to: 'gateway', curveY: -44 },
  { id: 'backend-db', from: 'backend', to: 'db', curveY: 44 },
  { id: 'backend-browser', from: 'backend', to: 'browser', curveY: 0 },
];

const NODE_STYLE: Record<string, { icon: ReactNode; bg: string; color: string }> = {
  browser: { icon: <MonitorIcon width={18} height={18} />, bg: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8' },
  dns: { icon: <BookOpenIcon width={18} height={18} />, bg: 'rgba(99, 102, 241, 0.15)', color: '#818cf8' },
  gateway: { icon: <ShieldCheckIcon width={18} height={18} />, bg: 'rgba(245, 158, 11, 0.15)', color: '#fbbf24' },
  backend: { icon: <ServerIcon width={18} height={18} />, bg: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa' },
  cache: { icon: <ZapIcon width={18} height={18} />, bg: 'rgba(244, 63, 94, 0.15)', color: '#fb7185' },
  db: { icon: <DatabaseIcon width={18} height={18} />, bg: 'rgba(16, 185, 129, 0.15)', color: '#34d399' },
};

const COLOR_HEX: Record<GlowColor, string> = {
  cyan: '#38bdf8',
  emerald: '#10b981',
  amber: '#f59e0b',
  rose: '#f43f5e',
};

const NOTE_FREQ: Record<GlowColor, number> = {
  cyan: 523.25, // C5
  emerald: 783.99, // G5
  amber: 329.63, // E4
  rose: 220.0, // A3
};

function cumulativeMs(chapters: Chapter[], index: number) {
  let t = 0;
  for (let i = 0; i <= index; i++) t += chapters[i]!.durationMs;
  return t;
}

export default function RequestJourney({ homeHref }: { homeHref: string }) {
  const [chapter, setChapter] = useState(0);
  const [mode, setMode] = useState<LearningMode>('beginner');
  const [tab, setTab] = useState<InspectorTab>('analogy');
  const [lab, setLab] = useState<LabState>(INITIAL_LAB);
  const [playing, setPlaying] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [toast, setToast] = useState('');
  const [animNonce, setAnimNonce] = useState(0);
  const [arrivedNode, setArrivedNode] = useState<string | null>(null);
  const [handshakeBeat, setHandshakeBeat] = useState<number>(-1);

  const stageRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const audioRef = useRef<AudioContext | null>(null);
  const playTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const arriveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rafRef = useRef<number>(0);

  const chapters = useMemo(() => buildChapters(lab), [lab]);
  const ch = chapters[chapter]!;
  const story = mode === 'beginner' ? ch.beginner : ch.engineer;
  const totalMs = cumulativeMs(chapters, chapter);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2500);
  }, []);

  const playCue = useCallback(
    (color: GlowColor) => {
      if (!soundOn) return;
      try {
        const ctx = audioRef.current;
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = NOTE_FREQ[color];
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.15);
      } catch {
        // ignore audio errors
      }
    },
    [soundOn],
  );

  const toggleSound = () => {
    const next = !soundOn;
    if (next && !audioRef.current && typeof window !== 'undefined') {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AC) audioRef.current = new AC();
    }
    if (next && audioRef.current?.state === 'suspended') {
      void audioRef.current.resume();
    }
    setSoundOn(next);
    if (next) {
      setTimeout(() => {
        try {
          const ctx = audioRef.current;
          if (!ctx) return;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.value = NOTE_FREQ.cyan;
          gain.gain.setValueAtTime(0.06, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.14);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.15);
        } catch {
          // ignore
        }
      }, 20);
    }
  };

  const getCenter = useCallback((nodeId: string) => {
    const stage = stageRef.current;
    const el = stage?.querySelector(`[data-node="${nodeId}"]`);
    if (!stage || !el) return { x: 0, y: 0 };
    const s = stage.getBoundingClientRect();
    const e = el.getBoundingClientRect();
    return { x: e.left - s.left + e.width / 2, y: e.top - s.top + e.height / 2 };
  }, []);

  const drawPipes = useCallback(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const g = svg.querySelector('#journey-pipes');
    if (!g) return;
    g.innerHTML = '';
    for (const pipe of STATIC_PIPES) {
      const p1 = getCenter(pipe.from);
      const p2 = getCenter(pipe.to);
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      let d: string;
      if (pipe.curveY !== undefined && pipe.curveY !== 0) {
        const mx = (p1.x + p2.x) / 2;
        const my = (p1.y + p2.y) / 2 + pipe.curveY;
        d = `M ${p1.x} ${p1.y} Q ${mx} ${my} ${p2.x} ${p2.y}`;
        path.setAttribute('opacity', '0.22');
      } else if (pipe.id === 'backend-browser') {
        const mx = (p1.x + p2.x) / 2;
        const my = (p1.y + p2.y) / 2;
        d = `M ${p1.x} ${p1.y} Q ${mx - 35} ${my} ${p2.x} ${p2.y}`;
        path.setAttribute('opacity', '0.22');
      } else {
        d = `M ${p1.x} ${p1.y} L ${p2.x} ${p2.y}`;
      }
      path.setAttribute('id', `pipe-${pipe.id}`);
      path.setAttribute('d', d);
      path.setAttribute('class', 'journey-pipe-bg');
      g.appendChild(path);
    }
  }, [getCenter]);

  const animatePipe = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    const svg = svgRef.current;
    if (!svg) return;

    svg.querySelectorAll('#journey-pipes path').forEach((p) => {
      p.setAttribute('class', 'journey-pipe-bg');
      const id = p.id;
      if (id.includes('browser-gateway') || id.includes('backend-db') || id.includes('backend-browser')) {
        p.setAttribute('opacity', '0.18');
      } else {
        p.setAttribute('opacity', '1');
      }
    });

    const env = svg.querySelector('#journey-envelope');
    if (env) env.innerHTML = '';
    if (!ch.pipe) return;

    const [from, to] = ch.pipe;
    let pathEl = svg.querySelector<SVGPathElement>(`#pipe-${from}-${to}`);
    let reverse = false;
    if (!pathEl) {
      pathEl = svg.querySelector<SVGPathElement>(`#pipe-${to}-${from}`);
      reverse = true;
    }
    if (!pathEl) return;

    pathEl.setAttribute('opacity', '1');
    pathEl.setAttribute('class', `journey-pipe-bg journey-pipe-flow journey-pipe-${ch.pipeColor}`);

    const len = pathEl.getTotalLength();
    if (!len) return;
    const hex = COLOR_HEX[ch.pipeColor];

    // Trailing glow dots + envelope badge with V-flap
    const trails = [0.22, 0.42].map((op, idx) => {
      const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('r', String(4.5 - idx * 1.3));
      c.setAttribute('fill', hex);
      c.setAttribute('opacity', String(op));
      env?.appendChild(c);
      return c;
    });

    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'journey-packet-badge');

    const aura = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    aura.setAttribute('r', '18');
    aura.setAttribute('fill', hex);
    aura.setAttribute('opacity', '0.16');

    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rect.setAttribute('x', '-15');
    rect.setAttribute('y', '-11');
    rect.setAttribute('width', '30');
    rect.setAttribute('height', '22');
    rect.setAttribute('rx', '6');
    rect.setAttribute('fill', '#0b1120');
    rect.setAttribute('stroke', hex);
    rect.setAttribute('stroke-width', '2');

    const flap = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    flap.setAttribute('d', 'M -13 -9 L 0 1 L 13 -9');
    flap.setAttribute('fill', 'none');
    flap.setAttribute('stroke', hex);
    flap.setAttribute('stroke-width', '1.8');
    flap.setAttribute('stroke-linecap', 'round');

    g.appendChild(aura);
    g.appendChild(rect);
    g.appendChild(flap);
    env?.appendChild(g);

    let start: number | null = null;
    const duration = 700;
    const tick = (ts: number) => {
      if (!start) start = ts;
      const prog = Math.min(1, (ts - start) / duration);
      const ease = prog < 0.5 ? 4 * prog ** 3 : 1 - (-2 * prog + 2) ** 3 / 2;
      const dist = reverse ? len * (1 - ease) : len * ease;
      const pt = pathEl!.getPointAtLength(dist);
      g.setAttribute('transform', `translate(${pt.x}, ${pt.y})`);

      trails.forEach((c, idx) => {
        const lag = (idx + 1) * 16;
        const tDist = reverse ? Math.min(len, dist + lag) : Math.max(0, dist - lag);
        const tPt = pathEl!.getPointAtLength(tDist);
        c.setAttribute('cx', String(tPt.x));
        c.setAttribute('cy', String(tPt.y));
      });

      if (prog < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setArrivedNode(ch.node);
        if (arriveTimer.current) clearTimeout(arriveTimer.current);
        arriveTimer.current = setTimeout(() => setArrivedNode(null), 560);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [ch]);

  useEffect(() => {
    drawPipes();
    animatePipe();
    playCue(ch.glowColor);
    const onResize = () => {
      drawPipes();
      animatePipe();
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(rafRef.current);
    };
  }, [chapter, chapters, animNonce, drawPipes, animatePipe, playCue, ch.glowColor]);

  useEffect(() => {
    if (!playing) {
      if (playTimer.current) clearInterval(playTimer.current);
      return;
    }
    playTimer.current = setInterval(() => {
      setChapter((c) => {
        if (c >= chapters.length - 1) {
          setPlaying(false);
          return c;
        }
        return c + 1;
      });
    }, 2400);
    return () => {
      if (playTimer.current) clearInterval(playTimer.current);
    };
  }, [playing, chapters.length]);

  const go = useCallback(
    (i: number) => {
      setPlaying(false);
      setChapter(Math.max(0, Math.min(chapters.length - 1, i)));
    },
    [chapters.length],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'SELECT', 'TEXTAREA'].includes(target.tagName)) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setPlaying(false);
        setChapter((c) => (c < chapters.length - 1 ? c + 1 : 0));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setPlaying(false);
        setChapter((c) => (c > 0 ? c - 1 : c));
      } else if (e.key === ' ') {
        e.preventDefault();
        setPlaying((p) => {
          if (!p && chapter >= chapters.length - 1) setChapter(0);
          return !p;
        });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [chapters.length, chapter]);

  const triggerHandshakeDemo = () => {
    setAnimNonce((n) => n + 1);
    playCue('amber');
    setHandshakeBeat(0);
    setTimeout(() => setHandshakeBeat(1), 240);
    setTimeout(() => setHandshakeBeat(2), 480);
    setTimeout(() => setHandshakeBeat(-1), 1300);
    showToast('Sinyal SYN → SYN-ACK → ACK & TLS 1.3 berhasil dikirim!');
  };

  const copyInspector = () => {
    const text = tab === 'raw' ? ch.rawCode : story.body;
    void navigator.clipboard?.writeText(text);
    showToast('Isi paket data berhasil disalin!');
  };

  const nodeSub = (id: string) => {
    if (id === 'browser') return `${lab.urlDomain}/produk/${lab.productId}`;
    if (id === 'dns') return lab.dnsCached ? '104.21.45.12 (Cached)' : '104.21.45.12';
    if (id === 'cache') return lab.cacheHit ? 'HIT! Data Tersedia' : 'Memori Kilat (RAM)';
    return NODE_META[id]?.sub ?? '';
  };

  const labPanel = () => {
    switch (chapter) {
      case 0:
        return (
          <div className="journey-lab-row">
            <div className="journey-lab-desc-sub">
              Ubah komponen URL di bawah ini dan lihat bagaimana browser memecahnya secara otomatis:
            </div>
            <div className="journey-lab-grid">
              <div>
                <label htmlFor="j-proto">Protokol</label>
                <select
                  id="j-proto"
                  value={lab.urlProtocol}
                  onChange={(e) => setLab((s) => ({ ...s, urlProtocol: e.target.value as LabState['urlProtocol'] }))}
                >
                  <option value="https">https:// (Aman)</option>
                  <option value="http">http:// (Biasa)</option>
                </select>
              </div>
              <div>
                <label htmlFor="j-domain">Domain Tujuan</label>
                <select id="j-domain" value={lab.urlDomain} onChange={(e) => setLab((s) => ({ ...s, urlDomain: e.target.value }))}>
                  <option value="toko.id">toko.id</option>
                  <option value="belajar-web.id">belajar-web.id</option>
                  <option value="api.kampus.ac.id">api.kampus.ac.id</option>
                </select>
              </div>
              <div>
                <label htmlFor="j-pid">ID Produk (Path)</label>
                <input
                  id="j-pid"
                  maxLength={12}
                  value={lab.productId}
                  onChange={(e) => setLab((s) => ({ ...s, productId: e.target.value.trim() || '42' }))}
                  placeholder="42"
                />
              </div>
            </div>
            <div className="journey-url-preview">
              <span style={{ color: '#94a3b8' }}>Hasil URL:</span>
              <span className="journey-url-pill p-scheme">{lab.urlProtocol}://</span>
              <span className="journey-url-pill p-host">{lab.urlDomain}</span>
              <span className="journey-url-pill p-path">/produk/{lab.productId}</span>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="journey-lab-row is-split">
            <div>
              <div className="journey-lab-desc-title">Bandingkan Kecepatan DNS Cache vs Uncached</div>
              <div className="journey-lab-desc-sub">Lihat perbedaan waktu pencarian saat browser sudah menyimpan IP di memori lokal.</div>
            </div>
            <div className="journey-toggle-row">
              <button
                type="button"
                className={!lab.dnsCached ? 'is-on amber' : ''}
                onClick={() => {
                  setLab((s) => ({ ...s, dnsCached: false }));
                  showToast('DNS Uncached aktif (45 ms).');
                }}
              >
                Uncached (45ms)
              </button>
              <button
                type="button"
                className={lab.dnsCached ? 'is-on emerald' : ''}
                onClick={() => {
                  setLab((s) => ({ ...s, dnsCached: true }));
                  showToast('DNS Cached aktif! Pencarian turun menjadi 1 ms.');
                }}
              >
                DNS Cached (1ms)
              </button>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="journey-lab-row">
            <div className="journey-lab-row is-split">
              <div className="journey-lab-desc-sub">Simulasikan ulang Jabat Tangan TCP 3 Langkah &amp; Penguncian TLS:</div>
              <button type="button" className="journey-btn" onClick={triggerHandshakeDemo}>
                <RefreshCwIcon width={14} height={14} />
                <span>Kirim Sinyal Handshake</span>
              </button>
            </div>
            <div className="journey-handshake-grid">
              <div className={`journey-hs-card hs-cyan${handshakeBeat === 0 ? ' is-lit' : ''}`}>
                <div className="hs-title">1. SYN →</div>
                <div className="hs-sub">Browser menyapa</div>
              </div>
              <div className={`journey-hs-card hs-amber${handshakeBeat === 1 ? ' is-lit' : ''}`}>
                <div className="hs-title">← 2. SYN-ACK</div>
                <div className="hs-sub">Server menjawab</div>
              </div>
              <div className={`journey-hs-card hs-emerald${handshakeBeat === 2 ? ' is-lit' : ''}`}>
                <div className="hs-title">3. ACK + TLS 🔒</div>
                <div className="hs-sub">Terkunci aman</div>
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="journey-lab-row is-split">
            <div>
              <div className="journey-lab-desc-title">Amplop Permintaan Siap Dikirim ({lab.urlProtocol.toUpperCase()})</div>
              <div className="journey-lab-desc-sub">Klik tombol di samping untuk melihat paket meluncur ulang melalui pipa jaringan.</div>
            </div>
            <button type="button" className="journey-btn" onClick={() => setAnimNonce((n) => n + 1)}>
              <SendIcon width={14} height={14} />
              <span>Kirim Ulang Paket</span>
            </button>
          </div>
        );
      case 4:
        return (
          <div className="journey-lab-row is-split">
            <div>
              <div className="journey-lab-desc-title">Simulasi Pembagian Beban (Load Balancer)</div>
              <div className="journey-lab-desc-sub">Load Balancer memilih server backend yang paling tidak sibuk untuk memproses request.</div>
            </div>
            <div className="journey-pod-row">
              <span className="journey-pod">Pod-01 (Sibuk 82%)</span>
              <span className="journey-pod is-chosen">Pod-02 (Luang 24%) ✓</span>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="journey-lab-row is-split">
            <div>
              <div className="journey-lab-desc-title">Uji Jalur Data: Cache Miss vs Cache Hit</div>
              <div className="journey-lab-desc-sub">Perhatikan perubahan garis pipa di kanvas saat data sudah ada di Redis Cache!</div>
            </div>
            <div className="journey-toggle-row">
              <button
                type="button"
                className={!lab.cacheHit ? 'is-on cyan' : ''}
                onClick={() => {
                  setLab((s) => ({ ...s, cacheHit: false }));
                  showToast('Cache MISS! Mengambil data dari PostgreSQL (38 ms).');
                }}
              >
                Cache Miss → DB (38ms)
              </button>
              <button
                type="button"
                className={lab.cacheHit ? 'is-on emerald' : ''}
                onClick={() => {
                  setLab((s) => ({ ...s, cacheHit: true }));
                  showToast('Cache HIT! Data diambil langsung dari Redis (4 ms).');
                }}
              >
                Cache Hit → Redis (4ms)
              </button>
            </div>
          </div>
        );
      case 6:
        return (
          <div className="journey-lab-row">
            <div className="journey-lab-row is-split">
              <div className="journey-lab-desc-sub">Uji reaksi layar browser terhadap kode status dari server:</div>
              <div className="journey-toggle-row">
                {([200, 404, 500] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    className={`${lab.responseCode === code ? 'is-on' : ''} ${code === 200 ? 'emerald' : code === 404 ? 'amber' : 'rose'}`}
                    onClick={() => setLab((s) => ({ ...s, responseCode: code }))}
                  >
                    {code === 200 ? '200 OK' : code === 404 ? '404 Not Found' : '500 Error'}
                  </button>
                ))}
              </div>
            </div>
            <div className="journey-render-preview">
              {lab.responseCode === 200 ? (
                <>
                  <div className="journey-render-left">
                    <div className="journey-render-ico is-200"><ShoppingBagIcon width={18} height={18} /></div>
                    <div>
                      <div className="journey-lab-desc-title">
                        Mechanical Keyboard Pro <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: '#34d399' }}>#{lab.productId}</span>
                      </div>
                      <div className="journey-lab-desc-sub">Rp 1.250.000 • Stok Tersedia (18 unit)</div>
                    </div>
                  </div>
                  <span className="journey-render-badge">Layar Berhasil Dirender!</span>
                </>
              ) : lab.responseCode === 404 ? (
                <div className="journey-render-left">
                  <div className="journey-render-ico is-404"><SearchXIcon width={18} height={18} /></div>
                  <div>
                    <div className="journey-lab-desc-title" style={{ color: '#fcd34d' }}>404 — Produk #{lab.productId} Tidak Ditemukan</div>
                    <div className="journey-lab-desc-sub">Barang mungkin sudah dihapus atau URL salah ketik.</div>
                  </div>
                </div>
              ) : (
                <div className="journey-render-left">
                  <div className="journey-render-ico is-500"><AlertTriangleIcon width={18} height={18} /></div>
                  <div>
                    <div className="journey-lab-desc-title" style={{ color: '#fda4af' }}>500 — Gangguan Server Internal</div>
                    <div className="journey-lab-desc-sub">Server mengalami kendala teknis. Silakan coba sesaat lagi.</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const row1 = ['browser', 'dns', 'gateway'] as const;
  const row2 = ['backend', 'cache', 'db'] as const;

  const renderNode = (id: string) => {
    const style = NODE_STYLE[id]!;
    const isActive = ch.node === id;
    const isArriving = arrivedNode === id;
    const targetMap: Record<string, number> = { browser: 0, dns: 1, gateway: 4, backend: 5, cache: 5, db: 5 };
    return (
      <div
        key={id}
        role="button"
        tabIndex={0}
        data-node={id}
        className={`journey-node${isActive ? ` glow-${ch.glowColor}` : ''}${isArriving ? ' is-arriving' : ''}`}
        onClick={() => go(targetMap[id] ?? 0)}
        onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.click()}
      >
        <div className="journey-node-top">
          <span className="journey-node-icon" style={{ background: style.bg, color: style.color }}>{style.icon}</span>
          <span className="journey-node-tag">{NODE_META[id]?.badge}</span>
        </div>
        <div className="journey-node-label">{NODE_META[id]?.label}</div>
        <div className="journey-node-sub">{nodeSub(id)}</div>
      </div>
    );
  };

  return (
    <div className="journey-root">
      <header className="journey-header">
        <div className="journey-header-inner">
          <Link href={homeHref} className="journey-brand">
            <div className="journey-logo" aria-hidden><SendIcon width={20} height={20} /></div>
            <div>
              <h1 className="journey-title">
                Anatomi Sebuah Request: <span>Dari Klik hingga Layar Menyala</span>
              </h1>
              <p className="journey-sub">Panduan Interaktif Langkah-demi-Langkah Bagaimana Internet Mengirim &amp; Membalas Data</p>
            </div>
          </Link>
          <div className="journey-toolbar">
            <div className="journey-mode" role="group" aria-label="Mode belajar">
              <button type="button" className={mode === 'beginner' ? 'is-on' : ''} onClick={() => setMode('beginner')}>
                <SparklesIcon width={14} height={14} />
                <span>Mode Pemula</span>
              </button>
              <button type="button" className={mode === 'engineer' ? 'is-on is-eng' : ''} onClick={() => setMode('engineer')}>
                <CpuIcon width={14} height={14} />
                <span>Mode Engineer</span>
              </button>
            </div>
            <button
              type="button"
              className={`journey-btn auto${playing ? ' playing' : ''}`}
              onClick={() => {
                if (!playing && chapter >= chapters.length - 1) setChapter(0);
                setPlaying((p) => !p);
              }}
            >
              {playing ? <PauseIcon width={14} height={14} /> : <PlayIcon width={14} height={14} />}
              <span>{playing ? 'Jeda' : 'Putar Otomatis'}</span>
            </button>
            <button type="button" className="journey-btn icon-only" title="Ulangi dari Bab 1" aria-label="Ulangi dari Bab 1" onClick={() => go(0)}>
              <RotateCcwIcon width={15} height={15} />
            </button>
            <button
              type="button"
              className={`journey-btn icon-only${soundOn ? ' is-sound-on' : ''}`}
              title="Efek Audio"
              aria-label="Efek Audio"
              onClick={toggleSound}
            >
              {soundOn ? <Volume2Icon width={15} height={15} /> : <VolumeXIcon width={15} height={15} />}
            </button>
          </div>
        </div>
        <div className="journey-stepper">
          {chapters.map((c, i) => (
            <button
              key={c.id}
              type="button"
              className={`journey-step${i === chapter ? ' is-active' : ''}${i < chapter ? ' is-done' : ''}`}
              onClick={() => go(i)}
            >
              <div className="journey-step-kicker">
                <span>BAB {c.id}</span>
                <span className="journey-step-dot" aria-hidden="true" />
              </div>
              <div className="journey-step-name">{c.shortName}</div>
            </button>
          ))}
        </div>
      </header>

      <main className="journey-main">
        <section className="journey-stage-wrap">
          <div className="journey-stage" ref={stageRef}>
            <div className="journey-stage-head">
              <div className="journey-head-left">
                <span className="journey-badge">BAB {ch.id} / 7</span>
                <div className="journey-stage-title">{ch.headline}</div>
              </div>
              <div className="journey-pills">
                <span className="time">
                  <TimerIcon width={13} height={13} />
                  {totalMs} ms
                </span>
                <span className="proto">{ch.protocolTag}</span>
              </div>
            </div>

            <svg ref={svgRef} className="journey-svg" aria-hidden>
              <g id="journey-pipes" />
              <g id="journey-envelope" />
            </svg>

            <div className="journey-nodes">
              <div className="journey-row">{row1.map(renderNode)}</div>
              <div className="journey-row">{row2.map(renderNode)}</div>
            </div>

            <div className="journey-stage-foot">
              <button type="button" className="journey-btn" disabled={chapter === 0} onClick={() => go(chapter - 1)}>
                <ArrowLeftIcon width={15} height={15} />
                <span>Bab Sebelumnya</span>
              </button>
              <span className="journey-kbd-tip">
                Tips: Klik node di atas atau tekan <kbd>←</kbd> <kbd>→</kbd>
              </span>
              <button type="button" className="journey-btn primary" onClick={() => (chapter >= 6 ? go(0) : go(chapter + 1))}>
                <span>{chapter >= 6 ? 'Ulangi dari Bab 1' : 'Lanjut Langkah Berikutnya'}</span>
                <ArrowRightIcon width={15} height={15} />
              </button>
            </div>
          </div>

          <p className="journey-back-link">
            <Link href={homeHref}>← Kembali ke Scale Lab</Link> (kursus lengkap dengan diagram isometrik 3D &amp; 14 pelajaran)
          </p>

          <div className="journey-lab">
            <div className="journey-lab-head">
              <div className="journey-lab-title">
                <div className="journey-lab-ico"><FlaskIcon width={16} height={16} /></div>
                <h3>Mini Lab Eksperimen — Coba Sendiri!</h3>
              </div>
              <span className="journey-lab-tag">Eksperimen Bab {chapter + 1}</span>
            </div>
            <div className="journey-lab-body">{labPanel()}</div>
          </div>
        </section>

        <aside className="journey-aside">
          <div className="journey-story journey-story-enter" key={`${chapter}-${mode}`}>
            <div className="journey-story-top">
              <span className={`journey-badge${mode === 'engineer' ? ' is-eng' : ''}`}>
                {mode === 'beginner' ? <SparklesIcon width={13} height={13} /> : <CpuIcon width={13} height={13} />}
                <span>{mode === 'beginner' ? 'Mode Pemula — Analogi Sehari-hari' : 'Mode Engineer — Detail Protokol'}</span>
              </span>
              <span className="journey-dur-pill">+{ch.durationMs} ms</span>
            </div>
            <h2>{story.title}</h2>
            <p>{story.body}</p>
            <div className="journey-takeaway">
              <LightbulbIcon width={16} height={16} className="j-ico journey-takeaway-ico" />
              <div>
                <strong style={{ color: '#fff' }}>Inti Pelajaran:</strong> {story.takeaway}
              </div>
            </div>
          </div>

          <div className="journey-inspector">
            <div className="journey-inspector-head">
              <div className="journey-inspector-title">
                <PackageSearchIcon width={16} height={16} style={{ color: '#38bdf8' }} />
                <span>Inspeksi Isi Paket Data</span>
              </div>
              <button type="button" className="journey-copy-btn" onClick={copyInspector}>
                <CopyIcon width={12} height={12} />
                <span>Salin</span>
              </button>
            </div>
            <div className="journey-tabs">
              {(['analogy', 'raw', 'timeline'] as const).map((t) => (
                <button key={t} type="button" className={tab === t ? 'is-on' : ''} onClick={() => setTab(t)}>
                  {t === 'analogy' ? 'Analogi Cerita' : t === 'raw' ? 'HTTP Raw / JSON' : 'Timeline Waktu'}
                </button>
              ))}
            </div>
            <div className="journey-inspector-panel">
              {tab === 'analogy' && (
                <>
                  <div className="journey-fields">
                    {story.analogyFields.map((f) => (
                      <div key={f.label} className="journey-field">
                        <span>{f.label}</span>
                        <span>{f.value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="journey-env-foot">
                    <span>Status Amplop:</span>
                    <strong>{story.envelopeStatus}</strong>
                  </div>
                </>
              )}
              {tab === 'raw' && <pre className="journey-raw">{ch.rawCode}</pre>}
              {tab === 'timeline' && (
                <div>
                  <div className="journey-timeline-head">
                    <span>Akumulasi Perjalanan Waktu:</span>
                    <strong style={{ fontFamily: 'var(--mono)', color: '#fcd34d' }}>{totalMs} ms</strong>
                  </div>
                  <div className="journey-timeline-list">
                    {chapters.slice(0, chapter + 1).map((item) => {
                      const pct = totalMs ? Math.max(10, Math.round((item.durationMs / totalMs) * 100)) : 15;
                      return (
                        <div key={item.id} className="journey-timeline-row">
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, fontFamily: 'var(--mono)' }}>
                            <span style={{ color: '#cbd5e1' }}>Bab {item.id}: {item.shortName}</span>
                            <span style={{ color: '#94a3b8' }}>+{item.durationMs} ms ({pct}%)</span>
                          </div>
                          <div className="bar">
                            <i className={`bar-${item.glowColor}`} style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </aside>
      </main>

      <div className={`journey-toast${toast ? ' show' : ''}`}>
        <CheckCircleIcon width={16} height={16} style={{ color: '#34d399' }} />
        <span>{toast || ' '}</span>
      </div>
    </div>
  );
}
