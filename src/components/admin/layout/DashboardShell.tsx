"use client";

import { useCallback, useEffect, useState } from "react";

import { Sidebar } from "./Sidebar";

type SectionId =
  | "home"
  | "nov"
  | "marcas"
  | "gastro"
  | "exc"
  | "nos";

type AdminSectionId = "inicio" | "stats" | "users";

type ActiveSection = SectionId | AdminSectionId;

type DashboardShellProps = {
  children: React.ReactNode;
};

function getNavigationFromHash() {
  const [section, subsection] = window.location.hash
    .replace("#", "")
    .split("-");

  const validSections: ActiveSection[] = [
    "inicio",
    "home",
    "nov",
    "marcas",
    "gastro",
    "exc",
    "nos",
    "stats",
    "users",
  ];

  if (validSections.includes(section as ActiveSection)) {
    return {
      section: section as ActiveSection,
      subsection: subsection || undefined,
    };
  }

  return {
    section: "inicio" as ActiveSection,
    subsection: undefined,
  };
}

export function DashboardShell({
  children,
}: DashboardShellProps) {
  const [activeSection, setActiveSection] =
    useState<ActiveSection>("inicio");

  const [activeSubsection, setActiveSubsection] =
    useState<string>();

  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function syncNavigation() {
      const navigation = getNavigationFromHash();

      setActiveSection(navigation.section);
      setActiveSubsection(navigation.subsection);
    }

    syncNavigation();

    window.addEventListener("hashchange", syncNavigation);

    return () => {
      window.removeEventListener("hashchange", syncNavigation);
    };
  }, []);

  const handleNavigate = useCallback(
    (section: ActiveSection, subsection?: string) => {
      const hash = subsection
        ? `#${section}-${subsection}`
        : `#${section}`;

      if (window.location.hash !== hash) {
        window.location.hash = hash;
      }

      setActiveSection(section);
      setActiveSubsection(subsection);
    },
    []
  );

  const handleCreateNews = useCallback(() => {
    // Acá conectaremos el flujo de creación de noticias.
  }, []);

  return (
    <div className="flex min-h-screen bg-[#F7F8FA] text-[#16191D]">
      <Sidebar
        activeSection={activeSection}
        activeSubsection={activeSubsection}
        mobileOpen={mobileOpen}
        onNavigate={handleNavigate}
        onCreateNews={handleCreateNews}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <main className="min-w-0 flex-1">
        {children}
      </main>
    </div>
  );
}