'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;

const headingVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease },
  },
};

const logoVariants = {
  hidden: { opacity: 0, y: 25, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease },
  },
};

export default function GroupOfCompanies() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative w-full overflow-hidden px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-18">
      {/* Subtle Background Decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-40 w-105 -translate-x-1/2 rounded-full bg-[#bd8b55]/4.5 blur-3xl"
      />

      <div className="relative mx-auto flex w-full max-w-250 flex-col items-center">
        {/* Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={headingVariants}
          className="flex flex-col items-center"
        >
          <span className="mb-3 text-[10px] font-semibold tracking-[0.28em] text-[#bd8b55] uppercase sm:text-[11px]">
            Our Brands
          </span>

          <h2 className="font-primary text-center text-[25px] leading-[1.2] font-normal tracking-[-0.4px] text-[#302d32] sm:text-[29px] md:text-[31px] lg:text-[32px]">
            Group of Companies
          </h2>

          <motion.span
            initial={shouldReduceMotion ? false : { width: 0 }}
            whileInView={{ width: 42 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease }}
            className="mt-4 h-[1.5px] bg-[#bd8b55]"
          />
        </motion.div>

        {/* Company Logos */}
        <div className="mt-6 flex w-full max-w-162.5 items-center justify-center sm:mt-8 lg:mt-7">
          {/* OneLife */}
          <motion.div
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={logoVariants}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
            transition={{ duration: 0.35, ease }}
            className="flex h-18.75 w-1/2 items-center justify-center px-2 sm:h-23.75 sm:px-5 md:h-26.25"
          >
            <Image
              src="/logo/onelife.png"
              alt="OneLife by Infinium"
              width={180}
              height={100}
              sizes="(max-width: 640px) 40vw, 180px"
              className="h-auto max-h-16.25 w-full max-w-33.75 object-contain transition-all duration-500 sm:max-h-20 sm:max-w-41.25 md:max-w-45"
            />
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scaleY: 0 }}
            whileInView={{ opacity: 1, scaleY: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.25, ease }}
            className="h-13.75 w-px shrink-0 origin-center bg-[#62584f]/40 sm:h-17.5 md:h-19.5"
          />

          {/* Commercial */}
          <motion.div
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={logoVariants}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
            transition={{ duration: 0.35, ease }}
            className="flex h-18.75 w-1/2 items-center justify-center px-2 sm:h-23.75 sm:px-5 md:h-26.25"
          >
            <Image
              src="/logo/commercial.png"
              alt="Infinium Commercial"
              width={180}
              height={100}
              sizes="(max-width: 640px) 40vw, 180px"
              className="h-auto max-h-16.25 w-full max-w-33.75 object-contain transition-all duration-500 sm:max-h-20 sm:max-w-41.25 md:max-w-45"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
