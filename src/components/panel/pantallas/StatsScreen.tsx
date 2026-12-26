"use client";

import { PageHeader } from "../ui/PageHeader";

export type Estadisticas = {
  totales: { nombre: string; valor: string }[];
  /** `porcentaje` va de 0 a 100 y define el largo de la barra. */
  masVisto: { nombre: string; valor: string; porcentaje: number }[];
  origen: { nombre: string; valor: string; porcentaje: number }[];
};

type StatsScreenProps = { estadisticas: Estadisticas; deEjemplo?: boolean };

function Barras({ titulo, filas }: { titulo: string; filas: Estadisticas["masVisto"] }) {
  return (
    <section className="pnl-tarjeta pnl-modulo">
      <h2 className="pnl-h2">{titulo}</h2>
      <ul className="pnl-barras">
        {filas.map((fila) => (
          <li key={fila.nombre}>
            <span>{fila.nombre}</span>
            <span>{fila.valor}</span>
            <span className="pnl-barra" aria-hidden="true">
              <span style={{ width: `${fila.porcentaje}%` }} />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function StatsScreen({ estadisticas, deEjemplo = false }: StatsScreenProps) {
  return (
    <>
      <PageHeader
        titulo="Estadísticas"
        descripcion={`Últimos 30 días.${
          deEjemplo ? " Los números son de ejemplo hasta conectar Google Analytics." : ""
        }`}
      />
      <dl className="pnl-totales">
        {estadisticas.totales.map((total) => (
          <div key={total.nombre} className="pnl-tarjeta">
            <dt className="pnl-gris">{total.nombre}</dt>
            <dd>{total.valor}</dd>
          </div>
        ))}
      </dl>
      <div className="pnl-dos">
        <Barras titulo="Lo más visto" filas={estadisticas.masVisto} />
        <Barras titulo="De dónde llegan" filas={estadisticas.origen} />
      </div>
    </>
  );
}
