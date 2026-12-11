
import type { InputHTMLAttributes } from "react";
import { WarningFilled } from "@carbon/icons-react";

type InputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size"
> & {
  label: string;
  size?: "default" | "lg";
  error?: string;
  helperText?: string;
};

export function Input({
  id,
  label,
  size = "default",
  error,
  helperText,
  className = "",
  ...inputProps
}: InputProps) {
  const errorId = id ? `${id}-error` : undefined;
  const helperId = id ? `${id}-helper` : undefined;

  const describedBy = [
    helperText ? helperId : undefined,
    error ? errorId : undefined,
    inputProps["aria-describedby"],
  ]
    .filter(Boolean)
    .join(" ") || undefined;

  return (
    <div className="campo-grupo">
      <label htmlFor={id} className="campo-etiqueta">
        {label}
      </label>

      <input
        {...inputProps}
        id={id}
        className={`campo ${size === "lg" ? "campo-lg" : ""} ${className}`.trim()}
        aria-invalid={error ? true : inputProps["aria-invalid"]}
        aria-describedby={describedBy}
      />

      {helperText && (
        <p id={helperId} className="campo-ayuda">
          {helperText}
        </p>
      )}

      {error && (
        <p id={errorId} className="campo-error" role="alert">
          <WarningFilled aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
