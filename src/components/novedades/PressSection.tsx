
import { ArrowUpRight } from "@carbon/icons-react";

import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";

type PressArticle = {
  date: string;
  outlet: string;
  title: string;
  url: string;
};

type PressSectionProps = {
  content: {
    title: string;
    description: string;
    contactLabel: string;
    contactUrl: string;
    articles: PressArticle[];
  };
};

export function PressSection({ content }: PressSectionProps) {
  return (
    <section className="contenedor mb-16 xl:mb-24">
      <SectionHeader
        title={content.title}
        description={content.description}
        className="mb-6 xl:mb-8"
      />

      <div className="border-t border-linea">
        {content.articles.map((article) => (
          <a
            key={article.title}
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="grid grid-cols-1 gap-2 border-b border-linea py-5 text-negro no-underline transition-opacity hover:opacity-60 md:grid-cols-[1fr_1fr_3fr_auto] md:items-center md:gap-6"
          >
            <span className="t-meta text-tinta-secundaria">
              {article.date}
            </span>

            <span className="text-xs font-semibold uppercase tracking-[0.12em]">
              {article.outlet}
            </span>

            <span className="text-xl leading-snug tracking-titulo">
              {article.title}
            </span>

            <ArrowUpRight
              className="hidden size-6 md:block"
              aria-hidden="true"
            />
          </a>
        ))}
      </div>

      <div className="mt-8">
        <Button
          href={content.contactUrl}
          variant="contorno"
          size="lg"
          showArrow
        >
          {content.contactLabel}
        </Button>
      </div>
    </section>
  );
}
