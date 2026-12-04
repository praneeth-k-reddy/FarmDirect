/**
 * FarmDirect Logo Component
 * Uses an inline SVG sprout icon — matches the browser favicon exactly.
 *
 * @param {string} size   - 'sm' | 'md' | 'lg'
 * @param {boolean} light - true = white text (for dark backgrounds)
 */
const Logo = ({ size = 'md', light = false }) => {
  const dims = { sm: 32, md: 44, lg: 56 };
  const px = dims[size] || dims.md;

  const textSizes = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl',
  };

  const subSizes = {
    sm: 'text-[10px]',
    md: 'text-xs',
    lg: 'text-sm',
  };

  return (
    <div className="flex items-center gap-3 select-none">
      {/* SVG icon */}
      <svg
        width={px}
        height={px}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Rounded square background */}
        <rect width="64" height="64" rx="16" fill="#2D6A4F" />

        {/* Stem */}
        <line
          x1="32" y1="50" x2="32" y2="20"
          stroke="#D8F3DC" strokeWidth="3.5" strokeLinecap="round"
        />

        {/* Left leaf */}
        <path
          d="M32 36 C21 31 15 20 19 11 C25 18 32 26 32 36Z"
          fill="#52B788"
        />

        {/* Right leaf */}
        <path
          d="M32 29 C43 24 49 13 45 4 C39 11 32 21 32 29Z"
          fill="#95D5B2"
        />

        {/* Ground arc */}
        <path
          d="M18 50 Q32 46 46 50"
          stroke="#D8F3DC" strokeWidth="3" strokeLinecap="round" fill="none"
        />
      </svg>

      {/* Text */}
      <div className="flex flex-col leading-tight">
        <span
          className={`${textSizes[size]} font-bold font-display tracking-tight ${
            light ? 'text-white' : 'text-forest'
          }`}
        >
          FarmDirect
        </span>
        <span
          className={`${subSizes[size]} font-medium ${
            light ? 'text-white/70' : 'text-leaf'
          }`}
        >
          Fresh From Farms
        </span>
      </div>
    </div>
  );
};

export default Logo;
