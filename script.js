(function () {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  // Mark the page as enhanced; CSS keeps content visible when JavaScript is unavailable.
  document.documentElement.classList.remove("no-js");
  document.documentElement.classList.add("js");

  // Footer year stays current without requiring a build step.
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Scroll progress indicator.
  const progress = $(".scroll-progress");
  let scrollTicking = false;
  function updateScrollProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = max > 0 ? (window.scrollY / max) * 100 : 0;
    if (progress) progress.style.width = `${Math.min(100, Math.max(0, percentage))}%`;
    scrollTicking = false;
  }
  window.addEventListener("scroll", () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(updateScrollProgress);
      scrollTicking = true;
    }
  }, { passive: true });
  updateScrollProgress();

  // Reveal items only when they approach the viewport.
  const revealItems = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  // Mobile navigation with close-on-select and Escape support.
  const menuToggle = $(".menu-toggle");
  const nav = $("#primary-nav");
  function closeMenu() {
    if (!menuToggle || !nav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("is-open");
  }
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") !== "true";
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      nav.classList.toggle("is-open", open);
    });
    $$('a[href^="#"]', nav).forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 640) closeMenu();
    });
  }

  // Filter the concepts without a page reload.
  const filterButtons = $$(".filter-button");
  const designCards = $$(".design-card");
  const resultCount = $("#result-count");
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter || "all";
      filterButtons.forEach(other => {
        const active = other === button;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", String(active));
      });
      let visible = 0;
      designCards.forEach(card => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !show);
        if (show) visible += 1;
      });
      if (resultCount) resultCount.textContent = String(visible).padStart(2, "0");
    });
  });

  // View-only concept dialog. It shows a larger illustrative preview, not source files.
  const dialog = $("#preview-dialog");
  const dialogContent = $("#dialog-content");
  const dialogTitle = $("#dialog-title");
  const closeDialog = $(".dialog-close");
  const contactLink = $(".dialog-contact");
  let lastPreviewTrigger = null;
  const scenes = {
    atelier: {
      title: "Atelier",
      background: "#e9e4da", color: "#252820", accent: "#9b694f",
      label: "ATELIER / OBJECTS WITH MEANING",
      heading: "Objects with meaning.",
      body: "An editorial storefront direction with warm neutrals, thoughtful spacing, and a calm product-first layout.",
      footer: "A CONCEPT FOR MODERN PRODUCT BRANDS"
    },
    forma: {
      title: "Forma",
      background: "#c3d5cc", color: "#17271f", accent: "#315846",
      label: "FORMA / SELECTED WORK",
      heading: "Make room for ideas.",
      body: "A creative portfolio direction with expressive type, generous space, and a distinctive visual rhythm.",
      footer: "A CONCEPT FOR CREATORS & FREELANCERS"
    },
    northline: {
      title: "Northline",
      background: "#122034", color: "#edf3fa", accent: "#65a9ff",
      label: "NORTHLINE / BUILT FOR WHAT'S NEXT",
      heading: "Move forward.",
      body: "A confident service-business direction with clear messaging, structured sections, and focused calls to action.",
      footer: "A CONCEPT FOR SERVICE BUSINESSES"
    },
    monogram: {
      title: "Monogram",
      background: "#e8e8e5", color: "#1a1c1f", accent: "#3779e5",
      label: "J. REYES / PERSONAL PORTFOLIO",
      heading: "Your name. Your work. Your point of view.",
      body: "A refined personal website direction built around a strong identity and a simple project showcase.",
      footer: "A CONCEPT FOR PERSONAL BRANDS"
    },
    haven: {
      title: "Haven",
      background: "#d9d0c2", color: "#27251f", accent: "#6b755e",
      label: "HAVEN / A MORE CONSIDERED WAY TO LIVE",
      heading: "Find your slow.",
      body: "A warm lifestyle-brand direction with soft colors, editorial typography, and a welcoming first impression.",
      footer: "A CONCEPT FOR LIFESTYLE BRANDS"
    }
  };

  function openPreview(key, trigger) {
    const scene = scenes[key];
    if (!scene || !dialog || !dialogContent || !dialogTitle) return;
    lastPreviewTrigger = trigger || document.activeElement;
    dialogTitle.textContent = scene.title;
    dialogContent.innerHTML = "";
    const wrapper = document.createElement("div");
    wrapper.className = "preview-scene";
    wrapper.style.background = scene.background;
    wrapper.style.color = scene.color;
    const label = document.createElement("div");
    label.className = "scene-label";
    label.textContent = scene.label;
    const orb = document.createElement("div");
    orb.className = "scene-orb";
    orb.style.background = `linear-gradient(145deg, ${scene.accent}88, ${scene.accent}22)`;
    const heading = document.createElement("h3");
    heading.textContent = scene.heading;
    heading.style.maxWidth = key === "monogram" ? "520px" : "430px";
    const body = document.createElement("p");
    body.textContent = scene.body;
    const footer = document.createElement("div");
    footer.className = "scene-label";
    footer.textContent = scene.footer;
    footer.style.position = "absolute";
    footer.style.left = "9%";
    footer.style.bottom = "8%";
    footer.style.color = scene.accent;
    wrapper.append(label, orb, heading, body, footer);
    dialogContent.appendChild(wrapper);
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  $$('[data-preview]').forEach(button => {
    button.addEventListener("click", () => openPreview(button.dataset.preview, button));
  });
  function hideDialog() {
    if (!dialog) return;
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }
  if (closeDialog) closeDialog.addEventListener("click", hideDialog);
  if (dialog) {
    dialog.addEventListener("click", event => {
      if (event.target === dialog) hideDialog();
    });
    dialog.addEventListener("close", () => {
      if (lastPreviewTrigger && typeof lastPreviewTrigger.focus === "function") {
        lastPreviewTrigger.focus();
      }
    });
  }
  if (contactLink) {
    contactLink.addEventListener("click", event => {
      event.preventDefault();
      hideDialog();
      const target = $("#contact");
      if (target) target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
  }
})();
