
import { SectionHeader } from "@/components/ui/SectionHeader";

import { EditorialCard } from "./EditorialCard";
import { FeaturePanel } from "./FeaturePanel";

type TouristNews = {
  date: string;
  category: string;
  title: string;
  description: string;
};

type TouristsSectionProps = {
  content: {
    title: string;
    description: string;
    feature: {
      title: string;
      description: string;
      items: {
        title: string;
        description: string;
      }[];
    };
    news: TouristNews[];
  };
};

export function TouristsSection({
  content,
}: TouristsSectionProps) {
  return (
    <section className="contenedor mb-16 xl:mb-24">
      <SectionHeader
        title={content.title}
        description={content.description}
        className="mb-6 xl:mb-8"
      />

      <FeaturePanel
        title={content.feature.title}
        description={content.feature.description}
        items={content.feature.items}
      />

      <div className="mt-8 grid grid-cols-1 gap-4 xl:mt-12 xl:grid-cols-4 xl:gap-6">
        {content.news.map((item) => (
          <div
            key={item.title}
            className="border-b border-linea pb-4 xl:border-0 xl:pb-0"
          >
            <EditorialCard
              date={item.date}
              category={item.category}
              title={item.title}
              description={item.description}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
