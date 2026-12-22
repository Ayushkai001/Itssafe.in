import Icon from './Icons';
import Reveal from './Reveal';
import WarbleVideo from './WarbleVideo';
import lotus from '../assets/brand/logo2.png';
import { keepCompounds } from '../lib/text';

const LAYERS = [
  { icon: 'cpu', title: 'Embedded', copy: 'Systems developed in-house.' },
  { icon: 'circuitCard', title: 'Custom PCB', copy: 'Boards designed by us.' },
  // Our own AI carries our own mark: the ITSSAFE lotus, in place of a stock icon.
  { logo: true, title: 'Own AI', copy: 'Proprietary architecture.' },
  { icon: 'shieldCheck', title: 'Patented', copy: 'Every technology.' },
];

/**
 * Made in India: the original Figma animation, untouched, with the title in its top-left corner and
 * the "Made in India" label in its bottom-left corner, and the four layers we build.
 */
export default function Inside() {
  return (
    <section id="inside" className="inside" data-theme="light" aria-labelledby="inside-title">
      <Reveal y={56} amount={0.1} className="inside__stage">
        <WarbleVideo className="inside__video" />
        {/* Title in the video's top-left corner, label in its bottom-left corner. */}
        <div className="inside__head">
          <Reveal as="h2" id="inside-title" className="t-h2 t-mixed" delay={0.2}>
            Band, <strong>Your Body Loves</strong>
          </Reveal>
        </div>
        <div className="inside__foot">
          <Reveal as="p" className="t-eyebrow" delay={0.32}>
            Made in India
          </Reveal>
        </div>
      </Reveal>

      <ul className="wrap-wide inside__layers">
        {LAYERS.map((l, i) => (
          <Reveal as="li" key={l.title} className="inside-layer" delay={0.08 * i} y={24} amount={0.5}>
            {l.logo ? (
              <span className="inside-layer__logo" style={{ '--logo': `url(${lotus})` }} aria-hidden="true" />
            ) : (
              <Icon name={l.icon} strokeWidth={1.5} draw delay={0.2 + i * 0.1} />
            )}
            <h3 className="t-card-title inside-layer__title">{l.title}</h3>
            <p className="inside-layer__copy">{keepCompounds(l.copy)}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
