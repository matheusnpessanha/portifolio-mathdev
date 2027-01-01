import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { experiments, labIntro } from "@/content/home";

export function Lab() {
  return (
    <Section id="lab" className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading index="02" eyebrow="Lab" title="Em construção" />
        <p className="max-w-[440px] text-base leading-relaxed text-muted">{labIntro}</p>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
        {experiments.map((e) => (
          <article key={e.code} className="flex flex-col gap-3 rounded-2xl border border-dashed border-border-hover p-7">
            <span className="font-mono text-xs text-muted">{e.code}</span>
            <h3 className="font-display text-[22px] text-ink">{e.name}</h3>
            <p className="text-[15px] leading-relaxed text-body">{e.description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
