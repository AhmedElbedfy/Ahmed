# Ahmed Khaled

A one-page résumé site: who I am, where I work, my certifications and the projects I've built.

**Live site:** https://ahmedelbedfy.github.io/Ahmed/

## What's on the page

| Section | What it shows |
| --- | --- |
| Intro | Role, a short line about the work, and links to my website, LinkedIn, GitHub and X |
| Career | Network Security Engineer, freelance web work, technical writing and IT support |
| Network Work | Office migration with IPsec, point-of-sale lockdown, WPA3 rollout, FortiGate 30E replacement plan |
| Certifications | ISC2 CC, Google IT Support, Fortinet FCA and FortiGate Operator, Udacity, CCNA in progress |
| Education | Economics, Helwan University |
| Projects | Frontend Portfolio, 3Ts and Activities, IT Sharks |

## Visitor stats

Visits are counted with **GoatCounter**, in the same dashboard as my other sites (<https://ahmedelbedfy.goatcounter.com>). One script tag sits at the end of `index.html`.

- **Privacy:** no cookies and no unique IDs are stored in the visitor's browser.
- **Bots:** GoatCounter ignores bots that say they are bots. A bot disguised as a normal browser can still be counted.
- **Outbound calls:** `https://gc.zgo.at/count.js` (script) and `https://ahmedelbedfy.goatcounter.com/count` (count). If a Content-Security-Policy is added, allow `script-src https://gc.zgo.at` and `connect-src`/`img-src https://ahmedelbedfy.goatcounter.com`.
- **Remove:** delete the script tag from `index.html`.

## Built with

- Plain HTML and CSS, no build step
- [Montserrat](https://fonts.google.com/specimen/Montserrat) from Google Fonts
- [normalize.css](https://necolas.github.io/normalize.css/)
- Light and dark mode that follows the visitor's system setting

## Structure

```
.
├── index.html
├── css/
│   ├── normalize.css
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
