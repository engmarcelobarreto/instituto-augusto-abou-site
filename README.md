# Instituto Augusto Abou — Site institucional (revisão)

Site estático multi-página (HTML/CSS/JS, sem build) do Instituto Augusto Abou, dedicado à conscientização e apoio à doação de medula óssea.

Este projeto é uma **revisão/correção do site antigo** (mantém a identidade visual original —
tema escuro, vermelho, Bootstrap — só corrigindo bugs e reestruturando o conteúdo). Existe também
uma proposta de site **construído do zero, com identidade visual nova**, no repositório irmão
[`instituto-augusto-abou-novo`](https://github.com/engmarcelobarreto/instituto-augusto-abou-novo) —
os dois ficam publicados em domínios provisórios separados na Hostinger para comparação.

## Status atual (20/08/2026)

- Conteúdo aprovado pelo usuário ("gostei"); PR aberto, ainda não mergeado na `main`:
  https://github.com/engmarcelobarreto/instituto-augusto-abou-site/pull/1
- Publicado para revisão em: https://teal-aardvark-493816.hostingersite.com/
- Deploy automático (GitHub Actions → Hostinger) configurado mas **inativo**: faltam os secrets de FTP

### Próximos passos
1. Mergear o PR na `main`
2. Configurar `FTP_SERVER` / `FTP_USERNAME` / `FTP_PASSWORD` nos secrets do repositório
3. Criar conta no Formspree e substituir `SEU_FORM_ID` em `contato.html`
4. Comparar com a proposta nova (`instituto-augusto-abou-novo`) e decidir qual seguir — ou migrar
   conteúdo entre as duas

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
