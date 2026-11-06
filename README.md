# FitBodys Pro — site (The Coach Kit)

Landing page, checkout e biblioteca do infoproduto B2B "The Coach Kit" para personal trainers,
na direção visual aprovada **A — Chalk & Plate**. Mesmo molde e stack do `motor-page`, `test-drive-hub` e `ler-amanha`.
Fonte do design: as telas exportadas em `figma/` (Overview, Research, Brand, Sitemap, Visual Direction 05,
06 Website Design, 07 Design System, Development & Delivery, Approval).

Copy do site em **en-US**, preço em USD, só cartão (regra do projeto). Comentários de código em pt-BR.

## Rodar

```bash
npm install        # o .npmrc já liga legacy-peer-deps
npm run dev        # http://localhost:5196
npm run checkout   # endpoint de pagamento em :8787 (o Vite proxia /api/* para ele)
npm run build      # tsc + vite build → dist/
npm run lint && npm run typecheck && npm test
```

## Stack

React 19 · Vite 8 · TypeScript (strict) · Tailwind CSS v4 · **Framer Motion** (`motion/react`) · fontes self-hosted
(@fontsource: Anton, IBM Plex Sans 400/600 — as 2 famílias do 07).

## Telas

| Rota | Tela do Figma (06) | Estados |
| --- | --- | --- |
| `/` | Home — desktop 1440 / mobile 390 | hero "Carregando a barra", kit com Loaded bar no scroll, prévia em abas, semana, licença, FAQ, sticky buy bar (mobile), banner de pagamento recusado (`?checkout=failed`) |
| `/checkout` | Checkout 2thx | resumo → "Opening secure checkout…" (bloqueia duplo clique) → página hospedada · erro ao abrir |
| `/thanks` | /thanks — desktop / mobile | `?ref=` → "Thank you — your kit is ready." + nº do pedido + próximos passos · sem `ref` → "We couldn't find this order." |
| `/access` | /access — deslogado / biblioteca / vazia | e-mail → link enviado (mensagem genérica) → biblioteca; link expirado; arquivos sendo preparados (auto-refresh 10 s) |
| `/legal/terms` `/legal/privacy` `/legal/refund` `/legal/license` | Legal (sitemap) | |
| qualquer outra | 404 | "This page isn't on the program." + Home / biblioteca, `noindex` |

URLs de demonstração: `/access?token=demo` (link válido), `/access?token=expired`, `/access?order=pending`
(arquivos sendo preparados), `/access?download=fail`, `/thanks?ref=FB-DEMO`, `/?checkout=failed`.

## Onde mexer

| O quê | Onde |
| --- | --- |
| Todo o texto do site | `src/shared/content.ts` |
| Cores, tipos e breakpoints | `src/styles.css` (`@theme`) |
| Tokens de motion (plate, stagger, overshoot, storyboard do hero) | `src/shared/motion/tokens.ts` |
| Componentes do 07 (Button, Plate, Loaded bar, Product contents row, Price tag, FAQ item…) | `src/shared/design-system/components/` |
| Código de cores das anilhas (módulo → cor) | `plates` em `content.ts` + `Plate.tsx` |

## Motion — "Carregando a barra" (Framer Motion)

Tokens do 07: `fast 160`, `base 300`, `slow 500`, `plate 420`, `stagger 180`, `reduced 150 ms`;
easing out `(.2,.8,.2,1)`, overshoot `(.34,1.56,.64,1)`, thud `ease-out`.

- **Hero (storyboard do 05):** t=0 barra vazia · 150 ms a headline sobe linha a linha (stagger 60) · 250 ms a anilha 25
  encaixa com overshoot · 20, 15, 10 e 5 a cada 180 ms, com "thud" de 2 px na barra a cada encaixe e a legenda do módulo
  junto · o CTA entra depois da última anilha (~1,5 s). Passar o mouse na legenda levanta a anilha correspondente.
- **What's inside:** a Loaded bar repete o gesto ao entrar na tela; cada linha entra como uma anilha (500 ms overshoot, stagger 120).
- **Prévia:** abas (tablist com setas/Home/End), troca com fade base; linhas da tabela em cascata.
- **Semana:** a barra se desenha e cada dia ganha a anilha do módulo. **Faixa final:** anilhas encaixam e as linhas sobem.
- **Checkout / biblioteca:** estados com motion/duration/base; linhas da biblioteca com stagger de 40 ms.
- **Reduced motion:** barra já carregada, sem overshoot nem thud; fades de 150 ms; sticky bar sem slide; texto
  "Opening secure checkout…" além do spinner. Nada pisca e nenhuma animação passa de 5 s.
- **Acessibilidade:** headline e CTA são HTML desde o primeiro paint (LCP, transform só — sem CLS); cor nunca é a única
  pista (cada anilha tem número + legenda); foco 3 px; alvos ≥ 44 px; FAQ com `aria-expanded`/`aria-controls`.

## Conteúdo fictício

Itens marcados como HIPÓTESE / A CONFIRMAR / PROPOSTO no Figma (preço US$117, título, autor, e-mail, reembolso de
14 dias, 12 meses de atualizações, versão/changelog, textos legais e disclaimer de saúde) estão com **valores fictícios de
tom final**. Procure por `FICTÍCIO` em `src/shared/content.ts` antes de publicar. O autor (nome e bio) é fictício e
continua sem foto — o Figma proíbe foto de banco e prova social inventada. Os dados das planilhas da prévia são
rotulados como "illustrative data".

## Pagamento (2thx · Dominipay / Stripe Connect) — mesmo molde do gta-vi

A cobrança nasce no endpoint Node `server/checkout.mjs`, que chama a API do Dominipay
(`POST /api/wallet/deposit/payment`) e devolve o `checkout_url` da página hospedada do Stripe
Connect. O browser nunca vê `token`/`secret` e nenhum dado de cartão passa pelo site.

1. `/checkout`: o comprador clica **Pay $117** → `POST /api/checkout` com `{ product: 'kit', ref }` (ref `FB-…`).
2. O servidor monta `{ token, secret, amount, method_pay: 'card', postback, return_url }` e redireciona para o `checkout_url`.
3. O provedor devolve para `/thanks?ref=<pedido>`. Sem `ref` (ou `session_id`), `/thanks` mostra "We couldn't find this order".
4. O `postback` aponta para `/api/webhook`, que hoje só registra o recebimento — liberar a biblioteca (`/access`) entra ali.

```bash
cp .env.example .env   # preencha DOMINIPAY_TOKEN, DOMINIPAY_SECRET e PUBLIC_SITE_URL
npm run checkout       # sobe o endpoint em :8787 (lê o .env)
npm run dev            # /api/* é proxiado para :8787 (também no npm run preview)
```

Sem as credenciais o endpoint responde `503 not_configured` e o checkout mostra um erro genérico — nada é cobrado.
O valor é definido no servidor (`PRICES` em `server/checkout.mjs`, `kit: 117`), não no cliente: o preço enviado pelo
browser é ignorado. Ao mudar `PRICE` em `src/shared/content.ts`, atualize os dois.

Em produção, o nginx faz `location /api/ → 127.0.0.1:8787` (ver `deploy/fit-bodys-pro.conf`) e o processo roda sob
systemd/supervisor.

## Diferenças conscientes em relação ao Figma

- O 08 propõe Astro + Cloudflare Pages com ≤ 60 KB de JS na home; aqui seguimos o molde dos outros sites
  (React + Framer Motion, nginx + endpoint Node), ~144 KB gzip no total.
- O 06 desenha o checkout 2thx com campos de cartão (mock da página hospedada). Como o cartão é digitado na página do
  provedor, o `/checkout` daqui mostra só o resumo e o botão Pay; recusado/erro de rede acontecem lá, e o retorno
  recusado cai no banner da home (`?checkout=failed`), como pede o sitemap.
- "How it works" (a semana: Monday intake → Friday check-in) e "License" entraram na home a partir do sitemap e dos
  links do nav — não há frame desenhado para elas no 06.
- As rotas legais seguem o sitemap (`/legal/*`); o 404 manda `noindex`, e o status HTTP 404 real fica a cargo do servidor.
- Eventos de analytics (`view_preview`, `click_cta`, `checkout_return`) ainda não estão ligados: falta escolher a ferramenta
  sem cookies de terceiros.
