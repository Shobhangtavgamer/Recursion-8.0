import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;

export function ensureGsapRegistered(): void {
  if (!registered && typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
}

export const GSAP_EASE = {
  sovereign: 'power3.out',
  ceremonial: 'power4.out',
  linear: 'none',
} as const;

export const SCROLL_DEFAULTS = {
  start: 'top 84%',
  once: true,
} as const;

export { gsap, ScrollTrigger };
