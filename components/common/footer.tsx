'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { footerData } from '@/data/footer';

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
    <h3 className="mb-4 font-primary text-[14px] font-medium tracking-[0.07em] text-[#e2c98e] uppercase sm:text-[15px] lg:text-[16px]">
      {children}
      <span className="mt-2.5 block h-0.5 w-9 rounded-full bg-[#c9a96e]" />
    </h3>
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

/* Configuration / Apartments / Villas / Projects */
function SmallList({ items }: { items: { label: string; href: string }[] }) {
  return (
    <ul className="space-y-2 sm:space-y-2.5">
      {items.map((item) => (
        <li
          key={item.label}
          className="relative pl-4 text-[13px] leading-[1.55] text-[#c7c9d4] sm:text-[13px] lg:text-[14px]"
        >
          <span className="absolute top-0 left-0 text-[15px] text-[#c9a96e]">›</span>

          <FooterAnchor
            href={item.href}
            className="inline-block transition-all duration-300 ease-out hover:translate-x-1 hover:text-white"
          >
            {item.label}
          </FooterAnchor>
        </li>
      ))}
    </ul>
  );
}

/* Quick Links / Community Links */
function FooterLinkList({ items }: { items: { label: string; href: string }[] }) {
  return (
    <ul className="space-y-2.5 sm:space-y-3">
      {items.map((item) => (
        <li key={item.label}>
          <FooterAnchor
            href={item.href}
            className="font-primary inline-block text-[13px] leading-normal text-[#c7c9d4] transition-all duration-300 ease-out hover:translate-x-1 hover:text-white sm:text-[13px] lg:text-[14px]"
          >
            {item.label}
          </FooterAnchor>
        </li>
      ))}
    </ul>
  );
}

/* Social Icons */
function SocialIcon({ name }: { name: string }) {
  const common = {
    className: 'h-[19px] w-[19px]',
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
        <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="none">
          <rect
            x="3.2"
            y="3.2"
            width="17.6"
            height="17.6"
            rx="5"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle
            cx="12"
            cy="12"
            r="4.1"
            stroke="currentColor"
            strokeWidth="1.8"
          />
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
          className="h-[19px] w-[19px]"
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

/* Social Button */
function SocialButton({ href, name, icon }: { href: string; name: string; icon: string }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name}
      whileHover={{ scale: 1.08, y: -3 }}
      whileTap={{ scale: 0.94 }}
      transition={{ duration: 0.3, ease }}
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 text-[#e8e5df] transition-colors duration-300 hover:border-[#c9a96e] hover:bg-[#c9a96e]/15 hover:text-white sm:h-11 sm:w-11"
    >
      <SocialIcon name={icon} />
    </motion.a>
  );
}

export default function Footer() {
  const shouldReduceMotion = useReducedMotion();

  const initial = shouldReduceMotion ? false : 'hidden';
  const reveal = shouldReduceMotion ? undefined : 'visible';

  return (
    <footer className="font-primary relative isolate overflow-hidden bg-[#171d4b] text-white">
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

      <div className="mx-auto max-w-360 px-5 py-7 sm:px-7 sm:py-8 lg:px-[4.5%] lg:py-8">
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

          <motion.nav
            variants={staggerVariants}
            className="hidden items-center gap-6 lg:flex xl:gap-8"
          >
            {footerData.navigation.map((item) => (
              <motion.div key={item.label} variants={itemVariants}>
                <FooterAnchor
                  href={item.href}
                  className="inline-block font-primary text-[13px] tracking-[0.08em] text-[#d0d0d5] transition-all duration-300 hover:-translate-y-0.5 hover:text-[#e2c98e] xl:text-[14px]"
                >
                  {item.label}
                </FooterAnchor>
              </motion.div>
            ))}
          </motion.nav>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0 }}
          whileInView={shouldReduceMotion ? undefined : { scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease, delay: 0.1 }}
          style={{ transformOrigin: 'left' }}
          className="mt-5 h-px w-full bg-white/20"
        />

        {/* Main Footer Columns */}
        <motion.div
          variants={staggerVariants}
          initial={initial}
          whileInView={reveal}
          viewport={{ once: true, amount: 0.12 }}
          className="mt-7 grid grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2 sm:gap-x-7 sm:gap-y-8 lg:grid-cols-[1.08fr_1.08fr_1.35fr_1fr_1.08fr] lg:gap-x-7 lg:gap-y-0"
        >
          {footerData.sections.map((section) => (
            <motion.div key={section.title} variants={itemVariants} className="min-w-0">
              <SectionTitle>{section.title}</SectionTitle>

              {'items' in section && section.items && <SmallList items={section.items} />}

              {'links' in section && section.links && (
                <div className="mt-4">
                  <FooterLinkList items={section.links} />
                </div>
              )}

              {'secondary' in section && section.secondary && (
                <div className="mt-6">
                  <SectionTitle>{section.secondary.title}</SectionTitle>
                  <SmallList items={section.secondary.items} />
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Contact + Social */}
        <motion.div
          variants={staggerVariants}
          initial={initial}
          whileInView={reveal}
          viewport={{ once: true, amount: 0.15 }}
          className="mt-8 grid grid-cols-1 gap-6 border-t border-white/15 pt-6 sm:grid-cols-2 sm:gap-7 lg:mt-8 lg:grid-cols-[3fr_2fr] lg:gap-10 lg:border-t-0 lg:pt-0"
        >
          {/* Contact */}
          <motion.div variants={itemVariants}>
            <h3 className="mb-4 font-primary text-[16px] font-medium tracking-[0.06em] text-[#e2c98e] sm:text-[17px]">
              {footerData.contact.title}
            </h3>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3 xl:gap-4">
              {footerData.contact.details.map((detail, index) => (
                <motion.div
                  key={`${detail.label}-${index}`}
                  variants={itemVariants}
                  className="flex flex-wrap items-center gap-x-3 gap-y-1"
                >
                  <span className="text-[12px] text-[#aeb1c0] sm:text-[13px]">{detail.label}</span>

                  <FooterAnchor
                    href={detail.href}
                    className="inline-block text-[13px] break-all text-[#d0d0d5] transition-colors duration-300 hover:text-[#e2c98e] sm:text-[14px]"
                  >
                    {detail.value}
                  </FooterAnchor>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Social */}
          <motion.div variants={itemVariants} className="flex flex-col sm:items-start lg:items-end">
            {/* <FooterAnchor
              href={footerData.ongoingLink.href}
              className="inline-block font-primary text-[14px] tracking-[0.07em] text-[#e2c98e] uppercase underline decoration-[#c9a96e]/70 underline-offset-4 transition-colors duration-300 hover:text-white sm:text-[15px]"
            >
              {footerData.ongoingLink.label}
            </FooterAnchor> */}

            <motion.div variants={staggerVariants} className="mt-4 flex items-center gap-3">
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
          className="mt-7 border-t border-white/15 pt-5"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
            <p className="text-[10px] tracking-[0.06em] text-[#a3a6b4] sm:text-[11px]">
              {footerData.copyright}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-3 sm:gap-x-5">
              {footerData.policies.map((item) => (
                <FooterAnchor
                  key={item.label}
                  href={item.href}
                  className="inline-block text-[11px] text-[#a3a6b4] transition-all duration-300 hover:-translate-y-0.5 hover:text-[#e2c98e] sm:text-[12px]"
                >
                  {item.label}
                </FooterAnchor>
              ))}

              <span className="text-[11px] text-[#a3a6b4] sm:text-[12px]">{footerData.credit}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
