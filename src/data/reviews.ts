import type { Review } from "@/types/domain";
import { getSceneLabel } from "@/lib/display";
import { stores } from "./stores";

const baseReviews: Review[] = [
  {
    id: "rv-001",
    storeSlug: "lantern-noodle-room",
    author: "阿园",
    scene: "下课快吃",
    tags: ["出餐快", "辣得过瘾", "面量足"],
    comment: "四分钟上面，老师刚下课那波冲过去也能很快吃上，适合赶实验前垫肚子。",
    consumed: true,
    createdAt: "2026-03-10",
    helpful: 29,
    images: ["热拌面", "砂锅豆腐"]
  },
  {
    id: "rv-002",
    storeSlug: "lantern-noodle-room",
    author: "东湖夜读生",
    scene: "夜宵续命",
    tags: ["热乎", "出餐稳", "回头率高"],
    comment: "九点半以后去也还能吃到一碗热面，对晚课后的人真的很友好。",
    consumed: true,
    createdAt: "2026-03-13",
    helpful: 18,
    images: ["红汤双拼面"]
  },
  {
    id: "rv-003",
    storeSlug: "rice-bowl-lab",
    author: "宿舍楼 3 层",
    scene: "宿舍党外带",
    tags: ["外带稳", "酱汁足", "性价比高"],
    comment: "外带回宿舍十分钟以内口感还不错，加饭真的很顶，适合月底预算紧的时候。",
    consumed: true,
    createdAt: "2026-03-12",
    helpful: 23,
    images: ["鸡排盖饭"]
  },
  {
    id: "rv-004",
    storeSlug: "rice-bowl-lab",
    author: "午饭不想纠结的人",
    scene: "下课快吃",
    tags: ["价格稳", "加饭友好", "排队可控"],
    comment: "中午高峰会排一点，但整体推进得很快，预算 25 内很难挑出更稳的。",
    consumed: true,
    createdAt: "2026-03-09",
    helpful: 17,
    images: ["双拼盖饭"]
  },
  {
    id: "rv-005",
    storeSlug: "moonlight-skewer-yard",
    author: "社团收工组",
    scene: "夜宵续命",
    tags: ["适合聚餐", "氛围好", "出餐略慢"],
    comment: "十一点之后去最热闹，聊天很舒服，但高峰时串要等等，建议先下单再找座位。",
    consumed: true,
    createdAt: "2026-03-08",
    helpful: 18,
    images: ["烤串拼盘"]
  },
  {
    id: "rv-006",
    storeSlug: "moonlight-skewer-yard",
    author: "后街聊天局",
    scene: "朋友聚餐",
    tags: ["氛围在线", "多人合适", "预算略高"],
    comment: "两三个人均摊会舒服很多，适合不着急散场的时候继续坐一会儿。",
    consumed: true,
    createdAt: "2026-03-12",
    helpful: 16,
    images: ["豆皮卷", "鸡皮签"]
  },
  {
    id: "rv-007",
    storeSlug: "sesame-wonton-corner",
    author: "早八逃生舱",
    scene: "下课快吃",
    tags: ["离教学楼近", "速度快", "不贵"],
    comment: "早课前最常去的一家，馄饨汤口很顺，十分钟内能吃完并撤离。",
    consumed: true,
    createdAt: "2026-03-13",
    helpful: 14,
    images: ["小馄饨", "茶叶蛋"]
  },
  {
    id: "rv-008",
    storeSlug: "sesame-wonton-corner",
    author: "理科楼一层",
    scene: "一个人吃",
    tags: ["胃舒服", "分量适中", "座位少"],
    comment: "适合胃口不大的时候，一个人去不会有压力，就是店里位子真的不多。",
    consumed: true,
    createdAt: "2026-03-10",
    helpful: 11,
    images: ["麻酱馄饨"]
  },
  {
    id: "rv-009",
    storeSlug: "rooftop-curry-club",
    author: "创意楼下课党",
    scene: "约会不踩雷",
    tags: ["环境舒服", "口味稳", "闭店早"],
    comment: "咖喱和厚蛋卖相都不错，适合两个人安静吃顿饭，但最好别拖到太晚。",
    consumed: true,
    createdAt: "2026-03-11",
    helpful: 13,
    images: ["炸猪排咖喱"]
  },
  {
    id: "rv-010",
    storeSlug: "rooftop-curry-club",
    author: "不想再吃重口的人",
    scene: "一个人吃",
    tags: ["换口味", "米饭扎实", "售罄快"],
    comment: "适合想换换口味的时候来，猪排咖喱比较稳，就是晚一点容易卖完。",
    consumed: true,
    createdAt: "2026-03-08",
    helpful: 10,
    images: ["厚蛋咖喱饭"]
  },
  {
    id: "rv-011",
    storeSlug: "river-side-soup",
    author: "小常",
    scene: "一个人吃",
    tags: ["热乎", "适合雨天", "双人套餐值"],
    comment: "一个人点小锅刚刚好，天气冷的时候几乎没有失手过。",
    consumed: true,
    createdAt: "2026-03-06",
    helpful: 14,
    images: ["番茄牛腩锅"]
  },
  {
    id: "rv-012",
    storeSlug: "river-side-soup",
    author: "江湾晚饭备选一号",
    scene: "朋友聚餐",
    tags: ["热锅稳", "份量足", "高峰会等"],
    comment: "两个人点套餐刚好，汤底挺稳，缺点就是饭点现煮会等一会儿。",
    consumed: true,
    createdAt: "2026-03-12",
    helpful: 19,
    images: ["双人砂锅套餐"]
  },
  {
    id: "rv-013",
    storeSlug: "mint-date-kitchen",
    author: "江湾晚风",
    scene: "约会不踩雷",
    tags: ["环境干净", "安静", "分量偏轻"],
    comment: "聊天环境很稳，适合两个人慢慢吃，不过食量大的人建议再加一份小食。",
    consumed: true,
    createdAt: "2026-03-05",
    helpful: 12,
    images: ["意面", "沙拉"]
  },
  {
    id: "rv-014",
    storeSlug: "mint-date-kitchen",
    author: "文创巷午后组",
    scene: "一个人吃",
    tags: ["清爽", "安静", "价格偏高"],
    comment: "不想吃太油的时候会来，菜和意面都算清爽，但预算不适合天天吃。",
    consumed: true,
    createdAt: "2026-03-11",
    helpful: 9,
    images: ["鸡胸意面"]
  },
  {
    id: "rv-015",
    storeSlug: "riverside-bento-window",
    author: "赶课的江湾人",
    scene: "下课快吃",
    tags: ["拿了就走", "双拼值", "排队快"],
    comment: "课间买便当真的很省心，窗口流程很顺，鸡腿双拼基本不会出错。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 21,
    images: ["双拼便当"]
  },
  {
    id: "rv-016",
    storeSlug: "riverside-bento-window",
    author: "北街回宿舍选手",
    scene: "宿舍党外带",
    tags: ["封口稳", "份量够", "价格稳"],
    comment: "外带十分钟内口感还行，回宿舍直接吃刚刚好，适合不想在店里坐。",
    consumed: true,
    createdAt: "2026-03-10",
    helpful: 15,
    images: ["照烧鸡腿便当"]
  },
  {
    id: "rv-017",
    storeSlug: "pepper-claypot-rice",
    author: "锅巴狂热份子",
    scene: "一个人吃",
    tags: ["锅巴香", "满足感强", "需要等"],
    comment: "腊肠滑鸡的锅巴很香，一个人吃也会很满足，就是现做要留点时间。",
    consumed: true,
    createdAt: "2026-03-12",
    helpful: 16,
    images: ["煲仔饭", "窝蛋"]
  },
  {
    id: "rv-018",
    storeSlug: "pepper-claypot-rice",
    author: "雨天只想吃热饭",
    scene: "夜宵续命",
    tags: ["热乎", "锅底香", "高峰会慢"],
    comment: "晚课后去吃一锅热饭很舒服，但如果赶时间，别把它当成快餐。",
    consumed: true,
    createdAt: "2026-03-09",
    helpful: 12,
    images: ["滑鸡煲仔饭"]
  },
  {
    id: "rv-019",
    storeSlug: "harbor-pasta-club",
    author: "河湾广场散步队",
    scene: "约会不踩雷",
    tags: ["环境稳", "聊天舒服", "价格偏高"],
    comment: "两个人慢慢吃很舒服，店里不会太吵，但人均预算明显比普通晚饭高一点。",
    consumed: true,
    createdAt: "2026-03-12",
    helpful: 11,
    images: ["奶油培根意面"]
  },
  {
    id: "rv-020",
    storeSlug: "harbor-pasta-club",
    author: "江湾慢食派",
    scene: "朋友聚餐",
    tags: ["小聚合适", "出餐稳定", "不适合赶时间"],
    comment: "适合两三个人慢慢吃，不太适合下课后快速解决一顿饭。",
    consumed: true,
    createdAt: "2026-03-08",
    helpful: 8,
    images: ["意面套餐"]
  },
  {
    id: "rv-021",
    storeSlug: "coal-fire-pot",
    author: "篮球队聚餐组",
    scene: "朋友聚餐",
    tags: ["锅气足", "份量大", "等位明显"],
    comment: "三四个人去最合适，菜量够，米饭管够，唯一问题是晚饭点排队比较真。",
    consumed: true,
    createdAt: "2026-03-11",
    helpful: 25,
    images: ["锅包肉", "大锅饭"]
  },
  {
    id: "rv-022",
    storeSlug: "coal-fire-pot",
    author: "重口晚饭联盟",
    scene: "夜宵续命",
    tags: ["下饭", "适合多人", "单人不划算"],
    comment: "夜里想吃点重口的很容易想到这家，但最好还是两三个人一起去更合适。",
    consumed: true,
    createdAt: "2026-03-13",
    helpful: 14,
    images: ["土豆炖牛腩"]
  },
  {
    id: "rv-023",
    storeSlug: "late-night-congee-stop",
    author: "图书馆 24h 选手",
    scene: "夜宵续命",
    tags: ["胃舒服", "宿舍近", "新店待观察"],
    comment: "熬夜后喝热粥很救命，炸物中规中矩，属于可以继续观察的新店。",
    consumed: false,
    createdAt: "2026-03-09",
    helpful: 11,
    images: ["海鲜粥"]
  },
  {
    id: "rv-024",
    storeSlug: "late-night-congee-stop",
    author: "北门夜跑后",
    scene: "一个人吃",
    tags: ["热乎", "离宿舍近", "堂食一般"],
    comment: "一个人夜里回来顺路喝碗粥很合适，坐店里一般，但外带很方便。",
    consumed: true,
    createdAt: "2026-03-13",
    helpful: 9,
    images: ["海鲜粥", "炸鸡块"]
  },
  {
    id: "rv-025",
    storeSlug: "wok-fried-rice-alley",
    author: "宿舍东门炒饭党",
    scene: "下课快吃",
    tags: ["锅气足", "便宜", "速度快"],
    comment: "黑椒牛柳炒饭拿到手就很香，十几块的满足感很高，适合忙的时候直接解决。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 20,
    images: ["黑椒牛柳炒饭"]
  },
  {
    id: "rv-026",
    storeSlug: "wok-fried-rice-alley",
    author: "西林月底守门员",
    scene: "宿舍党外带",
    tags: ["便宜", "分量够", "偏油"],
    comment: "外带回宿舍也不容易难吃，唯一要注意的是整体偏油，适合重口的时候。",
    consumed: true,
    createdAt: "2026-03-10",
    helpful: 13,
    images: ["双拼炒饭"]
  },
  {
    id: "rv-027",
    storeSlug: "sweet-potato-noodle-stop",
    author: "图书馆楼下热汤派",
    scene: "夜宵续命",
    tags: ["酸辣开胃", "夜里还开", "评价少"],
    comment: "十点以后还能吃到一碗带汤的粉很有价值，味道挺冲，但新店还需要继续观察。",
    consumed: true,
    createdAt: "2026-03-12",
    helpful: 10,
    images: ["酸辣红薯粉"]
  },
  {
    id: "rv-028",
    storeSlug: "sweet-potato-noodle-stop",
    author: "夜课后想吃辣的人",
    scene: "一个人吃",
    tags: ["单人友好", "辣度明显", "位置不大"],
    comment: "适合一个人去快速吃完走，辣度比想象中高，第一次点建议收一点。",
    consumed: true,
    createdAt: "2026-03-09",
    helpful: 8,
    images: ["红薯粉", "鸭血粉丝"]
  },
  {
    id: "rv-029",
    storeSlug: "cheese-baked-rice-hub",
    author: "商业街芝士控",
    scene: "约会不踩雷",
    tags: ["芝士稳", "氛围轻松", "出餐慢"],
    comment: "焗饭的卖相和口味都挺稳，适合轻松约饭，不过最好别太赶时间。",
    consumed: true,
    createdAt: "2026-03-11",
    helpful: 12,
    images: ["鸡肉焗饭"]
  },
  {
    id: "rv-030",
    storeSlug: "cheese-baked-rice-hub",
    author: "两个人慢吃组",
    scene: "朋友聚餐",
    tags: ["适合分享", "小食够用", "闭店早"],
    comment: "两个人点套餐挺合适，吃得慢一点也不会尴尬，但八点后就别想着再去慢慢坐了。",
    consumed: true,
    createdAt: "2026-03-08",
    helpful: 9,
    images: ["焗饭套餐", "小食拼盘"]
  }
];

const extraReviews: Omit<Review, "id">[] = [
  {
    storeSlug: "lantern-noodle-room",
    author: "实验课缝隙吃饭的人",
    scene: "宿舍党外带",
    tags: ["打包稳", "热得快", "重口满足"],
    comment: "打包回宿舍十分钟以内不会太坨，辣油分开装的话口感会更稳一点。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 12,
    images: ["外带双拼面", "豆浆"]
  },
  {
    storeSlug: "lantern-noodle-room",
    author: "红汤爱好者",
    scene: "一个人吃",
    tags: ["辣度稳", "汤头浓", "面条劲道"],
    comment: "红汤底真的很香，不是纯辣的那种，面条煮得刚刚好，不会软塌塌的。",
    consumed: true,
    createdAt: "2026-03-11",
    helpful: 15,
    images: ["红汤拌面"]
  },
  {
    storeSlug: "rice-bowl-lab",
    author: "月底饭票守门员",
    scene: "一个人吃",
    tags: ["预算友好", "加蛋更稳", "不容易踩雷"],
    comment: "一个人吃最省心的就是这家，双拼盖饭加个蛋基本就够一顿，而且很少失手。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 14,
    images: ["双拼盖饭", "溏心蛋"]
  },
  {
    storeSlug: "rice-bowl-lab",
    author: "南门干饭人",
    scene: "下课快吃",
    tags: ["出餐快", "酱汁足", "米饭好"],
    comment: "米饭质量比同价位的好很多，酱汁给得也够，拌开吃很满足。",
    consumed: true,
    createdAt: "2026-03-10",
    helpful: 11,
    images: ["鸡排盖饭"]
  },
  {
    storeSlug: "moonlight-skewer-yard",
    author: "周末后街散场组",
    scene: "约会不踩雷",
    tags: ["氛围热闹", "适合慢慢吃", "高峰拥挤"],
    comment: "两个人想找个热闹点又不至于太尴尬的地方，这家挺合适，就是周末真的会挤。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 11,
    images: ["夜宵拼盘", "豆皮卷"]
  },
  {
    storeSlug: "moonlight-skewer-yard",
    author: "后街夜猫子",
    scene: "夜宵续命",
    tags: ["营业晚", "种类多", "适合小聚"],
    comment: "两点才关门真的很救命，串的种类也多，就是夜里人多了会吵一点。",
    consumed: true,
    createdAt: "2026-03-11",
    helpful: 13,
    images: ["烤串拼盘"]
  },
  {
    storeSlug: "sesame-wonton-corner",
    author: "晚课后不想吃太重的人",
    scene: "宿舍党外带",
    tags: ["胃舒服", "打包快", "价格低"],
    comment: "晚课后不想吃太重的时候会直接打包一份馄饨，回宿舍也还挺稳。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 9,
    images: ["外带馄饨"]
  },
  {
    storeSlug: "sesame-wonton-corner",
    author: "理科楼早读生",
    scene: "下课快吃",
    tags: ["早餐稳", "离得近", "热乎"],
    comment: "早八前经常来，一碗小馄饨加个蛋，吃完正好去上课，很方便。",
    consumed: true,
    createdAt: "2026-03-12",
    helpful: 10,
    images: ["小馄饨", "茶叶蛋"]
  },
  {
    storeSlug: "rooftop-curry-club",
    author: "不爱重口的朋友",
    scene: "朋友聚餐",
    tags: ["口味稳", "照片好看", "偏早关门"],
    comment: "两三个人一起去比一个人更合适，口味都比较稳，适合带第一次来的同学吃。",
    consumed: true,
    createdAt: "2026-03-13",
    helpful: 10,
    images: ["咖喱套餐", "厚蛋"]
  },
  {
    storeSlug: "rooftop-curry-club",
    author: "创意楼午休族",
    scene: "一个人吃",
    tags: ["环境安静", "咖喱浓", "适合换口味"],
    comment: "中午来吃咖喱很放松，不会像食堂那么吵，咖喱味道也很正。",
    consumed: true,
    createdAt: "2026-03-09",
    helpful: 9,
    images: ["猪排咖喱"]
  },
  {
    storeSlug: "river-side-soup",
    author: "宿舍回去想吃热的",
    scene: "宿舍党外带",
    tags: ["热乎", "份量足", "带汤要快吃"],
    comment: "外带回宿舍也挺有满足感，但最好别拖太久，锅底和面会明显更适合趁热吃。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 13,
    images: ["番茄锅外带"]
  },
  {
    storeSlug: "river-side-soup",
    author: "江湾下雨天",
    scene: "朋友聚餐",
    tags: ["雨天绝配", "汤底好", "适合两人"],
    comment: "下雨天来吃砂锅真的很舒服，汤底浓郁，两个人点小锅刚刚好。",
    consumed: true,
    createdAt: "2026-03-10",
    helpful: 16,
    images: ["番茄牛腩砂锅"]
  },
  {
    storeSlug: "mint-date-kitchen",
    author: "江湾清爽派",
    scene: "朋友聚餐",
    tags: ["安静", "清爽", "食量大要加点"],
    comment: "适合两个人都不想吃太油的时候来，小聚很舒服，但男生食量大最好再补一份小食。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 8,
    images: ["轻食碗", "意面"]
  },
  {
    storeSlug: "mint-date-kitchen",
    author: "文创巷散步党",
    scene: "约会不踩雷",
    tags: ["环境好", "适合拍照", "口味清淡"],
    comment: "店面装修很好看，适合约会拍照，菜品也是清淡路线，不会太油腻。",
    consumed: true,
    createdAt: "2026-03-11",
    helpful: 10,
    images: ["意面", "沙拉"]
  },
  {
    storeSlug: "riverside-bento-window",
    author: "下午连堂求生人",
    scene: "一个人吃",
    tags: ["拿了就走", "口味稳定", "口味牌重要"],
    comment: "连堂之间去拿便当真的很省事，窗口流程顺的话比食堂档口更节省时间。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 13,
    images: ["双拼便当窗口"]
  },
  {
    storeSlug: "riverside-bento-window",
    author: "北街宿舍长",
    scene: "宿舍党外带",
    tags: ["外带稳", "分量足", "性价比高"],
    comment: "经常一次性买好几个带回宿舍分，封口很稳，价格也合理。",
    consumed: true,
    createdAt: "2026-03-12",
    helpful: 11,
    images: ["照烧鸡腿便当"]
  },
  {
    storeSlug: "pepper-claypot-rice",
    author: "晚饭想吃热饭的人",
    scene: "朋友聚餐",
    tags: ["锅巴香", "满足感强", "需要留时间"],
    comment: "两个人都想吃点热的又不想太贵的时候挺合适，只要提前接受现做会等。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 11,
    images: ["腊味双拼", "锅巴"]
  },
  {
    storeSlug: "pepper-claypot-rice",
    author: "二食堂外街居民",
    scene: "一个人吃",
    tags: ["锅巴脆", "热乎", "单人友好"],
    comment: "一个人来吃也很自在，锅巴真的脆，就是现做需要等个十分钟左右。",
    consumed: true,
    createdAt: "2026-03-11",
    helpful: 10,
    images: ["煲仔饭"]
  },
  {
    storeSlug: "harbor-pasta-club",
    author: "河湾商圈慢食派",
    scene: "一个人吃",
    tags: ["环境好", "适合慢慢吃", "中午略贵"],
    comment: "一个人来吃也不会尴尬，但更适合不赶时间的时候来，午饭快吃不太划算。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 7,
    images: ["单人意面"]
  },
  {
    storeSlug: "harbor-pasta-club",
    author: "江湾约会小队",
    scene: "约会不踩雷",
    tags: ["氛围好", "酱汁稳", "适合聊天"],
    comment: "奶油培根意面很正宗，店里不吵，适合两个人慢慢吃慢慢聊。",
    consumed: true,
    createdAt: "2026-03-10",
    helpful: 9,
    images: ["奶油培根意面"]
  },
  {
    storeSlug: "coal-fire-pot",
    author: "运动队晚饭后援团",
    scene: "宿舍党外带",
    tags: ["热菜下饭", "分量大", "外带适合多人"],
    comment: "外带一两个硬菜回宿舍分着吃也很顶，但更适合两三个人一起分，不太像单人晚饭。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 12,
    images: ["锅包肉外带", "米饭"]
  },
  {
    storeSlug: "coal-fire-pot",
    author: "西林干饭王",
    scene: "朋友聚餐",
    tags: ["锅气足", "下饭", "适合多人"],
    comment: "四五个人来吃最划算，菜量真的很大，锅包肉必点，米饭管够。",
    consumed: true,
    createdAt: "2026-03-12",
    helpful: 18,
    images: ["锅包肉", "大锅饭"]
  },
  {
    storeSlug: "late-night-congee-stop",
    author: "夜跑后胃口一般的人",
    scene: "宿舍党外带",
    tags: ["热粥稳", "不重口", "新店继续观察"],
    comment: "外带回去喝一碗热粥很舒服，属于会慢慢进入常用夜宵清单的新店。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 8,
    images: ["白粥", "小菜"]
  },
  {
    storeSlug: "late-night-congee-stop",
    author: "图书馆夜猫子",
    scene: "夜宵续命",
    tags: ["营业晚", "胃舒服", "价格低"],
    comment: "三点才关门，熬完夜来喝碗粥很暖和，价格也不贵，会继续来。",
    consumed: true,
    createdAt: "2026-03-11",
    helpful: 10,
    images: ["海鲜粥"]
  },
  {
    storeSlug: "wok-fried-rice-alley",
    author: "重口炒饭固定党",
    scene: "一个人吃",
    tags: ["锅气明显", "性价比高", "偏油"],
    comment: "想吃便宜又有锅气的东西，还是很容易想到这家，一个人吃很省心。",
    consumed: true,
    createdAt: "2026-03-13",
    helpful: 11,
    images: ["牛柳炒饭", "加蛋"]
  },
  {
    storeSlug: "wok-fried-rice-alley",
    author: "东门宿舍居民",
    scene: "宿舍党外带",
    tags: ["离得近", "出餐快", "味道稳"],
    comment: "从宿舍走过去就几分钟，经常不知道吃什么的时候就来买一份。",
    consumed: true,
    createdAt: "2026-03-10",
    helpful: 9,
    images: ["双拼炒饭"]
  },
  {
    storeSlug: "sweet-potato-noodle-stop",
    author: "夜里想吃带汤的人",
    scene: "宿舍党外带",
    tags: ["热汤", "开胃", "位置不大"],
    comment: "酸辣粉带回宿舍也还行，夜里想吃点带汤的，这家比炒饭更容易被想起来。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 7,
    images: ["酸辣粉外带"]
  },
  {
    storeSlug: "sweet-potato-noodle-stop",
    author: "图书馆北路吃货",
    scene: "夜宵续命",
    tags: ["酸辣开胃", "营业晚", "分量适中"],
    comment: "十一点多还能吃到一碗热粉很幸福，酸辣度刚好，就是店面小了一点。",
    consumed: true,
    createdAt: "2026-03-11",
    helpful: 8,
    images: ["酸辣红薯粉"]
  },
  {
    storeSlug: "cheese-baked-rice-hub",
    author: "商业街小聚小队",
    scene: "一个人吃",
    tags: ["芝士香", "适合慢吃", "出餐慢"],
    comment: "一个人来吃也行，但还是更适合不着急的时候坐着慢慢吃，拉丝和卖相都挺稳。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 8,
    images: ["番茄鸡肉焗饭"]
  },
  {
    storeSlug: "cheese-baked-rice-hub",
    author: "芝士控一号",
    scene: "朋友聚餐",
    tags: ["芝士足", "氛围轻松", "适合女生"],
    comment: "芝士给得真的很足，女生聚会来这边很合适，就是出餐要等个十五分钟。",
    consumed: true,
    createdAt: "2026-03-10",
    helpful: 10,
    images: ["焗饭套餐"]
  },
  {
    storeSlug: "wok-classroom-canteen",
    author: "东湖热菜刚需组",
    scene: "朋友聚餐",
    tags: ["像正经晚饭", "热菜多", "两人点更舒服"],
    comment: "终于有一家能在东湖稳定吃热菜的小炒馆，两个人点一荤一素会比盖饭更像在吃晚饭。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 16,
    images: ["青椒肉丝", "米饭"]
  },
  {
    storeSlug: "wok-classroom-canteen",
    author: "宿舍口想打包热菜的人",
    scene: "宿舍党外带",
    tags: ["外带稳", "下饭", "高峰会等"],
    comment: "盖浇和现炒都能打包，回宿舍还有热气，缺点就是六点多真要等锅。",
    consumed: true,
    createdAt: "2026-03-13",
    helpful: 11,
    images: ["现炒套餐外带"]
  },
  {
    storeSlug: "harbor-stir-fry-table",
    author: "江湾两人饭局",
    scene: "朋友聚餐",
    tags: ["热菜下饭", "米饭稳", "刚补录"],
    comment: "两个人下课后来吃热菜很舒服，酸汤肥牛和时蔬搭配起来会比便当更像一顿饭。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 12,
    images: ["酸汤肥牛", "时蔬"]
  },
  {
    storeSlug: "harbor-stir-fry-table",
    author: "河岸新街干饭人",
    scene: "宿舍党外带",
    tags: ["菜量足", "适合分着吃", "现炒会慢"],
    comment: "外带回宿舍分着吃也挺合适，但别把它当便当速度，现炒就是得多留点时间。",
    consumed: true,
    createdAt: "2026-03-13",
    helpful: 9,
    images: ["双人套餐外带"]
  },
  {
    storeSlug: "night-market-wok-house",
    author: "西林夜课后热菜派",
    scene: "夜宵续命",
    tags: ["锅气足", "热菜少见", "适合两人"],
    comment: "夜里还能吃到一盘热菜一碗热饭挺难得，辣子鸡和包菜搭起来很适合两个人分。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 15,
    images: ["辣子鸡", "铁板饭"]
  },
  {
    storeSlug: "night-market-wok-house",
    author: "后街重口常客",
    scene: "朋友聚餐",
    tags: ["下饭", "夜里也开", "辣度明显"],
    comment: "比单纯吃炒饭更像是在吃正餐，适合两三个人一起去，就是辣度真的别低估。",
    consumed: true,
    createdAt: "2026-03-13",
    helpful: 10,
    images: ["蒜香辣子鸡", "手撕包菜"]
  },
  {
    storeSlug: "south-gate-spice-pot",
    author: "东湖香锅爱好者",
    scene: "朋友聚餐",
    tags: ["香麻够劲", "配菜多", "两人划算"],
    comment: "香锅味道很正，配菜选择也多，两个人点两荤两素刚刚好，会再来。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 14,
    images: ["双拼香锅"]
  },
  {
    storeSlug: "south-gate-spice-pot",
    author: "南门二街居民",
    scene: "宿舍党外带",
    tags: ["外带稳", "下饭", "辣度可选"],
    comment: "可以选辣度很友好，外带回宿舍拌饭吃很爽，就是汤汁有点多要小心。",
    consumed: true,
    createdAt: "2026-03-12",
    helpful: 11,
    images: ["香锅外带"]
  },
  {
    storeSlug: "bay-wood-bucket-rice",
    author: "江湾干饭人",
    scene: "下课快吃",
    tags: ["出餐快", "热乎", "分量足"],
    comment: "木桶饭出餐真的快，赶时间的时候很友好，分量也够，米饭热乎的。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 13,
    images: ["黑椒牛柳木桶饭"]
  },
  {
    storeSlug: "bay-wood-bucket-rice",
    author: "南街宿舍党",
    scene: "宿舍党外带",
    tags: ["外带方便", "性价比高", "味道稳"],
    comment: "经常外带回宿舍吃，封口很稳，价格也合理，是宿舍常备选项。",
    consumed: true,
    createdAt: "2026-03-11",
    helpful: 10,
    images: ["木桶饭外带"]
  },
  {
    storeSlug: "northeast-iron-pot-house",
    author: "西林东北菜爱好者",
    scene: "朋友聚餐",
    tags: ["分量超大", "锅包肉正", "适合多人"],
    comment: "锅包肉做得很正宗，酸甜度刚好，菜量真的很大，三四个人来吃最划算。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 16,
    images: ["锅包肉", "铁锅饭"]
  },
  {
    storeSlug: "northeast-iron-pot-house",
    author: "商业街聚餐组",
    scene: "约会不踩雷",
    tags: ["环境好", "菜硬", "适合冬天"],
    comment: "冬天来吃热乎乎的铁锅饭很舒服，环境也比一般东北菜馆好一些。",
    consumed: true,
    createdAt: "2026-03-12",
    helpful: 12,
    images: ["铁锅套餐"]
  },
  {
    storeSlug: "ember-bbq-station",
    author: "东湖夜宵党",
    scene: "夜宵续命",
    tags: ["烟火气足", "串大", "适合小聚"],
    comment: "烧烤味道很正，肉串也大，就是夜里人多会吵，但这就是夜宵的氛围嘛。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 14,
    images: ["五花串", "鸡皮串"]
  },
  {
    storeSlug: "ember-bbq-station",
    author: "东门夜猫子",
    scene: "朋友聚餐",
    tags: ["营业晚", "种类多", "氛围好"],
    comment: "一点半才关门，社团活动结束经常来这边续摊，串的种类很多。",
    consumed: true,
    createdAt: "2026-03-11",
    helpful: 11,
    images: ["烤串拼盘"]
  },
  {
    storeSlug: "classroom-wood-bucket-rice",
    author: "教学楼干饭王",
    scene: "下课快吃",
    tags: ["离得近", "出餐快", "热乎"],
    comment: "课间十分钟都能来得及吃一顿，离教学楼近就是方便，米饭也是热乎的。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 12,
    images: ["照烧鸡腿木桶饭"]
  },
  {
    storeSlug: "classroom-wood-bucket-rice",
    author: "北侧小食街常客",
    scene: "宿舍党外带",
    tags: ["外带方便", "分量足", "价格低"],
    comment: "经常打包回宿舍，一份吃不饱还能加饭，价格也很学生价。",
    consumed: true,
    createdAt: "2026-03-12",
    helpful: 9,
    images: ["木桶饭外带"]
  },
  {
    storeSlug: "dorm-lane-home-wok",
    author: "宿舍后街居民",
    scene: "朋友聚餐",
    tags: ["口味家常", "价格稳", "适合常吃"],
    comment: "口味比较家常，不会太油太咸，经常和室友一起来，是宿舍区的食堂替代品。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 11,
    images: ["青椒肉丝套餐"]
  },
  {
    storeSlug: "dorm-lane-home-wok",
    author: "东湖家常派",
    scene: "宿舍党外带",
    tags: ["外带稳", "下饭", "分量足"],
    comment: "外带盒子很结实，回宿舍吃也不会洒，菜量够两个人分着吃。",
    consumed: true,
    createdAt: "2026-03-11",
    helpful: 8,
    images: ["小炒外带"]
  },
  {
    storeSlug: "chili-mix-pot-lab",
    author: "后街香锅控",
    scene: "朋友聚餐",
    tags: ["藤椒香", "辣度适中", "拼单划算"],
    comment: "藤椒味的香锅很有特色，不是纯辣，两个人拼单吃很爽，会再来。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 13,
    images: ["藤椒香锅"]
  },
  {
    storeSlug: "chili-mix-pot-lab",
    author: "东湖重口党",
    scene: "夜宵续命",
    tags: ["营业晚", "香麻够", "配菜多"],
    comment: "十一点多还能吃到香锅很幸福，藤椒味道很正，配菜选择也很多。",
    consumed: true,
    createdAt: "2026-03-12",
    helpful: 10,
    images: ["双拼香锅"]
  },
  {
    storeSlug: "river-breeze-skewer-club",
    author: "江湾河岸夜宵组",
    scene: "夜宵续命",
    tags: ["河边风景好", "串稳", "适合聊天"],
    comment: "坐在河边吃烧烤很舒服，串的味道也稳，就是价格比后街略高一点。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 12,
    images: ["牛肉串", "鸡翅"]
  },
  {
    storeSlug: "river-breeze-skewer-club",
    author: "河岸夜食街常客",
    scene: "约会不踩雷",
    tags: ["环境好", "氛围轻松", "适合两人"],
    comment: "比一般烧烤店环境好，适合两个人约会，边吃边看河景很放松。",
    consumed: true,
    createdAt: "2026-03-11",
    helpful: 10,
    images: ["烤串双人拼"]
  },
  {
    storeSlug: "quay-wood-bucket-rice",
    author: "河岸步道干饭人",
    scene: "下课快吃",
    tags: ["离教学楼近", "出餐快", "味道稳"],
    comment: "从教学楼走过来就几分钟，出餐也快，是课间解决午饭的好选择。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 11,
    images: ["剁椒鸡腿木桶饭"]
  },
  {
    storeSlug: "quay-wood-bucket-rice",
    author: "江湾午休族",
    scene: "一个人吃",
    tags: ["单人友好", "分量适中", "性价比高"],
    comment: "一个人来吃很自在，分量刚好，价格也合理，是午休常来的地方。",
    consumed: true,
    createdAt: "2026-03-12",
    helpful: 8,
    images: ["木桶饭"]
  },
  {
    storeSlug: "canal-home-dish-canteen",
    author: "运河支路居民",
    scene: "朋友聚餐",
    tags: ["口味家常", "适合工作日", "分量足"],
    comment: "口味比较家常，不会太咸太油，工作日不知道吃什么的时候就会来这边。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 10,
    images: ["番茄牛肉盖浇"]
  },
  {
    storeSlug: "canal-home-dish-canteen",
    author: "江湾家常派",
    scene: "宿舍党外带",
    tags: ["外带稳", "下饭", "适合常吃"],
    comment: "经常外带回宿舍，味道稳定不会腻，是宿舍区的常备选项之一。",
    consumed: true,
    createdAt: "2026-03-11",
    helpful: 8,
    images: ["热菜外带"]
  },
  {
    storeSlug: "harbor-mala-pot-house",
    author: "港湾路香锅爱好者",
    scene: "朋友聚餐",
    tags: ["香麻平衡", "辣度可选", "拼单划算"],
    comment: "香锅味道很好，香麻比例刚好，辣度也可以选，两个人拼单吃很爽。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 12,
    images: ["藤椒肥牛香锅"]
  },
  {
    storeSlug: "harbor-mala-pot-house",
    author: "江湾重口党",
    scene: "夜宵续命",
    tags: ["营业晚", "下饭", "配菜多"],
    comment: "十点多还能吃到香锅很幸福，配菜选择多，拌饭吃很爽。",
    consumed: true,
    createdAt: "2026-03-12",
    helpful: 9,
    images: ["香锅拼单"]
  },
  {
    storeSlug: "west-gate-bbq-yard",
    author: "西门夜宵党",
    scene: "夜宵续命",
    tags: ["平价", "烟火气足", "适合小聚"],
    comment: "价格比月亮串场便宜一些，味道也不错，就是环境一般，但夜宵要什么环境呢。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 13,
    images: ["小饼夹烤肉"]
  },
  {
    storeSlug: "west-gate-bbq-yard",
    author: "西门食街居民",
    scene: "朋友聚餐",
    tags: ["性价比高", "串大", "营业晚"],
    comment: "串大价格实惠，两三个人来吃很划算，就是夜里人多会吵一点。",
    consumed: true,
    createdAt: "2026-03-11",
    helpful: 10,
    images: ["烤串拼盘"]
  },
  {
    storeSlug: "pine-wood-bucket-kitchen",
    author: "松林路干饭人",
    scene: "下课快吃",
    tags: ["出餐快", "热乎", "分量足"],
    comment: "木桶饭出餐很快，米饭热乎的，菜量也够，是附近常来的店。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 11,
    images: ["鱼香肉丝木桶饭"]
  },
  {
    storeSlug: "pine-wood-bucket-kitchen",
    author: "西林常住民",
    scene: "一个人吃",
    tags: ["单人友好", "性价比高", "味道稳"],
    comment: "一个人来吃很自在，价格实惠，味道也稳定，是日常食堂替代。",
    consumed: true,
    createdAt: "2026-03-12",
    helpful: 8,
    images: ["木桶饭"]
  },
  {
    storeSlug: "night-shift-home-dishes",
    author: "夜市支路居民",
    scene: "朋友聚餐",
    tags: ["口味稳定", "家常菜", "适合工作日"],
    comment: "口味比较稳定，不会太咸太油，工作日不知道吃什么的时候就会来这边。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 9,
    images: ["小炒黄牛肉盖饭"]
  },
  {
    storeSlug: "night-shift-home-dishes",
    author: "西林家常派",
    scene: "宿舍党外带",
    tags: ["外带稳", "下饭", "适合常吃"],
    comment: "经常外带回宿舍，味道稳定不会腻，是宿舍区的常备选项之一。",
    consumed: true,
    createdAt: "2026-03-11",
    helpful: 7,
    images: ["小炒外带"]
  },
  {
    storeSlug: "torch-mala-pot-house",
    author: "西门后街香锅控",
    scene: "朋友聚餐",
    tags: ["重口下饭", "辣度足", "拼单划算"],
    comment: "香锅味道很正，辣度够，配菜也多，两个人拼单吃很爽，会再来。",
    consumed: true,
    createdAt: "2026-03-14",
    helpful: 12,
    images: ["香辣肥肠香锅"]
  },
  {
    storeSlug: "torch-mala-pot-house",
    author: "西林重口党",
    scene: "夜宵续命",
    tags: ["营业晚", "下饭", "配菜多"],
    comment: "十一点多还能吃到香锅很幸福，配菜选择多，拌饭吃很爽。",
    consumed: true,
    createdAt: "2026-03-12",
    helpful: 9,
    images: ["香锅夜宵"]
  }
];

function isDefined<T>(value: T | null): value is T {
  return value !== null;
}

function buildGeneratedReview(storeSlug: string, variant: 0 | 1): Omit<Review, "id"> | null {
  const store = stores.find((item) => item.slug === storeSlug);

  if (!store) {
    return null;
  }

  const scene = getSceneLabel(store.scenes[variant] ?? store.scenes[0] ?? "solo");
  const primaryTag = store.tags[variant] ?? store.tags[0] ?? store.category;

  if (variant === 0) {
    return {
      storeSlug: store.slug,
      author: `${store.name} 回头客`,
      scene,
      tags: [primaryTag, "整体稳定", "适合重复选择"],
      comment: `${store.signatureDish} 这类招牌菜基本能代表这家店的稳定程度，${store.tags[0]} 这点和实际体验差不多，属于以后会重复选的那种。`,
      consumed: true,
      createdAt: "2026-03-14",
      helpful: Math.max(Math.round(store.communityVotes.agree / 18), 7),
      images: [store.signatureDish]
    };
  }

  return {
    storeSlug: store.slug,
    author: `${scene} 场景尝试者`,
    scene,
    tags: [store.category, "少踩雷", "决策参考"],
    comment: `如果是按「${scene}」这个场景来选，这家大体上是成立的，但最好还是结合高峰时段和留言板里的提醒一起看，会更接近真实情况。`,
    consumed: true,
    createdAt: "2026-03-13",
    helpful: Math.max(Math.round(store.signatureDishVotes.agree / 20), 6),
    images: [store.signatureDish, store.category]
  };
}

const generatedReviews: Omit<Review, "id">[] = stores.flatMap((store) =>
  [buildGeneratedReview(store.slug, 0), buildGeneratedReview(store.slug, 1)].filter(isDefined)
);

const allReviews: Omit<Review, "id">[] = [...baseReviews, ...extraReviews, ...generatedReviews];

export const reviews: Review[] = allReviews.map((review, index) => ({
  ...review,
  id: `rv-${String(index + 1).padStart(3, "0")}`
}));
