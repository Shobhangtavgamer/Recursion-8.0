import { VIDEO_ASSETS } from '../lib/media/videos';
import type {
  EventVital,
  HeroVideoConfig,
  InstitutionalAffiliate,
  NavLinkItem,
  OrganizerContact,
  VenueLocationConfig,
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
  battleTagline: 'Enter the Realm. Embrace the Unknown.',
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

  // Video-ready hero backdrop configuration wired to verified src/assets/images/trailer.mp4
  videoBackdrop: {
    mp4: VIDEO_ASSETS.chapterOneRealm.mp4,
    webm: VIDEO_ASSETS.chapterOneRealm.webm,
    poster: VIDEO_ASSETS.chapterOneRealm.poster,
  } satisfies HeroVideoConfig,

  // Confirmed host institution for interactive map; full street address & coordinates remain
  // configurable placeholders (null) until officially provided.
  venue: {
    name: 'Rajiv Gandhi Institute of Technology, Mumbai',
    addressLines: null as string[] | null,
    hallDetail: null as string | null,
    coordinates: null as { lat: number; lng: number } | null,
    mapsQuery: 'Rajiv Gandhi Institute of Technology, Mumbai',
  } satisfies VenueLocationConfig,
} as const;

export interface StoryChapter {
  id: string;
  numeral: string;
  label: string;
  href: string;
}

export const STORY_CHAPTERS: StoryChapter[] = [
  { id: 'realm', numeral: 'I', label: 'The Realm', href: '#realm' },
  { id: 'about', numeral: 'II', label: 'Proclamation', href: '#about' },
  { id: 'tracks', numeral: 'III', label: 'Great Houses', href: '#tracks' },
  { id: 'timeline', numeral: 'IV', label: 'Chronicles', href: '#timeline' },
  { id: 'prizes', numeral: 'V', label: 'The Rewards', href: '#prizes' },
  { id: 'participate', numeral: 'VI', label: 'The Gathering', href: '#participate' },
  { id: 'sponsors', numeral: 'VII', label: 'Royal Alliance', href: '#sponsors' },
  { id: 'location', numeral: 'VIII', label: 'Find the Realm', href: '#location' },
];

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'about', label: 'Proclamation', href: '#about' },
  { id: 'tracks', label: 'Houses', href: '#tracks' },
  { id: 'timeline', label: 'Chronicles', href: '#timeline' },
  { id: 'prizes', label: 'Rewards', href: '#prizes' },
  { id: 'participate', label: 'Gathering', href: '#participate' },
  { id: 'location', label: 'Realm Map', href: '#location' },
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
 * Host institution and organizing chapters featured in the unified 3-column showcase.
 */
export const INSTITUTIONAL_AFFILIATES: InstitutionalAffiliate[] = [
  {
    id: 'rgit',
    name: 'Rajiv Gandhi Institute of Technology',
    shortLabel: 'Host Institution',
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
    name: 'CESS',
    shortLabel: 'Organizing Chapter',
    role: 'Computer Engineering Students Society',
    category: 'organizer',
    logoId: 'cess',
  },
];
