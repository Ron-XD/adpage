"use client";

import { useEffect } from "react";
import { clearVisitedLinks } from "@/lib/visitedLinks";

export default function AuthStorageListener() {
  useEffect(() => {
    function handler(e: StorageEvent) {
      try {
        if (e.key === "auth:action" && (e.newValue === "logout" || e.newValue === "login")) {
          clearVisitedLinks();
        }
      } catch (err) {
        // ignore
      }
    }

    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  return null;
}
