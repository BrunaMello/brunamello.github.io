# brunamello.github.io

My portfolio, live at **[brunamello.github.io](https://brunamello.github.io)** on GitHub Pages.

I designed, wrote and deployed this site myself — the layout, the copy, the CSS design system, the JavaScript and the CV pipeline. It positions me as a software engineer available for project work — from APIs, bots and automations through to full platforms — and it is available in **Portuguese, English and Spanish**.

## Sections

- **Hero** — value proposition and WhatsApp CTA
- **Services** — APIs & backends, automations/bots/integrations, applied AI, apps & platforms
- **How I work** — scoping, fixed proposal, delivery in cycles, handover and support
- **Projects** — case studies filterable by category (backend, web, mobile, AI)
- **About** — bio, skills grouped by category, and a note on availability for full-time roles
- **Contact** — WhatsApp, email, LinkedIn, GitHub and CV

## Tech I used

I built it as a static site: no framework, no build step and no runtime dependencies. Everything is hand-written HTML, CSS and JavaScript.

- **HTML5**, semantic and single-page, with every translatable string carried inline in `data-pt` / `data-en` / `data-es` attributes
- **CSS3** — design tokens in custom properties, light and dark themes, CSS Grid and Flexbox layouts, fluid type, and responsive breakpoints. No Bootstrap
- **Vanilla JavaScript (ES6+)** — language switching, theme toggle, mobile menu, project filtering, scrollspy and reveal-on-scroll with `IntersectionObserver`, preferences persisted in `localStorage`. No jQuery, no bundler
- **Tabler Icons** (MIT), inlined as SVG so there is no icon-font request
- **Google Fonts** — Inter and Sora, the only external assets the page loads
- **Chrome headless** — a shell script that prints my CV from HTML to PDF
- **GitHub Pages** for hosting, plus `robots.txt` and `sitemap.xml` for SEO

| File | Role |
| --- | --- |
| `index.html` | The page itself; trilingual copy in `data-*` attributes |
| `styles.css` | Design tokens, light/dark themes, responsive grid |
| `main.js` | Language, theme, mobile menu, project filter, reveal on scroll, scrollspy |
| `img/`, `docs/` | Photo and logo, and the CV PDFs (one per language) |
| `cv/` | CV sources (`cv.html`, `cv-es.html`, `cv-pt.html`) and the script that renders the PDFs |
| `robots.txt`, `sitemap.xml` | SEO |

## Configuring WhatsApp

The number lives in the first constant of `main.js`. While it is empty, the WhatsApp buttons fall back to email.

```js
const WHATSAPP_NUMBER = '5511912345678'; // country + area code + number, digits only
```

## Internationalisation

Three languages: **PT · EN · ES**. Each translatable element carries all three in the markup:

```html
<span data-pt="Serviços" data-en="Services" data-es="Servicios">Serviços</span>
```

For strings with inline markup I use `data-pt-html` / `data-en-html` / `data-es-html`. `main.js` swaps the content, the document `lang`, the `<title>`, the meta description and the prefilled WhatsApp message. The choice is stored in `localStorage`; with no prior choice, the language follows the browser (`pt-*` → PT, `es-*` → ES, everything else → EN).

**To add a language:** add `data-XX` to every translatable element, an entry in `META` and `WHATSAPP_MESSAGE`, the code in `LANGS`, and a `<button class="lang__btn" data-lang="XX">` in the header. Nothing else needs to change.

**To add new content:** every element with `data-pt` also needs `data-en` and `data-es`, otherwise it stays frozen in the previous language when switching. To find anything I missed, I run this in the browser console:

```js
[...document.querySelectorAll('[data-pt],[data-pt-html]')]
  .filter(e => !(e.dataset.es || e.dataset.esHtml) || !(e.dataset.en || e.dataset.enHtml))
```

## CV

The PDFs in `docs/` are **generated**, not edited by hand. There is one per language, each with its own HTML source:

| Language | Source | PDF |
| --- | --- | --- |
| English | `cv/cv.html` | `docs/Bruna-Mello-CV.pdf` |
| Spanish | `cv/cv-es.html` | `docs/Bruna-Mello-CV-ES.pdf` |
| Portuguese | `cv/cv-pt.html` | `docs/Bruna-Mello-CV-PT.pdf` |

```bash
cd cv && ./build.sh
```

The script prints each HTML to PDF via Chrome headless and writes straight to `docs/`. To change the content I edit the three sources and run the build again — they are translations of one another, so a change to one belongs in all three.

The download links on the site follow whatever language is on screen: `main.js` keeps a `CV` map and swaps the `href` of every `[data-cv]` element when the language changes. The static HTML points at the Portuguese PDF, so the links still work without JavaScript.

## Running locally

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Deploy

GitHub Pages publishes automatically from the default branch.

## Contact

- LinkedIn: [linkedin.com/in/brunacrespomello](https://www.linkedin.com/in/brunacrespomello/)
- GitHub: [github.com/BrunaMello](https://github.com/BrunaMello)
- Email: brunacrespomello@gmail.com
