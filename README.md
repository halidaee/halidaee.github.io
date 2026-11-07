
# Hossein Alidaee's academic website

This local revision reuses the existing Start Bootstrap Resume template,
portrait, green palette, fonts, and vendored Bootstrap assets. The research
page follows three questions:

1. How does context shape what we learn?
2. What can data and models reveal?
3. Which information is worth acquiring?

## Local preview

From this directory, run:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Open <http://127.0.0.1:8765/>. No installation or build step is required.
The page also opens directly from `index.html`. Google Fonts and links to
external papers need an internet connection; the system font fallbacks,
portrait, styles, scripts, and context paper work without one.

## Editing

- `index.html`: introduction, research groups, paper descriptions, and links.
- `css/research.css`: responsive additions to the original template.
- `js/resume.js`: mobile menu and scroll tracking; section links use native anchors.
- `css/resume.min.css` and `vendor/`: existing template and dependencies.

The page deliberately loads `js/resume.js` directly. No legacy Gulp build is
needed, and the old minified script is not the active script for this page.

Available paper links point to the existing public context PDF and the two
verified arXiv records. Unreleased projects are listed as work in progress
without placeholder download buttons. "LLMs and Survey Design" is a working
title. Research PDFs and datasets from other local projects have not been
copied into the website.

The live site's analytics load only on `halidaee.com` or `www.halidaee.com`.
Serving this checkout locally does not publish it or change the live website.
