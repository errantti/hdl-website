# hdl-website

Public static site for **Hope Dies Last** (Waking Horizon Studio), hosted on GitHub Pages. Static files only: no server code, no build step, no cookies, no tracking, no third-party requests until a visitor clicks Play on the trailer.

> **Do not push until the game is officially announced.** Commits stay local until then.

## Layout

| Path | What |
|---|---|
| `index.html` | the landing page |
| `press/` | press kit page (`index.html`, `press.css`) and its downloads in `press/files/` (logos, key art, Steam capsules, 1920x1080 screenshots, `hdl-press-text.txt`) |
| `assets/js/config.js` | **the two switches**: `steamUrl` and `youtubeId`. Empty = "coming soon" states |
| `assets/js/main.js` | Steam buttons, click-to-load trailer (youtube-nocookie), gallery lightbox, scroll effects |
| `assets/css/style.css` | styles; palette tokens at the top of the file |
| `assets/fonts/` | Cinzel + Crimson Pro (the game's fonts), Latin subset, WOFF, self-hosted; OFL licences alongside |
| `assets/img/` | web-sized copies of the confirmed art (see Sources) |
| `assets/img/gallery/*.jpg` | confirmed screenshots (full 1600x900 + `-thumb`); from `hdl-marketing-extras/screenshots/confirmed/jpg`. First entry is the wide featured tile |

## Going live checklist

1. `config.js`: set `steamUrl` and `youtubeId`.
2. Gallery: real screenshots are in; swap or reorder as needed (alt text lives in `index.html`).
3. `index.html` and `press/index.html`: make `og:image` an absolute URL; add release date, price, Steam URL, press contact and socials where the TODO comments are. Keep `press/files/hdl-press-text.txt` in step with the Steam texts (`ProjectDocs/design/30_Marketing_Copy.md`).
4. Push, then GitHub: Settings > Pages > Deploy from branch `main`, folder `/ (root)`.

## Local preview

```
python -m http.server 8000
```

then open http://localhost:8000 (opening the file directly works too, but fonts may be blocked by the browser).

## Sources (main repo `D:\UnityProjects\HopeDiesLast`)

| Site file | From |
|---|---|
| `keyart-*.jpg/webp`, `trailer-poster.jpg` | `KeyArt/AI/confirmed/keyart/HDL_keyart_champion-vs-golem_v1_3840x2160.png` |
| `logo.webp` | `KeyArt/AI/confirmed/logo/HDL_logo_halo_v3b_smaller-ring_1280w_transparent.png` |
| `ring.webp` | `KeyArt/AI/confirmed/logo/HDL_logo_halo_v3_ring-only_transparent.png` |
| `icon-256.png`, `favicon-32.png`, `apple-touch-icon.png` | `KeyArt/AI/confirmed/icon/HDL_icon_v2_*` |
| `og-image.jpg` | `KeyArt/AI/confirmed/capsule/HDL_steam_main-capsule_1232x706.png` |
| `studio-logo.png` | `KeyArt/AI/confirmed/studio_logo/WakingHorizon_StudioLogo_1908x460_transparent.png` |
| Copy | `ProjectDocs/design/30_Marketing_Copy.md`: Steam short description v1 (s0.6), long description v4 (s0.7), event pitch (s0.0) |
| Fonts | `Assets/AB_ext/Fonts/Cinzel`, `Assets/AB_ext/Fonts/Crimson_Pro` |

The key art, logo and icon are AI-assisted (see `ProjectDocs/41_AI_Disclosure.md` in the main repo). Oversized or archived marketing source lives in `hdl-marketing-extras`, not here.
