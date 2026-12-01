// Visitor analytics (Google Analytics 4)
// 1. Create a GA4 property at analytics.google.com
// 2. Paste its Measurement ID below (looks like G-XXXXXXXXXX)
const GA_ID = "";

window.dataLayer = window.dataLayer || [];
function gtag() {
  window.dataLayer.push(arguments);
}

export function initAnalytics() {
  if (!GA_ID) return;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(s);
  gtag("js", new Date());
  gtag("config", GA_ID, { anonymize_ip: true });
}

export function track(name, params = {}) {
  try {
    if (GA_ID) gtag("event", name, params);
  } catch (e) {}
}
