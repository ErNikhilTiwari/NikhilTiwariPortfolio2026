# Nikhil Tiwari Portfolio

A React, TypeScript, Tailwind CSS static portfolio, ready for GitHub Pages.

## Local development

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## GitHub Pages deployment

The included workflow deploys the `main` branch automatically. In the GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions**. Push these files to `main`; the Actions run will publish the site.

## Component structure

The project uses the shadcn-compatible `src/components/ui` convention, with the `@/*` alias mapped to `src/*`. UI primitives belong in `src/components/ui` so imports stay consistent, for example `@/components/ui/sparkles`.
