interface SplitRevealTextProps {
  text: string;
  /** Optional data attribute key applied to each masked word inner span for GSAP targeting */
  wordAttr?: string;
  className?: string;
}

/**
 * Splits a headline into accessible masked word spans (`overflow-hidden` clip wrapper)
 * so GSAP can animate each word rolling cleanly up from its baseline (`yPercent: 115 -> 0`).
 * Screen readers read the original unbroken phrase cleanly via `aria-label`.
 */
export function SplitRevealText({
  text,
  wordAttr = 'data-split-word',
  className = '',
}: SplitRevealTextProps) {
  const words = text.split(' ');

  return (
    <span aria-label={text} className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]"
        >
          <span
            {...{ [wordAttr]: '' }}
            className="inline-block will-change-transform"
          >
            {word}
            {index < words.length - 1 ? '\u00A0' : ''}
          </span>
        </span>
      ))}
    </span>
  );
}
