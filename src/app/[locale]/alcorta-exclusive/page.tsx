
import { Hero } from "@/components/alcorta-exclusive/Hero";
import { ComoFunciona } from "@/components/alcorta-exclusive/ComoFunciona";

type AlcortaExclusivePageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function AlcortaExclusivePage({
  params,
}: AlcortaExclusivePageProps) {
  const { locale } = await params;

  return (
    <main>
      <Hero appDownloadHref="#" />
      <ComoFunciona />
    </main>
  );
}
