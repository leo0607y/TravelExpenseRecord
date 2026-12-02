/** スノボテーマのマスコット：ニット帽をかぶったシロクマの子ども */
export default function SnowMascot({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 50" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* 耳 */}
      <circle cx="10" cy="20" r="6.5" fill="#ffffff" stroke="#cfe3f3" strokeWidth="1.5" />
      <circle cx="50" cy="20" r="6.5" fill="#ffffff" stroke="#cfe3f3" strokeWidth="1.5" />
      <circle cx="10" cy="20" r="3" fill="#f6d5dc" />
      <circle cx="50" cy="20" r="3" fill="#f6d5dc" />
      {/* 顔 */}
      <ellipse cx="30" cy="31" rx="22" ry="17" fill="#ffffff" stroke="#cfe3f3" strokeWidth="1.5" />
      {/* ニット帽 */}
      <path d="M11 22 C12 4 48 4 49 22 Z" fill="#ff5c8a" />
      <path d="M14 14 C22 10 38 10 46 14" stroke="#ffd166" strokeWidth="2.4" fill="none" />
      <rect x="9" y="18" width="42" height="6.5" rx="3.2" fill="#e04877" />
      <circle cx="30" cy="4.5" r="4" fill="#ffffff" stroke="#cfe3f3" strokeWidth="1.2" />
      {/* 目 */}
      <ellipse cx="22" cy="31" rx="2.4" ry="3" fill="#183a5c" />
      <ellipse cx="38" cy="31" rx="2.4" ry="3" fill="#183a5c" />
      <circle cx="22.8" cy="30" r="0.8" fill="#ffffff" />
      <circle cx="38.8" cy="30" r="0.8" fill="#ffffff" />
      {/* ほっぺ */}
      <circle cx="16" cy="37" r="2.8" fill="#ffc2d1" opacity="0.8" />
      <circle cx="44" cy="37" r="2.8" fill="#ffc2d1" opacity="0.8" />
      {/* 口元 */}
      <ellipse cx="30" cy="39" rx="7" ry="5" fill="#eef5fb" />
      <ellipse cx="30" cy="36.5" rx="2.8" ry="2" fill="#183a5c" />
      <path d="M30 38.5 Q30 41 27 42" stroke="#183a5c" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <path d="M30 38.5 Q30 41 33 42" stroke="#183a5c" strokeWidth="1.3" fill="none" strokeLinecap="round" />
    </svg>
  );
}
