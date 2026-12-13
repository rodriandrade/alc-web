
import { SectionHeader } from "@/components/ui/SectionHeader";

import { EditorialCard } from "./EditorialCard";

type Event = {
  date: string;
  category: string;
  title: string;
  description: string;
};

type EventsSectionProps = {
  content: {
    title: string;
    description: string;
    events: Event[];
  };
};

export function EventsSection({ content }: EventsSectionProps) {
  return (
    <section className="contenedor mb-16 xl:mb-24">
      <SectionHeader
        title={content.title}
        description={content.description}
        className="mb-6 xl:mb-8"
      />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-4 xl:gap-6">
        {content.events.map((event) => (
          <div
            key={event.title}
            className="border-b border-linea pb-4 xl:border-0 xl:pb-0"
          >
            <EditorialCard
              date={event.date}
              category={event.category}
              title={event.title}
              description={event.description}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
