import type { FaqCategory, FaqItem } from '../types/hackathon';

export const FAQ_CATEGORIES: FaqCategory[] = [
  'All',
  'Participation',
  'Logistics',
  'Judging & IP',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'who-can-participate',
    category: 'Participation',
    question: 'Who is eligible to enter Recursion 8.0?',
    answer:
      'Recursion 8.0 welcomes undergraduate and postgraduate students, recent graduates, and independent builders. Whether you specialize in systems engineering, machine learning, security, or product design, you are invited to apply.',
  },
  {
    id: 'team-size-solo',
    category: 'Participation',
    question: 'What is the guild size limit, and can I register solo?',
    answer:
      'Guilds consist of 2 to 4 builders. If you do not yet have a full squad, select "Solo Builder" during registration—you will be invited to our pre-event Guild Matching Assembly inside Discord to unite with complementary teammates before check-in.',
  },
  {
    id: 'cost-provisions',
    category: 'Logistics',
    question: 'Is there a registration fee, and what is provided on-site?',
    answer:
      'Entry is completely free for all shortlisted builders. Inside the Citadel, you receive all meals, midnight coffee & snacks, high-speed redundant Wi-Fi, dedicated power strips, quiet rest zones, and partner cloud compute credits.',
  },
  {
    id: 'switch-houses',
    category: 'Participation',
    question: 'Can our guild change its Fantasy House track after registering?',
    answer:
      'Yes. Your registration House indicates your primary interest so we can allocate mentors and cloud grants accurately. You may finalize or pivot your House allegiance up until Hour 6 of the hackathon.',
  },
  {
    id: 'what-to-bring',
    category: 'Logistics',
    question: 'What should our team bring to the Citadel?',
    answer:
      'Bring a valid government or university photo ID, your laptop, chargers, any specialty microcontrollers or hardware peripherals your build requires, and a light layer for late-night hacking sessions.',
  },
  {
    id: 'judging-criteria',
    category: 'Judging & IP',
    question: 'How does Trial by Demo judging work?',
    answer:
      'Projects are evaluated strictly on live working demonstrations—not slide decks. House Judges score across four weighted pillars: Technical Execution (35%), Originality & Problem Depth (25%), Resilience & Architecture (20%), and User Experience & Craft (20%).',
  },
  {
    id: 'code-originality-ip',
    category: 'Judging & IP',
    question: 'Who owns the code and intellectual property we build?',
    answer:
      'Your guild retains 100% ownership of everything you create. Open-source libraries, public APIs, and boilerplate CLIs are welcome, provided all core project code and design work are written fresh during the 36-hour hackathon window.',
  },
  {
    id: 'code-of-conduct',
    category: 'Logistics',
    question: 'What standards of conduct govern the event?',
    answer:
      'Recursion 8.0 enforces a strict Code of Conduct ensuring a respectful, harassment-free, and inclusive engineering environment across all physical halls and online channels. Dedicated Citadel stewards are reachable 24/7 on-site.',
  },
];
