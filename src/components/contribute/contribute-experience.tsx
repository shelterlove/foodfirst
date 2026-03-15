"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { buildUserStore, formatDemoDate, getAddedStores, saveAddedStore } from "@/lib/demo-local-state";
import type { Campus, CampusSchool, ContributionRecord, SceneShortcut, Store } from "@/types/domain";

interface ContributeExperienceProps {
  campuses: Campus[];
  schools: CampusSchool[];
  scenes: SceneShortcut[];
  contributionGuides: ReadonlyArray<{
    id: string;
    title: string;
    summary: string;
    fields: readonly string[];
  }>;
  contributionRecords: ContributionRecord[];
}

export function ContributeExperience({
  campuses,
  schools,
  scenes,
  contributionGuides,
  contributionRecords
}: ContributeExperienceProps) {
  const [selectedCampusId, setSelectedCampusId] = useState(campuses[0].id);
  const [activeGuideId, setActiveGuideId] = useState<(typeof contributionGuides)[number]["id"]>("new-store");
  const [actionMessage, setActionMessage] = useState("");
  const [localAddedStores, setLocalAddedStores] = useState<Store[]>([]);
  const [newStoreForm, setNewStoreForm] = useState({
    name: "",
    schoolId: schools[0]?.id ?? "",
    category: "家常炒菜",
    signatureDish: "",
    averagePrice: "25",
    address: "",
    hours: "11:00 - 21:30",
    intro: "",
    coverLabel: ""
  });
  const [selectedScenes, setSelectedScenes] = useState<string[]>(scenes.slice(0, 2).map((scene) => scene.id));

  const currentCampus = campuses.find((campus) => campus.id === selectedCampusId) ?? campuses[0];
  const currentGuide = contributionGuides.find((guide) => guide.id === activeGuideId) ?? contributionGuides[0];
  const currentSchools = useMemo(
    () => schools.filter((school) => school.campusId === selectedCampusId),
    [schools, selectedCampusId]
  );
  const campusRecords = contributionRecords
    .filter((record) => record.campusId === selectedCampusId)
    .slice(0, 3);
  const visibleAddedStores = localAddedStores.filter((store) => store.campusId === selectedCampusId).slice(0, 4);

  useEffect(() => {
    setLocalAddedStores(getAddedStores());
  }, []);

  useEffect(() => {
    if (!currentSchools.some((school) => school.id === newStoreForm.schoolId)) {
      setNewStoreForm((current) => ({
        ...current,
        schoolId: currentSchools[0]?.id ?? ""
      }));
    }
  }, [currentSchools, newStoreForm.schoolId]);

  function updateNewStoreField(field: keyof typeof newStoreForm, value: string) {
    setNewStoreForm((current) => ({ ...current, [field]: value }));
  }

  function toggleScene(sceneId: string) {
    setSelectedScenes((current) =>
      current.includes(sceneId) ? current.filter((item) => item !== sceneId) : [...current, sceneId]
    );
  }

  function submitNewStore() {
    const trimmedName = newStoreForm.name.trim();
    const trimmedAddress = newStoreForm.address.trim();
    const trimmedIntro = newStoreForm.intro.trim();

    if (!trimmedName || !trimmedAddress || !trimmedIntro || selectedScenes.length === 0) {
      setActionMessage("新增店铺至少要补齐店名、位置、简介和适合场景。");
      return;
    }

    const tagSeed = [newStoreForm.category, ...selectedScenes.slice(0, 2).map((sceneId) => scenes.find((scene) => scene.id === sceneId)?.name ?? "校园补录")];
    const nextStore = buildUserStore({
      name: trimmedName,
      campusId: selectedCampusId,
      schoolId: newStoreForm.schoolId,
      category: newStoreForm.category,
      signatureDish: newStoreForm.signatureDish.trim() || `${newStoreForm.category}招牌`,
      averagePrice: Number(newStoreForm.averagePrice) || 25,
      address: trimmedAddress,
      hours: newStoreForm.hours.trim() || "11:00 - 21:30",
      intro: trimmedIntro,
      coverLabel: newStoreForm.coverLabel.trim() || `${trimmedName} 已收录，等待更多同学补充第一手信息。`,
      sceneIds: selectedScenes,
      tags: tagSeed,
      existingCount: localAddedStores.filter((store) => store.schoolId === newStoreForm.schoolId).length
    });

    saveAddedStore(nextStore);
    setLocalAddedStores((current) => [nextStore, ...current.filter((store) => store.slug !== nextStore.slug)]);
    setActionMessage(`已补录「${nextStore.name}」，现在可以在地图和按需找店页看到它。`);
    setNewStoreForm((current) => ({
      ...current,
      name: "",
      signatureDish: "",
      address: "",
      intro: "",
      coverLabel: ""
    }));
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="surface-card p-5 sm:p-6">
        <h1 className="mt-3 font-display text-[30px] leading-tight text-soy sm:text-[40px]">
          你这次想补哪类信息？
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-8 text-soy/68">
          把一家新店、一个纠错，或者一条现场信息补进来，让下一位同学更容易做决定。
        </p>
      </section>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <section className="surface-card p-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-[22px] font-semibold text-soy">先选共建类型</h2>
            </div>
            {campuses.length > 1 ? (
              <div className="flex flex-wrap gap-2">
                {campuses.map((campus) => {
                  const active = campus.id === selectedCampusId;

                  return (
                    <button
                      key={campus.id}
                      type="button"
                      onClick={() => setSelectedCampusId(campus.id)}
                      className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                        active
                          ? "bg-soy text-cream shadow-soft"
                          : "border border-divider bg-card text-soy/70"
                      }`}
                    >
                      {campus.name}
                    </button>
                  );
                })}
              </div>
            ) : (
              <span className="tag-chip">{currentCampus.name}</span>
            )}
          </div>

          <p className="mt-4 text-sm leading-7 text-soy/62">{currentCampus.description}</p>

          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {contributionGuides.map((guide) => {
              const active = guide.id === activeGuideId;

              return (
                <button
                  key={guide.id}
                  type="button"
                  onClick={() => setActiveGuideId(guide.id)}
                  className={`rounded-[22px] border px-4 py-4 text-left transition ${
                    active
                      ? "border-orange/30 bg-orange/5 shadow-soft"
                      : "border-divider bg-card hover:-translate-y-0.5 hover:shadow-soft"
                  }`}
                >
                  <p className="text-sm font-semibold text-soy">{guide.title}</p>
                  <p className="mt-2 text-sm leading-7 text-soy/62">{guide.summary}</p>
                </button>
              );
            })}
          </div>

          <div className="mt-6 rounded-[24px] bg-cream p-5">
            <h3 className="text-[20px] font-semibold text-soy">{currentGuide.title}</h3>
            <p className="mt-2 text-sm leading-7 text-soy/64">{currentGuide.summary}</p>

            {activeGuideId === "new-store" ? (
              <div className="mt-5 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-2">
                    <span className="text-sm font-medium text-soy/68">店名</span>
                    <input
                      value={newStoreForm.name}
                      onChange={(event) => updateNewStoreField("name", event.target.value)}
                      className="w-full rounded-2xl border border-divider bg-card px-4 py-3 text-sm text-soy outline-none focus:border-orange/40"
                      placeholder="例如：桥头木桶饭"
                    />
                  </label>

                  <label className="space-y-2">
                    <span className="text-sm font-medium text-soy/68">高校片区</span>
                    <select
                      value={newStoreForm.schoolId}
                      onChange={(event) => updateNewStoreField("schoolId", event.target.value)}
                      className="w-full rounded-2xl border border-divider bg-card px-4 py-3 text-sm text-soy outline-none focus:border-orange/40"
                    >
                      {currentSchools.map((school) => (
                        <option key={school.id} value={school.id}>
                          {school.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="space-y-2">
                    <span className="text-sm font-medium text-soy/68">品类</span>
                    <select
                      value={newStoreForm.category}
                      onChange={(event) => updateNewStoreField("category", event.target.value)}
                      className="w-full rounded-2xl border border-divider bg-card px-4 py-3 text-sm text-soy outline-none focus:border-orange/40"
                    >
                      {["家常炒菜", "木桶饭", "烧烤", "麻辣香锅", "盖饭", "面馆", "煲仔饭", "小火锅"].map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="space-y-2">
                    <span className="text-sm font-medium text-soy/68">大致人均</span>
                    <input
                      value={newStoreForm.averagePrice}
                      onChange={(event) => updateNewStoreField("averagePrice", event.target.value)}
                      className="w-full rounded-2xl border border-divider bg-card px-4 py-3 text-sm text-soy outline-none focus:border-orange/40"
                      placeholder="25"
                    />
                  </label>

                  <label className="space-y-2">
                    <span className="text-sm font-medium text-soy/68">招牌菜</span>
                    <input
                      value={newStoreForm.signatureDish}
                      onChange={(event) => updateNewStoreField("signatureDish", event.target.value)}
                      className="w-full rounded-2xl border border-divider bg-card px-4 py-3 text-sm text-soy outline-none focus:border-orange/40"
                      placeholder="例如：双椒小炒肉"
                    />
                  </label>

                  <label className="space-y-2">
                    <span className="text-sm font-medium text-soy/68">营业时间</span>
                    <input
                      value={newStoreForm.hours}
                      onChange={(event) => updateNewStoreField("hours", event.target.value)}
                      className="w-full rounded-2xl border border-divider bg-card px-4 py-3 text-sm text-soy outline-none focus:border-orange/40"
                      placeholder="11:00 - 21:30"
                    />
                  </label>
                </div>

                <label className="space-y-2">
                  <span className="text-sm font-medium text-soy/68">大致位置</span>
                  <input
                    value={newStoreForm.address}
                    onChange={(event) => updateNewStoreField("address", event.target.value)}
                    className="w-full rounded-2xl border border-divider bg-card px-4 py-3 text-sm text-soy outline-none focus:border-orange/40"
                    placeholder="例如：东湖理工大学北门旁，食光街拐角"
                  />
                </label>

                <div className="space-y-2">
                  <span className="text-sm font-medium text-soy/68">适合场景</span>
                  <div className="flex flex-wrap gap-2">
                    {scenes.map((scene) => {
                      const active = selectedScenes.includes(scene.id);

                      return (
                        <button
                          key={scene.id}
                          type="button"
                          onClick={() => toggleScene(scene.id)}
                          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                            active
                              ? "bg-orange text-white shadow-soft"
                              : "border border-divider bg-card text-soy/70"
                          }`}
                        >
                          {scene.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="space-y-2">
                  <span className="text-sm font-medium text-soy/68">一句简介</span>
                  <textarea
                    rows={4}
                    value={newStoreForm.intro}
                    onChange={(event) => updateNewStoreField("intro", event.target.value)}
                    className="w-full rounded-2xl border border-divider bg-card px-4 py-3 text-sm text-soy outline-none focus:border-orange/40"
                    placeholder="例如：主打热菜现炒，晚高峰学生多，但分量很扎实。"
                  />
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-medium text-soy/68">封面文案</span>
                  <input
                    value={newStoreForm.coverLabel}
                    onChange={(event) => updateNewStoreField("coverLabel", event.target.value)}
                    className="w-full rounded-2xl border border-divider bg-card px-4 py-3 text-sm text-soy outline-none focus:border-orange/40"
                    placeholder="例如：刚补录的一家热饭热菜新店"
                  />
                </label>
              </div>
            ) : (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {currentGuide.fields.map((field) => (
                  <label key={field} className="space-y-2">
                    <span className="text-sm font-medium text-soy/68">{field}</span>
                    {field.includes("说明") || field.includes("依据") ? (
                      <textarea
                        rows={4}
                        className="w-full rounded-2xl border border-divider bg-card px-4 py-3 text-sm text-soy outline-none focus:border-orange/40"
                        placeholder={`填写${field}`}
                      />
                    ) : (
                      <input
                        className="w-full rounded-2xl border border-divider bg-card px-4 py-3 text-sm text-soy outline-none focus:border-orange/40"
                        placeholder={`填写${field}`}
                      />
                    )}
                  </label>
                ))}
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm leading-7 text-soy/58">提交后会先进入待确认列表，你补录的内容会保存在当前设备里。</p>
              <button
                type="button"
                onClick={() =>
                  activeGuideId === "new-store"
                    ? submitNewStore()
                    : setActionMessage(`已提交「${currentGuide.title}」。`)
                }
                className="button-primary"
              >
                提交这条共建信息
              </button>
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <section className="surface-card p-5">
            <h2 className="mt-3 text-[22px] font-semibold text-soy">你刚补录的待审核店铺</h2>
            <div className="mt-5 space-y-4">
              {visibleAddedStores.length > 0 ? (
                visibleAddedStores.map((store) => {
                  const school = currentSchools.find((item) => item.id === store.schoolId);

                  return (
                    <article key={store.slug} className="rounded-[20px] border border-divider bg-card px-4 py-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="tag-chip bg-cream">待审核</span>
                        <span className="text-xs text-soy/48">{formatDemoDate()}</span>
                      </div>
                      <h3 className="mt-3 text-base font-semibold text-soy">{store.name}</h3>
                      <p className="mt-2 text-sm leading-7 text-soy/66">{store.coverLabel}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <span className="tag-chip">{school?.shortName ?? "片区待补充"}</span>
                        <span className="tag-chip">{store.category}</span>
                        <span className="tag-chip">人均 {store.averagePrice} 元</span>
                      </div>
                    </article>
                  );
                })
              ) : (
                <div className="rounded-[20px] border border-dashed border-divider bg-card px-4 py-8 text-center text-sm leading-7 text-soy/55">
                  你补录的新店会先出现在这里，再同步到地图和按需找店页。
                </div>
              )}
            </div>
          </section>

          <section className="surface-card p-5">
            <h2 className="mt-3 text-[22px] font-semibold text-soy">{currentCampus.name} 最近采集了什么</h2>
            <div className="mt-5 space-y-4">
              {campusRecords.map((record) => (
                <article key={record.id} className="rounded-[20px] border border-divider bg-card px-4 py-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="tag-chip">{record.status}</span>
                    <span className="text-xs text-soy/48">{record.createdAt}</span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-soy">{record.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-soy/66">{record.detail}</p>
                  <p className="mt-3 text-xs text-soy/48">{record.contributor}</p>
                  {record.storeSlug ? (
                    <Link href={`/stores/${record.storeSlug}`} className="button-secondary mt-4 px-3 py-2 text-xs">
                      查看关联店铺
                    </Link>
                  ) : null}
                </article>
              ))}
            </div>
          </section>
        </aside>
      </div>

      {actionMessage ? (
        <div className="mt-6 rounded-[20px] bg-cream px-4 py-4 text-sm leading-7 text-soy/66">{actionMessage}</div>
      ) : null}
    </main>
  );
}
