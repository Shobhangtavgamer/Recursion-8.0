import type { HouseSigilId } from '../../types/hackathon';

interface HouseSigilProps {
  id: HouseSigilId;
  size?: number;
  className?: string;
}

/**
 * 100% original geometric heraldic House emblems crafted for Recursion 8.0.
 */
export function HouseSigil({ id, size = 44, className = '' }: HouseSigilProps) {
  switch (id) {
    case 'aethelgard':
      // The Silver Owl — AI & Autonomous Systems
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <polygon
            points="32,4 56,18 56,46 32,60 8,46 8,18"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeWidth="1.3"
          />
          <path
            d="M20 19L27 24L32 20L37 24L44 19L41 31L46 38L32 51L18 38L23 31L20 19Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="26.5" cy="29.5" r="2.6" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="37.5" cy="29.5" r="2.6" stroke="currentColor" strokeWidth="1.4" />
          <path d="M32 32.5L34.5 36L32 39.5L29.5 36L32 32.5Z" fill="currentColor" />
          <path d="M24 41H40M28 45H36" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.2" />
        </svg>
      );

    case 'vaelor':
      // The Obsidian Serpent — Security, Cryptography & Web3
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <circle
            cx="32"
            cy="32"
            r="25"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1.3"
          />
          <path
            d="M32 13C42.5 13 49 20 49 29C49 38.5 41.5 45 32 45C24.5 45 19.5 40.5 19.5 34C19.5 28.5 24 24.5 29.5 24.5C34.5 24.5 38 27.8 38 32C38 35.5 35.4 38 32 38"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M32 13L26 16.5L32 19.5L35 16L32 13Z"
            fill="currentColor"
          />
          <path
            d="M32 45V54M26 50L32 54L38 50"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="2.2" fill="currentColor" />
        </svg>
      );

    case 'ironspire':
      // The Forged Anvil — Systems, Cloud & DevTools
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M32 6L54 16V34C54 45.5 44.8 54 32 58C19.2 54 10 45.5 10 34V16L32 6Z"
            stroke="currentColor"
            strokeOpacity="0.38"
            strokeWidth="1.3"
          />
          <path
            d="M32 14V31M25 22L32 14L39 22"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17 31H47L43 37H23L17 31Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M26 37L23 47H41L38 37"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M19 47H45" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'solarix':
      // The Gilded Phoenix — FinTech & Digital Commerce
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M32 8L37 16L32 23L27 16L32 8Z"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="currentColor"
            fillOpacity="0.2"
          />
          <path
            d="M32 23L53 16L45 30L51 35L32 45L13 35L19 30L11 16L32 23Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M23 39L32 56L41 39"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M32 23V56"
            stroke="currentColor"
            strokeOpacity="0.6"
            strokeWidth="1.2"
          />
        </svg>
      );

    case 'verdant':
      // The Crowned Stag — Climate, Health & Civic Tech
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M26 28L18 20L14 11M18 20L12 20M22 24L21 15"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M38 28L46 20L50 11M46 20L52 20M42 24L43 15"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M24 28H40L43 37L32 54L21 37L24 28Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M32 10L34.5 16L32 20L29.5 16L32 10Z"
            fill="currentColor"
          />
          <path
            d="M26 36L32 40L38 36"
            stroke="currentColor"
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />
        </svg>
      );
  }
}
