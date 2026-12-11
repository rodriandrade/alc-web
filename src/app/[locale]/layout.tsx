
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { poppins } from "../fonts";
import { isLocale } from "@/lib/i18n";

import "../../styles/globals.css";

export const metadata: Metadata = {
  title: "Alcorta Shopping",
  description: "Descubrí Alcorta Shopping.",
};

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{
    locale: string;
  }>;
};

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <html lang={locale} className={poppins.variable}>
      <body>{children}</body>
    </html>
  );
}
