import type { MerchantBusinessHour, MerchantCampaign, MerchantMenuItem } from "@/types/domain";
import { stores } from "./stores";

const baseMerchantMenuItems: MerchantMenuItem[] = [
  {
    storeSlug: "lantern-noodle-room",
    name: "招牌红汤拌面",
    category: "主食",
    price: 16,
    recommended: true,
    note: "学生回购最高，适合首页默认展示。"
  },
  {
    storeSlug: "lantern-noodle-room",
    name: "牛肉豆腐小砂锅",
    category: "砂锅",
    price: 18,
    recommended: true,
    note: "适合晚自习后热食场景。"
  },
  {
    storeSlug: "lantern-noodle-room",
    name: "冰豆浆",
    category: "饮品",
    price: 4,
    recommended: false,
    note: "常与双拼面活动联动。"
  },
  {
    storeSlug: "moonlight-skewer-yard",
    name: "鸡皮签",
    category: "烧烤",
    price: 4,
    recommended: true,
    note: "留言板夸夸频次最高。"
  },
  {
    storeSlug: "moonlight-skewer-yard",
    name: "豆皮卷",
    category: "烧烤",
    price: 5,
    recommended: true,
    note: "夜宵拼盘核心单品。"
  },
  {
    storeSlug: "moonlight-skewer-yard",
    name: "热卤拼盘",
    category: "热卤",
    price: 28,
    recommended: false,
    note: "适合 2 到 3 人分享。"
  },
  {
    storeSlug: "river-side-soup",
    name: "番茄牛腩砂锅",
    category: "砂锅",
    price: 27,
    recommended: true,
    note: "雨天和晚饭时段点击率最高。"
  },
  {
    storeSlug: "river-side-soup",
    name: "菌菇豆腐砂锅",
    category: "砂锅",
    price: 23,
    recommended: true,
    note: "适合一个人吃，口味更清爽。"
  },
  {
    storeSlug: "river-side-soup",
    name: "手打柠檬茶",
    category: "饮品",
    price: 6,
    recommended: false,
    note: "常和双人套餐一起点。"
  },
  {
    storeSlug: "riverside-bento-window",
    name: "照烧鸡腿双拼便当",
    category: "便当",
    price: 21,
    recommended: true,
    note: "午餐档最常被选中的主推便当。"
  },
  {
    storeSlug: "riverside-bento-window",
    name: "黑椒牛肉便当",
    category: "便当",
    price: 22,
    recommended: true,
    note: "适合重口学生，复购率很高。"
  },
  {
    storeSlug: "riverside-bento-window",
    name: "溏心蛋",
    category: "加料",
    price: 3,
    recommended: false,
    note: "双拼便当高频加购项。"
  },
  {
    storeSlug: "coal-fire-pot",
    name: "锅包肉大锅饭",
    category: "主食",
    price: 29,
    recommended: true,
    note: "聚餐打开率最高的招牌。"
  },
  {
    storeSlug: "coal-fire-pot",
    name: "土豆炖牛腩",
    category: "热菜",
    price: 32,
    recommended: true,
    note: "和大锅饭搭配最常被点。"
  },
  {
    storeSlug: "coal-fire-pot",
    name: "玉米饼",
    category: "主食",
    price: 8,
    recommended: false,
    note: "多人桌补主食时常一起点。"
  }
];

const extraMerchantMenuItems: MerchantMenuItem[] = [
  {
    storeSlug: "lantern-noodle-room",
    name: "辣卤鸡腿",
    category: "加菜",
    price: 8,
    recommended: false,
    note: "夜宵档和双拼面一起点的人很多。"
  },
  {
    storeSlug: "moonlight-skewer-yard",
    name: "蒜香茄子",
    category: "烧烤",
    price: 6,
    recommended: false,
    note: "多人夜宵桌的补菜选项。"
  },
  {
    storeSlug: "river-side-soup",
    name: "腊味煲仔饭",
    category: "主食",
    price: 24,
    recommended: false,
    note: "晚饭时段和砂锅一起被点得很多。"
  },
  {
    storeSlug: "riverside-bento-window",
    name: "椒盐鸡米花便当",
    category: "便当",
    price: 20,
    recommended: false,
    note: "下午档补货后销量不错。"
  },
  {
    storeSlug: "coal-fire-pot",
    name: "手撕包菜",
    category: "热菜",
    price: 16,
    recommended: false,
    note: "三人套餐常见搭配菜。"
  },
  {
    storeSlug: "rice-bowl-lab",
    name: "黑椒牛肉盖饭",
    category: "盖饭",
    price: 23,
    recommended: true,
    note: "重口学生高频回购款。"
  },
  {
    storeSlug: "rice-bowl-lab",
    name: "照烧鸡腿双拼饭",
    category: "盖饭",
    price: 25,
    recommended: false,
    note: "外带档最稳的双拼之一。"
  },
  {
    storeSlug: "sesame-wonton-corner",
    name: "麻酱鲜肉小馄饨",
    category: "馄饨",
    price: 14,
    recommended: true,
    note: "早餐和晚课后都很稳。"
  },
  {
    storeSlug: "sesame-wonton-corner",
    name: "葱油拌面",
    category: "主食",
    price: 12,
    recommended: false,
    note: "想吃更干一点的时候常被点。"
  },
  {
    storeSlug: "rooftop-curry-club",
    name: "厚蛋炸猪排咖喱",
    category: "咖喱饭",
    price: 28,
    recommended: true,
    note: "第一次来最不容易踩雷的一道。"
  },
  {
    storeSlug: "rooftop-curry-club",
    name: "唐扬鸡块咖喱",
    category: "咖喱饭",
    price: 26,
    recommended: false,
    note: "更适合不想吃猪排的时候。"
  },
  {
    storeSlug: "mint-date-kitchen",
    name: "香草鸡胸意面",
    category: "意面",
    price: 32,
    recommended: true,
    note: "轻食派和清爽口味用户最常点。"
  },
  {
    storeSlug: "mint-date-kitchen",
    name: "牛油果谷物碗",
    category: "轻食",
    price: 29,
    recommended: false,
    note: "适合胃口不大或两人搭配点单。"
  },
  {
    storeSlug: "pepper-claypot-rice",
    name: "腊味滑鸡煲仔饭",
    category: "煲仔饭",
    price: 26,
    recommended: true,
    note: "锅巴控最常点的一道。"
  },
  {
    storeSlug: "pepper-claypot-rice",
    name: "窝蛋牛肉煲仔饭",
    category: "煲仔饭",
    price: 28,
    recommended: false,
    note: "重口晚饭人群偏爱。"
  },
  {
    storeSlug: "harbor-pasta-club",
    name: "奶油培根意面",
    category: "意面",
    price: 34,
    recommended: true,
    note: "两人慢吃最常见的选择。"
  },
  {
    storeSlug: "harbor-pasta-club",
    name: "番茄海鲜意面",
    category: "意面",
    price: 36,
    recommended: false,
    note: "拍照和分享率都更高。"
  },
  {
    storeSlug: "late-night-congee-stop",
    name: "海鲜粥",
    category: "粥品",
    price: 18,
    recommended: true,
    note: "夜宵档最稳的热食。"
  },
  {
    storeSlug: "late-night-congee-stop",
    name: "炸鸡块拼盘",
    category: "炸物",
    price: 16,
    recommended: false,
    note: "和热粥一起点的人很多。"
  },
  {
    storeSlug: "wok-fried-rice-alley",
    name: "黑椒牛柳炒饭",
    category: "炒饭",
    price: 17,
    recommended: true,
    note: "锅气和性价比都在线。"
  },
  {
    storeSlug: "wok-fried-rice-alley",
    name: "青菜鸡丁炒饭",
    category: "炒饭",
    price: 15,
    recommended: false,
    note: "相对清淡一些的选择。"
  },
  {
    storeSlug: "sweet-potato-noodle-stop",
    name: "酸辣红薯粉",
    category: "粉面",
    price: 18,
    recommended: true,
    note: "夜里最有记忆点的一道。"
  },
  {
    storeSlug: "sweet-potato-noodle-stop",
    name: "鸭血粉丝汤",
    category: "粉面",
    price: 19,
    recommended: false,
    note: "不想吃太辣时会转向这道。"
  },
  {
    storeSlug: "cheese-baked-rice-hub",
    name: "厚芝士番茄鸡肉焗饭",
    category: "焗饭",
    price: 31,
    recommended: true,
    note: "卖相和拉丝都比较稳。"
  },
  {
    storeSlug: "cheese-baked-rice-hub",
    name: "奶香培根焗面",
    category: "焗面",
    price: 30,
    recommended: false,
    note: "两个人慢慢吃时很常见。"
  },
  {
    storeSlug: "wok-classroom-canteen",
    name: "青椒肉丝现炒套餐",
    category: "炒菜",
    price: 26,
    recommended: true,
    note: "课后想吃热菜时最常被点。"
  },
  {
    storeSlug: "wok-classroom-canteen",
    name: "番茄鸡蛋盖浇饭",
    category: "盖浇",
    price: 18,
    recommended: false,
    note: "单人晚饭更常见的选择。"
  },
  {
    storeSlug: "wok-classroom-canteen",
    name: "手撕包菜",
    category: "炒菜",
    price: 14,
    recommended: false,
    note: "双人套餐最常搭配的素菜。"
  },
  {
    storeSlug: "harbor-stir-fry-table",
    name: "酸汤肥牛小炒锅",
    category: "家常炒菜",
    price: 32,
    recommended: true,
    note: "两人饭局最稳的主菜。"
  },
  {
    storeSlug: "harbor-stir-fry-table",
    name: "干锅花菜",
    category: "家常炒菜",
    price: 18,
    recommended: false,
    note: "和主菜搭配后米饭很容易见底。"
  },
  {
    storeSlug: "harbor-stir-fry-table",
    name: "紫菜蛋花汤",
    category: "汤品",
    price: 6,
    recommended: false,
    note: "双人套餐最常配的例汤。"
  },
  {
    storeSlug: "night-market-wok-house",
    name: "蒜香辣子鸡铁板饭",
    category: "炒菜",
    price: 28,
    recommended: true,
    note: "夜课后最容易被点的一道。"
  },
  {
    storeSlug: "night-market-wok-house",
    name: "手撕包菜",
    category: "炒菜",
    price: 15,
    recommended: false,
    note: "和辣子鸡拼桌点单率很高。"
  },
  {
    storeSlug: "night-market-wok-house",
    name: "铁板牛柳饭",
    category: "铁板饭",
    price: 27,
    recommended: false,
    note: "想吃更稳更不辣时会点这道。"
  }
];

const manualMerchantMenuItems = [...baseMerchantMenuItems, ...extraMerchantMenuItems];

const categoryMenuPresets: Record<string, Array<Omit<MerchantMenuItem, "storeSlug">>> = {
  面馆: [
    { name: "招牌肉酱拌面", category: "主食", price: 15, recommended: false, note: "和热汤类一起组成高频双点单。" },
    { name: "牛肉小砂锅", category: "砂锅", price: 18, recommended: false, note: "天气冷时更常被点。" },
    { name: "卤蛋拼小菜", category: "加菜", price: 6, recommended: false, note: "预算不高时也能补满足感。" }
  ],
  盖饭: [
    { name: "黑椒牛肉盖饭", category: "盖饭", price: 23, recommended: false, note: "重口用户常点。" },
    { name: "照烧鸡腿双拼饭", category: "盖饭", price: 25, recommended: false, note: "外带体验更稳。" },
    { name: "加料溏心蛋", category: "加料", price: 3, recommended: false, note: "双拼饭高频加购项。" }
  ],
  烧烤: [
    { name: "蒜香茄子", category: "烧烤", price: 6, recommended: false, note: "多人桌补菜很常见。" },
    { name: "掌中宝", category: "烧烤", price: 8, recommended: false, note: "重口夜宵党偏爱。" },
    { name: "冰镇酸梅汤", category: "饮品", price: 5, recommended: false, note: "解腻搭配。" }
  ],
  馄饨: [
    { name: "鲜虾小馄饨", category: "馄饨", price: 16, recommended: false, note: "晚饭时更常被点。" },
    { name: "葱油拌面", category: "主食", price: 12, recommended: false, note: "想吃干一点的时候会转向它。" },
    { name: "茶叶蛋", category: "加菜", price: 2, recommended: false, note: "早餐最稳的加购项。" }
  ],
  咖喱饭: [
    { name: "唐扬鸡块咖喱", category: "咖喱饭", price: 26, recommended: false, note: "不想吃猪排时的替代。" },
    { name: "厚蛋牛肉咖喱", category: "咖喱饭", price: 29, recommended: false, note: "想吃更扎实时会点。" },
    { name: "小份蔬菜沙拉", category: "小食", price: 9, recommended: false, note: "约饭时常见补点。" }
  ],
  砂锅: [
    { name: "菌菇豆腐砂锅", category: "砂锅", price: 23, recommended: false, note: "一个人吃更合适。" },
    { name: "腊味煲仔饭", category: "主食", price: 24, recommended: false, note: "和砂锅分流点单很多。" },
    { name: "手打柠檬茶", category: "饮品", price: 6, recommended: false, note: "双人套餐常配饮品。" }
  ],
  意面: [
    { name: "香草鸡胸意面", category: "意面", price: 32, recommended: false, note: "轻食派高频选择。" },
    { name: "番茄海鲜意面", category: "意面", price: 36, recommended: false, note: "拍照和分享率更高。" },
    { name: "牛油果谷物碗", category: "轻食", price: 29, recommended: false, note: "胃口不大时更合适。" }
  ],
  便当: [
    { name: "椒盐鸡米花便当", category: "便当", price: 20, recommended: false, note: "下午档补货后销量不错。" },
    { name: "黑椒牛肉便当", category: "便当", price: 22, recommended: false, note: "重口学生高频复购。" },
    { name: "溏心蛋", category: "加料", price: 3, recommended: false, note: "窗口类店铺最常见加购。" }
  ],
  煲仔饭: [
    { name: "窝蛋牛肉煲仔饭", category: "煲仔饭", price: 28, recommended: false, note: "想吃更扎实时常点。" },
    { name: "腊味双拼煲仔饭", category: "煲仔饭", price: 27, recommended: false, note: "锅巴控更偏爱这一道。" },
    { name: "冻柠茶", category: "饮品", price: 6, recommended: false, note: "堂食常见搭配。" }
  ],
  炒饭: [
    { name: "青菜鸡丁炒饭", category: "炒饭", price: 15, recommended: false, note: "相对清淡一点的选择。" },
    { name: "双拼蛋炒饭", category: "炒饭", price: 16, recommended: false, note: "学生价位接受度高。" },
    { name: "冰红茶", category: "饮品", price: 4, recommended: false, note: "最常见打包搭配。" }
  ],
  粉面: [
    { name: "鸭血粉丝汤", category: "粉面", price: 19, recommended: false, note: "不想吃太辣时会点。" },
    { name: "金针菇牛肉粉", category: "粉面", price: 22, recommended: false, note: "晚课后热度更高。" },
    { name: "炸串小拼", category: "炸物", price: 12, recommended: false, note: "夜里加购率不低。" }
  ],
  焗饭: [
    { name: "奶香培根焗面", category: "焗面", price: 30, recommended: false, note: "两个人慢慢吃时更常见。" },
    { name: "芝士土豆小食", category: "小食", price: 14, recommended: false, note: "分享场景更常点。" },
    { name: "番茄鸡肉焗饭", category: "焗饭", price: 31, recommended: false, note: "卖相最稳的主食之一。" }
  ],
  炒菜: [
    { name: "手撕包菜", category: "炒菜", price: 15, recommended: false, note: "双人点菜最常见素菜。" },
    { name: "番茄鸡蛋盖浇饭", category: "盖浇", price: 18, recommended: false, note: "单人快吃更合适。" },
    { name: "青椒肉丝", category: "炒菜", price: 24, recommended: false, note: "最稳的热菜之一。" }
  ],
  家常炒菜: [
    { name: "干锅花菜", category: "家常炒菜", price: 18, recommended: false, note: "和主菜搭配最下饭。" },
    { name: "紫菜蛋花汤", category: "汤品", price: 6, recommended: false, note: "双人套餐常配例汤。" },
    { name: "鱼香肉丝", category: "家常炒菜", price: 24, recommended: false, note: "第一次来时最常点之一。" }
  ],
  麻辣香锅: [
    { name: "双拼麻辣香锅", category: "麻辣香锅", price: 26, recommended: false, note: "两个人拼着点最划算。" },
    { name: "肥牛香锅", category: "麻辣香锅", price: 31, recommended: false, note: "重口热菜偏爱项。" },
    { name: "酸梅汤", category: "饮品", price: 5, recommended: false, note: "解腻搭配更常见。" }
  ],
  木桶饭: [
    { name: "黑椒牛柳木桶饭", category: "木桶饭", price: 26, recommended: false, note: "热饭热菜兼顾的稳选。" },
    { name: "香菇鸡腿木桶饭", category: "木桶饭", price: 24, recommended: false, note: "宿舍外带热度更高。" },
    { name: "例汤", category: "汤品", price: 4, recommended: false, note: "和主食搭配最常见。" }
  ],
  东北菜: [
    { name: "锅包肉铁锅饭", category: "东北菜", price: 32, recommended: false, note: "最容易被第一次来的人记住。" },
    { name: "地三鲜", category: "东北菜", price: 22, recommended: false, note: "和热菜套餐搭配率很高。" },
    { name: "酸菜粉条", category: "东北菜", price: 18, recommended: false, note: "天气冷时更常被点。" }
  ]
};

const generatedMerchantMenuItems = stores.flatMap((store) => {
  const currentItems = manualMerchantMenuItems.filter((item) => item.storeSlug === store.slug);
  const currentItemNames = new Set(currentItems.map((item) => item.name));
  const presetItems = categoryMenuPresets[store.category] ?? [
    { name: store.signatureDish, category: store.category, price: store.averagePrice, recommended: false, note: "用于补齐演示菜单。" },
    { name: `${store.category}加料`, category: "加料", price: 6, recommended: false, note: "补齐菜单展示层次。" },
    { name: "例汤 / 饮品", category: "饮品", price: 5, recommended: false, note: "常规搭配项。" }
  ];
  const neededCount = Math.max(0, 4 - currentItems.length);

  return presetItems
    .filter((item) => !currentItemNames.has(item.name))
    .slice(0, neededCount)
    .map((item) => ({
    storeSlug: store.slug,
    ...item
    }));
});

export const merchantMenuItems: MerchantMenuItem[] = [...manualMerchantMenuItems, ...generatedMerchantMenuItems];

export const merchantBusinessHours: MerchantBusinessHour[] = [
  {
    storeSlug: "lantern-noodle-room",
    label: "周一至周五",
    hours: "10:30 - 23:30"
  },
  {
    storeSlug: "lantern-noodle-room",
    label: "周六至周日",
    hours: "11:00 - 24:00"
  },
  {
    storeSlug: "moonlight-skewer-yard",
    label: "周一至周四",
    hours: "17:00 - 01:30"
  },
  {
    storeSlug: "moonlight-skewer-yard",
    label: "周五至周日",
    hours: "17:00 - 02:00"
  },
  {
    storeSlug: "river-side-soup",
    label: "周一至周五",
    hours: "10:00 - 22:00"
  },
  {
    storeSlug: "river-side-soup",
    label: "周六至周日",
    hours: "10:30 - 22:30"
  },
  {
    storeSlug: "riverside-bento-window",
    label: "周一至周五",
    hours: "10:30 - 21:00"
  },
  {
    storeSlug: "riverside-bento-window",
    label: "周六",
    hours: "11:00 - 20:30"
  },
  {
    storeSlug: "coal-fire-pot",
    label: "周一至周四",
    hours: "11:00 - 22:30"
  },
  {
    storeSlug: "coal-fire-pot",
    label: "周五至周日",
    hours: "11:00 - 23:00"
  }
];

export const merchantCampaigns: MerchantCampaign[] = [
  {
    storeSlug: "lantern-noodle-room",
    title: "学生双拼面 16 元",
    detail: "双拼浇头送冰豆浆，用于吸引午晚高峰学生快决策。",
    period: "本周一 - 本周五",
    status: "进行中"
  },
  {
    storeSlug: "lantern-noodle-room",
    title: "凌晨加面测试活动",
    detail: "计划针对 22 点后到店用户开放半价加面，验证夜宵复购。",
    period: "下周计划",
    status: "待上线"
  },
  {
    storeSlug: "moonlight-skewer-yard",
    title: "夜宵拼盘 58 元",
    detail: "主打 2 到 3 人社团散场场景，配套推荐鸡皮签和豆皮卷。",
    period: "每日 22 点后",
    status: "进行中"
  },
  {
    storeSlug: "moonlight-skewer-yard",
    title: "多人套餐信息优化",
    detail: "计划把多人套餐人数建议和分量说明写得更清楚。",
    period: "资料优化中",
    status: "待上线"
  },
  {
    storeSlug: "river-side-soup",
    title: "双人砂锅套餐 49 元",
    detail: "把双人锅和饮料组合成固定套餐，减少学生第一次点单犹豫。",
    period: "本周三 - 本周日",
    status: "进行中"
  },
  {
    storeSlug: "river-side-soup",
    title: "锅底说明重写",
    detail: "会把番茄、菌菇、麻辣等锅底差异写进详情页和线下海报。",
    period: "资料优化中",
    status: "待上线"
  },
  {
    storeSlug: "riverside-bento-window",
    title: "双拼便当 18.8 元",
    detail: "工作日午餐档主推活动，用于承接课间冲餐需求。",
    period: "工作日 11:00 - 14:00",
    status: "进行中"
  },
  {
    storeSlug: "riverside-bento-window",
    title: "口味牌升级",
    detail: "重新设计窗口口味展示，让高峰时也能一眼看清双拼内容。",
    period: "本周计划",
    status: "待上线"
  },
  {
    storeSlug: "coal-fire-pot",
    title: "三人锅气套餐 78 元",
    detail: "针对社团和运动队的三人套餐，强调锅包肉和米饭不限量。",
    period: "每日晚餐档",
    status: "进行中"
  },
  {
    storeSlug: "coal-fire-pot",
    title: "高峰预排队试点",
    detail: "计划针对 18:30 - 19:30 的高峰场景增加线上预排队。",
    period: "下周计划",
    status: "待上线"
  }
];
