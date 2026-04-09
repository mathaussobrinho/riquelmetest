# Portfolio — Vite + React + WebGL

Portfólio em React com fundo **Three.js / React Three Fiber** (partículas + estrelas + esfera wireframe), **Framer Motion** nas rotas e UI cyber.

## Requisitos

- Node.js **20.19+** ou **22.12+** (recomendado para alinhar com Vite recente; este projeto usa **Vite 5** para compatibilidade ampla)

## Comandos

```bash
npm install
npm run dev
```

Abre o servidor em `http://localhost:5173`.

```bash
npm run build
npm run preview
```

Gera `dist/` e serve o build localmente.

## Repositório

Código-fonte: [github.com/mathaussobrinho/riquelmetest](https://github.com/mathaussobrinho/riquelmetest)

## Deploy

- **GitHub Pages:** o [`base`](vite.config.ts) em produção é `/riquelmetest/`. Após o push na `main`, o workflow [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) gera o build e publica. No repositório: **Settings → Pages → Source: GitHub Actions**. O site fica em `https://mathaussobrinho.github.io/riquelmetest/`.
- **Vercel / Netlify:** conecte o repo; build `npm run build`, saída `dist`. Ajuste `base` em [`vite.config.ts`](vite.config.ts) para `/` se o domínio for a raiz.

## Estrutura principal

- [`src/content/profile.ts`](src/content/profile.ts) — links, skills, textos de certificados
- [`src/fx/WebGLBackground.tsx`](src/fx/WebGLBackground.tsx) — canvas WebGL (carregamento lazy)
- [`src/fx/CyberScene.tsx`](src/fx/CyberScene.tsx) — cena 3D
- [`src/layout/Layout.tsx`](src/layout/Layout.tsx) — shell + `AnimatePresence`

Ativos estáticos (imagens) ficam em [`public/`](public/).

## Acessibilidade

Com `prefers-reduced-motion: reduce`, o WebGL é desativado e um fundo CSS leve é usado no lugar.
