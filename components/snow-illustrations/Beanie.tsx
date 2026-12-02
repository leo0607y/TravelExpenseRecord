export default function Beanie({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* ポンポン */}
      <circle cx="20" cy="7" r="5.5" fill="#ffffff" stroke="#cfe3f3" strokeWidth="1.2" />
      {/* 本体 */}
      <path d="M6 28 C6 11 34 11 34 28 Z" fill="#ff5c8a" />
      <path d="M8 21 C14 17.5 26 17.5 32 21" stroke="#ffd166" strokeWidth="2.6" fill="none" />
      <circle cx="14" cy="24.5" r="1.2" fill="#ffffff" />
      <circle cx="20" cy="23.5" r="1.2" fill="#ffffff" />
      <circle cx="26" cy="24.5" r="1.2" fill="#ffffff" />
      {/* 折り返し（リブ編み） */}
      <rect x="4" y="26" width="32" height="9" rx="3" fill="#e04877" />
      <g stroke="#c93a68" strokeWidth="1.2">
        {[8, 12, 16, 20, 24, 28, 32].map((x) => (
          <line key={x} x1={x} y1="27.5" x2={x} y2="33.5" />
        ))}
      </g>
    </svg>
  );
}
