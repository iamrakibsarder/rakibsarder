# rakibsarder — redesign draft (Astro)

> ⚠️ **DRAFT — NOT LIVE.** This branch (`redesign-astro`) holds a new version of the site that is **not deployed**.
> The live site is the plain HTML/CSS version on the `main` branch, served by GitHub Pages at
> https://iamrakibsarder.github.io/rakibsarder/. Do **not** merge this branch into `main` without the owner's explicit approval.

## Why it isn't live
The design closely follows the layout and visual language of another person's personal site (mumshad.xyz).
It needs an original visual identity before it can be published.

## Stack
- [Astro](https://astro.build) (static output, no backend) + a React island for the project filter
- Content: `src/data/site.ts` (profile, projects, experience, books, characters, travel)
- Stories (blog): markdown files in `src/content/stories/`
- Old HTML site kept for reference in `_legacy/`

## Run locally
```bash
npm install
npm run dev      # http://localhost:4321/rakibsarder/
npm run build    # outputs to dist/
```

## Before going live
- Replace every `SAMPLE` item in `src/data/site.ts` (books, characters, travel places, "now" card) and the draft stories.
- Give the design its own identity.
- `.github/workflows/deploy.yml` deploys on push to `main` via GitHub Actions; switch Pages source to "GitHub Actions" only when ready.
