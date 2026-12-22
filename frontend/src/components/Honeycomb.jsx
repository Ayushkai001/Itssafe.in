import { useRef } from 'react';

/*
 * The honeycomb from the company pitch: rows of soft grey cells alternating with offset rows of
 * pale peach (as on the deck's closing slide), with a few orange and ink cells as accents.
 * It echoes the vents in the band itself.
 */
const R = 60; // circumradius of a pointy-top hexagon
const W = Math.sqrt(3) * R;
const ROW = 1.5 * R;
const COLS = 7;
const ROWS = 10;
const INSET = 0.84; // leaves the gaps between cells
const INK = new Set(['1-3', '4-1', '6-5', '8-2']);
const ORANGE = new Set(['0-5', '2-1', '3-4', '5-0', '7-3', '9-5']);

const VIEW_W = COLS * W;
const VIEW_H = ROWS * ROW;

function hexPoints(cx, cy, r) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 180) * (60 * i - 90);
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
}

const CELLS = [];
for (let row = 0; row < ROWS; row += 1) {
  const offset = row % 2 === 1;
  for (let col = -1; col <= COLS; col += 1) {
    const cx = col * W + (offset ? W / 2 : 0) + W / 2;
    const cy = row * ROW + R * 0.6;
    const id = `${row}-${col}`;
    const tone = INK.has(id) ? 'ink' : ORANGE.has(id) ? 'orange' : offset ? 'peach' : 'grey';
    // Cells pop in outward from the middle, where the band sits.
    const dist = Math.hypot(cx - VIEW_W / 2, cy - VIEW_H / 2) / VIEW_H;
    CELLS.push({ key: `${row}-${col}`, points: hexPoints(cx, cy, R * INSET), tone, delay: 0.15 + dist * 0.9 });
  }
}

export default function Honeycomb({ className = '' }) {
  const ref = useRef(null);

  // A soft highlight follows the pointer across the cells. Written straight to CSS variables,
  // so moving the mouse never re-renders React.
  const onPointerMove = (e) => {
    const el = ref.current;
    if (!el || e.pointerType === 'touch') return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <div ref={ref} className={`honeycomb ${className}`} onPointerMove={onPointerMove} aria-hidden="true">
      <svg viewBox={`0 0 ${VIEW_W.toFixed(0)} ${VIEW_H.toFixed(0)}`} preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="hc-orange" x1="0" y1="0" x2="0.35" y2="1">
            <stop offset="0" stopColor="#f68a45" />
            <stop offset="0.5" stopColor="#e65a0a" />
            <stop offset="1" stopColor="#c94c07" />
          </linearGradient>
          <linearGradient id="hc-peach" x1="0" y1="0" x2="0.35" y2="1">
            <stop offset="0" stopColor="#fff4ec" />
            <stop offset="0.55" stopColor="#fce5d3" />
            <stop offset="1" stopColor="#f7d6bb" />
          </linearGradient>
          <linearGradient id="hc-grey" x1="0" y1="0" x2="0.35" y2="1">
            <stop offset="0" stopColor="#f7f8fa" />
            <stop offset="0.55" stopColor="#e8ebef" />
            <stop offset="1" stopColor="#dadee4" />
          </linearGradient>
          <linearGradient id="hc-ink" x1="0" y1="0" x2="0.35" y2="1">
            <stop offset="0" stopColor="#2f3a4c" />
            <stop offset="0.55" stopColor="#151a24" />
            <stop offset="1" stopColor="#0c0f15" />
          </linearGradient>
        </defs>
        {CELLS.map((c) => (
          <polygon
            key={c.key}
            className={`honeycomb__cell honeycomb__cell--${c.tone}`}
            points={c.points}
            fill={`url(#hc-${c.tone})`}
            style={{ animationDelay: `${c.delay.toFixed(2)}s` }}
          />
        ))}
      </svg>
      <span className="honeycomb__sweep" />
      <span className="honeycomb__spot" />
    </div>
  );
}
