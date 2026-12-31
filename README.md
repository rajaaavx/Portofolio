# Portfolio — Andreas Tri Dewa Putra

Static single-page portfolio. Open `index.html` in a browser.

The Tailwind CSS is built ahead of time. After using a new Tailwind class in `index.html`, rebuild it:

```
npx tailwindcss@3.4.17 -o assets/tailwind.css --minify
```

Design system: **Signal / Noise** — monochrome neo-brutalist layout, light/dark themes, EN/ID language switch.
See `DESIGN.md` for tokens, components, motion and how to edit translations.

## Structure

```
index.html      # the portfolio page (markup, styles, scripts, EN/ID dictionary)
DESIGN.md       # design tokens / style spec ("Signal / Noise")
assets/         # built CSS and images (-440/-480 = small versions for the page)
certificates/   # course, language & committee certificates (PDF)
backups/        # older versions of the page
```
