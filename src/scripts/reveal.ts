/** SCROLL REVEAL: adds `is-visible` once a [data-animate] section appears. */
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add("is-visible");
    observer.unobserve(entry.target);
  }
}, { rootMargin: "0px 0px -10% 0px" });
document.querySelectorAll("[data-animate]").forEach((el) => observer.observe(el));
