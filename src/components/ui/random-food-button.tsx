import Link from "next/link";
import { ArrowRight, Dices } from "lucide-react";

import type { Store } from "@/types/domain";

interface RandomFoodButtonProps {
  onClick: () => void;
  result?: Store;
}

export function RandomFoodButton({ onClick, result }: RandomFoodButtonProps) {
  return (
    <section className="surface-card overflow-hidden bg-gradient-to-br from-sun/45 via-orange/15 to-card p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-md">
          <h2 className="font-display text-[28px] leading-tight text-soy">🎲 今天吃什么</h2>
          <p className="mt-3 text-base leading-7 text-soy/68">
            不想纠结的时候，让饭为大替你甩出一个可执行答案。
          </p>
        </div>

        <button type="button" onClick={onClick} className="button-primary gap-2 sm:min-w-[190px]">
          <Dices size={18} />
          现在帮我抽
        </button>
      </div>

      {result ? (
        <Link
          href={`/stores/${result.slug}`}
          className="mt-5 flex items-center justify-between gap-3 rounded-[20px] bg-card px-4 py-4 shadow-soft transition hover:-translate-y-0.5"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-orange/75">今日答案</p>
            <h3 className="mt-2 text-lg font-semibold text-soy">{result.name}</h3>
            <p className="mt-2 text-sm leading-7 text-soy/66">
              {result.signatureDish} · {result.distanceM} 米 · 人均 {result.averagePrice} 元
            </p>
          </div>
          <ArrowRight className="text-orange" />
        </Link>
      ) : null}
    </section>
  );
}
