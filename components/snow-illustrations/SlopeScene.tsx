export default function SlopeScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* 奥の山 */}
      <path d="M0 40 V22 Q20 8 45 20 Q70 6 100 18 V40 Z" fill="#cfe3f3" opacity="0.8" />
      {/* 針葉樹 */}
      <path d="M10 26 L14 16 L18 26 Z M18 25 L21 18 L24 25 Z M78 22 L82 12 L86 22 Z" fill="#2f7d5b" opacity="0.8" />
      {/* 手前のゲレンデ */}
      <path d="M0 40 V30 Q30 20 60 30 T100 28 V40 Z" fill="#ffffff" stroke="#cfe3f3" strokeWidth="1" />
      {/* シュプール */}
      <path d="M92 29 Q76 31 80 35 T60 39" stroke="#9fd3f2" strokeWidth="1.4" fill="none" strokeDasharray="3 2" />
      {/* 舞う雪 */}
      <circle cx="30" cy="8" r="1.2" fill="#9fd3f2" />
      <circle cx="55" cy="5" r="1" fill="#9fd3f2" />
      <circle cx="64" cy="14" r="1.2" fill="#9fd3f2" />
      <circle cx="92" cy="6" r="1" fill="#9fd3f2" />
      <circle cx="6" cy="10" r="1" fill="#9fd3f2" />
    </svg>
  );
}
