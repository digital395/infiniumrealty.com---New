'use client';

import Image from 'next/image';
import { type ReactNode } from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;
const expoOut = [0.16, 1, 0.3, 1] as const;

type Company = {
  src: string;
  photo?: string;
  alt: string;
  href?: string;
};

const companies: Company[] = [
  {
    src: '/logo/onelife.png',
    photo: '/images/home/core/onelife.webp',
    alt: 'OneLife by Infinium',
    href: 'https://onelifehomes.com/',
  },
  {
    src: '/logo/commercial.png',
    alt: 'Infinium Commercial',
  },
];

/* ---------------- Glass text ---------------- */

const clip = {
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  color: 'transparent',
} as const;

function GlassText({
  children,
  duration = 6,
}: {
  children: ReactNode;
  duration?: number;
}) {
  return (
    <span className="relative isolate inline-block">
      <span
        className="relative inline-block"
        style={{
          ...clip,
          backgroundColor: '#0B1F3A',
          filter:
            'drop-shadow(0 1px 0 rgba(255,255,255,0.15)) drop-shadow(0 10px 20px rgba(11,31,58,0.22))',
        }}
      >
        {children}
      </span>

      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 inline-block"
        style={{
          ...clip,
          backgroundImage:
            'linear-gradient(105deg, transparent 0%, transparent 38%, rgba(187,135,83,0.15) 43%, rgba(187,135,83,0.9) 48%, rgba(255,226,170,1) 50%, rgba(187,135,83,0.8) 52%, rgba(187,135,83,0.15) 57%, transparent 62%, transparent 100%)',
          backgroundSize: '280% 100%',
          backgroundRepeat: 'no-repeat',
        }}
        initial={{ backgroundPosition: '120% 50%' }}
        animate={{ backgroundPosition: ['120% 50%', '-120% 50%'] }}
        transition={{ duration, repeat: Infinity, ease: 'linear' }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/* ---------------- Variants ---------------- */

const stagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.05,
    },
  },
};

const lineVariants: Variants = {
  hidden: {
    y: '110%',
    opacity: 0,
    filter: 'blur(12px)',
  },
  visible: {
    y: '0%',
    opacity: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 1.2,
      ease: expoOut,
    },
  },
};

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease,
    },
  },
};

/* ---------------- Buildings ---------------- */

const HOMES_SHAPE =
  '[clip-path:polygon(8%_100%,8%_38%,33%_38%,33%_12%,43%_12%,43%_3%,57%_3%,57%_12%,67%_12%,67%_48%,92%_48%,92%_100%)] group-hover:[clip-path:polygon(0%_100%,0%_0%,33%_0%,33%_0%,43%_0%,43%_0%,57%_0%,57%_0%,67%_0%,67%_0%,100%_0%,100%_100%)] group-focus-visible:[clip-path:polygon(0%_100%,0%_0%,33%_0%,33%_0%,43%_0%,43%_0%,57%_0%,57%_0%,67%_0%,67%_0%,100%_0%,100%_100%)]';

const SITE =
  'M60 180V80H170V180M60 113H170M60 146H170M97 80V180M133 80V180M215 180V20M227 180V20M215 40L227 60L215 80L227 100L215 120L227 140L215 160M120 30H260M221 8L120 30M221 8L260 30M140 30V60M132 60H148';

function SkylineBrand({
  company,
}: {
  company: Company;
}) {
  const live = Boolean(company.href);

  const inside = (
    <>
      {/* Building */}
      <div className="w-full">
        {live ? (
          /* OneLife image — normal, no animation */
          <div className="relative mx-auto aspect-[4/3] w-full">
            <Image
              src={company.photo!}
              alt=""
              fill
              sizes="(max-width: 640px) 50vw, 360px"
              className="object-cover"
            />
          </div>
        ) : (
          /* Coming-soon building */
          <div className="relative">
            <svg
              viewBox="0 0 300 180"
              preserveAspectRatio="xMidYMax meet"
              fill="none"
              aria-hidden
              className="mx-auto block aspect-[4/3] w-full"
            >
              <path
                d={SITE}
                stroke="#0B1F3A"
                strokeOpacity="0.35"
                strokeWidth="1.5"
                strokeDasharray="5 4"
              />
            </svg>

            {/* Single bottom line */}
            <span
              aria-hidden
              className="absolute bottom-0 left-[10%] right-[10%] h-px bg-[#0B1F3A]/35"
            />
          </div>
        )}
      </div>

      {/* Brand logo */}
      <span
        className={`relative mx-auto mt-6 block ${
          live
            ? 'h-[64px] w-[88%] max-w-[220px] sm:mt-7 sm:h-[90px] sm:max-w-[240px]'
            : 'h-[110px] w-[95%] max-w-[320px] sm:mt-8 sm:h-[145px] sm:max-w-[380px]'
        }`}
      >
        <Image
          src={company.src}
          alt={company.alt}
          fill
          sizes="(max-width: 640px) 80vw, 380px"
          className="object-contain"
        />
      </span>

      {/* Only active brand gets a label */}
      {live && (
        <span className="mt-4 text-xs text-[#0B1F3A] underline decoration-[#bd8b55] underline-offset-4 sm:text-sm">
          Visit website
        </span>
      )}
    </>
  );

  const shape =
    'group flex flex-col items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#bd8b55]';

  return live ? (
    <a
      href={company.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${company.alt} website (opens in a new tab)`}
      className={shape}
    >
      {inside}
    </a>
  ) : (
    <div className={shape}>{inside}</div>
  );
}
/* ---------------- Section ---------------- */

export default function GroupOfCompanies() {
  const reduceMotion = useReducedMotion() ?? false;
  const initial = reduceMotion ? false : 'hidden';

  return (
    <section className="relative w-full overflow-hidden bg-white px-5 py-8 lg:px-12 lg:py-12">
      <div className="relative mx-auto flex w-full max-w-[1200px] flex-col items-center">
        {/* Heading */}
        <motion.div
          variants={stagger}
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="flex flex-col items-center text-center"
        >
          <motion.div
            variants={fadeUp}
            className="mb-4 flex items-center gap-3 sm:mb-6 sm:gap-4"
          >
            <span className="h-px w-7 bg-[#bd8b55] shadow-[0_0_10px_rgba(189,139,85,0.5)] sm:w-12" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#bd8b55] sm:text-[12px] sm:tracking-[0.28em]">
              Our Brands
            </span>

            <span className="h-px w-7 bg-[#bd8b55] shadow-[0_0_10px_rgba(189,139,85,0.5)] sm:w-12" />
          </motion.div>

          <h2 className="whitespace-nowrap font-primary text-[22px] font-normal leading-none tracking-[-0.03em] sm:text-[28px] md:text-[36px] lg:text-[46px] xl:text-[56px]">
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span
                variants={lineVariants}
                className="block"
              >
                <GlassText duration={6.5}>
                  Group of Companies
                </GlassText>
              </motion.span>
            </span>
          </h2>

          <motion.span
            variants={{
              hidden: {
                scaleX: 0,
                opacity: 0,
              },
              visible: {
                scaleX: 1,
                opacity: 1,
                transition: {
                  duration: 1,
                  ease,
                },
              },
            }}
            className="mt-4 h-px w-12 origin-center bg-gradient-to-r from-transparent via-[#bd8b55] to-transparent sm:mt-6 sm:w-24"
          />
        </motion.div>

        {/* Brands */}
        {/* Brands */}
<div className="mt-4 grid w-full max-w-[900px] grid-cols-2 items-end gap-8 sm:mt-2 sm:gap-14 lg:gap-20">
  {companies.map((company) => (
    <SkylineBrand
      key={company.src}
      company={company}
    />
  ))}
</div>
      </div>
    </section>
  );
}