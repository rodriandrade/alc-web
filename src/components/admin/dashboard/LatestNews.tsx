
const news = [
    {
      id: 1,
      title: "Beauty day con Anastasia Beverly Hills",
      category: "Eventos",
      status: "Borrador",
    },
    {
      id: 2,
      title: "Calesita sin cargo todos los domingos",
      category: "Kids",
      status: "Borrador",
    },
    {
      id: 3,
      title: "Alcorta Sessions con María Cher",
      category: "Eventos",
      status: "Publicada",
    },
    {
      id: 4,
      title: "Santander",
      category: "Promos",
      status: "Publicada",
    },
    {
      id: 5,
      title: "Macro Selecta",
      category: "Promos",
      status: "Publicada",
    },
    {
      id: 6,
      title: "Alcorta en BAFWeek",
      category: "Eventos",
      status: "Publicada",
    },
  ];
  
  export function LatestNews() {
    return (
      <section className="mt-9">
        <header className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold leading-7 tracking-[-0.02em] text-[#16191D]">
            Últimas novedades
          </h2>
  
          <span
            className={[
              "inline-flex min-h-10 shrink-0 items-center gap-2",
              "rounded-[8px] border border-[#C9CDD2] bg-[#FFFFFF] px-4",
              "text-sm font-semibold text-[#16191D]",
            ].join(" ")}
          >
            <span className="text-lg font-normal">+</span>
            Nueva noticia
          </span>
        </header>
  
        <div className="overflow-hidden rounded-[12px] border border-[#DFE2E6] bg-[#FFFFFF]">
          {news.map((item, index) => (
            <article
              key={item.id}
              className={[
                "flex min-h-[89px] items-center gap-4 px-6 py-3",
                "max-sm:flex-wrap",
                index !== news.length - 1
                  ? "border-b border-[#DFE2E6]"
                  : "",
              ].join(" ")}
            >
              {/* Miniatura provisional */}
              <div
                aria-label="Imagen pendiente"
                className="h-[60px] w-[80px] shrink-0 rounded-[6px] border border-[#E5E7EB] bg-[#F0F1F3]"
              />
  
              <div className="min-w-0 flex-1">
                <h3 className="text-[16px] font-semibold leading-6 text-[#16191D]">
                  {item.title}
                </h3>
  
                <p className="mt-0.5 text-[15px] leading-5 text-[#5C646D]">
                  {item.category}
                </p>
              </div>
  
              <div className="ml-auto flex shrink-0 items-center gap-4">
                <span
                  className={[
                    "rounded-[999px] px-3 py-1 text-sm font-semibold",
                    item.status === "Borrador"
                      ? "bg-[#FFF2D9] text-[#8B5A00]"
                      : "bg-[#E2F3EC] text-[#176B4A]",
                  ].join(" ")}
                >
                  {item.status}
                </span>
  
                <span
                  className={[
                    "inline-flex min-h-10 items-center justify-center",
                    "rounded-[8px] border border-[#C9CDD2] bg-[#FFFFFF] px-4",
                    "text-sm font-semibold text-[#16191D]",
                  ].join(" ")}
                >
                  Editar
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }
  