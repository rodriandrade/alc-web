
import { notFound } from "next/navigation";

import { Newsletter } from "@/components/layout/Newsletter/Newsletter";

import { getDictionary, isLocale } from "@/lib/i18n";
import { NovedadesContent } from "@/components/novedades/NovedadesContent";
import { PromosSection } from "@/components/novedades/PromosSection";
import { WishBoxSection } from "@/components/novedades/WishboxSection";
import { EventsSection } from "@/components/novedades/EventsSection";
import { TouristsSection } from "@/components/novedades/TouristsSection";
import { KidsSection } from "@/components/novedades/KidsSection";
import { PressSection } from "@/components/novedades/PressSection";

type NovedadesPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function NovedadesPage({
  params,
}: NovedadesPageProps) {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const dictionary = getDictionary(localeParam);

  return (
    <main>
      <NovedadesContent
        breadcrumb={{
          home: dictionary.breadcrumb.home,
          news: dictionary.navigation.news,
          homeHref: `/${localeParam}`,
        }}
        content={dictionary.newsPage}
        sections={{
          promos: <PromosSection />,
          wishBox: <WishBoxSection />,
          events: (
            <EventsSection content={dictionary.newsPage.events} />
          ),
          tourists: (
            <TouristsSection content={dictionary.newsPage.tourists} />
          ),
          kids: (
            <KidsSection content={dictionary.newsPage.kids} />
          ),
          press: (
            <PressSection content={dictionary.newsPage.press} />
          ),
        }}
      />

      <Newsletter content={dictionary.newsletter} />
    </main>
  );
}
