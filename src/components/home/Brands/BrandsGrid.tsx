
"use client";

import { useEffect, useState } from "react";

import type { Brand, BrandsContent } from "./types";

type BrandsGridProps = {
  content: BrandsContent;
  brands: Brand[];
};

export function BrandsGrid({ content, brands }: BrandsGridProps) {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    setExpanded(false);
  }, [brands]);

  const showMore = brands.length > 8;
  const loadMoreClass =
    brands.length > 8 && brands.length <= 12
      ? "home-brands-load-more home-brands-load-more--mobile"
      : "home-brands-load-more";

  return (
    <div className="home-brands-grid-content">
      <p className="home-brands-results" aria-live="polite">
        {brands.length} {content.resultsLabel}
      </p>

      {brands.length > 0 ? (
        <>
          <div
            className={`home-brands-grid ${
              expanded ? "home-brands-grid--expanded" : ""
            }`}
          >
            {brands.map((brand) => {
              const categoryLabel =
                content.categories.find(
                  (category) => category.value === brand.category
                )?.label ?? brand.category;

              return (
                <article className="home-brand-card" key={brand.id}>
                  <div className="home-brand-card-logo">
                    {brand.logo ? (
                      <img src={brand.logo} alt={brand.name} />
                    ) : (
                      <span className="home-brand-card-logo-text">
                        {brand.name}
                      </span>
                    )}
                  </div>

                  <span className="home-brand-card-name">{brand.name}</span>

                  <div className="home-brand-card-meta">
                    <span className="home-brand-card-level">
                      Nivel {brand.level}
                    </span>

                    <span className="home-brand-card-divider" />

                    <span className="home-brand-card-category">
                      {categoryLabel}
                    </span>

                    {brand.gondola && (
                      <span className="home-brand-card-gondola">
                        Góndola
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {showMore && (
            <button
              type="button"
              className={`${loadMoreClass} bl bo`}
              onClick={() => setExpanded(true)}
              hidden={expanded}
            >
              <span>
                {content.loadMoreLabel} ({brands.length})
              </span>
            </button>
          )}
        </>
      ) : (
        <p className="home-brands-empty">{content.emptyMessage}</p>
      )}
    </div>
  );
}
