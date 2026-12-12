import DOMPurify from "dompurify";

// Product descriptions are authored as HTML in the dashboard. Strip scripts,
// event handlers and javascript: URLs before rendering them, so a compromised
// admin account or tampered record can't run code in shoppers' browsers.
export const sanitizeHtml = (html) =>
  DOMPurify.sanitize(String(html ?? ""), { USE_PROFILES: { html: true } });
