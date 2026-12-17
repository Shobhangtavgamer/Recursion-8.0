import type { EventStat, EventVital, NavLinkItem } from '../types/hackathon';

export const EVENT_META = {
  name: 'Recursion 8.0',
  edition: 'VIII Edition',
  tagline: 'When Kingdoms Compete, Only the Strongest Ideas Survive.',
  subtitle:
    'A 36-hour flagship engineering trial where five Houses of technology forge resilient software, defend their architecture before industry masters, and vie for the Sovereign Crown.',
  datesDisplay: 'Feb 19 – 20, 2027',
  startIso: '2027-02-19T09:00:00+05:30',
  registrationDeadlineDisplay: 'Feb 10, 2027 · 23:59 IST',
  venue: 'The Grand Innovation Citadel · Main Auditorium',
  format: 'In-Person · 36 Hours Continuous',
  prizePoolDisplay: '₹5,00,000+',
  contactEmail: 'council@recursionhackathon.org',
  discordUrl: '#register',
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'about', label: 'Chronicle', href: '#about' },
  { id: 'tracks', label: 'Houses', href: '#tracks' },
  { id: 'timeline', label: 'Timeline', href: '#timeline' },
  { id: 'prizes', label: 'Bounties', href: '#prizes' },
  { id: 'participate', label: 'Oath', href: '#participate' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
];

export const HERO_VITALS: EventVital[] = [
  {
    label: 'The Summoning',
    value: 'Feb 19 – 20, 2027',
    detail: '36 Hours Non-Stop',
  },
  {
    label: 'The Stronghold',
    value: 'Grand Citadel Hall',
    detail: 'In-Person Engineering Arena',
  },
  {
    label: 'The Treasury',
    value: '₹5,00,000+',
    detail: 'Cash, Bounties & Credits',
  },
  {
    label: 'Guild Size',
    value: '2 – 4 Builders',
    detail: '500+ Expected Contenders',
  },
];

export const ABOUT_STATS: EventStat[] = [
  {
    id: 'hours',
    value: 36,
    suffix: 'h',
    label: 'Unbroken Trial',
    caption: 'Continuous engineering from opening horn to final lock.',
  },
  {
    id: 'builders',
    value: 450,
    suffix: '+',
    label: 'Chosen Builders',
    caption: 'Engineers, designers, and researchers selected across guilds.',
  },
  {
    id: 'realms',
    value: 5,
    label: 'Great Houses',
    caption: 'Specialized problem domains with dedicated mentors & bounties.',
  },
  {
    id: 'treasury',
    value: 5,
    prefix: '₹',
    suffix: 'L+',
    label: 'Sovereign Pool',
    caption: 'Direct cash grants, hardware awards, and cloud infrastructure.',
  },
];
