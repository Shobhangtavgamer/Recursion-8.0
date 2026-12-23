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
    'btn-sheen bg-gradient-to-b from-[#F5F5F5] to-[#D4D4D4] text-[#050505] border border-white/80 shadow-[0_10px_30px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.8)] hover:brightness-105 hover:shadow-[0_14px_36px_rgba(255,255,255,0.16)]',
  secondary:
    'bg-[#121212]/94 text-[#F5F5F5] border border-white/24 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] hover:border-white/55 hover:bg-[#1C1C1C]',
  crimson:
    'btn-sheen bg-gradient-to-b from-[#262626] to-[#111111] text-[#F5F5F5] border border-white/35 shadow-[0_10px_28px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.14)] hover:border-white/65 hover:bg-[#2A2A2A]',
  ghost:
    'bg-transparent text-[#A3A3A3] border border-transparent hover:text-[#F5F5F5] hover:border-white/22 hover:bg-[#171717]/80',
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
