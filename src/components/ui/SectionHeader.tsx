interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  headingId: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  headingId,
  className = '',
}: SectionHeaderProps) {
  const alignment =
    align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <div className={`flex flex-col max-w-3xl ${alignment} ${className}`.trim()}>
      <div className="inline-flex items-center gap-3 mb-4">
        <span className="h-px w-6 bg-[#C8A45D]/65" aria-hidden="true" />
        <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#C8A45D]">
          {eyebrow}
        </span>
        {align === 'center' && (
          <span className="h-px w-6 bg-[#C8A45D]/65" aria-hidden="true" />
        )}
      </div>

      <h2
        id={headingId}
        className="font-display font-semibold uppercase tracking-[0.06em] text-[#F2ECE1] leading-[1.12] text-[clamp(1.75rem,3.4vw,3rem)]"
      >
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base sm:text-[17px] leading-[1.7] text-[#BEB6A7] max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
