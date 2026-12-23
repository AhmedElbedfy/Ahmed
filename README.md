# Ahmed Khaled

A one-page résumé site: who I am, where I work, my certifications and the projects I've built.

**Live site:** https://ahmedelbedfy.github.io/Ahmed/

## What's on the page

| Section | What it shows |
| --- | --- |
| Intro | Role, a short line about the work, the ISC2 CC badge, links to my website, LinkedIn, GitHub and X, and a small drawing of the network (Cairo head office, Maadi, KSA, branches) |
| Key figures | 2 countries, 9 branches supported, 60% fewer weekly open IT issues |
| Career | Network Security Engineer, freelance web work, technical writing and IT support |
| Network Work | Office migration with IPsec, point-of-sale lockdown, WPA3 rollout, FortiGate 30E replacement plan |
| Certifications | ISC2 CC, Google IT Support, Fortinet FCA and FortiGate Operator, Udacity, CCNA in progress |
| Education | Economics, Helwan University |
| Projects | Frontend Portfolio, 3Ts and Activities, IT Sharks |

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
| Scripts | `https://gc.zgo.at` (GoatCounter only) |
| Connections | `https://ahmedelbedfy.goatcounter.com` |

Everything else is blocked, including inline scripts and inline `style=""` attributes, forms and `<base>` changes. If you add a new script, font or image host, add it to the policy too.

## Built with

- Plain HTML and CSS, no build step, no JavaScript of its own
- "Terminal" look: teal and mint, [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) for headings and [Inter](https://fonts.google.com/specimen/Inter) for text, from Google Fonts
- Light and dark mode that follows the visitor's system setting
- The cursor blink and the moving tunnels on the network drawing stop when the visitor's system asks for reduced motion

## Structure

```
.
├── index.html
├── css/
│   └── style.css
└── img/
    └── favicon.svg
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
