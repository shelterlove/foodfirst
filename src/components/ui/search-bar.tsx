import { MapPin, Search } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: () => void;
  campusLabel: string;
  placeholder?: string;
  submitLabel?: string;
}

export function SearchBar({
  value,
  onChange,
  onSubmit,
  campusLabel,
  placeholder = "搜店名、招牌菜，或者直接说想吃什么",
  submitLabel = "搜一搜"
}: SearchBarProps) {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit?.();
      }}
      className="surface-card flex flex-col gap-3 p-3 sm:flex-row sm:items-center"
    >
      <div className="flex flex-1 items-center gap-3 rounded-2xl bg-cream px-4 py-3">
        <Search size={18} className="text-orange" />
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-full bg-transparent text-sm text-soy outline-none placeholder:text-soy/40"
          placeholder={placeholder}
        />
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-2xl border border-divider bg-card px-3 py-3 text-sm font-medium text-soy/70">
          <MapPin size={16} className="text-orange" />
          <span>{campusLabel}</span>
        </div>
        {onSubmit ? (
          <button type="submit" className="button-primary min-w-[112px]">
            {submitLabel}
          </button>
        ) : (
          <span className="rounded-2xl bg-cream px-3 py-3 text-xs font-medium text-soy/55">输入即更新推荐</span>
        )}
      </div>
    </form>
  );
}
