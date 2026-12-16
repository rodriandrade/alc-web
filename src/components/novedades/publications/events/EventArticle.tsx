import { Newsletter } from "@/components/layout/Newsletter/Newsletter";
import { ArticleQuote } from "../shared/ArticleQuote";
import { PublicationHeader } from "../shared/PublicationHeader";
import { PublicationMeta } from "../shared/PublicationMeta";
import { RelatedPublications } from "../shared/RelatedPublications";
import { EventInfo } from "./EventInfo";

type EventArticleProps = {
  homeLabel: string;
  content: {
    category: string;
    title: string;
    description: string;
    date: string;
    readingTime: string;
    backLabel: string;
    article: {
      intro: string;
      paragraphs: {
        desktop: string[];
        mobile: string[];
      };
      heroCaption: string;
      quote: string;
      videoLabel: string;
      photoAlt: string;
      closing: string;
      finalNote: string;
    };
    eventInfo: {
      title: string;
      dateLabel: string;
      dateValue: string;
      locationLabel: string;
      locationValue: string;
      entryLabel: string;
      entryValue: string;
      starsLabel: string;
      starsValue: string;
      buttonLabel: string;
    };
    relatedTitle: string;
    allNewsLabel: string;
    relatedPublications: {
      desktop: {
        categoryDate: string;
        title: string;
        href: string;
      }[];
      mobile: {
        categoryDate: string;
        title: string;
        href: string;
      }[];
    };
  };
  backHref: string;
};

export function EventArticle({ content, backHref, homeLabel }: EventArticleProps) {
  return (
    <article>
      <PublicationHeader
        homeLabel={homeLabel}
        homeHref={`/${backHref.split("/")[1]}`}
        backLabel={content.backLabel}
        backHref={backHref}
        category={content.category}
        title={content.title}
        description={content.description}
      />

      <PublicationMeta date={content.date} readingTime={content.readingTime} />

      {/* Imagen principal */}
      <figure className="contenedor mb-20">
        <div className="relative h-[280px] overflow-hidden bg-crudo-placeholder lg:h-[440px]">
          <span className="absolute bottom-4 left-4 text-xs text-tinta-secundaria">
            Fotografía pendiente de incorporar
          </span>
        </div>

        <figcaption className="mt-4 text-sm leading-6 text-tinta-secundaria">
          {content.article.heroCaption}
        </figcaption>
      </figure>

      {/* Contenido editorial y datos del evento */}
      <section className="contenedor grilla seccion items-start gap-y-10">
        <div className="col-span-4 flex min-w-0 flex-col gap-6 md:col-span-8 lg:col-span-7 lg:gap-8">
          {/* Introducción: solo desktop */}
          <p className="hidden text-[22px] leading-9 text-tinta lg:block">
            {content.article.intro}
          </p>

          {/* Párrafos editoriales */}
          <div className="flex flex-col gap-6 lg:gap-8">
            {/* Desktop */}
            <div className="hidden flex-col gap-8 lg:flex">
              {content.article.paragraphs.desktop.map((paragraph, index) => (
                <p key={index} className="text-lg leading-8 text-[#2B2B2B]">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Mobile */}
            <div className="flex flex-col gap-6 lg:hidden">
              {content.article.paragraphs.mobile.map((paragraph, index) => (
                <p key={index} className="text-base leading-7 text-[#2B2B2B]">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Cita editorial */}
          <ArticleQuote quote={content.article.quote} />

          {/* Video */}
          <div className="relative h-[520px] w-full overflow-hidden bg-crudo-placeholder lg:mx-auto lg:h-[480px] lg:w-[270px]">
            <span className="absolute bottom-4 left-4 text-xs text-tinta-secundaria">
              {content.article.videoLabel}
            </span>
          </div>

          {/* Párrafo de inscripción */}
          <p className="text-lg leading-8 text-[#2B2B2B]">{content.article.closing}</p>

          {/* Imagen secundaria: solo desktop */}
          <div className="relative hidden h-[400px] w-full overflow-hidden bg-crudo-placeholder lg:block">
            <span className="absolute bottom-4 left-4 text-xs text-tinta-secundaria">
              {content.article.photoAlt}
            </span>
          </div>

          {/* Cierre */}
          <p className="text-lg leading-8 text-[#2B2B2B]">{content.article.finalNote}</p>
        </div>

        {/* Información del evento */}
        <div className="col-span-4 md:col-span-8 lg:col-start-9 lg:col-span-4">
          <EventInfo content={content.eventInfo} />
        </div>
      </section>

      {/* Publicaciones relacionadas */}
      <RelatedPublications
        title={content.relatedTitle}
        desktopItems={content.relatedPublications.desktop}
        mobileItems={content.relatedPublications.mobile}
        allNewsLabel={content.allNewsLabel}
        allNewsHref={`/${backHref.split("/")[1]}/novedades`}
      />
    </article>
  );
}
