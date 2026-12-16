import { notFound } from "next/navigation";

import { getDictionary, isLocale } from "@/lib/i18n";
import { Newsletter } from "@/components/layout/Newsletter/Newsletter";
import { AlcortaExclusive, AlcortaExclusiveContent } from "@/components/home/AlcortaExclusive";
import { Contacto } from "@/components/home/Contacto";
import { Brands } from "@/components/home/Brands/Brands";
import { mockBrands } from "@/components/home/Brands/brands.mock";
import { News } from "@/components/home/News/News";
import { BrandsContent } from "@/components/home/Brands/types";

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
      <News content={dictionary.home.news}/>
      <Brands
        content={dictionary.home.brands as BrandsContent}
        brands={mockBrands}
      />
      <AlcortaExclusive
        content={dictionary.home.alcortaExclusive as AlcortaExclusiveContent}
        locale={localeParam}
      />
      <Contacto content={dictionary.home.contact}/>
      <Newsletter content={dictionary.newsletter} />
    </main>
  );
}