"use client";

import Link from "next/link";
import { useState } from "react";

import { getStoreStatusLabel } from "@/lib/display";
import type { Campus, Store } from "@/types/domain";

const benefits = [
  "把营业时间、活动和招牌菜讲清楚，减少学生点开后又放弃。",
  "及时回复留言板里的排队和分量问题，直接影响同学最后来不来。",
  "被更快选中，比单纯把资料挂上来更有价值。"
] as const;

interface MerchantClaimExperienceProps {
  campuses: Campus[];
  stores: Store[];
}

export function MerchantClaimExperience({ campuses, stores }: MerchantClaimExperienceProps) {
  const [mode, setMode] = useState<"claim" | "create">("claim");
  const [selectedCampusId, setSelectedCampusId] = useState(campuses[0].id);
  const [keyword, setKeyword] = useState("");
  const [actionMessage, setActionMessage] = useState("");

  const currentCampus = campuses.find((campus) => campus.id === selectedCampusId) ?? campuses[0];
  const campusStores = stores.filter((store) => store.campusId === selectedCampusId);
  const matchedStores = campusStores.filter((store) => {
    if (!keyword.trim()) {
      return true;
    }

    return store.name.includes(keyword.trim()) || store.category.includes(keyword.trim());
  });

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="surface-card p-5 sm:p-6">
        <h1 className="mt-3 font-display text-[30px] leading-tight text-soy sm:text-[40px]">
          先决定，你是来认领已有店铺，还是创建新店。
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-8 text-soy/68">
          先把营业时间、招牌菜和活动讲清楚，让学生更容易决定今天要不要来。
        </p>
      </section>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <section className="surface-card p-5">
          <div className="grid gap-3 md:grid-cols-2">
            <button
              type="button"
              onClick={() => setMode("claim")}
              className={`rounded-[22px] border px-4 py-4 text-left transition ${
                mode === "claim"
                  ? "border-orange/30 bg-orange/5 shadow-soft"
                  : "border-divider bg-card hover:-translate-y-0.5 hover:shadow-soft"
              }`}
            >
              <p className="text-base font-semibold text-soy">认领已有店铺</p>
              <p className="mt-2 text-sm leading-7 text-soy/62">先搜索校区里已有的店，再申请认领。</p>
            </button>
            <button
              type="button"
              onClick={() => setMode("create")}
              className={`rounded-[22px] border px-4 py-4 text-left transition ${
                mode === "create"
                  ? "border-orange/30 bg-orange/5 shadow-soft"
                  : "border-divider bg-card hover:-translate-y-0.5 hover:shadow-soft"
              }`}
            >
              <p className="text-base font-semibold text-soy">创建新店铺</p>
              <p className="mt-2 text-sm leading-7 text-soy/62">如果平台里还没有你的店，可以直接补建。</p>
            </button>
          </div>

          {mode === "claim" ? (
            <div className="mt-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-[22px] font-semibold text-soy">先搜到你的店</h2>
                </div>
                {campuses.length > 1 ? (
                  <div className="flex flex-wrap gap-2">
                    {campuses.map((campus) => {
                      const active = campus.id === selectedCampusId;

                      return (
                        <button
                          key={campus.id}
                          type="button"
                          onClick={() => setSelectedCampusId(campus.id)}
                          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                            active
                              ? "bg-soy text-cream shadow-soft"
                              : "border border-divider bg-card text-soy/70"
                          }`}
                        >
                          {campus.name}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <span className="tag-chip">{currentCampus.name}</span>
                )}
              </div>

              <p className="mt-4 text-sm leading-7 text-soy/62">{currentCampus.description}</p>

              <label className="mt-5 block space-y-2">
                <span className="text-sm font-medium text-soy/68">搜索店铺</span>
                <input
                  value={keyword}
                  onChange={(event) => setKeyword(event.target.value)}
                  className="w-full rounded-2xl border border-divider bg-card px-4 py-3 text-sm text-soy outline-none focus:border-orange/40"
                  placeholder="输入店名或品类"
                />
              </label>

              <div className="mt-5 space-y-4">
                {matchedStores.map((store) => (
                  <article key={store.slug} className="rounded-[20px] border border-divider bg-card px-4 py-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap gap-2">
                          <span className="tag-chip">{store.category}</span>
                          <span className="tag-chip bg-cream">{getStoreStatusLabel(store.status)}</span>
                        </div>
                        <h3 className="mt-3 text-base font-semibold text-soy">{store.name}</h3>
                        <p className="mt-2 text-sm leading-7 text-soy/66">{store.address}</p>
                      </div>
                      {store.ownerClaimed ? (
                        <span className="rounded-full border border-divider px-3 py-2 text-xs font-semibold text-soy/55">
                          已被认领
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActionMessage(`已提交「${store.name}」的认领申请。`)}
                          className="button-primary px-4 py-2 text-sm"
                        >
                          申请认领
                        </button>
                      )}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs text-soy/48">提交后会进入待确认列表，结果会在这里更新。</p>
                      <Link href={`/stores/${store.slug}`} className="button-secondary px-3 py-2 text-xs">
                        查看店铺页
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-6 rounded-[24px] bg-cream p-5">
              <h2 className="text-[22px] font-semibold text-soy">把新店基础信息讲清楚</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {["店铺名称", "所在校区", "门店地址", "主营品类", "营业时间", "招牌菜与特色"].map((field) => (
                  <label key={field} className="space-y-2">
                    <span className="text-sm font-medium text-soy/68">{field}</span>
                    {field === "招牌菜与特色" ? (
                      <textarea
                        rows={4}
                        className="w-full rounded-2xl border border-divider bg-card px-4 py-3 text-sm text-soy outline-none focus:border-orange/40"
                        placeholder={`填写${field}`}
                      />
                    ) : (
                      <input
                        className="w-full rounded-2xl border border-divider bg-card px-4 py-3 text-sm text-soy outline-none focus:border-orange/40"
                        placeholder={`填写${field}`}
                      />
                    )}
                  </label>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm leading-7 text-soy/58">先补基础信息，后续再完善资质和菜单。</p>
                <button
                  type="button"
                  onClick={() => setActionMessage("已提交新店信息。")}
                  className="button-primary"
                >
                  创建新店铺
                </button>
              </div>
            </div>
          )}
        </section>

        <aside className="space-y-6">
          <section className="surface-card p-5">
            <h2 className="mt-3 text-[22px] font-semibold text-soy">为什么值得认领</h2>
            <div className="mt-5 space-y-3">
              {benefits.map((item) => (
                <div key={item} className="rounded-[20px] bg-cream px-4 py-4">
                  <p className="text-sm leading-7 text-soy/68">{item}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="surface-card p-5">
            <h2 className="text-[22px] font-semibold text-soy">认领后，学生看到什么会更愿意来</h2>
            <div className="mt-5 space-y-3">
              {[
                "营业时间和活动信息更准，学生更容易直接做决定。",
                "最新留言有人回复，大家会更愿意相信这家店还在认真经营。",
                "招牌菜和近期提醒说清楚，比单纯挂店名更容易被选中。"
              ].map((item) => (
                <div key={item} className="rounded-[20px] bg-cream px-4 py-4">
                  <p className="text-sm leading-7 text-soy/68">{item}</p>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>

      {actionMessage ? (
        <div className="mt-6 rounded-[20px] bg-cream px-4 py-4 text-sm leading-7 text-soy/66">{actionMessage}</div>
      ) : null}
    </main>
  );
}
