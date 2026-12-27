import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE = "https://www.sgng.in";
const BRAND = "SGNG & Associates (I)";
const HOME_TITLE = "Chartered Accountants in Green Park, New Delhi | SGNG & Associates (I)";

function setAttr(selector, attr, value) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

function setCanonical(url) {
  let el = document.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", url);
}

export default function usePageMeta(title, description, { noindex = false } = {}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title ? `${title} | ${BRAND}` : HOME_TITLE;
    const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const url = `${SITE}${path}`;

    document.title = fullTitle;
    setCanonical(url);
    setAttr('meta[property="og:url"]', "content", url);
    setAttr('meta[property="og:title"]', "content", fullTitle);
    setAttr('meta[name="twitter:title"]', "content", fullTitle);
    setAttr('meta[name="robots"]', "content", noindex ? "noindex, follow" : "index, follow");

    if (description) {
      setAttr('meta[name="description"]', "content", description);
      setAttr('meta[property="og:description"]', "content", description);
      setAttr('meta[name="twitter:description"]', "content", description);
    }
  }, [title, description, noindex, pathname]);
}
