# Manojkumar Marathi M. — Portfolio v2

A modern rebuild of the original portfolio: zero frameworks, zero build step —
plain **HTML + CSS + vanilla JS**. Deploy it anywhere static files are served
(GitHub Pages, Netlify, Vercel…).

## What's new vs. the old site

| Old site | This rebuild |
| --- | --- |
| Font Awesome icons with a **missing `webfonts` folder** (icons rendered broken) | Inline SVG icons — can never break, work offline |
| Tutorial-template look | Custom design: aurora background, glassmorphism, cyan→violet duotone, Sora/Inter fonts, scrolling marquee strip, floating code card |
| One animation style, re-triggered on every scroll | Scroll-reveal animations that trigger once (IntersectionObserver) |
| Static skill bars | Skill bars fill + stat counters animate when scrolled into view |
| No projects section | Featured Work section (real internship projects + GitHub) |
| Desktop-only details | Fully responsive with mobile drawer menu, tested down to 375px |
| — | Light/dark theme toggle (remembers your choice) |
| — | Scroll progress bar, back-to-top button, cursor glow, typewriter hero |
| — | Border-beam hover rings, mouse-spotlight cards, smart auto-hiding pill navbar, project cover art, footer watermark, pure-CSS preloader |
| `about.jpg` 1.2 MB | `images/portrait.jpg` 74 KB (visually identical, optimized) |

## File structure

```
├── index.html          # All sections: hero, about, journey, skills, projects, contact
├── style.css           # Design tokens (colors, fonts), layout, animations
├── script.js           # Theme, typewriter, reveals, counters, form, misc.
├── favicon.svg         # Gradient "M" monogram
├── images/
│   ├── portrait.jpg    # Compressed from the original about.jpg
│   └── home.jpg        # Original hero background (kept, currently unused)
└── .github/workflows/static.yml   # GitHub Pages deploy (from the original repo)
```

## One thing to configure

The contact form needs your email address. Open `script.js` and set it at the top:

```js
const CONTACT_EMAIL = "your-email@example.com";
```

Until it is set, submitting the form shows a friendly toast pointing visitors
to your social links instead of a broken mailto.

## Editing content

- **Name / roles / intro** → `index.html`, hero section (and the `roles` array in `script.js` for the typewriter)
- **Education & experience** → `index.html`, `#journey` timeline cards
- **Skill percentages** → `index.html`, `#skills` (each `.bar-fill` has a `--w` variable and the label text)
- **Projects** → `index.html`, `#projects`
- **Colors / fonts** → top of `style.css` (CSS custom properties in `:root` and `[data-theme="light"]`)

## Deploying to GitHub Pages

The included workflow (`.github/workflows/static.yml`) deploys on every push to
`main` — same as before. Just extract these files into your repository root,
commit and push:

```bash
unzip Manoj-Portfolio-v2.zip -d Manoj-Portfolio-v2
cd Manoj-Portfolio-v2
git add . && git commit -m "Rebuild portfolio (v2)" && git push
```

Site will be live at `https://<username>.github.io/<repo>/` after the Actions run.
