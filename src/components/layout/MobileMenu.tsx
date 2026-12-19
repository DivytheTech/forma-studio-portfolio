"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { navigation, site } from "@/data/site";
import { Wordmark } from "@/components/brand/Logo";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  onNavigate: () => void;
  pathname: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

export function MobileMenu({ open, onClose, onNavigate, pathname }: MobileMenuProps) {
  const panel = useRef<HTMLDivElement>(null);

  // Lock page scroll, close on Escape and keep focus inside the dialog.
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    html.setAttribute("data-scroll-locked", "");
    const first = panel.current?.querySelector<HTMLElement>("a, button");
    first?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panel.current) return;
      const focusables = [...panel.current.querySelectorAll<HTMLElement>("a[href], button")];
      if (focusables.length === 0) return;
      const firstEl = focusables[0];
      const lastEl = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === firstEl) {
        event.preventDefault();
        lastEl.focus();
      } else if (!event.shiftKey && document.activeElement === lastEl) {
        event.preventDefault();
        firstEl.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      html.removeAttribute("data-scroll-locked");
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="on-dark fixed inset-0 z-50 flex flex-col bg-ink text-paper md:hidden"
          initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.6, ease }}
        >
          <div className="frame flex h-16 shrink-0 items-center justify-between">
            <Link href="/" aria-label="FORMA Studio, home" className="-m-2 p-2" onNavigate={onNavigate}>
              <Wordmark />
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="-mr-3 flex h-11 items-center gap-2 px-3 text-[0.9375rem] font-[460]"
            >
              Close
              <X aria-hidden="true" className="h-5 w-5" strokeWidth={1.25} />
            </button>
          </div>

          <nav aria-label="Main" className="frame flex flex-1 flex-col justify-center pb-8">
            <ul>
              {[{ href: "/", label: "Home" }, ...navigation].map((item, i) => {
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <motion.li
                    key={item.href}
                    className="border-b border-paper/15 first:border-t"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease, delay: 0.18 + i * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onNavigate={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className="flex items-baseline justify-between py-3.5 type-display-m"
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span className="type-meta font-normal tracking-normal text-paper/60 [font-stretch:100%]">
                          Current page
                        </span>
                      )}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          <motion.div
            className="frame flex shrink-0 flex-col gap-1 pb-8 type-small text-paper/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.45 }}
          >
            <p>Studios in {site.cities.join(" and ")}</p>
            <a href={`mailto:${site.email}`} className="self-start link-draw text-paper">
              {site.email}
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
