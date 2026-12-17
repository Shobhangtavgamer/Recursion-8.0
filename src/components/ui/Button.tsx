import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'crimson' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ActionButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type LinkButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ActionButtonProps | LinkButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'btn-sheen bg-gradient-to-b from-[#DFC078] via-[#C8A45D] to-[#9E7D3E] text-[#070709] border border-[#E3C580]/60 shadow-[0_10px_28px_rgba(200,164,93,0.22),inset_0_1px_0_rgba(255,248,225,0.45)] hover:brightness-105 active:translate-y-[1px]',
  secondary:
    'bg-[#12141B]/85 text-[#F2ECE1] border border-[#C8A45D]/38 shadow-[inset_0_1px_0_rgba(227,197,128,0.12)] hover:border-[#E3C580]/75 hover:bg-[#191C26] active:translate-y-[1px]',
  crimson:
    'btn-sheen bg-gradient-to-b from-[#A8242C] to-[#74151B] text-[#F2ECE1] border border-[#C43138]/55 shadow-[0_10px_28px_rgba(143,29,36,0.34),inset_0_1px_0_rgba(255,210,210,0.18)] hover:brightness-110 active:translate-y-[1px]',
  ghost:
    'bg-transparent text-[#BEB6A7] border border-transparent hover:text-[#F2ECE1] hover:border-[#C8A45D]/25 hover:bg-[#161820]/60',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs tracking-[0.14em]',
  md: 'px-6 py-3 text-xs sm:text-[13px] tracking-[0.15em]',
  lg: 'px-7 py-3.5 sm:px-8 sm:py-4 text-[13px] tracking-[0.16em]',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2.5 rounded-[3px] font-display font-semibold uppercase whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer disabled:opacity-50 disabled:pointer-events-none';

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim();

  if ('href' in rest && typeof rest.href === 'string') {
    const { href, ...anchorRest } = rest;
    return (
      <a href={href} className={classes} {...anchorRest}>
        {children}
      </a>
    );
  }

  const buttonRest = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      type={buttonRest.type ?? 'button'}
      className={classes}
      {...buttonRest}
    >
      {children}
    </button>
  );
}
