# Indoten Co. Ltd. website

One-page company website for **Indoten Co. Ltd.**, a Tokyo-based importer and wholesale distributor of spices, herbs and seasonings.
Frontend only: no database, no forms, no backend services.

Built with React, TanStack Start and Vite, and connected to [Lovable](https://lovable.dev/projects/a177302f-0b91-4764-b67e-dc86a1e7fbd5).

## Run it locally

You need Node.js 20.19 or newer and npm.

```sh
git clone <this-repository-url> .   # the "." clones into the current folder
npm install
npm run dev
```

Open the address `npm run dev` prints in the terminal.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server with live reload |
| `npm run build` | Build the production site into `.output/` |
| `npm run lint` | Check code style |
| `npm test` | Run tests |

`npm run preview` does not work with this project's Cloudflare build target. To test the production server locally, run `NITRO_PRESET=node_server npm run build` and then `node .output/server/index.mjs`, and run a normal `npm run build` afterwards.

## Edit the website content

You don't need to touch any components to change what the site says. Everything is in `src/content/`:

| File | What to edit there |
| --- | --- |
| `src/content/brand.ts` | Brand name (`Indoten`) and company type (`Co. Ltd.`). Updates the logo, page titles, headings and copyright everywhere. |
| `src/content/currency.ts` | Currency shown next to money figures (`USD`). |
| `src/content/site.ts` | All other text: company details, address, managing director, navigation, every section, footer, images, and search-engine settings. |

Text formatting in titles and paragraphs in `site.ts`:

- `\n` starts a new line
- `*words*` shows the words highlighted in gold italic

Example: `"Bringing the world’s\nflavors *to Japan.*"`

The company address is written once in `site.ts` and is used in the contact card, the footer and both Google Maps links.

### Images

Images live in `src/assets/` and are referenced from `site.ts`.

- Use WebP files. The hero has two sizes, `hero-960.webp` for phones and `hero-1792.webp` for larger screens. Each product photo has two sizes too: `product-<name>-480.webp` and the full `product-<name>.webp` (720px).
- `public/og-image.jpg` (1200×630) is the preview image shown when the site link is shared on social media.

## Before going live

Set the live domain in `src/content/site.ts`:

```ts
siteUrl: "https://www.your-domain.com", // no trailing slash
```

This turns on the canonical link, the full address in share previews, and the website address in the business details for search engines. Until it is set, those are left out. It also makes `robots.txt` and `sitemap.xml` always use this domain.

## Project structure

```
src/
├── content/              All editable content (see above)
│   ├── brand.ts
│   ├── currency.ts
│   └── site.ts
├── components/
│   ├── layout/           Header, Footer
│   ├── sections/         One file per page section: Hero, TrustStrip, About,
│   │                     Stats, Products, WhyUs, Contact
│   └── common/           Small shared pieces: Brand (logo), RichText (text formatting)
├── hooks/
│   └── useSmoothScroll.ts   Smooth scrolling (off for users who prefer reduced motion)
├── lib/
│   ├── seo.ts               Page title, description, share tags, structured data,
│   │                        robots.txt and sitemap.xml content
│   └── security-headers.ts  Security headers added to every response
├── routes/
│   ├── __root.tsx        Page shell: favicon, default meta tags
│   ├── index.tsx         The home page: lists the sections in order
│   ├── robots[.]txt.ts   Serves /robots.txt
│   └── sitemap[.]xml.ts  Serves /sitemap.xml
├── assets/               Images
└── styles.css            All styles
public/                   Files served as-is: favicon, og-image.jpg
```

## SEO, security and performance

- **SEO:** title, description, Open Graph and Twitter share tags, and schema.org Organization data (name, address, founding date, managing director) are generated from `site.ts` in `src/lib/seo.ts`. `/robots.txt` allows all search engines and points to `/sitemap.xml`. Both use the live domain from `siteUrl`, or the domain the site is served from until that is set.
- **Security:** `src/server.ts` adds HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy, Cross-Origin-Opener-Policy and, in production builds, a Content-Security-Policy. If you add a third-party script, font or image host (analytics, chat widget and so on), allow its address in `src/lib/security-headers.ts`, or the browser will block it.
- **Performance:** fonts are self-hosted from `@fontsource` packages (Latin letters only, imported at the top of `styles.css`), so the page makes no requests to other servers. Images are WebP in responsive sizes, the hero image loads first, product images load as you scroll, and smooth scrolling loads after the page.

## Working with Lovable

Changes made in the Lovable editor are committed to this repository, and changes pushed to `main` sync back to Lovable. See `AGENTS.md` for the rules coding agents follow in this project.
