"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

const GA_ID = "G-3YEWLJK86Q";
const hosts = new Set(["ywphysicaltherapy.com", "www.ywphysicaltherapy.com"]);
const groups = new Map([
  ["/", "home"],
  ["/book", "appointments"],
  ["/insurance-pricing", "fees"],
  ["/about-dr-eric-wu", "about"],
  ["/lp", "landing"],
  ["/human-system-reset", "services"],
  ["/neural-regulation", "services"],
  ["/physical-therapy-near-penn-station", "services"],
  ["/movement-analysis-nyc", "services"],
  ["/ai-movement-evaluation", "services"],
  ["/compex-ems-nyc", "services"],
  ["/laser-therapy-nyc", "services"],
  ["/focused-shockwave-vs-radial-shockwave", "services"],
  ...["back", "hip", "knee", "neck", "shoulder"].map(
    area => ["/" + area + "-pain-nyc", "services"] as [string, string]
  ),
  ["/sports-injury-nyc", "services"],
  ...["therapy", "low-back-pain", "neck-shoulder-pain", "plantar-fasciitis", "tendon-pain"].map(
    area => ["/shockwave-" + area + "-nyc", "landing"] as [string, string]
  ),
]);

function groupFor(pathname: string) {
  const path = pathname.replace(/\/$/, "") || "/";
  if (/^\/blog(\/[a-z0-9-]+)?$/.test(path)) return "articles";
  // No tag on screening, SMS, legal or unknown routes.
  return groups.get(path);
}

function entrySource() {
  try {
    const ref = new URL(document.referrer);
    if (["www.google.com", "www.bing.com", "duckduckgo.com", "search.yahoo.com"].includes(ref.hostname)) {
      return ref.origin + "/";
    }
  } catch { /* Direct visit */ }
  return "";
}

function eventFor(link: HTMLAnchorElement) {
  if (link.protocol === "tel:") return "phone_click";
  if (link.protocol !== "https:") return;
  if ((link.hostname === "calendar.google.com" && link.pathname.includes("/appointments/")) ||
      link.hostname === "calendar.app.google") return "book_assessment_click";
  if (link.origin !== location.origin) return;
  const path = link.pathname.replace(/\/$/, "");
  if (path === "/book" && !link.hash) return "booking_page_click";
  if (path === "/insurance-pricing" || link.hash === "#shockwave-pricing-heading") return "pricing_click";
}

// Keep automatic link/form listeners off the clinic DOM. This same-origin
// document isolates event collection, not third-party script permissions.
export default function ClinicAnalytics() {
  const pathname = usePathname();
  useLayoutEffect(() => {
    const group = groupFor(pathname);
    if (!group || !hosts.has(location.hostname) || location.protocol !== "https:") return;

    const frame = document.createElement("iframe");
    frame.hidden = true;
    frame.title = "Site analytics";
    frame.referrerPolicy = "no-referrer";
    frame.src = "/measurement/";
    const page = new URL(group === "home" ? "/" : "/" + group + "/", location.origin);
    // Forward only opaque ad attribution tokens, never free-text UTM values.
    const params = new URLSearchParams(location.search);
    for (const key of ["gclid", "gbraid", "wbraid"]) {
      const value = params.get(key);
      if (value && /^[A-Za-z0-9_-]{10,256}$/.test(value)) page.searchParams.set(key, value);
    }
    const context = {
      page_location: page.href,
      page_title: "YW Physical Therapy | " + group,
      page_referrer: entrySource(),
    };
    const dataLayer: IArguments[] = [];
    function gtag(...args: unknown[]) {
      // gtag.js consumes Arguments objects, not arrays.
      // eslint-disable-next-line prefer-rest-params
      if (args.length) dataLayer.push(arguments);
    }
    gtag("set", { allow_google_signals: false, allow_ad_personalization_signals: false });
    gtag("js", new Date());
    gtag("config", GA_ID, {
      ...context, send_page_view: false, allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    gtag("event", "page_view", context);
    frame.onload = () => {
      const win = frame.contentWindow;
      if (!win || !frame.isConnected || win.location.pathname !== "/measurement/") return;
      Object.assign(win, { dataLayer, gtag });
      const script = win.document.createElement("script");
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
      script.async = true;
      win.document.head.appendChild(script);
    };
    document.body.appendChild(frame);

    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element) || groupFor(location.pathname) !== group) return;
      const link = event.target.closest("a");
      if (!(link instanceof HTMLAnchorElement)) return;
      const name = eventFor(link);
      if (!name) return;
      const area = link.closest("[data-area]")?.getAttribute("data-area");
      const placement = area === "shockwave-mobile" ? "sticky" :
        area === "hero" || area === "shockwave-hero" ? "hero" : "content";
      gtag("event", name, { ...context, cta_location: placement });
    }
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      frame.onload = null;
      frame.remove();
    };
  }, [pathname]);
  return null;
}
