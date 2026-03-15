import { stores } from "@/data/stores";
import { getSceneLabel } from "@/lib/display";
import type { AiRecommendation, AiRecommendationFilters, Store } from "@/types/domain";

const SCENE_BOOST = 24;
const CATEGORY_BOOST = 12;
const QUERY_BOOST = 8;

const QUERY_RULES = [
  {
    terms: ["夜宵", "晚自习", "凌晨", "图书馆"],
    match: (store: Store) => store.scenes.includes("night-snack")
  },
  {
    terms: ["聚餐", "多人", "社团"],
    match: (store: Store) => store.scenes.includes("gathering")
  },
  {
    terms: ["一个人", "单人", "独自"],
    match: (store: Store) => store.scenes.includes("solo")
  },
  {
    terms: ["外带", "打包", "宿舍"],
    match: (store: Store) => store.scenes.includes("takeaway")
  },
  {
    terms: ["约会", "不踩雷", "环境", "安静", "聊天"],
    match: (store: Store) => store.scenes.includes("date") || store.tags.includes("环境好")
  },
  {
    terms: ["下课", "赶时间", "快点", "快吃"],
    match: (store: Store) => store.scenes.includes("quick-bite") || store.metrics.speed >= 4.5
  },
  {
    terms: ["热乎", "热的", "热汤", "暖胃"],
    match: (store: Store) => ["砂锅", "面馆", "粥铺"].includes(store.category)
  },
  {
    terms: ["便宜", "性价比", "预算紧", "月底"],
    match: (store: Store) => store.metrics.costPerformance >= 4.7
  },
  {
    terms: ["近", "最近", "近一点"],
    match: (store: Store) => store.distanceM <= 500
  }
] as const;

function matchScene(store: Store, sceneId: string) {
  return sceneId === "all" || store.scenes.includes(sceneId);
}

function matchCategory(store: Store, category: string) {
  return category === "不限" || store.category === category;
}

function queryScore(store: Store, query: string) {
  if (!query.trim()) {
    return 0;
  }

  const haystack = [
    store.name,
    store.category,
    store.intro,
    ...store.tags,
    ...store.aiSummary.pros,
    ...store.aiSummary.goodFor
  ];

  let score = 0;

  for (const phrase of haystack) {
    if (phrase.length >= 2 && query.includes(phrase)) {
      score += QUERY_BOOST;
    }
  }

  for (const rule of QUERY_RULES) {
    if (rule.terms.some((term) => query.includes(term)) && rule.match(store)) {
      score += QUERY_BOOST;
    }
  }

  return score;
}

function buildReason(store: Store, filters: AiRecommendationFilters) {
  const reasons = [
    `人均 ${store.averagePrice} 元`,
    `步行约 ${store.distanceM} 米`,
    store.openNow ? "当前营业中" : "当前未营业"
  ];

  if (filters.sceneId !== "all" && store.scenes.includes(filters.sceneId)) {
    reasons.push(`更适合「${getSceneLabel(filters.sceneId)}」`);
  }

  if (filters.category !== "不限" && store.category === filters.category) {
    reasons.push(`命中你偏好的 ${store.category}`);
  }

  reasons.push(store.tags[0]);

  return reasons.join(" · ");
}

function scoreStore(store: Store, filters: AiRecommendationFilters): AiRecommendation {
  let score = 100;

  score -= Math.max(store.averagePrice - filters.budget, 0) * 2;
  score -= Math.max(store.distanceM - filters.distanceLimit, 0) / 25;
  score += matchScene(store, filters.sceneId) ? SCENE_BOOST : -12;
  score += matchCategory(store, filters.category) ? CATEGORY_BOOST : -6;
  score += queryScore(store, filters.query);

  if (filters.people > 0 && filters.people >= 3 && store.scenes.includes("gathering")) {
    score += 10;
  }
  if (filters.people === 1 && store.scenes.includes("solo")) {
    score += 10;
  }
  if (filters.people > 0 && filters.people <= 2 && store.scenes.includes("date")) {
    score += 5;
  }
  if (store.openNow) {
    score += 6;
  }

  return {
    store,
    score,
    reason: buildReason(store, filters)
  };
}

export function recommendStores(
  filters: AiRecommendationFilters,
  candidateStores: Store[] = stores
): AiRecommendation[] {
  return candidateStores
    .filter((store) => store.campusId === filters.campusId)
    .map((store) => {
      return scoreStore(store, filters);
    })
    .sort((left, right) => right.score - left.score)
    .slice(0, 3);
}

export function getStoreBySlug(slug: string) {
  return stores.find((store) => store.slug === slug);
}
