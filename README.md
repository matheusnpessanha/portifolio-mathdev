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
- `src/app/layout.tsx` — fontes (Inter, Space Grotesk, JetBrains Mono via `next/font`), metadados, header e footer.
- `src/config/site.ts` — nome, e-mail, links (LinkedIn, GitHub, Instagram, currículo) e menu.
- `src/components/ui/` — peças reutilizáveis: `Container`, `Badge`, `Tag`, `ButtonLink`, `SectionHeading`.
- `src/components/layout/` — `Header` e `Footer`.
- `src/content/home.ts` — textos dos projetos, Lab, stack e trajetória (projeto sem `link` aparece sem o botão).
- `src/components/sections/` — uma seção por arquivo: hero, projects, lab, stack, experience, contact.
- `public/` — currículo em PDF do botão "Baixar currículo".
- `src/assets/` — foto usada no início.
- `src/app/opengraph-image.jpg` — imagem que aparece ao compartilhar o link (texto alternativo no `.alt.txt`).
- `src/app/page.tsx` — página inicial (monta as seções).

## Roteiro

- [x] Etapa 2 — base do projeto, fontes e cores
- [x] Etapa 3 — seções da página inicial (projetos, Lab, stack, trajetória, contato)
- [x] Etapa 5 — SEO e imagem de compartilhamento
- [ ] Domínio próprio (ao comprar, trocar `url` em `src/config/site.ts`)
