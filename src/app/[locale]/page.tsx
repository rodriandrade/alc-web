import { notFound } from "next/navigation";

import { getDictionary, isLocale } from "@/lib/i18n";
import { Newsletter } from "@/components/layout/Newsletter/Newsletter";

type HomePageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function HomePage({
  params,
}: HomePageProps) {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const dictionary = getDictionary(localeParam);

  return (
    <main className="min-h-screen">
      {/* Secciones de Home */}

      <Newsletter content={dictionary.newsletter} />
    </main>
  );
}