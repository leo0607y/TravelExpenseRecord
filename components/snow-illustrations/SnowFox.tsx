export default function SnowFox({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 54 46" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="27" cy="43" rx="25" ry="3" fill="#e6f1fa" />
      {/* しっぽ */}
      <path d="M30 38 C46 41 53 28 45 19 C43 30 37 33 30 33 Z" fill="#e88a3a" />
      <path d="M45 19 C49 23 49 28 47 31 C45 28 44 24 45 19 Z" fill="#ffffff" />
      {/* 体 */}
      <ellipse cx="22" cy="31" rx="11.5" ry="11" fill="#e88a3a" />
      <ellipse cx="22" cy="33.5" rx="6" ry="7.5" fill="#ffffff" />
      {/* 足先 */}
      <ellipse cx="17" cy="41.5" rx="3" ry="2" fill="#5a3a22" />
      <ellipse cx="27" cy="41.5" rx="3" ry="2" fill="#5a3a22" />
      {/* 頭 */}
      <path d="M12 19 C10.5 12 12.5 7 13.5 3.5 L19 10.5 H25 L30.5 3.5 C31.5 7 33.5 12 32 19 C30 25.5 14 25.5 12 19 Z" fill="#e88a3a" />
      <path d="M14 6.5 L16.5 10 L14.5 10.5 Z M30 6.5 L27.5 10 L29.5 10.5 Z" fill="#5a3a22" />
      {/* 白いほっぺ */}
      <path d="M13 19 Q22 27 31 19 Q27 23 22 23 Q17 23 13 19 Z" fill="#ffffff" />
      <circle cx="17.5" cy="15.5" r="1.4" fill="#2a1a12" />
      <circle cx="26.5" cy="15.5" r="1.4" fill="#2a1a12" />
      <ellipse cx="22" cy="20.5" rx="1.6" ry="1.2" fill="#2a1a12" />
    </svg>
  );
}
