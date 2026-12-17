interface OrnamentDividerProps {
  className?: string;
  accent?: 'gold' | 'crimson';
}

/**
 * Architectural etched hairline divider with central forged diamond ornament.
 */
export function OrnamentDivider({
  className = '',
  accent = 'gold',
}: OrnamentDividerProps) {
  const coreColor = accent === 'crimson' ? '#8F1D24' : '#C8A45D';

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-4 w-full ${className}`.trim()}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C8A45D]/28 to-[#C8A45D]/50" />
      <svg
        width="36"
        height="14"
        viewBox="0 0 36 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M1 7H10M26 7H35"
          stroke="#C8A45D"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <path
          d="M18 1.5L23.5 7L18 12.5L12.5 7L18 1.5Z"
          stroke="#C8A45D"
          strokeOpacity="0.7"
          strokeWidth="1"
          fill="#070709"
        />
        <path d="M18 4.2L20.8 7L18 9.8L15.2 7L18 4.2Z" fill={coreColor} />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C8A45D]/28 to-[#C8A45D]/50" />
    </div>
  );
}
