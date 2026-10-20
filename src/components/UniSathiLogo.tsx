import React from 'react';

interface LogoProps {
  className?: string;
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
  theme?: 'dark' | 'light';
}

export const UniSathiLogo: React.FC<LogoProps> = ({ 
  className = '', 
  showTagline = false,
  size = 'md',
  theme = 'light'
}) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12'
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl'
  };

  const isDark = theme === 'dark';

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* Visual Logo Mark */}
      <div className={`relative ${iconSizes[size]} shrink-0 flex items-center justify-center rounded-xl bg-gradient-to-br from-[#0A192F] to-[#1E3A8A] p-1.5 shadow-md shadow-blue-950/20 ring-1 ring-white/10`}>
        <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Compass / Peak Base */}
          <path d="M24 6L6 17L24 28L42 17L24 6Z" fill="#F97316" />
          <path d="M12 21V33C12 37.4 17.4 41 24 41C30.6 41 36 37.4 36 33V21L24 28.5L12 21Z" fill="#FFFFFF" fillOpacity="0.9" />
          {/* Sathi Tassel & Connecting Arc */}
          <path d="M42 17V31C42 32.7 40.7 34 39 34C37.3 34 36 32.7 36 31V21" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
          {/* Central Compass Star */}
          <circle cx="24" cy="28.5" r="3.5" fill="#0A192F" />
        </svg>
      </div>

      {/* Brand Wordmark & Tagline */}
      <div className="flex flex-col leading-none">
        <div className={`font-extrabold tracking-tight flex items-baseline font-display ${textSizes[size]}`}>
          <span className={isDark ? 'text-white' : 'text-[#0A192F]'}>Uni</span>
          <span className="text-[#F97316]">Sathi</span>
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#F97316] ml-0.5 animate-pulse"></span>
        </div>
        {showTagline && (
          <span className={`text-[10px] tracking-wider uppercase font-semibold mt-0.5 ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>
            One Dream • One Journey • One Sathi
          </span>
        )}
      </div>
    </div>
  );
};
