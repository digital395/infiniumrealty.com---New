import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { NavItem } from '@/data/navbar';
import { navbarData } from '@/data/navbar';
import ArrowIcon from './ArrowIcon';
import EnquiryButton from './EnquiryButton';
import FeaturedCard from './FeaturedCard';
import MenuIcon from './MenuIcon';
import MobileNavigationItem from './MobileNavigationItem';
import SearchBox from './SearchBox';
import SmartLink from './SmartLink';
import { drawerVariants, itemVariants, menuVariants } from './animation';

type Props = {
  open: boolean;
  openItem: string | null;
  onToggleItem: (label: string) => void;
  onClose: () => void;
  onEnquiry: () => void;
  onSearch: (query: string) => void;
  shouldReduceMotion: boolean | null;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
};

export default function MenuOverlay({
  open,
  openItem,
  onToggleItem,
  onClose,
  onEnquiry,
  onSearch,
  shouldReduceMotion,
  onMouseEnter,
  onMouseLeave,
}: Props) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    onSearch(query);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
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

          <motion.div
            key="desktop-menu"
            variants={menuVariants}
            initial={shouldReduceMotion ? false : 'hidden'}
            animate="visible"
            exit="exit"
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            className="fixed top-[70px] right-[2%] z-[120] hidden max-h-[calc(100dvh-100px)] w-[980px] max-w-[calc(100vw-40px)] overflow-y-auto overscroll-contain bg-[#142f59] shadow-2xl shadow-black/30 lg:block xl:w-[1040px]"
          >
            <div className="from-brand-gold to-brand-gold h-1 w-full bg-gradient-to-r via-[#e8bd88]" />

            <div className="px-8 py-7 xl:px-10 xl:py-8">
              <motion.div variants={itemVariants} className="w-full">
                <SearchBox onSearch={handleSearch} autoFocus />
              </motion.div>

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

              {!searchQuery.trim() && (
                <div className="mt-8 grid grid-cols-[0.85fr_1.15fr] gap-10">
                  <div className="flex flex-col">
                    <motion.div variants={itemVariants} className="mb-4 flex items-center gap-3">
                      <span className="bg-brand-gold h-[2px] w-5" />
                      <h2 className="text-brand-gold text-[14px] font-semibold tracking-[0.12em] uppercase">
                        Quick Links
                      </h2>
                    </motion.div>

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

                    <motion.div variants={itemVariants} className="mt-7">
                      <EnquiryButton onEnquiry={onEnquiry} className="h-11 px-6 text-[15px]" />
                    </motion.div>
                  </div>

                  <div>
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

          <motion.aside
            key="mobile-menu"
            aria-label="Menu"
            variants={drawerVariants}
            initial={shouldReduceMotion ? false : 'hidden'}
            animate="visible"
            exit="exit"
            className="fixed inset-y-0 right-0 z-[120] flex h-dvh w-[90%] max-w-[380px] flex-col bg-[#142f59] shadow-[-20px_0_60px_rgba(11,28,58,0.45)] lg:hidden"
          >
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

            <div className="flex-1 overflow-y-auto overscroll-contain px-5 pt-4 pb-8">
              <motion.div variants={itemVariants} className="mb-3">
                <SearchBox onSearch={onSearch} />
              </motion.div>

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
