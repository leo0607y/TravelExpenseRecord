export default function Snowboarder({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* 舞い上がる雪しぶき */}
      <circle cx="6" cy="72" r="2.2" fill="#cfe3f3" />
      <circle cx="3" cy="65" r="1.6" fill="#cfe3f3" />
      <circle cx="11" cy="77" r="1.6" fill="#cfe3f3" />
      <circle cx="14" cy="70" r="1.2" fill="#cfe3f3" />
      {/* ボード */}
      <g transform="rotate(-12 30 66)">
        <rect x="8" y="63" width="44" height="7" rx="3.5" fill="#ff5c8a" />
        <rect x="13" y="65.5" width="34" height="2" fill="#ffd166" />
      </g>
      {/* 脚（膝を曲げてジャンプ中） */}
      <path d="M26 46 L19 54 L23 64" stroke="#183a5c" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M34 46 L41 53 L38 61" stroke="#183a5c" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* 腕（バランスを取って広げる） */}
      <path d="M23 31 C16 30 10 27 6 22" stroke="#ff9f43" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      <path d="M37 31 C44 31 50 34 55 38" stroke="#ff9f43" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      <circle cx="6" cy="22" r="3.4" fill="#ff5c8a" />
      <circle cx="55" cy="38" r="3.4" fill="#ff5c8a" />
      {/* ウェア */}
      <path d="M22 28 C20 36 21 44 24 48 L36 48 C39 44 40 36 38 28 Z" fill="#ff9f43" />
      <rect x="22.5" y="40" width="15" height="3" fill="#ffd166" />
      {/* 顔 */}
      <circle cx="30" cy="18" r="9" fill="#f2c9a5" />
      {/* ニット帽とポンポン */}
      <path d="M21 17 C21 7 39 7 39 17 Z" fill="#4aa8e0" />
      <circle cx="30" cy="7.5" r="3" fill="#ffffff" stroke="#cfe3f3" strokeWidth="1" />
      {/* ゴーグル */}
      <rect x="21" y="15.5" width="18" height="6" rx="3" fill="#183a5c" />
      <rect x="22.5" y="16.8" width="15" height="3.6" rx="1.8" fill="#9fd3f2" />
      <path d="M25 17.5 L27 17.5 L26 19.6 L24 19.6 Z" fill="#ffffff" opacity="0.8" />
      {/* 口 */}
      <path d="M27 23.5 Q30 26.5 33 23.5" stroke="#8a4a3a" strokeWidth="1.3" fill="none" strokeLinecap="round" />
    </svg>
  );
}
