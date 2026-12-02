import { SNOW_ICONS } from "./index";

/** リストの各行・各カードに小さく添える、indexに応じて決定的に絵柄が変わる雪山イラスト */
export default function SnowAccent({ index, className }: { index: number; className?: string }) {
  const Icon = SNOW_ICONS[((index % SNOW_ICONS.length) + SNOW_ICONS.length) % SNOW_ICONS.length];
  return <Icon className={className} />;
}
