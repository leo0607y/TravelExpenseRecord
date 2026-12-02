export default function SnowMonkey({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 52 44" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* 湯気 */}
      <path d="M8 18 C5 14 10 12 7 8" stroke="#cfe3f3" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M45 18 C42 14 47 12 44 8" stroke="#cfe3f3" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* 温泉の奥側 */}
      <ellipse cx="26" cy="35" rx="24" ry="7" fill="#7cc4f0" />
      {/* 温泉につかるおさる */}
      <circle cx="26" cy="24" r="10" fill="#c9b8a4" />
      <circle cx="16.5" cy="24.5" r="3" fill="#f4a6a0" />
      <circle cx="35.5" cy="24.5" r="3" fill="#f4a6a0" />
      <ellipse cx="26" cy="26.5" rx="6.5" ry="6" fill="#f4a6a0" />
      <circle cx="23.5" cy="25" r="1.2" fill="#3a2a1c" />
      <circle cx="28.5" cy="25" r="1.2" fill="#3a2a1c" />
      <path d="M24 29 Q26 30.5 28 29" stroke="#3a2a1c" strokeWidth="1" fill="none" strokeLinecap="round" />
      {/* 頭のタオルと雪 */}
      <rect x="19" y="12" width="14" height="4.5" rx="2" fill="#ffffff" stroke="#cfe3f3" strokeWidth="1" />
      <path d="M20 12.2 Q23 9.5 26 12 Q29 9.5 32 12.2 Z" fill="#ffffff" />
      {/* 湯面（手前） */}
      <path d="M2 35 Q26 29 50 35 Q26 45 2 35 Z" fill="#9fd3f2" />
      <path d="M14 35 Q18 33.5 22 35 M30 35 Q34 33.5 38 35" stroke="#ffffff" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      {/* 岩 */}
      <ellipse cx="4" cy="37" rx="4" ry="3" fill="#8a9bab" />
      <ellipse cx="48" cy="37" rx="4" ry="3" fill="#8a9bab" />
      <ellipse cx="26" cy="41.5" rx="5" ry="2.5" fill="#8a9bab" />
    </svg>
  );
}
