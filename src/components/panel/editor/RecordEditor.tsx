"use client";

import { useRouter } from "next/navigation";

import { estadoReal, hoy, texto } from "@/lib/panel/reglas";
import type { Registro, Seccion, SubseccionLista } from "@/lib/panel/tipos";
import { usePanel } from "../PanelProvider";
import { PageHeader } from "../ui/PageHeader";
import { PanelButton } from "../ui/PanelButton";
import { StatusBadge } from "../ui/StatusBadge";
import { EditorForm } from "./EditorForm";
import { SaveBar } from "./SaveBar";
import { useBorrador } from "./useBorrador";

type RecordEditorProps = {
  seccion: Seccion;
  subseccion: SubseccionLista;
  registro: Registro;
  esNuevo?: boolean;
};

/** Alta y edición de un elemento de una lista: noticia, promo, local, beneficio… */
export function RecordEditor({ seccion, subseccion, registro, esNuevo = false }: RecordEditorProps) {
  const router = useRouter();
  const panel = usePanel();
  const { coleccion, esquema, nombre, femenino, puedeMoverse } = subseccion;
  const borrador = useBorrador(
    esquema,
    puedeMoverse ? { ...registro.valores, subseccion: subseccion.id } : registro.valores,
    registro.modulos
  );
  const { valores, modulos } = borrador;

  const base = `/panel/${seccion.id}`;
  const esRubro = coleccion === "marcas/rubros";
  const publicado = registro.estado === "publicado" || registro.estado === "programado";
  const programa = texto(valores.desde) > hoy();
  const nuevo = femenino ? `Nueva ${nombre}` : `Nuevo ${nombre}`;

  const guardar = async (publicar: boolean) => {
    if (!borrador.revisar(!publicar)) {
      panel.avisar("Revisá los campos marcados en rojo");
      return;
    }
    const { subseccion: elegida, ...resto } = valores;
    const destinoId = puedeMoverse ? texto(elegida) : subseccion.id;
    const destino = puedeMoverse ? `${seccion.id}/${destinoId}` : coleccion;

    const guardado = await panel.guardarRegistro(
      coleccion,
      {
        ...registro,
        estado: publicar ? (programa ? "programado" : "publicado") : "borrador",
        // La fecha de publicación no cambia si solo se corrige algo ya publicado.
        publicadoEl: publicar
          ? publicado && registro.publicadoEl
            ? registro.publicadoEl
            : new Date().toISOString()
          : registro.publicadoEl,
        modulos,
        valores: resto,
      },
      destino
    );
    if (!guardado) return;

    panel.setSucio(false);
    panel.avisar(
      !publicar ? "Guardado como borrador" : programa ? "Quedó programado" : "Publicado en la web"
    );
    router.push(`${base}/${destinoId}`);
  };

  const duplicar = async () => {
    const copia: Registro = {
      ...registro,
      id: crypto.randomUUID(),
      estado: "borrador",
      publicadoEl: undefined,
      valores: { ...registro.valores, titulo: `${texto(registro.valores.titulo)} (copia)` },
    };
    if (await panel.guardarRegistro(coleccion, copia)) {
      panel.setSucio(false);
      panel.avisar("Duplicado como borrador");
      router.push(`${base}/${subseccion.id}/${copia.id}`);
    }
  };

  const borrar = () => {
    const titulo = texto(registro.valores.titulo);
    const enUso = esRubro
      ? ["marcas/locales", "marcas/gondolas"]
          .flatMap((lista) => panel.datos.colecciones[lista] ?? [])
          .filter((local) => local.valores.rubro === titulo).length
      : 0;

    if (enUso) {
      panel.confirmar({
        titulo: "Este rubro está en uso",
        detalle: `Lo ${enUso === 1 ? "tiene 1 local" : `tienen ${enUso} locales`}. Cambiales el rubro antes de borrarlo.`,
        accion: "",
      });
      return;
    }
    panel.confirmar({
      titulo: `¿Borrar «${titulo}»?`,
      detalle: esRubro
        ? "No se puede deshacer."
        : "No se puede deshacer. Si solo querés que no se vea, ocultalo.",
      accion: "Borrar",
      peligro: true,
      alConfirmar: async () => {
        if (await panel.borrarRegistro(coleccion, registro.id)) {
          panel.setSucio(false);
          panel.avisar("Borrado");
          router.push(`${base}/${subseccion.id}`);
        }
      },
    });
  };

  return (
    <>
      <PageHeader
        titulo={esNuevo ? nuevo : texto(registro.valores.titulo)}
        migas={[
          { label: seccion.titulo, href: base },
          { label: subseccion.titulo, href: `${base}/${subseccion.id}` },
          { label: esNuevo ? nuevo : "Editar" },
        ]}
        acciones={
          !esNuevo && (
            <>
              <StatusBadge estado={estadoReal(registro)} femenino={femenino} />
              {/* Se duplica lo guardado: con cambios pendientes, primero hay que guardar. */}
              <PanelButton size="sm" disabled={panel.sucio} onClick={duplicar}>
                Duplicar
              </PanelButton>
              <PanelButton size="sm" variant="peligro" onClick={borrar}>
                Borrar
              </PanelButton>
            </>
          )
        }
      />

      <EditorForm esquema={esquema} borrador={borrador} />

      <SaveBar sucio={panel.sucio}>
        {!esRubro && (
          <PanelButton onClick={() => guardar(false)}>
            {publicado && !esNuevo ? "Pasar a borrador" : "Guardar borrador"}
          </PanelButton>
        )}
        <PanelButton variant="principal" onClick={() => guardar(true)}>
          {esRubro ? "Guardar" : programa ? "Programar" : "Publicar"}
        </PanelButton>
      </SaveBar>
    </>
  );
}
