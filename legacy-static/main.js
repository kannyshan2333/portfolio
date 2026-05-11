function initReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (elements.length === 0) return;

  document.documentElement.classList.add("reveal-ready");

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.14,
      rootMargin: "0px 0px -44px 0px",
    },
  );

  elements.forEach((element) => observer.observe(element));
}

function initNavToggle() {
  const nav = document.querySelector(".site-nav");
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelectorAll(".nav-links a");

  if (!nav || !toggle) return;

  function closeNav() {
    nav.classList.remove("nav-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  links.forEach((link) => {
    link.addEventListener("click", closeNav);
  });
}

function initActiveNav() {
  const links = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!("IntersectionObserver" in window) || sections.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.classList.remove("active"));
        const active = links.find((link) => link.getAttribute("href") === `#${entry.target.id}`);
        if (active) active.classList.add("active");
      });
    },
    {
      threshold: 0.32,
      rootMargin: "-18% 0px -54% 0px",
    },
  );

  sections.forEach((section) => observer.observe(section));
}

function initScrollProgress() {
  const root = document.documentElement;

  function updateProgress() {
    const scrollable = root.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    root.style.setProperty("--progress", `${Math.min(100, Math.max(0, progress))}%`);
  }

  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
}

document.addEventListener("DOMContentLoaded", () => {
  initReveal();
  initNavToggle();
  initActiveNav();
  initScrollProgress();
});
