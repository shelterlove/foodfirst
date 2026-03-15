import { ThumbsDown, ThumbsUp } from "lucide-react";

interface VoteButtonProps {
  direction: "up" | "down";
  count: number;
  label?: string;
  active?: boolean;
  compact?: boolean;
  onClick?: () => void;
}

export function VoteButton({
  direction,
  count,
  label,
  active = false,
  compact = false,
  onClick
}: VoteButtonProps) {
  const isUp = direction === "up";
  const Icon = isUp ? ThumbsUp : ThumbsDown;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-2xl border px-3 py-2 font-semibold transition duration-200 hover:scale-[1.03] ${
        isUp
          ? active
            ? "border-like/20 bg-like/10 text-like"
            : "border-divider bg-card text-soy/70"
          : active
            ? "border-dislike/30 bg-dislike/15 text-soy/70"
            : "border-divider bg-card text-soy/70"
      } ${compact ? "px-2.5 py-1.5 text-xs" : "text-sm"}`}
    >
      <Icon size={compact ? 14 : 16} strokeWidth={2.2} />
      <span>{label ?? (isUp ? "赞同" : "不赞同")}</span>
      <span>{count}</span>
    </button>
  );
}
