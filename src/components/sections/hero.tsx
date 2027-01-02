import Image from "next/image";
import photo from "@/assets/matheus-pessanha.jpg";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { ArrowIcon, DownloadIcon } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { site } from "@/config/site";

export function Hero() {
  return (
    <Section id="inicio" className="flex flex-wrap items-center gap-14 !pt-16 !pb-20 sm:!pt-24">
      <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6">
        <Badge variant="ok" dot>
          Disponível para vagas e projetos freelance
        </Badge>
        <p className="font-mono text-base text-muted">Olá, eu sou</p>
        <h1 className="-mt-3 font-display text-5xl leading-[1.02] font-bold text-ink sm:text-7xl">
          {site.name}
          <span className="text-accent">_</span>
        </h1>
        <p className="max-w-[620px] text-lg leading-relaxed text-body sm:text-[22px]">{site.description}</p>
        <p className="text-base text-muted">
          Python · TypeScript · Django · NestJS · Next.js · AWS — Recife, Brasil
        </p>
        <div className="mt-2 flex flex-wrap gap-3">
          <ButtonLink href="#projetos">
            Ver projetos <ArrowIcon />
          </ButtonLink>
          {site.links.resume && (
            <ButtonLink href={site.links.resume} variant="outline" download>
              <DownloadIcon /> Baixar currículo
            </ButtonLink>
          )}
        </div>
      </div>

      <div className="flex flex-[1_1_340px] flex-col gap-4">
        <Image
          src={photo}
          alt={`Foto de ${site.name}`}
          preload
          placeholder="blur"
          sizes="(min-width: 1024px) 400px, 100vw"
          className="aspect-square w-full rounded-3xl border border-border-strong object-cover"
        />
        <div className="rounded-2xl border border-border bg-surface px-[18px] py-4 font-mono text-[13px] leading-[1.7] text-muted">
          <div>
            <span className="text-accent">$</span> whoami
          </div>
          <div className="text-text">backend · infra · produto</div>
          <div>
            <span className="text-accent">$</span> now
          </div>
          <div className="text-text">Sollar Gestão + CleaningOps</div>
        </div>
      </div>
    </Section>
  );
}
