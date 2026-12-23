
"use client";

import { useEffect, useState } from "react";
import type { ComponentType } from "react";

import {
  Home,
  Tag,
  Restaurant,
  Star,
  Information,
  ChartBar,
  UserMultiple,
  Add,
  ChevronRight,
} from "@carbon/icons-react";

type SectionId =
  | "home"
  | "nov"
  | "marcas"
  | "gastro"
  | "exc"
  | "nos";

type AdminSectionId = "inicio" | "stats" | "users";

type ActiveSection = SectionId | AdminSectionId;

type SidebarSection = {
  id: SectionId;
  label: string;
  icon: ComponentType<{ size?: number; className?: string }>;
  items: {
    id: string;
    label: string;
  }[];
};

type SidebarProps = {
  activeSection: ActiveSection;
  activeSubsection?: string;
  mobileOpen?: boolean;
  onNavigate: (
    section: ActiveSection,
    subsection?: string
  ) => void;
  onCreateNews: () => void;
  onCloseMobile?: () => void;
};

const sections: SidebarSection[] = [
  {
    id: "home",
    label: "Home",
    icon: Home,
    items: [
      { id: "hero", label: "Hero" },
      { id: "dest", label: "Novedades destacadas" },
      { id: "muy", label: "#MuyAlcorta" },
    ],
  },
  {
    id: "nov",
    label: "Novedades",
    icon: Home,
    items: [
      { id: "promos", label: "Promos" },
      { id: "eventos", label: "Eventos" },
      { id: "turistas", label: "Turistas" },
      { id: "kids", label: "Kids" },
      { id: "prensa", label: "Prensa" },
    ],
  },
  {
    id: "marcas",
    label: "Marcas",
    icon: Tag,
    items: [
      { id: "locales", label: "Locales" },
      { id: "gondolas", label: "Góndolas" },
      { id: "rubros", label: "Rubros" },
    ],
  },
  {
    id: "gastro",
    label: "Gastronomía",
    icon: Restaurant,
    items: [
      { id: "hora", label: "Horario" },
      { id: "rest", label: "Restaurantes" },
      { id: "dulce", label: "Café y dulces" },
      { id: "deli", label: "Delicatessen" },
      { id: "rapida", label: "Comida rápida" },
    ],
  },
  {
    id: "exc",
    label: "Alcorta Exclusive",
    icon: Star,
    items: [
      { id: "wish", label: "Wish Box" },
      { id: "cat", label: "Catálogo de beneficios" },
      { id: "niv", label: "Niveles" },
    ],
  },
  {
    id: "nos",
    label: "Sobre nosotros",
    icon: Information,
    items: [
      { id: "txt", label: "Textos" },
      { id: "pil", label: "Tres pilares" },
      { id: "cie", label: "Cierre" },
    ],
  },
];

export function Sidebar({
  activeSection,
  activeSubsection,
  mobileOpen = false,
  onNavigate,
  onCreateNews,
  onCloseMobile,
}: SidebarProps) {
  const activeParent = sections.find(
    (section) => section.id === activeSection
  );

  const [expandedSection, setExpandedSection] =
    useState<SectionId | null>(null);

  useEffect(() => {
    if (activeParent) {
      setExpandedSection(activeParent.id);
    }
  }, [activeParent?.id]);

  useEffect(() => {
    if (!mobileOpen) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onCloseMobile?.();
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [mobileOpen, onCloseMobile]);

  function navigate(
    section: ActiveSection,
    subsection?: string
  ) {
    onNavigate(section, subsection);
    onCloseMobile?.();
  }

  function toggleSection(section: SectionId) {
    setExpandedSection((current) =>
      current === section ? null : section
    );
  }

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/50 min-[861px]:hidden"
          aria-label="Cerrar menú"
          onClick={onCloseMobile}
        />
      )}

      <aside
        id="admin-sidebar"
        aria-label="Navegación del administrador"
        className={[
          "fixed inset-y-0 left-0 z-50 flex h-dvh",
          "w-[min(300px,88vw)] flex-col",
          "overflow-y-auto border-r border-[#DFE2E6]",
          "bg-white px-3 py-5 transition-transform duration-200",
          "min-[861px]:sticky min-[861px]:top-0",
          "min-[861px]:h-screen min-[861px]:w-[272px]",
          "min-[861px]:translate-x-0",
          mobileOpen
            ? "translate-x-0 shadow-2xl"
            : "-translate-x-full",
        ].join(" ")}
      >
        {/* Marca */}
        <div className="flex shrink-0 items-baseline gap-2 px-3 pb-6 text-lg font-semibold">
          Panel Alcorta
        </div>

        {/* Nueva noticia */}
        <button
          type="button"
          onClick={() => {
            onCreateNews();
            onCloseMobile?.();
          }}
          className={[
            "flex min-h-12 w-full shrink-0 items-center",
            "justify-center gap-2 rounded-lg",
            "bg-[#16191D] px-4 text-sm font-semibold text-white",
            "transition-colors hover:bg-[#333A42]",
            "focus-visible:outline-2 focus-visible:outline-offset-2",
            "focus-visible:outline-[#1A56DB]",
          ].join(" ")}
        >
          <Add size={20} className="shrink-0" />
          <span className="text-white">Nueva noticia</span>
        </button>

        <div className="h-2 shrink-0" />

        {/* Inicio */}
        <button
          type="button"
          onClick={() => navigate("inicio")}
          aria-current={
            activeSection === "inicio" ? "page" : undefined
          }
          className={[
            "flex min-h-10 w-full shrink-0 items-center",
            "gap-2.5 rounded-lg px-3",
            "text-left text-[15px] font-medium transition-colors",
            activeSection === "inicio"
              ? "bg-[#EAF0FD] text-[#1A56DB]"
              : "text-[#16191D] hover:bg-[#F2F3F5]",
          ].join(" ")}
        >
          <Home size={20} />
          Inicio
        </button>

        {/* Secciones de la web */}
        <div className="shrink-0 px-3 pb-1 pt-[18px] text-[13px] text-[#5C646D]">
          Secciones de la web
        </div>

        {sections.map((section) => {
          const isExpanded = expandedSection === section.id;
          const isActive = activeSection === section.id;
          const SectionIcon = section.icon;

          return (
            <div key={section.id} className="shrink-0">
              <button
                type="button"
                onClick={() => toggleSection(section.id)}
                aria-expanded={isExpanded}
                aria-controls={`sidebar-${section.id}`}
                className={[
                  "flex min-h-10 w-full items-center",
                  "gap-2.5 rounded-lg px-3",
                  "text-left text-[15px] font-medium transition-colors",
                  isActive && !activeSubsection
                    ? "bg-[#EAF0FD] text-[#1A56DB]"
                    : "text-[#16191D] hover:bg-[#F2F3F5]",
                ].join(" ")}
              >
                <SectionIcon
                  size={20}
                  className="shrink-0 text-[#5C646D]"
                />

                <span className="min-w-0 flex-1">
                  {section.label}
                </span>

                <ChevronRight
                  size={16}
                  className={[
                    "shrink-0 text-[#5C646D]",
                    "transition-transform duration-150",
                    isExpanded ? "rotate-90" : "",
                  ].join(" ")}
                />
              </button>

              {isExpanded && (
                <div
                  id={`sidebar-${section.id}`}
                  className={[
                    "mb-2 mt-0.5 ml-[21px] grid gap-px",
                    "border-l border-[#DFE2E6] pl-2.5",
                  ].join(" ")}
                >
                  {section.items.map((item) => {
                    const isSubActive =
                      isActive && activeSubsection === item.id;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() =>
                          navigate(section.id, item.id)
                        }
                        aria-current={
                          isSubActive ? "page" : undefined
                        }
                        className={[
                          "flex min-h-9 w-full items-center",
                          "rounded-lg px-2.5 text-left text-sm",
                          "transition-colors",
                          isSubActive
                            ? "bg-[#EAF0FD] font-semibold text-[#1A56DB]"
                            : "font-normal text-[#16191D] hover:bg-[#F2F3F5]",
                        ].join(" ")}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {/* Administración */}
        <div className="shrink-0 px-3 pb-1 pt-[18px] text-[13px] text-[#5C646D]">
          Administración
        </div>

        <button
          type="button"
          onClick={() => navigate("stats")}
          aria-current={
            activeSection === "stats" ? "page" : undefined
          }
          className={[
            "flex min-h-10 w-full shrink-0 items-center",
            "gap-2.5 rounded-lg px-3",
            "text-left text-[15px] font-medium transition-colors",
            activeSection === "stats"
              ? "bg-[#EAF0FD] text-[#1A56DB]"
              : "text-[#16191D] hover:bg-[#F2F3F5]",
          ].join(" ")}
        >
          <ChartBar size={20} />
          Estadísticas
        </button>

        <button
          type="button"
          onClick={() => navigate("users")}
          aria-current={
            activeSection === "users" ? "page" : undefined
          }
          className={[
            "flex min-h-10 w-full shrink-0 items-center",
            "gap-2.5 rounded-lg px-3",
            "text-left text-[15px] font-medium transition-colors",
            activeSection === "users"
              ? "bg-[#EAF0FD] text-[#1A56DB]"
              : "text-[#16191D] hover:bg-[#F2F3F5]",
          ].join(" ")}
        >
          <UserMultiple size={20} />
          Usuarias
        </button>

        {/* Nota del prototipo */}
        <p className="mt-auto shrink-0 px-3 pt-5 text-[13px] leading-5 text-[#6B6B6B]">
          Prototipo. Lo que cambies se pierde al recargar.
        </p>
      </aside>
    </>
  );
}
