import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

import type { StoreSignalSummary } from "@/data/selectors";
import type { Campus, CampusSchool, SceneShortcut, Store } from "@/types/domain";

const productValues = [
  {
    title: "更快决定吃什么",
    detail: "先缩小范围，再看同学们最近怎么说，不再来回纠结。"
  },
  {
    title: "真实声音比评分更重要",
    detail: "留言、回复、最近变化，比一个静态分数更有用。"
  },
  {
    title: "只做大学城本地场景",
    detail: "只围绕下课、夜宵、聚餐、外带这些校园日常场景。"
  }
] as const;

const flowCaseSteps = [
  "按需找店，选择合适标签，如[宵夜/吃点热的/清淡饮食]。",
  "系统综合推荐3家更近、更稳、真实声音更好的店。",
  "点进详情页，看看菜单和同学们的评价，决定现在去不去。"
] as const;

interface HomeExperienceProps {
  campuses: Campus[];
  schools: CampusSchool[];
  scenes: SceneShortcut[];
  stores: Store[];
  storeSignals: Record<string, StoreSignalSummary>;
}

export function HomeExperience({ campuses, stores, storeSignals }: HomeExperienceProps) {
  if (campuses.length === 0) {
    return (
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <section className="surface-card p-6">
          <p className="text-sm leading-6 text-soy/55">首页内容暂时未加载。</p>
        </section>
      </main>
    );
  }

  const currentCampus = campuses[0];
  const campusStores = stores.filter((store) => store.campusId === currentCampus.id);
  const totalReviews = campusStores.reduce(
    (sum, store) => sum + (storeSignals[store.slug]?.reviewCount ?? store.reviewCount),
    0
  );
  const totalMessages = campusStores.reduce(
    (sum, store) => sum + (storeSignals[store.slug]?.messageCount ?? 0),
    0
  );
  const interactionCount = totalReviews + totalMessages;

  return (
    <main className="relative mx-auto max-w-[1180px] overflow-hidden px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(circle_at_8%_14%,rgba(255,195,0,0.18),transparent_30%),radial-gradient(circle_at_88%_12%,rgba(255,138,0,0.12),transparent_24%)]" />

      <section className="relative">
        <div className="grid items-start gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <section className="relative z-10 py-5 sm:py-8">
            <h1 className="max-w-[720px] font-display text-4xl font-semibold leading-[1.1] tracking-tight text-soy sm:text-5xl lg:text-6xl">
              帮大学城学生更快决定，
              <span className="block text-orange">今天到底吃什么。</span>
            </h1>

            <p className="mt-6 max-w-[620px] text-lg leading-7 text-soy/70">
              把大学城里最常见的吃饭问题整理成更容易下决定的方式。
              先看场景、再看推荐、最后看同学们最近怎么说，不用自己翻很久列表。
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/discover" className="button-primary gap-2 px-5 py-3.5">
                开始按需找店
                <ArrowRight size={16} />
              </Link>
              <Link href="/map" className="button-secondary gap-2 px-5 py-3.5">
                查看大学城地图
                <Compass size={16} />
              </Link>
            </div>

          </section>

          <aside className="relative z-10 py-6 lg:pt-10">
            <div className="max-w-[520px]">
              <div className="flex flex-wrap items-end gap-8 border-b border-divider/60 pb-6">
                <article>
                  <p className="text-xs font-semibold text-soy/55">入驻店铺</p>
                  <p className="mt-1 font-display text-4xl font-semibold leading-none tracking-tight text-soy">
                    {campusStores.length}
                    <span className="ml-2 text-lg font-semibold text-soy/70">家</span>
                  </p>
                </article>
                <article>
                  <p className="text-xs font-semibold text-soy/55">评论留言</p>
                  <p className="mt-1 font-display text-4xl font-semibold leading-none tracking-tight text-orange">
                    {interactionCount}
                    <span className="ml-2 text-lg font-semibold text-orange/80">条</span>
                  </p>
                </article>
              </div>

              <div className="mt-12">
                <p className="text-sm font-semibold text-orange/80">一个真实场景</p>
                <h2 className="mt-3 text-2xl font-semibold leading-tight text-soy sm:text-[28px] lg:whitespace-nowrap">
                  晚上学习完，两个人吃点热的
                </h2>
              </div>

              <div className="mt-8">
                <div className="space-y-5">
                  {flowCaseSteps.map((item, index) => (
                    <div key={item} className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[rgba(255,255,255,0.78)] text-sm font-semibold text-orange shadow-[0_8px_20px_rgba(90,45,12,0.06)]">
                        {index + 1}
                      </div>
                      <p className="pt-0.5 text-[15px] leading-7 text-soy/70">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="mt-14">
        <div className="grid gap-8 md:grid-cols-3 md:gap-10">
          {productValues.map((item, index) => (
            <article key={item.title} className="relative">
              <p className="text-xs font-semibold text-orange/75">0{index + 1}</p>
              <h2 className="mt-3 text-xl font-semibold leading-tight text-soy">{item.title}</h2>
              <p className="mt-4 text-[15px] leading-7 text-soy/70">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
