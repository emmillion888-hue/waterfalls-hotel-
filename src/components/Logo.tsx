import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark' | 'auto';
  showText?: boolean;
  iconOnly?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  variant = 'auto',
  showText = true,
  iconOnly = false,
}) => {
  const containerHeights = {
    sm: 'h-8 sm:h-9',
    md: 'h-10 sm:h-12',
    lg: 'h-14 sm:h-16'
  };

  const svgHeights = {
    sm: 'h-7 sm:h-8',
    md: 'h-9 sm:h-11',
    lg: 'h-13 sm:h-15'
  };

  // Color tokens based on variant
  const isDark = variant === 'dark';

  const ribbon1 = isDark ? '#E5D8D6' : '#3D3332';
  const ribbon2 = isDark ? '#BAA7A5' : '#79615F';
  const ribbon3 = isDark ? '#8A7573' : '#B5A5A4';

  const titleColor = isDark ? '#FFFFFF' : '#1E1E1E';
  const accentColor = '#EE2B47';

  if (iconOnly || !showText) {
    return (
      <div className={`inline-flex items-center group cursor-pointer select-none max-h-full ${containerHeights[size]} ${className}`}>
        <svg
          viewBox="0 0 220 400"
          className={`${svgHeights[size]} w-auto max-h-full transition-transform duration-300 group-hover:scale-105`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Mass View Symbol */}
          <path
            d="M 20 55 L 54 25 L 54 130 C 54 175, 70 215, 68 265 C 66 315, 38 355, -4 385 C 10 360, 32 325, 35 275 C 38 225, 23 175, 20 130 Z"
            fill={ribbon1}
          />
          <path
            d="M 85 55 L 119 25 L 119 130 C 119 175, 135 215, 133 265 C 131 315, 103 355, 61 385 C 75 360, 97 325, 100 275 C 103 225, 88 175, 85 130 Z"
            fill={ribbon2}
          />
          <path
            d="M 150 55 L 184 25 L 184 130 C 184 175, 200 215, 198 265 C 196 315, 168 355, 126 385 C 140 360, 162 325, 165 275 C 168 225, 153 175, 150 130 Z"
            fill={ribbon3}
          />
        </svg>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center group cursor-pointer select-none max-h-full ${containerHeights[size]} ${className}`}>
      <svg
        viewBox="0 0 450 95"
        className={`${svgHeights[size]} w-auto max-h-full transition-transform duration-300 group-hover:scale-105`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Emblem */}
        <g transform="translate(6, 6) scale(0.21)">
          <path
            d="M 140 55 L 174 25 L 174 130 C 174 175, 190 215, 188 265 C 186 315, 158 355, 116 385 C 130 360, 152 325, 155 275 C 158 225, 143 175, 140 130 Z"
            fill={ribbon1}
          />
          <path
            d="M 205 55 L 239 25 L 239 130 C 239 175, 255 215, 253 265 C 251 315, 223 355, 181 385 C 195 360, 217 325, 220 275 C 223 225, 208 175, 205 130 Z"
            fill={ribbon2}
          />
          <path
            d="M 270 55 L 304 25 L 304 130 C 304 175, 320 215, 318 265 C 316 315, 288 355, 246 385 C 260 360, 282 325, 285 275 C 288 225, 273 175, 270 130 Z"
            fill={ribbon3}
          />
        </g>

        {/* Brand Text: MASS VIEW */}
        <text
          x="88"
          y="49"
          fontFamily="'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
          fontWeight="800"
          fontSize="30"
          fill={titleColor}
          letterSpacing="0.5px"
        >
          MASS VIEW
        </text>

        {/* Subtitle: — LODGE & CONFERENCES — */}
        <line x1="90" y1="68" x2="115" y2="68" stroke={accentColor} strokeWidth="2" strokeLinecap="round" />
        <text
          x="122"
          y="72"
          fontFamily="'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
          fontWeight="700"
          fontSize="10.5"
          fill={accentColor}
          letterSpacing="2.5px"
        >
          LODGE & CONFERENCES • LUSAKA
        </text>
        <line x1="390" y1="68" x2="415" y2="68" stroke={accentColor} strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
};
