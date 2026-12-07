'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { footerData, type FooterLink } from '@/data/footer';

const ease = [0.22, 1, 0.36, 1] as const;

const revealVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease },
  },
};

const staggerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease },
  },
};

const socialVariants = {
  hidden: { opacity: 0, scale: 0.85, y: 8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.45, ease },
  },
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-4 text-[14px] font-medium tracking-[0.07em] text-[#e2c98e] uppercase sm:text-[15px] lg:text-[16px]">
      {children}
      <span className="mt-2 block h-0.5 w-9 rounded-full bg-[#c9a96e]" />
    </h3>
  );
}

function ColumnTitle({ children }: { children: React.ReactNode }) {
  return (
    <motion.h4
      initial="rest"
      whileHover="hover"
      className="group mb-2.5 cursor-default text-[12px] leading-snug font-medium tracking-[0.06em] text-brand-gold uppercase sm:text-[12.5px] lg:text-[13px]"
    >
      <motion.span
        variants={{
          rest: { x: 0 },
          hover: { x: 2 },
        }}
        transition={{ duration: 0.25, ease }}
        className="inline-block"
      >
        {children}
      </motion.span>

      <motion.span
        variants={{
          rest: { width: 28, opacity: 0.7 },
          hover: { width: 38, opacity: 1 },
        }}
        transition={{ duration: 0.3, ease }}
        className="mt-1.5 block h-px bg-brand-gold"
      />
    </motion.h4>
  );
}

function FooterAnchor({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const isExternal = /^(https?:\/\/|mailto:|tel:)/i.test(href);
  const isWebExternal = /^https?:\/\//i.test(href);

  if (isExternal) {
    return (
      <a
        href={href}
        target={isWebExternal ? '_blank' : undefined}
        rel={isWebExternal ? 'noopener noreferrer' : undefined}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function SmallList({ items }: { items: FooterLink[] }) {
  return (
    <ul className="space-y-1.5 sm:space-y-2">
      {items.map((item) => (
        <li key={item.label} className="group relative pl-3.5">
          <motion.span
            initial={false}
            whileHover={{ x: 3 }}
            transition={{ duration: 0.25, ease }}
            className="absolute top-0 left-0 text-[14px] leading-[1.35] text-[#c9a96e] transition-colors duration-300 group-hover:text-brand-gold"
          >
            ›
          </motion.span>

          <FooterAnchor
            href={item.href}
            className="inline-block text-[12px] leading-[1.45] text-[#c7c9d4] transition-colors duration-300 group-hover:text-brand-gold lg:text-[12.5px]"
          >
            <motion.span
              whileHover={{ x: 3 }}
              transition={{ duration: 0.25, ease }}
              className="inline-block"
            >
              {item.label}
            </motion.span>
          </FooterAnchor>
        </li>
      ))}
    </ul>
  );
}

function SocialButton({
  href,
  name,
  icon,
}: {
  href: string;
  name: string;
  icon: string;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name}
      initial={false}
      whileHover={{
        scale: 1.08,
        y: -4,
      }}
      whileTap={{
        scale: 0.92,
      }}
      transition={{
        duration: 0.3,
        ease,
      }}
      className="
        group flex h-10 w-10 shrink-0 items-center justify-center
        rounded-full border border-white/30
        text-[#e8e5df]
        transition-colors duration-300
        hover:border-brand-gold
        hover:bg-brand-gold/15
        hover:text-brand-gold
      "
    >
      <motion.span
        initial={false}
        whileHover={{
          rotate: 6,
          scale: 1.08,
        }}
        transition={{ duration: 0.25, ease }}
        className="flex items-center justify-center"
      >
        <SocialIcon name={icon} />
      </motion.span>
    </motion.a>
  );
}

function SocialIcon({ name }: { name: string }) {
  const common = {
    className: 'h-[18px] w-[18px]',
    fill: 'currentColor',
  };

  switch (name) {
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M14.2 8.2h2V5.1c-.35-.04-1.55-.15-2.95-.15-2.92 0-4.92 1.78-4.92 5.04v2.81H5.1v3.47h3.23v8.7h3.96v-8.7h3.1l.49-3.47h-3.59V10.3c0-1 .27-1.68 1.91-1.68Z" />
        </svg>
      );

    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none">
          <rect
            x="3.2"
            y="3.2"
            width="17.6"
            height="17.6"
            rx="5"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="17.5" cy="6.7" r="1.1" fill="currentColor" />
        </svg>
      );

    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M5.2 8.2H2V21h3.2V8.2ZM3.6 3A1.9 1.9 0 1 0 3.6 6.8 1.9 1.9 0 0 0 3.6 3ZM21 13.65c0-3.85-2.05-5.65-4.78-5.65-2.2 0-3.18 1.21-3.73 2.06V8.2H9.3V21h3.19v-6.34c0-1.67.32-3.29 2.39-3.29 2.04 0 2.07 1.92 2.07 3.4V21H21v-7.35Z" />
        </svg>
      );

    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M21.58 7.19a2.98 2.98 0 0 0-2.1-2.1C17.63 4.6 12 4.6 12 4.6s-5.63 0-7.48.49a2.98 2.98 0 0 0-2.1 2.1c-.5 1.85-.5 5.71-.5 5.71s0 3.86.5 5.71a2.98 2.98 0 0 0 2.1 2.1c1.85.49 7.48.49 7.48.49s5.63 0 7.48-.49a2.98 2.98 0 0 0 2.1-2.1c.5-1.85.5-5.71.5-5.71s0-3.86-.5-5.71ZM10.1 16.3V9.5l5.9 3.4-5.9 3.4Z" />
        </svg>
      );

    case 'x':
    case 'twitter':
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-4.5 w-4.5"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M18.244 2H21.5l-7.11 8.13L22.75 22h-6.605l-5.17-6.76L5.06 22H1.8l7.604-8.69L1.25 2H8.02l4.673 6.18L18.244 2Zm-1.15 17.85h1.805L6.98 4.03H5.043L17.094 19.85Z" />
        </svg>
      );

    default:
      return null;
  }
}


export default function Footer() {
  const shouldReduceMotion = useReducedMotion();

  const initial = shouldReduceMotion ? false : 'hidden';
  const reveal = shouldReduceMotion ? undefined : 'visible';

  return (
    <footer className="relative isolate overflow-hidden bg-[#171d4b] text-white">
      {/* Background */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image
          src={footerData.backgroundImage}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-[#111735]/95" />
      </div>

      <div className="mx-auto max-w-360 px-4 py-5 sm:px-6 sm:py-6 lg:px-[3.5%] lg:py-6">

        {/* Header */}
        <motion.div
          variants={staggerVariants}
          initial={initial}
          whileInView={reveal}
          viewport={{ once: true, amount: 0.25 }}
          className="flex items-center justify-between gap-4"
        >
          <motion.div variants={itemVariants}>
            <Link href="/" className="inline-flex shrink-0">
              <Image
                src={footerData.logo.src}
                alt={footerData.logo.alt}
                width={160}
                height={65}
                sizes="(max-width: 640px) 120px, (max-width: 768px) 145px, 160px"
                className="h-auto w-28 object-contain transition-opacity duration-300 hover:opacity-80 sm:w-32 md:w-36"
              />
            </Link>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0 }}
          whileInView={shouldReduceMotion ? undefined : { scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease, delay: 0.1 }}
          style={{ transformOrigin: 'left' }}
          className="mt-4 h-px w-full bg-white/20"
        />

        {/* SEO Keyword Rows */}
        <div className="mt-5 space-y-6 lg:space-y-7">
          {footerData.seoRows.map((row, rowIndex) => (
            <motion.nav
              key={row.title}
              aria-label={row.title}
              variants={staggerVariants}
              initial={initial}
              whileInView={reveal}
              viewport={{ once: true, amount: 0.1 }}
              className={rowIndex > 0 ? 'pt-5 lg:pt-6' : undefined}
            >
              <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-6 md:grid-cols-3 lg:grid-cols-5 lg:gap-y-0">
                {row.columns.map((column) => (
                  <motion.div
                    key={column.title}
                    variants={itemVariants}
                    className="min-w-0"
                  >
                    <ColumnTitle>{column.title}</ColumnTitle>
                    <SmallList items={column.items} />
                  </motion.div>
                ))}
              </div>
            </motion.nav>
          ))}
        </div>

        {/* Contact + Social */}
        <motion.div
          variants={staggerVariants}
          initial={initial}
          whileInView={reveal}
          viewport={{ once: true, amount: 0.15 }}
          className="mt-6 grid grid-cols-1 gap-5 pt-1 sm:grid-cols-2 sm:gap-6 lg:grid-cols-[3fr_2fr] lg:gap-8"
        >
          {/* Contact */}
          <motion.div variants={itemVariants}>
            <h3 className="mb-3 text-[15px] font-medium tracking-[0.06em] text-[#e2c98e] sm:text-[16px]">
              {footerData.contact.title}
            </h3>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3 xl:gap-3">
              {footerData.contact.details.map((detail, index) => (
                <motion.div
                  key={`${detail.label}-${index}`}
                  variants={itemVariants}
                  className="flex flex-wrap items-center gap-x-2.5 gap-y-1"
                >
                  <span className="text-[11px] text-[#aeb1c0] sm:text-[12px]">
                    {detail.label}
                  </span>

                  <FooterAnchor
                    href={detail.href}
                    className="inline-block text-[12px] break-all text-[#d0d0d5] transition-colors duration-300 hover:text-[#e2c98e] sm:text-[13px]"
                  >
                    {detail.value}
                  </FooterAnchor>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Social */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:items-start lg:items-end"
          >
            <motion.div
              variants={staggerVariants}
              className="mt-2 flex items-center gap-2.5"
            >
              {footerData.socialLinks.map((social) => (
                <motion.div key={social.name} variants={socialVariants}>
                  <SocialButton {...social} />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={initial}
          whileInView={reveal}
          viewport={{ once: true, amount: 0.3 }}
          variants={revealVariants}
          className="mt-5 border-t border-white/15 pt-4"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <p className="text-[9px] tracking-[0.06em] text-[#a3a6b4] sm:text-[10px]">
              {footerData.copyright}
            </p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 sm:gap-x-4">
              {footerData.policies.map((item) => (
                <FooterAnchor
                  key={item.label}
                  href={item.href}
                  className="inline-block text-[10px] text-[#a3a6b4] transition-all duration-300 hover:-translate-y-0.5 hover:text-[#e2c98e] sm:text-[11px]"
                >
                  {item.label}
                </FooterAnchor>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}