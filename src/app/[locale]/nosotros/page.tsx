import { notFound } from "next/navigation";

import { getDictionary, isLocale } from "@/lib/i18n";

import { Newsletter } from "@/components/layout/Newsletter/Newsletter";
import { Hero } from "@/components/nosotros/Hero";
import { ThreePillars } from "@/components/nosotros/ThreePillars";
import { Destination } from "@/components/nosotros/Destination";

type NosotrosPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function NosotrosPage({ params }: NosotrosPageProps) {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const dictionary = getDictionary(localeParam);

  return (
    <main>
      <Hero
        content={{
          title: dictionary.about.title,
          intro: dictionary.about.intro,
          images: dictionary.about.images,
        }}
        breadcrumb={{
          home: dictionary.breadcrumb.home,
          homeHref: `/${localeParam}`,
        }}
      />

      <ThreePillars
        content={{
          statement: dictionary.about.statement,
          pillars: dictionary.about.pillars,
        }}
      />

    <Destination
        content={dictionary.about.closing}
        href={`/${localeParam}`}
    />
      <Newsletter content={dictionary.newsletter} />
    </main>
  );
}
