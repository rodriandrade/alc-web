
type ParticipationStepsProps = {
  title: string;
  steps: {
    title: string;
    description: {
      desktop: string;
      mobile: string;
    };
  }[];
};

export function ParticipationSteps({
  title,
  steps,
}: ParticipationStepsProps) {
  return (
    <section>
      <h2 className="t-eyebrow mb-2 text-negro">
        {title}
      </h2>

      <ol className="border-t border-negro">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="grid grid-cols-[40px_minmax(0,1fr)] gap-3 border-b border-linea py-4 xl:grid-cols-[64px_minmax(0,1fr)] xl:gap-4 xl:py-6"
          >
            <span className="text-[28px] leading-8 font-light tracking-[-0.03em] xl:text-[40px] xl:leading-10">
              {index + 1}
            </span>

            <div className="flex min-w-0 flex-col gap-1">
              <h3 className="text-xl leading-7 font-light tracking-[-0.02em] xl:text-2xl xl:leading-8">
                {step.title}
              </h3>

              <p className="text-sm leading-6 text-[#2B2B2B] xl:hidden">
                {step.description.mobile}
              </p>

              <p className="hidden text-sm leading-6 text-[#2B2B2B] xl:block xl:text-base">
                {step.description.desktop}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
