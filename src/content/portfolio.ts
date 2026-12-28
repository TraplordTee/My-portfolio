/**
 * All portfolio copy lives here. Edit this file to update the site.
 *
 * Media slots: set `src` to a file in /public/img (e.g. '/img/roqqu-anniversary.jpg'),
 * a video file (e.g. '/video/launch.mp4'), or a YouTube/Vimeo embed URL.
 * Leave `media` as [] when a case study has no visuals yet.
 *
 * Links: set `url` to an outbound link. Leave `links` as [] when there are none.
 */

export type MediaType = 'image' | 'video' | 'screenshot' | 'embed'

export interface MediaSlot {
  type: MediaType
  src: string
  caption: string
  /** Frame shape. Defaults to 4:3; use 'square' for 1:1 social creatives, 'portrait' for phone photos. */
  aspect?: 'square' | 'portrait'
}

export interface OutboundLink {
  label: string
  url: string
}

export interface Metric {
  value: string
  label: string
}

export interface CaseStudy {
  id: string
  brand: string
  tags: string
  period: string
  headline: string
  metrics: Metric[]
  sections: { title: string; body: string }[]
  media: MediaSlot[]
  links: OutboundLink[]
}

export const profile = {
  name: 'Adetola Adebiyi',
  credential: 'MBA',
  title: 'Senior Digital Marketing Manager',
  subtitle: 'Product Marketing · FinTech · Web3',
  headline:
    'I find the people who need your product most, then build the campaigns that turn them into users.',
  subhead:
    'Go-to-market, acquisition and content strategy for fintech, crypto and healthtech products in emerging markets.',
  location: 'Lagos, Nigeria · Open to remote',
  email: 'adebiyiadetola1@gmail.com',
  linkedin:
    'https://www.linkedin.com/in/adetola-adebiyi-mba-product-marketing/',
  /** Replace with a Calendly / Cal.com link when ready. */
  bookCallUrl:
    'mailto:adebiyiadetola1@gmail.com?subject=Let%27s%20talk%20growth',
  resumeUrl: '/Adetola-Adebiyi-Resume.pdf',
  portrait: '/img/adetola-portrait-studio.jpg',
}

/** Brands shown in the hero marquee. Add a `logo` path in /public/img to swap text for a logo. */
export const brands: { name: string; logo?: string }[] = [
  { name: 'Roqqu' },
  { name: 'Roqqu Web3 Wallet' },
  { name: 'Creative Intelligence Group' },
  { name: 'Lifestores Healthcare' },
  { name: 'Anambra Web3 Conference' },
]

export const pillars = [
  {
    num: '01',
    title: 'Go-to-market & launches',
    body: 'Turning business goals into launch plans, from positioning and messaging through to campaigns, events and partnership announcements.',
  },
  {
    num: '02',
    title: 'Acquisition & growth',
    body: 'Performance marketing, influencer and community programmes that bring in users who stay. Built around funnels I can measure.',
  },
  {
    num: '03',
    title: 'Content & retention',
    body: 'Social calendars, video scripts, blogs and newsletters, plus product-led retention messaging that brings users back.',
  },
]

export const highlights: Metric[] = [
  { value: '12k+', label: 'New Web3 wallets generated in 2026 YTD' },
  { value: '500+', label: 'Affiliate pharmacies onboarded via GTM' },
  { value: '5k+', label: 'Instagram followers added in one quarter' },
]

export const caseStudies: CaseStudy[] = [
  {
    id: 'roqqu-anniversary',
    brand: 'Roqqu',
    tags: 'Retention / Lifecycle / Campaign',
    period: 'July 2026',
    headline:
      'Turned Roqqu’s 7th anniversary into a 30-day retention strategy that drove $4,000+ in transaction volume, a 10x return on under ₦500,000 in spend.',
    metrics: [
      { value: '10x', label: 'Return on campaign spend' },
      { value: '$4k+', label: 'Transaction volume driven' },
      { value: '<₦500k', label: 'Total campaign spend' },
    ],
    sections: [
      {
        title: 'The brief',
        body: 'Use the anniversary to bring existing users back into the app and keep them transacting, rather than run a one-off celebration that spikes sign-ups and fades.',
      },
      {
        title: 'What I did',
        body: 'Designed the campaign as a retention loop, not a giveaway. Rewards were earned through repeat in-app activity across the 30 days, so each qualifying transaction moved a user closer to the next reward tier and gave them a reason to return. I owned the strategy, content calendar, creative direction and channel plan, and kept reward costs tied to the activity they generated.',
      },
      {
        title: 'The impact',
        body: '$4,000+ in transaction volume during the campaign window on a budget of less than ₦500,000, roughly a 10x return, with re-engagement coming from the existing user base rather than paid acquisition.',
      },
    ],
    media: [
      {
        type: 'image',
        src: '/img/roqqu-anniversary-at7.jpg',
        caption: 'Anniversary campaign key visual',
        aspect: 'square',
      },
    ],
    links: [
      {
        label: 'Launch announcement',
        url: 'https://x.com/roqqupay/status/2074875113682489620?WB=9Qdi34A7b-_L_trAHkw&s=20',
      },
    ],
  },
  {
    id: 'roqqu-wallet',
    brand: 'Roqqu',
    tags: 'Web3 / Product Marketing / GTM',
    period: '2025 — Present',
    headline:
      'Drove 12k+ new non-custodial wallets and 30k+ in transaction volume, and helped bring native staking to the Web3 wallet.',
    metrics: [
      { value: '12k+', label: 'New Web3 wallets in 2026 YTD' },
      { value: '30k+', label: 'Transaction volume driven' },
      { value: '1', label: 'Staking partner integrated (Everstake)' },
    ],
    sections: [
      {
        title: 'The brief',
        body: 'Grow adoption of Roqqu’s non-custodial Web3 wallet across the Brand Communications and Blockchain divisions, and build mindshare in emerging markets.',
      },
      {
        title: 'What I did',
        body: 'Ran GTM for high-impact product launches and community initiatives. Worked with the Product team to integrate Everstake’s third-party staking into the wallet. Wrote a PRD for a wallet analytics dashboard so the team could see performance data and learn from it.',
      },
      {
        title: 'The impact',
        body: '12k+ new wallets and 30k+ in transaction volume in 2026 to date, plus a new staking feature to market to holders.',
      },
    ],
    media: [],
    links: [],
  },
  {
    id: 'roqqu-influencer',
    brand: 'Roqqu',
    tags: 'Influencer / Social',
    period: 'Q3 2026',
    headline:
      'Added 5k+ Instagram followers in one quarter with an influencer campaign.',
    metrics: [
      { value: '5k+', label: 'New Instagram followers' },
      { value: 'Q3', label: '2026 campaign window' },
    ],
    sections: [
      {
        title: 'What I did',
        body: 'Planned and ran an influencer programme: creator selection, briefs, scripts and the posting calendar, with monthly social calendars around it to keep the momentum going.',
      },
      {
        title: 'The impact',
        body: 'Grew Roqqu’s Instagram following by 5k+ in Q3 2026.',
      },
    ],
    media: [],
    links: [],
  },
  {
    id: 'roqqu-anambra',
    brand: 'Roqqu',
    tags: 'Events / Activation',
    period: 'November 2026',
    headline:
      'Drove 500+ app downloads in 2 days at the Anambra Web3 Conference 3.0.',
    metrics: [
      { value: '500+', label: 'App downloads' },
      { value: '2', label: 'Days on the ground' },
    ],
    sections: [
      {
        title: 'What I did',
        body: 'Led Roqqu’s brand presence at the conference: booth experience, on-site activation strategy and follow-up communications to turn foot traffic into installs.',
      },
      {
        title: 'The impact',
        body: '500+ Roqqu app downloads over the two-day event.',
      },
    ],
    media: [
      {
        type: 'image',
        src: '/img/anambra-web3-booth.jpg',
        caption: 'Roqqu booth at Anambra Web3 Conference 3.0',
        aspect: 'portrait',
      },
    ],
    links: [],
  },
  {
    id: 'roqqu-osimhen',
    brand: 'Roqqu × Victor Osimhen',
    tags: 'Partnership / PR',
    period: '2026',
    headline:
      'Wrote the campaign plan for Roqqu’s equity partnership announcement with Victor Osimhen.',
    metrics: [
      { value: '360°', label: 'Announcement plan' },
      { value: 'PR', label: 'Social, press & community' },
    ],
    sections: [
      {
        title: 'What I did',
        body: 'Wrote the announcement campaign plan: narrative, phasing, channel mix, content assets and community engagement.',
      },
    ],
    media: [
      {
        type: 'image',
        src: '/img/roqqu-osimhen.jpg',
        caption: 'Sign Up & Win with Victor Osimhen key visual',
        aspect: 'square',
      },
    ],
    links: [],
  },
  {
    id: 'cig-lead-magnet',
    brand: 'Creative Intelligence Group',
    tags: 'Lead Gen / Account Planning',
    period: 'Feb — Jun 2025',
    headline:
      'Ran a psychographics-led lead magnet that drew a tightly targeted audience of 40 and sold 15 programmes in a single webinar.',
    metrics: [
      { value: '40', label: 'Highly targeted attendees' },
      { value: '15', label: 'Programmes sold' },
      { value: '37.5%', label: 'Attendee-to-buyer rate' },
    ],
    sections: [
      {
        title: 'The brief',
        body: 'Fill a webinar with people likely to buy, not just people likely to register.',
      },
      {
        title: 'What I did',
        body: 'Built a lead magnet around consumer psychographics and wrote integrated marketing plans for client projects. I also led development of a gamified climate app that helps users cut their carbon footprint through daily micro-actions, learning content and community.',
      },
      {
        title: 'The impact',
        body: '15 of 40 attendees bought a programme during the webinar.',
      },
    ],
    media: [],
    links: [],
  },
  {
    id: 'lifestores',
    brand: 'Lifestores Healthcare',
    tags: 'SaaS / PLG / GTM',
    period: 'Oct 2020 — Sep 2021',
    headline:
      'Onboarded 500+ affiliate pharmacies to a SaaS marketplace and kept them engaged with a product-led retention plan.',
    metrics: [
      { value: '500+', label: 'Affiliate pharmacies onboarded' },
      { value: '8', label: 'NPS score achieved' },
    ],
    sections: [
      {
        title: 'The problem',
        body: 'A B2B healthtech marketplace needed pharmacies to sign up and keep ordering.',
      },
      {
        title: 'What I did',
        body: 'Ran an integrated GTM with product demos, campaigns, event branding and KOL webinars. Built a product-led growth plan around free trials, in-app notifications, procurement savings, BOGO offers, longer credit terms and priority ordering. Used market intelligence on Africa’s healthtech space to propose feature changes, and handled communications with partner pharmacies, internal teams, investors and regulators.',
      },
      {
        title: 'The impact',
        body: '500+ pharmacies onboarded and an NPS of 8, measured through user interviews, calls and post-purchase reviews.',
      },
    ],
    media: [
      {
        type: 'image',
        src: '/img/lifestores-team.jpg',
        caption: 'With the Lifestores Pharmacy team',
        aspect: 'square',
      },
    ],
    links: [],
  },
]

export const career = [
  {
    company: 'Roqqu',
    period: 'Jun 2025 — Present',
    role: 'Digital Strategist',
    detail: 'Brand Communications & Blockchain divisions',
  },
  {
    company: 'Creative Intelligence Group',
    period: 'Feb 2025 — Jun 2025',
    role: 'Account Planner',
    detail: 'Integrated marketing plans for client projects',
  },
  {
    company: 'Lifestores Healthcare',
    period: 'Oct 2020 — Sep 2021',
    role: 'Product Marketing Manager',
    detail: 'B2B SaaS marketplace for pharmacies',
  },
]

export const skills = [
  'Marketing Strategy',
  'Go-to-Market',
  'Product Marketing',
  'Performance Marketing',
  'Social Media Management',
  'Influencer Marketing',
  'Copywriting',
  'SEO',
  'Content Strategy',
  'Email Newsletters',
  'Generative AI',
  'Retention & PLG',
  'Market Intelligence',
  'PRDs',
  'Stakeholder Comms',
]

export const education = [
  { title: 'MBA, Marketing', org: 'University of Lagos', year: '2022' },
  {
    title: 'BSc. Computer Science & Engineering',
    org: 'Obafemi Awolowo University',
    year: '2014',
  },
  {
    title: 'Product Management',
    org: 'Mind The Product | Pendo.io',
    year: '2026',
  },
  { title: 'AI Python For Beginners', org: 'DeepLearning.AI', year: '2025' },
  {
    title: 'Diploma in Digital Marketing',
    org: 'New Horizon Institute, Lagos',
    year: '2018',
  },
  { title: 'Inbound Certified', org: 'HubSpot Academy', year: '2018' },
  {
    title: 'Certified Associate in Project Management',
    org: 'Project Management Institute',
    year: '2015',
  },
]

/** Recommendations from LinkedIn. `avatar` is a path in /public/img. */
export const testimonials: {
  quote: string
  name: string
  role: string
  context: string
  avatar?: string
}[] = [
  {
    quote:
      'Having worked closely with Adetola across various projects, I’d say that his eye for the smallest of details as well as digital skillset is unmatched. An “SEO god” as I like to refer to him, his knowledge of digital marketing, SEO and all that online marketing encompasses makes him a fantastic digital team lead.',
    name: 'Oluwatoyin A. Mohammed',
    role: 'Tech Marketing & Advertising | Product Marketing for SaaS Startups',
    context: 'Studied together · April 2020',
    avatar: '/img/testimonial-oluwatoyin.jpg',
  },
  {
    quote:
      'A spirited and motivated self-directed professional, Tola is an embodiment of talent, skill and a sharp-witted acumen. He is a genuine expert of digital marketing who creates effective and turnkey solutions that drives growth for businesses.',
    name: 'Hafiz Atanda',
    role: 'Data and AI Consultant | Investor | Founder',
    context: 'Studied together · April 2020',
    avatar: '/img/testimonial-hafiz.jpg',
  },
]
