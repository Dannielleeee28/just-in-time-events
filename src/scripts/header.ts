/** HEADER: mobile menu, solid background on scroll, active menu link. */
const $ = <T extends HTMLElement>(name: string) => document.querySelector<T>(`[data-${name}]`)!;
const header = $("header"), button = $("menu-button"), menu = $("menu");

function setOpen(open: boolean) {
  menu.classList.toggle("is-open", open);
  button.classList.toggle("is-open", open);
  button.setAttribute("aria-expanded", String(open));
}
button.addEventListener("click", () => setOpen(!menu.classList.contains("is-open")));
menu.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest("a")) setOpen(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("is-open")) { setOpen(false); button.focus(); }
});

const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 50);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const spy = new IntersectionObserver((entries) => {
  for (const { isIntersecting, target } of entries) {
    if (isIntersecting) menu.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.hash === `#${target.id}`));
  }
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section[id]").forEach((section) => spy.observe(section));
