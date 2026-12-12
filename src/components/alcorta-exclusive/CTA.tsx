import { Button } from "@/components/ui/Button";
import type { Dictionary } from "@/lib/i18n";

type CTAProps = {
  content: Dictionary["alcortaExclusive"]["cta"];
  appStoreHref: string;
  googlePlayHref: string;
};

export function CTA({
  content,
  appStoreHref,
  googlePlayHref,
}: CTAProps) {
  return (
    <>
      <section className="mx-0 bg-crudo px-4 py-8 text-negro md:px-8 xl:mx-10 xl:p-12">
        <div className="grilla items-center">
          <div className="col-span-4 flex flex-col gap-4 lg:col-span-7">
            <h2 className="t-h2 text-negro">
              {content.title}
            </h2>

            <p className="t-bajada text-negro">
              {content.description}
            </p>
          </div>

          <div className="col-span-4 mt-6 flex flex-col gap-3 lg:col-start-8 lg:col-span-5 lg:mt-0 lg:flex-row lg:justify-end">
            <Button
              href={appStoreHref}
              variant="principal"
              size="lg"
              showArrow
              fullWidthMobile
              target="_blank"
              rel="noopener noreferrer"
            >
              {content.appStore}
            </Button>

            <Button
              href={googlePlayHref}
              variant="contorno-transparente"
              size="lg"
              showArrow
              fullWidthMobile
              target="_blank"
              rel="noopener noreferrer"
            >
              {content.googlePlay}
            </Button>
          </div>
        </div>
      </section>

      <div className="h-16 xl:h-24" aria-hidden="true" />
    </>
  );
}