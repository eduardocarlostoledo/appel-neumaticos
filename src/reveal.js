// Scroll reveal without an animation library.
// Content is visible by default (no JS, crawlers, prerendered HTML). Only after
// this runs does CSS hide [data-reveal] elements that are still off-screen.
const REVEALED = "data-revealed";

export const markRevealed = (el) => el.setAttribute(REVEALED, "");

const inViewport = (el) => {
  const rect = el.getBoundingClientRect();
  return rect.top < window.innerHeight && rect.bottom > 0;
};

// Call once, before hydration: anything already on screen stays visible
// (no flash), then enable hiding for the rest.
export const initReveal = () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;
  document.querySelectorAll("[data-reveal]").forEach((el) => {
    if (inViewport(el)) markRevealed(el);
  });
  document.documentElement.classList.add("js-reveal");
};

let observer;
const getObserver = () => {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          markRevealed(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
  }
  return observer;
};

export const observeReveal = (el) => {
  if (!el || el.hasAttribute(REVEALED)) return () => {};
  if (!document.documentElement.classList.contains("js-reveal")) {
    markRevealed(el);
    return () => {};
  }
  const obs = getObserver();
  obs.observe(el);
  return () => obs.unobserve(el);
};
