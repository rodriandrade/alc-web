
"use client";

import { useEffect } from "react";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  Close,
  ArrowUpRight,
} from "@carbon/icons-react";

import type { Locale } from "@/lib/i18n";
import { megaMenuData } from "./megaMenuData";

type NavigationItem = {
  id: string;
  label: string;
  href: string;
};

type MegaMenuProps = {
  locale: Locale;
  activeSection: string;
  navigationItems: NavigationItem[];
  homeHref: string;
  languageSwitcher: ReactNode;
  onSectionChange: (sectionId: string) => void;
  onClose: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
};

function getLocalizedHref(href: string, locale: Locale) {
  if (href.startsWith("http")) return href;

  return `/${locale}${href.startsWith("/") ? href : `/${href}`}`;
}

export default function MegaMenu({
  locale,
  activeSection,
  navigationItems,
  homeHref,
  languageSwitcher,
  onSectionChange,
  onClose,
  onMouseEnter,
  onMouseLeave,
}: MegaMenuProps) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const section = megaMenuData.find(
    (item) => item.id === activeSection
  );

  if (!section) return null;

  return (
    <div className="sabana" onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
      <header className="header">
        <Link
          href={homeHref}
          className="header-logo t-logo"
          aria-label="Alcorta Shopping - Inicio"
          onClick={onClose}
        >
          Alcorta Shopping
        </Link>

        <nav
          className="header-nav"
          aria-label="Navegación principal"
        >
          {navigationItems.map((item) => {
            const isActive = item.id === activeSection;

            return (
              <Link
                key={item.id}
                href={item.href}
                className={`header-nav-link ${
                  isActive ? "is-active" : ""
                }`}
                aria-current={isActive ? "page" : undefined}
                aria-expanded={isActive}
                onMouseEnter={() => onSectionChange(item.id)}
                onFocus={() => onSectionChange(item.id)}
                onClick={onClose}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="sabana-header-acciones">
          {languageSwitcher}

          <button
            type="button"
            className="sabana-cerrar"
            onClick={onClose}
            aria-label="Cerrar menú"
          >
            <Close size={20} />
          </button>
        </div>
      </header>

      <div className="sabana-cuerpo">
        {section.columns.map((column, index) => (
          <div
            key={`${section.id}-column-${index}`}
            className="sabana-columna"
            style={{
              gridColumn: `span ${[4, 3, 2][index] ?? 3}`,
            }}
          >
            <h2 className="sabana-titulo-columna">
              {column.title}
            </h2>

            <ul
              className={`sabana-lista ${
                index > 0 ? "sabana-lista-sm" : ""
              }`}
            >
              {column.links.map((link) => (
                <li key={`${link.href}-${link.label}`}>
                  <Link href={getLocalizedHref(link.href, locale)} onClick={onClose}>
                    {link.label}
                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>

            {column.action && (
              <Link
                href={getLocalizedHref(column.action.href, locale)}
                className="btn btn-lg btn-principal sabana-ver-todo"
                onClick={onClose}
              >
                {column.action.label}
                <ArrowUpRight
                  size={20}
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>
        ))}

        {section.featured && (
          <Link
            href={getLocalizedHref(section.featured.href, locale)}
            className="sabana-destacada"
            style={{ gridColumn: "span 3" }}
            onClick={onClose}
          >
            <div className="media">
                {section.featured.tag && (
                    <span className="tag">
                    {section.featured.tag}
                    </span>
                )}

                {section.featured.image && (
                    <img
                    src={section.featured.image}
                    alt=""
                    />
                )}
                </div>

            <h2>{section.featured.title}</h2>

            <p>{section.featured.description}</p>
          </Link>
        )}
      </div>
    </div>
  );
}
