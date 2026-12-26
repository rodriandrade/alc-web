"use client";

import { texto } from "@/lib/panel/reglas";
import { usePanel } from "../PanelProvider";
import { atributos, FieldGroup } from "./FieldGroup";
import type { FieldProps } from "./FieldGroup";

export function SelectField({ def, valor, error, onChange }: FieldProps<"seleccion">) {
  const { datos } = usePanel();
  const opciones = def.desdeColeccion
    ? (datos.colecciones[def.desdeColeccion] ?? []).map(({ valores }) => ({
        valor: texto(valores.titulo),
        etiqueta: texto(valores.titulo),
      }))
    : (def.opciones ?? []);

  return (
    <FieldGroup def={def} error={error} nota="">
      <select
        {...atributos(def, error)}
        className="pnl-campo"
        value={valor}
        onChange={(event) => onChange(event.target.value)}
      >
        {opciones.map((opcion) => (
          <option key={opcion.valor} value={opcion.valor}>
            {opcion.etiqueta}
          </option>
        ))}
      </select>
    </FieldGroup>
  );
}
