export type BrandLevel = "0" | "1" | "2" | "3";

export type BrandCategory =
  | "fashion"
  | "gastronomy"
  | "personal-care"
  | "entertainment"
  | "home"
  | "services"
  | "gondolas";

export type BrandAudience = "women" | "men" | "kids" | "unisex";

export type Brand = {
  id: string;
  name: string;
  logo: string;
  level: BrandLevel;
  category: BrandCategory;
  audiences: BrandAudience[];
  gondola?: boolean;
};

export type BrandFilters = {
  search: string;
  level: BrandLevel | "all";
  categories: BrandCategory[];
  audiences: BrandAudience[];
};

export type BrandFilterOption<T extends string> = {
  label: string;
  value: T;
};

export type BrandsContent = {
  title: string;
  description: string;
  searchLabel: string;
  searchPlaceholder: string;
  levelLabel: string;
  categoryLabel: string;
  audienceLabel: string;
  allLevelsLabel: string;
  resultsLabel: string;
  loadMoreLabel: string;
  emptyMessage: string;
  levels: BrandFilterOption<BrandLevel>[];
  categories: BrandFilterOption<BrandCategory>[];
  audiences: BrandFilterOption<BrandAudience>[];
};