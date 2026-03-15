import type { MerchantDashboardSnapshot } from "@/types/domain";

export const merchantDashboardSnapshots: MerchantDashboardSnapshot[] = [
  {
    storeSlug: "lantern-noodle-room",
    views: 1286,
    favorites: 342,
    topTags: ["出餐快", "夜宵友好", "面量足"],
    messageHighlights: ["中午取餐动线优化", "希望增加微辣档位"],
    aiTrendSummary: "近两周学生评价集中在出餐快和夜宵可得性，改进点主要是午高峰排队体验。"
  },
  {
    storeSlug: "moonlight-skewer-yard",
    views: 1044,
    favorites: 287,
    topTags: ["适合聚餐", "夜宵氛围", "串品稳定"],
    messageHighlights: ["高峰时希望加快上串速度", "多人套餐说明可以更清晰"],
    aiTrendSummary: "夜宵和聚餐场景强势，学生对氛围满意度高，但高峰期等待问题反复被提及。"
  },
  {
    storeSlug: "river-side-soup",
    views: 912,
    favorites: 221,
    topTags: ["雨天首选", "热锅稳定", "双人套餐"],
    messageHighlights: ["锅底说明要更清楚", "雨天访问量上升明显"],
    aiTrendSummary: "近一周学生主要认可砂锅的稳定性和雨天适配度，高频建议集中在套餐信息写清楚。"
  },
  {
    storeSlug: "riverside-bento-window",
    views: 1188,
    favorites: 268,
    topTags: ["出餐极快", "外带友好", "午餐高频"],
    messageHighlights: ["双拼口味牌需要更醒目", "窗口动线表现很好"],
    aiTrendSummary: "学生反馈集中在出餐速度和外带便利性，下一步应优化口味展示与午餐高峰识别。"
  },
  {
    storeSlug: "coal-fire-pot",
    views: 1334,
    favorites: 305,
    topTags: ["适合聚餐", "锅气足", "晚饭等位"],
    messageHighlights: ["高峰排队明显", "多人均摊性价比高"],
    aiTrendSummary: "大锅饭和锅包肉继续支撑高频聚餐需求，主要问题仍然是七点前后的等位体验。"
  }
];
