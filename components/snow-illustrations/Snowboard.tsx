export default function Snowboard({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="rotate(-35 25 25)">
        {/* 板 */}
        <rect x="3" y="19" width="44" height="12" rx="6" fill="#ff5c8a" />
        {/* センターライン */}
        <rect x="8" y="23.5" width="34" height="3" fill="#ffd166" />
        {/* ビンディング */}
        <rect x="13" y="16.5" width="6" height="17" rx="2" fill="#183a5c" />
        <rect x="31" y="16.5" width="6" height="17" rx="2" fill="#183a5c" />
        <rect x="14.5" y="22" width="3" height="6" rx="1" fill="#4aa8e0" />
        <rect x="32.5" y="22" width="3" height="6" rx="1" fill="#4aa8e0" />
      </g>
    </svg>
  );
}
