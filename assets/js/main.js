const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

const navLinks = Array.from(document.querySelectorAll('.nav__links a[href^="#"]'));
const sections = navLinks
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

function setActiveLink() {
  const y = window.scrollY || document.documentElement.scrollTop;
  const offset = 120;

  let activeId = "top";
  for (const section of sections) {
    const rect = section.getBoundingClientRect();
    const top = rect.top + y;
    if (y + offset >= top) activeId = section.id;
  }

  for (const a of navLinks) {
    const id = a.getAttribute("href")?.slice(1);
    a.toggleAttribute("aria-current", id === activeId);
  }
}

setActiveLink();
window.addEventListener("scroll", setActiveLink, { passive: true });
window.addEventListener("resize", setActiveLink);
