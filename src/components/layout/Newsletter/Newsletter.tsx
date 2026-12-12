
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

type NewsletterContent = {
  title: string;
  description: string;
  emailLabel: string;
  emailPlaceholder: string;
  submitLabel: string;
  privacyText: string;
};

type NewsletterProps = {
  content: NewsletterContent;
};

export function Newsletter({ content }: NewsletterProps) {
  return (
    <section className="mx-0 bg-rosa px-4 py-12 md:px-8 xl:mx-10 xl:px-12 xl:py-16">
      <div className="grilla items-end">
        {/* Presentación */}
        <div className="col-span-4 flex flex-col gap-3 lg:col-span-6">
          <h2 className="t-h2 text-negro">
            {content.title}
          </h2>

          <p className="t-bajada text-negro">
            {content.description}
          </p>
        </div>

        {/* Formulario */}
        <div className="col-span-4 mt-8 flex flex-col gap-3 lg:col-start-7 lg:col-span-6 lg:mt-0">
          <div className="flex flex-col items-stretch gap-6 md:flex-row md:items-end">
            <div className="min-w-0 flex-1">
              <Input
                id="newsletter-email"
                label={content.emailLabel}
                type="email"
                name="email"
                placeholder={content.emailPlaceholder}
                size="lg"
                required
              />
            </div>

            <Button
              type="button"
              variant="principal"
              size="lg"
              showArrow
              fullWidthMobile
              className="md:w-[216px] md:shrink-0"
            >
              {content.submitLabel}
            </Button>
          </div>

          <p className="text-xs leading-4 text-negro">
            {content.privacyText}
          </p>
        </div>
      </div>
    </section>
  );
}
