export default function Sled({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 52 34" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* 引き紐 */}
      <path d="M44 16 C50 10 50 4 46 2" stroke="#ffd166" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {/* 支柱 */}
      <path d="M12 20 L12 27 M24 20 L24 27 M36 20 L36 27" stroke="#183a5c" strokeWidth="2" />
      {/* 座面の板 */}
      <rect x="6" y="14" width="38" height="7" rx="2" fill="#c98a52" />
      <path d="M15 14 V21 M25 14 V21 M35 14 V21" stroke="#a0683f" strokeWidth="1.2" />
      {/* ランナー */}
      <path d="M3 28 H42 C48 28 50 23 47 18" stroke="#ff5c8a" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* 雪面 */}
      <path d="M0 33 Q26 29 52 33" stroke="#cfe3f3" strokeWidth="1.5" fill="none" />
    </svg>
  );
}
