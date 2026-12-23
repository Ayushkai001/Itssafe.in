import { m, useReducedMotion } from 'framer-motion';
import { EASE } from '../lib/motion';

// 24-unit line icons matching the glyphs used in the Figma design.
const RAY = (a, r1 = 5, r2 = 10) => {
  const rad = (a * Math.PI) / 180;
  const p = (r) => `${(12 + r * Math.cos(rad)).toFixed(2)} ${(12 + r * Math.sin(rad)).toFixed(2)}`;
  return { d: `M${p(r1)}L${p(r2)}` };
};

const ICONS = {
  shieldCheck: [
    {
      d: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z',
    },
    { d: 'm9 12 2 2 4-4' },
  ],
  droplet: [{ d: 'M12 21.5a6.5 6.5 0 0 0 6.5-6.5c0-1.9-.95-3.7-2.85-5.25C13.75 8.2 12.45 6.1 12 3.5c-.45 2.6-1.75 4.7-3.65 6.25C6.45 11.3 5.5 13.1 5.5 15a6.5 6.5 0 0 0 6.5 6.5z' }],
  shieldBolt: [
    {
      d: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z',
    },
    { d: 'M12.9 7.5 10 12.3h4l-2.9 4.8' },
  ],
  flame: [
    {
      d: 'M12 21.5a6.5 6.5 0 0 0 6.5-6.5c0-3.1-1.7-5.3-3.4-7-.2 1.7-.9 2.9-2 3.6.4-3.1-1-5.9-3.3-8.1.1 2.8-1.1 4.7-2.7 6.5C5.9 11.5 5.5 13.2 5.5 15a6.5 6.5 0 0 0 6.5 6.5z',
    },
    { d: 'M12 21.5a2.5 2.5 0 0 1-2.5-2.5c0-1.4 1.1-2.4 2.5-3.9 1.4 1.5 2.5 2.5 2.5 3.9a2.5 2.5 0 0 1-2.5 2.5z' },
  ],
  burst: [{ circle: [12, 12, 2.6] }, ...[0, 45, 90, 135, 180, 225, 270, 315].map((a) => RAY(a))],
  watchPulse: [
    { rect: [6, 6, 12, 12, 3] },
    { d: 'M9 6l.55-2.75A1.5 1.5 0 0 1 11.02 2h1.96a1.5 1.5 0 0 1 1.47 1.25L15 6' },
    { d: 'M9 18l.55 2.75A1.5 1.5 0 0 0 11.02 22h1.96a1.5 1.5 0 0 0 1.47-1.25L15 18' },
    { d: 'M8.75 12h1.6l1.15-2.1 1.5 4.2 1.15-2.1h1.1' },
  ],
  users: [
    { circle: [9, 8, 3.25] },
    { d: 'M3 19.5V19a6 6 0 0 1 12 0v.5' },
    { circle: [16.75, 8.75, 2.5] },
    { d: 'M15.4 13.6A5 5 0 0 1 21 18.5v1' },
  ],
  cpu: [
    { rect: [5, 5, 14, 14, 2.5] },
    { d: 'M9.5 2v3M14.5 2v3M9.5 19v3M14.5 19v3M2 9.5h3M2 14.5h3M19 9.5h3M19 14.5h3' },
  ],
  // The four kinds of day a visitor can pick in "Make it yours".
  laptop: [{ rect: [4, 5, 16, 11, 2] }, { d: 'M2 19.5h20' }],
  footprints: [
    { d: 'M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z' },
    { d: 'M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z' },
    { d: 'M16 17h4' },
    { d: 'M4 13h4' },
  ],
  sun: [{ circle: [12, 12, 4] }, ...[0, 45, 90, 135, 180, 225, 270, 315].map((a) => RAY(a, 7.25, 9.75))],
  dumbbell: [
    { d: 'M7.5 12h9' },
    { rect: [4.5, 7, 3, 10, 1.2] },
    { rect: [16.5, 7, 3, 10, 1.2] },
    { d: 'M2.25 10v4M21.75 10v4' },
  ],
  circuitCard: [
    { rect: [2.5, 5, 19, 14, 2.5] },
    { dot: [7, 9.5, 1.15] },
    { d: 'M7 9.5h3.75v5H7.25' },
    { d: 'M15.5 9.5v5' },
  ],
};

export default function Icon({ name, strokeWidth = 2, draw = false, delay = 0, className, title }) {
  const reduce = useReducedMotion();
  const parts = ICONS[name] ?? [];
  const animate = draw && !reduce;

  const drawProps = (i) =>
    animate
      ? {
          initial: { pathLength: 0, opacity: 0 },
          whileInView: { pathLength: 1, opacity: 1 },
          viewport: { once: true, amount: 0.6 },
          transition: {
            pathLength: { duration: 1.1, ease: EASE, delay: delay + i * 0.08 },
            opacity: { duration: 0.2, delay: delay + i * 0.08 },
          },
        }
      : {};

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title ? <title>{title}</title> : null}
      {parts.map((p, i) => {
        if (p.dot) {
          const [cx, cy, r] = p.dot;
          return (
            <m.circle
              key={i}
              cx={cx}
              cy={cy}
              r={r}
              fill="currentColor"
              stroke="none"
              {...(animate
                ? {
                    initial: { scale: 0 },
                    whileInView: { scale: 1 },
                    viewport: { once: true, amount: 0.6 },
                    transition: { duration: 0.5, ease: EASE, delay: delay + 0.5 },
                  }
                : {})}
            />
          );
        }
        if (p.circle) {
          const [cx, cy, r] = p.circle;
          return <m.circle key={i} cx={cx} cy={cy} r={r} {...drawProps(i)} />;
        }
        if (p.rect) {
          const [x, y, w, h, rx] = p.rect;
          return <m.rect key={i} x={x} y={y} width={w} height={h} rx={rx} {...drawProps(i)} />;
        }
        return <m.path key={i} d={p.d} {...drawProps(i)} />;
      })}
    </svg>
  );
}
