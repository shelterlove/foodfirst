import { getMerchantDashboardPageData } from "@/data/selectors";
import { MerchantDashboardExperience } from "@/components/merchant/merchant-dashboard-experience";
import { SiteHeader } from "@/components/shared/site-header";

export default function MerchantDashboardPage() {
  const merchantDashboardData = getMerchantDashboardPageData();

  return (
    <div className="min-h-screen bg-rice text-soy">
      <SiteHeader />
      <MerchantDashboardExperience dashboardData={merchantDashboardData} />
    </div>
  );
}
