import {
  useRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { useReducedMotion } from '../../lib/animations/useReducedMotion';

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
    'btn-sheen bg-gradient-to-b from-[#E5C880] via-[#C9A45C] to-[#9E7D3E] text-[#090A0D] border border-[#E3C580]/65 shadow-[0_10px_28px_rgba(201,164,92,0.24),inset_0_1px_0_rgba(255,248,225,0.48)] hover:brightness-105 hover:shadow-[0_14px_34px_rgba(201,164,92,0.34),inset_0_1px_0_rgba(255,248,225,0.55)]',
  secondary:
    'bg-[#13151D]/88 text-[#F2ECE1] border border-[#C9A45C]/38 shadow-[inset_0_1px_0_rgba(227,197,128,0.12)] hover:border-[#E3C580]/78 hover:bg-[#1B1E29]',
  crimson:
    'btn-sheen bg-gradient-to-b from-[#96333C] to-[#682127] text-[#F2ECE1] border border-[#B63842]/55 shadow-[0_10px_28px_rgba(118,43,50,0.36),inset_0_1px_0_rgba(255,210,210,0.18)] hover:brightness-110',
  ghost:
    'bg-transparent text-[#D6C9AC] border border-transparent hover:text-[#F2ECE1] hover:border-[#C9A45C]/25 hover:bg-[#17191F]/60',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs tracking-[0.14em]',
  md: 'px-6 py-3 text-xs sm:text-[13px] tracking-[0.15em]',
  lg: 'px-7 py-3.5 sm:px-8 sm:py-4 text-[13px] tracking-[0.16em]',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2.5 rounded-[3px] font-display font-semibold uppercase whitespace-nowrap transition-[transform,filter,background-color,border-color,box-shadow,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer disabled:opacity-50 disabled:pointer-events-none will-change-transform';

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const prefersReduced = useReducedMotion();
  const elRef = useRef<HTMLElement>(null);
  const enableMagnetic = !prefersReduced && (variant === 'primary' || variant === 'crimson');

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (!enableMagnetic || !elRef.current) return;
    const rect = elRef.current.getBoundingClientRect();
    const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    elRef.current.style.transform = `translate3d(${(relX * 4).toFixed(2)}px, ${(
      relY * 3
    ).toFixed(2)}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!elRef.current) return;
    elRef.current.style.transform = 'translate3d(0, 0, 0)';
  };

  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim();

  if ('href' in rest && typeof rest.href === 'string') {
    const { href, onMouseMove, onMouseLeave, ...anchorRest } = rest;
    return (
      <a
        ref={(node) => {
          elRef.current = node;
        }}
        href={href}
        className={classes}
        onMouseMove={(e) => {
          handleMouseMove(e);
          onMouseMove?.(e);
        }}
        onMouseLeave={(e) => {
          handleMouseLeave();
          onMouseLeave?.(e);
        }}
        {...anchorRest}
      >
        {children}
      </a>
    );
  }

  const { onMouseMove, onMouseLeave, ...buttonRest } =
    rest as ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <button
      ref={(node) => {
        elRef.current = node;
      }}
      type={buttonRest.type ?? 'button'}
      className={classes}
      onMouseMove={(e) => {
        handleMouseMove(e);
        onMouseMove?.(e);
      }}
      onMouseLeave={(e) => {
        handleMouseLeave();
        onMouseLeave?.(e);
      }}
      {...buttonRest}
    >
      {children}
    </button>
  );
}
