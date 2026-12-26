"use client";

import { useState } from "react";
import { Add } from "@carbon/icons-react";

import type { Usuaria } from "@/lib/panel/tipos";
import { usePanel } from "../PanelProvider";
import { Dialog } from "../ui/Dialog";
import { PageHeader } from "../ui/PageHeader";
import { PanelButton } from "../ui/PanelButton";
import { Thumbnail } from "../ui/Thumbnail";

const MAXIMO = 5;

export function UsersScreen() {
  const { datos, guardarUsuaria, eliminarUsuaria, confirmar, avisar } = usePanel();
  const [agregando, setAgregando] = useState(false);
  const { usuarias } = datos;
  const administradoras = usuarias.filter(({ rol }) => rol === "Administradora").length;

  const agregar = async (formulario: FormData) => {
    const nombre = String(formulario.get("nombre") ?? "").trim();
    if (!nombre) return;
    const rol: Usuaria["rol"] =
      formulario.get("rol") === "Administradora" ? "Administradora" : "Editora";
    if (await guardarUsuaria({ id: crypto.randomUUID(), nombre, rol })) {
      setAgregando(false);
      avisar("Cuenta agregada");
    }
  };

  return (
    <>
      <PageHeader
        titulo="Usuarias"
        descripcion={`Hasta ${MAXIMO} cuentas. Las administradoras agregan y eliminan cuentas. Las editoras cambian todo el contenido.`}
        acciones={
          <PanelButton
            variant="principal"
            disabled={usuarias.length >= MAXIMO}
            onClick={() => setAgregando(true)}
          >
            <Add size={20} aria-hidden="true" />
            Agregar cuenta
          </PanelButton>
        }
      />

      <ul className="pnl-tarjeta pnl-lista">
        {usuarias.map((usuaria) => {
          const esAdministradora = usuaria.rol === "Administradora";
          return (
            <li key={usuaria.id} className="pnl-fila">
              <div className="pnl-fila-orden" />
              <Thumbnail alternativa={usuaria.nombre.slice(0, 1)} />
              <div className="pnl-fila-texto">
                <b>{usuaria.nombre}</b>
                <span className="pnl-gris">
                  {esAdministradora ? "Acceso a todo" : "Edita el contenido"}
                </span>
              </div>
              <span className="pnl-estado">{usuaria.rol}</span>
              <div className="pnl-acciones">
                <PanelButton
                  size="sm"
                  variant="peligro"
                  disabled={esAdministradora && administradoras === 1}
                  title={
                    esAdministradora && administradoras === 1
                      ? "Tiene que quedar una administradora"
                      : undefined
                  }
                  onClick={() =>
                    confirmar({
                      titulo: `¿Eliminar la cuenta «${usuaria.nombre}»?`,
                      detalle: "Pierde el acceso al panel. Lo que publicó queda en la web.",
                      accion: "Eliminar",
                      peligro: true,
                      alConfirmar: async () => {
                        if (await eliminarUsuaria(usuaria.id)) avisar("Cuenta eliminada");
                      },
                    })
                  }
                >
                  Eliminar
                </PanelButton>
              </div>
            </li>
          );
        })}
      </ul>

      <Dialog
        abierto={agregando}
        titulo="Agregar cuenta"
        alCerrar={() => setAgregando(false)}
        acciones={
          <>
            <PanelButton onClick={() => setAgregando(false)}>Cancelar</PanelButton>
            <PanelButton type="submit" form="nueva-usuaria" variant="principal">
              Agregar
            </PanelButton>
          </>
        }
      >
        <form id="nueva-usuaria" action={agregar} className="pnl-campos">
          <div className="pnl-grupo">
            <div className="pnl-etiqueta">
              <label htmlFor="usuaria-nombre">Nombre o email</label>
            </div>
            <input id="usuaria-nombre" name="nombre" className="pnl-campo" required />
          </div>
          <div className="pnl-grupo">
            <div className="pnl-etiqueta">
              <label htmlFor="usuaria-rol">Permiso</label>
            </div>
            <select id="usuaria-rol" name="rol" className="pnl-campo">
              <option>Editora</option>
              <option>Administradora</option>
            </select>
          </div>
        </form>
      </Dialog>
    </>
  );
}
