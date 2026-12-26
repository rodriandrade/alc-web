import Image from "next/image";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ListRow } from "@/components/ui/ListRow";
import { Tag } from "@/components/ui/Tag";
import { idYoutube, lista, texto } from "@/lib/panel/reglas";
import type { Valores, VistaId } from "@/lib/panel/tipos";
import { Legales } from "../Legales";

/*
 * Maquetas de "Así se ve", con las piezas y las clases del UI kit de la web.
 * Cuando exista el componente público de cada una (nota, promo, tarjeta de
 * local…), conviene importarlo acá, así el panel nunca queda distinto de la web.
 */

type PreviewContentProps = { vista: VistaId; valores: Valores; modulos: string[] };
type Maqueta = (contenido: {
  /** Valor simple, o el texto de ayuda si está vacío. */
  v: (id: string, vacio?: string) => string;
  items: (id: string) => string[];
  tiene: (modulo: string) => boolean;
}) => ReactNode;

function Foto({ src, className = "" }: { src: string; className?: string }) {
  return (
    <div className={`media ${className}`.trim()}>
      {src && <Image src={src} alt="" fill unoptimized />}
    </div>
  );
}

function Local({
  v,
  gondola = false,
}: {
  v: (id: string, vacio?: string) => string;
  gondola?: boolean;
}) {
  return (
    <div className="grilla-locales">
      <div className="local-card">
        <div className="local-logo">
          {v("foto") ? (
            <Image src={v("foto")} alt="" width={180} height={72} unoptimized />
          ) : (
            <span className="local-logo-texto">{v("titulo", "Nombre")}</span>
          )}
        </div>
        <span className="local-nombre">{v("titulo", "Nombre")}</span>
        <span className="local-meta">
          <span className="local-nivel">Nivel {v("nivel")}</span>
          <span className="local-separador" aria-hidden="true" />
          <span className="local-rubro">{v("rubro")}</span>
          {gondola && <span className="local-gondola">Góndola</span>}
        </span>
      </div>
    </div>
  );
}

const maquetas: Record<VistaId, Maqueta> = {
  nota: ({ v, tiene }) => {
    const video = idYoutube(v("video"));
    return (
      <>
        <header className="flex flex-col items-start gap-6">
          {v("etiqueta") && <Tag size="note">{v("etiqueta")}</Tag>}
          <h1 className="t-h1-nota">{v("titulo", "Título")}</h1>
          <p className="t-bajada">{v("bajada", "Subtítulo")}</p>
        </header>
        <Foto src={v("foto")} className="rampa-arriba rampa-sm h-64 lg:rampa-md lg:h-160" />
        <div className="flex max-w-nota flex-col gap-8">
          <p className="t-nota whitespace-pre-line">{v("cuerpo", "Cuerpo de la nota")}</p>
          {tiene("cita") && (
            <blockquote className="cita">
              <p className="t-cita">{v("cita", "Frase destacada")}</p>
              {v("citaAutor") && <footer className="t-meta">{v("citaAutor")}</footer>}
            </blockquote>
          )}
          {tiene("foto2") && (
            <figure className="flex flex-col gap-4">
              <Foto src={v("foto2")} className="aspect-horizontal" />
              {v("epigrafe") && <figcaption className="t-meta">{v("epigrafe")}</figcaption>}
            </figure>
          )}
          {tiene("video") &&
            (video ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video}`}
                title="Video de YouTube"
                className={
                  v("videoFormato") === "vertical"
                    ? "aspect-vertical w-64 self-center"
                    : "aspect-video w-full"
                }
              />
            ) : (
              <div className="media-provisoria aspect-video">Video de YouTube</div>
            ))}
        </div>
        {tiene("legales") && <Legales texto={v("legales", "Acá va el texto de los legales.")} />}
      </>
    );
  },

  promo: ({ v, tiene }) => (
    <>
      <div className="promo-detalle">
        {tiene("placa") && v("foto") ? (
          <div className="promo-placa">
            <Image src={v("foto")} alt="" width={720} height={900} unoptimized className="h-auto w-auto" />
          </div>
        ) : (
          <div className="promo-placa-sin-imagen lg:col-span-6">
            <span className="t-h3">{v("titulo", "Banco")}</span>
            <span className="promo-pct">{v("ahorro", "0%")}</span>
          </div>
        )}
        <div className="promo-datos">
          <Tag size="note" className="self-start">
            {v("etiqueta", "Días")}
          </Tag>
          <Eyebrow>Promo bancaria</Eyebrow>
          <h1 className="t-h1-promo">
            {v("titulo", "Banco")}: {v("ahorro", "0%")} {v("bajada")}
          </h1>
          <p className="t-bajada">{v("cuerpo", "Cómo se usa")}</p>
          {tiene("cuotas") && <ListRow label="Cuotas">{v("cuotas", "Cuotas")}</ListRow>}
        </div>
      </div>
      {tiene("legales") && <Legales texto={v("legales", "Acá va el texto de los legales.")} />}
    </>
  ),

  prensa: ({ v }) => (
    <div className="dato">
      <span className="t-meta">{v("etiqueta", "Fecha")}</span>
      <Eyebrow>{v("bajada", "Medio")}</Eyebrow>
      <span className="t-h3">{v("titulo", "Título de la nota")}</span>
    </div>
  ),

  local: ({ v }) => <Local v={v} />,
  gondola: ({ v }) => <Local v={v} gondola />,

  gastronomia: ({ v }) => (
    <article className="flex max-w-nota flex-col gap-3">
      <Foto src={v("foto")} className="h-64" />
      <Eyebrow>{v("bajada", "Rubro")}</Eyebrow>
      <h2 className="t-h3">{v("titulo", "Nombre")}</h2>
      <p className="t-texto">{v("cuerpo", "Descripción")}</p>
    </article>
  ),

  beneficio: ({ v, tiene }) => (
    <>
      <article className="flex max-w-nota flex-col gap-3">
        <Foto src={v("foto")} className="h-48" />
        <Eyebrow>
          Nivel {v("nivel")}, {v("clase")}
        </Eyebrow>
        <h2 className="t-h3">{v("titulo", "Nombre")}</h2>
        <p className="t-texto">{v("bajada", "Detalle")}</p>
        {v("puntos") && <p className="t-meta">{v("puntos")} puntos</p>}
      </article>
      {tiene("legales") && <Legales texto={v("legales", "Acá va el texto de los legales.")} />}
    </>
  ),

  posteo: ({ v }) => (
    <article className="flex max-w-xs flex-col gap-3 border border-linea p-3">
      <b className="font-medium">alcortashopping</b>
      <Foto src={v("foto")} className="aspect-retrato" />
      <p className="t-texto">{v("titulo", "Texto del posteo")}</p>
      <span className="t-meta">Ver en {v("red")}</span>
    </article>
  ),

  hero: ({ v }) => (
    <div className="hero -m-4 h-150 xl:-m-12 xl:h-160">
      <video
        key={v("videoFondo")}
        src={v("videoFondo") || undefined}
        muted
        autoPlay
        loop
        playsInline
      />
      <div className="hero-velo" />
      <div className="hero-contenido">
        <h1 className="t-display text-blanco">Alcorta</h1>
        <Tag size="hero">Shopping</Tag>
        <p className="t-bajada-hero">{v("bajada")}</p>
        <Button showArrow>Descubrí las marcas</Button>
      </div>
      <Button variant="invertido" size="sm" className="absolute right-4 bottom-6 z-10 xl:right-12">
        Ver video
      </Button>
    </div>
  ),

  horario: ({ v }) => (
    <header className="flex flex-col gap-4">
      <h1 className="t-h1">Gastronomía</h1>
      <p className="t-bajada">{v("bajada", "Horario")}</p>
    </header>
  ),

  wishbox: ({ v, items }) => (
    <>
      <header className="flex flex-col items-start gap-6">
        <Tag size="note">{v("etiqueta", "Vigencia")}</Tag>
        <h1 className="t-h1-nota">{v("titulo", "Título")}</h1>
        <p className="t-bajada">{v("bajada", "Bajada")}</p>
      </header>
      <Foto src={v("foto")} className="rampa-arriba rampa-sm h-64 lg:rampa-md lg:h-160" />
      <div className="flex max-w-nota flex-col gap-4">
        <Eyebrow>Cómo participar</Eyebrow>
        <ol className="flex flex-col">
          {items("pasos").map((paso, i) => (
            <li key={i} className="flex gap-4 border-b border-linea py-4">
              <span className="t-h3">{i + 1}</span>
              <span className="t-dato">{paso}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="recuadro max-w-nota">
        <Eyebrow>El premio</Eyebrow>
        <ul>
          {items("premio").map((premio, i) => (
            <li key={i} className="t-dato border-b border-linea py-3">
              {premio}
            </li>
          ))}
        </ul>
      </div>
      <Legales texto={v("legales")} />
    </>
  ),

  nosotros: ({ v }) => (
    <>
      <h1 className="t-h1">Nosotros</h1>
      <p className="t-statement">{v("parrafo1")}</p>
      <div className="grid gap-4 lg:grid-cols-3 lg:gap-6">
        <Foto src={v("foto")} className="h-64 lg:col-span-2 lg:h-100" />
        <Foto src={v("foto2")} className="h-64 lg:h-100" />
      </div>
      <p className="t-statement">{v("parrafo2")}</p>
    </>
  ),
};

export function PreviewContent({ vista, valores, modulos }: PreviewContentProps) {
  return (
    <div className="flex flex-col gap-8 overflow-hidden bg-blanco p-4 xl:gap-12 xl:p-12">
      {maquetas[vista]({
        v: (id, vacio = "") => texto(valores[id]) || vacio,
        items: (id) => lista(valores[id]).filter((item) => item.trim()),
        tiene: (modulo) => modulos.includes(modulo),
      })}
    </div>
  );
}
