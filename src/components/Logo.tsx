import React, { useState } from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
  logoSrc?: string;
}

const OFFICIAL_LOGO_PATH = '/assets/aistudio/file_00000000e4a081f58be2d4ada14a87f6_554142a4.png';

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  variant = 'light',
  logoSrc
}) => {
  const [src, setSrc] = useState(logoSrc || OFFICIAL_LOGO_PATH);

  const containerSizes = {
    sm: 'h-9 sm:h-11',
    md: 'h-12 sm:h-14',
    lg: 'h-16 sm:h-20'
  };

  const hasCustomHeight = /\bh-/.test(className);

  return (
    <div
      className={`inline-flex items-center cursor-pointer select-none ${hasCustomHeight ? '' : containerSizes[size]} ${
        variant === 'dark' ? 'bg-white rounded-xl px-2.5 py-1 shadow-sm' : ''
      } ${className}`}
    >
      <img
        src={src}
        alt="A Lodge Zambia Official Logo"
        onError={() => {
          if (src !== '/alodge-zambia-logo-official.png') {
            setSrc('/alodge-zambia-logo-official.png');
          }
        }}
        className="h-full w-auto object-contain"
      />
    </div>
  );
};
