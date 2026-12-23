
import { SectionsOverview } from "./SectionsOverview";
import { LatestNews } from "./LatestNews";

export function DashboardHome() {
  return (
    <main className="min-h-screen bg-[#F3F4F6] px-9 py-8 max-sm:px-5 max-sm:py-6">
      <div className="mx-auto w-full max-w-[1440px]">
        <SectionsOverview />
        <LatestNews />
      </div>
    </main>
  );
}
