
import Link from "next/link";

import { getDictionary, type Locale } from "@/lib/i18n";
import { NavDesktop } from "./NavDesktop";
import { NavMobile } from "./NavMobile";

type HeaderProps = {
  locale: Locale;
  overVideo?: boolean;
};

export function Header({
  locale,
  overVideo = false,
}: HeaderProps) {
  const dictionary = getDictionary(locale);

  return (
    <header
      className={`header ${overVideo ? "header-sobre-video" : ""}`.trim()}
    >
      <Link
        href={`/${locale}`}
        className="header-logo t-logo"
        aria-label="Alcorta Shopping - Inicio"
      >
        Alcorta Shopping
      </Link>

      <NavDesktop
        locale={locale}
        navigation={dictionary.navigation}
      />

      <div className="header-acciones">
        <nav
          aria-label={locale === "es" ? "Seleccionar idioma" : "Language selection"}
          className="header-idiomas"
        >
          <Link
            href="/es"
            hrefLang="es"
            aria-current={locale === "es" ? "page" : undefined}
          >
            ES
          </Link>

          <span aria-hidden="true">/</span>

          <Link
            href="/en"
            hrefLang="en"
            aria-current={locale === "en" ? "page" : undefined}
          >
            EN
          </Link>
        </nav>

        <NavMobile
          locale={locale}
          navigation={dictionary.navigation}
        />
      </div>
    </header>
  );
}
