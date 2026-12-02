export default function Snowman({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 52" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* 木の枝の腕 */}
      <path d="M11 33 L2 27 M5 29 L3 25" stroke="#8a5a3a" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path d="M29 33 L38 27 M35 29 L37 25" stroke="#8a5a3a" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      {/* 胴体と頭 */}
      <circle cx="20" cy="40" r="11" fill="#ffffff" stroke="#cfe3f3" strokeWidth="1.5" />
      <circle cx="20" cy="21" r="8" fill="#ffffff" stroke="#cfe3f3" strokeWidth="1.5" />
      {/* ボタン */}
      <circle cx="20" cy="36" r="1.4" fill="#183a5c" />
      <circle cx="20" cy="41" r="1.4" fill="#183a5c" />
      <circle cx="20" cy="46" r="1.4" fill="#183a5c" />
      {/* マフラー */}
      <rect x="12" y="27" width="16" height="4" rx="2" fill="#ff5c8a" />
      <rect x="23" y="29" width="4" height="8" rx="1.5" fill="#ff5c8a" />
      {/* 帽子 */}
      <rect x="13.5" y="4" width="13" height="9" rx="1" fill="#183a5c" />
      <rect x="10" y="12" width="20" height="3" rx="1.5" fill="#183a5c" />
      <rect x="13.5" y="10" width="13" height="2" fill="#4aa8e0" />
      {/* 顔 */}
      <circle cx="17" cy="19" r="1.3" fill="#183a5c" />
      <circle cx="23" cy="19" r="1.3" fill="#183a5c" />
      <path d="M20 21 L27 22.6 L20 23.6 Z" fill="#ff9f43" />
    </svg>
  );
}
