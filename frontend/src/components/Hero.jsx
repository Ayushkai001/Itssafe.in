import { useRef } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import band480 from '../assets/warble/hero-band-480.webp';
import band800 from '../assets/warble/hero-band-800.webp';
import { useContact } from './contact/context';
import { useViewer3D } from './viewer3d/context';
import { useYou } from './you/context';
import Swap from './you/Swap';
import Honeycomb from './Honeycomb';
import { DAY_BY_KEY } from '../lib/you';
import { EASE, EASE_OUT } from '../lib/motion';

const DEFAULT_SUB = 'Continuous health monitoring, and a warning up to nine minutes before fatigue sets in.';

/**
 * The cover of the company pitch, brought to life: the name on the left, a glossy honeycomb on the
 * right with the band floating in its light. Greets a returning visitor by name.
 */
export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { openContact } = useContact();
  const { openViewer } = useViewer3D();
  const { displayName, day } = useYou();

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  const eyebrow = displayName ? `Made for ${displayName}` : 'Warble AI 3.0';
  const sub = DAY_BY_KEY[day]?.hero ?? DEFAULT_SUB;

  const rise = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1.1, ease: EASE, delay },
        };

  return (
    <section id="top" ref={ref} className="hero" data-theme="light" aria-labelledby="hero-title">
      <m.div className="hero__copy" style={reduce ? undefined : { y: copyY }}>
        <m.p className="t-eyebrow hero__eyebrow" {...rise(0.1)}>
          <Swap id={eyebrow}>{eyebrow}</Swap>
        </m.p>
        <m.h1 id="hero-title" className="hero__title" {...rise(0.2)}>
          Machine <br />
          conscious.
        </m.h1>
        <m.p className="hero__sub" {...rise(0.3)}>
          <Swap id={day ?? 'default'}>{sub}</Swap>
        </m.p>
        <m.div className="actions hero__actions" {...rise(0.4)}>
          <button type="button" className="btn" onClick={openContact}>
            Get in touch
          </button>
          <button
            type="button"
            className="v3d-badge-btn v3d-badge-btn--light"
            onClick={openViewer}
            aria-label="Inspect Warble AI 3.0 in 3D"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
            <span>360° Inspect in 3D</span>
          </button>
        </m.div>
        <m.p className="hero__by" {...rise(0.5)}>
          <strong>Warble AI</strong> by ITSSAFE SOLUTIONS
        </m.p>
      </m.div>

      <m.div className="hero__visual" style={reduce ? undefined : { y: visualY }}>
        <Honeycomb />
        <span className="hero__glow" aria-hidden="true" />
        <m.img
          className="hero__band"
          src={band800}
          srcSet={`${band480} 480w, ${band800} 800w`}
          sizes="(min-width: 1024px) 340px, 55vw"
          width="800"
          height="1130"
          alt="Warble AI: the black module on its orange hexagonal-vent band"
          fetchPriority="high"
          initial={reduce ? false : { opacity: 0, y: 60, rotate: -8, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, rotate: -6, scale: 1 }}
          transition={{ duration: 1.8, ease: EASE_OUT, delay: 0.35 }}
        />
      </m.div>
    </section>
  );
}
