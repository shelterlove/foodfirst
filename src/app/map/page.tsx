import { Suspense } from "react";

import { getCommonBrowseData } from "@/data/selectors";
import { CampusMapExperience } from "@/components/map/campus-map-experience";
import { SiteHeader } from "@/components/shared/site-header";

function MapPageFallback() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-soy/10 bg-white/80 px-6 py-20 text-center shadow-soft">
        <p className="text-sm text-soy/55">正在载入大学城地图...</p>
      </div>
    </main>
  );
}

export default function MapPage() {
  const mapPageData = getCommonBrowseData();

  return (
    <div className="min-h-screen bg-rice text-soy">
      <SiteHeader />
      <Suspense fallback={<MapPageFallback />}>
        <CampusMapExperience {...mapPageData} />
      </Suspense>
    </div>
  );
}
