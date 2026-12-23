import type { HouseSigilId } from '../../types/hackathon';

interface HouseSigilProps {
  id: HouseSigilId;
  size?: number;
  className?: string;
}

/**
 * 100% original angular geometric heraldic Kingdom sigils for Recursion 8.0 (Zero circles).
 */
export function HouseSigil({ id, size = 44, className = '' }: HouseSigilProps) {
  switch (id) {
    case 'agentic-ai':
      // Kingdom 01 — The Realm of Intelligence (Angular Astrolabe Owl)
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
            strokeOpacity="0.45"
            strokeWidth="1.3"
          />
          <path
            d="M20 19L27 24L32 20L37 24L44 19L41 31L46 38L32 51L18 38L23 31L20 19Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <polygon points="26.5,27 29.5,29.5 26.5,32 23.5,29.5" stroke="currentColor" strokeWidth="1.3" />
          <polygon points="37.5,27 40.5,29.5 37.5,32 34.5,29.5" stroke="currentColor" strokeWidth="1.3" />
          <path d="M32 32.5L34.5 36L32 39.5L29.5 36L32 32.5Z" fill="currentColor" />
          <path d="M24 41H40M28 45H36" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.2" />
        </svg>
      );

    case 'smart-mumbai':
      // Kingdom 02 — The Green Metropolis (Cable-Stayed Sea-Link & Verdant Spire)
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
            points="32,5 55,18 55,46 32,59 9,46 9,18"
            stroke="currentColor"
            strokeOpacity="0.38"
            strokeWidth="1.3"
          />
          <path
            d="M32 11L37 42H27L32 11Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M32 15L14 42M32 21L18 42M32 15L50 42M32 21L46 42"
            stroke="currentColor"
            strokeOpacity="0.7"
            strokeWidth="1.2"
          />
          <path d="M12 42H52" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
          <path d="M18 47L25 45L32 48L39 45L46 47" stroke="currentColor" strokeOpacity="0.75" strokeWidth="1.3" />
        </svg>
      );

    case 'fintech':
      // Kingdom 03 — The Citadel of Value (Angular Vault Monolith & Ledger Axis)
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
            strokeOpacity="0.42"
            strokeWidth="1.3"
          />
          <path
            d="M32 13L46 25L32 51L18 25L32 13Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M32 20L39 27L32 38L25 27L32 20Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <path d="M32 13V51M18 25H46" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2" />
        </svg>
      );

    case 'healthtech':
      // Kingdom 04 — The Sanctuary of Life (Crystalline Alpine Pulse & Diamond Cross)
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
            points="32,6 56,32 32,58 8,32"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeWidth="1.3"
          />
          <path
            d="M28 17H36V28H47V36H36V47H28V36H17V28H28V17Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="miter"
          />
          <path
            d="M21 32H27L30 26L34 38L37 32H43"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </svg>
      );

    case 'open-innovation':
      // Kingdom 05 — The Frontier of Ideas (Suspended Horizon Spire & Shards)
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
            d="M32 8L38 17L32 24L26 17L32 8Z"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="currentColor"
            fillOpacity="0.22"
          />
          <path
            d="M32 24L53 17L45 31L51 36L32 46L13 36L19 31L11 17L32 24Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M23 40L32 56L41 40"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M32 24V56"
            stroke="currentColor"
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />
        </svg>
      );
  }
}
