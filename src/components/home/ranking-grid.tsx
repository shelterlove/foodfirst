import Link from "next/link";

import { stores } from "@/data";
import type { RankingBoard } from "@/types/domain";

interface RankingGridProps {
  boards: RankingBoard[];
}

function getStoreName(slug: string) {
  return stores.find((store) => store.slug === slug)?.name ?? "未命名店铺";
}

export function RankingGrid({ boards }: RankingGridProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {boards.map((board) => (
        <section
          key={board.id}
          className="rounded-[1.8rem] border border-soy/10 bg-white/80 p-6 shadow-soft backdrop-blur"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-semibold text-soy">{board.title}</h3>
              <p className="mt-1 text-sm text-soy/60">{board.subtitle}</p>
            </div>
            <span className="rounded-full bg-peach px-3 py-1 text-xs font-semibold text-soy">
              校园榜单
            </span>
          </div>

          <div className="mt-6 space-y-3">
            {board.items.map((item) => (
              <Link
                key={`${board.id}-${item.storeSlug}`}
                href={`/stores/${item.storeSlug}`}
                className="flex items-center justify-between gap-3 rounded-2xl border border-soy/8 bg-rice/75 px-4 py-3 transition hover:border-soy/16 hover:bg-rice"
              >
                <div>
                  <p className="text-sm font-semibold text-ember">{item.badge}</p>
                  <p className="mt-1 font-semibold text-soy">{getStoreName(item.storeSlug)}</p>
                  <p className="mt-1 text-sm text-soy/60">{item.reason}</p>
                </div>
                <span className="text-sm text-soy/45">查看</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
