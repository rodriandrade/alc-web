"use client";

import { useRef, useState } from "react";

import { subirArchivo } from "@/lib/panel/servicio";
import { usePanel } from "../PanelProvider";
import { PanelButton } from "../ui/PanelButton";

type FilePickerProps = {
  id: string;
  accept: string;
  label: string;
  maxMb: number;
  puedeSacar: boolean;
  onChange: (url: string) => void;
};

/** Botón de subir archivo que comparten la foto, el logo y el video. */
export function FilePicker({ id, accept, label, maxMb, puedeSacar, onChange }: FilePickerProps) {
  const { avisar } = usePanel();
  const inputRef = useRef<HTMLInputElement>(null);
  const [subiendo, setSubiendo] = useState(false);

  const subir = async (archivo: File | undefined) => {
    if (!archivo) return;
    if (archivo.size > maxMb * 1024 * 1024) {
      avisar(`El archivo pesa más de ${maxMb} MB`);
      return;
    }
    setSubiendo(true);
    try {
      onChange(await subirArchivo(archivo));
    } catch {
      avisar("No se pudo subir el archivo. Probá de nuevo.");
    } finally {
      setSubiendo(false);
    }
  };

  return (
    <div className="pnl-archivo-botones">
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        hidden
        onChange={(event) => {
          void subir(event.target.files?.[0]);
          event.target.value = "";
        }}
      />
      <PanelButton
        id={id}
        size="sm"
        disabled={subiendo}
        aria-busy={subiendo || undefined}
        onClick={() => inputRef.current?.click()}
      >
        {subiendo ? "Subiendo…" : label}
      </PanelButton>
      {puedeSacar && (
        <PanelButton size="sm" variant="peligro" onClick={() => onChange("")}>
          Sacar
        </PanelButton>
      )}
    </div>
  );
}
