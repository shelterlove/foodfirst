"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

type DecisionStepId = "home" | "discover" | "store";

interface DecisionFlowProps {
  current: DecisionStepId;
  storeHref?: string;
}

const baseSteps: Array<{
  id: DecisionStepId;
  label: string;
  summary: string;
}> = [
  {
    id: "home",
    label: "1 先了解产品怎么帮你做决定",
    summary: "首页先讲清楚产品价值和主流程。"
  },
  {
    id: "discover",
    label: "2 按需找店",
    summary: "按标签缩小范围，直接拿到推荐结果。"
  },
  {
    id: "store",
    label: "3 看真实声音再决定",
    summary: "进店铺页看留言和正式评价。"
  }
];

export function DecisionFlow({ current, storeHref }: DecisionFlowProps) {
  const steps = baseSteps.map((step) => ({
    ...step,
    href: step.id === "store" ? storeHref ?? "/discover" : step.id === "home" ? "/" : "/discover"
  }));
  const currentStep = steps.find((step) => step.id === current) ?? steps[0];

  return (
    <section className="surface-muted px-4 py-3 sm:px-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-soy">
          当前路径
          <span className="ml-2 font-normal text-soy/58">{currentStep.summary}</span>
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {steps.map((step, index) => {
            const active = step.id === current;

            return (
              <div key={step.id} className="flex items-center gap-2">
                <Link
                  href={step.href}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? "bg-orange text-white shadow-soft"
                      : "border border-divider bg-card text-soy/70 hover:-translate-y-0.5"
                  }`}
                >
                  {step.label}
                </Link>
                {index < steps.length - 1 ? <ArrowRight size={14} className="text-soy/35" /> : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
