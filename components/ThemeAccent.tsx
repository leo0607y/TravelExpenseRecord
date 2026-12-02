"use client";

import type { ComponentType } from "react";
import { useTheme } from "@/lib/theme-context";
import type { ThemeName } from "@/lib/theme";
import GuamAccent from "./guam-illustrations/GuamAccent";
import KoreaAccent from "./korea-illustrations/KoreaAccent";
import SnowAccent from "./snow-illustrations/SnowAccent";

type AccentComponent = ComponentType<{ index: number; className?: string }>;

/**
 * テーマごとの装飾イラスト部品（標準テーマは null）。
 * 新しい旅行先テーマを足すときは、ここに1行足せば ThemeAccent / ThemeAccentStrip / ThemeBackdrop に反映される。
 */
export const THEME_ACCENTS: Record<ThemeName, AccentComponent | null> = {
  default: null,
  guam: GuamAccent,
  korea: KoreaAccent,
  snow: SnowAccent,
};

/**
 * 現在のテーマに応じた装飾イラストを1つ描く。
 * indexごとに絵柄が決まるので、同じ画面でindexをずらせば別々の絵柄が出る。
 * 標準テーマでは何も描かない。
 */
export default function ThemeAccent({ index, className }: { index: number; className?: string }) {
  const { theme } = useTheme();
  const Accent = THEME_ACCENTS[theme];
  if (!Accent) return null;
  return <Accent index={index} className={className} />;
}
