// Builds chain-v2.json for the Jet Airways script (round 10: conflict loops). Run: node make-chain-v2.cjs
// Every quote is a literal piece of SCRIPT-v2.md; lint.js checks that. To change the chain, edit this file and run it again.
const fs = require('fs');
const path = require('path');
const c = JSON.parse(fs.readFileSync(path.join(__dirname, 'chain-v2.base.json'), 'utf8'));

c.version = 'v2';
c.title = 'The Fall of Jet Airways';

// ---------- the core driving loop, the hook (kept for B1 to B4), the ladder ----------
c.cdl = {
  packaging_question: 'How does an airline die in the middle of an aviation boom?',
  question: 'How does an airline die in the middle of a boom, and why are its workers still waiting for their dues?',
  viewer_prior: 'Oil, the cheap rivals or a founder who stole the money grounded it.',
  question_quote: 'So how does an airline die in the middle of a boom',
  first_payoff_quote: 'On 17 April 2019 the last Jet Airways plane landed',
  withheld: [],
  closed_in: 'B13',
  candidates: [
    { question: 'How does an airline die in the middle of a boom, and why are its workers still waiting? One paradox, one lazy guess killed, a chain of loops.', scores: { specific: 1, breaks_prior: 1, lands_on_viewer: 1, shape_hintable: 1, unspoiled: 1, deliverable: 1, scalable: 1 }, chosen: true },
    { question: 'Who grounded Jet Airways? A line-up of suspects with a verdict on each (the v1 form).', scores: { specific: 1, breaks_prior: 1, lands_on_viewer: 1, shape_hintable: 1, unspoiled: 1, deliverable: 1, scalable: 0 } },
    { question: 'What did Naresh Goyal refuse, and what did it cost? A character story.', scores: { specific: 1, breaks_prior: 1, lands_on_viewer: 0, shape_hintable: 0, unspoiled: 1, deliverable: 0, scalable: 1 } },
    { question: 'What happened to the people when the planes stopped? An aftermath story.', scores: { specific: 1, breaks_prior: 1, lands_on_viewer: 1, shape_hintable: 0, unspoiled: 1, deliverable: 1, scalable: 0 } },
  ],
};

c.ladder = [
  { rung: 1, promise: 'Why a cheap seat beat a premium airline', payoff_beat: 'B2', payoff_quote: "But the fare came down and the cost didn't" },
  { rung: 2, promise: 'Why the workers are still waiting for their dues', seed_quote: 'why are its workers still waiting for their dues', payoff_beat: 'B11', payoff_quote: 'So the thing nobody puts on a list of suspects is time' },
  { rung: 3, promise: 'Two questions to ask when a company says it is matching a cheaper rival', payoff_beat: 'B13', payoff_quote: 'ask two things' },
];
c.bonuses = [{ what: "The June 2026 ruling on workers' provident fund and gratuity", beat: 'B12', quote: 'in June 2026 the appeals tribunal ruled' }];
c.peak_reveal = { beat: 'B11', quote: "That's a haircut of 95 percent" };

c.hero_numbers = [
  { id: 'N1', beat: 'B2', value: 'more than two lakh rupees', stake_quote: "that's roughly 1,200 rupees more for the same seat", comparator_quote: 'IndiGo spent about two rupees to fly one seat one kilometre', landing_quote: 'Picture a food truck parking across from that restaurant and charging half' },
  { id: 'N2', beat: 'B4', value: '1,032 crore', stake_quote: "But the bill hadn't gone anywhere", comparator_quote: 'IndiGo, a young airline built to be cheap, made a profit of 82 crore', landing_quote: "An airline can't send a plane home, and the people who fly it still need paying" },
  { id: 'N3', beat: 'B5', value: '1,212 crore', stake_quote: 'Then oil prices crashed', comparator_quote: 'its biggest profit ever', landing_quote: 'like a lucky season for a restaurant that still has all its waiters' },
  { id: 'N4', beat: 'B8', value: '400 crore', stake_quote: 'With the banks in charge, the sensible thing was to keep it flying', comparator_quote: 'so the emergency money would have bought about five weeks', landing_quote: 'But that left thousands of people with their jobs and their pay in doubt' },
  { id: 'N5', beat: 'B10', value: '3,000 crore', stake_quote: 'I think mostly losses', comparator_quote: 'more than five times the sum alleged', landing_quote: 'like a restaurant that loses money on every table because the cost of each seat stayed high' },
  { id: 'N6', beat: 'B11', value: '95 percent', stake_quote: 'But read the plan', comparator_quote: 'Lenders would get about five paise on the rupee against the claims they\'d admitted', landing_quote: 'a haircut is what a lender writes off and never sees again' },
  { id: 'N7', beat: 'B12', value: '275 crore', stake_quote: 'But workers have been waiting since April 2019', landing_quote: 'Think of Geetanjalee Parelkar, who put her house up for sale, waiting through years of it' },
];

// ---------- people ----------
c.humans = [
  { id: 'H1', name: 'Naresh Goyal', role: 'protagonist', aliases: ['Naresh', 'Goyal'], tags: ["who'd spent a career selling other airlines", 'Goyal and his wife'], want_quote: 'the best flight in India, at a price to match', detail_quote: 'walked in beaming', stake_quote: 'stepped down from the board' },
  { id: 'H2', name: 'Geetanjalee Parelkar', role: 'witness', aliases: ['Geetanjalee', 'Parelkar'], tags: ['a pilot who', 'who put her house up for sale', 'the pilot'], want_quote: 'she had used up her savings', detail_quote: 'flew long-haul jets for Jet', stake_quote: 'forced to put up my house in Mumbai for sale', cost_quote: 'even then her sister was helping with her loan instalments' },
];

c.audience = { known_terms: ['crore', 'lakh', 'Supreme Court', 'IndiGo', 'SpiceJet', 'Boeing', 'Reuters', 'Bloomberg', 'State Bank', 'Mumbai', 'Business Standard', 'PTI', 'Tata'], note: 'never glossed (K7)' };

c.not_cast = ['Jet Airways', 'Jet', 'Business Standard', 'News Minute', 'Reuters', 'Bloomberg', 'PTI', 'Boeing', 'Airways', 'Etihad Airways', 'Etihad', 'Tata Group', 'Tata', 'Air Sahara', 'Air Deccan', 'Kingfisher', 'Citigroup', 'Heathrow', 'Supreme Court', 'IndiGo', 'SpiceJet', 'Indian Airlines', 'Enforcement Directorate', 'Canara Bank', 'State Bank', 'Jalan-Kalrock', 'Abu Dhabi', 'London', 'Delhi', 'Mumbai', 'Odisha', 'India', 'Indian', 'Indians', 'JetLite', 'Diwali', 'Hook', 'Maharaja Infallibility Syndrome', 'Anita', 'But', 'Matching', 'Take', 'Picture', 'Think', 'Say', 'Same', 'Both', 'Leave', 'Over', 'Cutting', 'Still', 'Liquidation', 'Others', 'Pay', 'Leases', 'Lenders', 'Employees', 'Whether', 'Either', 'Their', 'Were', 'Do', 'Oil', 'Two', 'One', 'Staff', 'Jet', 'Goyal', 'We', 'Sahara', 'Until March', 'Anyone', 'Jalan', 'Kalrock', 'First'];

c.one_off_names = [
  { name: 'Naresh Goyal', why: "the protagonist's full name, said once when he arrives; every later mention is just Goyal" },
  { name: 'Gopinath', why: 'the founder of the airline that sold the one-rupee seat: the arrival of the rival that sets the price' },
  { name: 'Nidhi Chaphekar', why: 'a cabin manager who says what the staff sold to pay the bills: a second witness beside the pilot' },
  { name: 'Steve Forte', why: 'the former chief executive who gives the case against the founder, in his own words' },
  { name: 'Anita Goyal', why: "the founder's wife, who stepped down with him and died in 2024" },
];

c.concepts = [
  { term: 'food truck', define_quote: 'Picture a food truck parking across from that restaurant and charging half' },
  { term: 'cost gap', define_quote: "That's the cost gap" },
];

c.counted_sets = [
  { claim_quote: 'ask two things', kind: 'forward', items: ['which of its costs fell when its prices did', "who pays when they don't"] },
];

c.viewer_stakes = [
  { beat: 'B0', kind: 'mirror', quote: 'If you flew in India before that' },
  { beat: 'B7', kind: 'you-do-this-too', quote: 'and you\'d probably take it too' },
  { beat: 'B11', kind: 'you-do-this-too', quote: "Say you're owed pay by your employer" },
  { beat: 'B13', kind: 'learning', quote: "So next time a company tells you it's matching a cheaper rival" },
];

c.persona = {
  stance: 'earnest about facts and people, aloof about verdicts and heroes',
  earnest: [
    { beat: 'B0', quote: 'I went through court orders, company results and years of reporting' },
    { beat: 'B4', quote: 'This is where my picture of the restaurant stops working' },
    { beat: 'B10', quote: "I didn't find his own answer in what I read" },
    { beat: 'B12', quote: 'Think of Geetanjalee Parelkar, who put her house up for sale' },
  ],
  aloof: [
    { beat: 'B3', quote: 'As I read it, Jet had bought a food truck' },
    { beat: 'B7', quote: 'The case for him is real' },
    { beat: 'B8', quote: 'The banks can say that bought nothing' },
    { beat: 'B13', quote: 'My reading' },
  ],
  sides: [
    { subject: "the founder's refusals", beat: 'B7', for_quote: "The case for him is real: Jet was his life's work", against_quote: 'The case against: Steve Forte' },
    { subject: 'the lenders', beat: 'B8', for_quote: 'The banks can say that bought nothing', against_quote: 'Their critics can say the lenders had promised fresh money three weeks earlier' },
  ],
};

c.figures = [
  { id: 'F1', kind: 'governing', beat: 'B1', source: 'a sit-down restaurant with a food truck across the road', target: 'a full-service airline against low-cost carriers', quote: 'Think of a sit-down restaurant, with waiters, a full menu and a proper kitchen', maps: 'fixed costs of service against a rival who charges far less', touches: [{ beat: 'B2', quote: 'The restaurant matches the price, and still has to pay its waiters' }, { beat: 'B3', quote: "moved it into the restaurant's kitchen" }, { beat: 'B5', quote: 'like a lucky season for a restaurant that still has all its waiters' }, { beat: 'B10', quote: 'like a restaurant that loses money on every table' }], breaks: { beat: 'B4', quote: 'This is where my picture of the restaurant stops working' } },
  { id: 'F2', kind: 'gloss', term: 'slot', beat: 'B5', source: 'a permission to land at a fixed time', quote: 'A Heathrow slot is permission to land at a fixed time on one of the busiest runways in the world' },
  { id: 'F3', kind: 'parable', beat: 'B5', source: 'a family that sells its gold for a month of electricity', quote: 'Think of a family that sells its gold to pay the electricity bill', end_quote: 'and the gold is gone' },
  { id: 'F4', kind: 'gloss', term: 'haircut', beat: 'B11', source: 'a write-off', quote: 'a haircut is what a lender writes off and never sees again' },
  { id: 'F6', kind: 'gloss', term: 'liquidation', beat: 'B12', source: 'a clearance sale', quote: 'selling the assets and sharing the money out' },
  { id: 'F7', kind: 'parable', beat: 'B11', source: 'an employer who owes you pay', quote: "Say you're owed pay by your employer", end_quote: 'where you are in the line' },
];

c.jargon = [
  { term: 'haircut', gloss_quote: 'a haircut is what a lender writes off and never sees again' },
  { term: 'slot', gloss_quote: 'A Heathrow slot is permission to land at a fixed time on one of the busiest runways in the world' },
  { term: 'liquidation', gloss_quote: 'selling the assets and sharing the money out' },
];

// ---------- pulls and the old loop ledger ----------
c.pulls = [
  { id: 'P1', type: 'motif', beat: 'B0', signal_quote: 'your boarding pass carried its name', touches: [{ beat: 'B8', quote: 'on the night of 17 April the last plane landed' }, { beat: 'B12', quote: 'The last Jet Airways flight was more than seven years ago' }], resolve: { beat: 'B13', quote: 'Somewhere there may still be a boarding pass that says Jet Airways, kept from one of the last planes that landed' } },
  { id: 'P2', type: 'jeopardy', beat: 'B0', signal_quote: "a pilot who'd later put her house up for sale", touches: [{ beat: 'B9', quote: 'put up my house in Mumbai for sale' }, { beat: 'B12', quote: 'Think of Geetanjalee Parelkar' }], resolve: { beat: 'B13', quote: 'like the pilot Geetanjalee Parelkar, waited as long as the banks did, or longer' } },
  { id: 'P3', type: 'prediction', beat: 'B0', signal_quote: 'why are its workers still waiting for their dues', touches: [{ beat: 'B9', quote: 'the pay cuts and delays had already begun' }, { beat: 'B11', quote: 'the people who were owed pay waited in the same line' }], resolve: { beat: 'B12', quote: "The tribunal said the law counts what is owed to a worker, not whether a fund exists" } },
  { id: 'P4', type: 'pattern', beat: 'B2', signal_quote: 'Matching their fares was the obvious move, and Jet made it', touches: [{ beat: 'B4', quote: 'Cutting staff is the textbook fix when costs are too high' }, { beat: 'B6', quote: 'Oil\'s the obvious answer' }, { beat: 'B8', quote: 'the sensible thing was to keep it flying' }], resolve: { beat: 'B13', quote: 'Jet Airways matched the fares and kept the costs' } },
  { id: 'P5', type: 'clock', beat: 'B7', signal_quote: 'just over three weeks of flying left', touches: [{ beat: 'B8', quote: "Jet\'s fleet fell from 123 aircraft in December to five by the middle of April" }, { beat: 'B8', quote: 'But on 16 April the State Bank' }], resolve: { beat: 'B8', quote: 'the last plane landed' } },
];

c.loops = [
  { id: 'L0', kind: 'spine', question: 'How does an airline die in the middle of a boom?', opened_in: 'B0', open_quote: 'So how does an airline die in the middle of a boom', closed_in: 'B13', close_quote: "My reading: you can't charge budget prices and carry luxury costs" },
  { id: 'L1', kind: 'beat', question: 'What did the premium rest on?', opened_in: 'B0', open_quote: 'So how does an airline die in the middle of a boom', closed_in: 'B1', close_quote: 'A restaurant like that lives on one thing: people willing to pay extra' },
  { id: 'L3', kind: 'beat', question: "What was Jet's premium worth?", opened_in: 'B1', open_quote: "so what was Jet's premium worth", closed_in: 'B2', close_quote: "But the fare came down and the cost didn't" },
  { id: 'L4', kind: 'beat', question: 'Would a budget airline under Jet\'s roof be run like one?', opened_in: 'B2', open_quote: 'but would it ever be run like one', closed_in: 'B3', close_quote: 'the less JetLite resembled a food truck' },
  { id: 'L5', kind: 'beat', question: 'Who would let Jet cut its staff?', opened_in: 'B3', open_quote: 'but the letters were going out ahead of Diwali', closed_in: 'B4', close_quote: 'You can all come back to work from tomorrow' },
  { id: 'L6', kind: 'beat', question: 'What would Goyal sell?', opened_in: 'B4', open_quote: 'Goyal still had things to sell', closed_in: 'B5', close_quote: 'So Goyal sold what he could and kept the steering wheel' },
  { id: 'L7', kind: 'beat', question: 'Did cheap oil fix it?', opened_in: 'B5', open_quote: 'but that was cheap oil, like a lucky season', closed_in: 'B6', close_quote: 'IndiGo lost 652 crore rupees' },
  { id: 'L8', kind: 'beat', question: 'What did Tata want?', opened_in: 'B6', open_quote: 'and Goyal had never given that up', closed_in: 'B7', close_quote: 'But Goyal said no to Tata' },
  { id: 'L9', kind: 'beat', question: 'What happened once the lenders took over?', opened_in: 'B7', open_quote: 'just over three weeks of flying left', closed_in: 'B8', close_quote: 'the last plane landed' },
  { id: 'L10', kind: 'beat', question: 'Whose jobs were at stake?', opened_in: 'B8', open_quote: 'And who was left to carry the loss', closed_in: 'B9', close_quote: 'put up my house in Mumbai for sale' },
  { id: 'L11', kind: 'beat', question: 'Where did the money go?', opened_in: 'B9', open_quote: 'So where did the money go', closed_in: 'B10', close_quote: 'I think mostly losses' },
  { id: 'L12', kind: 'beat', question: 'What happened to the company after the last flight?', opened_in: 'B10', open_quote: 'but the company wasn\'t', closed_in: 'B11', close_quote: 'So the thing nobody puts on a list of suspects is time' },
  { id: 'L13', kind: 'beat', question: 'Who would be paid first?', opened_in: 'B11', open_quote: 'but who would be paid first', closed_in: 'B12', close_quote: 'must be paid in full' },
  { id: 'L14', kind: 'beat', question: 'And the waiting?', opened_in: 'B12', open_quote: "and the waiting isn't over", closed_in: 'B13', close_quote: 'waited as long as the banks did, or longer' },
];

// ---------- the beats (the older four-step contract, kept; the order inside each beat is the loop's: see conflict.loops) ----------
const B = (id, o) => Object.assign({ id }, o);
c.beats = [
  B('B0', { title: 'Hook', arc: ['hook'], compel: 'why are its workers still waiting for their dues?', compel_quote: 'why are its workers still waiting for their dues', compel_kind: 'question', link_to_next: 'THEREFORE', link_why: 'to see how it died in a boom we start with what Jet sold and who paid for it', next_opens_with: 'In 1993 Naresh Goyal' }),
  B('B1', { title: 'The premium', arc: ['origin', 'rise'], understand: 'Jet sold a premium flight, and a premium costs money on every seat.', care: 'a founder who kept his party the night his first plane was held', care_type: 'person', care_quote: 'In 1993 Naresh Goyal', change: 'a promise of service -> a premium that only works while people pay it', compel: "so what was Jet's premium worth?", compel_quote: "so what was Jet's premium worth", compel_kind: 'stake', link_to_next: 'BUT', link_why: 'the premium looked safe; a rival then offered the same seat for one rupee', plant_quote: 'A restaurant like that lives on one thing: people willing to pay extra', break_quote: 'But in 2003 a man called Gopinath started an airline called Air Deccan', next_opens_with: 'Take one seat you might have booked' }),
  B('B2', { title: 'One seat', arc: ['turn'], understand: 'Matching budget fares did not help because the cost of a seat stayed higher.', care: 'one seat on a flight you could take', care_type: 'viewer', care_quote: 'Take one seat you might have booked on a flight from Delhi to Mumbai', change: 'cut fares and survive -> cut fares and lose money on every seat', compel: 'but would it ever be run like one?', compel_quote: 'but would it ever be run like one', compel_kind: 'question', link_to_next: 'THEREFORE', link_why: 'cutting fares was not enough, so Goyal tried to own a cheap airline as well', next_opens_with: 'Air Sahara was a whole airline' }),
  B('B3', { title: 'Be both', arc: ['peak'], understand: 'Buying a cheap airline put a food truck inside the restaurant.', care: 'a bargain that came with a warning', care_type: 'scale', care_quote: 'It made sense on paper, and Goyal said so himself', change: 'a bargain -> a second cost base', compel: 'but the letters were going out ahead of Diwali', compel_quote: 'but the letters were going out ahead of Diwali', compel_kind: 'stake', link_to_next: 'THEREFORE', link_why: 'losses were mounting, so the board turned to the one lever left, the staff', next_opens_with: 'The first letters went to hundreds of people' }),
  B('B4', { title: 'Two days', arc: ['response'], understand: "An airline can't sack its planes, so a layoff did not lower its costs.", care: 'cabin crew sacked and taken back in two days', care_type: 'person', care_quote: 'The first letters went to hundreds of people, mostly cabin crew', change: 'cut staff and save -> cut staff and reverse it', compel: 'Goyal still had things to sell', compel_quote: 'Goyal still had things to sell', compel_kind: 'stake', link_to_next: 'THEREFORE', link_why: 'with costs fixed and cash running out, the only thing left was to sell assets', next_opens_with: 'A Heathrow slot is permission to land' }),
  B('B5', { title: 'Family gold', arc: ['response'], understand: "Etihad's cash bought time and not a lower cost per seat.", care: 'a family that sells its gold', care_type: 'contrast', care_quote: 'A Heathrow slot is permission to land at a fixed time', change: 'a rescue -> a sale of assets that left the bill the same', compel: 'but that was cheap oil, like a lucky season for a restaurant that still has all its waiters', compel_quote: 'but that was cheap oil, like a lucky season for a restaurant that still has all its waiters', compel_kind: 'reversal', link_to_next: 'BUT', link_why: 'a record profit looked like the cure; it was cheap oil, not cheaper seats', plant_quote: 'Then oil prices crashed', break_quote: 'but that was cheap oil, like a lucky season for a restaurant that still has all its waiters', next_opens_with: 'Oil prices climbed again in 2018' }),
  B('B6', { title: 'Same storm', arc: ['turn'], understand: 'The same oil shock hit both airlines; the one with the cushion survived.', care: 'two airlines in one storm', care_type: 'contrast', care_quote: 'Oil prices climbed again in 2018', change: 'oil as the cause -> oil as the test of the cushion', compel: 'and Goyal had never given that up', compel_quote: 'and Goyal had never given that up', compel_kind: 'promise', link_to_next: 'THEREFORE', link_why: 'with losses mounting, rescuers came with money and a condition', next_opens_with: 'By then Goyal had sold three pairs of Heathrow slots' }),
  B('B7', { title: 'The steering wheel', arc: ['response', 'blame'], understand: 'Goyal would sell nearly anything except control, and two rescues needed it.', care: 'a founder who would take any money but the kind that cost him control', care_type: 'person', care_quote: 'By then Goyal had sold three pairs of Heathrow slots', change: 'a founder who refuses help -> a founder who sells everything but the controls', compel: 'and just over three weeks of flying left for the fleet', compel_quote: 'and just over three weeks of flying left for the fleet', compel_kind: 'stake', link_to_next: 'THEREFORE', link_why: 'with no rescue signed and the lenders in charge, a deadline starts', next_opens_with: 'Jet\'s fleet fell from 123 aircraft in December to five by the middle of April' }),
  B('B8', { title: 'Five weeks', arc: ['fall'], understand: 'The lenders refused 400 crore, which would have bought about five weeks.', care: 'a plane that stopped and thousands of jobs', care_type: 'scale', care_quote: 'Jet\'s fleet fell from 123 aircraft in December to five by the middle of April', change: 'the banks as villains -> the banks facing arithmetic', compel: 'more than 20,000 jobs were suddenly at stake', compel_quote: 'more than 20,000 jobs were suddenly at stake', compel_kind: 'feeling', link_to_next: 'THEREFORE', link_why: 'once the planes stopped, the question was who was left with the cost', next_opens_with: 'One of the people left to carry the loss was Geetanjalee Parelkar' }),
  B('B9', { title: 'The people who waited', arc: ['people'], understand: 'When other costs cannot be cut, pay is the cost that gives, and the staff paid.', care: 'a pilot who put her house up for sale', care_type: 'person', care_quote: 'One of the people left to carry the loss was Geetanjalee Parelkar', change: '20,000 jobs as a number -> one pilot who sold her house', compel: 'So where did the money go?', compel_quote: 'So where did the money go', compel_kind: 'question', link_to_next: 'THEREFORE', link_why: 'the staff were owed pay, so the obvious question was where the money went', next_opens_with: 'That audit was ordered in December 2018' }),
  B('B10', { title: 'The missing money', arc: ['blame'], understand: 'The fraud case is an allegation and small beside the losses.', care: 'the question everyone asks', care_type: 'viewer', care_quote: 'When a company this big goes down', change: 'a fraud story -> an allegation beside five times as many losses', compel: "The airline was gone, but the company wasn't", compel_quote: "but the company wasn't", compel_kind: 'stake', link_to_next: 'BUT', link_why: 'the airline was finished, but the company stayed alive in court', plant_quote: 'It went out flight by flight, like a restaurant that loses money on every table because the cost of each seat stayed high', break_quote: "The airline was gone, but the company wasn't", next_opens_with: "Say you're owed pay by your employer" }),
  B('B11', { title: 'Alive on paper', arc: ['fall'], understand: 'The company stayed alive for five years on a plan that never flew, and time was the cost.', care: 'you, owed pay by your employer', care_type: 'viewer', care_quote: "Say you're owed pay by your employer", change: 'a buyer will fly it -> a plan that never did', compel: 'but who would be paid first?', compel_quote: 'but who would be paid first', compel_kind: 'question', link_to_next: 'THEREFORE', link_why: 'once liquidation was ordered, who is paid first became the question', next_opens_with: 'Liquidation began on 26 November 2024' }),
  B('B12', { title: 'Who gets paid first', arc: ['people', 'fall'], understand: "A June 2026 ruling puts workers' provident fund and gratuity outside the banks' pool.", care: 'workers who waited years', care_type: 'contrast', care_quote: 'The banks were owed the most, so if you asked a banker, the obvious answer was that the banks come first', change: 'the banks first -> workers\' retirement dues outside the pool', compel: "the waiting isn't over", compel_quote: "and the waiting isn't over", compel_kind: 'resolution', link_to_next: 'THEREFORE', link_why: 'seven years on, the opening question can be answered', next_opens_with: 'Jet Airways matched the fares and kept the costs' }),
  B('B13', { title: 'Close', arc: ['verdict', 'lesson'], understand: "You can't charge budget prices and carry luxury costs.", care: 'the opening question and the boarding pass', care_type: 'viewer', care_quote: 'Jet Airways matched the fares and kept the costs', change: 'a paradox -> a proverb and two questions', closes_spine: true }),
];

c.promises = [
  { id: 'PR1', kind: 'title', made: { beat: 'TITLE', quote: 'The Fall of Jet Airways' }, paid: { beat: 'B13', quote: "My reading: you can't charge budget prices and carry luxury costs" }, size: 'equal' },
  { id: 'PR2', kind: 'question', made: { beat: 'B0', quote: 'So how does an airline die in the middle of a boom' }, paid: { beat: 'B13', quote: 'Jet Airways matched the fares and kept the costs, and that\'s how an airline dies in the middle of a boom' }, size: 'equal' },
  { id: 'PR3', kind: 'tease', made: { beat: 'B0', quote: 'why are its workers still waiting for their dues' }, paid: { beat: 'B12', quote: 'The tribunal said the law counts what is owed to a worker, not whether a fund exists' }, size: 'equal' },
  { id: 'PR4', kind: 'tease', made: { beat: 'B0', quote: "a pilot who'd later put her house up for sale" }, paid: { beat: 'B9', quote: 'I have been forced to put up my house in Mumbai for sale' }, size: 'equal' },
];
c.rhetorical = [
  { beat: 'B1', quote: 'Who wouldn\'t back that man?' },
  { beat: 'B8', quote: 'Were the banks wrong to say no?' },
  { beat: 'B10', quote: 'So what was the hole?' },
];

c.rewards = [
  { id: 'W0', beat: 'B0', kind: 'surprise', quote: 'IndiGo took the same hit that year and kept flying', prior_quote: "And no, it wasn't just oil" },
  { id: 'W1a', beat: 'B1', kind: 'feeling', quote: 'walked in beaming' },
  { id: 'W1', beat: 'B1', kind: 'insight', quote: 'A restaurant like that lives on one thing: people willing to pay extra' },
  { id: 'W2a', beat: 'B2', kind: 'answer', quote: "But the fare came down and the cost didn't" },
  { id: 'W2', beat: 'B2', kind: 'insight', quote: "Indians won't pay even one rupee extra per kilometre for hot meals and cold towels" },
  { id: 'W3a', beat: 'B3', kind: 'surprise', quote: "Sahara's fleet was poorly maintained", prior_quote: 'It made sense on paper' },
  { id: 'W3', beat: 'B3', kind: 'insight', quote: "Jet had bought a food truck and moved it into the restaurant's kitchen" },
  { id: 'W4a', beat: 'B4', kind: 'feeling', quote: 'I apologise for all the agony you had to go through for two days' },
  { id: 'W4', beat: 'B4', kind: 'surprise', quote: 'IndiGo, a young airline built to be cheap, made a profit of 82 crore', prior_quote: 'Cutting staff is the textbook fix when costs are too high' },
  { id: 'W5a', beat: 'B5', kind: 'answer', quote: 'Goyal gave up the slots and the loyalty programme instead' },
  { id: 'W5', beat: 'B5', kind: 'insight', quote: "Etihad's money fixed Jet's bank balance, not its cost per seat" },
  { id: 'W6a', beat: 'B6', kind: 'answer', quote: 'IndiGo lost 652 crore rupees, its first loss since it listed' },
  { id: 'W6', beat: 'B6', kind: 'insight', quote: 'One had a cushion and one had a bill' },
  { id: 'W7a', beat: 'B7', kind: 'feeling', quote: 'That meeting went horribly wrong' },
  { id: 'W7', beat: 'B7', kind: 'insight', quote: "He wouldn't sell the controls" },
  { id: 'W8a', beat: 'B8', kind: 'feeling', quote: 'We will not be able to pay for fuel' },
  { id: 'W8', beat: 'B8', kind: 'answer', quote: 'so the emergency money would have bought about five weeks' },
  { id: 'W9a', beat: 'B9', kind: 'feeling', quote: 'I have been forced to put up my house in Mumbai for sale and move to Odisha with my children' },
  { id: 'W9', beat: 'B9', kind: 'insight', quote: "Leases, fuel and airport fees don't negotiate" },
  { id: 'W10a', beat: 'B10', kind: 'answer', quote: 'The case that exists is about 538 crore rupees' },
  { id: 'W10', beat: 'B10', kind: 'insight', quote: 'more than five times the sum alleged' },
  { id: 'W11a', beat: 'B11', kind: 'surprise', quote: "That's a haircut of 95 percent", prior_quote: 'In 2021 it made sense to hope' },
  { id: 'W11', beat: 'B11', kind: 'insight', quote: 'So the thing nobody puts on a list of suspects is time' },
  { id: 'W12a', beat: 'B12', kind: 'answer', quote: 'must be paid in full, outside the pool the banks are paid from' },
  { id: 'W12', beat: 'B12', kind: 'insight', quote: 'The tribunal said the law counts what is owed to a worker, not whether a fund exists' },
  { id: 'W13', beat: 'B13', kind: 'insight', quote: "My reading: you can't charge budget prices and carry luxury costs" },
];

// ---------- story shape (S3b), colour, the close ----------
c.story = {
  shape: 'domino',
  override_reason: 'The first true signal row is the suspect list, which the older rule reads as a mystery with a verdict on each suspect. The loop method (references/conflict-loops.md) uses suspects as lazy guesses to kill in the hook or collisions to test inside a loop, not as verdicts at the end, so the spine is the decision chain: each decision made the next one necessary.',
  chosen_because: 'The decision chain is the spine: a second airline, a layoff taken back, assets sold for time, a rescue refused; each made the next one necessary, and each hands the next loop its constraint.',
  alternatives: [
    { shape: 'mystery', why_not: 'a line-up of suspects each given a verdict is what v1 did, and it ended in "partly" five times with no single core' },
    { shape: 'rise-fall', why_not: 'a plain chronology is what the rival videos already do, and it puts the mechanism before the viewer feels the need for it' },
  ],
  signals: {
    suspect_list: { is: true, evidence: 'the rival videos blame IndiGo, fuel, Goyal\'s control, Etihad, the lenders and fraud; one is titled "Who Killed Jet Airways?"' },
    single_driver: { is: false, evidence: 'Goyal made some decisive calls (Air Sahara, two refusals) but fares, fuel and the lenders were not his' },
    external_force: { is: true, evidence: 'low-cost carriers: a seat on IndiGo cost about two rupees a kilometre without fuel and a seat on Jet about three' },
    decision_chain: { is: true, evidence: 'Air Sahara, the layoff taken back, the assets sold to Etihad, then two refusals of control; each narrowed the next option' },
  },
  insight: { claim: 'control', status: 'partly', rival_count: 2, rival_total: 7, source: 'rival-gap.md', note: 'the pattern "sold everything but the controls" is my reading from four sourced events; the cost gap itself is said by 1 of 7 rival videos (the reference winner); the 2008 layoff by 3 of 7; the insolvency chapters by 0 or 1' },
  main_arcs: [
    { arc: 'rise', beats: ['B1', 'B2', 'B3'], stages: {
      start: { beat: 'B1', quote: 'started an airline of his own' },
      struggle: { beat: 'B1', quote: 'Goyal had never run an airline' },
      break: { beat: 'B1', quote: 'What he had was a promise: the best flight in India, at a price to match' },
      climb: [{ beat: 'B1', quote: "Jet's version was a meal, a lounge and a bigger crew" }, { beat: 'B3', quote: 'Air Sahara was a whole airline' }],
      height: { beat: 'B3', quote: 'together the two held about a third of Indian flying' } } },
    { arc: 'turn', beats: ['B2', 'B3', 'B4', 'B5', 'B6'], stages: {
      before: { beat: 'B2', quote: 'Take one seat you might have booked on a flight from Delhi to Mumbai' },
      arrival: { beat: 'B2', quote: 'Air Deccan, SpiceJet and then IndiGo sold seats like it for far less' },
      effect: { beat: 'B4', quote: 'Jet lost 1,032 crore rupees' },
      response: { beat: 'B5', quote: 'So Goyal sold what he could and kept the steering wheel' } },
      contrast: { before_quote: "that's roughly 1,200 rupees more for the same seat", after_quote: 'Jet lost 1,032 crore rupees' } },
    { arc: 'response', beats: ['B4', 'B5', 'B7'], stages: {
      option: { beat: 'B4', quote: 'Cutting staff is the textbook fix when costs are too high' },
      choice: { beat: 'B4', quote: 'the board had voted for it' },
      cost: { beat: 'B4', quote: 'I apologise for all the agony you had to go through for two days' },
      outcome: { beat: 'B5', quote: 'So Goyal sold what he could and kept the steering wheel' } } },
    { arc: 'fall', beats: ['B8', 'B9', 'B10', 'B11', 'B12'], stages: {
      crack: { beat: 'B8', quote: 'Jet\'s fleet fell from 123 aircraft in December to five by the middle of April' },
      spiral: [{ beat: 'B8', quote: 'So Goyal\'s airline stopped flying' }, { beat: 'B11', quote: 'But it never flew' }],
      floor: { beat: 'B12', quote: 'Liquidation began on 26 November 2024' } } },
  ],
};

c.colour = [
  { id: 'C1', beat: 'B1', kind: 'scene', status: 'REPORTED', quote: 'according to a former colleague quoted in Business Standard, the plane landed at a defence airfield and the air force held it', source: 'Business Standard profile, 2019 (a former colleague)', fact: 'C-01' },
  { id: 'C2', beat: 'B3', kind: 'quote', status: 'V', quote: 'We got a 40% discount', source: 'Business Standard 2007, Goyal on the record', fact: 'Air Sahara row' },
  { id: 'C3', beat: 'B4', kind: 'quote', status: 'V', quote: 'I apologise for all the agony you had to go through for two days', source: 'BS/PTI 2008-12-10, Goyal at a midnight press conference', fact: '2008 layoff row' },
  { id: 'C4', beat: 'B5', kind: 'quote', status: 'V', quote: '"Substantial ownership and effective control" would stay with Indian owners', source: 'FlightGlobal 2013-04-24', fact: '2013 Etihad row' },
  { id: 'C5', beat: 'B6', kind: 'detail', status: 'V', quote: 'free meals on economy flights stopped', source: 'News Minute 2019-03-28', fact: 'pay cuts row' },
  { id: 'C6', beat: 'B7', kind: 'scene', status: 'REPORTED', quote: 'attendees told Reuters that Goyal banged his fist on the table', source: 'Reuters via Business Standard, 2019 (attendees, unnamed)', fact: 'C-04' },
  { id: 'C7', beat: 'B8', kind: 'quote', status: 'V', quote: 'We will not be able to pay for fuel', source: 'Jet Airways statement, 17 April 2019 (Airline Ratings)', fact: 'grounding row' },
  { id: 'C8', beat: 'B9', kind: 'first_hand', status: 'V', quote: 'I have been forced to put up my house in Mumbai for sale and move to Odisha with my children', source: 'Business Standard 2020-04-17, Parelkar on the record', fact: 'Parelkar row' },
  { id: 'C9', beat: 'B11', kind: 'quote', status: 'V', quote: 'peculiar and alarming', source: 'LiveLaw 2024-11-07 (the Supreme Court order)', fact: 'SC order row' },
];

c.close = {
  thesis_quote: "My reading: you can't charge budget prices and carry luxury costs",
  stated_before: { beat: 'B2', quote: "You can't charge budget prices and carry luxury costs" },
  use_quote: 'ask two things: which of its costs fell when its prices did, and who pays when they don\'t',
  return_quote: 'Somewhere there may still be a boarding pass that says Jet Airways, kept from one of the last planes that landed',
  recall: [
    { ask: 'Why could matching the fares not save Jet?', said_in: 'B2', answer_quote: "the fare came down and the cost didn't", restated_in: 'B13', restated_quote: "The fare came down and the cost didn't" },
    { ask: 'Was it just oil?', said_in: 'B6', answer_quote: 'One had a cushion and one had a bill', restated_in: 'B13', restated_quote: 'one airline had a cushion while the other had a bill' },
    { ask: 'Was it fraud?', said_in: 'B10', answer_quote: 'But no court has found that', restated_in: 'B13', restated_quote: 'The fraud case is an allegation' },
    { ask: 'Who waited longest?', said_in: 'B11', answer_quote: 'the people who were owed pay waited in the same line', restated_in: 'B13', restated_quote: 'the people who were owed pay, like the pilot Geetanjalee Parelkar, waited as long as the banks did' },
  ],
};

// ---------- round 10: conflict loops (references/conflict-loops.md) ----------
c.conflict = {
  core: {
    intent: 'Jet was built for people who would pay extra to fly well; when India began paying for itself, Jet cut its fares and kept its costs, so every flight started behind, and each way out (a second airline, a layoff, a Gulf partner, a founder\'s refusal) added cost, was taken back, sold an asset or was refused.',
    proverb: "You can't charge budget prices and carry luxury costs.",
    proverb_quote: "you can't charge budget prices and carry luxury costs",
    archetype: 'A',
    said_before: { beat: 'B2', quote: "You can't charge budget prices and carry luxury costs" },
  },
  macro: {
    status_quo: { beat: 'B1', quote: 'A restaurant like that lives on one thing: people willing to pay extra' },
    disruption: { beat: 'B2', quote: 'Air Deccan, SpiceJet and then IndiGo sold seats like it for far less' },
    gears: { beat: 'B6', quote: 'Same storm, two airlines' },
    upgraded: { beat: 'B13', quote: "My reading: you can't charge budget prices and carry luxury costs" },
  },
  hook: {
    subject: 'Jet Airways',
    anchor_quote: 'On 17 April 2019 the last Jet Airways plane landed',
    desire_quote: 'it sold Indians impeccable service',
    expected_quote: 'by 2012 more than a quarter of domestic passengers chose it',
    rug_quote: 'But it was grounded in the middle of a boom',
    lazy_quote: "And no, it wasn't just oil",
    proof_quote: 'IndiGo took the same hit that year and kept flying',
    credibility_quote: "More than 20,000 jobs were suddenly at stake, among them Geetanjalee Parelkar's, a pilot who'd later put her house up for sale",
    handoff_quote: 'So how does an airline die in the middle of a boom, and why are its workers still waiting for their dues',
  },
  not_loops: [],
  physical_extra: ['airline', 'airlines', 'reservation system', 'fleet', 'letters', 'books', 'audit', 'auditors', 'court', 'cockpit', 'payroll', 'slots', 'plan'],
  loops: [
    { id: 'K1', beat: 'B1', baseline_quote: "In 1993 Naresh Goyal, who'd spent a career selling other airlines' seats, started an airline of his own: four leased Boeing 737s against the government\'s Indian Airlines", commit_quote: 'Who wouldn\'t back that man', collision_quote: 'But on the first flight, according to a former colleague quoted in Business Standard, the plane landed at a defence airfield and the air force held it', action_quote: 'Goyal kept his staff party that night anyway, and walked in beaming', backfire_quote: "Yet a party doesn't pay for a plane, and Goyal had never run an airline", payoff_quote: 'A restaurant like that lives on one thing: people willing to pay extra', handoff_quote: "By 2005 it had promised a few seats on every flight for one rupee, so what was Jet's premium worth",
      anchors: [{ kind: 'object', quote: 'four leased Boeing 737s' }, { kind: 'unit', quote: 'bought again on each of its 600 daily flights' }, { kind: 'schema', quote: 'Think of a sit-down restaurant, with waiters, a full menu and a proper kitchen' }],
      serves: 'builds', serves_why: 'sets out the premium cost base that the core says cannot sell budget fares',
      hinge: { kind: 'constraint', s1_quote: 'But in 2003 a man called Gopinath started an airline called Air Deccan', s2_quote: "By 2005 it had promised a few seats on every flight for one rupee, so what was Jet's premium worth" } },
    { id: 'K2', beat: 'B2', baseline_quote: 'Take one seat you might have booked on a flight from Delhi to Mumbai', commit_quote: 'Matching their fares was the obvious move, and Jet made it', collision_quote: 'But look at the bill', action_quote: 'So Goyal cut Jet\'s fares and kept its meals, its lounges and its crew', backfire_quote: "But the fare came down and the cost didn't, and in most of the years to 2019 Jet lost money", payoff_quote: "You can't charge budget prices and carry luxury costs", handoff_quote: "He renamed it JetLite, a budget airline under Jet's own roof, but would it ever be run like one",
      anchors: [{ kind: 'object', quote: 'Take one seat you might have booked on a flight from Delhi to Mumbai' }, { kind: 'unit', quote: "that's roughly 1,200 rupees more for the same seat" }, { kind: 'schema', quote: 'Picture a food truck parking across from that restaurant and charging half' }],
      serves: 'proves', serves_why: 'puts a number on the cost gap per seat that the core rests on',
      hinge: { kind: 'decision', s1_quote: 'In April 2007 he bought a second airline, Air Sahara, for 1,450 crore rupees, less than the price first agreed', s2_quote: "He renamed it JetLite, a budget airline under Jet's own roof, but would it ever be run like one" } },
    { id: 'K3', beat: 'B3', baseline_quote: 'Air Sahara was a whole airline, and together the two held about a third of Indian flying', commit_quote: 'It made sense on paper, and Goyal said so himself', collision_quote: "But Jet's own executives told Business Standard that Sahara's fleet was poorly maintained and needed another 400 crore rupees to turn around", action_quote: "So Jet merged the two airlines' systems", backfire_quote: 'But the closer the two got, the less JetLite resembled a food truck', payoff_quote: "As I read it, Jet had bought a food truck and moved it into the restaurant's kitchen", handoff_quote: 'The company said that would save about a million dollars a month, but the letters were going out ahead of Diwali',
      anchors: [{ kind: 'object', quote: 'they shared a reservation system and a codeshare agreement' }, { kind: 'unit', quote: 'needed another 400 crore rupees to turn around' }],
      serves: 'complicates', serves_why: 'the second airline added a second cost base instead of lowering the first',
      hinge: { kind: 'decision', s1_quote: "In October 2008, with losses mounting, Jet's board decided to sack about one in every seven of its staff", s2_quote: 'The company said that would save about a million dollars a month, but the letters were going out ahead of Diwali' } },
    { id: 'K4', beat: 'B4', baseline_quote: 'The first letters went to hundreds of people, mostly cabin crew, ahead of the festival', commit_quote: 'Cutting staff is the textbook fix when costs are too high, and the board had voted for it', collision_quote: 'But the sacked crew protested, ministers attacked the airline, and at midnight Goyal held a press conference', action_quote: 'So Jet agreed to take everyone back, and the saving went with them', backfire_quote: "But the bill hadn't gone anywhere", payoff_quote: "An airline can't send a plane home, and the people who fly it still need paying", handoff_quote: 'By 2013 Jet was close to running out of cash, and Goyal still had things to sell',
      anchors: [{ kind: 'object', quote: 'The first letters went to hundreds of people, mostly cabin crew' }, { kind: 'unit', quote: 'Jet lost 1,032 crore rupees' }],
      serves: 'proves', serves_why: 'a layoff could not touch the fixed costs, which is why the gap stayed',
      hinge: { kind: 'decision', s1_quote: 'By 2013 Jet was close to running out of cash, and Goyal still had things to sell', s2_quote: "First he sold Etihad Airways of Abu Dhabi three pairs of landing rights at London's Heathrow airport, and leased them back" } },
    { id: 'K5', beat: 'B5', baseline_quote: 'A Heathrow slot is permission to land at a fixed time on one of the busiest runways in the world', commit_quote: 'It looked like a rescue: about 2,000 crore rupees for a quarter of Jet, and a stake in its frequent-flyer programme', collision_quote: 'But Etihad wanted more say in running the airline, and the deal was held up over it', action_quote: 'So Goyal sold what he could and kept the steering wheel', backfire_quote: 'But none of it touched what a seat cost to fly', payoff_quote: "Etihad's money fixed Jet's bank balance, not its cost per seat", handoff_quote: 'In the year to March 2016 Jet made 1,212 crore rupees, its biggest profit ever, but that was cheap oil, like a lucky season for a restaurant that still has all its waiters',
      anchors: [{ kind: 'object', quote: 'A Heathrow slot is permission to land at a fixed time on one of the busiest runways in the world' }, { kind: 'unit', quote: 'about 2,000 crore rupees for a quarter of Jet' }, { kind: 'schema', quote: 'Think of a family that sells its gold to pay the electricity bill' }],
      serves: 'proves', serves_why: 'the sale of assets bought time and left the cost per seat where it was',
      hinge: { kind: 'constraint', s1_quote: 'Then oil prices crashed', s2_quote: 'In the year to March 2016 Jet made 1,212 crore rupees, its biggest profit ever, but that was cheap oil, like a lucky season for a restaurant that still has all its waiters' } },
    { id: 'K6', beat: 'B6', baseline_quote: 'Oil prices climbed again in 2018, and every airline you could book in India was paying more to put a plane in the air', commit_quote: 'Oil\'s the obvious answer, and it hit IndiGo and Jet alike', collision_quote: 'But in the quarter to September IndiGo lost 652 crore rupees, its first loss since it listed, and its chief said low costs and a strong balance sheet left it well placed', action_quote: 'Staff were asked to take pay cuts, the News Minute reports, and free meals on economy flights stopped', backfire_quote: 'But the savings were small beside the losses, and by December Jet was paying salaries in instalments', payoff_quote: "It's the cost gap again, this time in a downturn: the cheapest airline is the one that can wait a storm out", handoff_quote: 'The condition was full control, which meant Goyal stepping down, and Goyal had never given that up',
      anchors: [{ kind: 'object', quote: 'free meals on economy flights stopped' }, { kind: 'unit', quote: 'IndiGo lost 652 crore rupees, its first loss since it listed' }],
      serves: 'proves', serves_why: 'the same shock hit both airlines and only the cost gap and the cushion separate them',
      hinge: { kind: 'decision', s1_quote: 'In November 2018 the Tata Group offered to buy a stake', s2_quote: 'The condition was full control, which meant Goyal stepping down, and Goyal had never given that up' } },
    { id: 'K7', beat: 'B7', baseline_quote: 'By then Goyal had sold three pairs of Heathrow slots, a stake in the frequent-flyer programme and a quarter of the airline', commit_quote: 'Any sane founder with an airline burning cash would take the next rescue', collision_quote: 'But Goyal said no to Tata', action_quote: "In March, Etihad offered new money, if the founding family's stake were capped at 22 percent", backfire_quote: "But Goyal didn't want a cap, and the deal fell through", payoff_quote: "He wouldn't sell the controls", handoff_quote: 'The lenders took over with a promise of 1,500 crore rupees, and just over three weeks of flying left for the fleet',
      anchors: [{ kind: 'object', quote: 'Goyal banged his fist on the table' }, { kind: 'unit', quote: "Etihad offered new money, if the founding family's stake were capped at 22 percent" }],
      serves: 'builds', serves_why: 'a founder who sold assets but refused to give up control, which is why the last rescues were refused',
      hinge: { kind: 'decision', s1_quote: 'On 25 March 2019 Goyal and his wife, Anita, stepped down from the board', s2_quote: 'The lenders took over with a promise of 1,500 crore rupees, and just over three weeks of flying left for the fleet' } },
    { id: 'K8', beat: 'B8', baseline_quote: 'Jet\'s fleet fell from 123 aircraft in December to five by the middle of April', commit_quote: 'With the banks in charge, the sensible thing was to keep it flying', collision_quote: 'But on 16 April the State Bank, for the lenders, told Jet it couldn\'t consider its request for 400 crore rupees of emergency money', action_quote: 'So Goyal\'s airline stopped flying, and on the night of 17 April the last plane landed', backfire_quote: 'But that left thousands of people with their jobs and their pay in doubt', payoff_quote: 'so the emergency money would have bought about five weeks', handoff_quote: 'And who was left to carry the loss',
      anchors: [{ kind: 'object', quote: 'on the night of 17 April the last plane landed' }, { kind: 'unit', quote: 'Jet had lost more than 1,000 crore rupees in each of its last three reported quarters' }],
      serves: 'proves', serves_why: 'a bridge of that size could not have held while the cost of a seat stayed high',
      hinge: { kind: 'constraint', s1_quote: 'After the lenders said no, more than 20,000 jobs were suddenly at stake', s2_quote: 'One of the people left to carry the loss was Geetanjalee Parelkar, a pilot who flew long-haul jets for Jet' } },
    { id: 'K9', beat: 'B9', baseline_quote: 'One of the people left to carry the loss was Geetanjalee Parelkar, a pilot who flew long-haul jets for Jet', commit_quote: "Anyone would expect a pilot like that to find another cockpit within weeks", collision_quote: "But the pay cuts and delays had already begun, and a year after the last flight about 4,000 people were still on Jet's rolls", action_quote: 'Others sold what they had', backfire_quote: "But the airline's slots were gone fast: IndiGo and SpiceJet took over most of them at the best airports", payoff_quote: 'When Jet couldn\'t cut its other costs, the people on its payroll, people like Parelkar, became the cost that gave', handoff_quote: 'So where did the money go',
      anchors: [{ kind: 'object', quote: 'put up my house in Mumbai for sale' }, { kind: 'unit', quote: "about 4,000 people were still on Jet's rolls" }],
      serves: 'complicates', serves_why: 'when the other costs could not be cut, the staff paid for the gap',
      hinge: { kind: 'decision', s1_quote: "The State Bank had already ordered a forensic audit of Jet's books, after a whistleblower's complaint", s2_quote: 'That audit was ordered in December 2018, months before the last flight' } },
    { id: 'K10', beat: 'B10', baseline_quote: 'That audit was ordered in December 2018, months before the last flight', commit_quote: 'When a company this big goes down, you\'ve probably heard the obvious answer: somebody took the money', collision_quote: 'But no court has found that', action_quote: 'Still, in September 2023 the Enforcement Directorate announced it\'d arrested Goyal, alleging that bank money had gone out through bogus expenses', backfire_quote: 'But in May 2024 a court gave him interim medical bail', payoff_quote: 'In its last three reported quarters Jet lost more than 3,000 crore rupees, more than five times the sum alleged', handoff_quote: "The airline was gone, but the company wasn't",
      anchors: [{ kind: 'object', quote: 'In June 2019 a court took charge of it, and everyone Jet owed was handed a place in a line' }, { kind: 'unit', quote: "Jet owed its banks about 8,500 crore, so that's roughly six paise in every rupee" }, { kind: 'schema', quote: 'like a restaurant that loses money on every table' }],
      serves: 'proves', serves_why: 'the alleged sum is small beside the losses that the cost gap produced',
      hinge: { kind: 'constraint', s1_quote: "The airline was gone, but the company wasn't", s2_quote: 'In June 2019 a court took charge of it, and everyone Jet owed was handed a place in a line' } },
    { id: 'K11', beat: 'B11', baseline_quote: "Say you're owed pay by your employer, and the employer goes bust", commit_quote: 'In 2021 it made sense to hope', collision_quote: 'But read the plan', action_quote: 'The plan promised the airline back in the air by late 2022, and all the while the lenders paid about 22 crore rupees a month just to keep the company alive', backfire_quote: 'But it never flew', payoff_quote: 'So the thing nobody puts on a list of suspects is time', handoff_quote: 'but who would be paid first',
      anchors: [{ kind: 'object', quote: 'a group called Jalan-Kalrock had won the bid' }, { kind: 'unit', quote: 'the lenders paid about 22 crore rupees a month' }, { kind: 'schema', quote: "Say you're owed pay by your employer" }],
      serves: 'complicates', serves_why: 'the five years nobody listed as a suspect are the cost that fell on the people at the back of the line',
      hinge: { kind: 'decision', s1_quote: 'On 7 November 2024 the Supreme Court called the situation "peculiar and alarming" and ordered Jet liquidated', s2_quote: "Jalan-Kalrock's money was forfeited, but who would be paid first" } },
    { id: 'K12', beat: 'B12', baseline_quote: 'Liquidation began on 26 November 2024', commit_quote: 'The banks were owed the most, so if you asked a banker, the obvious answer was that the banks come first', collision_quote: "But in June 2026 the appeals tribunal ruled that workers' provident fund, pension and gratuity must be paid in full", action_quote: 'It also cut 1,656 days of court fights out of the count when working out the two years of dues the law protects', backfire_quote: 'But workers have been waiting since April 2019', payoff_quote: 'The tribunal said the law counts what is owed to a worker, not whether a fund exists', handoff_quote: "The last Jet Airways flight was more than seven years ago, and the waiting isn't over",
      anchors: [{ kind: 'object', quote: 'Think of Geetanjalee Parelkar, who put her house up for sale' }, { kind: 'unit', quote: 'their dues come to more than 275 crore rupees' }],
      serves: 'proves', serves_why: 'the law counts what is owed to a worker, so the people who paid for the gap are finally counted',
      hinge: { kind: 'decision', s1_quote: "That's the ruling, but whether they'll be paid in full is now for the liquidator", s2_quote: "The last Jet Airways flight was more than seven years ago, and the waiting isn't over" } },
  ],
};

delete c.experience;
fs.writeFileSync(path.join(__dirname, 'chain-v2.json'), JSON.stringify(c, null, 2));
console.log('wrote chain-v2.json');
