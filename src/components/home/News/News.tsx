
import { SectionHeader } from "@/components/ui/SectionHeader";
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
        <NewsList items={content.items} />
      </div>

      <a
        href={content.viewAllHref}
        className="home-news-view-all"
      >
        {content.viewAllLabel}
      </a>
    </section>
  );
}
