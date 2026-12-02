import Snowflake from "./Snowflake";
import Snowboard from "./Snowboard";
import Snowboarder from "./Snowboarder";
import Snowman from "./Snowman";
import SnowMountain from "./SnowMountain";
import Gondola from "./Gondola";
import SkiLift from "./SkiLift";
import Goggles from "./Goggles";
import Beanie from "./Beanie";
import Mittens from "./Mittens";
import HotCocoa from "./HotCocoa";
import SnowMonkey from "./SnowMonkey";
import CurryRice from "./CurryRice";
import Ramen from "./Ramen";
import SnowyPine from "./SnowyPine";
import LogCabin from "./LogCabin";
import Kamakura from "./Kamakura";
import SnowRabbit from "./SnowRabbit";
import LiftTicket from "./LiftTicket";
import SnowBoots from "./SnowBoots";
import Sled from "./Sled";
import Icicles from "./Icicles";
import HandWarmer from "./HandWarmer";
import SnowFox from "./SnowFox";
import SnowGlobe from "./SnowGlobe";
import SlopeScene from "./SlopeScene";

export {
  Snowflake,
  Snowboard,
  Snowboarder,
  Snowman,
  SnowMountain,
  Gondola,
  SkiLift,
  Goggles,
  Beanie,
  Mittens,
  HotCocoa,
  SnowMonkey,
  CurryRice,
  Ramen,
  SnowyPine,
  LogCabin,
  Kamakura,
  SnowRabbit,
  LiftTicket,
  SnowBoots,
  Sled,
  Icicles,
  HandWarmer,
  SnowFox,
  SnowGlobe,
  SlopeScene,
};

// 小さく散らす用のアイコン群。似た色・形が隣り合わないよう、
// 小物・食べ物・景色・生き物を交互に並べている。
// （SnowMountain / SlopeScene は横長の情景なので小アイコンには含めない）
export const SNOW_ICONS = [
  Snowflake,
  Snowboard,
  HotCocoa,
  Snowman,
  Goggles,
  SnowyPine,
  Beanie,
  Gondola,
  SnowRabbit,
  Mittens,
  CurryRice,
  SkiLift,
  Snowboarder,
  LogCabin,
  HandWarmer,
  SnowFox,
  LiftTicket,
  Kamakura,
  Ramen,
  SnowBoots,
  SnowMonkey,
  Icicles,
  Sled,
  SnowGlobe,
] as const;
