
import { Button } from "@/components/ui/Button";

type DestinationProps = {
  content: {
    title: string;
    description: string;
    buttonLabel: string;
    images: {
      fashionAlt: string;
      gastronomyAlt: string;
    };
  };
  href: string;
};

export function Destination({
  content,
  href,
}: DestinationProps) {
  const [firstLine, secondLine = ""] = content.title.split(", ");
  const [highlightedWord, ...remainingWords] =
    secondLine.split(" ");

  return (
    <section className="px-4 py-16 md:px-12 xl:px-[92px] xl:py-24">
      <div className="grid grid-cols-1 gap-12 xl:grid-cols-12 xl:items-center xl:gap-8">
        {/* Contenido */}
        <div className="xl:col-span-7">
          <h2 className="t-cierre">
            {firstLine},{" "}
            <span className="resaltado">
              {highlightedWord}
            </span>
            <br className="hidden xl:block" />
            {" "}
            <span className="resaltado">
              {remainingWords.join(" ")}
            </span>
          </h2>

          <p className="mt-6 max-w-[640px] text-lg leading-7">
            {content.description}
          </p>

          <div className="mt-8">
            <Button
              href={href}
              variant="principal"
              size="lg"
              showArrow
              fullWidthMobile
            >
              {content.buttonLabel}
            </Button>
          </div>
        </div>

        {/* Imágenes */}
        <div className="relative min-h-[420px] md:min-h-[520px] xl:col-span-5 xl:min-h-[484px]">
          <div
            className="media media-provisoria absolute left-0 top-0 h-[320px] w-[56%] md:h-[400px] xl:h-[400px]"
            role="img"
            aria-label={content.images.fashionAlt}
          >
            <span>Imagen de moda en Alcorta</span>
            <span>Fotografía pendiente de incorporar</span>
          </div>

          <div
            className="media media-provisoria absolute right-0 top-12 h-[320px] w-[56%] md:top-16 md:h-[400px] xl:top-[88px] xl:h-[400px]"
            role="img"
            aria-label={content.images.gastronomyAlt}
          >
            <span>Imagen de gastronomía en Alcorta</span>
            <span>Fotografía pendiente de incorporar</span>
          </div>
        </div>
      </div>
    </section>
  );
}
