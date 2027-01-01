import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";
import { projects } from "@/content/home";

export function Projects() {
  return (
    <Section id="projetos" className="flex flex-col gap-8">
      <SectionHeading index="01" eyebrow="Projetos" title="O que eu construí" />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
        {projects.map((p) => (
          <Card key={p.name} className="flex flex-col gap-3.5 p-7">
            <Badge variant={p.status.variant}>{p.status.label}</Badge>
            <h3 className="font-display text-2xl text-ink">{p.name}</h3>
            <p className="text-[15px] leading-relaxed text-body">{p.description}</p>
            <div className="mt-auto flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
            {p.link && (
              <a href={p.link.href} className="text-[15px] font-semibold">
                {p.link.label} →
              </a>
            )}
          </Card>
        ))}
      </div>
    </Section>
  );
}
