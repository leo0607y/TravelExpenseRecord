import { getServerTheme } from "@/lib/theme";
import { renderAppIcon } from "@/lib/app-icon";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export const dynamic = "force-dynamic";

export default function AppleIcon() {
  return renderAppIcon(getServerTheme(), { size: 180, artWidth: 150, artHeight: 125 });
}
