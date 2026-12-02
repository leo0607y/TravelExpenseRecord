export default function Snowflake({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* 6本の枝を60°ずつ回転させて結晶にする */}
      <g stroke="#4aa8e0" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {[0, 60, 120, 180, 240, 300].map((r) => (
          <g key={r} transform={`rotate(${r} 20 20)`}>
            <line x1="20" y1="20" x2="20" y2="3" />
            <path d="M15 7 L20 11 L25 7" />
            <path d="M16.5 13 L20 15.5 L23.5 13" />
          </g>
        ))}
      </g>
      <circle cx="20" cy="20" r="3" fill="#9fd3f2" />
    </svg>
  );
}
