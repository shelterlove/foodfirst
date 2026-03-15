import Image from "next/image";

interface BrandLogoProps {
  mode?: "full" | "icon";
  className?: string;
  priority?: boolean;
}

export function BrandLogo({
  mode = "full",
  className = "",
  priority = false
}: BrandLogoProps) {
  const wrapperClassName =
    mode === "icon"
      ? "relative h-14 w-14 overflow-hidden rounded-[20px] border border-white/70 bg-white/90 shadow-soft"
      : "relative h-[78px] w-[252px] shrink-0";

  return (
    <div className={`${wrapperClassName} ${className}`.trim()}>
      <Image
        src="/logo.png"
        alt={mode === "icon" ? "饭为大品牌图标" : "饭为大 Food First 品牌标识"}
        fill
        priority={priority}
        sizes={mode === "icon" ? "56px" : "252px"}
        className={mode === "icon" ? "object-cover object-left" : "object-contain object-center"}
      />
    </div>
  );
}
