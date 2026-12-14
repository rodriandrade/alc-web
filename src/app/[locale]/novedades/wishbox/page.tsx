
import { notFound } from "next/navigation";

import { getDictionary, isLocale } from "@/lib/i18n";
import { WishBoxArticle } from "@/components/novedades/publications/wishbox/WishBoxArticle";
import { Newsletter } from "@/components/layout/Newsletter/Newsletter";

type WishBoxPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function WishBoxPage({
  params,
}: WishBoxPageProps) {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const dictionary = getDictionary(localeParam);

  const publication =
    dictionary.newsPage.publications.wishbox;

  if (!publication) {
    notFound();
  }

  return (
    <main>
      <WishBoxArticle
        content={publication}
        backHref={`/${localeParam}/novedades`}
        homeLabel={dictionary.breadcrumb.home}
        homeHref={`/${localeParam}`}
      />

      <Newsletter content={dictionary.newsletter} />
    </main>
  );
}
