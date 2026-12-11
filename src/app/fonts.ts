// Poppins desde next/font: se sirve desde el mismo dominio (sin pedir a Google
// en cada visita) y evita el salto de texto al cargar.
import { Poppins } from 'next/font/google';

export const poppins = Poppins({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
  variable: '--font-poppins',
});

// En src/app/[lang]/layout.tsx:
//   <html lang={lang} className={poppins.variable}>
// `lang` tiene que ser "es" o "en": lo usa el navegador para cortar palabras
// y los lectores de pantalla para pronunciar bien.
