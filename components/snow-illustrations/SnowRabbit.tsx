export default function SnowRabbit({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 44 34" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="22" cy="31" rx="20" ry="2.5" fill="#e6f1fa" />
      {/* 葉っぱの耳 */}
      <ellipse cx="16" cy="10" rx="3" ry="8" fill="#3fae6a" transform="rotate(-20 16 10)" />
      <ellipse cx="24" cy="9" rx="3" ry="8" fill="#2f9a5c" transform="rotate(12 24 9)" />
      {/* 雪の体 */}
      <path d="M4 30 C4 12 40 12 40 30 Z" fill="#ffffff" stroke="#cfe3f3" strokeWidth="1.5" />
      {/* 南天の赤い実の目 */}
      <circle cx="13" cy="21" r="2" fill="#e0384f" />
      <circle cx="21" cy="20" r="2" fill="#e0384f" />
      <circle cx="12.4" cy="20.4" r="0.6" fill="#ffffff" />
      <circle cx="20.4" cy="19.4" r="0.6" fill="#ffffff" />
    </svg>
  );
}
