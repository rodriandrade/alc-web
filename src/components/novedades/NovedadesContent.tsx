
"use client";

import { Fragment, useState, type ReactNode } from "react";

import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Tabs } from "@/components/ui/Tabs";

type NovedadesCategory =
  | "all"
  | "promos"
  | "wishBox"
  | "events"
  | "tourists"
  | "kids"
  | "press";

type NovedadesContentProps = {
  breadcrumb: {
    home: string;
    news: string;
    homeHref: string;
  };
  content: {
    title: string;
    description: string;
    tabsLabel: string;
    categories: Record<NovedadesCategory, string>;
  };
  sections: {
    promos: ReactNode;
    wishBox: ReactNode;
    events: ReactNode;
    tourists: ReactNode;
    kids: ReactNode;
    press: ReactNode;
  };
};

const sectionOrder = [
  "promos",
  "wishBox",
  "events",
  "tourists",
  "kids",
  "press",
] as const;

export function NovedadesContent({
  breadcrumb,
  content,
  sections,
}: NovedadesContentProps) {
  const [activeCategory, setActiveCategory] =
    useState<NovedadesCategory>("all");

  const tabs = Object.entries(content.categories).map(
    ([value, label]) => ({
      value,
      label,
    })
  );

  return (
    <div>
      <section className="contenedor flex flex-col gap-4 py-8 xl:py-12">
        <Breadcrumb
          items={[
            {
              label: breadcrumb.home,
              href: breadcrumb.homeHref,
            },
            {
              label: breadcrumb.news,
            },
          ]}
        />

        <div className="flex flex-col gap-2">
          <h1 className="t-h1">{content.title}</h1>

          <p className="t-bajada">{content.description}</p>
        </div>
      </section>

      <div className="contenedor">
        <Tabs
          options={tabs}
          value={activeCategory}
          onChange={(value) =>
            setActiveCategory(value as NovedadesCategory)
          }
          label={content.tabsLabel}
        />
      </div>

      <div>
        {activeCategory === "all"
          ? sectionOrder.map((key) => (
              <Fragment key={key}>{sections[key]}</Fragment>
            ))
          : sections[activeCategory]}
      </div>
    </div>
  );
}
