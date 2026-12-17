import type { PrizeTier, SpecialBounty } from '../types/hackathon';

/**
 * Total prize pool (₹3,00,000) is sourced directly from official banner (8x15).webp.
 * Individual rank splits & track bounties remain `null` (configurable) until officially published.
 */
export const SOVEREIGN_PRIZES: PrizeTier[] = [
  {
    id: 'sovereign-crown',
    rank: '1st',
    title: 'The Sovereign Crown',
    epithet: 'Grand Champion Guild',
    reward: null,
    perks: [
      'Top share of the ₹3,00,000 official prize pool',
      'Recursion VIII Champion Trophy & Certificates of Distinction',
      'Featured spotlight by RGIT CodeCell & CESS',
    ],
  },
  {
    id: 'hand-of-realm',
    rank: '2nd',
    title: 'Hand of the Realm',
    epithet: 'First Runner-Up Guild',
    reward: null,
    perks: [
      'Runner-up share of the ₹3,00,000 official prize pool',
      'Official Recursion VIII Honors & Certificates',
      'Direct mentorship feedback from judging panel',
    ],
  },
  {
    id: 'warden-of-forge',
    rank: '3rd',
    title: 'Warden of the Forge',
    epithet: 'Second Runner-Up Guild',
    reward: null,
    perks: [
      'Third-place share of the ₹3,00,000 official prize pool',
      'Official Recursion VIII Honors & Certificates',
      'Recognition across participating college chapters',
    ],
  },
];

export const SPECIAL_BOUNTIES: SpecialBounty[] = [
  {
    id: 'house-bounties',
    title: 'House Track Distinctions',
    houseTag: 'Houses I – V',
    reward: null,
    description:
      'Standout solutions within each Fantasy House compete for dedicated domain recognition.',
  },
  {
    id: 'rookie-honor',
    title: 'Order of the New Flame',
    houseTag: 'Rising Builders',
    reward: null,
    description:
      'Recognizing impressive technical execution and momentum from emerging student guilds.',
  },
  {
    id: 'design-craft',
    title: 'Artisan Interface Seal',
    houseTag: 'Design & UX Craft',
    reward: null,
    description:
      'Honoring refined interface architecture, accessibility, and cohesive product polish.',
  },
  {
    id: 'builder-provisions',
    title: 'Certificates & Honors',
    houseTag: 'All Shortlisted',
    reward: 'Official Recognition',
    description:
      'Verified participation certificates from RGIT CodeCell & CESS for every competing builder.',
  },
];
