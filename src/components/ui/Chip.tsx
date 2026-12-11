
import { forwardRef } from "react";
import type {
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type ChipProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children" | "aria-pressed" | "aria-selected"
> & {
  children: ReactNode;
  active?: boolean;
  mode?: "toggle" | "tab";
  className?: string;
};

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(
  function Chip(
    {
      children,
      active = false,
      mode = "toggle",
      className = "",
      type = "button",
      ...buttonProps
    },
    ref
  ) {
    return (
      <button
        {...buttonProps}
        ref={ref}
        type={type}
        className={`chip ${className}`.trim()}
        aria-pressed={mode === "toggle" ? active : undefined}
        aria-selected={mode === "tab" ? active : undefined}
        role={mode === "tab" ? "tab" : undefined}
      >
        {children}
      </button>
    );
  }
);
