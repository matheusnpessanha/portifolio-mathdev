export function ServicesHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="font-mono text-[13px] tracking-[0.08em] text-day-accent uppercase">{eyebrow}</p>
      <h2 className="mt-2 font-display text-3xl leading-tight font-semibold text-day-ink sm:text-[40px]">
        {title}
      </h2>
    </div>
  );
}
