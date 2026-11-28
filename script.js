document.documentElement.classList.add("js");

const body = document.body;
const menuToggle = document.querySelector(".menu-toggle");
const menuClose = document.querySelector(".menu-close");
const mobileMenu = document.getElementById("mobile-menu");
const sections = Array.from(document.querySelectorAll("main section[id]"));
const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
const navSectionMap = { skills: "about", achievements: "projects" };

function setMenu(open) {
  if (!mobileMenu || !menuToggle) return;
  mobileMenu.classList.toggle("is-open", open);
  mobileMenu.setAttribute("aria-hidden", String(!open));
  menuToggle.setAttribute("aria-expanded", String(open));
  body.classList.toggle("menu-open", open);
}

if (menuToggle) {
  menuToggle.addEventListener("click", () => setMenu(true));
}
if (menuClose) {
  menuClose.addEventListener("click", () => setMenu(false));
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

// Placeholder links: jangan menjauhkan halaman saat belum ada URL asli.
document.querySelectorAll('a[href="#"]').forEach((link) => {
  link.addEventListener("click", (event) => event.preventDefault());
});

// Klik item menu mobile: tutup menu dulu, lalu scroll ke section.
document.querySelectorAll(".mobile-menu__item").forEach((link) => {
  link.addEventListener("click", (event) => {
    const id = link.getAttribute("href");
    const target = document.querySelector(id);
    if (!target) return;
    event.preventDefault();
    setMenu(false);
    window.setTimeout(() => {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", id);
    }, 260);
  });
});

// Tandai nav aktif mengikuti posisi scroll.
let ticking = false;
function updateActiveNav() {
  const marker = window.scrollY + (window.innerWidth <= 767 ? 180 : 140);
  let current = sections[0]?.id || "home";

  for (const section of sections) {
    if (section.offsetTop <= marker) current = section.id;
  }

  const activeNav = navSectionMap[current] || current;
  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.dataset.nav === activeNav);
  });
  ticking = false;
}

window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      window.requestAnimationFrame(updateActiveNav);
      ticking = true;
    }
  },
  { passive: true }
);
window.addEventListener("resize", updateActiveNav);
updateActiveNav();

// Fade-in setiap section saat masuk viewport.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Fallback: pastikan konten tetap terlihat jika observer tidak pernah jalan.
window.setTimeout(() => {
  revealItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) item.classList.add("is-visible");
  });
}, 600);
