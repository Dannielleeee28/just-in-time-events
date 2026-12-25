/** GALLERY POPUP: opens a photo, keeps focus inside, returns it on close. */
const $ = <T extends HTMLElement>(name: string) => document.querySelector<T>(`[data-${name}]`)!;
const modal = $("modal"), photo = $<HTMLImageElement>("modal-img"), close = $("modal-close");
const background = document.querySelectorAll<HTMLElement>("header, main, body > footer");
let opener: HTMLElement | null = null;

function setOpen(open: boolean) {
  modal.classList.toggle("is-open", open);
  modal.inert = !open;
  background.forEach((el) => (el.inert = open));
  document.body.style.overflow = open ? "hidden" : "";
  if (open) setTimeout(() => close.focus(), 400);
  else opener?.focus();
}
modal.inert = true;

document.querySelectorAll<HTMLElement>("[data-gallery-item]").forEach((item) => {
  const show = () => {
    const img = item.querySelector("img")!;
    opener = item;
    photo.src = img.src;
    photo.alt = img.alt;
    $("modal-title").textContent = item.dataset.title ?? "";
    $("modal-location").textContent = item.dataset.location ?? "";
    setOpen(true);
  };
  item.addEventListener("click", show);
  item.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(); }
  });
});
close.addEventListener("click", () => setOpen(false));
modal.addEventListener("click", (e) => { if (e.target === modal) setOpen(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.inert) setOpen(false); });
