
"use client";

import { useState } from "react";

import { Icon } from "@/components/ui/Icon";

export function ShareActions() {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const url = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: document.title,
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }
    } catch (error) {
      // Cancelar el diálogo nativo no requiere mostrar un error.
      if (error instanceof Error && error.name !== "AbortError") {
        console.error("No se pudo compartir la publicación:", error);
      }
    }
  }

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);

      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("No se pudo copiar el enlace:", error);
    }
  }

  return (
    <div className="flex items-center gap-2">
      <span className="mr-2 text-sm text-tinta-secundaria">
        {copied ? "¡Enlace copiado!" : "Compartir"}
      </span>

      <button
        type="button"
        onClick={handleShare}
        aria-label="Compartir publicación"
        className="flex size-[52px] items-center justify-center border border-tinta transition-colors hover:bg-tinta hover:text-white"
      >
        <Icon name="share" size={22} />
      </button>

      <button
        type="button"
        onClick={handleCopyLink}
        aria-label="Copiar enlace de la publicación"
        className="flex size-[52px] items-center justify-center border border-tinta transition-colors hover:bg-tinta hover:text-white"
      >
        <Icon name="link" size={22} />
      </button>
    </div>
  );
}
