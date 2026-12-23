import { useRef } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
// Studio render 11, orange strap: the band on a light surface that suits the light page, with its
// own light and shadow. Only empty surface is trimmed from the sides (x 245–1665 of 1920), so the
// band fills more of the frame.
import photo720 from '../assets/warble/hero-photo-11-orange-720.webp';
import photo1040 from '../assets/warble/hero-photo-11-orange-1040.webp';
import photo1420 from '../assets/warble/hero-photo-11-orange-1420.webp';
import Icon from './Icons';
import { useContact } from './contact/context';
import { useViewer3D } from './viewer3d/context';
import { useYou } from './you/context';
import Swap from './you/Swap';
import { DAY_BY_KEY } from '../lib/you';
import { EASE, EASE_OUT } from '../lib/motion';

const DEFAULT_SUB = 'Expert in physiological Sensing.';

/** Shown in the photo's bottom-left corner. */
const BADGES = [
  { icon: 'droplet', label: 'Waterproof' },
  { icon: 'flame', label: 'Fireproof' },
];

/**
 * The name on the left, the studio photo of the band on the right. Greets a returning visitor by
 * name.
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
            aria-label="Inspect Warble AI 5.0 in 3D"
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
        <m.img
          className="hero__photo"
          src={photo1040}
          srcSet={`${photo720} 720w, ${photo1040} 1040w, ${photo1420} 1420w`}
          sizes="(min-width: 2200px) 1200px, (min-width: 1024px) min(53vw, 1000px), 100vw"
          width="1420"
          height="1080"
          alt="Warble AI: the black module with the ITSSAFE lotus on its orange vented band, on a light surface"
          fetchPriority="high"
          initial={reduce ? false : { opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease: EASE_OUT, delay: 0.3 }}
        />
        <m.ul className="hero__badges" {...rise(0.9)}>
          {BADGES.map((b) => (
            <li key={b.label} className="hero__badge">
              <Icon name={b.icon} strokeWidth={1.8} />
              {b.label}
            </li>
          ))}
        </m.ul>
      </m.div>
    </section>
  );
}
