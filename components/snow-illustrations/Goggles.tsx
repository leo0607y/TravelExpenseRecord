export default function Goggles({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 52 30" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* ストラップ */}
      <rect x="0" y="12" width="52" height="6" rx="2" fill="#ff5c8a" />
      <rect x="0" y="14" width="52" height="2" fill="#ffd166" />
      {/* フレーム */}
      <rect x="6" y="4" width="40" height="22" rx="10" fill="#183a5c" />
      {/* ミラーレンズ */}
      <rect x="8.5" y="6.5" width="35" height="17" rx="8" fill="#ff9f43" />
      <path d="M8.5 15 C14 12 24 10 43.5 11 L43.5 14.5 C30 14 18 16 9 20 Z" fill="#ff5c8a" opacity="0.7" />
      {/* 光の反射 */}
      <path d="M14 9.5 L20 9.5 L15.5 17 L10 17 Z" fill="#ffffff" opacity="0.6" />
      <path d="M22 9.5 L24.5 9.5 L20 17 L17.5 17 Z" fill="#ffffff" opacity="0.4" />
      {/* 鼻あて */}
      <path d="M21 26 Q26 19 31 26 Z" fill="#0f2840" />
    </svg>
  );
}
