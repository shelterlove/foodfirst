import { getContributePageData } from "@/data/selectors";
import { ContributeExperience } from "@/components/contribute/contribute-experience";
import { SiteHeader } from "@/components/shared/site-header";

export default function ContributePage() {
  const contributePageData = getContributePageData();

  return (
    <div className="min-h-screen bg-rice text-soy">
      <SiteHeader />
      <ContributeExperience {...contributePageData} />
    </div>
  );
}
