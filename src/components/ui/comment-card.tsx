"use client";

import { useState } from "react";

import type { MessageBoardPost } from "@/types/domain";

import { VoteButton } from "./vote-button";

interface CommentCardProps {
  comment: MessageBoardPost;
  activeVote?: "up" | "down" | null;
  onVoteChange?: (direction: "up" | "down") => void;
  onReplySubmit?: (payload: { author: string; content: string }) => void;
}

export function CommentCard({
  comment,
  activeVote = null,
  onVoteChange,
  onReplySubmit
}: CommentCardProps) {
  const [localVote, setLocalVote] = useState<"up" | "down" | null>(null);
  const [replying, setReplying] = useState(false);
  const [replyAuthor, setReplyAuthor] = useState("路过同学");
  const [replyContent, setReplyContent] = useState("");
  const avatar = comment.author.slice(0, 1);
  const resolvedVote = onVoteChange ? activeVote : localVote;
  const agreeCount = comment.agree + (resolvedVote === "up" ? 1 : 0);
  const disagreeCount = comment.disagree + (resolvedVote === "down" ? 1 : 0);

  function toggleVote(direction: "up" | "down") {
    if (onVoteChange) {
      onVoteChange(direction);
      return;
    }

    setLocalVote((current) => (current === direction ? null : direction));
  }

  function submitReply() {
    const trimmedAuthor = replyAuthor.trim() || "路过同学";
    const trimmedContent = replyContent.trim();

    if (!trimmedContent) {
      return;
    }

    onReplySubmit?.({
      author: trimmedAuthor,
      content: trimmedContent
    });
    setReplyContent("");
    setReplying(false);
  }

  return (
    <article className="rounded-[20px] border border-divider bg-cream/50 p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sun/35 text-sm font-bold text-soy">
          {avatar}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-semibold text-soy">{comment.author}</p>
            <span className="tag-chip">{comment.category}</span>
          </div>
          <p className="mt-2 text-[15px] leading-7 text-soy/70">{comment.content}</p>

          {comment.merchantReply ? (
            <div className="mt-3 rounded-[18px] bg-cream px-4 py-3 text-sm leading-6 text-soy/70">
              商家回复：{comment.merchantReply}
            </div>
          ) : null}

          {comment.replies?.length ? (
            <div className="mt-3 space-y-3">
              {comment.replies.map((reply) => (
                <div key={reply.id} className="rounded-[16px] bg-white/80 px-4 py-3 text-sm leading-6 text-soy/70">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-soy">{reply.author}</span>
                    <span className="text-xs text-soy/55">{reply.role === "merchant" ? "商家补充" : "同学回复"}</span>
                    <span className="text-xs text-soy/55">{reply.createdAt}</span>
                  </div>
                  <p className="mt-1">{reply.content}</p>
                </div>
              ))}
            </div>
          ) : null}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <VoteButton
              direction="up"
              count={agreeCount}
              compact
              active={resolvedVote === "up"}
              onClick={() => toggleVote("up")}
            />
            <VoteButton
              direction="down"
              count={disagreeCount}
              compact
              active={resolvedVote === "down"}
              onClick={() => toggleVote("down")}
            />
            <button
              type="button"
              onClick={() => setReplying((current) => !current)}
              className="inline-flex items-center rounded-2xl border border-divider bg-card px-3 py-2 text-xs font-semibold text-soy/70 transition hover:-translate-y-0.5 hover:shadow-soft"
            >
              回复这条留言
            </button>
          </div>

          {replying ? (
            <div className="mt-4 rounded-[18px] bg-white/80 p-4">
              <div className="grid gap-3 sm:grid-cols-[160px_minmax(0,1fr)]">
                <input
                  value={replyAuthor}
                  onChange={(event) => setReplyAuthor(event.target.value)}
                  className="rounded-2xl border border-divider bg-card px-4 py-3 text-sm text-soy outline-none focus:border-orange/40"
                  placeholder="你的名字"
                />
                <input
                  value={replyContent}
                  onChange={(event) => setReplyContent(event.target.value)}
                  className="rounded-2xl border border-divider bg-card px-4 py-3 text-sm text-soy outline-none focus:border-orange/40"
                  placeholder="补充一句现场体验或提醒"
                />
              </div>
              <div className="mt-3 flex justify-end">
                <button type="button" onClick={submitReply} className="button-secondary px-4 py-2">
                  提交回复
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
