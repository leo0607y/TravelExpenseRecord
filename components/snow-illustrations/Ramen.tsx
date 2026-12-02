export default function Ramen({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 50 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* 湯気 */}
      <path d="M17 10 C14 7 19 5 16 1" stroke="#cfe3f3" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M31 10 C28 7 33 5 30 1" stroke="#cfe3f3" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* 箸 */}
      <path d="M30 17 L46 3 M33 18 L48 6" stroke="#a0683f" strokeWidth="1.8" strokeLinecap="round" />
      {/* スープ */}
      <ellipse cx="25" cy="18" rx="21" ry="4.5" fill="#f3c97a" />
      {/* 麺 */}
      <path d="M10 18 Q13 15 16 18 T22 18 T28 18" stroke="#ffe8a3" strokeWidth="1.6" fill="none" />
      {/* チャーシューとなると */}
      <ellipse cx="34" cy="17.5" rx="5" ry="2.8" fill="#b7703e" />
      <ellipse cx="16" cy="16.5" rx="3.4" ry="2" fill="#ffffff" />
      <path d="M14.5 16.5 Q16 15.5 17.5 16.5" stroke="#ff5c8a" strokeWidth="0.9" fill="none" />
      {/* どんぶり */}
      <path d="M4 18 H46 C46 30 36 37 25 37 C14 37 4 30 4 18 Z" fill="#e04f3c" />
      <path d="M9 25 H41" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="3 2.5" />
      <rect x="18" y="36" width="14" height="3" rx="1.5" fill="#b83a2a" />
    </svg>
  );
}
