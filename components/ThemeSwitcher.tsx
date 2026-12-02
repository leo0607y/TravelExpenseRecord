"use client";

import { useTheme } from "@/lib/theme-context";
import type { ThemeName } from "@/lib/theme";

const OPTIONS: { value: ThemeName; label: string }[] = [
  { value: "default", label: "✨ 標準" },
  { value: "guam", label: "🌴 グアム" },
  { value: "korea", label: "🇰🇷 韓国" },
  { value: "snow", label: "🏂 スノボ" },
];

/** 自由選択期間中のみ表示される、UIテーマを切り替える小さなフローティングボタン */
export default function ThemeSwitcher() {
  const { theme, freeChoiceEnabled, setTheme } = useTheme();

  if (!freeChoiceEnabled) return null;

  return (
    <div className="fixed bottom-20 right-3 z-40 flex bg-white rounded-full shadow-lg border border-gray-200 overflow-hidden text-xs">
      {OPTIONS.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => setTheme(o.value)}
          aria-pressed={theme === o.value}
          className={`px-2.5 py-2 font-bold whitespace-nowrap transition-colors ${
            theme === o.value ? "bg-brand-green text-white" : "text-gray-500"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
