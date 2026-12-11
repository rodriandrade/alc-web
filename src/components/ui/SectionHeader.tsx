
import { Eyebrow } from "./Eyebrow";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  className = "",
}: SectionHeaderProps) {
  return (
    <header className={`sec-cabecera ${className}`.trim()}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}

      <h2 className="t-h2">{title}</h2>

      {description && (
        <p className="t-bajada">{description}</p>
      )}
    </header>
  );
}
