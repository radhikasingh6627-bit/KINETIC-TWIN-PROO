
/**
 * Clean geometric brand mark for KinetiQ Pro.
 * Dual-ring kinetic node silhouette representing movement intelligence & digital twin pose tracking.
 */
export default function Logo({ variant = 'dark', size = 'md' }) {
  const isLight = variant === 'light';
  const dim = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-11 w-11' : 'h-9 w-9';
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-xl' : 'text-lg';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${dim} rounded-xl flex items-center justify-center border transition-all duration-300 ${
          isLight
            ? 'bg-[#06100D] border-emerald-400/20 text-[#10B981] shadow-sm'
            : 'bg-emerald-400/10 border-emerald-400/30 text-[#10B981] shadow-[0_0_16px_rgba(16,185,129,0.12)]'
        }`}
      >
        <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M14 4.5V23.5M14 11L7.5 7.5M14 11L20.5 7.5M14 17.5L8.5 22M14 17.5L19.5 22"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="4.5" r="2" fill="currentColor" />
          <circle cx="14" cy="11" r="2" fill={isLight ? '#6EE7B7' : '#F0FDF4'} />
          <circle cx="14" cy="17.5" r="1.8" fill="currentColor" />
          <circle cx="7.5" cy="7.5" r="1.6" fill="currentColor" opacity="0.85" />
          <circle cx="20.5" cy="7.5" r="1.6" fill="currentColor" opacity="0.85" />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`${textSize} font-bold tracking-tight ${
            isLight ? 'text-[#06100D]' : 'text-[#F0FDF4]'
          }`}
        >
          KinetiQ{' '}
          <span className={isLight ? 'text-emerald-700 font-semibold' : 'text-[#10B981] font-semibold'}>
            Pro
          </span>
        </span>
      </div>
    </div>
  );
}
