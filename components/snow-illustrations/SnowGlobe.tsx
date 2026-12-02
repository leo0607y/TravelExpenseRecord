export default function SnowGlobe({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* 台座 */}
      <path d="M8 37 H32 L35 46 H5 Z" fill="#a0683f" />
      <rect x="7" y="40" width="26" height="2" fill="#ffd166" />
      {/* ガラス玉 */}
      <circle cx="20" cy="21" r="16" fill="#e8f4fc" stroke="#9fd3f2" strokeWidth="2" />
      {/* 中の雪景色 */}
      <path d="M6 27 Q20 22 34 27 Q32 33 26 36 H14 Q8 33 6 27 Z" fill="#ffffff" />
      <path d="M20 10 L26 22 L14 22 Z" fill="#2f7d5b" />
      <path d="M20 14 L28 27 L12 27 Z" fill="#26694c" />
      <path d="M20 10 L22 14 L18 14 Z" fill="#ffffff" />
      {/* 舞う雪 */}
      <circle cx="11" cy="15" r="1" fill="#9fd3f2" />
      <circle cx="29" cy="13" r="1" fill="#9fd3f2" />
      <circle cx="27" cy="19" r="0.8" fill="#9fd3f2" />
      <circle cx="13" cy="21" r="0.8" fill="#9fd3f2" />
      {/* ハイライト */}
      <path d="M9 14 A12 12 0 0 1 16 7" stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}
