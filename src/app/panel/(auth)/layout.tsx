
import type { ReactNode } from "react";
import type { Metadata } from "next";

import "../../../styles/panel.css";

export const metadata: Metadata = {
  title: "Panel Alcorta",
  robots: {
    index: false,
    follow: false,
  },
};

type PanelLayoutProps = {
  children: ReactNode;
};

export default function PanelLayout({
  children,
}: PanelLayoutProps) {
  return children;
}
