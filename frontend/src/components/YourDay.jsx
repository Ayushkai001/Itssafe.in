import Reveal from './Reveal';
import Swap from './you/Swap';
import AppNotice from './you/AppNotice';
import { useYou } from './you/context';
import { DAYS, dayOrDefault } from '../lib/you';

/**
 * "A day with Warble": four moments from a day like the visitor's, as the app would report them.
 * Follows the day picked in "Make it yours", and can be switched right here.
 */
export default function YourDay() {
  const { day, setDay } = useYou();
  const current = dayOrDefault(day);

  return (
    <section id="your-day" className="day" data-theme="light" aria-labelledby="day-title">
      <div className="wrap-wide">
        <div className="day__head">
          <Reveal as="p" className="t-eyebrow">
            A day with Warble
          </Reveal>
          <Reveal as="h2" id="day-title" className="t-h2 t-mixed" delay={0.06}>
            How it works through{' '}
            <strong>
              <Swap id={current.key}>{current.phrase}.</Swap>
            </strong>
          </Reveal>
          <Reveal as="p" className="t-lead day__lead" delay={0.12}>
            Four moments from a day like yours, as your phone would show them.
          </Reveal>
          <Reveal className="chips day__chips" delay={0.18} role="group" aria-label="Show a different kind of day">
            {DAYS.map((d) => (
              <button key={d.key} type="button" className="chip" aria-pressed={day === d.key} onClick={() => setDay(d.key)}>
                {d.label}
              </button>
            ))}
          </Reveal>
        </div>

        <Reveal className="day__stage" y={40} amount={0.15}>
          <ol className="day__track">
            {current.moments.map((mo, i) => (
              <Reveal
                as="li"
                key={`${current.key}-${i}`}
                className="day-moment"
                data-tone={mo.tone}
                delay={0.1 * i}
                y={20}
                amount={0.4}
              >
                <span className="day-moment__dot" aria-hidden="true" />
                <p className="day-moment__time">
                  {mo.time}
                  {mo.buzz ? <span className="day-moment__buzz">Buzz on your wrist</span> : null}
                </p>
                <h3 className="day-moment__title">{mo.title}</h3>
                <AppNotice tone={mo.tone} title={mo.notice.title} body={mo.notice.body} buzz={mo.buzz} />
                <p className="day-moment__caption">{mo.caption}</p>
              </Reveal>
            ))}
          </ol>
          <p className="day__note">Sample readings, for illustration.</p>
        </Reveal>
      </div>
    </section>
  );
}
