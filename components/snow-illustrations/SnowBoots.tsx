function Boot({ body, sole }: { body: string; sole: string }) {
  return (
    <>
      <path d="M6 6 H20 V25 C28 25 34 27 34 32 V35 H6 Z" fill={body} />
      <rect x="5" y="33" width="30" height="4" rx="2" fill={sole} />
      {/* ファーの履き口 */}
      <rect x="4" y="3" width="18" height="7" rx="3.5" fill="#ffffff" stroke="#dbe9f5" strokeWidth="1" />
      {/* 靴ひも */}
      <path d="M17 14 L21 15 M17 18 L21 19 M17 22 L21 23" stroke="#ffffff" strokeWidth="1.3" strokeLinecap="round" />
    </>
  );
}

export default function SnowBoots({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 50 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="translate(13 1)">
        <Boot body="#4aa8e0" sole="#183a5c" />
      </g>
      <g transform="translate(1 2)">
        <Boot body="#183a5c" sole="#ff5c8a" />
      </g>
    </svg>
  );
}
