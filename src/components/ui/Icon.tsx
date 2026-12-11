
import {
    Search,
    Menu,
    Location,
    Close,
    ArrowRight,
    ArrowLeft,
    ArrowUpRight,
    ChevronDown,
    ChevronRight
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
  } satisfies Record<
    string,
    ComponentType<SVGProps<SVGSVGElement>>
  >;
  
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
  