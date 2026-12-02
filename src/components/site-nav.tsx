"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/data/site";
import { Download } from "./icons";

/** Links point at home-page sections, so they also work from case-study pages. */
const LINKS = [
  { label: "Startup", id: "startup" },
  { label: "Work", id: "work" },
  { label: "Projects", id: "projects" },
  { label: "Mobile", id: "mobile" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Highlight the section currently under the middle of the viewport.
    // The hero (#top) is observed too, so nothing is highlighted at the top of the page.
    const sections = ["top", ...LINKS.map((l) => l.id)].map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 px-[var(--gutter)] pt-3">
      <nav
        aria-label="Primary"
        className={`mx-auto flex h-[58px] max-w-[1080px] items-center justify-between gap-4 rounded-full border bg-white/[0.97] pl-2 pr-2 transition-[box-shadow,border-color] duration-300 ${
          scrolled
            ? "border-line shadow-[0_12px_32px_-16px_rgb(13_14_16/0.28)]"
            : "border-line/70 shadow-none"
        }`}
      >
        <Link
          href="/#top"
          className="group flex items-center gap-2.5 rounded-full py-1 pl-1 pr-3"
          aria-label="David Aiyewumi, back to top"
        >
          <span className="sign rounded-full !px-[0.6em] !py-[0.5em] text-[13px] transition-transform duration-300 group-hover:-rotate-6">
            DA
          </span>
          <span className="hidden text-[15px] font-semibold tracking-tight sm:inline">
            {SITE_CONFIG.name}
          </span>
        </Link>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <li key={link.id}>
                <Link
                  href={`/#${link.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`rounded-full px-3.5 py-2 text-[14.5px] transition-colors ${
                    isActive
                      ? "bg-ink text-white"
                      : "text-ink-soft hover:bg-apron hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5">
          <Link href="/#contact" className="btn btn--ghost !h-[42px] !px-4 text-[14px] lg:hidden">
            Contact
          </Link>
          <a href={SITE_CONFIG.cvPath} download className="btn btn--accent !h-[42px] !px-4 text-[14px]">
            <Download />
            <span>CV</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
