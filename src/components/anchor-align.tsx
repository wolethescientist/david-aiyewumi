"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const OFFSET = 88; // matches scroll-padding-top in globals.css

/** Resolves once scrolling has stopped for a few frames. */
function whenSettled(): Promise<void> {
  return new Promise((resolve) => {
    let last = window.scrollY;
    let still = 0;
    const check = () => {
      if (Math.abs(window.scrollY - last) < 1) still += 1;
      else still = 0;
      last = window.scrollY;
      if (still >= 6) resolve();
      else requestAnimationFrame(check);
    };
    requestAnimationFrame(check);
  });
}

async function align(id: string) {
  // Off-screen sections use estimated heights until rendered, so the first jump
  // can land short. Re-check after scrolling stops and nudge, at most twice.
  for (let i = 0; i < 2; i++) {
    await whenSettled();
    const el = document.getElementById(id);
    if (!el) return;
    const diff = el.getBoundingClientRect().top - OFFSET;
    if (Math.abs(diff) < 4) return;
    window.scrollBy({ top: diff, behavior: "instant" as ScrollBehavior });
  }
}

/** Keeps in-page links (nav, "See the work", hash URLs) landing exactly on their section. */
export function AnchorAlign() {
  const pathname = usePathname();

  // Arriving on a page with a hash (a fresh load, or a client navigation like
  // "/#contact" from a case study): align once the page has painted.
  useEffect(() => {
    if (window.location.hash) void align(decodeURIComponent(window.location.hash.slice(1)));
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href*='#']");
      if (!(link instanceof HTMLAnchorElement)) return;
      const url = new URL(link.href);
      if (url.pathname !== window.location.pathname || !url.hash) return;
      void align(decodeURIComponent(url.hash.slice(1)));
    };
    document.addEventListener("click", onClick);

    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
