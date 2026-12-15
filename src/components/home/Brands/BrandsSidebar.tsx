
import { Input } from "@/components/ui/Input";
import type {
  BrandAudience,
  BrandCategory,
  BrandFilters,
  BrandsContent,
} from "./types";

type BrandsSidebarProps = {
  content: BrandsContent;
  filters: BrandFilters;
  onSearchChange: (search: string) => void;
  onLevelChange: (level: BrandFilters["level"]) => void;
  onCategoryToggle: (category: BrandCategory) => void;
  onAudienceToggle: (audience: BrandAudience) => void;
};

export function BrandsSidebar({
  content,
  filters,
  onSearchChange,
  onLevelChange,
  onCategoryToggle,
  onAudienceToggle,
}: BrandsSidebarProps) {
  return (
    <aside className="home-brands-sidebar">
      <div className="home-brands-search">
        <Input
          id="brands-search"
          label={content.searchLabel}
          placeholder={content.searchPlaceholder}
          value={filters.search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <div
        className="home-brands-filter"
        role="group"
        aria-labelledby="brands-level-label"
      >
        <span
          id="brands-level-label"
          className="home-brands-filter-title"
        >
          {content.levelLabel}
        </span>

        <div className="home-brands-filter-options">
          <button
            type="button"
            className="chip"
            aria-pressed={filters.level === "all"}
            onClick={() => onLevelChange("all")}
          >
            {content.allLevelsLabel}
          </button>

          {content.levels.map((level) => (
            <button
              key={level.value}
              type="button"
              className="chip"
              aria-pressed={filters.level === level.value}
              onClick={() => onLevelChange(level.value)}
            >
              {level.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className="home-brands-filter"
        role="group"
        aria-labelledby="brands-category-label"
      >
        <span
          id="brands-category-label"
          className="home-brands-filter-title"
        >
          {content.categoryLabel}
        </span>

        <div className="home-brands-filter-options">
          {content.categories.map((category) => (
            <button
              key={category.value}
              type="button"
              className="chip"
              aria-pressed={filters.categories.includes(category.value)}
              onClick={() => onCategoryToggle(category.value)}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className="home-brands-filter"
        role="group"
        aria-labelledby="brands-audience-label"
      >
        <span
          id="brands-audience-label"
          className="home-brands-filter-title"
        >
          {content.audienceLabel}
        </span>

        <div className="home-brands-filter-options">
          {content.audiences.map((audience) => (
            <button
              key={audience.value}
              type="button"
              className="chip"
              aria-pressed={filters.audiences.includes(audience.value)}
              onClick={() => onAudienceToggle(audience.value)}
            >
              {audience.label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
