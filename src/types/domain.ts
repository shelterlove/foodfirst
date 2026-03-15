export type StoreStatus = "pending-review" | "community-built" | "merchant-verified";

export type MessageCategory = "建议" | "吐槽" | "许愿" | "夸夸" | "提醒" | "问问题";

export type ContributionType = "new-store" | "correction" | "photo";

export interface Campus {
  id: string;
  name: string;
  district: string;
  allianceName: string;
  description: string;
  stats: {
    schools: number;
    stores: number;
  };
  accent: string;
}

export interface CampusSchool {
  id: string;
  campusId: string;
  name: string;
  shortName: string;
  areaLabel: string;
  description: string;
  accent: string;
  mapAnchor: {
    x: number;
    y: number;
  };
}

export interface SceneShortcut {
  id: string;
  name: string;
  description: string;
  icon: string;
  mood: string;
}

export interface StoreDeal {
  title: string;
  detail: string;
  validUntil: string;
}

export interface StoreMetrics {
  costPerformance: number;
  portion: number;
  speed: number;
  peakHours: string;
}

export interface MapPoint {
  x: number;
  y: number;
  label: string;
}

export interface Store {
  slug: string;
  name: string;
  campusId: string;
  schoolId?: string;
  source?: "seed" | "user";
  category: string;
  signatureDish: string;
  averagePrice: number;
  priceBand: "¥" | "¥¥" | "¥¥¥";
  distanceM: number;
  openNow: boolean;
  status: StoreStatus;
  ownerClaimed: boolean;
  address: string;
  hours: string;
  intro: string;
  coverLabel: string;
  heroGradient: string;
  mapPoint: MapPoint;
  tags: string[];
  scenes: string[];
  rating: number;
  reviewCount: number;
  communityVotes: {
    agree: number;
    disagree: number;
  };
  signatureDishVotes: {
    agree: number;
    disagree: number;
  };
  deals: StoreDeal[];
  metrics: StoreMetrics;
  aiSummary: {
    pros: string[];
    cons: string[];
    goodFor: string[];
  };
}

export interface RankingEntry {
  storeSlug: string;
  badge: string;
  reason: string;
}

export interface RankingBoard {
  id: string;
  campusId: string;
  title: string;
  subtitle: string;
  items: RankingEntry[];
}

export interface Review {
  id: string;
  storeSlug: string;
  author: string;
  scene: string;
  tags: string[];
  comment: string;
  consumed: boolean;
  createdAt: string;
  helpful: number;
  images: string[];
}

export interface MessageBoardPost {
  id: string;
  storeSlug: string;
  category: MessageCategory;
  author: string;
  content: string;
  agree: number;
  disagree: number;
  createdAt: string;
  merchantReply?: string;
  replies?: MessageReply[];
}

export interface MessageReply {
  id: string;
  author: string;
  role: "student" | "merchant";
  content: string;
  createdAt: string;
}

export interface MerchantDashboardSnapshot {
  storeSlug: string;
  views: number;
  favorites: number;
  topTags: string[];
  messageHighlights: string[];
  aiTrendSummary: string;
}

export interface ContributionRecord {
  id: string;
  type: ContributionType;
  campusId: string;
  schoolId?: string;
  title: string;
  detail: string;
  contributor: string;
  createdAt: string;
  status: "待审核" | "已采纳" | "补充中";
  storeSlug?: string;
}

export interface MerchantMenuItem {
  storeSlug: string;
  name: string;
  category: string;
  price: number;
  recommended: boolean;
  note: string;
}

export interface MerchantBusinessHour {
  storeSlug: string;
  label: string;
  hours: string;
}

export interface MerchantCampaign {
  storeSlug: string;
  title: string;
  detail: string;
  period: string;
  status: "进行中" | "待上线";
}

export interface AiRecommendationFilters {
  campusId: string;
  budget: number;
  distanceLimit: number;
  people: number;
  sceneId: string;
  category: string;
  query: string;
}

export interface AiRecommendation {
  store: Store;
  score: number;
  reason: string;
}
