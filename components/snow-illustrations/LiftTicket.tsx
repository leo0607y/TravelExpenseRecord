export default function LiftTicket({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 50 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* 留め具 */}
      <path d="M25 0 L25 5" stroke="#183a5c" strokeWidth="1.5" />
      <circle cx="25" cy="6.5" r="2" fill="none" stroke="#183a5c" strokeWidth="1.5" />
      {/* チケット本体 */}
      <rect x="6" y="8" width="38" height="28" rx="4" fill="#ffffff" stroke="#4aa8e0" strokeWidth="2" />
      <path d="M6 18 V12 a4 4 0 0 1 4 -4 H40 a4 4 0 0 1 4 4 V18 Z" fill="#4aa8e0" />
      <rect x="11" y="12" width="9" height="2" rx="1" fill="#ffffff" opacity="0.85" />
      <rect x="30" y="12" width="9" height="2" rx="1" fill="#ffd166" />
      {/* 山マーク */}
      <path d="M11 32 L17 23 L21 28 L25 22 L31 32 Z" fill="#9fd3f2" />
      <path d="M25 22 L23 25 L25 24.5 L27 25 Z" fill="#ffffff" />
      {/* バーコード */}
      <g stroke="#183a5c">
        <line x1="34" y1="23" x2="34" y2="32" strokeWidth="1" />
        <line x1="36" y1="23" x2="36" y2="32" strokeWidth="1.8" />
        <line x1="38.5" y1="23" x2="38.5" y2="32" strokeWidth="0.8" />
        <line x1="40.5" y1="23" x2="40.5" y2="32" strokeWidth="1.4" />
      </g>
    </svg>
  );
}
