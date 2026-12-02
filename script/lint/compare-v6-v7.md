# v6 vs v7: what the linter measures

Both scripts were linted with `.claude/skills/video-script-production/scripts/lint.js`. **Read the measures, not the scores.** A script with no declared chain cannot run the structure rules (loops, ladder, hero numbers, hinge quotes), and those count as failures, so the score gap partly reflects that one script never declared the structure the pipeline demands. The measures below are computed from the spoken text alone and compare fairly.

| Measure (text only) | v6 | v7 |
|---|---|---|
| Spoken words (minutes at 150 wpm) | 2673 (17.8) | 2739 (18.3) |
| Spoken quantities | 36 | 36 |
| Quantities per minute (budget 5) | 2 | 2 |
| Most quantities in any 30 seconds (budget 4) | 4 | 4 |
| Quantities in the hook (budget 1) | 2 | 2 |
| Beat joins that open on an additive or "next topic" marker | 0 | 0 |
| Additive connectives inside beats | 5 | 6 |
| Negation pivots ("not X, it is Y"); budget 1 | 1 | 1 |
| Staged run-ups and script-talk; budget 3 | 0 | 0 |
| Contractions per 100 words (spoken English runs about 1.5) | 1.5 | 1.53 |
| Comparison markers ("say you", "think of it as"); budget 4 to 16 | 9 | 9 |
| Hard 30 s windows (2+ figures), share; winners median about 0.30 | 0.25 | 0.27 |
| Quiet 30 s windows (no figure), share; winners median about 0.46 | 0.36 | 0.38 |
| Longest run of hard windows; winners median 3 | 2 | 2 |
| Most new people or organisations in any one beat (budget 5) | 2 | 2 |
| Longest stretch with no person and no "you" (s; needs declared humans) | 60 | 60 |

| Rule outcome | v6 | v7 |
|---|---|---|
| FAIL / WARN / PASS | 0 / 0 / 94 | 0 / 0 / 94 |
| Score (pass 1, warn 0.5, fail 0) | 100 | 100 |

## How each beat starts

| v6 opener | v7 opener |
|---|---|
| In 1993 Naresh Goyal started Jet Airways: four leased planes against the government's Indian Airlines. | Before Jet Airways, if you wanted to fly across India, you flew the government's Indian Airlines. |
| On the first flight of Goyal's airline, according to a former colleague, the plane landed at a defence airfield, and the air force seized it. | On the first flight of Goyal's airline, according to a former colleague, the plane landed at a defence airfield, and the air force seized it. |
| Gopinath said he wanted the one-rupee seat to go to a retired person in Bangalore who might visit his daughter in Delhi. | Gopinath said he wanted the one-rupee seat to go to a retired person in Bangalore who might visit his daughter in Delhi. |
| Air Sahara brought Goyal a whole fleet, and together the two airlines carried about a third of India's domestic passengers. | Air Sahara brought Goyal a whole fleet, and together the two airlines carried about a third of India's domestic passengers. |
| Jet sent the first letters to hundreds of people, mostly cabin crew. | Jet sent the first letters to hundreds of people, mostly cabin crew. |
| First Goyal sold Etihad Airways of Abu Dhabi three pairs of landing rights at London's Heathrow airport, and leased them back. | First Goyal sold Etihad Airways of Abu Dhabi three pairs of landing rights at London's Heathrow airport, and leased them back. |
| In August 2018 Goyal stood up at Jet's shareholder meeting and said, "I feel guilty, I feel embarrassed that we have not been able to perform." Oil prices had climbed again, and every Indian airline was paying more to fly. | In August 2018 Goyal stood up at Jet's shareholder meeting and said, "I feel guilty, I feel embarrassed that we have not been able to perform." Oil prices had climbed again, and every Indian airline was paying more to fly. |
| By then Goyal had sold three pairs of Heathrow slots and a stake in the frequent-flyer programme. | By then Goyal had sold three pairs of Heathrow slots and a stake in the frequent-flyer programme. |
| Jet's fleet shrank from 123 aircraft in December to five by the middle of April, and the airline kept flying what was left. | Jet's fleet shrank from 123 aircraft in December to five by the middle of April, and the airline kept flying what was left. |
| One of the people left to carry the loss was Geetanjalee Parelkar, a pilot who flew long-haul jets for Jet. | One of the people left to carry the loss was Geetanjalee Parelkar, a pilot who flew long-haul jets for Jet. |
| That audit was ordered in December 2018, months before the last flight. | That audit was ordered in December 2018, months before the last flight. |
| In June 2019 a court took charge of the company the airline left behind. | In June 2019 a court took charge of the company the airline left behind. |
| Who paid for all this? | Who paid for all this? |

## Caveats

- The linter checks declared structure and counts. It cannot judge whether a care line lands, whether a BUT really reverses something the viewer expected, or whether the script is good. A blind reader pass is still needed.
- Its thresholds (4 quantities in 30 s, 7 hero numbers, a 75-second hook, and so on) are design budgets from working-memory research and from the project corpus. They are not validated against audience retention.
- `scripts/selftest.js` shows each rule fires when its property is broken.
