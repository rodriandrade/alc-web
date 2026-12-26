"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import type { Valores, VistaId } from "@/lib/panel/tipos";

/** Mensajes entre el panel y /panel/vista-previa. */
export type MensajeVista = {
  tipo: "panel:contenido";
  vista: VistaId;
  valores: Valores;
  modulos: string[];
};
export type RespuestaVista = { tipo: "panel:lista" } | { tipo: "panel:alto"; alto: number };

const anchos = { mobile: 390, desktop: 1440 };
type Dispositivo = keyof typeof anchos;

type LivePreviewProps = { vista: VistaId; valores: Valores; modulos: string[] };

/**
 * "Así se ve". Es un iframe con el ancho real de cada dispositivo, achicado para
 * que entre: así los breakpoints y los estilos son los de la web.
 */
export function LivePreview({ vista, valores, modulos }: LivePreviewProps) {
  const marcoRef = useRef<HTMLIFrameElement>(null);
  const cajaRef = useRef<HTMLDivElement>(null);
  const [dispositivo, setDispositivo] = useState<Dispositivo>("mobile");
  const [alto, setAlto] = useState(600);
  const [caja, setCaja] = useState(0);

  const enviar = useCallback(() => {
    const mensaje: MensajeVista = { tipo: "panel:contenido", vista, valores, modulos };
    marcoRef.current?.contentWindow?.postMessage(mensaje, window.location.origin);
  }, [vista, valores, modulos]);

  useEffect(() => {
    enviar();
    const recibir = (event: MessageEvent<RespuestaVista>) => {
      if (event.source !== marcoRef.current?.contentWindow) return;
      if (event.origin !== window.location.origin) return;
      if (event.data.tipo === "panel:lista") enviar();
      if (event.data.tipo === "panel:alto") setAlto(event.data.alto);
    };
    window.addEventListener("message", recibir);
    return () => window.removeEventListener("message", recibir);
  }, [enviar]);

  useEffect(() => {
    const elemento = cajaRef.current;
    if (!elemento) return;
    const observador = new ResizeObserver(([entrada]) => setCaja(entrada.contentRect.width));
    observador.observe(elemento);
    return () => observador.disconnect();
  }, []);

  const ancho = anchos[dispositivo];
  const escala = caja ? Math.min(1, caja / ancho) : 0;

  return (
    <aside className="pnl-tarjeta pnl-vista" aria-label="Así se ve">
      <header className="pnl-vista-cabecera">
        <h2 className="pnl-h2">Así se ve</h2>
        <div className="pnl-segmentos">
          {(["mobile", "desktop"] as const).map((opcion) => (
            <button
              key={opcion}
              type="button"
              aria-pressed={dispositivo === opcion}
              onClick={() => setDispositivo(opcion)}
            >
              {opcion === "mobile" ? "Mobile" : "Desktop"}
            </button>
          ))}
        </div>
      </header>

      <div className="pnl-vista-fondo">
        <div ref={cajaRef} className="pnl-vista-caja" style={{ height: alto * escala }}>
          <iframe
            ref={marcoRef}
            src="/panel/vista-previa"
            title="Vista previa de la web"
            style={{ width: ancho, height: alto, transform: `scale(${escala})` }}
          />
        </div>
      </div>
    </aside>
  );
}
