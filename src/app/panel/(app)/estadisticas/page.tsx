import { StatsScreen } from "@/components/panel/pantallas/StatsScreen";
import type { Estadisticas } from "@/components/panel/pantallas/StatsScreen";

// Números inventados para ver el diseño. Se reemplazan por la API de Google Analytics.
const ejemplo: Estadisticas = {
  totales: [
    { nombre: "Visitas", valor: "12.400" },
    { nombre: "Personas", valor: "8.900" },
    { nombre: "Suscripciones", valor: "210" },
    { nombre: "Clics en WhatsApp", valor: "340" },
  ],
  masVisto: [
    { nombre: "Alcorta Destination", valor: "2.100", porcentaje: 100 },
    { nombre: "Santander", valor: "1.680", porcentaje: 80 },
    { nombre: "Alcorta Sessions con María Cher", valor: "1.260", porcentaje: 60 },
    { nombre: "Wish Box", valor: "840", porcentaje: 40 },
  ],
  origen: [
    { nombre: "Google", valor: "52%", porcentaje: 52 },
    { nombre: "Instagram", valor: "31%", porcentaje: 31 },
    { nombre: "Directo", valor: "12%", porcentaje: 12 },
    { nombre: "Otros", valor: "5%", porcentaje: 5 },
  ],
};

export default function EstadisticasPage() {
  return <StatsScreen estadisticas={ejemplo} deEjemplo />;
}
