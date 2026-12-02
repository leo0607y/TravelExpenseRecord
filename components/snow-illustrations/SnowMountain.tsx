export default function SnowMountain({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* 太陽 */}
      <circle cx="102" cy="16" r="9" fill="#ffd166" opacity="0.85" />
      {/* 舞う雪 */}
      <circle cx="12" cy="14" r="1.6" fill="#cfe3f3" />
      <circle cx="34" cy="8" r="1.2" fill="#cfe3f3" />
      <circle cx="52" cy="20" r="1.5" fill="#cfe3f3" />
      <circle cx="88" cy="34" r="1.2" fill="#cfe3f3" />
      <circle cx="20" cy="30" r="1.2" fill="#cfe3f3" />
      {/* 山並み */}
      <path d="M0 80 L30 40 L50 58 L72 22 L120 80 Z" fill="#9fd3f2" />
      <path d="M72 22 L120 80 L96 80 Z" fill="#7cc4f0" />
      {/* 冠雪 */}
      <path d="M30 40 L23.3 49 L27 47 L30.5 50.5 L34 47 L40 49 Z" fill="#ffffff" />
      <path d="M72 22 L63.4 36 L67.5 33.5 L71 37 L75 33 L79 36.5 L83.6 36 Z" fill="#ffffff" />
      {/* ゲレンデ */}
      <path d="M0 90 L0 72 Q30 60 60 70 T120 64 L120 90 Z" fill="#e6f1fa" />
      <path d="M0 90 L0 78 Q34 68 70 78 T120 74 L120 90 Z" fill="#ffffff" />
      {/* シュプール */}
      <path d="M96 68 Q80 72 84 78 T70 86" stroke="#cfe3f3" strokeWidth="1.6" fill="none" strokeDasharray="3 2" />
      {/* 針葉樹 */}
      <path d="M14 70 L19 58 L24 70 Z" fill="#2f7d5b" />
      <path d="M24 67 L28 57 L32 67 Z" fill="#26694c" />
      <path d="M100 66 L104 55 L108 66 Z" fill="#2f7d5b" />
      <path d="M17 62 L19 58 L21 62 Z" fill="#ffffff" />
      <path d="M102.3 59 L104 55 L105.7 59 Z" fill="#ffffff" />
    </svg>
  );
}
