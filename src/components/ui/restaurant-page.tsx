"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AlertCircle, Bookmark, Camera, Clock3, MapPin, Share2, ThumbsDown, ThumbsUp } from "lucide-react";

import { getOpenStateLabel, getSceneLabel, getStoreStatusLabel } from "@/lib/display";
import {
  appendReplyToMessage,
  formatDemoDate,
  getAddedMessages,
  getAddedReviews,
  getRepliesForMessage,
  getVoteMap,
  saveAddedMessage,
  saveAddedReview,
  saveVote
} from "@/lib/demo-local-state";
import type { MerchantMenuItem, MessageBoardPost, MessageReply, Review, Store } from "@/types/domain";

import { CommentCard } from "./comment-card";

interface RestaurantPageProps {
  store: Store;
  comments: MessageBoardPost[];
  reviews: Review[];
  nearbyStores: Store[];
  menuItems: MerchantMenuItem[];
}

export function RestaurantPage({ store, comments, reviews, nearbyStores, menuItems }: RestaurantPageProps) {
  const [communityVote, setCommunityVote] = useState<"up" | "down" | null>(null);
  const [messageVotes, setMessageVotes] = useState<Record<string, "up" | "down">>({});
  const [reviewVotes, setReviewVotes] = useState<Record<string, "up" | "down">>({});
  const [messageSort, setMessageSort] = useState<"agreed" | "latest">("latest");
  const [reviewSort, setReviewSort] = useState<"latest" | "helpful">("latest");
  const [actionMessage, setActionMessage] = useState("");
  const [localComments, setLocalComments] = useState<MessageBoardPost[]>([]);
  const [localReviews, setLocalReviews] = useState<Review[]>([]);
  const [replyMap, setReplyMap] = useState<Record<string, MessageReply[]>>({});
  const [showMessageComposer, setShowMessageComposer] = useState(false);
  const [showReviewComposer, setShowReviewComposer] = useState(false);
  const [boardCategory, setBoardCategory] = useState<MessageBoardPost["category"]>("提醒");
  const [boardContent, setBoardContent] = useState("");
  const [reviewContent, setReviewContent] = useState("");

  useEffect(() => {
    const voteMap = getVoteMap();
    const currentMessageVotes = Object.fromEntries(
      Object.entries(voteMap)
        .filter(([key]) => key.startsWith(`message:${store.slug}:`))
        .map(([key, value]) => [key.replace(`message:${store.slug}:`, ""), value])
    ) as Record<string, "up" | "down">;
    const currentReviewVotes = Object.fromEntries(
      Object.entries(voteMap)
        .filter(([key]) => key.startsWith(`review:${store.slug}:`))
        .map(([key, value]) => [key.replace(`review:${store.slug}:`, ""), value])
    ) as Record<string, "up" | "down">;

    setCommunityVote(voteMap[`store:${store.slug}`] ?? null);
    setMessageVotes(currentMessageVotes);
    setReviewVotes(currentReviewVotes);

    const addedBoardItems = getAddedMessages(store.slug);
    const addedReviewItems = getAddedReviews(store.slug);
    const messageList = [...comments, ...addedBoardItems];
    const nextReplyMap = Object.fromEntries(
      messageList.map((item) => [item.id, getRepliesForMessage(store.slug, item.id)])
    );

    setLocalComments(addedBoardItems);
    setLocalReviews(addedReviewItems);
    setReplyMap(nextReplyMap);
  }, [comments, store.slug]);

  const mergedComments = useMemo(
    () =>
      [...comments, ...localComments].map((item) => ({
        ...item,
        replies: [...(item.replies ?? []), ...(replyMap[item.id] ?? [])]
      })),
    [comments, localComments, replyMap]
  );
  const mergedReviews = useMemo(() => [...reviews, ...localReviews], [localReviews, reviews]);

  function getCommentAgreeCount(comment: MessageBoardPost) {
    return comment.agree + (messageVotes[comment.id] === "up" ? 1 : 0);
  }

  function getReviewHelpfulCount(review: Review) {
    return review.helpful + (reviewVotes[review.id] === "up" ? 1 : 0);
  }

  const commentsByAgree = [...mergedComments].sort(
    (left, right) => getCommentAgreeCount(right) - getCommentAgreeCount(left)
  );
  const commentsByLatest = [...mergedComments].sort((left, right) => right.createdAt.localeCompare(left.createdAt));
  const goodForLabels = store.aiSummary.goodFor.slice(0, 3).map((item) => getSceneLabel(item));
  const communityAgreeCount = store.communityVotes.agree + (communityVote === "up" ? 1 : 0);
  const communityDisagreeCount = store.communityVotes.disagree + (communityVote === "down" ? 1 : 0);

  const menuItemsList = menuItems.length > 0 ? menuItems.slice(0, 4) : [
    { name: store.signatureDish, note: store.coverLabel, recommended: true, category: store.category, price: store.averagePrice }
  ];
  const visibleMessages = (messageSort === "latest" ? commentsByLatest : commentsByAgree).slice(0, 4);
  const visibleReviews = [...mergedReviews]
    .sort((left, right) =>
      reviewSort === "helpful"
        ? getReviewHelpfulCount(right) - getReviewHelpfulCount(left)
        : right.createdAt.localeCompare(left.createdAt)
    )
    .slice(0, 4);

  function announceAction(message: string) {
    setActionMessage(message);
    setTimeout(() => setActionMessage(""), 3000);
  }

  function toggleCommunityVote(direction: "up" | "down") {
    setCommunityVote((current) => {
      const nextVote = current === direction ? null : direction;
      saveVote(`store:${store.slug}`, nextVote);
      return nextVote;
    });
  }

  function toggleMessageVote(messageId: string, direction: "up" | "down") {
    setMessageVotes((current) => {
      const existing = current[messageId] ?? null;
      const nextVote = existing === direction ? null : direction;
      saveVote(`message:${store.slug}:${messageId}`, nextVote);
      if (nextVote === null) {
        const nextState = { ...current };
        delete nextState[messageId];
        return nextState;
      }
      return { ...current, [messageId]: nextVote };
    });
  }

  function toggleReviewHelpful(reviewId: string) {
    setReviewVotes((current) => {
      const nextVote = current[reviewId] === "up" ? null : "up";
      saveVote(`review:${store.slug}:${reviewId}`, nextVote);
      if (nextVote === null) {
        const nextState = { ...current };
        delete nextState[reviewId];
        return nextState;
      }
      return { ...current, [reviewId]: nextVote };
    });
  }

  function publishBoardMessage() {
    const trimmedContent = boardContent.trim();
    if (!trimmedContent) return;

    const nextMessage: MessageBoardPost = {
      id: `local-msg-${Date.now()}`,
      storeSlug: store.slug,
      category: boardCategory,
      author: "路过同学",
      content: trimmedContent,
      agree: 0,
      disagree: 0,
      createdAt: formatDemoDate()
    };

    saveAddedMessage(nextMessage);
    setLocalComments((current) => [nextMessage, ...current]);
    setBoardContent("");
    setShowMessageComposer(false);
    announceAction(`已发布一条新留言`);
  }

  function submitReply(messageId: string, payload: { author: string; content: string }) {
    const nextReply: MessageReply = {
      id: `reply-${Date.now()}`,
      author: payload.author,
      role: "student",
      content: payload.content,
      createdAt: formatDemoDate()
    };
    appendReplyToMessage(store.slug, messageId, nextReply);
    setReplyMap((current) => ({
      ...current,
      [messageId]: [...(current[messageId] ?? []), nextReply]
    }));
    announceAction(`已补充回复`);
  }

  function publishReview() {
    const trimmedContent = reviewContent.trim();
    if (!trimmedContent) return;

    const nextReview: Review = {
      id: `local-review-${Date.now()}`,
      storeSlug: store.slug,
      author: "今天也在选饭",
      scene: "下课快吃",
      tags: ["下课快吃", "已消费"],
      comment: trimmedContent,
      consumed: true,
      createdAt: formatDemoDate(),
      helpful: 0,
      images: []
    };

    saveAddedReview(nextReview);
    setLocalReviews((current) => [nextReview, ...current]);
    setReviewContent("");
    setShowReviewComposer(false);
    announceAction(`已补充一条评价`);
  }

  return (
    <section className="space-y-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[380px] bg-[radial-gradient(circle_at_50%_0%,rgba(255,195,0,0.12),transparent_50%),radial-gradient(circle_at_20%_20%,rgba(255,138,0,0.08),transparent_35%)]" />

      <section className="surface-card relative p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-2xl font-semibold leading-tight text-soy sm:text-3xl">{store.name}</h1>
            <span className="tag-chip text-xs">{store.category}</span>
            <span className="tag-chip bg-cream text-xs">{getStoreStatusLabel(store.status)}</span>
            <span className={`tag-chip text-xs ${store.openNow ? "bg-emerald-50 text-emerald-700" : "bg-cream"}`}>
              {getOpenStateLabel(store.openNow)}
            </span>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-2">
            <div className="flex items-center gap-2">
              <Link href="/discover" className="button-secondary text-xs">
                比较其他店
              </Link>
              <button
                type="button"
                onClick={() => announceAction("暂未开通预约点单服务，今天也要好好吃饭哦")}
                className="button-primary text-xs"
              >
                就这家
              </button>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => announceAction(`已收藏「${store.name}」`)}
                className="inline-flex items-center gap-1 rounded-full bg-cream px-2.5 py-1 text-xs font-medium text-soy/70 transition hover:bg-orange/10 hover:text-orange"
              >
                <Bookmark size={12} />
                收藏
              </button>
              <button
                type="button"
                onClick={() => announceAction(`已生成分享卡片`)}
                className="inline-flex items-center gap-1 rounded-full bg-cream px-2.5 py-1 text-xs font-medium text-soy/70 transition hover:bg-orange/10 hover:text-orange"
              >
                <Share2 size={12} />
                分享
              </button>
              <button
                type="button"
                onClick={() => announceAction(`已打开纠错入口`)}
                className="inline-flex items-center gap-1 rounded-full bg-cream px-2.5 py-1 text-xs font-medium text-soy/70 transition hover:bg-orange/10 hover:text-orange"
              >
                <AlertCircle size={12} />
                纠错
              </button>
              <button
                type="button"
                onClick={() => announceAction(`已打开上传照片入口`)}
                className="inline-flex items-center gap-1 rounded-full bg-cream px-2.5 py-1 text-xs font-medium text-soy/70 transition hover:bg-orange/10 hover:text-orange"
              >
                <Camera size={12} />
                上传照片
              </button>
            </div>
          </div>
        </div>
        {actionMessage ? <p className="mt-2 text-xs text-orange">{actionMessage}</p> : null}
        
        <p className="mt-2 text-sm leading-6 text-soy/70">{store.intro}</p>

        <div className="mt-3 flex flex-wrap gap-4 text-xs text-soy/55">
          <span className="inline-flex items-center gap-1">
            <MapPin size={12} />
            {store.distanceM} 米
          </span>
          <span>人均 {store.averagePrice} 元</span>
          <span className="inline-flex items-center gap-1">
            <Clock3 size={12} />
            {store.hours}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {store.tags.map((tag) => (
            <span key={tag} className="tag-chip text-xs">
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-[14px] bg-cream px-4 py-2.5">
            <p className="text-xs font-medium text-soy/55">适合场景</p>
            <p className="mt-0.5 text-sm text-soy">{goodForLabels.join(" / ")}</p>
          </div>
          <div className="rounded-[14px] bg-cream px-4 py-2.5">
            <p className="text-xs font-medium text-soy/55">高峰时段</p>
            <p className="mt-0.5 text-sm text-soy">{store.metrics.peakHours}</p>
          </div>
          <div className="rounded-[14px] bg-cream px-4 py-2.5">
            <p className="text-xs font-medium text-soy/55">社区投票</p>
            <div className="mt-1 flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleCommunityVote("up")}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition ${
                  communityVote === "up" ? "bg-orange text-white" : "bg-white text-soy hover:bg-orange/10"
                }`}
              >
                <ThumbsUp size={12} />
                {communityAgreeCount}
              </button>
              <button
                type="button"
                onClick={() => toggleCommunityVote("down")}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition ${
                  communityVote === "down" ? "bg-soy text-cream" : "bg-white text-soy hover:bg-soy/10"
                }`}
              >
                <ThumbsDown size={12} />
                {communityDisagreeCount}
              </button>
            </div>
          </div>
          <div className="rounded-[14px] bg-cream px-4 py-2.5">
            <p className="text-xs text-soy/55">本周特惠</p>
            <p className="mt-0.5 text-sm text-soy">{store.deals[0]?.title ?? "暂无特惠"}</p>
          </div>
        </div>

        <div className="mt-4 rounded-[14px] bg-cream px-4 py-2.5">
          <p className="text-xs text-soy/55">店铺地址</p>
          <p className="mt-0.5 text-sm text-soy">{store.address}</p>
        </div>
      </section>

      <section className="surface-card p-5">
        <h2 className="text-lg font-semibold text-soy">同学怎么说</h2>

        <div className="mt-5 grid gap-6 lg:grid-cols-2">
          <div>
            <div className="rounded-[16px] bg-sun/15 px-4 py-3">
              <h3 className="text-base font-semibold text-soy">留言板</h3>
              <p className="mt-1 text-xs text-soy/55">即时提醒、问问题、快速反馈</p>
            </div>

            <div className="mt-3 flex items-center gap-3">
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setMessageSort("latest")}
                  className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
                    messageSort === "latest" ? "bg-soy text-cream" : "bg-cream text-soy/55"
                  }`}
                >
                  最新
                </button>
                <button
                  type="button"
                  onClick={() => setMessageSort("agreed")}
                  className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
                    messageSort === "agreed" ? "bg-soy text-cream" : "bg-cream text-soy/55"
                  }`}
                >
                  最受认同
                </button>
              </div>
              <button
                type="button"
                onClick={() => setShowMessageComposer(!showMessageComposer)}
                className="text-xs font-medium text-orange hover:text-orange/80"
              >
                我要留言
              </button>
            </div>

            {showMessageComposer ? (
              <div className="mt-3 rounded-[14px] border border-divider bg-cream/50 p-3">
                <div className="flex gap-2">
                  <select
                    value={boardCategory}
                    onChange={(event) => setBoardCategory(event.target.value as MessageBoardPost["category"])}
                    className="rounded-lg border border-divider bg-white px-2 py-1.5 text-xs text-soy outline-none"
                  >
                    {["提醒", "建议", "吐槽", "夸夸", "许愿", "问问题"].map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                  <input
                    value={boardContent}
                    onChange={(event) => setBoardContent(event.target.value)}
                    className="flex-1 rounded-lg border border-divider bg-white px-3 py-1.5 text-xs text-soy outline-none focus:border-orange/40"
                    placeholder={boardCategory === "问问题" ? "想了解这家店的什么？" : "说一句..."}
                  />
                </div>
                <div className="mt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowMessageComposer(false)}
                    className="rounded px-2 py-1 text-xs text-soy/55"
                  >
                    取消
                  </button>
                  <button
                    type="button"
                    onClick={publishBoardMessage}
                    className="rounded bg-orange px-3 py-1 text-xs font-medium text-white"
                  >
                    发布
                  </button>
                </div>
              </div>
            ) : null}

            <div className="mt-3 space-y-2">
              {visibleMessages.length > 0 ? (
                visibleMessages.map((comment) => (
                  <CommentCard
                    key={comment.id}
                    comment={comment}
                    activeVote={messageVotes[comment.id] ?? null}
                    onVoteChange={(direction) => toggleMessageVote(comment.id, direction)}
                    onReplySubmit={(payload) => submitReply(comment.id, payload)}
                  />
                ))
              ) : (
                <div className="rounded-[14px] border border-dashed border-divider bg-cream/30 px-4 py-5 text-center text-xs text-soy/55">
                  还没有留言
                </div>
              )}
            </div>
          </div>

          <div>
            <div className="rounded-[16px] bg-orange/10 px-4 py-3">
              <h3 className="text-base font-semibold text-soy">评价</h3>
              <p className="mt-1 text-xs text-soy/55">完整体验、场景标签、消费认证</p>
            </div>

            <div className="mt-3 flex items-center gap-3">
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setReviewSort("latest")}
                  className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
                    reviewSort === "latest" ? "bg-soy text-cream" : "bg-cream text-soy/55"
                  }`}
                >
                  最新
                </button>
                <button
                  type="button"
                  onClick={() => setReviewSort("helpful")}
                  className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
                    reviewSort === "helpful" ? "bg-soy text-cream" : "bg-cream text-soy/55"
                  }`}
                >
                  最有帮助
                </button>
              </div>
              <button
                type="button"
                onClick={() => setShowReviewComposer(!showReviewComposer)}
                className="text-xs font-medium text-orange hover:text-orange/80"
              >
                我要评价
              </button>
            </div>

            {showReviewComposer ? (
              <div className="mt-3 rounded-[14px] border border-divider bg-cream/50 p-3">
                <input
                  value={reviewContent}
                  onChange={(event) => setReviewContent(event.target.value)}
                  className="w-full rounded-lg border border-divider bg-white px-3 py-1.5 text-xs text-soy outline-none focus:border-orange/40"
                  placeholder="用一句话说说这家店值不值得去..."
                />
                <div className="mt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowReviewComposer(false)}
                    className="rounded px-2 py-1 text-xs text-soy/55"
                  >
                    取消
                  </button>
                  <button
                    type="button"
                    onClick={publishReview}
                    className="rounded bg-orange px-3 py-1 text-xs font-medium text-white"
                  >
                    发布
                  </button>
                </div>
              </div>
            ) : null}

            <div className="mt-3 space-y-2">
              {visibleReviews.length > 0 ? (
                visibleReviews.map((review) => (
                  <article key={review.id} className="rounded-[20px] border border-divider bg-cream/50 p-4">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-sun/20 px-2.5 py-1 text-xs font-medium text-soy/70">{review.scene}</span>
                      {review.consumed ? <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-700">已消费</span> : null}
                    </div>
                    <p className="mt-3 text-[15px] leading-7 text-soy/70">{review.comment}</p>
                    <div className="mt-4 flex items-center justify-between text-xs text-soy/55">
                      <span>{review.author} · {review.createdAt}</span>
                      <button
                        type="button"
                        onClick={() => toggleReviewHelpful(review.id)}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-medium transition ${
                          reviewVotes[review.id] === "up" ? "bg-orange/10 text-orange" : "hover:bg-cream text-soy/70"
                        }`}
                      >
                        有帮助 {getReviewHelpfulCount(review)}
                      </button>
                    </div>
                  </article>
                ))
              ) : (
                <div className="rounded-[14px] border border-dashed border-divider bg-cream/30 px-4 py-5 text-center text-xs text-soy/55">
                  还没有评价
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="surface-card p-6">
        <h2 className="text-lg font-semibold text-soy">菜单推荐</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-[16px] bg-orange/10 px-4 py-4">
            <p className="text-xs font-medium text-orange">本周大家最爱</p>
            <p className="mt-2 font-semibold text-soy">{menuItemsList[0]?.name ?? store.signatureDish}</p>
            <p className="mt-1 text-xs text-soy/55">{menuItemsList[0]?.note ?? store.coverLabel}</p>
          </div>
          {menuItemsList.slice(1, 4).map((item, index) => (
            <div key={item.name} className="rounded-[16px] bg-cream px-4 py-4">
              <p className="text-xs font-medium text-soy/55">TOP {index + 2}</p>
              <p className="mt-2 font-semibold text-soy">{item.name}</p>
              <p className="mt-1 text-xs text-soy/55">{item.note}</p>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}