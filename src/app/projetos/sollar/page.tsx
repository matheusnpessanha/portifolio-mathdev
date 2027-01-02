import type { Metadata } from "next";
import Link from "next/link";
import { Tag } from "@/components/ui/tag";
import { site } from "@/config/site";
import { sollar as s } from "@/content/sollar";

export const metadata: Metadata = {
  title: "Estudo de caso: Sollar Gestão",
  description: s.summary,
  alternates: { canonical: "/projetos/sollar" },
  // Definir openGraph aqui substitui o do layout, por isso a imagem é repetida.
  openGraph: {
    type: "article",
    locale: "pt_BR",
    siteName: site.name,
    title: "Estudo de caso: Sollar Gestão",
    description: s.summary,
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630 }],
  },
  // Fora do Google até o cliente autorizar a publicação.
  robots: { index: false, follow: false },
};

function Eyebrow({ children }: { children: string }) {
  return <p className="font-mono text-[13px] tracking-[0.08em] text-accent uppercase">{children}</p>;
}

function H2({ children }: { children: string }) {
  return <h2 className="mt-2 font-display text-[28px] leading-tight font-semibold text-ink sm:text-[32px]">{children}</h2>;
}

export default function SollarCaseStudy() {
  return (
    <article className="mx-auto flex w-full max-w-[1040px] flex-col gap-14 px-5 pt-10 pb-24 sm:px-8 sm:pt-12">
      <Link href="/#projetos" className="inline-flex items-center gap-2 self-start text-[15px] text-body hover:text-ink">
        <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
        Voltar aos projetos
      </Link>

      <header className="-mt-4 flex flex-col gap-5">
        <Eyebrow>Estudo de caso</Eyebrow>
        <h1 className="font-display text-[44px] leading-[1.05] font-bold text-ink sm:text-[60px]">{s.title}</h1>
        <p className="max-w-[760px] text-lg leading-normal text-body sm:text-[22px]">{s.summary}</p>
      </header>

      <dl className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-px overflow-hidden rounded-[14px] border border-border bg-border">
        {s.facts.map((f) => (
          <div key={f.label} className="bg-surface p-5">
            <dt className="mb-1.5 text-[13px] text-muted">{f.label}</dt>
            <dd className={`font-semibold ${f.highlight ? "text-ok-text" : "text-ink"}`}>{f.value}</dd>
          </div>
        ))}
      </dl>

      <section className="flex flex-wrap gap-10">
        <div className="flex flex-[1_1_400px] flex-col gap-3.5">
          <Eyebrow>01 · O problema</Eyebrow>
          <p className="text-[17px] leading-[1.7] text-body">{s.problem}</p>
        </div>
        <div className="flex flex-[1_1_400px] flex-col gap-3.5">
          <Eyebrow>02 · A solução</Eyebrow>
          <p className="text-[17px] leading-[1.7] text-body">{s.solution}</p>
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <div>
          <Eyebrow>03 · Arquitetura</Eyebrow>
          <H2>Do navegador ao banco de dados</H2>
        </div>
        <div className="flex flex-col gap-5 rounded-[18px] border border-border bg-[#071433] p-5 sm:p-7">
          <ol className="flex flex-col items-stretch gap-3 md:flex-row">
            {s.architecture.nodes.map((n, i) => (
              <li key={n.title} className="flex flex-1 flex-col items-stretch gap-3 md:flex-row">
                {i > 0 && (
                  <span aria-hidden className="self-center text-[22px] text-accent">
                    <span className="md:hidden">↓</span>
                    <span className="hidden md:inline">→</span>
                  </span>
                )}
                <div
                  className={`flex min-w-0 flex-1 flex-col gap-1.5 rounded-xl border bg-surface p-4 ${n.highlight ? "border-accent" : "border-border-strong"}`}
                >
                  <span className="text-[15px] font-semibold text-ink">{n.title}</span>
                  <span className="font-mono text-xs text-muted">{n.detail}</span>
                </div>
              </li>
            ))}
          </ol>
          <p className="rounded-xl border border-dashed border-border-hover px-4 py-3.5 font-mono text-[13px] text-muted">
            {s.architecture.footnote}
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <div>
          <Eyebrow>04 · Decisões técnicas</Eyebrow>
          <H2>Por que fiz assim</H2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {s.decisions.map((d) => (
            <div key={d.title} className="flex flex-col gap-2.5 rounded-[14px] border border-border bg-surface p-6">
              <h3 className="text-lg font-semibold text-ink">{d.title}</h3>
              <p className="text-[15px] leading-relaxed text-body">{d.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <Eyebrow>05 · Resultado</Eyebrow>
        <p className="rounded-[18px] border border-cta-border bg-cta p-6 font-display text-[22px] leading-snug text-white sm:p-8 sm:text-[26px]">
          {s.result}
        </p>
      </section>

      <div className="flex flex-wrap gap-2">
        {s.tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>

      <Link
        href={s.next.href}
        className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8 hover:text-ink"
      >
        <span className="text-sm text-muted">Próximo projeto</span>
        <span className="font-display text-[26px] text-ink">{s.next.label} →</span>
      </Link>
    </article>
  );
}
