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

## Security

The page sets a Content-Security-Policy in a `<meta>` tag at the top of `index.html`. Only these may load:

| Type | Allowed from |
| --- | --- |
| Styles | this site, `https://fonts.googleapis.com` |
| Fonts | `https://fonts.gstatic.com` |
| Images | this site, `https://ahmedelbedfy.goatcounter.com` |
| Scripts | this site (`js/print.js`), `https://gc.zgo.at` (GoatCounter) |
| Connections | `https://ahmedelbedfy.goatcounter.com` |

Everything else is blocked, including inline scripts and inline `style=""` attributes, forms and `<base>` changes. If you add a new script, font or image host, add it to the policy too.

## Built with

- Plain HTML and CSS, no build step; one tiny script for the "Save as PDF" button
- "Terminal" look: teal and mint, [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) for headings and [Inter](https://fonts.google.com/specimen/Inter) for text, from Google Fonts
- Light and dark mode that follows the visitor's system setting
- The cursor blink and the moving tunnels on the network drawing stop when the visitor's system asks for reduced motion

## Structure

```
.
├── index.html
├── css/
│   └── style.css
├── js/
│   └── print.js
└── img/
    ├── favicon.svg
    └── share-card.png
```

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then go to http://localhost:8000.

## More

- Main website: https://ahmedelbedfy.github.io/me/
- LinkedIn: https://www.linkedin.com/in/ahmedelbedfy/
