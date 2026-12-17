import rgitLogoImg from '../../assets/images/Rajiv Gandhi Institute of Technology, Mumbai.jpg';
import codecellLogoImg from '../../assets/images/rgit_codecell_logo.webp';
import cessLogoImg from '../../assets/images/cess.webp';
import type { OfficialLogoId } from '../../types/hackathon';

interface LogoSpec {
  src: string;
  alt: string;
  multiplyWhiteBg: boolean;
  paddingClass: string;
}

const LOGO_SPECS: Record<OfficialLogoId, LogoSpec> = {
  rgit: {
    src: rgitLogoImg,
    alt: 'Rajiv Gandhi Institute of Technology, Mumbai logo',
    multiplyWhiteBg: true,
    paddingClass: 'p-2',
  },
  codecell: {
    src: codecellLogoImg,
    alt: 'RGIT CodeCell logo',
    multiplyWhiteBg: true,
    paddingClass: 'px-3 py-1.5',
  },
  cess: {
    src: cessLogoImg,
    alt: 'CESS — Computer Engineering Students Society logo',
    multiplyWhiteBg: false,
    paddingClass: 'px-3 py-1.5',
  },
};

interface InstitutionLogoBadgeProps {
  logoId: OfficialLogoId;
  className?: string;
}

/**
 * Uniform, uncropped institutional logo plate.
 * Uses consistent dimensions, `object-contain`, and warm parchment backing with
 * `mix-blend-multiply` on white-background assets for seamless integration on obsidian.
 */
export function InstitutionLogoBadge({
  logoId,
  className = '',
}: InstitutionLogoBadgeProps) {
  const spec = LOGO_SPECS[logoId];

  return (
    <div
      className={`relative flex h-[76px] w-[176px] sm:h-[82px] sm:w-[196px] shrink-0 items-center justify-center overflow-hidden rounded-[4px] border border-[#C8A45D]/40 bg-gradient-to-b from-[#F7F2E8] to-[#EDE5D6] shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_10px_26px_rgba(0,0,0,0.48)] ${spec.paddingClass} ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[2px] rounded-[2px] border border-[#C8A45D]/22"
      />
      <img
        src={spec.src}
        alt={spec.alt}
        loading="lazy"
        decoding="async"
        className={`relative z-10 max-h-full max-w-full h-full w-full object-contain select-none ${
          spec.multiplyWhiteBg ? 'mix-blend-multiply' : ''
        }`.trim()}
      />
    </div>
  );
}
