import type { Metadata } from "next";

import { poppins } from "../fonts";

import "../../styles/panel.css";

export const metadata: Metadata = {
  title: "Panel Alcorta",
  robots: { index: false, follow: false },
};

type PanelRootLayoutProps = { children: React.ReactNode };

/** Layout raíz propio: el panel no lleva el header ni el footer de la web. */
export default function PanelRootLayout({ children }: PanelRootLayoutProps) {
  return (
    <html lang="es" className={poppins.variable}>
      <body>{children}</body>
    </html>
  );
}
