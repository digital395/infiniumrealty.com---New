'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

const easeInOut = [0.42, 0, 0.58, 1] as const;

interface HeroProps {
  title: string;
  backgroundImage: string;
  mobileBackgroundImage?: string;
  homeLabel: string;
  homeHref: string;
  breadcrumb?: string;
  breadcrumbHref?: string;
}

export default function Hero({
  title,
  backgroundImage,
  mobileBackgroundImage,
  homeLabel,
  homeHref,
  breadcrumb,
  breadcrumbHref,
}: HeroProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-70 w-full items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat sm:min-h-80 md:min-h-90 lg:min-h-100">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat max-md:hidden"
        style={{
          backgroundImage: `url('${backgroundImage}')`,
        }}
      />

      {/* Mobile image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat md:hidden"
        style={{
          backgroundImage: `url('${mobileBackgroundImage ?? backgroundImage}')`,
        }}
      />
      {/* Background fade-in */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 1.2,
          ease: easeInOut,
        }}
        className="absolute inset-0"
      />

      {/* Hero content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-5 text-center">
        {/* Page title */}
        <motion.h1
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 28,
                  filter: 'blur(6px)',
                }
          }
          animate={{
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
          }}
          transition={{
            duration: 0.9,
            delay: 0.2,
            ease: easeInOut,
          }}
          className="text-brand-navy text-[44px] leading-[1.05] font-normal tracking-[-1.5px] sm:text-[52px] md:text-[60px] lg:text-[68px]"
        >
          {title}
        </motion.h1>

        {/* Breadcrumb navigation */}
        <motion.nav
          aria-label="Breadcrumb"
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 16,
                }
          }
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
            delay: 0.55,
            ease: easeInOut,
          }}
          className="mt-5 flex items-center gap-4 text-[13px] font-medium tracking-[0.16em] uppercase sm:mt-6 sm:text-[14px] md:text-[15px]"
        >
          {/* Home link */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    x: -10,
                  }
            }
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.6,
              delay: 0.4,
              ease: easeInOut,
            }}
            className="text-brand-navy"
          >
            <Link
              href={homeHref}
              className="text-brand-navy hover:text-brand-gold font-bold transition-all duration-300 hover:font-bold"
            >
              {homeLabel}
            </Link>
          </motion.div>

          {/* Breadcrumb separator */}
          {breadcrumb && (
            <motion.span
              initial={
                shouldReduceMotion
                  ? false
                  : {
                      opacity: 0,
                      scale: 0.6,
                      x: -8,
                    }
              }
              animate={{
                opacity: 1,
                scale: 1,
                x: 0,
              }}
              transition={{
                duration: 0.5,
                delay: 0.7,
                ease: easeInOut,
              }}
              className="text-brand-navy flex items-center justify-center px-1 text-[24px] leading-none font-extrabold drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)] sm:text-[27px] md:text-[30px]"
              aria-hidden="true"
            >
              &gt;
            </motion.span>
          )}

          {/* Current breadcrumb */}
          {breadcrumb && (
            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : {
                      opacity: 0,
                      x: 10,
                    }
              }
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.8,
                ease: easeInOut,
              }}
              className="text-brand-navy"
            >
              {breadcrumbHref ? (
                <Link
                  href={breadcrumbHref}
                  className="text-brand-navy hover:text-brand-gold font-medium transition-all duration-300 hover:font-bold"
                >
                  {breadcrumb}
                </Link>
              ) : (
                <span className="text-brand-navy font-medium">{breadcrumb}</span>
              )}
            </motion.div>
          )}
        </motion.nav>
      </div>
    </section>
  );
}
