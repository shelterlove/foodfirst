"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { getAddedStores } from "@/lib/demo-local-state";
import { getOpenStateLabel } from "@/lib/display";
import type { Campus, CampusSchool, Store } from "@/types/domain";

const schoolStyles: Record<
  string,
  {
    badge: string;
    panel: string;
    marker: string;
    overlay: string;
  }
> = {
  "donghu-tech": {
    badge: "bg-amber-100 text-orange",
    panel: "border-amber-200 bg-amber-50/85",
    marker: "bg-amber-50 text-soy border-amber-200",
    overlay: "rgba(255, 226, 163, 0.58)"
  },
  "jiangwan-normal": {
    badge: "bg-emerald-100 text-emerald-700",
    panel: "border-emerald-200 bg-emerald-50/85",
    marker: "bg-emerald-50 text-soy border-emerald-200",
    overlay: "rgba(198, 240, 220, 0.58)"
  },
  "xilin-media": {
    badge: "bg-sky-100 text-sky-700",
    panel: "border-sky-200 bg-sky-50/85",
    marker: "bg-sky-50 text-soy border-sky-200",
    overlay: "rgba(206, 232, 255, 0.58)"
  }
};

const schoolAreas: Record<
  string,
  {
    path: string;
    labelX: number;
    labelY: number;
    subLabelX: number;
    subLabelY: number;
  }
> = {
  "donghu-tech": {
    path: "M88 102 C132 84, 228 82, 304 102 C340 112, 362 140, 366 180 L362 236 C358 276, 338 302, 304 314 C238 338, 158 336, 104 314 C72 300, 54 272, 54 234 L54 168 C54 134, 66 112, 88 102 Z",
    labelX: 98,
    labelY: 128
    ,
    subLabelX: 98,
    subLabelY: 150
  },
  "jiangwan-normal": {
    path: "M116 446 C162 426, 256 422, 326 438 C360 446, 386 470, 396 500 L402 548 C408 586, 392 618, 360 636 C304 666, 198 670, 132 648 C100 638, 82 612, 82 578 L84 506 C84 476, 94 454, 116 446 Z",
    labelX: 144,
    labelY: 488
    ,
    subLabelX: 144,
    subLabelY: 510
  },
  "xilin-media": {
    path: "M618 166 C656 150, 748 148, 804 164 C840 174, 860 198, 864 232 L868 356 C868 394, 852 422, 822 438 C768 468, 676 470, 624 446 C594 432, 578 404, 578 368 L578 234 C578 202, 592 178, 618 166 Z",
    labelX: 634,
    labelY: 208
    ,
    subLabelX: 634,
    subLabelY: 230
  }
};

const cityBlocks = [
  { x: 54, y: 70, width: 94, height: 54 },
  { x: 160, y: 72, width: 128, height: 48 },
  { x: 300, y: 72, width: 86, height: 48 },
  { x: 564, y: 88, width: 90, height: 54 },
  { x: 670, y: 90, width: 118, height: 50 },
  { x: 802, y: 88, width: 106, height: 56 },
  { x: 60, y: 330, width: 114, height: 62 },
  { x: 184, y: 334, width: 148, height: 56 },
  { x: 560, y: 450, width: 132, height: 60 },
  { x: 708, y: 452, width: 110, height: 56 },
  { x: 828, y: 452, width: 108, height: 58 },
  { x: 56, y: 658, width: 124, height: 40 },
  { x: 194, y: 656, width: 154, height: 42 },
  { x: 562, y: 636, width: 160, height: 44 },
  { x: 736, y: 636, width: 180, height: 46 }
] as const;

const buildingRects = [
  { x: 106, y: 146, width: 70, height: 30 },
  { x: 190, y: 142, width: 82, height: 34 },
  { x: 122, y: 198, width: 62, height: 28 },
  { x: 206, y: 198, width: 92, height: 32 },
  { x: 144, y: 240, width: 124, height: 22 },
  { x: 146, y: 498, width: 82, height: 28 },
  { x: 246, y: 494, width: 92, height: 30 },
  { x: 166, y: 544, width: 74, height: 24 },
  { x: 256, y: 544, width: 92, height: 28 },
  { x: 206, y: 584, width: 100, height: 20 },
  { x: 642, y: 222, width: 86, height: 32 },
  { x: 738, y: 226, width: 58, height: 30 },
  { x: 650, y: 280, width: 72, height: 26 },
  { x: 740, y: 286, width: 64, height: 28 },
  { x: 664, y: 334, width: 128, height: 22 }
] as const;

const foodStreets = [
  {
    label: "理工东门生活街",
    x: 126,
    y: 286,
    width: 200,
    height: 26
  },
  {
    label: "师范南门小吃带",
    x: 134,
    y: 618,
    width: 218,
    height: 26
  },
  {
    label: "传媒夜市后街",
    x: 636,
    y: 394,
    width: 184,
    height: 26
  }
] as const;

const landmarkLabels = [
  { text: "湖滨桥", x: 478, y: 264 },
  { text: "公交站", x: 842, y: 154 }
] as const;

const USER_POSITION = {
  left: 52,
  top: 45
} as const;

const METERS_PER_PERCENT = 24;

function getStoreScore(store: Store) {
  return (
    store.communityVotes.agree -
    store.communityVotes.disagree +
    store.reviewCount +
    (store.openNow ? 24 : 0) +
    (store.status === "merchant-verified" ? 14 : 0)
  );
}

function getProjectedPoint(store: Store) {
  const rawX = store.mapPoint.x;
  const rawY = store.mapPoint.y;
  const hash = Array.from(store.slug).reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const xOffset = ((hash % 5) - 2) * 0.42;
  const yOffset = (((hash >> 2) % 5) - 2) * 0.32;

  if (store.schoolId === "donghu-tech") {
    const normalized = (rawX - 18) / (40 - 18);
    return {
      left: Math.min(32, Math.max(13.5, 14 + normalized * 17 + xOffset)),
      top: Math.min(44.2, Math.max(36.8, (rawY > 50 ? 42.2 : 38.8) + yOffset))
    };
  }

  if (store.schoolId === "jiangwan-normal") {
    const normalized = (rawX - 18) / (44 - 18);
    return {
      left: Math.min(33.5, Math.max(13.5, 14 + normalized * 19 + xOffset)),
      top: Math.min(84.5, Math.max(76.5, (rawY > 60 ? 82.4 : 78.8) + yOffset))
    };
  }

  const normalized = (rawX - 48) / (74 - 48);
  return {
    left: Math.min(83.5, Math.max(64.5, 65 + normalized * 17 + xOffset)),
    top: Math.min(55.8, Math.max(47.6, (rawY > 40 ? 53.8 : 49.8) + yOffset))
  };
}

function getMapDistanceM(store: Store) {
  const point = getProjectedPoint(store);
  const dx = point.left - USER_POSITION.left;
  const dy = point.top - USER_POSITION.top;
  return Math.round(Math.sqrt(dx * dx + dy * dy) * METERS_PER_PERCENT);
}

interface CampusMapExperienceProps {
  campuses: Campus[];
  schools: CampusSchool[];
  stores: Store[];
}

export function CampusMapExperience({ campuses, schools, stores }: CampusMapExperienceProps) {
  const currentCampus = campuses[0];
  const currentSchools = schools.filter((school) => school.campusId === currentCampus.id);
  const [addedStores, setAddedStores] = useState<Store[]>([]);
  const [selectedStoreSlug, setSelectedStoreSlug] = useState("");
  const [recommendedIndex, setRecommendedIndex] = useState(0);
  const [schoolFilter, setSchoolFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [openFilter, setOpenFilter] = useState<"open" | "all">("open");
  const [sortBy, setSortBy] = useState<"distance" | "price">("distance");

  useEffect(() => {
    setAddedStores(getAddedStores());
  }, []);

  const campusStores = useMemo(
    () => [...stores, ...addedStores].filter((store) => store.campusId === currentCampus.id),
    [addedStores, currentCampus.id, stores]
  );
  const categoryOptions = useMemo(
    () => Array.from(new Set(campusStores.map((store) => store.category))),
    [campusStores]
  );
  const filteredStores = useMemo(() => {
    return [...campusStores]
      .filter((store) => (schoolFilter === "all" ? true : store.schoolId === schoolFilter))
      .filter((store) => (categoryFilter === "all" ? true : store.category === categoryFilter))
      .filter((store) => (openFilter === "open" ? store.openNow : true))
      .sort((left, right) => {
        const leftDistance = getMapDistanceM(left);
        const rightDistance = getMapDistanceM(right);

        if (sortBy === "price") {
          if (left.averagePrice !== right.averagePrice) {
            return left.averagePrice - right.averagePrice;
          }
          return leftDistance - rightDistance;
        }

        if (leftDistance !== rightDistance) {
          return leftDistance - rightDistance;
        }
        return getStoreScore(right) - getStoreScore(left);
      });
  }, [campusStores, categoryFilter, openFilter, schoolFilter, sortBy]);
  const visibleStores = filteredStores;

  useEffect(() => {
    if (!visibleStores.some((store) => store.slug === selectedStoreSlug)) {
      setSelectedStoreSlug(visibleStores[0]?.slug ?? "");
    }
  }, [selectedStoreSlug, visibleStores]);

  useEffect(() => {
    if (recommendedIndex >= Math.max(visibleStores.slice(0, 5).length, 1)) {
      setRecommendedIndex(0);
    }
  }, [recommendedIndex, visibleStores]);

  const selectedStore = visibleStores.find((store) => store.slug === selectedStoreSlug) ?? visibleStores[0];
  const nearestFiveStores = visibleStores.slice(0, 5);
  const currentRecommendedStore = nearestFiveStores[recommendedIndex] ?? nearestFiveStores[0];

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <section className="surface-card p-5 sm:p-6">
        <div className="grid gap-3 xl:grid-cols-[minmax(0,1fr)_560px] xl:items-center">
          <h1 className="font-display text-[30px] font-bold leading-tight text-soy sm:text-[40px]">
            看看地图，
            <span className="text-orange">周边吃点</span>
          </h1>
          {currentRecommendedStore ? (
            <div className="grid grid-cols-[108px_minmax(0,1fr)] items-center gap-3">
              <div className="whitespace-nowrap text-[18px] font-semibold leading-none text-orange">
                当前推荐
              </div>
              <div className="flex items-center justify-between gap-4 rounded-[18px] border border-divider bg-card px-4 py-3">
                <button
                  type="button"
                  onClick={() => setSelectedStoreSlug(currentRecommendedStore.slug)}
                  className="min-w-0 flex-1 text-left"
                >
                  <div className="text-base font-semibold text-soy">{currentRecommendedStore.name}</div>
                  <div className="text-sm text-soy/58">
                    约 {getMapDistanceM(currentRecommendedStore)} 米 · 人均 {currentRecommendedStore.averagePrice} 元
                  </div>
                </button>
                {nearestFiveStores.length > 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setRecommendedIndex((current) => (current + 1) % nearestFiveStores.length)
                    }
                    className="button-primary shrink-0 px-4 py-2 text-sm"
                  >
                    换一家
                  </button>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>

      </section>

      <div className="mt-6 grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
        <aside className="surface-card p-5 xl:order-1">
          <div className="grid grid-cols-3 gap-2">
            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              className="w-full rounded-[16px] border border-divider bg-card px-3 py-3 text-sm font-medium text-soy outline-none"
            >
              <option value="all">不限</option>
              {categoryOptions.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            <select
              value={openFilter}
              onChange={(event) => setOpenFilter(event.target.value as "open" | "all")}
              className="w-full rounded-[16px] border border-divider bg-card px-3 py-3 text-sm font-medium text-soy outline-none"
            >
              <option value="open">营业中</option>
              <option value="all">全部</option>
            </select>
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as "distance" | "price")}
              className="w-full rounded-[16px] border border-divider bg-card px-3 py-3 text-sm font-medium text-soy outline-none"
            >
              <option value="distance">按距离</option>
              <option value="price">按价格</option>
            </select>
          </div>

          <div className="mt-5 max-h-[640px] space-y-4 overflow-y-auto pr-1">
            {visibleStores.map((store) => (
              store.source === "user" ? (
                <div
                  key={store.slug}
                  className={`rounded-[22px] border px-4 py-4 transition ${
                    selectedStore?.slug === store.slug
                      ? "border-orange/35 bg-orange/5 shadow-soft"
                      : "border-divider bg-card hover:-translate-y-0.5 hover:shadow-soft"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-base font-semibold text-soy">{store.name}</p>
                    <span className="text-sm text-soy/52">
                      {currentSchools.find((school) => school.id === store.schoolId)?.shortName}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-soy/62">
                    约 {getMapDistanceM(store)} 米 · 人均 {store.averagePrice} 元 · {getOpenStateLabel(store.openNow)}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm text-soy/58">
                    <span>{store.category} · {store.tags.slice(0, 1).join(" · ")}</span>
                    {store.source === "user" ? <span>待审核</span> : null}
                  </div>
                </div>
              ) : (
                <Link
                  key={store.slug}
                  href={`/stores/${store.slug}`}
                  className={`block rounded-[22px] border px-4 py-4 transition ${
                    selectedStore?.slug === store.slug
                      ? "border-orange/35 bg-orange/5 shadow-soft"
                      : "border-divider bg-card hover:-translate-y-0.5 hover:shadow-soft"
                  }`}
                  onMouseEnter={() => setSelectedStoreSlug(store.slug)}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-base font-semibold text-soy">{store.name}</p>
                    <span className="text-sm text-soy/52">
                      {currentSchools.find((school) => school.id === store.schoolId)?.shortName}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-soy/62">
                    约 {getMapDistanceM(store)} 米 · 人均 {store.averagePrice} 元 · {getOpenStateLabel(store.openNow)}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm text-soy/58">
                    <span>{store.category} · {store.tags.slice(0, 1).join(" · ")}</span>
                  </div>
                </Link>
              )
            ))}
          </div>
        </aside>

        <section className="surface-card p-5 xl:order-2">
          <div>
            <h2 className="text-2xl font-semibold text-soy">{currentCampus.name} 导览图</h2>
          </div>

          <div className="relative mt-4 h-[740px] overflow-hidden rounded-[34px] border border-divider bg-[#f6f1e7]">
            <svg viewBox="0 0 1000 760" className="absolute inset-0 h-full w-full">
              <defs>
                <linearGradient id="river-fill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#b6e4ff" stopOpacity="0.94" />
                  <stop offset="100%" stopColor="#def3ff" stopOpacity="0.98" />
                </linearGradient>
                <linearGradient id="road-fill" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="100%" stopColor="#fffdf9" />
                </linearGradient>
              </defs>

              <rect x="0" y="0" width="1000" height="760" fill="#f4efe5" />
              <rect x="18" y="22" width="964" height="716" rx="36" fill="#f7f2e9" stroke="rgba(90,45,12,0.05)" />

              {cityBlocks.map((block) => (
                <rect
                  key={`${block.x}-${block.y}`}
                  x={block.x}
                  y={block.y}
                  width={block.width}
                  height={block.height}
                  rx="16"
                  fill="rgba(214, 209, 201, 0.95)"
                  stroke="rgba(90,45,12,0.06)"
                />
              ))}

              <path
                d="M430 16 C394 110, 384 206, 404 304 C422 392, 422 488, 398 598 C388 646, 390 704, 412 744 L504 744 C482 704, 486 646, 498 600 C524 490, 524 390, 502 300 C480 210, 488 112, 532 16 Z"
                fill="url(#river-fill)"
                stroke="rgba(111,184,226,0.42)"
                strokeWidth="4"
              />
              <path
                d="M445 20 C418 108, 410 208, 430 302 C448 392, 448 484, 426 590"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="3"
                fill="none"
              />

              <path d="M56 168 H850" stroke="url(#road-fill)" strokeWidth="28" strokeLinecap="round" />
              <path d="M56 168 H850" stroke="#d6c9b5" strokeWidth="6" strokeLinecap="round" strokeDasharray="12 14" />
              <path d="M222 148 V650" stroke="url(#road-fill)" strokeWidth="28" strokeLinecap="round" />
              <path d="M222 148 V650" stroke="#d6c9b5" strokeWidth="6" strokeLinecap="round" strokeDasharray="12 14" />
              <path d="M244 532 H758" stroke="url(#road-fill)" strokeWidth="28" strokeLinecap="round" />
              <path d="M244 532 H758" stroke="#d6c9b5" strokeWidth="6" strokeLinecap="round" strokeDasharray="12 14" />
              <path d="M678 162 V586" stroke="url(#road-fill)" strokeWidth="28" strokeLinecap="round" />
              <path d="M678 162 V586" stroke="#d6c9b5" strokeWidth="6" strokeLinecap="round" strokeDasharray="12 14" />
              <path d="M704 560 H904" stroke="url(#road-fill)" strokeWidth="20" strokeLinecap="round" />
              <path d="M704 560 H904" stroke="#d6c9b5" strokeWidth="5" strokeLinecap="round" strokeDasharray="10 12" />

              <path d="M388 278 H538" stroke="url(#road-fill)" strokeWidth="16" strokeLinecap="round" />
              <path d="M390 510 H542" stroke="url(#road-fill)" strokeWidth="16" strokeLinecap="round" />
              <path d="M604 318 H744" stroke="url(#road-fill)" strokeWidth="16" strokeLinecap="round" />
              <path d="M116 298 H336" stroke="rgba(255,138,0,0.22)" strokeWidth="22" strokeLinecap="round" />
              <path d="M128 630 H352" stroke="rgba(255,138,0,0.22)" strokeWidth="22" strokeLinecap="round" />
              <path d="M634 408 H824" stroke="rgba(255,138,0,0.22)" strokeWidth="22" strokeLinecap="round" />

              {Object.entries(schoolAreas).map(([schoolId, area]) => (
                <path
                  key={schoolId}
                  d={area.path}
                  fill={schoolStyles[schoolId].overlay}
                  stroke="rgba(255,255,255,0.78)"
                  strokeWidth="2"
                />
              ))}

              {buildingRects.map((building) => (
                <rect
                  key={`${building.x}-${building.y}`}
                  x={building.x}
                  y={building.y}
                  width={building.width}
                  height={building.height}
                  rx="10"
                  fill="rgba(198, 193, 186, 0.96)"
                  stroke="rgba(90,45,12,0.1)"
                  strokeWidth="1"
                />
              ))}

              {foodStreets.map((street) => (
                <g key={street.label}>
                  <rect
                    x={street.x}
                    y={street.y}
                    width={street.width}
                    height={street.height}
                    rx="13"
                    fill="rgba(255,255,255,0.85)"
                    stroke="rgba(255,138,0,0.18)"
                  />
                  <text x={street.x + 12} y={street.y + 17} fill="#8b4f19" fontSize="12" fontWeight="700">
                    {street.label}
                  </text>
                </g>
              ))}

              <text x="72" y="180" fill="rgba(90,45,12,0.58)" fontSize="12" fontWeight="600">大学城主环路</text>
              <text x="260" y="226" fill="rgba(90,45,12,0.58)" fontSize="12" fontWeight="600" transform="rotate(90 260 226)">教学中轴</text>
              <text x="284" y="554" fill="rgba(90,45,12,0.58)" fontSize="12" fontWeight="600">宿舍生活街</text>
              <text x="742" y="272" fill="rgba(90,45,12,0.58)" fontSize="12" fontWeight="600" transform="rotate(90 742 272)">夜市后街</text>
              <text x="452" y="104" fill="rgba(90,45,12,0.58)" fontSize="13" fontWeight="700">东湖河道</text>

              {Object.entries(schoolAreas).map(([schoolId, area]) => (
                <g key={`${schoolId}-label`}>
                  <text x={area.labelX} y={area.labelY} fill="#5A2D0C" fontSize="17" fontWeight="700">
                    {currentSchools.find((school) => school.id === schoolId)?.name}
                  </text>
                  <text x={area.subLabelX} y={area.subLabelY} fill="rgba(90,45,12,0.56)" fontSize="11" fontWeight="600">
                    校园生活区
                  </text>
                </g>
              ))}

              {landmarkLabels.map((item) => (
                <text
                  key={item.text}
                  x={item.x}
                  y={item.y}
                  fill="rgba(90,45,12,0.58)"
                  fontSize="11"
                  fontWeight="700"
                >
                  {item.text}
                </text>
              ))}
            </svg>

            <div
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: "52%", top: "45%" }}
            >
              <span className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/10" />
              <span className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/14" />
              <span className="relative flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-red-500 shadow-soft" />
            </div>

            <div className="absolute right-5 top-5 rounded-[18px] border border-white/80 bg-white/92 px-4 py-3 text-sm text-soy shadow-soft backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-500" />
                <span>当前位置</span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-orange" />
                <span>店铺位置</span>
              </div>
            </div>

            {visibleStores.map((store) => {
              const active = selectedStore?.slug === store.slug;
              const point = getProjectedPoint(store);

              return (
                <button
                  key={store.slug}
                  type="button"
                  onClick={() => setSelectedStoreSlug(store.slug)}
                  className="absolute -translate-x-1/2 -translate-y-[85%] transition hover:scale-[1.03]"
                  style={{
                    left: `${point.left}%`,
                    top: `${point.top}%`
                  }}
                  aria-label={store.name}
                >
                  <span className="relative flex h-8 w-8 items-center justify-center">
                    {active ? (
                      <>
                        <span className="absolute h-10 w-10 rounded-full bg-orange/10" />
                        <span className="absolute h-7 w-7 rounded-full border border-orange/35 bg-orange/12" />
                        <span className="absolute bottom-[24px] left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 rounded-[2px] border-l border-t border-orange/35 bg-white" />
                        {store.source === "user" ? (
                          <span className="absolute bottom-[34px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-orange/20 bg-white/96 px-3 py-1 text-xs font-semibold text-soy shadow-soft">
                            {store.name}
                          </span>
                        ) : (
                          <Link
                            href={`/stores/${store.slug}`}
                            className="absolute bottom-[34px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-orange/20 bg-white/96 px-3 py-1 text-xs font-semibold text-soy shadow-soft transition hover:border-orange/40 hover:text-orange"
                          >
                            {store.name}
                          </Link>
                        )}
                      </>
                    ) : null}
                    <span
                      className={`relative rounded-full ${
                        active ? "h-4 w-4 bg-orange shadow-[0_0_0_4px_rgba(255,138,0,0.16)]" : "h-2.5 w-2.5 bg-orange/90"
                      }`}
                    />
                  </span>
                </button>
              );
            })}

          </div>
        </section>
      </div>
    </main>
  );
}
