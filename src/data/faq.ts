import type { FaqCategory, FaqItem } from '../types/hackathon';

export const FAQ_CATEGORIES: FaqCategory[] = [
  'All',
  'Participation',
  'Logistics',
  'Judging & IP',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'when-and-how-long',
    category: 'Logistics',
    question: 'When is Recursion 8.0 taking place, and how long is it?',
    answer:
      'Recursion 8.0 (Game of Codes) is a 24-hour hackathon taking place across 5–6 March, organized by RGIT CodeCell & CESS at Rajiv Gandhi Institute of Technology, Mumbai. Detailed reporting times and room allocations will be shared with shortlisted teams.',
  },
  {
    id: 'who-can-participate',
    category: 'Participation',
    question: 'Who is eligible to participate?',
    answer:
      'Student developers, designers, and engineers passionate about building working prototypes in 24 hours are welcome to apply. Detailed eligibility guidelines are confirmed in the official participant briefing.',
  },
  {
    id: 'team-size-solo',
    category: 'Participation',
    question: 'What is the guild size, and can I apply solo?',
    answer:
      'Guilds typically consist of 2 to 4 members. If you do not yet have a full team, you can indicate Solo Builder during registration to connect with fellow participants ahead of kickoff.',
  },
  {
    id: 'switch-houses',
    category: 'Participation',
    question: 'Can our team refine its House track selection?',
    answer:
      'Yes. Your registration House indicates your primary area of interest so mentors can prepare accordingly. Final problem-statement alignment is confirmed at event kickoff.',
  },
  {
    id: 'what-to-bring',
    category: 'Logistics',
    question: 'What should participants bring on 5–6 March?',
    answer:
      'Bring a valid college/government photo ID, your laptop, chargers, any specialty hardware components your prototype requires, and essentials for an overnight 24-hour build.',
  },
  {
    id: 'judging-criteria',
    category: 'Judging & IP',
    question: 'How are projects evaluated during Trial by Demo?',
    answer:
      'Guilds are judged on working live prototypes rather than slide decks alone—evaluating technical execution, originality, system resilience, and user experience.',
  },
  {
    id: 'code-originality-ip',
    category: 'Judging & IP',
    question: 'Who owns the code built during the 24-hour hackathon?',
    answer:
      'Your guild retains ownership of the project you create. Open-source packages and public APIs are permitted, provided all core application code and designs are built fresh during the 24-hour window.',
  },
  {
    id: 'contact-organizers',
    category: 'Logistics',
    question: 'How can we contact the Recursion 8.0 organizing team?',
    answer:
      'You can reach the RGIT CodeCell & CESS leads listed on the official event banner and in the support card beside this FAQ for any team, logistics, or partnership questions.',
  },
];
