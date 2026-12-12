
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import type { Dictionary, Locale } from "@/lib/i18n";
import MegaMenu from "./MegaMenu";

type NavDesktopProps = {
  locale: Locale;
  navigation: Dictionary["navigation"];
};

export function NavDesktop({
  locale,
  navigation,
}: NavDesktopProps) {
  const links = [
    {
      id: "marcas",
      label: navigation.brands,
      href: "marcas",
    },
    {
      id: "novedades",
      label: navigation.news,
      href: "novedades",
    },
    {
      id: "exclusive",
      label: navigation.exclusive,
      href: "alcorta-exclusive",
    },
    {
      id: "gastronomia",
      label: navigation.gastronomy,
      href: "gastronomia",
    },
    {
      id: "nosotros",
      label: navigation.about,
      href: "nosotros",
    },
  ];

  const [activeSection, setActiveSection] = useState<string | null>(
    null
  );

  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  const isMenuOpen = activeSection !== null;

  const clearCloseTimeout = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimeout();

    closeTimeoutRef.current = setTimeout(() => {
      setActiveSection(null);
      closeTimeoutRef.current = null;
    }, 250);
  };

  const handleClose = () => {
    clearCloseTimeout();
    setActiveSection(null);
  };

  const handleSectionChange = (sectionId: string) => {
    clearCloseTimeout();
    setActiveSection(sectionId);
  };

  useEffect(() => {
    return () => {
      clearCloseTimeout();
    };
  }, []);

  return (
    <>
      <nav
        className="header-nav"
        aria-label="Navegación principal"
        onMouseLeave={scheduleClose}
      >
        {links.map((link) => (
          <Link
            key={link.id}
            href={`/${locale}/${link.href}`}
            className={`header-nav-link ${
              activeSection === link.id ? "is-active" : ""
            }`}
            aria-expanded={
              isMenuOpen && activeSection === link.id
            }
            onMouseEnter={() => handleSectionChange(link.id)}
            onFocus={() => handleSectionChange(link.id)}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {isMenuOpen && (
        <MegaMenu
          locale={locale}
          activeSection={activeSection}
          navigationItems={links.map((link) => ({
            id: link.id,
            label: link.label,
            href: `/${locale}/${link.href}`,
          }))}
          homeHref={`/${locale}`}
          languageSwitcher={
            <nav
              aria-label={
                locale === "es"
                  ? "Seleccionar idioma"
                  : "Language selection"
              }
              className="header-idiomas"
            >
              <Link
                href="/es"
                hrefLang="es"
                aria-current={
                  locale === "es" ? "page" : undefined
                }
              >
                ES
              </Link>

              <span aria-hidden="true">/</span>

              <Link
                href="/en"
                hrefLang="en"
                aria-current={
                  locale === "en" ? "page" : undefined
                }
              >
                EN
              </Link>
            </nav>
          }
          onSectionChange={handleSectionChange}
          onClose={handleClose}
          onMouseEnter={clearCloseTimeout}
          onMouseLeave={scheduleClose}
        />
      )}
    </>
  );
}
