export default function CurryRice({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 50 36" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* 皿 */}
      <ellipse cx="25" cy="24" rx="23" ry="9" fill="#ffffff" stroke="#cfe3f3" strokeWidth="1.5" />
      {/* ごはん（雪山盛り） */}
      <path d="M8 24 C8 12 26 10 28 22 C24 27 12 28 8 24 Z" fill="#fffdf5" stroke="#efe6d0" strokeWidth="1" />
      {/* ゲレンデカレーの旗 */}
      <path d="M17 13 L17 4" stroke="#8a5a3a" strokeWidth="1.2" />
      <path d="M17 4 L24 6 L17 8.5 Z" fill="#ff5c8a" />
      {/* ルー */}
      <path d="M24 17 C34 13 45 18 43 24 C41 29 30 30 24 27 C26 24 26 20 24 17 Z" fill="#d08a2c" />
      {/* 具 */}
      <rect x="31" y="19" width="4" height="3.5" rx="1" fill="#ff9f43" />
      <rect x="36.5" y="22" width="4" height="3.5" rx="1" fill="#f6d38a" />
      <rect x="29" y="24" width="3.5" height="3" rx="1" fill="#a85a2a" />
      {/* スプーン */}
      <path d="M44 31 L49 35" stroke="#b7c5d3" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
