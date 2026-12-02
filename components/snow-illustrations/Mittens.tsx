function Mitten({ fill, cuff }: { fill: string; cuff: string }) {
  return (
    <>
      {/* 親指 */}
      <ellipse cx="4" cy="21" rx="3.2" ry="5.5" fill={fill} transform="rotate(-25 4 21)" />
      {/* 本体 */}
      <path d="M4 37 V18 C4 9 18 9 18 18 V37 Z" fill={fill} />
      {/* 雪の結晶ワンポイント */}
      <g stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round">
        <line x1="11" y1="20" x2="11" y2="28" />
        <line x1="7.5" y1="22" x2="14.5" y2="26" />
        <line x1="7.5" y1="26" x2="14.5" y2="22" />
      </g>
      {/* 袖口 */}
      <rect x="3" y="33" width="16" height="7" rx="2" fill={cuff} />
    </>
  );
}

export default function Mittens({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 44 44" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="translate(3 2)">
        <Mitten fill="#4aa8e0" cuff="#ffffff" />
      </g>
      <g transform="translate(42 3) scale(-1 1)">
        <Mitten fill="#ff5c8a" cuff="#ffd166" />
      </g>
    </svg>
  );
}
