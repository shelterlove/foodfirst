import { campuses } from "./campuses";
import { communityHotspots, contributionGuides, contributionRecords } from "./community";
import { merchantDashboardSnapshots } from "./merchant-dashboard";
import { merchantBusinessHours, merchantCampaigns, merchantMenuItems } from "./merchant-operations";
import { messageBoardPosts } from "./messages";
import { reviews } from "./reviews";
import { scenes } from "./scenes";
import { schools } from "./schools";
import { stores } from "./stores";
import type {
  Campus,
  CampusSchool,
  ContributionRecord,
  MerchantBusinessHour,
  MerchantCampaign,
  MerchantDashboardSnapshot,
  MerchantMenuItem,
  MessageBoardPost,
  Review,
  SceneShortcut,
  Store
} from "@/types/domain";

export interface StoreSignalSummary {
  topMessages: MessageBoardPost[];
  topAgreedMessage?: MessageBoardPost;
  latestMessage?: MessageBoardPost;
  messageCount: number;
  merchantReplyCount: number;
  reviewCount: number;
}

export interface CampusSignalSummary {
  campusId: string;
  messageCount: number;
  contributionCount: number;
  merchantReplyCount: number;
  hotspot: string;
}

export interface MerchantDashboardStoreData {
  storeSlug: string;
  snapshot: MerchantDashboardSnapshot;
  store: Store;
  menuItems: MerchantMenuItem[];
  businessHours: MerchantBusinessHour[];
  campaigns: MerchantCampaign[];
  messages: MessageBoardPost[];
  reviews: Review[];
}

const storesBySlug = new Map(stores.map((store) => [store.slug, store]));

function groupByStoreSlug<T extends { storeSlug: string }>(items: T[]) {
  return items.reduce<Record<string, T[]>>((groups, item) => {
    groups[item.storeSlug] ??= [];
    groups[item.storeSlug].push(item);
    return groups;
  }, {});
}

const messagesByStoreSlug = groupByStoreSlug(messageBoardPosts);
const reviewsByStoreSlug = groupByStoreSlug(reviews);
const menuItemsByStoreSlug = groupByStoreSlug(merchantMenuItems);
const businessHoursByStoreSlug = groupByStoreSlug(merchantBusinessHours);
const campaignsByStoreSlug = groupByStoreSlug(merchantCampaigns);

const storeSignalSummaries = stores.reduce<Record<string, StoreSignalSummary>>((summaries, store) => {
  const storeMessages = [...(messagesByStoreSlug[store.slug] ?? [])];
  const storeReviews = reviewsByStoreSlug[store.slug] ?? [];

  const byAgree = [...storeMessages].sort((left, right) => right.agree - left.agree);
  const byLatest = [...storeMessages].sort((left, right) => right.createdAt.localeCompare(left.createdAt));

  summaries[store.slug] = {
    topMessages: byAgree.slice(0, 2),
    topAgreedMessage: byAgree[0],
    latestMessage: byLatest[0],
    messageCount: storeMessages.length,
    merchantReplyCount: storeMessages.filter((message) => message.merchantReply).length,
    reviewCount: storeReviews.length
  };

  return summaries;
}, {});

const campusSignalSummaries = campuses.reduce<Record<string, CampusSignalSummary>>((summaries, campus, index) => {
  const campusStoreSlugs = stores.filter((store) => store.campusId === campus.id).map((store) => store.slug);
  const campusMessages = messageBoardPosts.filter((message) => campusStoreSlugs.includes(message.storeSlug));
  const campusContributionCount = contributionRecords.filter((record) => record.campusId === campus.id).length;

  summaries[campus.id] = {
    campusId: campus.id,
    messageCount: campusMessages.length,
    contributionCount: campusContributionCount,
    merchantReplyCount: campusMessages.filter((message) => message.merchantReply).length,
    hotspot: communityHotspots[index] ?? communityHotspots[0]
  };

  return summaries;
}, {});

export function getCommonBrowseData(): {
  campuses: Campus[];
  schools: CampusSchool[];
  scenes: SceneShortcut[];
  stores: Store[];
  storeSignals: Record<string, StoreSignalSummary>;
} {
  return {
    campuses,
    schools,
    scenes,
    stores,
    storeSignals: storeSignalSummaries
  };
}

export function getHomePageData() {
  return {
    ...getCommonBrowseData(),
    campusSignals: campusSignalSummaries
  };
}

export function getStoreBySlug(slug: string) {
  return storesBySlug.get(slug);
}

export function getMessagesForStore(slug: string) {
  return [...(messagesByStoreSlug[slug] ?? [])].sort((left, right) => right.createdAt.localeCompare(left.createdAt));
}

export function getReviewsForStore(slug: string) {
  return [...(reviewsByStoreSlug[slug] ?? [])].sort((left, right) => right.createdAt.localeCompare(left.createdAt));
}

export function getMenuItemsForStore(slug: string) {
  return menuItemsByStoreSlug[slug] ?? [];
}

export function getNearbyStores(store: Store, limit = 2) {
  return stores
    .filter((item) => item.campusId === store.campusId && item.slug !== store.slug)
    .sort((left, right) => left.distanceM - right.distanceM)
    .slice(0, limit);
}

export function getContributePageData(): {
  campuses: Campus[];
  schools: CampusSchool[];
  scenes: SceneShortcut[];
  contributionGuides: typeof contributionGuides;
  contributionRecords: ContributionRecord[];
} {
  return {
    campuses,
    schools,
    scenes,
    contributionGuides,
    contributionRecords
  };
}

export function getMerchantClaimPageData() {
  return {
    campuses,
    stores
  };
}

export function getMerchantDashboardPageData(): MerchantDashboardStoreData[] {
  return merchantDashboardSnapshots.map((snapshot) => ({
    storeSlug: snapshot.storeSlug,
    snapshot,
    store: storesBySlug.get(snapshot.storeSlug) ?? stores[0],
    menuItems: menuItemsByStoreSlug[snapshot.storeSlug] ?? [],
    businessHours: businessHoursByStoreSlug[snapshot.storeSlug] ?? [],
    campaigns: campaignsByStoreSlug[snapshot.storeSlug] ?? [],
    messages: messagesByStoreSlug[snapshot.storeSlug] ?? [],
    reviews: reviewsByStoreSlug[snapshot.storeSlug] ?? []
  }));
}
