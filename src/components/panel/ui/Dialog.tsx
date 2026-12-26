"use client";

import { useEffect, useId, useRef } from "react";
import type { ReactNode } from "react";

type DialogProps = {
  abierto: boolean;
  titulo: string;
  children: ReactNode;
  acciones: ReactNode;
  alCerrar: () => void;
};

/** <dialog> nativo: queda centrado, atrapa el foco y se cierra con Escape o tocando afuera. */
export function Dialog({ abierto, titulo, children, acciones, alCerrar }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const tituloId = useId();

  useEffect(() => {
    const dialogo = ref.current;
    if (!dialogo) return;
    if (abierto && !dialogo.open) dialogo.showModal();
    if (!abierto && dialogo.open) dialogo.close();
  }, [abierto]);

  return (
    <dialog
      ref={ref}
      className="pnl-dialogo"
      aria-labelledby={tituloId}
      onClose={alCerrar}
      onClick={(event) => {
        if (event.target === event.currentTarget) alCerrar();
      }}
    >
      {abierto && (
        <div className="pnl-dialogo-caja">
          <h2 id={tituloId} className="pnl-h2">
            {titulo}
          </h2>
          {children}
          <div className="pnl-dialogo-acciones">{acciones}</div>
        </div>
      )}
    </dialog>
  );
}
