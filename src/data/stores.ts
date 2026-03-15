import type { Store } from "@/types/domain";

const baseStores: Store[] = [
  {
    slug: "lantern-noodle-room",
    name: "灯火拌面屋",
    campusId: "donghu",
    category: "面馆",
    signatureDish: "红汤双拼拌面",
    averagePrice: 19,
    priceBand: "¥",
    distanceM: 280,
    openNow: true,
    status: "merchant-verified",
    ownerClaimed: true,
    address: "东湖大学城食光街 18 号",
    hours: "10:30 - 23:30",
    intro: "主打热拌面和小砂锅，出餐快，晚高峰翻台稳。",
    coverLabel: "红汤热面，五分钟回血",
    heroGradient: "from-orange-500 via-amber-400 to-yellow-300",
    mapPoint: {
      x: 26,
      y: 29,
      label: "食光街教学楼口"
    },
    tags: ["出餐快", "分量扎实", "晚自习后常去"],
    scenes: ["quick-bite", "night-snack", "solo", "takeaway"],
    rating: 4.7,
    reviewCount: 218,
    communityVotes: {
      agree: 286,
      disagree: 24
    },
    signatureDishVotes: {
      agree: 188,
      disagree: 9
    },
    deals: [
      {
        title: "学生双拼面 16 元",
        detail: "任选两种浇头，送冰豆浆。",
        validUntil: "本周五"
      }
    ],
    metrics: {
      costPerformance: 4.8,
      portion: 4.6,
      speed: 4.9,
      peakHours: "18:10 - 19:20"
    },
    aiSummary: {
      pros: ["近教学楼", "出餐很稳", "夜宵时段选择多"],
      cons: ["晚高峰偶尔需要拼桌", "辣度对新手略猛"],
      goodFor: ["下课快吃", "夜宵续命", "一个人吃"]
    }
  },
  {
    slug: "rice-bowl-lab",
    name: "米饭研究所",
    campusId: "donghu",
    category: "盖饭",
    signatureDish: "炙烤鸡排盖饭",
    averagePrice: 24,
    priceBand: "¥",
    distanceM: 420,
    openNow: true,
    status: "community-built",
    ownerClaimed: false,
    address: "东湖大学城南门生活区 5 号",
    hours: "11:00 - 21:30",
    intro: "学生最爱的平价盖饭店，菜单稳定，外带体验好。",
    coverLabel: "预算 25 也能吃到很满足",
    heroGradient: "from-amber-300 via-orange-300 to-rose-300",
    mapPoint: {
      x: 34,
      y: 61,
      label: "南门生活区"
    },
    tags: ["性价比高", "适合外带", "酱汁党偏爱"],
    scenes: ["quick-bite", "solo", "takeaway"],
    rating: 4.5,
    reviewCount: 164,
    communityVotes: {
      agree: 249,
      disagree: 18
    },
    signatureDishVotes: {
      agree: 166,
      disagree: 11
    },
    deals: [
      {
        title: "本周鸡排盖饭 19.9 元",
        detail: "工作日 14 点后可叠加加饭。",
        validUntil: "本周日"
      }
    ],
    metrics: {
      costPerformance: 4.9,
      portion: 4.7,
      speed: 4.5,
      peakHours: "12:00 - 12:50"
    },
    aiSummary: {
      pros: ["价格稳定", "加饭友好", "宿舍外带保温不错"],
      cons: ["座位偏少", "热门口味下午容易售罄"],
      goodFor: ["下课快吃", "宿舍党外带", "一个人吃"]
    }
  },
  {
    slug: "moonlight-skewer-yard",
    name: "月亮串场",
    campusId: "donghu",
    category: "烧烤",
    signatureDish: "鸡皮豆皮卷",
    averagePrice: 38,
    priceBand: "¥¥",
    distanceM: 760,
    openNow: true,
    status: "merchant-verified",
    ownerClaimed: true,
    address: "东湖大学城后街 66 号",
    hours: "17:00 - 02:00",
    intro: "以夜宵氛围见长，烧烤和热卤组合很适合多人续摊。",
    coverLabel: "社团散场后最常见的第二现场",
    heroGradient: "from-rose-500 via-orange-500 to-yellow-400",
    mapPoint: {
      x: 73,
      y: 75,
      label: "后街夜宵线"
    },
    tags: ["夜宵氛围", "适合聚餐", "啤酒搭子"],
    scenes: ["night-snack", "gathering", "date"],
    rating: 4.6,
    reviewCount: 305,
    communityVotes: {
      agree: 198,
      disagree: 28
    },
    signatureDishVotes: {
      agree: 142,
      disagree: 19
    },
    deals: [
      {
        title: "夜宵拼盘 58 元",
        detail: "适合 2 到 3 人，含招牌鸡皮和豆皮卷。",
        validUntil: "每晚 22 点后"
      }
    ],
    metrics: {
      costPerformance: 4.3,
      portion: 4.5,
      speed: 4.1,
      peakHours: "21:30 - 23:40"
    },
    aiSummary: {
      pros: ["夜里还热闹", "适合朋友聊天", "串品类丰富"],
      cons: ["高峰时段出餐变慢", "预算不适合单人天天吃"],
      goodFor: ["夜宵续命", "朋友聚餐", "约会不踩雷"]
    }
  },
  {
    slug: "sesame-wonton-corner",
    name: "芝麻馄饨铺",
    campusId: "donghu",
    category: "馄饨",
    signatureDish: "麻酱鲜肉小馄饨",
    averagePrice: 16,
    priceBand: "¥",
    distanceM: 190,
    openNow: true,
    status: "community-built",
    ownerClaimed: false,
    address: "东湖大学城理科楼侧门 2 号",
    hours: "07:30 - 22:30",
    intro: "早餐和晚课后都有人来，馄饨、拌面和炸串小食卖得很快。",
    coverLabel: "十几块就能吃一碗热乎的",
    heroGradient: "from-yellow-400 via-amber-300 to-orange-300",
    mapPoint: {
      x: 18,
      y: 22,
      label: "理科楼侧门"
    },
    tags: ["早餐友好", "胃舒服", "步行近"],
    scenes: ["quick-bite", "solo", "takeaway"],
    rating: 4.4,
    reviewCount: 93,
    communityVotes: {
      agree: 144,
      disagree: 11
    },
    signatureDishVotes: {
      agree: 92,
      disagree: 6
    },
    deals: [
      {
        title: "早餐馄饨套餐 12 元",
        detail: "小馄饨加茶叶蛋，早八前最常被点。",
        validUntil: "工作日 10 点前"
      }
    ],
    metrics: {
      costPerformance: 4.7,
      portion: 4.2,
      speed: 4.8,
      peakHours: "08:00 - 09:00"
    },
    aiSummary: {
      pros: ["离教学楼近", "早餐晚饭都能吃", "胃口小也不浪费"],
      cons: ["座位很少", "热门时段要排队"],
      goodFor: ["下课快吃", "一个人吃", "宿舍党外带"]
    }
  },
  {
    slug: "rooftop-curry-club",
    name: "天台咖喱社",
    campusId: "donghu",
    category: "咖喱饭",
    signatureDish: "厚蛋炸猪排咖喱",
    averagePrice: 28,
    priceBand: "¥¥",
    distanceM: 540,
    openNow: false,
    status: "merchant-verified",
    ownerClaimed: true,
    address: "东湖大学城创意楼天桥下 11 号",
    hours: "11:00 - 20:30",
    intro: "偏日式的咖喱饭小店，味道稳定，适合不想吃太重口的时候。",
    coverLabel: "咖喱浓度够，拍照也好看",
    heroGradient: "from-amber-400 via-yellow-300 to-emerald-200",
    mapPoint: {
      x: 61,
      y: 33,
      label: "创意楼天桥下"
    },
    tags: ["咖喱稳定", "约饭友好", "拍照好看"],
    scenes: ["solo", "date", "gathering"],
    rating: 4.5,
    reviewCount: 118,
    communityVotes: {
      agree: 121,
      disagree: 14
    },
    signatureDishVotes: {
      agree: 97,
      disagree: 8
    },
    deals: [
      {
        title: "工作日晚餐加小菜 26 元",
        detail: "18 点后点猪排咖喱可加一份小菜。",
        validUntil: "本周四"
      }
    ],
    metrics: {
      costPerformance: 4.2,
      portion: 4.3,
      speed: 4.1,
      peakHours: "18:00 - 19:10"
    },
    aiSummary: {
      pros: ["口味稳定", "座位环境舒服", "比食堂更有仪式感"],
      cons: ["闭店偏早", "饭点容易售罄"],
      goodFor: ["约会不踩雷", "一个人吃", "朋友聚餐"]
    }
  },
  {
    slug: "river-side-soup",
    name: "江畔砂锅局",
    campusId: "jiangwan",
    category: "砂锅",
    signatureDish: "番茄牛腩砂锅",
    averagePrice: 27,
    priceBand: "¥¥",
    distanceM: 350,
    openNow: true,
    status: "merchant-verified",
    ownerClaimed: true,
    address: "江湾大学城滨河里 9 号",
    hours: "10:00 - 22:00",
    intro: "砂锅和煲仔饭都很稳，适合天气转凉时的固定食堂替代。",
    coverLabel: "热锅上桌，宿舍路上都能闻到香",
    heroGradient: "from-emerald-500 via-teal-400 to-cyan-300",
    mapPoint: {
      x: 31,
      y: 38,
      label: "滨河步道"
    },
    tags: ["热汤热饭", "适合雨天", "份量足"],
    scenes: ["solo", "gathering", "takeaway"],
    rating: 4.7,
    reviewCount: 189,
    communityVotes: {
      agree: 184,
      disagree: 12
    },
    signatureDishVotes: {
      agree: 133,
      disagree: 8
    },
    deals: [
      {
        title: "双人砂锅套餐 49 元",
        detail: "含主锅 + 两份小菜 + 饮料。",
        validUntil: "本周六"
      }
    ],
    metrics: {
      costPerformance: 4.6,
      portion: 4.8,
      speed: 4.2,
      peakHours: "18:30 - 20:10"
    },
    aiSummary: {
      pros: ["汤底稳定", "下雨天口碑更高", "双人套餐划算"],
      cons: ["高峰时需要等锅", "夏天吸引力略弱"],
      goodFor: ["一个人吃", "朋友聚餐", "宿舍党外带"]
    }
  },
  {
    slug: "mint-date-kitchen",
    name: "薄荷小食堂",
    campusId: "jiangwan",
    category: "轻食",
    signatureDish: "柚香鸡胸意面",
    averagePrice: 34,
    priceBand: "¥¥",
    distanceM: 530,
    openNow: false,
    status: "community-built",
    ownerClaimed: false,
    address: "江湾大学城文创巷 12 号",
    hours: "11:00 - 20:30",
    intro: "装修干净，主打低负担轻食和意面，偏约会友好路线。",
    coverLabel: "灯光、座位、出片率都比较稳",
    heroGradient: "from-teal-300 via-cyan-300 to-sky-300",
    mapPoint: {
      x: 62,
      y: 23,
      label: "文创巷"
    },
    tags: ["环境好", "约会友好", "沙拉意面"],
    scenes: ["date", "solo"],
    rating: 4.4,
    reviewCount: 97,
    communityVotes: {
      agree: 96,
      disagree: 17
    },
    signatureDishVotes: {
      agree: 71,
      disagree: 9
    },
    deals: [
      {
        title: "晚餐第二份半价",
        detail: "17 点后指定轻食拼盘可参与。",
        validUntil: "本周四"
      }
    ],
    metrics: {
      costPerformance: 4.0,
      portion: 4.1,
      speed: 4.3,
      peakHours: "18:00 - 19:00"
    },
    aiSummary: {
      pros: ["环境安静", "适合聊天", "口味清爽"],
      cons: ["分量对大胃口不够", "闭店时间较早"],
      goodFor: ["约会不踩雷", "一个人吃"]
    }
  },
  {
    slug: "riverside-bento-window",
    name: "河岸便当窗",
    campusId: "jiangwan",
    category: "便当",
    signatureDish: "照烧鸡腿双拼便当",
    averagePrice: 21,
    priceBand: "¥",
    distanceM: 240,
    openNow: true,
    status: "merchant-verified",
    ownerClaimed: true,
    address: "江湾大学城宿舍北街 3 号",
    hours: "10:30 - 21:00",
    intro: "窗口式出餐，快取快走，学生中午和课间外带很多。",
    coverLabel: "拿了就走，不耽误下一节课",
    heroGradient: "from-lime-300 via-emerald-300 to-teal-300",
    mapPoint: {
      x: 26,
      y: 61,
      label: "宿舍北街"
    },
    tags: ["外带快", "份量稳", "午餐高频"],
    scenes: ["quick-bite", "takeaway", "solo"],
    rating: 4.6,
    reviewCount: 152,
    communityVotes: {
      agree: 175,
      disagree: 15
    },
    signatureDishVotes: {
      agree: 121,
      disagree: 10
    },
    deals: [
      {
        title: "双拼便当 18.8 元",
        detail: "午餐档指定双拼便当限时降价。",
        validUntil: "工作日 14 点前"
      }
    ],
    metrics: {
      costPerformance: 4.8,
      portion: 4.5,
      speed: 4.9,
      peakHours: "11:40 - 12:30"
    },
    aiSummary: {
      pros: ["出餐极快", "价格稳", "外带路线最清楚"],
      cons: ["堂食位少", "热门双拼卖完快"],
      goodFor: ["下课快吃", "宿舍党外带", "一个人吃"]
    }
  },
  {
    slug: "pepper-claypot-rice",
    name: "椒香煲仔档",
    campusId: "jiangwan",
    category: "煲仔饭",
    signatureDish: "腊肠滑鸡煲仔饭",
    averagePrice: 23,
    priceBand: "¥",
    distanceM: 430,
    openNow: true,
    status: "community-built",
    ownerClaimed: false,
    address: "江湾大学城二食堂外街 16 号",
    hours: "11:00 - 22:30",
    intro: "锅巴控常来的一家，煲仔和砂锅混合路线，雨天和晚饭时段最热。",
    coverLabel: "锅巴脆得有声音，晚饭很容易冲动下单",
    heroGradient: "from-orange-400 via-amber-300 to-yellow-200",
    mapPoint: {
      x: 48,
      y: 54,
      label: "二食堂外街"
    },
    tags: ["锅巴香", "晚饭稳", "雨天加分"],
    scenes: ["solo", "takeaway", "night-snack"],
    rating: 4.5,
    reviewCount: 101,
    communityVotes: {
      agree: 137,
      disagree: 13
    },
    signatureDishVotes: {
      agree: 99,
      disagree: 7
    },
    deals: [
      {
        title: "煲仔饭加窝蛋不加价",
        detail: "晚餐档点指定煲仔饭可免费加窝蛋。",
        validUntil: "本周三"
      }
    ],
    metrics: {
      costPerformance: 4.7,
      portion: 4.4,
      speed: 4.0,
      peakHours: "18:20 - 19:30"
    },
    aiSummary: {
      pros: ["锅巴口感好", "晚饭满足感强", "单人也合适"],
      cons: ["现做会等", "高峰容易断窝蛋"],
      goodFor: ["一个人吃", "宿舍党外带", "夜宵续命"]
    }
  },
  {
    slug: "harbor-pasta-club",
    name: "港口意面社",
    campusId: "jiangwan",
    category: "意面",
    signatureDish: "海盐奶油培根意面",
    averagePrice: 37,
    priceBand: "¥¥",
    distanceM: 680,
    openNow: false,
    status: "merchant-verified",
    ownerClaimed: true,
    address: "江湾大学城河湾广场 21 号",
    hours: "11:30 - 20:30",
    intro: "更偏轻社交和约饭的小店，意面和焗菜组合稳定。",
    coverLabel: "适合慢一点吃，也适合两个人聊天",
    heroGradient: "from-cyan-300 via-sky-300 to-rose-200",
    mapPoint: {
      x: 73,
      y: 41,
      label: "河湾广场"
    },
    tags: ["环境安静", "约饭友好", "意面稳定"],
    scenes: ["date", "gathering", "solo"],
    rating: 4.4,
    reviewCount: 86,
    communityVotes: {
      agree: 89,
      disagree: 12
    },
    signatureDishVotes: {
      agree: 63,
      disagree: 9
    },
    deals: [
      {
        title: "双人意面套餐 68 元",
        detail: "两份意面加一份小食，适合晚餐约饭。",
        validUntil: "本周日"
      }
    ],
    metrics: {
      costPerformance: 4.0,
      portion: 4.2,
      speed: 4.2,
      peakHours: "18:10 - 19:20"
    },
    aiSummary: {
      pros: ["环境舒服", "适合两个人聊天", "酱汁口味稳定"],
      cons: ["价格偏高", "闭店时间早"],
      goodFor: ["约会不踩雷", "朋友聚餐", "一个人吃"]
    }
  },
  {
    slug: "coal-fire-pot",
    name: "炭火大锅饭",
    campusId: "xilin",
    category: "东北菜",
    signatureDish: "锅包肉大锅饭",
    averagePrice: 29,
    priceBand: "¥¥",
    distanceM: 610,
    openNow: true,
    status: "merchant-verified",
    ownerClaimed: true,
    address: "西林大学城食味里 33 号",
    hours: "11:00 - 22:30",
    intro: "大锅饭和锅包肉是王牌，适合 3 到 5 人平价聚餐。",
    coverLabel: "重口又下饭，聚餐不怕冷场",
    heroGradient: "from-sky-500 via-blue-500 to-indigo-400",
    mapPoint: {
      x: 58,
      y: 43,
      label: "食味里主路"
    },
    tags: ["锅气足", "适合聚餐", "下饭王者"],
    scenes: ["gathering", "night-snack"],
    rating: 4.8,
    reviewCount: 256,
    communityVotes: {
      agree: 210,
      disagree: 23
    },
    signatureDishVotes: {
      agree: 152,
      disagree: 13
    },
    deals: [
      {
        title: "三人锅气套餐 78 元",
        detail: "含招牌锅包肉、土豆炖牛腩和米饭不限量。",
        validUntil: "本周日"
      }
    ],
    metrics: {
      costPerformance: 4.7,
      portion: 4.9,
      speed: 4.0,
      peakHours: "19:00 - 20:20"
    },
    aiSummary: {
      pros: ["很适合多人", "锅气明显", "米饭自由"],
      cons: ["单人去不划算", "高峰时等位明显"],
      goodFor: ["朋友聚餐", "夜宵续命"]
    }
  },
  {
    slug: "late-night-congee-stop",
    name: "凌晨粥到",
    campusId: "xilin",
    category: "粥铺",
    signatureDish: "海鲜夜宵粥",
    averagePrice: 18,
    priceBand: "¥",
    distanceM: 260,
    openNow: true,
    status: "pending-review",
    ownerClaimed: false,
    address: "西林大学城北门口 4 号",
    hours: "18:00 - 03:00",
    intro: "新收录的深夜粥铺，夜宵时段以海鲜粥和炸物小拼见长。",
    coverLabel: "图书馆闭馆后，胃最想要的一口热粥",
    heroGradient: "from-slate-500 via-blue-400 to-cyan-300",
    mapPoint: {
      x: 21,
      y: 74,
      label: "北门口"
    },
    tags: ["新收录", "夜宵友好", "胃舒服"],
    scenes: ["night-snack", "solo", "takeaway"],
    rating: 4.3,
    reviewCount: 41,
    communityVotes: {
      agree: 72,
      disagree: 9
    },
    signatureDishVotes: {
      agree: 58,
      disagree: 7
    },
    deals: [
      {
        title: "深夜组合 22 元",
        detail: "海鲜粥 + 炸鸡块，22 点后可点。",
        validUntil: "长期"
      }
    ],
    metrics: {
      costPerformance: 4.5,
      portion: 4.2,
      speed: 4.6,
      peakHours: "22:30 - 00:20"
    },
    aiSummary: {
      pros: ["适合夜里吃热乎的", "离宿舍近", "粥类对胃更友好"],
      cons: ["新店评价还不够多", "堂食氛围普通"],
      goodFor: ["夜宵续命", "一个人吃", "宿舍党外带"]
    }
  },
  {
    slug: "wok-fried-rice-alley",
    name: "锅气炒饭巷",
    campusId: "xilin",
    category: "炒饭",
    signatureDish: "黑椒牛柳炒饭",
    averagePrice: 17,
    priceBand: "¥",
    distanceM: 180,
    openNow: true,
    status: "community-built",
    ownerClaimed: false,
    address: "西林大学城宿舍东门 8 号",
    hours: "10:00 - 23:00",
    intro: "主打炒饭和炒面，拿到手就很香，预算紧时回头率高。",
    coverLabel: "十几块就能吃到锅气拉满的一盒",
    heroGradient: "from-amber-400 via-orange-400 to-rose-300",
    mapPoint: {
      x: 28,
      y: 28,
      label: "宿舍东门"
    },
    tags: ["锅气足", "离宿舍近", "预算友好"],
    scenes: ["quick-bite", "solo", "takeaway"],
    rating: 4.6,
    reviewCount: 143,
    communityVotes: {
      agree: 168,
      disagree: 16
    },
    signatureDishVotes: {
      agree: 117,
      disagree: 9
    },
    deals: [
      {
        title: "双拼炒饭 19 元",
        detail: "午晚高峰都能点，适合重口学生党。",
        validUntil: "长期"
      }
    ],
    metrics: {
      costPerformance: 4.9,
      portion: 4.6,
      speed: 4.8,
      peakHours: "12:00 - 12:40"
    },
    aiSummary: {
      pros: ["离宿舍近", "出餐快", "价格很稳"],
      cons: ["堂食一般", "重口偏油"],
      goodFor: ["下课快吃", "宿舍党外带", "一个人吃"]
    }
  },
  {
    slug: "sweet-potato-noodle-stop",
    name: "红薯粉补给站",
    campusId: "xilin",
    category: "粉面",
    signatureDish: "酸辣红薯粉",
    averagePrice: 20,
    priceBand: "¥",
    distanceM: 340,
    openNow: true,
    status: "pending-review",
    ownerClaimed: false,
    address: "西林大学城图书馆北路 15 号",
    hours: "10:30 - 00:30",
    intro: "新收录的小店，主打酸辣粉、鸭血粉丝和小炸串，晚课后热度很高。",
    coverLabel: "夜里想吃点带汤的，这家很容易被想起来",
    heroGradient: "from-orange-300 via-amber-300 to-rose-200",
    mapPoint: {
      x: 39,
      y: 67,
      label: "图书馆北路"
    },
    tags: ["夜里热乎", "新收录", "酸辣控"],
    scenes: ["night-snack", "solo", "takeaway"],
    rating: 4.2,
    reviewCount: 38,
    communityVotes: {
      agree: 61,
      disagree: 8
    },
    signatureDishVotes: {
      agree: 42,
      disagree: 5
    },
    deals: [
      {
        title: "酸辣粉加蛋 18 元",
        detail: "晚间档加卤蛋不加价。",
        validUntil: "本周六"
      }
    ],
    metrics: {
      costPerformance: 4.6,
      portion: 4.3,
      speed: 4.5,
      peakHours: "21:40 - 23:10"
    },
    aiSummary: {
      pros: ["夜里还有热汤", "酸辣很开胃", "单人好点"],
      cons: ["评价还不够多", "堂食位偏挤"],
      goodFor: ["夜宵续命", "一个人吃", "宿舍党外带"]
    }
  },
  {
    slug: "cheese-baked-rice-hub",
    name: "芝士焗饭屋",
    campusId: "xilin",
    category: "焗饭",
    signatureDish: "厚芝士番茄鸡肉焗饭",
    averagePrice: 31,
    priceBand: "¥¥",
    distanceM: 560,
    openNow: false,
    status: "merchant-verified",
    ownerClaimed: true,
    address: "西林大学城商业街 28 号",
    hours: "11:00 - 20:30",
    intro: "主打焗饭、焗面和小食拼盘，适合慢吃和小聚。",
    coverLabel: "芝士拉丝很稳，照片也不会太难看",
    heroGradient: "from-rose-300 via-orange-300 to-yellow-200",
    mapPoint: {
      x: 71,
      y: 26,
      label: "商业街中段"
    },
    tags: ["芝士控", "约饭友好", "小聚合适"],
    scenes: ["date", "gathering", "solo"],
    rating: 4.3,
    reviewCount: 74,
    communityVotes: {
      agree: 82,
      disagree: 14
    },
    signatureDishVotes: {
      agree: 57,
      disagree: 7
    },
    deals: [
      {
        title: "双人焗饭分享套餐 59 元",
        detail: "两份焗饭加一份小食拼盘。",
        validUntil: "本周日"
      }
    ],
    metrics: {
      costPerformance: 4.1,
      portion: 4.4,
      speed: 3.9,
      peakHours: "18:30 - 19:40"
    },
    aiSummary: {
      pros: ["更适合两个人慢慢吃", "芝士口味稳定", "小聚不尴尬"],
      cons: ["出餐偏慢", "闭店较早"],
      goodFor: ["约会不踩雷", "朋友聚餐", "一个人吃"]
    }
  },
  {
    slug: "wok-classroom-canteen",
    name: "教工路小炒馆",
    campusId: "donghu",
    category: "炒菜",
    signatureDish: "青椒肉丝现炒套餐",
    averagePrice: 29,
    priceBand: "¥¥",
    distanceM: 610,
    openNow: true,
    status: "merchant-verified",
    ownerClaimed: true,
    address: "东湖大学城教工路 31 号",
    hours: "10:30 - 22:30",
    intro: "主打两人也能点的小炒和现炒盖浇，晚饭点很适合想正经吃顿热菜的人。",
    coverLabel: "想吃米饭配热菜时，这家很容易被想起来",
    heroGradient: "from-yellow-400 via-orange-400 to-red-300",
    mapPoint: {
      x: 57,
      y: 49,
      label: "教工路口"
    },
    tags: ["现炒下饭", "适合两人", "热菜选择多"],
    scenes: ["quick-bite", "gathering", "takeaway"],
    rating: 4.6,
    reviewCount: 132,
    communityVotes: {
      agree: 167,
      disagree: 15
    },
    signatureDishVotes: {
      agree: 118,
      disagree: 9
    },
    deals: [
      {
        title: "晚饭双人小炒套餐 52 元",
        detail: "两道现炒小菜加米饭和例汤，适合课后两个人直接吃热菜。",
        validUntil: "本周日"
      }
    ],
    metrics: {
      costPerformance: 4.6,
      portion: 4.7,
      speed: 4.3,
      peakHours: "18:00 - 19:10"
    },
    aiSummary: {
      pros: ["现炒热菜更下饭", "两个人点菜很舒服", "外带盖浇也稳"],
      cons: ["高峰要等锅", "单人点小炒容易超预算"],
      goodFor: ["朋友聚餐", "宿舍党外带", "下课快吃"]
    }
  },
  {
    slug: "harbor-stir-fry-table",
    name: "河岸下饭铺",
    campusId: "jiangwan",
    category: "家常炒菜",
    signatureDish: "酸汤肥牛小炒锅",
    averagePrice: 33,
    priceBand: "¥¥",
    distanceM: 480,
    openNow: true,
    status: "community-built",
    ownerClaimed: false,
    address: "江湾大学城河岸新街 22 号",
    hours: "11:00 - 22:30",
    intro: "河岸商圈新补录的小炒馆，主打学生最常点的下饭热菜和两人套餐。",
    coverLabel: "想好好吃一顿热菜时，比快餐更像晚饭",
    heroGradient: "from-emerald-400 via-lime-300 to-yellow-200",
    mapPoint: {
      x: 54,
      y: 48,
      label: "河岸新街中段"
    },
    tags: ["热菜下饭", "两人套餐", "新补录"],
    scenes: ["gathering", "takeaway", "date"],
    rating: 4.4,
    reviewCount: 76,
    communityVotes: {
      agree: 102,
      disagree: 12
    },
    signatureDishVotes: {
      agree: 69,
      disagree: 7
    },
    deals: [
      {
        title: "双人下饭套餐 58 元",
        detail: "主菜两选一，配时蔬和例汤，适合下课后直接解决晚饭。",
        validUntil: "本周五"
      }
    ],
    metrics: {
      costPerformance: 4.5,
      portion: 4.7,
      speed: 4.0,
      peakHours: "18:10 - 19:20"
    },
    aiSummary: {
      pros: ["热菜选择更完整", "两人套餐不容易点多", "米饭和例汤很稳"],
      cons: ["高峰出菜会慢一点", "刚补录，评论还在积累"],
      goodFor: ["朋友聚餐", "宿舍党外带", "约会不踩雷"]
    }
  },
  {
    slug: "night-market-wok-house",
    name: "西林夜市小炒",
    campusId: "xilin",
    category: "炒菜",
    signatureDish: "蒜香辣子鸡铁板饭",
    averagePrice: 34,
    priceBand: "¥¥",
    distanceM: 520,
    openNow: true,
    status: "merchant-verified",
    ownerClaimed: true,
    address: "西林大学城后街夜市 7 号",
    hours: "11:00 - 01:00",
    intro: "把夜市大排档做成了更适合学生日常吃饭的版本，现炒小菜和铁板饭都很下饭。",
    coverLabel: "夜里想吃口热菜热饭，这家比炒饭更像正餐",
    heroGradient: "from-orange-500 via-red-400 to-yellow-300",
    mapPoint: {
      x: 63,
      y: 72,
      label: "后街夜市口"
    },
    tags: ["夜里也有热菜", "锅气明显", "适合多人分着点"],
    scenes: ["night-snack", "gathering", "takeaway"],
    rating: 4.5,
    reviewCount: 121,
    communityVotes: {
      agree: 149,
      disagree: 18
    },
    signatureDishVotes: {
      agree: 101,
      disagree: 10
    },
    deals: [
      {
        title: "夜市双人现炒套餐 62 元",
        detail: "含辣子鸡、手撕包菜和两份主食，适合晚课后两个人吃热菜。",
        validUntil: "每日 21 点后"
      }
    ],
    metrics: {
      costPerformance: 4.4,
      portion: 4.8,
      speed: 4.1,
      peakHours: "20:40 - 22:10"
    },
    aiSummary: {
      pros: ["夜里还有热菜正餐", "锅气明显", "多人点菜更划算"],
      cons: ["高峰时会等锅", "重口味对清淡派不友好"],
      goodFor: ["夜宵续命", "朋友聚餐", "宿舍党外带"]
    }
  },
  {
    slug: "south-gate-spice-pot",
    name: "南门香锅档",
    campusId: "donghu",
    category: "麻辣香锅",
    signatureDish: "双拼麻辣香锅",
    averagePrice: 30,
    priceBand: "¥¥",
    distanceM: 470,
    openNow: true,
    status: "community-built",
    ownerClaimed: false,
    address: "东湖大学城南门二街 14 号",
    hours: "10:30 - 22:30",
    intro: "主打可自选配菜的香锅和干拌锅，适合下课后两个人拼着吃热乎一点的晚饭。",
    coverLabel: "想吃重口热菜时，比盖饭更像一次正经晚饭",
    heroGradient: "from-red-400 via-orange-400 to-yellow-300",
    mapPoint: {
      x: 43,
      y: 56,
      label: "南门二街"
    },
    tags: ["重口下饭", "配菜可选", "两人更划算"],
    scenes: ["gathering", "takeaway", "night-snack"],
    rating: 4.4,
    reviewCount: 81,
    communityVotes: {
      agree: 97,
      disagree: 12
    },
    signatureDishVotes: {
      agree: 68,
      disagree: 7
    },
    deals: [
      {
        title: "双拼香锅 26 元起",
        detail: "学生常点两荤两素组合，晚饭点更常被选中。",
        validUntil: "本周六"
      }
    ],
    metrics: {
      costPerformance: 4.5,
      portion: 4.7,
      speed: 4.1,
      peakHours: "18:20 - 19:20"
    },
    aiSummary: {
      pros: ["重口热菜更下饭", "两个人拼单更合适", "配菜自由度高"],
      cons: ["高峰现炒会慢", "单人点容易超预算"],
      goodFor: ["朋友聚餐", "宿舍党外带", "夜宵续命"]
    }
  },
  {
    slug: "bay-wood-bucket-rice",
    name: "江湾木桶饭局",
    campusId: "jiangwan",
    category: "木桶饭",
    signatureDish: "黑椒牛柳木桶饭",
    averagePrice: 26,
    priceBand: "¥",
    distanceM: 410,
    openNow: true,
    status: "merchant-verified",
    ownerClaimed: true,
    address: "江湾大学城宿舍南街 12 号",
    hours: "10:30 - 21:30",
    intro: "木桶饭和铁板饭双主打，适合想吃米饭热菜但又不想等太久的时候。",
    coverLabel: "想吃热饭热菜又赶时间，这家比小炒馆更快",
    heroGradient: "from-lime-300 via-amber-300 to-orange-200",
    mapPoint: {
      x: 43,
      y: 59,
      label: "宿舍南街"
    },
    tags: ["热饭热菜", "出餐比炒菜快", "宿舍区常点"],
    scenes: ["quick-bite", "takeaway", "solo"],
    rating: 4.5,
    reviewCount: 109,
    communityVotes: {
      agree: 128,
      disagree: 11
    },
    signatureDishVotes: {
      agree: 86,
      disagree: 6
    },
    deals: [
      {
        title: "木桶饭双拼 23 元",
        detail: "两种浇头可选，工作日晚餐高频促活。",
        validUntil: "工作日 17 点后"
      }
    ],
    metrics: {
      costPerformance: 4.7,
      portion: 4.6,
      speed: 4.6,
      peakHours: "12:10 - 12:50"
    },
    aiSummary: {
      pros: ["比现炒店更快", "米饭热菜兼顾", "宿舍外带很稳"],
      cons: ["环境普通", "热门浇头晚上会卖完"],
      goodFor: ["下课快吃", "宿舍党外带", "一个人吃"]
    }
  },
  {
    slug: "northeast-iron-pot-house",
    name: "铁锅东北小馆",
    campusId: "xilin",
    category: "东北菜",
    signatureDish: "锅包肉铁锅饭",
    averagePrice: 36,
    priceBand: "¥¥",
    distanceM: 650,
    openNow: true,
    status: "merchant-verified",
    ownerClaimed: true,
    address: "西林大学城商业街北段 35 号",
    hours: "11:00 - 22:30",
    intro: "把东北菜做成了更适合学生日常聚餐的版本，热菜分量大，点菜不容易太复杂。",
    coverLabel: "想吃硬一点的热菜正餐，这家比普通快餐更有存在感",
    heroGradient: "from-amber-400 via-orange-400 to-rose-300",
    mapPoint: {
      x: 74,
      y: 34,
      label: "商业街北段"
    },
    tags: ["分量大", "热菜正餐", "多人更合适"],
    scenes: ["gathering", "date", "takeaway"],
    rating: 4.5,
    reviewCount: 97,
    communityVotes: {
      agree: 117,
      disagree: 13
    },
    signatureDishVotes: {
      agree: 79,
      disagree: 8
    },
    deals: [
      {
        title: "双人铁锅套餐 66 元",
        detail: "锅包肉配时蔬和两份主食，适合晚饭两个人直接点。",
        validUntil: "本周日"
      }
    ],
    metrics: {
      costPerformance: 4.4,
      portion: 4.9,
      speed: 4.0,
      peakHours: "18:30 - 19:40"
    },
    aiSummary: {
      pros: ["热菜分量大", "更像正经聚餐", "两人起点菜更舒服"],
      cons: ["单人不太划算", "高峰要等锅"],
      goodFor: ["朋友聚餐", "约会不踩雷", "宿舍党外带"]
    }
  },
  {
    slug: "ember-bbq-station",
    name: "东门炭火烧烤局",
    campusId: "donghu",
    category: "烧烤",
    signatureDish: "蒜蓉五花肉串",
    averagePrice: 41,
    priceBand: "¥¥",
    distanceM: 690,
    openNow: true,
    status: "merchant-verified",
    ownerClaimed: true,
    address: "东湖大学城东门夜宵巷 9 号",
    hours: "17:30 - 01:30",
    intro: "偏重口和烟火气的烧烤店，社团聚完经常直接转场来续摊。",
    coverLabel: "更重口、更热闹，适合一群人边吃边聊",
    heroGradient: "from-orange-500 via-amber-400 to-rose-300",
    mapPoint: {
      x: 69,
      y: 66,
      label: "东门夜宵巷"
    },
    tags: ["重口烧烤", "夜里热闹", "多人更合适"],
    scenes: ["night-snack", "gathering", "date"],
    rating: 4.4,
    reviewCount: 132,
    communityVotes: {
      agree: 158,
      disagree: 19
    },
    signatureDishVotes: {
      agree: 108,
      disagree: 9
    },
    deals: [
      {
        title: "夜宵双人烤串拼盘 58 元",
        detail: "含五花、鸡皮、茄子和主食，适合晚课后直接拼单。",
        validUntil: "每日 22 点后"
      }
    ],
    metrics: {
      costPerformance: 4.3,
      portion: 4.7,
      speed: 4.1,
      peakHours: "21:10 - 22:40"
    },
    aiSummary: {
      pros: ["氛围热闹", "适合多人续摊", "串类选择多"],
      cons: ["单人不太划算", "高峰等位比后街更明显"],
      goodFor: ["夜宵续命", "朋友聚餐", "约会不踩雷"]
    }
  },
  {
    slug: "classroom-wood-bucket-rice",
    name: "教学楼木桶饭",
    campusId: "donghu",
    category: "木桶饭",
    signatureDish: "照烧鸡腿木桶饭",
    averagePrice: 23,
    priceBand: "¥",
    distanceM: 240,
    openNow: true,
    status: "community-built",
    ownerClaimed: false,
    address: "东湖大学城教学楼北侧小食街 3 号",
    hours: "10:30 - 20:30",
    intro: "离教学楼更近的一家木桶饭，优势是快和稳，适合卡着课间解决午饭。",
    coverLabel: "想吃热饭热菜但时间很紧，这家更直接",
    heroGradient: "from-yellow-300 via-amber-300 to-orange-200",
    mapPoint: {
      x: 28,
      y: 33,
      label: "教学楼北侧"
    },
    tags: ["离教学楼近", "热饭热菜", "午饭高频"],
    scenes: ["quick-bite", "solo", "takeaway"],
    rating: 4.4,
    reviewCount: 93,
    communityVotes: {
      agree: 126,
      disagree: 12
    },
    signatureDishVotes: {
      agree: 82,
      disagree: 7
    },
    deals: [
      {
        title: "木桶饭加蛋不加价",
        detail: "工作日午高峰前下单可直接加蛋。",
        validUntil: "工作日 11:30 前"
      }
    ],
    metrics: {
      costPerformance: 4.8,
      portion: 4.5,
      speed: 4.8,
      peakHours: "11:50 - 12:30"
    },
    aiSummary: {
      pros: ["离教学楼近", "比小炒快", "预算友好"],
      cons: ["座位少", "晚饭时段选择比木桶饭局少"],
      goodFor: ["下课快吃", "一个人吃", "宿舍党外带"]
    }
  },
  {
    slug: "dorm-lane-home-wok",
    name: "宿舍巷家常小炒",
    campusId: "donghu",
    category: "家常炒菜",
    signatureDish: "青椒肉丝套餐",
    averagePrice: 29,
    priceBand: "¥¥",
    distanceM: 520,
    openNow: true,
    status: "community-built",
    ownerClaimed: false,
    address: "东湖大学城宿舍后巷 22 号",
    hours: "10:30 - 22:00",
    intro: "偏家常路线的小炒馆，适合不想吃太重口但又想点热菜热饭的时候。",
    coverLabel: "口味更家常，适合平日反复吃",
    heroGradient: "from-amber-300 via-orange-300 to-red-200",
    mapPoint: {
      x: 47,
      y: 62,
      label: "宿舍后巷"
    },
    tags: ["口味家常", "热菜下饭", "外带稳定"],
    scenes: ["quick-bite", "takeaway", "gathering"],
    rating: 4.3,
    reviewCount: 87,
    communityVotes: {
      agree: 111,
      disagree: 14
    },
    signatureDishVotes: {
      agree: 74,
      disagree: 8
    },
    deals: [
      {
        title: "两荤一素小炒餐 27 元",
        detail: "晚饭时段很常被两人拼着点。",
        validUntil: "本周六"
      }
    ],
    metrics: {
      costPerformance: 4.5,
      portion: 4.7,
      speed: 4.2,
      peakHours: "18:00 - 19:00"
    },
    aiSummary: {
      pros: ["更家常", "连续吃不容易腻", "外带稳定"],
      cons: ["锅气不如重炒店猛", "高峰出餐会慢一点"],
      goodFor: ["下课快吃", "宿舍党外带", "朋友聚餐"]
    }
  },
  {
    slug: "chili-mix-pot-lab",
    name: "火候香锅实验室",
    campusId: "donghu",
    category: "麻辣香锅",
    signatureDish: "双人藤椒香锅",
    averagePrice: 32,
    priceBand: "¥¥",
    distanceM: 610,
    openNow: true,
    status: "merchant-verified",
    ownerClaimed: true,
    address: "东湖大学城后街二段 18 号",
    hours: "11:00 - 23:00",
    intro: "比南门香锅档更偏藤椒和干香路线，学生会拿它和普通香锅反复比较。",
    coverLabel: "同样是香锅，但香麻路线更明显",
    heroGradient: "from-red-500 via-orange-400 to-amber-300",
    mapPoint: {
      x: 58,
      y: 70,
      label: "后街二段"
    },
    tags: ["藤椒风味", "更适合拼单", "重口但不死辣"],
    scenes: ["gathering", "night-snack", "takeaway"],
    rating: 4.5,
    reviewCount: 116,
    communityVotes: {
      agree: 142,
      disagree: 16
    },
    signatureDishVotes: {
      agree: 94,
      disagree: 8
    },
    deals: [
      {
        title: "双人香锅 29 元起",
        detail: "两荤三素常见组合可直减 4 元。",
        validUntil: "每日 17 点后"
      }
    ],
    metrics: {
      costPerformance: 4.4,
      portion: 4.8,
      speed: 4.0,
      peakHours: "18:30 - 19:30"
    },
    aiSummary: {
      pros: ["香麻更突出", "拼单更划算", "适合重口热菜"],
      cons: ["单人容易超预算", "高峰需要等锅"],
      goodFor: ["朋友聚餐", "夜宵续命", "宿舍党外带"]
    }
  },
  {
    slug: "river-breeze-skewer-club",
    name: "江湾风炉串社",
    campusId: "jiangwan",
    category: "烧烤",
    signatureDish: "风炉牛肉串",
    averagePrice: 39,
    priceBand: "¥¥",
    distanceM: 740,
    openNow: true,
    status: "merchant-verified",
    ownerClaimed: true,
    address: "江湾大学城河岸夜食街 27 号",
    hours: "17:00 - 01:00",
    intro: "江湾河岸边更适合坐下来慢吃的烧烤店，常被拿来和东湖后街烧烤作比较。",
    coverLabel: "比快吃型夜宵更适合慢慢坐着聊",
    heroGradient: "from-orange-400 via-rose-300 to-yellow-300",
    mapPoint: {
      x: 71,
      y: 73,
      label: "河岸夜食街"
    },
    tags: ["河边夜宵", "适合慢吃", "氛围更松弛"],
    scenes: ["night-snack", "gathering", "date"],
    rating: 4.5,
    reviewCount: 123,
    communityVotes: {
      agree: 146,
      disagree: 15
    },
    signatureDishVotes: {
      agree: 97,
      disagree: 7
    },
    deals: [
      {
        title: "河岸烤串双人拼 56 元",
        detail: "含牛肉串、鸡翅和主食，适合晚饭后续场。",
        validUntil: "每日 21 点后"
      }
    ],
    metrics: {
      costPerformance: 4.3,
      portion: 4.6,
      speed: 4.0,
      peakHours: "20:50 - 22:20"
    },
    aiSummary: {
      pros: ["更适合坐着聊", "夜宵氛围好", "适合小聚"],
      cons: ["离宿舍比便当区远", "单人就餐效率低"],
      goodFor: ["夜宵续命", "朋友聚餐", "约会不踩雷"]
    }
  },
  {
    slug: "quay-wood-bucket-rice",
    name: "码头木桶饭铺",
    campusId: "jiangwan",
    category: "木桶饭",
    signatureDish: "剁椒鸡腿木桶饭",
    averagePrice: 25,
    priceBand: "¥",
    distanceM: 360,
    openNow: true,
    status: "community-built",
    ownerClaimed: false,
    address: "江湾大学城河岸步道 6 号",
    hours: "10:30 - 21:00",
    intro: "更靠教学区的一家木桶饭，学生常拿它和江湾木桶饭局比速度和分量。",
    coverLabel: "同样是木桶饭，这家更近也更快",
    heroGradient: "from-lime-300 via-yellow-300 to-orange-200",
    mapPoint: {
      x: 36,
      y: 43,
      label: "河岸步道"
    },
    tags: ["教学区更近", "速度稳定", "午饭常选"],
    scenes: ["quick-bite", "solo", "takeaway"],
    rating: 4.4,
    reviewCount: 95,
    communityVotes: {
      agree: 119,
      disagree: 11
    },
    signatureDishVotes: {
      agree: 81,
      disagree: 6
    },
    deals: [
      {
        title: "木桶饭午高峰套餐 22 元",
        detail: "含例汤，适合中午赶课。",
        validUntil: "工作日午市"
      }
    ],
    metrics: {
      costPerformance: 4.7,
      portion: 4.5,
      speed: 4.7,
      peakHours: "11:45 - 12:25"
    },
    aiSummary: {
      pros: ["教学区更近", "比现炒快", "午饭效率更高"],
      cons: ["菜式变化少", "晚饭没有木桶饭局热闹"],
      goodFor: ["下课快吃", "一个人吃", "宿舍党外带"]
    }
  },
  {
    slug: "canal-home-dish-canteen",
    name: "运河家常饭堂",
    campusId: "jiangwan",
    category: "家常炒菜",
    signatureDish: "番茄牛肉盖浇热菜",
    averagePrice: 31,
    priceBand: "¥¥",
    distanceM: 530,
    openNow: true,
    status: "merchant-verified",
    ownerClaimed: true,
    address: "江湾大学城运河支路 11 号",
    hours: "10:30 - 21:30",
    intro: "江湾偏家常路线的热菜饭堂，常被宿舍区学生当作工作日晚饭备选。",
    coverLabel: "不想吃太重口，家常热菜会更稳",
    heroGradient: "from-amber-300 via-orange-300 to-rose-200",
    mapPoint: {
      x: 52,
      y: 57,
      label: "运河支路"
    },
    tags: ["更偏家常", "工作日晚饭稳", "适合重复吃"],
    scenes: ["quick-bite", "takeaway", "gathering"],
    rating: 4.4,
    reviewCount: 84,
    communityVotes: {
      agree: 104,
      disagree: 12
    },
    signatureDishVotes: {
      agree: 72,
      disagree: 7
    },
    deals: [
      {
        title: "两人家常热菜餐 58 元",
        detail: "一荤一素一汤，适合不想纠结点菜的时候直接选。",
        validUntil: "本周五"
      }
    ],
    metrics: {
      costPerformance: 4.5,
      portion: 4.7,
      speed: 4.2,
      peakHours: "18:10 - 19:10"
    },
    aiSummary: {
      pros: ["口味更稳", "适合工作日晚饭", "两人点菜不复杂"],
      cons: ["重口党会觉得不够刺激", "午高峰出餐慢于便当"],
      goodFor: ["下课快吃", "朋友聚餐", "宿舍党外带"]
    }
  },
  {
    slug: "harbor-mala-pot-house",
    name: "港湾麻辣锅社",
    campusId: "jiangwan",
    category: "麻辣香锅",
    signatureDish: "藤椒肥牛香锅",
    averagePrice: 33,
    priceBand: "¥¥",
    distanceM: 590,
    openNow: true,
    status: "community-built",
    ownerClaimed: false,
    address: "江湾大学城港湾路 18 号",
    hours: "11:00 - 22:30",
    intro: "比宿舍区便当更重口，常被当成考试周想吃热菜时的放纵选项。",
    coverLabel: "同样重口下饭，这家偏香麻不偏油",
    heroGradient: "from-red-400 via-orange-400 to-yellow-300",
    mapPoint: {
      x: 61,
      y: 64,
      label: "港湾路"
    },
    tags: ["香麻平衡", "考试周常点", "重口解压"],
    scenes: ["gathering", "night-snack", "takeaway"],
    rating: 4.5,
    reviewCount: 101,
    communityVotes: {
      agree: 128,
      disagree: 14
    },
    signatureDishVotes: {
      agree: 87,
      disagree: 6
    },
    deals: [
      {
        title: "香锅拼单减 5 元",
        detail: "两人及以上下单可直接立减。",
        validUntil: "每日 17 点后"
      }
    ],
    metrics: {
      costPerformance: 4.4,
      portion: 4.8,
      speed: 4.0,
      peakHours: "18:20 - 19:30"
    },
    aiSummary: {
      pros: ["香麻更平衡", "重口解压", "拼单更划算"],
      cons: ["单人容易吃不完", "高峰时段要排队点菜"],
      goodFor: ["朋友聚餐", "夜宵续命", "宿舍党外带"]
    }
  },
  {
    slug: "west-gate-bbq-yard",
    name: "西门烤串大院",
    campusId: "xilin",
    category: "烧烤",
    signatureDish: "小饼夹烤肉",
    averagePrice: 36,
    priceBand: "¥¥",
    distanceM: 560,
    openNow: true,
    status: "merchant-verified",
    ownerClaimed: true,
    address: "西林大学城西门食街 41 号",
    hours: "17:00 - 01:30",
    intro: "比月亮串场更平价一点的西林烧烤代表，学生最常拿它做夜宵对比项。",
    coverLabel: "夜宵续命更平价的那家烧烤",
    heroGradient: "from-orange-500 via-yellow-400 to-amber-300",
    mapPoint: {
      x: 66,
      y: 49,
      label: "西门食街"
    },
    tags: ["平价烧烤", "夜宵热门", "下课后常去"],
    scenes: ["night-snack", "gathering", "takeaway"],
    rating: 4.4,
    reviewCount: 118,
    communityVotes: {
      agree: 151,
      disagree: 17
    },
    signatureDishVotes: {
      agree: 99,
      disagree: 8
    },
    deals: [
      {
        title: "夜宵烤串拼盘 49 元",
        detail: "适合两三个人简单吃一轮。",
        validUntil: "每日 21 点后"
      }
    ],
    metrics: {
      costPerformance: 4.5,
      portion: 4.6,
      speed: 4.2,
      peakHours: "21:00 - 22:20"
    },
    aiSummary: {
      pros: ["更平价", "夜宵高频", "适合小聚"],
      cons: ["环境没那么精致", "高峰稍吵"],
      goodFor: ["夜宵续命", "朋友聚餐", "宿舍党外带"]
    }
  },
  {
    slug: "pine-wood-bucket-kitchen",
    name: "松林木桶饭铺",
    campusId: "xilin",
    category: "木桶饭",
    signatureDish: "鱼香肉丝木桶饭",
    averagePrice: 24,
    priceBand: "¥",
    distanceM: 330,
    openNow: true,
    status: "community-built",
    ownerClaimed: false,
    address: "西林大学城松林路 8 号",
    hours: "10:30 - 21:00",
    intro: "在西林属于比炒饭更像正餐、比小炒更省时间的那类木桶饭店。",
    coverLabel: "想吃正经米饭热菜，但别太折腾",
    heroGradient: "from-green-300 via-lime-300 to-yellow-200",
    mapPoint: {
      x: 37,
      y: 41,
      label: "松林路"
    },
    tags: ["正餐感更强", "午晚饭都稳", "性价比高"],
    scenes: ["quick-bite", "solo", "takeaway"],
    rating: 4.4,
    reviewCount: 90,
    communityVotes: {
      agree: 114,
      disagree: 10
    },
    signatureDishVotes: {
      agree: 77,
      disagree: 6
    },
    deals: [
      {
        title: "木桶饭学生套餐 21 元",
        detail: "加饭和例汤二选一，适合午饭快速解决。",
        validUntil: "本周日"
      }
    ],
    metrics: {
      costPerformance: 4.7,
      portion: 4.6,
      speed: 4.7,
      peakHours: "12:00 - 12:40"
    },
    aiSummary: {
      pros: ["热饭热菜更稳", "速度快", "预算友好"],
      cons: ["环境普通", "夜里不如烧烤有氛围"],
      goodFor: ["下课快吃", "一个人吃", "宿舍党外带"]
    }
  },
  {
    slug: "night-shift-home-dishes",
    name: "夜班小炒馆",
    campusId: "xilin",
    category: "家常炒菜",
    signatureDish: "小炒黄牛肉盖饭",
    averagePrice: 32,
    priceBand: "¥¥",
    distanceM: 470,
    openNow: false,
    status: "community-built",
    ownerClaimed: false,
    address: "西林大学城夜市支路 16 号",
    hours: "11:00 - 22:00",
    intro: "西林比较典型的家常小炒店，大家会拿它和夜市小炒比较锅气和口味稳定度。",
    coverLabel: "更家常、更稳定，不一定最炸但更耐吃",
    heroGradient: "from-amber-400 via-orange-300 to-rose-200",
    mapPoint: {
      x: 54,
      y: 58,
      label: "夜市支路"
    },
    tags: ["耐吃", "口味稳定", "更适合工作日"],
    scenes: ["quick-bite", "takeaway", "gathering"],
    rating: 4.3,
    reviewCount: 82,
    communityVotes: {
      agree: 101,
      disagree: 12
    },
    signatureDishVotes: {
      agree: 69,
      disagree: 7
    },
    deals: [
      {
        title: "工作日双人热菜餐 59 元",
        detail: "含牛肉、时蔬和主食，适合普通晚饭。",
        validUntil: "工作日"
      }
    ],
    metrics: {
      costPerformance: 4.5,
      portion: 4.7,
      speed: 4.1,
      peakHours: "18:00 - 19:10"
    },
    aiSummary: {
      pros: ["更稳定", "更像日常正餐", "适合连续吃"],
      cons: ["爆发力不如夜市小炒", "关门比夜宵店早"],
      goodFor: ["下课快吃", "宿舍党外带", "朋友聚餐"]
    }
  },
  {
    slug: "torch-mala-pot-house",
    name: "火把香锅社",
    campusId: "xilin",
    category: "麻辣香锅",
    signatureDish: "香辣肥肠香锅",
    averagePrice: 31,
    priceBand: "¥¥",
    distanceM: 510,
    openNow: true,
    status: "merchant-verified",
    ownerClaimed: true,
    address: "西林大学城西门后街 12 号",
    hours: "10:30 - 23:00",
    intro: "西林的香锅代表之一，学生常用它和小炒、烧烤比较谁更适合夜里解馋。",
    coverLabel: "夜里想吃重口热菜，香锅比烧烤更像一顿饭",
    heroGradient: "from-red-500 via-orange-400 to-yellow-300",
    mapPoint: {
      x: 59,
      y: 63,
      label: "西门后街"
    },
    tags: ["重口热菜", "夜里更像正餐", "拼单常见"],
    scenes: ["night-snack", "gathering", "takeaway"],
    rating: 4.5,
    reviewCount: 106,
    communityVotes: {
      agree: 136,
      disagree: 13
    },
    signatureDishVotes: {
      agree: 91,
      disagree: 7
    },
    deals: [
      {
        title: "香锅双拼夜宵餐 28 元起",
        detail: "晚课后两人拼单更常见。",
        validUntil: "每日 20 点后"
      }
    ],
    metrics: {
      costPerformance: 4.5,
      portion: 4.8,
      speed: 4.0,
      peakHours: "20:20 - 21:40"
    },
    aiSummary: {
      pros: ["重口解馋", "热菜更像正餐", "拼单更值"],
      cons: ["单人超预算概率高", "高峰时容易排队选菜"],
      goodFor: ["夜宵续命", "朋友聚餐", "宿舍党外带"]
    }
  }
];

const schoolIdByLegacyCampusId = {
  donghu: "donghu-tech",
  jiangwan: "jiangwan-normal",
  xilin: "xilin-media"
} as const;

const schoolLabelByLegacyCampusId = {
  donghu: "东湖理工大学片区",
  jiangwan: "江湾师范学院片区",
  xilin: "西林传媒学院片区"
} as const;

function normalizeAddress(address: string, legacyCampusId: keyof typeof schoolLabelByLegacyCampusId) {
  const normalizedCampus = `东湖大学城·${schoolLabelByLegacyCampusId[legacyCampusId]}`;

  return address
    .replace("东湖大学城", normalizedCampus)
    .replace("江湾大学城", normalizedCampus)
    .replace("西林大学城", normalizedCampus);
}

export const stores: Store[] = baseStores.map((store) => {
  const legacyCampusId = store.campusId as keyof typeof schoolIdByLegacyCampusId;

  return {
    ...store,
    campusId: "donghu",
    schoolId: schoolIdByLegacyCampusId[legacyCampusId],
    address: normalizeAddress(store.address, legacyCampusId)
  };
});
