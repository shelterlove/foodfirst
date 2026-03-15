import type { SceneShortcut } from "@/types/domain";

export const scenes: SceneShortcut[] = [
  {
    id: "quick-bite",
    name: "下课快吃",
    description: "教学楼附近，10 分钟内能点能走。",
    icon: "闪",
    mood: "赶时间也不将就"
  },
  {
    id: "night-snack",
    name: "夜宵续命",
    description: "晚自习后补能量，主打热乎和营业到晚。",
    icon: "夜",
    mood: "凌晨两点也想认真吃"
  },
  {
    id: "solo",
    name: "一个人吃",
    description: "单人友好，不尴尬，翻台快。",
    icon: "一",
    mood: "独处也有仪式感"
  },
  {
    id: "gathering",
    name: "朋友聚餐",
    description: "适合 3 到 6 人，能拼菜、好聊天。",
    icon: "聚",
    mood: "预算可控，氛围在线"
  },
  {
    id: "date",
    name: "约会不踩雷",
    description: "环境稳妥，灯光和出品都不拉胯。",
    icon: "甜",
    mood: "不想被一句一般般毁掉晚上"
  },
  {
    id: "takeaway",
    name: "宿舍党外带",
    description: "打包友好，回宿舍也不怕坨。",
    icon: "带",
    mood: "床上也能好好吃一顿"
  }
];
