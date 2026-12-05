'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

import EnquiryModal from '../components/common/popup';
import { navbarData, type NavItem } from '@/data/navbar';

const ease = [0.22, 1, 0.36, 1] as const;
const navText = 'text-[#173c70]';

const navLinkClass = `
  group relative flex items-center whitespace-nowrap py-3
  text-[15px] font-semibold xl:text-[16px]
  ${navText}
  transition-colors duration-300
  hover:text-[#c18a45]
`;

/* Panel (menu overlay) – children use itemVariants and stagger in */
const menuVariants = {
  hidden: { opacity: 0, y: -14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease, staggerChildren: 0.05 },
  },
  exit: { opacity: 0, y: -10, transition: { duration: 0.22, ease } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.28, ease } },
};

const drawerVariants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: { duration: 0.4, ease, staggerChildren: 0.04, delayChildren: 0.12 },
  },
  exit: { x: '100%', transition: { duration: 0.3, ease } },
};

const dropdownVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.28, ease } },
  exit: { opacity: 0, y: 6, transition: { duration: 0.18, ease } },
};

/* -------------------------------------------------------------------------- */
/* Icons                                                                      */
/* -------------------------------------------------------------------------- */

function ArrowIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 12H19M13 6L19 12L13 18"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronIcon({ open, className = '' }: { open: boolean; className?: string }) {
  return (
    <motion.svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      animate={{ rotate: open ? 180 : 0 }}
      transition={{ duration: 0.25, ease }}
      aria-hidden="true"
    >
      <path
        d="M6 9L12 15L18 9"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <motion.path
        key={open ? 'close' : 'open'}
        d={open ? 'M6 6L18 18M18 6L6 18' : 'M4 7H20M4 12H20M4 17H20'}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.25 }}
      />
    </svg>
  );
}

function SearchIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M16 16L20 20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

function isExternalLink(href: string) {
  return /^https?:\/\//i.test(href);
}

function SmartLink({
  href,
  children,
  onClick,
  className,
}: {
  href?: string;
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  if (!href) {
    return (
      <span aria-disabled="true" className={`${className ?? ''} cursor-not-allowed opacity-50`}>
        {children}
      </span>
    );
  }

  if (isExternalLink(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/* Search box (used inside the menu – desktop panel + mobile drawer)          */
/* -------------------------------------------------------------------------- */

function SearchBox({
  onSearch,
  autoFocus = false,
  className = '',
}: {
  onSearch: (query: string) => void;
  autoFocus?: boolean;
  className?: string;
}) {
  const [query, setQuery] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = query.trim();
    if (!value) return;
    onSearch(value);
    setQuery('');
  };

  return (
    <form role="search" onSubmit={handleSubmit} className={`relative ${className}`}>
      <label htmlFor="menu-search" className="sr-only">
        Search
      </label>
      <span className="text-brand-gold pointer-events-none absolute top-1/2 left-4 -translate-y-1/2">
        <SearchIcon />
      </span>
      <input
        id="menu-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        autoFocus={autoFocus}
        autoComplete="off"
        enterKeyHint="search"
        placeholder="Search projects, pages…"
        className="focus:border-brand-gold h-12 w-full rounded-none border border-white/15 bg-white/5 pr-24 pl-12 text-[15px] text-white transition-colors outline-none placeholder:text-white/50 focus:bg-white/10 [&::-webkit-search-cancel-button]:hidden"
      />
      <button
        type="submit"
        className="bg-brand-gold absolute top-1/2 right-1.5 h-9 -translate-y-1/2 px-4 text-[13px] font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-[#173c70]"
      >
        Search
      </button>
    </form>
  );
}

/* -------------------------------------------------------------------------- */
/* Desktop normal link                                                        */
/* -------------------------------------------------------------------------- */

function DesktopLink({ item, onClick }: { item: NavItem; onClick: () => void }) {
  return (
    <SmartLink href={item.href} onClick={onClick} className={navLinkClass}>
      {item.label}
      <motion.span
        className="absolute bottom-1 left-0 h-0.5 w-full origin-left bg-[#c18a45]"
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.3, ease }}
      />
    </SmartLink>
  );
}

/* -------------------------------------------------------------------------- */
/* About dropdown                                                             */
/* -------------------------------------------------------------------------- */

function DesktopDropdown({
  item,
  open,
  onToggle,
  onOpen,
  onClose,
  duration,
}: {
  item: NavItem;
  open: boolean;
  onToggle: () => void;
  onOpen: () => void;
  onClose: () => void;
  duration?: number;
}) {
  return (
    <div className="relative" onMouseEnter={onOpen}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className={`${navLinkClass} gap-2`}
      >
        {item.label}
        <ChevronIcon open={open} />
        <motion.span
          className="absolute bottom-1 left-0 h-0.5 bg-[#c18a45]"
          animate={{ width: open ? '100%' : '0%' }}
          transition={{ duration: 0.25 }}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={duration === 0 ? { duration: 0 } : undefined}
            className="absolute top-full left-0 z-[120] w-[230px] overflow-hidden border border-white/10 bg-[#142f59]/98 p-2 shadow-xl backdrop-blur-xl"
          >
            {item.children?.map((child) => (
              <SmartLink
                key={child.label}
                href={child.href}
                onClick={onClose}
                className="flex min-h-11 items-center justify-between rounded-md px-3 text-[14px] text-white/90 transition-colors hover:bg-white/10 hover:text-[#e8bd88]"
              >
                {child.label}
                <ArrowIcon className="text-brand-gold" />
              </SmartLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Projects mega menu                                                         */
/* Wrapper is intentionally NOT `relative`, so the panel centres on the header */
/* and can never overflow the viewport.                                       */
/* -------------------------------------------------------------------------- */

function DesktopMegaMenu({
  item,
  open,
  onToggle,
  onOpen,
  onClose,
  duration,
}: {
  item: NavItem;
  open: boolean;
  onToggle: () => void;
  onOpen: () => void;
  onClose: () => void;
  duration?: number;
}) {
  return (
    <div className="flex items-center gap-1" onMouseEnter={onOpen}>
      <div className="relative">
        <SmartLink href={item.href} onClick={onClose} className={navLinkClass}>
          {item.label}
          <motion.span
            className="absolute bottom-1 left-0 h-0.5 bg-[#c18a45]"
            animate={{ width: open ? '100%' : '0%' }}
            transition={{ duration: 0.25 }}
          />
        </SmartLink>
      </div>

      <button
        type="button"
        aria-label={`Toggle ${item.label}`}
        aria-expanded={open}
        onClick={onToggle}
        className={`flex h-8 w-8 items-center justify-center rounded-full ${navText} transition-colors hover:bg-[#c18a45]/10 hover:text-[#c18a45]`}
      >
        <ChevronIcon open={open} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="desktop-projects"
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={duration === 0 ? { duration: 0 } : undefined}
            className="absolute top-full left-1/2 z-[110] hidden w-[min(850px,calc(100vw-48px))] -translate-x-1/2 border-t border-white/10 bg-[#142f59]/98 shadow-2xl shadow-black/20 backdrop-blur-2xl lg:block"
          >
            <div className="grid grid-cols-3 gap-6 px-7 py-6">
              {item.children?.map((category, index) => (
                <div
                  key={category.label}
                  className={index > 0 ? 'border-l border-white/10 pl-6' : ''}
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span className="bg-brand-gold h-0.5 w-5" />
                    <h3 className="text-brand-gold text-[16px] font-semibold">{category.label}</h3>
                  </div>

                  <ul className="space-y-3">
                    {category.children?.map((project) => (
                      <li key={project.label}>
                        <SmartLink
                          href={project.href}
                          onClick={onClose}
                          className="group flex items-center justify-between gap-2 text-[15px] leading-snug text-white/95 transition-colors hover:text-[#e8bd88]"
                        >
                          <span>{project.label}</span>
                          {project.href && (
                            <ArrowIcon className="text-brand-gold shrink-0 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                          )}
                        </SmartLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Desktop navigation item                                                    */
/* -------------------------------------------------------------------------- */

function DesktopNavigationItem({
  item,
  openItem,
  onToggle,
  onOpen,
  onClose,
  duration,
}: {
  item: NavItem;
  openItem: string | null;
  onToggle: (label: string) => void;
  onOpen: (label: string | null) => void;
  onClose: () => void;
  duration?: number;
}) {
  const open = openItem === item.label;

  if (!item.children?.length) {
    // Hovering a plain link closes any open dropdown
    return (
      <div onMouseEnter={() => onOpen(null)}>
        <DesktopLink item={item} onClick={onClose} />
      </div>
    );
  }

  const shared = {
    item,
    open,
    onToggle: () => onToggle(item.label),
    onOpen: () => onOpen(item.label),
    onClose,
    duration,
  };

  return item.variant === 'mega-menu' ? (
    <DesktopMegaMenu {...shared} />
  ) : (
    <DesktopDropdown {...shared} />
  );
}

/* -------------------------------------------------------------------------- */
/* Shared menu pieces                                                         */
/* -------------------------------------------------------------------------- */

function FeaturedCard({
  project,
  onClose,
  size,
}: {
  project: (typeof navbarData.featuredProjects)[number];
  onClose: () => void;
  size: 'lg' | 'sm';
}) {
  const large = size === 'lg';

  return (
    <SmartLink
      href={project.href}
      onClick={onClose}
      className="group relative block overflow-hidden bg-[#0e2347]"
    >
      <div className={`relative ${large ? 'aspect-[4/3.4]' : 'aspect-[4/3.2]'}`}>
        <Image
          src={project.image}
          alt={project.label}
          fill
          sizes="(max-width: 1024px) 70vw, 20vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1c3a]/90 via-[#0b1c3a]/15 to-transparent" />

        <div
          className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 ${large ? 'p-6' : 'p-3'}`}
        >
          <div className="min-w-0">
            <h3
              className={`truncate font-semibold text-white ${large ? 'text-[26px] xl:text-[30px]' : 'text-[16px]'}`}
            >
              {project.label}
            </h3>
            <p
              className={`mt-0.5 truncate text-white/75 ${large ? 'text-[15px]' : 'text-[12px] leading-snug'}`}
            >
              {project.location}
            </p>
          </div>

          <span
            className={`bg-brand-gold flex shrink-0 items-center justify-center rounded-full text-white transition-transform duration-300 group-hover:translate-x-1 ${
              large ? 'h-11 w-11' : 'h-8 w-8'
            }`}
          >
            <ArrowIcon />
          </span>
        </div>
      </div>
    </SmartLink>
  );
}

function EnquiryButton({
  onEnquiry,
  className = '',
}: {
  onEnquiry: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onEnquiry}
      aria-label={navbarData.enquiry.ariaLabel}
      className={`group bg-brand-gold inline-flex items-center justify-center gap-3 font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-[#173c70] ${className}`}
    >
      <span>Enquire with us</span>
      <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* Mobile accordion item (supports nested categories like Projects)           */
/* -------------------------------------------------------------------------- */

function MobileNavigationItem({
  item,
  openItem,
  onToggle,
  onClose,
  shouldReduceMotion,
}: {
  item: NavItem;
  openItem: string | null;
  onToggle: (label: string) => void;
  onClose: () => void;
  shouldReduceMotion: boolean | null;
}) {
  const open = openItem === item.label;

  if (!item.children?.length) {
    return (
      <motion.div variants={itemVariants}>
        <SmartLink
          href={item.href}
          onClick={onClose}
          className="flex min-h-[52px] items-center justify-between border-b border-white/10 text-[18px] font-semibold text-white transition-colors hover:text-[#e8bd88]"
        >
          {item.label}
          <ArrowIcon className="text-brand-gold" />
        </SmartLink>
      </motion.div>
    );
  }

  return (
    <motion.div variants={itemVariants} className="border-b border-white/10">
      <div className="flex min-h-[52px] items-center justify-between">
        <SmartLink
          href={item.href}
          onClick={onClose}
          className="flex flex-1 items-center self-stretch text-[18px] font-semibold text-white transition-colors hover:text-[#e8bd88]"
        >
          {item.label}
        </SmartLink>

        <button
          type="button"
          aria-label={`${open ? 'Close' : 'Open'} ${item.label}`}
          aria-expanded={open}
          onClick={() => onToggle(item.label)}
          className="text-brand-gold flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-white/10"
        >
          <ChevronIcon open={open} />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease }}
            className="overflow-hidden"
          >
            <div className="space-y-3 pb-4 pl-3">
              {item.children.map((child) =>
                child.children?.length ? (
                  <div key={child.label}>
                    <div className="mb-1 flex items-center gap-3">
                      <span className="bg-brand-gold h-0.5 w-4" />
                      <p className="text-brand-gold text-[14px] font-semibold">{child.label}</p>
                    </div>

                    {child.children.map((grandChild) => (
                      <SmartLink
                        key={grandChild.label}
                        href={grandChild.href}
                        onClick={onClose}
                        className="flex min-h-11 items-center justify-between pl-7 text-[15px] text-white/90 transition-colors hover:text-[#e8bd88]"
                      >
                        {grandChild.label}
                        {grandChild.href && <ArrowIcon className="text-brand-gold" />}
                      </SmartLink>
                    ))}
                  </div>
                ) : (
                  <SmartLink
                    key={child.label}
                    href={child.href}
                    onClick={onClose}
                    className="flex min-h-11 items-center justify-between text-[15px] text-white/90 transition-colors hover:text-[#e8bd88]"
                  >
                    {child.label}
                    <ArrowIcon className="text-brand-gold" />
                  </SmartLink>
                ),
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* MENU OVERLAY                                                               */
/* Desktop: search + links + featured cards                                   */
/* Mobile : search -> links -> featured (swipe row) -> enquiry                */
/* -------------------------------------------------------------------------- */

function MenuOverlay({
  open,
  openItem,
  onToggleItem,
  onClose,
  onEnquiry,
  onSearch,
  shouldReduceMotion,
}: {
  open: boolean;
  openItem: string | null;
  onToggleItem: (label: string) => void;
  onClose: () => void;
  onEnquiry: () => void;
  onSearch: (query: string) => void;
  shouldReduceMotion: boolean | null;
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    onSearch(query);
  };
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Dim backdrop – tap to close. Above the navbar on phone, below it on desktop */}
          <motion.div
            key="menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 z-[110] bg-[#0b1c3a]/60 backdrop-blur-[2px] lg:z-[80]"
          />

          {/* ====================== DESKTOP: MEGA MENU ====================== */}
          <motion.div
            key="desktop-menu"
            variants={menuVariants}
            initial={shouldReduceMotion ? false : 'hidden'}
            animate="visible"
            exit="exit"
            className="fixed top-[88px] right-[2%] z-[90] hidden max-h-[calc(100dvh-100px)] w-[980px] max-w-[calc(100vw-40px)] overflow-y-auto overscroll-contain bg-[#142f59] shadow-2xl shadow-black/30 lg:block xl:w-[1040px]"
          >
            {/* GOLD TOP LINE */}
            <div className="from-brand-gold to-brand-gold h-1 w-full bg-gradient-to-r via-[#e8bd88]" />

            <div className="px-8 py-7 xl:px-10 xl:py-8">
              {/* =========================================================
        SEARCH — FULL WIDTH
    ========================================================== */}
              <motion.div variants={itemVariants} className="w-full">
                <SearchBox onSearch={handleSearch} autoFocus />
              </motion.div>

              {/* =========================================================
        SEARCH RESULTS
    ========================================================== */}
              {searchQuery.trim() && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 w-full border border-white/10 bg-[#10294d] p-4"
                >
                  {(() => {
                    const query = searchQuery.toLowerCase().trim();

                    const navigationResults = [
                      ...(navbarData.navigation || []),
                      ...(navbarData.menuNavigation || []),
                    ].filter((item) => item.label.toLowerCase().includes(query));

                    const projectResults = (navbarData.featuredProjects || []).filter((project) =>
                      project.label.toLowerCase().includes(query),
                    );

                    const totalResults = navigationResults.length + projectResults.length;

                    if (totalResults === 0) {
                      return (
                        <div className="flex min-h-[90px] items-center justify-center">
                          <div className="text-center">
                            <p className="text-[14px] font-medium text-white/80">
                              No results found
                            </p>

                            <p className="mt-1 text-[11px] text-white/40">
                              Try searching for another page or project.
                            </p>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div className="grid grid-cols-2 gap-6">
                        {/* PAGE RESULTS */}
                        {navigationResults.length > 0 && (
                          <div>
                            <div className="mb-2 flex items-center gap-2">
                              <span className="bg-brand-gold h-[2px] w-4" />

                              <span className="text-brand-gold text-[11px] font-semibold tracking-[0.12em] uppercase">
                                Pages
                              </span>
                            </div>

                            <div className="flex flex-col">
                              {navigationResults.map((item) => (
                                <SmartLink
                                  key={item.label}
                                  href={item.href}
                                  onClick={onClose}
                                  className="group flex items-center justify-between border-b border-white/10 py-2.5 text-[14px] font-medium text-white transition-all hover:pl-2 hover:text-[#e8bd88]"
                                >
                                  <span>{item.label}</span>

                                  <ArrowIcon className="text-brand-gold opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                                </SmartLink>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* PROJECT RESULTS */}
                        {projectResults.length > 0 && (
                          <div>
                            <div className="mb-2 flex items-center gap-2">
                              <span className="bg-brand-gold h-[2px] w-4" />

                              <span className="text-brand-gold text-[11px] font-semibold tracking-[0.12em] uppercase">
                                Projects
                              </span>
                            </div>

                            <div className="flex flex-col">
                              {projectResults.map((project) => (
                                <div key={project.label} className="border-b border-white/10">
                                  <FeaturedCard project={project} onClose={onClose} size="sm" />
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </motion.div>
              )}

              {/* =========================================================
        NORMAL MENU CONTENT
        Hide while searching
    ========================================================== */}
              {!searchQuery.trim() && (
                <div className="mt-8 grid grid-cols-[0.85fr_1.15fr] gap-10">
                  {/* =======================================================
            LEFT — QUICK LINKS
        ======================================================== */}
                  <div className="flex flex-col">
                    {/* HEADING */}
                    <motion.div variants={itemVariants} className="mb-4 flex items-center gap-3">
                      <span className="bg-brand-gold h-[2px] w-5" />

                      <h2 className="text-brand-gold text-[14px] font-semibold tracking-[0.12em] uppercase">
                        Quick Links
                      </h2>
                    </motion.div>

                    {/* LINKS */}
                    <nav aria-label="More pages" className="flex flex-col">
                      {navbarData.menuNavigation.map((item) => (
                        <motion.div key={item.label} variants={itemVariants}>
                          <SmartLink
                            href={item.href}
                            onClick={onClose}
                            className="group flex items-center justify-between border-b border-white/10 py-3 text-[18px] leading-tight font-semibold text-white transition-all duration-300 hover:pl-2 hover:text-[#e8bd88]"
                          >
                            <span>{item.label}</span>

                            <ArrowIcon className="text-brand-gold opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
                          </SmartLink>
                        </motion.div>
                      ))}
                    </nav>

                    {/* ENQUIRY */}
                    <motion.div variants={itemVariants} className="mt-7">
                      <EnquiryButton onEnquiry={onEnquiry} className="h-11 px-6 text-[15px]" />
                    </motion.div>
                  </div>

                  {/* =======================================================
            RIGHT — FEATURED PROJECTS
        ======================================================== */}
                  <div>
                    {/* HEADING */}
                    <motion.div
                      variants={itemVariants}
                      className="mb-5 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <span className="bg-brand-gold h-[2px] w-5" />

                        <h2 className="text-brand-gold text-[16px] font-semibold">
                          Featured Projects
                        </h2>
                      </div>

                      <SmartLink
                        href="/projects"
                        onClick={onClose}
                        className="text-[14px] font-semibold text-white transition-colors hover:text-[#e8bd88]"
                      >
                        View all
                      </SmartLink>
                    </motion.div>

                    {/* PROJECT CARDS */}
                    <div className="grid grid-cols-2 gap-4">
                      {navbarData.featuredProjects.map((project) => (
                        <motion.div key={project.label} variants={itemVariants}>
                          <FeaturedCard project={project} onClose={onClose} size="sm" />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* ====================== PHONE: right slide-in drawer above navbar ====================== */}
          <motion.aside
            key="mobile-menu"
            aria-label="Menu"
            variants={drawerVariants}
            initial={shouldReduceMotion ? false : 'hidden'}
            animate="visible"
            exit="exit"
            className="fixed inset-y-0 right-0 z-[120] flex h-dvh w-[90%] max-w-[380px] flex-col bg-[#142f59] shadow-[-20px_0_60px_rgba(11,28,58,0.45)] lg:hidden"
          >
            {/* Top bar: logo + close */}
            <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-[#173c70]/10 bg-white px-5">
              <Link
                href={navbarData.logo.href}
                aria-label={navbarData.logo.alt}
                onClick={onClose}
                className="w-[120px]"
              >
                <Image
                  src={navbarData.logo.src}
                  alt={navbarData.logo.alt}
                  width={navbarData.logo.width}
                  height={navbarData.logo.height}
                  className="h-auto w-full object-contain"
                />
              </Link>

              <button
                type="button"
                aria-label={navbarData.accessibility.closeMenu}
                onClick={onClose}
                className="border-brand-navy text-brand-navy hover:border-brand-gold hover:bg-brand-gold flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 hover:text-white"
              >
                <MenuIcon open />
              </button>
            </div>

            <div className="from-brand-gold to-brand-gold h-1 w-full shrink-0 bg-gradient-to-r via-[#e8bd88]" />

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 pt-4 pb-8">
              {/* 0. Search */}
              <motion.div variants={itemVariants} className="mb-3">
                <SearchBox onSearch={onSearch} />
              </motion.div>

              {/* 1. All links */}
              <nav aria-label="Mobile navigation">
                {navbarData.navigation.map((item) => (
                  <MobileNavigationItem
                    key={item.label}
                    item={item}
                    openItem={openItem}
                    onToggle={onToggleItem}
                    onClose={onClose}
                    shouldReduceMotion={shouldReduceMotion}
                  />
                ))}

                {navbarData.menuNavigation.map((item) => (
                  <MobileNavigationItem
                    key={item.label}
                    item={item}
                    openItem={openItem}
                    onToggle={onToggleItem}
                    onClose={onClose}
                    shouldReduceMotion={shouldReduceMotion}
                  />
                ))}
              </nav>

              {/* 2. Featured – swipe row keeps the drawer short */}
              <motion.div variants={itemVariants} className="mt-7">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="bg-brand-gold h-0.5 w-5" />
                    <h2 className="text-brand-gold text-[16px] font-semibold">Featured projects</h2>
                  </div>

                  <SmartLink
                    href="/projects"
                    onClick={onClose}
                    className="text-[14px] font-semibold text-white"
                  >
                    View all
                  </SmartLink>
                </div>

                <div className="-mx-5 flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto px-5 pb-2 [&::-webkit-scrollbar]:hidden">
                  {navbarData.featuredProjects.map((project) => (
                    <div key={project.label} className="w-[72%] shrink-0 snap-start">
                      <FeaturedCard project={project} onClose={onClose} size="sm" />
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* 3. Enquiry */}
              <motion.div variants={itemVariants} className="mt-6">
                <EnquiryButton onEnquiry={onEnquiry} className="h-14 w-full text-[16px]" />
              </motion.div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

/* -------------------------------------------------------------------------- */
/* Navbar                                                                     */
/* -------------------------------------------------------------------------- */

export default function Navbar() {
  const shouldReduceMotion = useReducedMotion();
  const router = useRouter();
  const pathname = usePathname();

  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openItem, setOpenItem] = useState<string | null>(null);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  const duration = shouldReduceMotion ? 0 : undefined;

  const closeMenus = useCallback(() => {
    setMenuOpen(false);
    setOpenItem(null);
  }, []);

  const openEnquiry = () => {
    closeMenus();
    setIsEnquiryOpen(true);
  };

  const closeEnquiry = () => setIsEnquiryOpen(false);

  const handleSearch = (query: string) => {
    closeMenus();
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  const toggleItem = (label: string) => {
    setOpenItem((current) => (current === label ? null : label));
  };

  // Hover: always opens (never toggles shut), or closes when null
  const hoverItem = (label: string | null) => {
    if (menuOpen) return;
    setOpenItem(label);
  };

  const toggleMenu = () => {
    setMenuOpen((current) => !current);
    setOpenItem(null);
  };

  // Close everything whenever the route changes
  useEffect(() => {
    closeMenus();
  }, [pathname, closeMenus]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenus();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeMenus]);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const menuButtonClass = `
    items-center justify-center border border-brand-navy/30 text-brand-navy
    transition-all duration-300
    hover:border-brand-gold hover:bg-brand-gold hover:text-white
  `;

  return (
    <>
      <header
        onMouseLeave={() => {
          if (!menuOpen) setOpenItem(null);
        }}
        className={`font-secondary fixed inset-x-0 top-0 z-[100] border-b transition-all duration-500 ${
          menuOpen
            ? 'border-[#173c70]/10 bg-white shadow-none'
            : isScrolled
              ? 'border-white/50 bg-white/30 shadow-[0_8px_30px_rgba(23,60,112,0.10)] backdrop-blur-2xl'
              : 'border-transparent bg-transparent shadow-none'
        } `}
      >
        <div className="mx-auto flex h-[76px] w-full max-w-[1640px] items-center justify-between gap-4 px-4 sm:px-7 lg:h-[88px] lg:px-[3.2%]">
          {/* Logo */}
          <Link
            href={navbarData.logo.href}
            aria-label={navbarData.logo.alt}
            onClick={closeMenus}
            className="relative z-10 flex w-[130px] shrink-0 items-center sm:w-[150px] lg:w-[165px]"
          >
            <motion.div
              whileHover={shouldReduceMotion ? undefined : { scale: 1.035 }}
              transition={{ duration: 0.3, ease }}
            >
              <Image
                src={navbarData.logo.src}
                alt={navbarData.logo.alt}
                width={navbarData.logo.width}
                height={navbarData.logo.height}
                priority
                className="h-auto w-full object-contain"
              />
            </motion.div>
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Main navigation" className="hidden items-center lg:flex">
            <div className="flex items-center gap-5 xl:gap-7 2xl:gap-9">
              {navbarData.navigation.map((item) => (
                <DesktopNavigationItem
                  key={item.label}
                  item={item}
                  openItem={openItem}
                  onToggle={toggleItem}
                  onOpen={hoverItem}
                  onClose={closeMenus}
                  duration={duration}
                />
              ))}
            </div>
          </nav>

          {/* Right side */}
          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            {/* Desktop MENU button */}
            <button
              type="button"
              aria-label={
                menuOpen ? navbarData.accessibility.closeMenu : navbarData.accessibility.openMenu
              }
              aria-expanded={menuOpen}
              onClick={toggleMenu}
              className={`${menuButtonClass} hidden h-[40px] gap-3 bg-white/10 px-4 text-[12px] tracking-wide lg:flex`}
            >
              <span>MENU</span>
              <MenuIcon open={menuOpen} />
            </button>

            {/* Mobile MENU icon */}
            <button
              type="button"
              aria-label={
                menuOpen ? navbarData.accessibility.closeMenu : navbarData.accessibility.openMenu
              }
              aria-expanded={menuOpen}
              onClick={toggleMenu}
              className={`${menuButtonClass} flex h-11 w-11 rounded-full bg-transparent lg:hidden`}
            >
              <MenuIcon open={menuOpen} />
            </button>
          </div>
        </div>
      </header>

      {/* Sibling of <header> so the header's backdrop-blur can't break fixed positioning */}
      <MenuOverlay
        open={menuOpen}
        openItem={openItem}
        onToggleItem={toggleItem}
        onClose={closeMenus}
        onEnquiry={openEnquiry}
        onSearch={handleSearch}
        shouldReduceMotion={shouldReduceMotion}
      />

      <EnquiryModal open={isEnquiryOpen} onClose={closeEnquiry} />
    </>
  );
}
