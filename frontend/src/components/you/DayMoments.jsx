import Reveal from '../Reveal';
import AppNotice from './AppNotice';
import { dayOrDefault } from '../../lib/you';

/**
 * Four moments from a day like the visitor's, as the app would report them: all normal, the day
 * building up, the buzz up to nine minutes ahead, back to normal. Shown below the phone in
 * "Make it yours"; follows the visitor's saved day, or the default day.
 */
export default function DayMoments({ day }) {
  const current = dayOrDefault(day);

  return (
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
            <h4 className="day-moment__title">{mo.title}</h4>
            <AppNotice tone={mo.tone} title={mo.notice.title} body={mo.notice.body} buzz={mo.buzz} />
            <p className="day-moment__caption">{mo.caption}</p>
          </Reveal>
        ))}
      </ol>
      <p className="day__note">Sample readings, for illustration.</p>
    </Reveal>
  );
}
