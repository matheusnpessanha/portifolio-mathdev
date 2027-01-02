# mathpessa.dev — portfólio de Matheus Pessanha

Next.js 16 (App Router) + TypeScript + Tailwind CSS 4.

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Onde fica cada coisa

- `src/app/globals.css` — cores e fontes do design (tokens do Tailwind: `bg-surface`, `text-ink`, `text-accent`, `font-display`...).
- `src/app/(pt)/` — páginas em português, nos endereços de sempre. `src/app/(en)/en/` — as mesmas páginas em inglês, em `/en`. Os parênteses não aparecem na URL.
- `src/components/pages/` — o conteúdo de cada página, usado pelos dois idiomas.
- `src/components/layout/document.tsx` — `<html>` e fontes (Inter, Space Grotesk, JetBrains Mono via `next/font`).
- `src/config/i18n.ts` — idiomas e o endereço de cada página em cada um.
- `src/config/site.ts` — nome, e-mail e links (LinkedIn, GitHub, Instagram, currículo).
- `src/lib/metadata.ts` — título, descrição e imagem de compartilhamento por idioma.
- `src/components/ui/` — peças reutilizáveis: `Container`, `Badge`, `Tag`, `ButtonLink`, `SectionHeading`.
- `src/components/layout/` — `Header`, `Footer` e a troca de idioma.
- `src/content/pt/` e `src/content/en/` — textos em cada idioma: `ui.ts` (menu, títulos, botões, SEO), `home.ts`, `sollar.ts` e `cofris.ts`. Mudou um texto em português, mude também em inglês; se faltar um campo, o build acusa.
- `src/components/sections/` — uma seção por arquivo: hero, projects, lab, stack, experience, contact.
- `public/` — currículo em PDF do botão "Baixar currículo".
- `src/assets/` — foto usada no início.
- `public/opengraph-image.jpg` e `public/opengraph-image-en.jpg` — imagem que aparece ao compartilhar o link, em cada idioma.
- `src/app/global-not-found.tsx` — página 404, com texto nos dois idiomas.
- `src/app/(pt)/servicos/page.tsx` — página de serviços, em tema claro (`/servicos`), só em português.
- `src/content/services.ts` — textos da página de serviços: lista de serviços, etapas e preço.
- `src/components/services/` — peças usadas só na página de serviços.

## Roteiro

- [x] Etapa 2 — base do projeto, fontes e cores
- [x] Etapa 3 — seções da página inicial (projetos, Lab, stack, trajetória, contato)
- [x] Etapa 5 — SEO e imagem de compartilhamento
- [x] Página de serviços (para trocar o WhatsApp: `whatsapp` em `src/config/site.ts`)
- [x] Versão em inglês (início, Sollar e Cofri$)
- [ ] Domínio próprio (ao comprar, trocar `url` em `src/config/site.ts`)
