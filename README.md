# Grapevine — website

Static promo site, devlog and privacy pages for **Grapevine**, the offline group chat over Bluetooth LE
(Android app `com.fugush.grapevine`, developer "Fugush"). Served by Cloudflare Pages at
`https://grapevine-app.pages.dev/`, uploaded as it is: no build, nothing runs on GitHub.

No build step, no framework, no trackers and **no external requests at all**: fonts, images and scripts are
all in this folder (no analytics, no Google Fonts, no CDN). The privacy story of the app depends on it, so keep
it that way. The look follows the app's board design (`~/src/grapevine/docs/DESIGN.md`): OLED black, dot grid,
amber LED titles, boarding passes, JetBrains Mono for labels and Geist for text, no blue or purple.

Site text is Italian first (the audience is Italian, gender-neutral wording), and every page has its English twin
under `en/`. Code, comments and this README are in English.

## Structure

```
grapevine-web/
├── index.html          Home: hero, how it works (animated scene), feature tour, security explainer, news, FAQ, beta
├── news.html           Devlog / release notes, rendered from assets/js/news-data.js
├── privacy.html        Privacy policy (IT). Google Play links to this file: keep its name; #en opens en/privacy.html
├── delete-data.html    How to delete the data (IT): everything is on the phone; #en opens en/delete-data.html
├── 404.html            "Volo cancellato" page, served by Cloudflare Pages for missing paths
├── en/
│   ├── index.html      The home in English: same sections and scripts, English section ids (#how-it-works…)
│   ├── news.html       The devlog in English, from the `en` texts of news-data.js
│   ├── privacy.html    The privacy policy in English
│   └── delete-data.html  How to delete the data, in English
├── .nojekyll           Left from GitHub Pages: not uploaded
└── assets/
    ├── css/style.css   All the styling (tokens from androidApp ui/theme/Theme.kt)
    ├── js/
    │   ├── config.js     ← EDIT THIS to fill in the beta and Google Play links
    │   ├── news-data.js  ← EDIT THIS to publish a devlog entry
    │   ├── news.js       Renders the devlog (News page and the latest entry on the home)
    │   ├── site.js       Every page: menu, link config, split-flap titles
    │   └── home.js       Home only: hero chat, how-it-works scene, feature tour, cipher explainer, Store screenshots dialog
    │                     (the words they write come from tables keyed by <html lang>: "it" or "en")
    ├── fonts/          Geist and JetBrains Mono (TTF) with their OFL licenses
    └── img/
        ├── icon.svg, icon-512.png, icon-192.png, favicon.png   App icon
        ├── cover.png       Social preview (the Play feature graphic, 1024×500)
        ├── invite.svg      Decorative invite pattern of "how it works" (not a real QR code)
        ├── screen-*.webp   Raw app screens shown in the feature tour, 600×1252
        ├── shot-1..7.webp  Framed Play Store screenshots (dialog under the tour), 720×1280
        └── en/             The same screens and screenshots with the app in English, for en/index.html
                            (from ~/src/grapevine/promo: public/play-en and the PlayShotEn-N stills)
```

## Local preview

```bash
python3 -m http.server 8098
# then open http://localhost:8098
```

`.claude/launch.json` starts the same server for the Claude desktop app's preview (the folder is git-ignored).
The browser caches the CSS heuristically: after editing it, reload with the cache bypassed (Ctrl+Shift+R).
`404.html` is shown only by Cloudflare Pages, not by the local server: open it directly to check it.

## Fill in the beta and Google Play links

All download buttons read their URL from `assets/js/config.js`:

```js
links: {
  betaGroup: "",   // step 1: the open Google Group of the closed test
  betaOptIn: "",   // step 2: https://play.google.com/apps/testing/com.fugush.grapevine
  playStore: ""    // step 3: https://play.google.com/store/apps/details?id=com.fugush.grapevine
}
```

While a value is empty, its button stays disabled and shows "In arrivo"; once it holds an `https://` URL the button
becomes a link and shows its `data-ready` text. The note "I link compariranno qui…" in the beta section hides
itself once `betaGroup` is filled in. Without JavaScript the buttons stay in their "In arrivo" state.

## Publish a news entry

Edit `assets/js/news-data.js`: copy the top object of `GRAPEVINE_NEWS`, put it first and change it.

- `build`: the Android version code, i.e. the number of commits on `main`:
  `git -C ~/src/grapevine rev-list --count main`
- `date`: ISO date (`"2026-12-18"`), shown in the page's language
- `title`, `items`, `tags`: written for people who use the app, not for developers
- `en`: the same `title`, `items` and `tags` in English, for the English pages (without it they show the Italian)

`GRAPEVINE_RELEASE` at the top holds the version name (`0.1.0`) and the stage line shown on the News page
(`en.stage` is its English).

## Two languages

Every Italian page links to its English twin from the IT / EN switch in the header, and the other way round;
both carry `hreflang` alternates. When a text changes on a page, change its twin under `en/` too, and the `en`
strings in `home.js` or `news.js` when the change is there. The pages under `en/` reach the shared files with
`../` (`../assets/…`). `privacy.html#en` and `delete-data.html#en`, the old links to the English half of those
pages, open the English page.
The seeded entries group the real history of the repository, from the first commit (1 October 2026, build 12)
to build 352 (18 December 2026).

## Update the screenshots

Two sets, both from `~/src/grapevine/promo/`:

- **Feature tour** (`assets/img/screen-*.webp`): the raw app screens of `promo/public/play/` (1260×2630), shown
  inside the drawn phone. Each tab of the tour in `index.html` names its screen with `data-shot` / `data-for`.

  ```bash
  P=~/src/grapevine/promo/public/play
  for pair in 04-conversation:chat 05-sheet:receipts 06-rollcall:rollcall 07-nearby:nearby 03-chats:chats 08-settings:settings 01-welcome:welcome; do
    magick $P/${pair%%:*}.png -resize 600x -quality 84 assets/img/screen-${pair##*:}.webp
  done
  ```

- **Play Store screenshots** (`assets/img/shot-1..7.webp`): the framed 1080×1920 shots of `promo/out/play/shots/`,
  shown all seven side by side in the dialog opened by "Vedi i 7 screenshot dello Store" under the tour (swipe,
  arrows, dots or the keyboard). Their list and alt texts are the `<ul class="sd-strip">` of `index.html`.

  ```bash
  for i in 1 2 3 4 5 6 7; do magick ~/src/grapevine/promo/out/play/shots/shot-$i.png -resize 720x -quality 82 assets/img/shot-$i.webp; done
  ```

## Deploy (Cloudflare Pages, direct upload)

Only with Cristian's explicit go-ahead. The Cloudflare project `grapevine-app` takes the files by direct upload: no
Git integration and no build, so nothing runs on GitHub or anywhere else. Never use GitHub Pages or GitHub Actions
for this site (Cristian's rule: nothing that runs on GitHub's servers). The GitHub repository `CriFuga/grapevine-web`
only keeps the source.

1. Put only the site's files in a zip (not `.git`, `.claude/`, `docs/`, `README.md`, `.gitignore`, `.nojekyll`):

   ```bash
   zip -qr ~/grapevine-site.zip index.html news.html privacy.html delete-data.html 404.html en assets
   ```

2. Cloudflare dashboard → Workers & Pages → `grapevine-app` → Create deployment → upload the zip.
3. The site is live at `https://grapevine-app.pages.dev/`, the privacy policy at
   `https://grapevine-app.pages.dev/privacy.html` (Cloudflare drops the `.html` with a redirect).

## Notes

- The hero phone is drawn in HTML and CSS, so it needs no screenshot and stays sharp at any size.
- "Come funziona" is one stage (`.stage` in `index.html`) driven by `initHow()` in `home.js`: the phones'
  positions are percentages, the same numbers in the HTML and in the `POS` table of the script. The four steps
  play in turn while the stage is in view; a tap on a step stops the autoplay and replays that step.
- The explainers pause out of view. With `prefers-reduced-motion` nothing moves by itself: each explainer shows
  its finished state and changes only on a tap. Without JavaScript every page reads in full (steps, tour texts
  and the cipher's final state), except the devlog list.
- The fonts are TTF (~700 KB together). Converting them to subset WOFF2 would save most of that; it needs
  `fonttools`/`woff2`, which are not installed here.
- Cloudflare logs visitors' IP addresses like any host; the privacy policy says so in section 10.
