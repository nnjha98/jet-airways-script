# v1 vs v2: what the linter measures

Both scripts were linted with `.claude/skills/video-script-production/scripts/lint.js`. **Read the measures, not the scores.** A script with no declared chain cannot run the structure rules (loops, ladder, hero numbers, hinge quotes), and those count as failures, so the score gap partly reflects that one script never declared the structure the pipeline demands. The measures below are computed from the spoken text alone and compare fairly.

| Measure (text only) | v1 | v2 |
|---|---|---|
| Spoken words (minutes at 150 wpm) | 2969 (19.8) | 2848 (19) |
| Spoken quantities | 42 | 37 |
| Quantities per minute (budget 5) | 2.1 | 1.9 |
| Most quantities in any 30 seconds (budget 4) | 4 | 4 |
| Quantities in the hook (budget 1) | 1 | 2 |
| Beat joins that open on an additive or "next topic" marker | 0 | 0 |
| Additive connectives inside beats | 5 | 3 |
| Negation pivots ("not X, it is Y"); budget 1 | 0 | 1 |
| Staged run-ups and script-talk; budget 3 | 3 | 1 |
| Contractions per 100 words (spoken English runs about 1.5) | 1.79 | 1.58 |
| Comparison markers ("say you", "think of it as"); budget 4 to 16 | 6 | 9 |
| Hard 30 s windows (2+ figures), share; winners median about 0.30 | 0.33 | 0.24 |
| Quiet 30 s windows (no figure), share; winners median about 0.46 | 0.33 | 0.32 |
| Longest run of hard windows; winners median 3 | 2 | 2 |
| Most new people or organisations in any one beat (budget 5) | 1 | 2 |
| Longest stretch with no person and no "you" (s; needs declared humans) | 57 | 58 |

| Rule outcome | v1 | v2 |
|---|---|---|
| FAIL / WARN / PASS | 0 / 0 / 79 | 0 / 0 / 87 |
| Score (pass 1, warn 0.5, fail 0) | 100 | 100 |

## How each beat starts

| v1 opener | v2 opener |
|---|---|
| Jet Airways. | On 17 April 2019 the last Jet Airways plane landed. |
| Start in Sangrur, in Punjab, where Naresh Goyal grew up. | In 1993 Naresh Goyal, who'd spent a career selling other airlines' seats, started an airline of his own: four leased Boeing 737s against the government's Indian Airlines. |
| For nearly twenty years the pitch worked, and Goyal could say, with some right, that he had built what he promised. | Take one seat you might have booked on a flight from Delhi to Mumbai. |
| A few years earlier Goyal had made two of them. | Air Sahara was a whole airline, and together the two held about a third of Indian flying. |
| But by 2013 Goyal's airline was close to running out of cash, Reuters reports. | The first letters went to hundreds of people, mostly cabin crew, ahead of the festival. |
| But the cash didn't stop the slide. | A Heathrow slot is permission to land at a fixed time on one of the busiest runways in the world. |
| The first condition came in November 2018, from the Tata Group, which held talks about buying a stake. | Oil prices climbed again in 2018, and every airline you could book in India was paying more to put a plane in the air. |
| With no rescue signed, the money ran out, the founder left and the last plane landed. | By then Goyal had sold three pairs of Heathrow slots, a stake in the frequent-flyer programme and a quarter of the airline: Etihad owned about one share in every four. |
| You can picture the people on those planes. | Jet's fleet fell from 123 aircraft in December to five by the middle of April. |
| Was money stolen? | One of the people left to carry the loss was Geetanjalee Parelkar, a pilot who flew long-haul jets for Jet. |
| The airline stopped flying, but its sale dragged on for years on a plan that asked for deep discounts. | That audit was ordered in December 2018, months before the last flight. |
| The Supreme Court stopped the waiting and ordered Goyal's airline sold, asset by asset. | Say you're owed pay by your employer, and the employer goes bust. |
| But one question about the airline's end was still open: who gets paid first? | Liquidation began on 26 November 2024. |
| So who grounded Jet Airways? | Jet Airways matched the fares and kept the costs, and that's how an airline dies in the middle of a boom. |

## Caveats

- The linter checks declared structure and counts. It cannot judge whether a care line lands, whether a BUT really reverses something the viewer expected, or whether the script is good. A blind reader pass is still needed.
- Its thresholds (4 quantities in 30 s, 7 hero numbers, a 75-second hook, and so on) are design budgets from working-memory research and from the project corpus. They are not validated against audience retention.
- `scripts/selftest.js` shows each rule fires when its property is broken.
