
"use client";

import { useMemo, useState } from "react";

import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Tabs } from "@/components/ui/Tabs";
import { RestaurantCard } from "./RestaurantCard";

type RestaurantCategory =
  | "restaurants"
  | "coffee"
  | "delicatessen"
  | "fastFood";

type ActiveCategory = "all" | RestaurantCategory;

type Restaurant = {
  category: string;
  eyebrow: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
};

type GastronomiaContentProps = {
  locale: string;
  content: {
    title: string;
    description: string;
    tabsLabel: string;
    categories: {
      all: string;
      restaurants: string;
      coffee: string;
      delicatessen: string;
      fastFood: string;
    };
    restaurants: Restaurant[];
  };
};

export function GastronomiaContent({
  locale,
  content,
}: GastronomiaContentProps) {
  const [activeCategory, setActiveCategory] =
    useState<ActiveCategory>("all");

  const categories = [
    { label: content.categories.all, value: "all" },
    {
      label: content.categories.restaurants,
      value: "restaurants",
    },
    { label: content.categories.coffee, value: "coffee" },
    {
      label: content.categories.delicatessen,
      value: "delicatessen",
    },
    {
      label: content.categories.fastFood,
      value: "fastFood",
    },
  ];

  const filteredRestaurants = useMemo(() => {
    if (activeCategory === "all") {
      return content.restaurants;
    }

    return content.restaurants.filter(
      (restaurant) => restaurant.category === activeCategory
    );
  }, [activeCategory, content.restaurants]);

  return (
    <>
      {/* Breadcrumb */}
      <div className="contenedor mt-8">
        <Breadcrumb
          items={[
            {
              label: locale === "es" ? "Inicio" : "Home",
              href: `/${locale}`,
            },
            {
              label: content.title,
            },
          ]}
        />
      </div>

      {/* Encabezado */}
      <section className="contenedor">
        <h1 className="t-h1">{content.title}</h1>

        <p className="t-bajada mt-2">
          {content.description}
        </p>
      </section>

      {/* Filtros */}
      <div className="contenedor mt-8">
        <Tabs
          options={categories}
          value={activeCategory}
          onChange={(value) =>
            setActiveCategory(value as ActiveCategory)
          }
          label={content.tabsLabel}
        />
      </div>

      {/* Locales */}
      <section
        className="contenedor mt-16 mb-16 xl:mb-24"
        aria-label={content.title}
      >
        <div className="grid grid-cols-1 gap-y-6 xl:grid-cols-3 xl:gap-x-6 xl:gap-y-12">
          {filteredRestaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant.name}
              eyebrow={restaurant.eyebrow}
              name={restaurant.name}
              description={restaurant.description}
              image={restaurant.image}
              imageAlt={restaurant.imageAlt}
            />
          ))}
        </div>
      </section>
    </>
  );
}
