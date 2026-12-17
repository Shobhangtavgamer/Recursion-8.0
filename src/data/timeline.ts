import type { TimelinePhase } from '../types/hackathon';

/**
 * 24-Hour Hackathon timeline strictly anchored to confirmed 5–6 March dates.
 * Specific clock times remain cleanly configurable without fabricating unconfirmed schedules.
 */
export const TIMELINE_PHASES: TimelinePhase[] = [
  {
    id: 'summoning',
    numeral: 'I',
    dayLabel: 'Pre-Event',
    timeWindow: 'Schedule Announced Soon',
    title: 'The Summoning',
    subtitle: 'Registration & Guild Formation',
    description:
      'Assemble a guild of 2–4 builders (or register solo for matching), select your House allegiance, and submit your team profile.',
    status: 'upcoming',
  },
  {
    id: 'selection',
    numeral: 'II',
    dayLabel: 'Pre-Event',
    timeWindow: 'Shortlist Notification',
    title: 'Council Selection',
    subtitle: 'Shortlisted Guilds & Realm Briefings',
    description:
      'Selected guilds receive official confirmation, onboarding instructions, and pre-event technical briefings ahead of check-in.',
    status: 'upcoming',
  },
  {
    id: 'opening',
    numeral: 'III',
    dayLabel: '5 March · Day I',
    timeWindow: 'Opening Ceremony',
    title: 'Gates of the Citadel Open',
    subtitle: 'Check-In & Inauguration',
    description:
      'On-site verification, opening address by the Faculty Council and organizing leads, problem-track orientation, and kickoff of the 24-hour clock.',
    status: 'upcoming',
  },
  {
    id: 'long-night',
    numeral: 'IV',
    dayLabel: '5–6 March',
    timeWindow: '24 Hours Continuous',
    title: 'The 24-Hour Forge',
    subtitle: 'Unbroken Building & Mentor Audits',
    description:
      'Twenty-four intense hours of architecture, coding, mentor checkpoint reviews, and rapid iteration across all five Fantasy Houses.',
    status: 'highlight',
  },
  {
    id: 'trial',
    numeral: 'V',
    dayLabel: '6 March · Day II',
    timeWindow: 'Code Freeze & Judging',
    title: 'Trial by Demo',
    subtitle: 'Final Submissions & Technical Evaluation',
    description:
      'The 24-hour horn sounds and repositories lock. Guilds present live working prototypes directly before the judging panel.',
    status: 'upcoming',
  },
  {
    id: 'coronation',
    numeral: 'VI',
    dayLabel: '6 March · Day II',
    timeWindow: 'Closing Assembly',
    title: 'The Coronation',
    subtitle: 'Grand Finale & Prize Distribution',
    description:
      'Top guilds pitch before the full assembly, culminating in awards from the ₹3,00,000 prize pool and closing honors.',
    status: 'finale',
  },
];
