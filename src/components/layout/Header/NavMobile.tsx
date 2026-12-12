
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import type { Dictionary, Locale } from "@/lib/i18n";

type MenuLink = {
  label: string;
  href: string;
};

type MenuSection = {
  id: string;
  label: string;
  href: string;
  links: MenuLink[];
};

type NavMobileProps = {
  locale: Locale;
  navigation: Dictionary["navigation"];
};

export function NavMobile({
  locale,
  navigation,
}: NavMobileProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const sections: MenuSection[] = [
    {
      id: "marcas",
      label: navigation.brands,
      href: "marcas",
      links: [],
    },
    {
      id: "novedades",
      label: navigation.news,
      href: "novedades",
      links: [],
    },
    {
      id: "exclusive",
      label: navigation.exclusive,
      href: "alcorta-exclusive",
      links: [],
    },
    {
      id: "gastronomia",
      label: navigation.gastronomy,
      href: "gastronomia",
      links: [],
    },
    {
      id: "nosotros",
      label: navigation.about,
      href: "nosotros",
      links: [],
    },
  ];

  const closeMenu = () => {
    setIsOpen(false);
    setActiveSection(null);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const toggleSection = (sectionId: string) => {
    setActiveSection((current) =>
      current === sectionId ? null : sectionId
    );
  };

  return (
    <>
      <button
        type="button"
        className="header-menu-toggle"
        aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={isOpen}
        aria-controls="menu-mobile"
        onClick={() => setIsOpen((current) => !current)}
      >
        {isOpen ? (
          <span className="header-menu-close" aria-hidden="true">
            ×
          </span>
        ) : (
          <span className="header-menu-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        )}
      </button>

      <div
        id="menu-mobile"
        className="menu-mobile"
        role="dialog"
        aria-modal="true"
        aria-label="Menú principal"
        hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="menu-mobile-top">
          <Link
            href={`/${locale}`}
            className="t-logo"
            onClick={closeMenu}
          >
            Alcorta Shopping
          </Link>

          <button
            type="button"
            className="menu-mobile-close"
            aria-label="Cerrar menú"
            onClick={closeMenu}
          >
            ×
          </button>
        </div>

        <nav
          className="menu-mobile-nav"
          aria-label="Secciones principales"
        >
          {sections.map((section) => {
            const isActive = activeSection === section.id;
            const linksId = `menu-mobile-links-${section.id}`;

            return (
              <div
                key={section.id}
                className="menu-mobile-seccion"
              >
                <button
                  type="button"
                  className="menu-mobile-titulo"
                  aria-expanded={isActive}
                  aria-controls={linksId}
                  onClick={() => toggleSection(section.id)}
                >
                  <span>{section.label}</span>

                  <span
                    className="menu-mobile-icono"
                    aria-hidden="true"
                  >
                    {isActive ? "−" : "+"}
                  </span>
                </button>

                <div
                  id={linksId}
                  className="menu-mobile-links"
                  hidden={!isActive}
                >
                  {section.links.map((link) => (
                    <Link
                      key={link.href}
                      href={`/${locale}/${link.href}`}
                      onClick={closeMenu}
                    >
                      {link.label}
                    </Link>
                  ))}

                  <Link
                    href={`/${locale}/${section.href}`}
                    onClick={closeMenu}
                  >
                    Ver {section.label.toLowerCase()}
                  </Link>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="menu-mobile-pie">
          <span>@alcortashopping</span>

          <div className="menu-mobile-languages">
            <Link href="/es" hrefLang="es" onClick={closeMenu}>
              ES
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/en" hrefLang="en" onClick={closeMenu}>
              EN
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
