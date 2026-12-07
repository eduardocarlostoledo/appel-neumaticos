// Google Tag Manager loader + contact click tracking.
// Loaded from a module (no inline script) so the CSP does not need 'unsafe-inline'.
const GTM_ID = "GTM-MHKCQ3DW";

const pushEvent = (payload) => {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
};

const loadGtm = () => {
  pushEvent({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
};

// Where on the page the click happened: explicit data-cta wins, then the
// closest landmark (navbar, footer, section id/class).
const ctaLocation = (el) => {
  const explicit = el.closest("[data-cta]");
  if (explicit) return explicit.dataset.cta;
  if (el.closest("header")) return "navbar";
  if (el.closest("footer")) return "footer";
  const section = el.closest("section");
  if (!section) return "unknown";
  return section.id || section.className.split(" ")[0] || "section";
};

const contactType = (href) => {
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return "whatsapp_click";
  if (href.startsWith("tel:")) return "phone_click";
  if (href.startsWith("mailto:")) return "email_click";
  if (/google\.[a-z.]+\/maps|maps\.app\.goo\.gl/.test(href)) return "maps_click";
  return null;
};

const trackContactClicks = () => {
  document.addEventListener(
    "click",
    (event) => {
      const link = event.target.closest?.("a[href]");
      if (!link) return;
      const type = contactType(link.href);
      if (!type) return;
      pushEvent({
        event: type,
        cta_location: ctaLocation(link),
        cta_text: link.textContent.trim().slice(0, 80),
        page_path: window.location.pathname,
      });
    },
    { capture: true }
  );
};

export const initAnalytics = () => {
  if (!import.meta.env.PROD) return;
  loadGtm();
  trackContactClicks();
};
