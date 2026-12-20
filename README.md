# Grapevine — website

Static promo site, devlog and privacy pages for **Grapevine**, the offline group chat over Bluetooth LE
(Android app `com.fugush.grapevine`, developer "Fugush"). Served by GitHub Pages at
`https://crifuga.github.io/grapevine-web/`.

No build step, no framework, no trackers and **no external requests at all**: fonts, images and scripts are
all in this folder (no analytics, no Google Fonts, no CDN). The privacy story of the app depends on it, so keep
it that way. The look follows the app's board design (`~/src/grapevine/docs/DESIGN.md`): OLED black, dot grid,
amber LED titles, boarding passes, JetBrains Mono for labels and Geist for text, no blue or purple.

Site text is Italian (the audience is Italian, gender-neutral wording); the privacy and data-deletion pages are
in Italian and English. Code, comments and this README are in English.

## Structure

```
grapevine-web/
├── index.html          Home: hero, how it works, features, privacy & security, gallery, latest news, FAQ, beta
├── news.html           Devlog / release notes, rendered from assets/js/news-data.js
├── privacy.html        Privacy policy (IT + EN). Google Play links to this file: keep its name
├── delete-data.html    How to delete the data (IT + EN): everything is on the phone, no accounts exist
├── 404.html            "Volo cancellato" page, served by GitHub Pages for missing paths
├── .nojekyll           Tells GitHub Pages to serve the files as they are
└── assets/
    ├── css/style.css   All the styling (tokens from androidApp ui/theme/Theme.kt)
    ├── js/
    │   ├── config.js     ← EDIT THIS to fill in the beta and Google Play links
    │   ├── news-data.js  ← EDIT THIS to publish a devlog entry
    │   ├── news.js       Renders the devlog (News page and the latest entry on the home)
    │   └── site.js       Menu, link config, hero/flap/hop animations, gallery lightbox
    ├── fonts/          Geist and JetBrains Mono (TTF) with their OFL licenses
    └── img/
        ├── icon.svg, icon-512.png, icon-192.png, favicon.png   App icon
        ├── cover.png       Social preview (the Play feature graphic, 1024×500)
        ├── invite.svg      Decorative invite pattern of "how it works" (not a real QR code)
        └── shot-1..7.webp  Phone screenshots, 720×1280
```

## Local preview

```bash
python3 -m http.server 8098
# then open http://localhost:8098
```

`.claude/launch.json` starts the same server for the Claude desktop app's preview (the folder is git-ignored).
The browser caches the CSS heuristically: after editing it, reload with the cache bypassed (Ctrl+Shift+R).
`404.html` is shown only by GitHub Pages, not by the local server: open it directly to check it.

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
- `date`: ISO date (`"2026-12-18"`), shown in Italian
- `title`, `items`, `tags`: written for people who use the app, not for developers

`GRAPEVINE_RELEASE` at the top holds the version name (`0.1.0`) and the stage line shown on the News page.
The seeded entries group the real history of the repository, from the first commit (1 October 2026, build 12)
to build 352 (18 December 2026).

## Update the screenshots

The gallery shows `assets/img/shot-1.webp` … `shot-7.webp`, currently the framed Play Store shots from
`~/src/grapevine/promo/out/play/shots/`. To replace them, export 9:16 PNGs (1080×1920) and convert:

```bash
for i in 1 2 3 4 5 6 7; do magick ~/src/grapevine/promo/out/play/shots/shot-$i.png -resize 720x -quality 82 assets/img/shot-$i.webp; done
```

Keep them around 720 px wide (50–65 KB each). Adding or removing a shot means adding or removing its `<li>` in
the gallery of `index.html`, with its caption and alt text.

## Deploy (GitHub Pages)

Only with Cristian's explicit go-ahead:

1. Push this folder to the **public** repository `CriFuga/grapevine-web`.
2. Repository → Settings → Pages → Source: `main` branch, `/ (root)`.
3. The site goes live at `https://crifuga.github.io/grapevine-web/`, the privacy policy at
   `https://crifuga.github.io/grapevine-web/privacy.html`.

## Notes

- The hero phone is drawn in HTML and CSS, so it needs no screenshot and stays sharp at any size.
- Animations (messages rising, split-flap emoji, the hopping message) respect `prefers-reduced-motion`, pause
  out of view, and every page reads in full without JavaScript except the devlog list.
- The fonts are TTF (~700 KB together). Converting them to subset WOFF2 would save most of that; it needs
  `fonttools`/`woff2`, which are not installed here.
- GitHub Pages logs visitors' IP addresses like any host; the privacy policy says so in section 10.
