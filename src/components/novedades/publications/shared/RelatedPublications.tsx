
import { Button } from "@/components/ui/Button";

import {
  RelatedPublicationCard,
  type RelatedPublication,
} from "./RelatedPublicationCard";

type RelatedPublicationsProps = {
  title: string;
  desktopItems: RelatedPublication[];
  mobileItems: RelatedPublication[];
  allNewsLabel: string;
  allNewsHref: string;
};

export function RelatedPublications({
  title,
  desktopItems,
  mobileItems,
  allNewsLabel,
  allNewsHref,
}: RelatedPublicationsProps) {
  return (
    <section className="contenedor pb-16 xl:pb-24">
      <h2 className="t-h2 mb-8">
        {title}
      </h2>

      {/* Publicaciones desktop */}
      <div className="hidden grid-cols-3 gap-6 xl:grid">
        {desktopItems.map((publication) => (
          <RelatedPublicationCard
            key={publication.href}
            publication={publication}
          />
        ))}
      </div>

      {/* Publicaciones mobile */}
      <div className="flex flex-col gap-6 xl:hidden">
        {mobileItems.map((publication) => (
          <RelatedPublicationCard
            key={publication.href}
            publication={publication}
          />
        ))}
      </div>

      {/* Volver a todas las novedades */}
      <div className="mt-12">
        <Button
          href={allNewsHref}
          variant="destacado"
          size="xl"
          showArrow
        >
          {allNewsLabel}
        </Button>
      </div>
    </section>
  );
}
