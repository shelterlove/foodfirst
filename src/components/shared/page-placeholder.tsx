import Link from "next/link";

import { SiteHeader } from "@/components/shared/site-header";

interface PagePlaceholderProps {
  title: string;
  description: string;
}

export function PagePlaceholder({ title, description }: PagePlaceholderProps) {
  return (
    <div className="min-h-screen bg-rice text-soy">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
        <section className="rounded-[2rem] border border-soy/10 bg-white/75 p-8 shadow-card backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-ember/80">正在扩展</p>
          <h1 className="mt-4 font-display text-4xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-soy/70">{description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="rounded-full bg-soy px-5 py-3 text-sm font-semibold text-rice transition hover:-translate-y-0.5"
            >
              返回首页
            </Link>
            <Link
              href="/discover"
              className="rounded-full border border-soy/10 bg-rice px-5 py-3 text-sm font-semibold text-soy transition hover:-translate-y-0.5"
            >
              查看按需找店
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
