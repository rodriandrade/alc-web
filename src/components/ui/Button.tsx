
import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { ArrowUpRight } from "@carbon/icons-react";

type ButtonVariant =
  | "principal"
  | "destacado"
  | "contorno"
  | "contorno-transparente"
  | "invertido";

type ButtonSize = "lg" | "xl" | "col" | "sm";

type CommonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  showArrow?: boolean;
  fullWidthMobile?: boolean;
  loading?: boolean;
  className?: string;
};

type ButtonElementProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
    href?: never;
  };

type LinkElementProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children"> & {
    href: string;
  };

type ButtonProps = ButtonElementProps | LinkElementProps;

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "principal",
    size = "lg",
    showArrow = false,
    fullWidthMobile = false,
    loading = false,
    className = "",
  } = props;

  const classes = [
    "btn",
    `btn-${variant}`,
    `btn-${size}`,
    fullWidthMobile && "btn-ancho-m",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span>{children}</span>

      {loading ? (
        <span className="spinner" aria-hidden="true" />
      ) : (
        showArrow &&
        size !== "sm" && (
            <ArrowUpRight className="btn-flecha" aria-hidden="true" />
        )
      )}
    </>
  );

  if ("href" in props && props.href) {
    return (
      <Link
        {...props}
        href={props.href}
        className={classes}
        aria-busy={loading || undefined}
        aria-disabled={loading || undefined}
        tabIndex={loading ? -1 : props.tabIndex}
      >
        {content}
      </Link>
    );
  }

  const {
    type = "button",
    disabled = false,
    ...buttonProps
  } = props as ButtonElementProps;

  return (
    <button
      {...buttonProps}
      type={type}
      disabled={disabled || loading}
      className={classes}
      aria-busy={loading || undefined}
    >
      {content}
    </button>
  );
}
