"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Dices } from "lucide-react";

import type { StoreSignalSummary } from "@/data/selectors";
import { getOpenStateLabel } from "@/lib/display";
import { getAddedStores } from "@/lib/demo-local-state";
import { recommendStores } from "@/lib/mock-ai";
import type { Campus, CampusSchool, SceneShortcut, Store } from "@/types/domain";

type OpenFilter = "all" | "open" | "closed";

const priceOptions = [
  { label: "25 元以内", value: 25 },
  { label: "35 元以内", value: 35 },
  { label: "50 元以内", value: 50 },
  { label: "不限", value: 999 }
];

const distanceOptions = [
  { label: "300 米", value: 300 },
  { label: "800 米", value: 800 },
  { label: "1200 米", value: 1200 },
  { label: "不限", value: 9999 }
];

const greetingOptions = [
  "记得好好吃饭哦 🙂",
  "对自己好一点哦 🙂",
  "慢慢选，吃开心最重要 🙂",
  "今天也要好好照顾自己 🙂"
] as const;

function matchOpenState(openNow: boolean, filter: OpenFilter) {
  if (filter === "all") {
    return true;
  }

  return filter === "open" ? openNow : !openNow;
}

interface MapExperienceProps {
  campuses: Campus[];
  schools: CampusSchool[];
  scenes: SceneShortcut[];
  stores: Store[];
  storeSignals: Record<string, StoreSignalSummary>;
}

export function MapExperience({ campuses, schools, scenes, stores, storeSignals }: MapExperienceProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [selectedCampusId, setSelectedCampusId] = useState(campuses[0].id);
  const [selectedSchoolId, setSelectedSchoolId] = useState("all");
  const [sceneId, setSceneId] = useState("all");
  const [category, setCategory] = useState("不限");
  const [priceLimit, setPriceLimit] = useState(999);
  const [distanceLimit, setDistanceLimit] = useState(9999);
  const [openFilter, setOpenFilter] = useState<OpenFilter>("open");
  const [people, setPeople] = useState(0);
  const [query, setQuery] = useState("预算 30，和同学下课后想找一家近一点、别太踩雷的。");
  const [topRecommendationIndex, setTopRecommendationIndex] = useState(0);
  const [greeting, setGreeting] = useState<(typeof greetingOptions)[number]>(greetingOptions[0]);
  const [addedStores, setAddedStores] = useState<Store[]>([]);
  const deferredQuery = useDeferredValue(query);

  useEffect(() => {
    setAddedStores(getAddedStores());
  }, []);

  useEffect(() => {
    setGreeting(greetingOptions[Math.floor(Math.random() * greetingOptions.length)]);
  }, []);

  useEffect(() => {
    const campusFromUrl = searchParams.get("campus");
    const schoolFromUrl = searchParams.get("school");
    const sceneFromUrl = searchParams.get("scene");
    const categoryFromUrl = searchParams.get("category");
    const priceFromUrl = searchParams.get("price");
    const distanceFromUrl = searchParams.get("distance");
    const openFromUrl = searchParams.get("open");
    const peopleFromUrl = searchParams.get("people");
    const queryFromUrl = searchParams.get("query");

    if (campusFromUrl && campuses.some((campus) => campus.id === campusFromUrl)) {
      setSelectedCampusId(campusFromUrl);
    }

    if (schoolFromUrl && (schoolFromUrl === "all" || schools.some((school) => school.id === schoolFromUrl))) {
      setSelectedSchoolId(schoolFromUrl);
    }

    if (sceneFromUrl && (sceneFromUrl === "all" || scenes.some((scene) => scene.id === sceneFromUrl))) {
      setSceneId(sceneFromUrl);
    }

    if (categoryFromUrl) {
      setCategory(categoryFromUrl);
    }

    if (priceFromUrl) {
      setPriceLimit(Number(priceFromUrl));
    }

    if (distanceFromUrl) {
      setDistanceLimit(Number(distanceFromUrl));
    }

    if (openFromUrl && ["all", "open", "closed"].includes(openFromUrl)) {
      setOpenFilter(openFromUrl as OpenFilter);
    }

    if (peopleFromUrl) {
      setPeople(Number(peopleFromUrl));
    }

    if (queryFromUrl) {
      setQuery(queryFromUrl);
    }
  }, [campuses, scenes, schools, searchParams]);

  const currentCampus = campuses.find((campus) => campus.id === selectedCampusId) ?? campuses[0];
  const currentSchools = schools.filter((school) => school.campusId === selectedCampusId);
  const schoolById = useMemo(
    () => Object.fromEntries(currentSchools.map((school) => [school.id, school])),
    [currentSchools]
  );

  const campusStores = [...stores, ...addedStores].filter((store) => store.campusId === selectedCampusId);
  const schoolScopedStores =
    selectedSchoolId === "all"
      ? campusStores
      : campusStores.filter((store) => store.schoolId === selectedSchoolId);
  const categoryOptions = ["不限", ...Array.from(new Set(schoolScopedStores.map((store) => store.category)))];

  const filteredStores = schoolScopedStores
    .filter((store) => (category === "不限" ? true : store.category === category))
    .filter((store) => store.averagePrice <= priceLimit)
    .filter((store) => store.distanceM <= distanceLimit)
    .filter((store) => (sceneId === "all" ? true : store.scenes.includes(sceneId)))
    .filter((store) => matchOpenState(store.openNow, openFilter))
    .sort((left, right) => {
      if (left.openNow !== right.openNow) {
        return Number(right.openNow) - Number(left.openNow);
      }
      if (left.distanceM !== right.distanceM) {
        return left.distanceM - right.distanceM;
      }
      return right.rating - left.rating;
    });

  const assistResults = useMemo(
    () =>
      filteredStores.length > 0
        ? recommendStores(
            {
              campusId: selectedCampusId,
              budget: priceLimit === 999 ? 60 : priceLimit,
              distanceLimit: distanceLimit === 9999 ? 2000 : distanceLimit,
              people,
              sceneId,
              category,
              query: deferredQuery
            },
            filteredStores
          )
        : [],
    [filteredStores, selectedCampusId, priceLimit, distanceLimit, people, sceneId, category, deferredQuery]
  );

  const orderedStores = useMemo(() => {
    const assistSlugs = assistResults.map((item) => item.store.slug);
    const remainingStores = filteredStores.filter((store) => !assistSlugs.includes(store.slug));
    return [...assistResults.map((item) => item.store), ...remainingStores];
  }, [assistResults, filteredStores]);

  useEffect(() => {
    if (!categoryOptions.includes(category)) {
      setCategory("不限");
    }
  }, [category, categoryOptions]);

  useEffect(() => {
    if (orderedStores.length === 0) {
      setTopRecommendationIndex(0);
      return;
    }

    if (topRecommendationIndex >= orderedStores.length) {
      setTopRecommendationIndex(0);
    }
  }, [orderedStores, topRecommendationIndex]);

  useEffect(() => {
    const nextParams = new URLSearchParams();

    if (selectedCampusId !== campuses[0].id) {
      nextParams.set("campus", selectedCampusId);
    } else {
      nextParams.set("campus", selectedCampusId);
    }

    if (selectedSchoolId !== "all") {
      nextParams.set("school", selectedSchoolId);
    }

    if (sceneId !== "all") {
      nextParams.set("scene", sceneId);
    }

    if (category !== "不限") {
      nextParams.set("category", category);
    }

    if (priceLimit !== 999) {
      nextParams.set("price", String(priceLimit));
    }

    if (distanceLimit !== 9999) {
      nextParams.set("distance", String(distanceLimit));
    }

    if (openFilter !== "open") {
      nextParams.set("open", openFilter);
    }

    if (people !== 0) {
      nextParams.set("people", String(people));
    }

    if (query.trim() && query.trim() !== "预算 30，和同学下课后想找一家近一点、别太踩雷的。") {
      nextParams.set("query", query.trim());
    }

    const nextQuery = nextParams.toString();
    const currentQuery = searchParams.toString();

    if (nextQuery !== currentQuery) {
      router.replace(nextQuery ? `${pathname}?${nextQuery}` : pathname, { scroll: false });
    }
  }, [
    campuses,
    category,
    distanceLimit,
    openFilter,
    pathname,
    people,
    priceLimit,
    query,
    router,
    sceneId,
    searchParams,
    selectedCampusId,
    selectedSchoolId
  ]);

  const topRecommendedStore = orderedStores[topRecommendationIndex] ?? orderedStores[0];
  const topRecommendedReason = topRecommendedStore
    ? assistResults.find((item) => item.store.slug === topRecommendedStore.slug)?.reason ??
      `步行约 ${topRecommendedStore.distanceM} 米，人均 ${topRecommendedStore.averagePrice} 元，${getOpenStateLabel(topRecommendedStore.openNow)}。`
    : undefined;
  const topRecommendedSchool =
    topRecommendedStore?.schoolId ? schoolById[topRecommendedStore.schoolId] : undefined;
  const topRecommendedInlineSummary = topRecommendedStore
    ? `人均 ${topRecommendedStore.averagePrice} 元 · 步行约 ${topRecommendedStore.distanceM} 米 · ${getOpenStateLabel(topRecommendedStore.openNow)} · ${topRecommendedStore.tags[0] ?? topRecommendedStore.category}`
    : "";

  function resetFilters() {
    setSelectedSchoolId("all");
    setSceneId("all");
    setCategory("不限");
    setPriceLimit(999);
    setDistanceLimit(9999);
    setOpenFilter("open");
    setPeople(0);
    setQuery("预算 30，和同学下课后想找一家近一点、别太踩雷的。");
  }

  function pickRandomStore() {
    if (orderedStores.length === 0) {
      return;
    }

    const targetIndex = Math.floor(Math.random() * orderedStores.length);
    setTopRecommendationIndex(targetIndex);
  }

  function pickNextRecommendedStore() {
    if (orderedStores.length <= 1) {
      return;
    }

    setTopRecommendationIndex((current) => (current + 1) % orderedStores.length);
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <section className="surface-card p-4 sm:p-5">
        <div className="grid gap-2 xl:grid-cols-[minmax(0,1fr)_640px] xl:items-center">
          <div>
            <h1 className="font-display text-[30px] font-bold leading-tight text-soy sm:text-[40px]">
              你提需求，
              <span className="text-orange">我来推荐</span>
            </h1>
          </div>
          {topRecommendedStore ? (
            <div className="grid grid-cols-[140px_minmax(0,1fr)] items-center gap-3">
              <div className="flex items-center gap-2 whitespace-nowrap text-[18px] font-semibold leading-none text-orange">
                <span>当前最推荐</span>
                <span aria-hidden="true">👍</span>
              </div>
              <div className="px-1 py-1">
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="space-y-1">
                      {topRecommendedStore.source === "user" ? (
                        <h2 className="text-xl font-semibold text-soy">{topRecommendedStore.name}</h2>
                      ) : (
                        <Link
                          href={`/stores/${topRecommendedStore.slug}`}
                          className="text-xl font-semibold text-soy transition hover:text-orange"
                        >
                          {topRecommendedStore.name}
                        </Link>
                      )}
                      <p className="text-sm leading-6 text-soy/66">{topRecommendedInlineSummary}</p>
                    </div>
                    {topRecommendedStore.source === "user" ? (
                      <p className="mt-2 text-sm text-soy/52">待审核店铺，详情还在补充中。</p>
                    ) : null}
                  </div>
                  {orderedStores.length > 1 ? (
                    <button type="button" onClick={pickNextRecommendedStore} className="button-primary shrink-0 px-4 py-2 text-sm">
                      换一家
                    </button>
                  ) : null}
                </div>
              </div>
            </div>
          ) : null}
        </div>

        <div className="mt-3 border-t border-divider/60 pt-3">
          <div className="flex flex-wrap items-center gap-2 xl:flex-nowrap">
            <label className="whitespace-nowrap">
              <select
                aria-label="场景"
                value={sceneId}
                onChange={(event) => setSceneId(event.target.value)}
                className="rounded-2xl border border-divider bg-card px-3 py-2 text-sm text-soy outline-none focus:border-orange/40"
              >
                <option value="all">场景：全部</option>
                {scenes.map((scene) => (
                  <option key={scene.id} value={scene.id}>
                    场景：{scene.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="whitespace-nowrap">
              <select
                aria-label="人数"
                value={people}
                onChange={(event) => setPeople(Number(event.target.value))}
                className="rounded-2xl border border-divider bg-card px-3 py-2 text-sm text-soy outline-none focus:border-orange/40"
              >
                <option value={0}>人数：不限</option>
                <option value={1}>人数：1 人</option>
                <option value={2}>人数：2 人</option>
                <option value={4}>人数：3 到 4 人</option>
                <option value={6}>人数：5 人以上</option>
              </select>
            </label>

            <label className="whitespace-nowrap">
              <select
                aria-label="高校片区"
                value={selectedSchoolId}
                onChange={(event) => setSelectedSchoolId(event.target.value)}
                className="rounded-2xl border border-divider bg-card px-3 py-2 text-sm text-soy outline-none focus:border-orange/40"
              >
                <option value="all">高校：全部</option>
                {currentSchools.map((school) => (
                  <option key={school.id} value={school.id}>
                    高校：{school.shortName}
                  </option>
                ))}
              </select>
            </label>

            <label className="whitespace-nowrap">
              <select
                aria-label="品类"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="rounded-2xl border border-divider bg-card px-3 py-2 text-sm text-soy outline-none focus:border-orange/40"
              >
                {categoryOptions.map((item) => (
                  <option key={item} value={item}>
                    品类：{item}
                  </option>
                ))}
              </select>
            </label>

            <label className="whitespace-nowrap">
              <select
                aria-label="价格"
                value={priceLimit}
                onChange={(event) => setPriceLimit(Number(event.target.value))}
                className="rounded-2xl border border-divider bg-card px-3 py-2 text-sm text-soy outline-none focus:border-orange/40"
              >
                {priceOptions.map((item) => (
                  <option key={item.label} value={item.value}>
                    价格：{item.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="whitespace-nowrap">
              <select
                aria-label="距离"
                value={distanceLimit}
                onChange={(event) => setDistanceLimit(Number(event.target.value))}
                className="rounded-2xl border border-divider bg-card px-3 py-2 text-sm text-soy outline-none focus:border-orange/40"
              >
                {distanceOptions.map((item) => (
                  <option key={item.label} value={item.value}>
                    距离：{item.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="whitespace-nowrap">
              <select
                aria-label="营业状态"
                value={openFilter}
                onChange={(event) => setOpenFilter(event.target.value as OpenFilter)}
                className="rounded-2xl border border-divider bg-card px-3 py-2 text-sm text-soy outline-none focus:border-orange/40"
              >
                <option value="open">营业：仅营业中</option>
                <option value="all">营业：全部</option>
                <option value="closed">营业：仅已打烊</option>
              </select>
            </label>

            <button type="button" onClick={resetFilters} className="button-secondary xl:ml-auto">
              重置
            </button>
          </div>
        </div>
      </section>

      <div className="mt-6">
        <section className="surface-card p-5">
          <div>
            <h2 className="text-2xl font-semibold text-soy">
              小饭为你找到了
              <span className="px-1 text-orange">{orderedStores.length}</span>
              家店铺哦，
              <span className="text-orange">{greeting}</span>
            </h2>
          </div>

          <div className="mt-5 grid gap-4 xl:grid-cols-3">
            {orderedStores.length > 0 ? (
              orderedStores.map((store, index) => {
                const topMessage = storeSignals[store.slug]?.topAgreedMessage;
                const latestMessage = storeSignals[store.slug]?.latestMessage;
                const school = store.schoolId ? schoolById[store.schoolId] : undefined;
                const keywordLine = store.tags.slice(0, 3).join(" · ");

                return store.source === "user" ? (
                  <article
                    key={store.slug}
                    className="rounded-[22px] border border-divider bg-card px-4 py-4 transition hover:-translate-y-0.5 hover:shadow-soft"
                  >
                    <h3 className="mt-3 text-xl font-semibold text-soy">{store.name}</h3>
                    <p className="mt-2 text-sm leading-7 text-soy/58">{keywordLine}</p>
                    <div className="mt-4 space-y-2">
                      <p className="text-sm leading-7 text-soy/58">
                        同学常提到：{topMessage?.content ?? "这家店最近还没有高认同留言。"}
                      </p>
                      <p className="text-sm leading-7 text-soy/58">
                        同学新提到：{latestMessage?.content ?? "这家店最近还没有新的留言。"}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3">
                      <p className="text-sm text-soy/52">
                        {store.distanceM} 米 · 人均 {store.averagePrice} 元 · {getOpenStateLabel(store.openNow)}
                      </p>
                      <span className="inline-flex items-center rounded-2xl bg-cream px-4 py-2 text-sm font-semibold text-soy/62">
                        待审核
                      </span>
                    </div>
                  </article>
                ) : (
                  <Link
                    key={store.slug}
                    href={`/stores/${store.slug}`}
                    className="block rounded-[22px] border border-divider bg-card px-4 py-4 transition hover:-translate-y-0.5 hover:shadow-soft"
                  >
                    <h3 className="mt-3 text-xl font-semibold text-soy">{store.name}</h3>
                    <p className="mt-2 text-sm leading-7 text-soy/58">{keywordLine}</p>
                    <div className="mt-4 space-y-2">
                      <p className="text-sm leading-7 text-soy/58">
                        同学常提到：{topMessage?.content ?? "这家店最近还没有高认同留言。"}
                      </p>
                      <p className="text-sm leading-7 text-soy/58">
                        同学新提到：{latestMessage?.content ?? "这家店最近还没有新的留言。"}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3">
                      <p className="text-sm text-soy/52">
                        {store.distanceM} 米 · 人均 {store.averagePrice} 元 · {getOpenStateLabel(store.openNow)}
                      </p>
                    </div>
                  </Link>
                );
              })
            ) : (
              <div className="rounded-[22px] border border-dashed border-divider bg-card px-4 py-8 text-center text-sm leading-7 text-soy/62">
                当前条件下没有结果，先放宽距离、切回全部高校，或者切回全部场景。
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
