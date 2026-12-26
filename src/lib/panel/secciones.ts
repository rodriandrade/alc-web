import type {
  CampoDef,
  Esquema,
  ModuloDef,
  Seccion,
  Subseccion,
  SubseccionLista,
} from "./tipos";

/*
 * Mapa del panel. Menú, formularios y validaciones salen de acá.
 * Para sumar un campo, se agrega en su módulo y aparece solo.
 */

const nivelesShopping = ["0", "1", "2", "3"].map((valor) => ({
  valor,
  etiqueta: `Nivel ${valor}`,
}));

const fotoPrincipal: CampoDef = {
  id: "foto",
  tipo: "imagen",
  etiqueta: "Foto principal",
  obligatorio: true,
  ayuda: "JPG o PNG, 1600 px de ancho o más. Se adapta sola a desktop y mobile.",
};

const cuandoSeVe: ModuloDef = {
  id: "fechas",
  titulo: "Cuándo se ve",
  dosColumnas: true,
  campos: [
    {
      id: "desde",
      tipo: "fecha",
      etiqueta: "Publicar desde",
      ayuda: "Vacío, sale apenas la publicás.",
    },
    {
      id: "hasta",
      tipo: "fecha",
      etiqueta: "Bajar el",
      ayuda: "Vacío, queda publicada.",
    },
  ],
};

/** El mismo campo para promos, sorteos, notas y beneficios. En la web usa <Legales />. */
const legales: ModuloDef = {
  id: "legales",
  titulo: "Legales",
  campos: [
    {
      id: "legales",
      tipo: "area",
      etiqueta: "Texto de los legales",
      obligatorio: true,
      filas: 8,
      ayuda:
        "Pegá el texto oficial. Para poner en negrita el título de cada parte, escribilo entre **dos asteriscos**.",
    },
  ],
};

const esquemaNoticia: Esquema = {
  vista: "nota",
  modulos: [
    {
      id: "base",
      titulo: "Lo obligatorio",
      campos: [
        {
          id: "subseccion",
          tipo: "seleccion",
          etiqueta: "Subsección",
          opciones: [
            { valor: "eventos", etiqueta: "Eventos" },
            { valor: "turistas", etiqueta: "Turistas" },
            { valor: "kids", etiqueta: "Kids" },
          ],
        },
        { id: "titulo", tipo: "texto", etiqueta: "Título", max: 90, obligatorio: true },
        { id: "bajada", tipo: "area", etiqueta: "Subtítulo", max: 160, filas: 2, obligatorio: true },
        fotoPrincipal,
        {
          id: "etiqueta",
          tipo: "texto",
          etiqueta: "Fecha o etiqueta",
          max: 28,
          ayuda: "Va en el tag rosa. Por ejemplo, «Jueves de octubre».",
        },
        { id: "cuerpo", tipo: "area", etiqueta: "Cuerpo de la nota", filas: 8, obligatorio: true },
      ],
    },
    cuandoSeVe,
  ],
  opcionales: [
    {
      id: "cita",
      titulo: "Cita",
      campos: [
        { id: "cita", tipo: "area", etiqueta: "Frase", max: 200, filas: 2, obligatorio: true },
        { id: "citaAutor", tipo: "texto", etiqueta: "Quién la dijo", max: 60 },
      ],
    },
    {
      id: "foto2",
      titulo: "Otra foto",
      campos: [
        { ...fotoPrincipal, id: "foto2", etiqueta: "Foto" },
        { id: "epigrafe", tipo: "texto", etiqueta: "Epígrafe", max: 120 },
      ],
    },
    {
      id: "video",
      titulo: "Video de YouTube",
      campos: [
        {
          id: "video",
          tipo: "texto",
          formato: "youtube",
          etiqueta: "Link del video",
          ejemplo: "https://www.youtube.com/watch?v=",
          obligatorio: true,
        },
        {
          id: "videoFormato",
          tipo: "seleccion",
          etiqueta: "Formato",
          opciones: [
            { valor: "horizontal", etiqueta: "Horizontal 16:9" },
            { valor: "vertical", etiqueta: "Vertical 9:16" },
          ],
        },
      ],
    },
    legales,
  ],
};

const esquemaPromo: Esquema = {
  vista: "promo",
  modulos: [
    {
      id: "base",
      titulo: "Lo obligatorio",
      campos: [
        { id: "titulo", tipo: "texto", etiqueta: "Banco o tarjeta", max: 40, obligatorio: true },
        { id: "ahorro", tipo: "texto", etiqueta: "Ahorro", max: 8, ejemplo: "25%", obligatorio: true },
        {
          id: "bajada",
          tipo: "texto",
          etiqueta: "En qué",
          max: 60,
          ejemplo: "de ahorro en indumentaria",
          obligatorio: true,
        },
        { id: "etiqueta", tipo: "texto", etiqueta: "Días", max: 28, obligatorio: true },
        { id: "cuerpo", tipo: "area", etiqueta: "Cómo se usa", max: 200, filas: 2, obligatorio: true },
      ],
    },
    cuandoSeVe,
  ],
  opcionales: [
    {
      id: "placa",
      titulo: "Placa del banco",
      campos: [
        {
          id: "foto",
          tipo: "imagen",
          etiqueta: "Placa",
          obligatorio: true,
          ayuda: "La imagen que manda el banco. Se ve entera, sin recortar.",
        },
      ],
    },
    {
      id: "cuotas",
      titulo: "Cuotas",
      campos: [
        { id: "cuotas", tipo: "texto", etiqueta: "Cuotas", max: 40, obligatorio: true },
      ],
    },
    legales,
  ],
};

const esquemaPrensa: Esquema = {
  vista: "prensa",
  modulos: [
    {
      id: "base",
      titulo: "La nota",
      campos: [
        { id: "titulo", tipo: "texto", etiqueta: "Título de la nota", max: 120, obligatorio: true },
        { id: "bajada", tipo: "texto", etiqueta: "Medio", max: 40, obligatorio: true },
        { id: "etiqueta", tipo: "texto", etiqueta: "Fecha", max: 28, ejemplo: "18/11/2026", obligatorio: true },
        { id: "link", tipo: "texto", formato: "url", etiqueta: "Link a la nota", obligatorio: true },
      ],
    },
  ],
};

const esquemaLocal = (vista: "local" | "gondola"): Esquema => ({
  vista,
  modulos: [
    {
      id: "base",
      titulo: vista === "local" ? "El local" : "La góndola",
      campos: [
        { id: "titulo", tipo: "texto", etiqueta: "Nombre", max: 40, obligatorio: true },
        {
          id: "foto",
          tipo: "imagen",
          logo: true,
          etiqueta: "Logo",
          ayuda: "SVG o PNG sin fondo. Si falta, en la web se ve el nombre.",
        },
        { id: "nivel", tipo: "seleccion", etiqueta: "Nivel", opciones: nivelesShopping },
        { id: "rubro", tipo: "seleccion", etiqueta: "Rubro", desdeColeccion: "marcas/rubros" },
        {
          id: "paraQuien",
          tipo: "seleccion",
          etiqueta: "Para quién",
          opciones: [
            { valor: "", etiqueta: "Sin indicar" },
            ...["Mujer", "Hombre", "Niños", "Unisex"].map((valor) => ({ valor, etiqueta: valor })),
          ],
        },
      ],
    },
  ],
});

export const rubrosGastronomia = [
  { valor: "restaurantes", etiqueta: "Restaurantes" },
  { valor: "cafe-y-dulces", etiqueta: "Café y dulces" },
  { valor: "delicatessen", etiqueta: "Delicatessen" },
  { valor: "comida-rapida", etiqueta: "Comida rápida" },
];

const esquemaGastronomia: Esquema = {
  vista: "gastronomia",
  modulos: [
    {
      id: "base",
      titulo: "El local",
      campos: [
        { id: "titulo", tipo: "texto", etiqueta: "Nombre", max: 40, obligatorio: true },
        { id: "bajada", tipo: "texto", etiqueta: "Tipo de cocina o rubro", max: 50, obligatorio: true },
        { ...fotoPrincipal, etiqueta: "Foto" },
        { id: "cuerpo", tipo: "area", etiqueta: "Descripción", max: 200, filas: 3, obligatorio: true },
        {
          id: "rubros",
          tipo: "varias",
          etiqueta: "Dónde aparece",
          opciones: rubrosGastronomia,
          obligatorio: true,
          ayuda: "Podés marcar más de una.",
        },
      ],
    },
  ],
};

const esquemaBeneficio: Esquema = {
  vista: "beneficio",
  modulos: [
    {
      id: "base",
      titulo: "El beneficio",
      campos: [
        { id: "titulo", tipo: "texto", etiqueta: "Nombre del beneficio o premio", max: 60, obligatorio: true },
        {
          id: "nivel",
          tipo: "seleccion",
          etiqueta: "Para el nivel",
          opciones: ["1", "2", "3", "4"].map((valor) => ({ valor, etiqueta: `Nivel ${valor}` })),
        },
        {
          id: "clase",
          tipo: "seleccion",
          etiqueta: "Tipo",
          opciones: ["Descuento", "Premio", "Experiencia"].map((valor) => ({ valor, etiqueta: valor })),
        },
        {
          id: "puntos",
          tipo: "texto",
          formato: "numero",
          etiqueta: "Puntos para canjearlo",
          max: 10,
          ayuda: "Dejalo vacío si es un descuento sin puntos.",
        },
        { id: "bajada", tipo: "area", etiqueta: "Detalle", max: 160, filas: 2, obligatorio: true },
        { ...fotoPrincipal, etiqueta: "Foto", obligatorio: false },
      ],
    },
    cuandoSeVe,
  ],
  opcionales: [legales],
};

const listaNoticias = (id: string, titulo: string, descripcion: string): SubseccionLista => ({
  id,
  titulo,
  descripcion,
  tipo: "lista",
  coleccion: `novedades/${id}`,
  nombre: "noticia",
  femenino: true,
  esquema: esquemaNoticia,
  puedeMoverse: true,
});

export const secciones: Seccion[] = [
  {
    id: "home",
    titulo: "Home",
    descripcion: "La portada de la web.",
    icono: "home",
    subsecciones: [
      {
        id: "hero",
        titulo: "Hero",
        descripcion: "El video y la bajada de la portada.",
        tipo: "unico",
        esquema: {
          vista: "hero",
          modulos: [
            {
              id: "videos",
              titulo: "Videos",
              campos: [
                {
                  id: "videoFondo",
                  tipo: "video",
                  etiqueta: "Video de fondo, sin logo",
                  obligatorio: true,
                  ayuda: "Horizontal, MP4, hasta 20 MB. Se reproduce solo y sin sonido.",
                },
                {
                  id: "videoCompleto",
                  tipo: "video",
                  etiqueta: "Video completo, con logo",
                  obligatorio: true,
                  ayuda: "Se abre entero y con sonido al tocar «Ver video».",
                },
                {
                  id: "videoMobile",
                  tipo: "video",
                  etiqueta: "Video de fondo para mobile",
                  ayuda: "Vertical. Si no lo cargás, se usa el horizontal recortado al centro.",
                },
              ],
            },
            {
              id: "textos",
              titulo: "Textos",
              campos: [
                { id: "titulo", tipo: "fijo", etiqueta: "Título", valor: "Alcorta Shopping" },
                {
                  id: "bajada",
                  tipo: "area",
                  etiqueta: "Bajada",
                  max: 120,
                  filas: 2,
                  obligatorio: true,
                  ayuda: "En mobile no se muestra.",
                },
              ],
            },
          ],
        },
      },
      {
        id: "destacadas",
        titulo: "Novedades destacadas",
        descripcion: "Una noticia en grande y tres que la acompañan, debajo del hero.",
        tipo: "destacadas",
      },
      {
        id: "muyalcorta",
        titulo: "#MuyAlcorta",
        descripcion: "Los posteos de Instagram y TikTok de la portada.",
        tipo: "lista",
        coleccion: "home/muyalcorta",
        nombre: "posteo",
        esquema: {
          vista: "posteo",
          modulos: [
            {
              id: "base",
              titulo: "El posteo",
              campos: [
                {
                  id: "red",
                  tipo: "seleccion",
                  etiqueta: "Red",
                  opciones: ["Instagram", "TikTok"].map((valor) => ({ valor, etiqueta: valor })),
                },
                { id: "titulo", tipo: "texto", etiqueta: "Texto del posteo", max: 120, obligatorio: true },
                { ...fotoPrincipal, etiqueta: "Foto o portada" },
                { id: "link", tipo: "texto", formato: "url", etiqueta: "Link al posteo", obligatorio: true },
              ],
            },
          ],
        },
      },
    ],
  },
  {
    id: "novedades",
    titulo: "Novedades",
    descripcion:
      "Todo lo que se publica. Cada subsección es un bloque y un filtro de la página Novedades.",
    icono: "novedades",
    subsecciones: [
      {
        id: "promos",
        titulo: "Promos",
        descripcion: "Promociones bancarias. Se renuevan mes a mes.",
        tipo: "lista",
        coleccion: "novedades/promos",
        nombre: "promo",
        femenino: true,
        esquema: esquemaPromo,
      },
      listaNoticias("eventos", "Eventos", "Charlas, activaciones y experiencias."),
      listaNoticias("turistas", "Turistas", "Beneficios y novedades para quienes visitan la ciudad."),
      listaNoticias("kids", "Kids", "Planes y actividades para los más chicos."),
      {
        id: "prensa",
        titulo: "Prensa",
        descripcion: "Notas de otros medios sobre Alcorta. Van últimas en la página.",
        tipo: "lista",
        coleccion: "novedades/prensa",
        nombre: "nota de prensa",
        femenino: true,
        esquema: esquemaPrensa,
      },
    ],
  },
  {
    id: "marcas",
    titulo: "Marcas",
    descripcion: "El directorio del shopping.",
    icono: "marcas",
    subsecciones: [
      {
        id: "locales",
        titulo: "Locales",
        descripcion: "Se ordenan solos por nombre en la web.",
        tipo: "lista",
        coleccion: "marcas/locales",
        nombre: "local",
        esquema: esquemaLocal("local"),
        ordenPorNombre: true,
      },
      {
        id: "gondolas",
        titulo: "Góndolas",
        descripcion: "Igual que los locales, con la etiqueta «Góndola».",
        tipo: "lista",
        coleccion: "marcas/gondolas",
        nombre: "góndola",
        femenino: true,
        esquema: esquemaLocal("gondola"),
        ordenPorNombre: true,
      },
      {
        id: "rubros",
        titulo: "Rubros",
        descripcion: "Los filtros del directorio.",
        tipo: "lista",
        coleccion: "marcas/rubros",
        nombre: "rubro",
        esquema: {
          modulos: [
            {
              id: "base",
              titulo: "El rubro",
              campos: [
                { id: "titulo", tipo: "texto", etiqueta: "Nombre", max: 28, obligatorio: true },
              ],
            },
          ],
        },
      },
    ],
  },
  {
    id: "gastronomia",
    titulo: "Gastronomía",
    descripcion: "Los locales para comer y su horario.",
    icono: "gastronomia",
    subsecciones: [
      {
        id: "horario",
        titulo: "Horario",
        descripcion: "La línea que va debajo del título de la página.",
        tipo: "unico",
        esquema: {
          vista: "horario",
          modulos: [
            {
              id: "base",
              titulo: "Horario",
              campos: [
                { id: "bajada", tipo: "texto", etiqueta: "Texto", max: 60, obligatorio: true },
              ],
            },
          ],
        },
      },
      ...rubrosGastronomia.map(
        ({ valor, etiqueta }): SubseccionLista => ({
          id: valor,
          titulo: etiqueta,
          descripcion: `Locales que aparecen con el filtro «${etiqueta}».`,
          tipo: "lista",
          coleccion: "gastronomia/locales",
          filtro: { campo: "rubros", valor },
          nombre: "local",
          esquema: esquemaGastronomia,
        })
      ),
    ],
  },
  {
    id: "exclusive",
    titulo: "Alcorta Exclusive",
    descripcion: "El programa de beneficios con ¡appa!.",
    icono: "exclusive",
    subsecciones: [
      {
        id: "wishbox",
        titulo: "Wish Box",
        descripcion: "El sorteo de la temporada. Una sola edición a la vez.",
        tipo: "unico",
        ocultable: true,
        esquema: {
          vista: "wishbox",
          modulos: [
            {
              id: "edicion",
              titulo: "La edición",
              campos: [
                { id: "titulo", tipo: "texto", etiqueta: "Título", max: 90, obligatorio: true },
                { id: "bajada", tipo: "area", etiqueta: "Bajada", max: 160, filas: 2, obligatorio: true },
                fotoPrincipal,
                { id: "etiqueta", tipo: "texto", etiqueta: "Vigencia", max: 28, obligatorio: true },
              ],
            },
            {
              id: "participar",
              titulo: "Cómo participar",
              campos: [{ id: "pasos", tipo: "lista", etiqueta: "Pasos", obligatorio: true }],
            },
            {
              id: "premio",
              titulo: "El premio",
              campos: [{ id: "premio", tipo: "lista", etiqueta: "Qué incluye", obligatorio: true }],
            },
            legales,
          ],
        },
      },
      {
        id: "catalogo",
        titulo: "Catálogo de beneficios",
        descripcion: "Descuentos, premios y experiencias por nivel.",
        tipo: "lista",
        coleccion: "exclusive/catalogo",
        nombre: "beneficio",
        esquema: esquemaBeneficio,
      },
      {
        id: "niveles",
        titulo: "Niveles",
        descripcion: "Cuántas estrellas hacen falta para cada nivel.",
        tipo: "unico",
        esquema: {
          modulos: [
            {
              id: "base",
              titulo: "Estrellas para llegar",
              dosColumnas: true,
              campos: ["1", "2", "3", "4"].map((n) => ({
                id: `nivel${n}`,
                tipo: "texto" as const,
                formato: "numero" as const,
                etiqueta: `Nivel ${n}`,
                max: 5,
                obligatorio: true,
              })),
            },
          ],
        },
      },
    ],
  },
  {
    id: "nosotros",
    titulo: "Sobre nosotros",
    descripcion: "La página institucional.",
    icono: "nosotros",
    subsecciones: [
      {
        id: "textos",
        titulo: "Textos",
        descripcion: "Los párrafos y las fotos de arriba.",
        tipo: "unico",
        esquema: {
          vista: "nosotros",
          modulos: [
            {
              id: "textos",
              titulo: "Presentación",
              campos: [
                { id: "parrafo1", tipo: "area", etiqueta: "Primer párrafo", max: 320, filas: 4, obligatorio: true },
                { id: "parrafo2", tipo: "area", etiqueta: "Segundo párrafo", max: 320, filas: 4, obligatorio: true },
              ],
            },
            {
              id: "fotos",
              titulo: "Fotos",
              campos: [
                { ...fotoPrincipal, id: "foto", etiqueta: "Foto grande" },
                { ...fotoPrincipal, id: "foto2", etiqueta: "Foto chica" },
              ],
            },
          ],
        },
      },
      {
        id: "pilares",
        titulo: "Tres pilares",
        descripcion: "Moda, Gastronomía y Beauty.",
        tipo: "unico",
        esquema: {
          modulos: [
            {
              id: "texto",
              titulo: "Texto",
              campos: [
                { id: "bajada", tipo: "area", etiqueta: "Párrafo", max: 360, filas: 5, obligatorio: true },
              ],
            },
            ...["Moda", "Gastronomía", "Beauty"].map(
              (nombre, i): ModuloDef => ({
                id: `pilar${i + 1}`,
                titulo: nombre,
                campos: [
                  { id: `nombre${i + 1}`, tipo: "fijo", etiqueta: "Nombre", valor: nombre },
                  { ...fotoPrincipal, id: `foto${i + 1}`, etiqueta: "Foto" },
                ],
              })
            ),
          ],
        },
      },
      {
        id: "cierre",
        titulo: "Cierre",
        descripcion: "El lema con las dos fotos.",
        tipo: "unico",
        esquema: {
          modulos: [
            {
              id: "base",
              titulo: "Cierre",
              campos: [
                { id: "lema", tipo: "fijo", etiqueta: "Lema", valor: "No es un paseo, es un destino." },
                { id: "bajada", tipo: "area", etiqueta: "Frase", max: 160, filas: 3, obligatorio: true },
                { ...fotoPrincipal, id: "foto1", etiqueta: "Primera foto" },
                { ...fotoPrincipal, id: "foto2", etiqueta: "Segunda foto" },
              ],
            },
          ],
        },
      },
    ],
  },
];

export function buscarSeccion(id: string): Seccion | undefined {
  return secciones.find((seccion) => seccion.id === id);
}

export function buscarSubseccion(seccionId: string, id: string): Subseccion | undefined {
  return buscarSeccion(seccionId)?.subsecciones.find((subseccion) => subseccion.id === id);
}
