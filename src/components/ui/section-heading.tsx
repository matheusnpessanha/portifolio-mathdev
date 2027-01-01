type SectionHeadingProps = {
  index?: string;
  eyebrow: string;
  title: string;
};

export function SectionHeading({ index, eyebrow, title }: SectionHeadingProps) {
  return (
    <div>
      <p className="font-mono text-[13px] tracking-[0.08em] text-accent uppercase">
        {index ? `${index} · ` : ""}
        {eyebrow}
      </p>
      <h2 className="mt-2 font-display text-3xl leading-tight font-semibold text-ink sm:text-[40px]">
        {title}
      </h2>
    </div>
  );
}
