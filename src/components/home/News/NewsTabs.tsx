import type { NewsCategory } from "./types";

type NewsTabsProps = {
  categories: NewsCategory[];
  label: string;
};

export function NewsTabs({ categories, label }: NewsTabsProps) {
  return (
    <nav
      className="barra-filtro home-news-tabs"
      aria-label={label}
    >
      {categories.map((category) => (
        <a
          key={category.href}
          href={category.href}
          className="chip home-news-tab"
        >
          {category.label}
        </a>
      ))}
    </nav>
  );
}