
import Link from "next/link";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbProps = {
  items: BreadcrumbItem[];
  className?: string;
};

export function Breadcrumb({
  items,
  className = "",
}: BreadcrumbProps) {
  if (items.length === 0) return null;

  return (
    <nav
      aria-label="Ruta"
      className={`ruta ${className}`.trim()}
    >
      {items.map((item, index) => {
        const isCurrentPage = index === items.length - 1;

        return (
          <span key={`${item.label}-${index}`} className="inline-flex items-center gap-2">
            {index > 0 && (
              <span aria-hidden="true">/</span>
            )}

            {isCurrentPage ? (
              <span aria-current="page">
                {item.label}
              </span>
            ) : item.href ? (
              <Link href={item.href}>
                {item.label}
              </Link>
            ) : (
              <span>{item.label}</span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
