
import { Button } from "@/components/ui/Button";

type EventInfoProps = {
  content: {
    title: string;
    dateLabel: string;
    dateValue: string;
    locationLabel: string;
    locationValue: string;
    entryLabel: string;
    entryValue: string;
    starsLabel: string;
    starsValue: string;
    buttonLabel: string;
  };
};

export function EventInfo({ content }: EventInfoProps) {
  const items = [
    {
      label: content.dateLabel,
      value: content.dateValue,
    },
    {
      label: content.locationLabel,
      value: content.locationValue,
      hideOnMobile: true,
    },
    {
      label: content.entryLabel,
      value: content.entryValue,
    },
    {
      label: content.starsLabel,
      value: content.starsValue,
    },
  ];

  return (
    <aside
      aria-label={content.title}
      className="flex h-fit flex-col bg-[#F2F1EF] px-4 py-6 lg:p-8"
    >
      <p className="t-eyebrow mb-2 text-tinta">
        {content.title}
      </p>

      <dl className="flex flex-col">
        {items.map((item, index) => (
          <div
            key={item.label}
            className={`flex flex-col gap-1 border-b border-linea py-3 ${
              index === items.length - 1 ? "border-b-0" : ""
            } ${item.hideOnMobile ? "hidden lg:flex" : ""}`}
          >
            <dt className="t-eyebrow">
              {item.label}
            </dt>

            <dd className="t-dato text-base leading-6 lg:text-lg lg:leading-7 whitespace-pre-line">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>

      <Button
        href="#"
        variant="principal"
        size="col"
        showArrow
        className="mt-6"
      >
        {content.buttonLabel}
      </Button>
    </aside>
  );
}
