import type { StoreStatus } from "@/types/domain";

const sceneLabels: Record<string, string> = {
  "quick-bite": "下课快吃",
  "night-snack": "夜宵续命",
  solo: "一个人吃",
  gathering: "朋友聚餐",
  date: "约会不踩雷",
  takeaway: "宿舍党外带",
  all: "全部场景"
};

const storeStatusLabels: Record<StoreStatus, string> = {
  "pending-review": "待审核",
  "community-built": "用户共建",
  "merchant-verified": "商家认证"
};

export function getSceneLabel(sceneId: string) {
  return sceneLabels[sceneId] ?? sceneId;
}

export function getStoreStatusLabel(status: StoreStatus) {
  return storeStatusLabels[status];
}

export function getOpenStateLabel(openNow: boolean) {
  return openNow ? "营业中" : "已打烊";
}
