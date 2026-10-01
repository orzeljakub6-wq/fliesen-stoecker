import { useEffect } from "react";
import { SITE_URL } from "@/lib/siteData";

function setTag(selector, attr, key, value) {
  let el = document.head.querySelector(selector);
  const isLink = selector.startsWith("link");
  if (!el) {
    el = document.createElement(isLink ? "link" : "meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute(isLink ? "href" : "content", value);
}

export function usePageMeta(title, description) {
  useEffect(() => {
    const path = window.location.pathname;
    const url = SITE_URL + (path === "/" ? "/" : path.replace(/\/$/, ""));
    document.title = title;
    setTag('meta[name="description"]', "name", "description", description || "");
    setTag('link[rel="canonical"]', "rel", "canonical", url);
    setTag('meta[property="og:title"]', "property", "og:title", title);
    setTag('meta[property="og:description"]', "property", "og:description", description || "");
    setTag('meta[property="og:url"]', "property", "og:url", url);
  }, [title, description]);
}