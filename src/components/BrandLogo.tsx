import { BRAND_CONFIG } from '../data/salonData';

/* ============================================================================
   REUSABLE SVG LOGO COMPONENT
   To replace this inline SVG with your own logo file (PNG, SVG, or WebP):
   1. Place your logo file in /public/logo-dark.svg and /public/logo-light.svg
   2. Swap the <svg> block below with:
      <img src={variant === 'light' ? '/logo-light.svg' : '/logo-dark.svg'} alt={BRAND_CONFIG.name} className="h-9 w-auto" />
   ============================================================================ */

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
}

export function BrandLogo({ variant = 'dark', compact = false }: BrandLogoProps) {
  const primaryColor = variant === 'light' ? '#FBF4EE' : '#2B1B17';
  const accentColor = variant === 'light' ? '#EFD9C3' : '#C2185B';
  const subTextColor = variant === 'light' ? '#EFD9C3' : '#7C6D68';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <svg
        width="36"
        height="36"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Oval Hand Mirror */}
        <ellipse
          cx="21"
          cy="19"
          rx="11"
          ry="14"
          stroke={primaryColor}
          strokeWidth="2.2"
        />
        <ellipse
          cx="21"
          cy="19"
          rx="7.5"
          ry="10.2"
          stroke={accentColor}
          strokeWidth="1"
          strokeOpacity="0.65"
        />
        {/* Mirror Handle */}
        <path
          d="M21 33V43.5"
          stroke={primaryColor}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Fine Makeup Brush Crossing Accent */}
        <path
          d="M31.5 39L38.5 20.5"
          stroke={primaryColor}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M38.5 20.5C39.2 18.2 41.2 16.5 41.8 14.5C39.8 15.1 38 17.1 37.3 19.8L38.5 20.5Z"
          fill={accentColor}
        />
        {/* Small Signature Sparkle */}
        <path
          d="M35.5 7L36.7 10.1L39.8 11.3L36.7 12.5L35.5 15.6L34.3 12.5L31.2 11.3L34.3 10.1L35.5 7Z"
          fill={accentColor}
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className="font-display text-lg sm:text-xl font-semibold tracking-tight whitespace-nowrap"
          style={{ color: primaryColor }}
        >
          {BRAND_CONFIG.name}
        </span>
        {!compact && (
          <span
            className="text-[10px] tracking-[0.18em] uppercase font-sans font-medium mt-0.5 whitespace-nowrap"
            style={{ color: subTextColor }}
          >
            Salon &amp; Bridal Atelier
          </span>
        )}
      </span>
    </span>
  );
}
