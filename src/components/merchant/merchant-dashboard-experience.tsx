"use client";

import { useState } from "react";

import type { MerchantDashboardStoreData } from "@/data/selectors";

interface MerchantDashboardExperienceProps {
  dashboardData: MerchantDashboardStoreData[];
}

export function MerchantDashboardExperience({ dashboardData }: MerchantDashboardExperienceProps) {
  const [selectedStoreSlug, setSelectedStoreSlug] = useState(dashboardData[0].storeSlug);
  const [actionMessage, setActionMessage] = useState("");

  const currentDashboard = dashboardData.find((item) => item.storeSlug === selectedStoreSlug) ?? dashboardData[0];
  const { snapshot, store, menuItems, businessHours, campaigns } = currentDashboard;
  const allMessages = [...currentDashboard.messages].sort((left, right) => right.agree - left.agree);
  const sortedReviews = [...currentDashboard.reviews]
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt))
    .slice(0, 2);
  const topMessage = allMessages[0];
  const pendingCampaign = campaigns.find((campaign) => campaign.status === "待上线");
  const unresolvedMessages = allMessages.filter((item) => !item.merchantReply);
  const topUnresolvedMessages = unresolvedMessages.slice(0, 2);
  const messageToReply = unresolvedMessages[0];
  const todoItems = [
    {
      title: "先处理一条最影响被选中的留言",
      detail: messageToReply?.content ?? "当前高认同留言都已回复，可以继续观察。"
    },
    {
      title: "确认最近活动是否要上线",
      detail: pendingCampaign?.title ?? "当前活动都在进行中，今天没有新的待上线活动。"
    },
    {
      title: "检查高峰时段提示",
      detail: `当前展示为 ${store.metrics.peakHours}，建议和最近留言一起核对。`
    }
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="surface-card p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <h1 className="mt-3 font-display text-[30px] leading-tight text-soy sm:text-[40px]">
              今天先处理什么，这里会先告诉你。
            </h1>
            <p className="mt-3 text-base leading-8 text-soy/68">
              把学生最关心的营业、活动和留言变化放在前面，方便你今天先处理最要紧的事。
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {dashboardData.map((item) => {
              const active = item.storeSlug === selectedStoreSlug;

              return (
                <button
                  key={item.storeSlug}
                  type="button"
                  onClick={() => setSelectedStoreSlug(item.storeSlug)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? "bg-soy text-cream shadow-soft"
                      : "border border-divider bg-card text-soy/70"
                  }`}
                >
                  {item.store.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="surface-card p-4">
          <p className="text-sm text-soy/52">浏览量</p>
          <p className="mt-2 text-3xl font-semibold text-soy">{snapshot.views}</p>
        </div>
        <div className="surface-card p-4">
          <p className="text-sm text-soy/52">收藏量</p>
          <p className="mt-2 text-3xl font-semibold text-soy">{snapshot.favorites}</p>
        </div>
        <div className="surface-card p-4">
          <p className="text-sm text-soy/52">待回复留言</p>
          <p className="mt-2 text-3xl font-semibold text-soy">{unresolvedMessages.length}</p>
        </div>
        <div className="surface-card p-4">
          <p className="text-sm text-soy/52">正式评价数</p>
          <p className="mt-2 text-3xl font-semibold text-soy">{store.reviewCount}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.02fr_0.98fr]">
        <section className="surface-card p-5">
          <h2 className="text-[22px] font-semibold text-soy">先处理这 3 件事</h2>
          <div className="mt-5 space-y-4">
            {todoItems.map((item) => (
              <div key={item.title} className="rounded-[20px] bg-cream px-4 py-4">
                <p className="text-sm font-semibold text-soy">{item.title}</p>
                <p className="mt-2 text-sm leading-7 text-soy/66">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="surface-card p-5">
          <h2 className="text-[22px] font-semibold text-soy">学生会因为这些信息改变决定</h2>
          <div className="mt-5 rounded-[20px] bg-cream px-4 py-4">
            <p className="text-sm leading-8 text-soy/72">{snapshot.aiTrendSummary}</p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {snapshot.topTags.map((tag) => (
              <span key={tag} className="tag-chip">
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-4 rounded-[20px] border border-divider bg-card px-4 py-4">
            <p className="text-sm font-semibold text-soy">最受认同的一句留言</p>
            <p className="mt-3 text-sm leading-7 text-soy/68">{topMessage?.content ?? "当前没有新的留言。"}</p>
          </div>
        </section>
      </div>

      {actionMessage ? (
        <div className="mt-6 rounded-[20px] bg-cream px-4 py-4 text-sm leading-7 text-soy/66">{actionMessage}</div>
      ) : null}

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_1fr]">
        <section className="surface-card p-5">
          <h2 className="text-[22px] font-semibold text-soy">基础资料与营业时间</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-[18px] bg-cream px-4 py-4">
              <p className="text-sm text-soy/52">店铺名称</p>
              <p className="mt-2 text-sm font-semibold text-soy">{store.name}</p>
            </div>
            <div className="rounded-[18px] bg-cream px-4 py-4">
              <p className="text-sm text-soy/52">主营品类</p>
              <p className="mt-2 text-sm font-semibold text-soy">{store.category}</p>
            </div>
            <div className="rounded-[18px] bg-cream px-4 py-4 sm:col-span-2">
              <p className="text-sm text-soy/52">店铺地址</p>
              <p className="mt-2 text-sm font-semibold text-soy">{store.address}</p>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {businessHours.map((item) => (
              <div key={item.label} className="rounded-[18px] border border-divider bg-card px-4 py-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-soy">{item.label}</p>
                  <p className="text-sm text-soy/62">{item.hours}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="surface-card p-5">
          <h2 className="text-[22px] font-semibold text-soy">菜单与活动</h2>

          <div className="mt-5 space-y-3">
            {menuItems.map((item) => (
              <div key={item.name} className="rounded-[18px] bg-cream px-4 py-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-soy">{item.name}</p>
                    <p className="mt-2 text-sm leading-7 text-soy/66">{item.note}</p>
                  </div>
                  <span className="text-sm font-semibold text-soy">{item.price} 元</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 space-y-3">
            {campaigns.map((campaign) => (
              <div key={campaign.title} className="rounded-[18px] border border-divider bg-card px-4 py-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-soy">{campaign.title}</p>
                  <span className="tag-chip">{campaign.status}</span>
                </div>
                <p className="mt-2 text-sm leading-7 text-soy/66">{campaign.detail}</p>
                <p className="mt-2 text-xs text-soy/48">{campaign.period}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_1fr]">
        <section className="surface-card p-5">
          <h2 className="text-[22px] font-semibold text-soy">最新正式评价</h2>
          <div className="mt-5 space-y-4">
            {sortedReviews.map((review) => (
              <article key={review.id} className="rounded-[20px] border border-divider bg-card px-4 py-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-soy">{review.author}</span>
                  <span className="tag-chip">{review.scene}</span>
                </div>
                <p className="mt-3 text-sm leading-7 text-soy/72">{review.comment}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="surface-card p-5">
          <h2 className="text-[22px] font-semibold text-soy">留言板待回复</h2>
          <div className="mt-5 space-y-4">
            {topUnresolvedMessages.length > 0 ? (
              topUnresolvedMessages.map((message) => (
                <article key={message.id} className="rounded-[20px] border border-divider bg-card px-4 py-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="tag-chip">{message.category}</span>
                    <span className="text-xs text-soy/48">认同 {message.agree}</span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-soy/72">{message.content}</p>
                  <button
                    type="button"
                    onClick={() => setActionMessage(`已为「${store.name}」生成 1 条留言回复草稿。`)}
                    className="button-secondary mt-3 px-4 py-2 text-sm"
                  >
                    立即回复
                  </button>
                </article>
              ))
            ) : (
              <div className="rounded-[20px] border border-dashed border-divider bg-card px-4 py-8 text-center text-sm leading-7 text-soy/55">
                当前高认同留言都已经回复完成。
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
