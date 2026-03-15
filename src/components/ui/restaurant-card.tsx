"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Clock3, MapPin, UtensilsCrossed } from "lucide-react";

import { getOpenStateLabel } from "@/lib/display";
import type { Store } from "@/types/domain";

import { VoteButton } from "./vote-button";

interface RestaurantCardProps {
  store: Store;
  compact?: boolean;
  badge?: string;
}

export function RestaurantCard({ store, compact = false, badge }: RestaurantCardProps) {
  const [activeVote, setActiveVote] = useState<"up" | "down" | null>(null);
  const agreeCount = store.communityVotes.agree + (activeVote === "up" ? 1 : 0);
  const disagreeCount = store.communityVotes.disagree + (activeVote === "down" ? 1 : 0);

  function toggleVote(direction: "up" | "down") {
    setActiveVote((current) => (current === direction ? null : direction));
  }

  return (
    <article className="surface-card overflow-hidden p-4">
      <div className={`rounded-[20px] bg-gradient-to-br ${store.heroGradient} p-4`}>
        <div className="flex items-start justify-between gap-3">
          <span className="rounded-full bg-card/90 px-3 py-1 text-xs font-semibold text-soy shadow-soft">
            {badge ?? store.category}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-soy/70">
            <MapPin size={12} />
            {store.distanceM}m
          </span>
        </div>

        <div className={`${compact ? "mt-8" : "mt-12"} flex items-end justify-between gap-3`}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-soy/55">TOP PICK</p>
            <h3 className="mt-2 font-display text-xl font-semibold text-soy">{store.name}</h3>
            <p className="mt-2 text-sm leading-6 text-soy/70">{store.signatureDish}</p>
          </div>
          <div className="rounded-[18px] bg-card/88 p-3 text-orange shadow-soft">
            <UtensilsCrossed size={22} />
          </div>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm leading-6 text-soy/70">{store.coverLabel}</p>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-soy/55">
              <span className="inline-flex items-center gap-1">
                <Clock3 size={14} />
                {getOpenStateLabel(store.openNow)}
              </span>
              <span>人均 {store.averagePrice} 元</span>
            </div>
          </div>

          {store.source === "user" ? (
            <span className="inline-flex items-center rounded-2xl bg-cream px-3 py-2 text-xs font-semibold text-soy/55">
              待审核店铺
            </span>
          ) : (
            <Link href={`/stores/${store.slug}`} className="button-secondary gap-2 px-3 py-2 text-xs">
              去看看
              <ArrowRight size={14} />
            </Link>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {store.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="tag-chip">
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <VoteButton
            direction="up"
            count={agreeCount}
            label="想吃"
            compact
            active={activeVote === "up"}
            onClick={() => toggleVote("up")}
          />
          <VoteButton
            direction="down"
            count={disagreeCount}
            label="再想想"
            compact
            active={activeVote === "down"}
            onClick={() => toggleVote("down")}
          />
        </div>
      </div>
    </article>
  );
}
