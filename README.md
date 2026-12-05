# Rakib Sarder — Personal Portfolio

Live site: https://iamrakibsarder.github.io/rakibsarder/

The live site is plain HTML/CSS (`index.html`, `about.html`, `resume.html`, `portfolio.html`, `contact.html`, `assets/`) served by GitHub Pages from this `main` branch.

## 📝 Redesign draft (not live)

A new version of the site, built with **Astro**, exists on the **`redesign-astro`** branch.
It is a **draft only and is NOT live**. Its design is too close to another person's site, so it needs an original visual identity before it can be published.

```bash
git checkout redesign-astro
npm install && npm run dev   # http://localhost:4321/rakibsarder/
```

See the `README.md` on that branch for details and the to-do list before launch.

---

## 🤖 Note for AI agents / contributors

- **`main` is the LIVE site. Keep it intact.** Do not restructure, delete or replace the HTML/CSS files here unless the owner explicitly asks.
- The new Astro site lives on the **`redesign-astro`** branch. Do all redesign work there.
- **Never merge `redesign-astro` into `main`** (or otherwise deploy it) without the owner's explicit approval. That branch includes a GitHub Actions deploy workflow that would replace the live site once it lands on `main`.
- The draft still contains `SAMPLE` placeholder content (books, characters, travel, stories) in `src/data/site.ts` and `src/content/stories/`. These must be replaced with real content before launch.
