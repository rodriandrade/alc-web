"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";

import * as servicio from "@/lib/panel/servicio";
import { texto } from "@/lib/panel/reglas";
import type { DatosPanel, Registro, Usuaria, Valores } from "@/lib/panel/tipos";
import { Dialog } from "./ui/Dialog";
import { PanelButton } from "./ui/PanelButton";
import { Toast } from "./ui/Toast";

type Confirmacion = {
  titulo: string;
  detalle: string;
  accion: string;
  peligro?: boolean;
  alConfirmar?: () => void;
};

type PanelContexto = {
  datos: DatosPanel;
  /** Hay cambios sin guardar en el formulario abierto. */
  sucio: boolean;
  setSucio: (sucio: boolean) => void;
  avisar: (mensaje: string) => void;
  confirmar: (confirmacion: Confirmacion) => void;
  /** Guarda o crea. Con `destino`, además lo mueve a otra lista. Devuelve si pudo. */
  guardarRegistro: (coleccion: string, registro: Registro, destino?: string) => Promise<boolean>;
  borrarRegistro: (coleccion: string, id: string) => Promise<boolean>;
  intercambiar: (coleccion: string, idA: string, idB: string) => Promise<boolean>;
  guardarUnico: (clave: string, valores: Valores) => Promise<boolean>;
  guardarUsuaria: (usuaria: Usuaria) => Promise<boolean>;
  eliminarUsuaria: (id: string) => Promise<boolean>;
};

const Contexto = createContext<PanelContexto | null>(null);

export function usePanel(): PanelContexto {
  const contexto = useContext(Contexto);
  if (!contexto) throw new Error("usePanel tiene que usarse dentro de <PanelProvider>.");
  return contexto;
}

type PanelProviderProps = { inicial: DatosPanel; children: ReactNode };

export function PanelProvider({ inicial, children }: PanelProviderProps) {
  const [datos, setDatos] = useState(inicial);
  const [sucio, setSucio] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [confirmacion, setConfirmacion] = useState<Confirmacion | null>(null);
  const temporizador = useRef<ReturnType<typeof setTimeout> | null>(null);

  const avisar = useCallback((nuevo: string) => {
    if (temporizador.current) clearTimeout(temporizador.current);
    setMensaje(nuevo);
    temporizador.current = setTimeout(() => setMensaje(""), 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (temporizador.current) clearTimeout(temporizador.current);
    };
  }, []);

  useEffect(() => {
    if (!sucio) return;
    const frenar = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", frenar);
    return () => window.removeEventListener("beforeunload", frenar);
  }, [sucio]);

  const valor = useMemo<PanelContexto>(() => {
    const intentar = async (pedido: () => Promise<void>, aplicar: () => void) => {
      try {
        await pedido();
        aplicar();
        return true;
      } catch {
        avisar("No se pudo guardar. Probá de nuevo.");
        return false;
      }
    };

    const setLista = (coleccion: string, cambiar: (registros: Registro[]) => Registro[]) =>
      setDatos((previo) => ({
        ...previo,
        colecciones: {
          ...previo.colecciones,
          [coleccion]: cambiar(previo.colecciones[coleccion] ?? []),
        },
      }));

    return {
      datos,
      sucio,
      setSucio,
      avisar,
      confirmar: setConfirmacion,

      guardarRegistro: (coleccion, registro, destino = coleccion) =>
        intentar(
          async () => {
            await servicio.guardarRegistro(destino, registro);
            if (destino !== coleccion) await servicio.borrarRegistro(coleccion, registro.id);
          },
          () => {
            const anterior = datos.colecciones[coleccion]?.find(({ id }) => id === registro.id);

            if (destino !== coleccion) {
              setLista(coleccion, (registros) => registros.filter(({ id }) => id !== registro.id));
            }
            setLista(destino, (registros) =>
              registros.some(({ id }) => id === registro.id)
                ? registros.map((item) => (item.id === registro.id ? registro : item))
                : [registro, ...registros]
            );

            // Si cambia el nombre de un rubro, los locales lo siguen.
            // En el backend conviene relacionarlos por id y no por nombre.
            if (coleccion === "marcas/rubros" && anterior) {
              const viejo = texto(anterior.valores.titulo);
              const nuevo = texto(registro.valores.titulo);
              for (const lista of ["marcas/locales", "marcas/gondolas"]) {
                setLista(lista, (registros) =>
                  registros.map((item) =>
                    item.valores.rubro === viejo
                      ? { ...item, valores: { ...item.valores, rubro: nuevo } }
                      : item
                  )
                );
              }
            }
          }
        ),

      borrarRegistro: (coleccion, id) =>
        intentar(
          () => servicio.borrarRegistro(coleccion, id),
          () => setLista(coleccion, (registros) => registros.filter((item) => item.id !== id))
        ),

      intercambiar: (coleccion, idA, idB) => {
        const registros = [...(datos.colecciones[coleccion] ?? [])];
        const a = registros.findIndex(({ id }) => id === idA);
        const b = registros.findIndex(({ id }) => id === idB);
        if (a < 0 || b < 0) return Promise.resolve(false);
        [registros[a], registros[b]] = [registros[b], registros[a]];
        return intentar(
          () => servicio.guardarOrden(coleccion, registros.map(({ id }) => id)),
          () => setLista(coleccion, () => registros)
        );
      },

      guardarUnico: (clave, valores) =>
        intentar(
          () => servicio.guardarUnico(clave, valores),
          () =>
            setDatos((previo) => ({ ...previo, unicos: { ...previo.unicos, [clave]: valores } }))
        ),

      guardarUsuaria: (usuaria) =>
        intentar(
          () => servicio.guardarUsuaria(usuaria),
          () => setDatos((previo) => ({ ...previo, usuarias: [...previo.usuarias, usuaria] }))
        ),

      eliminarUsuaria: (id) =>
        intentar(
          () => servicio.eliminarUsuaria(id),
          () =>
            setDatos((previo) => ({
              ...previo,
              usuarias: previo.usuarias.filter((usuaria) => usuaria.id !== id),
            }))
        ),
    };
  }, [datos, sucio, avisar]);

  return (
    <Contexto.Provider value={valor}>
      {children}

      <Dialog
        abierto={confirmacion !== null}
        titulo={confirmacion?.titulo ?? ""}
        alCerrar={() => setConfirmacion(null)}
        acciones={
          <>
            <PanelButton onClick={() => setConfirmacion(null)}>
              {confirmacion?.alConfirmar ? "Cancelar" : "Cerrar"}
            </PanelButton>
            {confirmacion?.alConfirmar && (
              <PanelButton
                variant={confirmacion.peligro ? "peligro" : "principal"}
                onClick={() => {
                  const accion = confirmacion.alConfirmar;
                  setConfirmacion(null);
                  accion?.();
                }}
              >
                {confirmacion.accion}
              </PanelButton>
            )}
          </>
        }
      >
        <p className="pnl-gris">{confirmacion?.detalle}</p>
      </Dialog>

      <Toast mensaje={mensaje} />
    </Contexto.Provider>
  );
}
