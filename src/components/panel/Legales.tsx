import { Accordion } from "../ui/Accordion";

type LegalesProps = {
  /** Texto del CMS. Los títulos de cada parte van entre **dos asteriscos**. */
  texto?: string;
  defaultOpen?: boolean;
  className?: string;
};

/**
 * Único componente de legales de la web: promos, sorteos y notas usan este.
 * Va a todo el ancho, debajo del contenido y cerrado. Sin texto, no aparece.
 */
export function Legales({ texto, defaultOpen, className }: LegalesProps) {
  if (!texto?.trim()) return null;

  return (
    <Accordion
      eyebrow="Legales"
      title="Términos y condiciones"
      defaultOpen={defaultOpen}
      className={className}
    >
      <p className="t-legal">
        {texto.split(/\*\*(.+?)\*\*/g).map((parte, i) =>
          i % 2 ? <b key={i}>{parte}</b> : parte
        )}
      </p>
    </Accordion>
  );
}
