import { getHomePageData } from "@/data/selectors";
import { HomeExperience } from "@/components/home/home-experience";
import { SiteHeader } from "@/components/shared/site-header";

export default function HomePage() {
  const homePageData = getHomePageData();

  return (
    <div className="min-h-screen bg-rice text-soy">
      <SiteHeader />
      <HomeExperience {...homePageData} />
    </div>
  );
}
