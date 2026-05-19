# Boeck Properties — Website

Static site for **Boeck Properties** — an Ohio-based rural land development company.

Hosted via GitHub Pages.

## Quick edit guide

Open this repo in your browser and press the `.` (period) key. GitHub.dev will open a full code editor right in the browser — no install needed. From there:

- **Change text on a page:** open the page you want to edit (`index.html`, `about.html`, etc.), find the text, type new text over it, save (Ctrl+S / Cmd+S), then click the Source Control icon on the left, write a short message, and click "Commit & Push." Live in ~1 minute.
- **Change colors or fonts site-wide:** open `styles.css`. The colors are defined at the top under `:root` (e.g. `--primary: #1a2c8e;`). The fonts are in the `body` and `h1, h2, h3, h4` rules.
- **Swap the logo:** drop your real logo file into this folder (e.g. `logo.png`), then in each `.html` file find `src="logo.svg"` and change it to `src="logo.png"`.

## File map

| File | What it is |
|------|------------|
| `index.html` | Home page |
| `about.html` | About page |
| `our-team.html` | Team page |
| `projects.html` | Projects page |
| `contact.html` | Contact page |
| `styles.css` | All visual styling (colors, fonts, spacing) |
| `script.js` | Mobile menu, footer year, form handler |
| `logo.svg` | Placeholder logo — replace with your real PNG |
| `CNAME` | Tells GitHub Pages which domain to serve at (`boeckproperties.com`) |

## Deployment

This repo is deployed via **GitHub Pages** at https://boeckproperties.com.

**To redeploy:** just commit and push. GitHub Pages picks up changes automatically within ~1 minute.

## Form handling

The contact form currently shows a "thanks" message but doesn't actually email submissions. To wire it up, sign up for [Formspree](https://formspree.io) (free tier covers ~50 submissions/month), get your form endpoint, and replace the `onsubmit` handler in `contact.html` with `action="https://formspree.io/f/YOUR_ID" method="POST"`.

## Local preview

If you want to preview changes before pushing:

```bash
# In this folder, run any static file server, e.g.
python3 -m http.server 8000
# Then open http://localhost:8000 in your browser
```
