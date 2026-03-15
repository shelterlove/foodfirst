import type { Campus } from "@/types/domain";

export const campuses: Campus[] = [
  {
    id: "donghu",
    name: "东湖大学城",
    district: "演示片区",
    allianceName: "东湖大学城饭搭子联盟",
    description: "演示版只保留一个大学城，聚焦 3 所高校和 33 家店，让推荐和地图对比更直观。",
    stats: {
      schools: 3,
      stores: 33
    },
    accent: "from-sky-400 via-blue-400 to-indigo-400"
  }
];
