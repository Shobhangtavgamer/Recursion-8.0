import type { ParticipationStep } from '../types/hackathon';

export const PARTICIPATION_STEPS: ParticipationStep[] = [
  {
    numeral: 'I',
    title: 'Forge Your Guild',
    subtitle: 'Team Formation',
    description:
      'Assemble a balanced squad of engineers, designers, and problem solvers—or apply solo to connect with teammates ahead of check-in.',
    metric: '2 – 4 Builders',
  },
  {
    numeral: 'II',
    title: 'Swear the Oath',
    subtitle: 'Online Application',
    description:
      'Submit your guild roster, choose your primary Fantasy House domain, and link your GitHub or portfolio work for council review.',
    metric: 'Shortlisting Phase',
  },
  {
    numeral: 'III',
    title: 'Enter the Citadel',
    subtitle: '5–6 March · 24 Hours',
    description:
      'Check in on 5 March and build a working, original prototype across 24 unbroken hours alongside mentors and faculty advisors.',
    metric: '24-Hour Hackathon',
  },
  {
    numeral: 'IV',
    title: 'Defend Your Craft',
    subtitle: 'Live Trial by Demo',
    description:
      'Demonstrate your live project before judges on 6 March and compete for honors from the ₹3,00,000 official prize pool.',
    metric: '100% Builder IP',
  },
];

export const CHARTER_RULES: string[] = [
  'Open to passionate student builders and technologists ready to ship in 24 hours.',
  'All core project code and design assets must be created fresh during the 5–6 March hackathon window.',
  'Teams present live working demonstrations directly to judges during Trial by Demo.',
  'Builders retain full intellectual property rights to the projects they create.',
];
