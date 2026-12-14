
import { Button } from "@/components/ui/Button";

type PromotionInfoProps = {
  title: string;
  details: {
    validityLabel: string;
    validity: string;
    winnerLabel: string;
    winner: string;
    minimumLabel: string;
    minimum: string;
    participantsLabel: string;
    participants: string;
  };
  appButtonLabel: string;
  appHref: string;
  legalButtonLabel: string;
  legalHref: string;
};

export function PromotionInfo({
  title,
  details,
  appButtonLabel,
  appHref,
  legalButtonLabel,
  legalHref,
}: PromotionInfoProps) {
  const items = [
    {
      label: details.validityLabel,
      value: details.validity,
    },
    {
      label: details.winnerLabel,
      value: details.winner,
    },
    {
      label: details.minimumLabel,
      value: details.minimum,
    },
    {
      label: details.participantsLabel,
      value: details.participants,
    },
  ];

  return (
    <aside
      aria-label={title}
      className="flex flex-col bg-[#F2F1EF] p-8"
    >
      <h2 className="t-eyebrow mb-2 text-negro">
        {title}
      </h2>

      <dl className="flex flex-col">
        {items.map((item, index) => (
          <div
            key={item.label}
            className={`flex flex-col gap-2 border-b border-linea py-4 ${
              index === items.length - 1 ? "border-b-0" : ""
            }`}
          >
            <dt className="t-eyebrow text-negro">
              {item.label}
            </dt>

            <dd className="text-lg leading-7 text-negro">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 flex flex-col gap-4">
        <Button
          href={appHref}
          variant="principal"
          size="xl"
          showArrow
          fullWidthMobile
        >
          {appButtonLabel}
        </Button>

        <Button
          href={legalHref}
          variant="contorno"
          size="xl"
          showArrow={false}
          fullWidthMobile
        >
          {legalButtonLabel}
        </Button>
      </div>
    </aside>
  );
}
