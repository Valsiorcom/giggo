# Welcome to Your Miaoda Project
Miaoda Application Link URL
    URL:https://medo.dev/projects/app-cityky9ipiip

# Tony · Notes — workli.pro

> A bilingual (EN/ID) minimalist personal blog. No frameworks. No CMS. No backend. Just HTML, CSS, and vanilla JavaScript.

## Philosophy

- **Content-first architecture.** The UI is almost invisible. Words are the architecture.
- **One language = one complete experience.** No mixing. No fallback fragments.
- **Paul Graham clarity:** Minimal UI, high signal, no noise.
- **Quiet founder aesthetic:** The interface feels like a margin note, not a product.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 (semantic, accessible) |
| Styling | CSS3 (vanilla, custom properties) |
| Logic | Vanilla JavaScript (ES2020) |
| Content | JSON files per language |
| Build | Node.js script (generates article pages from templates) |
| Serve | Any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages) |

No React. No Vue. No Svelte. No Tailwind. No build pipeline beyond a single Node script.

## Project Structure

```
workli.pro/
├── index.html              # Root redirect (detects localStorage lang)
├── 404.html                # Shared 404 with Ink Smudge icon
│
├── css/
│   └── main.css            # All styles: layout, typography, icons, responsive
│
├── js/
│   ├── i18n.js             # Language detection, switching, localStorage
│   └── loader.js           # Content loader, renderer, meta/OG injector
│
├── content/                # Content layer — source of truth
│   ├── en/
│   │   ├── meta.json       # UI labels (nav, footer, switcher)
│   │   ├── home.json       # Homepage: intro + article list
│   │   ├── about.json      # About page content
│   │   ├── writing.json    # Writing index content
│   │   └── writing/        # Article JSON files (7 essays)
│   └── id/
│       └── ...             # Indonesian content mirrors
│
├── assets/                 # Visual residue system (not branding)
│   ├── favicon.svg         # Offset Quiet Mark — primary favicon
│   ├── icon-quiet-mark.svg # Reusable quiet mark
│   ├── icon-broken-line.svg # Fragment separator
│   └── icon-ink-smudge.svg # Emotional residue
│
├── en/                     # English presentation layer
│   ├── index.html          # Homepage
│   ├── about.html          # About page
│   └── writing/
│       ├── index.html      # Writing index
│       ├── _template.html  # Article template (source)
│       └── *.html          # Generated article pages (7 files)
│
├── id/                     # Indonesian presentation layer (mirror of en/)
│   └── ...
│
├── build.cjs               # Build script: generates article HTMLs from templates
├── package.json            # Project metadata + build/serve scripts
└── README.md               # This file
```

## How It Works

### 1. Language Detection

`i18n.js` detects language in this priority:
1. URL path (`/en/` or `/id/`)
2. `localStorage.getItem('lang')`
3. Default: `en`

```js
const lang = localStorage.getItem('lang') || 'en';
```

### 2. Content Loading

`loader.js` fetches JSON based on `data-page` and `data-lang` attributes:

```js
// /en/ → fetches /content/en/home.json
// /en/writing/slug.html → fetches /content/en/writing/slug.json
```

Then renders the JSON into the `#content` container based on page type (`home`, `about`, `writing`, `article`).

### 3. SEO Injection

`loader.js` injects per-page meta dynamically:
- `<title>`
- `<meta name="description">`
- Open Graph tags (`og:title`, `og:description`, `og:type`, `og:url`)

### 4. Static Generation

Article pages are generated from `_template.html` by `build.cjs`:

```bash
npm run build   # or: node build.cjs
```

This reads all `/content/{lang}/writing/*.json` files and generates corresponding `.html` files by replacing `SLUG` and `ARTICLE_TITLE` placeholders.

## Routing

| URL | Page | Language |
|-----|------|----------|
| `/` | Redirect → `/en/` or `/id/` | — |
| `/en/` | Home | English |
| `/id/` | Home | Indonesian |
| `/en/about.html` | About | English |
| `/id/about.html` | About | Indonesian |
| `/en/writing/` | Writing index | English |
| `/id/writing/` | Writing index | Indonesian |
| `/en/writing/{slug}.html` | Article | English |
| `/id/writing/{slug}.html` | Article | Indonesian |

## Language Switcher

- Two buttons: **EN | ID**
- Active language highlighted
- Click switches to same page in new language
- Preference saved to `localStorage`
- On next visit, root `/` redirects to preferred language

## SEO (Bilingual)

Every page includes:

1. **hreflang tags** pointing to both language versions + x-default
2. **Canonical URL** per language version
3. **Open Graph** tags (`og:title`, `og:description`, `og:type`, `og:url`)
4. **JSON-LD structured data** (`WebSite`, `ProfilePage`, `Article`)
5. **Machine-readable dates** (`<time datetime="YYYY-MM-DD">`)
6. **Separate indexing:** EN and ID are distinct SEO entries

## Visual Identity

This is NOT a branding system. It is a **visual residue system** for a personal writing archive.

| Icon | Name | Usage |
|------|------|-------|
| `favicon.svg` | Offset Quiet Mark | Tab icon, brand residue |
| `icon-broken-line.svg` | Broken Micro Line | Section separators, writing pages |
| `icon-ink-smudge.svg` | Ink Smudge Artifact | 404 page, emotional moments |

All icons are:
- Flat, monochrome (`#B0B0B0`)
- Slightly imperfect geometry
- No gradients, no shadows, no outlines
- Dark mode: preserved tone (NOT inverted)

## Adding a New Language

To add a language (e.g., `ja`):

1. Create `/content/ja/` with `meta.json`, `home.json`, `about.json`, `writing.json`, and `/writing/*.json`
2. Create `/ja/` pages (copy from `/en/`, update `lang="ja"` and nav text)
3. Add `hreflang="ja"` links to all existing pages
4. Update `i18n.js`: `supportedLangs: ['en', 'id', 'ja']`

No architecture rewrite required.

## Development

```bash
# Generate article pages from templates
npm run build

# Preview locally
npm run serve        # uses npx serve
npm run preview      # uses python3 http.server
```

## Deployment

This is a pure static site. Deploy to any static host:

- **Vercel:** `vercel --prod`
- **Netlify:** Drag project folder to deploy
- **Cloudflare Pages:** Connect repo, set build command to `npm run build`
- **GitHub Pages:** Enable Pages, point to root
- **AWS S3 + CloudFront:** Sync `en/`, `id/`, `css/`, `js/`, `content/`, `assets/`

No server-side rendering. No build step required for basic hosting (articles are pre-generated).

## Constraints

- No React, Vue, Svelte, or other frameworks
- No CMS or backend dependency
- No mixed-language rendering on any page
- No inline translated fragments
- No dynamic server logic
- Content JSON is the single source of truth
- HTML is presentation skeleton only

## License

Private. Tony · workli.pro
