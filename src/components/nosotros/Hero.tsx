
import { Breadcrumb } from "@/components/ui/Breadcrumb";

type HeroProps = {
  content: {
    title: string;
    intro: string;
    images: {
      eventAlt: string;
      fashionAlt: string;
    };
  };
  breadcrumb: {
    home: string;
    homeHref: string;
  };
};

export function Hero({
  content,
  breadcrumb,
}: HeroProps) {
  return (
    <section>
      <header className="px-4 pt-8 xl:px-[92px] xl:pt-8">
        <Breadcrumb
          items={[
            {
              label: breadcrumb.home,
              href: breadcrumb.homeHref,
            },
            {
              label: content.title,
            },
          ]}
        />

        <h1 className="t-h1 mt-6">
          {content.title}
        </h1>

        <p className="mt-6 max-w-[920px] text-xl leading-[30px] xl:text-[26px] xl:leading-[38px]">
          {content.intro}
        </p>
      </header>

      {/* Galería */}
      <div
        className="mt-8 grid grid-cols-[2fr_1fr] gap-2 px-4 md:mt-10 xl:mt-10 xl:gap-6 xl:px-[92px]"
        aria-label="Galería de imágenes"
      >
        {/* Imagen del evento */}
        <div
          className="media media-provisoria h-[240px] rampa-arriba rampa-sm xl:h-[400px] xl:rampa-md"
          role="img"
          aria-label={content.images.eventAlt}
        >
          <span>Imagen de un evento de Alcorta</span>
          <span>Fotografía pendiente de incorporar</span>
        </div>

        {/* Imagen de moda */}
        <div
          className="media media-provisoria h-[240px] xl:h-[400px]"
          role="img"
          aria-label={content.images.fashionAlt}
        >
          <span>Imagen de moda en Alcorta</span>
          <span>Fotografía pendiente de incorporar</span>
        </div>
      </div>
    </section>
  );
}
