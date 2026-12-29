import { useEffect } from "react";
import { SITE } from "../data/site";

type PageMeta = {
  title: string;
  description: string;
  /** Route path, used for the canonical and Open Graph URL. */
  path: string;
  noindex?: boolean;
};

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
}

/**
 * Keeps the document metadata correct for the current route.
 * index.html carries the full static set for crawlers; this hook only rewrites
 * it when a route changes (titles, description, canonical, social cards).
 */
export function usePageMeta({ title, description, path, noindex }: PageMeta) {
  useEffect(() => {
    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large, max-snippet:-1");

    const ogUrl = `${SITE.url}${path}`;
    upsertLink("canonical", ogUrl);

    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", ogUrl);
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", `${SITE.url}${SITE.ogImage}`);
    upsertMeta("property", "og:image", `${SITE.url}${SITE.ogImage}`);
  }, [title, description, path, noindex]);
}
