import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import appHome from "@/assets/cofris-inicio.png";
import { ButtonLink } from "@/components/ui/button";
import { ArrowIcon } from "@/components/ui/icons";
import { Tag } from "@/components/ui/tag";
import { site } from "@/config/site";
import { cofris as c } from "@/content/cofris";

const title = "SaaS Cofri$";

export const metadata: Metadata = {
  title,
  description: c.summary,
  alternates: { canonical: "/projetos/cofris" },
  // Definir openGraph aqui substitui o do layout, por isso a imagem é repetida.
  openGraph: {
    type: "article",
    locale: "pt_BR",
    siteName: site.name,
    title,
    description: c.summary,
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630 }],
  },
};

function Eyebrow({ children }: { children: string }) {
  return <h2 className="font-mono text-[13px] tracking-[0.08em] text-accent uppercase">{children}</h2>;
}

export default function CofrisPage() {
  return (
    <article className="mx-auto flex w-full max-w-[1040px] flex-col gap-14 px-5 pt-10 pb-24 sm:px-8 sm:pt-12">
      <Link href="/#projetos" className="inline-flex items-center gap-2 self-start text-[15px] text-body hover:text-ink">
        <span aria-hidden>←</span> Voltar aos projetos
      </Link>

      <header className="-mt-4 flex flex-col gap-5">
        <p className="font-mono text-[13px] tracking-[0.08em] text-accent uppercase">SaaS</p>
        <h1 className="font-display text-[44px] leading-[1.05] font-bold text-ink sm:text-[60px]">{c.title}</h1>
        <p className="max-w-[760px] text-lg leading-normal text-body sm:text-[22px]">{c.summary}</p>
        <ButtonLink href={c.appUrl} target="_blank" rel="noopener noreferrer" className="self-start">
          Abrir o app <ArrowIcon />
        </ButtonLink>
        <p className="text-sm text-muted">{c.appNote}</p>
      </header>

      <Image
        src={appHome}
        alt="Página inicial do Cofri$, com o título Suas finanças, do seu jeito"
        sizes="(min-width: 1040px) 976px, 100vw"
        className="h-auto w-full rounded-[18px] border border-border"
        preload
      />

      <dl className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-px overflow-hidden rounded-[14px] border border-border bg-border">
        {c.facts.map((f) => (
          <div key={f.label} className="bg-surface p-5">
            <dt className="mb-1.5 text-[13px] text-muted">{f.label}</dt>
            <dd className={`font-semibold ${f.highlight ? "text-wip-text" : "text-ink"}`}>{f.value}</dd>
          </div>
        ))}
      </dl>

      <section className="flex flex-wrap gap-10">
        <div className="flex flex-[1_1_400px] flex-col gap-3.5">
          <Eyebrow>01 · O problema</Eyebrow>
          <p className="text-[17px] leading-[1.7] text-body">{c.problem}</p>
        </div>
        <div className="flex flex-[1_1_400px] flex-col gap-3.5">
          <Eyebrow>02 · A solução</Eyebrow>
          <p className="text-[17px] leading-[1.7] text-body">{c.solution}</p>
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <Eyebrow>03 · O que o app faz</Eyebrow>
        <div className="grid gap-5 sm:grid-cols-2">
          {c.features.map((f) => (
            <div key={f.title} className="flex flex-col gap-2.5 rounded-[14px] border border-border bg-surface p-6">
              <h3 className="text-lg font-semibold text-ink">{f.title}</h3>
              <p className="text-[15px] leading-relaxed text-body">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <Eyebrow>04 · Como é feito</Eyebrow>
        <div className="grid gap-5 md:grid-cols-3">
          {c.stack.map((s) => (
            <div key={s.title} className="flex flex-col gap-2.5 rounded-[14px] border border-border bg-surface p-6">
              <h3 className="text-lg font-semibold text-ink">{s.title}</h3>
              <p className="text-[15px] leading-relaxed text-body">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <Eyebrow>05 · Próximo passo, planejado</Eyebrow>
        <p className="rounded-[18px] border border-cta-border bg-cta p-6 font-display text-[22px] leading-snug text-white sm:p-8 sm:text-[26px]">
          {c.next.summary}
        </p>
        <div className="grid gap-5 md:grid-cols-3">
          {c.next.decisions.map((d) => (
            <div key={d.title} className="flex flex-col gap-2.5 rounded-[14px] border border-border bg-surface p-6">
              <h3 className="text-lg font-semibold text-ink">{d.title}</h3>
              <p className="text-[15px] leading-relaxed text-body">{d.text}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-2">
        {c.tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
    </article>
  );
}
