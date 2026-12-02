"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { isThemeName, type ThemeName } from "./theme";

// 端末ごとに保存した選択テーマのキー。
// シーズン切り替え時に全員の表示を新しい初期テーマへ揃えたいときは、末尾の版を上げて過去の選択をリセットする。
// （v2: 2026-12 スノボシーズン開始時にリセット。以降はまた各自が自由に選べる）
const STORAGE_KEY = "tabipay-theme-pref-v2";

interface ThemeContextValue {
  theme: ThemeName;
  freeChoiceEnabled: boolean;
  setTheme: (theme: ThemeName) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({
  serverTheme,
  freeChoiceEnabled,
  children,
}: {
  serverTheme: ThemeName;
  freeChoiceEnabled: boolean;
  children: React.ReactNode;
}) {
  const [theme, setThemeState] = useState<ThemeName>(serverTheme);

  // マウント後、自由選択期間中であればlocalStorageの保存値を反映する
  // （初回レンダリングはサーバーと必ず一致させ、hydrationミスマッチを避ける）
  useEffect(() => {
    if (!freeChoiceEnabled) return;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (isThemeName(saved)) {
        setThemeState(saved);
        if (saved === "default") delete document.documentElement.dataset.theme;
        else document.documentElement.dataset.theme = saved;
      }
    } catch {
      // localStorageが使えない環境ではサーバーテーマのまま
    }
  }, [freeChoiceEnabled]);

  const setTheme = (next: ThemeName) => {
    setThemeState(next);
    if (next === "default") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // 保存できなくても表示の切り替え自体は反映する
    }
  };

  return <ThemeContext.Provider value={{ theme, freeChoiceEnabled, setTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
