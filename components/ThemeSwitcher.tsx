"use client";

import { useTheme } from "@/lib/theme-context";
import type { ThemeName } from "@/lib/theme";

const OPTIONS: { value: ThemeName; emoji: string; label: string }[] = [
  { value: "default", emoji: "✨", label: "標準" },
  { value: "guam", emoji: "🌴", label: "グアム" },
  { value: "korea", emoji: "🇰🇷", label: "韓国" },
  { value: "snow", emoji: "🏂", label: "スノボ" },
];

/**
 * ホーム画面ヘッダーに置く、デザイン切り替えの小さなボタン（現在のテーマの絵文字だけを表示）。
 * 自由選択期間外は何も出さない。押すと ThemeOptions の行が開く。
 */
export function ThemeToggleButton({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const { theme, freeChoiceEnabled } = useTheme();
  if (!freeChoiceEnabled) return null;
  const current = OPTIONS.find((o) => o.value === theme) ?? OPTIONS[0];

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-label="デザインを切り替える"
      className={`text-xs rounded-full px-2.5 py-1 whitespace-nowrap ${open ? "bg-white text-brand-green" : "bg-white/20"}`}
    >
      {current.emoji}
    </button>
  );
}

/**
 * ヘッダー内に展開するテーマの選択肢。
 * ヘッダーはテーマ装飾のため overflow: hidden なので、ドロップダウンではなく行ごと開く形にしている。
 */
export function ThemeOptions({ onPicked }: { onPicked: () => void }) {
  const { theme, freeChoiceEnabled, setTheme } = useTheme();
  if (!freeChoiceEnabled) return null;

  return (
    <div className="mt-3 flex gap-1.5 flex-wrap">
      {OPTIONS.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => {
            setTheme(o.value);
            onPicked();
          }}
          aria-pressed={theme === o.value}
          className={`text-xs font-bold rounded-full px-3 py-1 whitespace-nowrap transition-colors ${
            theme === o.value ? "bg-white text-brand-green" : "bg-white/20 text-white"
          }`}
        >
          {o.emoji} {o.label}
        </button>
      ))}
    </div>
  );
}
