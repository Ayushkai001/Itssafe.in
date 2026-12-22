/**
 * "Made for you": what a visitor tells us about themselves, and how the page answers.
 *
 * The page speaks to the wearer by default; an answer here only makes it more specific.
 * Every claim stays inside what Warble AI already states on the site and in the company pitch:
 * continuous physiological monitoring, fatigue forecast up to nine minutes ahead, heat stress,
 * SpO₂ alerts below 94%, a buzz on the wrist, IP68 water and dust resistance.
 * Nothing about sleep or steps.
 */

/**
 * A moment in the wearer's day, as the Warble AI app would report it.
 * tone: 'ok' (Normal, green) or 'caution' (orange). buzz: the band buzzes on the wrist.
 */
const moment = (time, title, tone, notice, caption, buzz = false) => ({ time, title, tone, notice, caption, buzz });

const FORECAST = 'Fatigue in about 9 minutes';
const BEFORE_YOU_FEEL_IT = 'A buzz on your wrist, up to nine minutes before fatigue sets in.';

export const DAYS = [
  {
    key: 'desk',
    label: 'At a desk',
    blurb: 'Long hours, few breaks',
    icon: 'laptop',
    phrase: 'a day at the desk',
    hero: 'Continuous health monitoring for long days at the desk, and a warning before fatigue sets in.',
    closing: 'Built for long days at the desk: continuous monitoring, and a buzz before the slump.',
    readings: { heart: 72, heartNormal: 70, spo2: 98, skin: 33.4, skinNormal: 33.2, fatigue: 18 },
    moments: [
      moment('9:00 am', 'Coffee, laptop, first email.', 'ok', { title: 'Monitoring started', body: 'Heart 72 bpm · SpO₂ 98%' },
        'It starts reading your heart and oxygen the moment your day does.'),
      moment('1:30 pm', 'The long afternoon.', 'caution', { title: 'Fatigue risk 38%', body: 'Climbing slowly since lunch.' },
        'It notices the slow build of a long day at the desk.'),
      moment('3:40 pm', 'Before you feel it.', 'caution', { title: FORECAST, body: 'Step away for a short break.' },
        'A buzz on your wrist, up to nine minutes before the slump.', true),
      moment('3:55 pm', 'Back, and sharper.', 'ok', { title: 'All normal', body: 'Fatigue risk down to 18%.' },
        'You took the break before the slump hit.'),
    ],
  },
  {
    key: 'feet',
    label: 'On my feet',
    blurb: 'Standing, walking, moving',
    icon: 'footprints',
    phrase: 'a day on your feet',
    hero: 'Continuous health monitoring for long hours on your feet, and a warning before fatigue sets in.',
    closing: 'Built for long hours on your feet: continuous monitoring, and a buzz before fatigue sets in.',
    readings: { heart: 88, heartNormal: 84, spo2: 97, skin: 33.9, skinNormal: 33.6, fatigue: 34 },
    moments: [
      moment('7:00 am', 'The shift starts.', 'ok', { title: 'Monitoring started', body: 'Heart 88 bpm · SpO₂ 97%' },
        'From the first step, it reads your heart and oxygen, continuously.'),
      moment('11:30 am', 'Hours on your feet.', 'caution', { title: 'Fatigue risk 46%', body: 'Climbing since 9 am.' },
        'It tracks fatigue building up over the hours.'),
      moment('1:15 pm', 'Before you feel it.', 'caution', { title: FORECAST, body: 'Sit down for a few minutes.' },
        BEFORE_YOU_FEEL_IT, true),
      moment('1:30 pm', 'Back on your feet.', 'ok', { title: 'All normal', body: 'Fatigue risk down to 22%.' },
        'You sat down before fatigue set in.'),
    ],
  },
  {
    key: 'outdoor',
    label: 'Outdoors, physical work',
    blurb: 'Sun, heat, heavy lifting',
    icon: 'sun',
    phrase: 'a day outdoors',
    hero: 'Heat stress and fatigue, tracked through hard work outdoors, with a warning before either builds up.',
    closing: 'Built for hard work in the heat: heat-stress tracking, and a buzz before fatigue sets in.',
    readings: { heart: 104, heartNormal: 96, spo2: 97, skin: 35.2, skinNormal: 34.4, fatigue: 46 },
    moments: [
      moment('7:00 am', 'Out early.', 'ok', { title: 'Monitoring started', body: 'Heart 96 bpm · SpO₂ 97%' },
        'Sweat, rain or dust, it keeps reading your heart and oxygen.'),
      moment('12:30 pm', 'The midday sun.', 'caution', { title: 'Heat stress: Moderate', body: 'Find shade and drink some water.' },
        'It tracks heat stress as the sun climbs.'),
      moment('2:10 pm', 'Before you feel it.', 'caution', { title: FORECAST, body: 'Ease off and take a break.' },
        BEFORE_YOU_FEEL_IT, true),
      moment('2:30 pm', 'Cooled down.', 'ok', { title: 'All normal', body: 'Heat stress back to Low.' },
        'You rested before the heat and fatigue built up.'),
    ],
  },
  {
    key: 'sport',
    label: 'Training & sport',
    blurb: 'Sessions, sets, sweat',
    icon: 'dumbbell',
    phrase: 'a training session',
    hero: 'Continuous health monitoring through every session, and a warning before fatigue sets in.',
    closing: 'Built for training: continuous monitoring, and a buzz before fatigue sets in.',
    readings: { heart: 132, heartNormal: 118, spo2: 96, skin: 34.6, skinNormal: 34.1, fatigue: 52 },
    moments: [
      moment('6:00 am', 'Warm-up.', 'ok', { title: 'Monitoring started', body: 'Heart 112 bpm · SpO₂ 98%' },
        'Through sweat and splashes, it reads your heart and oxygen, continuously.'),
      moment('6:25 am', 'The main set.', 'caution', { title: 'Heart 158 bpm', body: 'SpO₂ 96% · Fatigue risk 48%' },
        'It follows your effort, set by set.'),
      moment('6:40 am', 'Before you feel it.', 'caution', { title: FORECAST, body: 'Plan your last set.' },
        BEFORE_YOU_FEEL_IT, true),
      moment('7:00 am', 'Cool-down.', 'ok', { title: 'All normal', body: 'Heart back to 84 bpm.' },
        'You finished your last set before fatigue set in.'),
    ],
  },
];

/** The day every visitor sees until they pick their own. */
export const DEFAULT_DAY = {
  key: 'any',
  phrase: 'your day',
  moments: [
    moment('8:00 am', 'You put it on.', 'ok', { title: 'Monitoring started', body: 'Heart 76 bpm · SpO₂ 98%' },
      'From the first minute, it reads your heart and oxygen, continuously.'),
    moment('12:30 pm', 'The day heats up.', 'caution', { title: 'Heat stress: Moderate', body: 'Time to cool down and drink some water.' },
      'It tracks heat stress as the day warms up.'),
    moment('3:40 pm', 'Before you feel it.', 'caution', { title: FORECAST, body: 'Take a short break now.' },
      BEFORE_YOU_FEEL_IT, true),
    moment('4:00 pm', 'Back to you.', 'ok', { title: 'All normal', body: 'Fatigue risk down to 20%.' },
      'You took a break before fatigue set in.'),
  ],
};

/** What the app can put first: the readings the real Warble AI app shows (warbleai.in). */
export const GOALS = [
  { key: 'fatigue', label: 'Staying alert' },
  { key: 'heart', label: 'Heart rate' },
  { key: 'oxygen', label: 'Oxygen' },
  { key: 'skin', label: 'Skin temperature' },
];

export const DEFAULT_READINGS = { heart: 76, heartNormal: 74, spo2: 98, skin: 33.6, skinNormal: 33.4, fatigue: 22 };

/** The app's own alert levels (warbleai.in, src/console/data.js): early warning at 85% within 9 minutes. */
export const ALERT_AT = { fatigue9: 85, spo2: 94 };

export const DAY_BY_KEY = Object.fromEntries(DAYS.map((d) => [d.key, d]));
export const GOAL_KEYS = GOALS.map((g) => g.key);
const GOAL_LABEL = Object.fromEntries(GOALS.map((g) => [g.key, g.label]));

/** The chosen day, or the generic one. */
export function dayOrDefault(key) {
  return DAY_BY_KEY[key] ?? DEFAULT_DAY;
}

/** "On my feet · Staying alert, Heat stress": the visitor's answers in one readable line. */
export function describeAnswers(day, goals) {
  const parts = [DAY_BY_KEY[day]?.label, goals.map((g) => GOAL_LABEL[g]).filter(Boolean).join(', ')];
  return parts.filter(Boolean).join(' · ');
}

/** "ravi kumar" → "Ravi": the band greets people by first name. */
export function firstName(raw) {
  const first = (raw ?? '').trim().split(/\s+/)[0] ?? '';
  return first ? first[0].toLocaleUpperCase() + first.slice(1) : '';
}
