import { useMemo, useState } from 'react';
// Studio render 11: the band on a light surface, with more floor and background added above
// and below (extended locally) so the band sits with room around it rather than edge to edge.
import band800 from '../assets/warble/closer-band-11-800.webp';
import band1280 from '../assets/warble/closer-band-11-1280.webp';
import band1920 from '../assets/warble/closer-band-11-1920.webp';
import sensorImg from '../assets/warble/sensor.png';
import Physiology from '../assets/warble/physiology.png';
import { useViewer3D } from './viewer3d/context';
import { useYou } from './you/context';
import Reveal from './Reveal';
import AppNotice from './you/AppNotice';
import Icon from './Icons';
import { useNow } from './you/useNow';
import { keepCompounds } from '../lib/text';
import { dayOrDefault } from '../lib/you';

/** Always first, and open by default. */
const LEAD = 'Predictive';

const ITEMS = [
  {
    id: 'Predictive',
    label: 'Predictive',
    text: 'Knows you’re tiring up to nine minutes before you feel it. Our own AI, built for India and trained over crores of data windows.',
    // Not a picture: the alert itself, as it would reach the visitor's phone on a day like theirs.
    visual: 'alert',
    goals: ['fatigue'],
  },
  {
    id: 'physiology',
    label: 'Physiology',
    text: 'Reads your heart and oxygen continuously, and understands what the signals mean for you.',
    img: { src: Physiology, w: 1070, h: 908 },
    fit: 'physiology',
    alt: 'Physiological signals: ECG, RPW, EMG, and FMG fused monitoring',
    goals: ['heart', 'oxygen', 'skin'],
  },
  {
    id: 'sensors',
    label: 'Sensors',
    text: 'Our own sensors, on a circuit board we designed, read your body in real time.',
    img: { src: sensorImg, w: 1110, h: 1320 },
    fit: 'sensor',
    alt: 'Custom in-house Warble AI PCB board with sensors',
    goals: ['heart', 'oxygen', 'skin'],
  },
  {
    id: 'water',
    label: 'Water resistance',
    text: 'Light enough to forget you’re wearing it, tough enough to trust. Water-resistant, built for the moments that push back.',
    img: {
      src: band1280,
      srcSet: `${band800} 800w, ${band1280} 1280w, ${band1920} 1920w`,
      // A framed print about three-quarters of the stage wide (see .cl__img--water).
      sizes: '(min-width: 1024px) 660px, (min-width: 768px) 70vw, 85vw',
      w: 1920,
      h: 1392,
    },
    fit: 'water',
    alt: 'Warble AI on a light surface',
    // Shown in the photo's bottom-left corner.
    badges: [
      { icon: 'droplet', label: 'Waterproof' },
      { icon: 'shieldBolt', label: 'Spark-proof' },
    ],
    goals: [],
    days: ['outdoor', 'sport'],
  },
];

/** "3:40 pm" → minutes since midnight. */
const minutesOf = (time) => {
  const [, h, m, ap] = time.match(/(\d+):(\d+)\s*(am|pm)/i);
  return ((+h % 12) + (ap.toLowerCase() === 'pm' ? 12 : 0)) * 60 + +m;
};

/** "7h ago" / "40m ago", the way a lock screen dates an older notice. */
const ago = (min) => (min >= 60 ? `${Math.round(min / 60)}h ago` : `${min}m ago`);

/**
 * The forecast as it reaches the visitor's phone: their day's buzz alert over an earlier, calmer
 * notice, on a lock screen showing the visitor's own time and date.
 */
function AlertPhone({ day }) {
  const now = useNow();
  const { moments } = dayOrDefault(day);
  const alert = moments.find((mo) => mo.buzz) ?? moments[0];
  const earlier = moments[0];
  const time = new Date(now).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).replace(/\s?[ap]\.?m\.?$/i, '');
  const date = new Date(now).toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' });
  return (
    <div className="cl-phone">
      <div className="cl-phone__screen">
        <p className="cl-phone__time">{time}</p>
        <p className="cl-phone__date">{date}</p>
        <div className="cl-phone__stack">
          <AppNotice tone={alert.tone} title={alert.notice.title} body={alert.notice.body} buzz />
          <AppNotice
            tone={earlier.tone}
            title={earlier.notice.title}
            body={earlier.notice.body}
            when={ago(minutesOf(alert.time) - minutesOf(earlier.time))}
          />
        </div>
      </div>
    </div>
  );
}

/** How closely a feature matches what this visitor told us they care about. */
function relevance(item, goals, day) {
  return item.goals.filter((g) => goals.includes(g)).length + (item.days?.includes(day) ? 1 : 0);
}

/**
 * "Take a closer look." — pick a detail and the product view crossfades to it. Predictive always
 * leads and is open by default; the details a visitor said matter to them come next.
 */
export default function CloserLook() {
  const [active, setActive] = useState(0);
  const { openViewer } = useViewer3D();
  const { goals, day } = useYou();
  const items = useMemo(() => {
    const lead = ITEMS.filter((it) => it.id === LEAD);
    // Stable sort: equal scores keep their original order.
    const rest = ITEMS.filter((it) => it.id !== LEAD).sort(
      (a, b) => relevance(b, goals, day) - relevance(a, goals, day),
    );
    return [...lead, ...rest];
  }, [goals, day]);

  // When the order changes, go back to the lead (Predictive).
  const orderKey = items.map((it) => it.id).join();
  const [shownOrder, setShownOrder] = useState(orderKey);
  if (shownOrder !== orderKey) {
    setShownOrder(orderKey);
    setActive(0);
  }

  return (
    <section id="closer-look" className="cl" data-theme="light" aria-labelledby="cl-title">
      <div className="wrap-wide">
        <div className="cl__head">
          <Reveal as="h2" id="cl-title" className="t-section-title t-mixed">
            Take a <strong>closer look.</strong>
          </Reveal>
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
        </div>

        <Reveal y={48} amount={0.15} className="cl__stage">
          <div className="cl__media">
            {items.map((it, i) =>
              it.visual === 'alert' ? (
                <div
                  key={it.id}
                  className="cl__img cl__img--alert"
                  data-active={i === active}
                  aria-hidden={i !== active}
                >
                  <AlertPhone day={day} />
                </div>
              ) : (
                <img
                  key={it.id}
                  className={`cl__img cl__img--${it.fit}`}
                  data-active={i === active}
                  src={it.img.src}
                  srcSet={it.img.srcSet}
                  sizes={it.img.sizes ?? '(min-width: 1024px) 760px, 90vw'}
                  width={it.img.w}
                  height={it.img.h}
                  alt={i === active ? it.alt : ''}
                  aria-hidden={i !== active}
                  loading="lazy"
                  decoding="async"
                />
              ),
            )}
            {items.map(
              (it, i) =>
                it.badges && (
                  <ul key={`${it.id}-badges`} className="cl__badges" data-active={i === active} aria-hidden={i !== active}>
                    {it.badges.map((b) => (
                      <li key={b.label} className="cl__badge">
                        <Icon name={b.icon} strokeWidth={1.8} />
                        {b.label}
                      </li>
                    ))}
                  </ul>
                ),
            )}
          </div>

          <ul className="cl__pills">
            {items.map((it, i) => {
              const open = i === active;
              return (
                <li key={it.id} className="cl-pill" data-active={open}>
                  <button type="button" className="cl-pill__button" aria-expanded={open} onClick={() => setActive(i)}>
                    <span className="cl-pill__icon" aria-hidden="true">
                      <svg width="12" height="12" viewBox="0 0 12 12">
                        <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                    </span>
                    <span className="cl-pill__content">
                      <span className="cl-pill__swap cl-pill__swap--label" aria-hidden={open}>
                        <span className="cl-pill__label">{it.label}</span>
                      </span>
                      <span className="cl-pill__swap cl-pill__swap--text" aria-hidden={!open}>
                        <span className="cl-pill__text">
                          <strong>{it.label}.</strong> {keepCompounds(it.text)}
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
