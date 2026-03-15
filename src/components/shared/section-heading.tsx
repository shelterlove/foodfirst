interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember/80">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-semibold text-soy sm:text-4xl">{title}</h2>
      <p className="mt-3 text-sm leading-6 text-soy/70">{description}</p>
    </div>
  );
}
