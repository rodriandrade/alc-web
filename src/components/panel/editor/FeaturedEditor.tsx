"use client";

import { useEffect, useState } from "react";

import { resolverDestacadas } from "@/lib/panel/destacadas";
import type { Novedad } from "@/lib/panel/destacadas";
import { texto } from "@/lib/panel/reglas";
import { buscarSeccion } from "@/lib/panel/secciones";
import type { Seccion, SubseccionDestacadas } from "@/lib/panel/tipos";
import { usePanel } from "../PanelProvider";
import { PageHeader } from "../ui/PageHeader";
import { PanelButton } from "../ui/PanelButton";
import { Thumbnail } from "../ui/Thumbnail";
import { SaveBar } from "./SaveBar";

const CLAVE = "home/destacadas";

type FeaturedEditorProps = { seccion: Seccion; subseccion: SubseccionDestacadas };

/** Novedades destacadas de la Home: la grande a mano, las otras tres solas o a mano. */
export function FeaturedEditor({ seccion, subseccion }: FeaturedEditorProps) {
  const { datos, sucio, setSucio, guardarUnico, avisar } = usePanel();
  const [config, setConfig] = useState(datos.unicos[CLAVE] ?? {});

  useEffect(() => () => setSucio(false), [setSucio]);

  const novedades: Novedad[] = (buscarSeccion("novedades")?.subsecciones ?? []).flatMap((sub) =>
    sub.tipo === "lista"
      ? (datos.colecciones[sub.coleccion] ?? []).map((registro) => ({
          ...registro,
          subseccion: sub.id,
          subseccionTitulo: sub.titulo,
        }))
      : []
  );
  const { publicadas, grande, otras } = resolverDestacadas(novedades, config);
  const manual = texto(config.modo) === "manual";

  const cambiar = (cambio: Record<string, string | string[]>) => {
    setConfig((previo) => ({ ...previo, ...cambio }));
    setSucio(true);
  };

  const cambiarLugar = (lugar: number, id: string) => {
    const ids = otras.map((novedad) => novedad.id);
    const repetida = ids.indexOf(id);
    if (repetida >= 0) ids[repetida] = ids[lugar];
    ids[lugar] = id;
    cambiar({ otras: ids });
  };

  const guardar = async () => {
    if (await guardarUnico(CLAVE, { ...config, grande: grande?.id ?? "" })) {
      setSucio(false);
      avisar("Cambios guardados");
    }
  };

  const opciones = (lista: Novedad[]) =>
    lista.map((novedad) => (
      <option key={novedad.id} value={novedad.id}>
        {novedad.subseccionTitulo}: {texto(novedad.valores.titulo)}
      </option>
    ));

  return (
    <>
      <PageHeader
        titulo={subseccion.titulo}
        descripcion={subseccion.descripcion}
        migas={[
          { label: seccion.titulo, href: `/panel/${seccion.id}` },
          { label: subseccion.titulo },
        ]}
      />

      <div className="pnl-editor">
        <div className="pnl-columna">
          <section className="pnl-tarjeta pnl-modulo">
            <h2 className="pnl-h2">La grande</h2>
            <div className="pnl-grupo">
              <div className="pnl-etiqueta">
                <label htmlFor="grande">Noticia</label>
              </div>
              <select
                id="grande"
                className="pnl-campo"
                value={grande?.id ?? ""}
                onChange={(event) => cambiar({ grande: event.target.value })}
              >
                {opciones(publicadas)}
              </select>
              <p className="pnl-ayuda">
                Queda hasta que la cambies. Si vence, entra la más nueva que no sea de Prensa.
              </p>
            </div>
          </section>

          <section className="pnl-tarjeta pnl-modulo">
            <h2 className="pnl-h2" id="otras-titulo">
              Las tres que la acompañan
            </h2>
            <div className="pnl-radios" role="radiogroup" aria-labelledby="otras-titulo">
              <label>
                <input
                  type="radio"
                  name="modo"
                  checked={!manual}
                  onChange={() => cambiar({ modo: "automatico" })}
                />
                <span>
                  <b>Automático</b>
                  <span className="pnl-gris">
                    Las últimas publicadas de Promos, Eventos, Turistas y Kids.
                  </span>
                </span>
              </label>
              <label>
                <input
                  type="radio"
                  name="modo"
                  checked={manual}
                  onChange={() =>
                    cambiar({ modo: "manual", otras: otras.map((novedad) => novedad.id) })
                  }
                />
                <span>
                  <b>Elegidas a mano</b>
                  <span className="pnl-gris">Marcás cuáles van y en qué orden.</span>
                </span>
              </label>
            </div>

            {manual &&
              otras.map((novedad, lugar) => (
                <div key={lugar} className="pnl-grupo">
                  <div className="pnl-etiqueta">
                    <label htmlFor={`lugar-${lugar}`}>Lugar {lugar + 1}</label>
                  </div>
                  <select
                    id={`lugar-${lugar}`}
                    className="pnl-campo"
                    value={novedad.id}
                    onChange={(event) => cambiarLugar(lugar, event.target.value)}
                  >
                    {opciones(publicadas.filter(({ id }) => id !== grande?.id))}
                  </select>
                </div>
              ))}
          </section>
        </div>

        <aside className="pnl-tarjeta pnl-vista" aria-label="Así queda">
          <header className="pnl-vista-cabecera">
            <h2 className="pnl-h2">Así queda</h2>
          </header>
          <ol className="pnl-destacadas">
            {[grande, ...otras].map(
              (novedad, i) =>
                novedad && (
                  <li key={novedad.id} className={i === 0 ? "pnl-destacada-grande" : undefined}>
                    <Thumbnail
                      src={texto(novedad.valores.foto)}
                      alternativa={texto(novedad.valores.ahorro) || texto(novedad.valores.titulo)}
                    />
                    <span>
                      <span className="pnl-gris">{novedad.subseccionTitulo}</span>
                      <b>{texto(novedad.valores.titulo)}</b>
                    </span>
                  </li>
                )
            )}
          </ol>
        </aside>
      </div>

      <SaveBar sucio={sucio}>
        <PanelButton
          disabled={!sucio}
          onClick={() => {
            setConfig(datos.unicos[CLAVE] ?? {});
            setSucio(false);
          }}
        >
          Descartar
        </PanelButton>
        <PanelButton variant="principal" disabled={!sucio} onClick={guardar}>
          Guardar cambios
        </PanelButton>
      </SaveBar>
    </>
  );
}
