"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  Add,
  Catalog,
  ChartBar,
  ChevronDown,
  ChevronRight,
  Home,
  Information,
  Restaurant,
  Star,
  Tag,
  User,
} from "@carbon/icons-react";

import { filtrarRegistros } from "@/lib/panel/reglas";
import { secciones } from "@/lib/panel/secciones";
import type { Seccion } from "@/lib/panel/tipos";
import { usePanel } from "../PanelProvider";
import { NewsPicker } from "../lista/NewsPicker";
import { PanelButton } from "../ui/PanelButton";
import { PanelLink } from "../ui/PanelLink";

const iconos = {
  home: Home,
  novedades: Catalog,
  marcas: Tag,
  gastronomia: Restaurant,
  exclusive: Star,
  nosotros: Information,
} satisfies Record<Seccion["icono"], typeof Home>;

type PanelSidebarProps = { alNavegar?: () => void };

export function PanelSidebar({ alNavegar }: PanelSidebarProps) {
  const pathname = usePathname();
  const { datos } = usePanel();
  const [eligiendo, setEligiendo] = useState(false);
  // Lo que la usuaria abrió o cerró a mano. Si no tocó nada, queda abierta la sección actual.
  const [abiertas, setAbiertas] = useState<Record<string, boolean>>({});
  const seccionActual = pathname.split("/")[2];

  const actual = (href: string) => (pathname === href ? ("page" as const) : undefined);

  return (
    <>
      <PanelLink href="/panel" className="pnl-marca" onClick={alNavegar}>
        Panel Alcorta
      </PanelLink>

      <PanelButton variant="principal" onClick={() => setEligiendo(true)}>
        <Add size={20} aria-hidden="true" />
        Nueva noticia
      </PanelButton>

      <nav aria-label="Panel" className="pnl-nav">
        <PanelLink
          href="/panel"
          className="pnl-nav-item"
          aria-current={actual("/panel")}
          onClick={alNavegar}
        >
          <Home size={20} aria-hidden="true" />
          Inicio
        </PanelLink>

        <p className="pnl-nav-grupo">Secciones de la web</p>

        {secciones.map((seccion) => {
          const Icono = iconos[seccion.icono];
          const abierta = abiertas[seccion.id] ?? seccionActual === seccion.id;
          const href = `/panel/${seccion.id}`;
          const listaId = `pnl-nav-${seccion.id}`;

          return (
            <div key={seccion.id}>
              <div className="pnl-nav-fila">
                <PanelLink
                  href={href}
                  className="pnl-nav-item"
                  aria-current={actual(href)}
                  onClick={() => {
                    setAbiertas((previo) => ({ ...previo, [seccion.id]: true }));
                    alNavegar?.();
                  }}
                >
                  <Icono size={20} aria-hidden="true" />
                  {seccion.titulo}
                </PanelLink>
                <button
                  type="button"
                  className="pnl-btn-icono"
                  aria-expanded={abierta}
                  aria-controls={listaId}
                  aria-label={`${abierta ? "Cerrar" : "Abrir"} ${seccion.titulo}`}
                  onClick={() => setAbiertas((previo) => ({ ...previo, [seccion.id]: !abierta }))}
                >
                  {abierta ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                </button>
              </div>

              <div id={listaId} className="pnl-subnav" hidden={!abierta}>
                {seccion.subsecciones.map((subseccion) => (
                  <PanelLink
                    key={subseccion.id}
                    href={`${href}/${subseccion.id}`}
                    className="pnl-nav-item"
                    aria-current={
                      pathname.startsWith(`${href}/${subseccion.id}/`)
                        ? "true"
                        : actual(`${href}/${subseccion.id}`)
                    }
                    onClick={alNavegar}
                  >
                    {subseccion.titulo}
                    {subseccion.tipo === "lista" && (
                      <span className="pnl-nav-cantidad">
                        {
                          filtrarRegistros(
                            datos.colecciones[subseccion.coleccion] ?? [],
                            subseccion
                          ).length
                        }
                      </span>
                    )}
                  </PanelLink>
                ))}
              </div>
            </div>
          );
        })}

        <p className="pnl-nav-grupo">Administración</p>

        <PanelLink
          href="/panel/estadisticas"
          className="pnl-nav-item"
          aria-current={actual("/panel/estadisticas")}
          onClick={alNavegar}
        >
          <ChartBar size={20} aria-hidden="true" />
          Estadísticas
        </PanelLink>
        <PanelLink
          href="/panel/usuarias"
          className="pnl-nav-item"
          aria-current={actual("/panel/usuarias")}
          onClick={alNavegar}
        >
          <User size={20} aria-hidden="true" />
          Usuarias
        </PanelLink>
      </nav>

      <NewsPicker abierto={eligiendo} alCerrar={() => setEligiendo(false)} alElegir={alNavegar} />
    </>
  );
}
