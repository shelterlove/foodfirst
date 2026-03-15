import Link from "next/link";

import type { Store } from "@/types/domain";

interface StoreShowcaseProps {
  title: string;
  description: string;
  stores: Store[];
}

function statusLabel(status: Store["status"]) {
  if (status === "merchant-verified") {
    return "商家认证";
  }
  if (status === "community-built") {
    return "用户共建";
  }
  return "待审核";
}

export function StoreShowcase({ title, description, stores }: StoreShowcaseProps) {
  return (
    <section className="rounded-[2rem] border border-soy/10 bg-white/80 p-6 shadow-card backdrop-blur">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h3 className="text-2xl font-semibold text-soy">{title}</h3>
          <p className="mt-2 text-sm leading-7 text-soy/65">{description}</p>
        </div>
        <Link href="/discover" className="rounded-full border border-soy/10 px-4 py-2 text-sm font-semibold text-soy">
          去按需找店查看更多
        </Link>
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        {stores.map((store) => (
          <Link
            key={store.slug}
            href={`/stores/${store.slug}`}
            className="group rounded-[1.75rem] border border-soy/8 bg-rice/75 p-5 transition hover:-translate-y-1 hover:border-soy/16 hover:bg-rice"
          >
            <div
              className={`rounded-[1.35rem] bg-gradient-to-br ${store.heroGradient} p-5 text-white shadow-soft`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/80">
                    {store.category}
                  </p>
                  <h4 className="mt-3 text-2xl font-semibold">{store.name}</h4>
                </div>
                <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
                  {statusLabel(store.status)}
                </span>
              </div>
              <p className="mt-6 text-sm leading-7 text-white/90">{store.coverLabel}</p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {store.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-white px-3 py-1 text-xs font-medium text-soy/70">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between text-sm text-soy/65">
              <span>人均 {store.averagePrice} 元</span>
              <span>{store.distanceM} 米</span>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-soy/8 pt-4 text-sm font-semibold text-soy">
              <span>查看详情</span>
              <span className="transition group-hover:translate-x-1">→</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
