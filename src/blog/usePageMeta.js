import { useEffect } from "react";

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  const created = !el;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  const previous = el.getAttribute("content");
  el.setAttribute("content", content);
  return () => {
    if (created) el.remove();
    else if (previous == null) el.removeAttribute("content");
    else el.setAttribute("content", previous);
  };
}

export function absoluteUrl(path) {
  return new URL(path, window.location.origin).href;
}

export function pageUrl(hash) {
  return `${window.location.origin}${window.location.pathname}${hash}`;
}

export function usePageMeta({
  title,
  description,
  image,
  url,
  type = "website",
  published,
}) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    const restore = [
      upsertMeta("name", "description", description),
      upsertMeta("property", "og:title", title),
      upsertMeta("property", "og:description", description),
      upsertMeta("property", "og:type", type),
      upsertMeta("property", "og:url", url),
      upsertMeta("name", "twitter:card", image ? "summary_large_image" : "summary"),
      upsertMeta("name", "twitter:title", title),
      upsertMeta("name", "twitter:description", description),
    ];

    if (image) {
      restore.push(upsertMeta("property", "og:image", image));
      restore.push(upsertMeta("name", "twitter:image", image));
    }
    if (published) {
      restore.push(upsertMeta("property", "article:published_time", published));
    }

    let script;
    if (type === "article") {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: title,
        description,
        image: image ? [image] : undefined,
        url,
        datePublished: published,
        author: {
          "@type": "Person",
          name: "Puneeth Varma",
          url: "https://www.linkedin.com/in/puneeth-varma-b49a9523a/",
        },
      });
      document.head.appendChild(script);
    }

    return () => {
      document.title = previousTitle;
      restore.forEach((undo) => undo());
      script?.remove();
    };
  }, [title, description, image, url, type, published]);
}
