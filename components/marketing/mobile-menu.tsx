"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { NAV_LINKS } from "./nav-links";

/**
 * Menu for phones and portrait tablets (below `lg`, where the inline nav
 * is hidden). The panel is absolute, not fixed: the header's backdrop
 * blur would make it the containing block for a fixed child anyway.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    // Turning a tablet sideways brings the inline nav back.
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => {
      if (wide.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-11 items-center gap-2 border border-white/25 bg-white/5 px-4 text-[11px] font-extrabold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white/10"
      >
        {open ? (
          <X aria-hidden className="h-4 w-4" />
        ) : (
          <Menu aria-hidden className="h-4 w-4" />
        )}
        {open ? "Close" : "Menu"}
      </button>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto overscroll-contain border-t border-white/10 bg-brand-navyDeep"
      >
        <nav
          aria-label="Main"
          className="mx-auto flex w-full max-w-[1320px] flex-col px-5 pb-10 pt-3 md:px-10"
        >
          {NAV_LINKS.map((link) => {
            const current = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                aria-current={current ? "page" : undefined}
                className={`flex items-center justify-between border-b border-white/10 py-4 font-display text-[34px] uppercase leading-none tracking-tight transition-colors hover:text-primary md:py-6 md:text-[48px] ${
                  current ? "text-primary" : "text-white"
                }`}
              >
                {link.label}
                <ArrowRight aria-hidden className="h-5 w-5 text-white/40" />
              </Link>
            );
          })}
          <Link
            href="/preview#pillars"
            onClick={close}
            className="mt-8 flex h-14 items-center justify-center bg-primary text-[13px] font-extrabold uppercase tracking-[0.16em] text-white hover:bg-primary/90"
          >
            Train With Us
          </Link>
        </nav>
      </div>
    </div>
  );
}
