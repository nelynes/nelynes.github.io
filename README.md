# Retro Nelynes

This is the source for the Retro Nelynes project site. It's built with [Astro](https://astro.build) and hosted on GitHub Pages.

## Add a project

1. Copy any file in `src/content/projects/` and rename it, for example `my-new-port.md`. The file name becomes the page's address.
2. Fill in the header:
   - `type`: one of `guides`, `translations`, `ports`, `tools`, `resources`
   - `platforms`: anything, e.g. `[SFC, Android]`. New platforms show up as filters automatically.
   - `areas`: any of `Retro`, `Emulation`, `Modern`, `Board Games`
   - `status`: `Released`, `In testing`, `In progress`, `Planning` or `Archived`
   - `cover`: optional image, e.g. `/covers/my-new-port.png`, saved in `public/covers/`
   - `featured: true` puts it on the home page.
3. Write the page below the `---` in Markdown.

Reviews go in `src/content/reviews/` the same way.

To change the types or areas, edit `src/consts.ts`.

## Run it locally

You need Node.js 22 or newer.

```
npm install
npm run dev      # preview at http://localhost:4321
npm run build    # outputs the finished site to dist/
```

## Publishing

Every push to `main` builds and publishes the site through `.github/workflows/deploy.yml`. In the GitHub repo, go to Settings → Pages and set the source to **GitHub Actions**.
