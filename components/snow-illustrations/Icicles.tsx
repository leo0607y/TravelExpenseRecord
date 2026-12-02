export default function Icicles({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 50 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* つらら */}
      <g fill="#bfe3f8" stroke="#8ccaf0" strokeWidth="1" strokeLinejoin="round">
        <path d="M5 6 L9 30 L13 6 Z" />
        <path d="M14 6 L17 20 L20 6 Z" />
        <path d="M21 6 L25.5 37 L30 6 Z" />
        <path d="M31 6 L34 18 L37 6 Z" />
        <path d="M38 6 L42 28 L46 6 Z" />
      </g>
      <g stroke="#ffffff" strokeWidth="1" strokeLinecap="round">
        <line x1="8" y1="9" x2="9" y2="20" />
        <line x1="24" y1="9" x2="25" y2="24" />
        <line x1="41" y1="9" x2="42" y2="19" />
      </g>
      {/* しずく */}
      <path d="M25.5 39.8 C24.3 39.8 24 38.8 25.5 37.8 C27 38.8 26.7 39.8 25.5 39.8 Z" fill="#7cc4f0" />
      {/* 軒先の積雪 */}
      <path d="M0 7 Q0 1 6 2 Q12 -1 18 2 Q25 -1 32 2 Q39 -1 44 2 Q50 1 50 7 Z" fill="#ffffff" stroke="#dbe9f5" strokeWidth="1" />
    </svg>
  );
}
