import React from 'react';

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '' }) => {
  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 select-none ${className}`}>
      {/* Custom Khubsurat SVG Monogram Crest: Soft Light Pink & Deep Dark Pink Contrast */}
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-300 ease-out group-hover:scale-105"
      >
        <defs>
          <linearGradient id="avelineSoftPetal" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF0F3" />
            <stop offset="100%" stopColor="#F7C8D3" />
          </linearGradient>
          <linearGradient id="avelineDeepRose" x1="10" y1="8" x2="30" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B64761" />
            <stop offset="100%" stopColor="#831D3D" />
          </linearGradient>
        </defs>

        {/* Outer Soft Light Pink Medallion */}
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="12"
          fill="url(#avelineSoftPetal)"
          stroke="#E8A6B8"
          strokeWidth="1.25"
        />

        {/* Delicate Inner Arch Frame */}
        <rect
          x="5"
          y="5"
          width="30"
          height="30"
          rx="9.5"
          stroke="#9E2A4B"
          strokeOpacity="0.18"
          strokeWidth="1"
        />

        {/* Deep Dark Pink Botanical Petal / Lotus Arch */}
        <path
          d="M20 8.5C20 8.5 26.5 14.2 26.5 20.8C26.5 25.1 23.6 28.5 20 28.5C16.4 28.5 13.5 25.1 13.5 20.8C13.5 14.2 20 8.5 20 8.5Z"
          fill="url(#avelineDeepRose)"
        />

        {/* Side Flourish Petals in Soft & Deep Pink */}
        <path
          d="M11.2 19.5C12.2 17 14.5 16.5 15.8 18.2C14.7 21 14.8 24.4 16.5 27C13.2 26.2 10.3 22.8 11.2 19.5Z"
          fill="#9E2A4B"
          fillOpacity="0.72"
        />
        <path
          d="M28.8 19.5C27.8 17 25.5 16.5 24.2 18.2C25.3 21 25.2 24.4 23.5 27C26.8 26.2 29.7 22.8 28.8 19.5Z"
          fill="#9E2A4B"
          fillOpacity="0.72"
        />

        {/* Central Radiant Four-Point Star in Soft Light Pink */}
        <path
          d="M20 13.8L21.35 18.15L25.7 19.5L21.35 20.85L20 25.2L18.65 20.85L14.3 19.5L18.65 18.15L20 13.8Z"
          fill="#FFF5F7"
        />

        {/* Graceful Base Stem Dot */}
        <circle cx="20" cy="31" r="1.4" fill="#831D3D" />
      </svg>

      {/* Editorial Wordmark: Deep Dark Pink & Soft Rose Contrast */}
      <span className="inline-flex items-baseline gap-1.5">
        <span className="font-serif text-[1.2rem] sm:text-[1.4rem] font-bold tracking-[-0.02em] text-[#831D3D] leading-none">
          Aveline
        </span>
        <span className="font-serif italic text-[0.95rem] sm:text-[1.1rem] font-medium text-[#C9516E] leading-none">
          Creative Studio
        </span>
      </span>
    </span>
  );
};
