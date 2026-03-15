import Link from "next/link";

const portalCards = [
  {
    href: "/contribute",
    title: "用户入口",
    eyebrow: "一起把大学城吃得更明白",
    description: "新增未入驻店铺、纠错信息、补充图片，让每个饭搭子都能少踩雷。",
    actions: ["新增店铺", "店铺纠错", "图片补充"],
    tone: "from-orange-100 via-amber-100 to-rose-100"
  },
  {
    href: "/merchant/claim",
    title: "商家入口",
    eyebrow: "认领自己的店，把信息讲清楚",
    description: "商家可认领现有店铺或新建店铺，维护菜单、营业时间和活动信息。",
    actions: ["商家注册", "搜索认领", "创建店铺"],
    tone: "from-teal-100 via-emerald-100 to-cyan-100"
  }
];

export function PortalGrid() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {portalCards.map((card) => (
        <Link
          key={card.href}
          href={card.href}
          className={`rounded-[2rem] border border-white/70 bg-gradient-to-br ${card.tone} p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-card`}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-soy/55">{card.eyebrow}</p>
          <h3 className="mt-4 font-display text-3xl text-soy">{card.title}</h3>
          <p className="mt-4 max-w-lg text-sm leading-7 text-soy/70">{card.description}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {card.actions.map((action) => (
              <span
                key={action}
                className="rounded-full border border-soy/10 bg-white/80 px-3 py-2 text-sm font-medium text-soy/75"
              >
                {action}
              </span>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between text-sm font-semibold text-soy">
            <span>进入入口页</span>
            <span>→</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
