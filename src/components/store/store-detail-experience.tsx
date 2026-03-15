import { RestaurantPage } from "@/components/ui/restaurant-page";
import type { MerchantMenuItem, MessageBoardPost, Review, Store } from "@/types/domain";

interface StoreDetailExperienceProps {
  store: Store;
  reviews: Review[];
  messages: MessageBoardPost[];
  nearbyStores: Store[];
  menuItems: MerchantMenuItem[];
}

export function StoreDetailExperience({
  store,
  reviews,
  messages,
  nearbyStores,
  menuItems
}: StoreDetailExperienceProps) {
  return (
    <RestaurantPage
      store={store}
      comments={messages}
      reviews={reviews}
      nearbyStores={nearbyStores}
      menuItems={menuItems}
    />
  );
}
