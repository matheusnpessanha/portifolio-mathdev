import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { education, experience } from "@/content/home";

type Item = { period: string; title: string; description?: string; place?: string; highlights?: string[] };

function Timeline({ items }: { items: Item[] }) {
  return (
    <ol className="flex flex-col gap-7 border-l-2 border-border-strong pl-6">
      {items.map((i) => (
        <li key={i.title}>
          <p className="font-mono text-[13px] text-accent">{i.period}</p>
          <h3 className="mt-1.5 mb-1 text-[19px] font-semibold text-ink">{i.title}</h3>
          <p className="text-[15px] leading-relaxed text-body">{i.description ?? i.place}</p>
          {i.highlights && (
            <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 text-[15px] leading-relaxed text-body marker:text-accent">
              {i.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

export function Experience() {
  return (
    <Section id="experiencia" className="flex flex-wrap gap-12">
      <div className="flex flex-[1_1_480px] flex-col gap-7">
        <SectionHeading index="04" eyebrow="Experiência" title="Trajetória" />
        <Timeline items={experience} />
      </div>
      <div className="flex flex-[1_1_380px] flex-col gap-7">
        <SectionHeading eyebrow="Formação" title="Estudos" />
        <Timeline items={education} />
      </div>
    </Section>
  );
}
