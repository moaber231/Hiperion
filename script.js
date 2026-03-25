const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const pageLoader = document.querySelector(".site-loader");

window.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("page-ready");
  if (pageLoader) {
    setTimeout(() => pageLoader.classList.add("hide"), 420);
  }
});

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    siteNav.classList.toggle("open");
    navToggle.setAttribute(
      "aria-expanded",
      siteNav.classList.contains("open") ? "true" : "false"
    );
  });
}

const pageLinks = document.querySelectorAll("a[href$='.html']");

pageLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = link.getAttribute("href");
    if (!target || target === window.location.pathname.split("/").pop()) {
      return;
    }

    event.preventDefault();
    document.body.classList.remove("page-ready");

    if (pageLoader) {
      pageLoader.classList.remove("hide");
    }

    setTimeout(() => {
      window.location.href = target;
    }, 260);
  });
});

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.16 }
);

revealElements.forEach((element) => observer.observe(element));
