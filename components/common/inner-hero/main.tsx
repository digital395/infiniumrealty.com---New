'use client';

import Link from 'next/link';
import { motion, type Variants } from 'framer-motion';
import VantaClouds from './VantaClouds';

type BreadcrumbItem = {
  label: string;
  href: string;
};

type PageHeroData = {
  title: string;
  breadcrumb: readonly BreadcrumbItem[];
};

type PageHeroProps = {
  data: PageHeroData;
};

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const titleVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
    filter: 'blur(8px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const breadcrumbVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 15,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function PageHero({ data }: PageHeroProps) {
  return (
    <VantaClouds>
      <main className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Page title */}
          <motion.h1
            variants={titleVariants}
            className="text-5xl font-bold tracking-tight text-brand-navy sm:text-7xl md:text-8xl"
          >
            {data.title}
          </motion.h1>

          {/* Breadcrumb */}
          {data.breadcrumb.length > 0 && (
            <motion.nav
              variants={breadcrumbVariants}
              aria-label="Breadcrumb"
              className="mt-4 sm:mt-6"
            >
              <ol className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-base font-medium text-brand-navy sm:text-lg md:text-xl">
                {data.breadcrumb.map((item, index) => (
                  <motion.li
                    key={`${item.href}-${item.label}`}
                    variants={breadcrumbVariants}
                    className="flex items-center gap-2"
                  >
                    {/* Separator */}
                    {index > 0 && (
                      <span
                        aria-hidden="true"
                        className="text-2xl font-black leading-none text-brand-navy sm:text-3xl"
                      >
                        ›
                      </span>
                    )}

                    <Link
                      href={item.href}
                      aria-current={
                        index === data.breadcrumb.length - 1
                          ? 'page'
                          : undefined
                      }
                      className="text-brand-navy transition-colors duration-300 hover:text-brand-gold hover:underline"
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ol>
            </motion.nav>
          )}
        </motion.div>
      </main>
    </VantaClouds>
  );
}