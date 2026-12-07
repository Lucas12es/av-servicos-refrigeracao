# AV Serviços | Refrigeração — Site institucional

Projeto da **LDT Negócios & Soluções**. Site institucional estático em **HTML5, CSS3 e JavaScript puro** — sem Node.js, sem build e sem frameworks.

## Escopo
- Tipo: Site institucional (5 páginas comerciais + 2 páginas legais + 404)
- Comerciais: `index.html` (Início), `servicos.html`, `segmentos.html`, `sobre.html`, `contato.html`
- Legais: `politica-de-privacidade.html`, `termos-de-uso.html`
- Extras: `404.html`, `sitemap.xml`, `robots.txt`, `_headers` (Cloudflare Pages), `deploy.bat`

## Estrutura
```
*.html             páginas
css/style.css      design system (tokens, componentes, responsivo)
js/main.js         menu, scroll, reveal, abas, contadores, formulário -> WhatsApp, mapa sob demanda
assets/img/        logo (branco e colorido), favicon, imagem Open Graph
```

## Como abrir localmente
Abra `index.html` no navegador (duplo clique). Não há dependências nem comandos de build.

## Tecnologias
HTML5 semântico, CSS3 (variáveis, grid, animações), JavaScript puro. Fontes Sora e Manrope (Google Fonts). Ícones em SVG inline.

## Dados da empresa usados
- WhatsApp: (45) 92000-8948
- Instagram: @avservicos.refrigeracao
- Endereço: R. Marechal Cândido Rondon, 4438 — Cascavel/PR (link do Google Maps no contato e no rodapé)
- Textos de serviços e segmentos baseados na descrição do perfil no Google e no Instagram.

## Formulário
Não há backend: o formulário valida os campos e abre o WhatsApp da empresa com a mensagem pronta. Nenhum dado fica armazenado no site.

## SEO
Title, description, canonical, Open Graph, Schema.org (`HVACBusiness`, `FAQPage`), sitemap e robots. O domínio usado nas URLs é `https://av-servi-os-refrigeracao.pages.dev` — **troque pelo domínio definitivo** (busca e substituição em todos os `.html`, `sitemap.xml` e `robots.txt`).
Google Analytics e Search Console: ainda **não** instalados (há um comentário no `<head>` indicando onde inserir o ID). Ao ativar, atualize a Política de Privacidade e avalie o aviso de cookies.

## Publicação
1. Execute `deploy.bat` (envia para o GitHub: `Lucas12es/av-servi-os-refrigeracao`).
2. No Cloudflare Pages, conecte o repositório: Framework preset **None**, Build command **vazio**, Output directory **/**.

## Pendências / confirmar com o cliente
- **Fotos:** imagens ilustrativas do Unsplash (licença livre), carregadas por link direto. Substituir por fotos reais de trabalhos da AV (baixar, otimizar em WebP e salvar em `assets/img/`).
- **Endereço:** confirmar bairro e CEP; o site mostra apenas rua, número e cidade.
- **Horário de atendimento, e-mail e CNPJ:** não informados; não aparecem no site.
- **Páginas legais:** texto-base; recomenda-se revisão jurídica.
- **Fontes:** carregadas do Google Fonts; para máxima performance/privacidade, hospedar localmente.
- **Lighthouse:** não medido neste ambiente — rodar após publicar.

Site por LDT Negócios & Soluções — https://ldtnegociosesolucoes.com
