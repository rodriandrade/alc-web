
import Link from "next/link";

import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Tag } from "@/components/ui/Tag";

type PublicationHeaderProps = {
  homeLabel: string;
  homeHref: string;
  backLabel: string;
  backHref: string;
  category: string;
  title: string;
  description: string;
};

export function PublicationHeader({
  homeLabel,
  homeHref,
  backLabel,
  backHref,
  category,
  title,
  description,
}: PublicationHeaderProps) {
  return (
    <header className="contenedor flex flex-col pt-4 pb-8 xl:pt-8 xl:pb-12">
      <div className="hidden xl:block">
        <Breadcrumb
          items={[
            {
              label: homeLabel,
              href: homeHref,
            },
            {
              label: backLabel,
              href: backHref,
            },
            {
              label: category,
            },
          ]}
        />
      </div>

      <Link
        href={backHref}
        className="inline-flex items-center gap-2 text-sm leading-6 text-tinta-secundaria xl:hidden"
      >
        <span aria-hidden="true">←</span>
        {backLabel}
      </Link>

      <div className="mt-8 flex flex-col items-start">
        <Tag size="note">{category}</Tag>

        <h1 className="t-h1-nota mt-6 max-w-[1240px] xl:text-[48px] xl:leading-[56px]">
          {title}
        </h1>

        <p className="t-bajada-nota mt-4 max-w-[760px]">
          {description}
        </p>
      </div>
    </header>
  );
}
