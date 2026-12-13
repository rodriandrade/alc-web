
type FeatureItem = {
    title: string;
    description: string;
  };
  
  type FeaturePanelProps = {
    title: string;
    description: string;
    items: FeatureItem[];
  };
  
  export function FeaturePanel({
    title,
    description,
    items,
  }: FeaturePanelProps) {
    return (
      <section className="grid grid-cols-1 overflow-hidden bg-crudo xl:grid-cols-2">
        {/* Imagen / placeholder */}
        <div className="relative aspect-[4/3] bg-crudo-placeholder xl:aspect-auto xl:min-h-full">
          <span className="absolute bottom-4 left-4 text-xs text-tinta-secundaria">
            Fotografía pendiente de incorporar
          </span>
        </div>
  
        {/* Contenido */}
        <div className="flex flex-col p-6 md:p-8 xl:p-9">
          <div className="flex flex-col gap-2 border-b border-linea pb-5">
            <h3 className="t-h2">{title}</h3>
  
            <p className="t-texto">{description}</p>
          </div>
  
          <div className="flex flex-col">
            {items.map((item) => (
              <article
                key={item.title}
                className="flex flex-col gap-1 border-b border-linea py-4 last:border-b-0 last:pb-0"
              >
                <h4 className="font-medium">{item.title}</h4>
  
                <p className="t-texto">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }
  