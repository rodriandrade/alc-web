import type { ButtonHTMLAttributes } from "react";

type PanelButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "principal" | "contorno" | "peligro";
  size?: "md" | "sm";
};

export function PanelButton({
  variant = "contorno",
  size = "md",
  type = "button",
  className = "",
  ...buttonProps
}: PanelButtonProps) {
  return (
    <button
      {...buttonProps}
      type={type}
      className={`pnl-btn pnl-btn-${variant} ${size === "sm" ? "pnl-btn-sm" : ""} ${className}`.trim()}
    />
  );
}
