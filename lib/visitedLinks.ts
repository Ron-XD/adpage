const KEY = "lastVisitedLink";

export function clearVisitedLinks() {
  try {
    if (typeof window === "undefined" || !window.localStorage) return;
    localStorage.removeItem(KEY);
  } catch (e) {
    // ignore
  }
}

export function getLastVisited(): string | null {
  try {
    if (typeof window === "undefined" || !window.localStorage) return null;
    return localStorage.getItem(KEY);
  } catch (e) {
    return null;
  }
}

export function setLastVisited(href: string) {
  try {
    if (typeof window === "undefined" || !window.localStorage) return;
    try {
      const url = new URL(href, typeof location !== "undefined" ? location.href : "http://localhost");
      const value = `${url.pathname}${url.search}`; // include query, ignore hash
      localStorage.setItem(KEY, value);
    } catch (e) {
      localStorage.setItem(KEY, href);
    }
  } catch (e) {
    // ignore
  }
}
