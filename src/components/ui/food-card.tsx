"use client";

import { useState } from "react";
import { ChefHat } from "lucide-react";

import { VoteButton } from "./vote-button";

interface FoodCardProps {
  title: string;
  subtitle: string;
  caption: string;
  agree: number;
  disagree: number;
  accent?: string;
}

export function FoodCard({
  title,
  subtitle,
  caption,
  agree,
  disagree,
  accent = "from-sun/50 via-orange/20 to-card"
}: FoodCardProps) {
  const [activeVote, setActiveVote] = useState<"up" | "down" | null>(null);
  const agreeCount = agree + (activeVote === "up" ? 1 : 0);
  const disagreeCount = disagree + (activeVote === "down" ? 1 : 0);

  function toggleVote(direction: "up" | "down") {
    setActiveVote((current) => (current === direction ? null : direction));
  }

  return (
    <article className="surface-card overflow-hidden p-4">
      <div className={`rounded-[18px] bg-gradient-to-br ${accent} p-4`}>
        <div className="inline-flex rounded-2xl bg-card/90 p-2 text-orange shadow-soft">
          <ChefHat size={18} />
        </div>
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-soy/55">{caption}</p>
        <h3 className="mt-2 text-lg font-semibold text-soy">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-soy/70">{subtitle}</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <VoteButton
          direction="up"
          count={agreeCount}
          compact
          label="想点"
          active={activeVote === "up"}
          onClick={() => toggleVote("up")}
        />
        <VoteButton
          direction="down"
          count={disagreeCount}
          compact
          label="再想想"
          active={activeVote === "down"}
          onClick={() => toggleVote("down")}
        />
      </div>
    </article>
  );
}
