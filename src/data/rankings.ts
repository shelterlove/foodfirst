import type { RankingBoard } from "@/types/domain";

export const rankingBoards: RankingBoard[] = [
  {
    id: "donghu-hot",
    campusId: "donghu",
    title: "热门榜",
    subtitle: "最近 7 天学生访问和收藏最高",
    items: [
      {
        storeSlug: "lantern-noodle-room",
        badge: "TOP 1",
        reason: "下课后和晚课后都有人冲，稳定性最高"
      },
      {
        storeSlug: "rice-bowl-lab",
        badge: "TOP 2",
        reason: "预算友好，午餐打开率很高"
      },
      {
        storeSlug: "moonlight-skewer-yard",
        badge: "TOP 3",
        reason: "夜宵时段人气最旺"
      }
    ]
  },
  {
    id: "donghu-value",
    campusId: "donghu",
    title: "性价比榜",
    subtitle: "学生党最在意的饱腹和价格平衡",
    items: [
      {
        storeSlug: "rice-bowl-lab",
        badge: "加饭王",
        reason: "20 元上下吃饱吃稳"
      },
      {
        storeSlug: "sesame-wonton-corner",
        badge: "轻预算",
        reason: "早餐和晚饭都能用十几块解决"
      },
      {
        storeSlug: "lantern-noodle-room",
        badge: "回血快",
        reason: "份量和出餐速度都在线"
      }
    ]
  },
  {
    id: "donghu-night",
    campusId: "donghu",
    title: "夜宵榜",
    subtitle: "晚自习后最常被点开的店",
    items: [
      {
        storeSlug: "moonlight-skewer-yard",
        badge: "夜猫首选",
        reason: "营业到凌晨，适合社团散场"
      },
      {
        storeSlug: "lantern-noodle-room",
        badge: "热面回血",
        reason: "晚点去也还能吃到热乎的"
      },
      {
        storeSlug: "sesame-wonton-corner",
        badge: "轻夜食",
        reason: "想吃点热乎的但不想太撑时更稳"
      }
    ]
  },
  {
    id: "donghu-deals",
    campusId: "donghu",
    title: "本周特惠",
    subtitle: "商家认领和学生情报汇总的活动",
    items: [
      {
        storeSlug: "rice-bowl-lab",
        badge: "19.9 元",
        reason: "鸡排盖饭工作日加饭"
      },
      {
        storeSlug: "lantern-noodle-room",
        badge: "16 元",
        reason: "双拼面送豆浆"
      },
      {
        storeSlug: "rooftop-curry-club",
        badge: "26 元",
        reason: "晚餐点主菜可加一份小菜"
      }
    ]
  },
  {
    id: "jiangwan-hot",
    campusId: "jiangwan",
    title: "热门榜",
    subtitle: "最近 7 天学生访问和收藏最高",
    items: [
      {
        storeSlug: "river-side-soup",
        badge: "TOP 1",
        reason: "雨天访问量明显拉升"
      },
      {
        storeSlug: "riverside-bento-window",
        badge: "TOP 2",
        reason: "午餐和课间外带热度高"
      },
      {
        storeSlug: "mint-date-kitchen",
        badge: "TOP 3",
        reason: "轻约会场景最稳定"
      }
    ]
  },
  {
    id: "jiangwan-value",
    campusId: "jiangwan",
    title: "性价比榜",
    subtitle: "预算可控的稳妥选择",
    items: [
      {
        storeSlug: "riverside-bento-window",
        badge: "快稳省",
        reason: "快取外带几乎没有短板"
      },
      {
        storeSlug: "pepper-claypot-rice",
        badge: "锅巴值",
        reason: "20 多元就能吃到明显满足感"
      },
      {
        storeSlug: "river-side-soup",
        badge: "双人稳",
        reason: "套餐分摊后很能打"
      }
    ]
  },
  {
    id: "jiangwan-night",
    campusId: "jiangwan",
    title: "夜宵榜",
    subtitle: "江湾夜里更偏热饭和带汤路线",
    items: [
      {
        storeSlug: "pepper-claypot-rice",
        badge: "锅巴控",
        reason: "晚饭后段还很有吸引力"
      },
      {
        storeSlug: "river-side-soup",
        badge: "热锅派",
        reason: "天凉时一锅的满足感最强"
      },
      {
        storeSlug: "riverside-bento-window",
        badge: "快取派",
        reason: "回宿舍前顺手带走最省事"
      }
    ]
  },
  {
    id: "jiangwan-deals",
    campusId: "jiangwan",
    title: "本周特惠",
    subtitle: "适合学生分享的近期活动",
    items: [
      {
        storeSlug: "river-side-soup",
        badge: "49 元",
        reason: "双人砂锅套餐"
      },
      {
        storeSlug: "riverside-bento-window",
        badge: "18.8 元",
        reason: "双拼便当午餐档限时"
      },
      {
        storeSlug: "harbor-pasta-club",
        badge: "68 元",
        reason: "双人意面套餐适合约饭"
      }
    ]
  },
  {
    id: "xilin-hot",
    campusId: "xilin",
    title: "热门榜",
    subtitle: "最近 7 天学生访问和收藏最高",
    items: [
      {
        storeSlug: "coal-fire-pot",
        badge: "TOP 1",
        reason: "聚餐频次非常高"
      },
      {
        storeSlug: "wok-fried-rice-alley",
        badge: "TOP 2",
        reason: "宿舍区快餐热度很稳"
      },
      {
        storeSlug: "late-night-congee-stop",
        badge: "TOP 3",
        reason: "新店夜宵热度高"
      }
    ]
  },
  {
    id: "xilin-value",
    campusId: "xilin",
    title: "性价比榜",
    subtitle: "平价路线最受欢迎",
    items: [
      {
        storeSlug: "wok-fried-rice-alley",
        badge: "锅气价",
        reason: "十几块就能吃到很够的一盒"
      },
      {
        storeSlug: "late-night-congee-stop",
        badge: "22 元",
        reason: "深夜组合价格友好"
      },
      {
        storeSlug: "coal-fire-pot",
        badge: "三人局",
        reason: "多人均摊后很能打"
      }
    ]
  },
  {
    id: "xilin-night",
    campusId: "xilin",
    title: "夜宵榜",
    subtitle: "最适合图书馆闭馆后出发",
    items: [
      {
        storeSlug: "late-night-congee-stop",
        badge: "热粥派",
        reason: "宿舍近、夜里胃舒服"
      },
      {
        storeSlug: "sweet-potato-noodle-stop",
        badge: "酸辣派",
        reason: "晚课后想吃点冲的更容易想到它"
      },
      {
        storeSlug: "coal-fire-pot",
        badge: "重口派",
        reason: "夜里就想吃下饭菜"
      }
    ]
  },
  {
    id: "xilin-deals",
    campusId: "xilin",
    title: "本周特惠",
    subtitle: "近期适合学生团体消费的优惠",
    items: [
      {
        storeSlug: "coal-fire-pot",
        badge: "78 元",
        reason: "三人锅气套餐"
      },
      {
        storeSlug: "cheese-baked-rice-hub",
        badge: "59 元",
        reason: "双人焗饭分享套餐"
      },
      {
        storeSlug: "sweet-potato-noodle-stop",
        badge: "18 元",
        reason: "晚间加蛋不加价"
      }
    ]
  }
];
