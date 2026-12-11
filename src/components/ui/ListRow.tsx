
import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";

type ListRowProps = {
  label: string;
  children: ReactNode;
  className?: string;
};

export function ListRow({
  label,
  children,
  className = "",
}: ListRowProps) {
  return (
    <div className={`dato ${className}`.trim()}>
      <Eyebrow>{label}</Eyebrow>
      <div>{children}</div>
    </div>
  );
}
