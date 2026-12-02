export type ThemeName = "default" | "guam" | "korea" | "snow";

/** 旅行先テーマ（標準以外）。イラストや挨拶文を持つテーマの一覧 */
export type DestinationTheme = Exclude<ThemeName, "default">;

export const THEME_NAMES: readonly ThemeName[] = ["default", "guam", "korea", "snow"];

export function isThemeName(value: unknown): value is ThemeName {
  return typeof value === "string" && (THEME_NAMES as readonly string[]).includes(value);
}

// 手動で特定テーマに固定したい場合はここを書き換えてデプロイする（自動切り替えより優先）。
// 通常は null のままにしておくこと。旅行が全て終わったら "default" にする。
// 例：スノボ旅行の期間中、全員の表示とLINEの挨拶をスノボに揃えたいときは "snow" にする。
const MANUAL_OVERRIDE: ThemeName | null = null;

// 自動切り替えスケジュール（日本時間基準、比較はUTCで行う）
// 　〜9/3 23:00 JST        : 韓国テーマ（強制）
// 　9/3 23:00〜9/8 06:00   : グアムテーマ（強制）
// 　9/8 06:00〜9/9 10:00   : 韓国テーマ（強制）
// 　9/9 10:00 JST〜        : 標準/グアム/韓国/スノボをユーザーが自由に選択可能（初期値は韓国）
// 　12/2 00:00 JST〜       : 冬シーズン。初期値（とLINEの挨拶）をスノボに切り替え。自由選択は継続
//     （選択の切り替えは lib/theme-context.tsx が担当）
const GUAM_SWITCH_AT = new Date("2026-09-03T14:00:00.000Z"); // 2026-09-03 23:00 JST
const KOREA_SWITCH_AT = new Date("2026-09-07T21:00:00.000Z"); // 2026-09-08 06:00 JST
export const FREE_CHOICE_AT = new Date("2026-09-09T01:00:00.000Z"); // 2026-09-09 10:00 JST
const SNOW_SWITCH_AT = new Date("2026-12-01T15:00:00.000Z"); // 2026-12-02 00:00 JST

/** 現在時刻において自動スケジュール上あるべきテーマ（手動固定があればそれを優先） */
export function getScheduledTheme(now: Date = new Date()): DestinationTheme {
  if (MANUAL_OVERRIDE && MANUAL_OVERRIDE !== "default") return MANUAL_OVERRIDE;
  if (now < GUAM_SWITCH_AT) return "korea";
  if (now < KOREA_SWITCH_AT) return "guam";
  if (now < SNOW_SWITCH_AT) return "korea";
  return "snow";
}

/** この時刻以降、ユーザーがUIテーマを自由に選択できるようになる */
export function isFreeChoiceEnabled(now: Date = new Date()): boolean {
  if (MANUAL_OVERRIDE) return false;
  return now >= FREE_CHOICE_AT;
}

/** サーバー側の初期レンダリングに使うテーマ（自由選択期間中はクライアント側で上書きされうる） */
export function getServerTheme(now: Date = new Date()): ThemeName {
  if (MANUAL_OVERRIDE) return MANUAL_OVERRIDE;
  return getScheduledTheme(now);
}

const THEME_MESSAGES: Record<DestinationTheme, { greeting: string; signoff: string }> = {
  guam: { greeting: "🌺 ハファデイ！", signoff: "🌴 Si Yu'os Ma'åse'" },
  korea: { greeting: "🇰🇷 アンニョンハセヨ！", signoff: "🐯 감사합니다" },
  snow: { greeting: "🏂 今日もゲレンデ日和！", signoff: "❄️ ケガなく楽しく滑ろう" },
};

// LINEへの送信テキストに、送信時点でスケジュールされているテーマの挨拶を添える。
// 個々のユーザーがUIで選んだ表示テーマとは独立（グループ全員に届く文面は一つに統一する必要があるため）。
export function themeLineMessage(text: string, now: Date = new Date()): string {
  const theme = getScheduledTheme(now);
  const { greeting, signoff } = THEME_MESSAGES[theme];
  return `${greeting}\n\n${text}\n\n${signoff}`;
}
