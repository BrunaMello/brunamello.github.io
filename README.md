# brunamello.github.io

Portfólio de **Bruna Mello**, no ar em **[brunamello.github.io](https://brunamello.github.io)** via GitHub Pages.

O site posiciona a Bruna como engenheira de software disponível para projetos sob demanda — de APIs, bots e automações a plataformas completas — e também sinaliza abertura a oportunidades CLT. Disponível em **português, inglês e espanhol**.

## Seções

- **Hero** — proposta de valor e CTA de WhatsApp
- **Serviços** — APIs & backends, automações/bots/integrações, IA aplicada, apps & plataformas
- **Como trabalho** — escopo, proposta fechada, entregas em ciclos, entrega e suporte
- **Projetos** — case studies com filtro por categoria (backend, web, mobile, IA)
- **Sobre** — bio, skills por categoria e nota de disponibilidade para vagas
- **Contato** — WhatsApp, e-mail, LinkedIn, GitHub e currículo

## Stack

Site estático, sem build step, sem framework e sem dependências de runtime.

| Arquivo | Papel |
| --- | --- |
| `index.html` | Página única, semântica; textos em `data-pt` / `data-en` / `data-es` |
| `styles.css` | Design tokens em CSS custom properties, temas claro/escuro, grid responsivo |
| `main.js` | Idioma, tema, menu mobile, filtro de projetos, reveal on scroll, scrollspy |
| `img/`, `docs/` | Foto e logo (só o que é usado) e o PDF do currículo |
| `cv/` | Fonte do currículo (`cv.html`) e script que gera o PDF |
| `robots.txt`, `sitemap.xml` | SEO |

Fontes **Inter** e **Sora** vêm do Google Fonts. Sem Bootstrap, sem jQuery.

## Configurar o WhatsApp

O número **não** está preenchido. Enquanto estiver vazio, os botões de WhatsApp caem no e-mail.

Edite a primeira constante de `main.js`:

```js
const WHATSAPP_NUMBER = '5511912345678'; // país + DDD + número, só dígitos
```

## Internacionalização

São três idiomas: **PT · EN · ES**. Cada elemento traduzível carrega os três no próprio HTML:

```html
<span data-pt="Serviços" data-en="Services" data-es="Servicios">Serviços</span>
```

Para trechos com marcação interna, use `data-pt-html` / `data-en-html` / `data-es-html`. O `main.js` troca o conteúdo, o `lang` do documento, o `<title>`, a meta description e a mensagem pré-escrita do WhatsApp. A escolha fica no `localStorage`; sem escolha prévia, o idioma segue o do navegador (`pt-*` → PT, `es-*` → ES, resto → EN).

**Para adicionar um idioma:** acrescente `data-XX` em cada elemento traduzível, uma entrada em `META` e `WHATSAPP_MESSAGE`, o código em `LANGS`, e um `<button class="lang__btn" data-lang="XX">` no header. Nada mais precisa mudar.

**Para adicionar conteúdo novo:** todo elemento com `data-pt` precisa também de `data-en` e `data-es`, senão ele fica congelado no idioma anterior ao trocar. Para conferir se ficou faltando algum, rode no console do navegador:

```js
[...document.querySelectorAll('[data-pt],[data-pt-html]')]
  .filter(e => !(e.dataset.es || e.dataset.esHtml) || !(e.dataset.en || e.dataset.enHtml))
```

## Currículo

O PDF em `docs/Bruna-Mello-CV.pdf` é **gerado**, não editado à mão. A fonte é `cv/cv.html`.

```bash
cd cv && ./build.sh
```

O script imprime o HTML em PDF via Chrome headless e grava direto em `docs/`. Para mudar o conteúdo, edite `cv/cv.html` e rode o build de novo.

## Rodar localmente

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Deploy

O GitHub Pages publica automaticamente a partir da branch padrão.

## Contato

- LinkedIn: [linkedin.com/in/brunacrespomello](https://www.linkedin.com/in/brunacrespomello/)
- GitHub: [github.com/BrunaMello](https://github.com/BrunaMello)
- E-mail: brunacrespomello@gmail.com
