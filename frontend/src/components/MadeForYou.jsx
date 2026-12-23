import clasp800 from '../assets/warble/warble-clasp-800.webp';
import clasp1600 from '../assets/warble/warble-clasp-1600.webp';
import clasp2400 from '../assets/warble/warble-clasp-2400.webp';
import Reveal from './Reveal';
import Swap from './you/Swap';
import { useYou } from './you/context';
import DayMoments from './you/DayMoments';
import HourClock from './you/HourClock';
import { hhmm, useNow } from './you/useNow';
import appMark from '../assets/brand/warble-app-mark.png';
import { ALERT_AT, DAY_BY_KEY, DEFAULT_READINGS, GOALS } from '../lib/you';

/** Status shapes from the app: status never relies on colour alone (circle normal, triangle caution). */
function Shape({ level = 'normal' }) {
  return (
    <svg className="app-shape" data-level={level} width="11" height="11" viewBox="0 0 11 11" aria-hidden="true">
      {level === 'caution' ? <path d="M5.5 0L11 11H0Z" /> : <circle cx="5.5" cy="5.5" r="5.5" />}
    </svg>
  );
}

/** The phone's own status icons: signal, Wi-Fi and battery. */
function StatusIcons() {
  return (
    <svg width="64" height="12" viewBox="0 0 64 12" aria-hidden="true">
      <g fill="currentColor">
        <rect x="0" y="8" width="3" height="4" rx="0.8" />
        <rect x="4.5" y="6" width="3" height="6" rx="0.8" />
        <rect x="9" y="3.5" width="3" height="8.5" rx="0.8" />
        <rect x="13.5" y="1" width="3" height="11" rx="0.8" />
        <path d="M29 2.2a9.6 9.6 0 0 1 6.7 2.7l1.2-1.2A11.3 11.3 0 0 0 29 .5a11.3 11.3 0 0 0-7.9 3.2l1.2 1.2A9.6 9.6 0 0 1 29 2.2Zm0 3.4a6.2 6.2 0 0 1 4.3 1.7l1.2-1.2A7.9 7.9 0 0 0 29 3.9a7.9 7.9 0 0 0-5.5 2.2l1.2 1.2A6.2 6.2 0 0 1 29 5.6Zm0 3.4c.7 0 1.4.3 1.9.8L29 11.7l-1.9-1.9c.5-.5 1.2-.8 1.9-.8Z" />
        <rect x="42.5" y="1" width="18" height="10" rx="3" fill="none" stroke="currentColor" strokeOpacity="0.45" />
        <rect x="44.5" y="3" width="11" height="6" rx="1.6" />
        <path d="M62 4.2v3.6c.8-.3 1.3-1 1.3-1.8s-.5-1.5-1.3-1.8Z" fillOpacity="0.45" />
      </g>
    </svg>
  );
}

/** A small trace of the last hour, drawn from the current reading so it changes with the day. */
function Trace({ value }) {
  const pts = [-7, -4, -6, -2, -5, 1, -1, 3, 0, 2, -1, 0].map((d) => value + d);
  const lo = Math.min(...pts) - 2;
  const hi = Math.max(...pts) + 2;
  const xy = pts.map((v, i) => [(i / (pts.length - 1)) * 100, 26 - ((v - lo) / (hi - lo)) * 24]);
  const line = xy.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
  return (
    <svg className="app-trace" viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden="true">
      <path className="app-trace__area" d={`${line}L100 28L0 28Z`} />
      <path className="app-trace__line" d={line} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** One reading tile, laid out like the tiles in the app's Body section. */
function Reading({ id, r, focus }) {
  const tile = {
    heart: {
      title: 'Heart rate',
      value: r.heart,
      unit: 'bpm',
      body: <Trace value={r.heart} />,
      cap: <>Own normal <b>{r.heartNormal}</b></>,
    },
    oxygen: {
      title: 'Oxygen',
      value: r.spo2,
      unit: '%',
      cap: <>Alert below <b>{ALERT_AT.spo2}%</b></>,
    },
    skin: {
      title: 'Skin temp',
      value: r.skin.toFixed(1),
      unit: '°C',
      cap: <>Own normal <b>{r.skinNormal.toFixed(1)}°</b></>,
    },
  }[id];

  return (
    <li className="app-tile" data-focus={focus}>
      <span className="app-tile__title">{tile.title}</span>
      <span className="app-fig">
        {tile.value}
        <small>{tile.unit}</small>
      </span>
      {tile.body ?? null}
      <span className="app-tile__cap">{tile.cap}</span>
    </li>
  );
}

/**
 * The Warble AI app (warbleai.in) as it would look for this one visitor: the app's own status card,
 * hour clock and reading tiles, with their name, their kind of day and their priorities first.
 * Readings are samples; the clock runs on the visitor's own time. The handset is the same one as
 * in Closer look (`.cl-phone`).
 */
function PhonePreview() {
  const { displayName, day, goals } = useYou();
  const now = useNow();
  const r = DAY_BY_KEY[day]?.readings ?? DEFAULT_READINGS;
  // Fatigue risk lives in the hour clock; the tiles are the body readings.
  const tiles = [...goals, ...GOALS.map((g) => g.key).filter((k) => !goals.includes(k))].filter((k) => k !== 'fatigue');
  // The level started a little under an hour ago, on a five-minute mark.
  const since = now - (now % (5 * 60000)) - 45 * 60000;

  return (
    <figure className="phone" aria-label="The Warble AI app, with sample readings">
      <div className="cl-phone phone__body">
        <div className="phone__screen">
          <div className="phone__status" aria-hidden="true">
            <span className="phone__clock">{hhmm(now)}</span>
            <span className="phone__island" />
            <span className="phone__icons">
              <StatusIcons />
            </span>
          </div>
          <div className="app">
            <p className="app__bar">
              <img src={appMark} width="24" height="15" alt="" />
              <span>Warble AI</span>
              <span className="app__live">
                <Shape /> Live
              </span>
            </p>
            <p className="app__hello">
              <Swap id={displayName || 'there'}>Hi {displayName || 'there'}</Swap>
            </p>
            <div className="app-status">
              <p className="app-status__level">
                <Shape /> Normal <span>since {hhmm(since)}</span>
              </p>
              <p className="app-status__head">No fatigue expected in the next 9 minutes</p>
            </div>
            <div className="app-hour" data-focus={goals.includes('fatigue')}>
              <p className="app-hour__head">
                <span>The last hour</span>
                <span>refreshes every 30 s</span>
              </p>
              <HourClock key={day ?? 'any'} risk={r.fatigue / 100} alertAt={ALERT_AT.fatigue9 / 100} now={now} seed={r.heart} />
              <ul className="app-hour__legend" aria-hidden="true">
                <li>
                  <i className="app-sw app-sw--past" /> Last 50 min
                </li>
                <li>
                  <i className="app-sw app-sw--next" /> Next 9 min
                </li>
                <li>
                  <i className="app-sw app-sw--thr" /> Alert {ALERT_AT.fatigue9}%
                </li>
              </ul>
            </div>
            <Swap id={`${day}-${tiles.join()}`}>
              <ul className="app-tiles">
                {tiles.map((k) => (
                  <Reading key={k} id={k} r={r} focus={goals.includes(k)} />
                ))}
              </ul>
            </Swap>
          </div>
          <span className="phone__home" aria-hidden="true" />
        </div>
      </div>
    </figure>
  );
}

/**
 * "Make it yours": the app on a phone, and below it a day as the app reports it: four moments,
 * each with the notification it sends. Uses the visitor's saved day if they have one.
 */
export default function MadeForYou() {
  const { day, personalised, forget } = useYou();

  return (
    <section id="yours" className="yours" data-theme="light" aria-labelledby="yours-title">
      <div className="wrap-wide">
        <div className="yours__head">
          <Reveal as="h2" id="yours-title" className="t-h2 t-mixed" delay={0.06}>
            <Reveal as="h1" className="t-eyebrow">
            Make it yours
          </Reveal>
          </Reveal>
        </div>

        <div className="yours__grid">
          <Reveal className="yours__stage" y={36} amount={0.2}>
            {/* The band up close (studio render of the clasp), in its own wide framing; the phone
                stands in the render's empty right third. */}
            <img
              className="yours__band"
              src={clasp1600}
              srcSet={`${clasp800} 800w, ${clasp1600} 1600w, ${clasp2400} 2400w`}
              sizes="(min-width: 1024px) 1400px, 100vw"
              width="2400"
              height="1350"
              alt=""
              loading="lazy"
              decoding="async"
            />
            <PhonePreview />
          </Reveal>

          {/* Below the phone: a day as the app reports it, one notification at a time. */}
          <DayMoments day={day} />

          {/* Answers saved on an earlier visit can still be cleared from this device. */}
          {personalised ? (
            <button type="button" className="yours__forget" onClick={forget}>
              Forget my answers
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
