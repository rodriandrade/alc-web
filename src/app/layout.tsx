
import type { Metadata } from "next";

import { poppins } from "./fonts";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "Alcorta Shopping",
  description: "Descubrí Alcorta Shopping.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={poppins.variable}>
      <body>{children}</body>
    </html>
  );
}
