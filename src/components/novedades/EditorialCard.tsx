
import Link from "next/link";

type EditorialCardProps = {
  date?: string;
  category: string;
  title: string;
  description?: string;
  href?: string;
};

export function EditorialCard({
  date,
  category,
  title,
  description,
  href,
}: EditorialCardProps) {
  const cardContent = (
    <>
      {/* Imagen / placeholder */}
      <div className="relative aspect-square overflow-hidden bg-crudo-placeholder xl:aspect-[4/3]">
        {date && (
          <span className="tag tag-card absolute left-0 top-3 z-10 hidden xl:inline-flex">
            {date}
          </span>
        )}

        <span className="absolute bottom-3 left-3 text-xs text-tinta-secundaria">
          Fotografía pendiente de incorporar
        </span>
      </div>

      {/* Contenido */}
      <div className="flex min-w-0 flex-1 flex-col gap-2 xl:mt-3">
        {/* Fecha: presentación mobile */}
        {date && (
          <span className="tag tag-card self-start xl:hidden">
            {date}
          </span>
        )}

        <span className="t-eyebrow text-tinta-secundaria">
          {category}
        </span>

        <h3 className="t-h3">
          {title}
        </h3>

        {description && (
          <p className="t-texto hidden xl:block">
            {description}
          </p>
        )}
      </div>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="flex min-w-0 gap-4 text-negro no-underline xl:flex-col"
      >
        {cardContent}
      </Link>
    );
  }

  return (
    <article className="flex min-w-0 gap-4 xl:flex-col">
      {cardContent}
    </article>
  );
}
