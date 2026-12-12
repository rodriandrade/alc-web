
export type MegaMenuLink = {
    label: string;
    href: string;
  };
  
  export type MegaMenuColumn = {
    title: string;
    links: MegaMenuLink[];
    action?: MegaMenuLink;
  };
  
  export type MegaMenuFeatured = {
    image: string | null;
    tag: string;
    title: string;
    description: string;
    href: string;
  };
  
  export type MegaMenuSection = {
    id: string;
    columns: MegaMenuColumn[];
    featured: MegaMenuFeatured;
  };
  
  export const megaMenuData: MegaMenuSection[] = [
    {
      id: "marcas",
      columns: [
        {
          title: "Marcas destacadas",
          links: [
            { label: "Lacoste", href: "/#directorio" },
            { label: "Zadig & Voltaire", href: "/#directorio" },
            { label: "Maje", href: "/#directorio" },
            { label: "Sandro", href: "/#directorio" },
            { label: "The Kooples", href: "/#directorio" },
          ],
          action: {
            label: "Ver todas las marcas",
            href: "/#directorio",
          },
        },
        {
          title: "Rubros",
          links: [
            { label: "Moda", href: "/#directorio" },
            { label: "Gastronomía", href: "/#directorio" },
            { label: "Autocuidado", href: "/#directorio" },
            { label: "Entretenimiento", href: "/#directorio" },
            { label: "Deco", href: "/#directorio" },
            { label: "Servicios", href: "/#directorio" },
            { label: "Góndolas", href: "/#directorio" },
          ],
        },
        {
          title: "Niveles",
          links: [
            { label: "Nivel 0", href: "/#directorio" },
            { label: "Nivel 1", href: "/#directorio" },
            { label: "Nivel 2", href: "/#directorio" },
            { label: "Nivel 3", href: "/#directorio" },
          ],
        },
      ],
      featured: {
        image: null,
        tag: "Destacado",
        title: "Nuevas marcas internacionales",
        description: "Más de diez marcas llegaron a Alcorta este año.",
        href: "/novedades",
      },
    },
    {
      id: "novedades",
      columns: [
        {
          title: "Lo último",
          links: [
            { label: "Alcorta Sessions", href: "/novedades" },
            { label: "Wish Box", href: "/novedades" },
            { label: "Tesla llega a Alcorta", href: "/novedades" },
            { label: "Beauty day con Anastasia", href: "/novedades" },
            { label: "Activación Lacoste", href: "/novedades" },
          ],
          action: {
            label: "Ver todas las novedades",
            href: "/novedades",
          },
        },
        {
          title: "Categorías",
          links: [
            { label: "Promos", href: "/novedades" },
            { label: "Wish Box", href: "/novedades" },
            { label: "Eventos", href: "/novedades" },
            { label: "Turistas", href: "/novedades" },
            { label: "Alcorta Kids", href: "/novedades" },
            { label: "Prensa", href: "/novedades" },
          ],
        },
        {
          title: "Promos del mes",
          links: [
            { label: "Santander: todos los miércoles", href: "/novedades" },
            { label: "Macro Selecta: jueves a sábado", href: "/novedades" },
          ],
        },
      ],
      featured: {
        image: null,
        tag: "Destacado",
        title: "Alcorta Sessions",
        description:
          "Charlas gratuitas con referentes de la moda y los negocios.",
        href: "/novedades",
      },
    },
    {
      id: "exclusive",
      columns: [
        {
          title: "Alcorta Exclusive",
          links: [
            { label: "Cómo funciona", href: "/exclusive#como-funciona" },
            { label: "Catálogo de beneficios", href: "/exclusive#catalogo" },
            { label: "Niveles y cómo sumar", href: "/exclusive#niveles" },
            { label: "Preguntas frecuentes", href: "/exclusive#faq" },
          ],
          action: {
            label: "Conocé Alcorta Exclusive",
            href: "/alcorta-exclusive",
          },
        },
        {
          title: "Niveles",
          links: [
            { label: "Nivel 1", href: "/exclusive#niveles" },
            { label: "Nivel 2", href: "/exclusive#niveles" },
            { label: "Nivel 3", href: "/exclusive#niveles" },
            { label: "Nivel 4", href: "/exclusive#niveles" },
          ],
        },
      ],
      featured: {
        image: null,
        tag: "Destacado",
        title: "Cada visita suma",
        description:
          "Descargá ¡appa!, elegí Alcorta y empezá a sumar.",
        href: "/alcorta-exclusive",
      },
    },
    {
      id: "gastronomia",
      columns: [
        {
          title: "Gastronomía",
          links: [
            { label: "Casa Paradiso", href: "/gastronomia" },
            { label: "Selvática", href: "/gastronomia" },
            { label: "Salvador", href: "/gastronomia" },
            { label: "Starbucks", href: "/gastronomia" },
            { label: "Havanna", href: "/gastronomia" },
          ],
          action: {
            label: "Ver toda la gastronomía",
            href: "/gastronomia",
          },
        },
        {
          title: "Categorías",
          links: [
            { label: "Restaurantes", href: "/gastronomia" },
            { label: "Café y dulces", href: "/gastronomia" },
            { label: "Delicatessen", href: "/gastronomia" },
            { label: "Comida rápida", href: "/gastronomia" },
          ],
        },
      ],
      featured: {
        image: null,
        tag: "Destacado",
        title: "Nuevo: Starbucks",
        description: "Café de especialidad y algo rico para acompañar.",
        href: "/gastronomia",
      },
    },
    {
      id: "nosotros",
      columns: [
        {
          title: "Nosotros",
          links: [
            { label: "Quiénes somos", href: "/nosotros" },
            { label: "Todo lo que necesitás", href: "/#servicios" },
            { label: "Cómo llegar", href: "/#como-llegar" },
            { label: "Contacto", href: "/#escribinos" },
          ],
        },
        {
          title: "Servicios",
          links: [
            { label: "Parking", href: "/#servicios" },
            { label: "Concierge", href: "/#servicios" },
            { label: "Baby Rides", href: "/#servicios" },
          ],
        },
      ],
      featured: {
        image: null,
        tag: "Destacado",
        title: "No es un paseo, es un destino",
        description:
          "Desde 1992, un referente de la moda en Buenos Aires.",
        href: "/nosotros",
      },
    },
  ];
  