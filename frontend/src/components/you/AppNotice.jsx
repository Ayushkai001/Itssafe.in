import { m, useReducedMotion } from 'framer-motion';
import appMark from '../../assets/brand/warble-app-mark.png';

/**
 * One notification from the Warble AI app on the wearer's phone. The band itself has no screen,
 * so this is where its readings and alerts appear. A buzzing notice gives a small shake once
 * it scrolls into view, the way the band buzzes on the wrist.
 */
export default function AppNotice({ tone = 'ok', title, body, buzz = false, when = 'now' }) {
  const reduce = useReducedMotion();
  const shake =
    buzz && !reduce
      ? {
          whileInView: { x: [0, -4, 4, -4, 4, -2, 2, 0] },
          viewport: { once: true, amount: 0.9 },
          transition: { duration: 0.6, delay: 0.9 },
        }
      : {};

  return (
    <m.div className="notice" data-tone={tone} {...shake}>
      <span className="notice__icon" aria-hidden="true">
        <img src={appMark} alt="" width="192" height="120" decoding="async" />
      </span>
      <span className="notice__body">
        <span className="notice__meta">
          <span>Warble AI</span>
          <span>{when}</span>
        </span>
        <span className="notice__title">{title}</span>
        <span className="notice__text">{body}</span>
      </span>
    </m.div>
  );
}
