
import Link from "next/link";

export type RelatedPublication = {
  categoryDate: string;
  title: string;
  href: string;
};

type RelatedPublicationCardProps = {
  publication: RelatedPublication;
};

export function RelatedPublicationCard({
  publication,
}: RelatedPublicationCardProps) {
  return (
    <Link
      href={publication.href}
      className="group flex min-w-0 flex-row gap-4 text-negro no-underline lg:flex-col lg:gap-0"
    >
      {/* Imagen */}
      <div className="relative aspect-[4/3] w-[88px] shrink-0 overflow-hidden bg-crudo-placeholder lg:mt-0 lg:w-full">
        <span className="absolute bottom-2 left-2 hidden text-xs text-tinta-secundaria lg:block">
          Fotografía pendiente de incorporar
        </span>
      </div>

      {/* Contenido */}
      <div className="flex min-w-0 flex-col gap-2 lg:mt-3">
        <span className="t-eyebrow text-tinta-secundaria">
          {publication.categoryDate}
        </span>

        <h3 className="text-xl leading-7 lg:text-2xl lg:leading-8">
          {publication.title}
        </h3>
      </div>
    </Link>
  );
}
