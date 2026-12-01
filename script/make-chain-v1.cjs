// Builds chain-v1.json for the Jet Airways script. Run: node make-chain-v1.cjs
const fs = require('fs');
const path = require('path');
const base = JSON.parse(fs.readFileSync(path.join(__dirname, 'chain-v1.base.json'), 'utf8'));
const c = base;

c.version = 'v1';
c.title = 'The Fall of Jet Airways';

c.cdl = {
  packaging_question: 'Everyone has a suspect for who grounded Jet Airways. Which one is right?',
  question: 'Everyone has a suspect, but the airline once held 28 percent of Indian skies. So who, or what, grounded Jet Airways, and who was left waiting?',
  viewer_prior: 'The low-cost rivals, the fuel bill or a founder who stole the money grounded it.',
  destination_hint: "The answer is about what a full-service airline can't afford, and about the people who waited.",
  destination_quote: "about what a full-service airline can't afford, and about the people who waited",
  question_quote: 'So who grounded Jet Airways?',
  first_payoff_quote: 'a Jet Airways plane flew from Amritsar to Mumbai, and it was the last one',
  withheld: ['Etihad', 'Tata', 'Sahara', 'insolvency', 'liquidation', 'haircut', 'Jalan', 'Kalrock', 'consortium', 'wide-body', 'Kingfisher', 'Mallya', 'IndiGo', 'SpiceJet', 'Canara', 'Enforcement Directorate', 'provident fund', 'tribunal', 'Anita', '1,450', '1,375', '538', '7,807', '8,500'],
  closed_in: 'B13',
  candidates: [
    { question: 'Who grounded Jet Airways? A line-up of the usual suspects, each tried against a fact, and a stranger nobody listed.', scores: { specific: 1, breaks_prior: 1, lands_on_viewer: 1, shape_hintable: 1, unspoiled: 1, deliverable: 1, scalable: 1 }, chosen: true },
    { question: 'Why did a premium airline lose to cheaper ones? A cost story.', scores: { specific: 1, breaks_prior: 0, lands_on_viewer: 0, shape_hintable: 1, unspoiled: 1, deliverable: 1, scalable: 1 } },
    { question: 'What did Naresh Goyal refuse, and what did it cost? A character story.', scores: { specific: 1, breaks_prior: 1, lands_on_viewer: 0, shape_hintable: 0, unspoiled: 1, deliverable: 0, scalable: 1 } },
    { question: 'What happened to the people when the planes stopped? An aftermath story.', scores: { specific: 1, breaks_prior: 1, lands_on_viewer: 1, shape_hintable: 0, unspoiled: 1, deliverable: 1, scalable: 0 } },
  ],
  hook_elements: {
    person_quote: 'A ticket seller from Punjab, Naresh Goyal, wanted to build an airline Indians would be proud of',
    rise_quote: 'wanted to build an airline Indians would be proud of, and for years he did',
    turn_quote: 'But on 17 April 2019',
    fall_quote: 'When it stopped it had more than 20,000 jobs riding on it',
    viewer_quote: 'If you flew in India any time before 2019',
    learning_quote: "You'll leave with two questions to ask whenever a founder is asked to step aside",
    tease_quote: 'the people who waited, for years after the last flight',
    takeaway_quote: "You'll leave with two questions to ask whenever a founder is asked to step aside",
    forward_quotes: ['the people who waited, for years after the last flight', "two questions to ask whenever a founder is asked to step aside"],
  },
  hook_plan: {
    subject: 'Jet Airways',
    confirm_quote: 'Jet Airways',
    mirror_quote: "If you flew in India any time before 2019, there's a fair chance your boarding pass said those two words",
    stakes_quote: 'When it stopped it had more than 20,000 jobs riding on it',
    turn_quote: 'But on 17 April 2019',
    story_quote: 'So who grounded Jet Airways',
    suspects: [
      { quote: 'The low-cost rivals', verdict_beat: 'B5', verdict_quote: "They set the price. They didn't set Jet's costs", verdict: 'partly' },
      { quote: 'The fuel bill', verdict_beat: 'B5', verdict_quote: "It was the last shove on Goyal's airline, which had less cushion than the others", verdict: 'partly' },
      { quote: "The founder who wouldn't let go", verdict_beat: 'B6', verdict_quote: "I don't have a favourite", verdict: 'partly' },
      { quote: 'The lenders', verdict_beat: 'B7', verdict_quote: 'a plane that never flies again repays nothing', verdict: 'partly' },
    ],
    labour_quote: 'I went through court orders, company results and years of news reports',
    journey_quote: "It's a story that runs from a ticket counter to the Supreme Court",
  },
};

c.ladder = [
  { rung: 1, promise: "Each usual suspect tried against a fact, with a verdict", payoff_beat: 'B5', payoff_quote: "They set the price. They didn't set Jet's costs" },
  { rung: 2, promise: 'The people who waited: what happened after the last flight', seed_quote: 'the people who waited, for years after the last flight', payoff_beat: 'B8', payoff_quote: 'I have been forced to put up my house in Mumbai for sale and move to Odisha with my children' },
  { rung: 3, promise: 'Two questions to ask when a founder is asked to step aside', payoff_beat: 'B13', payoff_quote: 'Here are two questions you can ask when a founder is asked to step aside' },
];

c.bonuses = [{ what: 'The June 2026 ruling on workers\' provident fund and gratuity', beat: 'B12', quote: 'In June 2026 the appeals tribunal ruled' }];
c.peak_reveal = { beat: 'B10', quote: "That's a haircut of 95 percent" };

c.hero_numbers = [
  { id: 'N1', beat: 'B2', value: '28 percent', stake_quote: 'For nearly twenty years the pitch worked', comparator_quote: 'from a 6.6 percent share of Indian domestic flying at launch', landing_quote: "That's a long way from a seized plane on a defence airfield." },
  { id: 'N2', beat: 'B3', value: '1,450 crore', stake_quote: "this order drained the airline's cash", comparator_quote: 'We got a 40% discount', landing_quote: 'It sounded like a bargain, and he was the one saying so.' },
  { id: 'N3', beat: 'B5', value: '53 percent', stake_quote: 'What explains that? Go back to the restaurant.', comparator_quote: 'higher than IndiGo', landing_quote: 'You can see the problem: the fares follow the food truck down, and the waiters still have to be paid.' },
  { id: 'N4', beat: 'B7', value: '400 crore', stake_quote: 'Lessors began taking planes back.', comparator_quote: 'unable to consider its request for 400 crore of emergency money', landing_quote: 'The last flight went from Amritsar to Mumbai, and for the staff the wait began.' },
  { id: 'N5', beat: 'B10', value: '95 percent', stake_quote: "Say you're owed pay by your employer.", comparator_quote: "Lenders would get 380 crore against the claims they'd admitted", landing_quote: 'A haircut is the part of a loan the bank writes off and never sees again.' },
  { id: 'N6', beat: 'B11', value: '22 crore', stake_quote: 'the plan had been approved but not carried out in five years', comparator_quote: 'they were spending about 22 crore a month just to keep the company alive', landing_quote: 'Meanwhile, if you were one of the staff, you were still waiting for your dues.' },
  { id: 'N7', beat: 'B12', value: '1,656 days', stake_quote: "But one question about the airline's end was still open: who gets paid first?", landing_quote: 'Think of Geetanjalee Parelkar, the pilot who put her house up for sale, waiting through every one of them.' },
];

c.humans = [
  { id: 'H1', name: 'Naresh Goyal', role: 'protagonist', aliases: ['Naresh', 'Goyal', 'the founder', 'his airline'], tags: ['A ticket seller from Punjab', 'the founder', 'who grew up', 'a sales agent', 'who had built an airline', 'the founder who', 'his life\'s work', 'who owned', 'Jet\'s founder'], want_quote: 'wanted to build an airline Indians would be proud of', detail_quote: 'he walked in beaming', stake_quote: 'stepped down from the board' },
  { id: 'H2', name: 'Geetanjalee Parelkar', role: 'witness', aliases: ['Geetanjalee', 'Parelkar', 'the pilot', 'One of the pilots'], tags: ['the pilot,', 'One of the pilots who flew them', 'the pilot who put her house up for sale', 'Geetanjalee Parelkar flew Boeing 777s for Jet', 'a Boeing 777 pilot'], want_quote: 'she had used up her savings', detail_quote: 'flew Boeing 777s for Jet', stake_quote: 'forced to put up my house in Mumbai for sale', cost_quote: 'even then her sister was helping with her loan instalments' },
];

c.audience = { known_terms: ['crore', 'lakh', 'Supreme Court', 'IndiGo', 'SpiceJet', 'Boeing', 'CNN', 'Reuters', 'Bloomberg', 'State Bank', 'Mumbai', 'Business Standard', 'PTI', 'Tata'], note: 'never glossed (K7)' };

c.not_cast = ['Jet Airways', 'Jet', 'Jetair', 'Business Standard', 'Business Today', 'News Minute', 'Reuters', 'CNN', 'Bloomberg', 'PTI', 'Boeing', 'Airways', 'Etihad Airways', 'Etihad', 'Tata Group', 'Air Sahara', 'Air Deccan', 'Kingfisher Airlines', 'Kingfisher', 'Citigroup', 'Heathrow', 'Supreme Court', 'IndiGo', 'SpiceJet', 'Reserve Bank', 'Enforcement Directorate', 'Canara Bank', 'Jalan-Kalrock', 'Air India', 'Lebanese', 'Anita', 'Indian', 'India', 'Hook', 'Maharaja Infallibility Syndrome', 'Abu Dhabi', 'London', 'Punjab', 'Sangrur', 'Coimbatore', 'Amritsar', 'Odisha', 'Mumbai', 'Heathrow', 'Meals', 'Meanwhile', 'We', 'Rs', 'Sahara', 'Tatas', 'Until March', 'This', 'Say', 'Think', 'Back', 'Then', 'Late', 'Within', 'Next', 'Both', 'Employees', 'Liquidation', 'Press', 'Quarter', 'Lenders', 'Jet Privilege', 'Etihad Airways Partners'];

c.one_off_names = [
  { name: 'Steve Forte', why: 'the former chief executive who gives the case against the founder, in his own words' },
  { name: 'Nidhi Chaphekar', why: 'a cabin manager who says what the staff sold to pay the bills: a second witness' },
  { name: 'Anita Goyal', why: 'the founder\'s wife, who stepped down with him and died in 2024' },
  { name: 'Justice Pardiwala', why: 'the judge quoted on the case being an eyeopener' },
];

c.concepts = [{ term: 'food truck', define_quote: 'The trouble starts when a food truck parks across the road and charges far less' }];

c.counted_sets = [
  { claim_quote: 'Two things squeezed Jet at once', kind: 'forward', items: ['rivals who charged less', "costs that stayed high"] },
  { claim_quote: 'two questions to ask whenever a founder is asked to step aside', kind: 'forward', items: ['What does stepping aside cost them?', 'And who pays if they say no?'] },
  { claim_quote: 'Here are two questions you can ask when a founder is asked to step aside', kind: 'forward', items: ['What does stepping aside cost them?', 'And who pays if they say no?'] },
  { claim_quote: 'A few years earlier Goyal had made two of them', kind: 'forward', items: ['First he ordered wide-body planes', 'Second, Jet bought a rival domestic airline'] },
  { claim_quote: 'twice refusing to hand over control is real', kind: 'back', items: ['Goyal stepping down, and he didn\'t agree', 'Goyal didn\'t want a cap'] },
];

c.viewer_stakes = [
  { beat: 'B0', kind: 'mirror', quote: "If you flew in India any time before 2019" },
  { beat: 'B2', kind: 'mirror', quote: "if you value them, you'll pay" },
  { beat: 'B8', kind: 'mirror', quote: "If you've ever waited on money you were owed, you know the feeling" },
  { beat: 'B10', kind: 'you-do-this-too', quote: "Say you're owed pay by your employer" },
  { beat: 'B13', kind: 'learning', quote: 'Here are two questions you can ask when a founder is asked to step aside' },
];

c.persona = {
  stance: 'earnest about facts and people, aloof about verdicts and heroes',
  earnest: [
    { beat: 'B4', quote: "That's one man's view, and I couldn't find Goyal's answer" },
    { beat: 'B7', quote: "I couldn't find which was true" },
    { beat: 'B9', quote: "I didn't find his own answer in what I read" },
    { beat: 'B13', quote: "I haven't seen a court decide it" },
  ],
  aloof: [
    { beat: 'B5', quote: "I'd call them a real suspect, but a partial one" },
    { beat: 'B6', quote: "I don't have a favourite" },
    { beat: 'B13', quote: 'Partly.' },
    { beat: 'B3', quote: "I won't call them mistakes yet" },
  ],
  sides: [
    { subject: "the founder's refusals", beat: 'B6', for_quote: "Jet was his life's work, and any rescue that asked him to step aside was asking a lot", against_quote: 'blames the whole world rather than himself' },
    { subject: 'the lenders', beat: 'B7', for_quote: 'they were owed more than 8,500 crore and had been handed a company with no clear path', against_quote: '400 crore was about a twentieth of what Jet owed them' },
  ],
};

c.figures = [
  { id: 'F1', kind: 'governing', beat: 'B2', source: 'a sit-down restaurant with a food truck across the road', target: 'a full-service airline against low-cost carriers', quote: 'Think of a sit-down restaurant, with waiters, a full menu and a proper kitchen', maps: 'fixed costs of service against a rival who charges far less', touches: [{ beat: 'B4', quote: 'Think of the restaurant again' }, { beat: 'B5', quote: 'Go back to the restaurant' }, { beat: 'B13', quote: 'Back to the restaurant: it never changed its menu' }], breaks: { beat: 'B5', quote: 'This is where my picture of the restaurant stops working' } },
  { id: 'F2', kind: 'gloss', term: 'wide-body', beat: 'B3', source: 'a two-aisle jet', quote: 'the big two-aisle jets that fly long international routes' },
  { id: 'F3', kind: 'parable', beat: 'B10', source: 'an employer who owes you pay', quote: "Say you're owed pay by your employer", end_quote: 'where you are in the line' },
  { id: 'F5', kind: 'gloss', term: 'liquidation', beat: 'B11', source: 'a clearance sale', quote: 'selling the assets and sharing the money out' },
  { id: 'F4', kind: 'gloss', term: 'haircut', beat: 'B10', source: 'a write-off', quote: 'the part of a loan the bank writes off and never sees again' },
];

c.jargon = [
  { term: 'wide-body', gloss_quote: 'the big two-aisle jets that fly long international routes' },
  { term: 'haircut', gloss_quote: 'the part of a loan the bank writes off and never sees again' },
  { term: 'insolvency', gloss_quote: 'a court-run sale of a failed company' },
  { term: 'liquidation', gloss_quote: 'which means selling the assets and sharing the money out' },
];

c.pulls = [
  { id: 'P1', type: 'motif', beat: 'B0', signal_quote: 'your boarding pass said those two words', touches: [{ beat: 'B7', quote: 'The last flight went from Amritsar to Mumbai' }, { beat: 'B12', quote: 'The last Jet Airways flight was seven years ago' }], resolve: { beat: 'B13', quote: 'Somewhere there may still be an old boarding pass with those two words on it' } },
  { id: 'P2', type: 'prediction', beat: 'B0', signal_quote: 'two questions to ask whenever a founder is asked to step aside', touches: [{ beat: 'B6', quote: 'any rescue that asked him to step aside was asking a lot' }, { beat: 'B12', quote: 'Whether they\'ll be paid in full is now for the liquidator' }], resolve: { beat: 'B13', quote: 'Here are two questions you can ask when a founder is asked to step aside' } },
  { id: 'P3', type: 'jeopardy', beat: 'B0', signal_quote: 'the people who waited, for years after the last flight', touches: [{ beat: 'B8', quote: 'many colleagues had sold their jewellery' }, { beat: 'B10', quote: 'the wait went on' }, { beat: 'B12', quote: 'Think of Geetanjalee Parelkar' }], resolve: { beat: 'B13', quote: 'the people owed wages waited as long as the banks did' } },
  { id: 'P4', type: 'pattern', beat: 'B4', signal_quote: 'Etihad now owned a quarter of Jet', touches: [{ beat: 'B6', quote: 'The first condition came in November 2018' }, { beat: 'B6', quote: 'the founding family\'s stake would be capped at 22 percent' }], resolve: { beat: 'B13', quote: 'the last rescues all asked its founder to give up control' } },
  { id: 'P5', type: 'irony', beat: 'B2', signal_quote: 'was afraid of flying', touches: [{ beat: 'B6', quote: 'Jet was his life\'s work' }, { beat: 'B11', quote: 'the airline\'s end finally had a date' }], resolve: { beat: 'B13', quote: 'the airline stopped in April 2019' } },
];

// loops are filled below in a table to keep the quotes in one place
c.loops = [
  { id: 'L0', kind: 'spine', question: 'Who grounded Jet Airways?', opened_in: 'B0', open_quote: 'So who grounded Jet Airways?', closed_in: 'B13', close_quote: 'My reading: Jet was built for one price, sold at another, and the last rescues all asked its founder to give up control' },
  { id: 'L1', kind: 'beat', question: 'How does a ticket seller get an airline?', opened_in: 'B0', open_quote: "how does Goyal, who sold other airlines' seats, end up with an airline of his own?", closed_in: 'B1', close_quote: 'Jet Airways took off in May 1993, but with four leased Boeing 737s' },
  { id: 'L2', kind: 'beat', question: 'Can the promise of service be paid for?', opened_in: 'B1', open_quote: 'The question was whether a promise like that could be paid for once the competition arrived', closed_in: 'B2', close_quote: 'The trouble starts when a food truck parks across the road and charges far less' },
  { id: 'L3', kind: 'beat', question: 'What were the big bets?', opened_in: 'B2', open_quote: 'from the top you can place big bets', closed_in: 'B3', close_quote: 'Second, Jet bought a rival domestic airline' },
  { id: 'L4', kind: 'beat', question: 'What did the bargain cost?', opened_in: 'B3', open_quote: "It's easy to see why Goyal said yes", closed_in: 'B4', close_quote: 'But by 2013 Goyal\'s airline was close to running out of cash' },
  { id: 'L5', kind: 'beat', question: 'How much time had the cash bought?', opened_in: 'B4', open_quote: 'So how much time had the cash bought?', closed_in: 'B5', close_quote: 'By 2018 that was 15.5 percent' },
  { id: 'L6', kind: 'beat', question: 'What would the rescuers want?', opened_in: 'B5', open_quote: 'Rescuers were turning up with money, and with conditions', closed_in: 'B6', close_quote: "Goyal didn't want a cap, and the deal fell through" },
  { id: 'L7', kind: 'beat', question: 'What happens when no rescue is signed?', opened_in: 'B6', open_quote: 'only on offer because the airline was already sinking', closed_in: 'B7', close_quote: 'The last flight went from Amritsar to Mumbai' },
  { id: 'L8', kind: 'beat', question: 'Who were the people on those planes?', opened_in: 'B7', open_quote: 'Now, the people who were on it', closed_in: 'B8', close_quote: 'I have been forced to put up my house in Mumbai for sale and move to Odisha with my children' },
  { id: 'L9', kind: 'beat', question: 'Where did the money go?', opened_in: 'B8', open_quote: 'where did the money go?', closed_in: 'B9', close_quote: 'No court has convicted him' },
  { id: 'L10', kind: 'beat', question: 'What happens to the company after the last flight?', opened_in: 'B9', open_quote: "The airline's end was only the start of a longer wait", closed_in: 'B10', close_quote: 'and the wait went on' },
  { id: 'L11', kind: 'beat', question: 'Who stops the waiting?', opened_in: 'B10', open_quote: 'the people who had been waiting kept waiting', closed_in: 'B11', close_quote: 'The Supreme Court stopped the waiting' },
  { id: 'L12', kind: 'beat', question: 'Who gets paid first?', opened_in: 'B11', open_quote: "the airline's end finally had a date", closed_in: 'B12', close_quote: "But one question about the airline's end was still open: who gets paid first?" },
  { id: 'L13', kind: 'beat', question: 'What did the wait come to?', opened_in: 'B12', open_quote: 'The last Jet Airways flight was seven years ago', closed_in: 'B13', close_quote: 'the people owed wages waited as long as the banks did' },
];

const B = (id, o) => Object.assign({ id }, o);
c.beats = [
  B('B0', { title: 'Hook', arc: ['hook'], understand: 'Jet Airways stopped flying on 17 April 2019 and everyone has a suspect.', care: 'your own boarding pass', care_type: 'viewer', care_quote: "If you flew in India any time before 2019", change: 'a famous airline -> a puzzle with suspects', compel: "how does Goyal, who sold other airlines' seats, end up with an airline of his own?", compel_quote: "how does Goyal, who sold other airlines' seats, end up with an airline of his own?", compel_kind: 'question', link_to_next: 'THEREFORE', link_why: 'the suspects can only be judged once we know how the airline was built', next_opens_with: 'Start in Sangrur' }),
  B('B1', { title: 'A ticket seller from Sangrur', arc: ['origin'], understand: 'Goyal sold seats for other airlines before he ran one.', care: 'a man who smiled through a seized plane', care_type: 'person', care_quote: 'He knew airlines from the selling side. He had never run one', change: 'a travel agent -> a founder with a promise to pay for', compel: 'could a promise like that be paid for once the competition arrived?', compel_quote: 'The question was whether a promise like that could be paid for once the competition arrived', compel_kind: 'question', link_to_next: 'THEREFORE', link_why: 'a promise of service has to be paid for in a market that is about to fill with cheaper airlines', next_opens_with: 'For nearly twenty years the pitch worked' }),
  B('B2', { title: 'The promise', arc: ['rise'], understand: 'Jet was a full-service airline, like a restaurant with waiters.', care: 'a restaurant with a food truck across the road', care_type: 'contrast', care_quote: 'For nearly twenty years the pitch worked, and Goyal could say, with some right, that he had built what he promised', change: 'a premium airline at its peak -> a premium airline with a cost problem waiting', compel: 'from the top you can place big bets', compel_quote: 'Goyal was at the top, and from the top you can place big bets', compel_kind: 'stake', link_to_next: 'THEREFORE', link_why: 'at the top, with a big share, Goyal could afford to place big bets', next_opens_with: 'A few years earlier Goyal had made two of them' }),
  B('B3', { title: 'Two big bets', arc: ['peak'], understand: 'Jet bet on long-haul planes and on buying Air Sahara.', care: 'the bargain that came with warnings', care_type: 'scale', care_quote: "this order drained the airline's cash", headline_quote: 'They were a long-haul fleet and a rival airline, bought while Jet was still rising', change: 'growth that looked like a bargain -> growth with a warning attached', compel: "It's easy to see why Goyal said yes.", compel_quote: "It's easy to see why Goyal said yes", compel_kind: 'feeling', link_to_next: 'BUT', link_why: 'the bargain looked like safety; the cash ran short anyway', plant_quote: 'It sounded like a bargain, and he was the one saying so', break_quote: "But by 2013 Goyal's airline was close to running out of cash", next_opens_with: "But by 2013 Goyal's airline was close to running out of cash" }),
  B('B4', { title: 'A lifeline from Abu Dhabi', arc: ['turn'], understand: "Etihad's cash bought time, and left the founder and the costs in place.", care: 'the restaurant got cash but kept its menu', care_type: 'contrast', care_quote: 'But by 2013 Goyal\'s airline was close to running out of cash', change: 'rescued by a foreign partner -> rescued, but unchanged', compel: 'So how much time had the cash bought?', compel_quote: 'So how much time had the cash bought?', compel_kind: 'question', link_to_next: 'BUT', link_why: 'the cash looked like a rescue; the share kept falling', plant_quote: 'The cash arrived', break_quote: "But the cash didn't stop the slide", next_opens_with: "But the cash didn't stop the slide" }),
  B('B5', { title: 'The squeeze', arc: ['turn'], understand: 'Rivals charged less and fuel rose; Jet\'s costs did not fall.', care: 'two suspects tried against a fact', care_type: 'contrast', care_quote: "Two things squeezed Jet at once: rivals who charged less, and costs that stayed high", headline_quote: "Two things squeezed Jet at once: rivals who charged less, and costs that stayed high", change: 'rivals or fuel as the cause -> both partial; the cushion was thin', compel: 'Rescuers were turning up with money, and with conditions.', compel_quote: 'Rescuers were turning up with money, and with conditions', compel_kind: 'stake', link_to_next: 'THEREFORE', link_why: 'with no fix to the costs, rescue depended on who would come with money and what they asked', next_opens_with: 'The first condition came in November 2018' }),
  B('B6', { title: 'Two open doors', arc: ['response'], understand: 'Two rescues needed Goyal to give up control, and he refused both.', care: "a founder's life's work", care_type: 'person', care_quote: "the deal didn't work out because the Tatas wanted full control, which meant Goyal stepping down, and he didn't agree", change: 'a rescue that failed because of money -> a rescue that failed over control', compel: 'a rescue that depended on Goyal leaving was only on offer because the airline was already sinking', compel_quote: 'a rescue that depended on Goyal leaving was only on offer because the airline was already sinking', compel_kind: 'resolution', link_to_next: 'THEREFORE', link_why: 'with no rescue signed, the cash ran out', next_opens_with: 'With no rescue signed' }),
  B('B7', { title: 'The last weeks', arc: ['fall'], understand: 'Jet stopped paying, the founder left and the lenders refused 400 crore.', care: 'lessors took planes back', care_type: 'scale', care_quote: 'With no rescue signed, the money ran out, the founder left and the last plane landed', headline_quote: 'With no rescue signed, the money ran out, the founder left and the last plane landed', change: 'a rescue in progress -> a last flight', compel: 'Now, the people who were on it.', compel_quote: 'Now, the people who were on it', compel_kind: 'promise', link_to_next: 'THEREFORE', link_why: 'a grounded airline leaves its people without work', next_opens_with: 'You can picture the people on those planes' }),
  B('B8', { title: 'The people who waited', arc: ['people'], understand: 'The staff had been well paid, then waited for pay that did not come.', care: 'a pilot who put her house up for sale', care_type: 'person', care_quote: 'They had been well paid', change: '20,000 jobs as a number -> one pilot who sold her house', compel: 'where did the money go?', compel_quote: 'where did the money go?', compel_kind: 'question', link_to_next: 'THEREFORE', link_why: 'the staff were owed pay; was the money taken?', next_opens_with: 'Was money stolen?' }),
  B('B9', { title: "What's alleged", arc: ['blame'], understand: 'The fraud case is an allegation and its size is small next to the debt.', care: 'a founder arrested, a wife who died', care_type: 'person', care_quote: 'Was money stolen?', headline_quote: 'No court has found that it was, and the sums alleged are small next to the hole', change: 'a fraud story -> an allegation that explains only a small share', compel: 'The airline\'s end was only the start of a longer wait.', compel_quote: "The airline's end was only the start of a longer wait", compel_kind: 'stake', link_to_next: 'THEREFORE', link_why: 'the allegation cannot explain the debt, so what happened to the company itself?', next_opens_with: 'The airline stopped flying' }),
  B('B10', { title: 'Five years on the ground', arc: ['fall'], understand: 'The company stayed in insolvency for years on a plan that asked lenders for a 95 percent discount.', care: 'you owed pay, in a line', care_type: 'viewer', care_quote: "Say you're owed pay by your employer", headline_quote: 'The airline stopped flying, but its sale dragged on for years on a plan that asked for deep discounts', change: 'the airline ended in 2019 -> the company dragged on', compel: 'the people who had been waiting kept waiting', compel_quote: 'the people who had been waiting kept waiting', compel_kind: 'stake', link_to_next: 'THEREFORE', link_why: 'years of waiting end when a court says enough', next_opens_with: 'The Supreme Court stopped the waiting' }),
  B('B11', { title: 'The court says stop', arc: ['fall'], understand: 'The Supreme Court ordered liquidation after five years without the plan being carried out.', care: 'the five years with no airline', care_type: 'scale', care_quote: 'the plan had been approved but not carried out in five years', headline_quote: "The Supreme Court stopped the waiting and ordered Goyal's airline sold, asset by asset", change: 'a revival plan -> liquidation', compel: "the airline's end finally had a date", compel_quote: "the airline's end finally had a date", compel_kind: 'resolution', link_to_next: 'BUT', link_why: 'a date for the end leaves the order of payment open', plant_quote: "the airline's end finally had a date", break_quote: "But one question about the airline's end was still open", next_opens_with: "But one question about the airline's end was still open" }),
  B('B12', { title: 'The last count', arc: ['people', 'fall'], understand: "A June 2026 ruling says workers' provident fund and gratuity must be paid in full, outside the banks' pool.", care: 'workers who waited years for their pay', care_type: 'person', care_quote: "But one question about the airline's end was still open: who gets paid first?", headline_quote: 'What workers earned, the tribunal ruled, sits outside the pool the banks are paid from', change: 'the banks first -> workers\' retirement dues outside the pool', compel: 'The last Jet Airways flight was seven years ago.', compel_quote: 'The last Jet Airways flight was seven years ago', compel_kind: 'feeling', link_to_next: 'THEREFORE', link_why: 'seven years on, each suspect can be given a verdict', next_opens_with: 'So who grounded Jet Airways?' }),
  B('B13', { title: 'Close', arc: ['verdict', 'lesson'], understand: 'Each suspect partly; the stranger is time; two questions for any founder.', care: 'the opening image: a boarding pass', care_type: 'viewer', care_quote: "So who grounded Jet Airways? Here's my verdict on each suspect, and you can disagree", change: 'five suspects -> a reading and two questions', closes_spine: true }),
];

c.story = {
  shape: 'mystery',
  chosen_because: 'The viewer arrives with a line-up of suspects (the low-cost rivals, fuel, the founder, the banks, fraud); trying each against one fact is the story, and the first true signal row is the suspect list.',
  alternatives: [
    { shape: 'domino', why_not: 'the bets are a chain, but a viewer who already carries suspects would have to wait for their verdicts' },
    { shape: 'rise-fall', why_not: 'a plain chronology is what the rival videos already do and it would bury the suspects the hook raises' },
  ],
  signals: {
    suspect_list: { is: true, evidence: 'the rival videos and their titles blame IndiGo, fuel, Goyal\'s control, Etihad, the lenders and fraud; one is titled "Who Killed Jet Airways?"' },
    single_driver: { is: false, evidence: 'Goyal made some decisive calls (the planes, Sahara, two refusals) but fares, fuel and the lenders were not his' },
    external_force: { is: true, evidence: 'low-cost carriers: Jet had 28 percent early in 2012 and about 10 percent in February 2019 while IndiGo had 43.4 percent' },
    decision_chain: { is: true, evidence: 'the wide-body orders and Air Sahara, then Etihad cash with the founder in control, then two refusals of control; each narrowed the next rescue' },
  },
  insight: { claim: 'Jet was built for one price and sold at another, and the last rescues asked its founder to give up control', status: 'partly', rival_count: 2, rival_total: 7, source: 'rival-gap.md', note: 'control is said by 2 of 7 rival videos; the Reserve Bank circular, the 95 percent haircut and the workers\' dues ruling by none' },
  main_arcs: [
    { arc: 'rise', beats: ['B1', 'B2', 'B3'], stages: {
      start: { beat: 'B1', quote: 'Start in Sangrur, in Punjab, where Naresh Goyal grew up' },
      struggle: { beat: 'B1', quote: 'He knew airlines from the selling side. He had never run one' },
      break: { beat: 'B1', quote: 'In 1991 India opened its skies to private airlines' },
      climb: [{ beat: 'B1', quote: 'Jet Airways took off in May 1993, but with four leased Boeing 737s' }, { beat: 'B2', quote: 'By early 2012 Jet had grown from a 6.6 percent share' }],
      height: { beat: 'B3', quote: 'Together the two airlines held about 33 percent of Indian skies' } } },
    { arc: 'turn', beats: ['B2', 'B3', 'B4', 'B5', 'B6'], stages: {
      before: { beat: 'B3', quote: 'held about 33 percent of Indian skies' },
      arrival: { beat: 'B5', quote: "rivals who charged less, and costs that stayed high" },
      effect: { beat: 'B5', quote: 'By 2018 that was 15.5 percent' },
      response: { beat: 'B6', quote: 'The first condition came in November 2018' } },
      contrast: { before_quote: 'held about 33 percent of Indian skies', after_quote: 'By 2018 that was 15.5 percent' } },
    { arc: 'fall', beats: ['B7', 'B10', 'B11'], stages: {
      crack: { beat: 'B7', quote: 'In December 2018 Jet stopped paying its bank loans' },
      spiral: [{ beat: 'B7', quote: 'By March more than 40 were grounded' }, { beat: 'B10', quote: 'Jet was supposed to be flying again by late 2022' }],
      floor: { beat: 'B11', quote: 'Liquidation began on 26 November 2024' } } },
  ],
};

c.colour = [
  { id: 'C1', beat: 'B1', kind: 'scene', status: 'REPORTED', quote: 'A former colleague recalls that the very first flight, to Coimbatore, landed at a defence airport and the air force held the plane, Business Standard reports', source: 'Business Standard profile, 2019 (a former colleague)', fact: 'C-01' },
  { id: 'C2', beat: 'B2', kind: 'detail', status: 'REPORTED', quote: 'A former employee recalls that Goyal, who had built an airline, was afraid of flying, and would knock on his seat and chant', source: 'Business Standard profile, 2019 (a former employee)', fact: 'C-08' },
  { id: 'C3', beat: 'B3', kind: 'quote', status: 'V', quote: 'We got a 40% discount', source: 'Business Standard 2007, Goyal on the record', fact: 'Air Sahara row' },
  { id: 'C4', beat: 'B4', kind: 'anecdote', status: 'REPORTED', quote: 'A former Air India executive says that Goyal had fought it until his rival Kingfisher collapsed, and used it to bring in Etihad', source: 'Business Standard profile, 2019 (a former Air India executive)', fact: 'C-02' },
  { id: 'C5', beat: 'B5', kind: 'detail', status: 'V', quote: 'Free meals on economy flights stopped', source: 'News Minute 2019-03-28', fact: 'pay cuts row' },
  { id: 'C6', beat: 'B6', kind: 'scene', status: 'REPORTED', quote: 'Reuters says attendees reported that Goyal banged his fist on the table', source: 'Reuters via Business Standard, 2019 (attendees, unnamed)', fact: 'C-04' },
  { id: 'C7', beat: 'B7', kind: 'quote', status: 'V', quote: '"We will not be able to pay for fuel," the airline said', source: 'Jet Airways statement, 17 April 2019 (Airline Ratings)', fact: 'grounding row' },
  { id: 'C8', beat: 'B8', kind: 'first_hand', status: 'V', quote: 'I have been forced to put up my house in Mumbai for sale and move to Odisha with my children', source: 'Business Standard 2020-04-17, Parelkar on the record', fact: 'Parelkar row' },
  { id: 'C9', beat: 'B10', kind: 'detail', status: 'V', quote: 'including who owned the rent from a leased plane', source: 'Business Standard 2022-12-18', fact: 'JKC dispute row' },
  { id: 'C10', beat: 'B11', kind: 'quote', status: 'V', quote: 'This litigation is an eyeopener', source: 'LiveLaw 2024-11-07 (Justice Pardiwala, orally)', fact: 'SC order row' },
];

c.close = {
  thesis_quote: 'My reading: Jet was built for one price, sold at another, and the last rescues all asked its founder to give up control',
  stated_before: { beat: 'B6', quote: 'Jet was built for one price and sold at another, and its rescuers kept asking the founder to give up control' },
  use_quote: 'Here are two questions you can ask when a founder is asked to step aside',
  return_quote: 'Somewhere there may still be an old boarding pass with those two words on it',
  recall: [
    { ask: 'Were the low-cost rivals the cause?', said_in: 'B5', answer_quote: "They set the price. They didn't set Jet's costs", restated_in: 'B13', restated_quote: "The low-cost rivals set the price. They didn't set Jet's costs" },
    { ask: 'Did Goyal\'s refusals matter?', said_in: 'B6', answer_quote: 'twice refusing to hand over control is real', restated_in: 'B13', restated_quote: 'The founder twice said no to control' },
    { ask: 'Was it fraud?', said_in: 'B9', answer_quote: 'No court has convicted him', restated_in: 'B13', restated_quote: 'the fraud case is an allegation' },
    { ask: 'Who waited longest?', said_in: 'B10', answer_quote: 'the people who had been waiting kept waiting', restated_in: 'B13', restated_quote: 'the people owed wages waited as long as the banks did' },
  ],
};

c.promises = [
  { id: 'PR1', kind: 'title', made: { beat: 'TITLE', quote: 'The Fall of Jet Airways' }, paid: { beat: 'B13', quote: 'My reading: Jet was built for one price, sold at another, and the last rescues all asked its founder to give up control' }, size: 'equal' },
  { id: 'PR2', kind: 'question', made: { beat: 'B0', quote: 'So who grounded Jet Airways?' }, paid: { beat: 'B13', quote: "So who grounded Jet Airways? Here's my verdict on each suspect, and you can disagree." }, size: 'equal' },
  { id: 'PR3', kind: 'tease', made: { beat: 'B0', quote: 'the people who waited, for years after the last flight' }, paid: { beat: 'B12', quote: 'Think of Geetanjalee Parelkar, the pilot who put her house up for sale, waiting through every one of them' }, size: 'equal' },
  { id: 'PR4', kind: 'forward', made: { beat: 'B0', quote: 'You\'ll leave with two questions to ask whenever a founder is asked to step aside' }, paid: { beat: 'B13', quote: 'Here are two questions you can ask when a founder is asked to step aside' }, size: 'equal' },
];
c.rhetorical = [
  { beat: 'B5', quote: 'What explains that?' },
  { beat: 'B5', quote: 'So are the low-cost rivals the culprit?' },
  { beat: 'B6', quote: 'So is the founder the culprit?' },
  { beat: 'B7', quote: 'Were the banks the culprit?' },
  { beat: 'B13', quote: 'What does stepping aside cost them?' },
  { beat: 'B13', quote: 'And who pays if they say no?' },
  { beat: 'B0', quote: 'The low-cost rivals?' },
  { beat: 'B0', quote: 'The fuel bill?' },
  { beat: 'B0', quote: "The founder who wouldn't let go?" },
  { beat: 'B0', quote: 'The lenders?' },
  { beat: 'B12', quote: 'who gets paid first?' },
  { beat: 'B9', quote: 'Was money stolen?' },
];

c.rewards = [
  { id: 'W0', beat: 'B0', kind: 'surprise', quote: 'When it stopped it had more than 20,000 jobs riding on it', prior_quote: 'and for years he did' },
  { id: 'W1a', beat: 'B1', kind: 'insight', quote: 'He knew airlines from the selling side. He had never run one' },
  { id: 'W1', beat: 'B1', kind: 'answer', quote: 'Jet Airways took off in May 1993, but with four leased Boeing 737s' },
  { id: 'W2a', beat: 'B2', kind: 'feeling', quote: "That's a long way from a seized plane on a defence airfield" },
  { id: 'W2', beat: 'B2', kind: 'insight', quote: 'Think of a sit-down restaurant, with waiters, a full menu and a proper kitchen' },
  { id: 'W2b', beat: 'B3', kind: 'answer', quote: 'They were a long-haul fleet and a rival airline' },
  { id: 'W3', beat: 'B3', kind: 'surprise', quote: 'Jet\'s own executives told Business Standard that the Sahara fleet was poorly maintained', prior_quote: 'It sounded like a bargain, and he was the one saying so' },
  { id: 'W3b', beat: 'B4', kind: 'answer', quote: 'Etihad Airways bought 24 percent of Jet' },
  { id: 'W4a', beat: 'B4', kind: 'insight', quote: 'Etihad never really had a say in running it' },
  { id: 'W4', beat: 'B4', kind: 'feeling', quote: 'The cash arrived. The menu, the waiters and the kitchen stayed exactly as they were' },
  { id: 'W5', beat: 'B5', kind: 'answer', quote: "They set the price. They didn't set Jet's costs" },
  { id: 'W5a', beat: 'B5', kind: 'surprise', quote: 'IndiGo\'s profit fell 97 percent in one quarter', prior_quote: 'The fuel bill?' },
  { id: 'W5b', beat: 'B5', kind: 'insight', quote: "Jet's unit costs were 53 percent higher than IndiGo's" },
  { id: 'W6', beat: 'B6', kind: 'surprise', quote: 'The News Minute reports the deal didn\'t work out because the Tatas wanted full control', prior_quote: 'Rescuers were turning up with money, and with conditions' },
  { id: 'W6c', beat: 'B6', kind: 'feeling', quote: 'I feel guilty, I feel embarrassed that we have not been able to perform' },
  { id: 'W6b', beat: 'B6', kind: 'insight', quote: 'twice refusing to hand over control is real' },
  { id: 'W7a', beat: 'B7', kind: 'answer', quote: 'told Jet it was unable to consider its request for 400 crore of emergency money' },
  { id: 'W7', beat: 'B7', kind: 'insight', quote: 'a plane that never flies again repays nothing' },
  { id: 'W8a', beat: 'B8', kind: 'feeling', quote: 'They had been well paid' },
  { id: 'W8', beat: 'B8', kind: 'feeling', quote: 'I have been forced to put up my house in Mumbai for sale and move to Odisha with my children' },
  { id: 'W9a', beat: 'B9', kind: 'answer', quote: 'No court has found that it was' },
  { id: 'W9', beat: 'B9', kind: 'answer', quote: 'It shows how small a share of the hole this one case is' },
  { id: 'W10', beat: 'B10', kind: 'insight', quote: 'A haircut is the part of a loan the bank writes off and never sees again' },
  { id: 'W10b', beat: 'B11', kind: 'answer', quote: 'The Supreme Court stopped the waiting' },
  { id: 'W11a', beat: 'B11', kind: 'insight', quote: 'they were spending about 22 crore a month just to keep the company alive' },
  { id: 'W11', beat: 'B11', kind: 'answer', quote: 'The court ordered liquidation' },
  { id: 'W12a', beat: 'B12', kind: 'answer', quote: 'must be paid in full' },
  { id: 'W12b', beat: 'B12', kind: 'insight', quote: 'The tribunal said the law counts what is owed to a worker, not whether a fund exists' },
  { id: 'W12', beat: 'B12', kind: 'feeling', quote: 'Think of Geetanjalee Parelkar, the pilot who put her house up for sale, waiting through every one of them' },
  { id: 'W13', beat: 'B13', kind: 'insight', quote: "Here's the stranger nobody listed: time" },
];

delete c.experience;
fs.writeFileSync(path.join(__dirname, 'chain-v1.json'), JSON.stringify(c, null, 2));
console.log('wrote chain-v1.json');
