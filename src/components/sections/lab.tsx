import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Locale } from "@/config/i18n";
import { content } from "@/content";

export function Lab({ lang }: { lang: Locale }) {
  const { ui, home } = content[lang];
  return (
    <Section id={ui.ids.lab} className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading index="02" {...ui.sections.lab} />
        <p className="max-w-[440px] text-base leading-relaxed text-muted">{home.labIntro}</p>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
        {home.experiments.map((e) => (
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
