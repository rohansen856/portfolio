# rcsen.vercel.app

Personal portfolio of **Rohan Sen** - backend & open source engineer.

Single-page site built with **Next.js 16 (App Router)**, **React 19** and **Tailwind CSS v4**.
The design lives in Figma (Cover / Website / Components / Motion pages) and the code mirrors its
tokens one-to-one.

## Stack

- Next.js 16, React 19, TypeScript 5.9
- Tailwind CSS v4 (tokens in `src/app/globals.css`, mirrored from Figma variables)
- Geist Sans / Geist Mono via `geist/font`
- No animation library: CSS transitions, keyframes and scroll-driven animations
- Vercel Analytics (only rendered on Vercel), optional Redis visit counter

## Structure

```
src/
  app/              layout (metadata, JSON-LD), page, OG image, sitemap, robots, manifest, llms.txt, /api/visit
  content/          typed content - single source for UI, JSON-LD and llms.txt
  components/
    sections/       hero, about, experience, projects, achievements, skills, contact, footer
    ui/             button, link button, chips, section shell, sticker
    art/            background motifs + project line art (SVG)
    icons/          UI icons; brand logos come from public/icons/brand.svg (sprite)
```

To update anything on the site, edit `src/content/*.ts`.

## Development

```bash
npm install
cp .env.example .env.local   # optional, for the visit counter
npm run dev
```

| Script              | What it does              |
| ------------------- | ------------------------- |
| `npm run dev`       | Dev server                |
| `npm run build`     | Production build          |
| `npm run start`     | Serve the production build |
| `npm run lint`      | ESLint (flat config)      |
| `npm run typecheck` | `tsc --noEmit`            |
| `npm run format`    | Prettier                  |

## SEO

- Metadata, Open Graph (generated image) and Twitter cards from `src/lib/seo.ts`
- JSON-LD graph: `ProfilePage`, `Person` (credentials, awards, sameAs), `WebSite`, projects `ItemList`
- `sitemap.xml`, `robots.txt`, `manifest.webmanifest` and `llms.txt`, all generated from content

## Credits

Brand marks from [simple-icons](https://simpleicons.org) (CC0).
