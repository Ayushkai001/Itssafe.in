# Made for you + pitch-deck theme: design

Date: 2026-12-20. Status: approved in chat.

## Goal

Warble AI is sold B2C, to a person who buys it to wear it. The site should feel made for that one
person, and the page sections should share the look of the ITSSAFE company pitch deck: light,
bright and glossy rather than dark and muted. The global nav and the product nav keep their current design.

Replaces the earlier industry/B2B personalisation (industry picker, `?industry=` / `?org=` links),
which personalised for the wrong audience.

## 1. What we know about the visitor (browser only, never sent)

Stored in `localStorage` under `itssafe.you`:

| Field   | Values |
|---------|--------|
| `name`  | First name, max 24 chars |
| `day`   | `desk`, `feet` (on my feet all day), `outdoor` (outdoor / physical work), `sport` |
| `goals` | any of `fatigue`, `heat`, `heart` (heart & SpO₂), `alerts` |

Empty by default: with nothing filled in, every section shows its standard copy.

## 2. "Make it yours" section (after the hero)

- Left: first-name field, "Your day" chips (single choice), "What matters to you" chips (multi).
- Right: the Warble AI phone view (the band itself has no screen; its face carries the lotus logo):
  "Hi {name}", a "Normal: no fatigue expected" status, fatigue risk, heat stress, heart rate with SpO₂,
  and early alerts. The visitor's priorities come first and are outlined in orange. Readings shift
  with the chosen day (outdoor work shows higher heat stress). Captioned "Preview with sample
  readings": it is not a measurement.

## 3. How the page changes

- Hero eyebrow: "Made for {name}". Sub-line reflects their day.
- Closer look: pills reorder so the features matching their goals come first.
- Our promise: second-person copy ("your heart", "your shift").
- Closing: "{name}, your Warble AI is ready" with a day-specific line.

Claims stay within what the site and the pitch deck already state: continuous physiological
monitoring, fatigue forecast up to nine minutes ahead, heat stress, SpO₂ below 94% alert, a buzz
on the wrist, water resistance. No sleep or step tracking.

## 4. Pitch-deck theme for page sections (not the navbars)

From `ITSSAFE Company Pitch.pdf`:

- Type: Montserrat, mixing light and bold within one headline ("Every layer, **designed by us**").
  Uppercase orange eyebrows ("TECHNOLOGY").
- Colours: page `#FCFCFC`, panel `#F1F2F5`, ink `#11151D`, orange `#E65A0A`, burnt `#C2410C`,
  peach `#F8C99E`, peach-soft `#FCE1CB`, blue `#1E4D7A`, green `#3D6A12`, red `#B91C1C`.
- Motifs: honeycomb of orange / peach / ink hexagons (it echoes the band's vents), rounded panel
  cards, dark ink cards with orange headings, solid colour tiles (ink, blue, orange, green).
- Normal / Caution / Warning states in green / orange / red.

"Shiny, not dull": light sections, glossy orange gradients on buttons, a slow light sweep across
cards and tiles, soft orange glows behind the product, glass highlights on the watch face. All
motion respects `prefers-reduced-motion`.

## Open items (not in this change)

- The contact form asks for designation and organisation, which suits a business buyer, not a consumer.
- The "Get in touch" CTA may become "Buy" / "Pre-order" for B2C.
