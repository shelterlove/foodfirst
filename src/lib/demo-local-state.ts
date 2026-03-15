"use client";

import { schools } from "@/data/schools";
import type { MessageBoardPost, MessageReply, Review, Store } from "@/types/domain";

const STORAGE_KEYS = {
  stores: "foodfirst-demo-added-stores",
  messages: "foodfirst-demo-added-messages",
  messageReplies: "foodfirst-demo-message-replies",
  reviews: "foodfirst-demo-added-reviews",
  votes: "foodfirst-demo-votes"
} as const;

const mapOffsets = [
  { x: -8, y: -6 },
  { x: 9, y: -8 },
  { x: -10, y: 7 },
  { x: 10, y: 8 },
  { x: 2, y: -11 },
  { x: -3, y: 11 }
] as const;

type VoteDirection = "up" | "down";

function canUseStorage() {
  return typeof window !== "undefined";
}

function readStorage<T>(key: string, fallback: T): T {
  if (!canUseStorage()) {
    return fallback;
  }

  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T) {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(key, JSON.stringify(value));
}

function clampPoint(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-+/g, "-");
}

export function formatDemoDate() {
  return new Date().toISOString().slice(0, 10);
}

export function getAddedStores() {
  return readStorage<Store[]>(STORAGE_KEYS.stores, []);
}

export function saveAddedStore(store: Store) {
  const stores = getAddedStores();
  writeStorage(STORAGE_KEYS.stores, [store, ...stores.filter((item) => item.slug !== store.slug)]);
}

export function buildUserStore(input: {
  name: string;
  campusId: string;
  schoolId: string;
  category: string;
  signatureDish: string;
  averagePrice: number;
  address: string;
  hours: string;
  intro: string;
  coverLabel: string;
  sceneIds: string[];
  tags: string[];
  existingCount: number;
}): Store {
  const school = schools.find((item) => item.id === input.schoolId);
  const offset = mapOffsets[input.existingCount % mapOffsets.length];
  const baseX = school?.mapAnchor.x ?? 50;
  const baseY = school?.mapAnchor.y ?? 50;
  const slugSeed = slugify(input.name) || `user-store-${Date.now()}`;

  return {
    slug: `${slugSeed}-${Date.now().toString().slice(-4)}`,
    name: input.name,
    campusId: input.campusId,
    schoolId: input.schoolId,
    source: "user",
    category: input.category,
    signatureDish: input.signatureDish,
    averagePrice: input.averagePrice,
    priceBand: input.averagePrice <= 25 ? "¥" : input.averagePrice <= 40 ? "¥¥" : "¥¥¥",
    distanceM: 320 + (input.existingCount % 6) * 80,
    openNow: false,
    status: "pending-review",
    ownerClaimed: false,
    address: input.address,
    hours: input.hours,
    intro: input.intro,
    coverLabel: input.coverLabel,
    heroGradient: "from-amber-300 via-orange-200 to-yellow-100",
    mapPoint: {
      x: clampPoint(baseX + offset.x, 8, 92),
      y: clampPoint(baseY + offset.y, 10, 90),
      label: input.address
    },
    tags: input.tags.slice(0, 4),
    scenes: input.sceneIds,
    rating: 0,
    reviewCount: 0,
    communityVotes: {
      agree: 0,
      disagree: 0
    },
    signatureDishVotes: {
      agree: 0,
      disagree: 0
    },
    deals: [
      {
        title: "等待补充营业信息",
        detail: "这家店由同学提交，正在等待更多菜单和营业数据。",
        validUntil: "待审核"
      }
    ],
    metrics: {
      costPerformance: 4.2,
      portion: 4.2,
      speed: 4.0,
      peakHours: "等待更多同学补充"
    },
    aiSummary: {
      pros: ["位置已补录", "适合场景已补录", "等待更多真实反馈"],
      cons: ["评论还不够多", "营业状态待确认"],
      goodFor: input.sceneIds
    }
  };
}

export function getAddedMessages(storeSlug?: string) {
  const messages = readStorage<MessageBoardPost[]>(STORAGE_KEYS.messages, []);
  return storeSlug ? messages.filter((item) => item.storeSlug === storeSlug) : messages;
}

export function saveAddedMessage(message: MessageBoardPost) {
  const messages = getAddedMessages();
  writeStorage(STORAGE_KEYS.messages, [message, ...messages]);
}

export function appendReplyToMessage(storeSlug: string, messageId: string, reply: MessageReply) {
  const replyMap = readStorage<Record<string, MessageReply[]>>(STORAGE_KEYS.messageReplies, {});
  replyMap[`${storeSlug}:${messageId}`] = [...(replyMap[`${storeSlug}:${messageId}`] ?? []), reply];
  writeStorage(STORAGE_KEYS.messageReplies, replyMap);
}

export function getRepliesForMessage(storeSlug: string, messageId: string) {
  const replyMap = readStorage<Record<string, MessageReply[]>>(STORAGE_KEYS.messageReplies, {});
  return replyMap[`${storeSlug}:${messageId}`] ?? [];
}

export function getAddedReviews(storeSlug?: string) {
  const reviewItems = readStorage<Review[]>(STORAGE_KEYS.reviews, []);
  return storeSlug ? reviewItems.filter((item) => item.storeSlug === storeSlug) : reviewItems;
}

export function saveAddedReview(review: Review) {
  const reviews = getAddedReviews();
  writeStorage(STORAGE_KEYS.reviews, [review, ...reviews]);
}

export function getVoteMap() {
  return readStorage<Record<string, VoteDirection>>(STORAGE_KEYS.votes, {});
}

export function saveVote(key: string, direction: VoteDirection | null) {
  const votes = getVoteMap();

  if (direction === null) {
    delete votes[key];
  } else {
    votes[key] = direction;
  }

  writeStorage(STORAGE_KEYS.votes, votes);
}
