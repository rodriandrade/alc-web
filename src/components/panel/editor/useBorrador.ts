"use client";

import { useEffect, useState } from "react";

import { validar } from "@/lib/panel/reglas";
import type { Esquema, Valor, Valores } from "@/lib/panel/tipos";
import { usePanel } from "../PanelProvider";

/** Estado del formulario abierto: valores, módulos agregados y errores. */
export function useBorrador(esquema: Esquema, inicial: Valores, modulosIniciales: string[] = []) {
  const { setSucio } = usePanel();
  const [valores, setValores] = useState(inicial);
  const [modulos, setModulos] = useState(modulosIniciales);
  const [errores, setErrores] = useState<Record<string, string>>({});

  useEffect(() => () => setSucio(false), [setSucio]);

  const cambiar = (id: string, valor: Valor) => {
    setValores((previo) => ({ ...previo, [id]: valor }));
    setErrores((previo) => {
      const resto = { ...previo };
      delete resto[id];
      return resto;
    });
    setSucio(true);
  };

  /** Marca los errores, lleva la pantalla al primero y devuelve si está todo bien. */
  const revisar = (soloTitulo = false): boolean => {
    let nuevos = validar(esquema, valores, modulos);
    if (soloTitulo) nuevos = nuevos.titulo ? { titulo: nuevos.titulo } : {};
    setErrores(nuevos);
    if (Object.keys(nuevos).length === 0) return true;
    requestAnimationFrame(() => {
      const grupo = document.querySelector<HTMLElement>("[data-error]");
      grupo?.scrollIntoView({ block: "center" });
      grupo
        ?.querySelector<HTMLElement>("input:not([hidden]), textarea, select, button")
        ?.focus({ preventScroll: true });
    });
    return false;
  };

  return {
    valores,
    modulos,
    errores,
    cambiar,
    revisar,
    agregarModulo: (id: string) => {
      setModulos((previo) => [...previo, id]);
      setSucio(true);
    },
    sacarModulo: (id: string) => {
      setModulos((previo) => previo.filter((modulo) => modulo !== id));
      setSucio(true);
    },
    descartar: () => {
      setValores(inicial);
      setModulos(modulosIniciales);
      setErrores({});
      setSucio(false);
    },
  };
}

export type Borrador = ReturnType<typeof useBorrador>;
