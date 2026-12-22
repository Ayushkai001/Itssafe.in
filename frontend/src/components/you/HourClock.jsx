import { useMemo, useRef } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { hhmm } from './useNow';

/*
 * The Warble AI app's hour clock (warbleai.in, console/charts/signature.jsx `ForecastClock hour`),
 * sized for the phone preview. One turn is one hour and the hand is the wall clock's minute hand.
 * Fatigue risk is the distance from the centre: the trace is the last 50 minutes behind the hand,
 * the wedge just ahead of it is the model's one forecast for the next 9 minutes, and the dashed
 * ring is the alert level. The readings are samples; the time is the visitor's own.
 */

const MIN = 60000;
const HOUR = 60 * MIN;
const HORIZON = 9;

const W = 240;
const S = 220;
const cx = W / 2;
const cy = S / 2;
const R = 78;
const r0 = 34;
const rad = (v) => r0 + v * (R - r0);

const polar = (r, deg) => {
  const a = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
};
const pt = ([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`;

function arcPath(rIn, rOut, a0, a1) {
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  return `M${pt(polar(rOut, a0))}A${rOut},${rOut} 0 ${large} 1 ${pt(polar(rOut, a1))}L${pt(polar(rIn, a1))}A${rIn},${rIn} 0 ${large} 0 ${pt(polar(rIn, a0))}Z`;
}

/** Wall-clock time in ms, so twelve is :00 even where the offset isn't whole hours (India, +5:30). */
const localMs = (t) => t - new Date(t).getTimezoneOffset() * MIN;

/** Sample risk for the last 50 minutes, every 30 seconds, drifting up to `risk` with small waves. */
function sampleRisk(risk, seed) {
  const n = 100;
  return Array.from({ length: n + 1 }, (_, k) => {
    const p = k / n;
    const wave = -0.13 + 0.06 * Math.sin(p * 8 + seed) + 0.025 * Math.sin(p * 27 + seed * 2);
    return Math.min(0.97, Math.max(0.02, risk + (1 - p) * wave));
  });
}

export default function HourClock({ risk, alertAt, now, seed = 0 }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const play = reduce || inView;

  const nowA = -90 + ((localMs(now) % HOUR) / HOUR) * 360;
  const ang = (t) => nowA - ((now - t) / HOUR) * 360;
  const nextA = ang(now + HORIZON * MIN);
  const ahead = now + HORIZON * MIN;

  const trace = useMemo(() => {
    const values = sampleRisk(risk, seed);
    const t0 = now - 50 * MIN;
    const step = (50 * MIN) / (values.length - 1);
    const outer = values.map((v, i) => polar(rad(v), ang(t0 + i * step)));
    const inner = values.map((_, i) => polar(r0, ang(t0 + i * step))).reverse();
    return {
      line: `M${outer.map(pt).join('L')}`,
      area: `M${outer.map(pt).join('L')}L${inner.map(pt).join('L')}Z`,
    };
    // `ang` only depends on `now`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [risk, seed, now]);

  // Eight marks, 7.5 minutes apart; each shows the one time inside this hour (51 min back to 9 ahead).
  const markTime = (k) => {
    let t = now - (localMs(now) % HOUR) + k * 7.5 * MIN;
    if (t >= ahead) t -= HOUR;
    if (t < ahead - HOUR) t += HOUR;
    return t;
  };
  const side = (a) => Math.abs(Math.cos((a * Math.PI) / 180)) > 0.9;
  const anchor = (a) => {
    const c = Math.cos((a * Math.PI) / 180);
    return Math.abs(c) < 0.2 ? 'middle' : c > 0 ? 'start' : 'end';
  };
  const labelAt = (a) => {
    const [x, y] = polar(side(a) ? R + 13 : R + 18, a);
    return { x, y, anchor: anchor(a) };
  };
  // An hour label steps aside for the hand's "now" when they would overlap.
  const clear = (a) => Math.abs(((a - nowA + 540) % 360) - 180) > 22;
  const pct = Math.round(risk * 100);
  const hand = [polar(r0, nowA), polar(R + 10, nowA)];
  const nowLabel = labelAt(nowA);

  return (
    <svg
      ref={ref}
      className="app-clock"
      viewBox={`0 0 ${W} ${S}`}
      role="img"
      aria-label={`Hour clock: the last 50 minutes and the next 9, now ${hhmm(now)}. ${pct}% chance of fatigue by ${hhmm(ahead)}. Alert level ${Math.round(alertAt * 100)}%.`}
      data-play={play ? 'true' : 'false'}
    >
      {/* rings: 25, 50, 75, 100 % */}
      {[0.25, 0.5, 0.75, 1].map((p) => (
        <circle key={p} cx={cx} cy={cy} r={rad(p)} className={p === 1 ? 'app-clock__rim' : 'app-clock__ring'} />
      ))}
      {/* four ticks to each mark, a long one at each mark */}
      {Array.from({ length: 32 }, (_, i) => {
        const a = -90 + (i * 360) / 32;
        const major = i % 4 === 0;
        const [x1, y1] = polar(R + 3, a);
        const [x2, y2] = polar(R + (major ? 9 : 6), a);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className={major ? 'app-clock__tick--major' : 'app-clock__tick'} />;
      })}

      {/* the next nine minutes, just ahead of the hand */}
      <g className="app-clock__wedge">
        <path d={arcPath(r0, R, nowA, nextA)} className="app-clock__slot" />
        <path d={arcPath(r0, rad(risk), nowA, nextA)} className="app-clock__next" />
      </g>

      {/* the last 50 minutes */}
      <g className="app-clock__past">
        <path d={trace.area} className="app-clock__area" />
        <path d={trace.line} pathLength="1" className="app-clock__trace" />
      </g>

      {/* alert level */}
      <circle cx={cx} cy={cy} r={rad(alertAt)} className="app-clock__alert" />

      {/* the hand: now */}
      <line x1={hand[0][0]} y1={hand[0][1]} x2={hand[1][0]} y2={hand[1][1]} className="app-clock__hand" />

      {/* centre */}
      <circle cx={cx} cy={cy} r={r0 - 4} className="app-clock__disc" />
      <text x={cx} y={cy + 2} textAnchor="middle" className="app-clock__num">
        {pct}%
      </text>
      <text x={cx} y={cy + 14} textAnchor="middle" className="app-clock__cap">
        by {hhmm(ahead)}
      </text>

      {/* times round the dial */}
      {Array.from({ length: 8 }, (_, k) => {
        const a = -90 + k * 45;
        if (!clear(a)) return null;
        const { x, y, anchor: textAnchor } = labelAt(a);
        return (
          <text key={k} x={x} y={y} dy="0.32em" textAnchor={textAnchor} className="app-clock__lbl">
            {hhmm(markTime(k))}
          </text>
        );
      })}
      <text x={nowLabel.x} y={nowLabel.y} dy="0.32em" textAnchor={nowLabel.anchor} className="app-clock__lbl app-clock__lbl--now">
        now
      </text>
    </svg>
  );
}
