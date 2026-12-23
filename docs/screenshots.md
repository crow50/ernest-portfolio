# Review screenshots

`npm run screenshots` (in `portfolio-site/`) takes the same fixed set of pictures every time, so a person, or a
Gemini review (see the workspace CLAUDE.md), can look at the whole site in one go and compare before with after.

## Run it

```bash
cd portfolio-site
npm ci
npx playwright install chromium     # once, if Playwright has no browser yet
npm run screenshots                       # builds, then writes ../screenshots/latest/
SHOTS_LABEL=before npm run screenshots    # ../screenshots/before/, to keep one set while you change the site
```

The build downloads the two Google fonts, so it needs the network. The run itself serves `dist/` with
`astro preview` and loads nothing from anywhere else.

## What it writes

```
screenshots/<label>/            at the repository root; label defaults to "latest"; git-ignored
  manifest.json                 what each file is, the viewports, the clock
  phone/NN-<id>.png             390x844 at 2x, touch
  desktop/NN-<id>.png           1280x800 at 1x
```

Hand the folder to a reviewer in one call, for example
`gemini -p "Review these screens" @screenshots/latest/` from the repository root.

The shots are the home page's first screen, the whole home page, the home page with print styles (the resume on
paper) and the 404 page. Add one in `portfolio-site/e2e/screenshots/shots.ts`.

## Why two runs give the same bytes

The site is static, so there is no data to fix. What moves is pinned instead: `page.clock.setFixedTime` for `Date`,
`animations: 'disabled'`, `caret: 'hide'`, `reducedMotion: 'reduce'`, requests to any other origin aborted, web
fonts awaited, locale `en-US`, time zone New York, light scheme, fixed viewports. The one thing it cannot pin is the
footer year, which is written at build time: it changes each January.
