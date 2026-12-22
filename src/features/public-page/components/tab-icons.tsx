import { BagHeartIcon } from "@solar-icons/react/linear/bag-heart";
import { ClockCircleIcon } from "@solar-icons/react/linear/clock-circle";
import { GalleryIcon } from "@solar-icons/react/linear/gallery";
import { MapPointIcon } from "@solar-icons/react/linear/map-point";
import { ShopIcon } from "@solar-icons/react/linear/shop";
import type { TabIcons } from "./panels";

/** Icônes des rubriques, pour les onglets en tuiles. */
export const tabIcons: TabIcons = {
  articles: <BagHeartIcon />,
  images: <GalleryIcon />,
  horaires: <ClockCircleIcon />,
  acces: <MapPointIcon />,
  "a-propos": <ShopIcon />,
};
