"use client";

import { useState } from "react";
import { Add } from "@carbon/icons-react";

import { estadoReal, filtrarRegistros, nombreEstado, texto } from "@/lib/panel/reglas";
import type { Estado, Registro, Seccion, SubseccionLista } from "@/lib/panel/tipos";
import { usePanel } from "../PanelProvider";
import { EmptyState } from "../ui/EmptyState";
import { PageHeader } from "../ui/PageHeader";
import { PanelButton } from "../ui/PanelButton";
import { PanelLink } from "../ui/PanelLink";
import { ContentRow } from "./ContentRow";

const POR_TANDA = 30;
const estados: Estado[] = ["publicado", "borrador", "programado", "finalizado", "oculto"];

type ContentListProps = { seccion: Seccion; subseccion: SubseccionLista };

export function ContentList({ seccion, subseccion }: ContentListProps) {
  const { datos, guardarRegistro, intercambiar, avisar } = usePanel();
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState("");
  const [limite, setLimite] = useState(POR_TANDA);

  const { coleccion, femenino, ordenPorNombre } = subseccion;
  const base = `/panel/${seccion.id}/${subseccion.id}`;
  const vista = subseccion.esquema.vista;
  const porNivel = vista === "local" || vista === "gondola";
  const todos = filtrarRegistros(datos.colecciones[coleccion] ?? [], subseccion);

  const buscado = busqueda.trim().toLowerCase();
  const visibles = todos.filter((registro) => {
    const { titulo, bajada, rubro, nivel } = registro.valores;
    const contenido = [titulo, bajada, rubro].map(texto).join(" ").toLowerCase();
    if (buscado && !contenido.includes(buscado)) return false;
    if (!filtro) return true;
    return porNivel ? nivel === filtro : estadoReal(registro) === filtro;
  });
  const ordenable = !ordenPorNombre && !buscado && !filtro && todos.length > 1;

  const detalle = ({ valores }: Registro): string => {
    if (porNivel) {
      return [`Nivel ${texto(valores.nivel)}`, texto(valores.rubro), texto(valores.paraQuien)]
        .filter(Boolean)
        .join(", ");
    }
    if (coleccion === "marcas/rubros") {
      const cantidad = ["marcas/locales", "marcas/gondolas"]
        .flatMap((lista) => datos.colecciones[lista] ?? [])
        .filter((local) => local.valores.rubro === valores.titulo).length;
      return `${cantidad} ${cantidad === 1 ? "local" : "locales"}`;
    }
    switch (vista) {
      case "promo":
        return `${texto(valores.ahorro)} ${texto(valores.bajada)}. ${texto(valores.etiqueta)}`;
      case "prensa":
        return `${texto(valores.bajada)}, ${texto(valores.etiqueta)}`;
      case "beneficio":
        return `${texto(valores.clase)} para el Nivel ${texto(valores.nivel)}`;
      case "posteo":
        return texto(valores.red);
      case "gastronomia":
        return texto(valores.bajada);
      default:
        return texto(valores.etiqueta) || texto(valores.bajada);
    }
  };

  const alternar = async (registro: Registro) => {
    const mostrar = registro.estado === "oculto";
    const guardado = await guardarRegistro(coleccion, {
      ...registro,
      estado: mostrar ? "publicado" : "oculto",
    });
    if (guardado) avisar(mostrar ? "Se ve en la web" : "Ya no se ve en la web");
  };

  const opcionesFiltro = porNivel
    ? ["0", "1", "2", "3"].map((nivel) => ({ valor: nivel, etiqueta: `Nivel ${nivel}` }))
    : estados.map((estado) => ({ valor: estado, etiqueta: nombreEstado(estado, femenino) }));

  return (
    <>
      <PageHeader
        titulo={subseccion.titulo}
        descripcion={`${subseccion.descripcion}${
          ordenPorNombre ? "" : " El orden de esta lista es el orden en la web."
        }`}
        migas={[
          { label: seccion.titulo, href: `/panel/${seccion.id}` },
          { label: subseccion.titulo },
        ]}
        acciones={
          <PanelLink href={`${base}/nuevo`} className="pnl-btn pnl-btn-principal">
            <Add size={20} aria-hidden="true" />
            Agregar {subseccion.nombre}
          </PanelLink>
        }
      />

      {todos.length > 4 && (
        <div className="pnl-filtros">
          <input
            type="search"
            className="pnl-campo"
            placeholder="Buscar"
            aria-label={`Buscar en ${subseccion.titulo}`}
            value={busqueda}
            onChange={(event) => {
              setBusqueda(event.target.value);
              setLimite(POR_TANDA);
            }}
          />
          <select
            className="pnl-campo"
            aria-label={porNivel ? "Filtrar por nivel" : "Filtrar por estado"}
            value={filtro}
            onChange={(event) => {
              setFiltro(event.target.value);
              setLimite(POR_TANDA);
            }}
          >
            <option value="">{porNivel ? "Todos los niveles" : "Todos los estados"}</option>
            {opcionesFiltro.map((opcion) => (
              <option key={opcion.valor} value={opcion.valor}>
                {opcion.etiqueta}
              </option>
            ))}
          </select>
          <span className="pnl-gris">
            {visibles.length} de {todos.length}
          </span>
        </div>
      )}

      <div className="pnl-tarjeta">
        {visibles.length === 0 ? (
          <EmptyState
            titulo={todos.length ? "No hay nada con esa búsqueda" : "Todavía no hay nada acá"}
            detalle={
              todos.length
                ? "Probá con otra palabra u otro filtro."
                : "Lo que agregues aparece en la web cuando lo publiques."
            }
          />
        ) : (
          <ul className="pnl-lista">
            {visibles.slice(0, limite).map((registro, i) => {
              const anterior = visibles[i - 1];
              const siguiente = visibles[i + 1];
              const publicable = registro.estado !== "borrador" && coleccion !== "marcas/rubros";
              return (
                <ContentRow
                  key={registro.id}
                  registro={registro}
                  subseccion={subseccion}
                  detalle={detalle(registro)}
                  hrefEditar={`${base}/${registro.id}`}
                  ordenable={ordenable}
                  alSubir={
                    anterior ? () => intercambiar(coleccion, registro.id, anterior.id) : undefined
                  }
                  alBajar={
                    siguiente ? () => intercambiar(coleccion, registro.id, siguiente.id) : undefined
                  }
                  alAlternar={publicable ? () => alternar(registro) : undefined}
                />
              );
            })}
          </ul>
        )}
        {visibles.length > limite && (
          <div className="pnl-ver-mas">
            <PanelButton size="sm" onClick={() => setLimite((previo) => previo + POR_TANDA)}>
              Ver más ({visibles.length - limite})
            </PanelButton>
          </div>
        )}
      </div>
    </>
  );
}
