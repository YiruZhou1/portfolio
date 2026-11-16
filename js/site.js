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
    return el("img", { src: IMG + path, alt: alt || "", loading: "lazy", decoding: "async", ...extra });
  }

  function imageExists(path) {
    const cut = path.lastIndexOf("/");
    const folder = path.slice(0, cut);
    return (library[folder] || []).includes(path.slice(cut + 1));
  }

  function folderImages(folder) {
    return (library[folder] || []).map((name) => `${folder}/${name}`);
  }

  // All images a project will show, in order.
  function projectImages(project) {
    if (project.groups) return project.groups.flatMap((g) => g.images || []);
    return folderImages(project.folder);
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

  function buildProjectPage() {
    const root = document.getElementById("project");
    if (!root) return;

    const slug = new URLSearchParams(location.search).get("p");
    const list = visibleProjects();
    const index = list.findIndex((p) => p.slug === slug);
    const project = list[index];

    if (!project) {
      root.append(
        el("h1", { class: "page-title dot" }, "not found"),
        el("p", { class: "lede" }, el("a", { href: "design.html" }, "Back to all design work"))
      );
      return;
    }

    document.title = `${project.title} · Yiru Zhou`;

    root.append(
      el("header", { class: "page-head" },
        el("h1", { class: "page-title dot" }, project.title),
        el("p", { class: "lede" }, project.intro),
        project.tools ? el("p", { class: "group-text" }, project.tools) : null
      )
    );

    const groups = project.groups
      ? project.groups.filter((g) => g.images && g.images.length)
      : [{ images: folderImages(project.folder) }];

    for (const group of groups) {
      const section = el("section", { class: "group" },
        el("div", { class: "gallery" },
          group.images.map((path) =>
            el("figure", {}, img(path, group.title ? `${project.title}: ${group.title}` : project.title, { "data-zoom": "" }))
          )
        )
      );
      if (group.title || group.text) {
        section.append(
          el("div", { class: "group-text" },
            group.title ? el("h2", {}, group.title) : null,
            group.text ? el("p", {}, group.text) : null,
            group.role ? el("p", { class: "role" }, group.role) : null
          )
        );
      }
      root.append(section);
    }

    // previous / next project links
    const prev = list[(index - 1 + list.length) % list.length];
    const next = list[(index + 1) % list.length];
    if (list.length > 1) {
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
    const photos = (data.folders || []).flatMap(folderImages);
    if (!photos.length) {
      grid.replaceWith(el("p", { class: "empty-note" }, "Photos coming soon."));
      return;
    }
    for (const path of photos) {
      grid.append(el("figure", { class: "art" }, img(path, "Photograph by Yiru Zhou", { "data-zoom": "" })));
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
  setupLightbox();
})();
