"use client";

import React, { useEffect, useState } from "react";
import { setLastVisited, getLastVisited } from "@/lib/visitedLinks";
import Link from "next/link";

import type { Lang } from "@/lib/i18n";

interface PaginationProps {
  basePath: string;
  currentPage: number;
  totalPages: number;
  query: Record<string, string | undefined>;
  lang: Lang;
}

function pageHref(basePath: string, page: number, query: Record<string, string | undefined>) {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value) {
      params.set(key, value);
    }
  });
  params.set("page", String(page));
  return `${basePath}?${params.toString()}`;
}

export function Pagination({ basePath, currentPage, totalPages, query, lang }: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const MAX_VISIBLE_PAGES = 7;
  const startPage = Math.min(
    Math.max(currentPage - Math.floor(MAX_VISIBLE_PAGES / 2), 1),
    Math.max(totalPages - MAX_VISIBLE_PAGES + 1, 1),
  );
  const endPage = Math.min(startPage + MAX_VISIBLE_PAGES - 1, totalPages);
  const pages = Array.from({ length: endPage - startPage + 1 }, (_, index) => startPage + index);
  const nextPage = Math.min(totalPages, currentPage + 1);
  const prevPage = Math.max(1, currentPage - 1);

  const [lastVisited, setLastVisitedState] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = getLastVisited();
      if (raw) setLastVisitedState(raw);
    } catch (e) {
      // ignore
    }
    function onStorage(e: StorageEvent) {
      if (!e.key) return;
      if (e.key === "lastVisitedLink") setLastVisitedState(e.newValue);
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  function markVisited(href: string) {
    try {
      const u = new URL(href, location.href);
      const abs = `${u.pathname}${u.search}`;
      if (lastVisited === abs) return;
      setLastVisitedState(abs);
      setLastVisited(href);
    } catch (e) {
      // ignore
    }
  }

  return (
    <nav aria-label={lang === "en" ? "Job pagination" : "Paginacion de empleos"} className="mt-8 flex flex-wrap items-center justify-center gap-1">
      {
        (() => {
          const prevHref = pageHref(basePath, prevPage, query);
          const isVisited = lastVisited === prevHref;
          return (
            <Link
              href={prevHref}
              onClick={() => markVisited(prevHref)}
              aria-label={lang === "en" ? "Previous page" : "Pagina anterior"}
              className={`grid h-10 w-10 place-content-center border text-lg font-bold text-white transition hover:bg-[#2a2b31] ${
                isVisited ? "border-[#2a9d8f] bg-[#1f2024] text-[#2a9d8f]" : "border-slate-700 bg-[#1f2024]"
              }`}
            >
              «
            </Link>
          );
        })()
      }

      {pages.map((page) => {
        const hrefStr = pageHref(basePath, page, query);
        const isVisited = lastVisited === hrefStr;
        return (
          <Link
            key={page}
            href={hrefStr}
            onClick={() => markVisited(hrefStr)}
            className={`grid h-10 w-10 place-content-center border text-sm font-bold transition ${
              page === currentPage
                ? "border-[#1a8fbc] bg-[#1a8fbc] text-white"
                : `${isVisited ? "border-slate-700 bg-[#1f2024] text-[#2a9d8f]" : "border-slate-700 bg-[#1f2024] text-white hover:bg-[#2a2b31]"}`
            }`}
          >
            {page}
          </Link>
        );
      })}

      {
        (() => {
          const nextHref = pageHref(basePath, nextPage, query);
          const isVisited = lastVisited === nextHref;
          return (
            <Link
              href={nextHref}
              onClick={() => markVisited(nextHref)}
              aria-label={lang === "en" ? "Next page" : "Pagina siguiente"}
              className={`grid h-10 w-10 place-content-center border text-lg font-bold text-white transition hover:bg-[#2a2b31] ${
                isVisited ? "border-[#2a9d8f] bg-[#1f2024] text-[#2a9d8f]" : "border-slate-700 bg-[#1f2024]"
              }`}
            >
              »
            </Link>
          );
        })()
      }
    </nav>
  );
}
