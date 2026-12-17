import type { TimelinePhase } from '../types/hackathon';

export const TIMELINE_PHASES: TimelinePhase[] = [
  {
    id: 'summoning',
    numeral: 'I',
    dateLabel: 'Jan 15 – Feb 10',
    timeWindow: 'Closes 23:59 IST',
    title: 'The Summoning',
    subtitle: 'Registration & Guild Formation',
    description:
      'Form a guild of 2–4 builders (or apply solo for Guild Matching), choose your primary House allegiance, and submit your engineering dossier.',
    status: 'upcoming',
  },
  {
    id: 'selection',
    numeral: 'II',
    dateLabel: 'Feb 12, 2027',
    timeWindow: '18:00 IST',
    title: 'Council Selection',
    subtitle: 'Shortlist & Cloud Grants Issued',
    description:
      'Accepted guilds receive Citadel passes, private Discord House channels, API credits, and early technical briefing packs from mentors.',
    status: 'upcoming',
  },
  {
    id: 'opening',
    numeral: 'III',
    dateLabel: 'Feb 19, 2027',
    timeWindow: '09:00 – 11:00 IST',
    title: 'Gates of the Citadel Open',
    subtitle: 'Check-In & Opening Assembly',
    description:
      'On-site badge forging, keynote address from the High Council, official track briefings, and the sounding of the opening horn.',
    status: 'upcoming',
  },
  {
    id: 'long-night',
    numeral: 'IV',
    dateLabel: 'Feb 19 – Feb 20',
    timeWindow: '36 Hours Continuous',
    title: 'The Long Night',
    subtitle: 'Relentless Building & Mentor Audits',
    description:
      'Thirty-six unbroken hours of systems design, architecture reviews, midnight hardware/cloud support, and checkpoint evaluations across all five Houses.',
    status: 'highlight',
  },
  {
    id: 'trial',
    numeral: 'V',
    dateLabel: 'Feb 20, 2027',
    timeWindow: '14:00 – 17:30 IST',
    title: 'Trial by Demo',
    subtitle: 'Code Freeze & Technical Judging',
    description:
      'Repositories lock. Guilds demonstrate live deployments directly to House Judges, who audit code quality, scalability, and UX craft to select the Top 10.',
    status: 'upcoming',
  },
  {
    id: 'coronation',
    numeral: 'VI',
    dateLabel: 'Feb 20, 2027',
    timeWindow: '18:30 – 21:00 IST',
    title: 'The Coronation',
    subtitle: 'Grand Hall Finals & Sovereign Awards',
    description:
      'The Top 10 finalist guilds take the main stage before the full assembly. House Bounties, special honors, and the Sovereign Crown are awarded.',
    status: 'finale',
  },
];
