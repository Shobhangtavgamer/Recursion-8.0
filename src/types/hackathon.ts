export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface EventVital {
  label: string;
  value: string;
  detail: string;
}

export interface OrganizerContact {
  name: string;
  role: string;
  phone: string;
}

export interface HeroVideoConfig {
  mp4: string | null;
  webm: string | null;
  poster: string;
}

export interface VenueLocationConfig {
  name: string;
  /** Complete street address lines; keep null until officially confirmed */
  addressLines: string[] | null;
  /** Optional hall/auditorium/building note; keep null until confirmed */
  hallDetail: string | null;
  /** Optional exact coordinates; keep null until officially confirmed */
  coordinates: { lat: number; lng: number } | null;
  /** Query string built strictly from confirmed institution name (used when coordinates are null) */
  mapsQuery: string;
}

export type OfficialLogoId = 'rgit' | 'codecell' | 'cess';

export interface InstitutionalAffiliate {
  id: string;
  name: string;
  shortLabel: string;
  role: string;
  category: 'host' | 'organizer';
  logoId: OfficialLogoId;
}

export type HouseSigilId =
  | 'agentic-ai'
  | 'smart-mumbai'
  | 'fintech'
  | 'healthtech'
  | 'open-innovation';

export interface HouseTrack {
  id: HouseSigilId;
  code: string;
  houseName: string;
  realmTitle: string;
  motto: string;
  emblemName: string;
  accentHex: string;
  /** Optional configurable bounty; displays "Track Bounty · TBA" when null */
  bounty: string | null;
  summary: string;
  lore: string;
  problemThemes: string[];
  recommendedStack: string[];
}

export interface TimelinePhase {
  id: string;
  numeral: string;
  dayLabel: string;
  timeWindow: string;
  title: string;
  subtitle: string;
  description: string;
  status: 'upcoming' | 'highlight' | 'finale';
}

export interface PrizeTier {
  id: string;
  rank: '1st' | '2nd' | '3rd';
  title: string;
  epithet: string;
  /** Optional configurable amount; displays "To Be Announced" when null */
  reward: string | null;
  perks: string[];
}

export interface SpecialBounty {
  id: string;
  title: string;
  houseTag: string;
  reward: string | null;
  description: string;
}

export interface ParticipationStep {
  numeral: string;
  title: string;
  subtitle: string;
  description: string;
  metric: string;
}

export interface SponsorItem {
  id: string;
  name: string;
  monogram: string;
  descriptor: string;
  tier: 'crown' | 'high-house' | 'guild';
  logoUrl?: string;
  website?: string;
}

export type FaqCategory = 'All' | 'Participation' | 'Logistics' | 'Judging & IP';

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'All'>;
  question: string;
  answer: string;
}

export interface RegistrationPayload {
  fullName: string;
  email: string;
  organization: string;
  participationType: 'guild' | 'solo';
  teamName: string;
  teamSize: '1' | '2' | '3' | '4';
  preferredHouse: HouseSigilId;
  portfolioUrl: string;
  agreedToRules: boolean;
  /** Anti-bot honeypot field (must remain empty) */
  websiteSeal: string;
}
