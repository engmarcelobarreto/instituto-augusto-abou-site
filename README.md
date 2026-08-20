# Instituto Augusto Abou — Site institucional

Site estático multi-página (HTML/CSS/JS, sem build) do Instituto Augusto Abou, dedicado à conscientização e apoio à doação de medula óssea.

## Estrutura

```
index.html               Início (hub)
sobre.html                Sobre o Instituto
seja-doador.html          Como ser doador (educativo + links oficiais REDOME)
apoiar.html                Doação financeira e outras formas de ajudar
contato.html               Formulário + mapa
privacidade.html           Política de Privacidade (LGPD)
termos.html                 Termos de Uso
diretrizes-whatsapp.html    Diretrizes de comunicação (WhatsApp Business API / Meta)
partials/
  nav.html                  Menu, injetado via fetch em todas as páginas
  footer.html                Rodapé, injetado via fetch em todas as páginas
assets/
  css/styles.css
  js/main.js                Menu mobile, scroll reveal, copiar PIX, formulário
  js/include.js               Injeta nav/footer e marca o link ativo do menu
  img/logo.png
robots.txt
sitemap.xml
```

## Rodando localmente

O menu e o rodapé são carregados via `fetch` (`assets/js/include.js`), então **é preciso servir os arquivos por HTTP** — abrir `index.html` direto pelo `file://` não carrega o menu/rodapé:

```bash
python3 -m http.server 8080
# depois acesse http://localhost:8080
```

## Formulário de contato

O formulário (em `contato.html`) usa [Formspree](https://formspree.io) (sem backend próprio). Antes de publicar em produção,
crie um formulário gratuito no Formspree e troque `SEU_FORM_ID` no atributo `action` do `<form id="contactForm">`.

## Conteúdo pendente de revisão do Instituto

- `sobre.html`: história de fundação, equipe/voluntários e números reais de impacto (marcado com `TODO` no HTML)
- Estatísticas do REDOME usadas no site (3º maior registro do mundo, 6M+ cadastrados, 65% dos transplantes) são públicas, da fonte Ministério da Saúde/INCA — vale conferir se o Instituto tem números próprios de campanhas para incluir

## Deploy

Deploy automático via GitHub Actions (`.github/workflows/deploy.yml`) para a Hostinger a cada push na `main`.

Fluxo de trabalho:

```bash
git checkout -b feature/nome-da-feature
# ... alterações ...
git push -u origin feature/nome-da-feature
gh pr create
# após aprovação e merge na main, o deploy acontece automaticamente
```
