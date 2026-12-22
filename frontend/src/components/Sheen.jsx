import { m, useReducedMotion } from 'framer-motion';
import { EASE } from '../lib/motion';

/**
 * A single pass of light across a glossy surface the first time it scrolls into view.
 * The parent needs `position: relative; overflow: hidden`.
 */
export default function Sheen({ delay = 0, amount = 0.6 }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <m.span
      className="sheen"
      aria-hidden="true"
      initial={{ x: '-130%' }}
      whileInView={{ x: '130%' }}
      viewport={{ once: true, amount }}
      transition={{ duration: 1.5, ease: EASE, delay }}
    />
  );
}
