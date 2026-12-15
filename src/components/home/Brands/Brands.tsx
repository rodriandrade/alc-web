
"use client";

import { useMemo, useState } from "react";

import { SectionHeader } from "@/components/ui/SectionHeader";

import { BrandsSidebar } from "./BrandsSidebar";
import { BrandsGrid } from "./BrandsGrid";

import type {
  Brand,
  BrandFilters,
  BrandsContent,
} from "./types";

type BrandsProps = {
  content: BrandsContent;
  brands: Brand[];
};

const initialFilters: BrandFilters = {
  search: "",
  level: "all",
  categories: [],
  audiences: [],
};

export function Brands({ content, brands }: BrandsProps) {
  const [filters, setFilters] = useState<BrandFilters>(initialFilters);

  const filteredBrands = useMemo(() => {
    const normalizedSearch = filters.search.trim().toLowerCase();

    return brands.filter((brand) => {
      const matchesSearch =
        !normalizedSearch ||
        brand.name.toLowerCase().includes(normalizedSearch);

      const matchesLevel =
        filters.level === "all" || brand.level === filters.level;

      const matchesCategory =
        filters.categories.length === 0 ||
        filters.categories.includes(brand.category);

      const matchesAudience =
        filters.audiences.length === 0 ||
        filters.audiences.some((audience) =>
          brand.audiences.includes(audience)
        );

      return (
        matchesSearch &&
        matchesLevel &&
        matchesCategory &&
        matchesAudience
      );
    });
  }, [brands, filters]);

  function handleSearchChange(search: string) {
    setFilters((current) => ({ ...current, search }));
  }

  function handleLevelChange(level: BrandFilters["level"]) {
    setFilters((current) => ({ ...current, level }));
  }

  function handleCategoryToggle(category: BrandFilters["categories"][number]) {
    setFilters((current) => ({
      ...current,
      categories: current.categories.includes(category)
        ? current.categories.filter((item) => item !== category)
        : [...current.categories, category],
    }));
  }

  function handleAudienceToggle(audience: BrandFilters["audiences"][number]) {
    setFilters((current) => ({
      ...current,
      audiences: current.audiences.includes(audience)
        ? current.audiences.filter((item) => item !== audience)
        : [...current.audiences, audience],
    }));
  }

  return (
    <section className="home-brands contenedor seccion">
      <SectionHeader
        title={content.title}
        description={content.description}
      />

      <div className="home-brands-layout">
        <BrandsSidebar
          content={content}
          filters={filters}
          onSearchChange={handleSearchChange}
          onLevelChange={handleLevelChange}
          onCategoryToggle={handleCategoryToggle}
          onAudienceToggle={handleAudienceToggle}
        />

        <BrandsGrid
          key={JSON.stringify([
            filters,
            filteredBrands.map((brand) => brand.id),
          ])}
          content={content}
          brands={filteredBrands}
        />
      </div>
    </section>
  );
}
