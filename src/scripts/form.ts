/** CONTACT FORM: sends through FormSubmit without leaving the page. */
import { SITE } from "../data/site";
const $ = <T extends HTMLElement>(name: string) => document.querySelector<T>(`[data-${name}]`)!;
const form = $<HTMLFormElement>("form"), button = $<HTMLButtonElement>("submit");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!form.reportValidity()) return;
  const label = button.textContent;
  button.textContent = "Sending…";
  button.disabled = true;
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${SITE.email}`, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("Submission failed");
    form.style.display = "none";
    $("success").style.display = "flex";
  } catch {
    alert("Something went wrong. Please try again or email us directly.");
    button.textContent = label;
    button.disabled = false;
  }
});
