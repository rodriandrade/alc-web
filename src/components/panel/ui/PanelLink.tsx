"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";

import { usePanel } from "../PanelProvider";

type PanelLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/** Link del panel: si hay cambios sin guardar, pregunta antes de salir. */
export function PanelLink({ href, onClick, ...linkProps }: PanelLinkProps) {
  const { sucio, setSucio, confirmar } = usePanel();
  const router = useRouter();

  return (
    <Link
      {...linkProps}
      href={href}
      onClick={(event) => {
        const otraPestana = event.metaKey || event.ctrlKey || event.shiftKey;
        if (sucio && !otraPestana) {
          event.preventDefault();
          confirmar({
            titulo: "Tenés cambios sin guardar",
            detalle: "Si salís ahora, se pierden.",
            accion: "Salir sin guardar",
            peligro: true,
            alConfirmar: () => {
              setSucio(false);
              onClick?.(event);
              router.push(href);
            },
          });
          return;
        }
        onClick?.(event);
      }}
    />
  );
}
