import { siteConfig } from '../data/siteConfig';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  layout?: 'horizontal' | 'stacked';
}

/**
 * Replaceable studio logo component.
 * Renders the temporary typographic wordmark for Deguyguy Graphics, or swaps
 * cleanly to a custom logo image once set in src/data/siteConfig.ts.
 */
export function BrandLogo({ variant = 'light', layout = 'horizontal' }: BrandLogoProps) {
  const customSrc =
    variant === 'dark' ? siteConfig.logo.customLogoDarkSrc : siteConfig.logo.customLogoLightSrc;

  if (customSrc) {
    return (
      <img
        src={customSrc}
        alt={siteConfig.businessName}
        referrerPolicy="no-referrer"
        className="h-9 w-auto object-contain"
      />
    );
  }

  const primaryTextColor = variant === 'dark' ? 'text-white' : 'text-[#111827]';
  const secondaryTextColor = variant === 'dark' ? 'text-[#A78BFA]' : 'text-[#6D28D9]';
  const accentRuleColor = variant === 'dark' ? 'bg-[#A78BFA]' : 'bg-[#6D28D9]';

  if (layout === 'stacked') {
    return (
      <span className="inline-flex flex-col items-start select-none leading-none">
        <span className="inline-flex items-baseline gap-1.5">
          <span
            className={`font-display text-2xl font-bold tracking-[-0.03em] ${primaryTextColor}`}
          >
            {siteConfig.logo.mainText}
          </span>
          <span className={`inline-block h-2 w-2 rounded-[2px] ${accentRuleColor}`} aria-hidden="true" />
        </span>
        <span className="mt-1.5 flex items-center gap-2">
          <span className={`h-[1.5px] w-5 ${accentRuleColor}`} aria-hidden="true" />
          <span
            className={`text-[10px] font-semibold tracking-[0.28em] ${secondaryTextColor}`}
          >
            {siteConfig.logo.subText}
          </span>
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <span className={`h-5 w-[3px] rounded-full ${accentRuleColor}`} aria-hidden="true" />
      <span className="inline-flex items-baseline gap-1.5">
        <span
          className={`font-display text-[1.15rem] font-bold tracking-[-0.025em] ${primaryTextColor}`}
        >
          {siteConfig.logo.mainText}
        </span>
        <span
          className={`text-[10px] font-semibold tracking-[0.22em] ${secondaryTextColor}`}
        >
          {siteConfig.logo.subText}
        </span>
      </span>
    </span>
  );
}
