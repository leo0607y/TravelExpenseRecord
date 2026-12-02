export default function Gondola({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 44" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* ケーブル */}
      <path d="M0 6 L60 2" stroke="#183a5c" strokeWidth="1.5" />
      {/* 滑車とアーム */}
      <rect x="24.5" y="1.5" width="11" height="5" rx="2.5" fill="#183a5c" />
      <path d="M30 6 L30 14" stroke="#183a5c" strokeWidth="2" />
      {/* キャビン */}
      <rect x="14" y="14" width="32" height="24" rx="6" fill="#ff5c8a" />
      <rect x="18" y="18" width="24" height="11" rx="3" fill="#e8f4fc" />
      {/* 乗っている人 */}
      <circle cx="24" cy="25.5" r="2.6" fill="#f2c9a5" />
      <path d="M21.4 25 C21.4 21.5 26.6 21.5 26.6 25 Z" fill="#4aa8e0" />
      <circle cx="36" cy="25.5" r="2.6" fill="#f2c9a5" />
      <path d="M33.4 25 C33.4 21.5 38.6 21.5 38.6 25 Z" fill="#ffd166" />
      <path d="M30 18 L30 29" stroke="#ff5c8a" strokeWidth="1.5" />
      <rect x="15" y="32" width="30" height="2.6" fill="#ffd166" />
    </svg>
  );
}
