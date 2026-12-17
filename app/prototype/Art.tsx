import { useLayoutEffect, useRef } from 'react';
import { paintFill } from '../../src/engine/shapes';
import { project, pts } from '../../src/engine/iso';

// Match the existing Stage's shadow, focus pool and wave, including the 2:1 footprint.
export function Ground({ radius, active }: { radius: number; active: boolean }) {
  const r = radius * 1.2;
  return (
    <>
      <ellipse className="ent-shadow" cy="2" rx={radius * 1.08} ry={radius * 0.54} />
      {active && (
        <g className="focus-glow">
          <ellipse className="fg-pool" fill="url(#focus-glow)" cy="2" rx={radius * 2} ry={radius} />
          <ellipse className="fg-ring" cy="2" rx={r} ry={r / 2} />
          <ellipse className="fg-ring fg-wave" cy="2" rx={r} ry={r / 2} />
        </g>
      )}
    </>
  );
}

export function DrawingDefs() {
  return (
    <defs>
      <radialGradient id="ent-shadow" className="grad-ent-shadow">
        <stop offset="0" stopOpacity=".32" />
        <stop offset=".6" stopOpacity=".12" />
        <stop offset="1" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="focus-glow" className="grad-focus-glow">
        <stop offset="0" stopOpacity=".55" />
        <stop offset=".45" stopOpacity=".28" />
        <stop offset="1" stopOpacity="0" />
      </radialGradient>
      <pattern id="blueprint-grid" width="88" height="44" patternUnits="userSpaceOnUse">
        <path d="M0 22 44 0 88 22 44 44Z" fill="none" stroke="#164352" strokeWidth=".8" />
      </pattern>
      <linearGradient id="fade" x2="0" y2="1">
        <stop offset="0" stopColor="#030b10" />
        <stop offset=".65" stopColor="#030b10" stopOpacity=".55" />
        <stop offset="1" stopColor="#030b10" stopOpacity=".88" />
      </linearGradient>
    </defs>
  );
}

export function Device({ phone, result }: { phone: boolean; result: 'ok' | 'error' | null }) {
  return (
    <g className="bp-drawing">
      {phone ? (
        <g transform="matrix(1 -.32 0 1 0 -83)">
          <rect x="-43" y="-76" width="86" height="152" rx="11" />
          <rect x="-37" y="-69" width="74" height="137" rx="7" />
          <path d="M-9 -62H9M-9 61H9" />
        </g>
      ) : (
        <>
          <path d="M-116 -3 12 49 116 0 116 9 12 59 -116 6Z" />
          <path d="M-116 -3 -12 -52 116 0 12 49Z" fill="#0c2d37" />
          <g transform="matrix(1 .405 -1 .47 -11 -42)">
            {[0, 14, 28].map((y) => (
              <path key={y} d={'M0 ' + y + 'h106'} strokeDasharray="10 5" strokeWidth="4" />
            ))}
            <rect x="34" y="45" width="38" height="21" rx="3" />
          </g>
          <path d="M-12 -52 116 0 116 -100 Q116 -106 110 -108 L-7 -155 Q-12 -157 -12 -151Z" />
          <path d="M-4 -58 108 -12 108 -100 -4 -145Z" />
        </>
      )}
      <g transform={phone ? 'matrix(1 -.32 0 1 0 -83)' : 'matrix(1 .4 0 1 26 -78)'}>
        <rect x="-48" y="-32" width="96" height="64" rx="6" fill="#092631" />
        <path d="M-48 -16H48 M-39 -24h1m7 0h1m7 0h1" />
        {result ? (
          <path
            d={result === 'ok' ? 'M-15 6l10 10 20 -20' : 'M-12 -4 12 20M12 -4 -12 20'}
            stroke={result === 'ok' ? 'var(--good)' : 'var(--bad)'}
            strokeWidth="4"
          />
        ) : (
          <path d="M-32 0H32M-32 14H8" />
        )}
      </g>
    </g>
  );
}

export function Rack({ busy }: { busy: boolean }) {
  return (
    <g className="bp-drawing">
      {[0, 1, 2].map((i) => (
        <g key={i} transform={'translate(0 ' + -i * 46 + ')'}>
          <polygon
            points={pts([project(-4, -4), project(4, -4), project(4, 4), project(4, 4, 2), project(-4, -4, 2)])}
            fill="#0a2833"
          />
          <path d="M0 56V28L112 -28V0L0 56Z" fill="#051921" />
          <path d="M-112 -28 0 -84 112 -28 0 28Z" fill="#0c323c" />
          <g transform="matrix(1 -.5 0 1 0 28)">
            <circle cx="16" cy="14" r="4" fill="currentColor" />
            <circle cx="30" cy="14" r="4" className={busy ? 'bp-busy' : ''} />
            <path d="M75 7v14M82 7v14M89 7v14M96 7v14" />
          </g>
        </g>
      ))}
    </g>
  );
}

export function Tank({ used, status }: { used: number; status: string }) {
  const fill = useRef<SVGGElement>(null);
  useLayoutEffect(() => {
    paintFill(fill.current!, used / 100);
  }, [used]);
  const y = (-160 * used) / 100;
  return (
    <g className="bp-tank">
      <g className="bp-drawing">
        <path d="M-81 -160V0A81 28 0 0 0 81 0V-160" />
        <ellipse rx="81" ry="28" cy="-160" />
        <ellipse rx="81" ry="28" opacity=".5" />
        <path d="M98 -160V0M90 0h16M90 -40h16M90 -80h16M90 -120h16M90 -160h16" />
      </g>
      <g ref={fill} data-rx="81" data-ry="28" data-h="160" />
      {used > 0 && (
        <ellipse
          rx="81"
          ry="28"
          cy={y}
          fill="currentColor"
          fillOpacity=".17"
          stroke="currentColor"
          strokeWidth="2"
        />
      )}
      <text y="-69" fontSize="41" fontWeight="700" className="bp-value">
        {used}%
      </text>
      <text y="-215" fontSize="22" fill="currentColor">
        {status}
      </text>
    </g>
  );
}
