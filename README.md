# Instituto Augusto Abou — Site institucional

Site estático (HTML/CSS/JS, sem build) do Instituto Augusto Abou, dedicado à conscientização e apoio à doação de medula óssea.

## Estrutura

```
index.html
assets/
  css/styles.css
  js/main.js
  img/logo.png
robots.txt
```

## Rodando localmente

Basta abrir `index.html` no navegador, ou servir a pasta com qualquer servidor estático:

```bash
python3 -m http.server 8080
```

## Formulário de contato

O formulário usa [Formspree](https://formspree.io) (sem backend próprio). Antes de publicar em produção,
crie um formulário gratuito no Formspree e troque `SEU_FORM_ID` no atributo `action` do `<form id="contactForm">`
em `index.html`.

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
