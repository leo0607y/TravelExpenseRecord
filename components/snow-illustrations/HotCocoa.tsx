export default function HotCocoa({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 44" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* 湯気 */}
      <path d="M14 12 C11 9 16 7 13 3" stroke="#cfe3f3" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M22 12 C19 9 24 7 21 3" stroke="#cfe3f3" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* 取っ手 */}
      <path d="M29 21 C37 21 37 33 29 33" stroke="#ff5c8a" strokeWidth="3.5" fill="none" />
      {/* マグ */}
      <rect x="7" y="16" width="22" height="24" rx="4" fill="#ff5c8a" />
      <path d="M7 34 H29" stroke="#e04877" strokeWidth="2" />
      {/* ココアとマシュマロ */}
      <ellipse cx="18" cy="17" rx="11" ry="3" fill="#7a4a2e" />
      <rect x="11" y="14" width="5" height="4" rx="1" fill="#ffffff" transform="rotate(-12 13.5 16)" />
      <rect x="18" y="13.5" width="5" height="4" rx="1" fill="#ffe3ec" transform="rotate(10 20.5 15.5)" />
      {/* 雪の結晶柄 */}
      <g stroke="#ffffff" strokeWidth="1.3" strokeLinecap="round">
        <line x1="18" y1="22" x2="18" y2="30" />
        <line x1="14.5" y1="24" x2="21.5" y2="28" />
        <line x1="14.5" y1="28" x2="21.5" y2="24" />
      </g>
    </svg>
  );
}
