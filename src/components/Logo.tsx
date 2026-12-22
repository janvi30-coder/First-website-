import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Text-only USBG wordmark displaying "USBG" with "COMPOSITE SOLUTIONS" below.
 */
export const Logo: React.FC<LogoProps> = ({ variant = 'dark' }) => {
  const titleColor = variant === 'light' ? 'text-white' : 'text-[#0B2545]';
  const subColor = variant === 'light' ? 'text-white/80' : 'text-[#C8102E]';

  return (
    <span className="inline-flex flex-col leading-none whitespace-nowrap shrink-0 select-none">
      <span
        className={`font-display font-extrabold tracking-tight text-[22px] leading-none ${titleColor}`}
      >
        USBG
      </span>
      <span
        className={`mt-[3px] text-[9px] font-bold tracking-[0.14em] uppercase leading-none ${subColor}`}
      >
        Composite Solutions
      </span>
    </span>
  );
};
