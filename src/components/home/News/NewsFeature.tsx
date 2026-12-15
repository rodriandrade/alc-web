
import { Button } from "@/components/ui/Button";
import type { NewsFeature as NewsFeatureContent } from "./types";

type NewsFeatureProps = {
  content: NewsFeatureContent;
};

export function NewsFeature({ content }: NewsFeatureProps) {
  return (
    <div className="home-news-feature">
      <a
        href={content.href}
        className="home-news-feature-media"
      >
        <img
          src={content.image}
          alt={content.imageAlt}
          className="home-news-feature-image"
        />

        <div
          className="home-news-feature-overlay"
          aria-hidden="true"
        />

        <span className="tag home-news-feature-tag">
          {content.dateLabel}
        </span>

        <h3 className="home-news-feature-title">
          {content.title}
        </h3>
      </a>

      <Button
        href={content.href}
        variant="contorno"
        size="lg"
        showArrow
        className="home-news-feature-cta"
      >
        {content.readLabel}
      </Button>
    </div>
  );
}
