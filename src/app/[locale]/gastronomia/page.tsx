import { notFound } from "next/navigation";

import { getDictionary, isLocale } from "@/lib/i18n";
import { GastronomiaContent } from "@/components/gastronomia/GastronomiaContent";
import { Newsletter } from "@/components/layout/Newsletter/Newsletter";

type GastronomiaPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function GastronomiaPage({
  params,
}: GastronomiaPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const dictionary = getDictionary(locale);

  return (
    <>
      <GastronomiaContent
        locale={locale}
        content={dictionary.gastronomyPage}
      />
      <Newsletter content={dictionary.newsletter} />
    </>
  );
}