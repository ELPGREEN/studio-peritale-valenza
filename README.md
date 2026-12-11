# Studio Peritale Valenza — site institucional

Página única (one-page) de luxo para **Studio Peritale Valenza · Alberto Raspagni** — perizie, gemmologia e orologeria, em Valenza (AL), Itália.

Construída do zero como uma versão mais sofisticada e completa da referência: estética editorial em preto, dourado e marfim, tipografia serifada, animações discretas e foco em conversão.

**Preview:** https://elpgreen.github.io/studio-peritale-valenza/  
**Repositório:** https://github.com/ELPGREEN/studio-peritale-valenza

---

## Como visualizar

Basta abrir `index.html` no navegador. Para o comportamento ideal (fontes, caminhos e cache), rode um servidor local:

```bash
cd studio-peritale-valenza
python3 -m http.server 8000
# abra http://localhost:8000
```

## Estrutura

```
studio-peritale-valenza/
├── index.html              # página completa (conteúdo em italiano)
├── robots.txt
├── sitemap.xml
├── CREDITS.md              # créditos das fotografias (Pexels)
├── README.md
└── assets/
    ├── css/style.css       # design system + responsivo + acessibilidade
    ├── js/main.js          # menu, reveals, contadores, lightbox, form, cookies
    └── img/                # imagens otimizadas (WebP/PNG) + OG
```

## O que foi entregue além da referência

- **Identidade de luxo**: preto profundo, dourado em gradiente, marfim, monograma SPV com coroa de louros, tipografia Cormorant Garamond + Jost.
- **Hero cinematográfico** com imagem em máscara suave, zoom lento e dados-chave (25+ anos, V geração, 3 áreas).
- **Seções completas**: Lo Studio, 5 Servizi, Metodo em 3 passos, Diferenciais, Valenza, Orologeria, Seleção de obras (galeria com lightbox), citação/CTA, FAQ, Contatti, footer.
- **Conversão**: CTA fixo no header, botão flutuante de WhatsApp, formulário com validação, seleção automática do serviço ao clicar em um card e fallback por e-mail.
- **Componentes que a referência não tinha**: política de privacidade, cookie policy, notas legais (em modal), banner de cookies, aviso de P. IVA, FAQ, galeria, navegação ativa, menu mobile em tela cheia.
- **SEO/Acessibilidade**: metadados Open Graph, JSON-LD `JewelryStore`, `robots.txt`, `sitemap.xml`, skip-link, foco visível, `aria-*`, `prefers-reduced-motion`.
- **Responsividade**: auditada de **320px a 1920px**, sem overflow horizontal; quebras próprias em 1120 / 1024 / 760 / 480 / 380px; imagens sempre com `object-fit: cover` e proporções controladas (sem esticamento).
- **Acabamento**: galeria editorial com painel de CTA, smeraldo na seleção de pedras, animação de entrada do hero, microinterações douradas e botões flutuantes que se recolhem ao descer.
- **Lighthouse (servidor local)**: Acessibilidade **100**, Boas práticas **100**, SEO **100**.

## Personalização rápida

### Cores e tipografia
Em `assets/css/style.css`, bloco `:root`:

```css
--ink: #0a0908;      /* fundo escuro */
--ivory: #f4eee2;    /* fundo claro */
--gold: #c9a961;     /* dourado principal */
--gold-2: #e6cf94;   /* dourado claro */
--serif: "Cormorant Garamond", serif;
--sans: "Jost", sans-serif;
```

### Conteúdo
Todo o texto está em `index.html`, em italiano. Os pontos que normalmente mudam:

- nome/contatos no header, `#contatti`, footer e JSON-LD;
- serviços em `.services-grid` (cada `data-service` alimenta o select do formulário);
- FAQ em `.faq-list`;
- textos legais em `assets/js/main.js`, objeto `LEGAL`.

### Formulário
Por padrão o envio abre o cliente de e-mail (`mailto:`), sem backend. Para enviar direto:

1. Crie um endpoint (Formspree, Netlify Forms, Basin etc.).
2. No `<form id="contact-form">`, preencha `data-endpoint="https://..."`
3. O JS já faz `POST` JSON e mostra o estado de sucesso — não precisa mexer em mais nada.

### Imagens
- Formato WebP; medidas declaradas em `width`/`height` para evitar layout shift.
- Para trocar, mantenha o mesmo nome de arquivo em `assets/img/` ou atualize o `src`.
- Créditos e origem em `CREDITS.md`.

## Antes de publicar (checklist)

- [ ] Inserir a **P. IVA / C.F.** real no footer (hoje `[da inserire]`).
- [ ] Revisar os textos legais (privacidade, cookie, notas) com um consultor — estão marcados como demonstração.
- [ ] Confirmar e-mail/telefone e, se possível, usar um e-mail de domínio próprio (ex.: `info@studioperitalevalenza.com`).
- [ ] Substituir as fotos de banco por fotos reais do atelier, do perito e de peças (com autorização), se desejado.
- [ ] Atualizar `canonical`, `og:url` e `sitemap.xml` para o domínio final.
- [ ] Configurar o endpoint do formulário e testar o envio.
- [ ] Adicionar Google Analytics/Consent Mode apenas se necessário (hoje não há rastreamento).

## Deploy

Site estático: arraste a pasta para Netlify, Vercel, Cloudflare Pages ou GitHub Pages. Nenhum build é necessário.

Repositório: **https://github.com/ELPGREEN/studio-peritale-valenza**

## Domínio, compartilhamento e favicons

- **Base URL atual:** preview no GitHub Pages (`https://elpgreen.github.io/studio-peritale-valenza/`).
- Ao publicar em `www.studioperitalevalenza.com`, troque a base em: `canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD (`@id`, `url`, `image`, `logo`), `robots.txt` e `sitemap.xml`.
- **Imagem de compartilhamento:** `assets/img/og.jpg` — 1200×630, JPEG (~53 KB), com monograma, marca e anel.
- **Favicons:** `favicon.ico` (16/32/48), `favicon.svg`, PNGs 16/32/48/64/180/192/512, `apple-touch-icon.png` e `site.webmanifest`.
- Após conectar o domínio, revalide o cache social: Facebook Sharing Debugger, LinkedIn Post Inspector e uma nova conversa no WhatsApp.

## Compatibilidade

Chrome, Edge, Safari e Firefox recentes. Usa `aspect-ratio`, `clamp()`, `svh`, IntersectionObserver e `inert` (com fallback natural). Respeita `prefers-reduced-motion`.

## Licenças

- Código: livre para uso do cliente.
- Fotografias: Pexels License (ver `CREDITS.md`).
- Marca e monograma: fornecidos pelo cliente.

---

**Observação:** este é um site de demonstração de alto padrão. As alegações institucionais (25+ anos, quinta geração, competência certificada etc.) vieram do material público do próprio estúdio e devem ser validadas pelo responsável antes da publicação.
