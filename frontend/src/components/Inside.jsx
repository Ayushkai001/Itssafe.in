import Icon from './Icons';
import Reveal from './Reveal';
import Sheen from './Sheen';
import WarbleVideo from './WarbleVideo';
import { keepCompounds } from '../lib/text';

const LAYERS = [
  { icon: 'cpu', title: 'Embedded', copy: 'Systems developed in-house.', tone: 'ink' },
  { icon: 'circuitCard', title: 'Custom PCB', copy: 'Boards designed by us.', tone: 'blue' },
  { icon: 'burst', title: 'Own AI', copy: 'Proprietary architecture.', tone: 'orange' },
  { icon: 'shieldCheck', title: 'Patented', copy: 'Every technology.', tone: 'green' },
];

/** Made in India: the original Figma animation, untouched, and the four layers we build. */
export default function Inside() {
  return (
    <section id="inside" className="inside" data-theme="light" aria-labelledby="inside-title">
      <div className="wrap-wide inside__head">
        <Reveal as="p" className="t-eyebrow">
          Made in India
        </Reveal>
        <Reveal as="h2" id="inside-title" className="t-h2 t-mixed" delay={0.06}>
          Every layer, <strong>designed by us.</strong>
        </Reveal>
        <Reveal as="p" className="t-lead inside__lead" delay={0.12}>
          {keepCompounds(
            'Embedded systems, custom-designed PCB boards and proprietary AI architecture, all developed in-house in India and patented. Built for Indians, to understand a body like yours.',
          )}
        </Reveal>
      </div>

      <Reveal y={56} amount={0.1} className="inside__stage">
        <WarbleVideo className="inside__video" />
      </Reveal>

      <ul className="wrap-wide inside__layers">
        {LAYERS.map((l, i) => (
          <Reveal as="li" key={l.title} className="inside-layer" delay={0.08 * i} y={24} amount={0.5}>
            <div className={`inside-layer__tile inside-layer__tile--${l.tone}`}>
              <Sheen delay={0.5 + i * 0.12} />
              <Icon name={l.icon} strokeWidth={1.6} draw delay={0.2 + i * 0.1} />
              <h3 className="inside-layer__title">{l.title}</h3>
            </div>
            <p className="inside-layer__copy">{keepCompounds(l.copy)}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
