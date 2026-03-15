import type { ContributionRecord } from "@/types/domain";

export const contributionRecords: ContributionRecord[] = [
  {
    id: "ct-001",
    type: "new-store",
    campusId: "donghu",
    schoolId: "donghu-tech",
    title: "补录「七号锅贴铺」",
    detail: "东湖理工大学教学轴新开锅贴铺，晚饭点排队明显，建议尽快补录基础信息。",
    contributor: "东湖饭搭子 17 号",
    createdAt: "2026-03-12",
    status: "待审核"
  },
  {
    id: "ct-002",
    type: "correction",
    campusId: "donghu",
    schoolId: "jiangwan-normal",
    title: "修正「江畔砂锅局」双人套餐说明",
    detail: "江湾师范学院宿舍河岸片区有同学反馈锅底口味展示不完整，已补充到商家信息待确认。",
    contributor: "雨天也要吃热的",
    createdAt: "2026-03-10",
    status: "已采纳",
    storeSlug: "river-side-soup"
  },
  {
    id: "ct-003",
    type: "photo",
    campusId: "donghu",
    schoolId: "xilin-media",
    title: "上传「凌晨粥到」夜宵实拍",
    detail: "西林传媒学院夜市生活轴补充海鲜粥和炸物小拼图，帮助同学判断夜宵分量。",
    contributor: "图书馆闭馆小队",
    createdAt: "2026-03-11",
    status: "补充中",
    storeSlug: "late-night-congee-stop"
  },
  {
    id: "ct-004",
    type: "correction",
    campusId: "donghu",
    schoolId: "donghu-tech",
    title: "更新「灯火拌面屋」午高峰排队提醒",
    detail: "新增高峰时段说明与取餐分流建议，减少同学踩雷。",
    contributor: "实验楼下课党",
    createdAt: "2026-03-09",
    status: "已采纳",
    storeSlug: "lantern-noodle-room"
  }
];

export const contributionGuides = [
  {
    id: "new-store",
    title: "新增未入驻店铺",
    summary: "把学校周边还没被收录的小店补进来，让同学少空跑。",
    fields: ["店名", "大致位置", "营业时间", "适合场景", "补充说明"]
  },
  {
    id: "correction",
    title: "店铺纠错",
    summary: "地址、营业时间、套餐活动、标签描述都可以纠错。",
    fields: ["店铺名称", "错误信息", "正确内容", "说明依据"]
  },
  {
    id: "photo",
    title: "图片补充",
    summary: "上传真实出品、菜单、门头和打包状态，增强同学判断。",
    fields: ["店铺名称", "图片类型", "拍摄时间", "图片说明"]
  }
] as const;

export const communityHotspots = [
  "演示版聚焦一个大学城：东湖理工偏快吃、江湾师范偏外带聚餐、西林传媒偏夜宵和重口热菜。"
] as const;
