
import { Button } from "@/components/ui/Button";

import { ArticleMedia } from "../shared/ArticleMedia";
import { PublicationHeader } from "../shared/PublicationHeader";
import { RelatedPublications } from "../shared/RelatedPublications";
import { ShareActions } from "../shared/ShareActions";

import { ParticipationSteps } from "./ParticipationSteps";
import { PrizeList } from "./PrizeList";
import { PromotionInfo } from "./PromotionInfo";
import { WishBoxLegal } from "./WishBoxLegal";

type ResponsiveContent = {
  desktop: string;
  mobile: string;
};

type WishBoxArticleProps = {
  content: {
    category: string;
    title: string;
    description: string;
    date: ResponsiveContent;
    backLabel: string;

    article: {
      heroCaption: string;
      intro: string;
      participation: {
        title: string;
        steps: {
          title: string;
          description: ResponsiveContent;
        }[];
      };
      closing: ResponsiveContent;
      prize: {
        title: string;
        products: string[];
      };
    };

    promotionInfo: {
      title: string;
      details: {
        validityLabel: string;
        validity: string;
        winnerLabel: string;
        winner: string;
        minimumLabel: string;
        minimum: string;
        participantsLabel: string;
        participants: string;
      };
      appButtonLabel: string;
      appHref: string;
      legalButtonLabel: string;
    };

    legal: {
      title: ResponsiveContent;
      heading: string;
      content: string;
      openLabel: string;
      closeLabel: string;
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
  homeLabel: string;
  homeHref: string;
};

export function WishBoxArticle({
  content,
  backHref,
  homeLabel,
  homeHref,
}: WishBoxArticleProps) {
  return (
    <article>
      <PublicationHeader
        homeLabel={homeLabel}
        homeHref={homeHref}
        backLabel={content.backLabel}
        backHref={backHref}
        category={content.category}
        title={content.title}
        description={content.description}
      />

      {/* Metadata */}
      <div className="contenedor">
        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-linea py-4">
          <div className="flex flex-wrap items-center gap-4">
            <span className="t-meta hidden xl:inline">
              {content.date.desktop}
            </span>

            <span className="t-meta xl:hidden">
              {content.date.mobile}
            </span>
          </div>

          <ShareActions />
        </div>
      </div>

      {/* Imagen principal */}
      <figure className="contenedor mb-20">
        <ArticleMedia
          type="image"
          label={content.article.heroCaption}
        />
      </figure>

      {/* Contenido de la publicación */}
      <section className="contenedor grilla seccion items-start gap-y-10 xl:gap-y-0">
        {/* Contenido editorial */}
        <div className="col-span-4 flex min-w-0 flex-col gap-8 md:col-span-8 xl:col-span-7">
          <p className="text-base leading-7 text-[#2B2B2B] xl:text-[22px] xl:leading-9 xl:text-negro">
            {content.article.intro}
          </p>

          <ParticipationSteps
            title={content.article.participation.title}
            steps={content.article.participation.steps}
          />

          <p className="text-base leading-7 text-[#2B2B2B] xl:text-lg xl:leading-8">
            <span className="xl:hidden">
              {content.article.closing.mobile}
            </span>

            <span className="hidden xl:inline">
              {content.article.closing.desktop}
            </span>
          </p>

          <PrizeList
            title={content.article.prize.title}
            products={content.article.prize.products}
          />

          {/* CTA mobile */}
          <div className="xl:hidden">
            <Button
              href={content.promotionInfo.appHref}
              variant="principal"
              size="xl"
              showArrow
              fullWidthMobile
            >
              {content.promotionInfo.appButtonLabel}
            </Button>
          </div>
        </div>

        {/* Información de la promoción: desktop */}
        <aside className="hidden xl:col-start-9 xl:col-span-4 xl:block">
          <PromotionInfo
            title={content.promotionInfo.title}
            details={content.promotionInfo.details}
            appButtonLabel={content.promotionInfo.appButtonLabel}
            appHref={content.promotionInfo.appHref}
            legalButtonLabel={content.promotionInfo.legalButtonLabel}
            legalHref="#legales"
          />
        </aside>
      </section>

      {/* Términos y condiciones */}
      <WishBoxLegal
        title={content.legal.title}
        heading={content.legal.heading}
        content={content.legal.content}
        openLabel={content.legal.openLabel}
        closeLabel={content.legal.closeLabel}
      />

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
