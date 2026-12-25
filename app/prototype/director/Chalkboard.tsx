import { useRef, useState, type PointerEvent } from 'react';
import { camera } from './hybrid';

type Mark = [number, number, number, number];
export type Drawing = { beat: string; marks: Mark[] };

function stroke([x, y, endX, endY]: Mark) {
  const width = Math.abs(endX - x);
  const height = Math.abs(endY - y);
  if (width < 10 && height < 10) return <circle cx={x} cy={y} r="9" fill="#fff4b5" />;
  if (height < 25 || width < 25) return <line x1={x} y1={y} x2={endX} y2={endY} />;
  return <ellipse cx={(x + endX) / 2} cy={(y + endY) / 2} rx={width / 2} ry={height / 2} />;
}

// Coordinates stay in the film's viewBox even when the preview is letterboxed.
function point(event: PointerEvent<SVGSVGElement>) {
  const svg = event.currentTarget;
  const matrix = svg.getScreenCTM();
  if (!matrix) return;
  const { x, y } = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
  const { width, height } = svg.viewBox.baseVal;
  if (x < 0 || x > width || y < 0 || y > height) return;
  if (width > height && x >= camera.x && y >= camera.y) return;
  return [Math.round(x), Math.round(y)] as const;
}

export function Chalkboard({ portrait, marks, editable, onChange }: {
  portrait: boolean;
  marks: Mark[];
  editable: boolean;
  onChange: (marks: Mark[]) => void;
}) {
  const drag = useRef<{ pointer: number; x: number; y: number } | null>(null);
  const [draft, setDraft] = useState<Mark | null>(null);

  function draw(event: PointerEvent<SVGSVGElement>, finish: boolean) {
    const start = drag.current;
    if (start?.pointer !== event.pointerId) return;
    const end = point(event);
    const mark: Mark | null = end ? [start.x, start.y, ...end] : draft;
    if (!finish) return setDraft(mark);
    drag.current = null;
    setDraft(null);
    // Only publish completed marks. Keep the relay payload small.
    if (mark) onChange([...marks.slice(-7), mark]);
  }

  return (
    <svg className="dr-chalkboard" aria-hidden="true" data-editable={editable}
      viewBox={portrait ? '0 0 720 1280' : '0 0 1280 720'}
      stroke="#ffda78" strokeWidth="4" strokeLinecap="round" fill="none"
      onPointerDown={(event) => {
        if (!editable || event.button !== 0 || drag.current) return;
        const origin = point(event);
        if (!origin) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = { pointer: event.pointerId, x: origin[0], y: origin[1] };
        setDraft([...origin, ...origin]);
      }}
      onPointerMove={(event) => draw(event, false)}
      onPointerUp={(event) => draw(event, true)}
      onLostPointerCapture={(event) => {
        if (event.pointerId !== drag.current?.pointer) return;
        drag.current = null;
        setDraft(null);
      }}
    >
      {editable && <rect width="100%" height="100%" stroke="none" fill="transparent" />}
      {marks.map((mark, i) => <g key={i}>{stroke(mark)}</g>)}
      {draft && stroke(draft)}
      {editable && !portrait && (
        <g transform={`translate(${camera.x} ${camera.y})`} pointerEvents="none" strokeWidth="2" stroke="#55c8df">
          <rect width={camera.width} height={camera.height} fill="#061923" fillOpacity=".94" rx="9" strokeDasharray="7 6" />
          <g transform="translate(128 56)" strokeLinejoin="round">
            <rect x="-21" y="-11" width="28" height="22" rx="5" />
            <path d="M7 -4L20 -11V11L7 4Z" />
          </g>
          <text x="128" y="98" fill="#95dcea" stroke="none" textAnchor="middle" fontSize="18" letterSpacing="2">KAMERA OBS</text>
        </g>
      )}
    </svg>
  );
}
