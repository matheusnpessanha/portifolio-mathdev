import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";
import type { Locale } from "@/config/i18n";
import { content } from "@/content";

export function Stack({ lang }: { lang: Locale }) {
  const { ui, home } = content[lang];
  return (
    <Section id={ui.ids.stack} className="flex flex-col gap-8">
      <SectionHeading index="03" {...ui.sections.stack} />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-5">
        {home.stack.map((s) => (
          <div key={s.group} className="flex flex-col gap-3.5 rounded-2xl border border-border bg-surface p-6">
            <h3 className="text-[15px] font-semibold text-ink">{s.group}</h3>
            <div className="flex flex-wrap gap-2">
              {s.items.map((i) => (
                <Tag key={i}>{i}</Tag>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
