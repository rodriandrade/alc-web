
import { SectionHeader } from "@/components/ui/SectionHeader";

type ContactItem = {
  label: string;
  mobileLabel: string;
  value: string;
  mobileValue: string;
  href?: string;
};

type ContactoContent = {
  title: string;
  description: string;
  items: ContactItem[];
};

type ContactoProps = {
  content: ContactoContent;
};

export function Contacto({ content }: ContactoProps) {
  return (
    <section
        id="escribinos"
        className="home-contacto contenedor seccion"
    >
      <SectionHeader
        title={content.title}
        description={content.description}
      />

      <div className="home-contacto-grilla">
        {content.items.map((item) => (
          <div className="home-contacto-item" key={item.label}>
            <span className="t-eyebrow home-contacto-label">
              <span className="home-contacto-label-desktop">
                {item.label}
              </span>

              <span className="home-contacto-label-mobile">
                {item.mobileLabel}
              </span>
            </span>

            {item.href ? (
              <a
                href={item.href}
                className="home-contacto-valor"
              >
                <span className="home-contacto-valor-desktop">
                  {item.value}
                </span>

                <span className="home-contacto-valor-mobile">
                  {item.mobileValue}
                </span>
              </a>
            ) : (
              <div className="home-contacto-valor">
                <span className="home-contacto-valor-desktop">
                  {item.value}
                </span>

                <span className="home-contacto-valor-mobile">
                  {item.mobileValue}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
