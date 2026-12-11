
import type { ButtonHTMLAttributes } from "react";
import { ArrowLeft, ArrowRight } from "@carbon/icons-react";

type ArrowButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  direction: "left" | "right";
  label: string;
};

export function ArrowButton({
  direction,
  label,
  type = "button",
  ...buttonProps
}: ArrowButtonProps) {
  const ArrowIcon = direction === "left" ? ArrowLeft : ArrowRight;

  return (
    <button
      {...buttonProps}
      type={type}
      className="btn-icono"
      aria-label={label}
    >
      <ArrowIcon aria-hidden="true" />
    </button>
  );
}
