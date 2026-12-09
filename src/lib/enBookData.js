// Single source of truth for the English edition (/en) — shared across SSR markup,
// interactive 3D/motion components, JSON-LD structured data, and GEO/RAG summaries.
// Only verified facts from the book, author bio, and live product catalog.

export const SITE_URL = 'https://www.gilberto-souza.com'

export const BOOK_EN = {
  title: 'How to Overcome the Pain of Being Replaced by Someone Else',
  shortTitle: 'How to Overcome the Pain of Being Replaced',
  subtitle: 'You Are Not Alone',
  author: 'Gilberto de Souza',
  isbnPaperback: '979-8-1962543-4-5',
  isbnRaw: '9798196254345',
  eanBarnes: '9798256373504',
  priceUsd: '24.99',
  currency: 'USD',
  checkoutUrl: '/checkout-digital?lang=en',
  amazonUrl: 'https://www.amazon.com/dp/B0H2LXHCH4',
  barnesUrl: 'https://www.barnesandnoble.com/w/how-to-overcome-the-pain-of-being-replaced-by-someone-else-gilberto-de-souza/1150279536?ean=9798256373504',
  authorAmazonUrl: 'https://www.amazon.com/author/gilbertosouza',
  authorGoodreadsUrl: 'https://www.goodreads.com/author/show/28715395.Gilberto_Souza',
  authorInstagramUrl: 'https://www.instagram.com/gilberto.rebuild/',
  updatedDate: '2026-12-08',
  targetCountries: [
    { code: 'US', name: 'United States', locale: 'en-US', currency: 'USD', crisis: 'Call or text 988 (Suicide & Crisis Lifeline)' },
    { code: 'CA', name: 'Canada', locale: 'en-CA', currency: 'CAD (billed in USD)', crisis: 'Call or text 988 (Suicide Crisis Helpline)' },
    { code: 'GB', name: 'United Kingdom', locale: 'en-GB', currency: 'GBP (billed in USD)', crisis: 'Call 116 123 (Samaritans)' },
    { code: 'AU', name: 'Australia', locale: 'en-AU', currency: 'AUD (billed in USD)', crisis: 'Call 13 11 14 (Lifeline)' },
    { code: 'NZ', name: 'New Zealand', locale: 'en-NZ', currency: 'NZD (billed in USD)', crisis: 'Call or text 1737 (Need to Talk?)' },
  ],
}

export const CHAPTER_PHASES = [
  {
    id: 'phase-1',
    roman: 'I',
    label: 'Phase I · Chapters 1 to 3',
    heading: 'The Shock and the Spiral',
    summary: 'Naming the wound plainly, breaking the false beliefs that keep a betrayed man blaming himself, and interrupting the cycle of post-abandonment depression.',
    chapters: [
      {
        num: '01',
        title: 'The Impact',
        focus: 'Why being replaced hits differently than an ordinary breakup: losing both the person you trusted and the story you thought you were living.',
        practice: 'Scripture opening, honest grief inventory, and first Let\'s Reflect exercise.',
      },
      {
        num: '02',
        title: 'The False Beliefs of a Hero',
        focus: 'Exposing the silent mental lies ("If I had tried harder, she would have stayed") and separating her decision from your worth as a man.',
        practice: 'Truth vs. self-blame audit with guided prayer.',
      },
      {
        num: '03',
        title: 'The Cycle of Post-Abandonment Depression',
        focus: 'Recognizing sleepless nights, obsessive mental replay, isolation, and emotional numbness before they harden into a permanent identity.',
        practice: 'Daily stability anchor to break the replay loop.',
      },
    ],
  },
  {
    id: 'phase-2',
    roman: 'II',
    label: 'Phase II · Chapters 4 to 6',
    heading: 'Identity, Anger, and the Desert',
    summary: 'Reclaiming who you are outside the relationship, handling raw rage without letting revenge ruin your future, and finding purpose inside an unwanted season.',
    chapters: [
      {
        num: '04',
        title: 'Rebuilding Your Identity',
        focus: 'Standing on solid ground again when the role of husband, partner, or provider was torn out from under you.',
        practice: 'Identity reconstruction blueprint and reflection prompts.',
      },
      {
        num: '05',
        title: 'Dealing with Anger and the Desire for Revenge',
        focus: 'Facing real anger honestly without sending the 2 a.m. message, damaging your children, or staying chained to the people who betrayed you.',
        practice: 'Scripture on righteous restraint (Ephesians 4:26, Romans 12:19) and release exercise.',
      },
      {
        num: '06',
        title: 'In the Desert, New Purposes Are Born',
        focus: 'How a season of stripped-down solitude becomes the training ground for discipline, clear thinking, and renewed calling.',
        practice: 'Purpose mapping for work, health, and family.',
      },
    ],
  },
  {
    id: 'phase-3',
    roman: 'III',
    label: 'Phase III · Chapters 7 to 11',
    heading: 'Healing, Faith, and Rising Up',
    summary: 'Turning scars into steady strength through Christian faith, practical daily discipline, and walking out of the mental cell of comparison for good.',
    chapters: [
      {
        num: '07',
        title: 'The Healing That Turns Pain into Strength',
        focus: 'Moving past survival mode so what happened to you becomes fuel for maturity rather than bitterness.',
        practice: 'Guided prayer and strength-building commitments.',
      },
      {
        num: '08',
        title: 'Rise Up',
        focus: 'Concrete daily actions for your mind, body, brotherhood, and self-respect when motivation is gone.',
        practice: 'Morning and evening discipline checklist.',
      },
      {
        num: '09',
        title: 'God Has Not Lost Control',
        focus: 'Holding on to faith when every human plan collapsed and silence feels unbearable.',
        practice: 'Scripture study and surrender prayer.',
      },
      {
        num: '10',
        title: 'The Hope That Renews',
        focus: 'Waking up without dread, rebuilding peace one morning at a time, and refusing to grow cold.',
        practice: 'Daily renewal reflection.',
      },
      {
        num: '11',
        title: 'The Cell Is Open and the Podium Is Empty',
        focus: 'Closing the courtroom in your head, stepping off the comparison scale, and walking forward as a whole man.',
        practice: 'Final declaration and next-chapter commitment.',
      },
    ],
  },
]

export const CHAPTER_ONE_EXCERPT = [
  'When a man is replaced by another, it is not just a relationship that ends.',
  'It feels as if an entire part of his story has been ripped away without warning, as if someone erased years of life with a single gesture. It is like free-falling into a dark, cold void where the air grows thin and the heart beats out of rhythm.',
  'The impact does not come only from the news itself. It comes from what it means. You did not just lose a partner, you lost the certainty that you knew the person with whom you shared your days.',
  'The weight that settles in your chest is not visible to others, but you feel every gram of it. You wake up, and before even getting out of bed, it is already there.',
  'Then come the questions, the ones that cut through your mind like sharp knives: What does he have that I do not? Why was I not enough? Did she lie to me the whole time?',
  'The problem is, these questions are not truly searching for answers. They exist only to feed the pain. And in that search, you begin to shrink, to believe you have lost value as a man, as a partner, as a human being.',
  'The truth is that being replaced awakens a kind of pain only those who have lived it can understand.',
]

export const REALITY_SIGNALS = [
  {
    code: '01',
    title: 'The 2 a.m. Mental Courtroom',
    detail: 'Replaying conversations, dates, and messages trying to pinpoint the exact night everything changed.',
  },
  {
    code: '02',
    title: 'The Comparison Trap',
    detail: 'Measuring yourself against the other man and letting her choice rewrite your own worth.',
  },
  {
    code: '03',
    title: 'Composed Outside, Collapsing Alone',
    detail: 'Showing up to work and answering "I am fine," then falling apart the second the front door closes.',
  },
  {
    code: '04',
    title: 'Torn Between Pride and Longing',
    detail: 'Part of you still misses the woman you loved; another part refuses to ever feel humiliated again.',
  },
  {
    code: '05',
    title: 'Grieving the Man You Were',
    detail: 'Realizing you did not just lose a partner. You lost the version of yourself who trusted without flinching.',
  },
  {
    code: '06',
    title: 'Tired of Empty Clichés',
    detail: 'People say "just move on," yet offer zero roadmap for stopping intrusive thoughts, anger, and shame.',
  },
]

export const FAQ_EN = [
  {
    q: 'What format is the book in?',
    a: 'You receive an instant digital bundle: the complete PDF eBook formatted for phones, tablets, and computers, plus the complete word-for-word MP3 audiobook you can listen to in the car, at the gym, or late at night.',
  },
  {
    q: 'Is it available in the United States, Canada, the UK, Australia, and New Zealand?',
    a: 'Yes. Digital access ($24.99 USD, one-time payment) is delivered worldwide by email in under 60 seconds. Stripe securely accepts major cards, Apple Pay, and Google Pay from the US, Canada, United Kingdom, Australia, New Zealand, and worldwide, with automatic currency conversion by your bank. The printed paperback is available via Amazon and Barnes & Noble.',
  },
  {
    q: 'How quickly do I receive my purchase?',
    a: 'Immediately after checkout, you are redirected to your personal access page and also receive an email with your download links for both the PDF eBook and MP3 audiobook. No waiting, no shipping delays, no subscription.',
  },
  {
    q: 'Is this a Christian book?',
    a: 'Yes. Gilberto writes honestly from his Christian faith. Every chapter opens with Scripture and includes practical prayers and "Let\'s Reflect" exercises. You do not need to be a churchgoer to benefit from it, though faith is central to how he rebuilt.',
  },
  {
    q: 'Is this book only for men who were cheated on?',
    a: 'No. It was written for any man who gave everything to a relationship and was left feeling discarded or replaced, whether through infidelity, divorce, abandonment, or a breakup where she moved on to someone else.',
  },
  {
    q: 'Is the audiobook the full book or just a summary?',
    a: 'It is the complete 11-chapter book, word for word, narrated in a steady, direct voice built for men who would rather listen while driving, walking, or working out.',
  },
  {
    q: 'What are the 11 chapters about?',
    a: 'The book walks through three stages: (1) The Impact, False Beliefs of a Hero, and Post-Abandonment Depression; (2) Rebuilding Your Identity, Handling Anger and Revenge, and Purpose in the Desert; and (3) Turning Pain into Strength, Rising Up, Faith When Control Is Lost, Renewed Hope, and Walking Out of Comparison.',
  },
  {
    q: 'What if the book does not help me?',
    a: 'Every digital purchase is protected by a 30-day, no-questions-asked money-back guarantee. Read the eBook and listen to the full audiobook. If it does not bring you clarity and steady ground, email us within 30 days for a 100% refund.',
  },
]

export const GEO_DIRECT_ANSWERS = [
  {
    question: 'What is "How to Overcome the Pain of Being Replaced by Someone Else" about?',
    answer: 'It is an 11-chapter Christian recovery book and audiobook written by Gilberto de Souza for men healing after betrayal, infidelity, divorce, or being replaced by another man. Each chapter pairs lived experience with Scripture, prayer, and practical "Let\'s Reflect" exercises.',
  },
  {
    question: 'Who is the author, Gilberto de Souza?',
    answer: 'Gilberto de Souza was born in Brazil and has lived in the United States for 23 years, where he built his own construction company from zero. After enduring deep personal betrayal, he wrote the practical faith-based manual he wished had existed during his darkest season.',
  },
  {
    question: 'What is included in the $24.99 USD digital edition?',
    answer: 'A single one-time payment of $24.99 USD includes the complete PDF eBook, the complete word-for-word MP3 audiobook, instant worldwide access (US, Canada, UK, Australia, New Zealand), and a 30-day money-back guarantee. Printed paperbacks are sold on Amazon (ISBN 979-8-1962543-4-5) and Barnes & Noble.',
  },
]
