export default function SnowyPine({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 52" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="17" y="42" width="6" height="8" fill="#8a5a3a" />
      {/* 下の段から重ねる */}
      <path d="M20 22 L37 44 L3 44 Z" fill="#2f7d5b" />
      <path d="M3 44 Q8 40 12 43 Q17 40 21 43 Q26 40 30 43 Q34 40 37 44 Z" fill="#ffffff" />
      <path d="M20 12 L34 30 L6 30 Z" fill="#26694c" />
      <path d="M6 30 Q10 26.5 14 29 Q18 26 22 29 Q26 26 30 29 Q32 27 34 30 Z" fill="#ffffff" />
      <path d="M20 4 L30 18 L10 18 Z" fill="#2f7d5b" />
      <path d="M10 18 Q13 15 16 17.5 Q20 15 24 17.5 Q27 15 30 18 Z" fill="#ffffff" />
      {/* てっぺんの雪 */}
      <path d="M20 4 L24 9.5 Q22 10.5 20 9 Q18 10.5 16 9.5 Z" fill="#ffffff" />
    </svg>
  );
}
