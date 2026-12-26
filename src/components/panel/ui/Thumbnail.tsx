import Image from "next/image";

type ThumbnailProps = { src?: string; alternativa: string; logo?: boolean };

/** Miniatura de una fila. Sin foto, muestra un texto corto en lugar de un cuadro vacío. */
export function Thumbnail({ src, alternativa, logo = false }: ThumbnailProps) {
  if (!src) {
    return (
      <span className="pnl-mini" aria-hidden="true">
        {alternativa.slice(0, 3)}
      </span>
    );
  }
  return (
    <Image
      src={src}
      alt=""
      width={72}
      height={56}
      unoptimized
      className={`pnl-mini ${logo ? "pnl-mini-logo" : ""}`.trim()}
    />
  );
}
