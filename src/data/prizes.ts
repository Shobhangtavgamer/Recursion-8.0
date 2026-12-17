import type { PrizeTier, SpecialBounty } from '../types/hackathon';

export const SOVEREIGN_PRIZES: PrizeTier[] = [
  {
    id: 'sovereign-crown',
    rank: '1st',
    title: 'The Sovereign Crown',
    epithet: 'Grand Champion Guild',
    reward: '₹1,50,000',
    perks: [
      'Direct cash grant transferred to winning guild',
      'Forged Obsidian & Brass Recursion VIII Trophy',
      'Priority partner technical interviews & founder mentorship',
      '₹75,000 in cloud compute & API infrastructure credits',
    ],
  },
  {
    id: 'hand-of-realm',
    rank: '2nd',
    title: 'Hand of the Realm',
    epithet: 'First Runner-Up Guild',
    reward: '₹90,000',
    perks: [
      'Direct cash grant to runner-up guild',
      'Engraved Silver Citadel Medallions for every member',
      'Private architectural review session with Council Masters',
      '₹45,000 in cloud compute & API credits',
    ],
  },
  {
    id: 'warden-of-forge',
    rank: '3rd',
    title: 'Warden of the Forge',
    epithet: 'Second Runner-Up Guild',
    reward: '₹50,000',
    perks: [
      'Direct cash grant to third-place guild',
      'Engraved Antique-Bronze Citadel Medallions',
      'Annual developer tool suite licenses for the team',
      '₹25,000 in cloud compute & API credits',
    ],
  },
];

export const SPECIAL_BOUNTIES: SpecialBounty[] = [
  {
    id: 'house-bounties',
    title: 'Five House Track Victors',
    houseTag: 'Houses I – V',
    reward: '₹50k–₹60k Each',
    description:
      'Top-ranked build in each Fantasy House claims its dedicated domain bounty and banner seal.',
  },
  {
    id: 'rookie-honor',
    title: 'Order of the New Flame',
    houseTag: 'Best First-Timers',
    reward: '₹20,000',
    description:
      'Awarded to the highest-scoring guild composed entirely of first-time hackathon builders.',
  },
  {
    id: 'design-craft',
    title: 'Artisan Interface Seal',
    houseTag: 'Best Design & UX',
    reward: '₹20,000',
    description:
      'Honoring extraordinary interaction design, accessibility, typography, and frontend craft.',
  },
  {
    id: 'builder-provisions',
    title: 'Citadel Provisions',
    houseTag: 'All Finalists',
    reward: 'Swag & Credits',
    description:
      'Limited-edition Recursion 8.0 apparel, hardware perks, meals, and partner sandbox credits.',
  },
];
