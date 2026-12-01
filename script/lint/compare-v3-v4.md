# v3 vs v4: what the linter measures

Both scripts were linted with `.claude/skills/video-script-production/scripts/lint.js`. **Read the measures, not the scores.** A script with no declared chain cannot run the structure rules (loops, ladder, hero numbers, hinge quotes), and those count as failures, so the score gap partly reflects that one script never declared the structure the pipeline demands. The measures below are computed from the spoken text alone and compare fairly.

| Measure (text only) | v3 | v4 |
|---|---|---|
| Spoken words (minutes at 150 wpm) | 2440 (16.3) | 2429 (16.2) |
| Spoken quantities | 37 | 34 |
| Quantities per minute (budget 5) | 2.3 | 2.1 |
| Most quantities in any 30 seconds (budget 4) | 4 | 4 |
| Quantities in the hook (budget 1) | 2 | 2 |
| Beat joins that open on an additive or "next topic" marker | 0 | 0 |
| Additive connectives inside beats | 2 | 3 |
| Negation pivots ("not X, it is Y"); budget 1 | 1 | 1 |
| Staged run-ups and script-talk; budget 3 | 0 | 0 |
| Contractions per 100 words (spoken English runs about 1.5) | 1.52 | 1.56 |
| Comparison markers ("say you", "think of it as"); budget 4 to 16 | 10 | 10 |
| Hard 30 s windows (2+ figures), share; winners median about 0.30 | 0.36 | 0.31 |
| Quiet 30 s windows (no figure), share; winners median about 0.46 | 0.33 | 0.31 |
| Longest run of hard windows; winners median 3 | 3 | 2 |
| Most new people or organisations in any one beat (budget 5) | 2 | 2 |
| Longest stretch with no person and no "you" (s; needs declared humans) | 57 | 60 |

| Rule outcome | v3 | v4 |
|---|---|---|
| FAIL / WARN / PASS | 0 / 0 / 95 | 0 / 0 / 100 |
| Score (pass 1, warn 0.5, fail 0) | 100 | 100 |

## How each beat starts

| v3 opener | v4 opener |
|---|---|
| On 17 April 2019 the last Jet Airways plane landed. | On 17 April 2019 the last Jet Airways plane landed. |
| In 1993 Naresh Goyal launched an airline, Jet Airways, with four leased Boeing 737s against the government's Indian Airlines. | In 1993 Naresh Goyal launched an airline, Jet Airways, with four leased Boeing jets against the government's Indian Airlines. |
| In 2005 a seat from Bangalore to Delhi on Air Deccan could cost 500 rupees. | In 2005 a seat from Bangalore to Delhi on Air Deccan could cost 500 rupees. |
| Air Sahara brought a whole fleet to Jet's own. | Air Sahara brought a whole fleet to Jet's own. |
| The first letters went to hundreds of people, mostly cabin crew. | The first letters went to hundreds of people, mostly cabin crew. |
| A Heathrow slot is permission to land at a fixed time on one of the busiest runways in the world. | A Heathrow slot is permission to land at a fixed time on one of the busiest runways in the world. |
| Oil prices climbed again in 2018, and every airline you could book in India paid more to put a plane in the air. | Oil prices climbed again in 2018, and every Indian airline paid more for fuel. |
| By then Goyal had sold three pairs of Heathrow slots, a stake in the frequent-flyer programme and a quarter of the airline. | By then Goyal had sold three pairs of Heathrow slots, a stake in the frequent-flyer programme and a quarter of the airline. |
| Jet's fleet fell from 123 aircraft in December to five by the middle of April. | Jet's fleet fell from 123 aircraft in December to five by the middle of April. |
| One of the people left to carry the loss was Geetanjalee Parelkar, a pilot who flew long-haul jets for Jet. | One of the people left to carry the loss was Geetanjalee Parelkar, a pilot who flew long-haul jets for Jet. |
| That audit was ordered in December 2018, months before the last flight. | That audit was ordered in December 2018, months before the last flight. |
| Say you're owed pay by your employer, and the employer goes bust. | Say you're owed pay by your employer, and the employer goes bust. |
| So who paid for all this? | Who paid for all this? |

## Caveats

- The linter checks declared structure and counts. It cannot judge whether a care line lands, whether a BUT really reverses something the viewer expected, or whether the script is good. A blind reader pass is still needed.
- Its thresholds (4 quantities in 30 s, 7 hero numbers, a 75-second hook, and so on) are design budgets from working-memory research and from the project corpus. They are not validated against audience retention.
- `scripts/selftest.js` shows each rule fires when its property is broken.
