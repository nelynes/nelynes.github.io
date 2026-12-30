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

## Reviews

Reviews come from the Substack at https://retronelynes.substack.com. Once a day the site pulls new posts from the Substack feed, saves them to `src/data/substack-posts.json`, and republishes. Posts are never removed from that file, so older reviews stay listed after they drop out of Substack's feed, which only shows the newest 20. To pull right away, open the repo's Actions tab, choose "Deploy to GitHub Pages", then "Run workflow".

To add a review that isn't on Substack, add a Markdown file to `src/content/reviews/`, the same way as a project. Set `series` to `Mini-Review` for a short one, and `cover` to an image path.

Images used inside pages live in `public/images/`, maps in `public/maps/`, and files to download in `public/downloads/`. Link to them by path, e.g. `/downloads/my-file.zip`.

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
