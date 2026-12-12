
const benefits = [
    {
      title: "Descuentos en tus marcas",
      description:
        "Cuanto más alto tu nivel, más beneficios en locales adheridos.",
      icon: "tag",
    },
    {
      title: "Premios con tus puntos",
      description:
        "Canjeá tus puntos en el catálogo y retirá el premio en el local o el stand.",
      icon: "star",
    },
    {
      title: "Eventos y experiencias",
      description:
        "Inscribite a charlas como Alcorta Sessions y sumá por asistir.",
      icon: "calendar",
    },
    {
      title: "Parking desde la app",
      description:
        "Pagá el estacionamiento desde ¡appa! y sumá una estrella.",
      icon: "parking",
    },
  ] as const;
  
  function BenefitIcon({
    name,
  }: {
    name: (typeof benefits)[number]["icon"];
  }) {
    switch (name) {
      case "tag":
        return (
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M10 14a4 4 0 1 1 4-4 4.005 4.005 0 0 1-4 4zm0-6a2 2 0 1 0 1.998 2.004A2.002 2.002 0 0 0 10 8zM16.644 29.415L2.586 15.354A2 2 0 0 1 2 13.941V4a2 2 0 0 1 2-2h9.941a1.999 1.999 0 0 1 1.414.586L29.414 16.64a2 2 0 0 1 0 2.828l-9.943 9.947a2 2 0 0 1-2.827 0zM4 4v9.942L18.058 28 28 18.054 13.942 4z" />
          </svg>
        );
  
      case "star":
        return (
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M16 2l-4.55 9.22-10.17 1.47 7.36 7.18L6.9 30 16 25.22 25.1 30l-1.74-10.13 7.36-7.17-10.17-1.48z" />
          </svg>
        );
  
      case "calendar":
        return (
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M26 4h-4V2h-2v2h-8V2h-2v2H6a2.002 2.002 0 0 0-2 2v20a2.002 2.002 0 0 0 2 2h20a2.002 2.002 0 0 0 2-2V6a2.002 2.002 0 0 0-2-2zM6 6h4v2h2V6h8v2h2V6h4v4H6zm0 6h5v6H6zm13 14h-6v-6h6zm0-8h-6v-6h6zm2 8v-6h5l.001 6z" />
          </svg>
        );
  
      case "parking":
        return (
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            aria-hidden="true"
          >
            <rect x="4" y="4" width="16" height="16" rx="2" />
            <path d="M10 16V8h3a2.5 2.5 0 0 1 0 5h-3" />
          </svg>
        );
    }
  }
  
  export function QueTieneDeBueno() {
    return (
      <section
        className="contenedor mb-16 xl:mb-24"
        aria-labelledby="que-tiene-de-bueno-title"
      >
        <div className="mb-8 xl:mb-8">
          <h2
            id="que-tiene-de-bueno-title"
            className="t-h2"
          >
            Qué tiene de bueno
          </h2>
        </div>
  
        <div className="grilla gap-y-6">
          {benefits.map((benefit) => (
            <article
              key={benefit.title}
              className="col-span-4 flex flex-col gap-2 border-t border-negro pt-4 lg:col-span-3"
            >
              <BenefitIcon name={benefit.icon} />
  
              <h3 className="text-[22px] leading-[30px] font-light tracking-subtitulo">
                {benefit.title}
              </h3>
  
              <p className="t-body">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    );
  }
  