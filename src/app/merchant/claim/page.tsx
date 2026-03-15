import { getMerchantClaimPageData } from "@/data/selectors";
import { MerchantClaimExperience } from "@/components/merchant/merchant-claim-experience";
import { SiteHeader } from "@/components/shared/site-header";

export default function MerchantClaimPage() {
  const merchantClaimPageData = getMerchantClaimPageData();

  return (
    <div className="min-h-screen bg-rice text-soy">
      <SiteHeader />
      <MerchantClaimExperience {...merchantClaimPageData} />
    </div>
  );
}
