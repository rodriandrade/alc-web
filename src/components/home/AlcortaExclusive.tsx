
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";

export type ExclusiveStep = {
  title: string;
  description: string;
  mobileDescription: string;
  icon: "download" | "star" | "tag";
};

export type AlcortaExclusiveContent = {
  label: string;
  title: string;
  description: string;
  primaryButton: string;
  secondaryButton: string;
  steps: ExclusiveStep[];
  appaUrl: string;
};

type AlcortaExclusiveProps = {
  content: AlcortaExclusiveContent;
  locale: string;
};

export function AlcortaExclusive({
  content,
  locale,
}: AlcortaExclusiveProps) {
  return (
    <section className="home-exclusive sobre-rosa">
      <div className="home-exclusive-contenido">
        <div className="home-exclusive-texto">
          <Tag variant="white" className="home-exclusive-tag">
            {content.label}
          </Tag>

          <h2 className="t-appa">{content.title}</h2>

          <p className="t-bajada home-exclusive-descripcion">
            {content.description}
          </p>

          <div className="home-exclusive-acciones">
            <Button
              href={`/${locale}/alcorta-exclusive`}
              variant="principal"
              size="lg"
              showArrow
              fullWidthMobile
            >
              {content.primaryButton}
            </Button>

            <Button
              href={content.appaUrl}
              variant="contorno-transparente"
              size="lg"
              showArrow
            >
              {content.secondaryButton}
            </Button>
          </div>
        </div>

        <div className="home-exclusive-pasos">
          {content.steps.map((step) => (
            <article
              key={step.icon}
              className="home-exclusive-paso"
            >
              <Icon name={step.icon} size={28} />

              <h3 className="home-exclusive-paso-titulo">
                {step.title}
              </h3>

              <p className="home-exclusive-paso-descripcion">
                {step.description}
              </p>

              <p className="home-exclusive-paso-mobile">
                <strong>{step.title}</strong>{" "}
                {step.mobileDescription}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
