"use client";

import { useEffect, useRef } from "react";
import { getLastVisited, setLastVisited } from "@/lib/visitedLinks";

export default function VisitedLinkTracker() {
  const visitedRef = useRef<string | null>(null);
  const moRef = useRef<MutationObserver | null>(null);

  useEffect(() => {
    // single last visited
    visitedRef.current = getLastVisited();

    function normalize(href: string) {
      try {
        const u = new URL(href, location.href);
        return `${u.pathname}${u.search}`; // pathname + query, ignore hash
      } catch (e) {
        return href;
      }
    }

    function applyVisitedToDocument() {
      const last = visitedRef.current;
      document.querySelectorAll("a[href]").forEach((el) => {
        const a = el as HTMLAnchorElement;
        const abs = normalize(a.href || a.getAttribute("href") || "");
        if (last && last === abs) a.classList.add("visited-link");
        else a.classList.remove("visited-link");
      });
    }

    function markVisited(href: string) {
      const abs = normalize(href);
      const prev = visitedRef.current;
      if (prev === abs) return;
      visitedRef.current = abs;
      setLastVisited(href);
      document.querySelectorAll("a[href]").forEach((el) => {
        const a = el as HTMLAnchorElement;
        try {
          const aabs = normalize(a.href || a.getAttribute("href") || "");
          if (aabs === abs) a.classList.add("visited-link");
          else if (prev && aabs === prev) a.classList.remove("visited-link");
        } catch (e) {
          // ignore
        }
      });
    }

    function onClick(e: MouseEvent) {
      const target = e.target as Element | null;
      if (!target) return;
      const anchor = target.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.href || anchor.getAttribute("href") || "";
      if (href) markVisited(href);
    }

    function onStorage(e: StorageEvent) {
      if (!e.key) return;
      if (e.key === "lastVisitedLink") {
        visitedRef.current = e.newValue;
        applyVisitedToDocument();
      }
    }

    document.addEventListener("click", onClick, true);
    window.addEventListener("storage", onStorage);
    applyVisitedToDocument();

    moRef.current = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((n) => {
          if (n instanceof Element) {
            n.querySelectorAll?.("a[href]").forEach(() => {});
          }
        });
      }
    });
    moRef.current.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("storage", onStorage);
      moRef.current?.disconnect();
    };
  }, []);

  return null;
}
