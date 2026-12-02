export default function LogCabin({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 56 46" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* 煙 */}
      <circle cx="42" cy="3.5" r="2.2" fill="#cfe3f3" />
      <circle cx="46" cy="1.8" r="1.6" fill="#cfe3f3" />
      {/* 煙突 */}
      <rect x="38" y="6" width="6" height="10" fill="#8a5a3a" />
      <rect x="37" y="5" width="8" height="2.5" rx="1.2" fill="#ffffff" />
      {/* 壁（丸太） */}
      <rect x="8" y="20" width="40" height="22" fill="#a0683f" />
      <g stroke="#7d4f2e" strokeWidth="1.2">
        <line x1="8" y1="25.5" x2="48" y2="25.5" />
        <line x1="8" y1="31" x2="48" y2="31" />
        <line x1="8" y1="36.5" x2="48" y2="36.5" />
      </g>
      {/* 屋根と積雪 */}
      <path d="M3 22 L28 6 L53 22 Z" fill="#7d4f2e" />
      <path d="M2 22 L28 4 L54 22 Q50 25 46 22 Q40 26 34 22 Q28 26 22 22 Q16 26 10 22 Q6 25 2 22 Z" fill="#ffffff" stroke="#dbe9f5" strokeWidth="1" />
      {/* ドアと窓 */}
      <rect x="15" y="29" width="9" height="13" rx="1" fill="#5a3a22" />
      <circle cx="22" cy="36" r="0.9" fill="#ffd166" />
      <rect x="33" y="27" width="9" height="8" fill="#ffd166" />
      <path d="M37.5 27 V35 M33 31 H42" stroke="#7d4f2e" strokeWidth="1.2" />
      {/* 地面の雪 */}
      <ellipse cx="28" cy="43" rx="27" ry="3" fill="#ffffff" stroke="#dbe9f5" strokeWidth="1" />
    </svg>
  );
}
