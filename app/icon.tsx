import { getServerTheme } from "@/lib/theme";
import { renderAppIcon } from "@/lib/app-icon";

export const size = { width: 48, height: 48 };
export const contentType = "image/png";
export const dynamic = "force-dynamic";

export default function Icon() {
  return renderAppIcon(getServerTheme(), { size: 48, artWidth: 42, artHeight: 35, borderRadius: 12 });
}
