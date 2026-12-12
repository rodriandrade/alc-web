
import Image from "next/image";
import Link from "next/link";

import { getDictionary, type Locale } from "@/lib/i18n";

type FooterProps = {
  locale: Locale;
};

export function Footer({ locale }: FooterProps) {
  const dictionary = getDictionary(locale);
  const navigation = dictionary.navigation;
  const footer = dictionary.footer;

  const links = [
    { label: navigation.brands, href: `/${locale}/marcas` },
    { label: navigation.news, href: `/${locale}/novedades` },
    {
      label: navigation.exclusive,
      href: `/${locale}/alcorta-exclusive`,
    },
    {
      label: navigation.gastronomy,
      href: `/${locale}/gastronomia`,
    },
    { label: navigation.about, href: `/${locale}/nosotros` },
  ];

  return (
    <footer className="footer">
      <div className="footer-principal">
        <Link href={`/${locale}`} className="footer-logo t-logo">
          Alcorta Shopping
        </Link>

        <nav
          aria-label={
            locale === "es" ? "Navegación del pie de página" : "Footer navigation"
          }
          className="footer-nav"
        >
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}

          <Link className="footer-contacto" href={`/${locale}#escribinos`}>
            {footer.contact}
          </Link>

          <div className="footer-idiomas-mobile">
            <Link href="/es" hrefLang="es" aria-current={locale === "es" ? "page" : undefined}>
              ES
            </Link>
            <span aria-hidden="true"> / </span>
            <Link href="/en" hrefLang="en" aria-current={locale === "en" ? "page" : undefined}>
              EN
            </Link>
          </div>
        </nav>

        <Image
          src="/sellos/sello-verde.png"
          alt="Sello Verde de Gestión Ambiental Sostenible, Buenos Aires Ambiente"
          width={88}
          height={88}
          className="footer-sello"
        />
      </div>

      <div className="footer-inferior">
        <div className="footer-datos">
          <span>{footer.address}</span>
          <span>{footer.phone}</span>
          <span className="footer-horario">{footer.hours}</span>
          <span className="footer-instagram">@alcortashopping</span>
        </div>

        <div className="footer-legales">
          <span>{footer.copyright}</span>
          <Link href={`/${locale}/legales`}>{footer.legal}</Link>

          <div className="footer-idiomas-desktop">
            <Link href="/es" hrefLang="es" aria-current={locale === "es" ? "page" : undefined}>
              ES
            </Link>
            <span aria-hidden="true"> / </span>
            <Link href="/en" hrefLang="en" aria-current={locale === "en" ? "page" : undefined}>
              EN
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
