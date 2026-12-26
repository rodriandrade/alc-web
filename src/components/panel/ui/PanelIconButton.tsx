import type { ButtonHTMLAttributes, ReactNode } from "react";

type PanelIconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  /** Se lee en lectores de pantalla y al pasar el mouse. */
  label: string;
  children: ReactNode;
};

export function PanelIconButton({
  label,
  type = "button",
  className = "",
  ...buttonProps
}: PanelIconButtonProps) {
  return (
    <button
      {...buttonProps}
      type={type}
      aria-label={label}
      title={label}
      className={`pnl-btn-icono ${className}`.trim()}
    />
  );
}
