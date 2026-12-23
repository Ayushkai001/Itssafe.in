// The back of the band: studio render 05 (orange strap), its sensor window and "Made in India" on
// a light studio floor. A still photo: its floor fades into the card, as the Protect photo does.
import back800 from '../assets/warble/closing-back-05-800.webp';
import back1400 from '../assets/warble/closing-back-05-1400.webp';
import Reveal from './Reveal';
import { useContact } from './contact/context';
import Sheen from './Sheen';
import Swap from './you/Swap';
import { useYou } from './you/context';
import { DAY_BY_KEY } from '../lib/you';

const DEFAULT_SUB = 'Continuous health monitoring and early alerts, on your wrist.';

export default function Closing() {
  const { openContact } = useContact();
  const { displayName, day } = useYou();
  const title = displayName ? `${displayName}, your Warble AI is ready.` : 'Get Warble AI';
  const sub = DAY_BY_KEY[day]?.closing ?? DEFAULT_SUB;

  return (
    <section id="meet" className="closing" data-theme="light" aria-labelledby="meet-title">
      <Reveal y={56} amount={0.2} className="wrap-wide">
        <div className="closing__card">
          <span className="closing__shine" aria-hidden="true">
            <Sheen delay={0.3} amount={0.5} />
          </span>
          <div className="closing__visual">
            <img
              className="closing__photo"
              src={back1400}
              srcSet={`${back800} 800w, ${back1400} 1400w`}
              sizes="(min-width: 1024px) 720px, 150vw"
              width="1400"
              height="788"
              alt="The back of Warble AI: its sensor window for heart rate, SpO2, skin temperature and EDA, marked Made in India"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="closing__copy">
            <div className="closing__badge">
              <span className="closing__badge-dot" />
              <span>{displayName ? `Made for ${displayName}` : 'Warble AI'}</span>
            </div>
            <h2 id="meet-title" className="t-h2 closing__title">
              <Swap id={title}>{title}</Swap>
            </h2>
            <p className="t-lead closing__sub">
              <Swap id={day ?? 'default'}>{sub}</Swap>
            </p>
            <div className="actions closing__actions">
              <button type="button" className="btn closing__cta" onClick={openContact}>
                Get in touch
              </button>
              <a className="link closing__link" href="#top">
                <span>Back to top</span>
                <span className="chev" aria-hidden="true">
                  &nbsp;›
                </span>
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
