import type { ParticipationStep } from '../types/hackathon';

export const PARTICIPATION_STEPS: ParticipationStep[] = [
  {
    numeral: 'I',
    title: 'Forge Your Guild',
    subtitle: '2 – 4 Builders',
    description:
      'Assemble a balanced squad of engineers, designers, and problem solvers—or register solo and join our pre-event Guild Matching Assembly.',
    metric: 'Solo & Team Friendly',
  },
  {
    numeral: 'II',
    title: 'Swear the Oath',
    subtitle: 'Online Application',
    description:
      'Submit your guild roster, select your primary Fantasy House allegiance, and share GitHub profiles or past projects before the closing horn.',
    metric: 'Free Entry · Zero Fee',
  },
  {
    numeral: 'III',
    title: 'Enter the Citadel',
    subtitle: '36-Hour Engineering',
    description:
      'Check in on Feb 19, claim API & cloud grants, and architect an original working prototype from scratch with mentor guidance through the night.',
    metric: 'Meals & Wi-Fi Included',
  },
  {
    numeral: 'IV',
    title: 'Defend Your Craft',
    subtitle: 'Live Trial by Demo',
    description:
      'Demonstrate your live deployment to House Judges. Top guilds advance to the Grand Hall finale to claim House Bounties and the Sovereign Crown.',
    metric: '100% Builder IP',
  },
];

export const CHARTER_RULES: string[] = [
  'Open to university students, recent graduates, and independent builders globally.',
  'Zero participation fee—meals, refreshments, workspace, and cloud sandboxes provided.',
  'All production code and design assets must be created fresh during the 36-hour window.',
  'Builders retain 100% intellectual property and open-source rights to everything they forge.',
];
