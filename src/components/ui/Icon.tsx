import {
  Search,
  Menu,
  Location,
  Close,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Share,
  Link as LinkIcon,
  Download,
  Star,
  Tag as TagIcon,
} from "@carbon/icons-react";

import type { ComponentType, SVGProps } from "react";

const iconMap = {
  search: Search,
  menu: Menu,
  location: Location,
  close: Close,
  "arrow-right": ArrowRight,
  "arrow-left": ArrowLeft,
  "arrow-up-right": ArrowUpRight,
  "chevron-down": ChevronDown,
  "chevron-right": ChevronRight,
  share: Share,
  link: LinkIcon,
  download: Download,
  star: Star,
  tag: TagIcon,
} satisfies Record<string, ComponentType<SVGProps<SVGSVGElement>>>;

type IconProps = {
  name: keyof typeof iconMap;
  size?: number;
  className?: string;
  "aria-label"?: string;
};

export function Icon({
  name,
  size = 24,
  className = "",
  "aria-label": ariaLabel,
}: IconProps) {
  const IconComponent = iconMap[name];

  return (
    <IconComponent
      size={size}
      className={className}
      aria-hidden={ariaLabel ? undefined : true}
      aria-label={ariaLabel}
    />
  );
}