/*
  Builds the shared parts of every page (navigation, footer) and fills in the
  design grid, project pages, illustration and photography from js/data.js.
  You normally don't need to edit this file to add content.
*/

(function () {
  const IMG = "images/";
  const library = window.IMAGE_LIBRARY || {};

  // ---------- helpers ----------------------------------------------------

  // Build an element: el("p", { class: "x" }, "text", childElement)
  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (value != null) node.setAttribute(key, value);
    }
    for (const child of children.flat()) {
      if (child != null) node.append(child);
    }
    return node;
  }

  function img(path, alt, extra = {}) {
    if (!imageExists(path)) {
      console.warn(`Image not found: images/${path}. Check the file name in js/data.js, or run scripts/export_images.py.`);
    }
    const size = (window.IMAGE_SIZES || {})[path];
    const dims = size ? { width: size[0], height: size[1], style: `--r: ${(size[0] / size[1]).toFixed(4)}` } : {};
    return el("img", { src: IMG + path, alt: alt || "", loading: "lazy", decoding: "async", ...dims, ...extra });
  }

  function imageExists(path) {
    const cut = path.lastIndexOf("/");
    const folder = path.slice(0, cut);
    return (library[folder] || []).includes(path.slice(cut + 1));
  }

  function folderImages(folder) {
    return (library[folder] || []).map((name) => `${folder}/${name}`);
  }

  // Pictures of one item ({image} or {images: [...]}), skipping empty ones.
  function itemImages(item) {
    if (!item) return [];
    return (item.images || [item.image]).filter(Boolean);
  }

  // All images a project will show, in order.
  function projectImages(project) {
    if (project.folder) return folderImages(project.folder);
    const sectionImages = (project.sections || []).flatMap((s) => (s.items || []).flatMap(itemImages));
    return [...itemImages(project.hero), ...sectionImages];
  }

  function visibleProjects() {
    return (window.PROJECTS || []).filter((p) => projectImages(p).length > 0);
  }

  // ---------- navigation + footer (same on every page) --------------------

  function buildNav() {
    const header = document.getElementById("site-header");
    if (!header) return;
    const current = document.body.dataset.page;
    const links = [
      ["welcome", "index.html"],
      ["design", "design.html"],
      ["illustration", "illustration.html"],
      ["photography", "photography.html"],
      ["resume", "index.html#resume"],
    ];
    header.className = "site-nav";
    header.append(
      el("nav", { "aria-label": "Main" },
        el("ul", {},
          links.map(([label, href]) =>
            el("li", {}, el("a", { href, "aria-current": label === current ? "page" : null }, label))
          )
        )
      )
    );
  }

  function buildFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const site = window.SITE || {};
    const dark = footer.classList.contains("on-dark");
    footer.classList.add("site-footer");
    footer.append(
      el("div", { class: "signoff" },
        el("img", {
          src: IMG + (dark ? "brand/signature-footer-dark.svg" : "brand/signature-footer-light.svg"),
          alt: "Yiru",
          width: 276,
          height: 178,
        }),
        el("div", { class: "signoff-links" },
          el("a", { href: site.linkedin, target: "_blank", rel: "noopener" }, site.linkedinLabel),
          el("a", { href: `mailto:${site.email}` }, site.email)
        )
      )
    );
  }

  // ---------- design grid -------------------------------------------------

  function buildDesignGrid() {
    const grid = document.getElementById("design-grid");
    if (!grid) return;
    for (const project of visibleProjects()) {
      const cover = project.cover || projectImages(project)[0];
      grid.append(
        el("a", { class: "card", href: `project.html?p=${project.slug}` },
          el("div", { class: "card-image" }, img(cover, project.title)),
          el("h2", {}, project.title),
          el("p", {}, project.tagline)
        )
      );
    }
  }

  // ---------- one project page -------------------------------------------
  // Layout follows the Figma "Design Project" frame: title, then hero image +
  // intro side by side, then sections with a 2-column grid of items.

  function doodle(name, cls) {
    return el("img", { class: `doodle ${cls}`, src: `images/doodles/${name}.svg`, alt: "", "aria-hidden": "true" });
  }

  function caption(title, text) {
    if (!title && !text) return null;
    return el("figcaption", {},
      title ? el("strong", {}, title) : null,
      text ? el("span", {}, text) : null
    );
  }

  function itemFigure(item, alt) {
    const pics = itemImages(item);
    if (!pics.length) return null;
    const cls = ["item", item.wide ? "wide" : "", pics.length > 1 ? "multi" : "", item.spread ? "spread" : ""].join(" ").trim();
    // several pictures in a row: same height, so each one's width follows its shape
    const sizes = window.IMAGE_SIZES || {};
    const ratioSum = pics.reduce((sum, p) => sum + (sizes[p] ? sizes[p][0] / sizes[p][1] : 1), 0);
    return el("figure", { class: cls, style: pics.length > 1 ? `--count: ${pics.length}; --rsum: ${ratioSum.toFixed(4)}` : null },
      el("div", { class: "item-pics" },
        pics.map((path) => img(path, item.title ? `${alt}: ${item.title}` : alt, { "data-zoom": "" }))
      ),
      caption(item.title, item.caption)
    );
  }

  function paragraphs(list) {
    return (Array.isArray(list) ? list : [list]).filter(Boolean).map((t) => el("p", {}, t));
  }

  function buildProjectPage() {
    const root = document.getElementById("project");
    if (!root) return;

    const slug = new URLSearchParams(location.search).get("p");
    const list = visibleProjects();
    const index = list.findIndex((p) => p.slug === slug);
    const project = list[index];

    if (!project) {
      root.append(
        el("header", { class: "page-head" }, el("h1", { class: "page-title dot" }, "not found")),
        el("p", { class: "lede" }, el("a", { href: "design.html" }, "Back to all design work"))
      );
      return;
    }

    document.title = `${project.title} · Yiru Zhou`;

    // title row + flower doodle
    root.append(
      el("header", { class: "page-head head-row project-head" },
        el("h1", { class: "page-title dot" }, project.title),
        doodle("flower-trio", "head-doodle")
      )
    );

    // hero image + intro
    const meta = [project.year, project.tools].filter(Boolean).join(" · ");
    const heroFig = itemFigure(project.hero || {}, project.title);
    root.append(
      el("section", { class: `project-intro${heroFig ? "" : " no-hero"}` },
        heroFig,
        el("div", { class: "intro-text" },
          meta ? el("p", { class: "meta" }, meta) : null,
          paragraphs(project.intro || [])
        )
      )
    );

    // sections
    let sparkle = 0;
    for (const section of project.sections || []) {
      if (section.label) {
        root.append(el("h2", { class: "section-label" }, section.label));
        continue;
      }
      const figures = (section.items || []).map((item) => itemFigure(item, project.title)).filter(Boolean);
      if (!figures.length) continue;
      const head = section.title || section.text || section.role
        ? el("header", { class: "section-head" },
            section.title ? el("h3", {}, section.title) : null,
            paragraphs(section.text || []),
            section.role ? el("p", { class: "role" }, section.role) : null
          )
        : null;
      // every other titled section gets a small pink sparkle cluster on the right
      const sparkles = section.title && sparkle++ % 2 === 0
        ? el("div", { class: "section-sparkles", "aria-hidden": "true" },
            doodle("sparkle-tall-pink", "sparkle-a"), doodle("sparkle-small-pink", "sparkle-b"))
        : null;
      root.append(el("section", { class: "project-section" }, sparkles, head, el("div", { class: "item-grid" }, figures)));
    }

    // previous / next project links
    if (list.length > 1) {
      const prev = list[(index - 1 + list.length) % list.length];
      const next = list[(index + 1) % list.length];
      root.append(
        el("nav", { class: "project-nav", "aria-label": "More projects" },
          el("a", { href: `project.html?p=${prev.slug}` }, `← ${prev.title}`),
          el("a", { href: `project.html?p=${next.slug}` }, `${next.title} →`)
        )
      );
    }
  }

  // ---------- illustration + photography ----------------------------------

  function buildIllustration() {
    const grid = document.getElementById("art-grid");
    if (!grid) return;
    for (const art of window.ARTWORKS || []) {
      grid.append(
        el("figure", { class: "art" },
          img(art.image, art.title, { "data-zoom": "" }),
          el("figcaption", {},
            el("h2", {}, art.title),
            art.details ? el("p", { class: "details" }, art.details) : null,
            art.text ? el("p", {}, art.text) : null
          )
        )
      );
    }
  }

  function buildPhotography() {
    const grid = document.getElementById("photo-grid");
    if (!grid) return;
    const data = window.PHOTOGRAPHY || {};
    const intro = document.getElementById("photo-intro");
    if (intro) intro.textContent = data.intro || "";
    const groups = (data.groups || []).filter((g) => folderImages(g.folder).length);
    if (!groups.length) {
      grid.replaceWith(el("p", { class: "empty-note" }, "Photos coming soon."));
      return;
    }
    for (const group of groups) {
      grid.append(
        el("section", { class: "photo-group" },
          el("h2", {}, group.title),
          el("div", { class: "art-grid" },
            folderImages(group.folder).map((path) =>
              el("figure", { class: "art" }, img(path, `${group.title}: photograph by Yiru Zhou`, { "data-zoom": "" }))
            )
          )
        )
      );
    }
  }

  // ---------- home: featured work ------------------------------------------

  function buildFeatured() {
    const row = document.getElementById("featured");
    if (!row) return;
    for (const item of window.FEATURED || []) {
      row.append(
        el("a", { class: "featured-item", href: `project.html?p=${item.project}`, style: `--ratio: ${item.ratio}` },
          el("div", { class: "frame" }, img(item.image, item.label)),
          el("p", {}, item.label)
        )
      );
    }
  }

  // ---------- lightbox ------------------------------------------------------

  function setupLightbox() {
    const box = el("dialog", { class: "lightbox", "aria-label": "Enlarged image" }, el("img", { alt: "" }));
    document.body.append(box);
    document.addEventListener("click", (event) => {
      const target = event.target.closest("img[data-zoom]");
      if (target) {
        const big = box.querySelector("img");
        big.src = target.src;
        big.alt = target.alt;
        box.showModal();
      } else if (event.target.closest(".lightbox")) {
        box.close();
      }
    });
  }

  buildNav();
  buildFooter();
  buildDesignGrid();
  buildProjectPage();
  buildIllustration();
  buildPhotography();
  buildFeatured();
  setupLightbox();
})();
