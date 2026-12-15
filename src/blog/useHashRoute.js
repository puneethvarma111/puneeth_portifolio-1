import { useEffect, useState } from "react";

export function parseHash(hash = "") {
  const path = decodeURIComponent(hash.replace(/^#/, ""));
  if (path === "/blog" || path === "/blog/") return { view: "blog" };
  const match = path.match(/^\/blog\/([^/?#]+)(?:\/([^/?#]+))?\/?$/);
  if (match) return { view: "post", slug: match[1], anchor: match[2] || "" };
  return { view: "site", section: path.replace(/^\//, "") };
}

export function useHashRoute() {
  const [route, setRoute] = useState(() =>
    parseHash(typeof window === "undefined" ? "" : window.location.hash)
  );

  useEffect(() => {
    const sync = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return route;
}
