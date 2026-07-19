# Golden Lotus — Static Website

A production-ready, dependency-free static website for **Golden Lotus**, a modern East Asian
restaurant. Built with semantic HTML5, vanilla CSS and vanilla JavaScript — **no build step,
no Node.js, no frameworks**. Upload the folder as-is and it works.

## Pages

| File           | Purpose                                   |
| -------------- | ----------------------------------------- |
| `index.html`   | Home (hero video, featured dishes, story) |
| `about.html`   | About / our story                         |
| `order.html`   | Menu & Order                              |
| `contact.html` | Contact, hours, map & enquiry form        |
| `404.html`     | Not-found page                            |

> **Note on structure:** the requested template mentioned `services.html` and a `blog/` folder.
> This restaurant site has no such content, so those were intentionally omitted rather than
> shipped as empty filler. To add them later, copy any page as a starting point, add a matching
> link to the nav/footer in every page, and add a `<url>` entry to `sitemap.xml`.

## Folder structure

```
/
├── index.html  about.html  order.html  contact.html  404.html
├── favicon.ico  favicon.svg  apple-touch-icon.png
├── robots.txt  sitemap.xml  README.md
└── assets/
    ├── css/styles.css      # all styles (single stylesheet)
    ├── js/script.js        # nav toggle, scroll-reveal, menu scrollspy, form, footer year
    ├── images/*.jpg        # all photography (lazy-loaded)
    ├── video/hero.mp4      # hero background video (H.264, faststart)
    └── icons/favicon.svg
```

## Deploy

All asset paths are **relative**, so the site works on any static host with zero config.

- **GitHub Pages** — create a repo, upload the contents of this folder to the repo root
  (not the folder itself), commit, then **Settings → Pages → Deploy from branch → `main` / root**.
- **Netlify** — drag-and-drop this folder onto the dashboard, or connect the repo (no build command,
  publish directory = `/`).
- **Vercel** — import the repo; framework preset **Other**, no build command, output dir = `/`.
- **Cloudflare Pages** — connect the repo; build command empty, output dir = `/`.

## Before you go live (edit these)

1. **Domain** — replace `https://goldenlotus.example.com` everywhere it appears with your real
   domain: the `<link rel="canonical">` and Open Graph / Twitter `og:url` / `og:image` tags in each
   HTML `<head>`, plus `robots.txt` and `sitemap.xml`.
   - On a GitHub Pages **project** site the URL includes the repo name
     (`https://<user>.github.io/<repo>/`). For clean root paths, use a **user/organization** repo
     (`<user>.github.io`) or a custom domain.
2. **Contact form** — `assets/js/script.js` uses [Formspree](https://formspree.io) with a `mailto:`
   fallback. Set `FORMSPREE_ID` and `FALLBACK_EMAIL` near the top of the file to enable real
   submissions.
3. **Contact details** — phone, address, hours and email are placeholders in the markup; search for
   `Lantern Street`, `000-0000` and `hello@goldenlotus.example` and replace.
4. **Map** — `contact.html` shows a placeholder map image; swap it for a Google Maps `<iframe>` embed.

## Notes

- **Fonts** are loaded from Google Fonts (Cormorant Garamond + Manrope) with system-font fallbacks,
  so the site still renders offline.
- **Images** are lazy-loaded (`loading="lazy"`) and the hero video ships with a poster image and
  `preload`-friendly encoding.
- **Accessibility** — semantic landmarks, focus-visible outlines, `aria-current` nav state, and
  `prefers-reduced-motion` support are built in.
