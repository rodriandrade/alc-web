import { localesEjemplo } from "./locales-ejemplo";
import type { DatosPanel, Estado, Registro, Valores } from "./tipos";

/* Contenido del prototipo del 22/12/2026. Se reemplaza por lo que devuelva la base. */

const LEGAL_BANCO =
  "**Texto de ejemplo:** falta el texto oficial del banco. **Vigencia:** los días indicados en la promoción. **Condiciones:** sujeta a las condiciones de la entidad emisora.";

const LEGAL_WISHBOX =
  "**Promoción:** «Wish Box Alcorta», sin obligación de compra. **Organizador:** IRSA Inversiones y Representaciones S.A., CUIT 30-52532274-9, con domicilio en Carlos Della Paolera 261, piso 8, Ciudad Autónoma de Buenos Aires (el «Organizador»). **Vigencia:** desde el 1 de septiembre de 2026 hasta el 30 de septiembre de 2026 inclusive, en Alcorta Shopping, Jerónimo Salguero 3172, CABA. **Participantes:** personas humanas mayores de 18 años, residentes en la República Argentina, usuarias de la aplicación ¡appa!, que durante la vigencia carguen al menos 3 facturas de compra emitidas por locales del shopping por un monto total mínimo de $2.000.000; el Organizador podrá solicitar la exhibición del DNI para verificar la edad. **Mecánica:** por cada peso del monto final de cada factura cargada se otorgará 1 (un) deseo; las compras realizadas en Magma On The Road otorgarán 2 (dos) deseos por cada peso. Las facturas se cargan escaneando el código QR del local desde ¡appa! o ingresándolas en la sección «Beneficios», y cada factura podrá cargarse una única vez. Solo serán válidas las facturas emitidas por locales del shopping dentro de la vigencia y cargadas al momento de la compra; quedan excluidas las facturas de Carrefour y Megatlon. **Participación sin obligación de compra:** quienes no realicen compras podrán acercarse a la administración del shopping, de 14 a 16 h, con un dibujo coloreado del logo del shopping, informar nombre y apellido, DNI, correo electrónico y teléfono, y seguir las redes sociales del shopping; obtendrán 1 (un) deseo, una vez por persona por día. **Determinación del ganador:** el 1 de octubre de 2026 a las 12 h, en la administración del shopping y ante escribano público, se contabilizarán los deseos acumulados y resultará ganador el participante que haya obtenido la mayor cantidad. No podrán resultar ganadores quienes hayan ganado ediciones anteriores de Wish Box. **Premio:** un total look de Magma On The Road compuesto por botas negras Airstep (cód. lml01a0322100), buzo azul Aninebing (cód. L0200410801), pantalón khaki arena Mesdemoiselles (cód. lml0210114307), camisa azul Aninebing (cód. L0220011800), vestido Balma Mesdemoiselles (cód. LML0250007301), cinturón de cuero Freepeople (cód. L01A2609100) y cartera negra Freepeople (cód. L0112609100). El premio es personal e intransferible; los gastos e impuestos asociados quedan a cargo del ganador. Los cambios de talle, modelo o color se realizarán por el valor de la prenda y dentro del mes de recibido el premio. El premio no reclamado en término quedará en poder del Organizador. **Notificación y entrega:** el ganador será notificado por correo electrónico dentro de los 7 días hábiles posteriores al conteo y deberá presentar las facturas cargadas hasta el 15 de octubre de 2026, responder correctamente una pregunta de interés general y exhibir su DNI para acreditar la edad y firmar la recepción del premio; si no respondiera correctamente, perderá el derecho al premio. **Responsabilidad:** el Organizador no será responsable por daños o perjuicios vinculados con la participación, el retiro o el uso del premio, y el ganador lo libera de toda responsabilidad a esos efectos. **Datos personales e imagen:** los datos podrán incorporarse a la base de datos de IRSA y utilizarse con fines promocionales con el consentimiento de su titular, en los términos de la Ley 25.326. Los participantes autorizan el uso de su nombre, tipo y número de documento e imagen (fotografía y video) durante un año, sin derecho a compensación. El titular podrá ejercer los derechos de acceso, rectificación y supresión escribiendo a clientes@irsacp.com.ar; la Agencia de Acceso a la Información Pública, órgano de control de la Ley 25.326, atiende las denuncias y reclamos. **Facultades del Organizador:** podrá modificar la promoción o reemplazar el premio por otro de igual o similar valor, o suspenderla por causas ajenas a su voluntad, sin derecho a reclamo ni compensación; sus decisiones sobre situaciones no previstas serán definitivas. **Exclusiones:** no podrán participar menores de 18 años, personas no residentes en la República Argentina, empleados del Organizador, locatarios del shopping y sus empleados, personal de las agencias de publicidad vinculadas, ni sus familiares directos en primer grado. **Ley aplicable y jurisdicción:** la promoción se rige por las leyes de la República Argentina y cualquier controversia se someterá a los Tribunales Nacionales en lo Comercial de la Ciudad Autónoma de Buenos Aires.";

type Extra = { estado?: Estado; modulos?: string[]; publicadoEl?: string };

const crear = (id: string, valores: Valores, extra: Extra = {}): Registro => ({
  id,
  estado: "publicado",
  modulos: [],
  valores,
  ...extra,
});

const gastronomia: Valores[] = [
  {
    titulo: "Casa Paradiso",
    bajada: "Mercado italiano y restaurante",
    cuerpo: "El mercado italiano del chef Donato De Santis: almacén de importados, doce estaciones de comida fresca y el restaurante Cucina Paradiso.",
    foto: "/panel-ejemplo/gastronomia-casa.jpg",
    rubros: ["restaurantes", "delicatessen"],
  },
  {
    titulo: "Selvática",
    bajada: "Restaurante de cocina fusión",
    cuerpo: "Alta cocina asiática con sabores latinoamericanos, en un ambiente de diseño cosmopolita.",
    foto: "/panel-ejemplo/gastronomia-selvatica.jpg",
    rubros: ["restaurantes"],
  },
  {
    titulo: "Salvador",
    bajada: "Restaurante y cafetería",
    cuerpo: "Recetas del mundo para cualquier momento del día: cafetería premium, pastelería y platos elaborados.",
    foto: "/panel-ejemplo/gastronomia-salvador.jpg",
    rubros: ["restaurantes", "cafe-y-dulces"],
  },
  {
    titulo: "Vasalissa",
    bajada: "Chocolatería boutique",
    cuerpo: "Chocolate artesanal de alta calidad, con una presentación impecable.",
    foto: "/panel-ejemplo/gastronomia-vasalissa.jpg",
    rubros: ["cafe-y-dulces"],
  },
  {
    titulo: "Lucciano’s",
    bajada: "Heladería artesanal",
    cuerpo: "Helado con técnicas italianas, materia prima importada y texturas súper cremosas.",
    foto: "/panel-ejemplo/gastronomia-luccianos.jpg",
    rubros: ["cafe-y-dulces"],
  },
  {
    titulo: "Havanna",
    bajada: "Café y pastelería",
    cuerpo: "Café premium y pastelería argentina, para hacer una pausa en el día.",
    foto: "/panel-ejemplo/gastronomia-havanna.jpg",
    rubros: ["cafe-y-dulces"],
  },
  {
    titulo: "Valenti",
    bajada: "Fiambrería y delicatessen",
    cuerpo: "Fiambrería fina y productos gourmet, ideales para tus picadas y reuniones.",
    foto: "/panel-ejemplo/gastronomia-valenti.jpg",
    rubros: ["delicatessen"],
  },
  {
    titulo: "Brownie Planet",
    bajada: "Pastelería y cookies",
    cuerpo: "Cookies artesanales con mucho chocolate, en boxes de diseño para regalar.",
    foto: "/panel-ejemplo/gastronomia-brownie.jpg",
    rubros: ["cafe-y-dulces"],
  },
  {
    titulo: "Burger King",
    bajada: "Comida rápida",
    cuerpo: "Hamburguesas a la parrilla y un menú pensado para toda la familia.",
    foto: "/panel-ejemplo/gastronomia-bk.jpg",
    rubros: ["comida-rapida"],
  },
  {
    titulo: "Starbucks",
    bajada: "Cafetería",
    cuerpo: "Café de especialidad, bebidas de temporada y algo rico para acompañar. Para una pausa en el recorrido o para llevar.",
    foto: "/panel-ejemplo/gastronomia-starbucks.jpg",
    rubros: ["cafe-y-dulces"],
  },
];

const locales = (tipo: "Local" | "Góndola"): Registro[] =>
  localesEjemplo
    .filter((local) => local[2] === tipo)
    .map(([slug, titulo, , nivel, rubro, paraQuien, foto]) =>
      crear(slug, { titulo, nivel, rubro, paraQuien, foto })
    );

export const datosEjemplo: DatosPanel = {
  colecciones: {
    "home/muyalcorta": [
      crear("posteo-bafweek", {
        red: "Instagram",
        titulo: "Así se vivió BAFWeek en el living rosa de Alcorta. #MuyAlcorta",
        foto: "/panel-ejemplo/bafweek.jpg",
        link: "https://www.instagram.com/alcortashopping",
      }),
      crear("posteo-aperol", {
        red: "Instagram",
        titulo: "Temporada de aperol en la terraza de Casa Paradiso. #MuyAlcorta",
        foto: "/panel-ejemplo/casa-paradiso-mesa.jpg",
        link: "https://www.instagram.com/alcortashopping",
      }),
    ],
    "novedades/promos": [
      crear(
        "santander",
        {
          titulo: "Santander",
          ahorro: "25%",
          bajada: "de ahorro en indumentaria",
          etiqueta: "Todos los miércoles",
          cuerpo: "Pagando desde la App Santander con Visa. Sin tope de reintegro.",
          cuotas: "Hasta 6 cuotas sin interés",
          foto: "/panel-ejemplo/placa-santander.jpg",
          legales: LEGAL_BANCO,
        },
        { modulos: ["placa", "cuotas", "legales"], publicadoEl: "2026-12-04T12:00:00Z" }
      ),
      crear(
        "macro-selecta",
        {
          titulo: "Macro Selecta",
          ahorro: "30%",
          bajada: "de ahorro",
          etiqueta: "Jueves a sábado",
          cuerpo: "Con tarjetas de crédito Macro Selecta, pagando con MODO o desde el celular.",
          cuotas: "Hasta 12 cuotas sin interés",
          foto: "/panel-ejemplo/placa-macro.jpg",
          legales: LEGAL_BANCO,
        },
        { modulos: ["placa", "cuotas", "legales"], publicadoEl: "2026-12-03T12:00:00Z" }
      ),
    ],
    "novedades/eventos": [
      crear(
        "alcorta-sessions",
        {
          titulo: "Alcorta Sessions con María Cher",
          bajada: "Cuatro charlas gratuitas con referentes de la moda y los negocios.",
          foto: "/panel-ejemplo/alcorta-sessions.jpg",
          etiqueta: "Jueves de octubre",
          cuerpo:
            "Los jueves de octubre, Alcorta reúne a referentes de la moda y los negocios en un ciclo de charlas gratuitas, moderadas por Nicole Marcuzzi. La inscripción es por ¡appa!.",
        },
        { publicadoEl: "2026-12-05T12:00:00Z" }
      ),
      crear(
        "beauty-day",
        {
          titulo: "Beauty day con Anastasia Beverly Hills",
          bajada: "Una jornada beauty con la marca, en Alcorta.",
          foto: "/panel-ejemplo/beauty-day.jpg",
          etiqueta: "Fecha a confirmar",
          cuerpo: "Una jornada beauty con la marca, en Alcorta.",
        },
        { estado: "borrador" }
      ),
      crear(
        "bafweek",
        {
          titulo: "Alcorta en BAFWeek",
          bajada: "El living rosa y La Casita de Alcorta en la semana de la moda.",
          foto: "/panel-ejemplo/bafweek.jpg",
          etiqueta: "Septiembre",
          cuerpo: "El living rosa y La Casita de Alcorta en la semana de la moda.",
        },
        { publicadoEl: "2026-12-02T12:00:00Z" }
      ),
    ],
    "novedades/turistas": [
      crear(
        "alcorta-destination",
        {
          titulo: "Alcorta Destination",
          bajada:
            "Beneficios para turistas. Pasá por el Concierge del Nivel 1 con tu pasaporte o documento.",
          foto: "/panel-ejemplo/ingreso-alcorta.jpg",
          etiqueta: "Turistas",
          cuerpo:
            "Un café Nespresso de regalo, hasta 20% de descuento en marcas adheridas, Tax Free con Global Blue y un regalo por tus compras.",
        },
        { publicadoEl: "2026-12-01T12:00:00Z" }
      ),
    ],
    "novedades/kids": [
      crear(
        "calesita",
        {
          titulo: "Calesita sin cargo todos los domingos",
          bajada: "Una vuelta de regalo para los más chicos, en la Plaza Alcorta.",
          foto: "/panel-ejemplo/kids.jpg",
          etiqueta: "Domingos",
          cuerpo: "Una vuelta de regalo para los más chicos, de 15 a 19 h en la Plaza Alcorta.",
        },
        { estado: "borrador" }
      ),
    ],
    "novedades/prensa": [
      crear(
        "tesla-la-nacion",
        {
          titulo: "Tesla suma un segundo espacio en la Argentina y desembarca en Alcorta",
          bajada: "La Nación",
          etiqueta: "18/11/2026",
          link: "https://www.lanacion.com.ar/economia/negocios/tesla-suma-un-segundo-espacio-en-la-argentina-y-desembarca-en-un-shopping-porteno-nid18112026/",
        },
        { publicadoEl: "2026-11-18T12:00:00Z" }
      ),
      crear(
        "tesla-el-economista",
        {
          titulo: "Tesla también tendrá un espacio en Alcorta Shopping",
          bajada: "El Economista",
          etiqueta: "11/2026",
          link: "https://eleconomista.com.ar/autos/tesla-tambien-tendra-una-espacio-alcorta-shopping-n99756",
        },
        { publicadoEl: "2026-11-17T12:00:00Z" }
      ),
    ],
    "marcas/locales": locales("Local"),
    "marcas/gondolas": locales("Góndola"),
    "marcas/rubros": [
      "Moda",
      "Gastronomía",
      "Autocuidado",
      "Entretenimiento",
      "Deco",
      "Servicios",
    ].map((titulo) => crear(`rubro-${titulo.toLowerCase()}`, { titulo })),
    "gastronomia/locales": gastronomia.map((valores, i) => crear(`gastronomia-${i + 1}`, valores)),
    "exclusive/catalogo": ["1", "2", "3", "4"].map((nivel) =>
      crear(
        `beneficio-${nivel}`,
        {
          titulo: "Beneficio a definir",
          nivel,
          clase: "Descuento",
          bajada: "Falta la información de ¡appa!.",
        },
        { estado: "borrador" }
      )
    ),
  },
  unicos: {
    "home/hero": {
      videoFondo: "/panel-ejemplo/hero.mp4",
      // De ejemplo: va video-con-sonido-720.mp4, el que tiene logo.
      videoCompleto: "/panel-ejemplo/hero.mp4",
      videoMobile: "",
      bajada:
        "Moda, beauty, gastronomía, servicios y experiencias en un mismo lugar. Muy Alcorta.",
    },
    "home/destacadas": { grande: "alcorta-destination", modo: "automatico", otras: [] },
    "gastronomia/horario": { bajada: "Todos los días, de 9 a 1 h." },
    "exclusive/wishbox": {
      visible: "si",
      titulo: "Wish Box: participá por un total look de Magma On The Road",
      bajada: "Cada compra te acerca a tu deseo. Sumá tus facturas en ¡appa!.",
      foto: "/panel-ejemplo/wish-box.jpg",
      etiqueta: "1 al 30/9",
      pasos: [
        "Descargá ¡appa!",
        "Cargá al menos 3 facturas, por un total de $2.000.000 o más",
        "Sumá deseos: 1 por cada peso, 2 en Magma On The Road",
      ],
      premio: [
        "Botas negras de Airstep",
        "Buzo azul de Anine Bing",
        "Camisa azul de Anine Bing",
        "Pantalón khaki arena de Mesdemoiselles",
        "Vestido Balma de Mesdemoiselles",
        "Cinturón de cuero de Free People",
        "Cartera negra de Free People",
      ],
      legales: LEGAL_WISHBOX,
    },
    "exclusive/niveles": { nivel1: "1", nivel2: "100", nivel3: "250", nivel4: "500" },
    "nosotros/textos": {
      parrafo1:
        "Desde 1992, Alcorta Shopping es un referente de la moda y las tendencias en Buenos Aires. Reconocido por su exclusiva propuesta de marcas, combina propuestas premium y mainstream en una cuidada selección que inspira, marca estilo y sorprende en cada visita.",
      parrafo2:
        "A través de una propuesta diferencial de servicios, experiencias y eventos, buscamos ir más allá de las compras y generar nuevas formas de conectar con nuestro público.",
      foto: "/panel-ejemplo/bafweek.jpg",
      foto2: "/panel-ejemplo/kosiuko.jpg",
    },
    "nosotros/pilares": {
      bajada:
        "Desde 2022, evolucionamos hacia un concepto Lifestyle, consolidándonos sobre tres grandes pilares: Moda, Gastronomía y Beauty. Tres universos que conviven en un mismo espacio y dan lugar a una experiencia integral, donde las tendencias, los encuentros y el disfrute son protagonistas.",
      foto1: "/panel-ejemplo/zadig-voltaire.jpg",
      foto2: "/panel-ejemplo/casa-paradiso-mesa.jpg",
      foto3: "/panel-ejemplo/beauty.jpg",
    },
    "nosotros/cierre": {
      bajada:
        "Porque creemos que hay lugares que trascienden su propósito y se convierten en parte de un estilo de vida.",
      foto1: "/panel-ejemplo/kosiuko.jpg",
      foto2: "/panel-ejemplo/helado.jpg",
    },
  },
  usuarias: [
    { id: "u1", nombre: "Alcorta Marketing", rol: "Administradora" },
    { id: "u2", nombre: "Editora 1", rol: "Editora" },
    { id: "u3", nombre: "Agencia", rol: "Editora" },
  ],
};
