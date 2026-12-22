
type ThreePillarsProps = {
    content: {
      statement: string;
      pillars: {
        title: string;
        description: {
          desktop: string;
          mobile: string;
        };
        items: {
          title: string;
          imageAlt: string;
          linkLabel: string;
        }[];
      };
    };
  };
  
  export function ThreePillars({
    content,
  }: ThreePillarsProps) {
    return (
      <>
        {/* Statement */}
        <section className="px-4 pt-10 md:px-12 xl:px-[92px] xl:pt-16">
          <p className="t-statement max-w-[1020px]">
            {content.statement}
          </p>
        </section>
  
        {/* Tres pilares */}
        <section className="px-4 pt-16 md:px-12 xl:px-[92px] xl:pt-24">
          <div className="max-w-[840px]">
            <h2 className="t-h2">
              {content.pillars.title}
            </h2>
  
            <p className="mt-4 text-base leading-6 md:hidden">
              {content.pillars.description.mobile}
            </p>
  
            <p className="mt-4 hidden text-xl leading-7 md:block">
              {content.pillars.description.desktop}
            </p>
          </div>
  
          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6 xl:mt-8 xl:gap-6">
            {content.pillars.items.map((item) => (
              <article key={item.title}>
                <div
                  className="media media-provisoria h-[240px] md:h-[280px] xl:h-[354px]"
                  role="img"
                  aria-label={item.imageAlt}
                >
                  <span>Imagen de {item.title} en Alcorta</span>
                  <span>Fotografía pendiente de incorporar</span>
                </div>
  
                <h3 className="t-pilar mt-4">
                  {item.title}
                </h3>
  
                <span className="mt-3 inline-block font-medium underline underline-offset-4">
                  {item.linkLabel}
                </span>
              </article>
            ))}
          </div>
        </section>
      </>
    );
  }
  