"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { navigation } from "@/data/site";
import { Wordmark } from "@/components/brand/Logo";
import { MobileMenu } from "./MobileMenu";

/** Pages whose first element is a full-bleed photograph the header sits over. */
function hasImageHero(pathname: string) {
  return pathname === "/" || /^\/projects\/[^/]+$/.test(pathname);
}

export function SiteHeader() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuButton.current?.focus();
  }, []);

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    // Hide while reading downwards, reveal as soon as the visitor scrolls up.
    setHidden(y > 480 && y > previous + 2);
    if (y < previous - 2) setHidden(false);
  });

  const overImage = hasImageHero(pathname) && !scrolled && !menuOpen;
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
          overImage
            ? "text-paper on-dark"
            : "bg-paper text-ink shadow-[0_1px_0_0_var(--color-rule)]"
        }`}
        animate={{ y: hidden && !menuOpen ? "-100%" : "0%" }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Soft scrim so white type stays legible over bright photographs */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/35 to-transparent transition-opacity duration-500 ${
            overImage ? "opacity-100" : "opacity-0"
          }`}
        />
        <div className="frame relative flex h-16 items-center justify-between lg:h-[4.75rem]">
          <Link
            href="/"
            aria-label="FORMA Studio, home"
            className="-m-2 p-2"
            onNavigate={() => setMenuOpen(false)}
          >
            <Wordmark />
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-9 lg:gap-12">
              {navigation.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="group relative inline-block py-2 text-[0.9375rem] font-[460] tracking-[0.005em]"
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 bottom-1 h-px origin-left bg-current transition-transform duration-500 ease-[var(--ease-arch)] ${
                          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            ref={menuButton}
            type="button"
            className="-mr-3 flex h-11 items-center gap-3 px-3 text-[0.9375rem] font-[460] md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            Menu
            <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
              <span className="h-px w-full bg-current" />
              <span className="h-px w-3/5 self-end bg-current" />
            </span>
          </button>
        </div>
      </motion.header>

      <MobileMenu open={menuOpen} onClose={closeMenu} onNavigate={() => setMenuOpen(false)} pathname={pathname} />
    </>
  );
}
