import type { MessageBoardPost } from "@/types/domain";
import { stores } from "./stores";

const baseMessageBoardPosts: MessageBoardPost[] = [
  {
    id: "msg-001",
    storeSlug: "lantern-noodle-room",
    category: "建议",
    author: "东湖学生甲",
    content: "希望中午高峰能增加自助取餐号码牌，不然门口会有点堵。",
    agree: 36,
    disagree: 2,
    createdAt: "2026-03-09",
    merchantReply: "已在测试分流取餐架，这周会先在午高峰试运行。"
  },
  {
    id: "msg-002",
    storeSlug: "lantern-noodle-room",
    category: "夸夸",
    author: "晚课后回血组",
    content: "这家面真的很适合九点以后去，热汤和拌面都能迅速把人拉回来。",
    agree: 24,
    disagree: 1,
    createdAt: "2026-03-13"
  },
  {
    id: "msg-003",
    storeSlug: "rice-bowl-lab",
    category: "夸夸",
    author: "东湖预算管理大师",
    content: "月底很依赖这家，19.9 的活动对学生真的很友好，希望固定保留。",
    agree: 28,
    disagree: 1,
    createdAt: "2026-03-12"
  },
  {
    id: "msg-004",
    storeSlug: "rice-bowl-lab",
    category: "建议",
    author: "宿舍楼冲饭代表",
    content: "如果能把外带封口再稳一点就更好了，回宿舍不怕酱汁漏出来。",
    agree: 18,
    disagree: 1,
    createdAt: "2026-03-11"
  },
  {
    id: "msg-005",
    storeSlug: "moonlight-skewer-yard",
    category: "夸夸",
    author: "夜宵固定搭子",
    content: "鸡皮和豆皮卷一直很稳，夜里想聊天的时候去这家不会出错。",
    agree: 21,
    disagree: 1,
    createdAt: "2026-03-07"
  },
  {
    id: "msg-006",
    storeSlug: "moonlight-skewer-yard",
    category: "建议",
    author: "社团散场二队",
    content: "高峰时能不能把多人套餐写得更清楚一点，第一次点很容易问半天。",
    agree: 19,
    disagree: 0,
    createdAt: "2026-03-13",
    merchantReply: "本周会把套餐人数建议和分量说明补到店铺页。"
  },
  {
    id: "msg-007",
    storeSlug: "sesame-wonton-corner",
    category: "夸夸",
    author: "早八求生同学",
    content: "早课前去吃一碗小馄饨很稳，速度快而且不会太撑。",
    agree: 16,
    disagree: 0,
    createdAt: "2026-03-13"
  },
  {
    id: "msg-008",
    storeSlug: "sesame-wonton-corner",
    category: "提醒",
    author: "理科楼门口观察员",
    content: "早餐高峰座位基本靠抢，时间赶的话直接打包更稳。",
    agree: 14,
    disagree: 1,
    createdAt: "2026-03-10"
  },
  {
    id: "msg-009",
    storeSlug: "rooftop-curry-club",
    category: "夸夸",
    author: "不想吃重口的人",
    content: "咖喱的味道比较稳定，适合想换口味但又不想踩雷的时候。",
    agree: 15,
    disagree: 1,
    createdAt: "2026-03-12"
  },
  {
    id: "msg-010",
    storeSlug: "rooftop-curry-club",
    category: "提醒",
    author: "创意楼晚饭选手",
    content: "七点半之后热门口味会卖得很快，想吃猪排最好早点去。",
    agree: 13,
    disagree: 0,
    createdAt: "2026-03-11",
    merchantReply: "我们会把晚间售罄提醒同步到店铺页，避免大家白跑。"
  },
  {
    id: "msg-011",
    storeSlug: "river-side-soup",
    category: "建议",
    author: "江湾雨天常客",
    content: "可以把双人套餐的锅底口味写得更清楚一点，第一次点的人会犹豫。",
    agree: 17,
    disagree: 0,
    createdAt: "2026-03-08",
    merchantReply: "下周会在店铺页补全锅底说明，也会同步到门店海报。"
  },
  {
    id: "msg-012",
    storeSlug: "river-side-soup",
    category: "夸夸",
    author: "阴天就想吃热的",
    content: "番茄牛腩锅这学期几乎没失手过，天一凉就会想起这家。",
    agree: 20,
    disagree: 1,
    createdAt: "2026-03-12"
  },
  {
    id: "msg-013",
    storeSlug: "mint-date-kitchen",
    category: "提醒",
    author: "不想踩雷的人",
    content: "适合轻食胃口，想吃饱一点最好提前看菜单，不然会觉得分量偏轻。",
    agree: 14,
    disagree: 2,
    createdAt: "2026-03-06"
  },
  {
    id: "msg-014",
    storeSlug: "mint-date-kitchen",
    category: "吐槽",
    author: "散步去约饭的人",
    content: "环境确实不错，但如果两个人都很饿，最好再点一份小食，不然容易不够。",
    agree: 11,
    disagree: 1,
    createdAt: "2026-03-13"
  },
  {
    id: "msg-015",
    storeSlug: "riverside-bento-window",
    category: "夸夸",
    author: "江湾课间冲刺王",
    content: "从下单到拿走大概三四分钟，赶下一节课的时候很有安全感。",
    agree: 23,
    disagree: 0,
    createdAt: "2026-03-14"
  },
  {
    id: "msg-016",
    storeSlug: "riverside-bento-window",
    category: "建议",
    author: "宿舍北街居民",
    content: "希望双拼便当的口味牌再大一点，高峰时站远了看不清。",
    agree: 12,
    disagree: 0,
    createdAt: "2026-03-10",
    merchantReply: "本周会重新做更大的口味牌，也会在店铺页同步展示。"
  },
  {
    id: "msg-017",
    storeSlug: "pepper-claypot-rice",
    category: "夸夸",
    author: "锅巴死忠组",
    content: "锅巴真的香，晚上想吃点有满足感的，这家比食堂更容易想到。",
    agree: 18,
    disagree: 1,
    createdAt: "2026-03-12"
  },
  {
    id: "msg-018",
    storeSlug: "pepper-claypot-rice",
    category: "提醒",
    author: "江湾晚饭高峰受害者",
    content: "现做煲仔会等，赶时间别在六点半之后来，不然可能会着急。",
    agree: 15,
    disagree: 0,
    createdAt: "2026-03-11"
  },
  {
    id: "msg-019",
    storeSlug: "harbor-pasta-club",
    category: "夸夸",
    author: "河湾广场约饭组",
    content: "两个人慢慢吃很舒服，店里不吵，聊天氛围比大多数店都稳。",
    agree: 17,
    disagree: 1,
    createdAt: "2026-03-12"
  },
  {
    id: "msg-020",
    storeSlug: "harbor-pasta-club",
    category: "提醒",
    author: "江湾慢食派",
    content: "适合不赶时间的时候来，如果是下课后快速解决晚饭，这家不算最优先。",
    agree: 13,
    disagree: 0,
    createdAt: "2026-03-09",
    merchantReply: "我们会把用餐节奏和适合场景写得更清楚，帮助大家少犹豫。"
  },
  {
    id: "msg-021",
    storeSlug: "coal-fire-pot",
    category: "吐槽",
    author: "西林晚饭高峰受害者",
    content: "七点去真的太容易等位，建议想聚餐的同学提前二十分钟去占桌。",
    agree: 31,
    disagree: 1,
    createdAt: "2026-03-10",
    merchantReply: "已尝试在高峰时段增加翻台引导，后续会开放线上预排队。"
  },
  {
    id: "msg-022",
    storeSlug: "coal-fire-pot",
    category: "夸夸",
    author: "西林篮球队饭搭子",
    content: "三四个人去均摊下来真的很能打，锅包肉和大锅饭组合几乎没人翻车。",
    agree: 22,
    disagree: 1,
    createdAt: "2026-03-13"
  },
  {
    id: "msg-023",
    storeSlug: "late-night-congee-stop",
    category: "提醒",
    author: "胃不太好的同学",
    content: "海鲜粥适合现吃，外带回宿舍可能会有点腥，建议打包分开。",
    agree: 13,
    disagree: 0,
    createdAt: "2026-03-11"
  },
  {
    id: "msg-024",
    storeSlug: "late-night-congee-stop",
    category: "许愿",
    author: "图书馆闭馆小队",
    content: "如果能把炸物拼盘再多做两种口味，夜宵选择会更完整。",
    agree: 9,
    disagree: 1,
    createdAt: "2026-03-13"
  },
  {
    id: "msg-025",
    storeSlug: "wok-fried-rice-alley",
    category: "夸夸",
    author: "宿舍东门碳水党",
    content: "十几块吃一盒牛柳炒饭真的很稳，锅气出来那一下就知道不会差。",
    agree: 19,
    disagree: 1,
    createdAt: "2026-03-14"
  },
  {
    id: "msg-026",
    storeSlug: "wok-fried-rice-alley",
    category: "建议",
    author: "晚课回宿舍路过的人",
    content: "如果外带餐盒能更厚一点就好了，热饭拿太久会有点烫手。",
    agree: 12,
    disagree: 0,
    createdAt: "2026-03-09"
  },
  {
    id: "msg-027",
    storeSlug: "sweet-potato-noodle-stop",
    category: "提醒",
    author: "夜里想吃粉的人",
    content: "酸辣红薯粉的辣度不低，平时不怎么吃辣的人建议先点微辣。",
    agree: 10,
    disagree: 0,
    createdAt: "2026-03-12"
  },
  {
    id: "msg-028",
    storeSlug: "sweet-potato-noodle-stop",
    category: "夸夸",
    author: "图书馆门口夜宵派",
    content: "十点后还能吃到一碗热粉这点很有价值，回宿舍路上顺手就能解决。",
    agree: 11,
    disagree: 1,
    createdAt: "2026-03-13"
  },
  {
    id: "msg-029",
    storeSlug: "cheese-baked-rice-hub",
    category: "夸夸",
    author: "芝士拉丝观察员",
    content: "焗饭上来的卖相一直很稳，适合两个人约饭时想吃点更轻松的。",
    agree: 14,
    disagree: 1,
    createdAt: "2026-03-12"
  },
  {
    id: "msg-030",
    storeSlug: "cheese-baked-rice-hub",
    category: "建议",
    author: "商业街慢吃组",
    content: "如果能把出餐时间写在店铺页会更好，第一次来的人容易低估等待时间。",
    agree: 12,
    disagree: 0,
    createdAt: "2026-03-10",
    merchantReply: "会把焗饭类的平均等待时间补充到门店资料里。"
  }
];

const extraMessageBoardPosts: Omit<MessageBoardPost, "id">[] = [
  {
    storeSlug: "lantern-noodle-room",
    category: "提醒",
    author: "午饭冲刺队",
    content: "十二点前后打包单很多，堂食想快点拿面的话，备注别分装会更顺。",
    agree: 15,
    disagree: 1,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "lantern-noodle-room",
    category: "夸夸",
    author: "红汤死忠粉",
    content: "红汤底真的很香，不是纯辣的那种，面条煮得刚刚好，会继续来。",
    agree: 18,
    disagree: 0,
    createdAt: "2026-03-13"
  },
  {
    storeSlug: "rice-bowl-lab",
    category: "夸夸",
    author: "预算 25 守门员",
    content: "双拼盖饭加溏心蛋基本就够饱，外带回宿舍十分钟内口感也没掉太多。",
    agree: 16,
    disagree: 0,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "rice-bowl-lab",
    category: "建议",
    author: "南门干饭人",
    content: "如果能把热门口味的备货再多一点就更好了，有时候去晚了会卖完。",
    agree: 14,
    disagree: 0,
    createdAt: "2026-03-12"
  },
  {
    storeSlug: "moonlight-skewer-yard",
    category: "提醒",
    author: "周五后街观察员",
    content: "周五晚上后街会更挤，想坐里面聊天的话最好早点去，不然基本都在等位。",
    agree: 14,
    disagree: 0,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "moonlight-skewer-yard",
    category: "夸夸",
    author: "夜猫子烧烤党",
    content: "两点才关门真的很救命，串的种类也多，就是夜里人多了会吵一点。",
    agree: 16,
    disagree: 1,
    createdAt: "2026-03-13"
  },
  {
    storeSlug: "sesame-wonton-corner",
    category: "建议",
    author: "早八补给站",
    content: "如果能把拌面口味也直接写在门口牌子上就更好了，赶时间的人不用再问一轮。",
    agree: 12,
    disagree: 0,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "sesame-wonton-corner",
    category: "夸夸",
    author: "理科楼早读生",
    content: "早八前经常来，一碗小馄饨加个蛋，吃完正好去上课，很方便。",
    agree: 13,
    disagree: 0,
    createdAt: "2026-03-12"
  },
  {
    storeSlug: "rooftop-curry-club",
    category: "夸夸",
    author: "创意楼安静吃饭组",
    content: "厚蛋一直很稳定，带不太能吃辣的朋友来这里比很多店都更不容易翻车。",
    agree: 13,
    disagree: 1,
    createdAt: "2026-03-13"
  },
  {
    storeSlug: "rooftop-curry-club",
    category: "提醒",
    author: "咖喱爱好者",
    content: "咖喱饭的米饭质量很好，但是七点半后热门口味容易卖完，想吃的要早点。",
    agree: 11,
    disagree: 0,
    createdAt: "2026-03-11"
  },
  {
    storeSlug: "river-side-soup",
    category: "提醒",
    author: "砂锅外带试过的人",
    content: "番茄锅外带最好半小时内吃，回宿舍太久的话面和粉会比堂食软很多。",
    agree: 14,
    disagree: 0,
    createdAt: "2026-03-13"
  },
  {
    storeSlug: "river-side-soup",
    category: "夸夸",
    author: "江湾下雨天",
    content: "下雨天来吃砂锅真的很舒服，汤底浓郁，两个人点小锅刚刚好。",
    agree: 17,
    disagree: 0,
    createdAt: "2026-03-12"
  },
  {
    storeSlug: "mint-date-kitchen",
    category: "夸夸",
    author: "轻食约饭组",
    content: "一个人点轻食碗、另一个人点意面会比较刚好，适合胃口不同的两个人一起吃。",
    agree: 10,
    disagree: 1,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "mint-date-kitchen",
    category: "建议",
    author: "文创巷散步党",
    content: "如果出餐速度能再快一点就更好了，赶时间的话可能会有点着急。",
    agree: 9,
    disagree: 0,
    createdAt: "2026-03-11"
  },
  {
    storeSlug: "riverside-bento-window",
    category: "提醒",
    author: "午饭窗口观察员",
    content: "12:10 到 12:30 双拼选项最全，再晚一点热门口味就会被拿得差不多了。",
    agree: 13,
    disagree: 0,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "riverside-bento-window",
    category: "夸夸",
    author: "北街宿舍长",
    content: "经常一次性买好几个带回宿舍分，封口很稳，价格也合理。",
    agree: 15,
    disagree: 0,
    createdAt: "2026-03-12"
  },
  {
    storeSlug: "pepper-claypot-rice",
    category: "夸夸",
    author: "锅巴控 1 号",
    content: "锅巴控点腊味双拼几乎不会失望，端上来的香味就知道这锅饭不会太差。",
    agree: 15,
    disagree: 1,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "pepper-claypot-rice",
    category: "提醒",
    author: "二食堂外街居民",
    content: "现做需要等十分钟左右，赶时间的话最好提前下单或者错开高峰。",
    agree: 12,
    disagree: 0,
    createdAt: "2026-03-11"
  },
  {
    storeSlug: "harbor-pasta-club",
    category: "建议",
    author: "午间慢食派",
    content: "如果能补一个单人套餐会更适合中午来，不然一个人点意面加饮料还是会稍微贵一点。",
    agree: 11,
    disagree: 0,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "harbor-pasta-club",
    category: "夸夸",
    author: "江湾约会小队",
    content: "奶油培根意面很正宗，店里不吵，适合两个人慢慢吃慢慢聊。",
    agree: 13,
    disagree: 0,
    createdAt: "2026-03-10"
  },
  {
    storeSlug: "coal-fire-pot",
    category: "提醒",
    author: "西林三人饭搭子",
    content: "三个人点两菜一主食就差不多，第一次来别点太满，不然真的很容易剩。",
    agree: 16,
    disagree: 0,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "coal-fire-pot",
    category: "夸夸",
    author: "西林干饭王",
    content: "四五个人来吃最划算，菜量真的很大，锅包肉必点，米饭管够。",
    agree: 19,
    disagree: 0,
    createdAt: "2026-03-12"
  },
  {
    storeSlug: "late-night-congee-stop",
    category: "夸夸",
    author: "熬夜胃友好联盟",
    content: "白粥配小菜对熬夜后胃不舒服的人很友好，不想吃太重的时候很有存在感。",
    agree: 12,
    disagree: 0,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "late-night-congee-stop",
    category: "建议",
    author: "图书馆夜猫子",
    content: "如果炸物能再多几种选择就更好了，现在的小菜种类有点少。",
    agree: 8,
    disagree: 0,
    createdAt: "2026-03-11"
  },
  {
    storeSlug: "wok-fried-rice-alley",
    category: "提醒",
    author: "西林清淡派",
    content: "牛柳口味偏重，想吃清淡一点的话可以试青菜鸡丁那类，锅气也还在。",
    agree: 11,
    disagree: 0,
    createdAt: "2026-03-13"
  },
  {
    storeSlug: "wok-fried-rice-alley",
    category: "夸夸",
    author: "东门宿舍居民",
    content: "从宿舍走过去就几分钟，经常不知道吃什么的时候就来买一份。",
    agree: 13,
    disagree: 0,
    createdAt: "2026-03-10"
  },
  {
    storeSlug: "sweet-potato-noodle-stop",
    category: "建议",
    author: "夜里不太能吃辣的人",
    content: "如果能补一个不辣版本会更常来，夜里想吃带汤的但不想被辣醒的人不少。",
    agree: 9,
    disagree: 1,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "sweet-potato-noodle-stop",
    category: "夸夸",
    author: "图书馆北路吃货",
    content: "十一点多还能吃到一碗热粉很幸福，酸辣度刚好，就是店面小了一点。",
    agree: 11,
    disagree: 0,
    createdAt: "2026-03-11"
  },
  {
    storeSlug: "cheese-baked-rice-hub",
    category: "夸夸",
    author: "芝士套餐观察员",
    content: "双人套餐的小食比想象中扎实，两个人慢慢吃不会觉得空，适合轻松约饭。",
    agree: 11,
    disagree: 0,
    createdAt: "2026-03-13"
  },
  {
    storeSlug: "cheese-baked-rice-hub",
    category: "提醒",
    author: "芝士控一号",
    content: "出餐要等十五分钟左右，赶时间的话最好提前下单。",
    agree: 10,
    disagree: 0,
    createdAt: "2026-03-10"
  },
  {
    storeSlug: "wok-classroom-canteen",
    category: "夸夸",
    author: "教工路下课后",
    content: "两个人点一荤一素再配米饭刚刚好，终于有一家不是盖饭、而是真的能吃热菜的晚饭店。",
    agree: 18,
    disagree: 1,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "wok-classroom-canteen",
    category: "建议",
    author: "东湖热菜刚需组",
    content: "如果能把单人小炒套餐也写得更清楚就好了，现在第一次来会担心是不是只能多人点。",
    agree: 14,
    disagree: 0,
    createdAt: "2026-03-13",
    merchantReply: "这周会把单人现炒套餐和双人套餐都补到店铺页，减少大家犹豫。"
  },
  {
    storeSlug: "harbor-stir-fry-table",
    category: "夸夸",
    author: "河岸新街干饭人",
    content: "酸汤肥牛和手撕包菜很下饭，两个人点一套会比点意面更像是在正经吃晚饭。",
    agree: 14,
    disagree: 1,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "harbor-stir-fry-table",
    category: "提醒",
    author: "江湾热菜晚饭组",
    content: "饭点现炒出菜会慢一点，赶时间别把它当快餐，但想吃热菜的话还是值得等。",
    agree: 11,
    disagree: 0,
    createdAt: "2026-03-13"
  },
  {
    storeSlug: "night-market-wok-house",
    category: "夸夸",
    author: "后街小队",
    content: "夜里还能吃到热菜正餐真的很有价值，比只有炒饭和粥的选择完整太多了。",
    agree: 17,
    disagree: 1,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "night-market-wok-house",
    category: "建议",
    author: "西林夜课后热菜派",
    content: "如果能把辣度和配菜说明再写清楚一点会更好，第一次点辣子鸡的人还是会先问一轮。",
    agree: 10,
    disagree: 0,
    createdAt: "2026-03-14",
    merchantReply: "会把辣度、配菜和单双人推荐都补到店铺页，夜里点餐会更直接。"
  },
  {
    storeSlug: "south-gate-spice-pot",
    category: "夸夸",
    author: "东湖香锅爱好者",
    content: "香锅味道很正，配菜选择也多，两个人点两荤两素刚刚好，会再来。",
    agree: 15,
    disagree: 0,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "south-gate-spice-pot",
    category: "提醒",
    author: "南门二街居民",
    content: "可以选辣度很友好，外带回宿舍拌饭吃很爽，就是汤汁有点多要小心。",
    agree: 12,
    disagree: 0,
    createdAt: "2026-03-12"
  },
  {
    storeSlug: "bay-wood-bucket-rice",
    category: "夸夸",
    author: "江湾干饭人",
    content: "木桶饭出餐真的快，赶时间的时候很友好，分量也够，米饭热乎的。",
    agree: 14,
    disagree: 0,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "bay-wood-bucket-rice",
    category: "建议",
    author: "南街宿舍党",
    content: "如果能把热门浇头的备货再多一点就更好了，有时候去晚了会卖完。",
    agree: 11,
    disagree: 0,
    createdAt: "2026-03-11"
  },
  {
    storeSlug: "northeast-iron-pot-house",
    category: "夸夸",
    author: "西林东北菜爱好者",
    content: "锅包肉做得很正宗，酸甜度刚好，菜量真的很大，三四个人来吃最划算。",
    agree: 17,
    disagree: 0,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "northeast-iron-pot-house",
    category: "提醒",
    author: "商业街聚餐组",
    content: "菜量真的很大，两个人点一个主菜加主食就差不多了，不要点太多。",
    agree: 14,
    disagree: 0,
    createdAt: "2026-03-12"
  },
  {
    storeSlug: "ember-bbq-station",
    category: "夸夸",
    author: "东湖夜宵党",
    content: "烧烤味道很正，肉串也大，就是夜里人多会吵，但这就是夜宵的氛围嘛。",
    agree: 15,
    disagree: 1,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "ember-bbq-station",
    category: "提醒",
    author: "东门夜猫子",
    content: "周五周六夜里人会很多，想坐里面最好早点去，或者选择外带。",
    agree: 13,
    disagree: 0,
    createdAt: "2026-03-11"
  },
  {
    storeSlug: "classroom-wood-bucket-rice",
    category: "夸夸",
    author: "教学楼干饭王",
    content: "课间十分钟都能来得及吃一顿，离教学楼近就是方便，米饭也是热乎的。",
    agree: 13,
    disagree: 0,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "classroom-wood-bucket-rice",
    category: "建议",
    author: "北侧小食街常客",
    content: "如果能把口味牌再大一点就更好了，站远了有点看不清。",
    agree: 9,
    disagree: 0,
    createdAt: "2026-03-12"
  },
  {
    storeSlug: "dorm-lane-home-wok",
    category: "夸夸",
    author: "宿舍后街居民",
    content: "口味比较家常，不会太油太咸，经常和室友一起来，是宿舍区的食堂替代品。",
    agree: 12,
    disagree: 0,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "dorm-lane-home-wok",
    category: "提醒",
    author: "东湖家常派",
    content: "外带盒子很结实，回宿舍吃也不会洒，菜量够两个人分着吃。",
    agree: 10,
    disagree: 0,
    createdAt: "2026-03-11"
  },
  {
    storeSlug: "chili-mix-pot-lab",
    category: "夸夸",
    author: "后街香锅控",
    content: "藤椒味的香锅很有特色，不是纯辣，两个人拼单吃很爽，会再来。",
    agree: 14,
    disagree: 0,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "chili-mix-pot-lab",
    category: "提醒",
    author: "东湖重口党",
    content: "十一点多还能吃到香锅很幸福，藤椒味道很正，配菜选择也很多。",
    agree: 11,
    disagree: 0,
    createdAt: "2026-03-12"
  },
  {
    storeSlug: "river-breeze-skewer-club",
    category: "夸夸",
    author: "江湾河岸夜宵组",
    content: "坐在河边吃烧烤很舒服，串的味道也稳，就是价格比后街略高一点。",
    agree: 13,
    disagree: 0,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "river-breeze-skewer-club",
    category: "建议",
    author: "河岸夜食街常客",
    content: "如果出餐速度能再快一点就更好了，夜里饿了等得有点着急。",
    agree: 10,
    disagree: 0,
    createdAt: "2026-03-11"
  },
  {
    storeSlug: "quay-wood-bucket-rice",
    category: "夸夸",
    author: "河岸步道干饭人",
    content: "从教学楼走过来就几分钟，出餐也快，是课间解决午饭的好选择。",
    agree: 12,
    disagree: 0,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "quay-wood-bucket-rice",
    category: "提醒",
    author: "江湾午休族",
    content: "十二点前后人会很多，想快点吃上的话最好十一点半就去。",
    agree: 10,
    disagree: 0,
    createdAt: "2026-03-12"
  },
  {
    storeSlug: "canal-home-dish-canteen",
    category: "夸夸",
    author: "运河支路居民",
    content: "口味比较家常，不会太咸太油，工作日不知道吃什么的时候就会来这边。",
    agree: 11,
    disagree: 0,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "canal-home-dish-canteen",
    category: "建议",
    author: "江湾家常派",
    content: "如果能把外卖包装再改进一下就更好了，现在有时候会洒。",
    agree: 8,
    disagree: 0,
    createdAt: "2026-03-11"
  },
  {
    storeSlug: "harbor-mala-pot-house",
    category: "夸夸",
    author: "港湾路香锅爱好者",
    content: "香锅味道很好，香麻比例刚好，辣度也可以选，两个人拼单吃很爽。",
    agree: 13,
    disagree: 0,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "harbor-mala-pot-house",
    category: "提醒",
    author: "江湾重口党",
    content: "十点多还能吃到香锅很幸福，配菜选择多，拌饭吃很爽。",
    agree: 10,
    disagree: 0,
    createdAt: "2026-03-12"
  },
  {
    storeSlug: "west-gate-bbq-yard",
    category: "夸夸",
    author: "西门夜宵党",
    content: "价格比月亮串场便宜一些，味道也不错，就是环境一般，但夜宵要什么环境呢。",
    agree: 14,
    disagree: 1,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "west-gate-bbq-yard",
    category: "提醒",
    author: "西门食街居民",
    content: "夜里人多会吵，想安静聊天的话建议早点去或者选择其他店。",
    agree: 11,
    disagree: 0,
    createdAt: "2026-03-11"
  },
  {
    storeSlug: "pine-wood-bucket-kitchen",
    category: "夸夸",
    author: "松林路干饭人",
    content: "木桶饭出餐很快，米饭热乎的，菜量也够，是附近常来的店。",
    agree: 12,
    disagree: 0,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "pine-wood-bucket-kitchen",
    category: "建议",
    author: "西林常住民",
    content: "如果能把口味选择再多一点就更好了，现在有点容易吃腻。",
    agree: 8,
    disagree: 0,
    createdAt: "2026-03-12"
  },
  {
    storeSlug: "night-shift-home-dishes",
    category: "夸夸",
    author: "夜市支路居民",
    content: "口味比较稳定，不会太咸太油，工作日不知道吃什么的时候就会来这边。",
    agree: 10,
    disagree: 0,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "night-shift-home-dishes",
    category: "提醒",
    author: "西林家常派",
    content: "十点就关门了，夜宵的话要早点去，不然会吃不上。",
    agree: 9,
    disagree: 0,
    createdAt: "2026-03-11"
  },
  {
    storeSlug: "torch-mala-pot-house",
    category: "夸夸",
    author: "西门后街香锅控",
    content: "香锅味道很正，辣度够，配菜也多，两个人拼单吃很爽，会再来。",
    agree: 13,
    disagree: 0,
    createdAt: "2026-03-14"
  },
  {
    storeSlug: "torch-mala-pot-house",
    category: "建议",
    author: "西林重口党",
    content: "如果能把不辣的选项也增加一点就更好了，不是所有人都能吃很辣。",
    agree: 9,
    disagree: 0,
    createdAt: "2026-03-12"
  }
];

function isDefined<T>(value: T | null): value is T {
  return value !== null;
}

function buildGeneratedReminder(storeSlug: string): Omit<MessageBoardPost, "id"> | null {
  const store = stores.find((item) => item.slug === storeSlug);

  if (!store) {
    return null;
  }

  const firstScene = store.scenes[0];
  const sceneHint =
    firstScene === "quick-bite"
      ? "赶时间的话最好错开最挤的十几分钟"
      : firstScene === "night-snack"
        ? "夜里去更有存在感，但高峰也会更明显"
        : firstScene === "takeaway"
          ? "打包会比堂食更稳"
          : "第一次去前先看下招牌和适合场景会更省心";

  return {
    storeSlug: store.slug,
    category: "提醒" as const,
    author: `${store.name} 路过同学`,
    content: `${sceneHint}，${store.category}这类店在 ${store.metrics.peakHours} 前后通常最容易出现排队或等待。`,
    agree: Math.max(Math.round(store.communityVotes.agree / 20), 8),
    disagree: Math.max(Math.round(store.communityVotes.disagree / 12), 0),
    createdAt: "2026-03-14"
  };
}

function buildGeneratedPraise(storeSlug: string): Omit<MessageBoardPost, "id"> | null {
  const store = stores.find((item) => item.slug === storeSlug);

  if (!store) {
    return null;
  }

  return {
    storeSlug: store.slug,
    category: "夸夸" as const,
    author: `${store.name} 常客`,
    content: `${store.signatureDish} 这道基本能代表这家店的稳定水准，${store.tags[0]}这点也和实际体验比较一致。`,
    agree: Math.max(Math.round(store.signatureDishVotes.agree / 14), 9),
    disagree: Math.max(Math.round(store.signatureDishVotes.disagree / 10), 0),
    createdAt: "2026-03-13"
  };
}

const generatedMessageBoardPosts: Omit<MessageBoardPost, "id">[] = stores.flatMap((store) =>
  [buildGeneratedReminder(store.slug), buildGeneratedPraise(store.slug)].filter(isDefined)
);

const allMessageBoardPosts: Omit<MessageBoardPost, "id">[] = [
  ...baseMessageBoardPosts,
  ...extraMessageBoardPosts,
  ...generatedMessageBoardPosts
];

export const messageBoardPosts: MessageBoardPost[] = allMessageBoardPosts.map((post, index) => ({
  ...post,
  id: `msg-${String(index + 1).padStart(3, "0")}`
}));
