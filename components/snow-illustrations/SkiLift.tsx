export default function SkiLift({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* ケーブル */}
      <path d="M0 8 L50 4" stroke="#183a5c" strokeWidth="1.5" />
      {/* 吊り下げフレームと足置きバー */}
      <g stroke="#183a5c" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M25 6 L25 18" />
        <path d="M11 18 L39 18" />
        <path d="M11 18 L11 36" />
        <path d="M39 18 L39 36" />
        <path d="M11 36 L15 44 L35 44 L39 36" />
      </g>
      {/* 背もたれと座面 */}
      <rect x="9" y="22" width="32" height="7" rx="2" fill="#4aa8e0" />
      <rect x="9" y="31" width="32" height="5" rx="2" fill="#2b8fd6" />
      {/* 背もたれに積もった雪 */}
      <path d="M9 22 Q14 19.5 19 22 Q25 19.5 31 22 Q36 19.5 41 22 Z" fill="#ffffff" />
    </svg>
  );
}
