export type Valor = string | string[];
export type Valores = Record<string, Valor>;

export type Estado =
  | "publicado"
  | "borrador"
  | "programado"
  | "finalizado"
  | "oculto";

/** Un elemento de una lista: una noticia, una promo, un local, un beneficio… */
export type Registro = {
  id: string;
  estado: Estado;
  /** Módulos opcionales agregados: "cita", "foto2", "video", "legales"… */
  modulos: string[];
  /** Fecha ISO de la última publicación. Ordena "las últimas publicadas". */
  publicadoEl?: string;
  valores: Valores;
};

export type Usuaria = {
  id: string;
  nombre: string;
  rol: "Administradora" | "Editora";
};

export type DatosPanel = {
  /** Listas. La clave es `coleccion`, por ejemplo "novedades/promos". */
  colecciones: Record<string, Registro[]>;
  /** Contenidos únicos. La clave es "seccion/subseccion", por ejemplo "home/hero". */
  unicos: Record<string, Valores>;
  usuarias: Usuaria[];
};

export type Opcion = { valor: string; etiqueta: string };

type CampoBase = {
  id: string;
  etiqueta: string;
  obligatorio?: boolean;
  ayuda?: string;
};

export type CampoDef =
  | (CampoBase & {
      tipo: "texto";
      max?: number;
      ejemplo?: string;
      formato?: "url" | "youtube" | "numero";
    })
  | (CampoBase & { tipo: "area"; max?: number; filas?: number })
  | (CampoBase & { tipo: "fecha" })
  | (CampoBase & {
      tipo: "seleccion";
      opciones?: Opcion[];
      /** Toma las opciones de una lista del panel, por ejemplo "marcas/rubros". */
      desdeColeccion?: string;
    })
  | (CampoBase & { tipo: "varias"; opciones: Opcion[] })
  | (CampoBase & { tipo: "imagen"; logo?: boolean })
  | (CampoBase & { tipo: "video" })
  | (CampoBase & { tipo: "lista" })
  | (CampoBase & { tipo: "fijo"; valor: string });

export type ModuloDef = {
  id: string;
  titulo: string;
  campos: CampoDef[];
  dosColumnas?: boolean;
};

export type VistaId =
  | "nota"
  | "promo"
  | "prensa"
  | "local"
  | "gondola"
  | "gastronomia"
  | "beneficio"
  | "posteo"
  | "hero"
  | "horario"
  | "wishbox"
  | "nosotros";

export type Esquema = {
  /** Siempre visibles en el formulario. */
  modulos: ModuloDef[];
  /** Se suman con "Agregar algo más". Si no se agregan, no salen en la web. */
  opcionales?: ModuloDef[];
  /** Qué se dibuja en "Así se ve". Sin vista, el formulario va solo. */
  vista?: VistaId;
};

type SubseccionBase = { id: string; titulo: string; descripcion: string };

export type SubseccionLista = SubseccionBase & {
  tipo: "lista";
  coleccion: string;
  /** Cómo se llama un elemento: "noticia", "local"… */
  nombre: string;
  femenino?: boolean;
  esquema: Esquema;
  /** Muestra solo los que tienen `valor` en `campo` (rubros de Gastronomía). */
  filtro?: { campo: string; valor: string };
  /** Si el orden no lo elige la usuaria (Locales y Góndolas van por nombre). */
  ordenPorNombre?: boolean;
  /** El campo `subseccion` permite mover el elemento a otra lista. */
  puedeMoverse?: boolean;
};

export type SubseccionUnica = SubseccionBase & {
  tipo: "unico";
  esquema: Esquema;
  /** Se puede ocultar de la web entera (Wish Box entre ediciones). */
  ocultable?: boolean;
};

export type SubseccionDestacadas = SubseccionBase & { tipo: "destacadas" };

export type Subseccion =
  | SubseccionLista
  | SubseccionUnica
  | SubseccionDestacadas;

export type Seccion = {
  id: string;
  titulo: string;
  descripcion: string;
  icono: "home" | "novedades" | "marcas" | "gastronomia" | "exclusive" | "nosotros";
  subsecciones: Subseccion[];
};
