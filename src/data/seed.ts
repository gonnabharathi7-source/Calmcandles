import type { Breakdown, SimState, Story } from '../types';

export const STORY_TAGS = [
  'Handled a Price Drop',
  'Beat FOMO',
  'Recovered from Setback',
  'Stayed Patient',
  'Learned from a Mistake',
];

export const SEED_STORIES: Story[] = [
  {
    id: 'seed-s1',
    title: 'My stock fell 18% in a week and here is what I did instead of selling',
    tag: 'Handled a Price Drop',
    story:
      "Last quarter a company I had studied for months dropped almost a fifth of its value in five trading days. My hands were literally shaking when I opened the app. Old me would have dumped everything within the hour. Instead I closed the app, made tea, and wrote down the reasons I originally liked the business. Nothing fundamental had changed - only the price had. I gave myself a rule: no decisions for 48 hours. Two days later I re-read the company's results, and the drop was driven by overall market mood, not the business itself.",
    lesson:
      'Price is what other people are feeling today. Value is what the business actually does over years. Separate the two before you act, and give every big drop a 48-hour cooling period.',
    helpful: 47,
    replies: [
      { author: 'Ravi K.', text: 'The 48-hour rule is going straight into my notebook. Panic fades much faster than we think.' },
      { author: 'Anonymous', text: 'Needed this today. Watching red numbers made me feel sick until I read your post.' },
    ],
    date: '2 days ago',
  },
  {
    id: 'seed-s2',
    title: 'How I stopped buying every time a chart went vertical',
    tag: 'Beat FOMO',
    story:
      'Every time something pumped 40% in a week, my brain screamed "you are missing your one chance". I chased three of those moves and gave back money on each one. What finally worked for me was a tiny notebook: every time I felt FOMO, I wrote the date, the asset, and one line about why I wanted in. Reviewing the notebook after two months showed me that my FOMO picks lost most of the time. The evidence broke the spell better than any advice.',
    lesson:
      'FOMO feels like urgency, but it is really borrowed conviction - you are feeling someone else excitement, not your own analysis. Track your urges on paper for a month and let your own data talk you out of the chase.',
    helpful: 63,
    replies: [
      { author: 'Meera S.', text: 'The FOMO notebook idea is brilliant. Feelings lie, written records do not.' },
      { author: 'Arun T.', text: 'Chased a vertical chart last year. Can confirm it ends with a bag. Great post.' },
    ],
    date: '5 days ago',
  },
  {
    id: 'seed-s3',
    title: 'I lost my first 30% and rebuilt slowly - a setback recovery story',
    tag: 'Recovered from Setback',
    story:
      'My first year was rough: one impulsive leveraged trade wiped out nearly a third of my small virtual portfolio. I felt ashamed and avoided the topic for weeks. What helped was treating it like a coach would: I broke the trade into parts - the idea, the sizing, the entry, the exit - and found that the idea was fine but the sizing was reckless. I re-committed with a rule that no single position could hurt me badly, and I practiced the same scenario dozens of times in this simulator first.',
    lesson:
      'A setback is data, not a verdict on you. Break a loss into decisions - idea, size, entry, exit - and only fix the parts that were actually broken. Small stakes, honest notes, slow rebuild.',
    helpful: 81,
    replies: [
      { author: 'Dhruv P.', text: 'Breaking the loss into idea/size/entry/exit is such a clean way to review. Thank you.' },
      { author: 'Anonymous', text: 'Felt the same shame after my first big loss. It does get lighter, I promise.' },
    ],
    date: '1 week ago',
  },
];

export const SEED_BREAKDOWNS: Breakdown[] = [
  {
    id: 'seed-b1',
    company: 'GreenLeaf Packaging (Sustainable Packaging)',
    strengths:
      "Revenue model: sells compostable cartons and bags to food delivery apps and supermarkets on multi-year contracts, so income is steady and predictable. Moat: food safety certification is slow and costly to obtain, so once a supplier is approved, customers rarely switch. Loyalty driver: packaging is a tiny part of a customer's total cost, but a failure ruins their brand - so reliability beats saving a rupee. Trend: plastic bans keep adding new buyers every year.",
    risks:
      'Raw material (bagasse, recycled pulp) prices swing with agriculture seasons, squeezing margins. If regulation slows down or cheap plastic loopholes return, demand growth stalls. Big paper giants could enter and compete on price.',
    insightful: 38,
    date: '3 days ago',
  },
  {
    id: 'seed-b2',
    company: 'NestMart Retail (Local Supermarket Chain)',
    strengths:
      "Revenue model: high-frequency grocery purchases - customers visit weekly, so cash comes in daily rather than in lumps. Moat: dense store network near homes cuts delivery distance and keeps shelves stocked faster than distant warehouses. Loyalty driver: private-label staples (rice, oil, atta) carry better margins and make customers return out of habit. Weakness turned strength: thin margins force extreme efficiency, which becomes a skill competitors cannot copy overnight.",
    risks:
      'Very thin margins mean a small rise in rent, wages, or fuel can erase profit. Quick-commerce apps can undercut convenience. Inventory waste on fresh food is a constant silent leak.',
    insightful: 29,
    date: '6 days ago',
  },
  {
    id: 'seed-b3',
    company: 'PaySutra (Digital Payments Platform)',
    strengths:
      "Revenue model: earns a small fee on each transaction while collecting money from merchants for faster settlements and analytics dashboards. Moat: a two-sided network - more users attract more merchants and vice versa - which is extremely hard to replicate. Loyalty driver: once a shop's daily sales flow through one app, switching means retraining staff and moving money records, so few do. Trend: cash-to-digital migration still has years of runway.",
    risks:
      'Regulation can cap fees overnight. Fraud and data-breach liability is permanent. Offering payments cheaply is a land-grab - many players burn cash to win share, and consolidation usually follows.',
    insightful: 44,
    date: '1 week ago',
  },
];

export const SEED_SIM: SimState = {
  cash: 100000,
  day: 0,
  positions: [],
  history: [{ label: 'Day 0', value: 100000 }],
  emotions: [],
};

export const ASSETS = [
  { name: 'Eco Motors', price: 842.5, beta: 1.6 },
  { name: 'EverGrow Bank', price: 315.2, beta: 1.1 },
  { name: 'Skyline Infra', price: 1280.75, beta: 1.4 },
  { name: 'FreshCart Retail', price: 96.4, beta: 0.7 },
  { name: 'SolarPeak Energy', price: 504.9, beta: 1.3 },
];

export const CANDLE_PATTERNS = [
  {
    name: 'Hammer',
    candles: [{ o: 30, c: 22, h: 52, l: 20 }],
    hint: 'Bullish reversal',
    emotion:
      'Sellers pushed the price far down, but buyers fought back and closed it near the top. After a fall, the long lower wick shows sellers losing their grip - buyers stepped in with strength.',
  },
  {
    name: 'Shooting Star',
    candles: [{ o: 52, c: 60, h: 62, l: 40 }],
    hint: 'Bearish reversal',
    emotion:
      'Buyers drove the price up, then sellers slammed it back down before the close. After a rise, the long upper wick shows buyers ran out of energy - excitement peaked and faded.',
  },
  {
    name: 'Bullish Engulfing',
    candles: [
      { o: 40, c: 34, h: 42, l: 32 },
      { o: 33, c: 45, h: 47, l: 31 },
    ],
    hint: 'Bullish reversal',
    emotion:
      'A red candle is completely swallowed by a bigger green one. Buyers did not just win - they erased the whole previous day of selling. Confidence replaced hesitation.',
  },
  {
    name: 'Doji',
    candles: [{ o: 40, c: 41, h: 52, l: 30 }],
    hint: 'Indecision',
    emotion:
      'Open and close are almost equal after a wide swing. Buyers and sellers fought hard and neither won. A sign to pause and watch - the market is holding its breath.',
  },
] as const;

export const MISTAKES = [
  {
    title: 'Averaging down on a falling favorite',
    wrong: 'Buying more and more of a dropping stock just because "it is cheap now" without checking why it is falling.',
    right: 'Re-study the business first. Average down only if the original reasons still hold and your position sizing stays safe.',
  },
  {
    title: 'Confusing a bull market with skill',
    wrong: 'Everything rose, so you conclude you are a genius and multiply your position sizes.',
    right: 'Track results against the overall market. If everything rose, part of your gain was the tide, not your rowing.',
  },
  {
    title: 'Revenge trading after a loss',
    wrong: 'Immediately jumping into a bigger, riskier trade to "win it back" within the hour.',
    right: 'Impose a 24-hour cool-down after any loss. Recover with process, not with a gamble.',
  },
  {
    title: 'Reading a candle pattern in isolation',
    wrong: 'Seeing one hammer and buying instantly, ignoring the trend, volume, or support levels around it.',
    right: 'Patterns are clues, not commands. Check where the pattern appears and what confirmation follows.',
  },
];

export const QUIZ_BANK = [
  {
    q: 'The market dropped 10% in a day. Your first move should be to:',
    options: [
      'Sell everything before it falls more',
      'Pause, revisit your original reasons, and decide calmly',
      'Instantly buy triple the amount because it is "on sale"',
      'Check the chart every 5 minutes all day',
    ],
    answer: 1,
    why: 'A cooling period stops panic from making the decision for you. Prices change by the minute; solid reasons change slowly.',
  },
  {
    q: 'A Hammer candle after a long fall suggests:',
    options: [
      'Sellers took control permanently',
      'Nothing at all, ignore it',
      'Buyers stepped in and pushed the close back up',
      'The stock will halve tomorrow',
    ],
    answer: 2,
    why: 'The long lower wick shows the price was pushed down but buyers fought back before the close - sellers may be losing strength.',
  },
  {
    q: 'FOMO makes you want to buy something that already jumped 50%. A calm response is:',
    options: [
      'Buy immediately - missing out is worse than losing',
      'Log the urge, wait, and study why it rose before acting',
      'Borrow money to buy more',
      'Buy secretly so nobody can question it',
    ],
    answer: 1,
    why: 'FOMO is borrowed excitement. Writing the urge down and waiting lets your own analysis - not the crowd - decide.',
  },
  {
    q: 'A business breakdown is mainly useful for:',
    options: [
      'Guaranteed buy/sell tips',
      'Predicting tomorrow\'s exact price',
      'Understanding how a company earns money and where it can fail',
      'Copying what a stranger did',
    ],
    answer: 2,
    why: 'Breakdowns train you to think in business models, margins, and risks - the opposite of hot tips.',
  },
  {
    q: 'In the CalmCandles simulator, the money you trade is:',
    options: [
      'Real but insured',
      'Borrowed from the app',
      '100% virtual - for practice only',
      'Backed by real companies',
    ],
    answer: 2,
    why: 'Every point in the simulator is fictional. It exists so you can make mistakes safely and notice your habits.',
  },
  {
    q: 'You just lost 20% on a practice position. The healthiest next step is:',
    options: [
      'Double your next trade to recover fast',
      'Quit learning forever',
      'Review what part of the decision failed - idea, size, entry, or exit',
      'Hide the loss and never look at it',
    ],
    answer: 2,
    why: 'Setbacks are data. Splitting a loss into its decisions shows you exactly what to fix, without shame.',
  },
  {
    q: 'A Doji candle tells you that:',
    options: [
      'Buyers won completely',
      'The market is undecided - wait for confirmation',
      'A crash is guaranteed',
      'Volume does not matter',
    ],
    answer: 1,
    why: 'Open and close are nearly equal: both sides pushed hard and neither won. It is a signal to observe, not to jump.',
  },
  {
    q: 'The safest long-term investing mindset is:',
    options: [
      'Getting rich in one trade',
      'Copying whatever is trending today',
      'Patience, small position sizes, and continuous learning',
      'Checking prices every 10 minutes',
    ],
    answer: 2,
    why: 'Calm, repeatable habits beat lucky wins. That is the entire spirit of CalmCandles.',
  },
] as const;
