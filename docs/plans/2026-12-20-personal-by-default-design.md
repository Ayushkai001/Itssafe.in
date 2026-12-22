# Personal by default: design

Date: 2026-12-20. Status: implemented.

Follows [made-for-you-and-pitch-theme](2026-12-20-made-for-you-and-pitch-theme-design.md).

## Why

The Apple Watch Series 12 page feels personal to a first-time visitor without knowing anything
about them: it talks about the visitor's body and day rather than the device, shows "their"
readings on every screen, walks through a day, asks one low-effort question with an instant
payoff, and keeps the visitor in control. Our site only became personal after someone filled in
the "Make it yours" form, and the default copy still spoke about the machine, the company, or
industrial workforces.

## What changed

1. **Default copy speaks to the wearer.** Closer look pills and the hero line. Made in India
   (Inside), Our promise and Company were later restored, at the user's request (2026-12-22), to
   exactly what the live itssafe.in shows (commit 712ec8d2): copy, dark Our promise, teal
   mission/vision cards. `theme.css` stops the deck theme at those three sections.
2. **The day's four moments** (`you/DayMoments.jsx`, `styles/day.css`), first a section of their
   own, now sit inside "Make it yours" under the answers and the phone (2026-12-22): normal →
   building → buzz alert up to nine minutes ahead → back to normal, shown as app notices. The day
   tiles above are the only day picker.
3. **Closer look, Predictive** shows that day's buzz alert on a phone lock screen instead of a
   stock AI graphic.
4. **"Make it yours"** leads with one tap: four day tiles. "What should your app show first?"
   comes next; the name is last and optional.
5. **Contact sheet** is for a person, not an organisation: name, email, phone, message. It greets
   the visitor by name and sends their page answers only if they tick the opt-in box.

All readings are labelled as samples. Claims stay within: continuous monitoring, fatigue
forecast up to nine minutes ahead, heat stress, SpO₂ alert below 94%, buzz on the wrist, IP68.

## The phone in "Make it yours" copies the real app

The preview now uses the Warble AI app's own design and wording (warbleai.in,
`warbleai-root/warble-ai-frontend`): its colours (navy, petrol, lime), Inter, the navy status
card ("No fatigue expected in the next 9 minutes"), and reading tiles for fatigue risk (alert at
85%), heart rate, oxygen (alert below 94%) and skin temperature, each against "own normal".
"What should your app show first?" now lists those same readings. The lock-screen phone in
Closer look stays as it was, by request. Since 2026-12-22 the app sits in that same handset
(`.cl-phone`), on the right of a wide black stage filled by the clasp render (`warble-clasp-*.webp`, from
the studio renders); the answers form sits above as one wide card. The screen inside is unchanged.

Both phones run on the visitor's own time: the app's one-hour forecast clock (`HourClock.jsx`,
ported from `ForecastClock hour`) has its hand on the current minute with real time labels, and
the Closer look lock screen shows the current time and date. Readings stay samples.

## Open items

- No band colour or size picker: only one colourway is known.
- No privacy line about band data until we know where readings are stored and who sees them.
- No photos of people wearing the band yet.
- The live app shows skin temperature, not heat stress (heat stress exists only in the backend's
  weekly report model). The site still claims heat stress in the day section and Our promise.
- There is no wearer app yet: alerts go by SMS to a supervisor and the band buzzes. The phone
  previews and notifications show a personal app.
