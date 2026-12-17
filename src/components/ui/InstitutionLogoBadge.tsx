import rgitLogoImg from '../../assets/images/Rajiv Gandhi Institute of Technology, Mumbai.jpg';
import codecellLogoImg from '../../assets/images/rgit_codecell_logo.webp';
import cessLogoImg from '../../assets/images/cess.webp';
import csiLogoImg from '../../assets/images/csi_logo.webp';
import iicLogoImg from "../../assets/images/Institution's Innovation Council.webp";
import type { OfficialLogoId } from '../../types/hackathon';

interface LogoSpec {
  src: string;
  alt: string;
  /** True when the source asset has a solid white background that should blend seamlessly into parchment */
  multiplyWhiteBg: boolean;
  /** Subtle optical scale so wide wordmarks inside square canvases feel visually balanced */
  opticalScaleClass: string;
  /** Padding inside the parchment seal plate */
  paddingClass: string;
  /** Slight contrast/saturation refinement for low-res JPEG college crest */
  filterClass: string;
}

const LOGO_SPECS: Record<OfficialLogoId, LogoSpec> = {
  rgit: {
    src: rgitLogoImg,
    alt: 'Rajiv Gandhi Institute of Technology, Mumbai official emblem',
    multiplyWhiteBg: true,
    opticalScaleClass: 'scale-[1.03]',
    paddingClass: 'p-1.5 sm:p-2',
    filterClass: 'contrast-[1.07] saturate-[1.06]',
  },
  codecell: {
    src: codecellLogoImg,
    alt: 'RGIT CodeCell official logo',
    multiplyWhiteBg: true,
    opticalScaleClass: 'scale-[1.18]',
    paddingClass: 'px-2.5 py-1.5',
    filterClass: 'contrast-[1.08]',
  },
  cess: {
    src: cessLogoImg,
    alt: 'CESS — Computer Engineering Students Society official logo',
    multiplyWhiteBg: false,
    opticalScaleClass: 'scale-[1.16]',
    paddingClass: 'px-2.5 py-1.5',
    filterClass: 'contrast-[1.04]',
  },
  csi: {
    src: csiLogoImg,
    alt: 'Computer Society of India official seal',
    multiplyWhiteBg: false,
    opticalScaleClass: 'scale-100',
    paddingClass: 'p-1.5',
    filterClass: 'contrast-[1.04]',
  },
  iic: {
    src: iicLogoImg,
    alt: "Institution's Innovation Council official logo",
    multiplyWhiteBg: true,
    opticalScaleClass: 'scale-[1.16]',
    paddingClass: 'px-2 py-1.5',
    filterClass: 'contrast-[1.05] saturate-[1.05]',
  },
};

type BadgeSize = 'xs' | 'sm' | 'md' | 'lg';
type BadgeShape = 'square' | 'wide';

interface InstitutionLogoBadgeProps {
  logoId: OfficialLogoId;
  size?: BadgeSize;
  shape?: BadgeShape;
  className?: string;
}

const SIZE_CLASSES: Record<BadgeShape, Record<BadgeSize, string>> = {
  square: {
    xs: 'h-10 w-10',
    sm: 'h-12 w-12',
    md: 'h-16 w-16 sm:h-[72px] sm:w-[72px]',
    lg: 'h-24 w-24 sm:h-28 sm:w-28',
  },
  wide: {
    xs: 'h-10 w-24',
    sm: 'h-12 w-28 sm:w-32',
    md: 'h-16 w-36 sm:h-[72px] sm:w-44',
    lg: 'h-20 w-44 sm:h-24 sm:w-52',
  },
};

/**
 * Museum-grade antique-parchment medallion frame calibrated for institutional & chapter logos.
 * Uses subtle `mix-blend-multiply` on solid-white JPEG/WebP assets so white backgrounds melt
 * seamlessly into warm antique parchment (#F6F1E6) with zero harsh white cutout boxes.
 */
export function InstitutionLogoBadge({
  logoId,
  size = 'md',
  shape = 'square',
  className = '',
}: InstitutionLogoBadgeProps) {
  const spec = LOGO_SPECS[logoId];
  const isCollegeCrest = logoId === 'rgit';

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-[4px] border bg-gradient-to-b from-[#FAF6EE] to-[#EFE7D8] shadow-[inset_0_1px_0_rgba(255,255,255,0.8),inset_0_-1px_4px_rgba(126,102,56,0.2),0_10px_28px_rgba(0,0,0,0.55)] flex items-center justify-center ${
        isCollegeCrest
          ? 'border-[#C8A45D]/75 ring-1 ring-[#8F1D24]/25'
          : 'border-[#C8A45D]/48'
      } ${SIZE_CLASSES[shape][size]} ${spec.paddingClass} ${className}`.trim()}
    >
      {/* Subtle Inner Etched Gold Frame */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[2px] rounded-[2px] border border-[#C8A45D]/28"
      />

      <img
        src={spec.src}
        alt={spec.alt}
        loading="lazy"
        decoding="async"
        className={`relative z-10 h-full w-full object-contain select-none ${
          spec.multiplyWhiteBg ? 'mix-blend-multiply' : ''
        } ${spec.opticalScaleClass} ${spec.filterClass}`.trim()}
      />
    </div>
  );
}
