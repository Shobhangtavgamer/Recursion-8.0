import heroCitadelImg from '../assets/images/hero-citadel.jpg';
import type {
  EventVital,
  HeroVideoConfig,
  InstitutionalAffiliate,
  NavLinkItem,
  OrganizerContact,
} from '../types/hackathon';

/**
 * Single-source configurable event metadata for Recursion 8.0.
 * Confirmed details are populated directly from event instructions & official assets.
 * Unconfirmed fields remain `null` so no dates, years, venues, or sponsors are invented.
 */
export const EVENT_CONFIG = {
  name: 'Recursion 8.0',
  romanTitle: 'Recursion VIII',
  subtitleBadge: 'Game of Codes',
  tagline: 'When Kingdoms Compete, Only the Strongest Ideas Survive.',
  description:
    'A 24-hour flagship hackathon presented by RGIT CodeCell & CESS, where builders unite under five realms of technology to architect enduring software.',

  // Confirmed dates & duration (Section 9)
  datesDisplay: '5–6 March',
  durationDisplay: '24-Hour Hackathon',
  durationHours: 24,

  // Official branding details extracted directly from banner (8x15).webp & invitation.webp
  trustName: 'Manjara Charitable Trust',
  institutionName: 'Rajiv Gandhi Institute of Technology, Mumbai',
  organizersDisplay: 'RGIT CodeCell & CESS',
  prizePoolDisplay: '₹3,00,000',

  // Configurable optional fields (set when officially announced)
  year: null as string | null,
  venueDetail: null as string | null,
  registrationDeadlineDisplay: null as string | null,
  countdownTargetIso: null as string | null,
  contactEmail: null as string | null,
  externalRegistrationUrl: null as string | null,

  // Video-ready hero backdrop configuration (supply licensed/original .webm/.mp4 when available)
  videoBackdrop: {
    mp4: null,
    webm: null,
    poster: heroCitadelImg,
  } satisfies HeroVideoConfig,
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'about', label: 'Proclamation', href: '#about' },
  { id: 'tracks', label: 'Houses', href: '#tracks' },
  { id: 'timeline', label: 'Timeline', href: '#timeline' },
  { id: 'prizes', label: 'Bounties', href: '#prizes' },
  { id: 'participate', label: 'Oath', href: '#participate' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
];

export const HERO_VITALS: EventVital[] = [
  {
    label: 'Event Dates',
    value: EVENT_CONFIG.datesDisplay,
    detail: EVENT_CONFIG.year ? `${EVENT_CONFIG.year} Edition` : 'Official Schedule',
  },
  {
    label: 'Duration',
    value: EVENT_CONFIG.durationDisplay,
    detail: 'Non-Stop Engineering Trial',
  },
  {
    label: 'Prize Pool',
    value: EVENT_CONFIG.prizePoolDisplay,
    detail: 'As Announced on Official Banner',
  },
  {
    label: 'Presented By',
    value: EVENT_CONFIG.organizersDisplay,
    detail: 'RGIT, Mumbai',
  },
];

/**
 * Organizer contacts extracted directly from official banner (8x15).webp.
 */
export const ORGANIZER_CONTACTS: OrganizerContact[] = [
  { name: 'Yug Chapherkar', role: 'Lead, CodeCell', phone: '7020277889' },
  { name: 'Krutika Bhere', role: 'Lead, CodeCell', phone: '9321781063' },
  { name: 'Vedant Paranjape', role: 'President, CESS', phone: '9607055655' },
  { name: 'Sarthak Avhad', role: 'M.D, CESS', phone: '9028717334' },
  { name: 'Janhavi', role: 'VP, CESS', phone: '7021878136' },
];

/**
 * Institutional & academic bodies featured directly on official banner (8x15).webp,
 * paired with their official provided logo assets where available.
 */
export const INSTITUTIONAL_AFFILIATES: InstitutionalAffiliate[] = [
  {
    id: 'rgit',
    name: 'Rajiv Gandhi Institute of Technology, Mumbai',
    shortLabel: 'MCT · Host Institution',
    role: 'Manjara Charitable Trust · Mumbai',
    category: 'host',
    logoId: 'rgit',
  },
  {
    id: 'codecell',
    name: 'RGIT CodeCell',
    shortLabel: 'Organizing Chapter',
    role: 'Official Technical & Coding Cell',
    category: 'organizer',
    logoId: 'codecell',
  },
  {
    id: 'cess',
    name: 'CESS — Computer Engineering Students Society',
    shortLabel: 'Organizing Chapter',
    role: 'Department of Computer Engineering',
    category: 'organizer',
    logoId: 'cess',
  },
  {
    id: 'iic',
    name: "Institution's Innovation Council",
    shortLabel: 'IIC · MoE Initiative',
    role: 'Ministry of Education Initiative',
    category: 'council',
    logoId: 'iic',
  },
  {
    id: 'csi',
    name: 'Computer Society of India',
    shortLabel: 'CSI · Estd. 1965',
    role: 'National Technical Student Chapter',
    category: 'council',
    logoId: 'csi',
  },
  {
    id: 'moe',
    name: "MoE's Innovation Cell",
    shortLabel: 'Government of India',
    role: 'Ministry of Education',
    category: 'council',
  },
  {
    id: 'aicte',
    name: 'All India Council for Technical Education',
    shortLabel: 'AICTE',
    role: 'National Technical Accreditation',
    category: 'council',
  },
];
