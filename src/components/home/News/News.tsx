
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { NewsFeature } from "./NewsFeature";
import { NewsList } from "./NewsList";
import { NewsTabs } from "./NewsTabs";
import type { NewsContent } from "./types";

type NewsProps = {
  content: NewsContent;
};

export function News({ content }: NewsProps) {
  return (
    <section className="home-news contenedor seccion">
      <SectionHeader
        title={content.title}
        description={content.description}
      />

      <NewsTabs
        categories={content.categories}
        label={content.tabsLabel}
      />

      <div className="home-news-layout">
        <NewsFeature content={content.feature} />

        <div className="home-news-secondary">
          <NewsList items={content.items} />

          <Button
            href={content.viewAllHref}
            variant="destacado"
            size="lg"
            showArrow
            fullWidthMobile
          >
            {content.viewAllLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
