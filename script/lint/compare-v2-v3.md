# v2 vs v3: what the linter measures

Both scripts were linted with `.claude/skills/video-script-production/scripts/lint.js`. **Read the measures, not the scores.** A script with no declared chain cannot run the structure rules (loops, ladder, hero numbers, hinge quotes), and those count as failures, so the score gap partly reflects that one script never declared the structure the pipeline demands. The measures below are computed from the spoken text alone and compare fairly.

| Measure (text only) | v2 | v3 |
|---|---|---|
| Spoken words (minutes at 150 wpm) | 2848 (19) | 2440 (16.3) |
| Spoken quantities | 37 | 37 |
| Quantities per minute (budget 5) | 1.9 | 2.3 |
| Most quantities in any 30 seconds (budget 4) | 4 | 4 |
| Quantities in the hook (budget 1) | 2 | 2 |
| Beat joins that open on an additive or "next topic" marker | 0 | 0 |
| Additive connectives inside beats | 3 | 2 |
| Negation pivots ("not X, it is Y"); budget 1 | 1 | 1 |
| Staged run-ups and script-talk; budget 3 | 1 | 0 |
| Contractions per 100 words (spoken English runs about 1.5) | 1.58 | 1.52 |
| Comparison markers ("say you", "think of it as"); budget 4 to 16 | 9 | 10 |
| Hard 30 s windows (2+ figures), share; winners median about 0.30 | 0.24 | 0.36 |
| Quiet 30 s windows (no figure), share; winners median about 0.46 | 0.32 | 0.33 |
| Longest run of hard windows; winners median 3 | 2 | 3 |
| Most new people or organisations in any one beat (budget 5) | 2 | 2 |
| Longest stretch with no person and no "you" (s; needs declared humans) | 58 | 57 |

| Rule outcome | v2 | v3 |
|---|---|---|
| FAIL / WARN / PASS | 0 / 0 / 87 | 0 / 0 / 95 |
| Score (pass 1, warn 0.5, fail 0) | 100 | 100 |

## How each beat starts

| v2 opener | v3 opener |
|---|---|
| On 17 April 2019 the last Jet Airways plane landed. | On 17 April 2019 the last Jet Airways plane landed. |
| In 1993 Naresh Goyal, who'd spent a career selling other airlines' seats, started an airline of his own: four leased Boeing 737s against the government's Indian Airlines. | In 1993 Naresh Goyal launched an airline, Jet Airways, with four leased Boeing 737s against the government's Indian Airlines. |
| Take one seat you might have booked on a flight from Delhi to Mumbai. | In 2005 a seat from Bangalore to Delhi on Air Deccan could cost 500 rupees. |
| Air Sahara was a whole airline, and together the two held about a third of Indian flying. | Air Sahara brought a whole fleet to Jet's own. |
| The first letters went to hundreds of people, mostly cabin crew, ahead of the festival. | The first letters went to hundreds of people, mostly cabin crew. |
| A Heathrow slot is permission to land at a fixed time on one of the busiest runways in the world. | A Heathrow slot is permission to land at a fixed time on one of the busiest runways in the world. |
| Oil prices climbed again in 2018, and every airline you could book in India was paying more to put a plane in the air. | Oil prices climbed again in 2018, and every airline you could book in India paid more to put a plane in the air. |
| By then Goyal had sold three pairs of Heathrow slots, a stake in the frequent-flyer programme and a quarter of the airline: Etihad owned about one share in every four. | By then Goyal had sold three pairs of Heathrow slots, a stake in the frequent-flyer programme and a quarter of the airline. |
| Jet's fleet fell from 123 aircraft in December to five by the middle of April. | Jet's fleet fell from 123 aircraft in December to five by the middle of April. |
| One of the people left to carry the loss was Geetanjalee Parelkar, a pilot who flew long-haul jets for Jet. | One of the people left to carry the loss was Geetanjalee Parelkar, a pilot who flew long-haul jets for Jet. |
| That audit was ordered in December 2018, months before the last flight. | That audit was ordered in December 2018, months before the last flight. |
| Say you're owed pay by your employer, and the employer goes bust. | Say you're owed pay by your employer, and the employer goes bust. |
| Liquidation began on 26 November 2024. | So who paid for all this? |
| Jet Airways matched the fares and kept the costs, and that's how an airline dies in the middle of a boom. |  |

## Caveats

- The linter checks declared structure and counts. It cannot judge whether a care line lands, whether a BUT really reverses something the viewer expected, or whether the script is good. A blind reader pass is still needed.
- Its thresholds (4 quantities in 30 s, 7 hero numbers, a 75-second hook, and so on) are design budgets from working-memory research and from the project corpus. They are not validated against audience retention.
- `scripts/selftest.js` shows each rule fires when its property is broken.
