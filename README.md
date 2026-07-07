# Travel2Gether — Website

The new Travel2Gether website: a fast, fully static site (plain HTML/CSS/JS, no build step) optimized for SEO and AI/generative search (GEO). Rebranded from Jerusalem T&T / JT Tours.

**Tagline:** Journeys That Connect
**Destinations:** Israel · Jordan · Palestine
**Contact:** sales@jttours.com

---

## What's inside

```
travel2gether/
├── index.html              Home
├── about.html              About / company story
├── contact.html            Quote request form + FAQ
├── israel.html             Destination: Israel
├── jordan.html             Destination: Jordan
├── palestine.html          Destination: Palestine
├── pilgrimage.html         Experience pages...
├── adventure.html
├── family.html
├── beaches.html
├── culinary.html
├── group-tours.html
├── fit-tours.html
├── mice.html
├── culture-history.html
├── agriculture.html
├── 404.html                Custom not-found page
├── css/style.css           Design system (teal + orange brand palette)
├── js/main.js              Nav, scroll reveal, FAQ accordion
├── images/                 Logo + favicon
├── sitemap.xml             SEO sitemap
├── robots.txt              Crawler rules (welcomes AI crawlers)
├── llms.txt                GEO file for AI search engines
├── .nojekyll               Tells GitHub Pages to skip Jekyll
└── .github/workflows/      Auto-deploy workflow
```

---

## Deploy to GitHub Pages

1. **Create a repo** named `travel2gether` (or your choice) on GitHub.
2. **Push these files** to the `main` branch:
   ```bash
   cd travel2gether
   git init
   git add .
   git commit -m "Initial Travel2Gether site"
   git branch -M main
   git remote add origin https://github.com/USERNAME/travel2gether.git
   git push -u origin main
   ```
3. **Enable Pages:** Repo → Settings → Pages → Source: **GitHub Actions**.
4. The included workflow (`.github/workflows/deploy.yml`) deploys automatically on every push.
5. Your site goes live at `https://USERNAME.github.io/travel2gether/`.

> **User/org site shortcut:** If you name the repo `USERNAME.github.io`, the site lives at the root `https://USERNAME.github.io/` and all the canonical/sitemap URLs already match.

---

## Status & open to-dos

- ✅ **Domain live** — `www.2travel2gether.com` (CNAME set; apex→www and http→https redirects verified).
- ✅ **Contact form wired** — the quote form (`contact.html`) posts to Formspree `f/meebedlv`; submissions email to `sales@jttours.com`.
- ✅ **Floating "Message us" widget** — on every page (built in `js/main.js` + `css/style.css`). Posts to the same Formspree form. Lets visitors reach us without any phone/WhatsApp number being shown.
- ✅ **Social-share images** — home/about/contact now use real Holy Land photos for `og:image` (were the small logo).
- ⏳ **Add real social links.** The footer Facebook / Instagram / LinkedIn links are still `href="#"` placeholders. Update them across all pages once the profile URLs are ready.

### Later: forward "Message us" submissions to WhatsApp (number stays private)

A plain `wa.me/<number>` button exposes the number publicly — we deliberately avoid it. Instead, when a **WhatsApp Business** number is ready:

1. In Formspree, add a webhook/automation on the `f/meebedlv` form (or connect it via Zapier/Make).
2. Route each submission to the **WhatsApp Business Cloud API** (Meta, or a provider like WATI / 360dialog / Twilio) so it pings the team's WhatsApp.
3. The visitor still only sees the on-site form — your number is never on the website.

Until then, submissions arrive by email exactly as they do now, so nothing is lost.

---

## Notes

- **Images** are fully self-contained in `images/` (~27 MB) with **no external dependencies**. All were downloaded from the old Wix CDN, given SEO-friendly filenames, resized to max 1920px, and served as **WebP** (73 files) for fast loading. The 13 photos used as social-share previews (`og:image`) are also kept as **JPEG** because LinkedIn/WhatsApp/Facebook link unfurlers don't reliably render WebP. The logo and favicon stay PNG (transparency). Alt text is descriptive for SEO and accessibility.
- **Email** is still `sales@jttours.com` (from the old brand). Update everywhere if you adopt a new address.
- **Design system — "The Mosaic":** built on the region's mosaic heritage (Madaba map, Byzantine floors, Palestinian craft) and the "connect/together" brand idea. All tokens live at the top of `css/style.css`: palette (`--grout`, `--teal`, `--ember`, `--gold`, `--limestone`), type (`--display` Fraunces, `--body` Hanken Grotesk, `--mono` Spline Sans Mono), and geometry (`--radius`, `--tile`). Change them in one place to retheme. The signature motif is the **tessera** — square tiles, mosaic-band dividers, the 3-tile eyebrow marker, and the homepage hero that assembles from tiles on load (`js/main.js`, respects reduced-motion).

---

## SEO & GEO features built in

- Semantic, accessible HTML5 with ARIA labels
- Per-page `<title>`, meta description, canonical URL, Open Graph + Twitter cards
- JSON-LD structured data: `TravelAgency`, `TouristDestination`, `Service`, `FAQPage`
- `sitemap.xml` + `robots.txt` (explicitly allows GPTBot, PerplexityBot, ClaudeBot, Google-Extended, etc.)
- `llms.txt` — concise machine-readable summary for AI search engines
- FAQ schema on the contact page for rich results & AI answer extraction
- Mobile-first responsive, lazy-loaded images, `prefers-reduced-motion` support
