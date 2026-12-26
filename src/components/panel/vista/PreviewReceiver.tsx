"use client";

import { useEffect, useRef, useState } from "react";

import type { MensajeVista, RespuestaVista } from "./LivePreview";
import { PreviewContent } from "./PreviewContent";

/** Lado de adentro del iframe: recibe el borrador y avisa cuánto mide. */
export function PreviewReceiver() {
  const ref = useRef<HTMLDivElement>(null);
  const [contenido, setContenido] = useState<MensajeVista | null>(null);

  useEffect(() => {
    const responder = (respuesta: RespuestaVista) =>
      window.parent.postMessage(respuesta, window.location.origin);

    const recibir = (event: MessageEvent<MensajeVista>) => {
      if (event.origin !== window.location.origin || event.source !== window.parent) return;
      if (event.data?.tipo === "panel:contenido") setContenido(event.data);
    };
    window.addEventListener("message", recibir);
    responder({ tipo: "panel:lista" });

    const elemento = ref.current;
    const observador = new ResizeObserver(() => {
      if (elemento) responder({ tipo: "panel:alto", alto: Math.ceil(elemento.offsetHeight) });
    });
    if (elemento) observador.observe(elemento);

    return () => {
      window.removeEventListener("message", recibir);
      observador.disconnect();
    };
  }, []);

  return <div ref={ref}>{contenido && <PreviewContent {...contenido} />}</div>;
}
