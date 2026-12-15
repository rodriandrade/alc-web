
import type { NewsFeature as NewsFeatureContent } from "./types";

type NewsFeatureProps = {
  content: NewsFeatureContent;
};

export function NewsFeature({ content }: NewsFeatureProps) {
  return (
    <a href={content.href} className="home-news-feature">
      <div className="home-news-feature-media">
        <img
          src={content.image}
          alt={content.imageAlt}
          className="home-news-feature-image"
        />

        <div
          className="home-news-feature-overlay"
          aria-hidden="true"
        />

        <span className="tagc home-news-feature-tag">
          {content.dateLabel}
        </span>

        <h3 className="cap home-news-feature-title">
          {content.title}
        </h3>
      </div>

      <span className="bl bo home-news-feature-cta">
        <span>{content.readLabel}</span>

        <svg
          width="20"
          height="20"
          viewBox="0 0 32 32"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M10 6v2h12.59L6 24.59 7.41 26 24 9.41V22h2V6H10z" />
        </svg>
      </span>
    </a>
  );
}
