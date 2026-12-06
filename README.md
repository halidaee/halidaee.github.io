
# Hossein Alidaee's academic website

The site uses the Start Bootstrap Resume template, a green palette, and
local Bootstrap and jQuery assets. The research page follows three questions:

1. How does context shape what we learn?
2. What can data and models reveal?
3. Which information is worth acquiring?

## Local preview

From this directory, run:

```sh
python3 -m http.server 8766 --bind 127.0.0.1
```

Open <http://127.0.0.1:8766/>. No installation or build step is required.
The page also opens directly from `index.html`. Google Fonts and links to
external papers need an internet connection; the system font fallbacks,
portrait, styles, scripts, and context paper work without one.

## Editing

- `index.html`: introduction, research groups, paper descriptions, and links.
- `css/research.css`: responsive additions to the original template.
- `js/resume.js`: mobile menu and scroll tracking; section links use native anchors.
- `css/resume.min.css` and `vendor/`: existing template and active dependencies.
- `img/hossein-alidaee.jpg`: the original headshot; its circular crop is controlled in CSS.
- `RSInote/`: the linked RSI page, its source, and its two illustrations.
- `JMP_public.pdf` and `research/`: the two explicitly linked public PDFs.

The page loads `js/resume.js` directly. No installation or build step is needed.
GitHub Pages publishes `master` from the repository root; `.nojekyll` keeps
the site static and `CNAME` preserves the custom domain.

This repository contains only the website and its maintenance files. Old
presentations, research source, datasets, draft PDFs, and unused template
assets belong outside this repository. `.gitignore` uses an explicit list of
approved paths: add a new file to that list only when it is intended for
public distribution. Do not force-add research folders or restore old Git
history when making future website updates.

Available paper links point to the public context paper, the context-acquisition
extended abstract, and the two arXiv records. Unreleased projects are listed as
work in progress without placeholder download buttons. "LLMs and Survey Design" is a working
title. Only the two explicitly linked PDFs are hosted in this repository.

The live site's analytics load only on `halidaee.com` or `www.halidaee.com`.
Serving this checkout locally does not publish it or change the live website.

## Presentation and blog links

Each paper can include a native, expandable presentation list and links to
blog posts or coverage. The current entries were checked against official
conference programs, the author's presentation records and correspondence,
and the World Bank's Development Impact blog on November 6, 2026. Public
source links are attached to the corresponding venues and blog labels in
`index.html`. Presentation lists include external seminars and conferences;
internal talks and workshops are omitted.

All presentations use the same expandable list format: venue names without
dates or presentation formats. Upcoming appearances are included in the same
list, with "(upcoming)" immediately after the venue name. Remove that label
after the presentation has taken place. Past acceptances without attendance
are not included.

Earlier presentations may use different paper titles. The CODE@MIT program
lists the hiring-platform paper under its earlier title, "Local Validity
and Cross-Context Portability."

The context paper's blog link is the author's December 2022 guest post.
The ARD link is February 2020 coverage by Florence Kondylis and John Loeser.
Slide-folder names alone are not used to establish a presentation venue or year.
