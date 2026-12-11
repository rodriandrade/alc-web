
import type { ReactNode } from "react";

type TagSize = "default" | "hero" | "section" | "card" | "note";

type TagVariant = "pink" | "white" | "outline";

type TagProps = {
  children: ReactNode;
  size?: TagSize;
  variant?: TagVariant;
  className?: string;
};

export function Tag({
  children,
  size = "default",
  variant = "pink",
  className = "",
}: TagProps) {
  const classes = [
    "tag",
    size !== "default" && `tag-${size}`,
    variant === "white" && "tag-blanco",
    variant === "outline" && "tag-contorno",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <span className={classes}>{children}</span>;
}
