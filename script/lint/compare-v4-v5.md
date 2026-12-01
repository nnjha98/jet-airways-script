# v4 vs v5: what the linter measures

Both scripts were linted with `.claude/skills/video-script-production/scripts/lint.js`. **Read the measures, not the scores.** A script with no declared chain cannot run the structure rules (loops, ladder, hero numbers, hinge quotes), and those count as failures, so the score gap partly reflects that one script never declared the structure the pipeline demands. The measures below are computed from the spoken text alone and compare fairly.

| Measure (text only) | v4 | v5 |
|---|---|---|
| Spoken words (minutes at 150 wpm) | 2429 (16.2) | 2672 (17.8) |
| Spoken quantities | 34 | 37 |
| Quantities per minute (budget 5) | 2.1 | 2.1 |
| Most quantities in any 30 seconds (budget 4) | 4 | 4 |
| Quantities in the hook (budget 1) | 2 | 2 |
| Beat joins that open on an additive or "next topic" marker | 0 | 0 |
| Additive connectives inside beats | 3 | 5 |
| Negation pivots ("not X, it is Y"); budget 1 | 1 | 1 |
| Staged run-ups and script-talk; budget 3 | 0 | 0 |
| Contractions per 100 words (spoken English runs about 1.5) | 1.56 | 1.5 |
| Comparison markers ("say you", "think of it as"); budget 4 to 16 | 10 | 11 |
| Hard 30 s windows (2+ figures), share; winners median about 0.30 | 0.31 | 0.28 |
| Quiet 30 s windows (no figure), share; winners median about 0.46 | 0.31 | 0.36 |
| Longest run of hard windows; winners median 3 | 2 | 2 |
| Most new people or organisations in any one beat (budget 5) | 2 | 1 |
| Longest stretch with no person and no "you" (s; needs declared humans) | 60 | 59 |

| Rule outcome | v4 | v5 |
|---|---|---|
| FAIL / WARN / PASS | 0 / 0 / 100 | 0 / 0 / 94 |
| Score (pass 1, warn 0.5, fail 0) | 100 | 100 |

## How each beat starts

| v4 opener | v5 opener |
|---|---|
| On 17 April 2019 the last Jet Airways plane landed. | Jet Airways promised you impeccable service: hot meals, cold towels, a lounge before the gate. |
| In 1993 Naresh Goyal launched an airline, Jet Airways, with four leased Boeing jets against the government's Indian Airlines. | In 1993 Naresh Goyal started an airline of his own: four leased Boeing 737s against the government's Indian Airlines. |
| In 2005 a seat from Bangalore to Delhi on Air Deccan could cost 500 rupees. | Gopinath said he wanted the one-rupee seat to go to a retired person in Bangalore who might visit his daughter in Delhi. |
| Air Sahara brought a whole fleet to Jet's own. | Air Sahara brought Goyal a whole fleet, and together the two airlines carried about a third of India's domestic passengers. |
| The first letters went to hundreds of people, mostly cabin crew. | The first letters went to hundreds of people, mostly cabin crew. |
| A Heathrow slot is permission to land at a fixed time on one of the busiest runways in the world. | First Goyal sold Etihad Airways of Abu Dhabi three pairs of landing rights at London's Heathrow airport, and leased them back. |
| Oil prices climbed again in 2018, and every Indian airline paid more for fuel. | In August 2018 Goyal stood up at Jet's shareholder meeting and said, "I feel guilty, I feel embarrassed that we have not been able to perform." Oil prices had climbed again, and every Indian airline was paying more to fly. |
| By then Goyal had sold three pairs of Heathrow slots, a stake in the frequent-flyer programme and a quarter of the airline. | By then Goyal had sold three pairs of Heathrow slots, a stake in the frequent-flyer programme and a quarter of the airline. |
| Jet's fleet fell from 123 aircraft in December to five by the middle of April. | Say you were a pilot flying that fleet in April 2019. |
| One of the people left to carry the loss was Geetanjalee Parelkar, a pilot who flew long-haul jets for Jet. | One of the people left to carry the loss was Geetanjalee Parelkar, a pilot who flew long-haul jets for Jet. |
| That audit was ordered in December 2018, months before the last flight. | That audit was ordered in December 2018, months before the last flight. |
| Say you're owed pay by your employer, and the employer goes bust. | Say you're owed pay by your employer, and the employer goes bust. |
| Who paid for all this? | Who paid for all this? |

## Caveats

- The linter checks declared structure and counts. It cannot judge whether a care line lands, whether a BUT really reverses something the viewer expected, or whether the script is good. A blind reader pass is still needed.
- Its thresholds (4 quantities in 30 s, 7 hero numbers, a 75-second hook, and so on) are design budgets from working-memory research and from the project corpus. They are not validated against audience retention.
- `scripts/selftest.js` shows each rule fires when its property is broken.
