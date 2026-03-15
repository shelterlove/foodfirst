import Link from "next/link";

import type { SceneShortcut } from "@/types/domain";

interface SceneShortcutsProps {
  campusId: string;
  items: SceneShortcut[];
}

export function SceneShortcuts({ campusId, items }: SceneShortcutsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {items.map((scene) => (
        <Link
          key={scene.id}
          href={`/discover?campus=${campusId}&scene=${scene.id}`}
          className="group rounded-[1.75rem] border border-white/70 bg-white/80 p-5 shadow-soft transition hover:-translate-y-1 hover:shadow-card"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-ember/80">{scene.mood}</p>
              <h3 className="mt-2 text-xl font-semibold text-soy">{scene.name}</h3>
            </div>
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-soy text-sm font-semibold text-rice">
              {scene.icon}
            </span>
          </div>
          <p className="mt-4 text-sm leading-7 text-soy/70">{scene.description}</p>
          <div className="mt-4 flex items-center justify-between text-sm font-medium text-soy/60">
            <span>直达按需找店</span>
            <span className="transition group-hover:translate-x-1">→</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
