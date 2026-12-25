# Ahmed Khaled

A one-page résumé site: who I am, where I work, my certifications and the projects I've built.

**Live site:** https://ahmedelbedfy.github.io/Ahmed/

## What's on the page

| Section | What it shows |
| --- | --- |
| Intro | Role, a short line about the work, the ISC2 CC badge, a "Contact me on LinkedIn" button, links to my website, GitHub and X, a "Save as PDF" button, and a small drawing of the network (Cairo head office, Maadi, KSA, branches) |
| Key figures | 2 countries, 9 branches supported, 60% fewer weekly open IT issues |
| Career | Network Security Engineer, freelance web work, technical writing and IT support |
| Network Work | VPN failover in the firewall, HA firewall upgrade, WPA3 rollout and branch Wi-Fi segmentation (each linked to its case study on my main site), Maadi office migration, point-of-sale lockdown, FortiGate 30E replacement |
| Certifications | ISC2 CC, Google IT Support, Fortinet FCA (expired Dec 22, 2026) and FortiGate Operator, Udacity, CCNA in progress |
| Education | Economics, Helwan University |
| Skills | Firewalls, VPN and routing, security operations, wireless and systems, tools and labs, languages |
| Projects | Frontend Portfolio, 3Ts and Activities, IT Sharks |
| About me, Next | A short story in first person, and what I'm working toward |
| Contact | A button to message me on LinkedIn. No email or phone number on the page |

## Save as PDF and share preview

- **PDF:** the "Save as PDF" button (or the browser's Print) uses the print layout at the end of `css/style.css`: A4, black on white, no buttons or drawing, aimed at one page. `js/print.js` only opens the print dialog.
- **Share preview:** Open Graph and Twitter tags in `<head>` point to `img/share-card.png` (1200 × 630), so the link shows a card on LinkedIn, WhatsApp and X. If you change the card, keep that size.

## Visitor stats

Visits are counted with **GoatCounter**, in the same dashboard as my other sites (<https://ahmedelbedfy.goatcounter.com>). One script tag sits at the end of `index.html`.

- **Privacy:** no cookies and no unique IDs are stored in the visitor's browser.
- **Bots:** GoatCounter ignores bots that say they are bots. A bot disguised as a normal browser can still be counted.
- **Outbound calls:** `https://gc.zgo.at/count.js` (script) and `https://ahmedelbedfy.goatcounter.com/count` (count). Both are allowed in the page's Content-Security-Policy (see Security).
- **Remove:** delete the script tag from `index.html`.

### Athar

Visits are also counted by **Athar**, my own cookie-less analytics app (<https://athar.ahmed-khaled-hussain.workers.dev>, sign in to see it). The account script tag sits right after the GoatCounter tag at the end of `index.html`. It uses the account key in `data-account`, and Athar files every page on `ahmedelbedfy.github.io` under the same Athar site, split by path.

- **Privacy:** no cookies, no unique IDs and no fingerprinting. The script only reads one local setting, `athar-ignore`, which stops counting in your own browser.
- **Outbound calls:** `https://athar.ahmed-khaled-hussain.workers.dev/a.js` (script) and `https://athar.ahmed-khaled-hussain.workers.dev/count` (count). With a Content-Security-Policy, allow `script-src` and `connect-src https://athar.ahmed-khaled-hussain.workers.dev`.
- **Visits from localhost** are not counted.
- **Remove:** delete the Athar script tag.

## Security

The page sets a Content-Security-Policy in a `<meta>` tag at the top of `index.html`. Only these may load:

| Type | Allowed from |
| --- | --- |
| Styles | this site |
| Fonts | this site (`fonts/`) |
| Web app manifest | this site |
| Images | this site, `https://ahmedelbedfy.goatcounter.com` |
| Scripts | this site (`js/print.js`), `https://gc.zgo.at` (GoatCounter), `https://athar.ahmed-khaled-hussain.workers.dev` (Athar) |
| Connections | this site (so tools can read `llms.txt`), `https://ahmedelbedfy.goatcounter.com`, `https://athar.ahmed-khaled-hussain.workers.dev` (Athar) |

Everything else is blocked, including inline scripts and inline `style=""` attributes, forms and `<base>` changes. The JSON-LD block in `<head>` is data, not a script, so the policy doesn't block it. `404.html` has its own, stricter policy. If you add a new script, font or image host, add it to the policy too.

### AI agent checks

Lighthouse's agentic browsing checks read `llms.txt` and `/.well-known/ard.json` from inside the page, so the policy allows connections to this site (`connect-src 'self'`). Outside hosts stay blocked. `llms.txt` in this repo is a short Markdown guide to the page for AI tools, at `/Ahmed/llms.txt`. Lighthouse looks for it at the root of `ahmedelbedfy.github.io` instead, which isn't this repo, so both checks show as not applicable rather than passed.

### What GitHub Pages can't do

GitHub Pages doesn't let a site set its own HTTP headers, so these stay out of reach while the site lives there:

- **Real security headers:** HSTS settings, `X-Frame-Options` or CSP `frame-ancestors` (anti-clickjacking), `Permissions-Policy`, `Cross-Origin-*` headers. A `<meta>` CSP covers loading rules but can't set these.
- **Caching:** Pages sends a 10-minute cache on every file, so repeat visits re-check fonts and images.
- **`robots.txt`:** it has to sit at the root, `https://ahmedelbedfy.github.io/robots.txt`, which would come from a separate `AhmedElbedfy.github.io` repository. Without it, search engines crawl everything, which is fine for this page.

Moving the site behind Cloudflare (or to Cloudflare Pages or Netlify) would allow all three.

## SEO and sharing

- Title, description, canonical link, `robots` meta and author.
- Open Graph and Twitter tags with `img/share-card.png` (1200 × 630).
- JSON-LD `ProfilePage` and `Person` (job, employer, city, school, languages, skills, ISC2 CC and other current credentials, profile links). Expired credentials are left out of it.
- `sitemap.xml`. Submit `https://ahmedelbedfy.github.io/Ahmed/sitemap.xml` in Google Search Console, since there's no root `robots.txt` to point to it.
- `404.html` for any missing address under `/Ahmed/`, marked `noindex`.
- Home-screen icons: `img/apple-touch-icon.png`, `img/icon-192.png`, `img/icon-512.png`, `img/icon-maskable-512.png`, listed in `site.webmanifest`.

## Accessibility

- "Skip to content" link, landmarks (`header`, `main`, `footer`, labelled sections), one `h1`.
- Decorative text (`$ whoami`, `~/`, the cursor, arrows) is hidden from screen readers.
- Checked with axe-core in light and dark: no issues.

## Built with

- Plain HTML and CSS, no build step; one tiny script for the "Save as PDF" button
- "Terminal" look: teal and mint, [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) for headings and [Inter](https://fonts.google.com/specimen/Inter) for text, served from `fonts/` (latin subset, SIL Open Font License, see `fonts/OFL-*.txt`)
- Light and dark mode that follows the visitor's system setting
- The cursor blink and the moving tunnels on the network drawing stop when the visitor's system asks for reduced motion

## Structure

```
.
├── index.html
├── 404.html
├── site.webmanifest
├── sitemap.xml
├── css/
│   └── style.css
├── fonts/
│   ├── inter-latin.woff2
│   ├── jetbrains-mono-latin.woff2
│   └── OFL-*.txt
├── js/
│   └── print.js
└── img/
    ├── favicon.svg
    ├── apple-touch-icon.png
    ├── icon-192.png, icon-512.png, icon-maskable-512.png
    └── share-card.png
```

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then go to http://localhost:8000. (The 404 page uses `/Ahmed/` paths, so it only styles correctly when served under `/Ahmed/`, as on GitHub Pages.)

## More

- Main website: https://ahmedelbedfy.github.io/me/
- LinkedIn: https://www.linkedin.com/in/ahmedelbedfy/
