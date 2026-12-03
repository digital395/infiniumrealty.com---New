"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight, Menu, Search, X } from "lucide-react";
import { headerContent as h, type NavLink } from "@/data/site";
import { useEnquiryModal } from "@/components/common/EnquiryModal";
import { cn } from "@/lib/utils";

export default function Header() {
  const pathname = usePathname();
  const { open: openEnquiry } = useEnquiryModal();
  const navRef = useRef<HTMLUListElement>(null);

  const [menuOpen, setMenuOpen] = useState(false); // mobile menu
  const [mobileSub, setMobileSub] = useState<string | null>(null); // mobile accordion
  const [openMenu, setOpenMenu] = useState<string | null>(null); // desktop dropdown
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the desktop dropdown on Escape or on a click outside it
  useEffect(() => {
    if (!openMenu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenMenu(null);
    const onDown = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [openMenu]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // A parent is active when it, or any of its children, matches the current page
  const isParentActive = (l: NavLink) =>
    isActive(l.href) || !!l.children?.some((c) => isActive(c.href));

  const closeAll = () => {
    setMenuOpen(false);
    setMobileSub(null);
    setOpenMenu(null);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || menuOpen ? "bg-white/90 shadow-sm backdrop-blur-md" : "bg-transparent"
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 transition-all duration-300",
          scrolled ? "h-16 md:h-20" : "h-20 md:h-24"
        )}
      >
        {/* Logo */}
        <Link
          href="/"
          aria-label={h.logo.alt}
          className="relative block h-9 w-32 shrink-0 md:h-11 md:w-40"
          onClick={closeAll}
        >
          {h.logo.src ? (
            <Image
              src={h.logo.src}
              alt={h.logo.alt}
              fill
              sizes="160px"
              priority
              className="object-contain object-left"
            />
          ) : (
            <span className="font-serif text-2xl tracking-wide text-[#1b2150]">INFINIUM</span>
          )}
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul ref={navRef} className="flex items-center gap-8 xl:gap-10">
            {h.links.map((l) => {
              const active = isParentActive(l);
              const linkCls = cn(
                "border-b border-transparent pb-1 text-xs uppercase tracking-[0.15em] text-[#1b2150] transition hover:border-[#1b2150]",
                active && "border-[#1b2150]"
              );

              if (!l.children?.length) {
                return (
                  <li key={l.label}>
                    <Link href={l.href} aria-current={active ? "page" : undefined} className={linkCls}>
                      {l.label}
                    </Link>
                  </li>
                );
              }

              const isOpen = openMenu === l.label;
              return (
                <li
                  key={l.label}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(l.label)}
                  onMouseLeave={() => setOpenMenu(null)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpenMenu(null);
                  }}
                >
                  <div className="flex items-center gap-0.5">
                    <Link
                      href={l.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpenMenu(null)}
                      className={linkCls}
                    >
                      {l.label}
                    </Link>
                    <button
                      type="button"
                      aria-label={`${l.label} submenu`}
                      aria-haspopup="true"
                      aria-expanded={isOpen}
                      onClick={() => setOpenMenu(isOpen ? null : l.label)}
                      className="flex h-6 w-6 items-center justify-center text-[#1b2150]"
                    >
                      <ChevronDown
                        className={cn("h-3.5 w-3.5 transition-transform duration-200", isOpen && "rotate-180")}
                      />
                    </button>
                  </div>

                  {/* The padding bridges the gap so the menu doesn't close while the mouse moves down */}
                  <div
                    className={cn(
                      "absolute left-1/2 top-full z-10 -translate-x-1/2 pt-4 transition-opacity duration-200",
                      isOpen ? "visible opacity-100" : "invisible opacity-0"
                    )}
                  >
                    <ul className="min-w-[200px] border-t-2 border-[#b9825a] bg-white py-2 shadow-lg">
                      {l.children.map((c) => (
                        <li key={c.label}>
                          <Link
                            href={c.href}
                            onClick={() => setOpenMenu(null)}
                            aria-current={isActive(c.href) ? "page" : undefined}
                            className={cn(
                              "block px-5 py-3 text-xs uppercase tracking-[0.15em] text-[#1b2150] transition hover:bg-[#f4ebe4]",
                              isActive(c.href) && "font-semibold"
                            )}
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3 md:gap-4">
          {h.searchHref && (
            <Link
              href={h.searchHref}
              aria-label="Search"
              className="hidden h-10 w-10 items-center justify-center text-[#1b2150] transition hover:opacity-70 lg:flex"
            >
              <Search className="h-4 w-4" />
            </Link>
          )}

          <button
            type="button"
            onClick={() => {
              closeAll();
              openEnquiry();
            }}
            className="group flex items-center gap-3 rounded-full bg-[#b9825a] py-1.5 pl-5 pr-1.5 text-sm text-white transition hover:bg-[#a37049] md:gap-5 md:pl-7"
          >
            <span>{h.cta.label}</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#b9825a] transition-transform group-hover:translate-x-0.5">
              <ChevronRight className="h-4 w-4" aria-hidden />
            </span>
          </button>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center text-[#1b2150] lg:hidden"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-[#1b2150]/10 bg-white px-5 py-3 lg:hidden"
        >
          <ul>
            {h.links.map((l) => {
              const active = isParentActive(l);
              const hasChildren = !!l.children?.length;
              const expanded = mobileSub === l.label;

              return (
                <li key={l.label} className="border-b border-[#1b2150]/10 last:border-0">
                  <div className="flex items-center justify-between">
                    <Link
                      href={l.href}
                      onClick={closeAll}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "block flex-1 py-3 text-sm uppercase tracking-[0.15em] text-[#1b2150]/80 transition hover:text-[#1b2150]",
                        active && "font-semibold text-[#1b2150]"
                      )}
                    >
                      {l.label}
                    </Link>

                    {hasChildren && (
                      <button
                        type="button"
                        aria-label={`${l.label} submenu`}
                        aria-expanded={expanded}
                        onClick={() => setMobileSub(expanded ? null : l.label)}
                        className="flex h-10 w-10 items-center justify-center text-[#1b2150]"
                      >
                        <ChevronDown
                          className={cn("h-4 w-4 transition-transform duration-200", expanded && "rotate-180")}
                        />
                      </button>
                    )}
                  </div>

                  {hasChildren && expanded && (
                    <ul className="pb-2 pl-4">
                      {l.children!.map((c) => (
                        <li key={c.label}>
                          <Link
                            href={c.href}
                            onClick={closeAll}
                            aria-current={isActive(c.href) ? "page" : undefined}
                            className={cn(
                              "block py-2.5 text-xs uppercase tracking-[0.15em] text-[#1b2150]/70 transition hover:text-[#1b2150]",
                              isActive(c.href) && "font-semibold text-[#1b2150]"
                            )}
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}