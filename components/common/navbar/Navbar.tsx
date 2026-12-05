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

  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openItem, setOpenItem] = useState<string | null>(null);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  const duration = shouldReduceMotion ? 0 : undefined;
  const menuAreaRef = useRef<HTMLDivElement>(null);
  const closeMenus = useCallback(() => {
    setMenuOpen(false);
    setOpenItem(null);
  }, []);

  const openEnquiry = () => {
    closeMenus();
    setIsEnquiryOpen(true);
  };
  useEffect(() => {
    if (!menuOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;

      if (!menuAreaRef.current?.contains(target)) {
        closeMenus();
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [menuOpen, closeMenus]);
  const closeEnquiry = () => setIsEnquiryOpen(false);

  const handleSearch = (query: string) => {
    closeMenus();
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  const toggleItem = (label: string) => {
    setOpenItem((current) => (current === label ? null : label));
  };

  const hoverItem = (label: string | null) => {
    if (menuOpen) return;
    setOpenItem(label);
  };

  const toggleMenu = () => {
    setMenuOpen((current) => !current);
    setOpenItem(null);
  };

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
        <div className="mx-auto flex h-[76px] w-full max-w-[1640px] items-center px-4 sm:px-7 lg:h-[70px] lg:px-[3.2%]">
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

          {/* Navigation + Menu grouped together */}
          <div className="ml-auto flex items-center">
            {/* Desktop Navigation */}
            <nav aria-label="Main navigation" className="hidden items-center lg:flex">
              <div className="flex items-center">
                {navbarData.navigation.map((item, index) => (
                  <div key={item.label} className={index > 0 ? 'ml-5 xl:ml-7 2xl:ml-9' : ''}>
                    <DesktopNavigationItem
                      item={item}
                      openItem={openItem}
                      onToggle={toggleItem}
                      onOpen={hoverItem}
                      onClose={closeMenus}
                      duration={duration}
                    />
                  </div>
                ))}
              </div>
            </nav>

            {/* Menu */}
            <div ref={menuAreaRef} className="ml-6 flex shrink-0 items-center">
              <button
                type="button"
                aria-label={
                  menuOpen ? navbarData.accessibility.closeMenu : navbarData.accessibility.openMenu
                }
                aria-expanded={menuOpen}
                onClick={toggleMenu}
                onMouseEnter={() => {
                  if (!menuOpen) {
                    setMenuOpen(true);
                    setOpenItem(null);
                  }
                }}
                className={`${menuButtonClass} hidden h-[40px] gap-3 bg-white/10 px-4 text-[12px] tracking-wide lg:flex`}
              >
                <span>MENU</span>
                <MenuIcon open={menuOpen} />
              </button>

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
        </div>
      </header>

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

      <EnquiryModal open={isEnquiryOpen} onClose={closeEnquiry} />
    </>
  );
}
