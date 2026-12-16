import { notFound } from "next/navigation";

import { getDictionary, isLocale } from "@/lib/i18n";
import { EventArticle } from "@/components/novedades/publications/events/EventArticle";
import { Newsletter } from "@/components/layout/Newsletter/Newsletter";

type EventPublicationPageProps = {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
};

export default async function EventPublicationPage({
  params,
}: EventPublicationPageProps) {
  const { locale: localeParam, slug } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const dictionary = getDictionary(localeParam);

  const publication = dictionary.newsPage.publications.events.alcortaSessions;

  if (publication.slug !== slug) {
    notFound();
  }

  return (
    <main>
      <EventArticle
        content={publication}
        backHref={`/${localeParam}/novedades`}
        homeLabel={dictionary.breadcrumb.home}
      />
      <Newsletter content={dictionary.newsletter} />
    </main>
  );
}
