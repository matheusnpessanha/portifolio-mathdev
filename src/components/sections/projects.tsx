import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ArrowIcon } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";
import type { Locale } from "@/config/i18n";
import { content } from "@/content";

export function Projects({ lang }: { lang: Locale }) {
  const { ui, home } = content[lang];
  const f = home.featuredProject;
  return (
    <Section id={ui.ids.projects} className="flex flex-col gap-8">
      <SectionHeading index="01" {...ui.sections.projects} />

      <Card className="flex flex-wrap gap-x-14 gap-y-6 p-6 sm:p-10">
        <div className="flex flex-[1_1_440px] flex-col gap-[18px]">
          <div className="flex flex-wrap gap-2">
            {f.badges.map((b) => (
              <Badge key={b.label} variant={b.variant}>
                {b.label}
              </Badge>
            ))}
          </div>
          <h3 className="font-display text-[32px] text-ink">{f.name}</h3>
          <p className="text-base leading-relaxed text-body">{f.description}</p>
        </div>
        <div className="flex flex-[1_1_340px] flex-col justify-end gap-[18px]">
          <p className="text-[15px] leading-relaxed text-muted">{f.role}</p>
          <div className="flex flex-wrap gap-2">
            {f.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
          <Link href={f.href} className="inline-flex items-center gap-2 self-start font-semibold">
            {ui.projects.view} <ArrowIcon />
          </Link>
        </div>
      </Card>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
        {home.projects.map((p) => (
          <Card key={p.name} className="flex flex-col gap-3.5 p-7">
            <div className="flex flex-wrap gap-2">
              <Badge variant={p.status.variant}>{p.status.label}</Badge>
              {p.kind && <Badge>{p.kind}</Badge>}
            </div>
            <h3 className="font-display text-2xl text-ink">{p.name}</h3>
            <p className="text-[15px] leading-relaxed text-body">{p.description}</p>
            <div className="mt-auto flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
            {(p.page || p.link) && (
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold">
                {p.page && (
                  <Link href={p.page} aria-label={`${ui.projects.view} ${p.name}`}>
                    {ui.projects.view} →
                  </Link>
                )}
                {p.link && (
                  <a href={p.link.href} target="_blank" rel="noopener noreferrer">
                    {p.link.label} ↗
                  </a>
                )}
              </div>
            )}
          </Card>
        ))}
      </div>
    </Section>
  );
}
