import type {
  CampoDef,
  Esquema,
  Estado,
  ModuloDef,
  Registro,
  SubseccionLista,
  Valor,
  Valores,
} from "./tipos";

export const texto = (valor: Valor | undefined): string =>
  typeof valor === "string" ? valor : "";

export const lista = (valor: Valor | undefined): string[] =>
  Array.isArray(valor) ? valor : [];

/** Fecha local en formato AAAA-MM-DD, el mismo de <input type="date">. */
export function hoy(): string {
  const fecha = new Date();
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const dia = String(fecha.getDate()).padStart(2, "0");
  return `${fecha.getFullYear()}-${mes}-${dia}`;
}

const nombres: Record<Estado, string> = {
  publicado: "Publicado",
  borrador: "Borrador",
  programado: "Programado",
  finalizado: "Finalizado",
  oculto: "Oculto",
};

export function nombreEstado(estado: Estado, femenino = false): string {
  const nombre = nombres[estado];
  return femenino ? nombre.replace(/o$/, "a") : nombre;
}

/** Lo que se ve hoy en la web, según estado y fechas. */
export function estadoReal(registro: Registro): Estado {
  if (registro.estado !== "publicado" && registro.estado !== "programado") return registro.estado;
  const desde = texto(registro.valores.desde);
  const hasta = texto(registro.valores.hasta);
  if (hasta && hasta < hoy()) return "finalizado";
  return desde && desde > hoy() ? "programado" : "publicado";
}

export function filtrarRegistros(registros: Registro[], subseccion: SubseccionLista): Registro[] {
  const { filtro, ordenPorNombre } = subseccion;
  const propios = filtro
    ? registros.filter((registro) => lista(registro.valores[filtro.campo]).includes(filtro.valor))
    : registros;
  return ordenPorNombre
    ? [...propios].sort((a, b) =>
        texto(a.valores.titulo).localeCompare(texto(b.valores.titulo), "es")
      )
    : propios;
}

export function modulosActivos(esquema: Esquema, modulos: string[]): ModuloDef[] {
  const agregados = (esquema.opcionales ?? []).filter((modulo) => modulos.includes(modulo.id));
  return [...esquema.modulos, ...agregados];
}

function validarCampo(campo: CampoDef, valor: Valor | undefined): string | null {
  if (campo.tipo === "fijo") return null;
  const vacio = Array.isArray(valor)
    ? valor.every((item) => !item.trim())
    : !valor?.trim();

  if (vacio) {
    if (!campo.obligatorio) return null;
    if (campo.tipo === "imagen") return "Falta la foto.";
    if (campo.tipo === "video") return "Falta el video.";
    if (campo.tipo === "varias") return "Marcá al menos una.";
    return "Falta completar.";
  }

  if (campo.tipo === "texto") {
    const contenido = texto(valor);
    if (campo.formato === "youtube" && !idYoutube(contenido)) return "Ese link no es de YouTube.";
    if (campo.formato === "url" && !/^https?:\/\/\S+\.\S+/.test(contenido)) {
      return "El link tiene que empezar con https://";
    }
    if (campo.formato === "numero" && !/^\d+$/.test(contenido)) return "Solo números.";
  }
  return null;
}

/** Validar también en el servidor antes de guardar: esto es solo para avisar en pantalla. */
export function validar(
  esquema: Esquema,
  valores: Valores,
  modulos: string[]
): Record<string, string> {
  const errores: Record<string, string> = {};
  for (const modulo of modulosActivos(esquema, modulos)) {
    for (const campo of modulo.campos) {
      const error = validarCampo(campo, valores[campo.id]);
      if (error) errores[campo.id] = error;
    }
  }
  const desde = texto(valores.desde);
  const hasta = texto(valores.hasta);
  if (desde && hasta && hasta < desde) errores.hasta = "Tiene que ser después del inicio.";
  return errores;
}

/** Devuelve el id de un link de YouTube, o null si no lo es. */
export function idYoutube(link: string): string | null {
  const coincide = link
    .trim()
    .match(
      /^https?:\/\/(?:(?:www\.|m\.)?youtube\.com\/(?:watch\?(?:\S*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,})/
    );
  return coincide ? coincide[1] : null;
}
