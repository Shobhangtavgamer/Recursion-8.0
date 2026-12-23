import type { SVGProps } from 'react';

interface BrandCrestProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

/**
 * Original Recursion 8.0 forged-shield heraldic crest in Deep Midnight Navy, Ice Cyan & Violet.
 * Geometric diamond forge + iron-indigo shield silhouette (Zero gold, zero circles).
 */
export function BrandCrest({ size = 36, className = '', ...props }: BrandCrestProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Outer Shield Frame */}
      <path
        d="M24 3L41 11.2V25.5C41 35.1 33.9 42.1 24 45C14.1 42.1 7 35.1 7 25.5V11.2L24 3Z"
        fill="#0F0F0F"
        stroke="#E5E5E5"
        strokeWidth="1.5"
      />
      {/* Inner Architectural Fillet */}
      <path
        d="M24 7.5L36.5 13.5V25C36.5 32.3 31.2 37.8 24 40.3C16.8 37.8 11.5 32.3 11.5 25V13.5L24 7.5Z"
        stroke="#8A8A8A"
        strokeOpacity="0.6"
        strokeWidth="1"
      />
      {/* Forged Core Diamond */}
      <path
        d="M24 13.5L31.5 20.5L24 27.5L16.5 20.5L24 13.5Z"
        fill="#262626"
        stroke="#F5F5F5"
        strokeWidth="1.2"
      />
      {/* Inner Recursive Diamond */}
      <path
        d="M24 17.5L27.2 20.5L24 23.5L20.8 20.5L24 17.5Z"
        fill="#FFFFFF"
      />
      {/* Forged Blade Axis */}
      <path
        d="M24 27.5V36.5M19.5 32.2H28.5"
        stroke="#D4D4D4"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}
