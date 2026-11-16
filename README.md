# Portfolio website

Plain HTML, CSS and JavaScript: nothing to install. Everything in this folder goes online.
Working files (PSD, INDD, AI, full-size exports) stay in the main `Portfolio` folder.

## What's where

```
portfolio-website/
├── index.html           ← home: hero, about me, resume  (edit the about text here)
├── design.html          ← design grid (built from js/data.js)
├── project.html         ← ONE page that shows any project: project.html?p=sierra-tjx
├── illustration.html    ← illustration grid (built from js/data.js)
├── photography.html     ← photography grid (built from js/data.js)
├── js/
│   ├── data.js          ← ★ YOUR CONTENT: projects, artworks, email, LinkedIn
│   ├── image-list.js    ← made by the export script; don't edit
│   └── site.js          ← builds nav, footer and the pages; rarely needs editing
├── css/styles.css       ← all styling; colours are at the top
├── images/              ← web-sized copies made by the export script
│   └── brand/           ← signature + dot SVGs from Figma
├── files/               ← resume.pdf + its preview image (made by the script)
└── scripts/export_images.py
```

## Preview it on your computer

Double-clicking `index.html` works. For the most accurate preview, run this from inside
`portfolio-website`:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Press Ctrl+C to stop it.

## Common updates

**Add or change pictures**
1. Put the full-size file in `Portfolio/CURRENT IMAGES/<project>/`.
2. Run `python3 scripts/export_images.py` from inside `portfolio-website`.

**Add a design project.** In `js/data.js`, copy an existing project block and edit it.
- `folder: "design/<name>"` shows every image in that folder.
- `groups: [...]` lets you choose the order and add captions (see Sierra).
- A project with no images yet stays hidden, which is why Bap's Birthday and Jingdezhen
  don't show yet.

**Reorder projects.** Move the blocks in `js/data.js`. The grid follows the list order.

**Update the resume.** Replace `files/resume.pdf` with the new version (same name), then run
`python3 scripts/export_images.py` to refresh the preview image on the home page.

**Photography.** Uncomment the two `Photography/...` lines in `scripts/export_images.py` and
run the script.

**Change a colour or font size.** Edit the tokens at the top of `css/styles.css`.

## About the image script

The script shrinks each image to at most 2400px on its longest side (it never enlarges) and
saves it as a JPG at quality 82 with a lowercase-hyphenated name. PNGs where more than 10% of
the image is see-through stay as PNG.

It never deletes anything. If you rename or remove an original, delete the old copy from
`images/` by hand. Any new folder in `CURRENT IMAGES` goes to `images/design/<folder-name>`
unless you add it to `SOURCES` at the top of the script.

## Putting it online (when you're ready)

1. Buy a domain (about $10–15 a year) from Cloudflare Registrar, Porkbun or Namecheap.
2. Host it free on Netlify or Cloudflare Pages. The quickest way is to drag this folder onto
   Netlify Drop (app.netlify.com/drop). Later, connect a GitHub repo so every `git push`
   updates the live site.
3. Connect the domain in the host's settings.
