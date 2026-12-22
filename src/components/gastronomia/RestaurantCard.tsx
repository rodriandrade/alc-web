
type RestaurantCardProps = {
    eyebrow: string;
    name: string;
    description: string;
    image: string;
    imageAlt: string;
  };
  
  export function RestaurantCard({
    eyebrow,
    name,
    description,
    image,
    imageAlt,
  }: RestaurantCardProps) {
    return (
      <article className="flex min-w-0 gap-4 border-b border-linea pb-6 xl:flex-col xl:gap-0 xl:border-0 xl:pb-0">
        <div className="relative aspect-square w-[112px] shrink-0 overflow-hidden xl:aspect-[3/2] xl:w-full">
          {image ? (
            <img
              src={image}
              alt={imageAlt}
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              className="media media-provisoria h-full w-full"
              role="img"
              aria-label={imageAlt}
            >
              <span>Imagen de {name}</span>
              <span>Fotografía pendiente de incorporar</span>
            </div>
          )}
        </div>
  
        <div className="flex min-w-0 flex-1 flex-col gap-2 xl:mt-3">
          <span className="t-eyebrow text-tinta-secundaria">
            {eyebrow}
          </span>
  
          <h3 className="t-h3">{name}</h3>
  
          <p className="t-texto">{description}</p>
        </div>
      </article>
    );
  }
  