'use client';

import Image from 'next/image';
import { motion, type Variants } from 'framer-motion';

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const imageVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function AboutInfinium() {
  return (
    <section className="w-full overflow-hidden bg-background px-5 py-12 sm:px-8 sm:py-16 md:py-20 lg:px-10 lg:py-[75px]">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.2,
        }}
        className="
          mx-auto
          grid
          w-full
          max-w-7xl
          grid-cols-1
          items-center
          gap-10
          sm:gap-12
          md:gap-14
          lg:grid-cols-[1.05fr_0.95fr]
          lg:gap-16
          xl:gap-[90px]
        "
      >
        {/* LEFT */}
        <motion.div
          variants={imageVariants}
          className="relative mx-auto w-full max-w-[700px]"
        >
          <motion.div
            whileHover={{
              scale: 1.008,
              transition: {
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
              },
            }}
            className="relative overflow-hidden will-change-transform"
          >
            <Image
              src="/images/home/about/core.webp"
              alt="INFINIUM architectural vision"
              width={700}
              height={430}
              priority
              unoptimized
              sizes="
                (max-width: 639px) 100vw,
                (max-width: 767px) 90vw,
                (max-width: 1023px) 85vw,
                58vw
              "
              className="h-auto w-full object-contain"
            />
          </motion.div>

          <motion.div
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: 48, opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.45,
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute -bottom-2 left-0 h-px bg-brand-gold sm:-bottom-3"
          />
        </motion.div>

        {/* RIGHT */}
        <motion.div
          variants={containerVariants}
          className="
            mx-auto
            w-full
            max-w-[540px]
            lg:mx-0
            lg:max-w-[500px]
          "
        >
          {/* Eyebrow */}
          <motion.div
            variants={fadeUpVariants}
            className="flex items-center gap-3"
          >
            <span className="h-px w-7 bg-brand-gold" />

            <span
              className="
                font-secondary
                text-[11px]
                font-medium
                uppercase
                tracking-[0.2em]
                text-brand-navy
                sm:text-[12px]
              "
            >
              About Us
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h2
            variants={fadeUpVariants}
            className="
              mt-4
              font-primary
              text-[34px]
              font-normal
              leading-[1.1]
              tracking-[-0.8px]
              text-brand-navy
              sm:mt-5
              sm:text-[40px]
              md:text-[44px]
              lg:text-[43px]
              xl:text-[48px]
            "
          >
            The INFINIUM Story
          </motion.h2>

          {/* Divider */}
          <motion.div
            variants={fadeUpVariants}
            className="mt-6 flex items-center gap-3 sm:mt-7"
          >
            <span className="h-px w-11 bg-brand-gold" />
            <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
          </motion.div>

          {/* Description */}
          <motion.p
            variants={fadeUpVariants}
            className="
              mt-6
              max-w-[500px]
              font-secondary
              text-[14px]
              font-normal
              leading-[1.9]
              tracking-[0.005em]
              text-text-secondary
              sm:mt-7
              sm:text-[15px]
              sm:leading-[1.9]
              md:text-[16px]
              lg:text-[15px]
            "
          >
            At INFINIUM, we believe a space should do more than meet
            expectations. It should inspire possibilities, enrich everyday
            experiences and create a lasting sense of belonging. Guided by
            thoughtful design, purposeful innovation and an unwavering
            commitment to quality, we create spaces that bring greater meaning
            to the way people live.
          </motion.p>
        </motion.div>
      </motion.div>
    </section>
  );
}