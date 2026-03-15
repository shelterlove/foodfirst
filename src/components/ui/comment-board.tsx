import type { MessageBoardPost } from "@/types/domain";

import { CommentCard } from "./comment-card";

interface CommentBoardProps {
  title?: string;
  description?: string;
  comments: MessageBoardPost[];
}

export function CommentBoard({
  title = "社区评论",
  description = "这里更适合看同学们最近的提醒、吐槽和现场反馈。",
  comments
}: CommentBoardProps) {
  return (
    <section className="surface-card p-5">
      <h2 className="text-[22px] font-semibold text-soy">{title}</h2>
      <p className="mt-2 text-base leading-7 text-soy/66">{description}</p>

      <div className="mt-5 space-y-4">
        {comments.length > 0 ? (
          comments.map((comment) => <CommentCard key={comment.id} comment={comment} />)
        ) : (
          <div className="rounded-[20px] border border-dashed border-divider bg-card px-4 py-8 text-center text-sm leading-7 text-soy/55">
            这家店还没有新的社区声音，欢迎做第一个发言的人。
          </div>
        )}
      </div>
    </section>
  );
}
