"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { portfolioContent } from "@/data/content";

const NAV_ITEMS = [
  { label: "Projects", href: "#projects" },
  { label: "Design", href: "#design" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

const DRAWER_ITEMS = [
  { label: "Projects", href: "#projects" },
  { label: "Design", href: "#design" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[72px] w-full max-w-[var(--container-max)] items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center gap-2.5 font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.08em] text-[var(--text-primary)] uppercase transition-colors duration-200 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
          />
          <span>{portfolioContent.identity.handle}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1.5 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center px-3 text-sm text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              {item.label}
            </a>
          ))}

          {portfolioContent.links.resume && (
            <a
              href={portfolioContent.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-control)] border border-[var(--border-control)] px-3.5 font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.06em] text-[var(--text-primary)] uppercase transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span>Resume</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </nav>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-[var(--radius-control)] border border-[var(--border-control)] text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] md:hidden"
        >
          {open ? (
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            >
              <path d="M18 6L6 18" />
              <path d="M6 6l12 12" />
            </svg>
          ) : (
            <span className="flex flex-col gap-[5px]" aria-hidden="true">
              <span className="block h-[1.5px] w-[18px] bg-current" />
              <span className="block h-[1.5px] w-[18px] bg-current" />
            </span>
          )}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 pt-3 pb-6">
              {DRAWER_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-between border-b border-[var(--border-subtle)] px-1 text-[15px] font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className="font-[family-name:var(--font-mono)] text-xs text-[var(--text-muted)]"
                  >
                    ↓
                  </span>
                </a>
              ))}

              {portfolioContent.links.resume && (
                <a
                  href={portfolioContent.links.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="mt-3 inline-flex min-h-[44px] items-center justify-between rounded-[var(--radius-control)] border border-[var(--border-control)] px-3.5 font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.06em] text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <span>Resume</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
