import { Section } from "@/components/ui/section";
import type { Locale } from "@/config/i18n";
import { site } from "@/config/site";
import { content } from "@/content";

const socials = [
  { label: "LinkedIn", href: site.links.linkedin },
  { label: "GitHub", href: site.links.github },
  { label: "Instagram", href: site.links.instagram },
].flatMap((s) => (s.href ? [{ label: s.label, href: s.href }] : []));

export function Contact({ lang }: { lang: Locale }) {
  const { ui } = content[lang];
  return (
    <Section id={ui.ids.contact} className="!pb-24">
      <div className="flex flex-col items-center gap-5 rounded-2xl border border-cta-border bg-cta px-6 py-14 text-center sm:px-12">
        <p className="font-mono text-[13px] tracking-[0.08em] text-accent-soft uppercase">05 · {ui.contact.eyebrow}</p>
        <h2 className="font-display text-3xl leading-tight font-semibold text-white sm:text-[44px]">
          {ui.contact.title}
        </h2>
        <p className="max-w-[560px] text-[17px] leading-relaxed text-[#d3dcf0]">
          {ui.contact.text}
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <a
            href={`mailto:${site.email}`}
            className="max-w-full rounded-xl bg-accent px-[22px] py-3.5 text-sm font-semibold break-words text-bg sm:text-base hover:bg-accent-light hover:text-bg"
          >
            {site.email}
          </a>
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[#4a68b8] px-[22px] py-3.5 font-semibold text-white hover:border-accent hover:text-white"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}
