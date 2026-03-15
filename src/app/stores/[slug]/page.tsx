import { notFound } from "next/navigation";

import { getMenuItemsForStore, getMessagesForStore, getNearbyStores, getReviewsForStore, getStoreBySlug } from "@/data/selectors";
import { StoreDetailExperience } from "@/components/store/store-detail-experience";
import { SiteHeader } from "@/components/shared/site-header";

export default async function StoreDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const store = getStoreBySlug(slug);

  if (!store) {
    notFound();
  }

  const storeReviews = getReviewsForStore(slug);
  const storeMessages = getMessagesForStore(slug);
  const nearbyStores = getNearbyStores(store);
  const storeMenuItems = getMenuItemsForStore(slug);

  return (
    <div className="min-h-screen bg-rice text-soy">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <StoreDetailExperience
          store={store}
          reviews={storeReviews}
          messages={storeMessages}
          nearbyStores={nearbyStores}
          menuItems={storeMenuItems}
        />
      </main>
    </div>
  );
}
