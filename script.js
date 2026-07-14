// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Header scroll style + scroll progress bar
const header = document.getElementById("site-header");
const progressBar = document.getElementById("top-progress");
const scrollTopBtn = document.getElementById("scroll-top-btn");

function onScroll() {
  const scrollY = window.scrollY;
  header.classList.toggle("scrolled", scrollY > 10);

  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
  progressBar.style.width = progress + "%";

  if (scrollY > 400) {
    scrollTopBtn.classList.remove("opacity-0", "pointer-events-none");
  } else {
    scrollTopBtn.classList.add("opacity-0", "pointer-events-none");
  }
}
document.addEventListener("scroll", onScroll, { passive: true });
onScroll();

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Mobile menu toggle
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const menuIconOpen = document.getElementById("menu-icon-open");
const menuIconClose = document.getElementById("menu-icon-close");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
  menuIconOpen.classList.toggle("hidden");
  menuIconClose.classList.toggle("hidden");
});

document.querySelectorAll(".mobile-nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    menuIconOpen.classList.remove("hidden");
    menuIconClose.classList.add("hidden");
  });
});

// Scroll-reveal via IntersectionObserver
const revealItems = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
);
revealItems.forEach((item) => revealObserver.observe(item));

// Active nav link highlighting based on section in view
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const id = entry.target.getAttribute("id");
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (!link) return;
      if (entry.isIntersecting) {
        navLinks.forEach((l) => l.classList.remove("active"));
        link.classList.add("active");
      }
    });
  },
  { threshold: 0.4 }
);
sections.forEach((section) => navObserver.observe(section));

// Copy contact info (email / phone) to clipboard
document.querySelectorAll(".copy-btn").forEach((btn) => {
  const targetId = btn.dataset.copyTarget;
  const defaultLabel = btn.dataset.defaultLabel;
  const copiedLabel = btn.dataset.copiedLabel;
  const labelEl = btn.querySelector(".copy-btn-text");
  const valueText = document.getElementById(targetId).textContent.trim();

  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(valueText);
    } catch (err) {
      const temp = document.createElement("textarea");
      temp.value = valueText;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
    }
    labelEl.textContent = copiedLabel;
    setTimeout(() => {
      labelEl.textContent = defaultLabel;
    }, 2000);
  });
});
