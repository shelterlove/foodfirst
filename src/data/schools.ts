import type { CampusSchool } from "@/types/domain";

export const schools: CampusSchool[] = [
  {
    id: "donghu-tech",
    campusId: "donghu",
    name: "东湖理工大学",
    shortName: "东湖理工",
    areaLabel: "北区教学主轴",
    description: "教学楼最密，快吃、木桶饭和课间热饭需求最高。",
    accent: "from-amber-300 via-orange-300 to-rose-300",
    mapAnchor: {
      x: 26,
      y: 26
    }
  },
  {
    id: "jiangwan-normal",
    campusId: "donghu",
    name: "江湾师范学院",
    shortName: "江湾师范",
    areaLabel: "中区宿舍河岸",
    description: "宿舍与河岸生活带连在一起，更适合外带、聚餐和慢吃。",
    accent: "from-emerald-300 via-teal-300 to-lime-300",
    mapAnchor: {
      x: 24,
      y: 66
    }
  },
  {
    id: "xilin-media",
    campusId: "donghu",
    name: "西林传媒学院",
    shortName: "西林传媒",
    areaLabel: "西区夜市生活轴",
    description: "夜宵后街和商业街更集中，烧烤、小炒和重口正餐密度最高。",
    accent: "from-sky-300 via-cyan-300 to-indigo-300",
    mapAnchor: {
      x: 72,
      y: 46
    }
  }
];
