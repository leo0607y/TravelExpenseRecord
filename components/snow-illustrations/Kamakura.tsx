export default function Kamakura({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 52 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="26" cy="37" rx="25" ry="3" fill="#e6f1fa" />
      {/* 雪のドーム */}
      <path d="M4 36 C4 9 48 9 48 36 Z" fill="#ffffff" stroke="#cfe3f3" strokeWidth="1.5" />
      <path d="M9 24 Q26 19 43 24 M6 31 Q26 26 46 31" stroke="#e6f1fa" strokeWidth="1.2" fill="none" />
      {/* 入口から漏れる明かり */}
      <path d="M17 36 C17 22 35 22 35 36 Z" fill="#ffcf7a" />
      <path d="M20 36 C20 26 32 26 32 36 Z" fill="#ffb648" />
      {/* ろうそく */}
      <rect x="25" y="30" width="2.4" height="6" fill="#ffffff" />
      <path d="M26.2 26 C24.8 28 25 29.5 26.2 29.8 C27.4 29.5 27.6 28 26.2 26 Z" fill="#ff5c8a" />
    </svg>
  );
}
