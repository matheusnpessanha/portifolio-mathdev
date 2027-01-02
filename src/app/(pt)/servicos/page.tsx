import type { Metadata } from "next";
import { ContactLink } from "@/components/services/contact-link";
import { ServicesHeader } from "@/components/services/services-header";
import { ServicesHeading } from "@/components/services/services-heading";
import { BagIcon, BoltIcon, CalendarIcon, ClientIcon, CodeIcon, GlobeIcon } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { site } from "@/config/site";
import { content } from "@/content";
import {
  audiences,
  pricing,
  sampleAgenda,
  services,
  servicesSeo,
  steps,
  type ServiceIcon,
} from "@/content/services";

export const metadata: Metadata = {
  title: servicesSeo.title,
  description: servicesSeo.description,
  alternates: { canonical: "/servicos" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.name,
    url: "/servicos",
    title: servicesSeo.title,
    description: servicesSeo.description,
    // Um openGraph próprio substitui o do layout, por isso a imagem é repetida.
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: content.pt.ui.seo.title }],
  },
};

const icons: Record<ServiceIcon, typeof BoltIcon> = {
  calendar: CalendarIcon,
  client: ClientIcon,
  bolt: BoltIcon,
  globe: GlobeIcon,
  bag: BagIcon,
  code: CodeIcon,
};

export default function ServicesPage() {
  return (
    <div className="flex-1 bg-day text-day-text">
      <ServicesHeader />
      <main>
        <div className="bg-day-surface">
          <Section className="flex flex-wrap items-center gap-14 sm:!pt-[88px] sm:!pb-20">
            <div className="flex min-w-0 flex-[999_1_540px] flex-col gap-[22px]">
              <p className="font-mono text-[13px] tracking-[0.08em] text-day-accent uppercase">
                Sistemas para pequenos negócios
              </p>
              <h1 className="font-display text-[40px] leading-[1.05] font-bold text-day-ink sm:text-[60px]">
                Seu negócio organizado. Sem caderno, sem planilha perdida.
              </h1>
              <p className="max-w-[600px] text-lg leading-[1.55] text-day-muted sm:text-xl">
                Eu crio o sistema que o seu negócio precisa: agenda, clientes, vendas e lembretes no WhatsApp.
                Simples de usar no celular, feito sob medida.
              </p>
              <div className="mt-1.5 flex flex-wrap gap-3">
                <ContactLink label="Conversar sem compromisso" />
                <a
                  href="#como"
                  className="inline-flex items-center rounded-xl border border-day-border px-6 py-[15px] font-semibold text-cta hover:border-cta hover:text-cta"
                >
                  Como funciona
                </a>
              </div>
            </div>
            <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-3.5 rounded-3xl bg-cta p-5 sm:p-7">
              <p className="font-mono text-[13px] text-accent-soft">Agenda de hoje</p>
              <ul className="flex flex-col gap-3.5">
                {sampleAgenda.map((a) => (
                  <li
                    key={a.slot}
                    className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl bg-white px-4 py-3.5"
                  >
                    <span className="font-semibold text-day-ink">{a.slot}</span>
                    <span className={`text-sm ${a.waiting ? "text-day-wait" : "text-day-accent"}`}>{a.status}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-1 text-sm text-cta-text">Exemplo ilustrativo de tela</p>
            </div>
          </Section>
        </div>

        <Section className="flex flex-col gap-5 !pb-6">
          <h2 className="text-[17px] font-semibold text-day-ink">Para quem é</h2>
          <ul className="flex flex-wrap gap-2.5">
            {audiences.map((a) => (
              <li key={a} className="rounded-full bg-day-chip px-4 py-2 text-[15px] text-cta">
                {a}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="servicos" className="flex flex-col gap-8">
          <ServicesHeading eyebrow="O que eu faço" title="Como posso ajudar" />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
            {services.map((s) => {
              const Icon = icons[s.icon];
              return (
                <article
                  key={s.name}
                  className="flex flex-col gap-3.5 rounded-2xl border border-day-line bg-day-surface p-7 sm:p-8"
                >
                  <span className="text-day-accent">
                    <Icon size={32} />
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-day-ink">{s.name}</h3>
                  <p className="leading-relaxed text-day-muted">{s.description}</p>
                </article>
              );
            })}
          </div>
        </Section>

        <div className="border-y border-day-line bg-day-surface">
          <Section id="como" className="flex flex-col gap-8">
            <ServicesHeading eyebrow="Como funciona" title="Do primeiro papo ao sistema rodando" />
            <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(230px,100%),1fr))] gap-6">
              {steps.map((s, i) => (
                <li key={s.title} className="flex flex-col gap-2.5">
                  <span aria-hidden className="font-display text-[40px] leading-tight font-bold text-day-accent">
                    {i + 1}
                  </span>
                  <h3 className="text-[19px] font-semibold text-day-ink">{s.title}</h3>
                  <p className="text-[15px] leading-relaxed text-day-muted">{s.description}</p>
                </li>
              ))}
            </ol>
          </Section>
        </div>

        <Section id="precos" className="flex flex-wrap items-center gap-8">
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-3.5">
            <ServicesHeading eyebrow="Preços" title={pricing.title} />
            <p className="text-[17px] leading-relaxed text-day-muted">{pricing.description}</p>
            <h3 className="mt-4 text-[19px] font-semibold text-day-ink">{pricing.payment.title}</h3>
            <ol className="flex flex-col gap-3">
              {pricing.payment.parts.map((p) => (
                <li key={p.when} className="flex items-baseline gap-4 border-l-2 border-day-accent pl-4">
                  <span className="font-display text-2xl font-bold text-day-accent">{p.share}</span>
                  <span className="text-day-muted">{p.when}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="min-w-0 flex-[1_1_360px] rounded-2xl border-2 border-cta bg-day-surface p-6 sm:p-9">
            <h3 className="text-[15px] font-semibold text-day-accent">{pricing.label}</h3>
            <dl className="mt-2 divide-y divide-day-line">
              {pricing.items.map((item) => (
                <div key={item.service} className="flex items-center justify-between gap-4 py-3.5 last:pb-0">
                  <dt className="font-semibold text-day-ink">{item.service}</dt>
                  <dd className="flex shrink-0 flex-col items-end">
                    {item.prefix && <span className="text-sm text-day-muted">{item.prefix}</span>}
                    <span className="font-display text-2xl leading-tight font-bold text-day-ink">{item.price}</span>
                    {item.suffix && <span className="text-sm text-day-muted">{item.suffix}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        <Section id="contato" className="!pt-6 !pb-24">
          <div className="flex flex-col items-center gap-[18px] rounded-3xl bg-cta px-6 py-14 text-center sm:px-12">
            <h2 className="font-display text-3xl leading-[1.1] font-semibold text-white sm:text-[42px]">
              Vamos organizar o seu negócio?
            </h2>
            <p className="max-w-[520px] text-lg leading-relaxed text-cta-text">
              Me conte como funciona o seu dia a dia. A primeira conversa é gratuita.
            </p>
            <ContactLink variant="accent" />
            <p className="max-w-full break-words text-cta-text">
              {site.whatsapp && "ou "}
              <a href={`mailto:${site.email}`} className="text-white underline hover:text-accent-soft">
                {site.email}
              </a>
            </p>
            <p className="text-sm text-cta-text">
              {site.name} · Recife, PE · atendo todo o Brasil
            </p>
          </div>
        </Section>
      </main>
    </div>
  );
}
