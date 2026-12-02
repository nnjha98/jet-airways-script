// Builds chain-v8.json for the Jet Airways script (round 16, earn the claim, on top of rounds 15, 14, 13, 11 and 10). Run: node make-chain-v8.cjs
// Every quote is a literal piece of SCRIPT-v8.md; lint.js checks that. To change the chain, edit this file and run it again.
const fs = require('fs');
const path = require('path');
const c = JSON.parse(fs.readFileSync(path.join(__dirname, 'chain-v8.base.json'), 'utf8'));

c.version = 'v8';
c.title = 'The Fall of Jet Airways';
c.round11 = true;
c.round16 = true; // round 16: every claim is earned (a cause, then things you could film), plain words, a loop that meets a rival ends on a high, every vector introduced at a hinge; the hook declares a motive_quote (CL1, CL2, CL4, CL6)
c.round15 = true; // round 15: the hook declares a proxy, a reason and contrast terms; introduce before use, lock the loops, earn then say (CL1, CL2, CL4)
c.round14 = true; // round 14: the hook and every loop declare a vector and an opposing vector (CL1, CL4); a hook may carry a rise loop
c.round13 = true; // the lean profile: the ear and clock checks of rounds 11 and 12 are instruments; CL4 asks for a felt setup; CL7 asks for core.strength
delete c.round12;
delete c.figure_bases;

// ---------- the core driving loop, the hook, the ladder ----------
c.cdl = {
  packaging_question: 'How does an airline die in the middle of an aviation boom?',
  question: 'How does a loved airline, the biggest private one in India, die in the middle of a boom?',
  viewer_prior: 'Oil, the cheap rivals or a founder who stole the money grounded it.',
  question_quote: `So how does a loved airline, India's biggest private one, die in the middle of a boom`,
  first_payoff_quote: `He looked after the flyer Indian Airlines had taken for granted: hot meals, cold towels, a lounge before the gate`,
  withheld: [],
  closed_in: 'B12',
  candidates: [
    { question: 'How does an airline die in the middle of a boom? One paradox, one question, one lazy guess killed, a chain of loops.', scores: { specific: 1, breaks_prior: 1, lands_on_viewer: 1, shape_hintable: 1, unspoiled: 1, deliverable: 1, scalable: 1 }, chosen: true },
    { question: 'How does an airline die in the middle of a boom, and why are its workers still waiting for their dues? (the v2 form: two questions)', scores: { specific: 1, breaks_prior: 1, lands_on_viewer: 1, shape_hintable: 1, unspoiled: 1, deliverable: 1, scalable: 0 } },
    { question: 'What did Naresh Goyal refuse, and what did it cost? A character story.', scores: { specific: 1, breaks_prior: 1, lands_on_viewer: 0, shape_hintable: 0, unspoiled: 1, deliverable: 0, scalable: 1 } },
    { question: 'What happened to the people when the planes stopped? An aftermath story.', scores: { specific: 1, breaks_prior: 1, lands_on_viewer: 1, shape_hintable: 0, unspoiled: 1, deliverable: 1, scalable: 0 } },
  ],
};

c.ladder = [
  { rung: 1, promise: 'Why a cheap seat beat a premium airline', payoff_beat: 'B3', payoff_quote: `You can't charge budget prices and carry luxury costs` },
  { rung: 2, promise: 'What became of the 20,000 people', seed_quote: `More than 20,000 jobs were suddenly at stake`, payoff_beat: 'B9', payoff_quote: `I have been forced to put up my house in Mumbai for sale` },
  { rung: 3, promise: 'Two questions to ask when a company says it is matching a cheaper rival', payoff_beat: 'B12', payoff_quote: `ask two things` },
];
c.bonuses = [{ what: "The June 2026 ruling on workers' retirement dues", beat: 'B11', quote: `an appeals tribunal ruled that workers' retirement dues` }];
c.peak_reveal = { beat: 'B11', quote: `a 95 percent haircut` };

c.hero_numbers = [
  { id: 'N1', beat: 'B2', value: '1,200 rupees', stake_quote: `Fares fell, but costs didn't`, comparator_quote: `IndiGo spent about two rupees to fly one seat one kilometre`, landing_quote: `Jet still paid more than IndiGo to carry you` },
  { id: 'N2', beat: 'B4', value: '1,032 crore', stake_quote: `But Jet's costs hadn't gone anywhere`, comparator_quote: `IndiGo, a young airline built to be cheap, made a profit of 82 crore`, landing_quote: `Think of the restaurant` },
  { id: 'N3', beat: 'B5', value: '1,212 crore', stake_quote: `Then oil prices crashed`, comparator_quote: `Goyal's airline had never made so much`, landing_quote: `Goyal's airline had never made so much` },
  { id: 'N4', beat: 'B8', value: '400 crore', stake_quote: `Keeping it flying was the sensible thing`, comparator_quote: `the emergency money would have bought about five weeks`, landing_quote: `But that left thousands of people with their jobs and their pay in doubt` },
  { id: 'N5', beat: 'B10', value: '3,000 crore', stake_quote: `What was the hole`, comparator_quote: `That's more than five times the sum alleged`, landing_quote: `like a restaurant that loses money on every table` },
  { id: 'N6', beat: 'B11', value: '95 percent', stake_quote: `But read the plan`, comparator_quote: `Lenders would get about five paise on the rupee`, landing_quote: `the part a lender writes off and never sees again` },
];

// ---------- people ----------
c.humans = [
  { id: 'H1', name: 'Naresh Goyal', role: 'protagonist', aliases: ['Naresh', 'Goyal'], tags: [`A man who'd spent his career selling seats for the world's big airlines`, `Goyal and his wife`], want_quote: `he wanted a world-class airline of his own`, detail_quote: `Goyal banged his fist on the table`, stake_quote: `stepped down from the board` },
  { id: 'H3', name: 'Gopinath', role: 'counterpart', aliases: [], tags: [`a retired Army captain named Gopinath`], want_quote: `he wanted the one-rupee seat to go to a retired person in Bangalore`, detail_quote: `a retired person in Bangalore`, stake_quote: `Air Deccan promised a few seats on every flight for one rupee` /* a counterpart who sets the price */ },
  { id: 'H2', name: 'Geetanjalee Parelkar', role: 'witness', aliases: ['Geetanjalee', 'Parelkar'], tags: [`a pilot who flew long-haul jets for Jet`, `the pilot Geetanjalee Parelkar`], want_quote: `she had used up her savings`, detail_quote: `a pilot who flew long-haul jets for Jet`, stake_quote: `forced to put up my house in Mumbai for sale`, cost_quote: `Her sister was even helping with her loan instalments` },
];

c.audience = { known_terms: ['crore', 'lakh', 'Supreme Court', 'IndiGo', 'SpiceJet', 'Boeing', 'Reuters', 'Bloomberg', 'State Bank', 'Mumbai', 'Business Standard', 'PTI', 'Tata', 'Etihad', 'Citigroup', 'Kingfisher'], note: 'never glossed (K7)' };

c.not_cast = ['Jet Airways', 'Jet', 'JetLite', 'Business Standard', 'News Minute', 'The News Minute', 'Reuters', 'Bloomberg', 'PTI', 'Boeing', 'Airways', 'Etihad Airways', 'Etihad', 'Tata Group', 'Tata', 'Air Sahara', 'Air Deccan', 'Sahara', 'Kingfisher', 'Citigroup', 'Heathrow', 'FlightGlobal', 'Supreme Court', 'IndiGo', 'SpiceJet', 'Indian Airlines', 'Enforcement Directorate', 'Canara Bank', 'State Bank', 'Reserve Bank', 'Jalan-Kalrock', 'Abu Dhabi', 'London', 'Delhi', 'Mumbai', 'Bangalore', 'Odisha', 'India', 'Indian', 'Indians', 'Diwali', 'Hook', 'Maharaja Infallibility Syndrome', 'Anita', 'But', 'Matching', 'Take', 'Picture', 'Think', 'Say', 'Same', 'Both', 'Leave', 'Over', 'Cutting', 'Still', 'Liquidation', 'Others', 'Pay', 'Leases', 'Lenders', 'Employees', 'Whether', 'Either', 'Their', 'Were', 'Do', 'Oil', 'Two', 'One', 'Staff', 'We', 'Until March', 'Anyone', 'Jalan', 'Kalrock', 'First', 'Fares', 'Costs', 'Cheap', 'Fill', 'Together', 'Yet', 'Who', 'Executives', 'Fuel', 'Airport', 'Mostly', 'According', 'Attendees', 'Somewhere', 'Fares dropped', 'All', 'After', 'Etihad owned', 'In', 'Then', 'So', 'A', 'And', 'Here', 'Let', 'Its', 'Air', 'Seat', 'Our', 'That', 'At', 'It', 'Years', 'Jet and Kingfisher', 'Gopinath', 'Impossible', 'Everyone', 'He', 'Multiply', 'Goyal', 'Army'];

c.one_off_names = [
  { name: 'Naresh Goyal', why: "the protagonist's full name, said once when he arrives; every later mention is just Goyal" },
  { name: 'Gopinath', why: 'the founder of the airline that sold the one-rupee seat: the rival who arrives at the top of the rise and sets the price (introduced at the hinge, with a dream and a reason, before he acts)' },
  { name: 'Nidhi Chaphekar', why: 'a cabin manager who says what the staff sold to pay the bills: a second witness beside the pilot' },
  { name: 'Steve Forte', why: 'the former chief executive who gives the case against the founder, in his own words' },
  { name: 'Anita', why: "the founder's wife, who stepped down with him; named once, as one of the two who left the board" },
];

c.concepts = [];

c.counted_sets = [
  { claim_quote: 'ask two things', kind: 'forward', items: ['which of its costs fell when its prices did', "who pays when they don't"] },
];

c.viewer_stakes = [
  { beat: 'B0', kind: 'mirror', quote: `By 2018 you could feel the boom at any Indian airport` },
  { beat: 'B7', kind: 'you-do-this-too', quote: `and you'd probably take it too` },
  { beat: 'B11', kind: 'you-do-this-too', quote: `if you were on Jet's payroll` },
  { beat: 'B12', kind: 'learning', quote: `Next time a company tells you it's matching a cheaper rival` },
];

c.persona = {
  stance: 'earnest about facts and people, aloof about verdicts and heroes',
  earnest: [
    { beat: 'B1', quote: `He walked in beaming` },
    { beat: 'B9', quote: `Anyone would expect a pilot like that to find another cockpit within weeks` },
    { beat: 'B10', quote: `I didn't find his own answer in what I read` },
    { beat: 'B12', quote: `And the people who were owed it, like the pilot Geetanjalee Parelkar, waited years` },
  ],
  aloof: [
    { beat: 'B1', quote: `Who wouldn't back that man` },
    { beat: 'B7', quote: `The case for him is real` },
    { beat: 'B8', quote: `Were the banks wrong to say no` },
  ],
  sides: [
    { subject: "the founder's refusals", beat: 'B7', for_quote: `The case for him is real: Jet was his life's work`, against_quote: `The case against comes from Steve Forte` },
    { subject: 'the lenders', beat: 'B8', for_quote: `PTI reported that left the banks no leeway to restructure Jet's loan and pay the rescue money they'd promised`, against_quote: `the State Bank told Jet it couldn't consider its request for 400 crore rupees of emergency money` },
  ],
};

c.figures = [
  { id: 'F1', kind: 'governing', beat: 'B1', source: 'a five-star restaurant with a food truck across the road', target: 'a full-service airline against low-cost carriers', quote: `Think of a five-star restaurant with expensive waiters`, maps: 'fixed costs of service against a rival who charges far less', touches: [{ beat: 'B3', quote: `Picture a food truck bolted into the restaurant's kitchen` }, { beat: 'B4', quote: `It can send a waiter home for the night` }, { beat: 'B10', quote: `like a restaurant that loses money on every table` }], stretches: { beat: 'B4', quote: `It can't shrink its dining room or cancel its lease` } },
  { id: 'F2', kind: 'gloss', term: 'slot', beat: 'B5', source: 'a permission to land at a fixed time', quote: `A Heathrow slot is permission to land at a fixed time on one of the busiest runways in the world` },
  { id: 'F3', kind: 'parable', beat: 'B5', source: 'a family that sells its gold for a month of electricity', quote: `Think of a family that sells its gold to pay the electricity bill`, end_quote: `and the gold is gone` },
  { id: 'F4', kind: 'gloss', term: 'haircut', beat: 'B11', source: 'a write-off', quote: `the part a lender writes off and never sees again` },
  { id: 'F6', kind: 'gloss', term: 'lessor', beat: 'B4', source: 'a landlord for planes', quote: `A lessor, the company that owns the plane, wants the rent whether it flies or not` },
];

c.jargon = [
  { term: 'haircut', gloss_quote: `the part a lender writes off and never sees again` },
  { term: 'slot', gloss_quote: `A Heathrow slot is permission to land at a fixed time on one of the busiest runways in the world` },
  { term: 'lessor', gloss_quote: `A lessor, the company that owns the plane, wants the rent whether it flies or not` },
  { term: 'liquidated', gloss_quote: `ordered Jet liquidated, its assets sold to pay what it owed` },
];

// ---------- pulls and the old loop ledger ----------
c.pulls = [
  { id: 'P1', type: 'motif', beat: 'B0', signal_quote: `hot meals, cold towels, a lounge before the gate`, touches: [{ beat: 'B1', quote: `a hot meal, a lounge and a bigger crew` }, { beat: 'B2', quote: `for hot meals and cold towels` }], resolve: { beat: 'B12', quote: `Jet kept its hot meals and its cold towels` } },
  { id: 'P2', type: 'jeopardy', beat: 'B0', signal_quote: `More than 20,000 jobs were suddenly at stake`, touches: [{ beat: 'B8', quote: `After the lenders said no, more than 20,000 jobs were suddenly at stake` }, { beat: 'B9', quote: `I have been forced to put up my house in Mumbai for sale` }, { beat: 'B11', quote: `people like the pilot Geetanjalee Parelkar` }], resolve: { beat: 'B12', quote: `like the pilot Geetanjalee Parelkar, waited years` } },
  { id: 'P3', type: 'prediction', beat: 'B0', signal_quote: `Oil prices had been climbing, and that's the first thing people blame`, touches: [{ beat: 'B5', quote: `Then oil prices crashed` }, { beat: 'B6', quote: `Oil's the obvious answer` }], resolve: { beat: 'B6', quote: `Same storm, two airlines` } },
  { id: 'P4', type: 'pattern', beat: 'B2', signal_quote: `Matching the fares was the obvious move`, touches: [{ beat: 'B4', quote: `Cutting staff is the usual fix when costs are too high` }, { beat: 'B6', quote: `Oil's the obvious answer` }, { beat: 'B8', quote: `Keeping it flying was the sensible thing` }], resolve: { beat: 'B12', quote: `Fares dropped. Costs didn't` } },
  { id: 'P5', type: 'clock', beat: 'B7', signal_quote: `just over three weeks of flying left`, touches: [{ beat: 'B8', quote: `from 123 aircraft in December to five` }, { beat: 'B8', quote: `But on 16 April the State Bank` }], resolve: { beat: 'B8', quote: `the last plane landed` } },
];

c.loops = [
  { id: 'L0', kind: 'spine', question: 'How does a loved airline, the biggest private one in India, die in the middle of a boom?', opened_in: 'B0', open_quote: `So how does a loved airline, India's biggest private one, die in the middle of a boom`, closed_in: 'B12', close_quote: `You can't charge budget prices and carry luxury costs` },
  { id: 'L1', kind: 'beat', question: 'What did the premium rest on?', opened_in: 'B0', open_quote: `So how does a loved airline, India's biggest private one, die in the middle of a boom`, closed_in: 'B1', close_quote: `That made Jet a business with one kind of customer: the passenger willing to pay extra` },
  { id: 'L3', kind: 'beat', question: "Would people keep paying the premium?", opened_in: 'B1', open_quote: `But that only works while enough people will pay it`, closed_in: 'B2', close_quote: `Indians won't pay even a rupee a kilometre extra for hot meals and cold towels` },
  { id: 'L4', kind: 'beat', question: "Would a budget airline under Jet's roof be run like one?", opened_in: 'B2', open_quote: `but would it ever be run like one`, closed_in: 'B3', close_quote: `You can't charge budget prices and carry luxury costs` },
  { id: 'L5', kind: 'beat', question: 'Who would let Jet cut its staff?', opened_in: 'B3', open_quote: `but the letters were going out ahead of Diwali`, closed_in: 'B4', close_quote: `You can all come back to work from tomorrow` },
  { id: 'L6', kind: 'beat', question: 'What would Goyal sell?', opened_in: 'B4', open_quote: `Goyal still had things to sell`, closed_in: 'B5', close_quote: `Goyal still held 51 percent, and the steering wheel` },
  { id: 'L7', kind: 'beat', question: 'Did cheap fuel fix it?', opened_in: 'B5', open_quote: `with cheap fuel Jet made 1,212 crore rupees`, closed_in: 'B6', close_quote: `oil had climbed again` },
  { id: 'L8', kind: 'beat', question: 'What did Tata want?', opened_in: 'B6', open_quote: `and Goyal had never given that up`, closed_in: 'B7', close_quote: `But Goyal refused Tata` },
  { id: 'L9', kind: 'beat', question: 'What happened once the lenders took over?', opened_in: 'B7', open_quote: `just over three weeks of flying left`, closed_in: 'B8', close_quote: `the last plane landed` },
  { id: 'L10', kind: 'beat', question: 'Whose jobs were at stake?', opened_in: 'B8', open_quote: `And who was left to carry the loss`, closed_in: 'B9', close_quote: `put up my house in Mumbai for sale` },
  { id: 'L11', kind: 'beat', question: 'Where did the money go?', opened_in: 'B9', open_quote: `Where did the money go`, closed_in: 'B10', close_quote: `That's more than five times the sum alleged` },
  { id: 'L12', kind: 'beat', question: 'What happened to the company after the last flight?', opened_in: 'B10', open_quote: `but the company wasn't`, closed_in: 'B11', close_quote: `The thing nobody puts on a list of suspects is time` },
  { id: 'L13', kind: 'beat', question: 'And the waiting?', opened_in: 'B11', open_quote: `is still an open question`, closed_in: 'B12', close_quote: `waited years` },
];

// ---------- the beats ----------
const B = (id, o) => Object.assign({ id }, o);
c.beats = [
  B('B0', { title: 'Hook', arc: ['hook'], compel: 'how does a loved airline, the biggest private one in India, die in the middle of a boom?', compel_quote: `So how does a loved airline, India's biggest private one, die in the middle of a boom`, compel_kind: 'question', link_to_next: 'THEREFORE', link_why: 'to see how it died in a boom we start with what Jet sold and who paid for it', next_opens_with: "On the first flight of Goyal's airline" }),
  B('B1', { title: 'The premium', arc: ['origin', 'rise'], understand: 'Jet sold a premium flight, and a premium costs money on every seat.', care: 'a founder who wanted to build a world-class airline in India', care_type: 'person', care_quote: "On the first flight of Goyal's airline", change: 'a promise of service -> a premium that only works while people pay it', compel: 'But an airline for a different kind of passenger was growing fast', compel_quote: `But an airline for a different kind of passenger was growing fast`, compel_kind: 'reversal', link_to_next: 'BUT', link_why: 'the premium was working and investors cheered; a rival then built an airline for the people Jet never carried', plant_quote: `That made Jet a business with one kind of customer: the passenger willing to pay extra`, break_quote: `But an airline for a different kind of passenger was growing fast`, next_opens_with: 'When his airline, Air Deccan, began flying' }),
  B('B2', { title: 'One seat', arc: ['turn'], understand: 'Matching budget fares did not help because the cost of a seat stayed higher.', care: 'a retired passenger and a one-rupee seat', care_type: 'person', care_quote: 'Gopinath said he wanted the one-rupee seat', change: 'cut fares and survive -> cut fares and lose money on every seat', compel: 'but would it ever be run like one?', compel_quote: `but would it ever be run like one`, compel_kind: 'question', link_to_next: 'THEREFORE', link_why: 'cutting fares was not enough, so Goyal tried to own a cheap airline as well', next_opens_with: 'Air Sahara brought Goyal a whole fleet' }),
  B('B3', { title: 'Be both', headline_quote: `Air Sahara brought Goyal a whole fleet`, arc: ['peak'], understand: 'Buying a cheap airline put a food truck inside the restaurant.', care: 'a bargain that came with a warning', care_type: 'person', care_quote: 'Air Sahara brought Goyal a whole fleet', change: 'a bargain -> a second cost base', compel: 'but the letters were going out ahead of Diwali', compel_quote: `but the letters were going out ahead of Diwali`, compel_kind: 'stake', link_to_next: 'THEREFORE', link_why: 'losses were mounting, so the board turned to the one lever left, the staff', next_opens_with: 'Jet sent the first letters' }),
  B('B4', { title: 'Two days', arc: ['response'], understand: "An airline can't send its planes home, so a layoff did not lower its costs.", care: 'cabin crew sacked and taken back in two days', care_type: 'person', care_quote: 'Jet sent the first letters to hundreds of people, mostly cabin crew', change: 'cut staff and save -> cut staff and reverse it', compel: 'Goyal still had things to sell', compel_quote: `Goyal still had things to sell`, compel_kind: 'stake', link_to_next: 'THEREFORE', link_why: 'with costs fixed and cash running out, the only thing left was to sell assets', next_opens_with: 'First Goyal sold Etihad Airways' }),
  B('B5', { title: 'Family gold', arc: ['response'], understand: "Etihad's cash bought time and not a lower cost per seat.", care: 'a founder who sold the landing rights and kept the controls', care_type: 'person', care_quote: 'First Goyal sold Etihad Airways', change: 'a rescue -> a sale of assets that left the cost of a seat the same', compel: "Goyal's airline had never made so much", compel_quote: `Goyal's airline had never made so much`, compel_kind: 'feeling', link_to_next: 'BUT', link_why: 'a record profit looked like the cure; the oil that made it climbed again', plant_quote: `with cheap fuel Jet made 1,212 crore rupees`, break_quote: `oil had climbed again`, next_opens_with: 'By August 2018 oil had climbed again' }),
  B('B6', { title: 'Same storm', arc: ['turn'], understand: 'The same oil shock hit both airlines; the one with the cash survived.', care: 'a founder who said he felt guilty, and two airlines in one storm', care_type: 'person', care_quote: "At Jet's shareholder meeting Goyal stood up", change: 'oil as the cause -> oil as the test of the cash', compel: 'and Goyal had never given that up', compel_quote: `and Goyal had never given that up`, compel_kind: 'promise', link_to_next: 'THEREFORE', link_why: 'with losses mounting, rescuers came with money and a condition', next_opens_with: 'By then Goyal had sold three pairs of Heathrow slots' }),
  B('B7', { title: 'The steering wheel', arc: ['response', 'blame'], understand: 'Goyal would sell nearly anything except control, and two rescues needed it.', care: 'a founder who would take any money but the kind that cost him control', care_type: 'person', care_quote: 'By then Goyal had sold three pairs of Heathrow slots', change: 'a founder who refuses help -> a founder who sells everything but the controls', compel: 'and just over three weeks of flying left for the fleet', compel_quote: `and just over three weeks of flying left for the fleet`, compel_kind: 'stake', link_to_next: 'THEREFORE', link_why: 'with no rescue signed and the lenders in charge, a deadline starts', next_opens_with: "Jet's fleet shrank from 123 aircraft" }),
  B('B8', { title: 'Five weeks', arc: ['fall'], understand: 'The lenders refused 400 crore, which would have bought about five weeks.', care: 'a fleet that shrank and a request for cash', care_type: 'scale', care_quote: "Jet's fleet shrank from 123 aircraft in December to five by the middle of April", change: 'the banks as villains -> the banks facing arithmetic and a court order', compel: 'more than 20,000 jobs were suddenly at stake', compel_quote: `more than 20,000 jobs were suddenly at stake`, compel_kind: 'feeling', link_to_next: 'THEREFORE', link_why: 'once the planes stopped, the question was who was left with the cost', next_opens_with: 'One of the people left to carry the loss was Geetanjalee Parelkar' }),
  B('B9', { title: 'The people who waited', arc: ['people'], understand: 'When other costs cannot be cut, pay is the cost that gives, and the staff paid.', care: 'a pilot who put her house up for sale', care_type: 'person', care_quote: 'One of the people left to carry the loss was Geetanjalee Parelkar', change: '20,000 jobs as a number -> one pilot who sold her house', compel: 'Where did the money go?', compel_quote: `Where did the money go`, compel_kind: 'question', link_to_next: 'THEREFORE', link_why: 'the staff were owed pay, so the obvious question was where the money went', next_opens_with: 'That audit was ordered in December 2018' }),
  B('B10', { title: 'The missing money', arc: ['blame'], understand: 'The fraud case is an allegation and small beside the losses.', care: 'the question everyone asks', care_type: 'viewer', care_quote: 'When a company this big goes down', change: 'a fraud story -> an allegation beside five times as many losses', compel: "The airline was gone, but the company wasn't", compel_quote: `but the company wasn't`, compel_kind: 'stake', link_to_next: 'BUT', link_why: 'the airline was finished, but the company stayed alive in court', plant_quote: `Mostly, the money went into losses`, break_quote: `The airline was gone, but the company wasn't`, next_opens_with: 'In June 2019 a court took charge of the company' }),
  B('B11', { title: 'Seven years in line', arc: ['fall', 'people'], understand: 'The company stayed alive on a plan that never flew, and the workers waited in line.', care: 'everyone Jet owed, in a line', care_type: 'scale', care_quote: 'In June 2019 a court took charge of the company the airline left behind', change: 'a buyer will fly it -> a plan that never did', compel: 'whether Geetanjalee Parelkar is paid is still an open question', compel_quote: `is still an open question`, compel_kind: 'resolution', link_to_next: 'THEREFORE', link_why: 'seven years on, the opening question can be answered', next_opens_with: 'Who paid for all this' }),
  B('B12', { title: 'Close', arc: ['verdict', 'lesson'], understand: "You can't charge budget prices and carry luxury costs.", care: 'the opening question and the hot meals', care_type: 'viewer', care_quote: 'Who paid for all this', change: 'a paradox -> a proverb and two questions', closes_spine: true }),
];

c.promises = [
  { id: 'PR1', kind: 'title', made: { beat: 'TITLE', quote: 'The Fall of Jet Airways' }, paid: { beat: 'B12', quote: `You can't charge budget prices and carry luxury costs` }, size: 'equal' },
  { id: 'PR2', kind: 'question', made: { beat: 'B0', quote: `So how does a loved airline, India's biggest private one, die in the middle of a boom` }, paid: { beat: 'B12', quote: `Fares dropped. Costs didn't` }, size: 'equal' },
  { id: 'PR3', kind: 'tease', made: { beat: 'B0', quote: `More than 20,000 jobs were suddenly at stake` }, paid: { beat: 'B9', quote: `I have been forced to put up my house in Mumbai for sale` }, size: 'equal' },
  { id: 'PR4', kind: 'tease', made: { beat: 'B0', quote: `But it wasn't just oil` }, paid: { beat: 'B6', quote: `IndiGo lost 652 crore rupees, its first loss since it listed` }, size: 'equal' },
];
c.rhetorical = [
  { beat: 'B1', quote: `Who wouldn't back that man?` },
  { beat: 'B8', quote: `Were the banks wrong to say no?` },
  { beat: 'B9', quote: `Where did the money go?` },
  { beat: 'B10', quote: `What was the hole?` },
  { beat: 'B12', quote: `Who paid for all this?` },
];

c.rewards = [
  { id: 'W0a', beat: 'B0', kind: 'answer', quote: `He looked after the flyer Indian Airlines had taken for granted` },
  { id: 'W0', beat: 'B0', kind: 'surprise', quote: `IndiGo took the same hit and kept flying`, prior_quote: `But it wasn't just oil` },
  { id: 'W1a', beat: 'B1', kind: 'feeling', quote: `He walked in beaming` },
  { id: 'W1', beat: 'B1', kind: 'insight', quote: `That made Jet a business with one kind of customer: the passenger willing to pay extra` },
  { id: 'W1b', beat: 'B1', kind: 'feeling', quote: `investors bought more than were on offer` },
  { id: 'W2b', beat: 'B2', kind: 'surprise', quote: `only about one Indian in a hundred flew`, prior_quote: `When his airline, Air Deccan, began flying` },
  { id: 'W2c', beat: 'B2', kind: 'feeling', quote: `a retired person in Bangalore who might visit his daughter in Delhi` },
  { id: 'W2a', beat: 'B2', kind: 'answer', quote: `Fares fell, but costs didn't` },
  { id: 'W2', beat: 'B2', kind: 'insight', quote: `Jet could copy a cheap airline's fares` },
  { id: 'W3a', beat: 'B3', kind: 'surprise', quote: `Jet's own executives said the Sahara fleet was poorly maintained`, prior_quote: `It made sense on paper` },
  { id: 'W3b', beat: 'B3', kind: 'answer', quote: `But SpiceJet still flew a seat for 40 paise less per kilometre` },
  { id: 'W3', beat: 'B3', kind: 'insight', quote: `You can't charge budget prices and carry luxury costs` },
  { id: 'W4a', beat: 'B4', kind: 'feeling', quote: `I apologise for all the agony you had to go through for two days` },
  { id: 'W4', beat: 'B4', kind: 'surprise', quote: `IndiGo, a young airline built to be cheap, made a profit of 82 crore`, prior_quote: `Cutting staff is the usual fix when costs are too high` },
  { id: 'W5a', beat: 'B5', kind: 'answer', quote: `Instead of control, Goyal handed over the slots and the loyalty programme` },
  { id: 'W5', beat: 'B5', kind: 'insight', quote: `Etihad's money fixed the bank balance` },
  { id: 'W6a', beat: 'B6', kind: 'answer', quote: `IndiGo lost 652 crore rupees, its first loss since it listed` },
  { id: 'W6', beat: 'B6', kind: 'insight', quote: `One could wait the storm out` },
  { id: 'W7a', beat: 'B7', kind: 'feeling', quote: `That meeting went horribly wrong` },
  { id: 'W7', beat: 'B7', kind: 'insight', quote: `Goyal never sold the controls` },
  { id: 'W8a', beat: 'B8', kind: 'feeling', quote: `We will not be able to pay for fuel` },
  { id: 'W8', beat: 'B8', kind: 'answer', quote: `the emergency money would have bought about five weeks` },
  { id: 'W9a', beat: 'B9', kind: 'feeling', quote: `I have been forced to put up my house in Mumbai for sale and move to Odisha with my children` },
  { id: 'W9', beat: 'B9', kind: 'insight', quote: `became the cost that gave` },
  { id: 'W10a', beat: 'B10', kind: 'answer', quote: `It's about 538 crore rupees` },
  { id: 'W10', beat: 'B10', kind: 'insight', quote: `That's more than five times the sum alleged` },
  { id: 'W11a', beat: 'B11', kind: 'surprise', quote: `a 95 percent haircut`, prior_quote: `In 2021 it made sense to hope` },
  { id: 'W11', beat: 'B11', kind: 'insight', quote: `The thing nobody puts on a list of suspects is time` },
  { id: 'W12', beat: 'B12', kind: 'insight', quote: `You can't charge budget prices and carry luxury costs` },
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
    external_force: { is: true, evidence: 'low-cost carriers: a seat on IndiGo cost about two rupees a kilometre without fuel against about three for Jet' },
    decision_chain: { is: true, evidence: 'Air Sahara, the layoff taken back, the assets sold to Etihad, then two refusals of control; each narrowed the next option' },
  },
  insight: { claim: 'cost gap', status: 'verified', rival_count: 1, rival_total: 7, source: 'rival-gap.md', note: 'the cost gap itself is sourced in Reuters via Business Standard 2019 (Jet lowered prices without reducing its expensive services), the 2017 per-seat figures (Outlook Business; Bloomberg via Business Standard) and the JetLite 2008 interview; said by 1 of 7 rival videos (the reference winner)' },
  main_arcs: [
    { arc: 'rise', beats: ['B0', 'B1', 'B2', 'B3'], stages: {
      start: { beat: 'B0', quote: `Then, in 1992, India let private airlines fly` },
      struggle: { beat: 'B0', quote: `A man who'd spent his career selling seats for the world's big airlines saw his chance` },
      break: { beat: 'B0', quote: `But he'd never run one` },
      climb: [{ beat: 'B1', quote: `a hot meal, a lounge and a bigger crew` }, { beat: 'B3', quote: `Air Sahara brought Goyal a whole fleet` }],
      height: { beat: 'B3', quote: `together the two airlines carried about a third of India's domestic passengers` } } },
    { arc: 'turn', beats: ['B1', 'B2', 'B3', 'B4', 'B5', 'B6'], stages: {
      before: { beat: 'B2', quote: `Gopinath said he wanted the one-rupee seat to go to a retired person in Bangalore` },
      arrival: { beat: 'B2', quote: `SpiceJet and IndiGo followed with no-frills seats` },
      effect: { beat: 'B4', quote: `Jet lost 1,032 crore rupees` },
      response: { beat: 'B5', quote: `Goyal still held 51 percent, and the steering wheel` } },
      contrast: { before_quote: `In April he bought Air Sahara for 1,450 crore rupees`, after_quote: `Jet lost 1,032 crore rupees` } },
    { arc: 'response', beats: ['B4', 'B5', 'B7'], stages: {
      option: { beat: 'B4', quote: `Cutting staff is the usual fix when costs are too high` },
      choice: { beat: 'B4', quote: `the board had voted for it` },
      cost: { beat: 'B4', quote: `I apologise for all the agony you had to go through for two days` },
      outcome: { beat: 'B5', quote: `Goyal still held 51 percent, and the steering wheel` } } },
    { arc: 'fall', beats: ['B8', 'B9', 'B10', 'B11'], stages: {
      crack: { beat: 'B8', quote: `from 123 aircraft in December to five` },
      spiral: [{ beat: 'B8', quote: `So Jet stopped flying` }, { beat: 'B11', quote: `But it never flew` }],
      floor: { beat: 'B11', quote: `ordered Jet liquidated` } } },
  ],
};

c.colour = [
  { id: 'C1', beat: 'B4', kind: 'quote', status: 'V', quote: `premium travel was falling, because companies were tightening their belts`, source: 'Business Standard 2009-01-16, a Jet vice-president (revenue management)', fact: 'January 2009: premium travel in India falling' },
  { id: 'C2', beat: 'B3', kind: 'quote', status: 'V', quote: `We got a 40% discount`, source: 'Business Standard 2007, Goyal on the record', fact: 'We got a 40% discount' },
  { id: 'C2b', beat: 'B3', kind: 'detail', status: 'V', quote: `The same person might sell you a ticket, check your bag, work the gate and wheel the stepladder`, source: 'Business Standard 2008-02-25, the JetLite chief executive', fact: 'the same people at ticket office, check-in, gate and stepladder' },
  { id: 'C3', beat: 'B4', kind: 'quote', status: 'V', quote: `I apologise for all the agony you had to go through for two days`, source: 'BS/PTI 2008-12-10, Goyal at a midnight press conference', fact: 'I apologise for all the agony you had to go through for two days' },
  { id: 'C4', beat: 'B5', kind: 'detail', status: 'V', quote: `Goyal still held 51 percent, and the steering wheel`, source: 'Business Standard 2013-04-24 (Etihad checks into Jet with 24% stake)', fact: 'Goyal\'s holding down to 51 percent' },
  { id: 'C6', beat: 'B7', kind: 'scene', status: 'REPORTED', quote: `According to attendees, Goyal banged his fist on the table`, source: 'Reuters via Business Standard, 2019 (attendees, unnamed)', fact: 'C-04' },
  { id: 'C7', beat: 'B8', kind: 'quote', status: 'V', quote: `We will not be able to pay for fuel`, source: 'Jet Airways statement, 17 April 2019 (Airline Ratings)', fact: 'We will not be able to pay for fuel' },
  { id: 'C8', beat: 'B9', kind: 'first_hand', status: 'V', quote: `I have been forced to put up my house in Mumbai for sale and move to Odisha with my children`, source: 'Business Standard 2020-04-17, Parelkar on the record', fact: 'Parelkar and Chaphekar quotes' },
  { id: 'C9', beat: 'B11', kind: 'quote', status: 'V', quote: `peculiar and alarming`, source: 'LiveLaw 2024-11-07 (the Supreme Court order)', fact: 'peculiar and alarming' },
  { id: 'C10', beat: 'B1', kind: 'scene', status: 'REPORTED', quote: `according to a former colleague, the plane landed at a defence airfield, and the air force seized it`, source: 'Business Standard 2019-04-20 (a former colleague, Malhotra)', fact: 'C-01' },
  { id: 'C11', beat: 'B1', kind: 'quote', status: 'REPORTED', quote: `A former employee recalled that impossible was not a word in his lexicon`, source: 'Business Standard 2019-04-20 (a former Jet Airways employee)', fact: 'C-12' },
  { id: 'C12', beat: 'B4', kind: 'detail', status: 'REPORTED', quote: `A former executive said that Goyal knew every employee's name`, source: 'Business Standard 2019-04-20 (a former executive, Himmat Anand)', fact: 'C-13' },
  { id: 'C13', beat: 'B2', kind: 'scene', status: 'V', quote: `Gopinath said he wanted the one-rupee seat to go to a retired person in Bangalore who might visit his daughter in Delhi`, source: 'Business Standard 2005-05-05, Gopinath to reporters', fact: 'a retired person in Bangalore who might want to visit his daughter in Delhi' },
  { id: 'C14', beat: 'B2', kind: 'quote', status: 'V', quote: `Indians won't pay even a rupee a kilometre extra for hot meals and cold towels`, source: 'Bloomberg columnist via Business Standard 2018-08-10 (opinion, attributed)', fact: 'Indians won\'t pay a premium of even 1 rupee per kilometer for hot meals and cold towels' },
];

c.close = {
  thesis_quote: `You can't charge budget prices and carry luxury costs`,
  stated_before: { beat: 'B3', quote: `You can't charge budget prices and carry luxury costs` },
  use_quote: `ask two things`,
  return_quote: `Jet kept its hot meals and its cold towels`,
  recall: [
    { ask: 'Why could matching the fares not save Jet?', said_in: 'B2', answer_quote: `Fares fell, but costs didn't`, restated_in: 'B12', restated_quote: `Fares dropped. Costs didn't` },
    { ask: 'Who waited for pay?', said_in: 'B11', answer_quote: `the people who were owed pay waited in the same line`, restated_in: 'B12', restated_quote: `the people who were owed it, like the pilot Geetanjalee Parelkar, waited years` },
    { ask: 'Was it just oil?', said_in: 'B6', answer_quote: `One could wait the storm out. One couldn't`, restated_in: 'B12', restated_quote: `One airline could wait the storm out, and the other couldn't` },
    { ask: 'Who paid when the other costs would not move?', said_in: 'B9', answer_quote: `Pay did`, restated_in: 'B12', restated_quote: `Pay did` },
  ],
};

// ---------- round 10 conflict loops, with the round 11 and round 13 fields ----------
c.conflict = {
  core: {
    intent: "Jet was built for people who would pay extra to fly well; when India began paying for itself, Jet cut its fares and kept its costs, so every flight started behind, and each way out (a second airline, a layoff, a Gulf partner, a founder's refusal) added cost, was taken back, sold an asset or was refused.",
    proverb: "You can't charge budget prices and carry luxury costs.",
    proverb_quote: `you can't charge budget prices and carry luxury costs`,
    archetype: 'A',
    said_before: { beat: 'B3', quote: `You can't charge budget prices and carry luxury costs` },
    climax_beat: 'B8',
    // round 13: the strength shown at the peak is the thing that later costs too much
    picture_words: ['restaurant', 'food truck', 'waiter', 'waiters', 'dining room', 'kitchen', 'diner', 'diners'], // round 15: the words of the governing picture (CL2: a payoff is stated plainly, the picture follows)
    strength: { trait: 'hot meals', rise_quote: `He looked after the flyer Indian Airlines had taken for granted: hot meals, cold towels, a lounge before the gate`, break_quote: `Indians won't pay even a rupee a kilometre extra for hot meals and cold towels` },
  },
  macro: {
    status_quo: { beat: 'B1', quote: `That made Jet a business with one kind of customer: the passenger willing to pay extra` },
    disruption: { beat: 'B2', quote: `SpiceJet and IndiGo followed with no-frills seats` },
    gears: { beat: 'B6', quote: `Same storm, two airlines` },
    upgraded: { beat: 'B12', quote: `You can't charge budget prices and carry luxury costs` },
  },
  hook: {
    subject: 'Jet Airways',
    // round 15: the viewer's stand-in, the vector (with the reason before it launches) and what stands in the way, each said before it is used
    proxy: 'you|flyer|flyers|passenger|passengers',
    vector: 'you|Naresh Goyal|Goyal|Jet', opposes: 'Indian Airlines|boom|airport',
    contrast_terms: ['loved', 'biggest', 'boom'],
    anchor_quote: `Before Jet Airways, if you wanted to fly across India, you had to fly the government's Indian Airlines`,
    motive_quote: `Indian Airlines never had to try to keep you`, // round 16: the opposing vector's motive (why it behaves as it does), said before what it did to the stand-in
    obstacle_quote: `If your flight was late or cancelled, or the staff were rude, you still had nowhere else to go`,
    reason_quote: `Naresh Goyal was sure he understood the business`,
    desire_quote: `he wanted a world-class airline of his own`,
    expected_quote: `By 2012 more than one Indian passenger in four chose Jet`,
    rug_quote: `But in April 2019 the last Jet plane landed, in the middle of it`,
    lazy_quote: `But it wasn't just oil`,
    proof_quote: `IndiGo took the same hit and kept flying`,
    credibility_quote: `More than 20,000 jobs were suddenly at stake`,
    handoff_quote: `So how does a loved airline, India's biggest private one, die in the middle of a boom`,
  },
  not_loops: [],
  physical_extra: ['airport', 'airports', 'airfield', 'party', 'airline', 'airlines', 'reservation system', 'fleet', 'letters', 'books', 'audit', 'auditors', 'court', 'cockpit', 'payroll', 'slots', 'plan', 'seat', 'seats', 'stepladder', 'lounge', 'meal', 'meals', 'towels', 'crew', 'waiter', 'kitchen', 'restaurant', 'lease', 'party', 'fist', 'planes', 'aircraft', 'airfield'],
  loops: [
    { id: 'K1', beat: 'B1', baseline_quote: `On the first flight of Goyal's airline, according to a former colleague, the plane landed at a defence airfield, and the air force seized it`, commit_quote: `Who wouldn't back that man`, collision_quote: `But this good service came at a price`, action_quote: `So Jet charged you a premium for it`, backfire_quote: `But that only works while enough people will pay it`, payoff_quote: `That made Jet a business with one kind of customer: the passenger willing to pay extra`, handoff_quote: `But an airline for a different kind of passenger was growing fast`, high_quote: `investors bought more than were on offer`,
      anchors: [{ kind: 'object', quote: `the plane landed at a defence airfield, and the air force seized it` }, { kind: 'unit', quote: `Every one of Jet's 600 daily flights at its peak needed a hot meal, a lounge and a bigger crew` }, { kind: 'schema', quote: `Think of a five-star restaurant with expensive waiters` }],
      serves: 'builds', serves_why: 'sets out the premium cost base that the core says cannot sell budget fares',
      hinge: { kind: 'constraint', s1_quote: `But an airline for a different kind of passenger was growing fast`, s2_quote: `Its founder, a retired Army captain named Gopinath, had one dream: to get ordinary Indians flying` } },
    { id: 'K2', beat: 'B2', baseline_quote: `When his airline, Air Deccan, began flying, only about one Indian in a hundred flew`, commit_quote: `Matching the fares was the obvious move`, collision_quote: `But Jet had only two real choices, and neither was easy`, action_quote: `He cut Jet's fares and kept the meals, the lounges and the crew`, backfire_quote: `Fares fell, but costs didn't`, payoff_quote: `Jet could copy a cheap airline's fares`, handoff_quote: `but would it ever be run like one`,
      anchors: [{ kind: 'object', quote: `a retired person in Bangalore who might visit his daughter in Delhi` }, { kind: 'unit', quote: `roughly 1,200 rupees more to fly one seat from Delhi to Mumbai` }],
      serves: 'proves', serves_why: 'a cheap fare comes from low costs, which a fare cut alone cannot copy',
      hinge: { kind: 'decision', s1_quote: `In April he bought Air Sahara for 1,450 crore rupees, less than the price first agreed`, s2_quote: `He renamed it JetLite, a budget airline under Jet's own roof, but would it ever be run like one` } },
    { id: 'K3', beat: 'B3', baseline_quote: `Air Sahara brought Goyal a whole fleet, and together the two airlines carried about a third of India's domestic passengers`, commit_quote: `It made sense on paper, and Goyal said so himself`, collision_quote: `But Jet's own executives said the Sahara fleet was poorly maintained`, action_quote: `So Jet cut JetLite's costs`, backfire_quote: `But SpiceJet still flew a seat for 40 paise less per kilometre`, payoff_quote: `You can't charge budget prices and carry luxury costs`, handoff_quote: `but the letters were going out ahead of Diwali`,
      anchors: [{ kind: 'object', quote: `The same person might sell you a ticket, check your bag, work the gate and wheel the stepladder` }, { kind: 'unit', quote: `Flying one seat one kilometre fell from 4.30 rupees to 2.90` }, { kind: 'schema', quote: `Picture a food truck bolted into the restaurant's kitchen` }],
      serves: 'complicates', serves_why: 'the second airline added a second cost base instead of lowering the first, and states the core',
      hinge: { kind: 'decision', s1_quote: `In October 2008, with losses mounting, Jet's board decided to sack about one in every seven of its staff`, s2_quote: `The company said the cuts would save money, but the letters were going out ahead of Diwali` } },
    { id: 'K4', beat: 'B4', baseline_quote: `Jet sent the first letters to hundreds of people, mostly cabin crew`, commit_quote: `Cutting staff is the usual fix when costs are too high, and the board had voted for it`, collision_quote: `But the sacked crew protested, ministers attacked the airline, and at midnight Goyal held a press conference`, action_quote: `So Jet agreed to take everyone back`, backfire_quote: `But Jet's costs hadn't gone anywhere`, payoff_quote: `So you can sack a crew, but you can't sack a lease`, handoff_quote: `Goyal still had things to sell`,
      anchors: [{ kind: 'object', quote: `Jet sent the first letters to hundreds of people, mostly cabin crew` }, { kind: 'unit', quote: `Jet lost 1,032 crore rupees` }, { kind: 'schema', quote: `Think of the restaurant` }],
      serves: 'proves', serves_why: 'a layoff could not touch the fixed costs, because the crew and the planes are the cost',
      hinge: { kind: 'decision', s1_quote: `By 2013 Jet was close to running out of cash, and Goyal still had things to sell`, s2_quote: `First Goyal sold Etihad Airways of Abu Dhabi three pairs of landing rights at London's Heathrow airport, and leased them back` } },
    { id: 'K5', beat: 'B5', baseline_quote: `First Goyal sold Etihad Airways of Abu Dhabi three pairs of landing rights at London's Heathrow airport, and leased them back`, commit_quote: `It looked like a rescue: Etihad would buy a quarter of Jet, and a stake in its frequent-flyer programme`, collision_quote: `But the deal was held up over Etihad's demand for more say in running the airline`, action_quote: `Instead of control, Goyal handed over the slots and the loyalty programme`, backfire_quote: `But none of it touched what a seat cost to fly`, payoff_quote: `Etihad's money fixed the bank balance`, handoff_quote: `Goyal's airline had never made so much`, high_quote: `Goyal's airline had never made so much`,
      anchors: [{ kind: 'object', quote: `A Heathrow slot is permission to land at a fixed time on one of the busiest runways in the world` }, { kind: 'schema', quote: `Think of a family that sells its gold to pay the electricity bill` }],
      serves: 'proves', serves_why: 'the sale of assets bought time and left the cost per seat where it was',
      hinge: { kind: 'constraint', s1_quote: `By August 2018 oil had climbed again, and every Indian airline was paying more to fly`, s2_quote: `At Jet's shareholder meeting Goyal stood up and said` } },
    { id: 'K6', beat: 'B6', baseline_quote: `At Jet's shareholder meeting Goyal stood up and said`, commit_quote: `Oil's the obvious answer`, collision_quote: `But in the quarter to September IndiGo lost 652 crore rupees, its first loss since it listed`, action_quote: `Goyal cut where he could`, backfire_quote: `But the savings were small beside the losses, and soon Jet was paying salaries in instalments`, payoff_quote: `Jet had 1.2 billion dollars more debt than cash`, handoff_quote: `and Goyal had never given that up`,
      anchors: [{ kind: 'object', quote: `At Jet's shareholder meeting Goyal stood up and said` }, { kind: 'unit', quote: `IndiGo lost 652 crore rupees, its first loss since it listed` }],
      serves: 'proves', serves_why: 'the same shock hit both airlines and only the cost gap and the cash separate them',
      hinge: { kind: 'decision', s1_quote: `In November 2018 the Tata Group offered to buy a stake`, s2_quote: `The condition was full control, which meant Goyal stepping down, and Goyal had never given that up` } },
    { id: 'K7', beat: 'B7', baseline_quote: `By then Goyal had sold three pairs of Heathrow slots and a stake in the frequent-flyer programme`, commit_quote: `Any sane founder with an airline burning cash would take the next rescue`, collision_quote: `But Goyal refused Tata, and the rescue was gone`, action_quote: `In March, Etihad offered new money if the founding family's stake were capped at 22 percent`, backfire_quote: `But Goyal didn't want a cap`, payoff_quote: `Goyal never sold the controls`, handoff_quote: `The lenders took over with a promise of 1,500 crore rupees, and just over three weeks of flying left for the fleet`,
      anchors: [{ kind: 'object', quote: `According to attendees, Goyal banged his fist on the table` }, { kind: 'unit', quote: `the founding family's stake were capped at 22 percent` }],
      serves: 'builds', serves_why: 'a founder who sold assets but refused to give up control, which is why the last rescues were refused',
      hinge: { kind: 'decision', s1_quote: `On 25 March 2019 Goyal and his wife, Anita, stepped down from the board`, s2_quote: `The lenders took over with a promise of 1,500 crore rupees, and just over three weeks of flying left for the fleet` } },
    { id: 'K8', beat: 'B8', baseline_quote: `Jet's fleet shrank from 123 aircraft in December to five by the middle of April, and the airline kept flying what was left`, commit_quote: `Keeping it flying was the sensible thing`, collision_quote: `But on 16 April the State Bank told Jet it couldn't consider its request for 400 crore rupees of emergency money`, action_quote: `So Jet stopped flying`, backfire_quote: `But that left thousands of people with their jobs and their pay in doubt`, payoff_quote: `the emergency money would have bought about five weeks`, handoff_quote: `And who was left to carry the loss`,
      anchors: [{ kind: 'unit', quote: `Jet's fleet shrank from 123 aircraft in December to five by the middle of April` }, { kind: 'object', quote: `On the night of 17 April the last plane landed` }, { kind: 'unit', quote: `Jet had lost more than 1,000 crore rupees in each of its last three reported quarters` }],
      serves: 'proves', serves_why: 'emergency money of that size could not have held while the cost of a seat stayed high',
      hinge: { kind: 'decision', s1_quote: `After the lenders said no, more than 20,000 jobs were suddenly at stake`, s2_quote: `One of the people left to carry the loss was Geetanjalee Parelkar, a pilot who flew long-haul jets for Jet` } },
    { id: 'K9', beat: 'B9', baseline_quote: `One of the people left to carry the loss was Geetanjalee Parelkar, a pilot who flew long-haul jets for Jet`, commit_quote: `Anyone would expect a pilot like that to find another cockpit within weeks`, collision_quote: `But the pay cuts and delays had already begun`, action_quote: `Others sold what they had`, backfire_quote: `But a year after the last flight, about 4,000 people were still on Jet's rolls`, payoff_quote: `Pay did`, handoff_quote: `Where did the money go`,
      anchors: [{ kind: 'object', quote: `put up my house in Mumbai for sale` }, { kind: 'unit', quote: `about 4,000 people were still on Jet's rolls` }],
      serves: 'complicates', serves_why: 'when the other costs could not be cut, the staff paid for the gap',
      hinge: { kind: 'decision', s1_quote: `The State Bank had already ordered a forensic audit of Jet's books, after a whistleblower's complaint`, s2_quote: `That audit was ordered in December 2018, months before the last flight` } },
    { id: 'K10', beat: 'B10', baseline_quote: `That audit was ordered in December 2018, months before the last flight`, commit_quote: `When a company this big goes down, you've probably heard the obvious answer: somebody took the money`, collision_quote: `But the case that exists is small`, action_quote: `Still, in September 2023 the Enforcement Directorate announced it'd arrested Goyal, alleging that bank money had gone out through bogus expenses`, backfire_quote: `But no court has found it proved`, payoff_quote: `That's more than five times the sum alleged`, handoff_quote: `The airline was gone, but the company wasn't`,
      anchors: [{ kind: 'object', quote: `That audit was ordered in December 2018, months before the last flight` }, { kind: 'unit', quote: `6 paise in every rupee` }, { kind: 'schema', quote: `like a restaurant that loses money on every table` }],
      serves: 'proves', serves_why: 'the alleged sum is small beside the losses that the cost gap produced',
      hinge: { kind: 'constraint', s1_quote: `The airline was gone, but the company wasn't`, s2_quote: `Everyone it owed, from banks to pilots, was about to be handed a place in a line` },
      ends_low_why: 'the court that takes charge arrives after the airline has already fallen, so there is no height left to fall from; B11 builds its own high (a bid won in 2021) before the plan is read' },
    { id: 'K11', beat: 'B11', baseline_quote: `In June 2019 a court took charge of the company the airline left behind`, commit_quote: `In 2021 it made sense to hope`, collision_quote: `But read the plan`, action_quote: `The plan promised Jet back in the air by late 2022`, backfire_quote: `But it never flew`, payoff_quote: `Every month the plan sat on paper, someone paid for it`, handoff_quote: `whether people like Geetanjalee Parelkar are paid is still an open question`,
      anchors: [{ kind: 'object', quote: `A group called Jalan-Kalrock had won the bid` }, { kind: 'unit', quote: `the lenders paid about 22 crore rupees a month` }],
      serves: 'complicates', serves_why: 'the years nobody listed as a suspect are the cost that fell on the people at the back of the line',
      hinge: { kind: 'decision', s1_quote: `But a ruling isn't a payment`, s2_quote: `Seven years after the last flight, whether people like Geetanjalee Parelkar are paid is still an open question` } },
  ],
};

// round 14: the vector (who the viewer follows) and the opposing vector (what stands in the way) of every loop
const VO = {
  B1: ['Goyal|Jet', 'air force|price|premium'], B2: ['Gopinath|Air Deccan|Jet|Goyal', 'Gopinath|cheap|fares|seat|seats'], B3: ['Goyal|Jet|JetLite', 'executives|Citigroup|SpiceJet'], B4: ['Jet|Goyal|board', 'crew|ministers|costs'],
  B5: ['Goyal|Jet', 'Etihad|control|demand'], B6: ['Goyal|Jet', 'oil|IndiGo'], B7: ['Goyal', 'Tata|lessors|Etihad|cap'], B8: ['Jet|airline', 'State Bank|banks|fuel'],
  B9: ['Parelkar|pilot|she', 'pay cuts|delays|airline'], B10: ['you|State Bank|Directorate', 'audit|case|small|losses'], B11: ['Jet|you|its people', 'plan|haircut|time'],
};
c.conflict.loops.forEach((l) => { const d = VO[l.beat]; if (d) { l.vector = d[0]; l.opposes = d[1]; } });
delete c.experience;
fs.writeFileSync(path.join(__dirname, 'chain-v8.json'), JSON.stringify(c, null, 2));
console.log('wrote chain-v8.json');
