
import { notFound } from "next/navigation";

import { Hero } from "@/components/alcorta-exclusive/Hero";
import { ComoFunciona } from "@/components/alcorta-exclusive/ComoFunciona";
import { Niveles } from "@/components/alcorta-exclusive/Niveles";
import { CatalogoBeneficios } from "@/components/alcorta-exclusive/CatalogoBeneficios";
import { FAQ } from "@/components/alcorta-exclusive/FAQ";

import { getDictionary, isLocale } from "@/lib/i18n";
import { CTA } from "@/components/alcorta-exclusive/CTA";
import { QueTieneDeBueno } from "@/components/alcorta-exclusive/QueTieneDeBueno";
import { Newsletter } from "@/components/layout/Newsletter/Newsletter";

type AlcortaExclusivePageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function AlcortaExclusivePage({
  params,
}: AlcortaExclusivePageProps) {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const dictionary = getDictionary(localeParam);

  const appStoreHref = 'https://apps.apple.com/ar/app/appa/id1297337354'

  const googlePlayHref = 'https://play.google.com/store/apps/details?id=ar.com.paretopago&hl=es_AR'

  return (
    <main>
      <Hero appDownloadHref="#" />
      <ComoFunciona />
      <QueTieneDeBueno />
      <Niveles />
      <CatalogoBeneficios />
      <FAQ />
      <CTA
        content={dictionary.alcortaExclusive.cta}
        appStoreHref={appStoreHref}
        googlePlayHref={googlePlayHref}
      />
      <Newsletter
        content={dictionary.newsletter}
      />
    </main>
  );
}
