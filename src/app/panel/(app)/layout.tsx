import { PanelShell } from "@/components/panel/layout/PanelShell";
import { PanelProvider } from "@/components/panel/PanelProvider";
import { datosEjemplo } from "@/lib/panel/datos-ejemplo";

type PanelLayoutProps = { children: React.ReactNode };

/*
 * PENDIENTE antes de subirlo: revisar la sesión acá y en cada función de
 * lib/panel/servicio.ts. Hoy /panel no pide login.
 */
export default function PanelLayout({ children }: PanelLayoutProps) {
  return (
    <PanelProvider inicial={datosEjemplo}>
      <PanelShell>{children}</PanelShell>
    </PanelProvider>
  );
}
