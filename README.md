# Hope Dies Last website

Static site for **Hope Dies Last** by Waking Horizon Studio, made for GitHub Pages. No server code, no build step, no cookies, no tracking.

## Layout

| Path | What |
|---|---|
| `index.html` | the landing page |
| `press/` | press kit page; its downloads are in `press/files/` |
| `assets/js/config.js` | **the switches**: `steamUrl`, `youtubeId`, `trailerFile` |
| `assets/js/main.js` | trailer, looping clips, embers, gallery lightbox, scroll effects |
| `assets/css/style.css` | styles; colours at the top of the file |
| `assets/video/` | trailer and the looping clips (the same ones as on the Steam page), each with a poster image |
| `assets/img/` | web-sized art, screenshots and rune glyphs |
| `assets/fonts/` | Cinzel and Crimson Pro, self-hosted, with their OFL licences |

## Common changes

- **Trailer on YouTube:** set `youtubeId` in `config.js`. Until then the page plays `trailerFile`. YouTube is contacted only after the visitor clicks Play.
- **Screenshots:** full size 1600x900 plus `-thumb` 640x360 (first one 1280x720) in `assets/img/gallery/`; 1920x1080 in `press/files/screenshots/`. The gallery fills complete rows with 13 pictures (the first is 2x2).
- **Texts:** keep `index.html`, `press/index.html` and `press/files/hdl-press-text.txt` in step with the Steam page.
- **Domain:** the site is served at https://hopedieslast.eu (set in `CNAME`). If it changes, update the absolute URLs in the `<head>` of `index.html` and `press/index.html`.
- **Hero picture:** the logo's size is calculated from where the champion's halo lands. If the key art changes, update the numbers at `.hero-logo` in `style.css`.

## Local preview

```
python -m http.server 8000
```

## Credits

Key art, logo and icon were made with AI assistance; see the AI disclosure on the press page. Fonts: SIL Open Font License.
