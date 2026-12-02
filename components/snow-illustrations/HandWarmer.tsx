export default function HandWarmer({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 46" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* ぽかぽかの湯気 */}
      <path d="M13 9 C10 6 15 4 12 1 M21 9 C18 6 23 4 20 1 M29 9 C26 6 31 4 28 1" stroke="#ff9f43" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {/* カイロ本体 */}
      <rect x="5" y="11" width="30" height="33" rx="5" fill="#ffffff" stroke="#f1d9c4" strokeWidth="1.5" />
      <rect x="8" y="14" width="24" height="27" rx="3" fill="none" stroke="#f6e4d3" strokeWidth="1" strokeDasharray="2 1.5" />
      {/* 太陽マーク */}
      <circle cx="20" cy="27" r="7" fill="#ff9f43" />
      <circle cx="20" cy="27" r="4" fill="#ffd166" />
      <g stroke="#ff5c8a" strokeWidth="1.6" strokeLinecap="round">
        <line x1="20" y1="16.5" x2="20" y2="18.5" />
        <line x1="20" y1="35.5" x2="20" y2="37.5" />
        <line x1="9.5" y1="27" x2="11.5" y2="27" />
        <line x1="28.5" y1="27" x2="30.5" y2="27" />
      </g>
    </svg>
  );
}
