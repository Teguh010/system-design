import type { ReactNode } from 'react';

// SVG animation time follows Director playback, including pauses, replay and OBS seeks.
const ease = { calcMode: 'spline', keyTimes: '0;1', keySplines: '.22 .7 .24 1' } as const;

export function Reveal({ at, children, rise = 12 }: { at: number; children: ReactNode; rise?: number }) {
  if (at === 0 && rise === 0) return <>{children}</>;
  return (
    <g opacity="0">
      <animate attributeName="opacity" from="0" to="1" begin={at + 's'} dur=".35s" fill="freeze" />
      <animateTransform attributeName="transform" type="translate" from={'0 ' + rise} to="0 0"
        begin={at + 's'} dur=".5s" fill="freeze" {...ease} />
      {children}
    </g>
  );
}

export function Bar({ at, width, fill, x = 0, duration = 1 }: {
  at: number; width: number; fill: string; x?: number; duration?: number;
}) {
  return (
    <g transform={`translate(${x} 22)`}>
      <rect width="0" height="30" rx="5" fill={fill}>
        <animate attributeName="width" from="0" to={width} begin={at + 's'} dur={duration + 's'} fill="freeze" {...ease} />
      </rect>
      <rect width="4" height="30" rx="2" fill="#eaffff" opacity="0">
        <animate attributeName="x" from="0" to={width - 4} begin={at + 's'} dur={duration + 's'} {...ease} />
        <animate attributeName="opacity" values="0;1;1;0" begin={at + 's'} dur={duration + 's'} />
      </rect>
    </g>
  );
}
