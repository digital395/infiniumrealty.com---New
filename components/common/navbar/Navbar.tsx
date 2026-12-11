'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import EnquiryModal from '../popup';
import { navbarData } from '@/data/navbar';
import MenuIcon from './MenuIcon';
import DesktopNavigationItem from './DesktopNavigationItem';
import MenuOverlay from './MenuOverlay';
import { ease } from './animation';

export default function Navbar() {
  const shouldReduceMotion = useReducedMotion();
  const router = useRouter();
  const pathname = usePathname();

  // const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openItem, setOpenItem] = useState<string | null>(null);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  const duration = shouldReduceMotion ? 0 : undefined;
  const menuAreaRef = useRef<HTMLDivElement>(null);

  /*
   * These are the only pages where the navbar can start
   * in its transparent/light-on-hero state.
   */
  // const isLight =
  //   pathname === '/' ||
  //   pathname === '/privacy-policy' ||
  //   pathname === '/terms-and-conditions';

  /*
   * On the allowed light pages:
   *   - Top of page   -> transparent navbar
   *   - After scroll  -> scrolled navbar
   *
   * On every other page:
   *   - Always behave as scrolled
   */
  // const navbarIsScrolled = isScrolled;

  const closeMenus = useCallback(() => {
    setMenuOpen(false);
    setOpenItem(null);
  }, []);

  const openEnquiry = () => {
    closeMenus();
    setIsEnquiryOpen(true);
  };

  const closeEnquiry = () => {
    setIsEnquiryOpen(false);
  };

  const handleSearch = (query: string) => {
    closeMenus();
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  const toggleItem = (label: string) => {
    setOpenItem((current) =>
      current === label ? null : label
    );
  };

  const hoverItem = (label: string | null) => {
    if (menuOpen) return;
    setOpenItem(label);
  };

  const toggleMenu = () => {
    setMenuOpen((current) => !current);
    setOpenItem(null);
  };

  /*
   * Close menus whenever the route changes.
   */
  useEffect(() => {
    closeMenus();
  }, [pathname, closeMenus]);

  /*
   * Track scroll position.
   *
   * Only the three light pages actually use this value
   * to change the navbar appearance.
   */
  // useEffect(() => {
  //   const handleScroll = () => {
  //     setIsScrolled(window.scrollY > 20);
  //   };

  //   handleScroll();

  //   window.addEventListener('scroll', handleScroll, {
  //     passive: true,
  //   });

  //   return () => {
  //     window.removeEventListener('scroll', handleScroll);
  //   };
  // }, []);

  /*
   * Escape key closes menus.
   */
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [closeMenus]);

  /*
   * Prevent background page scrolling while the menu is open.
   */
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  /*
   * Menu button colors.
   *
   * Light/transparent state:
   *   white border + white text
   *
   * Scrolled state:
   *   navy border + navy text
   */
  const menuButtonClass = `
    items-center justify-center
    border transition-all duration-300
    ${
      // !navbarIsScrolled && !menuOpen
        // ? 'border-white/30 text-white:'
         'border-brand-navy/30 text-brand-navy'
    }
    hover:border-brand-gold
    hover:bg-brand-gold
    hover:text-white
  `;

  return (
    <>
      {/* =========================================================
          NAVBAR
      ========================================================= */}
      <header
  onMouseLeave={() => {
    if (!menuOpen) {
      setOpenItem(null);
    }
  }}
  className="font-secondary fixed inset-x-0 top-0 z-[100] border-b border-brand-navy/10 bg-white shadow-[0_8px_30px_rgba(23,60,112,0.08)]"
>
      {/* <header
        onMouseLeave={() => {
          if (!menuOpen) {
            setOpenItem(null);
          }
        }}
        className={`font-secondary fixed inset-x-0 top-0 z-[100] border-b transition-all duration-500 ${
          menuOpen
            ? 'border-[#173c70]/10 bg-white shadow-none'
            : navbarIsScrolled
              ? 'border-white/50 bg-white/30 shadow-[0_8px_30px_rgba(23,60,112,0.10)] backdrop-blur-2xl'
              : 'border-transparent bg-transparent shadow-none'
        }`}
      > */}
        <div className="mx-auto flex h-[76px] w-full max-w-[1640px] items-center px-4 sm:px-7 lg:h-[70px] lg:px-[3.2%]">

          {/* =====================================================
              LOGO
          ===================================================== */}
          <Link
            href={navbarData.logo.href}
            aria-label={navbarData.logo.alt}
            onClick={closeMenus}
            className="relative z-10 flex w-[130px] shrink-0 items-center sm:w-[150px] lg:w-[165px]"
          >
            <motion.div
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { scale: 1.035 }
              }
              transition={{
                duration: 0.3,
                ease,
              }}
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

          {/* =====================================================
              NAVIGATION + MENU
          ===================================================== */}
          <div className="ml-auto flex items-center">

            {/* =================================================
                DESKTOP NAVIGATION
            ================================================= */}
            <nav
              aria-label="Main navigation"
              className="hidden items-center lg:flex"
            >
              <div className="flex items-center">
                {navbarData.navigation.map((item, index) => (
                  <div
                    key={item.label}
                    className={
                      index > 0
                        ? 'ml-5 xl:ml-7 2xl:ml-9'
                        : ''
                    }
                  >
                    <DesktopNavigationItem
                      item={item}
                      openItem={openItem}
                      onToggle={toggleItem}
                      onOpen={hoverItem}
                      onClose={closeMenus}
                      duration={duration}

                      /*
                       * true  = white/light navigation
                       * false = navy/scrolled navigation
                       */
                      // light={!navbarIsScrolled && !menuOpen}
                      light={false}
                    />
                  </div>
                ))}
              </div>
            </nav>

            {/* =================================================
                MENU BUTTONS
            ================================================= */}
            <div
              ref={menuAreaRef}
              className="ml-6 flex shrink-0 items-center"
            >

              {/* ===============================================
                  DESKTOP MENU
              =============================================== */}
              <button
                type="button"
                aria-label={
                  menuOpen
                    ? navbarData.accessibility.closeMenu
                    : navbarData.accessibility.openMenu
                }
                aria-expanded={menuOpen}
                onClick={toggleMenu}
                onMouseEnter={() => {
                  if (!menuOpen) {
                    setMenuOpen(true);
                    setOpenItem(null);
                  }
                }}
                className={`
                  ${menuButtonClass}
                  hidden h-[40px] gap-3
                  bg-white/10 px-4
                  text-[14px] tracking-wide
                  lg:flex
                `}
              >
                <span>MENU</span>

                <MenuIcon open={menuOpen} />
              </button>

              {/* ===============================================
                  MOBILE MENU
              =============================================== */}
              <button
                type="button"
                aria-label={
                  menuOpen
                    ? navbarData.accessibility.closeMenu
                    : navbarData.accessibility.openMenu
                }
                aria-expanded={menuOpen}
                onClick={toggleMenu}
                className={`
                  ${menuButtonClass}
                  flex h-11 w-11 rounded-full
                  bg-transparent
                  lg:hidden
                `}
              >
                <MenuIcon open={menuOpen} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* =========================================================
          MENU OVERLAY
      ========================================================= */}
      <MenuOverlay
        open={menuOpen}
        openItem={openItem}
        onToggleItem={toggleItem}
        onClose={closeMenus}
        onEnquiry={openEnquiry}
        onSearch={handleSearch}
        shouldReduceMotion={shouldReduceMotion}
        onMouseEnter={() => setMenuOpen(true)}
        onMouseLeave={() => setMenuOpen(false)}
      />

      {/* =========================================================
          ENQUIRY MODAL
      ========================================================= */}
      <EnquiryModal
        open={isEnquiryOpen}
        onClose={closeEnquiry}
      />
    </>
  );
}